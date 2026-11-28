import * as THREE from "three";
import { createGlyphAtlas, ATLAS_GRID } from "./glyph-atlas";
import { BACK_CUT } from "./atrium-world";

// Behind the chamber there is no wall: the room dissolves at BACK_CUT and
// past it columns of code fall through open dark space, in the site's lime,
// each with a bright head and a trail that keeps mutating. Glyph sprites,
// additive into the HDR frame (bloom catches the heads), occluded by the
// room in front and reflected in its wet floor.

const LEN = 18; // glyphs per column

const vertex = /* glsl */ `
uniform float uTime;
uniform float uPx;
attribute vec4 aCol; // x, z, speed, phase
attribute float aI;
varying float vB;
varying float vG;
varying float vHead;
const float TOP = 17.0;
const float RANGE = 30.0;
const float STEP = 0.36;
void main() {
  float head = TOP - mod(uTime * aCol.z + aCol.w, RANGE);
  float y = head + aI * STEP;
  vec3 p = vec3(aCol.x, y, aCol.y);
  float t = aI / ${LEN.toFixed(1)};
  vHead = 1.0 - step(0.5, aI);
  // The head flickers fast, the trail slowly rewrites itself.
  float tick = floor(uTime * mix(2.0, 14.0, vHead) + aCol.w * 7.0 + aI * 3.1);
  vG = floor(fract(sin(tick * 12.9898 + aI * 78.233 + aCol.x * 3.7) * 43758.5453) * 16.0);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = 0.3 * uPx / max(-mv.z, 0.1);
  float depth = smoothstep(42.0, 16.0, -mv.z);
  vB = pow(1.0 - t, 1.6) * (0.35 + 0.65 * depth) * smoothstep(-4.0, -1.5, y) * smoothstep(TOP + 1.0, TOP - 4.0, y);
}`;

const fragment = /* glsl */ `
uniform sampler2D uAtlas;
uniform float uLit;
varying float vB;
varying float vG;
varying float vHead;
void main() {
  vec2 cell = vec2(mod(vG, ${ATLAS_GRID.toFixed(1)}), floor(vG / ${ATLAS_GRID.toFixed(1)}));
  vec2 pc = gl_PointCoord;
  float a = texture2D(uAtlas, vec2((cell.x + pc.x) / ${ATLAS_GRID.toFixed(1)}, 1.0 - (cell.y + pc.y) / ${ATLAS_GRID.toFixed(1)})).a;
  if (a < 0.02) discard;
  vec3 lime = vec3(0.58, 1.0, 0.05);
  vec3 c = mix(lime * 0.55, vec3(1.5, 1.8, 1.1), vHead);
  gl_FragColor = vec4(c * a * vB * (0.6 + 0.4 * uLit), 1.0);
}`;

export function createCodeField(mobile: boolean, uniforms: { uTime: { value: number }; uLit: { value: number } }) {
  const columns = mobile ? 240 : 620;
  const col = new Float32Array(columns * LEN * 4);
  const idx = new Float32Array(columns * LEN);
  const pos = new Float32Array(columns * LEN * 3);
  for (let c = 0; c < columns; c++) {
    // Nearer columns sit just past the cut, farther ones spread wider.
    const z = BACK_CUT - 1.5 - Math.pow(Math.random(), 0.8) * 20;
    // Phones see a narrow slice: keep their columns where the view is.
    const spread = (14 + (BACK_CUT - z) * 0.75) * (mobile ? 0.45 : 1);
    const x = (Math.random() * 2 - 1) * spread;
    const speed = 1.4 + Math.random() * 2.6;
    const phase = Math.random() * 30;
    for (let i = 0; i < LEN; i++) {
      const k = c * LEN + i;
      col.set([x, z, speed, phase], k * 4);
      idx[k] = i;
      pos.set([x, 0, z], k * 3);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geometry.setAttribute("aCol", new THREE.BufferAttribute(col, 4));
  geometry.setAttribute("aI", new THREE.BufferAttribute(idx, 1));
  const atlas = createGlyphAtlas();
  const uPx = { value: 1000 };
  const material = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: { uTime: uniforms.uTime, uLit: uniforms.uLit, uPx, uAtlas: { value: atlas } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 1;
  return { points, uPx, dispose: () => atlas.dispose() };
}
