import { LM_K, LM_MAX } from "./atrium-world";

// Shaders for the baked atrium (three.js ShaderMaterials, GLSL1 style; three
// maps them onto WebGL2). Every surface goes through reveal(): before the
// visitor enters only a hologram front exists; behind it the room is lit,
// then fogged.

const LOG_RANGE = Math.log2(1 + LM_MAX * LM_K).toFixed(6);

export const commonGlsl = /* glsl */ `
uniform float uTime;
uniform float uWave;
uniform float uLit;
uniform float uArm;
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
}
vec3 reveal(vec3 lit, vec3 wp) {
  float r = length(wp - vec3(0.0, 1.5, 0.0));
  float front = uWave * 32.0;
  float behind = smoothstep(front, front - 2.5, r);
  float band = exp(-pow((r - front) / 0.8, 2.0)) * step(0.001, uWave) * (1.0 - smoothstep(0.85, 1.0, uWave));
  float scan = 0.55 + 0.45 * sin(wp.y * 28.0 - uTime * 5.0);
  vec3 holo = vec3(0.22, 0.48, 1.0) * scan;
  return lit * behind * uLit + holo * (band * 2.2 + 0.4 * behind * exp(-max(front - r, 0.0) * 0.3) * (1.0 - uLit));
}
vec3 fogged(vec3 c, vec3 wp) {
  float d = distance(cameraPosition, wp);
  float f = 1.0 - exp(-d * 0.045);
  return mix(c, vec3(0.012, 0.015, 0.022) * (0.4 + uLit * 0.6), f);
}`;

export const archVertex = /* glsl */ `
attribute vec2 uv1;
varying vec2 vUv;
varying vec2 vLm;
varying vec3 vWp;
varying vec3 vN;
void main() {
  vUv = uv;
  vLm = uv1;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWp = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

// kind: 0 textured concrete, 1 emissive, 2 floor (textured, dots before entry).
export const archFragment = /* glsl */ `
${commonGlsl}
uniform sampler2D uAlbedo;
uniform sampler2D uRelief;
uniform float uHasRelief;
uniform sampler2D uLmRoom;
uniform sampler2D uLmGlow;
uniform vec3 uTint;
uniform vec3 uEmit;
uniform float uKind;
uniform float uGlow;
uniform float uExposure;
uniform float uCut;
varying vec2 vUv;
varying vec2 vLm;
varying vec3 vWp;
varying vec3 vN;
// The concrete's relief, lit by the light falling from above and the LED:
// the bake holds the light, this lets the surface catch it.
float relief() {
  if (uHasRelief < 0.5) return 1.0;
  vec3 ng = normalize(vN);
  vec3 dp1 = dFdx(vWp), dp2 = dFdy(vWp);
  vec2 du1 = dFdx(vUv), du2 = dFdy(vUv);
  vec3 dp2perp = cross(dp2, ng), dp1perp = cross(ng, dp1);
  vec3 tg = dp2perp * du1.x + dp1perp * du2.x;
  vec3 bt = dp2perp * du1.y + dp1perp * du2.y;
  float inv = inversesqrt(max(dot(tg, tg), dot(bt, bt)) + 1e-8);
  vec3 tn = texture2D(uRelief, vUv).xyz * 2.0 - 1.0;
  vec3 nd = normalize(tg * inv * tn.x + bt * inv * tn.y + ng * tn.z);
  vec3 l = normalize(normalize(vec3(0.0, 4.1, 0.0) - vWp) + vec3(0.0, 0.8, 0.0));
  // Fades out where the texture is too fine to resolve (no sparkle).
  float far = smoothstep(0.004, 0.02, length(fwidth(vUv)));
  return clamp(1.0 + dot(nd - ng, l) * 0.7 * (1.0 - far), 0.8, 1.2);
}
vec3 decode(vec3 v) { return (exp2(v * ${LOG_RANGE}) - 1.0) / ${LM_K.toFixed(1)}; }
void main() {
  // Behind the chamber the room frays out into grains on a noisy edge.
  float edge = vWp.z - (uCut + (vnoise(vWp.xy * 1.7 + vWp.z * 0.3) - 0.5) * 1.6);
  if (edge < 0.0) discard;
  // The bake's warm accents are pulled toward the site's palette: mostly
  // neutral, slightly cool; the sphere's glow stays as baked.
  vec3 room = decode(texture2D(uLmRoom, vLm).rgb);
  room = mix(vec3(dot(room, vec3(0.3, 0.59, 0.11))), room, 0.3) * vec3(0.86, 0.92, 1.04);
  vec3 light = room + decode(texture2D(uLmGlow, vLm).rgb) * uGlow;
  vec3 col;
  if (uKind > 0.5 && uKind < 1.5) {
    col = uEmit + light * 0.003;
  } else {
    vec3 albedo = texture2D(uAlbedo, vUv).rgb * uTint;
    col = albedo * light * uExposure * relief();
  }
  col = reveal(col, vWp);
  if (uKind > 1.5) {
    // The perforated floor round the chamber, seen before the room exists.
    float dots = smoothstep(0.3, 0.12, length(fract(vWp.xz * 5.0) - 0.5));
    col += vec3(0.5, 0.62, 0.9) * dots * 0.1 * exp(-length(vWp.xz) * 0.3) * (0.3 + uArm) * (1.0 - uLit);
  }
  // A faint lime ember where the room frays.
  col += vec3(0.58, 1.0, 0.05) * smoothstep(0.3, 0.0, edge) * 0.35 * (0.3 + 0.7 * uLit);
  gl_FragColor = vec4(fogged(col, vWp), 1.0);
}`;

// The LED ceiling under the slab: a grid of twinkling dots (bloom makes them
// glow); dark before entry.
export const ledVertex = /* glsl */ `
varying vec3 vWp;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWp = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

