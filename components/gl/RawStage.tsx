"use client";

import { useEffect, useRef } from "react";
import { leanFragment, leanVertex } from "./lean-field-shaders";
import { createSculptureLayer } from "./sculpture-layer";
import { createTunnelLayer } from "./tunnel-layer";
import { createReelLayer, reelStops } from "./reel-layer";
import { createXLayer } from "./x-layer";
import { createStripLayer } from "./strip-layer";
import { stripFilms, stripPosition } from "@/content/strip";
import { makeGlyphAtlas } from "./matrix-layer";
import { createPost } from "./post";
import { buildProgram } from "./program";
import { gpuTier, isWindows, markLite } from "./perf";
import { fetchBake } from "./bake-cache";
import { buildBirdLinks } from "./bird-links";
import { createBirdBehaviour, FOLD_FRAME } from "./bird-behaviour";
import { createWorkHelixLayer } from "./work-helix-layer";
import { bustState, scrollState, stripState, workState } from "../three/scroll-state";
import { slotRgb, workSlots } from "@/content/work-slots";
import { work as workContent } from "@/content/work";
import { reelItems } from "@/content/reel";

const workItemCount = Math.min(workSlots.length, workContent.tr.items.length);

const GLYPHS = ["0", "1", "<", ">", "{", "}", "/", "+", "*", "=", ":", ";", ".", "-", "|", "_"];
const BIRD_SAMPLES = 9000;
const INTRO_SECONDS = 3.2;
const BIRD_FRAMES = 16;
const TEX_W = 2048;
const ROWS_PER_FRAME = 5;
const TEX_H = BIRD_FRAMES * ROWS_PER_FRAME;
const POSITION_ELEMENTS = TEX_W * TEX_H * 4;
const NORMAL_ELEMENTS = TEX_W * ROWS_PER_FRAME * 4;

const vertexSource = `#version 300 es
precision highp float;
#define attribute in
#define varying out
#define texture2D texture
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
${leanVertex}`;

const fragmentSource = `#version 300 es
precision highp float;
#define varying in
#define texture2D texture
out vec4 outColor;
#define gl_FragColor outColor
${leanFragment}`;

type Vec3 = [number, number, number];

const yieldTask = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

function perspective(out: Float32Array, fov: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fov / 2);
  out.fill(0);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) / (near - far);
  out[11] = -1;
  out[14] = (2 * far * near) / (near - far);
}

function lookAt(out: Float32Array, eye: Vec3, center: Vec3) {
  let zx = eye[0] - center[0];
  let zy = eye[1] - center[1];
  let zz = eye[2] - center[2];
  let length = Math.hypot(zx, zy, zz) || 1;
  zx /= length;
  zy /= length;
  zz /= length;
  let xx = zz;
  const xy = 0;
  let xz = -zx;
  length = Math.hypot(xx, xz) || 1;
  xx /= length;
  xz /= length;
  const yx = zy * xz;
  const yy = zz * xx - zx * xz;
  const yz = -zy * xx;
  out.set([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1,
  ]);
}

// Model matrix with rotation Ry(yaw)·Rx(pitch)·Rz(roll): roll about the
// body axis, then nose up/down about the wing axis, then heading.
// Model matrix with rotation Ry(yaw)·Rx(pitch)·Rz(roll): roll about the
// body axis, then nose up/down about the wing axis, then heading.
function compose(out: Float32Array, position: Vec3, scale: number, yaw: number, roll: number, pitch = 0) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cx = Math.cos(pitch), sx = Math.sin(pitch);
  const cz = Math.cos(roll), sz = Math.sin(roll);
  // Columns of Ry·Rx·Rz.
  const c0: Vec3 = [cy * cz + sy * sx * sz, cx * sz, -sy * cz + cy * sx * sz];
  const c1: Vec3 = [-cy * sz + sy * sx * cz, cx * cz, sy * sz + cy * sx * cz];
  const c2: Vec3 = [sy * cx, -sx, cy * cx];
  out.set([
    c0[0] * scale, c0[1] * scale, c0[2] * scale, 0,
    c1[0] * scale, c1[1] * scale, c1[2] * scale, 0,
    c2[0] * scale, c2[1] * scale, c2[2] * scale, 0,
    position[0], position[1], position[2], 1,
  ]);
}

function damp(current: number, target: number, speed: number, delta: number) {
  return current + (target - current) * (1 - Math.exp(-speed * delta));
}

function smoothstep(value: number, min: number, max: number) {
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * (3 - 2 * x);
}

function mix(a: number, b: number, amount: number) {
  return a + (b - a) * amount;
}

function flightAt(hero: number, page: number, finale: number, pointer: Vec3, pointerActive: number) {
  const keys = [
    { h: 0.38, p: [1.15, 0.75, -0.6] as Vec3, s: 0.72 },
    { h: 0.58, p: [0.65, 0.92, 0] as Vec3, s: 0.92 },
    { h: 0.72, p: [-1.05, 1.02, 0.5] as Vec3, s: 1.04 },
    { h: 0.84, p: [1.28, 0.88, 1.05] as Vec3, s: 1.18 },
    { h: 0.95, p: [0.45, 0.72, 1.82] as Vec3, s: 1.36 },
    { h: 1, p: [0.15, 1.05, 1.65] as Vec3, s: 1.4 },
  ];
  let position: Vec3;
  let scale: number;
  let direction: Vec3;
  if (hero < 0.999) {
    let segment = 0;
    while (segment < keys.length - 2 && hero > keys[segment + 1].h) segment++;
    const first = keys[segment];
    const second = keys[segment + 1];
    const local = smoothstep(hero, first.h, second.h);
    position = [
      mix(first.p[0], second.p[0], local),
      mix(first.p[1], second.p[1], local),
      mix(first.p[2], second.p[2], local),
    ];
    scale = mix(first.s, second.s, local);
    direction = [second.p[0] - first.p[0], second.p[1] - first.p[1], second.p[2] - first.p[2]];
  } else {
    const t = Math.max(0, Math.min(1, page * 1.08));
    position = [Math.sin(t * Math.PI * 4.2) * 2.05, 0.72 + Math.sin(t * Math.PI * 2.4) * 0.5, 0.4 + Math.cos(t * Math.PI * 2) * 0.55];
    direction = [Math.cos(t * Math.PI * 4.2), Math.cos(t * Math.PI * 2.4) * 0.25, -Math.sin(t * Math.PI * 2) * 0.25];
    scale = mix(1.38, 0.86, smoothstep(t, 0, 0.28)) + smoothstep(t, 0.86, 1) * 0.18;
  }
  const follow = smoothstep(hero, 0.54, 0.72) * pointerActive * (1 - finale);
  if (follow > 0.001) {
    // A gentle pull toward the cursor, never away from it, so the cursor
    // can reach the bird and stir its grains.
    const strength = (hero < 0.999 ? 0.14 : 0.2) * follow;
    const target: Vec3 = [pointer[0], pointer[1], position[2]];
    position = [mix(position[0], target[0], strength), mix(position[1], target[1], strength), position[2]];
  }
  return { position, scale, direction };
}

function createAtlas(gl: WebGL2RenderingContext) {
  const cell = 64;
  const canvas = document.createElement("canvas");
  canvas.width = cell * 4;
  canvas.height = cell * 4;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Glyph atlas canvas failed");
  context.fillStyle = "#fff";
  context.font = `${cell * 0.72}px Menlo, monospace`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  GLYPHS.forEach((glyph, index) => {
    context.fillText(glyph, (index % 4) * cell + cell / 2, Math.floor(index / 4) * cell + cell / 2);
  });
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return texture;
}

function homePosition(index: number, count: number) {
  const shell = index % 3;
  const t = (index / count) * Math.PI * 2 * 13.37;
  const u = Math.acos(2 * ((index * 0.61803) % 1) - 1);
  const radius = 1.1 + shell * 0.65 + Math.sin(t * 2.7) * 0.25;
  let x = Math.sin(u) * Math.cos(t) * radius * 1.9;
  let y = Math.sin(u) * Math.sin(t) * radius * 0.9 + Math.sin(t * 1.3) * 0.4;
  const z = Math.cos(u) * radius * 1.1;
  x += Math.sin(y * 1.45 + shell) * 0.38;
  y += Math.sin(x * 0.82) * 0.28;
  return [x, y, z] as Vec3;
}

