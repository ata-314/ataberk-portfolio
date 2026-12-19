// Image to prompt: everything here is measured from pixels. No function in
// this file knows what the picture shows; the subject comes from the user.
// Pure functions on RGBA data, so tests can import them without a browser.

export type Rgb = [number, number, number];
export type Swatch = { hex: string; name: string; share: number };
export type Level = "low" | "mid" | "high";
export type Analysis = {
  width: number;
  height: number;
  ratio: string; // nearest standard ratio
  ratioExact: number;
  orientation: "portrait" | "landscape" | "square";
  palette: Swatch[];
  brightness: number; // 0..100, mean luma
  key: Level;
  contrast: number; // 0..100, luma standard deviation scaled
  contrastLevel: Level;
  temperature: "warm" | "cool" | "neutral";
  warmth: number; // -100..100
  saturation: number; // 0..100
  saturationLevel: "muted" | "moderate" | "vivid";
  weight: { grid: number[]; cell: number; even: boolean }; // 3x3 shares, row by row
  depth: { estimate: "shallow" | "deep" | "unclear"; spread: number };
};

const STANDARD: [string, number][] = [
  ["1:1", 1], ["4:5", 4 / 5], ["5:4", 5 / 4], ["3:4", 3 / 4], ["4:3", 4 / 3], ["2:3", 2 / 3], ["3:2", 3 / 2],
  ["9:16", 9 / 16], ["16:9", 16 / 9], ["21:9", 21 / 9], ["2.39:1", 2.39],
];

export function nearestRatio(width: number, height: number) {
  const r = width / height;
  let best = STANDARD[0];
  for (const s of STANDARD) if (Math.abs(Math.log(r / s[1])) < Math.abs(Math.log(r / best[1]))) best = s;
  return best[0];
}

