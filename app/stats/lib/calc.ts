import { type Browser, type Event, type Visit, avg, count, groupBy, sessionsOf } from "../model";
import { type Data, GOALS } from "./data";
import { series, people, time } from "./series";

// Figures several pages share, computed from a page's Data.

const HOUR = 3_600_000;
const TZ_OFFSET = 3 * HOUR;

/** Visits by weekday (Mon = 0) and hour, in İstanbul time. */
export function hoursGrid(visits: Visit[]) {
  const cells = Array.from({ length: 7 }, () => Array(24).fill(0) as number[]);
  for (const v of visits) {
    const local = time(v) + TZ_OFFSET;
    const day = Math.floor(local / 86_400_000);
    cells[(day + 3) % 7][Math.floor((local % 86_400_000) / HOUR)]++;
  }
  return cells;
}

/** Sessions across all browsers, each with the actions taken inside it. */
export function sessionsWithEvents(list: Browser[], events: Event[]) {
  const byVisitor = groupBy(events, (e) => e.visitor);
  return list.flatMap((b) => {
    const ss = sessionsOf([...b.visits].reverse());
    const es = byVisitor.get(b.id) ?? [];
    return ss.map((s) => {
      const start = time(s[0]);
      const end = time(s[s.length - 1]) + (s[s.length - 1].duration_s ?? 0) * 1000 + 60_000;
      return { visitor: b.id, views: s, events: es.filter((e) => time(e) >= start - 5000 && time(e) <= end) };
    });
  });
}

// A session that saw one page for under 10 seconds and did nothing on it.
const isBounce = (s: ReturnType<typeof sessionsWithEvents>[number]) =>
  s.views.length === 1 && (s.views[0].duration_s ?? 0) < 10 && !s.events.some((e) => e.name !== "section_view" && e.name !== "tab_return");

export function bounce(list: Browser[], events: Event[]) {
  const ss = sessionsWithEvents(list, events);
  return { sessions: ss.length, bounces: ss.filter(isBounce).length };
}

export const goalVisitors = (events: Event[]) => new Set(events.filter((e) => GOALS.has(e.name)).map((e) => e.visitor));

/** The overview's lines: visitors (with the previous period), page views, people who reached out. */
export function trendLines(d: Data) {
  const v = series(d.r, d.visits, time, people, d.before);
  const views = series(d.r, d.visits, time, (rows) => rows.length);
  const goals = series(d.r, d.events.filter((e) => GOALS.has(e.name)), time, people);
  const avgTime = series(d.r, d.list, (b) => time(b.visits[b.visits.length - 1]), (bs) => avg(bs.map((b) => b.total)) ?? 0);
  return { slots: v.slots, visitors: v.now, prevVisitors: v.prev, views: views.now, goals: goals.now, avgTime: avgTime.now };
}

/** Per traffic source: people, their time and scroll, and how many reached out. */
export function sourceTable(d: Data) {
  const goals = goalVisitors(d.events);
  const writers = new Set(d.sent.map((m) => m.visitor).filter(Boolean) as string[]);
  return [...groupBy(d.list, (b) => b.source).entries()]
    .map(([source, bs]) => {
      const scrolls = bs.flatMap((b) => b.visits.map((v) => v.scroll_pct)).filter((n): n is number => n != null);
      const reached = bs.filter((b) => goals.has(b.id) || writers.has(b.id)).length;
      return {
        source,
        people: bs.length,
        views: bs.reduce((s, b) => s + b.visits.length, 0),
        time: avg(bs.map((b) => b.total)),
        scroll: avg(scrolls),
        returning: bs.filter((b) => b.returning).length,
        reached,
      };
    })
    .sort((a, b) => b.people - a.people);
}

