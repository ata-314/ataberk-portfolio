// Website scope calculator. No price is built in: the inputs become RELATIVE
// effort points per phase, with every weight written out below. The weights
// are this tool's stated assumptions for comparing one scope with another;
// they are not measurements and not money.

export const PHASES = ["discovery", "design", "development", "content", "qa"] as const;
export type Phase = (typeof PHASES)[number];
type Points = Record<Phase, number>;

export type SiteType = "onepage" | "corporate" | "realestate" | "portfolio" | "ecommerce" | "webapp";
export type Input = {
  type: SiteType;
  templates: number; // unique page templates
  languages: number;
  content: "ready" | "partial" | "produce";
  design: "template" | "custom" | "motion" | "webgl";
  cms: "none" | "simple" | "full";
  integrations: string[]; // forms | maps | analytics | payments | booking | mlseo
  animation: "none" | "subtle" | "rich" | "scroll";
  seo: "basic" | "full";
  timeline: "flexible" | "normal" | "tight";
};

const p = (discovery: number, design: number, development: number, content: number, qa: number): Points => ({ discovery, design, development, content, qa });

// What a site of each type needs before any page is counted.
export const TYPE: Record<SiteType, Points> = {
  onepage: p(3, 5, 5, 2, 2),
  corporate: p(5, 6, 6, 4, 3),
  realestate: p(5, 7, 8, 5, 3),
  portfolio: p(3, 6, 5, 3, 2),
  ecommerce: p(7, 8, 14, 6, 6),
  webapp: p(9, 9, 20, 3, 8),
};
// Each unique page template after the first.
export const PER_TEMPLATE = p(0.4, 2, 2.5, 1, 0.6);
// How the design level scales the design and development work.
export const DESIGN: Record<Input["design"], { design: number; development: number }> = {
  template: { design: 0.45, development: 0.7 },
  custom: { design: 1, development: 1 },
  motion: { design: 1.25, development: 1.3 },
  webgl: { design: 1.5, development: 1.8 },
};
export const ANIMATION: Record<Input["animation"], Points> = { none: p(0, 0, 0, 0, 0), subtle: p(0, 1, 2, 0, 0.5), rich: p(0.5, 3, 6, 0, 1.5), scroll: p(1, 5, 10, 2, 3) };
// Content readiness scales the content phase.
export const CONTENT: Record<Input["content"], number> = { ready: 0.5, partial: 1.2, produce: 2.4 };
export const CMS: Record<Input["cms"], Points> = { none: p(0, 0, 0, 0, 0), simple: p(0.5, 0.5, 4, 0.5, 1), full: p(1.5, 1, 9, 1, 2.5) };
export const INTEGRATION: Record<string, Points> = {
  forms: p(0.5, 0.3, 2.5, 0, 0.7),
  maps: p(0.2, 0.5, 2, 0.3, 0.4),
  analytics: p(0.3, 0, 1.2, 0, 0.4),
  payments: p(1.5, 1, 8, 0.5, 3),
  booking: p(1, 1, 6, 0.5, 2),
  mlseo: p(0.5, 0, 2, 1.5, 0.8),
};
// Each language after the first repeats this share of the content and QA work,
// plus a fixed amount of routing and switching work once.
export const LANGUAGE = { contentShare: 0.6, qaShare: 0.25, development: 2 };
export const SEO: Record<Input["seo"], Points> = { basic: p(0, 0, 1, 0.5, 0.3), full: p(1.5, 0, 3, 3, 1) };
// A tight date does not add pages, it adds coordination and parallel checking.
export const TIMELINE: Record<Input["timeline"], { discovery: number; qa: number }> = { flexible: { discovery: 1, qa: 1 }, normal: { discovery: 1, qa: 1 }, tight: { discovery: 1.3, qa: 1.35 } };

