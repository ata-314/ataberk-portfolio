import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { type Browser, type Item, type Message, type Visit, VERDICT, ago, deviceOf, people, place, secs, when } from "./model";
import { CountUp } from "./ui";
import { Ramp, seq, seqStep } from "./lib/scale";

// Server-rendered building blocks. Motion is CSS (stats.css); numbers count up client-side.

const nf = new Intl.NumberFormat("tr-TR");
export const num = (n: number) => nf.format(n);
const pf = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
export const share = (part: number, whole: number) => (whole > 0 ? `%${pf.format((part / whole) * 100)}` : "–");
export const delta = (now: number, prev: number) => (prev ? Math.round(((now - prev) / prev) * 100) : null);
export const visitorHref = (id: string) => `/stats/v/${id}`;
const i = (n: number) => ({ "--i": n }) as CSSProperties;

export function Card({ title, hint, action, children, className = "" }: {
  title?: string; hint?: ReactNode; action?: { href: string; label: string } | ReactNode; children: ReactNode; className?: string;
}) {
  const link = action && typeof action === "object" && "href" in action ? (action as { href: string; label: string }) : null;
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <div className="card-head">
          <div>
            {title && <h2>{title}</h2>}
            {hint && <p>{hint}</p>}
          </div>
          {link ? <Link prefetch={false} href={link.href} className="card-link">{link.label} →</Link> : (action as ReactNode)}
        </div>
      )}
      {children}
    </section>
  );
}

