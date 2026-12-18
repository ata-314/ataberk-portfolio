import type { Locale } from "@/lib/i18n";
import { live, type PromptEntry } from "@/content/hub/types";
import { sectionPath, pairAlternates } from "@/lib/hub/sections";
import { videoPrompts } from "./video";
import { brandPrompts } from "./brand";
import { craftPrompts } from "./craft";
import { buildPrompts } from "./build";

// The prompt library: one file per family of categories.
const all: PromptEntry[] = [...videoPrompts, ...brandPrompts, ...craftPrompts, ...buildPrompts];

export const prompts = live(all);

export const promptPath = (locale: Locale, prompt?: PromptEntry) => sectionPath("prompts", locale, prompt?.slug[locale]);
export const getPrompt = (locale: Locale, slug: string) => prompts.find((p) => p.slug[locale] === slug);
export const promptAlternates = (prompt: PromptEntry) => pairAlternates(promptPath("tr", prompt), promptPath("en", prompt));
