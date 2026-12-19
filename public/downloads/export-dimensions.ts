/**
 * Export dimensions: pixel width and height for an aspect ratio at a target
 * size, rounded so that video encoders accept them.
 *
 * What it is for: getting "1920 x 804" from "2.39:1 at 1920 wide" without a
 * calculator, and without odd numbers. Common H.264/H.265 exports use 4:2:0
 * chroma subsampling, which needs an even width and an even height.
 *
 * By Ataberk Soylu, ataberksoylu.com. 2026-12-19. Free to use and adapt.
 * No dependencies and no platform APIs.
 */

export type Ratio = { w: number; h: number };

/** Which edge the target number sets. "1080p" means the short edge is 1080. */
export type Edge = "short" | "long" | "width" | "height";

export type ExportSize = {
  width: number;
  height: number;
  /** The ratio of the rounded pixels, which can differ slightly from the request. */
  actualRatio: number;
  /** Difference between requested and actual ratio, in percent of the request. */
  errorPercent: number;
};

/**
 * Reads "16:9", "16/9", "16x9", "2.39:1" or a single number such as "1.85".
 * Throws on anything that is not a positive, finite ratio.
 */
export function parseRatio(input: string): Ratio {
  const parts = input.trim().split(/\s*[:/x×]\s*/i);
  if (parts.length < 1 || parts.length > 2) throw new Error(`Not an aspect ratio: "${input}"`);
  const w = Number(parts[0]);
  const h = parts.length === 2 ? Number(parts[1]) : 1;
  if (!isPositive(w) || !isPositive(h)) throw new Error(`Not an aspect ratio: "${input}"`);
  return { w, h };
}

/**
 * Width and height for `ratio` where the chosen `edge` is `target` pixels.
 *
 * @param ratio    "16:9" or { w: 16, h: 9 }
 * @param target   pixels on the chosen edge, e.g. 1080
 * @param edge     which edge `target` sets. Default "short": 1080 gives
 *                 1920x1080 for 16:9 and 1080x1920 for 9:16.
 * @param multiple both sides are rounded to a multiple of this. Default 2.
 *                 Use 16 or 64 for image models that need it, 1 for no rounding.
 */
export function exportSize(ratio: string | Ratio, target: number, edge: Edge = "short", multiple = 2): ExportSize {
  const r = typeof ratio === "string" ? parseRatio(ratio) : ratio;
  if (!isPositive(r.w) || !isPositive(r.h)) throw new Error("Ratio sides must be positive numbers");
  if (!isPositive(target)) throw new Error("Target must be a positive number");
  if (!Number.isInteger(multiple) || multiple < 1) throw new Error("Multiple must be a positive integer");

  const wanted = r.w / r.h;
  const landscape = wanted >= 1;
  // Does the target set the width (true) or the height (false)?
  const setsWidth = edge === "width" || (edge === "long" && landscape) || (edge === "short" && !landscape);

  const snap = (n: number) => Math.max(multiple, Math.round(n / multiple) * multiple);
  const width = snap(setsWidth ? target : target * wanted);
  const height = snap(setsWidth ? target / wanted : target);

  const actualRatio = width / height;
  return { width, height, actualRatio, errorPercent: (Math.abs(actualRatio - wanted) / wanted) * 100 };
}

/** Reduces whole-number pixel sizes to their simplest ratio: 1920, 1080 gives "16:9". */
export function simplestRatio(width: number, height: number): string {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
    throw new Error("Width and height must be positive whole numbers");
  }
  const d = gcd(width, height);
  return `${width / d}:${height / d}`;
}

function isPositive(n: number): boolean {
  return Number.isFinite(n) && n > 0;
}

function gcd(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

/*
Examples

exportSize("16:9", 1080)               -> { width: 1920, height: 1080, ... }
exportSize("9:16", 1080)               -> { width: 1080, height: 1920, ... }
exportSize("4:5", 1080)                -> { width: 1080, height: 1350, ... }
exportSize("2.39:1", 1920, "width")    -> { width: 1920, height: 804, ... }
exportSize("21:9", 1080, "height")     -> { width: 2520, height: 1080, ... }
exportSize("3:2", 1024, "long", 64)    -> { width: 1024, height: 704, ... }
simplestRatio(1080, 1350)              -> "4:5"
*/
