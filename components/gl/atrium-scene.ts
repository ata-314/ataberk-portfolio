import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { fetchBake } from "./bake-cache";
import { beadVertex, beadFragment } from "./atrium-beads";
import {
  archVertex, archFragment, ledVertex, ledFragment, airVertex, airFragment,
  mirrorShader, wireVertex, wireFragment, hazeVertex, haloFragment, mistFragment, grainShader,
} from "./atrium-room";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { CHAMBER_CENTRE, SPHERE_RADIUS, SURFACES, EMITTERS, BACK_CUT, chamberEdges, type Vec3 } from "./atrium-world";
import { createCodeField } from "./atrium-code";

// The atrium's own canvas and clock. The room is the Blender bake
// (/atrium/atrium.glb + lightmaps); the clock only runs while the section is
// on screen, so the visitor always sees the whole sequence: enter → the
// wireframe draws the room → a hologram front lights it → the bird flies into
// the chamber → its grains become the bead sphere.

const BIRD_SAMPLES = 9000;
const TEX_W = 2048;
const TEX_H = 16 * 5;
const LEVEL_FRAME = 14.2 / 16;
const BASE = "/atrium/";

const smooth = (x: number, a: number, b: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const damp = (c: number, t: number, s: number, d: number) => c + (t - c) * (1 - Math.exp(-s * d));

// The flight in: from beside the camera, a dip, a climb round the back and
// into the chamber.
const PATH = [new THREE.Vector3(6.8, 3.9, 6.2), new THREE.Vector3(2.4, 1.3, 5.2), new THREE.Vector3(-3.4, 3.8, 1.4), new THREE.Vector3(0, 2.25, 0)];
const flightPath = new THREE.CubicBezierCurve3(PATH[0], PATH[1], PATH[2], PATH[3]);

export type Atrium = {
  setArm(value: number): void;
  enter(instant?: boolean): void;
  pointer(x: number, y: number, on: boolean): void;
  click(x: number, y: number): void;
  setActive(active: boolean): void;
  dispose(): void;
};

function loadTexture(loader: THREE.TextureLoader, url: string, srgb: boolean) {
  return loader.loadAsync(url).then((t) => {
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  });
}

// The hologram reveal for the plants' standard materials (three's own fog
// follows it).
const revealOnly = /* glsl */ `
uniform float uWave;
uniform float uLit;
uniform float uTime;
vec3 reveal(vec3 lit, vec3 wp) {
  float r = length(wp - vec3(0.0, 1.5, 0.0));
  float front = uWave * 32.0;
  float behind = smoothstep(front, front - 2.5, r);
  float band = exp(-pow((r - front) / 0.8, 2.0)) * step(0.001, uWave) * (1.0 - smoothstep(0.85, 1.0, uWave));
  float scan = 0.55 + 0.45 * sin(wp.y * 28.0 - uTime * 5.0);
  return lit * behind * uLit + vec3(0.22, 0.48, 1.0) * scan * band * 2.2;
}`;

export async function createAtrium(canvas: HTMLCanvasElement, mobile: boolean): Promise<Atrium | null> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  let pixelRatio = Math.min(devicePixelRatio || 1, mobile ? 1.25 : 1.5);
  renderer.setPixelRatio(pixelRatio);

  const texLoader = new THREE.TextureLoader();
  const [gltf, lmRoom, lmGlow, board, smoothTex, floorTex, boardN, smoothN, floorN, bake] = await Promise.all([
    new GLTFLoader().loadAsync(`${BASE}atrium.glb`),
    loadTexture(texLoader, `${BASE}lm-room${mobile ? "-1k" : ""}.webp`, false),
    loadTexture(texLoader, `${BASE}lm-glow${mobile ? "-1k" : ""}.webp`, false),
    loadTexture(texLoader, `${BASE}board.webp`, true),
    loadTexture(texLoader, `${BASE}smooth.webp`, true),
    loadTexture(texLoader, `${BASE}floor.webp`, true),
    loadTexture(texLoader, `${BASE}board-n.webp`, false),
    loadTexture(texLoader, `${BASE}smooth-n.webp`, false),
    loadTexture(texLoader, `${BASE}floor-n.webp`, false),
    fetchBake("/models/bird-bake.bin"),
  ]);
  for (const t of [lmRoom, lmGlow]) {
    t.flipY = false;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.needsUpdate = true;
  }
  const albedo: Record<string, THREE.Texture> = { board, smooth: smoothTex, floor: floorTex };
  const relief: Record<string, THREE.Texture> = { board: boardN, smooth: smoothN, floor: floorN };

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050506);
  scene.fog = new THREE.FogExp2(0x0a0a0b, 0.045);
  const camera = new THREE.PerspectiveCamera((2 * Math.atan(0.38) * 180) / Math.PI, 1, 0.1, 120);

  // Uniforms every room shader shares.
  const shared = {
    uTime: { value: 0 },
    uWave: { value: 0 },
    uLit: { value: 0 },
    uArm: { value: 0 },
    uGlow: { value: 0 },
  };

  const room = gltf.scene;
  const edgePositions: number[] = [];
  const plantMaterials = new Set<THREE.MeshStandardMaterial>();
  room.updateMatrixWorld(true);
  room.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    const name = (mesh.material as THREE.Material).name.replace(/\.\d+$/, "");
    let isPlant = false;
    for (let n: THREE.Object3D | null = mesh; n; n = n.parent) if (n.name.startsWith("inst_")) isPlant = true;
    if (isPlant) {
      // Plants past the cut would float in the open: gone with the wall.
      if (mesh.getWorldPosition(new THREE.Vector3()).z < BACK_CUT) { mesh.visible = false; return; }
      const pm = mesh.material as THREE.MeshStandardMaterial;
      // Leaf cut-outs resolve through MSAA instead of shimmering.
      pm.alphaToCoverage = !mobile;
      plantMaterials.add(pm);
      return;
    }
    // The pool's water: dark, its look comes from the reflection laid over it.
    if (mesh.name.startsWith("water")) {
      mesh.material = new THREE.MeshBasicMaterial({ color: 0x030405 });
      return;
    }
    if (name === "emit_led") {
      mesh.material = new THREE.ShaderMaterial({ vertexShader: ledVertex, fragmentShader: ledFragment, uniforms: { ...shared, uLed: { value: 4.5 } } });
      return;
    }
    const surface = SURFACES[name];
    const emit = EMITTERS[name];
    mesh.material = new THREE.ShaderMaterial({
      vertexShader: archVertex,
      fragmentShader: archFragment,
      uniforms: {
        ...shared,
        uAlbedo: { value: surface ? albedo[surface.tex] : board },
        uRelief: { value: surface ? relief[surface.tex] : boardN },
        uHasRelief: { value: surface ? 1 : 0 },
        uLmRoom: { value: lmRoom },
        uLmGlow: { value: lmGlow },
        uTint: { value: new THREE.Vector3(...(surface?.tint ?? [0.5, 0.5, 0.5])) },
        uEmit: { value: new THREE.Vector3(...(emit ?? [0, 0, 0])) },
        uKind: { value: emit ? 1 : name === "floor" ? 2 : 0 },
        uExposure: { value: 0.45 },
        uCut: { value: BACK_CUT },
      },
    });
    // Wireframe: the hard edges of the room, drawn outward from the chamber.
    if (mesh.name !== "water") {
      const edges = new THREE.EdgesGeometry(mesh.geometry, 30);
      const p = edges.attributes.position;
      const a = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        a.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld);
        edgePositions.push(a.x, a.y, a.z);
      }
      edges.dispose();
    }
  });
  scene.add(room);

  // Plants: their own textures, lit live (warm planter lights, the LED above,
  // the sphere's glow), revealed by the same hologram front.
  for (const m of plantMaterials) {
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, shared);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vRevealWp;")
        .replace("#include <fog_vertex>", "#include <fog_vertex>\nvRevealWp = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>\nvarying vec3 vRevealWp;\n${revealOnly}`)
        .replace("#include <fog_fragment>", "gl_FragColor.rgb = reveal(gl_FragColor.rgb, vRevealWp);\n#include <fog_fragment>");
    };
    m.needsUpdate = true;
  }
  scene.add(new THREE.HemisphereLight(0x2a3042, 0x0a0a0b, 0.22));
  const ledLight = new THREE.SpotLight(0xd4e0ff, 0, 14, 0.95, 0.7, 2);
  ledLight.position.set(0, 4.05, 0);
  ledLight.target.position.set(0, 0, 0);
  scene.add(ledLight, ledLight.target);
  for (const [x, z] of [[-4.4, -2.0], [4.4, -2.0], [-7.8, 4.8], [7.8, 4.8], [-9.5, -5.2]]) {
    // Planter lights in the site's lime.
    const l = new THREE.PointLight(0xb4f03c, 1.5, 4.0, 2);
    l.position.set(x, 0.9, z);
    scene.add(l);
  }
  const glowLight = new THREE.PointLight(0xc4d6ff, 0, 12, 2);
  glowLight.position.set(...CHAMBER_CENTRE);
  scene.add(glowLight);

  // Light in the air.
  const airMin = new THREE.Vector3(-12, 0, BACK_CUT);
  const airMax = new THREE.Vector3(12, 12.4, 11);
  const air = new THREE.Mesh(
    new THREE.BoxGeometry(airMax.x - airMin.x, airMax.y - airMin.y, airMax.z - airMin.z),
    new THREE.ShaderMaterial({
      vertexShader: airVertex, fragmentShader: airFragment,
      uniforms: { ...shared, uBoxMin: { value: airMin }, uBoxMax: { value: airMax } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide,
    }),
  );
  air.position.copy(airMin).add(airMax).multiplyScalar(0.5);
  air.frustumCulled = false;
  air.renderOrder = 2;
  scene.add(air);

  // The wet floor and pool reflect the room (skipped on phones).
  let mirror: Reflector | null = null;
  if (!mobile) {
    mirror = new Reflector(new THREE.PlaneGeometry(40, 40), {
      textureWidth: 1024, textureHeight: 1024, clipBias: 0.003, shader: mirrorShader,
    });
    mirror.rotation.x = -Math.PI / 2;
    mirror.position.y = 0.004;
    const mm = mirror.material as THREE.ShaderMaterial;
    Object.assign(mm.uniforms, shared);
    mm.transparent = true;
    mm.depthWrite = false;
    scene.add(mirror);
    // The reflection camera sits below the floor: seen from there the air
    // volume would add up over its whole height into a grey sheet.
    const reflect = mirror.onBeforeRender.bind(mirror);
    mirror.onBeforeRender = (...args) => {
      air.visible = false;
      reflect(...args);
      air.visible = true;
    };
  }

  // Wireframe: the room's edges plus the chamber's glass.
  const wireData: number[] = [];
  const pushEdge = (a: Vec3, b: Vec3, birth: number) => wireData.push(...a, ...b, 0, birth, ...a, ...b, 1, birth);
  for (let i = 0; i < edgePositions.length; i += 6) {
    const a: Vec3 = [edgePositions[i], edgePositions[i + 1], edgePositions[i + 2]];
    const b: Vec3 = [edgePositions[i + 3], edgePositions[i + 4], edgePositions[i + 5]];
    // The room's edges stop where its walls dissolve.
    if (a[2] < BACK_CUT && b[2] < BACK_CUT) continue;
    for (const [p, q] of [[a, b], [b, a]] as const) {
      if (p[2] < BACK_CUT) {
        const k = (BACK_CUT - q[2]) / (p[2] - q[2]);
        for (let j = 0; j < 3; j++) p[j] = q[j] + (p[j] - q[j]) * k;
      }
    }
    const r = Math.hypot((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 1.5, (a[2] + b[2]) / 2);
    const slab = [a, b].every((v) => Math.abs(v[0]) < 2.3 && Math.abs(v[2]) < 2.3 && v[1] > 4 && v[1] < 5.1);
    pushEdge(a, b, slab ? -1 : Math.min(1, r / 20));
  }
  for (const [a, b] of chamberEdges()) pushEdge(a, b, -1);
  const wireGeo = new THREE.BufferGeometry();
  const wireBuf = new THREE.InterleavedBuffer(new Float32Array(wireData), 8);
  wireGeo.setAttribute("position", new THREE.InterleavedBufferAttribute(wireBuf, 3, 0));
  wireGeo.setAttribute("aA", new THREE.InterleavedBufferAttribute(wireBuf, 3, 0));
  wireGeo.setAttribute("aB", new THREE.InterleavedBufferAttribute(wireBuf, 3, 3));
  wireGeo.setAttribute("aEnd", new THREE.InterleavedBufferAttribute(wireBuf, 1, 6));
  wireGeo.setAttribute("aBirth", new THREE.InterleavedBufferAttribute(wireBuf, 1, 7));
  const wireMat = new THREE.ShaderMaterial({
    vertexShader: wireVertex, fragmentShader: wireFragment,
    uniforms: { uGrow: { value: 0 }, uAlpha: { value: 0 }, uKeep: { value: 0.45 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const wire = new THREE.LineSegments(wireGeo, wireMat);
  wire.frustumCulled = false;
  wire.renderOrder = 3;
  scene.add(wire);

  // Falling code where the back wall was.
  const code = createCodeField(mobile, shared);
  scene.add(code.points);

  // Haze round the sphere and mist over the pool.
  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 7.5), new THREE.ShaderMaterial({ vertexShader: hazeVertex, fragmentShader: haloFragment, uniforms: { uGlow: shared.uGlow }, ...additive }));
  halo.position.set(...CHAMBER_CENTRE);
  halo.renderOrder = 1;
  const mist = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.ShaderMaterial({ vertexShader: hazeVertex, fragmentShader: mistFragment, uniforms: { ...shared }, ...additive, side: THREE.DoubleSide }));
  mist.rotation.x = -Math.PI / 2;
  mist.position.y = 0.35;
  mist.renderOrder = 1;
  scene.add(halo, mist);

  // Beads: the bird's grains, then the sphere.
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
      uDense: { value: 0 }, uTime: shared.uTime, uCopies: { value: copies },
      uRayD: { value: new THREE.Vector3(0, 0, -1) }, uRayOn: { value: 0 },
      uHitDir: { value: new THREE.Vector3(0, 0, 1) }, uHitAge: { value: -1 }, uPx: { value: 1000 },
    },
  });
  const beads = new THREE.Points(beadGeo, beadMat);
  beads.frustumCulled = false;
  beads.visible = false;
  scene.add(beads);

  // Post: bloom on the HDR frame, then ACES and sRGB.
  // Rendered with MSAA: without it every hard edge crawls as the camera
  // drifts with the cursor.
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: mobile ? 0 : 4 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.6, 1.0);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  composer.addPass(new ShaderPass(grainShader));

  let width = 0, height = 0;
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (w === width && h === height) return;
    width = w;
    height = h;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(pixelRatio);
    composer.setSize(w, h);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
  };

  let arm = 0, entered = -1, clock = 0, last = 0, frameId = 0, active = false, flapPhase = 0, hold = 0;
  let slow = 0, frameTime = 1 / 60;
  const ptr = { x: 0, y: 0, on: 0, sx: 0, sy: 0, son: 0 };
  let hitAge = -1;
  const lookAt = new THREE.Vector3(0, 2.55, 0);
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const tangent = new THREE.Vector3(), side = new THREE.Vector3(), upv = new THREE.Vector3(), pos = new THREE.Vector3();
  const worldUp = new THREE.Vector3(0, 1, 0);

  const placeCamera = () => {
    const distance = Math.max(11.5, (camera.aspect < 1 ? 2.9 : 2.4) / (0.38 * camera.aspect));
    camera.position.set(ptr.sx * 0.25, 2.0 + ptr.sy * 0.12, distance);
    camera.lookAt(lookAt);
  };

  // First the flight in along the path; afterwards the bird circles slowly
  // inside the chamber whenever the sphere pours back into it.
  const birdPose = (t: number, loop: number, amp: number) => {
    const s = mobile ? 0.42 : 0.58;
    if (loop < 0) {
      const k = 1 - Math.pow(1 - Math.min(1, t), 1.7);
      flightPath.getPoint(k, pos);
      if (k > 0.98) tangent.subVectors(PATH[3], PATH[2]).normalize();
      else flightPath.getTangent(k, tangent);
    } else {
      const a = loop * 0.45;
      // A slow lazy-eight across the chamber, seen mostly side-on.
      pos.set(Math.sin(a) * 0.7 * amp, 2.25 + Math.sin(loop * 1.2) * 0.12 * amp, Math.sin(2 * a) * 0.25 * amp);
      tangent.set(Math.cos(a) * 0.7, Math.cos(loop * 1.2) * 0.05, Math.cos(2 * a) * 0.5 * amp + 0.001).normalize();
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
    // Long frames step the resolution down, never below 0.75.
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

    const e = entered < 0 ? -1 : clock - entered;
    const lit = e < 0 ? 0 : smooth(e, 1.4, 4.2);
    const birdT = e - 3.2;
    // The form: 0 bird, 1 sphere. It forms once after the flight in, then
    // cycles: sphere 10 s, pours into the bird 3 s, bird 6 s, back 3 s.
    const FORMED = 5.7;
    const loop = birdT - FORMED;
    let form = Math.min(1, Math.max(0, (birdT - 2.3) / (FORMED - 2.3)));
    let amp = 0;
    if (loop > 0) {
      const c = loop % 22;
      form = c < 10 ? 1 : c < 13 ? 1 - smooth(c, 10, 13) : c < 19 ? 0 : smooth(c, 19, 22);
      amp = smooth(c, 11, 14) * (1 - smooth(c, 18, 21));
    }
    const glow = smooth(form, 0.3, 0.9) * smooth(birdT, 3.0, 5.0);
    shared.uTime.value = clock;
    shared.uWave.value = e < 0 ? 0 : Math.min(1, Math.max(0, (e - 1.1) / 3.0));
    shared.uLit.value = lit;
    shared.uArm.value = Math.max(arm, e < 0 ? 0 : 1 - lit);
    shared.uGlow.value = glow;
    glowLight.intensity = glow * 30;
    ledLight.intensity = 60 * lit;

    // Wing beat: steady on the way in, slower with long glides in the loop.
    const inLoop = loop > 0;
    const glide = inLoop ? Math.sin(loop * 0.9) > 0.55 : birdT > 1.3 && birdT < 2.2;
    flapPhase = (flapPhase + delta * (inLoop ? 1.5 : 2.3) * (glide ? 0.15 : 1)) % 1;
    hold = damp(hold, glide ? 1 : 0, 4, delta);
    const toHold = ((LEVEL_FRAME - flapPhase + 1.5) % 1) - 0.5;
    birdPose(Math.max(0, birdT) / 2.8, inLoop ? loop : -1, amp);
    if (hitAge >= 0) hitAge = hitAge > 3 ? -1 : hitAge + delta;

    beads.visible = birdT > 0;
    const u = beadMat.uniforms;
    u.uFlap.value = (flapPhase + toHold * hold + 1) % 1;
    u.uForm.value = form;
    u.uDense.value = inLoop ? 1 : 0;
    u.uRayOn.value = ptr.son * smooth(form, 0.8, 1);
    ndc.set(ptr.sx, ptr.sy);
    ray.setFromCamera(ndc, camera);
    u.uRayD.value.copy(ray.ray.direction);
    u.uHitAge.value = hitAge;
    u.uPx.value = (height * pixelRatio) / (2 * 0.38);
    code.uPx.value = u.uPx.value;
    beadGeo.setDrawRange(0, BIRD_SAMPLES * (form > 0 || inLoop ? copies : 1));

    wireMat.uniforms.uGrow.value = e < 0 ? 0 : smooth(e, 0, 1.8);
    wireMat.uniforms.uAlpha.value = e < 0 ? 0 : 1 - smooth(e, 3.4, 4.8);
    wireMat.uniforms.uKeep.value = e < 0 ? 0.45 + arm * 0.55 : 0.45 * (1 - smooth(e, 3.4, 4.8));
    if (mirror) {
      (mirror.material as THREE.ShaderMaterial).uniforms.uRipple.value = hitAge >= 0 ? Math.exp(-hitAge) : 0;
      mirror.visible = lit > 0.01;
    }
    halo.lookAt(camera.position);
    composer.render();
  };

  return {
    setArm(value) { arm = value; },
    enter(instant = false) {
      if (entered >= 0) return;
      entered = instant ? clock - 14 : clock;
    },
    pointer(x, y, on) { ptr.x = x; ptr.y = y; ptr.on = on ? 1 : 0; },
    click(x, y) {
      ndc.set(x, y);
      ray.setFromCamera(ndc, camera);
      const centre = new THREE.Vector3(...CHAMBER_CENTRE);
      const hit = ray.ray.intersectSphere(new THREE.Sphere(centre, SPHERE_RADIUS), new THREE.Vector3());
      if (!hit) return;
      beadMat.uniforms.uHitDir.value.copy(hit.sub(centre).normalize());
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
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((x) => x.dispose());
      });
      [lmRoom, lmGlow, board, smoothTex, floorTex, boardN, smoothN, floorN, birdTex].forEach((t) => t.dispose());
      target.dispose();
      code.dispose();
      mirror?.dispose();
      composer.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
