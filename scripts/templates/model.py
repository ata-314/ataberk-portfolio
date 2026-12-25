"""Builds the template product models in Blender and bakes their ambient occlusion.

blender -b --factory-startup --python scripts/templates/model.py -- <out dir> <blend dir> [Zesto Forma Scout] [--samples N]

For each model it writes, into <out dir>:
  <Name>.bin       'M2', u32 vertex count, u32 index count; per vertex int16 position (/8000), int8 normal,
                   u8 material, u16 texture uv, u16 lightmap uv; then u16 (or u32) triangle indices
  <Name>.json      materials (linear colour, metal, roughness, kind), radius, exposure, diffuse light (SH9)
  <Name>-ao.webp   ambient occlusion baked in Cycles on the lightmap uv
  <Name>-env.webp  the studio panorama prefiltered for seven roughness levels, log encoded
and saves the editable scene as <blend dir>/<Name>.blend.
Modelled in Blender axes (Z up, the front faces -Y) and exported in web axes (Y up, the front faces +Z).
The studio is defined in view space, so its highlights stay put while the model turns.
"""
import bpy, bmesh, math, struct, sys, json, time
import numpy as np
from math import pi, sin, cos, radians
from mathutils import Vector, Matrix, noise
from pathlib import Path

argv = sys.argv[sys.argv.index("--") + 1:]
SAMPLES = int(argv[argv.index("--samples") + 1]) if "--samples" in argv else 128
args = [a for i, a in enumerate(argv) if not a.startswith("--") and not (i and argv[i - 1] == "--samples")]
OUT, BLEND = Path(args[0]), Path(args[1])
ONLY = args[2:] or ["Zesto", "Forma", "Scout"]
for p in (OUT, BLEND):
    p.mkdir(parents=True, exist_ok=True)
T0 = time.time()
def log(*a): print(f"[{time.time() - T0:6.1f}s]", *a, flush=True)

# ── scene, materials ─────────────────────────────────────────────────────
# kind: 0 plain, 1 printed label (texture), 2 screen (texture, emissive), 3 solar cells,
#       4 foil, 5 coated glass, 6 lamp, 7 mirror tiles, 8 hole (no reflections)
MATS = {}
def mat(name, rgb, metal, rough, kind=0, wear=0.0):
    """wear: how far worn edges show bare metal (0 none, 1 fully), read by the page shader."""
    m = bpy.data.materials.new(name)
    lin = [round((int(rgb[i:i + 2], 16) / 255) ** 2.2, 4) for i in (0, 2, 4)]
    MATS[m.name] = dict(name=name, c=lin, m=metal, r=rough, k=kind, w=wear)
    return m

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "METAL"
        prefs.get_devices()
        for d in prefs.devices: d.use = True
        sc.cycles.device = "GPU"
    except Exception as e:
        log("baking on the CPU:", e)
    sc.world = bpy.data.worlds.new("World")
    sc.world.light_settings.distance = 0.45

def link(ob):
    bpy.context.collection.objects.link(ob)
    return ob

def mesh_obj(name, verts, faces, mats, face_mat=None, uv=None, smooth=False):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.update()
    ob = link(bpy.data.objects.new(name, me))
    for m in (mats if isinstance(mats, (list, tuple)) else [mats]):
        me.materials.append(m)
    if face_mat:
        for f, i in zip(me.polygons, face_mat): f.material_index = i
    if uv:
        lay = me.uv_layers.new(name="tex")
        for lp in me.loops: lay.data[lp.index].uv = uv[lp.vertex_index]
    if smooth:
        for f in me.polygons: f.use_smooth = True
    return ob

def bevel(ob, w, seg=3, angle=40):
    b = ob.modifiers.new("Bevel", "BEVEL")
    b.width, b.segments, b.limit_method, b.angle_limit = w, seg, "ANGLE", radians(angle)
    return ob

def place(ob, loc=(0, 0, 0), rot=(0, 0, 0)):
    ob.location = loc
    ob.rotation_euler = [radians(a) for a in rot]
    return ob

CUBE = [(-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1), (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)]
CUBE_F = [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (3, 0, 4, 7), (1, 2, 6, 5)]
CUBE_K = ["-z", "+z", "-y", "+y", "-x", "+x"]

def block(c, s, rot=Matrix.Identity(3)):
    return [tuple(Vector(c) + rot @ Vector((x * s[0] / 2, y * s[1] / 2, z * s[2] / 2))) for x, y, z in CUBE], CUBE_F

def box(name, c, s, m, bev=0, seg=3, face_mats=None):
    """Box at c with size s. face_mats: {'-y': material, ...} for single faces."""
    v, f = block(c, s)
    extra = list((face_mats or {}).items())
    fm = [1 + [k for k, _ in extra].index(k) if face_mats and k in face_mats else 0 for k in CUBE_K]
    ob = mesh_obj(name, v, f, [m] + [x for _, x in extra], fm)
    if bev: bevel(ob, bev, seg)
    return ob

def axis_map(axis, x, y, h):
    # proper rotations (no mirroring), so the winding and the normals stay outward
    return {"z": (x, y, h), "y": (x, -h, y), "x": (h, x, y)}[axis]

def lathe(name, prof, m, n=64, uvband=None, mats=None, axis="z", center=(0, 0, 0), arc=None):
    """Revolves (r, h) points about an axis. Profiles run counter-clockwise in (r, h): out along the
    bottom, up the outside, in across the top. uvband=(h_top, h_bottom) maps a printed label;
    mats(r0, h0, r1, h1) picks the material index of each ring of faces."""
    verts, uvs, faces, fm = [], [], [], []
    a0, a1 = arc or (-pi, pi)
    cols = n + 1
    for r, h in prof:
        for k in range(cols):
            a = a0 + (a1 - a0) * k / n
            p = axis_map(axis, r * sin(a), -r * cos(a), h)
            verts.append(tuple(p[i] + center[i] for i in range(3)))
            uvs.append((k / n, (uvband[0] - h) / (uvband[0] - uvband[1]) if uvband else 0))
    for j in range(len(prof) - 1):
        idx = mats(*prof[j], *prof[j + 1]) if mats else 0
        for k in range(n):
            a, b = j * cols + k, j * cols + k + 1
            faces.append((a, b, b + cols, a + cols))
            fm.append(idx)
    ob = mesh_obj(name, verts, faces, m if isinstance(m, list) else [m], fm, uvs, smooth=True)
    bm = bmesh.new(); bm.from_mesh(ob.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)   # weld the seam and the poles; uvs stay split
    bmesh.ops.dissolve_degenerate(bm, dist=1e-7, edges=bm.edges)
    bm.to_mesh(ob.data); bm.free()
    return ob

def flip(prof):
    """The same profile pointing the other way along its axis."""
    return [(r, -h) for r, h in reversed(prof)]

def parts(name, items, m):
    V, F = [], []
    for v, f in items:
        F += [tuple(x + len(V) for x in face) for face in f]
        V += v
    return mesh_obj(name, V, F, m)

