// Product viewer for the Blender models (built by model.py): image based lighting from a
// prefiltered studio panorama, diffuse light from nine spherical harmonics, ambient occlusion baked in
// Cycles, ACES tone mapping. The studio lives in view space, so highlights stay put while the model turns.
function studio(canvas, asset, o) {
  const gl = canvas.getContext("webgl2", {alpha:true, antialias:true, premultipliedAlpha:true, powerPreference:"high-performance"});
  if (!gl) return null;
  const {tilt=0, roll=0, azimuth=0, drift=0, fill=.92, fov=24, lift=0} = o || {};
  const rig = o?.rig;
  const meta = asset.meta, program = gl.createProgram();
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  compile(gl.VERTEX_SHADER, `#version 300 es
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec2 uv0;
    layout(location=3) in vec2 uv1;
    layout(location=4) in float slot;
    uniform mat3 R;
    uniform mat4 proj;
    uniform vec2 shift;
    uniform float dist;
    ${rig?.uniforms || ""}
    out vec3 vN, vP, mP;
    out vec2 vT, vL;
    flat out int vS;
    void main(){
      vN = R*normal; vP = R*position - vec3(0., 0., dist); mP = position;
      vT = uv0; vL = uv1; vS = int(slot + .5);
      ${rig?.vertex || ""}
      gl_Position = proj*vec4(vP, 1.);
      gl_Position.xy += shift*gl_Position.w;
    }`);
  compile(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float;
    in vec3 vN, vP, mP;
    in vec2 vT, vL;
    flat in int vS;
    uniform sampler2D label, aoMap, env, nrmMap;
    uniform mat3 R;
    ${rig?.uniforms || ""}
    uniform int detailed;
    uniform float wet;
    uniform vec4 matA[16], matB[16];
    uniform vec3 sh[9];
    uniform vec3 sunDir, sunCol;
    uniform float exposure;
    out vec4 color;
    vec3 level(vec3 d, int k){
      float u = atan(d.x, d.z)*.15915494 + .5, v = acos(clamp(d.y, -1., 1.))*.31830989;
      vec4 r = k == 0 ? vec4(0., 0., 512., 256.) : vec4(float((k - 1)%2)*256., 256. + float((k - 1)/2)*128., 256., 128.);
      vec2 px = clamp(r.xy + vec2(u, v)*r.zw, r.xy + .5, r.xy + r.zw - .5);
      return exp2(texture(env, px/vec2(512., 640.)).rgb*12. - 6.) - .015625;
    }
    vec3 radiance(vec3 d, float rough){
      float l = clamp(rough, 0., 1.)*6.;
      int k = int(min(floor(l), 5.));
      return mix(level(d, k), level(d, k + 1), l - float(k));
    }
    vec3 irradiance(vec3 n){
      return max(vec3(0.), sh[0]*.282095 + .488603*(sh[1]*n.y + sh[2]*n.z + sh[3]*n.x)
        + 1.092548*(sh[4]*n.x*n.y + sh[5]*n.y*n.z + sh[7]*n.x*n.z) + sh[6]*.315392*(3.*n.y*n.y - 1.) + sh[8]*.546274*(n.x*n.x - n.z*n.z));
    }
    vec2 envBRDF(float r, float nv){
      vec4 q = r*vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04);
      float a = min(q.x*q.x, exp2(-9.28*nv))*q.x + q.y;
      return vec2(-1.04, 1.04)*a + q.zw;
    }
    float hash(vec3 p){ p = fract(p*.3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x + p.y + p.z)); }
    float noise(vec3 x){
      vec3 i = floor(x), f = fract(x); f = f*f*(3. - 2.*f);
      return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
    }
    // condensation: one layer of beads on a cylinder, (dx, dy) inside the bead and 1 when hit
    vec3 beads(vec2 q, float scale, float density, float seed){
      vec2 g = q*scale, id = floor(g), f = fract(g) - .5;
      if (hash(vec3(id, seed)) > density) return vec3(0.);
      vec2 c = (vec2(hash(vec3(id, seed + 7.)), hash(vec3(id, seed + 13.))) - .5)*.45;
      float r = .14 + .24*hash(vec3(id, seed + 3.));
      vec2 d = (f - c)/r; d.y *= .8 + .35*hash(vec3(id, seed + 5.));
      return dot(d, d) < 1. ? vec3(d, 1.) : vec3(0.);
    }
    vec3 aces(vec3 x){ return clamp(x*(2.51*x + .03)/(x*(2.43*x + .59) + .14), 0., 1.); }
    void main(){
      vec4 A = matA[vS], B = matB[vS];
      vec3 base = A.rgb, emit = vec3(0.);
      vec4 dt = texture(aoMap, vL);
      float metal = A.a, rough = B.x, ao = dt.r, spec = 1.;
      float worn = detailed == 1 ? dt.g : 0., cav = detailed == 1 ? dt.b : 1.;
      int kind = int(B.y + .5);
      vec3 n = normalize(vN) * (gl_FrontFacing ? 1. : -1.), v = normalize(-vP);
      if (detailed == 1 && gl_FrontFacing) {        // edges rounded in the bake, so hard corners catch light
        vec3 m = texture(nrmMap, vL).xyz*2. - 1.;
        if (dot(m, m) > .25) { vec3 nb = normalize(${rig?.normal || "R*m"}); if (dot(nb, n) > .25) n = nb; }
      }
      vec3 F0 = vec3(.04);
      if (kind == 1) base = pow(texture(label, vT).rgb, vec3(2.2));
      else if (kind == 2) emit = pow(texture(label, vT).rgb, vec3(2.2))*1.5;
      else if (kind == 3) {                     // solar cells, six by ten on each panel
        vec2 c = fract(mP.xy/vec2(.0933, .1017) + .5);
        float gap = max(step(c.x, .045) + step(.955, c.x), step(c.y, .035) + step(.965, c.y));
        base = mix(vec3(.010, .017, .05) + .012*noise(mP*60.), vec3(.62), gap);
        metal = gap; rough = mix(.16, .4, gap);
      } else if (kind == 4) {                   // crinkled multi-layer insulation
        vec3 q = mP*42.;
        n = normalize(n + .22*(vec3(noise(q), noise(q + 17.), noise(q + 33.)) - .5));
        rough = rough - .08 + .16*noise(mP*90.);
        base *= .8 + .4*noise(mP*15.);
      } else if (kind == 7) {                   // optical solar reflector tiles
        vec2 c = fract(mP.xz/.078);
        float gap = max(step(c.x, .05), step(c.y, .05));
        rough = mix(.05, .5, gap); base *= 1. - .6*gap;
      } else if (kind == 6) emit = base*4.;
      if (detailed == 1 && kind != 2 && kind != 6) {
        // worn edges show the metal under paint or anodising, dirt settles in cavities
        float e = worn*B.z*smoothstep(.45, .8, noise(mP*38.) + .25*noise(mP*140.));
        base = mix(base, vec3(.62, .63, .65), e); metal = mix(metal, 1., e); rough = mix(rough, .3, e);
        base *= mix(.55, 1., cav); ao *= mix(.75, 1., cav);
        // machining and handling: fine roughness grain, smudges on glossy parts
        rough = clamp(rough + (noise(mP*60.)*.6 + noise(mP*190.)*.4 - .5)*.08, .02, 1.);
        rough += .1*smoothstep(.55, .85, noise(mP*5. + 3.))*(1. - smoothstep(.25, .5, rough));
      }
      ${rig?.surface || ""}
      if (kind == 1 && wet > 0.) {
        float a = atan(mP.x, mP.z);
        vec2 q = vec2(a*.6, mP.y);
        vec3 b = beads(q, 11., .42, 1.);
        if (b.z == 0.) b = beads(q, 26., .55, 2.);
        if (b.z == 0.) b = beads(q + 1.7, 52., .6, 3.);
        vec3 N0 = vec3(sin(a), 0., cos(a)), T = vec3(cos(a), 0., -sin(a));
        rough = mix(rough, .5, wet*.55); base *= mix(1., .9, wet);
        if (b.z > 0.) {
          float l = dot(b.xy, b.xy);
          n = normalize(R*normalize(N0*sqrt(1. - l) + (T*b.x + vec3(0., b.y, 0.))*.95*wet));
          rough = .03; base *= mix(1.05, .7, l*l); spec = 1.4;
        }
      }
      rough = max(rough, min(.35, length(fwidth(n))*.9));   // specular anti-aliasing
      float nv = max(dot(n, v), 1e-4);
      F0 = mix(F0, base, metal);
      if (kind == 5) F0 = mix(vec3(.09, .04, .14), vec3(.03, .12, .07), nv);   // anti-reflection coating
      vec3 diffuse = base*(1. - metal)*(irradiance(n)*ao + max(dot(n, sunDir), 0.)*sunCol*smoothstep(.15, .6, ao));
      vec2 ab = envBRDF(rough, nv);
      float so = clamp(pow(nv + ao, exp2(-16.*rough - 1.)) - 1. + ao, 0., 1.);
      vec3 specular = radiance(reflect(-v, n), rough)*(F0*ab.x + ab.y)*so*spec*(kind == 8 ? .08 : 1.);
      ${rig?.light || ""}
      vec3 c = aces((diffuse + specular)*exposure + emit);
      color = vec4(pow(c, vec3(1./2.2)), 1.);
    }`);
  gl.bindAttribLocation(program, 0, "position");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const loc = name => gl.getUniformLocation(program, name);
  // geometry: 'M2', counts, 18-byte vertices, u16 or u32 indices
  const bytes = Uint8Array.from(atob(asset.mesh), c => c.charCodeAt(0));
  const data = new DataView(bytes.buffer);
  const count = data.getUint32(2, true), indexCount = data.getUint32(6, true);
  const vertices = new Float32Array(count*11);
  for (let i = 0; i < count; i++) {
    const p = 10 + i*18, b = i*11;
    for (let j = 0; j < 3; j++) {
      vertices[b + j] = data.getInt16(p + j*2, true)/8000;
      vertices[b + 3 + j] = data.getInt8(p + 6 + j)/127;
    }
    vertices[b + 10] = data.getUint8(p + 9);
    for (let j = 0; j < 4; j++) vertices[b + 6 + j] = data.getUint16(p + 10 + j*2, true)/65535;
  }
  const start = 10 + count*18, wide = count > 65535;
  const indices = wide ? new Uint32Array(bytes.slice(start, start + indexCount*4).buffer) : new Uint16Array(bytes.slice(start, start + indexCount*2).buffer);
  gl.bindVertexArray(gl.createVertexArray());
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  [3, 3, 2, 2, 1].reduce((offset, size, i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, 44, offset*4);
    return offset + size;
  }, 0);
  // materials, light
  const A = new Float32Array(64), B = new Float32Array(64);
  meta.mats.forEach((m, i) => { A.set([...m.c, m.m], i*4); B.set([m.r, m.k, m.w || 0, 0], i*4); });
  gl.uniform4fv(loc("matA"), A);
  gl.uniform4fv(loc("matB"), B);
  gl.uniform3fv(loc("sh"), meta.sh);
  gl.uniform1f(loc("exposure"), meta.exposure);
  const sun = meta.sun || [[0, 1, 0], [0, 0, 0]], len = Math.hypot(...sun[0]);
  gl.uniform3fv(loc("sunDir"), sun[0].map(v => v/len));
  gl.uniform3fv(loc("sunCol"), sun[1]);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);
  function texture(unit, name, filter) {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(loc(name), unit);
    return t;
  }
  const labelTex = texture(0, "label", gl.LINEAR_MIPMAP_LINEAR), aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  const maps = [[texture(1, "aoMap", gl.LINEAR), asset.ao], [texture(2, "env", gl.LINEAR), asset.env]];
  if (asset.nrm) maps.push([texture(3, "nrmMap", gl.LINEAR), asset.nrm]);
  gl.uniform1i(loc("detailed"), asset.nrm ? 1 : 0);
  let pending = maps.length;
  const ready = new Promise(done => maps.forEach(([t, src], i) => {
    const im = new Image();
    im.onload = () => {
      gl.activeTexture(gl.TEXTURE1 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      if (!--pending) done();
    };
    im.src = src;
  }));
  ready.then(() => draw());
  const R = loc("R"), proj = loc("proj"), dist = loc("dist"), shift = loc("shift");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let phase = 0, yaw = azimuth, pitch = tilt, drag = null, visible = false, raf = 0, last = 0, spin = true;
  // Controlled mode: the page sets the pose (from scroll, say) and dragging adds an offset on top.
  let ctl = null, oy = 0, op = 0;
  function frame() {
    const w = canvas.width, h = canvas.height, aspect = w/h, z = ctl && ctl.zoom || 1;
    return {aspect, f: 1/Math.tan(fov*Math.PI/360), d: meta.radius/Math.sin(fov*Math.PI/360)/fill/Math.min(1, aspect)/z};
  }
  function rotation() {
    if (ctl) { yaw = (ctl.yaw ?? azimuth) + oy; pitch = (ctl.pitch ?? tilt) + op; }
    const r = ctl && ctl.roll != null ? ctl.roll : roll;
    const cr = Math.cos(r), sr = Math.sin(r);
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    // turn about y, then tip about x, then roll about z (column major)
    const Y = [cy, 0, sy, 0, 1, 0, -sy, 0, cy], X = [1, 0, 0, 0, cp, sp, 0, -sp, cp], Z = [cr, sr, 0, -sr, cr, 0, 0, 0, 1];
    const mul = (a, b) => [0, 1, 2].flatMap(c => [0, 1, 2].map(r => a[r]*b[c*3] + a[3 + r]*b[c*3 + 1] + a[6 + r]*b[c*3 + 2]));
    return mul(Z, mul(X, Y));
  }
  function draw() {
    const w = canvas.width, h = canvas.height, {aspect, f, d} = frame();
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix3fv(R, false, rotation());
    const near = Math.max(.05, d - 1.6*meta.radius), far = d + 1.6*meta.radius;
    gl.uniformMatrix4fv(proj, false, [f/aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near)/(near - far), -1, 0, 0, 2*far*near/(near - far), 0]);
    gl.uniform1f(dist, d);
    gl.uniform2f(shift, ctl && ctl.x || 0, lift + (ctl && ctl.y || 0));
    rig?.bind(gl, loc, ctl);
    gl.drawElements(gl.TRIANGLES, indexCount, wide ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, 0);
  }
  function size() {
    const dpr = Math.min(2, devicePixelRatio, 1800/Math.max(1, canvas.clientWidth, canvas.clientHeight));
    canvas.width = Math.max(1, Math.round(canvas.clientWidth*dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight*dpr));
    draw();
  }
  function tick(t) {
    if (t - last >= 16) {
      const dt = Math.min(50, t - last); last = t;
      if (drift) {
        phase += dt*.00052;
        yaw = azimuth + Math.sin(phase)*drift;
        pitch = tilt + Math.sin(phase*1.6)*.05;
      } else yaw += dt*.0002;
      draw();
    }
    raf = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(raf);
    if (visible && canvas.isConnected && !document.hidden && !drag && !reduce.matches && spin) raf = requestAnimationFrame(tick);
  }
  canvas.onpointerdown = e => {
    canvas.setPointerCapture(e.pointerId);
    canvas.focus({preventScroll:true});
    drag = ctl ? {x:e.clientX, y:e.clientY, yaw:oy, pitch:op} : {x:e.clientX, y:e.clientY, yaw, pitch};
    spin = false; sync();
  };
  canvas.onpointermove = e => {
    if (!drag) return;
    const a = drag.yaw - (e.clientX - drag.x)*.012, b = Math.max(-1.3, Math.min(1.3, drag.pitch + (e.clientY - drag.y)*.007));
    if (ctl) { oy = a; op = b; } else { yaw = a; pitch = b; }
    draw();
  };
  canvas.onlostpointercapture = () => { drag = null; sync(); };
  canvas.onkeydown = e => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].includes(e.key)) return;
    e.preventDefault(); e.stopPropagation(); spin = false; sync();
    if (e.key === "Home") { phase = 0; yaw = azimuth; pitch = tilt; oy = op = 0; }
    else if (ctl) {
      // Scroll-controlled poses use offsets, just like dragging.
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") oy += e.key === "ArrowLeft" ? .3 : -.3;
      else op += e.key === "ArrowUp" ? -.14 : .14;
    }
    else if (e.key === "ArrowLeft" || e.key === "ArrowRight") yaw += e.key === "ArrowLeft" ? .3 : -.3;
    else pitch += e.key === "ArrowUp" ? -.14 : .14;
    draw();
  };
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
  reduce.addEventListener("change", sync);
  canvas.addEventListener("webglcontextlost", () => { spin = false; sync(); canvas.dispatchEvent(new Event("fallback")); });
  // The page hands in the printed label or the monitor picture; variant is kept for the old signature.
  const render = (image, variant, reset = true) => {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, labelTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    if (reset) { phase = 0; yaw = azimuth; pitch = tilt; spin = true; }
    size(); sync();
  };
  // pose({yaw, pitch, roll, x, y, zoom}) takes over from the idle drift; x and y are in clip space.
  render.pose = o => { ctl = {...ctl, ...o}; spin = false; sync(); draw(); };
  render.release = () => { oy = op = 0; draw(); };
  // project([x, y, z]) gives the CSS pixel position of a model point, for labels drawn over the canvas.
  render.project = p => {
    const m = rotation(), {aspect, f, d} = frame();
    const v = [0, 1, 2].map(r => m[r]*p[0] + m[3 + r]*p[1] + m[6 + r]*p[2]);
    const z = v[2] - d, sx = ctl && ctl.x || 0, sy = lift + (ctl && ctl.y || 0);
    return [(f/aspect*v[0]/-z + sx + 1)/2*canvas.clientWidth, (1 - f*v[1]/-z - sy)/2*canvas.clientHeight, -z];
  };
  render.ready = ready;
  // wet(0..1): condensation beads on the printed label, for a can straight from the fridge
  render.wet = w => { gl.uniform1f(loc("wet"), w); draw(); };
  return render;
}
