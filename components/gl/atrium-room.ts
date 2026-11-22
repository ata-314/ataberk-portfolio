import { sceneGlsl } from "./atrium-world";

// The atrium room, raymarched at reduced resolution into its own target.
// Before the visitor enters it is near black: light shafts in the fog and a
// perforated floor around the chamber. Entering sends a hologram front out
// from the chamber; behind it the concrete room is lit (LED slab, warm
// uplights on the pillars, the bead sphere's own glow on a wet floor).

export const fullscreenVertex = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

export const roomFragment = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uCam;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uFwd;
uniform float uTan;
uniform float uAspect;
uniform float uArm;
uniform float uWave;
uniform float uLit;
uniform float uGlow;
uniform float uRipple;

const vec3 CENTRE = vec3(0.0, 2.25, 0.0);

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), f.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), f.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
float fbm(vec3 p) { return noise(p) * 0.6 + noise(p * 2.7) * 0.28 + noise(p * 7.1) * 0.12; }

float sdBox(vec3 p, vec3 h) {
  vec3 q = abs(p) - h;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}
vec2 opU(vec2 a, vec2 b) { return a.x < b.x ? a : b; }
float leaf(vec3 p, vec3 c, float r) {
  float d = length(p - c) - r;
  if (d > 0.45) return d;
  return (d + (noise(p * 5.0) - 0.5) * 0.4 + (noise(p * 13.0) - 0.5) * 0.12) * 0.55;
}

vec2 map(vec3 p) {
  bool pool = max(abs(p.x), abs(p.z)) < 2.12;
  vec2 d = vec2(pool ? p.y + 0.05 : p.y, pool ? 3.0 : 2.0);
  ${sceneGlsl()}
  return d;
}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(0.004, 0.0);
  return normalize(vec3(
    map(p + e.xyy).x - map(p - e.xyy).x,
    map(p + e.yxy).x - map(p - e.yxy).x,
    map(p + e.yyx).x - map(p - e.yyx).x));
}

float occlusion(vec3 p, vec3 n) {
  float o = 0.0;
  float w = 1.0;
  for (int i = 1; i <= 4; i++) {
    float h = 0.12 * float(i);
    o += (h - map(p + n * h).x) * w;
    w *= 0.6;
  }
  return clamp(1.0 - o * 1.6, 0.0, 1.0);
}

// The LED ceiling: a grid of dots under the slab that twinkle.
float led(vec2 xz) {
  vec2 g = xz / 0.15;
  vec2 cell = floor(g);
  float d = length(fract(g) - 0.5);
  float h = hash12(cell);
  float edge = smoothstep(2.2, 1.9, max(abs(xz.x), abs(xz.y)));
  return smoothstep(0.24, 0.06, d) * (0.55 + 0.45 * sin(uTime * (1.0 + h * 2.0) + h * 40.0)) * edge;
}

