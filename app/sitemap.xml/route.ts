import { indexXml } from "@/lib/seo/sitemaps";

// /sitemap.xml: the index of the per-section sitemaps (lib/seo/sitemaps.ts).
export const dynamic = "force-static";

export function GET() {
  return new Response(indexXml(), { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
