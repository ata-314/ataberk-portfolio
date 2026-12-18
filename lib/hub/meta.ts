import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

// One shape of metadata for every platform page: its own title and
// description, a self-referencing canonical, the hreflang pair with x-default,
// Open Graph and Twitter cards with the page's generated image.
export function pageMeta(o: {
  locale: Locale;
  title: string; // without the site suffix
  description: string;
  path: string; // this page's path
  alternates: { tr: string; en: string; "x-default": string };
  image: string; // /og/... path
  type?: "website" | "article";
  published?: string;
  updated?: string;
  keywords?: string[];
  noindex?: boolean;
}): Metadata {
  const full = `${o.title} — Ataberk Soylu`;
  // Long titles drop the suffix instead of being cut mid-word in results.
  const title = full.length <= 62 ? full : o.title;
  return {
    title: { absolute: title },
    description: o.description,
    keywords: o.keywords,
    alternates: { canonical: o.path, languages: o.alternates },
    robots: o.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: o.title,
      description: o.description,
      url: o.path,
      siteName: "Ataberk",
      locale: o.locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: o.locale === "tr" ? "en_US" : "tr_TR",
      type: o.type ?? "website",
      images: [{ url: o.image, width: 1200, height: 630, alt: o.title }],
      ...(o.type === "article" ? { publishedTime: o.published, modifiedTime: o.updated, authors: ["Ataberk Soylu"] } : {}),
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [o.image] },
  };
}

export const ogPath = (locale: Locale, type: string, key: string) => `/og/${locale}/${type}/${key}`;
