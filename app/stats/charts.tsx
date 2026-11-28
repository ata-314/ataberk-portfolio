"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import world from "@/content/stats/world-paths.json";
import provinces from "@/content/stats/turkey-paths.json";
import { Ramp, seq } from "./lib/scale";

// Interactive charts: trend lines with the previous period, column charts, and maps.
// Plain SVG, sized by viewBox; colours come from the dashboard's CSS variables.

const nf = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
const num = (n: number) => nf.format(n);

function niceMax(v: number) {
  if (v <= 4) return 4;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

// Monotone cubic through the points (no overshoot below zero or above a peak).
function smooth(pts: [number, number][]) {
  if (pts.length < 2) return pts.length ? `M${pts[0][0]},${pts[0][1]}` : "";
  const n = pts.length;
  const dx = pts.slice(1).map((p, i) => p[0] - pts[i][0]);
  const m = pts.slice(1).map((p, i) => (p[1] - pts[i][1]) / dx[i]);
  const t = pts.map((_, i) => (i === 0 ? m[0] : i === n - 1 ? m[n - 2] : m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2));
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) { t[i] = 0; t[i + 1] = 0; continue; }
    const a = t[i] / m[i], b = t[i + 1] / m[i], s = a * a + b * b;
    if (s > 9) { const k = 3 / Math.sqrt(s); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i]; }
  }
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    d += ` C${pts[i][0] + h},${pts[i][1] + t[i] * h} ${pts[i + 1][0] - h},${pts[i + 1][1] - t[i + 1] * h} ${pts[i + 1][0]},${pts[i + 1][1]}`;
  }
  return d;
}

export type Line = { key: string; name: string; color: string; values: number[]; prev?: number[]; unit?: string; total?: string; off?: boolean };

