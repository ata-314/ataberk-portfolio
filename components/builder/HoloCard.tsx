"use client";

import { useEffect, useRef } from "react";
import { drawField } from "./card-art";

// The project card as a holographic foil. Layers: the seeded grain field, a
// pastel foil band and pinpoint sparkle that move with the light, the words,
// and a glare. It tilts under the pointer and sways when left alone. `fill`
// (0..1) strengthens the foil as the picks fill it; `sealed` marks it sent.
// `mini` is the small card on the first screen that opens the game.
type Props = {
  seed: number;
  fill: number;
  number: string;
  title: string | null;
  placeholder: string;
  label?: string;
  lines?: string[];
  meta?: { label: string; value: string | null }[];
  sealed?: boolean;
  mini?: boolean;
  lineCount?: number;
};

export function HoloCard({ seed, fill, number, title, placeholder, label, lines = [], meta = [], sealed, mini, lineCount = 3 }: Props) {
  const card = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (art.current) drawField(art.current, seed, fill);
  }, [seed, fill]);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = { x: 0.5, y: 0.5 };
    let cur = { x: 0.5, y: 0.5 };
    let held = 0;
    let raf = 0;
    const t0 = performance.now() - seed % 5000;
    const set = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target = { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
      held = performance.now();
    };
    const tick = (now: number) => {
      // Left alone, the card turns slowly in a figure of eight.
      if (now - held > 1600 && !reduced) {
        const s = (now - t0) / 1000;
        target = { x: 0.5 + Math.sin(s * 0.55) * 0.3, y: 0.5 + Math.sin(s * 1.1) * 0.2 };
      }
      cur = { x: cur.x + (target.x - cur.x) * 0.08, y: cur.y + (target.y - cur.y) * 0.08 };
      el.style.setProperty("--mx", `${(cur.x * 100).toFixed(2)}%`);
      el.style.setProperty("--my", `${(cur.y * 100).toFixed(2)}%`);
      el.style.setProperty("--rx", `${((0.5 - cur.y) * 14).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((cur.x - 0.5) * 20).toFixed(2)}deg`);
      el.style.setProperty("--hyp", Math.min(1, Math.hypot(cur.x - 0.5, cur.y - 0.5) * 2).toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    el.addEventListener("pointermove", set);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", set);
    };
  }, [seed]);

  return (
    <div className={`hc-stage${mini ? " hc-stage-mini" : ""}`}>
      <div ref={card} className={`hc${mini ? " hc-mini" : ""}`} data-sealed={sealed || undefined} style={{ ["--fill" as string]: fill.toFixed(3) }}>
        <canvas ref={art} className="hc-art" aria-hidden />
        <div className="hc-foil" aria-hidden />
        <div className="hc-sparkle" aria-hidden />
        <div className="hc-content">
          <div className="hc-top">
            <span className="hc-chip" aria-hidden />
            <span className="hc-no">№ {number}</span>
          </div>
          <div className="hc-main">
            {label && <p className="hc-label">{label}</p>}
            <p className="hc-title" data-empty={!title || undefined}>{title ?? placeholder}</p>
            {!mini && (
              <ol className="hc-lines">
                {Array.from({ length: lineCount }, (_, i) => (
                  <li key={i} data-on={lines[i] ? true : undefined}>
                    {lines[i] ?? <span className="hc-skel" aria-hidden />}
                  </li>
                ))}
              </ol>
            )}
          </div>
          {!mini && (
            <div className="hc-foot">
              {meta.map((m) => (
                <div key={m.label}>
                  <span>{m.label}</span>
                  <strong>{m.value ?? "—"}</strong>
                </div>
              ))}
              <span className="hc-seal" aria-hidden />
            </div>
          )}
          {mini && <span className="hc-go" aria-hidden>→</span>}
        </div>
        <div className="hc-glare" aria-hidden />
      </div>
    </div>
  );
}
