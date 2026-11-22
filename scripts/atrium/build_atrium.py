# Builds the atrium at the foot of the home page in Blender, bakes its light
# into lightmaps and exports what the site renders.
#
#   Blender -b -P scripts/atrium/build_atrium.py -- <assets> <out> [preview|bake]
#
# <assets> holds the Poly Haven (CC0) downloads: tex/<name>/{Diffuse,Rough}.jpg,
# hdri/moonless_golf_1k.hdr, models/<plant>/<plant>.gltf. "preview" renders a
# still from the site's camera to tune the light; "bake" bakes the lightmaps
# (room light, and the bead sphere's glow on its own) and exports atrium.glb.
# Blender is Z-up; glTF export turns Blender (x, y, z) into (x, z, -y), so the
# camera standing at Blender y = -11.5 is the site's camera at z = +11.5.

import bpy, bmesh, math, os, random, sys
import numpy as np
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
ASSETS, OUT = argv[0], argv[1]
MODE = argv[2] if len(argv) > 2 else "preview"
os.makedirs(OUT, exist_ok=True)
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
prefs.compute_device_type = "METAL"
prefs.get_devices()
for d in prefs.devices:
    d.use = True
scene.cycles.device = "GPU"

# ---------------------------------------------------------------- materials
def tex_material(name, tex, tint=(1, 1, 1), rough=0.85, scale=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    uv = nt.nodes.new("ShaderNodeUVMap")
    uv.uv_map = "tile"
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (scale, scale, scale)
    img = nt.nodes.new("ShaderNodeTexImage")
    img.image = bpy.data.images.load(os.path.join(ASSETS, "tex", tex, "Diffuse.jpg"), check_existing=True)
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = 1.0
    mix.inputs["B"].default_value = (*tint, 1)
    nt.links.new(uv.outputs["UV"], mapping.inputs["Vector"])
    nt.links.new(mapping.outputs["Vector"], img.inputs["Vector"])
    nt.links.new(img.outputs["Color"], mix.inputs["A"])
    nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = rough
    return m

def emit_material(name, color, strength, base=(0.02, 0.02, 0.02)):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*base, 1)
    bsdf.inputs["Emission Color"].default_value = (*color, 1)
    bsdf.inputs["Emission Strength"].default_value = strength
    return m

M = {
    "wall_board": tex_material("wall_board", "wood_textured_concrete", (0.62, 0.62, 0.64)),
    "wall_smooth": tex_material("wall_smooth", "concrete_wall_008", (0.55, 0.55, 0.57)),
    "floor": tex_material("floor", "concrete_floor_worn_001", (0.42, 0.42, 0.44), rough=0.35),
    "slab": tex_material("slab", "wood_textured_concrete", (0.5, 0.48, 0.46)),
    "pool": emit_material("pool", (0, 0, 0), 0, base=(0.01, 0.012, 0.015)),
    "glass_dark": emit_material("glass_dark", (0, 0, 0), 0, base=(0.015, 0.018, 0.022)),
    "emit_warm": emit_material("emit_warm", (1.0, 0.55, 0.25), 5),
    "emit_window_warm": emit_material("emit_window_warm", (1.0, 0.68, 0.38), 0.35),
    "emit_window_cool": emit_material("emit_window_cool", (0.55, 0.7, 1.0), 0.3),
    "emit_led": emit_material("emit_led", (0.8, 0.88, 1.0), 6),
}

# ---------------------------------------------------------------- geometry
ARCH = []

def box(name, centre, size, mat, keep=True):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2])) + Vector(centre)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(M[mat])
    bpy.context.collection.objects.link(obj)
    if keep:
        ARCH.append(obj)
    return obj

def span(name, x0, x1, y0, y1, z0, z1, mat):
    return box(name, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), mat)

P = 2.12  # pool half size
# Floor round the sunken pool, its basin and rim.
span("floor_back", -20, 20, P, 22, -0.5, 0, "floor")
span("floor_front", -20, 20, -22, -P, -0.5, 0, "floor")
span("floor_left", -20, -P, -P, P, -0.5, 0, "floor")
span("floor_right", P, 20, -P, P, -0.5, 0, "floor")
span("pool_bottom", -P, P, -P, P, -0.6, -0.4, "pool")
for i, (x0, x1, y0, y1) in enumerate([(-2.42, 2.42, P, 2.42), (-2.42, 2.42, -2.42, -P), (-2.42, -P, -P, P), (P, 2.42, -P, P)]):
    span(f"rim{i}", x0, x1, y0, y1, 0, 0.16, "slab")
