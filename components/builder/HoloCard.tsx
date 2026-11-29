"use client";

import { useEffect, useRef } from "react";
import { drawField } from "./card-art";

// The project card as a holographic foil: the seeded grain field at the base, a
// rainbow foil and fine sparkle that shift with the angle, a glare that follows
// the light, all on a card that tilts under the pointer (or a finger) and sways
// on its own when left alone. `fill` (0..1) is how much of it is picked: the foil
// strengthens as the card fills, and `sealed` marks it sent.
export function HoloCard({
  seed, fill, sealed, label, number, kind, empty, slots, slot, goalLabel, whenLabel, goal, when,
}: {
  seed: number; fill: number; sealed: boolean; label: string; number: string; kind: string | null; empty: string;
  slots: string[]; slot: string; goalLabel: string; whenLabel: string; goal: string | null; when: string | null;
}) {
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
    const t0 = performance.now();
    const set = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target = { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
      held = performance.now();
    };
    const tick = (now: number) => {
      // Left alone for a moment, the card drifts in a slow figure of eight.
      if (now - held > 1600 && !reduced) {
        const s = (now - t0) / 1000;
        target = { x: 0.5 + Math.sin(s * 0.6) * 0.28, y: 0.5 + Math.sin(s * 1.2) * 0.18 };
      }
      cur = { x: cur.x + (target.x - cur.x) * 0.08, y: cur.y + (target.y - cur.y) * 0.08 };
      el.style.setProperty("--mx", `${(cur.x * 100).toFixed(2)}%`);
      el.style.setProperty("--my", `${(cur.y * 100).toFixed(2)}%`);
      el.style.setProperty("--rx", `${((0.5 - cur.y) * 16).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((cur.x - 0.5) * 22).toFixed(2)}deg`);
      el.style.setProperty("--hyp", Math.min(1, Math.hypot(cur.x - 0.5, cur.y - 0.5) * 2).toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    // Only animate while the card is on screen.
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
  }, []);

  return (
    <div className="hc-stage">
      <div ref={card} className="hc" data-sealed={sealed || undefined} style={{ ["--fill" as string]: fill.toFixed(3) }} aria-label={label} role="img">
        <canvas ref={art} className="hc-art" aria-hidden />
        <div className="hc-foil" aria-hidden />
        <div className="hc-sparkle" aria-hidden />
        <div className="hc-content">
          <div className="hc-top">
            <span className="hc-brand">Ataberk</span>
            <span className="hc-no">{label} · No. {number}</span>
          </div>
          <p className="hc-kind" data-empty={!kind || undefined}>{kind ?? empty}</p>
          <ul className="hc-slots">
            {Array.from({ length: 3 }, (_, i) => (
              <li key={i} data-on={slots[i] ? true : undefined}>{slots[i] ?? slot}</li>
            ))}
          </ul>
          <dl className="hc-meta">
            <div><dt>{goalLabel}</dt><dd>{goal ?? "—"}</dd></div>
            <div><dt>{whenLabel}</dt><dd>{when ?? "—"}</dd></div>
          </dl>
          <span className="hc-seal" aria-hidden />
        </div>
        <div className="hc-glare" aria-hidden />
      </div>
    </div>
  );
}
