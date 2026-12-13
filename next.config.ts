import type { NextConfig } from "next";

// Public media keep their names between deploys, so browsers revalidated
// every bake, capture and film on each visit (max-age=0). A day fresh, then
// served stale while it revalidates.
const mediaCache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];

const nextConfig: NextConfig = {
  // The Lab page was retired on 2026-12-13; its old links land on the home page.
  async redirects() {
    return [
      { source: "/:locale(tr|en)/lab", destination: "/:locale", permanent: true },
      { source: "/:locale(tr|en)/lab/:path*", destination: "/:locale", permanent: true },
    ];
  },
  async headers() {
    return ["/models/:path*", "/work/:path*", "/reel/:path*", "/media/:path*"].map((source) => ({ source, headers: mediaCache }));
  },
};

export default nextConfig;
