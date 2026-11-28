"use client";

import { useEffect, useRef, useState } from "react";

// The page as visitors saw it (window-sized frames shot while scrolling, stacked at
// their scroll offsets) with a click heat map, click dots, scroll reach or attention
// painted over it on one canvas.

export type Anchor = { href: string | null; track: string | null; text: string; x: number; py: number; fixed: boolean };
export type Shot = { w: number; h: number; docH: number; frames: number[]; at: string; anchors?: Anchor[] };
export type Click = { x: number; py: number; dead: boolean; est?: boolean };
export type Mode = "tik" | "nokta" | "kaydirma" | "dikkat";

// Heat ramp: transparent → cyan → lime → amber → red.
const RAMP: [number, [number, number, number, number]][] = [
  [0, [0, 0, 0, 0]],
  [0.18, [70, 190, 255, 150]],
  [0.45, [140, 255, 120, 190]],
  [0.7, [255, 220, 60, 215]],
  [1, [255, 70, 50, 235]],
];
function rampAt(t: number) {
  for (let i = 1; i < RAMP.length; i++) {
    if (t <= RAMP[i][0]) {
      const [a, ca] = RAMP[i - 1];
      const [b, cb] = RAMP[i];
      const k = (t - a) / (b - a);
      return ca.map((v, j) => v + (cb[j] - v) * k);
    }
  }
  return RAMP[RAMP.length - 1][1];
}
const LUT = (() => {
  const out = new Uint8ClampedArray(256 * 4);
  for (let i = 0; i < 256; i++) out.set(rampAt(i / 255).map(Math.round), i * 4);
  return out;
})();

export function PageMap({ base, shot, mode, clicks, reach, attention }: {
  base: string; shot: Shot; mode: Mode; clicks: Click[]; reach: number[]; attention: number[];
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const height = width ? Math.round((width * shot.docH) / shot.w) : 0;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const c = canvas.current;
    if (!c || !width || !height) return;
    c.width = width;
    c.height = height;
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, width, height);
    const scale = width / shot.w;

    if (mode === "tik" && clicks.length) {
      const r = Math.max(14, 34 * scale);
      const strength = Math.min(0.5, Math.max(0.12, 6 / Math.sqrt(clicks.length)));
      for (const k of clicks) {
        const x = k.x * width, y = k.py * height;
        const grad = g.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, `rgba(0,0,0,${strength})`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grad;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      // colourise the alpha field band by band (a very tall canvas is read in slices)
      const band = 2048;
      for (let top = 0; top < height; top += band) {
        const h = Math.min(band, height - top);
        const img = g.getImageData(0, top, width, h);
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const a = d[i + 3];
          if (!a) continue;
          d[i] = LUT[a * 4]; d[i + 1] = LUT[a * 4 + 1]; d[i + 2] = LUT[a * 4 + 2]; d[i + 3] = LUT[a * 4 + 3];
        }
        g.putImageData(img, 0, top);
      }
    }

    if (mode === "nokta") {
      clicks.forEach((k, i) => {
        // past clicks share their element's spot; spread them a little so the count shows
        const jx = k.est ? Math.sin(i * 12.9898) * 9 * scale : 0;
        const jy = k.est ? Math.cos(i * 78.233) * 6 * scale : 0;
        g.beginPath();
        g.arc(k.x * width + jx, k.py * height + jy, Math.max(3, 5 * scale), 0, Math.PI * 2);
        g.fillStyle = k.dead ? "rgba(255,110,90,.9)" : k.est ? "rgba(138,230,255,.85)" : "rgba(200,255,62,.9)";
        g.strokeStyle = "rgba(10,10,11,.85)";
        g.lineWidth = 1.5;
        g.fill();
        g.stroke();
      });
    }

    if (mode === "kaydirma" && reach.length) {
      // darker where fewer people got to; 100 bands down the page
      for (let i = 0; i < 100; i++) {
        const share = reach[i] ?? 0;
        g.fillStyle = `rgba(8,8,10,${(1 - share) * 0.82})`;
        g.fillRect(0, (i / 100) * height, width, height / 100 + 1);
      }
    }

    if (mode === "dikkat" && attention.length) {
      const max = Math.max(1, ...attention);
      const bh = height / attention.length;
      for (let i = 0; i < attention.length; i++) {
        const t = attention[i] / max;
        const [r, gg, b] = rampAt(Math.max(0.12, t));
        g.fillStyle = `rgba(${r},${gg},${b},${0.12 + t * 0.42})`;
        g.fillRect(0, i * bh, width, bh + 1);
      }
    }
  }, [width, height, mode, clicks, reach, attention, shot]);

  // Where 75/50/25 % of visitors stopped seeing the page.
  const marks = mode === "kaydirma" && reach.length
    ? [75, 50, 25].map((p) => ({ p, at: reach.findIndex((s) => s * 100 < p) })).filter((m) => m.at > 0)
    : [];
  const fold = shot.h / shot.docH;
  const max = Math.max(1, ...attention);

  return (
    <div>
    <div className="chart-legend" style={{ justifyContent: "flex-end" }}>
      <span className="muted small" style={{ marginRight: "auto", alignSelf: "center" }}>Kutunun içinde kaydırarak sayfada aşağı inin</span>
      {[[1, "Tam boy"], [0.5, "%50"], [0.25, "Tüm sayfa"]].map(([z, t]) => (
        <button key={t} type="button" aria-pressed={zoom === z} onClick={() => setZoom(z as number)}>{t}</button>
      ))}
    </div>
    <div className={`pm-frame ${shot.w < 600 ? "mobile" : ""}`}>
      <div className="pm-inner" ref={box} style={{ height: height || undefined, width: `${zoom * 100}%`, margin: "0 auto" }}>
        {shot.frames.map((top, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={`${base}-${i}.jpg`} alt="" loading={i < 2 ? "eager" : "lazy"} decoding="async"
            className={mode === "kaydirma" ? "" : "pm-dim"}
            style={{ position: "absolute", left: 0, width: "100%", top: `${(top / shot.docH) * 100}%`, height: `${(shot.h / shot.docH) * 100}%` }} />
        ))}
        <canvas ref={canvas} className="pm-over" />
        <div className="pm-fold" style={{ top: `${fold * 100}%` }}><span>İlk ekranın sonu</span></div>
        {marks.map((m) => (
          <div key={m.p} className="pm-sec" style={{ top: `${m.at}%` }}><span>{`Ziyaretçilerin %${m.p}'i buraya kadar gördü`}</span></div>
        ))}
        {mode === "dikkat" && attention.map((s, i) => s / max > 0.55 && (
          <div key={i} className="pm-sec" style={{ top: `${(i / attention.length) * 100}%` }}><span>{`Dikkatin %${Math.round((s / attention.reduce((a, b) => a + b, 0)) * 100)}'i burada`}</span></div>
        ))}
      </div>
    </div>
    </div>
  );
}
