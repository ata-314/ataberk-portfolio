// Colour maths of the palette generator. Pure functions, no DOM: hex and sRGB,
// OKLab / OKLCH (Björn Ottosson's matrices), gamut mapping, harmonies, the
// 50-950 ramp, WCAG contrast, median cut and the export formats.

export type Rgb = [number, number, number]; // 0-255
export type Oklch = { l: number; c: number; h: number }; // l 0-1, c ≥ 0, h in degrees

// ── Hex and sRGB ──────────────────────────────────────────────────────────

// "#abc", "abc", "#aabbcc" → "#aabbcc" (lowercase), or null.
export function normalizeHex(input: string): string | null {
  const m = input.trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{3}$/.test(m)) return `#${m[0]}${m[0]}${m[1]}${m[1]}${m[2]}${m[2]}`;
  if (/^[0-9a-f]{6}$/.test(m)) return `#${m}`;
  return null;
}

export function hexToRgb(hex: string): Rgb {
  const h = normalizeHex(hex) ?? "#000000";
  return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function rgbToHex([r, g, b]: Rgb): string {
  return `#${[r, g, b].map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("")}`;
}

// sRGB transfer function (IEC 61966-2-1), channel 0-1.
export const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
export const toGamma = (c: number) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

// ── OKLab / OKLCH ─────────────────────────────────────────────────────────

export function linearToOklab(r: number, g: number, b: number): [number, number, number] {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export function oklabToLinear(L: number, a: number, b: number): [number, number, number] {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const wrap = (deg: number) => ((deg % 360) + 360) % 360;

export function hexToOklch(hex: string): Oklch {
  const [r, g, b] = hexToRgb(hex).map((v) => toLinear(v / 255));
  const [L, a, bb] = linearToOklab(r, g, b);
  const c = Math.hypot(a, bb);
  // Greys have no hue; report 0 instead of noise.
  return { l: L, c, h: c < 1e-4 ? 0 : wrap((Math.atan2(bb, a) * 180) / Math.PI) };
}

function oklchToLinear({ l, c, h }: Oklch) {
  const rad = (h * Math.PI) / 180;
  return oklabToLinear(l, c * Math.cos(rad), c * Math.sin(rad));
}

const inGamut = (rgb: number[]) => rgb.every((v) => v >= -0.0005 && v <= 1.0005);

// OKLCH → hex. A colour outside sRGB keeps its lightness and hue and gives up
// chroma (binary search), which is what the eye forgives most.
export function oklchToHex(color: Oklch): string {
  const l = clamp(color.l, 0, 1);
  let lin = oklchToLinear({ ...color, l });
  if (!inGamut(lin)) {
    let lo = 0;
    let hi = color.c;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut(oklchToLinear({ l, c: mid, h: color.h }))) lo = mid;
      else hi = mid;
    }
    lin = oklchToLinear({ l, c: lo, h: color.h });
  }
  return rgbToHex(lin.map((v) => toGamma(clamp(v, 0, 1)) * 255) as Rgb);
}

// ── WCAG 2 contrast ───────────────────────────────────────────────────────

// Relative luminance: 0.2126 R + 0.7152 G + 0.0722 B on linearised channels.
export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => toLinear(v / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// (L1 + 0.05) / (L2 + 0.05), lighter on top: 1 to 21.
export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export type WcagLevel = "AAA" | "AA" | "AA-large" | "fail";
// Normal text: AA 4.5, AAA 7. Large text and interface parts: 3.
export const wcagLevel = (ratio: number): WcagLevel => (ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA-large" : "fail");

// Black or white, whichever reads better on the colour.
export const inkOn = (hex: string) => (contrast(hex, "#000000") >= contrast(hex, "#ffffff") ? "#000000" : "#ffffff");

// ── Harmonies ─────────────────────────────────────────────────────────────

export const HARMONIES = ["complementary", "analogous", "triadic", "split", "tetradic", "monochrome"] as const;
export type Harmony = (typeof HARMONIES)[number];

// Five slots each: hue offset in degrees, lightness shift, chroma multiplier.
// Slot 0 is always the base colour itself.
type Slot = [number, number, number];
const SLOTS: Record<Harmony, Slot[]> = {
  complementary: [[0, 0, 1], [0, 0.2, 0.55], [0, -0.2, 0.8], [180, 0, 1], [180, 0.18, 0.55]],
  analogous: [[0, 0, 1], [-30, 0, 1], [30, 0, 1], [-60, 0.1, 0.8], [60, -0.1, 0.9]],
  triadic: [[0, 0, 1], [120, 0, 1], [240, 0, 1], [120, 0.2, 0.5], [240, -0.18, 0.8]],
  split: [[0, 0, 1], [150, 0, 1], [210, 0, 1], [150, 0.2, 0.5], [0, -0.2, 0.8]],
  tetradic: [[0, 0, 1], [90, 0, 1], [180, 0, 1], [270, 0, 1], [0, 0.22, 0.45]],
  monochrome: [[0, 0, 1], [0, 0.24, 0.5], [0, 0.12, 0.8], [0, -0.12, 0.9], [0, -0.24, 0.7]],
};

// The same small generator the kit uses, kept here so this file has no imports.
export function seeded(seed: number) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The harmony of a base colour, rotated in OKLCH so the steps look even.
// Seed 1 is the textbook harmony; higher seeds vary hue, lightness and chroma
// of every slot but the base, always the same way for the same seed.
export function harmony(base: string, kind: Harmony, seed = 1): string[] {
  const hex = normalizeHex(base) ?? "#000000";
  const b = hexToOklch(hex);
  const random = seeded(seed);
  return SLOTS[kind].map(([dh, dl, cm], i) => {
    if (i === 0) return hex;
    const vary = seed > 1;
    const jh = vary ? (random() - 0.5) * 24 : 0;
    const jl = vary ? (random() - 0.5) * 0.16 : 0;
    const jc = vary ? 0.75 + random() * 0.5 : 1;
    return oklchToHex({ l: clamp(b.l + dl + jl, 0.12, 0.97), c: b.c * cm * jc, h: wrap(b.h + dh + jh) });
  });
}

// Locks are kept as "index:#hex"; a locked slot keeps its colour whatever the
// base, harmony or seed.
export function parseLocks(locks: string[]): Record<number, string> {
  const out: Record<number, string> = {};
  for (const entry of locks) {
    const m = entry.match(/^(\d):(#[0-9a-f]{6})$/i);
    if (m) out[Number(m[1])] = m[2].toLowerCase();
  }
  return out;
}

export function buildPalette(base: string, kind: Harmony, seed: number, locks: string[]): string[] {
  const kept = parseLocks(locks);
  return harmony(base, kind, seed).map((hex, i) => (i > 0 && kept[i] ? kept[i] : hex));
}

// ── Tints and shades ──────────────────────────────────────────────────────

export const RAMP_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
const RAMP_L = [0.97, 0.93, 0.87, 0.79, 0.7, 0.62, 0.53, 0.45, 0.37, 0.29, 0.21];
const RAMP_C = [0.18, 0.32, 0.55, 0.8, 0.95, 1, 0.98, 0.9, 0.78, 0.64, 0.5];

// Eleven steps of the base hue at fixed OKLCH lightness, so step 500 of two
// different colours is about equally light.
export function ramp(base: string): { step: number; hex: string }[] {
  const b = hexToOklch(normalizeHex(base) ?? "#000000");
  return RAMP_STEPS.map((step, i) => ({ step, hex: oklchToHex({ l: RAMP_L[i], c: b.c * RAMP_C[i], h: b.h }) }));
}

// ── From an image ─────────────────────────────────────────────────────────

// Median cut over RGBA bytes: split the box with the widest channel at its
// median until there are `count` boxes, then average each. Most common first.
export function medianCut(data: ArrayLike<number>, count: number): string[] {
  const pixels: Rgb[] = [];
  for (let i = 0; i + 3 < data.length; i += 4) {
    if (data[i + 3] >= 128) pixels.push([data[i], data[i + 1], data[i + 2]]);
  }
  if (!pixels.length) return [];
  const spread = (box: Rgb[]) => {
    let best = 0;
    let channel = 0;
    for (let c = 0; c < 3; c++) {
      let min = 255;
      let max = 0;
      for (const p of box) {
        if (p[c] < min) min = p[c];
        if (p[c] > max) max = p[c];
      }
      if (max - min > best) {
        best = max - min;
        channel = c;
      }
    }
    return { best, channel };
  };
  let boxes: Rgb[][] = [pixels];
  while (boxes.length < count) {
    // Split the box whose widest channel, weighted by its size, is largest.
    let at = -1;
    let score = 0;
    boxes.forEach((box, i) => {
      const s = spread(box).best * Math.sqrt(box.length);
      if (box.length > 1 && s > score) {
        score = s;
        at = i;
      }
    });
    if (at < 0) break;
    const box = boxes[at];
    const { channel } = spread(box);
    box.sort((p, q) => p[channel] - q[channel]);
    const mid = box.length >> 1;
    boxes = [...boxes.slice(0, at), box.slice(0, mid), box.slice(mid), ...boxes.slice(at + 1)];
  }
  const seen = new Set<string>();
  return boxes
    .sort((p, q) => q.length - p.length)
    .map((box) => {
      const sum = [0, 0, 0];
      for (const p of box) for (let c = 0; c < 3; c++) sum[c] += p[c];
      return rgbToHex(sum.map((v) => v / box.length) as Rgb);
    })
    .filter((hex) => !seen.has(hex) && Boolean(seen.add(hex)));
}

export const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const IMAGE_MAX_BYTES = 8 * 1024 * 1024;
export const imageProblem = (type: string, size: number): "type" | "size" | null => (!IMAGE_TYPES.includes(type) ? "type" : size > IMAGE_MAX_BYTES ? "size" : null);

// ── Exports ───────────────────────────────────────────────────────────────

export const EXPORTS = ["hex", "css", "tailwind", "json", "svg"] as const;
export type ExportKind = (typeof EXPORTS)[number];

// A safe custom-property name part: "Brand Blue" → "brand-blue".
export const slugName = (name: string) =>
  name.replace(/[ıİ]/g, "i").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/^(\d)/, "c-$1") || "brand";

type Sheet = { name: string; palette: string[]; ramp: { step: number; hex: string }[] };

export function exportText(kind: ExportKind, { name, palette, ramp: steps }: Sheet): string {
  const n = slugName(name);
  if (kind === "hex") return [...palette, "", ...steps.map((s) => `${s.step}: ${s.hex}`)].join("\n");
  if (kind === "css") {
    return [":root {", ...palette.map((hex, i) => `  --${n}-${i + 1}: ${hex};`), ...steps.map((s) => `  --${n}-${s.step}: ${s.hex};`), "}"].join("\n");
  }
  if (kind === "tailwind") {
    return ["@theme {", ...steps.map((s) => `  --color-${n}-${s.step}: ${s.hex};`), ...palette.map((hex, i) => `  --color-${n}-accent-${i + 1}: ${hex};`), "}"].join("\n");
  }
  if (kind === "json") {
    return JSON.stringify({ name: n, palette, ramp: Object.fromEntries(steps.map((s) => [s.step, s.hex])) }, null, 2);
  }
  return swatchSvg({ name, palette, ramp: steps });
}

// A swatch sheet: the palette large, the ramp under it, every hex written on its colour.
export function swatchSvg({ name, palette, ramp: steps }: Sheet): string {
  const width = 1100;
  const pw = width / Math.max(1, palette.length);
  const rw = width / Math.max(1, steps.length);
  const font = `font-family="ui-monospace, Menlo, Consolas, monospace"`;
  const top = palette
    .map((hex, i) => `<rect x="${(i * pw).toFixed(1)}" y="0" width="${pw.toFixed(1)}" height="320" fill="${hex}"/><text x="${(i * pw + 20).toFixed(1)}" y="296" ${font} font-size="22" fill="${inkOn(hex)}">${hex.toUpperCase()}</text>`)
    .join("");
  const bottom = steps
    .map((s, i) => `<rect x="${(i * rw).toFixed(1)}" y="320" width="${rw.toFixed(1)}" height="180" fill="${s.hex}"/><text x="${(i * rw + 10).toFixed(1)}" y="350" ${font} font-size="15" fill="${inkOn(s.hex)}">${s.step}</text><text x="${(i * rw + 10).toFixed(1)}" y="484" ${font} font-size="13" fill="${inkOn(s.hex)}">${s.hex.toUpperCase()}</text>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 500" width="${width}" height="500" role="img" aria-label="${slugName(name)} palette">${top}${bottom}</svg>`;
}
