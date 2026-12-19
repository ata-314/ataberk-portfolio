import type { Locale } from "@/lib/i18n";
import type { Topic } from "@/content/hub/types";
import { guides, guidePath, type Guide } from "@/content/guides";
import { services, servicePath, type Service } from "@/content/services";
import { work, type WorkItem } from "@/content/work";
import { films } from "@/content/films";
import { tools, toolPath } from "@/content/hub/tools";
import { prompts, promptPath } from "@/content/hub/prompts";
import { aiTools, aiToolPath, comparisons, comparisonPath } from "@/content/hub/ai-tools";
import { templates, templatePath, templateCategories } from "@/content/hub/templates";
import { resources, resourcePath } from "@/content/hub/resources";
import { promptCategories, toolCategories, aiCategories, resourceKinds } from "@/content/hub/copy";
import { sectionPath } from "@/lib/hub/sections";

// Every page of content as one list of nodes joined by topics. The internal
// linking engine (related links on each page), site search, /llms.txt, the RSS
// feed and the SEO checks all read this, so a new entry in any registry shows
// up everywhere at once and no page is left without a way in.

export type NodeType = "article" | "tool" | "prompt" | "ai-tool" | "comparison" | "resource" | "template" | "service" | "work" | "film";

export type Node = {
  type: NodeType;
  key: string;
  href: string;
  title: string;
  description: string;
  topics: Topic[];
  category?: string; // display label of its category
  keywords?: string[]; // extra words the search matches
  published?: string;
  updated?: string;
};

// Topics of pages written before the vocabulary existed.
const SERVICE_TOPICS: Record<string, Topic[]> = {
  ai: ["ai-agents", "automation"],
  "ai-art": ["ai-video", "ai-image", "cinematic"],
  "web-design": ["web-design", "ui-ux"],
  "web-dev": ["web-dev", "webgl", "coding"],
  graphic: ["graphic-design", "branding"],
  ux: ["ui-ux", "web-design"],
  motion: ["motion", "ai-video", "logo-animation"],
  "real-estate": ["real-estate", "web-design", "architecture"],
};
const WORK_TOPICS: Record<string, Topic[]> = {
  "modd-ai": ["ai-agents", "automation", "social-media", "marketing"],
  "ala-cekmekoy": ["real-estate", "web-design", "architecture"],
  "ucay-360": ["real-estate", "web-design", "web-dev"],
  "dbh-group": ["web-design", "branding", "real-estate"],
  "the-lock": ["real-estate", "web-design", "architecture"],
  "fidan-property": ["real-estate", "web-design"],
  patika: ["ui-ux", "coding"],
  "web-development-agent": ["ai-agents", "claude-code", "web-dev", "automation"],
  "oneavex-ai-studio": ["ai-video", "motion", "cinematic", "real-estate"],
  "modd-ai-web-experience": ["web-dev", "webgl", "web-design"],
  ecombox: ["ai-video", "marketing", "product"],
  "spatial-3d-web": ["webgl", "3d", "web-dev"],
};
const FILM_TOPICS: Topic[] = ["ai-video", "real-estate", "architecture", "cinematic"];

export const serviceTopics = (s: Service): Topic[] => s.topics ?? SERVICE_TOPICS[s.key] ?? [];
export const guideTopics = (g: Guide): Topic[] => g.topics ?? SERVICE_TOPICS[g.service] ?? [];
export const workTopics = (w: WorkItem): Topic[] => WORK_TOPICS[w.slug] ?? [];

const cache = new Map<Locale, Node[]>();

