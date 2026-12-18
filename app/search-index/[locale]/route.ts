import { isLocale, locales, type Locale } from "@/lib/i18n";
import { nodes } from "@/lib/hub/graph";
import { fold } from "@/lib/hub/fold";

// The site search's index (components/search/SearchPalette.tsx): every page of
// content as a compact row, built with the site. Fetched once, on first open.
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function GET(_: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "tr";
  const rows = nodes(locale).map((n) => ({
    t: n.type,
    h: n.href,
    n: n.title,
    d: n.description.length > 130 ? `${n.description.slice(0, 127)}…` : n.description,
    c: n.category ?? "",
    // Folded search text: title apart (it weighs more), then everything else.
    a: fold(n.title),
    b: fold(`${n.category ?? ""} ${n.description} ${(n.keywords ?? []).join(" ")} ${n.topics.join(" ")}`),
  }));
  return Response.json(rows, { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400", "X-Robots-Tag": "noindex" } });
}