# Hanging slab, its column, the roof beams.
span("slab", -2.2, 2.2, -2.2, 2.2, 4.1, 5.0, "slab")
span("slab_column", -0.35, 0.35, -0.35, 0.35, 5.0, 11.8, "slab")
span("beam0", -13, 13, -0.45, 0.45, 11.8, 12.6, "wall_board")
span("beam1", -13, 13, 5.6, 6.5, 11.8, 12.6, "wall_board")
span("roof_back", -13, 13, 8.0, 11, 12.0, 12.6, "wall_board")
# Pillars.
for x in (-6.2, 6.2):
    for y in (1.2, 6.4):
        span(f"pillar_{x}_{y}", x - 0.6, x + 0.6, y - 0.6, y + 0.6, 0, 12.4, "wall_board")
        span(f"uplight_{x}_{y}", x - 0.35, x + 0.35, y - 0.78, y - 0.62, 0, 0.08, "emit_warm")
# Back: wall, two balconies with parapets and warm strips, windows.
span("back_wall", -13, 13, 10.0, 11.0, 0, 12.4, "wall_smooth")
for z in (4.4, 8.3):
    span(f"balcony_{z}", -12, 12, 8.0, 10.0, z, z + 0.4, "wall_board")
    span(f"parapet_{z}", -12, 12, 8.0, 8.22, z + 0.4, z + 1.35, "wall_board")
    span(f"strip_{z}", -11.8, 11.8, 8.1, 8.2, z - 0.05, z, "emit_warm")
for z0, z1 in ((0.9, 3.9), (5.4, 7.9), (9.3, 11.6)):
    x = -11.6
    while x < 11.4:
        mat = random.choice(["emit_window_warm", "emit_window_cool", "glass_dark", "glass_dark", "glass_dark", "glass_dark"])
        span(f"win_{z0}_{x:.1f}", x, x + 1.3, 9.92, 10.0, z0, z1, mat)
        x += 1.6
# Terraces under the balconies.
for i, y in enumerate((6.0, 6.9, 7.7)):
    span(f"step{i}", -10, 10, y, 10, 0, 0.18 * (i + 1), "slab")
# Left wall with fins, right wall with a walkway.
span("left_wall", -13, -12, -14, 11, 0, 12.4, "wall_smooth")
y = -12.0
while y < 10:
    span(f"fin_{y:.1f}", -12, -11.2, y, y + 0.22, 0, 12.4, "wall_board")
    y += 1.4
span("right_wall", 12, 13, -14, 11, 0, 12.4, "wall_smooth")
span("walk", 9.2, 12, -10, 8, 4.4, 4.8, "wall_board")
span("walk_parapet", 9.2, 9.42, -10, 8, 4.8, 5.8, "wall_board")
span("walk_strip", 9.3, 9.4, -10, 8, 4.35, 4.4, "emit_warm")
# Planters.
PLANTERS = [(-4.4, 3.0, 2.8, 1.5, 0.76), (4.4, 3.0, 2.8, 1.5, 0.76), (-7.8, -3.5, 3.2, 2.2, 0.62), (7.8, -3.5, 3.2, 2.2, 0.62), (-9.5, 6.2, 2.6, 1.6, 0.7)]
for i, (x, y, w, d, h) in enumerate(PLANTERS):
    span(f"planter{i}", x - w / 2, x + w / 2, y - d / 2, y + d / 2, 0, h, "slab")

# LED underside and water: their own objects, shaded live on the site.
led = box("led", (0, 0, 4.095), (4.0, 4.0, 0.01), "emit_led", keep=False)
water = box("water", (0, 0, -0.06), (2 * P, 2 * P, 0.002), "pool", keep=False)

# ---------------------------------------------------------------- plants
def load_plant(name, height, decimate=1.0):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=os.path.join(ASSETS, "models", name, f"{name}.gltf"))
    objs = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
    for o in bpy.data.objects:
        if o not in before and o.type != "MESH":
            bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
    if len(objs) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    zs = [v.co.z for v in obj.data.vertices]
    s = height / max(1e-3, max(zs) - min(zs))
    for v in obj.data.vertices:
        v.co.z -= min(zs)
    obj.scale = (s, s, s)
    bpy.ops.object.transform_apply(scale=True)
    if decimate < 1.0:
        mod = obj.modifiers.new("dec", "DECIMATE")
        mod.ratio = decimate
        bpy.ops.object.modifier_apply(modifier="dec")
    obj.name = f"plant_{name}"
    return obj

