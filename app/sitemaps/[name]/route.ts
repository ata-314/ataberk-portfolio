import { sitemapEntries, sitemapNames, urlsetXml } from "@/lib/seo/sitemaps";

// One sitemap per section, served as /sitemap-<name>.xml (rewrite in next.config.ts).
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => sitemapNames().map((name) => ({ name }));

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const entries = sitemapEntries(name);
  if (!entries?.length) return new Response("Not found", { status: 404 });
  return new Response(urlsetXml(entries), { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
