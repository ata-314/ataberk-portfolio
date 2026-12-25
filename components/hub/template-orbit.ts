import {
  DoubleSide, Group, Mesh, PerspectiveCamera, PlaneGeometry, Raycaster, Scene, ShaderMaterial,
  Texture, TextureLoader, Vector2, WebGLRenderer, MathUtils,
} from "three";

type Cover = { key: string; poster: string };
type Events = {
  ready: () => void;
  failed: () => void;
  select: (index: number) => void;
  open: (index: number) => void;
  mode: (globe: boolean) => void;
  playing: (active: boolean) => void;
  point: (index: number | null, x?: number, y?: number) => void;
};

// Each photograph belongs to an actual template. The two polar bands load
// only as the visitor opens the globe. The equator reuses the catalogue images.
const bands: [number, string[]][] = [
  [1, ["stoa/stoa-gallery", "soda/zest-2", "aera/aera-earth", "kord/fold-0", "sonora/jade", "vigil/vigil-body", "orbit/mir"]],
  [-1, ["soda/zesto-reef", "vigil/vigil-valley", "form/stone", "sonora/macro", "ares/ares-5", "stoa/stoa-arch", "kord/fold-2"]],
  [2, ["ares/ares-1", "form/sound", "kord/fold-4", "soda/zest-6"]],
  [-2, ["vigil/vigil-core", "soda/zesto-portrait", "orbit/oru", "aera/aera-eva"]],
];

const tau = Math.PI * 2;
const { clamp, lerp, smoothstep } = MathUtils;
const vertex = `
  varying vec2 vUv;
  varying float depth;
  void main() {
    vUv = uv;
    vec4 p = modelViewMatrix * vec4(position, 1.);
    depth = p.z + cameraPosition.z;
    gl_Position = projectionMatrix * p;
  }
`;
const fragment = `
  varying vec2 vUv;
  varying float depth;
  uniform sampler2D photo;
  uniform vec2 fit;
  uniform sampler2D cover;
  uniform float reveal;
  uniform float hover;
  uniform float appear;
  uniform float ratio;
  void main() {
    vec2 corner = abs(vUv - .5) * vec2(ratio, 1.) - vec2(.5 * ratio, .5) + .048;
    float d = length(max(corner, 0.)) + min(max(corner.x, corner.y), 0.) - .048;
    float aa = max(.0005, fwidth(d));
    if (d > 0.) discard;
    vec2 st = (vUv - .5) * fit * (1. - hover * .04) + .5;
    vec4 sampleColor = texture2D(photo, st);
    vec3 background = mix(vec3(.10,.12,.16), vec3(.35,.42,.49), 1.-length(vUv-.5)*1.45);
    vec3 col = mix(background, sampleColor.rgb, sampleColor.a);
    if (reveal < 1.) {
      vec2 fallbackUV = (vUv - .5) * vec2(min(1., ratio / 1.6), 1.) + .5;
      col = mix(texture2D(cover, fallbackUV).rgb, col, reveal);
    }
    float light = gl_FrontFacing ? .62 + .38 * smoothstep(.25, .9, depth)
                                 : .13 + .24 * smoothstep(-1., .4, depth);
    col *= light + .17 * hover;
    vec3 rim = mix(vec3(.55,.59,.62), vec3(.80,1.,.26), hover);
    col = mix(col, rim, (.2 + .75*hover) * smoothstep(-aa * (1.6 + hover*2.), 0., d));
    gl_FragColor = vec4(col * appear, 1.);
  }
`;

// Segment the surface in both directions. The same curved geometry is used
// for lighting, occlusion and picking, including the inside of the ring.
function tile(row: number, count: number) {
  const geometry = new PlaneGeometry(1, 1, 36, 20);
  const { position, uv } = geometry.attributes;
  const span = tau / count;
  const polar = Math.abs(row) === 2;
  const latitude = polar ? Math.sign(row) * 1.128 : row * .51;
  const ratio = Math.cos(latitude) * span / .51;
  for (let i = 0; i < position.count; i++) {
    const lon = (uv.getX(i) - .5) * (span - .036 / Math.cos(latitude));
    const lat = latitude + (uv.getY(i) - .5) * (polar ? .693 : .477);
    const radius = Math.cos(lat);
    position.setXYZ(i, Math.sin(lon) * radius, Math.sin(lat), Math.cos(lon) * radius);
  }
  const material = new ShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment, side: DoubleSide,
    uniforms: {
      cover: { value: null }, reveal: { value: row ? 0 : 1 },
      photo: { value: null }, fit: { value: new Vector2(1, 1) }, ratio: { value: ratio },
      hover: { value: 0 }, appear: { value: 0 },
    },
  });
  return new Mesh(geometry, material);
}

