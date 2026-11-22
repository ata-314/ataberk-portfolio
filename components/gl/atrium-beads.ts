// Beads: the site's baked bird flies into the glass chamber and its grains
// come apart into a sphere of small voxel beads (each grain spawns a few
// copies on the way): a thick, wobbling shell wound with white ribbons over
// dark navy, lit from the LED slab above; now and then a ribbon peels off and
// settles again. The cursor parts the beads, a click ripples them.

// three ShaderMaterial, glslVersion GLSL3 (for gl_VertexID and texelFetch).
export const beadVertex = /* glsl */ `
precision highp sampler2D;
uniform sampler2D uPos;
uniform mat4 uBird;
uniform float uFlap;
uniform float uMorph;
uniform float uBirdOn;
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
const vec3 CENTRE = vec3(0.0, 2.25, 0.0);
const float R = 1.3;

float hash(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }

vec3 birdAt(float idx, float frame) {
  ivec2 at = ivec2(int(mod(idx, 2048.0)), int(frame * 5.0 + floor(idx / 2048.0)));
  return texelFetch(uPos, at, 0).xyz;
}

mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }

void main() {
  float id = float(gl_VertexID);
  float grain = mod(id, N);
  float copy = floor(id / N);
  float h = hash(grain);
  float h2 = hash(id + 17.0);

  // The bird: two baked frames of the wing beat, blended.
  float frame = uFlap * 16.0;
  float first = floor(frame);
  vec3 local = mix(birdAt(grain, first), birdAt(grain, mod(first + 1.0, 16.0)), frame - first);
  local -= vec3(0.0, -1.0, -0.25);
  vec3 bird = (uBird * vec4(local, 1.0)).xyz;

  // Its place on the sphere: a Fibonacci lattice over every bead, spread
  // through a thick shell, with a few loose beads drifting outside it.
  float total = N * uCopies;
  float si = grain * uCopies + copy;
  float y = 1.0 - 2.0 * (si + 0.5) / total;
  float ring = sqrt(max(0.0, 1.0 - y * y));
  float phi = si * 2.39996323;
  vec3 s = vec3(cos(phi) * ring, y, sin(phi) * ring);
  float h3 = hash(id * 1.37 + 5.0);
  float h4 = hash(id * 0.71 + 11.0);
  // Diagonal ribbons wound round the sphere: white beads on them, dark navy
  // beads between, with soft noisy edges. They turn with the sphere.
  vec3 bs = rotX(-0.35) * rotZ(0.6) * s;
  float lat = asin(clamp(bs.y, -1.0, 1.0));
  float lon = atan(bs.z, bs.x);
  float fuzz = sin(s.x * 9.0 + uTime * 0.3) * sin(s.y * 7.0 - uTime * 0.21) * sin(s.z * 8.0 + uTime * 0.17);
  float stripe = sin(lat * 6.5 + lon + uTime * 0.12);
  float white = smoothstep(0.0, 0.6, stripe + fuzz * 0.55 + (h4 - 0.5) * 0.35);
  mat3 spin = rotX(0.42) * rotY(uTime * 0.11);
  vec3 n = spin * s;
  // A slow wobble keeps the outline from ever being a clean sphere.
  float wobble = 1.0 + 0.05 * sin(dot(s, vec3(2.1, 1.3, -1.7)) * 2.0 + uTime * 0.55) + 0.03 * sin(dot(s, vec3(-1.1, 2.7, 0.6)) * 3.0 - uTime * 0.4);
  float loose = step(0.955, h3);
  float radius = R * (0.84 + 0.16 * sqrt(h4)) * wobble;
  radius += loose * R * (0.08 + 0.3 * h) * (0.7 + 0.3 * sin(uTime * 0.5 + h * 6.28));
  if (uHitAge >= 0.0) {
    float ang = acos(clamp(dot(n, uHitDir), -1.0, 1.0));
    radius += exp(-pow(ang - uHitAge * 2.4, 2.0) * 18.0) * exp(-uHitAge * 1.3) * 0.32;
  }
  vec3 sphere = CENTRE + n * radius;
  // Every few seconds part of a ribbon peels off, streams round and settles.
  float cycle = fract(uTime / 9.0 + 0.3);
  float window = exp(-pow(sin((lon - cycle * 6.2832) * 0.5) * 3.0, 2.0)) * white * step(0.55, h);
  float peel = window * sin(cycle * 3.14159) * sin(cycle * 3.14159);
  vec3 along = normalize(cross(spin * vec3(0.0, 1.0, 0.0), n) + vec3(1e-4));
  sphere += (n * 0.45 + along * 0.9) * peel * (0.4 + h2);
  // The cursor parts the beads.
  vec3 off = sphere - (cameraPosition + uRayD * dot(sphere - cameraPosition, uRayD));
  float push = (1.0 - smoothstep(0.0, 0.45, length(off))) * uRayOn;
  sphere += normalize(off + 1e-4) * push * 0.22 + n * push * 0.1;

  // Bird to sphere: wing tips first, each grain on its own swirl.
  float delay = 0.42 * (1.0 - clamp(abs(local.x) / 2.9, 0.0, 1.0)) + 0.25 * h + copy * 0.05;
  float e = smoothstep(0.0, 1.0, clamp((uMorph - delay) / 0.85, 0.0, 1.0));
  vec3 around = normalize(cross(vec3(0.0, 1.0, 0.0), bird - CENTRE) + vec3(0.001, 0.0, 0.0));
  float arc = sin(e * 3.14159);
  vec3 p = mix(bird, sphere, e) + around * arc * (0.5 + h * 0.9) + vec3(0.0, arc * (h2 - 0.35) * 0.8, 0.0);

  float alpha = copy < 0.5 ? max(uBirdOn, step(0.001, e)) : smoothstep(0.0, 0.3, e);

  // Light: the LED slab above. Ribbon beads are white, bright on top (into
  // bloom), dimmer below; beads between are dark navy with a sheen.
  vec3 toLed = normalize(vec3(0.0, 4.1, 0.0) - p);
  float diffuse = max(dot(n, toLed), 0.0);
  float top = smoothstep(-0.7, 1.0, n.y);
  vec3 bright = vec3(0.84, 0.9, 1.0) * (0.22 + 0.95 * top * top + diffuse * 0.2) * (0.7 + 0.6 * h2);
  vec3 dark = vec3(0.05, 0.068, 0.1) * (0.5 + 1.6 * diffuse) + vec3(0.25, 0.3, 0.4) * step(0.93, h2) * diffuse;
  float sparkle = pow(0.5 + 0.5 * sin(uTime * (0.7 + h * 1.6) + h2 * 40.0), 40.0) * white * 1.6;
  vec3 sphereCol = mix(dark, bright, white) + vec3(0.9, 0.95, 1.0) * sparkle + bright * loose * 0.3;
  vec3 col = mix(vec3(0.85, 0.85, 0.82), sphereCol, e);
  col = mix(col, vec3(0.78, 1.0, 0.24) * 1.2, push * push * 0.15);

  vec4 clip = projectionMatrix * viewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float world = mix(0.028, mix(0.019, 0.023, white) * (1.0 - loose * 0.35), e);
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
  // Fading beads dissolve by dither, so every bead stays opaque.
  float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  if (vAlpha < dither || max(abs(c.x), abs(c.y)) > 0.86) discard;
  // A small lit cube: brighter top face, darker lower edge.
  float shade = 1.05 - 0.3 * smoothstep(-0.2, 0.86, c.y) - 0.1 * c.x;
  outColor = vec4(vCol * shade, 1.0);
}`;
