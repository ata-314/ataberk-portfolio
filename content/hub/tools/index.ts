import type { Locale } from "@/lib/i18n";
import { live, type ToolEntry } from "@/content/hub/types";
import { sectionPath, pairAlternates } from "@/lib/hub/sections";
import { aspectRatio } from "./aspect-ratio";
import { videoPrompt } from "./video-prompt";
import { imagePrompt } from "./image-prompt";
import { seedancePrompt } from "./seedance-prompt";
import { cameraMoves } from "./camera-moves";
import { caption } from "./caption";
import { reelsHook } from "./reels-hook";
import { youtubeTitle } from "./youtube-title";
import { bio } from "./bio";
import { seoMeta } from "./seo-meta";
import { palette } from "./palette";
import { imageToPrompt } from "./image-to-prompt";
import { videoCost } from "./video-cost";
import { websiteCost } from "./website-cost";
import { modelCompare } from "./model-compare";

// The free tools. One file per tool here (its page copy) and one folder in
// components/tools (the tool itself, registered in components/tools/registry.tsx).
const all: ToolEntry[] = [aspectRatio, videoPrompt, imagePrompt, seedancePrompt, cameraMoves, caption, reelsHook, youtubeTitle, bio, seoMeta, palette, imageToPrompt, videoCost, websiteCost, modelCompare];

export const tools = live(all);

export const toolPath = (locale: Locale, tool?: ToolEntry) => sectionPath("tools", locale, tool?.slug[locale]);
export const getTool = (locale: Locale, slug: string) => tools.find((t) => t.slug[locale] === slug);
export const toolByKey = (key: string) => tools.find((t) => t.key === key);
export const toolAlternates = (tool: ToolEntry) => pairAlternates(toolPath("tr", tool), toolPath("en", tool));
