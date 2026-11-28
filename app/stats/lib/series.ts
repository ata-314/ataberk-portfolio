import type { Range, Unit } from "./range";

// Time buckets in İstanbul time for trend charts and sparklines, with the previous
// period laid over the same buckets so the two can be compared slot by slot.

const DAY = 86_400_000;
const HOUR = 3_600_000;
const TZ_OFFSET = 3 * HOUR;
const MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

export function bucketOf(t: number, unit: Unit) {
  const local = t + TZ_OFFSET;
  if (unit === "hour") return Math.floor(local / HOUR);
  const day = Math.floor(local / DAY);
  if (unit === "day") return day;
  if (unit === "week") return day - ((day + 3) % 7); // Monday
  const d = new Date(local);
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
}

function labels(key: number, unit: Unit): [string, string] {
  if (unit === "hour") {
    const d = new Date(key * HOUR);
    const h = String(d.getUTCHours()).padStart(2, "0");
    return [`${h}:00`, `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} · ${h}:00`];
  }
  if (unit === "month") {
    const y = Math.floor(key / 12);
    return [MONTHS[key % 12], `${MONTHS[key % 12]} ${y}`];
  }
  const d = new Date(key * DAY);
  const short = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
  return [short, unit === "week" ? `${short} haftası` : `${short} ${d.getUTCFullYear()}`];
}

export type Slot = { key: number; label: string; long: string };

export function slots(r: Range): Slot[] {
  const out: Slot[] = [];
  const step = r.unit === "hour" ? HOUR : DAY;
  let last = NaN;
  for (let t = r.since; t <= r.until; t += step) {
    const key = bucketOf(t, r.unit);
    if (key === last) continue;
    last = key;
    const [label, long] = labels(key, r.unit);
    out.push({ key, label, long });
  }
  return out;
}

/**
 * One measure per slot. `value` turns the rows of a slot into a number (count, people,
 * average). Rows from the previous period are shifted forward by the period's length.
 */
export function series<T>(
  r: Range,
  rows: T[],
  at: (row: T) => number,
  value: (rows: T[]) => number,
  prev?: T[],
): { slots: Slot[]; now: number[]; prev: number[] } {
  const ss = slots(r);
  const index = new Map(ss.map((s, i) => [s.key, i]));
  const shift = r.since - r.prevSince;
  const fill = (list: T[], offset: number) => {
    const groups = ss.map(() => [] as T[]);
    for (const row of list) {
      const i = index.get(bucketOf(at(row) + offset, r.unit));
      if (i !== undefined) groups[i].push(row);
    }
    return groups.map(value);
  };
  return { slots: ss, now: fill(rows, 0), prev: prev ? fill(prev, shift) : [] };
}

export const people = <T extends { visitor: string }>(rows: T[]) => new Set(rows.map((r) => r.visitor)).size;
export const time = (row: { created_at: string }) => +new Date(row.created_at);
