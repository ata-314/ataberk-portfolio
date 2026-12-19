import type { Locale } from "@/lib/i18n";

// The platform's sections and the word each language uses for them in the URL
// (/tr/araclar ↔ /en/tools). One table, read by routes, links, the sitemap,
// the language switch and the search index.
export const SECTIONS = {
  tools: { tr: "araclar", en: "tools" },
  templates: { tr: "web-sitesi-sablonlari", en: "website-templates" },
  prompts: { tr: "promptlar", en: "prompts" },
  aiTools: { tr: "yapay-zeka-araclari", en: "ai-tools" },
  resources: { tr: "kaynaklar", en: "resources" },
  links: { tr: "links", en: "links" },
  films: { tr: "filmler", en: "films" },
} as const;

export type Section = keyof typeof SECTIONS;

// Comparisons live under the AI tools directory.
export const COMPARE = { tr: "karsilastirma", en: "compare" } as const;

export const sectionPath = (section: Section, locale: Locale, slug?: string) =>
  `/${locale}/${SECTIONS[section][locale]}${slug ? `/${slug}` : ""}`;

export const comparePath = (locale: Locale, slug?: string) =>
  `${sectionPath("aiTools", locale)}/${COMPARE[locale]}${slug ? `/${slug}` : ""}`;

// hreflang pairs for a page that exists in both languages.
export const pairAlternates = (tr: string, en: string) => ({ tr, en, "x-default": tr });

export const sectionOf = (locale: Locale, base: string): Section | undefined =>
  (Object.keys(SECTIONS) as Section[]).find((s) => SECTIONS[s][locale] === base);