PLANTS = {
    "shrub_02": load_plant("shrub_02", 1.1, 0.5),
    "shrub_04": load_plant("shrub_04", 1.0, 0.5),
    "fern_02": load_plant("fern_02", 0.8),
    "calathea_orbifolia_01": load_plant("calathea_orbifolia_01", 0.7),
    "pachira_aquatica_01": load_plant("pachira_aquatica_01", 3.2, 0.6),
}
for o in PLANTS.values():
    o.location = (0, 0, -50)  # the source copy sits out of sight

def place(name, x, y, z, rot=None, scale=1.0):
    src = PLANTS[name]
    o = src.copy()  # linked duplicate: shares the mesh, exported once
    o.location = (x, y, z)
    o.rotation_euler = (0, 0, rot if rot is not None else random.uniform(0, math.tau))
    o.scale = (scale, scale, scale)
    o.name = f"inst_{name}"
    bpy.context.collection.objects.link(o)
    return o

for i, (x, y, w, d, h) in enumerate(PLANTERS):
    n = int(w * d * 2.2)
    for k in range(n):
        px = x + random.uniform(-w / 2 + 0.3, w / 2 - 0.3)
        py = y + random.uniform(-d / 2 + 0.25, d / 2 - 0.25)
        kind = random.choice(["shrub_02", "shrub_04", "shrub_04", "fern_02", "calathea_orbifolia_01"])
        place(kind, px, py, h - 0.05, scale=random.uniform(0.8, 1.3))
place("pachira_aquatica_01", -4.9, 3.1, 0.7, scale=1.0)
place("pachira_aquatica_01", -9.4, 6.3, 0.65, scale=1.25)

# ---------------------------------------------------------------- light
world = bpy.data.worlds.new("night")
scene.world = world
world.use_nodes = True
wn = world.node_tree
env = wn.nodes.new("ShaderNodeTexEnvironment")
env.image = bpy.data.images.load(os.path.join(ASSETS, "hdri", "moonless_golf_1k.hdr"))
wn.links.new(env.outputs["Color"], wn.nodes["Background"].inputs["Color"])
wn.nodes["Background"].inputs["Strength"].default_value = 0.1

def light(name, kind, loc, energy, color, rot=(0, 0, 0), **kw):
    data = bpy.data.lights.new(name, kind)
    data.energy = energy
    data.color = color
    for k, v in kw.items():
        setattr(data, k, v)
    obj = bpy.data.objects.new(name, data)
    obj.location = loc
    obj.rotation_euler = rot
    bpy.context.collection.objects.link(obj)
    return obj

ROOM_LIGHTS = [
    light("led_area", "AREA", (0, 0, 4.06), 420, (0.82, 0.88, 1.0), shape="SQUARE", size=4.0),
    light("moon", "SUN", (0, 0, 20), 0.7, (0.6, 0.7, 1.0), rot=(math.radians(28), math.radians(-18), 0), angle=math.radians(2)),
]
for x in (-6.2, 6.2):
    for y in (1.2, 6.4):
        ROOM_LIGHTS.append(light(f"spot_{x}_{y}", "SPOT", (x, y - 0.9, 0.1), 70, (1.0, 0.6, 0.3), rot=(math.radians(-8), 0, 0), spot_size=math.radians(60), spot_blend=0.7))
for i, (x, y, w, d, h) in enumerate(PLANTERS):
    ROOM_LIGHTS.append(light(f"plant_light{i}", "POINT", (x, y - d / 2 - 0.2, h + 0.1), 14, (1.0, 0.78, 0.5), shadow_soft_size=0.3))
for z in (4.4, 8.3):
    ROOM_LIGHTS.append(light(f"balcony_light_{z}", "AREA", (0, 8.15, z - 0.08), 55, (1.0, 0.6, 0.3), shape="RECTANGLE", size=23.0, size_y=0.3))
ROOM_LIGHTS.append(light("walk_light", "AREA", (9.35, -1, 4.3), 35, (1.0, 0.6, 0.3), shape="RECTANGLE", size=0.3, size_y=17.0))
GLOW = light("sphere_glow", "POINT", (0, 0, 2.25), 1800, (0.75, 0.85, 1.0), shadow_soft_size=1.2)