/** Several measures over time; the first one also shows its previous period, dashed. */
export function Trend({ slots, lines, height = 260, format = num }: {
  slots: { label: string; long: string }[]; lines: Line[]; height?: number; format?: (n: number) => string;
}) {
  const [hidden, setHidden] = useState(() => new Set(lines.filter((l) => l.off).map((l) => l.key)));
  const [showPrev, setShowPrev] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const shown = lines.filter((l) => !hidden.has(l.key));
  const W = 900, H = height, L = 38, R = 10, T = 12, B = 28;
  const n = slots.length;
  const x = (i: number) => (n === 1 ? (L + W - R) / 2 : L + (i * (W - L - R)) / (n - 1));
  const lead = shown[0];
  const max = niceMax(Math.max(1, ...shown.flatMap((l) => l.values), ...(showPrev && lead?.prev ? lead.prev : [])));
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const every = Math.ceil(n / Math.max(3, Math.floor(W / 80)));
  const toggle = (k: string) => setHidden((s) => { const c = new Set(s); if (c.has(k)) c.delete(k); else if (shown.length > 1) c.add(k); return c; });

  return (
    <div>
      <div className="chart-legend">
        {lines.map((l) => (
          <button key={l.key} type="button" aria-pressed={!hidden.has(l.key)} onClick={() => toggle(l.key)}>
            <span className="sw" style={{ background: l.color }} />{l.name}{l.total && <b>{l.total}</b>}
          </button>
        ))}
        {lines[0]?.prev && (
          <button type="button" aria-pressed={showPrev} onClick={() => setShowPrev((v) => !v)}>
            <span className="sw dash" />Önceki dönem
          </button>
        )}
      </div>
      <div className="chart" onMouseLeave={() => setHover(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Zaman grafiği">
          <defs>
            {shown.map((l) => (
              <linearGradient key={l.key} id={`g-${l.key}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={l.color} stopOpacity=".28" />
                <stop offset="1" stopColor={l.color} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          {[0, max / 2, max].map((t) => (
            <g key={t}>
              <line className="grid-line" x1={L} x2={W - R} y1={y(t)} y2={y(t)} />
              <text className="axis" x={L - 8} y={y(t) + 4} textAnchor="end">{format(Math.round(t))}</text>
            </g>
          ))}
          {slots.map((s, i) => i % every === 0 && (
            <text key={i} className="axis" x={x(i)} y={H - 8} textAnchor="middle">{s.label}</text>
          ))}
          {showPrev && lead?.prev && <path className="prev" d={smooth(lead.prev.map((v, i) => [x(i), y(v)]))} />}
          {shown.map((l, k) => {
            const pts = l.values.map((v, i) => [x(i), y(v)] as [number, number]);
            const d = smooth(pts);
            return (
              <g key={l.key} style={{ "--e": `${k * 120}ms` } as CSSProperties}>
                {k === 0 && <path className="area" d={`${d} L${x(n - 1)},${y(0)} L${x(0)},${y(0)} Z`} fill={`url(#g-${l.key})`} />}
                <path className="line" d={d} fill="none" stroke={l.color} strokeWidth={k === 0 ? 2.4 : 1.8} strokeLinecap="round" pathLength={1} style={{ "--len": 1 } as CSSProperties} />
              </g>
            );
          })}
          {hover !== null && (
            <g>
              <line className="cross" x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} />
              {shown.map((l) => <circle key={l.key} className="knob" cx={x(hover)} cy={y(l.values[hover])} r={4.5} fill={l.color} />)}
            </g>
          )}
          {slots.map((_, i) => {
            const w = n === 1 ? W - L - R : (W - L - R) / (n - 1);
            return <rect key={i} className="hit" x={x(i) - w / 2} y={0} width={w} height={H - B} onMouseEnter={() => setHover(i)} />;
          })}
        </svg>
        {hover !== null && (
          <div className="tip" style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(Math.max(...shown.map((l) => l.values[hover]))) / H) * 100}%` }}>
            <div className="muted">{slots[hover].long}</div>
            {shown.map((l) => (
              <div key={l.key} className="row"><span className="sw" style={{ background: l.color }} /><b>{format(l.values[hover])}</b> {l.name.toLocaleLowerCase("tr")}</div>
            ))}
            {showPrev && lead?.prev && <div className="row muted"><span className="sw dash" />önceki: {format(lead.prev[hover] ?? 0)}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

/** One measure as columns, with a tooltip. */
export function Columns({ points, color = "var(--data)", name, height = 200 }: { points: { label: string; long: string; value: number }[]; color?: string; name: string; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 900, H = height, L = 34, B = 26, T = 8;
  const max = niceMax(Math.max(1, ...points.map((p) => p.value)));
  const step = (W - L) / Math.max(1, points.length);
  const bw = Math.max(2, Math.min(30, step - 3));
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const every = Math.ceil(points.length / Math.max(3, Math.floor(W / 70)));
  return (
    <div className="chart" onMouseLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${name} grafiği`}>
        {[0, max / 2, max].map((t) => (
          <g key={t}>
            <line className="grid-line" x1={L} x2={W} y1={y(t)} y2={y(t)} />
            <text className="axis" x={L - 8} y={y(t) + 4} textAnchor="end">{num(Math.round(t))}</text>
          </g>
        ))}
        {points.map((p, i) => {
          const bx = L + i * step + (step - bw) / 2;
          const h = Math.max(p.value ? 2 : 0, H - B - y(p.value));
          return (
            <g key={i}>
              <rect className="hit" x={L + i * step} y={T} width={step} height={H - T - B} onMouseEnter={() => setHover(i)} />
              <rect className={`bar ${hover === i ? "on" : ""}`} x={bx} y={H - B - h} width={bw} height={h} rx={Math.min(4, bw / 2)} fill={color} pointerEvents="none" style={{ "--i": i } as CSSProperties} />
              {i % every === 0 && <text className="axis" x={L + i * step + step / 2} y={H - 8} textAnchor="middle">{p.label}</text>}
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div className="tip" style={{ left: `${((L + hover * step + step / 2) / W) * 100}%`, top: `${(y(points[hover].value) / H) * 100}%` }}>
          <div className="muted">{points[hover].long}</div>
          <div className="row"><span className="sw" style={{ background: color }} /><b>{num(points[hover].value)}</b> {name.toLocaleLowerCase("tr")}</div>
        </div>
      )}
    </div>
  );
}

type Tip = { x: number; y: number; title: string; lines: string[] } | null;
function useTip() {
  const [tip, setTip] = useState<Tip>(null);
  const move = (e: React.MouseEvent, title: string, lines: string[]) => {
    const box = (e.currentTarget as SVGElement).ownerSVGElement!.parentElement!.getBoundingClientRect();
    setTip({ x: e.clientX - box.left, y: e.clientY - box.top, title, lines });
  };
  const el = tip && (
    <div className="tip" style={{ left: tip.x, top: tip.y }}>
      <b>{tip.title}</b>
      {tip.lines.map((l) => <div key={l}>{l}</div>)}
    </div>
  );
  return { move, clear: () => setTip(null), el };
}

const W0 = world.w, H0 = world.h, LAT0 = world.lat0;
const project = (lat: number, lon: number): [number, number] => [((lon + 180) * W0) / 360, ((LAT0 - lat) * W0) / 360];
const VIEWS = {
  dunya: [0, 0, W0, H0],
  avrupa: [425, 34, 254, 100],
  turkiye: [558, 108, 84, 33],
} as const;

/** Countries shaded by visitors, with a dot per city (sized by people, pulsing when live). */
export function WorldMap({ countries, points, initial = "dunya" }: {
  countries: { code: string; name: string; n: number; goals: number }[];
  points: { lat: number; lon: number; n: number; title: string; live?: boolean }[];
  initial?: keyof typeof VIEWS;
}) {
  const [view, setView] = useState<keyof typeof VIEWS>(initial);
  const [box, setBox] = useState<number[]>([...VIEWS[initial]]);
  const from = useRef(box);
  const { move, clear, el } = useTip();
  useEffect(() => {
    const to = VIEWS[view];
    const start = performance.now();
    const a = from.current;
    let f = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 700);
      const e = 1 - Math.pow(1 - k, 4);
      const b = a.map((v, i) => v + (to[i] - v) * e);
      from.current = b;
      setBox(b);
      if (k < 1) f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, [view]);
  const by = new Map(countries.map((c) => [c.code, c]));
  const max = Math.max(0, ...countries.map((c) => c.n));
  const pmax = Math.max(1, ...points.map((p) => p.n));
  const zoom = W0 / box[2];
  return (
    <div>
      <div className="chart-legend" style={{ justifyContent: "space-between" }}>
        <span className="seg" role="group" aria-label="Harita görünümü">
          {([["dunya", "Dünya"], ["avrupa", "Avrupa"], ["turkiye", "Türkiye"]] as const).map(([k, t]) => (
            <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)} style={view === k ? { background: "var(--thumb)", borderRadius: 9 } : undefined}>{t}</button>
          ))}
        </span>
        <Ramp low="Az ziyaretçi" high="Çok" />
      </div>
      <div className="chart" onMouseLeave={clear}>
        <svg viewBox={box.join(" ")} className="map-svg" role="img" aria-label="Ülkelere göre ziyaretçi haritası" style={{ aspectRatio: `${W0} / ${H0}` }} preserveAspectRatio="xMidYMid meet">
          {world.countries.map((c, i) => {
            const r = by.get(c.id);
            return (
              <path key={c.name + i} d={c.path} fill={seq(r?.n ?? 0, max)} style={{ "--i": i % 60, strokeWidth: 0.6 / zoom } as CSSProperties}
                onMouseMove={(e) => move(e, r?.name ?? c.name, [`${num(r?.n ?? 0)} ziyaretçi`, ...(r?.goals ? [`${num(r.goals)} iletişime geçen`] : [])])} />
            );
          })}
          {points.map((p, i) => {
            const [px, py] = project(p.lat, p.lon);
            const rad = (1.6 + Math.sqrt(p.n / pmax) * 5) / Math.sqrt(zoom);
            return (
              <g key={i} style={{ "--i": i % 60 } as CSSProperties}>
                <circle className="pt halo" cx={px} cy={py} r={rad * 2.2} />
                <circle className="pt" cx={px} cy={py} r={rad} style={{ strokeWidth: 0.8 / zoom }} />
                {p.live && <circle className="ping" cx={px} cy={py} r={3} style={{ strokeWidth: 1.5 / zoom }} />}
                <circle cx={px} cy={py} r={rad * 2.2} fill="transparent" onMouseMove={(e) => move(e, p.title, [`${num(p.n)} ziyaretçi`])} />
              </g>
            );
          })}
        </svg>
        {el}
      </div>
    </div>
  );
}

/** Türkiye's provinces shaded by visitors (Vercel's region code is the plate number). */
export function TurkeyMap({ rows }: { rows: { code: string; n: number; goals: number }[] }) {
  const { move, clear, el } = useTip();
  const by = new Map(rows.map((r) => [r.code.padStart(2, "0"), r]));
  const max = Math.max(0, ...rows.map((r) => r.n));
  return (
    <div className="chart" onMouseLeave={clear}>
      <svg viewBox="30 40 1150 560" className="map-svg" role="img" aria-label="İllere göre ziyaretçi haritası">
        {(provinces as { id: string; name: string; path: string }[]).map((p) => {
          const r = by.get(p.id.replace("TR-", ""));
          return (
            <path key={p.id} d={p.path} fill={seq(r?.n ?? 0, max)} style={{ "--i": Number(p.id.slice(3)) } as CSSProperties}
              onMouseMove={(e) => move(e, p.name, [`${num(r?.n ?? 0)} ziyaretçi`, ...(r?.goals ? [`${num(r.goals)} iletişime geçen`] : [])])} />
          );
        })}
      </svg>
      {el}
      <div style={{ marginTop: 10 }}><Ramp low="Az ziyaretçi" high="Çok" /></div>
    </div>
  );
}
