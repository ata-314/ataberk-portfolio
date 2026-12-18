import type { Locale } from "@/lib/i18n";
import { live, type AiToolEntry, type ComparisonEntry } from "@/content/hub/types";
import { sectionPath, comparePath, pairAlternates } from "@/lib/hub/sections";
import { creativeTools } from "./creative";
import { buildTools } from "./build";
import { workTools } from "./work";
import { comparisonList } from "./comparisons";

// The AI tools directory and its editorial comparisons. Every fact about a
// product comes from the maker's own pages (entry.sources) on entry.checked.
const all: AiToolEntry[] = [...creativeTools, ...buildTools, ...workTools];

export const aiTools = live(all);
export const comparisons = live(comparisonList).filter((c) => aiTools.some((t) => t.key === c.a) && aiTools.some((t) => t.key === c.b));

export const aiToolPath = (locale: Locale, tool?: AiToolEntry) => sectionPath("aiTools", locale, tool?.slug);
export const getAiTool = (slug: string) => aiTools.find((t) => t.slug === slug);
export const aiToolByKey = (key: string) => aiTools.find((t) => t.key === key);
export const aiToolAlternates = (tool: AiToolEntry) => pairAlternates(aiToolPath("tr", tool), aiToolPath("en", tool));

export const comparisonPath = (locale: Locale, c?: ComparisonEntry) => comparePath(locale, c?.slug[locale]);
export const getComparison = (locale: Locale, slug: string) => comparisons.find((c) => c.slug[locale] === slug);
export const comparisonAlternates = (c: ComparisonEntry) => pairAlternates(comparisonPath("tr", c), comparisonPath("en", c));
export const comparisonsOf = (key: string) => comparisons.filter((c) => c.a === key || c.b === key);
