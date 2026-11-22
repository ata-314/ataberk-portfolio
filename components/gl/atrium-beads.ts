// Beads: the site's baked bird flies into the glass chamber and its grains
// come apart into a sphere of small voxel beads (each grain spawns a few
// copies on the way), lit from the LED slab above, with slow spiral grooves
// that flow over the surface. The cursor parts the beads, a click sends a
// ripple across them.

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

  // Its place on the sphere: a Fibonacci lattice over every bead.
  float total = N * uCopies;
  float si = grain * uCopies + copy;
  float y = 1.0 - 2.0 * (si + 0.5) / total;
  float ring = sqrt(max(0.0, 1.0 - y * y));
  float phi = si * 2.39996323;
  vec3 s = vec3(cos(phi) * ring, y, sin(phi) * ring);
  // Spiral grooves flowing slowly over the surface.
  float lat = asin(clamp(s.y, -1.0, 1.0));
  float lon = atan(s.z, s.x);
  float band = sin(lon * 2.0 + lat * 5.0 + uTime * 0.22);
  float groove = smoothstep(0.15, 0.75, band);
  mat3 spin = rotX(0.38) * rotY(uTime * 0.16);
  vec3 n = spin * s;
  float radius = R * (1.0 - 0.17 * groove) + (h - 0.5) * 0.06 + sin(uTime * 0.9 + h * 6.28) * 0.012;
  if (uHitAge >= 0.0) {
    float ang = acos(clamp(dot(n, uHitDir), -1.0, 1.0));
    radius += exp(-pow(ang - uHitAge * 2.4, 2.0) * 18.0) * exp(-uHitAge * 1.3) * 0.32;
  }
  vec3 sphere = CENTRE + n * radius;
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

  // Light: from the LED slab above, darker in the grooves, a few sparkles.
  vec3 toLed = normalize(vec3(0.0, 4.1, 0.0) - p);
  vec3 toEye = normalize(cameraPosition - p);
  float diffuse = max(dot(n, toLed), 0.0);
  float front = max(dot(n, toEye), 0.0);
  float under = smoothstep(0.3, -0.9, n.y);
  float lum = mix(0.55, (0.07 + pow(diffuse, 1.5) * 1.7 + front * 0.2) * (1.0 - groove * 0.68) * (1.0 - under * 0.5) * (0.65 + 0.7 * h2), e);
  float sparkle = step(0.996, hash(id + floor(uTime * 2.5 + h * 3.0))) * (1.0 - groove);
  vec3 col = mix(vec3(0.95, 0.93, 0.87), vec3(0.8, 0.87, 1.0), e) * (lum + sparkle * 3.0 * e);
  col = mix(col, vec3(0.78, 1.0, 0.24), push * push * 0.3);

  vec4 clip = projectionMatrix * viewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float world = mix(0.03, 0.024, e);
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
