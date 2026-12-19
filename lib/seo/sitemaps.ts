import { BASE_URL } from "@/lib/url";
import type { Locale } from "@/lib/i18n";
import { work } from "@/content/work";
import { galleries } from "@/content/work-gallery";
import { contactPath } from "@/content/contact";
import { privacyPath } from "@/content/privacy";
import { guides, guidePath, guideAlternates } from "@/content/guides";
import { services, servicePath, serviceAlternates } from "@/content/services";
import { films, FILMS_SERVICE, type Film } from "@/content/films";
import { tools, toolPath, toolAlternates } from "@/content/hub/tools";
import { prompts, promptPath, promptAlternates } from "@/content/hub/prompts";
import { aiTools, aiToolPath, aiToolAlternates, comparisons, comparisonPath, comparisonAlternates } from "@/content/hub/ai-tools";
import { templates, templatePath, templateAlternates, templatePoster } from "@/content/hub/templates";
import { resources, resourcePath, resourceAlternates } from "@/content/hub/resources";
import { sectionPath, pairAlternates } from "@/lib/hub/sections";

// The sitemap, split by kind of page: /sitemap.xml is an index of
// /sitemap-<name>.xml files. Every URL is a canonical, indexable page that
// exists in the build; each names its translation (hreflang). lastmod is set
// only from a real date in the content: stamping the build time on everything
// would tell crawlers that everything changed when nothing did.

export type Entry = {
  path: string;
  lastmod?: string;
  alternates?: { tr: string; en: string; "x-default": string };
  images?: { loc: string; title?: string }[];
  videos?: { title: string; description: string; thumbnail: string; content: string; duration: number; published: string }[];
};

const L: Locale[] = ["tr", "en"];
const latest = (dates: (string | undefined)[]) => dates.filter((d): d is string => Boolean(d)).sort().pop();
const same = (path: string): Entry[] => L.map((l) => ({ path: `/${l}${path}`, alternates: pairAlternates(`/tr${path}`, `/en${path}`) }));
const paired = (path: (l: Locale) => string, lastmod?: string): Entry[] =>
  L.map((l) => ({ path: path(l), lastmod, alternates: pairAlternates(path("tr"), path("en")) }));
const video = (f: Film) => ({ title: f.title, description: f.description, thumbnail: f.poster, content: f.src, duration: f.seconds, published: f.published });

