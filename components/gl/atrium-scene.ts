import { buildProgramU } from "./program";
import { fetchBake } from "./bake-cache";
import { fullscreenVertex, roomFragment, blitFragment } from "./atrium-room";
import { beadVertex, beadFragment, wireVertex, wireFragment } from "./atrium-beads";
import { CHAMBER_CENTRE, SPHERE_RADIUS, wireSegments, type Vec3 } from "./atrium-world";

// The atrium's own canvas and clock. The clock only runs while the section
// is on screen, so the visitor always sees the whole sequence:
// enter → the wireframe draws the room → a hologram front lights it → the
// bird flies into the chamber → its grains become the bead sphere.

const BIRD_SAMPLES = 9000;
const TEX_W = 2048;
const TEX_H = 16 * 5;
const LEVEL_FRAME = 14.2 / 16;

const smooth = (x: number, a: number, b: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const damp = (c: number, t: number, s: number, d: number) => c + (t - c) * (1 - Math.exp(-s * d));
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const norm = (a: Vec3): Vec3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// The flight in: from beside the camera, a dip, a climb round the back and
// into the chamber.
const PATH: Vec3[] = [[6.8, 3.9, 6.2], [2.4, 1.3, 5.2], [-3.4, 3.8, 1.4], [0, 2.25, 0]];
function bezier(t: number): Vec3 {
  const u = 1 - t;
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1, 2].map((k) => PATH.reduce((s, p, i) => s + p[k] * w[i], 0)) as Vec3;
}

export type Atrium = {
  setArm(value: number): void;
  enter(instant?: boolean): void;
  pointer(x: number, y: number, on: boolean): void;
  click(x: number, y: number): void;
  setActive(active: boolean): void;
  dispose(): void;
};

