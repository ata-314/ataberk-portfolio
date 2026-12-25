import type { NextConfig } from "next";

// Public media keep their names between deploys, so browsers revalidated
// every bake, capture and film on each visit (max-age=0). A day fresh, then
// served stale while it revalidates.
const mediaCache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];

// Third parties the pages may talk to. Analytics hosts are listed although
// their scripts only load when their ids are set and the visitor has not
// turned statistics off (components/track/Analytics.tsx).
const ANALYTICS_SCRIPT = "https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms https://va.vercel-scripts.com";
const ANALYTICS_CONNECT = "https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms https://vitals.vercel-insights.com";

// Content Security Policy. Scripts: the site's own, inline ones (the JSON-LD
// blocks, the pre-paint script in the layout and Next's hydration data are
// inline, so a nonce would force every page to render per request), and the
// analytics hosts. 'unsafe-eval' only in development (React's dev tools).
// WebAssembly and workers are allowed for the WebGL stage's decoders.
const csp = (frameAncestors: string) =>
  [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} ${ANALYTICS_SCRIPT}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://i.ytimg.com https://*.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com",
    "media-src 'self' blob:",
    "font-src 'self' data:",
    `connect-src 'self' blob: data: ${ANALYTICS_CONNECT}`,
    "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    `frame-ancestors ${frameAncestors}`,
    "upgrade-insecure-requests",
  ].join("; ");

const security = (frameAncestors: string) => [
  { key: "Content-Security-Policy", value: csp(frameAncestors) },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  // The Lab page was retired on 2026-12-13; its old links land on the home page.
  async redirects() {
    return [
      { source: "/:locale(tr|en)/lab", destination: "/:locale", permanent: true },
      { source: "/:locale(tr|en)/lab/:path*", destination: "/:locale", permanent: true },
      // The free tools section was retired on 2026-12-21; its links land on the home page.
      { source: "/:locale(tr|en)/:base(araclar|tools)", destination: "/:locale", permanent: true },
      { source: "/:locale(tr|en)/:base(araclar|tools)/:path*", destination: "/:locale", permanent: true },
      { source: "/embed/:locale(tr|en)/:path*", destination: "/:locale", permanent: true },
      // Keep retired template bookmarks useful in both languages.
      { source: "/tr/web-sitesi-sablonlari/3d-kutup-kesfi-sablonu", destination: "/tr/web-sitesi-sablonlari/3d-mars-kesfi-sablonu", permanent: false },
      { source: "/en/website-templates/3d-polar-expedition-template", destination: "/en/website-templates/3d-mars-expedition-template", permanent: false },
      { source: "/templates/svala/:lang(tr|en).html", destination: "/templates/ares/:lang.html", permanent: false },
      { source: "/tr/web-sitesi-sablonlari/:slug(gayrimenkul-web-sitesi-sablonu|restoran-web-sitesi-sablonu|portfolyo-web-sitesi-sablonu|yapay-zeka-urunu-web-sitesi-sablonu|kahve-e-ticaret-sitesi-sablonu|mimarlik-ofisi-web-sitesi-sablonu|muzik-web-sitesi-sablonu|klinik-web-sitesi-sablonu)", destination: "/tr/web-sitesi-sablonlari", permanent: true },
      { source: "/templates/:key(real-estate|restaurant|portfolio|ai-product|coffee-shop|architecture|music-label|clinic)/tr.html", destination: "/tr/web-sitesi-sablonlari", permanent: true },
      { source: "/en/website-templates/:slug(real-estate-website-template|restaurant-website-template|portfolio-website-template|ai-saas-website-template|coffee-shop-website-template|architecture-website-template|music-website-template|dental-clinic-website-template)", destination: "/en/website-templates", permanent: true },
      { source: "/templates/:key(real-estate|restaurant|portfolio|ai-product|coffee-shop|architecture|music-label|clinic)/en.html", destination: "/en/website-templates", permanent: true },
      // Section names typed in the other language's word land on the right page.
      { source: "/tr/website-templates", destination: "/tr/web-sitesi-sablonlari", permanent: true },
      { source: "/en/web-sitesi-sablonlari", destination: "/en/website-templates", permanent: true },
      { source: "/templates", destination: "/en/website-templates", permanent: true },
      { source: "/sablonlar", destination: "/tr/web-sitesi-sablonlari", permanent: true },
      { source: "/tr/prompts", destination: "/tr/promptlar", permanent: true },
      { source: "/en/promptlar", destination: "/en/prompts", permanent: true },
      { source: "/tr/ai-tools", destination: "/tr/yapay-zeka-araclari", permanent: true },
      { source: "/tr/resources", destination: "/tr/kaynaklar", permanent: true },
      { source: "/en/kaynaklar", destination: "/en/resources", permanent: true },
      { source: "/tr/films", destination: "/tr/filmler", permanent: true },
      { source: "/en/filmler", destination: "/en/films", permanent: true },
      { source: "/rss.xml", destination: "/tr/rss.xml", permanent: true },
      { source: "/feed", destination: "/tr/rss.xml", permanent: true },
    ];
  },
  // /sitemap-<name>.xml is served by app/sitemaps/[name]/route.ts.
  async rewrites() {
    return [{ source: "/sitemap-:name([a-z-]+).xml", destination: "/sitemaps/:name" }];
  },
  async headers() {
    return [
      ...["/models/:path*", "/work/:path*", "/reel/:path*", "/media/:path*", "/strip/:path*", "/templates/fonts/:path*"].map((source) => ({ source, headers: mediaCache })),
      { source: "/downloads/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }, { key: "X-Content-Type-Options", value: "nosniff" }] },
      // The sample pages behind the template previews: made-up businesses, so
      // only the page about each template belongs in search results.
      { source: "/templates/:key/:lang(tr|en).html", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      // Every page may only be framed by the site itself; the embeddable tool
      // frames (listed after, so they win) may be framed anywhere.
      { source: "/:path*", headers: security("'self'") },
      { source: "/embed/:path*", headers: security("*") },
    ];
  },
};

export default nextConfig;
