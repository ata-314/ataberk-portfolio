import type { Locale } from "@/lib/i18n";

// Content models of the platform sections (tools, prompt library, AI tools
// directory, comparisons, resources). File-based and typed: an entry added to
// its registry gets its page, metadata, structured data, sitemap row, search
// row, RSS item and related links without further wiring.
//
// Rules shared with the rest of the site: real facts only. No invented
// prices, statistics, reviews, clients or results. Anything about a third
// party product carries its official source and the day it was checked.

export type L<T> = Record<Locale, T>;
export type Status = "published" | "draft"; // drafts are never built, listed or indexed
export type Faq = { q: string; a: string };
export type Source = { label: string; url: string };

// Controlled topic vocabulary: the internal linking engine (lib/hub/graph.ts)
// joins articles, tools, prompts, cases and services through these.
export const TOPICS = [
  "ai-video", "ai-image", "prompting", "camera", "cinematic", "real-estate", "architecture", "product", "automotive",
  "fashion", "logo-animation", "drone", "social-media", "youtube", "instagram", "seo", "web-design", "web-dev", "webgl",
  "ui-ux", "branding", "graphic-design", "motion", "photography", "ai-agents", "automation", "claude-code", "coding",
  "writing", "research", "productivity", "presentation", "audio", "music", "3d", "marketing", "cost", "color",
] as const;
export type Topic = (typeof TOPICS)[number];

type Base = {
  key: string; // stable id, pairs the languages
  slug: L<string>;
  title: L<string>; // h1 and list title
  seoTitle: L<string>; // <title> without the site suffix, keyword first, ≤ ~55 chars
  description: L<string>; // meta description, ≤ 160 chars
  topics: Topic[];
  published: string; // ISO date the entry first went live
  updated: string; // ISO date of the last real change
  status: Status;
};

// ── Free tools ────────────────────────────────────────────────────────────
export const TOOL_CATEGORIES = ["video", "image", "social", "seo", "design", "planning"] as const;
export type ToolCategory = (typeof TOOL_CATEGORIES)[number];
export type CtaKind = "film" | "web" | "agent" | "brand" | "general";

export type ToolEntry = Base & {
  category: ToolCategory;
  lead: L<string>; // one or two sentences under the h1
  // How results are produced, said plainly on the page: every tool runs in
  // the browser from templates and maths, and none calls a model.
  engine: "rules";
  engineNote: L<string>;
  steps: L<string[]>; // how to use it
  useCases: L<{ name: string; desc: string }[]>;
  faq: L<Faq[]>;
  related: string[]; // tool keys
  promptCategories: PromptCategory[]; // prompt library categories worth linking
  cta: CtaKind;
  featured?: number; // editor's order on the hub (lower first); not a usage figure
  embeddable?: boolean; // gets an /embed view and a copyable iframe snippet
  applicationCategory: string; // schema.org SoftwareApplication category
  sources?: Source[];
};

// ── Prompt library ────────────────────────────────────────────────────────
export const PROMPT_CATEGORIES = [
  "ai-video", "ai-image", "cinematic", "architecture", "real-estate", "automotive", "product", "fashion",
  "logo-animation", "drone", "camera-moves", "social-media", "web-design", "ui-ux", "claude-code", "ai-agents",
  "automation", "motion-design", "photography", "graphic-design",
] as const;
export type PromptCategory = (typeof PROMPT_CATEGORIES)[number];

export type PromptEntry = Base & {
  category: PromptCategory;
  kind: "video" | "image" | "text"; // what the prompt drives: a video model, an image model, an LLM
  models: string[]; // model or product names the prompt suits, as written by their makers
  purpose: L<string>; // what it is for, one or two sentences
  prompt: string; // the prompt itself, in English, ready to paste
  explanation: L<string[]>; // how the prompt is built and why (TR explains the English)
  settings: { label: L<string>; value: L<string> }[]; // suggested settings
  variables: { name: string; hint: L<string> }[]; // [BRACKETED] parts to swap
  tips: L<string[]>;
  // Opens the video prompt generator with these fields filled (see components/tools/video-prompt).
  generator?: Record<string, string | number | boolean | string[]>;
  // Real output only: a file in /public produced with this prompt. Never a stand-in.
  media?: { src: string; poster?: string; kind: "image" | "video"; credit: L<string> };
  featured?: number; // editor's pick order; not a usage figure
};