vec3 shade(vec3 p, vec3 rd, float mat) {
  vec3 n = normalAt(p);
  if (mat > 2.5 && mat < 3.5) {
    // Ripples spreading from under the sphere.
    float r = length(p.xz);
    n = normalize(n + vec3(p.x, 0.0, p.z) / max(r, 0.01) * sin(r * 13.0 - uTime * 1.8) * 0.035 * exp(-r * 0.6) * (0.4 + uRipple));
  }
  float ao = occlusion(p, n);
  float grain = fbm(p * 1.7);
  vec3 albedo = vec3(0.19, 0.185, 0.18) * (0.7 + grain * 0.6);
  // Board-formed concrete: faint horizontal joints on walls.
  if (abs(n.y) < 0.5) albedo *= 1.0 - 0.3 * smoothstep(0.03, 0.0, abs(fract(p.y / 0.45) - 0.5) - 0.46);
  if (mat > 3.5 && mat < 4.5) albedo = mix(vec3(0.05, 0.1, 0.03), vec3(0.22, 0.34, 0.08), noise(p * 9.0));
  if (mat > 2.5 && mat < 3.5) albedo = vec3(0.01, 0.012, 0.016);

  vec3 col = vec3(0.04, 0.05, 0.075) * (0.55 + 0.45 * n.y) * ao * albedo * 5.0;
  // LED slab: light pouring down from its underside.
  vec3 lp = vec3(clamp(p.x, -2.0, 2.0), 4.08, clamp(p.z, -2.0, 2.0));
  vec3 l = lp - p;
  float dl = length(l);
  l /= dl;
  float cone = pow(max(l.y, 0.0), 1.4);
  col += albedo * vec3(0.75, 0.82, 1.0) * max(dot(n, l), 0.0) * cone * 9.0 / (1.0 + dl * dl * 0.35) * ao;
  // The sphere's own glow.
  vec3 s = CENTRE - p;
  float ds = length(s);
  s /= ds;
  col += albedo * vec3(0.7, 0.82, 1.0) * max(dot(n, s), 0.0) * uGlow * 7.0 / (1.0 + ds * ds * 0.25) * ao;
  // Warm uplights at the feet of the pillars, and a wash under the balcony.
  if (mat > 4.5 && mat < 5.5) col += vec3(1.0, 0.62, 0.3) * exp(-p.y * 0.9) * 0.55 * (0.6 + 0.4 * grain);
  if (mat > 5.5 && mat < 6.5 && p.y < 4.42) col += vec3(1.0, 0.6, 0.28) * exp(-(4.42 - p.y) * 1.1) * 0.45 * (0.6 + 0.4 * grain);
  // Lit windows high on the back wall: the building at night.
  if (mat > 5.5 && mat < 6.5 && n.z > 0.5 && p.y > 5.6 && p.y < 9.8) {
    vec2 cell = vec2(floor(p.x / 1.5), floor((p.y - 5.6) / 1.4));
    vec2 f = vec2(fract(p.x / 1.5), fract((p.y - 5.6) / 1.4));
    float pane = step(0.12, f.x) * step(f.x, 0.88) * step(0.15, f.y) * step(f.y, 0.85);
    float on = step(0.45, hash12(cell + 7.0));
    col += mix(vec3(0.35, 0.5, 0.8), vec3(1.0, 0.75, 0.45), step(0.8, hash12(cell + 3.0))) * pane * on * 0.32 * (0.7 + 0.3 * noise(vec3(f * 6.0, cell.x)));
  }
  if (mat > 3.5 && mat < 4.5) col += vec3(0.55, 0.85, 0.2) * exp(-(p.y - 0.6) * 1.4) * 0.35 * ao;
  if (mat > 6.5 && mat < 7.5 && n.y < 0.5) col += vec3(1.0, 0.7, 0.35) * smoothstep(0.76, 0.6, p.y) * 0.25;
  // LED underside itself.
  if (mat > 0.5 && mat < 1.5 && n.y < -0.5) col = vec3(0.05) + vec3(0.8, 0.88, 1.0) * led(p.xz) * 2.2;

  // Wet floor and pool: reflections of the LED grid and the sphere.
  if (mat > 1.5 && mat < 3.5) {
    bool water = mat > 2.5;
    float puddle = water ? 1.0 : smoothstep(0.42, 0.62, noise(vec3(p.xz * 0.45, 1.0)));
    vec3 r = reflect(rd, n);
    float fres = 0.04 + 0.96 * pow(1.0 - max(dot(-rd, n), 0.0), 5.0);
    float k = mix(0.25, 1.0, puddle) * (water ? 0.9 : 0.55);
    vec3 refl = vec3(0.0);
    if (r.y > 0.0) {
      float t = (4.08 - p.y) / r.y;
      vec2 hit = p.xz + r.xz * t;
      refl += vec3(0.8, 0.88, 1.0) * led(hit) * 1.4 * smoothstep(9.0, 3.0, t);
    }
    float toward = max(dot(r, s), 0.0);
    refl += vec3(0.75, 0.85, 1.0) * uGlow * (pow(toward, 60.0) * 3.0 + pow(toward, 6.0) * 0.25);
    refl += vec3(1.0, 0.62, 0.3) * 0.08 * smoothstep(0.6, 1.0, abs(r.x));
    col += refl * k * (0.35 + fres);
  }
  return col;
}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 rd = normalize(uFwd + uRight * ndc.x * uTan * uAspect + uUp * ndc.y * uTan);
  vec3 ro = uCam;
  float t = 0.05;
  float mat = -1.0;
  for (int i = 0; i < 96; i++) {
    vec2 h = map(ro + rd * t);
    if (h.x < 0.0015 * t) { mat = h.y; break; }
    t += h.x;
    if (t > 42.0) break;
  }
  vec3 p = ro + rd * t;
  float jitter = hash12(gl_FragCoord.xy + fract(uTime) * 61.0);

  // Hologram front: the room exists behind it, glows blue on it.
  float r = length(p - vec3(0.0, 1.5, 0.0));
  float front = uWave * 26.0;
  float behind = smoothstep(front, front - 2.0, r);
  float band = exp(-pow((r - front) / 0.7, 2.0)) * step(0.001, uWave) * (1.0 - smoothstep(0.85, 1.0, uWave));
  vec3 sky = mix(vec3(0.012, 0.016, 0.03), vec3(0.03, 0.045, 0.08), clamp(rd.y * 1.5, 0.0, 1.0));
  vec3 col = sky * (0.4 + uLit * 0.6);
  if (mat >= 0.0) {
    vec3 lit = shade(p, rd, mat);
    float scan = 0.65 + 0.35 * sin(p.y * 40.0 - uTime * 6.0);
    vec3 holo = vec3(0.3, 0.55, 1.0) * scan;
    col = lit * behind * uLit + holo * (band * 1.6 + 0.3 * behind * exp(-max(front - r, 0.0) * 0.35) * (1.0 - uLit * 0.7));
    // The perforated floor round the chamber, seen before the room exists.
    if (mat > 1.5 && mat < 2.5) {
      float dots = smoothstep(0.3, 0.12, length(fract(p.xz * 5.0) - 0.5));
      col += vec3(0.55, 0.65, 0.85) * dots * 0.14 * exp(-length(p.xz) * 0.32) * (0.35 + uArm) * (1.0 - behind * uLit);
    }
    float fogAmount = 1.0 - exp(-t * 0.03);
    col = mix(col, vec3(0.02, 0.028, 0.045) * (0.5 + uLit), fogAmount);
  }

  // Light in the fog: shafts falling from the open roof, and the beam under
  // the LED slab.
  vec3 sd = normalize(vec3(-0.35, -1.0, 0.22));
  vec3 su = normalize(cross(sd, vec3(0.0, 0.0, 1.0)));
  float shafts = 0.0;
  float beam = 0.0;
  float span = min(t, 26.0);
  for (int i = 0; i < 12; i++) {
    float st = (float(i) + jitter) / 12.0 * span;
    vec3 q = ro + rd * st;
    float u = dot(q, su);
    float stripe = pow(0.5 + 0.5 * sin(u * 1.3 + sin(u * 0.31) * 3.0), 8.0);
    shafts += stripe * smoothstep(0.0, 7.0, q.y) * smoothstep(13.0, 6.0, q.y);
    float inside = smoothstep(2.3, 1.9, max(abs(q.x), abs(q.z))) * step(q.y, 4.1) * step(0.0, q.y);
    beam += inside * (0.6 + 0.4 * noise(q * 1.5 + vec3(0.0, uTime * 0.15, 0.0)));
  }
  shafts *= span / 12.0;
  beam *= span / 12.0;
  col += vec3(0.42, 0.52, 0.72) * shafts * 0.02 * (0.6 + uArm * 0.9 + uLit * 0.3);
  col += vec3(0.6, 0.7, 0.95) * beam * 0.02 * (0.25 + uArm * 0.6 + uLit * 0.8 + uGlow * 0.6);

  col += (jitter - 0.5) / 255.0;
  outColor = vec4(col, 1.0);
}`;

// Upscale of the room target, with vignette and a still grain.
export const blitFragment = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uRoom;
uniform float uTime;
void main() {
  vec3 col = texture(uRoom, vUv).rgb;
  vec2 c = vUv - 0.5;
  col *= 1.0 - dot(c, c) * 0.9;
  col = col / (1.0 + col * 0.6);
  col = pow(col, vec3(0.92));
  outColor = vec4(col, 1.0);
}`;