/** A tiny line of the period, for the corner of a tile. */
export function Spark({ values, goal }: { values: number[]; goal?: boolean }) {
  if (values.length < 2 || values.every((v) => !v)) return null;
  const W = 88, H = 32, max = Math.max(...values, 1);
  const pts = values.map((v, k) => [(k / (values.length - 1)) * W, H - 2 - (v / max) * (H - 4)]);
  const d = pts.map(([x, y], k) => `${k ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const color = goal ? "var(--goal)" : "var(--data)";
  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" preserveAspectRatio="none">
      <path className="area" d={`${d} L${W},${H} L0,${H} Z`} fill={color} opacity=".16" />
      <path className="line" d={d} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" pathLength={1} style={{ "--len": 1 } as CSSProperties} />
    </svg>
  );
}

/** One headline figure, its change against the previous period of the same length, and a sparkline. */
export function Kpi({ label, value, now, prev, goal, invert, hint, spark }: {
  label: string; value: string; now?: number; prev?: number; goal?: boolean; invert?: boolean; hint?: ReactNode; spark?: number[];
}) {
  const d = now !== undefined && prev !== undefined ? delta(now, prev) : null;
  const good = d === null || d === 0 ? null : invert ? d < 0 : d > 0;
  return (
    <section className="card kpi">
      {spark && <Spark values={spark} goal={goal} />}
      <span className="kpi-label"><i className={goal ? "g" : ""} aria-hidden="true" />{label}</span>
      <span className={`kpi-value ${goal && now ? "g" : ""}`}><CountUp text={value} /></span>
      <span className="kpi-foot">
        {d !== null && (
          <span className={`delta ${d === 0 ? "flat" : good ? "up" : "down"}`} title="Önceki aynı uzunluktaki döneme göre">
            {d > 0 ? "↑" : d < 0 ? "↓" : "→"} %{Math.abs(d)}
          </span>
        )}
        {hint ?? (d !== null ? "önceki döneme göre" : prev === 0 && now ? "önceki dönemde yoktu" : "")}
      </span>
    </section>
  );
}

export type Row = { k: ReactNode; n: number; title?: string; href?: string; external?: boolean };
/** Ranked rows with a proportional bar behind each; the rest fold away. */
export function BarList({ rows, total, limit = 8, unit, goal, empty, plain }: {
  rows: Row[] | [string, number][]; total?: number; limit?: number; unit?: string; goal?: boolean; empty?: ReactNode; plain?: boolean;
}) {
  const list: Row[] = rows.map((r) => (Array.isArray(r) ? { k: r[0], n: r[1] } : r));
  if (!list.length || list.every((r) => !r.n)) return <Empty>{empty}</Empty>;
  const sum = total ?? list.reduce((a, r) => a + r.n, 0);
  const top = Math.max(...list.map((r) => r.n));
  const item = (r: Row, k: number) => (
    <li key={k} title={r.title ?? (typeof r.k === "string" ? r.k : undefined)} style={i(k)}>
      <span className="fill" style={{ width: `${(r.n / top) * 100}%` }} aria-hidden="true" />
      <span className="lbl">
        {r.href ? (
          r.external ? <a href={r.href} target="_blank" rel="noreferrer">{r.k}</a> : <Link prefetch={false} href={r.href}>{r.k}</Link>
        ) : r.k}
      </span>
      <span className="val">{num(r.n)}{unit ? ` ${unit}` : ""}{!plain && <small>{share(r.n, sum)}</small>}</span>
    </li>
  );
  return (
    <>
      <ul className={`bars ${goal ? "goal" : ""}`}>{list.slice(0, limit).map(item)}</ul>
      {list.length > limit && (
        <details className="more">
          <summary>{`${list.length - limit} tane daha`}</summary>
          <ul className={`bars ${goal ? "goal" : ""}`}>{list.slice(limit).map((r, k) => item(r, k + limit))}</ul>
        </details>
      )}
    </>
  );
}

export function Empty({ children }: { children?: ReactNode }) {
  return <div className="empty">{children ?? "Bu dönem için henüz veri yok."}</div>;
}

export function Pill({ children, tone }: { children: ReactNode; tone?: "d" | "g" | "w" | "b" }) {
  return <span className={`pill ${tone ?? ""}`}>{children}</span>;
}

/** Steps against a base; each row also says how many were lost since the step before. */
export function Funnel({ rows, base, unit = "kişi", empty }: { rows: { k: string; n: number; goal?: boolean }[]; base: number; unit?: string; empty?: ReactNode }) {
  if (!base) return <Empty>{empty}</Empty>;
  return (
    <div className="funnel">
      {rows.map((r, k) => {
        const prev = k ? rows[k - 1].n : base;
        const lost = prev > 0 && r.n < prev ? Math.round(((prev - r.n) / prev) * 100) : 0;
        return (
          <div key={r.k} className={`f-row ${r.goal ? "goal" : ""}`} style={i(k)}>
            <span>{r.k}</span>
            <span className="n"><b>{num(r.n)}</b> {unit} · {share(r.n, base)}{k > 0 && lost > 0 && <span className="drop">−%{lost}</span>}</span>
            <span className="f-bar"><i style={{ width: `${Math.min(100, Math.max(r.n ? 1.5 : 0, (r.n / base) * 100))}%` }} /></span>
          </div>
        );
      })}
    </div>
  );
}

export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  const shown = rows.filter(([, v]) => v != null && v !== "" && v !== false);
  if (!shown.length) return <Empty />;
  return (
    <dl className="facts">
      {shown.map(([k, v]) => (
        <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}

const DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
/** Visits by weekday and hour (İstanbul). */
export function Hours({ cells }: { cells: number[][] }) {
  const max = Math.max(0, ...cells.flat());
  if (!max) return <Empty />;
  return (
    <div>
      <div className="hours">
        <span />
        {Array.from({ length: 24 }, (_, h) => <span key={h} className="h">{h % 3 === 0 ? h : ""}</span>)}
        {DAYS.map((name, d) => (
          <div key={name} style={{ display: "contents" }}>
            <span className="d">{name}</span>
            {cells[d].map((n, h) => (
              <span key={h} className="c" style={{ background: seq(n, max), ...i(d + h) }} title={`${name} ${String(h).padStart(2, "0")}:00 · ${num(n)} ziyaret`} />
            ))}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12 }}><Ramp low="Az ziyaret" high="Çok ziyaret" /></div>
    </div>
  );
}

/** Weekly cohorts: of the people first seen in a week, the share seen again N weeks later. */
export function Cohort({ rows, weeks }: { rows: { label: string; size: number; back: number[] }[]; weeks: number }) {
  if (!rows.length) return <Empty />;
  return (
    <div className="cohort" style={{ gridTemplateColumns: `128px repeat(${weeks}, minmax(0, 1fr))` }}>
      <span className="hd" />
      {Array.from({ length: weeks }, (_, w) => <span key={w} className="hd">{w === 0 ? "Hafta 0" : `+${w}`}</span>)}
      {rows.map((r, k) => (
        <div key={r.label} style={{ display: "contents" }}>
          <span className="lab">{r.label}<small>{num(r.size)} yeni kişi</small></span>
          {Array.from({ length: weeks }, (_, w) => {
            if (w >= r.back.length) return <span key={w} />;
            if (w === 0) return <span key={w} className="c hi" style={{ background: "var(--seq-4)", ...i(k) }}>{num(r.size)}</span>;
            const p = r.size ? r.back[w] / r.size : 0;
            return (
              <span key={w} className={`c ${seqStep(p, 0.2) >= 3 ? "hi" : ""}`} style={{ background: seq(p, 0.2), ...i(k + w) }} title={`${r.back[w]} kişi döndü`}>
                {r.back[w] ? share(r.back[w], r.size) : ""}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** The home page as a strip of sections, each tinted by the share of people who reached it. */
export function Reach({ rows, base }: { rows: { k: string; n: number }[]; base: number }) {
  if (!base) return <Empty>Bölüm takibi yeni ziyaretlerle dolacak.</Empty>;
  return (
    <div className="reach">
      {rows.map((r, k) => (
        <div key={r.k} className={`r ${seqStep(r.n, base) >= 3 ? "hi" : ""}`} style={{ "--c": seq(r.n, base), ...i(k) } as CSSProperties}>
          <span>{r.k}</span>
          <span><b>{share(r.n, base)}</b><small>{num(r.n)} kişi</small></span>
        </div>
      ))}
    </div>
  );
}

/** A speed measure banded the way Google's Web Vitals are, shown at the 75th percentile. */
export function Vital({ label, values, good, poor, hint }: { label: string; values: number[]; good: number; poor: number; hint: string }) {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const p75 = s[Math.min(s.length - 1, Math.floor(s.length * 0.75))];
  const ok = s.filter((v) => v <= good).length;
  const bad = s.filter((v) => v > poor).length;
  const mid = s.length - ok - bad;
  const tone = p75 <= good ? "ok" : p75 <= poor ? "mid" : "poor";
  const ms = (v: number) => (v >= 1000 ? `${pf.format(v / 1000)} sn` : `${v} ms`);
  return (
    <div className="vital">
      <span>{label}<br /><span className="muted small">{hint} · {num(s.length)} ölçüm</span></span>
      <b className={tone}>{ms(p75)}</b>
      <span className="stack" aria-label={`İyi ${ok}, orta ${mid}, yavaş ${bad}`}>
        {ok > 0 && <i className="ok" style={{ width: `${(ok / s.length) * 100}%`, ...i(0) }} />}
        {mid > 0 && <i className="mid" style={{ width: `${(mid / s.length) * 100}%`, ...i(1) }} />}
        {bad > 0 && <i className="poor" style={{ width: `${(bad / s.length) * 100}%`, ...i(2) }} />}
      </span>
      <span className="muted small" style={{ gridColumn: "1 / -1" }}>
        İyi {share(ok, s.length)} · orta {share(mid, s.length)} · yavaş {share(bad, s.length)} · eşikler {ms(good)} / {ms(poor)}
      </span>
    </div>
  );
}

/** The latest page views and actions, newest first. */
export function Feed({ items, who, now, max = 120 }: { items: Item[]; who: (v: string) => { label: string; detail: string }; now: number; max?: number }) {
  if (!items.length) return <Empty>Bu dönemde hareket yok.</Empty>;
  return (
    <ol className="feed">
      {items.slice(0, max).map((it, k) => {
        const w = who(it.visitor);
        return (
          <li key={k} style={i(k)}>
            <span className={`dot ${it.tone}`} aria-hidden="true" />
            <span>
              <Link prefetch={false} href={visitorHref(it.visitor)} className="who">{w.label}</Link>
              <span className="what"> {it.what}</span>
              <span className="sub">{[it.path, w.detail].filter(Boolean).join(" · ")}</span>
            </span>
            <time title={when(it.at)}>{ago(it.at, now)}</time>
          </li>
        );
      })}
    </ol>
  );
}

export function MessageBody({ m }: { m: Message }) {
  return (
    <div className="small" style={{ lineHeight: 1.6 }}>
      <div className="pills" style={{ marginBottom: 10 }}>
        {m.email && <a className="pill d" href={`mailto:${m.email}`}>{m.email}</a>}
        {m.phone && <a className="pill d" href={`tel:${m.phone}`}>{m.phone}</a>}
        {m.company && <Pill>{m.company}</Pill>}
        <Pill>{[m.city, m.country].filter(Boolean).join(", ") || "Konum bilinmiyor"}</Pill>
        {m.device && <Pill>{m.device}</Pill>}
        {m.visitor && <Link prefetch={false} className="pill g" href={visitorHref(m.visitor)}>Ziyaretçi sayfası →</Link>}
      </div>
      <p style={{ whiteSpace: "pre-wrap", margin: 0, fontSize: 14 }}>{m.message}</p>
      {m.mail_error && <p className="err" style={{ marginTop: 10 }}>{m.mail_error}</p>}
    </div>
  );
}

export function VisitRows({ visits }: { visits: Visit[] }) {
  return (
    <div className="tbl-wrap" style={{ margin: "8px 0 0", borderTop: 0 }}>
      <table className="tbl">
        <thead><tr><th>Zaman</th><th>Sayfa</th><th className="n">Süre</th><th className="n">Kaydırma</th><th>Yer</th><th>Cihaz</th></tr></thead>
        <tbody>
          {visits.map((v, k) => (
            <tr key={v.id} style={i(k)}>
              <td className="nw muted">{when(v.created_at)}</td>
              <td className="trunc">{v.path}</td>
              <td className="n">{secs(v.duration_s)}</td>
              <td className="n">{v.scroll_pct == null ? "–" : `%${v.scroll_pct}`}</td>
              <td className="nw">{place(v)}</td>
              <td className="nw muted">{deviceOf(v)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Everyone who opened one personal link, each judged against those before. */
export function People({ visits }: { visits: Visit[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {people(visits).map((p, k) => {
        const v = p.visits[p.visits.length - 1];
        const tone = p.verdict === "first" ? "g" : p.verdict === "same" ? undefined : p.verdict === "maybe" ? "w" : "b";
        return (
          <div key={v.visitor}>
            <div className="pills" style={{ alignItems: "center" }}>
              <Link prefetch={false} href={visitorHref(v.visitor)} className="row-link">{`${k + 1}. kişi`}</Link>
              <Pill tone={tone}>{VERDICT[p.verdict][0]}</Pill>
            </div>
            <p className="muted small" style={{ margin: "6px 0 0" }}>{`${deviceOf(v)} · ${place(v)} · ilk: ${when(v.created_at)} · ${p.visits.length} sayfa`}</p>
            <VisitRows visits={p.visits} />
          </div>
        );
      })}
    </div>
  );
}

/** Visitors as a table, newest first; each row opens the person's page. */
export function VisitorTable({ list, label, wrote, now }: { list: Browser[]; label: (id: string, ref?: string | null) => string; wrote: Set<string>; now: number }) {
  if (!list.length) return <Empty>Bu filtreye uyan ziyaretçi yok.</Empty>;
  return (
    <div className="tbl-wrap">
      <table className="tbl">
        <thead><tr><th>Kişi</th><th>Yer</th><th>Cihaz</th><th>Kaynak</th><th className="n">Sayfa</th><th className="n">Süre</th><th className="n">Son görülme</th></tr></thead>
        <tbody>
          {list.map((b, k) => {
            const first = b.visits[b.visits.length - 1];
            return (
              <tr key={b.id} style={i(k)}>
                <td>
                  <Link prefetch={false} className="row-link" href={visitorHref(b.id)}>{label(b.id, first.ref)}</Link>
                  <div className="pills" style={{ marginTop: 4 }}>
                    {first.ref && <Pill tone="g">Kişiye özel link</Pill>}
                    {wrote.has(b.id) && <Pill tone="g">Form gönderdi</Pill>}
                    {b.returning && <Pill tone="d">{b.sessions > 1 ? `${b.sessions} oturum` : "Tekrar gelen"}</Pill>}
                    {b.sharedNet > 0 && <Pill>{`Aynı ağdan +${b.sharedNet}`}</Pill>}
                    {b.datacenter && <Pill tone="w">Veri merkezi</Pill>}
                  </div>
                </td>
                <td className="nw">{place(first)}</td>
                <td className="nw muted">{deviceOf(first)}</td>
                <td className="nw">{b.source}</td>
                <td className="n">{num(b.visits.length)}</td>
                <td className="n">{secs(b.total)}</td>
                <td className="n muted">{ago(b.visits[0].created_at, now)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
