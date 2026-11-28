import * as THREE from "three";
import { fetchBake } from "./bake-cache";
import { beadVertex, beadFragment } from "./atrium-beads";

// The end of the home page: no room, the page's own grain field shows
// through a transparent canvas. The site's bird flies in, comes apart into a
// liquid sphere of beads that rolls, bulges and drifts, and on a cycle pours
// back into the bird, circles, and melts into the sphere again. The clock
// only runs while the section is on screen.

const BIRD_SAMPLES = 9000;
const TEX_W = 2048;
const TEX_H = 16 * 5;
const LEVEL_FRAME = 14.2 / 16;
const CENTRE = new THREE.Vector3(0, 2.25, 0);
const RADIUS = 1.3;
const TAN = 0.38; // tan(half vertical fov)

const smooth = (x: number, a: number, b: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const damp = (c: number, t: number, s: number, d: number) => c + (t - c) * (1 - Math.exp(-s * d));

// The flight in: from beside the camera, a dip, a climb round and into place.
const PATH = [new THREE.Vector3(6.8, 3.9, 6.2), new THREE.Vector3(2.4, 1.3, 5.2), new THREE.Vector3(-3.4, 3.8, 1.4), CENTRE.clone()];
const flightPath = new THREE.CubicBezierCurve3(PATH[0], PATH[1], PATH[2], PATH[3]);

export type Orb = {
  start(instant?: boolean): void;
  pointer(x: number, y: number, on: boolean): void;
  click(x: number, y: number): void;
  setActive(active: boolean): void;
  dispose(): void;
};

export async function createOrb(canvas: HTMLCanvasElement, mobile: boolean): Promise<Orb | null> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  let pixelRatio = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.75);
  renderer.setPixelRatio(pixelRatio);
  const bake = await fetchBake("/models/bird-bake.bin");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera((2 * Math.atan(TAN) * 180) / Math.PI, 1, 0.1, 60);

  const copies = mobile ? 4 : 10;
  const birdTex = new THREE.DataTexture(new Uint16Array(bake, 0, TEX_W * TEX_H * 4), TEX_W, TEX_H, THREE.RGBAFormat, THREE.HalfFloatType);
  birdTex.needsUpdate = true;
  const beadGeo = new THREE.BufferGeometry();
  beadGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(BIRD_SAMPLES * copies * 3), 3));
  const birdMat = new THREE.Matrix4();
  const beadMat = new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader: beadVertex,
    fragmentShader: beadFragment,
    uniforms: {
      uPos: { value: birdTex }, uBird: { value: birdMat }, uFlap: { value: 0 }, uForm: { value: 0 },
      uDense: { value: 0 }, uTime: { value: 0 }, uCopies: { value: copies },
      uRayD: { value: new THREE.Vector3(0, 0, -1) }, uRayOn: { value: 0 },
      uHitDir: { value: new THREE.Vector3(0, 0, 1) }, uHitAge: { value: -1 }, uPx: { value: 1000 },
    },
  });
  const beads = new THREE.Points(beadGeo, beadMat);
  beads.frustumCulled = false;
  beads.visible = false;
  scene.add(beads);

  let width = 0, height = 0;
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (w === width && h === height) return;
    width = w;
    height = h;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };

  let started = -1, clock = 0, last = 0, frameId = 0, active = false, flapPhase = 0, hold = 0;
  let slow = 0, frameTime = 1 / 60, hitAge = -1;
  const ptr = { x: 0, y: 0, on: 0, sx: 0, sy: 0, son: 0 };
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const tangent = new THREE.Vector3(), side = new THREE.Vector3(), upv = new THREE.Vector3(), pos = new THREE.Vector3();
  const worldUp = new THREE.Vector3(0, 1, 0);

  const placeCamera = () => {
    // The sphere fills a good part of the height; on narrow screens its
    // width decides.
    const distance = Math.max(8.5, 2.3 / (TAN * camera.aspect));
    camera.position.set(ptr.sx * 0.35, CENTRE.y + ptr.sy * 0.2, distance);
    camera.lookAt(CENTRE);
  };

  const birdPose = (t: number, loop: number, amp: number) => {
    const s = mobile ? 0.5 : 0.62;
    if (loop < 0) {
      const k = 1 - Math.pow(1 - Math.min(1, t), 1.7);
      flightPath.getPoint(k, pos);
      if (k > 0.98) tangent.subVectors(PATH[3], PATH[2]).normalize();
      else flightPath.getTangent(k, tangent);
    } else {
      // A lively figure-eight round the sphere's place, seen mostly side-on.
      const a = loop * 0.6;
      pos.set(Math.sin(a) * 1.6 * amp, 2.25 + Math.sin(loop * 1.3) * 0.35 * amp, Math.sin(2 * a) * 0.6 * amp);
      tangent.set(Math.cos(a) * 1.6, Math.cos(loop * 1.3) * 0.2, Math.cos(2 * a) * 1.2 * amp + 0.001).normalize();
    }
    side.crossVectors(worldUp, tangent).normalize();
    upv.crossVectors(tangent, side);
    birdMat.makeBasis(side.multiplyScalar(s), upv.multiplyScalar(s), tangent.multiplyScalar(s)).setPosition(pos);
  };

  const frame = (now: number) => {
    frameId = requestAnimationFrame(frame);
    const delta = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    clock += delta;
    frameTime += (delta - frameTime) * 0.05;
    slow = frameTime > 1 / 40 ? slow + delta : 0;
    if (slow > 1.5 && pixelRatio > 0.76) {
      pixelRatio = Math.max(0.75, pixelRatio * 0.8);
      slow = 0;
      width = 0;
    }
    resize();
    ptr.sx = damp(ptr.sx, ptr.x, 1.5, delta);
    ptr.sy = damp(ptr.sy, ptr.y, 1.5, delta);
    ptr.son = damp(ptr.son, ptr.on, 6, delta);
    placeCamera();

    const birdT = started < 0 ? -1 : clock - started;
    // 0 bird, 1 sphere. Forms once after the flight in, then cycles:
    // sphere 9 s, pours into the bird 2.5 s, bird 5 s, back 2.5 s.
    const FORMED = 4.6;
    const loop = birdT - FORMED;
    let form = Math.min(1, Math.max(0, (birdT - 2.0) / (FORMED - 2.0)));
    let amp = 0;
    if (loop > 0) {
      const c = loop % 19;
      form = c < 9 ? 1 : c < 11.5 ? 1 - smooth(c, 9, 11.5) : c < 16.5 ? 0 : smooth(c, 16.5, 19);
      amp = smooth(c, 10, 12.5) * (1 - smooth(c, 15.5, 18));
    }
    const inLoop = loop > 0;
    const glide = inLoop ? Math.sin(loop * 1.1) > 0.6 : birdT > 1.2 && birdT < 1.9;
    flapPhase = (flapPhase + delta * (inLoop ? 2.0 : 2.4) * (glide ? 0.15 : 1)) % 1;
    hold = damp(hold, glide ? 1 : 0, 4, delta);
    const toHold = ((LEVEL_FRAME - flapPhase + 1.5) % 1) - 0.5;
    birdPose(Math.max(0, birdT) / 2.4, inLoop ? loop : -1, amp);
    if (hitAge >= 0) hitAge = hitAge > 3 ? -1 : hitAge + delta;

    beads.visible = birdT > 0;
    const u = beadMat.uniforms;
    u.uTime.value = clock;
    u.uFlap.value = (flapPhase + toHold * hold + 1) % 1;
    u.uForm.value = form;
    u.uDense.value = inLoop ? 1 : 0;
    u.uRayOn.value = ptr.son * smooth(form, 0.8, 1);
    ndc.set(ptr.sx, ptr.sy);
    ray.setFromCamera(ndc, camera);
    u.uRayD.value.copy(ray.ray.direction);
    u.uHitAge.value = hitAge;
    u.uPx.value = (height * pixelRatio) / (2 * TAN);
    beadGeo.setDrawRange(0, BIRD_SAMPLES * (form > 0 || inLoop ? copies : 1));
    renderer.render(scene, camera);
  };

  return {
    start(instant = false) {
      if (started >= 0) return;
      started = instant ? clock - 8 : clock;
    },
    pointer(x, y, on) { ptr.x = x; ptr.y = y; ptr.on = on ? 1 : 0; },
    click(x, y) {
      ndc.set(x, y);
      ray.setFromCamera(ndc, camera);
      const hit = ray.ray.intersectSphere(new THREE.Sphere(CENTRE, RADIUS * 1.15), new THREE.Vector3());
      if (!hit) return;
      beadMat.uniforms.uHitDir.value.copy(hit.sub(CENTRE).normalize());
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
      beadGeo.dispose();
      beadMat.dispose();
      birdTex.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
