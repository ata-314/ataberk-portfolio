// The atrium at the foot of the home page: one list of boxes is both the
// raymarched room (as generated GLSL) and the wireframe that draws itself
// before the room is lit. World units are roughly metres; the floor is y = 0
// and the glass chamber stands at the origin.

export type Vec3 = [number, number, number];

// Materials: 0 concrete, 1 LED slab, 5 pillar (warm uplight on its foot),
// 6 back wall (warm wash under the balcony), 7 planter.
type Box = { c: Vec3; h: Vec3; m: number; lines?: boolean };

export const CHAMBER_CENTRE: Vec3 = [0, 2.25, 0];
export const SPHERE_RADIUS = 1.3;
// Glass chamber: rim top to slab underside.
export const CHAMBER = { half: 1.7, bottom: 0.16, top: 4.1 };

export const BOXES: Box[] = [
  // Hanging LED slab and the column it hangs from.
  { c: [0, 4.55, 0], h: [2.2, 0.45, 2.2], m: 1 },
  { c: [0, 8.2, 0], h: [0.35, 3.2, 0.35], m: 0 },
  // Pool rim (the ring is cut out in the shader).
  { c: [0, 0.07, 0], h: [2.4, 0.07, 2.4], m: 0 },
  // Terraces at the back.
  { c: [0, 0.14, -6.2], h: [9, 0.14, 2.2], m: 0 },
  { c: [0, 0.42, -7.6], h: [9, 0.14, 1.4], m: 0 },
  // Pillars.
  { c: [-6.2, 6, -1.2], h: [0.6, 6, 0.6], m: 5 },
  { c: [6.2, 6, -1.2], h: [0.6, 6, 0.6], m: 5 },
  { c: [-6.2, 6, -6.4], h: [0.6, 6, 0.6], m: 5 },
  { c: [6.2, 6, -6.4], h: [0.6, 6, 0.6], m: 5 },
  // Back wall, its balcony band, side walls, the beam framing the sky.
  { c: [0, 6, -10], h: [14, 6, 0.5], m: 6 },
  { c: [0, 4.7, -8.6], h: [14, 0.28, 1.0], m: 0 },
  { c: [-12.5, 6, -2], h: [0.5, 6, 12], m: 0 },
  { c: [12.5, 6, -2], h: [0.5, 6, 12], m: 0 },
  { c: [0, 10.6, -3.5], h: [13, 0.4, 0.5], m: 0 },
  // Planters with foliage (the foliage itself is noise blobs in the shader).
  { c: [-4.3, 0.38, -3], h: [1.4, 0.38, 0.75], m: 7 },
  { c: [4.3, 0.38, -3], h: [1.4, 0.38, 0.75], m: 7 },
];

export const FOLIAGE: [number, number, number, number][] = [
  [-3.7, 1.0, -3.0, 0.55], [-4.5, 1.15, -2.8, 0.6], [-5.1, 0.95, -3.2, 0.45],
  [3.8, 1.05, -3.0, 0.55], [4.6, 1.1, -2.9, 0.6], [5.15, 0.9, -3.15, 0.45],
];

const f = (n: number) => (Number.isInteger(n) ? `${n}.0` : String(n));
const v3 = (v: Vec3) => `vec3(${v.map(f).join(",")})`;

// The room's distance function body: d is a vec2 (distance, material).
export function sceneGlsl() {
  const lines = BOXES.map((b, i) => {
    if (i === 2) {
      // The rim is a ring: the outer box minus the pool.
      return `d = opU(d, vec2(max(sdBox(p - ${v3(b.c)}, ${v3(b.h)}), -sdBox(p - vec3(0.0, 0.07, 0.0), vec3(2.12, 0.3, 2.12))), 0.0));`;
    }
    return `d = opU(d, vec2(sdBox(p - ${v3(b.c)}, ${v3(b.h)}), ${f(b.m)}));`;
  });
  const leaves = FOLIAGE.map(([x, y, z, r]) => `d = opU(d, vec2(leaf(p, vec3(${f(x)}, ${f(y)}, ${f(z)}), ${f(r)}), 4.0));`);
  return [...lines, ...leaves].join("\n  ");
}

// Wireframe: twelve edges per box, plus the chamber. Each segment carries a
// birth value (distance from the chamber, 0..1) so the room draws itself
// outward; the chamber and slab are born first (negative birth).
export function wireSegments() {
  const out: number[] = [];
  const edge = (a: Vec3, b: Vec3, birth: number) => {
    out.push(...a, ...b, 0, birth, ...a, ...b, 1, birth);
  };
  const box = (c: Vec3, h: Vec3, early: boolean) => {
    const corner = (sx: number, sy: number, sz: number): Vec3 => [c[0] + sx * h[0], c[1] + sy * h[1], c[2] + sz * h[2]];
    const pairs: [Vec3, Vec3][] = [];
    for (const sy of [-1, 1]) for (const sz of [-1, 1]) pairs.push([corner(-1, sy, sz), corner(1, sy, sz)]);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) pairs.push([corner(sx, -1, sz), corner(sx, 1, sz)]);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) pairs.push([corner(sx, sy, -1), corner(sx, sy, 1)]);
    for (const [a, b] of pairs) {
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      const r = Math.hypot(mid[0], mid[1] - 1.5, mid[2]);
      edge(a, b, early ? -1 : Math.min(1, r / 17));
    }
  };
  BOXES.forEach((b, i) => box(b.c, b.h, i === 0));
  const { half, bottom, top } = CHAMBER;
  box([0, (bottom + top) / 2, 0], [half, (top - bottom) / 2, half], true);
  return { data: new Float32Array(out), count: out.length / 8 };
}
