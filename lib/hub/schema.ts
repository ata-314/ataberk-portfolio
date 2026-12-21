import { BASE_URL, PERSON_ID } from "@/lib/url";
import type { Locale } from "@/lib/i18n";
import type { Faq } from "@/content/hub/types";

// Structured data builders. Every node points back at the same Person and
// WebSite ids (app/[locale]/layout.tsx), and only describes what the page
// actually shows: no ratings, prices or counts that are not on screen.

type Node = Record<string, unknown>;
export const WEBSITE_ID = `${BASE_URL}/#website`;
const abs = (path: string) => (path.startsWith("http") ? path : `${BASE_URL}${path}`);

export const breadcrumbLd = (trail: { name: string; path: string }[]): Node => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
});

export const faqLd = (faq: Faq[]): Node => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const webPageLd = (o: { path: string; name: string; description: string; locale: Locale; type?: string; published?: string; updated?: string; about?: Node }): Node => ({
  "@type": o.type ?? "WebPage",
  "@id": `${abs(o.path)}#webpage`,
  url: abs(o.path),
  name: o.name,
  description: o.description,
  inLanguage: o.locale,
  isPartOf: { "@id": WEBSITE_ID },
  author: { "@id": PERSON_ID },
  publisher: { "@id": PERSON_ID },
  ...(o.published ? { datePublished: o.published } : {}),
  ...(o.updated ? { dateModified: o.updated } : {}),
  ...(o.about ? { about: o.about } : {}),
});

export const itemListLd = (path: string, name: string, items: { name: string; path: string }[]): Node => ({
  "@type": "ItemList",
  "@id": `${abs(path)}#list`,
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: abs(it.path) })),
});

export const collectionLd = (o: { path: string; name: string; description: string; locale: Locale; items: { name: string; path: string }[] }): Node[] => [
  { ...webPageLd({ ...o, type: "CollectionPage" }), mainEntity: { "@id": `${abs(o.path)}#list` } },
  itemListLd(o.path, o.name, o.items),
];

export const absolute = abs;