export const TIERS = [
  { tier: "S", upTo: 45 },
  { tier: "M", upTo: 105 },
  { tier: "L", upTo: 190 },
  { tier: "XL", upTo: Infinity },
] as const;
export type Tier = (typeof TIERS)[number]["tier"];

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Number.isFinite(n) ? Math.round(n) : lo));
const add = (a: Points, b: Points, k = 1) => PHASES.forEach((ph) => (a[ph] += b[ph] * k));
const sum = (a: Points) => PHASES.reduce((s, ph) => s + a[ph], 0);

// A shared link can carry any string; unknown values fall back to the lightest option.
const known = <T extends string>(table: Record<T, unknown>, value: string, fallback: T): T => (Object.prototype.hasOwnProperty.call(table, value) ? (value as T) : fallback);
export const normalise = (i: Input): Input => ({
  type: known(TYPE, i.type, "corporate"),
  templates: clamp(i.templates, 1, 40),
  languages: clamp(i.languages, 1, 12),
  content: known(CONTENT, i.content, "ready"),
  design: known(DESIGN, i.design, "template"),
  cms: known(CMS, i.cms, "none"),
  integrations: Array.isArray(i.integrations) ? i.integrations.filter((k) => Object.prototype.hasOwnProperty.call(INTEGRATION, k)) : [],
  animation: known(ANIMATION, i.animation, "none"),
  seo: known(SEO, i.seo, "basic"),
  timeline: known(TIMELINE, i.timeline, "normal"),
});

export function points(raw: Input): Points {
  const input = normalise(raw);
  const templates = clamp(input.templates, 1, 40);
  const languages = clamp(input.languages, 1, 12);
  const out = { ...TYPE[input.type] };
  add(out, PER_TEMPLATE, templates - 1);
  out.design *= DESIGN[input.design].design;
  out.development *= DESIGN[input.design].development;
  add(out, ANIMATION[input.animation]);
  add(out, CMS[input.cms]);
  for (const key of new Set(input.integrations)) if (INTEGRATION[key]) add(out, INTEGRATION[key]);
  add(out, SEO[input.seo]);
  out.content *= CONTENT[input.content];
  if (languages > 1) {
    out.content += out.content * LANGUAGE.contentShare * (languages - 1);
    out.qa += out.qa * LANGUAGE.qaShare * (languages - 1);
    out.development += LANGUAGE.development;
  }
  out.discovery *= TIMELINE[input.timeline].discovery;
  out.qa *= TIMELINE[input.timeline].qa;
  return out;
}

// The lightest version of the same kind of site: what every driver is measured against.
export const baseline = (type: SiteType): Input => ({ type, templates: 1, languages: 1, content: "ready", design: "template", cms: "none", integrations: [], animation: "none", seo: "basic", timeline: "normal" });

export const DRIVERS = ["templates", "languages", "content", "design", "cms", "integrations", "animation", "seo", "timeline"] as const;
export type Driver = (typeof DRIVERS)[number];

export type Result = {
  total: number;
  tier: Tier;
  phases: { key: Phase; points: number; share: number }[];
  drivers: { key: Driver; points: number; share: number }[]; // top three, largest first
};

export function estimate(raw: Input): Result {
  const input = normalise(raw);
  const pts = points(input);
  const total = sum(pts);
  const base = baseline(input.type);
  // A driver's weight: how much the total falls when only that input goes back to its lightest value.
  const drivers = DRIVERS.map((key) => {
    const without = sum(points({ ...input, [key]: base[key] } as Input));
    return { key, points: total - without, share: total ? (total - without) / total : 0 };
  })
    .filter((d) => d.points > 0.05)
    .sort((a, b) => b.points - a.points)
    .slice(0, 3);
  return {
    total,
    tier: TIERS.find((t) => total <= t.upTo)!.tier,
    phases: PHASES.map((key) => ({ key, points: pts[key], share: total ? pts[key] / total : 0 })),
    drivers,
  };
}
