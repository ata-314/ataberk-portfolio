import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { Locale } from "@/lib/i18n";

// Tool key → its interface. Each is its own chunk, rendered on the server
// first so the fields are in the page's HTML, then made live in the browser.
type Tool = ComponentType<{ locale: Locale }>;

export const toolComponents: Record<string, Tool> = {
  "aspect-ratio": dynamic(() => import("./aspect-ratio")),
  "video-prompt": dynamic(() => import("./video-prompt")),
  "image-prompt": dynamic(() => import("./image-prompt")),
  "seedance-prompt": dynamic(() => import("./seedance-prompt")),
  "camera-moves": dynamic(() => import("./camera-moves")),
  "caption": dynamic(() => import("./caption")),
  "reels-hook": dynamic(() => import("./reels-hook")),
  "youtube-title": dynamic(() => import("./youtube-title")),
  "bio": dynamic(() => import("./bio")),
  "seo-meta": dynamic(() => import("./seo-meta")),
  "palette": dynamic(() => import("./palette")),
  "image-to-prompt": dynamic(() => import("./image-to-prompt")),
  "video-cost": dynamic(() => import("./video-cost")),
  "website-cost": dynamic(() => import("./website-cost")),
  "model-compare": dynamic(() => import("./model-compare")),
};
