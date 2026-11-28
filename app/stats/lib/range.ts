// The dashboard's period (?r=) and trend grouping (?g=), read from the URL on every page.
// The old ?gun=1|7|30|90 links still work.

export const RANGES = [
  { key: "bugun", label: "Bugün", days: 0 },
  { key: "7", label: "7 gün", days: 7 },
  { key: "30", label: "30 gün", days: 30 },
  { key: "90", label: "90 gün", days: 90 },
  { key: "365", label: "12 ay", days: 365 },
] as const;

export const GROUPS = [
  { key: "gun", label: "Gün", unit: "day" },
  { key: "hafta", label: "Hafta", unit: "week" },
  { key: "ay", label: "Ay", unit: "month" },
] as const;

export type Unit = "hour" | "day" | "week" | "month";
export type Range = {
  r: string;
  g: string;
  label: string;
  days: number;
  since: number;
  prevSince: number;
  until: number;
  unit: Unit;
};
export type Search = Record<string, string | string[] | undefined>;

const DAY = 86_400_000;
const TZ_OFFSET = 3 * 3_600_000; // Europe/Istanbul, no DST

/** Midnight today in İstanbul, as a UTC instant. */
export function startOfToday(now = Date.now()) {
  const local = now + TZ_OFFSET;
  return local - (local % DAY) - TZ_OFFSET;
}

export function readRange(sp: Search): Range {
  const legacy = { "1": "bugun", "7": "7", "30": "30", "90": "90" }[String(sp.gun ?? "")];
  const rr = RANGES.find((x) => x.key === (sp.r ?? legacy)) ?? RANGES[2];
  const until = Date.now();
  const since = rr.days === 0 ? startOfToday(until) : startOfToday(until) - (rr.days - 1) * DAY;
  const prevSince = since - (until - since);
  const auto = rr.days >= 365 ? GROUPS[2] : rr.days >= 90 ? GROUPS[1] : GROUPS[0];
  const gg = GROUPS.find((x) => x.key === sp.g) ?? auto;
  return { r: rr.key, g: gg.key, label: rr.label, days: rr.days, since, prevSince, until, unit: rr.days === 0 ? "hour" : gg.unit };
}

/** "?r=30&g=gun" — keeps the period when moving between pages. */
export const qs = (range: Range, extra: Record<string, string> = {}) =>
  `?${new URLSearchParams({ r: range.r, g: range.g, ...extra })}`;

export const periodText = (r: Range) => (r.days === 0 ? "bugün" : r.days === 365 ? "son 12 ay" : `son ${r.days} gün`);