def teeth(name, n, r0, r1, h0, h1, m, fill=0.5, axis="z", center=(0, 0, 0)):
    """Gear teeth or grip ribs round an axis, narrower at the tip like a real tooth."""
    items = []
    for i in range(n):
        a = 2 * pi * (i + 0.5) / n
        v = []
        for x, y, z in CUBE:
            r = r0 if y < 0 else r1
            w = 2 * pi * r0 / n * fill * (1 if y < 0 else 0.6)
            px, py = r * sin(a) + x * w / 2 * cos(a), -r * cos(a) + x * w / 2 * sin(a)
            p = axis_map(axis, px, py, h0 if z < 0 else h1)
            v.append(tuple(p[i] + center[i] for i in range(3)))
        items.append((v, CUBE_F))
    ob = parts(name, items, m)
    bm = bmesh.new(); bm.from_mesh(ob.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(ob.data); bm.free()
    return ob

def text(name, body, size, m, depth=0.004, loc=(0, 0, 0), rot=(0, 0, 0)):
    cu = bpy.data.curves.new(name, "FONT")
    cu.body, cu.size, cu.extrude, cu.align_x, cu.align_y = body, size, depth, "CENTER", "CENTER"
    cu.resolution_u = 2
    ob = link(bpy.data.objects.new(name, cu))
    cu.materials.append(m)
    return place(ob, loc, rot)

def arc_text(name, body, size, r, centre, m, depth=0.0015, spacing=0.62):
    """Engraving round a lens front: letters stand on a circle facing -Y, reading clockwise."""
    step = size * spacing / r
    start = -step * (len(body) - 1) / 2
    for i, ch in enumerate(body):
        if ch == " ": continue
        a = start + i * step
        text(f"{name} {i}", ch, size, m, depth,
             (centre[0] + r * sin(a), centre[1], centre[2] + r * cos(a)), (90, math.degrees(a), 0))

def outline(name, loops, depth, m, loc=(0, 0, 0), rot=(0, 0, 0), bevel_depth=0.0):
    """Flat shape from polygons (the first is the outline, the rest are holes), extruded."""
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions, cu.fill_mode, cu.extrude = "2D", "BOTH", depth
    cu.bevel_depth, cu.bevel_resolution = bevel_depth, 2
    for pts in loops:
        sp = cu.splines.new("POLY")
        sp.points.add(len(pts) - 1)
        for p, (x, y) in zip(sp.points, pts): p.co = (x, y, 0, 1)
        sp.use_cyclic_u = True
    ob = link(bpy.data.objects.new(name, cu))
    cu.materials.append(m)
    return place(ob, loc, rot)

def tube(name, pts, r, m, closed=False):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions, cu.bevel_depth, cu.bevel_resolution, cu.use_fill_caps = "3D", r, 2, True
    sp = cu.splines.new("POLY")
    sp.points.add(len(pts) - 1)
    for p, q in zip(sp.points, pts): p.co = (*q, 1)
    sp.use_cyclic_u = closed
    ob = link(bpy.data.objects.new(name, cu))
    cu.materials.append(m)
    return ob

def rod(name, a, b, r, m, n=16):
    a, b = Vector(a), Vector(b)
    ob = lathe(name, [(0, 0), (r, 0), (r, (b - a).length), (0, (b - a).length)], m, n)
    ob.rotation_mode = "QUATERNION"
    ob.rotation_quaternion = Vector((0, 0, 1)).rotation_difference((b - a).normalized())
    ob.location = a
    return ob

def cutter(name, items):
    ob = parts(name, items, [])
    ob["cutter"] = 1
    return ob

def cut(ob, tool):
    mod = ob.modifiers.new("Cut", "BOOLEAN")
    mod.operation, mod.object = "DIFFERENCE", tool
    return mod

def smooth(pts, k=8):
    """Catmull-Rom points through the given ones, for cables."""
    P = [Vector(p) for p in pts]; P = [P[0]] + P + [P[-1]]; out = []
    for i in range(1, len(P) - 2):
        a, b, c, d = P[i - 1], P[i], P[i + 1], P[i + 2]
        for j in range(k):
            t = j / k
            out.append(tuple(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    return out + [tuple(P[-2])]

def screw(c, axis, sign, head, hole, r=0.026):
    """Socket head cap screw standing on a face: rounded head and a hexagonal socket."""
    hp = [(0, 0), (r, 0), (r * 1.02, r * 0.5), (r * 0.9, r * 0.75), (0, r * 0.78)]
    sk = [(0, r * 0.75), (r * 0.48, r * 0.75), (r * 0.48, r * 0.8), (0, r * 0.81)]
    if sign < 0: hp, sk = flip(hp), flip(sk)
    lathe("Screw", hp, head, 16, axis=axis, center=c)
    lathe("Socket", sk, hole, 6, axis=axis, center=c)

def shell(name, quads, thick, m):
    """Open box from quads, given thickness inwards (matte box hood)."""
    V, F = [], []
    for q in quads:
        F.append(tuple(range(len(V), len(V) + 4))); V += q
    ob = mesh_obj(name, V, F, m)
    bm = bmesh.new(); bm.from_mesh(ob.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bm.to_mesh(ob.data); bm.free()
    so = ob.modifiers.new("Wall", "SOLIDIFY")
    so.thickness, so.offset, so.use_even_offset = thick, -1, True
    bevel(ob, thick * 0.3, 2, 30)
    return ob

# ── finishing: one mesh, smooth groups, lightmap uv, AO bake, export ─────
def bake_to(me, img, **kw):
    for m in me.materials:
        nt = m.node_tree
        node = nt.nodes.get("Bake target") or nt.nodes.new("ShaderNodeTexImage")
        node.name, node.image = "Bake target", img
        nt.nodes.active = node
    bpy.ops.object.bake(uv_layer="lm", **kw)
    return np.array(img.pixels[:], dtype=np.float32).reshape(img.size[1], img.size[0], 4)[::-1, :, :3]

def bevel_normals(me, radius):
    """Routes a Bevel node into every material's normal, so a normal bake rounds the hard edges."""
    for m in me.materials:
        nt = m.node_tree
        bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if bsdf is None:
            bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
            out = next((n for n in nt.nodes if n.type == "OUTPUT_MATERIAL"), None) or nt.nodes.new("ShaderNodeOutputMaterial")
            nt.links.new(bsdf.outputs[0], out.inputs[0])
        for l in list(bsdf.inputs["Normal"].links): nt.links.remove(l)
        if radius:
            bv = nt.nodes.new("ShaderNodeBevel")
            bv.samples, bv.inputs["Radius"].default_value = 16, radius
            nt.links.new(bv.outputs["Normal"], bsdf.inputs["Normal"])

def blur(px, m, passes):
    """Masked [1 2 1] blur: removes grain without bleeding across uv islands."""
    a, w = px * m, m.copy()
    for _ in range(passes):
        for ax in (0, 1):
            a = (np.roll(a, 1, ax) + 2 * a + np.roll(a, -1, ax)) / 4
            w = (np.roll(w, 1, ax) + 2 * w + np.roll(w, -1, ax)) / 4
    return np.where(m > 0, a / np.maximum(w, 1e-6), px)

def finish(name, light, size, edge=0.012, anchors=None):
    """anchors: named points in Blender axes, exported in web axes for labels the page draws over the model."""
    order = list(MATS)
    sc = bpy.context.scene
    bpy.ops.object.select_all(action="DESELECT")
    keep = [o for o in sc.objects if not o.get("cutter")]
    for o in keep: o.select_set(True)
    bpy.context.view_layer.objects.active = keep[0]
    bpy.ops.object.convert(target="MESH")            # applies cuts and bevels, turns text and curves to mesh
    for o in [o for o in sc.objects if o.get("cutter")]:
        bpy.data.objects.remove(o)
    keep = [o for o in sc.objects if o.type == "MESH"]
    for o in keep:
        if "tex" not in o.data.uv_layers: o.data.uv_layers.new(name="tex")
        for l in [l for l in o.data.uv_layers if l.name != "tex"]: o.data.uv_layers.remove(l)
        if "joint" in o:  # rigid joint mask for articulated models without a printed label
            for loop in o.data.uv_layers["tex"].data: loop.uv = (o["joint"], 0)
        o.select_set(True)
    bpy.context.view_layer.objects.active = keep[0]
    bpy.ops.object.join()
    ob = bpy.context.view_layer.objects.active
    ob.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    me = ob.data
    first = next(m for m in me.materials if m)
    for i, m in enumerate(me.materials):          # boolean cuts leave empty slots behind
        if m is None: me.materials[i] = first
    # smooth groups: smooth everywhere, sharp above 38 degrees, face-area weighted normals
    bm = bmesh.new(); bm.from_mesh(me)
    for f in bm.faces: f.smooth = True
    for e in bm.edges:
        if len(e.link_faces) == 2 and e.calc_face_angle(0) > radians(38): e.smooth = False
    bm.to_mesh(me); bm.free()
    wn = ob.modifiers.new("Weighted", "WEIGHTED_NORMAL")
    wn.keep_sharp, wn.weight, wn.mode = True, 50, "FACE_AREA"
    bpy.ops.object.modifier_apply(modifier=wn.name)
    # lightmap uv
    lm = me.uv_layers.new(name="lm")
    me.uv_layers.active = lm
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=radians(55), island_margin=0.002, area_weight=0.0, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method="FRACTION", margin=0.003, shape_method="CONVEX")
    bpy.ops.object.mode_set(mode="OBJECT")
    log(name, len(me.vertices), "vertices", len(me.polygons), "faces, baking")
    # bakes, all on the lightmap uv: occlusion, short-range occlusion (cavities), and object-space normals
    # with and without rounded edges. Detail map: R occlusion, G worn edges, B cavity.
    img = bpy.data.images.new(name + "-bake", size, size, alpha=False, float_buffer=True)
    sc.cycles.samples = SAMPLES
    sc.render.bake.margin, sc.render.bake.margin_type = 6, "EXTEND"
    ao = bake_to(me, img, type="AO")
    m = (ao.sum(axis=2) > 0).astype(np.float32)[..., None]
    ao = blur(ao, m, 2)[..., :1]
    sc.world.light_settings.distance = edge * 4
    cav = blur(bake_to(me, img, type="AO"), m, 1)[..., :1]
    sc.world.light_settings.distance = 0.45
    sc.cycles.samples = 24
    bevel_normals(me, 0)
    flat = bake_to(me, img, type="NORMAL", normal_space="OBJECT") * 2 - 1
    bevel_normals(me, edge)
    round_ = bake_to(me, img, type="NORMAL", normal_space="OBJECT") * 2 - 1
    round_ /= np.maximum(np.linalg.norm(round_, axis=2, keepdims=True), 1e-6)
    dev = 1 - np.clip((flat * round_).sum(axis=2, keepdims=True), -1, 1)
    convex = np.clip((cav - 0.82) / 0.15, 0, 1)
    wear = blur(np.clip(dev * 14, 0, 1) * convex, m, 1)
    cavity = np.clip(cav * 1.1, 0, 1)
    detail = np.where(m > 0, np.concatenate([ao, wear, cavity], axis=2), np.array([1, 0, 1], np.float32))
    save(np.clip(detail, 0, 1), OUT / f"{name}-ao.webp", 82)
    web = round_[..., [0, 2, 1]] * np.array([1, 1, -1], np.float32)      # Blender axes to web axes
    web = np.where(m > 0, web, 0)
    save(np.clip(web * 0.5 + 0.5, 0, 1), OUT / f"{name}-nrm.webp", 92)
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND / f"{name}.blend"), compress=True)
    export(ob, name, light, order, anchors or {})

def save(arr, path, quality):
    """arr: H x W x 3, 0..1, top row first. quality 100 is lossless."""
    h, w = arr.shape[:2]
    im = bpy.data.images.new(path.name, w, h, alpha=False)
    im.colorspace_settings.name = "Non-Color"
    im.pixels.foreach_set(np.dstack([arr[::-1], np.ones((h, w))]).astype(np.float32).ravel())
    im.filepath_raw, im.file_format = str(path), "WEBP"
    im.save(quality=quality)
    bpy.data.images.remove(im)

def export(ob, name, light, order, anchors):
    me = ob.data
    me.calc_loop_triangles()
    co = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
    lo = np.zeros(len(me.loops), np.int32); me.loops.foreach_get("vertex_index", lo)
    nr = np.array([n.vector[:] for n in me.corner_normals], np.float32)
    def uvs(layer):
        u = np.zeros(len(me.loops) * 2, np.float32); me.uv_layers[layer].data.foreach_get("uv", u)
        return u.reshape(-1, 2)
    tri = np.zeros(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get("loops", tri)
    tmat = np.zeros(len(me.loop_triangles), np.int32); me.loop_triangles.foreach_get("material_index", tmat)
    slots = np.array([order.index(m.name) for m in me.materials])
    lmat = np.zeros(len(me.loops), np.int32); lmat[tri] = np.repeat(slots[tmat], 3)
    P = co[lo][:, [0, 2, 1]] * [1, 1, -1]
    N = nr[:, [0, 2, 1]] * [1, 1, -1]
    mid = (P.min(0) + P.max(0)) / 2
    P = P - mid
    radius = float(np.sqrt((P ** 2).sum(1)).max())
    assert np.abs(P).max() < 4.09, (name, np.abs(P).max())
    lm = uvs("lm"); lm[:, 1] = 1 - lm[:, 1]          # images are uploaded top row first
    q = np.zeros(len(P), dtype=[("p", "<i2", 3), ("n", "i1", 3), ("m", "u1"), ("a", "<u2", 2), ("b", "<u2", 2)])
    q["p"] = np.round(P * 8000)
    q["n"] = np.round(np.clip(N, -1, 1) * 127)
    q["m"] = lmat
    q["a"] = np.round(np.clip(uvs("tex"), 0, 1) * 65535)
    q["b"] = np.round(np.clip(lm, 0, 1) * 65535)
    uniq, inv = np.unique(q, return_inverse=True)
    idx = inv.reshape(-1)[tri]
    it = "<u2" if len(uniq) < 65536 else "<u4"
    (OUT / f"{name}.bin").write_bytes(b"M2" + struct.pack("<II", len(uniq), len(idx)) + uniq.tobytes() + idx.astype(it).tobytes())
    sh = studio(name, light)
    meta = dict(mats=[MATS[n] for n in order], radius=round(radius, 4), exposure=light.get("exposure", 1), sh=sh)
    if anchors:
        meta["anchors"] = {k: [round(float(v), 3) for v in np.array([p[0], p[2], -p[1]]) - mid] for k, p in anchors.items()}
    if "sun" in light: meta["sun"] = [list(light["sun"][0]), [v * 0.00138 for v in light["sun"][1]]]
    (OUT / f"{name}.json").write_text(json.dumps(meta, separators=(",", ":")))
    log(name, len(uniq), "vertices", len(idx) // 3, "triangles", (OUT / f"{name}.bin").stat().st_size // 1024, "KB")

# ── studio panorama in view space: +x right, +y up, +z towards the viewer ─
def directions(w, h):
    u = (np.arange(w) + 0.5) / w
    v = (np.arange(h) + 0.5) / h
    P, T = np.meshgrid((u - 0.5) * 2 * pi, v * pi)   # u = 0.5 looks towards +z
    return np.stack([np.sin(T) * np.sin(P), np.cos(T), np.sin(T) * np.cos(P)], -1).astype(np.float32), np.sin(T)

def softbox(d, centre, w, h, power, rgb, feather=0.15):
    c = np.array(centre, np.float32); c /= np.linalg.norm(c)
    right = np.cross([0, 1, 0], c)
    right = right / np.linalg.norm(right) if np.linalg.norm(right) > 1e-4 else np.array([1, 0, 0], np.float32)
    up = np.cross(c, right)
    dc = (d * c).sum(-1)
    x = (d * right).sum(-1) / np.maximum(dc, 1e-3)
    y = (d * up).sum(-1) / np.maximum(dc, 1e-3)
    tx, ty = math.tan(radians(w / 2)), math.tan(radians(h / 2))
    edge = lambda t, half: np.clip((half - np.abs(t)) / (half * feather), 0, 1)
    m = edge(x, tx) * edge(y, ty) * (dc > 0)
    m = m * (0.7 + 0.3 * np.exp(-(x / tx) ** 2 - (y / ty) ** 2))  # hot centre, like a diffusion panel
    return m[..., None] * np.array(rgb, np.float32) * power

def prefilter(src, n_exp, ow, oh):
    sh_, sw_ = src.shape[:2]
    sd, s_sin = directions(sw_, sh_)
    sdir = sd.reshape(-1, 3)
    swt = (s_sin.reshape(-1) * (2 * pi / sw_) * (pi / sh_)).astype(np.float32)
    srad = src.reshape(-1, 3)
    od, _ = directions(ow, oh)
    odir = od.reshape(-1, 3)
    out = np.zeros((len(odir), 3), np.float32)
    for i in range(0, len(odir), 512):
        c = np.clip(odir[i:i + 512] @ sdir.T, 0, 1) ** n_exp * swt
        out[i:i + 512] = (c @ srad) / np.maximum(c.sum(1, keepdims=True), 1e-12)
    return out.reshape(oh, ow, 3)

def studio(name, light):
    W, H = 1024, 512
    d, _ = directions(W, H)
    y = d[..., 1:2]
    img = np.array(light["back"], np.float32) * (0.35 + 0.65 * np.clip(y * 0.9 + 0.5, 0, 1)) \
        + np.array(light["floor"], np.float32) * np.clip(-y * 3, 0, 1)
    for b in light["boxes"]:
        img = img + softbox(d, *b)
    plain = img.astype(np.float32)                     # diffuse light comes from the studio without the sun
    if "sun" in light:
        s = np.array(light["sun"][0], np.float32); s /= np.linalg.norm(s)
        img = img + np.clip(((d * s).sum(-1) - cos(radians(1.2))) / 0.0001, 0, 1)[..., None] * np.array(light["sun"][1], np.float32)
    img = img.astype(np.float32)
    s256 = img.reshape(128, 4, 256, 4, 3).mean((1, 3))
    s128 = s256.reshape(64, 2, 128, 2, 3).mean((1, 3))
    levels = [img[::2, ::2]]
    for k in range(1, 7):
        a = (k / 6) ** 2
        levels.append(prefilter(s256 if k < 3 else s128, 2 / (a * a) - 2, 256, 128))
    atlas = np.zeros((640, 512, 3), np.float32)
    atlas[:256] = levels[0]
    for k in range(1, 7):
        col, row = (k - 1) % 2, (k - 1) // 2
        atlas[256 + row * 128: 384 + row * 128, col * 256: col * 256 + 256] = levels[k]
    save(np.clip((np.log2(np.maximum(atlas, 0) + 1 / 64) + 6) / 12, 0, 1), OUT / f"{name}-env.webp", 100)
    # nine spherical harmonics of the irradiance, already divided by pi
    sd, s_sin = directions(128, 64)
    sdir = sd.reshape(-1, 3); swt = s_sin.reshape(-1) * (2 * pi / 128) * (pi / 64)
    x, yy, z = sdir[:, 0], sdir[:, 1], sdir[:, 2]
    basis = np.stack([0.282095 * np.ones_like(x), 0.488603 * yy, 0.488603 * z, 0.488603 * x, 1.092548 * x * yy,
                      1.092548 * yy * z, 0.315392 * (3 * yy * yy - 1), 1.092548 * x * z, 0.546274 * (x * x - z * z)], 1)
    coef = (basis * swt[:, None]).T @ plain.reshape(64, 8, 128, 8, 3).mean((1, 3)).reshape(-1, 3)
    band = np.array([pi, 2 * pi / 3, 2 * pi / 3, 2 * pi / 3, pi / 4, pi / 4, pi / 4, pi / 4, pi / 4])[:, None]
    return [round(float(v), 5) for v in (coef * band / pi).ravel()]

# ── the drinks can ───────────────────────────────────────────────────────
def zesto():
    reset()
    alu = mat("Aluminium", "c9ccd1", 1.0, 0.22)
    ink = mat("Print", "ffffff", 0.17, 0.245, 1)
    lid = mat("Lid", "bfc3c8", 1.0, 0.3)
    TOP, BOT = 1.16, -1.30
    prof = [(0, -1.36), (0.2, -1.372), (0.36, -1.403), (0.44, -1.452), (0.466, -1.489), (0.484, -1.503), (0.503, -1.506),
            (0.523, -1.5), (0.545, -1.482), (0.566, -1.447), (0.584, -1.4), (0.595, -1.35), (0.6, -1.31)]
    prof += [(0.6, BOT + (TOP - BOT) * i / 12) for i in range(13)]
    prof += [(0.599, 1.2), (0.594, 1.245), (0.584, 1.29), (0.57, 1.333), (0.556, 1.372), (0.545, 1.405), (0.538, 1.433),
             (0.536, 1.455), (0.54, 1.47), (0.548, 1.483), (0.555, 1.498), (0.556, 1.513), (0.55, 1.527), (0.539, 1.535),
             (0.527, 1.532), (0.519, 1.519), (0.514, 1.497), (0.508, 1.474), (0.497, 1.458), (0.483, 1.453), (0.473, 1.458),
             (0.467, 1.469), (0.45, 1.474), (0.3, 1.474), (0, 1.472)]
    def which(r0, h0, r1, h1):
        if min(r0, r1) >= 0.599 and min(h0, h1) >= BOT - 1e-6 and max(h0, h1) <= TOP + 1e-6: return 1
        return 2 if min(h0, h1) > 1.44 and max(r0, r1) < 0.52 else 0
    lathe("Can", prof, [alu, ink, lid], 144, uvband=(TOP, BOT), mats=which)
    # stamped lid: panel bead, opening score, rivet, stay-on tab with a finger hole
    tube("Panel bead", [(0.43 * cos(a), 0.43 * sin(a), 1.474) for a in np.linspace(0, 2 * pi, 97)[:-1]], 0.007, lid, True)
    tube("Score", [(0.16 * sin(a), -0.29 - 0.135 * cos(a) * (1.1 if cos(a) > 0 else 0.85), 1.474)
                   for a in np.linspace(0, 2 * pi, 65)[:-1]], 0.0045, lid, True)
    tube("Score bead", [(0.2 * sin(a), -0.28 - 0.18 * cos(a), 1.474) for a in np.linspace(-1.9, 1.9, 40)], 0.006, lid)
    lathe("Rivet", [(0, 1.47), (0.056, 1.47), (0.054, 1.478), (0.046, 1.488), (0.03, 1.495), (0, 1.497)], lid, 32, center=(0, -0.05, 0))
    def rrect(x0, y0, x1, y1, r, n=10):
        pts = []
        for cx, cy, a0 in [(x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180), (x1 - r, y0 + r, 270)]:
            pts += [(cx + r * cos(radians(a0 + 90 * i / n)), cy + r * sin(radians(a0 + 90 * i / n))) for i in range(n + 1)]
        return pts
    outer = rrect(-0.15, -0.19, 0.15, 0.36, 0.13, 12)
    hole = [(0.088 * cos(a), 0.215 + 0.078 * sin(a)) for a in np.linspace(2 * pi, 0, 40, endpoint=False)]
    outline("Tab", [outer, hole], 0.007, alu, loc=(0, 0, 1.505), rot=(-3, 0, 0), bevel_depth=0.004)
    # Sunlit aluminium: warm key, long cool sea reflections and a dark negative fill.
    finish("Zesto", dict(back=[0.045, 0.064, 0.094], floor=[0.027, 0.105, 0.18], exposure=1.05,
                         boxes=[((-0.45, 0.61, 0.7), 46, 34, 3.4, (1, 0.91, 0.78)),
                                ((-0.76, 0.06, 0.64), 8, 115, 5.6, (1, 0.94, 0.85), 0.5),
                                ((0.93, 0.05, 0.36), 16, 112, 1.5, (0.7, 0.84, 1), 0.55),
                                ((-0.9, 0.1, -0.45), 12, 90, 4.0, (1, .96, .94), 0.4),
                                ((0.67, 0.1, -0.7), 8, 90, 3.1, (0.8, 0.94, 1), 0.3),
                                ((0, 1, 0.1), 65, 70, 2.4, (0.89, .95, 1))]), 1024, 0.004)

# ── the cinema camera ────────────────────────────────────────────────────
def forma():
    reset()
    ano = mat("Anodised", "1c1d21", 0.0, 0.34, wear=0.35)
    ano2 = mat("Anodised dark", "111215", 0.0, 0.42, wear=0.25)
    grey = mat("Cerakote", "45484e", 0.0, 0.5, wear=0.25)
    hood = mat("Matte box", "17181b", 0.0, 0.62, wear=0.2)
    bolt = mat("Screw", "2b2c30", 1.0, 0.32)
    rubber = mat("Rubber", "18181a", 0.0, 0.78)
    steel = mat("Steel", "b8bcc2", 1.0, 0.18)
    alu = mat("Bead blast", "8d9196", 1.0, 0.45)
    paint = mat("Engraving", "f2f0ea", 0.0, 0.5)
    red = mat("Red", "e5281a", 0.0, 0.35)
    lamp = mat("Tally", "ff3010", 0.0, 0.3, 6)
    glass = mat("Coated glass", "050608", 0.0, 0.04, 5)
    screen = mat("Screen", "000000", 0.0, 0.08, 2)
    hole = mat("Hole", "050505", 0.0, 0.9, 8)
    lime = mat("Lime", "c0fa2e", 0.0, 0.4)
    # body: chassis with machined vents, sensor block, rear plate
    body = box("Chassis", (0, 0, 0), (1.3, 1.25, 1.15), ano)
    cut(body, cutter("Vents", [block((0.66, 0.08 + j * 0.075, 0.02), (0.1, 0.036, 0.4)) for j in range(6)]
                     + [block((-0.66, 0.06 + j * 0.075, 0.0), (0.1, 0.036, 0.62)) for j in range(6)]
                     + [block((-0.65, 0, -0.42), (0.03, 1.4, 0.012)), block((0.65, 0.2, -0.5), (0.03, 1.0, 0.012))]
                     + [block((0, y, 0.575), (1.4, 0.012, 0.03)) for y in (-0.33, 0.47)]))
    bevel(body, 0.045, 4, 35)
    box("Sensor block", (0, -0.69, -0.03), (1.18, 0.14, 1.06), grey, 0.035, 3)
    box("Rear plate", (0, 0.66, 0), (1.18, 0.08, 1.08), grey, 0.025, 2)
    # PL mount and its locking ring
    Y0, AX = -0.76, -0.05
    M = (0, Y0, AX)
    lathe("PL mount", [(0.36, 0), (0.47, 0), (0.47, 0.06), (0.42, 0.06), (0.42, 0.1), (0.36, 0.1)], steel, 64, axis="y", center=M)
    teeth("Lock ears", 4, 0.46, 0.56, 0.015, 0.075, steel, 0.12, axis="y", center=M)
    teeth("Lock knurl", 90, 0.465, 0.48, 0.0, 0.06, steel, 0.5, axis="y", center=M)
    # cine prime along -Y
    L = Y0 - 0.1
    C = (0, L, AX)
    lathe("Lens rear", [(0.3, 0), (0.41, 0), (0.41, 0.07), (0.44, 0.07), (0.44, 0.15)], ano, 72, axis="y", center=C)
    lathe("Iris ring", [(0.44, 0.15), (0.47, 0.15), (0.47, 0.31), (0.44, 0.31)], ano2, 72, axis="y", center=C)
    teeth("Iris gear", 80, 0.47, 0.5, 0.155, 0.21, ano2, 0.5, axis="y", center=C)
    lathe("Mid barrel", [(0.44, 0.31), (0.45, 0.33), (0.45, 0.41), (0.43, 0.42)], ano, 72, axis="y", center=C)
    lathe("Focus ring", [(0.43, 0.42), (0.5, 0.43), (0.5, 0.74), (0.46, 0.75)], ano2, 96, axis="y", center=C)
    teeth("Focus gear", 110, 0.5, 0.535, 0.44, 0.51, ano2, 0.5, axis="y", center=C)
    teeth("Focus grip", 72, 0.5, 0.515, 0.64, 0.735, rubber, 0.45, axis="y", center=C)
    lathe("Front barrel", [(0.46, 0.75), (0.47, 0.77), (0.47, 0.98), (0.52, 1.0), (0.555, 1.04), (0.555, 1.12), (0.53, 1.13),
                           (0.47, 1.13), (0.46, 1.1), (0.42, 1.08), (0.4, 1.06)], ano, 96, axis="y", center=C)
    lathe("Front element", [(0.4, 1.06), (0.33, 1.075), (0.2, 1.087), (0, 1.09)], glass, 64, axis="y", center=C)
    lathe("Inner element", [(0.3, 0.96), (0.15, 0.975), (0, 0.98)], glass, 48, axis="y", center=C)
    # engraved markings: focus scale ticks, witness line, the legend round the front
    for j, a in enumerate(np.linspace(-44, 44, 23)):
        s, c = sin(radians(a)), cos(radians(a))
        box(f"Tick {j}", (0.503 * s, L - 0.575, AX + 0.503 * c), (0.006, 0.05 if j % 2 == 0 else 0.025, 0.006), paint)
    box("Witness", (0, L - 0.29, AX + 0.452), (0.008, 0.25, 0.006), paint)
    arc_text("Legend", "FORMA CINE PRIME  35 mm  T1.5", 0.036, 0.497, (0, L - 1.131, AX), paint)
    # top handle with cheese holes and a rubber grip
    for y in (-0.42, 0.3):
        box("Handle foot", (0, y, 0.64), (0.24, 0.2, 0.14), ano, 0.03, 3)
    bar = box("Handle bar", (0, -0.06, 0.79), (0.3, 1.05, 0.16), ano)
    cut(bar, cutter("Cheese", [block((0, -0.5 + j * 0.11, 0.79), (0.4, 0.045, 0.045)) for j in range(10)]))
    bevel(bar, 0.05, 4)
    for j in range(9):
        box(f"Grip rib {j}", (0, -0.28 + j * 0.05, 0.875), (0.27, 0.022, 0.03), rubber, 0.008, 2)
    # 5" monitor on the camera-left side, on an arm, with a short hood
    box("Monitor arm", (0.7, -0.24, 0.18), (0.14, 0.09, 0.09), ano, 0.02, 2)
    lathe("Ball joint", [(0, 0.0), (0.05, 0.01), (0.07, 0.05), (0.05, 0.09), (0, 0.1)], steel, 24, center=(0.79, -0.24, 0.13))
    box("Monitor", (0.89, -0.22, 0.17), (0.11, 0.72, 0.47), ano2, 0.03, 3)
    mesh_obj("Screen", [(0.948, -0.535, -0.02), (0.948, 0.095, -0.02), (0.948, 0.095, 0.365), (0.948, -0.535, 0.365)],
             [(0, 1, 2, 3)], screen, uv=[(0, 1), (1, 1), (1, 0), (0, 0)])
    box("Hood", (0.99, -0.22, 0.415), (0.17, 0.74, 0.018), rubber, 0.006, 2)
    for j in range(4):
        lathe(f"Monitor key {j}", [(0, 0), (0.022, 0), (0.026, 0.01), (0.022, 0.02), (0, 0.022)], grey, 20,
              axis="x", center=(0.945, -0.5 + j * 0.09, -0.045))
    # camera-left controls and connectors
    for j in range(5):
        lathe(f"Key {j}", [(0, 0), (0.04, 0), (0.045, 0.015), (0.04, 0.035), (0, 0.037)], rubber, 24,
              axis="x", center=(0.65, -0.02 + j * 0.095, -0.36))
    lathe("Record ring", [(0, 0), (0.075, 0), (0.08, 0.02), (0.06, 0.03), (0, 0.03)], steel, 32, axis="x", center=(0.65, -0.27, -0.36))
    lathe("Record", [(0, 0.03), (0.055, 0.03), (0.055, 0.045), (0, 0.05)], red, 32, axis="x", center=(0.65, -0.27, -0.36))
    lathe("Tally", [(0, 0), (0.035, 0), (0.035, 0.02), (0, 0.024)], lamp, 20, axis="y", center=(0.42, -0.76, 0.44))
    for j in range(2):
        cz = -0.3 - j * 0.14
        lathe(f"BNC {j}", [(0, 0), (0.05, 0), (0.05, 0.05), (0.035, 0.06), (0.035, 0.11), (0.02, 0.11), (0.02, 0.06), (0, 0.06)],
              steel, 24, axis="x", center=(0.65, 0.5, cz))
        lathe(f"BNC socket {j}", [(0, 0.1), (0.019, 0.1), (0.019, 0.106), (0, 0.106)], hole, 16, axis="x", center=(0.65, 0.5, cz))
    text("Logo", "FORMA", 0.12, paint, 0.006, (0.65, 0.38, 0.43), (90, 0, 90))
    text("Model", "CINE 8K", 0.045, alu, 0.004, (0.65, 0.38, 0.33), (90, 0, 90))
    box("Lime tag", (0.651, 0.1, 0.43), (0.012, 0.045, 0.045), lime)
    # battery plate and V-mount battery
    box("Battery plate", (0, 0.74, -0.02), (1.1, 0.08, 1.02), ano, 0.02, 2)
    box("Battery", (0, 0.97, -0.06), (0.96, 0.38, 0.86), rubber, 0.07, 4)
    for s in (-1, 1):
        for j in range(7):
            box(f"Battery rib {s} {j}", (s * 0.485, 0.86 + j * 0.035, -0.06), (0.02, 0.014, 0.6), rubber, 0.005, 2)
    for j in range(4):
        box(f"Charge {j}", (0.25 + j * 0.06, 1.162, 0.22), (0.035, 0.01, 0.02), lamp if j < 3 else hole, 0.003, 1)
    text("Battery mark", "98Wh", 0.07, paint, 0.003, (-0.2, 1.161, 0.22), (90, 0, 180))
    # baseplate, 15 mm rods, lens support and follow focus
    box("Baseplate", (0, -0.05, -0.65), (1.05, 1.35, 0.14), ano, 0.025, 3)
    box("Dovetail", (0, -0.05, -0.75), (0.85, 1.55, 0.07), alu, 0.015, 2)
    for x in (-0.3, 0.3):
        rod("Rod", (x, 0.55, -0.83), (x, -2.05, -0.83), 0.075, steel, 24)
        lathe("Rod cap", [(0, 0), (0.06, 0), (0.07, 0.01), (0.07, 0.04), (0, 0.045)], rubber, 20, axis="y", center=(x, -2.05, -0.83))
    box("Rod clamp", (0, -0.5, -0.83), (0.85, 0.18, 0.22), ano, 0.03, 3)
    box("Support rail", (0, L - 0.86, -0.83), (0.85, 0.12, 0.2), ano, 0.03, 3)
    lathe("Support cradle", [(0.56, -0.05), (0.6, -0.05), (0.6, 0.05), (0.56, 0.05)], ano, 24, axis="y",
          center=(0, L - 0.86, AX), arc=(-0.28 * pi, 0.28 * pi))
    box("Support post", (0, L - 0.86, -0.69), (0.09, 0.09, 0.17), steel, 0.02, 2)
    fy = L - 0.475
    g = (0.61 * cos(radians(-50)), fy, AX + 0.61 * sin(radians(-50)))
    box("FF clamp", (0.3, fy + 0.1, -0.83), (0.24, 0.14, 0.24), ano, 0.03, 3)
    box("FF body", (0.47, fy + 0.1, -0.62), (0.2, 0.12, 0.42), ano, 0.03, 3)
    lathe("FF hub", [(0, -0.05), (0.07, -0.05), (0.07, 0.11), (0, 0.11)], ano2, 32, axis="y", center=g)
    teeth("FF gear", 24, 0.07, 0.095, -0.035, 0.035, ano2, 0.5, axis="y", center=g)
    lathe("FF knob", [(0, 0), (0.15, 0), (0.16, 0.02), (0.16, 0.07), (0.14, 0.09), (0, 0.09)], rubber, 48, axis="x", center=(0.57, fy + 0.1, -0.62))
    teeth("FF knob grip", 36, 0.155, 0.168, 0.02, 0.075, rubber, 0.4, axis="x", center=(0.57, fy + 0.1, -0.62))
    lathe("FF disc", [(0, 0.09), (0.12, 0.09), (0.12, 0.1), (0, 0.1)], paint, 48, axis="x", center=(0.57, fy + 0.1, -0.62))
    # fasteners on every panel
    for y in (-0.55, 0.55):
        for z in (-0.5, 0.5):
            screw((-0.65, y, z), "x", -1, bolt, hole)
            if not (y < 0 and z > 0): screw((0.65, y, z), "x", 1, bolt, hole)
    for x in (-0.56, 0.56):
        for y in (-0.55, 0.55):
            screw((x, y, 0.575), "z", 1, bolt, hole)
        for z in (-0.44, 0.38):
            screw((x, -0.76, z + AX), "y", -1, bolt, hole, 0.022)
    # clip-on matte box: clamp ring, two filter trays, a tapered hood and three flags on hinges
    lathe("MB clamp", [(0.555, 0.98), (0.63, 0.98), (0.63, 1.1), (0.555, 1.1)], hood, 72, axis="y", center=C)
    rect = lambda w, h: [(-w, -h), (w, -h), (w, h), (-w, h)]
    for j, y in enumerate((-2.0, -2.065)):
        outline(f"Tray {j}", [rect(0.72, 0.64), rect(0.6, 0.53)[::-1]], 0.018, grey if j else hood, loc=(0, y, AX), rot=(90, 0, 0), bevel_depth=0.004)
        box(f"Tray handle {j}", (0.76, y, AX + 0.3), (0.08, 0.028, 0.16), steel, 0.01, 2)
    outline("MB back", [rect(0.76, 0.68), rect(0.6, 0.53)[::-1]], 0.03, hood, loc=(0, -2.13, AX), rot=(90, 0, 0), bevel_depth=0.006)
    y0, y1 = -2.15, -2.47
    r0 = [(-0.74, y0, AX - 0.66), (0.74, y0, AX - 0.66), (0.74, y0, AX + 0.66), (-0.74, y0, AX + 0.66)]
    r1 = [(-0.9, y1, AX - 0.72), (0.9, y1, AX - 0.72), (0.9, y1, AX + 0.72), (-0.9, y1, AX + 0.72)]
    shell("MB hood", [[r0[3], r0[2], r1[2], r1[3]], [r0[1], r0[0], r1[0], r1[1]], [r0[0], r0[3], r1[3], r1[0]], [r0[2], r0[1], r1[1], r1[2]]], 0.022, hood)
    rod("Top hinge", (-0.88, y1, AX + 0.72), (0.88, y1, AX + 0.72), 0.016, steel, 12)
    top = Vector((0, y1, AX + 0.735)) + Vector((0, -cos(radians(6)), sin(radians(6)))) * 0.27
    parts("Top flag", [block(top, (1.8, 0.54, 0.024), Matrix.Rotation(radians(-6), 3, "X"))], hood)
    for sx in (-1, 1):
        hinge = Vector((sx * 0.91, y1, AX))
        rod("Side hinge", hinge + Vector((0, 0, -0.66)), hinge + Vector((0, 0, 0.66)), 0.015, steel, 12)
        d = Vector((sx * sin(radians(18)), -cos(radians(18)), 0))
        parts("Side flag", [block(hinge + d * 0.25, (0.024, 0.5, 1.34), Matrix.Rotation(radians(sx * 18), 3, "Z"))], hood)
    # SDI cable from the monitor round to the first BNC
    tube("Cable", smooth([(0.93, -0.42, -0.07), (0.99, -0.38, -0.22), (1.03, -0.1, -0.36), (0.97, 0.26, -0.37), (0.84, 0.5, -0.3), (0.77, 0.5, -0.3)]), 0.018, rubber)
    finish("Forma", dict(back=[0.06, 0.062, 0.068], floor=[0.085, 0.08, 0.075], exposure=1.3,
                         boxes=[((-0.55, 0.55, 0.65), 55, 40, 7.0, (1, 0.98, 0.95)),
                                ((-0.9, 0.2, -0.4), 12, 80, 9.0, (0.85, 0.93, 1), 0.3),
                                ((0.9, 0.3, -0.35), 10, 80, 8.0, (1, 0.8, 0.62), 0.3),
                                ((0.75, 0.1, 0.65), 8, 70, 5.0, (1, 1, 1), 0.25),
                                ((0.05, 1, 0.15), 80, 60, 2.5, (1, 1, 1)),
                                ((0.0, -0.4, 0.9), 60, 25, 1.0, (1, 0.9, 0.85), 0.5)]), 2048,
           anchors=dict(lens=(0, L - 1.13, AX), focus=(0, L - 0.6, AX + 0.52), matte=(0.9, -2.47, AX + 0.72),
                        monitor=(0.95, -0.22, 0.17), handle=(0, -0.06, 0.88), battery=(0, 1.16, 0.1), record=(0.73, -0.27, -0.36)))

# ── the mapping satellite ────────────────────────────────────────────────
def scout():
    reset()
    foil = mat("Gold foil", "f0a743", 0.65, 0.38, 4)
    tape = mat("Silver tape", "d6d8dc", 1.0, 0.28)
    white = mat("White paint", "d9d9d4", 0.0, 0.45, wear=0.15)
    osr = mat("Mirror tiles", "e8ecf0", 1.0, 0.06, 7)
    cells = mat("Solar cells", "0b1430", 0.0, 0.22, 3)
    back = mat("Panel back", "5d6266", 0.0, 0.6)
    frame = mat("Frame", "a9adb3", 1.0, 0.35)
    black = mat("Black", "111214", 0.0, 0.7)
    dark = mat("Dark metal", "4a4c50", 1.0, 0.4)
    glass = mat("Optics", "040509", 0.0, 0.03, 5)
    lamp = mat("Beacon", "ff3a14", 0.0, 0.3, 6)
    h = 0.45
    # bus: a crinkled foil blanket over a cube, flatter towards the taped edges
    n, V, F = 24, [], []
    for o, du, dv in [((-h, -h, -h), (2 * h, 0, 0), (0, 0, 2 * h)), ((h, h, -h), (-2 * h, 0, 0), (0, 0, 2 * h)),
                      ((h, -h, -h), (0, 2 * h, 0), (0, 0, 2 * h)), ((-h, h, -h), (0, -2 * h, 0), (0, 0, 2 * h))]:
        base, o, du, dv = len(V), Vector(o), Vector(du), Vector(dv)
        nrm = du.cross(dv).normalized()
        for i in range(n + 1):
            for j in range(n + 1):
                p = o + du * i / n + dv * j / n
                edge = min(i, n - i, j, n - j) / n * 2 * h
                amp = 0.013 * min(1, edge / 0.07)
                d = noise.fractal(p * 7.5, 0.6, 2.1, 3) * amp + noise.noise(p * 23) * amp * 0.4
                V.append(p + nrm * d)
        for i in range(n):
            for j in range(n):
                a = base + i * (n + 1) + j
                F.append((a, a + n + 1, a + n + 2, a + 1))
    mesh_obj("Foil", V, F, foil, smooth=True)
    for sx in (-1, 1):
        for sy in (-1, 1):
            box("Tape", (sx * h, sy * h, 0), (0.05, 0.05, 0.9), tape, 0.012, 2)
    # decks: mirror radiator on top, white under deck
    box("Top deck", (0, 0, h + 0.025), (0.96, 0.96, 0.05), white, 0.012, 2, face_mats={"+z": osr})
    box("Bottom deck", (0, 0, -h - 0.025), (0.96, 0.96, 0.05), white, 0.012, 2)
    # solar wings on drives and yokes
    sada = [(0, 0), (0.11, 0), (0.12, 0.02), (0.12, 0.12), (0.09, 0.14), (0.09, 0.2), (0, 0.2)]
    for s in (-1, 1):
        lathe("SADA", sada if s > 0 else flip(sada), dark, 32, axis="x", center=(s * h, 0, 0))
        root = (s * (h + 0.2), 0, 0)
        for zz in (-0.35, 0.35):
            rod("Yoke", root, (s * (h + 0.62), 0, zz), 0.018, frame, 12)
        box("Yoke bar", (s * (h + 0.62), 0, 0), (0.04, 0.04, 0.78), frame, 0.008, 2)
        for j in range(3):
            x = s * (h + 0.95 + j * 0.6)
            box(f"Panel {j}", (x, 0, 0), (0.56, 0.035, 1.02), frame, 0.006, 1, face_mats={"-y": cells, "+y": back})
            if j:
                for zz in (-0.3, 0.3):
                    lathe("Hinge", [(0, 0), (0.018, 0), (0.018, 0.07), (0, 0.07)], dark, 12, center=(x - s * 0.3, 0.0, zz - 0.035))
    # imaging telescope with an angled sun shade on the front face
    T = (0, -h, 0.05)
    tel = lathe("Telescope", [(0.17, 0), (0.25, 0), (0.25, 0.05), (0.22, 0.06), (0.22, 0.42), (0.2, 0.42), (0.2, 0.08), (0.16, 0.08)],
                white, 64, axis="y", center=T)
    yc = lambda z: -0.65 - (z + 0.2) * 0.44            # the shade keeps more barrel on top
    shade = [(0.4 * sx, -1.5 if sy < 0 else yc(-0.4 if sz < 0 else 0.5), -0.4 if sz < 0 else 0.5) for sx, sy, sz in CUBE]
    cut(tel, cutter("Shade", [(shade, CUBE_F)]))
    lathe("Baffle", [(0.2, 0.08), (0.2, 0.41), (0.15, 0.41)], black, 64, axis="y", center=T)
    for j in range(4):
        lathe(f"Vane {j}", [(0.2, 0.12 + j * 0.07), (0.16, 0.125 + j * 0.07), (0.16, 0.13 + j * 0.07), (0.2, 0.13 + j * 0.07)],
              black, 48, axis="y", center=T)
    lathe("Optic", [(0.16, 0.09), (0.08, 0.1), (0, 0.105)], glass, 48, axis="y", center=T)
    # high gain antenna on a gimbal, tilted to the front
    lathe("Mast", [(0, 0), (0.07, 0), (0.07, 0.16), (0, 0.16)], dark, 24, center=(0, 0.12, h + 0.05))
    box("Gimbal", (0, 0.12, h + 0.24), (0.2, 0.12, 0.12), dark, 0.02, 2)
    R = Matrix.Rotation(radians(40), 4, "X")
    dc = Vector((0, 0.12, h + 0.33))
    prof = [(r, 0.32 * r * r) for r in np.linspace(0, 0.52, 14)]
    dish = lathe("Dish", prof + [(0.535, 0.32 * 0.27 + 0.008)] + [(r, z + 0.015) for r, z in reversed(prof)], white, 72)
    dish.matrix_world = Matrix.Translation(dc) @ R
    for j in range(3):
        a = j * 2 * pi / 3 + pi / 2
        rod("Strut", dc + (R @ Vector((0.42 * cos(a), 0.42 * sin(a), 0.07, 0))).to_3d(), dc + (R @ Vector((0, 0, 0.42, 0))).to_3d(), 0.009, white, 8)
    lathe("Subreflector", [(0, -0.01), (0.085, 0.0), (0.085, 0.012), (0, 0.022)], white, 32).matrix_world = Matrix.Translation(dc) @ R @ Matrix.Translation((0, 0, 0.43))
    lathe("Feed", [(0, 0), (0.05, 0), (0.05, 0.02), (0.03, 0.08), (0, 0.08)], dark, 24).matrix_world = Matrix.Translation(dc) @ R @ Matrix.Translation((0, 0, 0.02))
    # star trackers, thrusters, antennas, magnetometer boom, sun sensors
    for i, (x, y) in enumerate([(-0.3, 0.3), (0.3, 0.32)]):
        st = lathe("Star tracker", [(0, 0), (0.06, 0), (0.06, 0.1), (0.09, 0.2), (0.085, 0.2), (0.055, 0.105), (0, 0.105)], black, 32)
        st.matrix_world = Matrix.Translation((x, y, h + 0.05)) @ Matrix.Rotation(radians(28), 4, "X") @ Matrix.Rotation(radians(-20 + 40 * i), 4, "Y")
    bell = [(0, 0), (0.025, 0), (0.03, -0.03), (0.05, -0.1), (0.045, -0.1), (0.022, -0.035), (0, -0.04)][::-1]
    for sx in (-1, 1):
        for sy in (-1, 1):
            lathe("Thruster", bell, dark, 24, center=(sx * 0.36, sy * 0.36, -h - 0.05))
    rod("Omni", (-0.3, -0.3, -h - 0.05), (-0.3, -0.3, -h - 0.35), 0.01, white, 8)
    lathe("Omni cap", [(0, 0), (0.04, 0), (0.04, 0.05), (0, 0.06)], white, 16, center=(-0.3, -0.3, -h - 0.41))
    rod("Boom", (0.25, 0.3, -h - 0.05), (0.95, 0.95, -1.1), 0.012, frame, 10)
    box("Magnetometer", (0.97, 0.97, -1.12), (0.08, 0.08, 0.08), white, 0.01, 2)
    for x, z in ((0.27, 0.3), (-0.3, -0.3)):
        box("Sun sensor", (x, -h - 0.02, z), (0.1, 0.04, 0.07), black, 0.01, 2, face_mats={"-y": glass})
    lathe("Beacon", [(0, 0), (0.03, 0), (0.03, 0.03), (0, 0.04)], lamp, 16, axis="y", center=(-0.33, -h - 0.01, 0.36))
    box("Mark plate", (0.27, -h - 0.012, -0.34), (0.34, 0.012, 0.1), white, 0.004, 1)
    text("Mark", "SCOUT-7", 0.06, black, 0.002, (0.27, -h - 0.02, -0.34), (90, 0, 0))
    # launch adapter ring with its clamp band bolts, deck fasteners, cable harnesses to the wings
    lathe("Adapter", flip([(0.25, 0), (0.33, 0), (0.33, 0.03), (0.3, 0.045), (0.3, 0.12), (0.25, 0.12)]), frame, 72, center=(0, 0, -h - 0.05))
    teeth("Adapter bolts", 24, 0.325, 0.348, -h - 0.16, -h - 0.13, dark, 0.35)
    for j in range(20):
        a = 2 * pi * j / 20
        q = 0.455 / max(abs(cos(a)), abs(sin(a)))
        screw((q * cos(a), q * sin(a), h + 0.05), "z", 1, dark, black, 0.014)
    harness = mat("Harness", "1a1b1e", 0.0, 0.55)
    for s in (-1, 1):
        tube("Bus harness", smooth([(s * (h + 0.03), 0.3, h - 0.02), (s * (h + 0.035), 0.3, -0.12), (s * (h + 0.04), 0.16, -0.13), (s * (h + 0.06), 0.06, -0.12)], 6), 0.013, harness)
        a, b = Vector((s * (h + 0.2), 0.03, -0.02)), Vector((s * (h + 0.62), 0.03, -0.33))
        tube("Wing harness", [tuple(a + (b - a) * t) for t in np.linspace(0, 1, 6)] + [(s * (h + 0.66), 0.03, -0.3), (s * (h + 0.7), 0.0, -0.2)], 0.011, harness)
        for t in (0.3, 0.65):
            p = a + (b - a) * t
            rod("Tie", p - Vector((0, 0.02, 0)), p + Vector((0, 0.02, 0)), 0.016, tape, 10)
    finish("Scout", dict(back=[0.008, 0.01, 0.018], floor=[0.01, 0.025, 0.06], exposure=1.0,
                         boxes=[((0.15, -0.8, 0.35), 150, 55, 0.9, (0.35, 0.6, 1.0), 0.8),
                                ((-0.65, 0.45, 0.6), 34, 26, 6.0, (1, 0.93, 0.82), 0.35),
                                ((0.85, 0.2, -0.45), 10, 70, 3.0, (0.7, 0.85, 1), 0.3),
                                ((0.1, 0.95, 0.3), 70, 40, 0.6, (1, 1, 1))],
                         sun=((-0.65, 0.45, 0.6), (2400, 2250, 2050))), 2048, 0.008,
           anchors=dict(telescope=(0, -h - 0.42, 0.05), dish=(0, 0.12, h + 0.42), wing=(h + 1.55, 0, 0.51),
                        tracker=(-0.3, 0.3, h + 0.2), adapter=(0.33, 0, -h - 0.12)))

if __name__ == "__main__":
    for name in ONLY:
        {"Zesto": zesto, "Forma": forma, "Scout": scout}[name]()
        log(name, "done")
