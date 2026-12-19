import type { VideoModel } from "@/content/hub/video-models";

// Model comparison: reads the documented facts in content/hub/video-models.ts
// and nothing else. `null` or an empty list means the maker's pages do not
// state it; that is shown as "not stated" and never counted as support.
// Nothing here ranks quality.

export type Model = Pick<
  VideoModel,
  "key" | "name" | "version" | "maker" | "durations" | "aspectRatios" | "resolutions" | "fps" | "textToVideo" | "imageToVideo" | "endFrame" | "referenceImages" | "nativeAudio" | "negativePrompt" | "multiShot" | "cameraControl"
> & { access: Record<string, string>; checked: string; sources: { label: string; url: string }[] };

// Vertical pixels of a resolution label: "1080p" → 1080, "4K" → 2160, "1920x1080" → 1080.
export function pixels(label: string) {
  const s = label.toLowerCase().replace(/\s/g, "");
  const k = s.match(/^(\d)k$/);
  if (k) return ({ "2": 1440, "4": 2160, "8": 4320 } as Record<string, number>)[k[1]] ?? 0;
  const p = s.match(/(\d{3,4})p/);
  if (p) return Number(p[1]);
  const wh = s.match(/(\d{3,5})[x×](\d{3,5})/);
  if (wh) return Math.min(Number(wh[1]), Number(wh[2]));
  return 0;
}
export const maxPixels = (m: Pick<Model, "resolutions">) => Math.max(0, ...m.resolutions.map(pixels));
export const maxDuration = (m: Pick<Model, "durations">) => Math.max(0, ...m.durations);

export const NEEDS = ["textToVideo", "imageToVideo", "endFrame", "referenceImages", "nativeAudio", "negativePrompt", "multiShot", "nativeCamera", "vertical", "landscape", "hd", "duration"] as const;
export type Need = (typeof NEEDS)[number];
// The "must support" filters above the picker are a subset of the same checks.
export const MUSTS: Need[] = ["nativeAudio", "endFrame", "vertical", "hd", "duration"];

// true: the data says yes. false: the data says no. null: not stated.
// `evidence` is the value from the data that decided it.
export type Check = { ok: boolean | null; evidence: string };

export function check(m: Model, need: Need, minDuration = 0): Check {
  const flag = (v: boolean | null): Check => ({ ok: v, evidence: "" });
  switch (need) {
    case "nativeCamera":
      return { ok: m.cameraControl === null ? null : m.cameraControl === "native", evidence: m.cameraControl ?? "" };
    case "vertical":
    case "landscape": {
      const want = need === "vertical" ? "9:16" : "16:9";
      if (!m.aspectRatios.length) return { ok: null, evidence: "" };
      return { ok: m.aspectRatios.includes(want), evidence: m.aspectRatios.join(", ") };
    }
    case "hd": {
      if (!m.resolutions.length) return { ok: null, evidence: "" };
      return { ok: maxPixels(m) >= 1080, evidence: m.resolutions.join(", ") };
    }
    case "duration": {
      if (!m.durations.length) return { ok: null, evidence: "" };
      return { ok: maxDuration(m) >= minDuration, evidence: `${maxDuration(m)} s` };
    }
    default:
      return flag(m[need]);
  }
}

// Models whose data satisfies every need. Not-stated counts as not satisfied.
export function satisfying<T extends Model>(models: T[], needs: Need[], minDuration = 0) {
  return models.filter((m) => needs.every((n) => check(m, n, minDuration).ok === true));
}

// For the "which fits my shot" helper: each model with every check, split into
// those the data confirms, those it rules out and those it leaves open.
export function fit<T extends Model>(models: T[], needs: Need[], minDuration = 0) {
  const rows = models.map((model) => {
    const checks = needs.map((need) => ({ need, ...check(model, need, minDuration) }));
    const status = checks.some((c) => c.ok === false) ? "no" : checks.some((c) => c.ok === null) ? "open" : "yes";
    return { model, checks, status: status as "yes" | "no" | "open" };
  });
  return { yes: rows.filter((r) => r.status === "yes"), open: rows.filter((r) => r.status === "open"), no: rows.filter((r) => r.status === "no") };
}

export const ROWS = ["version", "maker", "access", "durations", "aspectRatios", "resolutions", "fps", "textToVideo", "imageToVideo", "endFrame", "referenceImages", "nativeAudio", "negativePrompt", "multiShot", "cameraControl"] as const;
export type Row = (typeof ROWS)[number];

export type Words = { yes: string; no: string; notStated: string; prompt: string; native: string; seconds: string };

// One cell as text. Empty lists and nulls become "not stated".
export function cell(m: Model, row: Row, locale: string, w: Words): string {
  const list = (items: (string | number)[], suffix = "") => (items.length ? items.map((i) => `${i}${suffix}`).join(", ") : w.notStated);
  const flag = (v: boolean | null) => (v === null ? w.notStated : v ? w.yes : w.no);
  switch (row) {
    case "version": return m.version || w.notStated;
    case "maker": return m.maker || w.notStated;
    case "access": return m.access[locale] || w.notStated;
    case "durations": return list(m.durations, ` ${w.seconds}`);
    case "aspectRatios": return list(m.aspectRatios);
    case "resolutions": return list(m.resolutions);
    case "fps": return list(m.fps);
    case "cameraControl": return m.cameraControl === null ? w.notStated : m.cameraControl === "native" ? w.native : w.prompt;
    default: return flag(m[row]);
  }
}

// The table: one row per fact, flagged when the chosen models do not all agree.
export function table(models: Model[], locale: string, w: Words) {
  return ROWS.map((row) => {
    const cells = models.map((m) => cell(m, row, locale, w));
    return { row, cells, differs: new Set(cells).size > 1 };
  });
}

const esc = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

export function toMarkdown(models: Model[], locale: string, w: Words, labels: Record<Row, string>, head: { feature: string; checked: string; sources: string }) {
  if (!models.length) return "";
  const rows = table(models, locale, w);
  return [
    `| ${esc(head.feature)} | ${models.map((m) => esc(m.name)).join(" | ")} |`,
    `| --- | ${models.map(() => "---").join(" | ")} |`,
    ...rows.map((r) => `| ${esc(labels[r.row])} | ${r.cells.map(esc).join(" | ")} |`),
    `| ${esc(head.checked)} | ${models.map((m) => m.checked).join(" | ")} |`,
    "",
    `${head.sources}:`,
    ...models.flatMap((m) => m.sources.map((s) => `- ${m.name}: [${s.label}](${s.url})`)),
  ].join("\n");
}