const groups: Record<string, () => Entry[]> = {
  pages: () => [
    ...same(""),
    ...same("/about"),
    ...paired(contactPath),
    ...paired(privacyPath),
    ...paired((l) => sectionPath("links", l)),
    ...paired((l) => guidePath(l), latest(guides.tr.items.map((g) => g.updated))),
  ],
  services: () => [
    ...paired((l) => servicePath(l), latest(services.tr.items.map((s) => s.updated))),
    ...L.flatMap((l) => services[l].items.map<Entry>((s) => ({ path: servicePath(l, s.slug), lastmod: s.updated, alternates: serviceAlternates(s.key) }))),
  ],
  projects: () => [
    ...L.flatMap((l) => work[l].items.map<Entry>((w) => ({ path: `/${l}/work/${w.slug}`, alternates: pairAlternates(`/tr/work/${w.slug}`, `/en/work/${w.slug}`) }))),
    ...paired((l) => sectionPath("films", l), latest(films("tr").map((f) => f.published))),
    ...L.flatMap((l) => films(l).map<Entry>((f) => ({ path: sectionPath("films", l, f.slug), lastmod: f.published, alternates: pairAlternates(sectionPath("films", "tr", f.slug), sectionPath("films", "en", f.slug)) }))),
  ],
  blog: () => L.flatMap((l) => guides[l].items.map<Entry>((g) => ({ path: guidePath(l, g.slug), lastmod: g.updated, alternates: guideAlternates(g.key) }))),
  tools: () => [
    ...paired((l) => toolPath(l), latest(tools.map((t) => t.updated))),
    ...L.flatMap((l) => tools.map<Entry>((t) => ({ path: toolPath(l, t), lastmod: t.updated, alternates: toolAlternates(t) }))),
  ],
  prompts: () => (prompts.length ? [
    ...paired((l) => promptPath(l), latest(prompts.map((p) => p.updated))),
    ...L.flatMap((l) => prompts.map<Entry>((p) => ({ path: promptPath(l, p), lastmod: p.updated, alternates: promptAlternates(p) }))),
  ] : []),
  "ai-tools": () => (aiTools.length ? [
    ...paired((l) => aiToolPath(l), latest(aiTools.map((t) => t.updated))),
    ...L.flatMap((l) => aiTools.map<Entry>((t) => ({ path: aiToolPath(l, t), lastmod: t.updated, alternates: aiToolAlternates(t) }))),
    ...(comparisons.length ? paired((l) => comparisonPath(l), latest(comparisons.map((c) => c.updated))) : []),
    ...L.flatMap((l) => comparisons.map<Entry>((c) => ({ path: comparisonPath(l, c), lastmod: c.updated, alternates: comparisonAlternates(c) }))),
  ] : []),
  templates: () => [
    ...paired((l) => templatePath(l), latest(templates.map((t) => t.updated))),
    ...L.flatMap((l) => templates.map<Entry>((t) => ({ path: templatePath(l, t), lastmod: t.updated, alternates: templateAlternates(t), images: [{ loc: templatePoster(l, t), title: t.title[l] }] }))),
  ],
  resources: () => [
    ...paired((l) => resourcePath(l), latest(resources.map((r) => r.updated))),
    ...L.flatMap((l) => resources.map<Entry>((r) => ({ path: resourcePath(l, r), lastmod: r.updated, alternates: resourceAlternates(r) }))),
  ],
  // Video sitemap: each film on its own watch page, and the page that shows them all.
  videos: () => L.flatMap((l) => [
    ...films(l).map<Entry>((f) => ({ path: sectionPath("films", l, f.slug), lastmod: f.published, videos: [video(f)] })),
    ...services[l].items.filter((s) => s.key === FILMS_SERVICE).map<Entry>((s) => ({ path: servicePath(l, s.slug), lastmod: s.updated, videos: films(l).map(video) })),
  ]),
  // Image sitemap: the captures on each case study.
  images: () => L.flatMap((l) => work[l].items.flatMap<Entry>((w) => {
    const g = galleries[w.slug];
    const shots = [w.media && "image" in w.media ? w.media.image : w.media?.poster, ...(g?.desktop ?? []), ...(g?.phone ?? [])].filter((s): s is string => Boolean(s));
    return shots.length ? [{ path: `/${l}/work/${w.slug}`, images: shots.map((loc) => ({ loc, title: w.title })) }] : [];
  })),
};

export const sitemapNames = () => Object.keys(groups).filter((name) => groups[name]().length > 0);
export const sitemapEntries = (name: string): Entry[] | null => (groups[name] ? groups[name]() : null);

// Every indexable page once (the videos and images files repeat pages of the others).
export const allPaths = () => [...new Set(sitemapNames().filter((n) => n !== "videos" && n !== "images").flatMap((n) => groups[n]().map((e) => e.path)))];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const abs = (path: string) => `${BASE_URL}${path}`;

export function urlsetXml(entries: Entry[]) {
  const rows = entries.map((e) => {
    const parts = [`<loc>${esc(abs(e.path))}</loc>`];
    if (e.lastmod) parts.push(`<lastmod>${e.lastmod}</lastmod>`);
    if (e.alternates) for (const [lang, path] of Object.entries(e.alternates)) parts.push(`<xhtml:link rel="alternate" hreflang="${lang}" href="${esc(abs(path))}"/>`);
    for (const img of e.images ?? []) parts.push(`<image:image><image:loc>${esc(abs(img.loc))}</image:loc></image:image>`);
    for (const v of e.videos ?? []) {
      parts.push(
        `<video:video><video:thumbnail_loc>${esc(abs(v.thumbnail))}</video:thumbnail_loc><video:title>${esc(v.title)}</video:title>` +
          `<video:description>${esc(v.description)}</video:description><video:content_loc>${esc(abs(v.content))}</video:content_loc>` +
          `<video:duration>${v.duration}</video:duration><video:publication_date>${v.published}T12:00:00+03:00</video:publication_date>` +
          `<video:family_friendly>yes</video:family_friendly></video:video>`,
      );
    }
    return `<url>${parts.join("")}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${rows.join("\n")}\n</urlset>\n`;
}

export function indexXml() {
  const rows = sitemapNames().map((name) => {
    const mod = latest(groups[name]().map((e) => e.lastmod));
    return `<sitemap><loc>${abs(`/sitemap-${name}.xml`)}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ""}</sitemap>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</sitemapindex>\n`;
}