export function createOrbit(canvas: HTMLCanvasElement, root: HTMLElement, items: Cover[], events: Events) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const group = new Group();
  const camera = new PerspectiveCamera(40, 1, .1, 20);
  const ray = new Raycaster();
  const loader = new TextureLoader();
  const tiles: ReturnType<typeof tile>[] = [];
  const textures: Texture[] = [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const step = tau / items.length;
  scene.add(group);
  let width = 0, height = 0, diameter = 1, frame = 0, last = 0, visible = true;
  let disposed = false, ready = false, paused = false, expanded = false;
  let angle = 0, target = 0, tilt = 0, tiltTarget = 0, active = 0, morph = 0;
  let forced: boolean | null = null, globe = false, playing = !reduce.matches;
  let hover: ReturnType<typeof tile> | undefined;
  let drag: { x: number; y: number; start: number; pitch: number; lastX: number; time: number; speed: number } | null = null;
  let pendingTap: number | null = null;
  let idleUntil = performance.now() + 1800;

  function invalidate() {
    if (!frame && visible && !disposed && !paused) frame = requestAnimationFrame(draw);
  }
  function add(index: number, row: number, count: number, longitude: number, src: string) {
    const mesh = tile(row, count);
    mesh.rotation.y = longitude;
    mesh.userData = { index, row };
    mesh.visible = false;
    group.add(mesh);
    tiles.push(mesh);
    const texture = loader.load(src, (tex: Texture) => {
      if (disposed) return;
      const source = tex.image as HTMLImageElement;
      const { width: w, height: h } = source;
      // Small tiles never occupy the whole display. Keep their GPU allocations
      // bounded even when the original campaign photograph is very large.
      const limit = row ? 512 : (width && width < 700 ? 800 : 1280);
      if (Math.max(w, h) > limit) {
        const buffer = document.createElement("canvas");
        const scale = limit / Math.max(w, h);
        buffer.width = Math.round(w * scale);
        buffer.height = Math.round(h * scale);
        const ctx = buffer.getContext("2d");
        if (ctx) {
          ctx.drawImage(source, 0, 0, buffer.width, buffer.height);
          tex.image = buffer;
        }
      }
      const u = mesh.material.uniforms;
      const cover = w / h / u.ratio.value;
      u.fit.value.set(Math.min(1, 1 / cover), Math.min(1, cover));
      u.photo.value = tex;
      mesh.userData.loaded = true;
      if (!ready && row === 0 && index === 0) {
        ready = true;
        events.ready();
      }
      invalidate();
    }, undefined, () => {
      if (!disposed && !row) events.failed();
    });
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    textures.push(texture);
  }
  items.forEach((item, i) => add(i, 0, items.length, i * step, item.poster));
  function expand() {
    expanded = true;
    for (const [row, photos] of bands) {
      photos.forEach((entry, i) => {
        const [key, name] = entry.split("/");
        const index = items.findIndex((item) => item.key === key);
        if (index === -1) return;
        const dir = key === "sonora" ? "sonora/room" : "scenes";
        add(index, row, photos.length, (i + (row > 0 ? .39 : -.39)) * tau / photos.length, "/templates/" + dir + "/" + name + ".webp");
      });
    }
  }

  function draw(now: number) {
    frame = 0;
    if (!width || !height || disposed || !visible || paused) return;
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    const ease = reduce.matches ? 1 : 1 - Math.exp(-dt * 10);
    const running = playing && !drag && hover === undefined;
    if (running && now > idleUntil) target += dt * .105;
    angle = lerp(angle, target, drag ? 1 : ease);
    tilt = lerp(tilt, tiltTarget, ease);
    morph = lerp(morph, Number(globe), ease * (reduce.matches ? 1 : .72));
    if (Math.abs(morph - Number(globe)) < .001) morph = Number(globe);
    const compact = width < 700;
    const bandWidth = compact ? Math.min(width * 1.1, height * .765) : Math.min(width * .97, height * 1.34, 1800);
    const ballWidth = Math.min(width * .97, height - (compact ? 290 : 256));
    diameter = lerp(bandWidth, ballWidth, morph);
    const ringY = compact ? height * .568 : height * .492;
    const centreY = lerp(ringY, height * .526, morph);
    const distance = lerp(3.25, 4.65, morph);
    camera.position.z = distance;
    camera.aspect = width / height;
    camera.fov = 2 * Math.atan(height / (diameter * Math.sqrt(distance ** 2 - 1))) * 180 / Math.PI;
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[9] = 2 * centreY / height - 1;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    group.rotation.set(lerp(.212, .06, morph) + tilt, -angle, 0, "XYZ");
    let animating = false;
    for (const mesh of tiles) {
      const level = Math.abs(mesh.userData.row);
      const amount = level ? smoothstep(morph, level === 1 ? .15 : .47, level === 1 ? .76 : 1) : 1;
      // Already-loaded covers hold the curved surface together on slow
      // networks. Cross-fade each detail as soon as its photo is decoded.
      const u = mesh.material.uniforms;
      const cover = tiles[mesh.userData.index].material.uniforms.photo.value;
      mesh.visible = Boolean(cover) && amount > .001;
      if (!mesh.visible) continue;
      u.cover.value = cover;
      if (mesh.userData.loaded && u.reveal.value < 1) {
        u.reveal.value = reduce.matches ? 1 : Math.min(1, u.reveal.value + dt * 3.5);
        animating = true;
      }
      const light = Number(mesh === hover && !drag);
      u.hover.value = lerp(u.hover.value, light, ease);
      if (Math.abs(light - u.hover.value) > .002) animating = true;
      u.appear.value = amount;
      mesh.scale.setScalar(1 + .022 * u.hover.value - .25 * (1 - amount));
    }
    const index = MathUtils.euclideanModulo(Math.round(angle / step), items.length);
    if (index !== active) {
      active = index;
      events.select(index);
    }
    renderer.render(scene, camera);
    if (running || animating || morph !== Number(globe) || Math.abs(angle - target) > .0001 || Math.abs(tilt - tiltTarget) > .0001) {
      frame = requestAnimationFrame(draw);
    }
  }

  function setMode(value: boolean) {
    if (value === globe) return;
    globe = value;
    if (globe && !expanded) expand();
    tiltTarget = 0;
    leave();
    events.mode(value);
    invalidate();
  }
  function scroll() {
    if (forced !== null || reduce.matches) return;
    const rect = root.getBoundingClientRect();
    const progress = -rect.top / Math.max(1, rect.height - height);
    if (progress > .46 && rect.bottom > height * .65) setMode(true);
    else if (progress < .26) setMode(false);
  }
  const resize = new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, width < 700 ? 2 : 1.6));
    renderer.setSize(width, height, false);
    scroll();
    invalidate();
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { scroll(); invalidate(); }
  });
  observer.observe(canvas);
  const hit = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new Vector2(2 * (e.clientX - r.left) / width - 1, 1 - 2 * (e.clientY - r.top) / height), camera);
    return ray.intersectObjects(tiles.filter(t => t.visible), false)[0]?.object as ReturnType<typeof tile> | undefined;
  };
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    pendingTap = null;
    canvas.setPointerCapture(e.pointerId);
    events.point(null);
    drag = { x: e.clientX, y: e.clientY, start: angle, pitch: tilt, lastX: e.clientX, time: e.timeStamp, speed: 0 };
    target = angle;
    canvas.style.cursor = "grabbing";
    invalidate();
  }
  function move(e: PointerEvent) {
    if (!e.isPrimary) return;
    if (drag) {
      target = drag.start + (drag.x - e.clientX) * 2.7 / diameter;
      if (globe) tiltTarget = clamp(drag.pitch + (e.clientY - drag.y) * 2.5 / diameter, -1.05, .95);
      drag.speed = (drag.lastX - e.clientX) / Math.max(8, e.timeStamp - drag.time);
      drag.lastX = e.clientX;
      drag.time = e.timeStamp;
    } else if (e.pointerType !== "touch") {
      const next = hit(e);
      const bounds = canvas.getBoundingClientRect();
      events.point(next?.userData.index ?? null, e.clientX, e.clientY - bounds.top);
      if (next === hover) return;
      hover = next;
      canvas.style.cursor = hover ? "pointer" : "grab";
    }
    invalidate();
  }
  function leave() { hover = undefined; events.point(null); invalidate(); }
  function end(e: PointerEvent) {
    if (!drag || !e.isPrimary) return;
    const tap = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7 && e.type === "pointerup";
    const picked = tap && hit(e);
    const speed = e.timeStamp - drag.time < 90 && !reduce.matches ? drag.speed : 0;
    target = Math.round((target + clamp(speed * 240 / diameter, -.85, .85)) / step) * step;
    idleUntil = performance.now() + 4600;
    drag = null;
    canvas.style.cursor = "grab";
    leave();
    if (picked) {
      const at = picked.userData.index;
      target = (at + items.length * Math.round((target / step - at) / items.length)) * step;
      tiltTarget = 0;
      pendingTap = at;
    }
  }
  function play(on: boolean) {
    playing = on;
    if (on) idleUntil = 0;
    else target = angle;
    events.playing(on);
    invalidate();
  }
  function preference() { play(!reduce.matches); }
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  canvas.addEventListener("pointerdown", down, options);
  canvas.addEventListener("pointermove", move, options);
  canvas.addEventListener("pointerleave", leave, options);
  canvas.addEventListener("pointerup", end, options);
  canvas.addEventListener("pointercancel", end, options);
  // Opening the dialog on pointerup would let the touch-generated click
  // fall through to the newly mounted preview link on mobile.
  canvas.addEventListener("click", () => {
    if (pendingTap === null) return;
    const index = pendingTap;
    pendingTap = null;
    events.open(index);
  }, options);
  canvas.addEventListener("webglcontextlost", events.failed, options);
  reduce.addEventListener("change", preference, options);
  window.addEventListener("scroll", scroll, { ...options, passive: true });
  events.playing(playing);
  return {
    mode(value: boolean) { forced = value; setMode(value); },
    step(by: number) {
      target = (Math.round(target / step) + by) * step;
      tiltTarget = 0;
      idleUntil = performance.now() + 5000;
      leave();
    },
    play,
    pause(value: boolean) {
      paused = value;
      if (!paused) invalidate();
    },
    dispose() {
      disposed = true;
      listeners.abort();
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      for (const mesh of tiles) { mesh.geometry.dispose(); mesh.material.dispose(); }
      for (const texture of textures) texture.dispose();
      renderer.dispose();
    },
  };
}