export function nodes(locale: Locale): Node[] {
  const hit = cache.get(locale);
  if (hit) return hit;
  const list: Node[] = [
    ...guides[locale].items.map<Node>((g) => ({
      type: "article", key: g.key, href: guidePath(locale, g.slug), title: g.h1, description: g.description,
      topics: guideTopics(g), keywords: g.keywords, published: g.published, updated: g.updated,
    })),
    ...tools.map<Node>((t) => ({
      type: "tool", key: t.key, href: toolPath(locale, t), title: t.title[locale], description: t.description[locale],
      topics: t.topics, category: toolCategories[t.category][locale], published: t.published, updated: t.updated,
    })),
    ...prompts.map<Node>((p) => ({
      type: "prompt", key: p.key, href: promptPath(locale, p), title: p.title[locale], description: p.description[locale],
      topics: p.topics, category: promptCategories[p.category][locale], keywords: p.models, published: p.published, updated: p.updated,
    })),
    ...aiTools.map<Node>((t) => ({
      type: "ai-tool", key: t.key, href: aiToolPath(locale, t), title: t.name, description: t.description[locale],
      topics: t.topics, category: aiCategories[t.category][locale], keywords: [t.maker], published: t.published, updated: t.updated,
    })),
    ...comparisons.map<Node>((c) => ({
      type: "comparison", key: c.key, href: comparisonPath(locale, c), title: c.title[locale], description: c.description[locale],
      topics: c.topics, published: c.published, updated: c.updated,
    })),
    ...resources.map<Node>((r) => ({
      type: "resource", key: r.key, href: resourcePath(locale, r), title: r.title[locale], description: r.description[locale],
      topics: r.topics, category: resourceKinds[r.kind][locale], published: r.published, updated: r.updated,
    })),
    ...templates.map<Node>((t) => ({
      type: "template", key: t.key, href: templatePath(locale, t), title: t.title[locale], description: t.description[locale],
      topics: t.topics, category: `${locale === "tr" ? "Site şablonu" : "Website template"}, ${templateCategories[t.category][locale].toLocaleLowerCase(locale)}`,
      keywords: ["html", ...(locale === "tr" ? ["şablon", "site", "tema"] : ["template", "theme", "landing page"])], published: t.published, updated: t.updated,
    })),
    ...services[locale].items.map<Node>((s) => ({
      type: "service", key: s.key, href: servicePath(locale, s.slug), title: s.name, description: s.description,
      topics: serviceTopics(s), keywords: s.terms, updated: s.updated,
    })),
    ...work[locale].items.map<Node>((w) => ({
      type: "work", key: w.slug, href: `/${locale}/work/${w.slug}`, title: w.title, description: w.idea,
      topics: workTopics(w), category: w.category,
    })),
    ...films(locale).map<Node>((f) => ({
      type: "film", key: f.slug, href: sectionPath("films", locale, f.slug), title: f.title, description: f.description,
      topics: FILM_TOPICS, published: f.published, updated: f.published,
    })),
  ];
  cache.set(locale, list);
  return list;
}

// How telling a shared topic is: one that few pages carry says more than one
// that most pages carry.
function weights(list: Node[]) {
  const count = new Map<Topic, number>();
  for (const n of list) for (const t of n.topics) count.set(t, (count.get(t) ?? 0) + 1);
  return (t: Topic) => Math.log(1 + list.length / (count.get(t) ?? 1));
}

// The pages closest to a set of topics, of the types asked for. Deterministic:
// score, then the more recently changed, then the key, so builds agree.
export function related(
  locale: Locale,
  self: { type?: NodeType; key?: string; topics: Topic[] },
  types: NodeType[],
  limit: number,
  options: { prefer?: string[]; exclude?: string[] } = {},
): Node[] {
  const list = nodes(locale);
  const weight = weights(list);
  const mine = new Set(self.topics);
  return list
    .filter((n) => types.includes(n.type) && !(n.type === self.type && n.key === self.key) && !options.exclude?.includes(n.key))
    .map((n) => ({
      n,
      score: n.topics.reduce((sum, t) => sum + (mine.has(t) ? weight(t) : 0), 0) + (options.prefer?.includes(n.key) ? 100 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || (b.n.updated ?? "").localeCompare(a.n.updated ?? "") || a.n.key.localeCompare(b.n.key))
    .slice(0, limit)
    .map((x) => x.n);
}

export const nodeOf = (locale: Locale, type: NodeType, key: string) => nodes(locale).find((n) => n.type === type && n.key === key);
