import { isLocale, locales, type Locale } from "@/lib/i18n";
import { BASE_URL } from "@/lib/url";
import { nodes } from "@/lib/hub/graph";
import { guides } from "@/content/guides";

// RSS feed per language (/tr/rss.xml, /en/rss.xml): articles, prompts, tools,
// comparisons and resources, newest first, straight from the content graph.
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "tr";
  const items = nodes(locale)
    .filter((n) => ["article", "prompt", "tool", "comparison", "resource", "template"].includes(n.type) && n.published)
    .sort((a, b) => (b.published ?? "").localeCompare(a.published ?? "") || a.key.localeCompare(b.key))
    .slice(0, 60);
  const self = `${BASE_URL}/${locale}/rss.xml`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>Ataberk Soylu — ${esc(guides[locale].hub.h1)}</title>
<link>${BASE_URL}/${locale}</link>
<description>${esc(guides[locale].hub.description)}</description>
<language>${locale}</language>
<atom:link href="${self}" rel="self" type="application/rss+xml"/>
${items[0]?.published ? `<lastBuildDate>${new Date(`${items[0].published}T09:00:00Z`).toUTCString()}</lastBuildDate>` : ""}
${items
  .map(
    (n) => `<item><title>${esc(n.title)}</title><link>${BASE_URL}${n.href}</link><guid isPermaLink="true">${BASE_URL}${n.href}</guid>` +
      `<description>${esc(n.description)}</description><pubDate>${new Date(`${n.published}T09:00:00Z`).toUTCString()}</pubDate>` +
      `<dc:creator>Ataberk Soylu</dc:creator>${n.category ? `<category>${esc(n.category)}</category>` : ""}</item>`,
  )
  .join("\n")}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