// ── Website templates ─────────────────────────────────────────────────────
export const TEMPLATE_CATEGORIES = ["real-estate", "architecture", "food", "music", "software", "portfolio", "shop", "health"] as const;
export type TemplateCategory = (typeof TEMPLATE_CATEGORIES)[number];

// The page itself is templates/<key>.html, built by `npm run templates` into
// public/templates/<key>/{tr,en}.html with a poster beside each.
export type TemplateEntry = Base & {
  category: TemplateCategory;
  tone: "dark" | "light" | "colour";
  brand: string; // the sample name written on the page (its data-brand parts)
  accent: string; // the source file's --accent
  swatches: string[]; // other accents that suit the page
  name: L<string>; // short name on the card
  lead: L<string>;
  highlights: L<{ name: string; desc: string }[]>; // what moves and reacts on the page
  adapt: L<string[]>; // where to change what, in the file's own words
  fonts: string[];
  prompt: string; // English; rebuilds a page of this kind. [BRAND NAME] and [ACCENT COLOR] are filled from the page
  faq: L<Faq[]>;
  cta: CtaKind;
  featured?: number;
};

// ── AI tools directory ────────────────────────────────────────────────────
export const AI_CATEGORIES = [
  "video", "image", "coding", "agents", "automation", "design", "writing", "research", "productivity",
  "presentation", "audio", "music", "3d", "marketing",
] as const;
export type AiCategory = (typeof AI_CATEGORIES)[number];

export type AiToolEntry = {
  key: string;
  slug: string; // the product name, same in both languages
  name: string;
  maker: string;
  url: string; // official site
  category: AiCategory;
  also?: AiCategory[];
  summary: L<string>; // what it is, in one direct sentence (the page's first line)
  description: L<string>; // meta description, ≤ 160 chars
  features: L<string[]>; // current features, each backed by a source below
  useCases: L<string[]>;
  platforms: string[]; // Web, iOS, Android, macOS, Windows, API, CLI…
  free: "yes" | "trial" | "no" | "unclear"; // does the maker state a free plan
  freeNote: L<string>; // the maker's own terms, without numbers that change weekly
  pricingUrl: string; // the official pricing page; prices themselves are not copied
  pros: L<string[]>;
  limits: L<string[]>;
  alternatives: string[]; // keys of other entries
  guide: L<string[]>; // first steps
  topics: Topic[];
  sources: Source[]; // official pages the facts above come from
  checked: string; // ISO date the sources were last read
  published: string;
  updated: string;
  status: Status;
};

export type ComparisonEntry = {
  key: string;
  slug: L<string>;
  a: string; // AiToolEntry key
  b: string;
  title: L<string>;
  seoTitle: L<string>;
  description: L<string>;
  answer: L<string>; // the direct answer, first paragraph
  rows: L<{ label: string; a: string; b: string }[]>; // comparison table
  chooseA: L<string[]>;
  chooseB: L<string[]>;
  faq: L<Faq[]>;
  topics: Topic[];
  sources: Source[];
  checked: string;
  published: string;
  updated: string;
  status: Status;
};

// ── Resources ─────────────────────────────────────────────────────────────
export const RESOURCE_KINDS = ["prompt-pack", "claude-skill", "agent-template", "template", "checklist", "code", "repo", "video", "collection"] as const;
export type ResourceKind = (typeof RESOURCE_KINDS)[number];

export type ResourceEntry = Base & {
  kind: ResourceKind;
  lead: L<string>;
  body: L<{ h2: string; body: string[]; list?: string[]; code?: { lang: string; text: string } }[]>;
  // A real file under /public/downloads, or a real external address. A
  // resource with neither is a reading page and shows no download button.
  download?: { file: string; format: string; name: string };
  external?: { url: string; label: L<string> };
  // The social post this page was made for, when there is one.
  social?: { platform: "instagram" | "youtube" | "tiktok" | "linkedin"; url?: string };
  faq?: L<Faq[]>;
  cta: CtaKind;
};

export const live = <T extends { status: Status }>(items: T[]) => items.filter((i) => i.status === "published");
