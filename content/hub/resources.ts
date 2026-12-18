import type { Locale } from "@/lib/i18n";
import { live, type ResourceEntry } from "@/content/hub/types";
import { sectionPath, pairAlternates } from "@/lib/hub/sections";

// Resources: free files and reading pages, each a real thing. A download
// button only exists where `download.file` points at a file in /public/downloads.
const all: ResourceEntry[] = [];

export const resources = live(all);

export const resourcePath = (locale: Locale, r?: ResourceEntry) => sectionPath("resources", locale, r?.slug[locale]);
export const getResource = (locale: Locale, slug: string) => resources.find((r) => r.slug[locale] === slug);
export const resourceAlternates = (r: ResourceEntry) => pairAlternates(resourcePath("tr", r), resourcePath("en", r));