# ---------------------------------------------------------------- unwrap
bpy.ops.object.select_all(action="DESELECT")
for o in ARCH:
    o.select_set(True)
bpy.context.view_layer.objects.active = ARCH[0]
bpy.ops.object.join()
arch = bpy.context.view_layer.objects.active
arch.name = "arch"
me = arch.data
me.uv_layers.new(name="tile")
me.uv_layers.new(name="lm")
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
me.uv_layers.active = me.uv_layers["tile"]
bpy.ops.uv.cube_project(cube_size=3.0, scale_to_bounds=False)
me.uv_layers.active = me.uv_layers["lm"]
bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.003, area_weight=1.0, scale_to_bounds=True)
bpy.ops.object.mode_set(mode="OBJECT")
me.uv_layers["lm"].active = True

# ---------------------------------------------------------------- camera
cam_data = bpy.data.cameras.new("cam")
cam_data.sensor_fit = "VERTICAL"
cam_data.angle_y = 2 * math.atan(0.38)
cam = bpy.data.objects.new("cam", cam_data)
cam.location = (0, -11.5, 2.0)
bpy.context.collection.objects.link(cam)
direction = Vector((0, 0, 2.55)) - cam.location
cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
scene.camera = cam

if MODE == "preview":
    GLOW.hide_render = len(argv) < 4 or argv[3] != "glow"
    scene.render.resolution_x, scene.render.resolution_y = 1280, 800
    scene.cycles.samples = 96
    scene.cycles.use_denoising = True
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.render.filepath = os.path.join(OUT, "preview.png")
    bpy.ops.render.render(write_still=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "atrium.blend"))
    sys.exit(0)

# ---------------------------------------------------------------- bake

LM = int(os.environ.get("ATRIUM_LM", "2048"))
scene.cycles.samples = int(os.environ.get("ATRIUM_SAMPLES", "384"))
scene.render.bake.margin = 6

def bake_into(name, setup):
    img = bpy.data.images.new(name, LM, LM, float_buffer=True, alpha=False)
    for slot in arch.material_slots:
        nt = slot.material.node_tree
        node = nt.nodes.get("lm_target") or nt.nodes.new("ShaderNodeTexImage")
        node.name = "lm_target"
        node.image = img
        nt.nodes.active = node
    setup()
    bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, use_clear=True, margin=6)
    img.filepath_raw = os.path.join(OUT, f"{name}.exr")
    img.file_format = "OPEN_EXR"
    img.save()
    return img

def room_only():
    GLOW.hide_render = True
    for l in ROOM_LIGHTS:
        l.hide_render = False

def glow_only():
    GLOW.hide_render = False
    for l in ROOM_LIGHTS:
        l.hide_render = True
    wn.nodes["Background"].inputs["Strength"].default_value = 0.0
    for m in M.values():
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Emission Strength"].default_value = 0.0

# Log encoding into 8 bits: v = log2(1 + L * K) / log2(1 + MAX * K).
K, MAX = 16.0, 24.0
def encode(img, name):
    px = np.array(img.pixels[:], dtype=np.float32).reshape(-1, 4)
    v = np.log2(1 + np.clip(px[:, :3], 0, MAX) * K) / np.log2(1 + MAX * K)
    out = bpy.data.images.new(name, LM, LM, alpha=False)
    out.colorspace_settings.name = "Non-Color"
    flat = np.ones((LM * LM, 4), dtype=np.float32)
    flat[:, :3] = v
    out.pixels.foreach_set(flat.ravel())
    out.filepath_raw = os.path.join(OUT, f"{name}.webp")
    out.file_format = "WEBP"
    scene.render.image_settings.quality = 92
    out.save()

encode(bake_into("lm_room", room_only), "lm_room")
encode(bake_into("lm_glow", glow_only), "lm_glow")

# Export: the site brings its own concrete, so the room's materials go out
# as bare names; the plants keep their textures.
for m in list(M.values()):
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type == "TEX_IMAGE":
            nt.nodes.remove(n)
bpy.ops.object.select_all(action="DESELECT")
for o in bpy.data.objects:
    if o.type == "MESH" and not o.name.startswith("plant_"):
        o.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=os.path.join(OUT, "atrium.glb"), use_selection=True, export_format="GLB",
    export_texcoords=True, export_normals=True, export_yup=True, export_apply=True,
    export_image_format="WEBP", export_image_quality=80,
)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "atrium.blend"))
print("ATRIUM DONE")