export const ledFragment = /* glsl */ `
${commonGlsl}
uniform float uLed;
varying vec3 vWp;
void main() {
  vec2 g = vWp.xz / 0.13;
  vec2 cell = floor(g);
  float h = hash12(cell);
  // Antialiased dots that settle to an even glow when too small to resolve
  // (no moiré as the camera drifts).
  float d = length(fract(g) - 0.5);
  float aa = fwidth(d) * 1.5;
  float dotShape = mix(1.0 - smoothstep(0.17 - aa, 0.17 + aa, d), 0.09, smoothstep(0.08, 0.25, aa));
  float twinkle = 0.8 + 0.2 * sin(uTime * (0.25 + h * 0.5) + h * 40.0);
  vec3 col = vec3(0.02) + vec3(0.8, 0.88, 1.0) * dotShape * twinkle * uLed;
  gl_FragColor = vec4(fogged(reveal(col, vWp) + vec3(0.6, 0.7, 1.0) * dotShape * uArm * 0.25 * (1.0 - uLit), vWp), 1.0);
}`;

// Light in the air, raymarched inside one box round the room: shafts falling
// from the open roof, and the beam under the LED slab. Additive.
export const airVertex = /* glsl */ `
varying vec3 vWp;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWp = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

export const airFragment = /* glsl */ `
${commonGlsl}
uniform vec3 uBoxMin;
uniform vec3 uBoxMax;
uniform float uGlow;
varying vec3 vWp;
void main() {
  vec3 ro = cameraPosition;
  vec3 rd = normalize(vWp - ro);
  vec3 t0 = (uBoxMin - ro) / rd, t1 = (uBoxMax - ro) / rd;
  vec3 tn = min(t0, t1), tf = max(t0, t1);
  float enter = max(max(tn.x, tn.y), max(tn.z, 0.0));
  float leave = min(min(tf.x, tf.y), tf.z);
  float span = max(leave - enter, 0.0);
  vec3 sd = normalize(vec3(-0.35, -1.0, 0.25));
  vec3 su = normalize(cross(sd, vec3(0.0, 0.0, 1.0)));
  float jitter = hash12(gl_FragCoord.xy);
  float shafts = 0.0, beam = 0.0;
  for (int i = 0; i < 14; i++) {
    vec3 q = ro + rd * (enter + (float(i) + jitter) / 14.0 * span);
    float u = dot(q, su);
    float stripe = pow(0.5 + 0.5 * sin(u * 1.25 + sin(u * 0.29) * 3.0), 10.0);
    shafts += stripe * smoothstep(0.0, 8.0, q.y) * smoothstep(13.0, 7.0, q.y) * (0.6 + 0.4 * vnoise(q.xz * 0.7 + uTime * 0.05));
    float inside = smoothstep(2.3, 1.8, max(abs(q.x), abs(q.z))) * step(q.y, 4.1) * step(0.0, q.y);
    float streak = pow(vnoise(q.xz * 7.0), 6.0) * 5.0;
    beam += inside * (0.35 + 0.35 * vnoise(q.xy * 1.3 + vec2(0.0, uTime * 0.12)) + streak) * (0.4 + 0.6 * q.y / 4.1);
  }
  shafts *= span / 14.0;
  beam *= span / 14.0;
  vec3 col = vec3(0.4, 0.52, 0.78) * shafts * 0.075 * (0.6 + uArm * 0.8 + uLit * 0.4);
  col += vec3(0.62, 0.72, 1.0) * beam * 0.07 * (0.2 + uArm * 0.5 + uLit * 0.9 + uGlow * 0.6);
  gl_FragColor = vec4(col, 1.0);
}`;

// The wet floor and the pool: a planar reflection laid over the floor,
// strong in puddles and the pool (with ripples), faint elsewhere.
export const mirrorShader = {
  name: "AtriumMirror",
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uTime: { value: 0 },
    uWave: { value: 0 },
    uLit: { value: 0 },
    uArm: { value: 0 },
    uRipple: { value: 0 },
  },
  vertexShader: /* glsl */ `
