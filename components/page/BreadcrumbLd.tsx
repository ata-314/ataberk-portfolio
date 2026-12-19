import type { Locale } from "@/lib/i18n";
import { ldJson } from "@/lib/ld";
import { breadcrumbLd } from "@/lib/hub/schema";

// BreadcrumbList data of a page directly under the home page.
export function BreadcrumbLd({ locale, name, path }: { locale: Locale; name: string; path: string }) {
  const data = { "@context": "https://schema.org", ...breadcrumbLd([{ name: locale === "tr" ? "Ana sayfa" : "Home", path: `/${locale}` }, { name, path }]) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}
