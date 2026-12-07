import { cache } from "react";
import { isSignedIn } from "@/lib/track/auth";
import { sql } from "@/lib/track/db";
import {
  type Browser, type Event, type LinkRow, type Message, type Visit, browsers, labeler, place, reach,
} from "../model";
import { type Range, readRange } from "./range";

// Everything a /stats page reads, fetched once per request and period: this period and
// the one before it (for the change arrows), every personal-link visit, links and messages.
// Signed out, nothing is queried.

type Rows = {
  recent: Visit[];
  recentEvents: Event[];
  tagged: Visit[];
  links: LinkRow[];
  messages: Message[];
};

const fetchRows = cache(async (rkey: string): Promise<Rows> => {
  if (!(await isSignedIn())) return { recent: [], recentEvents: [], tagged: [], links: [], messages: [] };
  const r = readRange({ r: rkey });
  const from = new Date(r.prevSince).toISOString();
  const db = sql();
  const [recent, recentEvents, tagged, links, messages] = (await Promise.all([
    db`select * from visits where created_at >= ${from} order by created_at desc limit 40000`,
    db`select * from events where created_at >= ${from} order by created_at desc limit 60000`,
    db`select * from visits where ref is not null order by created_at desc limit 5000`,
    db`select slug, label, note, created_at from links order by created_at desc`,
    db`select * from messages order by created_at desc limit 500`,
  ])) as [Visit[], Event[], Visit[], LinkRow[], Message[]];
  return { recent, recentEvents, tagged, links, messages };
});

export type Data = Rows & {
  r: Range;
  now: number;
  visits: Visit[];
  before: Visit[];
  events: Event[];
  prevEvents: Event[];
  list: Browser[];
  prevList: Browser[];
  sent: Message[];
  prevSent: Message[];
  goalPeople: number;
  prevGoalPeople: number;
  label: (visitor: string, ref?: string | null) => string;
  who: (visitor: string) => { label: string; detail: string };
};

export async function load(r: Range): Promise<Data> {
  const rows = await fetchRows(r.r);
  const t = (x: { created_at: string }) => +new Date(x.created_at);
  const inRange = <T extends { created_at: string }>(xs: T[]) => xs.filter((x) => t(x) >= r.since);
  const inPrev = <T extends { created_at: string }>(xs: T[]) => xs.filter((x) => t(x) >= r.prevSince && t(x) < r.since);

  const visits = inRange(rows.recent);
  const before = inPrev(rows.recent);
  const events = inRange(rows.recentEvents);
  const prevEvents = inPrev(rows.recentEvents);
  const label = labeler(rows.messages, rows.links);
  const latest = new Map<string, Visit>();
  for (const v of [...rows.recent, ...rows.tagged]) if (!latest.has(v.visitor)) latest.set(v.visitor, v);
  const goals = (es: Event[]) => new Set(es.filter((e) => GOALS.has(e.name)).map((e) => e.visitor)).size;

  return {
    ...rows,
    r,
    now: r.until,
    visits,
    before,
    events,
    prevEvents,
    list: browsers(visits),
    prevList: browsers(before),
    sent: inRange(rows.messages),
    prevSent: inPrev(rows.messages),
    goalPeople: goals(events),
    prevGoalPeople: goals(prevEvents),
    label,
    who: (visitor) => {
      const v = latest.get(visitor);
      return { label: label(visitor, v?.ref), detail: v ? `${place(v)} · ${v.device} · ${v.browser}` : "" };
    },
  };
}

/** Actions that count as reaching out: a sent form or request, WhatsApp, the email link. */
export const GOALS = new Set(["form_sent", "builder_sent", "quick_sent", "whatsapp", "email", "audit_sent", "checklist_sent"]);

/** Distinct people per event name, for funnels. */
export const stepPeople = (events: Event[]) => new Map(reach(events, (e) => e.name));