export function RawStage({ onReady }: { onReady?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "high-performance" });
    if (!gl) return;
    let disposed = false;
    let runtimeCleanup = () => {};
    let frameId = 0;
    let firstFrame = true;
    // During the opening assembly nothing but the field is on screen: the nav
    // and hero copy hide on "flying" and return as the field lands. The
    // safety timer guarantees the copy can never stay hidden if the render
    // loop dies before marking the intro done.
    const skipIntro = window.scrollY > 40;
    document.documentElement.dataset.stageIntro = skipIntro ? "done" : "flying";
    // "settled" follows once the sea has nearly finished surfacing; the hero
    // name waits for it so it arrives after the field, not with it.
    if (skipIntro) document.documentElement.dataset.stageSettled = "true";
    const introSafety = setTimeout(() => {
      document.documentElement.dataset.stageIntro = "done";
      document.documentElement.dataset.stageSettled = "true";
    }, 5000);
    // The bird bake is the largest startup payload; request it alongside
    // shader compilation instead of after it.
    const birdBake = fetch("/models/bird-bake.bin");
    birdBake.catch(() => {});
    void (async () => {
    const mobile = window.matchMedia("(pointer: coarse)").matches || innerWidth < 768;
    // Every program of every layer compiles at once, off the main thread
    // where the driver allows (see program.ts).
    const glyphAtlas = makeGlyphAtlas(gl);
    const [program, sculpture, tunnel, reel, post, xLayer, work, strip] = await Promise.all([
      buildProgram(gl, vertexSource, fragmentSource, "Stage"),
      // The particle sculpture carries the opening.
      createSculptureLayer(gl, mobile),
      // Voyage: after the opening, the bird on black, then the voxel tunnel.
      createTunnelLayer(gl, mobile),
      // The showreel: screens along the tunnel, advanced stop by stop by the
      // reel span of the voyage scroll ([data-reel]).
      createReelLayer(gl, mobile, reelItems),
      // Film look (bloom, lens ring, grade); blended in only for the tunnel.
      createPost(gl),
      // The X: the name's last letter handed over as beads, drifting down
      // into the voyage, condensing into a solid X and opening as the portal
      // the bird flies through into the tunnel.
      createXLayer(gl, mobile, glyphAtlas),
      // Selected work: glass cards on a helix with the bird behind.
      createWorkHelixLayer(gl, mobile, workSlots.slice(0, workItemCount).map((slot) => ({
        deep: slotRgb(slot.colors[0]),
        mid: slotRgb(slot.colors[1]),
        glow: slotRgb(slot.colors[2]),
        screen: slot.screen,
        face: slot.face,
        video: slot.video,
      })), () => workState.titles),
      // The film strip between the hero and the X ([data-strip]).
      createStripLayer(gl, mobile, stripFilms),
    ]);
    if (disposed) {
      [sculpture, tunnel, reel, post, xLayer, work, strip].forEach((layer) => layer?.dispose());
      gl.deleteTexture(glyphAtlas);
      gl.deleteProgram(program);
      return;
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.useProgram(program);

    // Stage size comes from the canvas (sized to the large viewport), not
    // innerHeight: on phones the URL bar resizes the window on every scroll
    // direction change, which used to rescale the field mid-scroll.
    let stageW = innerWidth;
    let stageH = innerHeight;
    let reelElement: HTMLElement | null = null;
    let reelProgress = 0;
    let reelPosition = 0;
    let reelVelocity = 0;
    let reelDodge = 0;
    let reelShown = "";
    let workElement: HTMLElement | null = null;
    let workAmount = 0;
    let workProgress = 0;
    let workEnter = -1;
    let workYaw = 0;
    let workLastProgress = 0;
    // Flight through the helix follows the scroll: velocity along the
    // runway, how far the bird has turned to climb (0 diving, 1 climbing),
    // and the distance flown, which drives the air streaming past.
    let workVel = 0;
    let workUp = 0;
    let workUpTarget = 0;
    let workTravel = 0;
    let workGlide = 1;
    // Which way along the body the tail lies in the bake (+1: toward +z).
    const workTailSign = 1;
    workState.pick = (x, y) => work.pick(x, y, stageW, stageH);
    // Film strip: how far it has slid in, its film position and how far it
    // has handed over to the X (see strip-layer).
    let stripElement: HTMLElement | null = null;
    const stripFrame = {
      time: 0, enter: 0, position: 0, leave: 0, aspect: 1, width: 1, height: 1,
      bird: [0, 0] as [number, number], xCentre: [0, 0] as [number, number],
      xAxisX: [0, 0] as [number, number], xAxisY: [0, 0] as [number, number],
      birdPositions: null as WebGLTexture | null, birdMatrix: new Float32Array(16),
      stageViewProj: new Float32Array(16), birdFrame: 0,
      swarm: null as { texture: WebGLTexture; cols: number; rows: number } | null,
      openPanel: -1, openAmount: 0, openRect: [0, 0, 0, 0] as [number, number, number, number], hover: -1,
    };
    stripState.pick = (x, y) => strip.pick((x / stageW) * 2 - 1, 1 - (y / stageH) * 2);
    stripState.clipTime = (panel) => strip.clipTime(panel);
    // A camera-space point to NDC with this frame's camera.
    const toNdc = (x: number, y: number, z: number, out: [number, number]) => {
      const vx = view[0] * x + view[4] * y + view[8] * z + view[12];
      const vy = view[1] * x + view[5] * y + view[9] * z + view[13];
      const vz = view[2] * x + view[6] * y + view[10] * z + view[14];
      const cx = projection[0] * vx + projection[4] * vy + projection[8] * vz + projection[12];
      const cy = projection[1] * vx + projection[5] * vy + projection[9] * vz + projection[13];
      const cw = projection[3] * vx + projection[7] * vy + projection[11] * vz + projection[15];
      out[0] = cx / Math.max(Math.abs(cw), 1e-4);
      out[1] = cy / Math.max(Math.abs(cw), 1e-4);
      return out;
    };
    const ndcA: [number, number] = [0, 0];
    let stripHold = 0;
    let voyageElement: HTMLElement | null = null;
    let voyageHold = 0;
    let voyage = 0;
    let tunnelIn = 0;
    // How far the voyage has slid in: 0 with its top at the screen's foot,
    // 1 once the X has had room to rejoin.
    let xPath = 0;
    let xGather = 0;
    let xSampled = "";
    const xCentre: [number, number, number] = [0, 0.2, -2.8];
    // Voyage chapters (section progress): condense, open, fly in, pass
    // through; inside, the tunnel runs on its own clock, not the scroll.
    let xDense = 0;
    let xOpen = 0;
    let birdEnter = 0;
    let portalThrough = 0;
    let tunnelClock = 0;
    let tunnelSpeed = 0;
    // The ride: seconds since the flight passed the portal, and how far into
    // warp speed it is (0 gliding in → 1 full rush).
    let rideTime = 0;
    let warp = 0;
    let speedShown = -1;
    let exitSent = false;
    gl.bindVertexArray(vao);
    gl.useProgram(program);
    // Sparse grains supply the handoff; the particle sculpture carries entry.
    const count = mobile ? 10000 : 24000;
    const birdCount = mobile ? 2400 : 6000;
    let randomState = 0x9e3779b9;
    const random = () => {
      randomState ^= randomState << 13;
      randomState ^= randomState >>> 17;
      randomState ^= randomState << 5;
      return (randomState >>> 0) / 4294967296;
    };
    const home = new Float32Array(count * 3);
    const grid = new Float32Array(count * 2);
    const seeds = new Float32Array(count);
    const glyphs = new Float32Array(count);
    const birds = new Float32Array(count);
    const columns = Math.round(Math.sqrt(count * Math.max(stageW / Math.max(stageH, 1), 0.3)));
    const rows = Math.ceil(count / columns);
    const permutation = Array.from({ length: count }, (_, index) => index);
    for (let i = count - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [permutation[i], permutation[j]] = [permutation[j], permutation[i]];
    }
    for (let i = 0; i < count; i++) {
      const point = homePosition(i, count);
      home.set(point, i * 3);
      seeds[i] = random() * 100;
      glyphs[i] = Math.floor(random() * GLYPHS.length);
      const cell = permutation[i];
      grid[i * 2] = ((cell % columns) + 0.5 + (random() - 0.5) * 0.25) / columns;
      grid[i * 2 + 1] = 1 - (Math.floor(cell / columns) + 0.5 + (random() - 0.5) * 0.25) / rows;
      birds[i] = i < birdCount ? Math.floor((i / birdCount) * BIRD_SAMPLES) : -1;
    }

    const buffers: WebGLBuffer[] = [];
    const attribute = (name: string, data: Float32Array, size: number) => {
      const location = gl.getAttribLocation(program, name);
      const buffer = gl.createBuffer();
      if (!buffer || location < 0) return;
      buffers.push(buffer);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
    };
    attribute("aHome", home, 3);
    attribute("aGrid", grid, 2);
    attribute("aSeed", seeds, 1);
    attribute("aGlyph", glyphs, 1);
    attribute("aBird", birds, 1);

    // Short-lived data links: particles adjacent in grid space are paired
    // into a LINES index buffer and redrawn as a second pass over the fluid
    // painting. The element binding lives on the VAO; drawArrays ignores it.
    const maxLinks = mobile ? 150 : 420;
    const linkIndices: number[] = [];
    const linkBuckets = new Map<number, number>();
    for (let i = 0; i < count && linkIndices.length < maxLinks * 2; i++) {
      const key = Math.floor(grid[i * 2] * 34) * 64 + Math.floor(grid[i * 2 + 1] * 20);
      const partner = linkBuckets.get(key);
      if (partner === undefined) {
        linkBuckets.set(key, i);
      } else {
        linkIndices.push(partner, i);
        linkBuckets.delete(key);
      }
    }
    const linkBuffer = gl.createBuffer();
    if (linkBuffer) {
      buffers.push(linkBuffer);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, linkBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(linkIndices), gl.STATIC_DRAW);
    }

    const location = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = new Map<string, WebGLUniformLocation | null>();
    const u = (name: string) => {
      if (!uniforms.has(name)) uniforms.set(name, location(name));
      return uniforms.get(name) ?? null;
    };
    const positionTexture = gl.createTexture();
    const normalTexture = gl.createTexture();
    const atlasTexture = createAtlas(gl);
    const setupTexture = (
      unit: number,
      texture: WebGLTexture | null,
      uniform: string,
      halfFloat = false,
    ) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      if (halfFloat) {
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA16F,
          1,
          1,
          0,
          gl.RGBA,
          gl.HALF_FLOAT,
          new Uint16Array(4),
        );
      } else {
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          1,
          1,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          new Uint8Array(4),
        );
      }
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(u(uniform), unit);
    };
    setupTexture(0, positionTexture, "uPosTex", true);
    setupTexture(1, normalTexture, "uNrmTex", true);
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, atlasTexture);
    gl.uniform1i(u("uAtlas"), 3);

    let birdReady = 0;
    const linkTexture = gl.createTexture();
    let linksReady = false;
    try {
      const response = await birdBake;
      if (!response.ok) throw new Error(`bird bake: ${response.status}`);
      const buffer = await response.arrayBuffer();
      if (disposed) return;
      if (buffer.byteLength !== (POSITION_ELEMENTS + NORMAL_ELEMENTS) * 2) {
        throw new Error("bird texture has an unexpected byte length");
      }
      // Upload before the RAF loop exists. Previously this asynchronous upload
      // could land during the first scroll and create a random 50–100ms stall.
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, positionTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, TEX_W, TEX_H, 0, gl.RGBA, gl.HALF_FLOAT, new Uint16Array(buffer, 0, POSITION_ELEMENTS));
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, normalTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, TEX_W, ROWS_PER_FRAME, 0, gl.RGBA, gl.HALF_FLOAT, new Uint16Array(buffer, POSITION_ELEMENTS * 2, NORMAL_ELEMENTS));
      birdReady = 1;
      await yieldTask();
      // Surface neighbours: the grains fill the patches between samples.
      const links = buildBirdLinks(new Uint16Array(buffer, 0, BIRD_SAMPLES * 4), BIRD_SAMPLES, TEX_W);
      gl.activeTexture(gl.TEXTURE6);
      gl.bindTexture(gl.TEXTURE_2D, linkTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, TEX_W, links.rows, 0, gl.RGBA, gl.FLOAT, links.texels);
      linksReady = true;
      await yieldTask();
    } catch (error) {
      console.error("bird texture failed:", error);
    }

    // Bust scan for the bird → bust morph. Fetched after the intro so it never
    // competes with startup; the morph simply stays off until it lands.
    const BUST_W = 2048;
    const BUST_ROWS = 59;
    const BUST_COUNT = 120000;
    const bustTexture = gl.createTexture();
    const bust = {
      texture: bustTexture, ready: false, rows: BUST_ROWS, count: BUST_COUNT,
      rect: new Float32Array(4), aspect: 1, yaw: 0, pitch: 0, lift: 0, morph: 0,
    };
    let bustElement: HTMLElement | null = null;
    let servicesElement: HTMLElement | null = null;
    let orbitElement: HTMLElement | null = null;
    let contactElement: HTMLElement | null = null;
    let services = 0;
    const bustLoad = setTimeout(() => {
      void (async () => {
        try {
          const buffer = await fetchBake("/models/ataberk-bake.bin");
          if (disposed) return;
          if (buffer.byteLength !== BUST_W * BUST_ROWS * 2 * 4 * 2) throw new Error("bust bake: unexpected size");
          gl.activeTexture(gl.TEXTURE5);
          gl.bindTexture(gl.TEXTURE_2D, bustTexture);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, BUST_W, BUST_ROWS * 2, 0, gl.RGBA, gl.HALF_FLOAT, new Uint16Array(buffer));
          bust.ready = true;
          bustState.driven = true;
        } catch (error) {
          console.error("bust morph unavailable:", error);
        }
      })();
    }, 3500);

    // The data sea is procedural (see lean-field-shaders), so it is ready as
    // soon as the program is.
    const videoReady = 1;

    const pointer: Vec3 = [999, 999, 0];
    const pointerSmooth: Vec3 = [999, 999, 0];
    let pointerActive = 0;
    let waveAge = -1;

    // Living palette: four Unsupervised-style pigment sets, each a ramp of
    // deep → mid → bright → peak stops. The CPU crossfades between them and
    // uploads the blended ramp every frame.
    const PALETTES: number[][][] = [
      [[0.012, 0.035, 0.09], [0.04, 0.28, 0.42], [0.48, 0.8, 0.85], [1.0, 0.96, 0.87]],
      [[0.025, 0.018, 0.095], [0.2, 0.18, 0.48], [0.65, 0.65, 0.86], [0.98, 0.92, 0.86]],
      [[0.05, 0.025, 0.04], [0.42, 0.19, 0.12], [0.88, 0.58, 0.34], [1.0, 0.95, 0.83]],
      [[0.008, 0.04, 0.06], [0.03, 0.28, 0.3], [0.44, 0.76, 0.69], [0.92, 0.98, 0.89]],
    ];
    const PALETTE_PERIOD = 24;
    const gradient = new Float32Array(12);

    // Edge waves: left, right, bottom, top. Age -1 = idle; a fired wave
    // travels inward from its edge for ~4s. The tide fires them when the
    // fluid body strikes a border; the pointer fires them on contact with
    // the viewport edge.
    const edgeAges = new Float32Array([-1, -1, -1, -1]);
    const edgeCooldownUntil = new Float32Array(4);
    const fireEdgeWave = (edge: number, cooldown: number) => {
      if (time < edgeCooldownUntil[edge]) return;
      edgeCooldownUntil[edge] = time + cooldown;
      edgeAges[edge] = 0;
    };

    // Pointer scan: cursor position in the fluid sheet's own coordinate
    // space at the resting camera plane, plus a sweep strength that charges
    // while the cursor moves and decays in the render loop when it rests.
    // Pointer wake for the sculpture grains: a ring of recent cursor
    // positions in NDC, each with a strength set by stroke speed that decays
    // in the render loop. Works for mouse and touch drags alike.
    // Stamps are laid by a damped follower of the cursor inside the render
    // loop (not by raw events). Each swells in, then fades slowly, and a new
    // stamp always replaces the weakest slot — a still-strong stamp is never
    // yanked away, which was the source of the remaining micro-jumps.
    const WAKE_SLOTS = 16;
    const wake = new Float32Array(WAKE_SLOTS * 4);
    const wakePeak = new Float32Array(WAKE_SLOTS);
    const wakeAge = new Float32Array(WAKE_SLOTS).fill(99);
    let wakeLast: [number, number] | null = null;
    let wakeClock = 0;
    const wakeTarget: [number, number] = [0, 0];
    const wakeFollow: [number, number] = [0, 0];
    let wakeArmed = false;
    const burst = new Float32Array([0, 0, -1]);
    // Finale brain: every grain gathers into a turning brain with a neuron
    // network as the last section (section.atrium) arrives; it leans and
    // ripples to the cursor.
    const globe = { amount: 0, frame: new Float32Array([0, 0, 0.6, 0]), pointer: new Float32Array(3) };
    const globeAim = [0, 0, 0];
    let globeSpin = 0;
    let atriumElement: HTMLElement | null = null;
    // Cursor presence for the bird scatter: follows the damped wake point
    // and fades in while the pointer is over the page (or a finger is down).
    const hover = new Float32Array(3);
    let hoverTarget = 0;
    const pushWake = (clientX: number, clientY: number) => {
      wakeTarget[0] = (clientX / stageW) * 2 - 1;
      wakeTarget[1] = -((clientY / stageH) * 2 - 1);
      if (!wakeArmed) {
        wakeArmed = true;
        wakeFollow[0] = wakeTarget[0];
        wakeFollow[1] = wakeTarget[1];
      }
    };
    const stepWake = (delta: number) => {
      for (let i = 0; i < WAKE_SLOTS; i++) {
        wakeAge[i] += delta;
        const a = wakeAge[i];
        wake[i * 4 + 2] = wakePeak[i] * (1 - Math.exp(-a * 10)) * Math.exp(-a * 1.3);
      }
      if (!wakeArmed) return;
      wakeFollow[0] = damp(wakeFollow[0], wakeTarget[0], 10, delta);
      wakeFollow[1] = damp(wakeFollow[1], wakeTarget[1], 10, delta);
      wakeClock += delta;
      const [nx, ny] = wakeFollow;
      if (!wakeLast) {
        wakeLast = [nx, ny];
        return;
      }
      const dx = nx - wakeLast[0];
      const dy = ny - wakeLast[1];
      const moved = Math.hypot(dx, dy);
      if (moved < 0.012 || wakeClock < 1 / 45) return;
      wakeClock = 0;
      wakeLast = [nx, ny];
      let slot = 0;
      for (let i = 1; i < WAKE_SLOTS; i++) if (wake[i * 4 + 2] < wake[slot * 4 + 2]) slot = i;
      wakePeak[slot] = Math.min(0.42, 0.14 + moved * 4);
      wakeAge[slot] = 0;
      wake[slot * 4] = nx;
      wake[slot * 4 + 1] = ny;
      // Heading in the shader's aspect-corrected space.
      wake[slot * 4 + 3] = Math.atan2(dy, dx * (stageW / Math.max(stageH, 1)));
    };
    const scanPointer = [0, 0];
    const scanSmooth = [0, 0];
    let scanVelocity = 0;
    const onPointerMove = (event: PointerEvent) => {
      pushWake(event.clientX, event.clientY);
      // Only a mouse stirs the bird's grains. A finger on a phone is almost
      // always scrolling, and its drag across the bird blew it into a
      // shapeless cloud (the scroll also cancels the pointer, so no pointerup
      // ever came to let it settle).
      if (event.pointerType === "mouse") hoverTarget = 1;
      const aspect = stageW / Math.max(stageH, 1);
      pointer[0] = (event.clientX / stageW * 2 - 1) * (aspect < 1 ? 1.7 : 3.2);
      pointer[1] = -(event.clientY / stageH * 2 - 1) * 2;
      pointerActive = mobile ? 0 : 1;
      globeAim[0] = (event.clientX / stageW) * 2 - 1;
      globeAim[1] = -((event.clientY / stageH) * 2 - 1);
      globeAim[2] = event.pointerType === "mouse" ? 1 : 0;
      if (!mobile) {
        const halfY = 8.2 * Math.tan(Math.PI / 8);
        const sx = (event.clientX / stageW * 2 - 1) * halfY * aspect;
        const sy = -(event.clientY / stageH * 2 - 1) * halfY;
        scanVelocity = Math.min(
          1.4,
          scanVelocity + Math.hypot(sx - scanPointer[0], sy - scanPointer[1]) * 0.55,
        );
        scanPointer[0] = sx;
        scanPointer[1] = sy;
      }
      const margin = 28;
      if (event.clientX <= margin) fireEdgeWave(0, 1.4);
      else if (event.clientX >= stageW - margin) fireEdgeWave(1, 1.4);
      if (event.clientY >= stageH - margin) fireEdgeWave(2, 1.4);
      else if (event.clientY <= margin) fireEdgeWave(3, 1.4);
    };
    const onPointerLeave = () => {
      pointerActive = 0;
      globeAim[2] = 0;
      hoverTarget = 0;
    };
    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") hoverTarget = 0;
    };
    const onPointerDown = (event: PointerEvent) => {
      onPointerMove(event);
      waveAge = 0;
      burst.set([(event.clientX / stageW) * 2 - 1, -((event.clientY / stageH) * 2 - 1), 0]);
      work.burst((event.clientX / stageW) * 2 - 1, -((event.clientY / stageH) * 2 - 1));
    };
    addEventListener("pointermove", onPointerMove, { passive: true });
    addEventListener("pointerdown", onPointerDown, { passive: true });
    addEventListener("pointerup", onPointerUp, { passive: true });
    addEventListener("pointercancel", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    const projection = new Float32Array(16);
    const view = new Float32Array(16);
    const birdMatrix = new Float32Array(16);
    let pixelRatio = 1;
    // The field is fill-bound, so resolution is the main cost. Integrated
    // GPUs and Windows (ANGLE on Direct3D) start nearer native resolution;
    // if frames still run slow, the quality step lowers it further below.
    const tier = gpuTier(gl);
    const windows = isWindows();
    if (tier !== "high") markLite();
    const QUALITY = [1, 0.82, 0.68, 0.56];
    let quality = 0;
    const resize = () => {
      // Full-resolution rendering keeps the droplets pixel-crisp on retina
      // displays; phones trade a little sharpness for fill-rate headroom.
      // Standard-density Mac screens render supersampled (≥1.5x) and let
      // the compositor downsample, which rounds off the smallest droplets.
      const dpr = devicePixelRatio || 1;
      const base = mobile ? Math.min(dpr, 1.5)
        : tier === "low" ? 1
        : tier === "mid" ? Math.min(dpr, 1.25)
        : windows ? Math.min(dpr, 1.5)
        : Math.min(Math.max(dpr, 1.5), 2);
      pixelRatio = Math.max(0.6, base * QUALITY[quality]);
      stageW = canvas.clientWidth || innerWidth;
      stageH = canvas.clientHeight || innerHeight;
      const width = Math.round(stageW * pixelRatio);
      const height = Math.round(stageH * pixelRatio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      perspective(projection, Math.PI / 4, stageW / Math.max(stageH, 1), 0.1, 100);
    };
    resize();
    addEventListener("resize", resize);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.disable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 1);
    gl.uniform1f(u("uTexW"), TEX_W);
    gl.uniform1f(u("uTexH"), TEX_H);
    gl.uniform1f(u("uRowsPerFrame"), ROWS_PER_FRAME);
    gl.uniform1f(u("uFrames"), BIRD_FRAMES);
    gl.uniform3f(u("uColorBase"), 0.953, 0.937, 0.906);
    gl.uniform3f(u("uColorAccent"), 0.784, 1, 0.243);
    gl.uniform3f(u("uColorCyan"), 0.541, 0.902, 1);

    let last = performance.now();
    let time = 0;
    let reveal = 0;
    // Opening assembly. Skipped when the page restores an existing
    // scroll position, so mid-page reloads never replay the intro.
    let intro = skipIntro ? 1 : 0;
    let introMarked = false;
    let introSettled = skipIntro;
    let hero = 0;
    let readyMix = 0;
    let videoMix = 0;
    let dissolve = 0;
    let finale = 0;
    let flap = 0;
    let flapPhase = 0;
    const behaviour = createBirdBehaviour(Math.random, mobile);
    // Eased behaviour outputs (see bird-behaviour.ts).
    const eased = { x: 0, y: 0, z: 0, bank: 0, pitch: 0, beat: 1, hold: 0, holdFrame: 0, yawMix: 0 };
    // Grain simulation inputs: last frame's body and the cursor as a 3D ray.
    const prevBird = new Float32Array(16);
    const cursorVel = new Float32Array(3);
    const worldSpan = new Float32Array(2);
    const cursorPoint = new Float32Array(3);
    let cursorPrimed = false;
    let simPrimed = false;
    const simInput = {
      reset: true, dt: 1 / 60, prevMatrix: prevBird,
      cursorVel, splat: hover, hover: 0, worldSpan,
    };
    let yaw = -1.07;
    // Manifesto helix: envelope and the ring in NDC (centre xy, radii zw)
    // around the manifesto copy.
    let orbit = 0;
    const orbitRing = new Float32Array(4);
    let menuSkip = false;
    // Frame pacing: after the opening has settled, if over a third of a
    // ~1.5 s window runs below ~42 fps, drop one quality step (a single
    // canvas resize, never per scroll frame) and flatten the glass.
    let paceLast = 0;
    let paceFrames = 0;
    let paceSlow = 0;
    const render = (now: number) => {
      if (disposed) return;
      frameId = requestAnimationFrame(render);
      // The atrium at the foot of the page covers the whole screen with its
      // own canvas: while it does, this stage rests instead of competing
      // with it for the GPU.
      if (document.documentElement.dataset.atrium === "cover") {
        paceLast = now;
        return;
      }
      const raw = now - paceLast;
      paceLast = now;
      if (time > 4 && raw < 250 && document.visibilityState === "visible") {
        paceFrames++;
        if (raw > 24) paceSlow++;
        if (paceFrames >= 90) {
          if (paceSlow / paceFrames > 0.35 && quality < QUALITY.length - 1) {
            quality++;
            markLite();
            resize();
          }
          paceFrames = 0;
          paceSlow = 0;
        }
      }
      // The open menu is live glass over this canvas: the stage keeps moving
      // but draws every other frame, halving how often the blur re-frosts.
      menuSkip = document.documentElement.dataset.menuOpen ? !menuSkip : false;
      if (menuSkip) return;
      // The rAF timestamp marks the frame's start and can predate the
      // performance.now() captured at setup, so the first delta must clamp at
      // zero — a negative time once indexed PALETTES[-1] and crashed a frame.
      const delta = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      time += delta;
      reveal = Math.min(1, reveal + delta / 0.8);
      // The assembly runs on one short linear clock; each particle applies its
      // own staggered expo-out curve in the shader.
      intro = Math.min(1, intro + delta / INTRO_SECONDS);
      const introEase = 1 - Math.pow(1 - intro, 3);
      if (!introMarked && intro >= 0.5) {
        introMarked = true;
        clearTimeout(introSafety);
        // Hero entrance animations wait on this flag; the copy starts rising
        // while the last particles are still settling into place.
        document.documentElement.dataset.stageIntro = "done";
      }
      if (!introSettled && intro >= 0.85) {
        introSettled = true;
        document.documentElement.dataset.stageSettled = "true";
      }
      // The work captures (~1 MB) load only once the work section is within
      // three screens, so they never compete with the opening for bandwidth.
      workElement ??= document.querySelector<HTMLElement>("[data-work-helix]");
      if (introSettled && workElement && workElement.getBoundingClientRect().top < stageH * 3) work.prepare();
      hero = damp(hero, scrollState.hero.current, 24, delta);
      // Disperse behind the service grid, then hand back to the bust. The
      // viewport envelope is reversible and independent of page length.
      servicesElement ??= document.querySelector<HTMLElement>("#services");
      let servicesTarget = 0;
      if (servicesElement) {
        const rect = servicesElement.getBoundingClientRect();
        servicesTarget = smoothstep(rect.top / stageH, .95, .2)
          * smoothstep(rect.bottom / stageH, .05, .65);
      }
      services = damp(services, servicesTarget, 7, delta);
      // Morph follows the hologram's place in the viewport: the bird unravels
      // into the bust as it rises into view, holds while it is centred and
      // re-forms as the section leaves.
      if (bust.ready) {
        bustElement ??= document.querySelector<HTMLElement>("[data-bust-canvas]");
        let morphTarget = 0;
        if (bustElement) {
          const r = bustElement.getBoundingClientRect();
          const centre = (r.top + r.height / 2) / Math.max(innerHeight, 1);
          morphTarget = smoothstep(centre, 1.12, 0.5) * smoothstep(centre, -0.2, 0.28);
          bust.rect[0] = (r.left / stageW) * 2 - 1;
          bust.rect[1] = 1 - (r.bottom / stageH) * 2;
          bust.rect[2] = (r.right / stageW) * 2 - 1;
          bust.rect[3] = 1 - (r.top / stageH) * 2;
          bust.aspect = r.width / Math.max(r.height, 1);
        }
        bust.morph = damp(bust.morph, morphTarget, 6, delta);
        bust.yaw = bustState.yaw;
        bust.pitch = bustState.pitch;
        bust.lift = bustState.lift;
        bustState.morph = bust.morph;
      }
      readyMix = damp(readyMix, birdReady, 5, delta);
      // The finale follows the contact section into view, not page
      // progress, so the bird keeps flying through the open gaps above it.
      contactElement ??= document.querySelector<HTMLElement>("#contact");
      const contactTop = contactElement ? contactElement.getBoundingClientRect().top / stageH : 2;
      dissolve = damp(dissolve, smoothstep(contactTop, 0.8, 0.35), 5, delta);
      finale = damp(finale, smoothstep(contactTop, 1, 0.35), 5, delta);
      atriumElement ??= document.querySelector<HTMLElement>("section.atrium");
      if (atriumElement) {
        const r = atriumElement.getBoundingClientRect();
        globe.amount = damp(globe.amount, smoothstep(r.top / stageH, 0.9, 0.12), 2.6, delta);
        // The brain rides with the section: centred on it, sized to the
        // screen's height, or its width on narrow screens.
        globe.frame[1] = 1 - ((r.top + r.height * 0.5) / stageH) * 2;
        globe.frame[2] = Math.min(0.6, 0.64 * (stageW / Math.max(stageH, 1)));
      }
      globeSpin += delta * (0.12 + 0.5 * (1 - globe.amount));
      globe.frame[3] = globeSpin;
      for (let i = 0; i < 3; i++) globe.pointer[i] = damp(globe.pointer[i], globeAim[i], 4, delta);
      pointerSmooth[0] = damp(pointerSmooth[0], pointer[0], 7, delta);
      pointerSmooth[1] = damp(pointerSmooth[1], pointer[1], 7, delta);
      if (waveAge >= 0) waveAge = waveAge > 3.5 ? -1 : waveAge + delta;
      stepWake(delta);
      hover[0] = wakeFollow[0];
      hover[1] = wakeFollow[1];
      hover[2] = damp(hover[2], wakeArmed ? hoverTarget : 0, 4, delta);
      if (burst[2] >= 0) burst[2] = burst[2] > 2.5 ? -1 : burst[2] + delta;

      // Two superposed slow sines per axis make the tide irregular: the fluid
      // leans, strikes a border, and that edge's wave fires with a cooldown.
      const tideX = Math.sin(time * 0.16) * 0.62 + Math.sin(time * 0.071 + 1.7) * 0.38;
      const tideY = Math.sin(time * 0.118 + 0.8) * 0.5 + Math.sin(time * 0.053) * 0.24;
      if (tideX < -0.86) fireEdgeWave(0, 5.5);
      else if (tideX > 0.86) fireEdgeWave(1, 5.5);
      if (tideY < -0.6) fireEdgeWave(2, 5.5);
      else if (tideY > 0.6) fireEdgeWave(3, 5.5);
      for (let i = 0; i < 4; i++) {
        if (edgeAges[i] >= 0) edgeAges[i] = edgeAges[i] > 4 ? -1 : edgeAges[i] + delta;
      }

      const cyclePos = time / PALETTE_PERIOD;
      const paletteIndex = Math.floor(cyclePos) % PALETTES.length;
      const current = PALETTES[paletteIndex];
      const upcoming = PALETTES[(paletteIndex + 1) % PALETTES.length];
      const fade = smoothstep(cyclePos - Math.floor(cyclePos), 0.62, 1);
      for (let stop = 0; stop < 4; stop++) {
        for (let channel = 0; channel < 3; channel++) {
          gradient[stop * 3 + channel] = mix(current[stop][channel], upcoming[stop][channel], fade);
        }
      }

      // Phones hand the painting off earlier so the sea branch and the bird
      // morph never share a frame budget for long.
      const targetVideo = mobile
        ? videoReady * (1 - smoothstep(hero, 0.1, 0.24))
        : videoReady * (1 - smoothstep(hero, 0.14, 0.38));
      videoMix = damp(videoMix, targetVideo, 12, delta);
      const flight = flightAt(hero, scrollState.page.current, finale, pointerSmooth, pointerActive);
      // Behaviour: a non-repeating sequence of glides, darts, stoops, turns,
      // climbs, flutters and loops over a noise wander, eased per action —
      // fast for reflexes, slow for glides — and only once the bird has
      // formed and is free on the page.
      // Voyage section: its local progress and how much it holds the screen.
      voyageElement ??= document.querySelector<HTMLElement>("[data-voyage]");
      if (voyageElement) {
        const r = voyageElement.getBoundingClientRect();
        // The reel's span is cut out of the runway: while it scrolls the
        // voyage holds (inside the tunnel) and the reel advances instead.
        reelElement ??= voyageElement.querySelector<HTMLElement>("[data-reel]");
        const reelSpan = reelElement ? reelElement.offsetHeight : 0;
        const reelStart = reelElement ? reelElement.offsetTop : 0;
        const scrolled = -r.top;
        const runway = Math.max(r.height - stageH - reelSpan, 1);
        const along = scrolled < reelStart ? scrolled : scrolled < reelStart + reelSpan ? reelStart : scrolled - reelSpan;
        voyage = Math.max(0, Math.min(1, along / runway));
        reelProgress = reelSpan ? Math.max(0, Math.min(1, (scrolled - reelStart) / reelSpan)) : 1;
        if (r.top < stageH * 3) reel.prepare();
        xPath = Math.max(0, Math.min(1, (stageH - r.top) / (stageH + 0.18 * runway)));
        // Starts taking the bird as the section slides in, so it is centred
        // by the time the words have risen.
        voyageHold = damp(voyageHold, smoothstep(r.top / stageH, 1.0, 0.25) * smoothstep(r.bottom / stageH, 0.3, 1), 5, delta);
      }
      stripElement ??= document.querySelector<HTMLElement>("[data-strip]");
      if (stripElement) {
        const r = stripElement.getBoundingClientRect();
        const lead = stripElement.querySelector<HTMLElement>("[data-strip-lead]")?.offsetHeight ?? 0;
        const runway = Math.max(r.height - stageH, 1);
        const target = stripPosition(Math.max(0, Math.min(1, -r.top / runway)));
        stripFrame.position = Math.abs(target - stripFrame.position) > 1.5 ? target : damp(stripFrame.position, target, 6, delta);
        stripFrame.enter = Math.max(0, Math.min(1, (stageH - r.top) / (stageH + lead)));
        stripFrame.leave = Math.max(0, Math.min(1, (stageH - r.bottom) / stageH));
        // Posters wait for the opening to land (or the first scroll), so the
        // bird and the field get the line first.
        if (r.top < stageH * 3 && (introMarked || window.scrollY > 0)) strip.prepare();
      }
      stripHold = strip.hold(stripFrame);
      // The X condenses, opens as a portal, the bird flies in, the ring
      // passes the camera; the tunnel assembles round the opening and hands
      // over to the next scene with a stretch and a flare.
      xDense = damp(xDense, smoothstep(voyage, 0, 0.2), 6, delta);
      xOpen = damp(xOpen, smoothstep(voyage, 0.22, 0.4), 6, delta);
      birdEnter = damp(birdEnter, smoothstep(voyage, 0.34, 0.48), 6, delta);
      portalThrough = damp(portalThrough, smoothstep(voyage, 0.44, 0.56), 6, delta);
      tunnelIn = damp(tunnelIn, smoothstep(voyage, 0.3, 0.44) * (1 - smoothstep(voyage, 0.975, 1)) * voyageHold, 5, delta);
      // Inside, the flight runs by itself like a shot: it glides in at a
      // steady pace for a beat, then accelerates hard into a sustained rush,
      // whatever the page is doing. Scrolling back out of the tunnel resets
      // the ride.
      // The showreel comes first: while its span scrolls, the flight hangs
      // at each screen (the scroll moves it between them) and the walls only
      // drift; the rush and the exit wait until the last screen is passed.
      const riding = portalThrough > 0.5 && tunnelIn > 0.05;
      const reelDone = reelProgress > 0.999;
      const inReel = riding && reelProgress > 0.001 && !reelDone;
      rideTime = riding && reelDone ? rideTime + delta : portalThrough < 0.3 || !reelDone ? 0 : rideTime;
      const surge = smoothstep(rideTime, 1.1, 2.8);
      tunnelSpeed = damp(tunnelSpeed, riding ? (inReel ? 1.2 : 12 + 78 * surge * surge) : 0, 3, delta);
      const reelTarget = reelStops(reelProgress, reel.count);
      const reelBefore = reelPosition;
      reelPosition = Math.abs(reelTarget - reelPosition) > reel.count ? reelTarget : damp(reelPosition, reelTarget, 4.5, delta);
      reelVelocity = damp(reelVelocity, (reelPosition - reelBefore) * reel.spacing / Math.max(delta, 1 / 240), 6, delta);
      reelDodge = damp(reelDodge, reel.dodge(reelPosition) * tunnelIn, 4, delta);
      if (voyageElement) {
        const f = reel.focus(reelPosition);
        const shown = f.focus > 0.01 && tunnelIn > 0.3 ? `${f.index}:${f.focus.toFixed(2)}` : "";
        if (shown !== reelShown) {
          reelShown = shown;
          voyageElement.dataset.reel = shown;
        }
      }
      tunnelClock += delta * tunnelSpeed;
      warp = Math.max(0, Math.min(1, (tunnelSpeed - 12) / 78)) * tunnelIn;
      // After a stretch at full rush the flight carries the page on to the
      // next section (Voyage runs the scroll; any user input cancels it).
      if (rideTime === 0) exitSent = false;
      if (riding && rideTime > 4.4 && !exitSent && voyageElement) {
        exitSent = true;
        voyageElement.dispatchEvent(new CustomEvent("voyage-exit"));
      }
      if (voyageElement && Math.round(tunnelSpeed) !== speedShown) {
        speedShown = Math.round(tunnelSpeed);
        voyageElement.dataset.speed = String(speedShown);
      }
      const freeFlight = (1 - voyageHold) * smoothstep(hero, 0.6, 0.8) * (1 - orbit) * (1 - bust.morph) * (1 - finale) * (1 - workAmount);
      const travel = flight.direction[0] >= 0 ? 1 : -1;
      const motion = behaviour.step(time, travel);
      const ease = motion.snappy ? 7 : 2.2;
      eased.x = damp(eased.x, motion.x * freeFlight, ease, delta);
      eased.y = damp(eased.y, motion.y * freeFlight, ease, delta);
      eased.z = damp(eased.z, motion.z * freeFlight, ease, delta);
      eased.bank = damp(eased.bank, motion.bank * freeFlight, 7, delta);
      eased.pitch = damp(eased.pitch, motion.pitch * freeFlight, 5, delta);
      eased.yawMix = damp(eased.yawMix, motion.yawMix * freeFlight, 3, delta);
      eased.beat = damp(eased.beat, motion.beat, 5, delta);
      eased.hold = damp(eased.hold, motion.hold * freeFlight, 5, delta);
      eased.holdFrame = motion.hold > 0.01 ? motion.holdFrame : eased.holdFrame;
      flight.position = [flight.position[0] + eased.x, flight.position[1] + eased.y, flight.position[2] + eased.z];
      // Manifesto: the bird comes apart and its grains wind a helix ring
      // around the copy (see the sculpture shader). The stage only measures
      // the copy block and eases the envelope in and out.
      orbitElement ??= document.querySelector<HTMLElement>("[data-orbit]");
      let orbitTarget = 0;
      if (orbitElement && hero > 0.999) {
        const r = orbitElement.getBoundingClientRect();
        const centre = (r.top + r.height / 2) / stageH;
        orbitTarget = smoothstep(centre, 1.1, 0.62) * smoothstep(centre, -0.1, 0.38);
        orbitRing[0] = ((r.left + r.width / 2) / stageW) * 2 - 1;
        orbitRing[1] = 1 - ((r.top + r.height / 2) / stageH) * 2;
        // Wide enough that the coil never crosses the words.
        orbitRing[2] = Math.min(mobile ? 0.86 : 0.84, r.width / stageW + (mobile ? 0.04 : 0.13));
        orbitRing[3] = Math.min(0.8, r.height / stageH + (mobile ? 0.2 : 0.3));
      }
      orbit = damp(orbit, orbitTarget, 2.2, delta);
      // Selected work: pinned runway progress, and how far the section has
      // slid in (-1 below the screen, 0 pinned, +1 gone above).
      workElement ??= document.querySelector<HTMLElement>("[data-work-helix]");
      let workTarget = 0;
      if (workElement && hero > 0.999) {
        const r = workElement.getBoundingClientRect();
        // Eased: raw scroll arrives in wheel-sized steps, which made the
        // helix (and the bird's spin) judder.
        const progressTarget = Math.max(0, Math.min(1, -r.top / Math.max(r.height - stageH, 1)));
        workProgress = workAmount < 0.02 ? progressTarget : damp(workProgress, progressTarget, 6.5, delta);
        const enterTarget = r.top > 0 ? -Math.min(1, r.top / stageH) : r.bottom < stageH ? Math.min(1, (stageH - r.bottom) / stageH) : 0;
        workEnter = damp(workEnter, enterTarget, 9, delta);
        workTarget = 1 - smoothstep(Math.abs(enterTarget), 0.25, 0.95);
      }
      workAmount = damp(workAmount, workTarget, 5, delta);
      const directionLength = Math.hypot(...flight.direction) || 1;
      const direction: Vec3 = [flight.direction[0] / directionLength, flight.direction[1] / directionLength, flight.direction[2] / directionLength];
      const turning = motion.turn && freeFlight > 0.5;
      const facing = (direction[0] >= 0 ? 1 : -1) * (turning ? -1 : 1);
      // Behaviour headings (toward the camera, away into the depth, round a
      // banked circle) are measured from the facing side and blended in.
      // Phones hold the bird nearer a clean side profile: three-quarter
      // views foreshorten it on the small frame.
      const yawTarget = mix(facing * (mobile ? 1.32 : 1.07), facing * motion.yaw, eased.yawMix);
      yaw = damp(yaw, yawTarget, motion.snappy ? 7 : eased.yawMix > 0.05 ? 4.5 : 2.5, delta);
      // Nose dips while gliding down.
      // Positive pitch dips the nose; loops and barrel rolls add whole turns.
      // Phones tilt and bank it less, for the same reason.
      const attitude = mobile ? 0.55 : 1;
      const pitch = (eased.pitch + motion.spinPitch * freeFlight) * attitude;
      const roll = (Math.max(-0.25, Math.min(0.25, -direction[0] * 0.2)) + eased.bank) * attitude + motion.spinRoll * freeFlight;
      // Voyage: the bird floats in front of the condensing X, turns and
      // flies into the opened portal; once the ring has passed us it is
      // ahead of the camera in the tunnel, weaving gently.
      if (voyageHold > 0.001) {
        const sway = Math.sin(time * 0.6) * 0.18 * portalThrough;
        const inPortal = birdEnter * birdEnter * (3 - 2 * birdEnter);
        flight.position = [
          mix(flight.position[0], sway + (mobile ? 0 : reelDodge * 0.75), voyageHold),
          mix(flight.position[1], mix(-0.35, 0.12, inPortal) - portalThrough * 0.15 + Math.sin(time * 0.8) * 0.05 * (1 - inPortal * (1 - portalThrough)), voyageHold),
          mix(flight.position[2], mix(-2.6 * inPortal, -0.8 + warp * 0.35, portalThrough), voyageHold),
        ];
        flight.scale = mix(flight.scale, mix(0.72 - inPortal * 0.12, 0.7, portalThrough), voyageHold);
        yaw = mix(yaw, Math.PI + Math.sin(time * 0.4) * 0.2 * portalThrough, Math.max(smoothstep(voyage, 0.26, 0.38), tunnelIn) * voyageHold);
      }
      // Selected work: far behind the helix the bird glides down through
      // the air, nose first with its wings folded, slowly corkscrewing.
      // Scrolling back up turns it head up and it beats its way upward.
      let birdPitch = pitch;
      let birdRoll = roll;
      workVel = damp(workVel, (workProgress - workLastProgress) / Math.max(delta, 1 / 240), 5, delta);
      if (workVel > 0.012) workUpTarget = 0;
      else if (workVel < -0.012) workUpTarget = 1;
      workUp = damp(workUp, workUpTarget, 2.6, delta);
      const workSpeed = Math.min(1, Math.abs(workVel) * 4);
      // Diving, it alternates: a few strong beats downward, then a glide
      // with the wings swept closed.
      const glideWave = 0.5 + 0.5 * Math.sin(time * 0.75);
      workGlide = glideWave * glideWave * (3 - 2 * glideWave);
      workTravel += delta * (1 - 2 * workUp) * (0.16 + workSpeed * 1.3) * workAmount;
      if (workAmount < 0.01) workYaw = yaw;
      if (workAmount > 0.001) {
        const w = workAmount * workAmount * (3 - 2 * workAmount);
        const k = mobile ? 1.5 : 1.4;
        flight.position = [
          mix(flight.position[0], Math.sin(time * 0.37) * 0.1, w),
          mix(flight.position[1], mix(-0.55, 0.05, workUp) * k + Math.sin(time * 0.9) * 0.06, w),
          mix(flight.position[2], -3.1, w),
        ];
        flight.scale = mix(flight.scale, (mobile ? 1.2 : 0.82) * k, w);
        workYaw += delta * mix(0.42, 0.2, workUp) + (workProgress - workLastProgress) * 5.5;
        yaw = mix(yaw, workYaw, w);
        birdPitch = mix(pitch, mix(1.5, -1.3, workUp) + Math.sin(time * 0.6) * 0.05, w);
        birdRoll = mix(roll, Math.sin(time * 0.5) * 0.08, w);
      }
      workLastProgress = workProgress;
      // Phones: the narrow frame is close to the bird, so it is kept back
      // from the glass (no nearer than z 0.35) or perspective stretches the
      // wings into spikes across the whole screen; sideways it stays within
      // ±0.1 so a drift never carries it off the narrow edge.
      // Phones pin the bird near the middle; only a reel screen moves it aside.
      // Into the film strip the bird turns to face us and flies at the
      // camera, growing, while its grains leave for the band.
      const approach = smoothstep(stripFrame.enter, 0, 0.26) * (1 - smoothstep(stripFrame.leave, 0.5, 0.8));
      const birdAt: Vec3 = mobile ? [Math.max(-0.1, Math.min(0.1, flight.position[0] * 0.28)) + reelDodge * 0.6 * voyageHold, flight.position[1] * 0.75, Math.min(flight.position[2], 0.35)] : flight.position;
      compose(birdMatrix,
        [mix(birdAt[0], 0, approach), mix(birdAt[1], mobile ? 0.72 : 0.95, approach), mix(birdAt[2], mobile ? 1.6 : 2.4, approach)],
        mix(flight.scale * (mobile ? 0.55 : 1), mobile ? 0.7 : 0.95, approach),
        mix(yaw, Math.sin(time * 0.8) * 0.06, approach), mix(birdRoll, 0, approach), mix(birdPitch, -0.1, approach));
      // Folded wings hang below the body in the bake; in the dive they are
      // swept back along it instead (a shear of the wing axis toward the
      // tail) so the bird reads as one closed, falling dart.
      if (workAmount > 0.001) {
        const w = workAmount * workAmount * (3 - 2 * workAmount);
        const closed = w * (1 - workUp) * workGlide;
        const press = 1 - 0.72 * closed;
        const sweep = 0.5 * workTailSign * closed;
        for (let i = 0; i < 3; i++) birdMatrix[4 + i] = birdMatrix[4 + i] * press + birdMatrix[8 + i] * sweep;
      }
      // The wing beat runs at the behaviour's rate and eases onto a held
      // frame (wings level to glide, folded to stoop) with a slight sway.
      const holdAmount = Math.max(eased.hold, workAmount * (1 - workUp) * workGlide);
      flapPhase = (flapPhase + delta * eased.beat * (1 + workUp * workAmount * 0.6) * (1 - holdAmount * 0.97)) % 1;
      const holdFrame = (workAmount > 0.5 ? FOLD_FRAME : eased.holdFrame) + Math.sin(time * 1.3) * 0.012;
      const toHold = ((holdFrame - flapPhase + 1.5) % 1) - 0.5;
      flap = (flapPhase + toHold * holdAmount + 1) % 1;

      // A short dolly-in settles the camera as the field assembles.
      // X → bird → films plays as one shot: the camera arcs round the
      // gathering bird and comes back square for the film band.
      const cineArc = Math.sin(smoothstep(hero, 0.1, 0.8) * Math.PI) * (1 - smoothstep(stripFrame.enter, 0, 0.2));
      const camera: Vec3 = [
        Math.sin(hero * Math.PI) * 0.14 + cineArc * (mobile ? 0.5 : 1.3),
        -0.02 - hero * 0.03,
        mix(10.4, 8.2 - hero * 1.5 * (1 - finale), introEase),
      ];
      // Warp: the lens widens and the camera shudders at full rush.
      camera[0] += (Math.sin(time * 31) + Math.sin(time * 17.3)) * 0.006 * warp;
      camera[1] += (Math.sin(time * 27 + 1) + Math.sin(time * 13.1)) * 0.005 * warp;
      perspective(projection, (Math.PI / 4) * (1 + warp * 0.32), stageW / Math.max(stageH, 1), 0.1, 100);
      lookAt(view, camera, [0, 0.08, 0]);
      // Cursor velocity where its ray crosses the bird's depth, and the
      // world size of the picture plane there: the flow field is stamped
      // with it in world units.
      {
        let fx = -camera[0], fy = 0.08 - camera[1], fz = -camera[2];
        const fl = Math.hypot(fx, fy, fz) || 1;
        fx /= fl; fy /= fl; fz /= fl;
        const rl = Math.hypot(fz, fx) || 1;
        const rx = -fz / rl, rz = fx / rl;
        const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
        const tanHalf = Math.tan(Math.PI / 8);
        const aspect = stageW / Math.max(stageH, 1);
        const sx = hover[0] * tanHalf * aspect, sy = hover[1] * tanHalf;
        let dx = fx + rx * sx + ux * sy, dy = fy + uy * sy, dz = fz + rz * sx + uz * sy;
        const dl = Math.hypot(dx, dy, dz) || 1;
        dx /= dl; dy /= dl; dz /= dl;
        const depth = (birdMatrix[12] - camera[0]) * fx + (birdMatrix[13] - camera[1]) * fy + (birdMatrix[14] - camera[2]) * fz;
        const along = depth / Math.max(dx * fx + dy * fy + dz * fz, 0.1);
        const px = camera[0] + dx * along, py = camera[1] + dy * along, pz = camera[2] + dz * along;
        const step = Math.max(delta, 1 / 240);
        for (let i = 0; i < 3; i++) {
          const moved = cursorPrimed && hover[2] > 0.5 ? ([px, py, pz][i] - cursorPoint[i]) / step : 0;
          cursorVel[i] = damp(cursorVel[i], Math.max(-8, Math.min(8, moved)), 14, delta);
        }
        cursorPoint.set([px, py, pz]);
        cursorPrimed = hover[2] > 0.5;
        worldSpan[1] = 2 * Math.max(depth, 0.5) * tanHalf;
        worldSpan[0] = worldSpan[1] * aspect;
      }
      const birdVisible = hero > 0.06 && readyMix > 0.5 && finale < 0.98 && services < 0.98;
      simInput.reset = !birdVisible || !simPrimed;
      simInput.dt = Math.max(1 / 240, Math.min(delta, 1 / 30));
      // In the work helix the bird stays whole: no cursor gusts, and no
      // motion lag (its corkscrew and wing beats would fling grains off).
      simInput.hover = hover[2] * (1 - workAmount);
      if (workAmount > 0.02) {
        const keep = workAmount * workAmount * (3 - 2 * workAmount);
        for (let i = 0; i < 16; i++) prevBird[i] = mix(prevBird[i], birdMatrix[i], keep);
      }
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniformMatrix4fv(u("projectionMatrix"), false, projection);
      gl.uniformMatrix4fv(u("modelViewMatrix"), false, view);
      gl.uniformMatrix4fv(u("uBirdMat"), false, birdMatrix);
      gl.uniform2f(u("uResolution"), canvas.width, canvas.height);
      gl.uniform1f(u("uTime"), time);
      gl.uniform1f(u("uReveal"), reveal);
      gl.uniform1f(u("uHero"), hero);
      gl.uniform1f(u("uDissolve"), dissolve);
      gl.uniform1f(u("uFinale"), finale);
      gl.uniform3f(u("uPointer"), pointerSmooth[0], pointerSmooth[1], 0);
      gl.uniform1f(u("uPointerActive"), pointerActive);
      gl.uniform1f(u("uPointerVel"), 0.35);
      gl.uniform3f(u("uWaveOrigin"), pointerSmooth[0], pointerSmooth[1], 0);
      gl.uniform1f(u("uWaveAge"), waveAge);
      scanVelocity *= Math.exp(-2.4 * delta);
      scanSmooth[0] = damp(scanSmooth[0], scanPointer[0], 11, delta);
      scanSmooth[1] = damp(scanSmooth[1], scanPointer[1], 11, delta);
      gl.uniform2f(u("uScanPtr"), scanSmooth[0], scanSmooth[1]);
      gl.uniform1f(u("uScanVel"), scanVelocity);
      gl.uniform2f(u("uTide"), tideX, tideY);
      gl.uniform4f(u("uEdgeAges"), edgeAges[0], edgeAges[1], edgeAges[2], edgeAges[3]);
      gl.uniform3f(u("uGradA"), gradient[0], gradient[1], gradient[2]);
      gl.uniform3f(u("uGradB"), gradient[3], gradient[4], gradient[5]);
      gl.uniform3f(u("uGradC"), gradient[6], gradient[7], gradient[8]);
      gl.uniform3f(u("uGradD"), gradient[9], gradient[10], gradient[11]);
      gl.uniform1f(u("uSize"), 40 * pixelRatio * (stageH / 900) * (mobile ? 0.85 : 1));
      gl.uniform1f(u("uMinPoint"), 4.5);
      // Visible half-extent at the resting camera distance, plus 12% bleed.
      const sheetHalfY = 8.2 * Math.tan(Math.PI / 8) * 1.12;
      gl.uniform2f(u("uSheet"), sheetHalfY * (stageW / Math.max(stageH, 1)), sheetHalfY);
      gl.uniform3f(u("uBirdDir"), direction[0], direction[1], direction[2]);
      gl.uniform1f(u("uVideoOn"), videoMix);
      gl.uniform1f(u("uFlap"), flap);
      gl.uniform1f(u("uBirdReady"), readyMix);
      gl.uniform1f(u("uIntro"), intro);
      gl.uniform1f(u("uScanBoost"), 0);
      // The X: sampled from the name while it is on screen, then simulated
      // — it comes apart into code as the hero scrolls away, swarms round
      // the middle, spirals into the bead X as the voyage slides in, opens
      // as the portal and rushes past the camera. The simulation step runs
      // before the scene target is bound.
      if (hero < 0.04 && document.querySelector("[data-hero-name] [data-code-ready]")) {
        const key = `${stageW}x${stageH}`;
        if (xSampled !== key && xLayer.sample(stageW, stageH)) xSampled = key;
      }
      xGather = damp(xGather, smoothstep(xPath, 0, 0.35), 14, delta);
      const xToBird = smoothstep(hero, 0.16, 0.58) * (1 - smoothstep(stripFrame.leave, 0.3, 0.5));
      const pull = portalThrough * portalThrough;
      xCentre[0] = 0;
      xCentre[1] = mix(0.2, mobile ? 0.1 : 0.12, voyageHold);
      xCentre[2] = mix(-2.8, 8.4, pull);
      xLayer.step(view, projection, time, delta, {
        centre: xCentre,
        scale: (mobile ? 1.15 : 1.9) * (0.9 + xDense * 0.2) * (1 + xOpen * 0.35),
        yaw: Math.sin(time * 0.3) * 0.3 * (1 - xOpen),
        dissolve: smoothstep(hero, 0.04, 0.22),
        // The X becomes the bird: its grains land on the bird's skin as the
        // bird forms, and leave it again for the X once the strip has passed.
        toBird: xToBird,
        bird: readyMix > 0.5 && positionTexture ? { positions: positionTexture, matrix: birdMatrix, frame: flap * 16 } : null,
        gather: xGather,
        open: xOpen,
        rush: smoothstep(portalThrough, 0.05, 0.3),
        cursor: [hover[0], hover[1]],
        cursorOn: hover[2],
        aspect: stageW / Math.max(stageH, 1),
      });
      gl.viewport(0, 0, canvas.width, canvas.height);
      work.update({
        view, projection, camera, time, delta,
        width: canvas.width, height: canvas.height,
        amount: workAmount, progress: workProgress, enter: workEnter,
        bird: [birdMatrix[12], birdMatrix[13], birdMatrix[14]],
        birdLength: 2.2 * flight.scale * (mobile ? 0.55 : 1),
        flow: 1 - 2 * workUp, travel: workTravel, speed: workSpeed,
        open: workState.open, hover: workState.hover,
        cursor: [wakeTarget[0], wakeTarget[1]], cursorOn: wakeArmed ? hoverTarget : 0,
      });
      workState.focus = work.focus;
      workState.progress = workProgress;
      const sceneTarget = post ? post.begin(canvas.width, canvas.height) : null;
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const tunnelExit = smoothstep(voyage, 0.86, 0.99);
      // Phones: the code swarm circles the same narrow middle the bird flies
      // in, and the two merge into one shapeless mass, so it steps back
      // (faint) while the bird holds the hero and returns as the X gathers.
      const swarmBack = mobile ? 0.97 * smoothstep(hero, 0.35, 0.55) * (1 - xGather) : 0;
      // While the film strip holds the screen the code swarm stays out of
      // it; it comes back as the strip's ring breaks into grains and gathers
      // into the X in its place.
      xLayer.render(time, canvas.height, projection, smoothstep(hero, 0.035, 0.06) * (1 - smoothstep(portalThrough, 0.8, 1)) * (1 - swarmBack) * (1 - stripHold) * (1 - smoothstep(hero, 0.6, 0.72) * xToBird), xToBird * (1 - xGather));
      // The corridor rushes toward us on its own clock, and scrolling pushes
      // the flight on or back on top of it; its light cycles teal → pink →
      // blue and back over the ride.
      const scrollTravel = Math.max(0, voyage - 0.5) * 160;
      const tunnelHue = 0.5 - 0.5 * Math.cos(tunnelClock * 0.004);
      const reelTravel = reelPosition * reel.spacing;
      tunnel.render(view, projection, time, tunnelClock + scrollTravel + reelTravel + tunnelExit * tunnelExit * 140, tunnelIn,
        tunnelHue, smoothstep(voyage, 0.3, 0.5), Math.max(tunnelExit, warp * 0.45, Math.min(1, Math.abs(reelVelocity) / 50) * 0.5));
      reel.render(view, projection, camera, time, tunnelIn * (1 - tunnelExit), tunnelHue, reelPosition,
        (Math.PI / 4) * (1 + warp * 0.32), stageW / Math.max(stageH, 1));
      work.renderBack(sceneTarget);
      // The sea surfaces grain by grain in the sculpture shader; only a very
      // short global fade guards the first frame.
      // The bird hands over to the film strip's grains, which start on its
      // skin, and is gone while the strip holds the screen; it comes back
      // under the X.
      const birdAway = smoothstep(stripFrame.enter, 0.2, 0.36) * (1 - smoothstep(stripFrame.leave, 0.75, 1));
      const sculptureAlpha = smoothstep(intro, 0, 0.04) * (1 - birdAway);
      sculpture.render(canvas.width, canvas.height, time, sculptureAlpha,
        scanSmooth[0] / (8.2 * Math.tan(Math.PI / 8) * (stageW / stageH)),
        scanSmooth[1] / (8.2 * Math.tan(Math.PI / 8)),
        Math.min(1.4, scanVelocity + pointerActive * .3), {
          hero, ready: readyMix, flap, finale, services,
          matrix: birdMatrix, view, projection,
          positions: positionTexture, normals: normalTexture,
          trail: wake, burst, intro, bust, globe,
          orbit, orbitRing,
          links: linksReady ? linkTexture : null,
          sim: simInput,
        }, sceneTarget);
      if (sceneTarget) gl.bindFramebuffer(gl.FRAMEBUFFER, sceneTarget);
      gl.viewport(0, 0, canvas.width, canvas.height);
      // The film strip over the bird: it flies on behind the drum, and shows
      // again as the ring breaks into the X.
      stripFrame.time = time;
      stripFrame.aspect = stageW / Math.max(stageH, 1);
      stripFrame.width = canvas.width;
      stripFrame.height = canvas.height;
      // Where the grains burst from (the bird) and pour into (the X).
      toNdc(birdMatrix[12], birdMatrix[13], birdMatrix[14], stripFrame.bird);
      stripFrame.birdPositions = readyMix > 0.5 ? positionTexture : null;
      stripFrame.birdMatrix.set(birdMatrix);
      for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 4; r++) {
          let sum = 0;
          for (let k = 0; k < 4; k++) sum += projection[k * 4 + r] * view[c * 4 + k];
          stripFrame.stageViewProj[c * 4 + r] = sum;
        }
      }
      stripFrame.birdFrame = flap * 16;
      stripFrame.swarm = xLayer.grains();
      // The player: the open film's grains fly into its frame and back.
      if (stripState.open >= 0) stripFrame.openPanel = stripState.panel;
      stripFrame.openAmount = damp(stripFrame.openAmount, stripState.open >= 0 ? 1 : 0, 3.2, delta);
      if (stripState.open < 0 && stripFrame.openAmount < 0.002) stripFrame.openPanel = -1;
      const [rl, rt, rr, rb] = stripState.rect;
      stripFrame.openRect[0] = (rl / stageW) * 2 - 1;
      stripFrame.openRect[1] = 1 - (rb / stageH) * 2;
      stripFrame.openRect[2] = (rr / stageW) * 2 - 1;
      stripFrame.openRect[3] = 1 - (rt / stageH) * 2;
      stripFrame.hover = stripState.hover;
      const xScale = (mobile ? 1.15 : 1.9) * (0.9 + xDense * 0.2) * (1 + xOpen * 0.35);
      toNdc(xCentre[0], xCentre[1], xCentre[2], stripFrame.xCentre);
      toNdc(xCentre[0] + xScale, xCentre[1], xCentre[2], ndcA);
      stripFrame.xAxisX[0] = ndcA[0] - stripFrame.xCentre[0];
      stripFrame.xAxisX[1] = ndcA[1] - stripFrame.xCentre[1];
      toNdc(xCentre[0], xCentre[1] + xScale, xCentre[2], ndcA);
      stripFrame.xAxisY[0] = ndcA[0] - stripFrame.xCentre[0];
      stripFrame.xAxisY[1] = ndcA[1] - stripFrame.xCentre[1];
      strip.render(stripFrame);
      work.renderFront(sceneTarget);
      // A film in focus on the reel is kept clear: less bloom and fringing.
      const reelClear = reel.focus(reelPosition).focus * tunnelIn;
      // The shot's film look: scope bars close as the X lets go, the glow
      // swells as the bird completes and again as it bursts at the lens, and
      // everything clears before the films are on screen.
      const cine = smoothstep(hero, 0.08, 0.3) * (1 - smoothstep(stripFrame.enter, 0.4, 0.68));
      const formBeat = smoothstep(hero, 0.42, 0.6) * (1 - smoothstep(hero, 0.62, 0.9));
      const burstBeat = smoothstep(stripFrame.enter, 0.02, 0.2) * (1 - smoothstep(stripFrame.enter, 0.26, 0.5));
      const beat = Math.max(formBeat * 0.7, burstBeat);
      post?.finish(time, {
        bloom: (0.8 + warp * 0.35) * (1 - reelClear * 0.45) + cine * (0.05 + beat * 0.4),
        threshold: 0.72 + reelClear * 0.2 - cine * beat * 0.1,
        streak: cine * (0.15 + beat * 0.85),
        letterbox: cine * (mobile ? 0.06 : 0.095),
        // The work backdrop is fine grains: colour fringing and film grain
        // would smear them into static, so both ease off there.
        aberration: (0.02 + warp * 0.05) * (1 - workAmount * 0.85) * (1 - reelClear * 0.8),
        grain: 0.04 * (1 - workAmount * 0.75),
        grade: [0.0, 0.25, 0.3],
        amount: Math.max(tunnelIn, xOpen * voyageHold, workAmount * 0.9, cine),
        ring: tunnelIn * (1 - reelClear * 0.85),
      });
      prevBird.set(birdMatrix);
      simPrimed = birdVisible;
      if (firstFrame) {
        firstFrame = false;
        onReady?.();
      }
    };
    frameId = requestAnimationFrame(render);

    runtimeCleanup = () => {
      cancelAnimationFrame(frameId);
      clearTimeout(introSafety);
      delete document.documentElement.dataset.stageIntro;
      delete document.documentElement.dataset.stageSettled;
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onPointerMove);
      removeEventListener("pointerdown", onPointerDown);
      removeEventListener("pointerup", onPointerUp);
      removeEventListener("pointercancel", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      sculpture.dispose();
      tunnel.dispose();
      reel.dispose();
      strip.dispose();
      stripState.pick = null;
      stripState.clipTime = null;
      work.dispose();
      workState.pick = null;
      gl.deleteTexture(glyphAtlas);
      xLayer.dispose();
      post?.dispose();
      buffers.forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteTexture(positionTexture);
      gl.deleteTexture(normalTexture);
      gl.deleteTexture(linkTexture);
      gl.deleteTexture(bustTexture);
      clearTimeout(bustLoad);
      bustState.driven = false;
      bustState.morph = 0;
      gl.deleteTexture(atlasTexture);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
    })().catch((error) => console.error("WebGL stage failed:", error));

    return () => {
      disposed = true;
      runtimeCleanup();
    };
  }, [onReady]);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}
