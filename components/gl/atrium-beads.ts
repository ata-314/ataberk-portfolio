// Beads: the site's baked bird flies in over the page's own grain field and
// its grains come apart into a sphere of small voxel beads. The sphere is
// liquid and restless: a thick shell that bulges and rolls in lobes, drifts,
// wound with bone ribbons (a few lime) over ink, every bead
// streaming along its ribbon, the surface rolling with slow currents, a
// ribbon now and then peeling off and settling. On a slow cycle the whole
// mass pours back into the bird (now dense: every bead of it), which beats
// its wings and circles inside the chamber before melting into the sphere
// again. The cursor parts the beads, a click ripples them.

// three ShaderMaterial, glslVersion GLSL3 (for gl_VertexID and texelFetch).
export const beadVertex = /* glsl */ `
precision highp sampler2D;
uniform sampler2D uPos;
uniform mat4 uBird;
uniform float uFlap;
uniform float uForm;
uniform float uDense;
uniform float uTime;
uniform float uCopies;
uniform vec3 uRayD;
uniform float uRayOn;
uniform vec3 uHitDir;
uniform float uHitAge;
uniform float uPx;
out vec3 vCol;
out float vAlpha;

const float N = 9000.0;
const vec3 CENTRE0 = vec3(0.0, 2.25, 0.0);
const float R = 1.3;

float hash(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }

vec3 birdAt(float idx, float frame) {
  ivec2 at = ivec2(int(mod(idx, 2048.0)), int(frame * 5.0 + floor(idx / 2048.0)));
  return texelFetch(uPos, at, 0).xyz;
}

mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }

// Slow, smooth currents (sums of sines, so nothing ever pops).
vec3 current(vec3 p, float t) {
  return vec3(
    sin(p.y * 2.3 + t * 0.7) + sin(p.z * 3.1 - t * 0.5),
    sin(p.z * 2.1 + t * 0.6) + sin(p.x * 2.9 + t * 0.45),
    sin(p.x * 2.5 - t * 0.65) + sin(p.y * 3.3 + t * 0.4)) * 0.5;
}

void main() {
  float id = float(gl_VertexID);
  float grain = mod(id, N);
  float copy = floor(id / N);
  float h = hash(grain);
  float h2 = hash(id + 17.0);
  float h3 = hash(id * 1.37 + 5.0);
  float h4 = hash(id * 0.71 + 11.0);
  float t = uTime;
  // The whole mass drifts on a slow figure.
  vec3 CENTRE = CENTRE0 + vec3(sin(t * 0.47) * 0.28, sin(t * 0.83) * 0.16, sin(t * 0.31) * 0.2);

  // The bird: two baked frames of the wing beat, blended. Copies sit a hair
  // off their grain so the dense bird reads as a solid, beaded body.
  float frame = uFlap * 16.0;
  float first = floor(frame);
  vec3 local = mix(birdAt(grain, first), birdAt(grain, mod(first + 1.0, 16.0)), frame - first);
  local -= vec3(0.0, -1.0, -0.25);
  local += (vec3(h3, h4, h2) - 0.5) * 0.035 * step(0.5, copy);
  vec3 bird = (uBird * vec4(local, 1.0)).xyz;

  // Its place on the sphere: a Fibonacci lattice through a thick shell.
  float total = N * uCopies;
  float si = grain * uCopies + copy;
  float y = 1.0 - 2.0 * (si + 0.5) / total;
  float ring = sqrt(max(0.0, 1.0 - y * y));
  float phi = si * 2.39996323;
  vec3 s = vec3(cos(phi) * ring, y, sin(phi) * ring);
  // Ribbon frame: each bead streams round the ribbon axis at its own pace,
  // faster on the white ribbons, so the surface flows like a liquid.
  mat3 band = rotX(-0.3) * rotZ(0.95);
  vec3 bs = band * s;
  float lat = asin(clamp(bs.y, -1.0, 1.0));
  float lon0 = atan(bs.z, bs.x);
  float stripe0 = sin(lat * 6.5 + lon0 + t * 0.4);
  float flow = t * (0.18 + 0.32 * smoothstep(-0.2, 0.8, stripe0)) * (0.7 + 0.6 * h);
  bs = rotY(flow) * bs;
  float lon = atan(bs.z, bs.x);
  float fuzz = sin(bs.x * 9.0 + t * 0.9) * sin(bs.y * 7.0 - t * 0.7) * sin(bs.z * 8.0 + t * 0.6);
  float stripe = sin(lat * 6.5 + lon + t * 0.4);
  float white = smoothstep(0.0, 0.6, stripe + fuzz * 0.55 + (h4 - 0.5) * 0.35);
  vec3 s2 = transpose(band) * bs;
  mat3 spin = rotX(0.42 + sin(t * 0.37) * 0.35) * rotZ(sin(t * 0.29) * 0.25) * rotY(t * 0.38);
  vec3 n = spin * s2;
  // Breathing outline and rolling currents.
  // Liquid lobes: three travelling waves of different size and speed.
  float wobble = 1.0
    + 0.06 * sin(dot(s2, vec3(2.1, 1.3, -1.7)) * 2.0 + t * 1.6)
    + 0.04 * sin(dot(s2, vec3(-1.1, 2.7, 0.6)) * 3.0 - t * 1.25)
    + 0.025 * sin(dot(s2, vec3(1.7, -0.4, 2.3)) * 5.0 + t * 2.3);
  float loose = step(0.955, h3);
  float radius = R * (0.9 + 0.1 * sqrt(h4)) * wobble;
  radius += loose * R * (0.1 + 0.45 * h) * (0.6 + 0.4 * sin(t * 1.4 + h * 6.28));
  if (uHitAge >= 0.0) {
    float ang = acos(clamp(dot(n, uHitDir), -1.0, 1.0));
    radius += exp(-pow(ang - uHitAge * 2.4, 2.0) * 18.0) * exp(-uHitAge * 1.3) * 0.32;
  }
  vec3 sphere = CENTRE + n * radius + current(n * 1.6, t * 2.2) * 0.07;
  // Every few seconds part of a ribbon peels off, streams round and settles.
  float cycle = fract(t / 5.0 + 0.3);
  float window = exp(-pow(sin((lon - cycle * 6.2832) * 0.5) * 3.0, 2.0)) * white * step(0.55, h);
  float peel = window * sin(cycle * 3.14159) * sin(cycle * 3.14159);
  vec3 along = normalize(cross(spin * vec3(0.0, 1.0, 0.0), n) + vec3(1e-4));
  sphere += (n * 0.6 + along * 1.2) * peel * (0.4 + h2);

  // Bird ↔ sphere: wing tips go first; each bead takes its own swirling
  // path through the currents.
  float delay = 0.42 * (1.0 - clamp(abs(local.x) / 2.9, 0.0, 1.0)) + 0.25 * h + copy * 0.03;
  float e = smoothstep(0.0, 1.0, clamp((uForm * 1.8 - delay) / 0.85, 0.0, 1.0));
  float arc = sin(e * 3.14159);
  vec3 around = normalize(cross(vec3(0.0, 1.0, 0.0), bird - CENTRE) + vec3(0.001, 0.0, 0.0));
  vec3 p = mix(bird, sphere, e) + around * arc * (0.4 + h * 0.8) + current(bird * 0.8 + h, t) * arc * 0.5;
  // The cursor parts the beads.
  vec3 off = p - (cameraPosition + uRayD * dot(p - cameraPosition, uRayD));
  float push = (1.0 - smoothstep(0.0, 0.45, length(off))) * uRayOn;
  p += normalize(off + 1e-4) * push * 0.22;

  // On its first flight the bird is its 9000 grains; the copies appear as
  // it melts, and stay for every later bird.
  float alpha = copy < 0.5 ? 1.0 : max(smoothstep(0.0, 0.3, e), uDense);

  // Light: the LED slab above. Ribbon beads are white, bright on top (into
  // bloom), dimmer below; beads between are dark navy with a sheen. The
  // bird is bone, lit from above.
  vec3 toLed = normalize(vec3(0.0, 4.1, 0.0) - p);
  float diffuse = max(dot(n, toLed), 0.0);
  float top = smoothstep(-0.7, 1.0, n.y);
  // The site's palette: bone ribbons, every few a lime one, over ink.
  float limeBand = step(0.6, sin(lat * 3.25 + lon * 0.5 + t * 0.2)) * step(0.4, h);
  vec3 ribbon = mix(vec3(0.95, 0.92, 0.85), vec3(0.78, 1.0, 0.24), limeBand);
  vec3 bright = ribbon * (0.3 + 0.8 * top * top + diffuse * 0.2) * (0.7 + 0.5 * h2);
  vec3 dark = vec3(0.12, 0.13, 0.115) * (0.55 + 1.2 * diffuse) + vec3(0.35, 0.45, 0.2) * step(0.94, h2) * diffuse;
  float sparkle = pow(0.5 + 0.5 * sin(t * (1.4 + h * 2.4) + h2 * 40.0), 40.0) * white * 1.2;
  vec3 sphereCol = mix(dark, bright, white) + vec3(0.9, 1.0, 0.7) * sparkle + bright * loose * 0.3;
  // The bird: lit from the LED above (top of the wings bright, belly in
  // shadow), every bead a slightly different tone so the form reads.
  float birdTop = smoothstep(-1.45, -0.55, local.y);
  float birdLight = 0.12 + 0.95 * birdTop * birdTop;
  vec3 birdCol = vec3(0.95, 0.92, 0.85) * birdLight * (0.55 + 0.7 * h2);
  vec3 col = mix(birdCol, sphereCol, e);
  col = mix(col, vec3(0.78, 1.0, 0.24) * 1.2, push * push * 0.15);

  vec4 clip = projectionMatrix * viewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float world = mix(mix(0.026, 0.016, uDense), mix(0.019, 0.023, white) * (1.0 - loose * 0.35), e);
  gl_PointSize = max(1.5, world * uPx / clip.w);
  vCol = col;
  vAlpha = alpha;
}`;

export const beadFragment = /* glsl */ `
in vec3 vCol;
in float vAlpha;
out vec4 outColor;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  // Fading beads dissolve by a fixed dither, so every bead stays opaque.
  float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  if (vAlpha < dither || max(abs(c.x), abs(c.y)) > 0.86) discard;
  // A small lit cube: brighter top face, darker lower edge.
  float shade = 1.05 - 0.3 * smoothstep(-0.2, 0.86, c.y) - 0.1 * c.x;
  outColor = vec4(min(vCol * shade, vec3(1.0)), 1.0);
}`;