export async function createAtrium(canvas: HTMLCanvasElement, mobile: boolean): Promise<Atrium | null> {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: true, powerPreference: "high-performance" });
  if (!gl) return null;
  const [room, blit, beads, wire, bake] = await Promise.all([
    buildProgramU(gl, fullscreenVertex, roomFragment, "Atrium room"),
    buildProgramU(gl, fullscreenVertex, blitFragment, "Atrium blit"),
    buildProgramU(gl, beadVertex, beadFragment, "Atrium beads"),
    buildProgramU(gl, wireVertex, wireFragment, "Atrium wire"),
    fetchBake("/models/bird-bake.bin"),
  ]);

  const tri = gl.createVertexArray();
  gl.bindVertexArray(tri);
  const triBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, triBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  for (const p of [room.p, blit.p]) {
    const loc = gl.getAttribLocation(p, "aPos");
    if (loc >= 0) { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0); }
  }

  const wires = wireSegments();
  const wireVao = gl.createVertexArray();
  gl.bindVertexArray(wireVao);
  const wireBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, wireBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, wires.data, gl.STATIC_DRAW);
  const attr = (name: string, size: number, offset: number) => {
    const loc = gl.getAttribLocation(wire.p, name);
    if (loc < 0) return;
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 32, offset * 4);
  };
  attr("aA", 3, 0); attr("aB", 3, 3); attr("aEnd", 1, 6); attr("aBirth", 1, 7);
  const beadVao = gl.createVertexArray();
  gl.bindVertexArray(null);

  const birdTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, birdTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, TEX_W, TEX_H, 0, gl.RGBA, gl.HALF_FLOAT, new Uint16Array(bake, 0, TEX_W * TEX_H * 4));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

  const roomTex = gl.createTexture();
  const fbo = gl.createFramebuffer();
  let roomW = 0, roomH = 0, width = 0, height = 0;
  // The room is the costly pass: its resolution steps down while frames run
  // long, never below a third of the canvas.
  let roomScale = mobile ? 0.42 : 0.5;
  let slow = 0;
  let frameTime = 1 / 60;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.5);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (w === width && h === height) return;
    width = canvas.width = w;
    height = canvas.height = h;
    const scale = roomScale;
    roomW = Math.max(1, Math.round(w * scale));
    roomH = Math.max(1, Math.round(h * scale));
    gl.bindTexture(gl.TEXTURE_2D, roomTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, roomW, roomH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, roomTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  const copies = mobile ? 2 : 4;
  let arm = 0;
  let entered = -1;
  let clock = 0;
  let last = 0;
  let frameId = 0;
  let active = false;
  let flapPhase = 0;
  const ptr = { x: 0, y: 0, on: 0, sx: 0, sy: 0, son: 0 };
  let hitDir: Vec3 = [0, 0, 1];
  let hitAge = -1;
  const viewProj = new Float32Array(16);
  const birdMat = new Float32Array(16);
  let basis = { eye: [0, 0, 0] as Vec3, fwd: [0, 0, -1] as Vec3, right: [1, 0, 0] as Vec3, up: [0, 1, 0] as Vec3, tan: 0.38, aspect: 1 };

  const camera = () => {
    const aspect = width / Math.max(height, 1);
    const tan = mobile ? 0.44 : 0.38;
    const distance = Math.max(11.5, 2.3 / (tan * aspect));
    const eye: Vec3 = [ptr.sx * 0.55, 2.0 + ptr.sy * 0.25, distance];
    const target: Vec3 = [0, 2.55, 0];
    const fwd = norm(sub(target, eye));
    const right = norm(cross(fwd, [0, 1, 0]));
    const up = cross(right, fwd);
    basis = { eye, fwd, right, up, tan, aspect };
    // viewProj = P · V (column-major).
    const f = 1 / tan, near = 0.1, far = 80;
    const view = [
      right[0], up[0], -fwd[0], 0,
      right[1], up[1], -fwd[1], 0,
      right[2], up[2], -fwd[2], 0,
      -dot(right, eye), -dot(up, eye), dot(fwd, eye), 1,
    ];
    const proj = [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0];
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += proj[k * 4 + r] * view[c * 4 + k];
      viewProj[c * 4 + r] = s;
    }
  };
  const rayAt = (x: number, y: number): Vec3 => {
    const { fwd, right, up, tan, aspect } = basis;
    return norm([0, 1, 2].map((k) => fwd[k] + right[k] * x * tan * aspect + up[k] * y * tan) as Vec3);
  };

  const birdPose = (t: number) => {
    const u = Math.min(1, t);
    const k = 1 - Math.pow(1 - u, 1.7);
    const pos = bezier(k);
    const ahead = bezier(Math.min(1, k + 0.02));
    const fwd = k > 0.98 ? norm(sub(PATH[3], PATH[2])) : norm(sub(ahead, pos));
    const side = norm(cross([0, 1, 0], fwd));
    const up = cross(fwd, side);
    const s = mobile ? 0.36 : 0.42;
    birdMat.set([side[0] * s, side[1] * s, side[2] * s, 0, up[0] * s, up[1] * s, up[2] * s, 0, fwd[0] * s, fwd[1] * s, fwd[2] * s, 0, pos[0], pos[1], pos[2], 1]);
  };

  const frame = (now: number) => {
    frameId = requestAnimationFrame(frame);
    const delta = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    clock += delta;
    frameTime += (delta - frameTime) * 0.05;
    slow = frameTime > 1 / 40 ? slow + delta : 0;
    if (slow > 1.2 && roomScale > 0.34) {
      roomScale = Math.max(0.33, roomScale * 0.8);
      slow = 0;
      width = 0;
    }
    resize();
    ptr.sx = damp(ptr.sx, ptr.x, 3, delta);
    ptr.sy = damp(ptr.sy, ptr.y, 3, delta);
    ptr.son = damp(ptr.son, ptr.on, 6, delta);
    camera();

    const e = entered < 0 ? -1 : clock - entered;
    const grow = e < 0 ? 0 : smooth(e, 0, 1.8);
    const wave = e < 0 ? 0 : Math.min(1, Math.max(0, (e - 1.1) / 2.8));
    const lit = e < 0 ? 0 : smooth(e, 1.4, 4.0);
    const birdT = e - 3.0;
    const morph = birdT < 2.3 ? 0 : Math.min(1.8, (birdT - 2.3) / 1.9);
    const glow = smooth(morph, 0.5, 1.6);
    const beat = birdT < 2.8 ? 2.3 : 3.1;
    flapPhase = (flapPhase + delta * beat * (1 - (birdT > 1.3 && birdT < 2.2 ? 0.9 : 0))) % 1;
    const hold = birdT > 1.3 && birdT < 2.2 ? smooth(birdT, 1.3, 1.5) * (1 - smooth(birdT, 2.0, 2.2)) : 0;
    const toHold = ((LEVEL_FRAME - flapPhase + 1.5) % 1) - 0.5;
    const flap = (flapPhase + toHold * hold + 1) % 1;
    birdPose(Math.max(0, birdT) / 2.8);
    if (hitAge >= 0) hitAge = hitAge > 3 ? -1 : hitAge + delta;

    // Room, at reduced resolution.
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(0, 0, roomW, roomH);
    gl.useProgram(room.p);
    gl.bindVertexArray(tri);
    gl.uniform2f(room.u("uRes"), roomW, roomH);
    gl.uniform1f(room.u("uTime"), clock);
    gl.uniform3fv(room.u("uCam"), basis.eye);
    gl.uniform3fv(room.u("uRight"), basis.right);
    gl.uniform3fv(room.u("uUp"), basis.up);
    gl.uniform3fv(room.u("uFwd"), basis.fwd);
    gl.uniform1f(room.u("uTan"), basis.tan);
    gl.uniform1f(room.u("uAspect"), basis.aspect);
    gl.uniform1f(room.u("uArm"), Math.max(arm, e < 0 ? 0 : 1 - lit));
    gl.uniform1f(room.u("uWave"), wave);
    gl.uniform1f(room.u("uLit"), lit);
    gl.uniform1f(room.u("uGlow"), glow);
    gl.uniform1f(room.u("uRipple"), hitAge >= 0 ? Math.exp(-hitAge) : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, width, height);
    gl.useProgram(blit.p);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, roomTex);
    gl.uniform1i(blit.u("uRoom"), 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // Beads, depth-tested against each other.
    gl.clear(gl.DEPTH_BUFFER_BIT);
    if (birdT > 0) {
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(beads.p);
      gl.bindVertexArray(beadVao);
      gl.bindTexture(gl.TEXTURE_2D, birdTex);
      gl.uniform1i(beads.u("uPos"), 0);
      gl.uniformMatrix4fv(beads.u("uViewProj"), false, viewProj);
      gl.uniformMatrix4fv(beads.u("uBird"), false, birdMat);
      gl.uniform1f(beads.u("uFlap"), flap);
      gl.uniform1f(beads.u("uMorph"), morph);
      gl.uniform1f(beads.u("uBirdOn"), 1);
      gl.uniform1f(beads.u("uTime"), clock);
      gl.uniform1f(beads.u("uCopies"), copies);
      gl.uniform3fv(beads.u("uRayO"), basis.eye);
      gl.uniform3fv(beads.u("uRayD"), rayAt(ptr.sx, ptr.sy));
      gl.uniform1f(beads.u("uRayOn"), ptr.son * smooth(morph, 1.2, 1.8));
      gl.uniform3fv(beads.u("uHitDir"), hitDir);
      gl.uniform1f(beads.u("uHitAge"), hitAge);
      gl.uniform1f(beads.u("uPx"), height / (2 * basis.tan));
      gl.drawArrays(gl.POINTS, 0, BIRD_SAMPLES * (morph > 0 ? copies : 1));
    }

    // Wireframe over everything: the room drawing itself, the chamber's
    // edges staying as glass once it is lit.
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(false);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(wire.p);
    gl.bindVertexArray(wireVao);
    gl.uniformMatrix4fv(wire.u("uViewProj"), false, viewProj);
    gl.uniform1f(wire.u("uGrow"), grow);
    gl.uniform1f(wire.u("uAlpha"), e < 0 ? 0 : 1 - smooth(e, 3.2, 4.6));
    gl.uniform1f(wire.u("uKeep"), e < 0 ? 0.45 + arm * 0.55 : 0.18);
    gl.drawArrays(gl.LINES, 0, wires.count);
    gl.depthMask(true);
  };

  return {
    setArm(value) { arm = value; },
    enter(instant = false) {
      if (entered >= 0) return;
      entered = instant ? clock - 12 : clock;
    },
    pointer(x, y, on) { ptr.x = x; ptr.y = y; ptr.on = on ? 1 : 0; },
    click(x, y) {
      const d = rayAt(x, y);
      const o = sub(basis.eye, CHAMBER_CENTRE);
      const b = dot(o, d);
      const c = dot(o, o) - SPHERE_RADIUS * SPHERE_RADIUS;
      const disc = b * b - c;
      if (disc < 0) return;
      const t = -b - Math.sqrt(disc);
      hitDir = norm([o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t]);
      hitAge = 0;
    },
    setActive(next) {
      if (next === active) return;
      active = next;
      if (active) { last = 0; frameId = requestAnimationFrame(frame); }
      else cancelAnimationFrame(frameId);
    },
    dispose() {
      cancelAnimationFrame(frameId);
      [room.p, blit.p, beads.p, wire.p].forEach((p) => gl.deleteProgram(p));
      [triBuffer, wireBuffer].forEach((b) => gl.deleteBuffer(b));
      [tri, wireVao, beadVao].forEach((v) => gl.deleteVertexArray(v));
      [birdTex, roomTex].forEach((t) => gl.deleteTexture(t));
      gl.deleteFramebuffer(fbo);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