export const toHex = ([r, g, b]: Rgb) => `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

export function toHsl([r, g, b]: Rgb): [number, number, number] {
  const R = r / 255, G = g / 255, B = b / 255;
  const max = Math.max(R, G, B), min = Math.min(R, G, B), d = max - min;
  const l = (max + min) / 2;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === R ? ((G - B) / d + 6) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return [h * 60, Math.min(1, s), l];
}

const HUES: [number, string][] = [
  [15, "red"], [40, "orange"], [55, "amber"], [70, "yellow"], [95, "lime green"], [150, "green"], [175, "teal"],
  [200, "cyan"], [225, "sky blue"], [250, "blue"], [275, "indigo"], [300, "violet"], [330, "magenta"], [345, "pink"], [361, "red"],
];

// A plain English name for a colour, from its hue, saturation and lightness.
export function colourName(rgb: Rgb) {
  const [h, s, l] = toHsl(rgb);
  if (l < 0.07) return "black";
  if (l > 0.95) return "white";
  if (s < 0.1) return l < 0.25 ? "charcoal" : l < 0.5 ? "dark grey" : l < 0.75 ? "grey" : "off-white";
  // Low-saturation warm tones read as browns and beiges, not as orange.
  if (h >= 15 && h < 55 && s < 0.5) return l < 0.3 ? "dark brown" : l < 0.5 ? "brown" : l < 0.72 ? "tan" : "beige";
  const hue = HUES.find(([limit]) => h < limit)![1];
  const light = l < 0.22 ? "deep " : l < 0.38 ? "dark " : l > 0.78 ? "pale " : l > 0.62 ? "light " : "";
  const tone = s < 0.3 ? "muted " : s > 0.8 && !light ? "vivid " : "";
  return `${light}${tone}${hue}`;
}

// Median cut: split the box with the widest channel range at its median until
// there are `count` boxes, then average each. Shares are by pixel count.
export function quantise(pixels: Rgb[], count = 6): Swatch[] {
  if (!pixels.length) return [];
  let boxes: Rgb[][] = [pixels];
  while (boxes.length < count) {
    let pick = -1, channel = 0, widest = 0;
    boxes.forEach((box, i) => {
      if (box.length < 2) return;
      for (let c = 0; c < 3; c++) {
        let lo = 255, hi = 0;
        for (const p of box) {
          if (p[c] < lo) lo = p[c];
          if (p[c] > hi) hi = p[c];
        }
        // Larger boxes win ties so big flat areas are not left unsplit.
        const range = (hi - lo) * Math.sqrt(box.length);
        if (range > widest) [widest, pick, channel] = [range, i, c];
      }
    });
    if (pick < 0 || !widest) break;
    const box = [...boxes[pick]].sort((a, b) => a[channel] - b[channel]);
    const mid = box.length >> 1;
    boxes = [...boxes.slice(0, pick), box.slice(0, mid), box.slice(mid), ...boxes.slice(pick + 1)];
  }
  const swatches = boxes.map((box) => {
    const sum = [0, 0, 0];
    for (const p of box) for (let c = 0; c < 3; c++) sum[c] += p[c];
    const rgb = sum.map((v) => v / box.length) as Rgb;
    return { hex: toHex(rgb), name: colourName(rgb), share: box.length / pixels.length };
  });
  // Near-identical boxes (flat images) merge into one swatch.
  const merged: Swatch[] = [];
  for (const s of swatches.sort((a, b) => b.share - a.share)) {
    const same = merged.find((m) => m.hex === s.hex);
    if (same) same.share += s.share;
    else merged.push(s);
  }
  return merged;
}

const luma = (r: number, g: number, b: number) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const level = (v: number, low: number, high: number): Level => (v < low ? "low" : v > high ? "high" : "mid");

// `data` is RGBA of a downscaled copy (w × h); `width`/`height` are the
// original's. Transparent pixels are skipped.
export function analyse(data: Uint8ClampedArray | Uint8Array, w: number, h: number, width = w, height = h): Analysis {
  const n = w * h;
  const y = new Float32Array(n);
  const pixels: Rgb[] = [];
  let sum = 0, sumSq = 0, warm = 0, sat = 0, seen = 0;
  for (let i = 0; i < n; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2], a = data[i * 4 + 3];
    const v = luma(r, g, b);
    y[i] = v;
    if (a < 128) continue;
    seen++;
    sum += v;
    sumSq += v * v;
    warm += (r - b) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    sat += max ? (max - min) / max : 0;
    if (i % 2 === 0) pixels.push([r, g, b]);
  }
  const count = Math.max(1, seen);
  const mean = sum / count;
  const sd = Math.sqrt(Math.max(0, sumSq / count - mean * mean));
  const warmth = warm / count;
  const saturation = sat / count;

  // Edge energy per pixel (horizontal + vertical luma difference), summed into
  // a 3×3 grid for visual weight and an 8×8 grid for the sharpness spread.
  const grid = new Array<number>(9).fill(0);
  const B = 8;
  const blocks = new Array<number>(B * B).fill(0);
  const blockN = new Array<number>(B * B).fill(0);
  for (let py = 0; py < h - 1; py++) {
    for (let px = 0; px < w - 1; px++) {
      const i = py * w + px;
      const e = Math.abs(y[i] - y[i + 1]) + Math.abs(y[i] - y[i + w]);
      grid[Math.min(2, Math.floor((py * 3) / h)) * 3 + Math.min(2, Math.floor((px * 3) / w))] += e;
      const bi = Math.min(B - 1, Math.floor((py * B) / h)) * B + Math.min(B - 1, Math.floor((px * B) / w));
      blocks[bi] += e;
      blockN[bi]++;
    }
  }
  const total = grid.reduce((a, b) => a + b, 0);
  const shares = grid.map((g) => (total ? g / total : 1 / 9));
  const cell = shares.indexOf(Math.max(...shares));

  // Depth of field guess: when a few blocks hold most of the fine detail and
  // the rest are soft, the picture likely has a shallow focus plane. This is
  // an estimate; a plain wall behind a sharp subject looks the same.
  const sharp = blocks.map((e, i) => (blockN[i] ? e / blockN[i] : 0)).sort((a, b) => a - b);
  const median = sharp[sharp.length >> 1];
  const top = sharp[Math.floor(sharp.length * 0.9)];
  const spread = top > 0 ? 1 - median / top : 0;
  const flat = top < 0.01;

  return {
    width, height,
    ratio: nearestRatio(width, height),
    ratioExact: width / height,
    orientation: Math.abs(width - height) / Math.max(width, height) < 0.02 ? "square" : width > height ? "landscape" : "portrait",
    palette: quantise(pixels, 6),
    brightness: Math.round(mean * 100),
    key: level(mean, 0.35, 0.65),
    contrast: Math.round(Math.min(1, sd / 0.35) * 100),
    contrastLevel: level(sd, 0.14, 0.24),
    temperature: warmth > 0.04 ? "warm" : warmth < -0.04 ? "cool" : "neutral",
    warmth: Math.round(Math.max(-1, Math.min(1, warmth * 3)) * 100),
    saturation: Math.round(saturation * 100),
    saturationLevel: saturation < 0.2 ? "muted" : saturation > 0.45 ? "vivid" : "moderate",
    weight: { grid: shares, cell, even: Math.max(...shares) < 0.16 },
    depth: { estimate: flat ? "unclear" : spread > 0.72 ? "shallow" : spread < 0.5 ? "deep" : "unclear", spread: Math.round(spread * 100) },
  };
}

export const CELLS = ["upper left", "upper centre", "upper right", "centre left", "centre", "centre right", "lower left", "lower centre", "lower right"] as const;

export type Notes = { subject: string; setting: string; style: string; extra: string };

const sentence = (s: string) => s.trim().replace(/[.\s]+$/, "");

// The structured prompt: the subject line is the user's; every other line is a
// measured property put into words.
export function buildPrompt(a: Analysis, notes: Notes) {
  const subject = sentence(notes.subject) || "[SUBJECT: describe what is in the picture]";
  const first = [subject, sentence(notes.setting)].filter(Boolean).join(", ");
  const key = a.key === "low" ? "low-key, dark overall exposure" : a.key === "high" ? "high-key, bright overall exposure" : "balanced mid-key exposure";
  const contrast = a.contrastLevel === "low" ? "soft, low contrast" : a.contrastLevel === "high" ? "strong contrast with deep shadows and bright highlights" : "moderate contrast";
  const temp = a.temperature === "warm" ? "warm colour temperature" : a.temperature === "cool" ? "cool colour temperature" : "neutral colour temperature";
  const sat = a.saturationLevel === "muted" ? "muted, desaturated colours" : a.saturationLevel === "vivid" ? "vivid, saturated colours" : "natural saturation";
  const colours = a.palette.slice(0, 5).map((s) => `${s.name} (${s.hex})`).join(", ");
  const weight = a.weight.even ? "detail spread evenly across the frame" : `visual weight in the ${CELLS[a.weight.cell]} of the frame`;
  const depth = a.depth.estimate === "shallow" ? ", shallow depth of field with a soft background" : a.depth.estimate === "deep" ? ", deep focus, sharp throughout" : "";
  return [
    `${first}.`,
    sentence(notes.style) && `Style: ${sentence(notes.style)}.`,
    `Lighting: ${key}, ${contrast}, ${temp}.`,
    `Palette: ${colours}; ${sat}.`,
    `Composition: ${a.orientation} frame, ${weight}${depth}.`,
    sentence(notes.extra) && `${sentence(notes.extra)}.`,
    `Aspect ratio ${a.ratio}.`,
  ].filter(Boolean).join("\n");
}

export function toJson(a: Analysis, notes: Notes) {
  return JSON.stringify(
    {
      subject: notes.subject.trim() || null, setting: notes.setting.trim() || null, style: notes.style.trim() || null,
      image: { width: a.width, height: a.height, aspect_ratio: a.ratio, orientation: a.orientation },
      lighting: { brightness: a.brightness, key: a.key, contrast: a.contrast, contrast_level: a.contrastLevel, temperature: a.temperature },
      colour: { saturation: a.saturation, saturation_level: a.saturationLevel, palette: a.palette.map((s) => ({ hex: s.hex, name: s.name, share: Math.round(s.share * 100) })) },
      composition: { visual_weight: a.weight.even ? "even" : CELLS[a.weight.cell], thirds_grid: a.weight.grid.map((v) => Math.round(v * 100)), depth_of_field_estimate: a.depth.estimate },
      prompt: buildPrompt(a, notes),
    },
    null,
    2,
  );
}

// Size a picture is scaled to before it is sent to a model: long edge ≤ max.
export function fit(width: number, height: number, max: number) {
  const k = Math.min(1, max / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * k)), height: Math.max(1, Math.round(height * k)) };
}

export const ACCEPT = ["image/jpeg", "image/png", "image/webp"];
export const MAX_FILE = 20 * 1024 * 1024; // what the browser will open for local analysis
// Characters of the data URL sent to the server: under its 4 MB decoded limit
// and under the hosting platform's request size limit.
export const MAX_SEND = 4_000_000;
