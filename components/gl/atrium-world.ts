// The atrium at the foot of the home page. The room itself is modelled and
// lit in Blender (scripts/atrium/build_atrium.py) and arrives as
// /atrium/atrium.glb with baked lightmaps; these are the few facts the live
// scene shares with that build. World units are metres, y up, the glass
// chamber stands at the origin and the camera looks down -z.

export type Vec3 = [number, number, number];

export const CHAMBER_CENTRE: Vec3 = [0, 2.25, 0];
export const SPHERE_RADIUS = 1.3;
export const CHAMBER = { half: 1.7, bottom: 0.16, top: 4.1 };
export const POOL_HALF = 2.12;
// Everything of the room past this depth (behind the chamber) dissolves:
// no back wall, only falling code (atrium-code.ts).
export const BACK_CUT = -5;

// Lightmaps are log-encoded into 8 bits by the build:
// v = log2(1 + L * K) / log2(1 + MAX * K).
export const LM_K = 16;
export const LM_MAX = 24;

// The site's concrete, per material name in the glb: texture and tint.
export const SURFACES: Record<string, { tex: string; tint: Vec3 }> = {
  wall_board: { tex: "board", tint: [0.62, 0.62, 0.64] },
  wall_smooth: { tex: "smooth", tint: [0.55, 0.55, 0.57] },
  floor: { tex: "floor", tint: [0.42, 0.42, 0.44] },
  slab: { tex: "board", tint: [0.5, 0.48, 0.46] },
};

// Emissive materials, linear HDR colour (bloom picks up what passes ~1).
export const EMITTERS: Record<string, Vec3> = {
  emit_warm: [1.15, 1.08, 0.98],
  emit_window_warm: [0.022, 0.02, 0.018],
  emit_window_cool: [0.014, 0.02, 0.032],
  glass_dark: [0.006, 0.008, 0.012],
  pool: [0.004, 0.005, 0.007],
};

// The chamber's twelve glass edges, drawn from the first moment.
export function chamberEdges() {
  const { half: h, bottom: b, top: t } = CHAMBER;
  const c = (x: number, y: number, z: number): Vec3 => [x * h, y, z * h];
  const out: [Vec3, Vec3][] = [];
  for (const y of [b, t]) {
    out.push([c(-1, y, -1), c(1, y, -1)], [c(1, y, -1), c(1, y, 1)], [c(1, y, 1), c(-1, y, 1)], [c(-1, y, 1), c(-1, y, -1)]);
  }
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) out.push([c(x, b, z), c(x, t, z)]);
  return out;
}