uniform mat4 textureMatrix;
varying vec4 vUv;
varying vec3 vWp;
void main() {
  vUv = textureMatrix * vec4(position, 1.0);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWp = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,
  fragmentShader: /* glsl */ `
${commonGlsl}
uniform sampler2D tDiffuse;
uniform float uRipple;
varying vec4 vUv;
varying vec3 vWp;
void main() {
  vec2 p = vWp.xz;
  bool pool = max(abs(p.x), abs(p.y)) < 2.12;
  float r = length(p);
  vec2 shift = pool
    ? normalize(p + 1e-4) * sin(r * 12.0 - uTime * 1.8) * 0.012 * (0.5 + uRipple) * exp(-r * 0.4)
    : vec2(0.0);
  vec4 uv = vUv;
  uv.xy += shift * uv.w;
  vec3 refl = texture2DProj(tDiffuse, uv).rgb * 0.5;
  // The pool reads as deep, dark water under its reflections.
  if (pool) refl *= 0.45;
  refl += texture2DProj(tDiffuse, uv + vec4(0.006, 0.0, 0.0, 0.0) * uv.w).rgb * 0.25;
  refl += texture2DProj(tDiffuse, uv - vec4(0.006, 0.0, 0.0, 0.0) * uv.w).rgb * 0.25;
  float puddle = smoothstep(0.42, 0.66, vnoise(p * 0.32 + 3.0));
  vec3 v = normalize(cameraPosition - vWp);
  float fres = 0.04 + 0.96 * pow(1.0 - max(v.y, 0.0), 5.0);
  float k = pool ? 0.6 : mix(0.04, 0.32, puddle);
  float a = clamp(k * (0.35 + 0.65 * fres), 0.0, 1.0);
  float r2 = length(vWp - vec3(0.0, 1.5, 0.0));
  float behind = smoothstep(uWave * 32.0, uWave * 32.0 - 2.5, r2) * uLit;
  gl_FragColor = vec4(refl, a * behind);
}`,
};

export const wireVertex = /* glsl */ `
attribute vec3 aA;
attribute vec3 aB;
attribute float aEnd;
attribute float aBirth;
uniform float uGrow;
uniform float uAlpha;
uniform float uKeep;
varying float vA;
void main() {
  float g = aBirth < 0.0 ? 1.0 : clamp((uGrow * 1.3 - aBirth) / 0.25, 0.0, 1.0);
  vec3 p = aEnd < 0.5 ? aA : mix(aA, aB, g);
  vA = step(0.001, g) * (aBirth < 0.0 ? max(uAlpha, uKeep) : uAlpha);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;

export const wireFragment = /* glsl */ `
varying float vA;
void main() {
  gl_FragColor = vec4(vec3(0.62, 0.74, 1.0) * vA * 0.7, 1.0);
}`;

// Haze round the sphere and mist over the pool (the light curtain falls
// inside the air volume). All additive, all slow: nothing here may flicker.
export const hazeVertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vWp;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWp = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

export const haloFragment = /* glsl */ `
uniform float uGlow;
varying vec2 vUv;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = exp(-d * d * 5.0) * 0.12 + exp(-d * d * 18.0) * 0.08;
  gl_FragColor = vec4(vec3(0.62, 0.72, 1.0) * a * uGlow, 1.0);
}`;

export const mistFragment = /* glsl */ `
${commonGlsl}
uniform float uGlow;
varying vec2 vUv;
varying vec3 vWp;
void main() {
  vec2 p = vWp.xz;
  float n = vnoise(p * 1.1 + vec2(uTime * 0.05, uTime * 0.03)) * 0.6 + vnoise(p * 2.7 - uTime * 0.04) * 0.4;
  float fall = exp(-dot(p, p) * 0.12);
  gl_FragColor = vec4(vec3(0.55, 0.65, 0.9) * pow(n, 3.0) * fall * 0.05 * uLit * (0.35 + uGlow), 1.0);
}`;

// Last: the site's still grain and a vignette, in display space.
export const grainShader = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
uniform sampler2D tDiffuse;
varying vec2 vUv;
float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  vec2 d = vUv - 0.5;
  c.rgb *= 1.0 - dot(d, d) * 1.1;
  c.rgb += (h(gl_FragCoord.xy) - 0.5) * 0.035;
  gl_FragColor = c;
}`,
};