/** Weekly cohorts by first visit within the data loaded (up to 8 weeks back). */
export function cohorts(d: Data, weeks = 8) {
  const all = [...d.before, ...d.visits];
  const firstSeen = new Map<string, number>();
  for (const v of all) {
    const t = time(v);
    if (!firstSeen.has(v.visitor) || t < firstSeen.get(v.visitor)!) firstSeen.set(v.visitor, t);
  }
  const week = (t: number) => {
    const day = Math.floor((t + TZ_OFFSET) / 86_400_000);
    return day - ((day + 3) % 7);
  };
  const thisWeek = week(d.now);
  const seen = new Map<string, Set<number>>();
  for (const v of all) seen.set(v.visitor, (seen.get(v.visitor) ?? new Set()).add(week(time(v))));
  const fmt = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", timeZone: "UTC" });
  const rows: { label: string; size: number; back: number[] }[] = [];
  for (let k = weeks - 1; k >= 0; k--) {
    const w = thisWeek - k * 7;
    const members = [...firstSeen.entries()].filter(([, t]) => week(t) === w).map(([id]) => id);
    if (!members.length) continue;
    const back = Array.from({ length: k + 1 }, (_, n) => members.filter((id) => seen.get(id)!.has(w + n * 7)).length);
    rows.push({ label: `${fmt.format(new Date(w * 86_400_000))} haftası`, size: members.length, back });
  }
  return rows;
}

/** A few plain sentences about what stands out this period. Only facts from the data. */
export function insights(d: Data) {
  const out: { text: string; tone: "d" | "g" | "w" }[] = [];
  const pc = (a: number, b: number) => Math.round(((a - b) / b) * 100);
  if (d.prevList.length >= 5) {
    const c = pc(d.list.length, d.prevList.length);
    if (Math.abs(c) >= 10) out.push({ text: `Ziyaretçi sayısı önceki döneme göre %${Math.abs(c)} ${c > 0 ? "arttı" : "azaldı"} (${d.prevList.length} → ${d.list.length}).`, tone: c > 0 ? "g" : "w" });
  }
  const src = sourceTable(d).filter((s) => s.source !== "Direkt / bilinmiyor");
  if (src[0]) out.push({ text: `En çok ziyaretçi getiren kaynak ${src[0].source}: ${src[0].people} kişi.`, tone: "d" });
  const conv = src.filter((s) => s.reached > 0).sort((a, b) => b.reached / b.people - a.reached / a.people)[0];
  if (conv) out.push({ text: `İletişime geçme oranı en yüksek kaynak ${conv.source}: ${conv.people} kişiden ${conv.reached}.`, tone: "g" });
  const cells = hoursGrid(d.visits);
  let best = [0, 0, 0];
  cells.forEach((row, day) => row.forEach((n, h) => { if (n > best[2]) best = [day, h, n]; }));
  if (best[2] >= 3) out.push({ text: `En yoğun saat ${["pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi", "pazar"][best[0]]} ${String(best[1]).padStart(2, "0")}:00 civarı.`, tone: "d" });
  const prevCities = new Set(d.before.map((v) => v.city).filter(Boolean));
  const fresh = count(d.list.map((b) => b.visits[b.visits.length - 1]).filter((v) => v.city && !prevCities.has(v.city)), (v) => v.city);
  if (fresh[0] && fresh[0][1] >= 2) out.push({ text: `Yeni şehir: ${fresh[0][0]} bu dönem ${fresh[0][1]} kişiyle ilk kez göründü.`, tone: "d" });
  const cta = new Set(d.events.filter((e) => e.name === "cta_contact").map((e) => e.visitor));
  const started = new Set(d.events.filter((e) => e.name.endsWith("_start")).map((e) => e.visitor));
  if (cta.size >= 3) out.push({ text: `${cta.size} kişi iletişim butonuna bastı, ${started.size} kişi bir formu doldurmaya başladı, ${goalVisitors(d.events).size} kişi iletişime geçti.`, tone: cta.size > started.size * 3 ? "w" : "d" });
  const errors = d.events.filter((e) => e.name === "js_error").length;
  if (errors >= 3) out.push({ text: `${errors} sayfa hatası kaydedildi; Etkileşim sayfasında listeleniyor.`, tone: "w" });
  return out.slice(0, 6);
}
