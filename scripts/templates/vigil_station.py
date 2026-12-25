"""Assemble the two editable models in the full-body landscape camera.
Blender -b --factory-startup --python scripts/templates/vigil_station.py -- templates/models
"""
from pathlib import Path
import math
import sys
import bpy
from mathutils import Vector

models = Path(sys.argv[sys.argv.index("--")+1]).resolve()
bpy.ops.wm.open_mainfile(filepath=str(models/"Valley.blend"), load_ui=False)
scene = bpy.context.scene
robot = bpy.data.collections.new("VIGIL | RX-07")
scene.collection.children.link(robot)
with bpy.data.libraries.load(str(models/"Vigil.blend"), link=False) as (source, target):
    target.objects = [name for name in source.objects
                      if not name.startswith(("Full length","Softbox"))]
for obj in target.objects:
    robot.objects.link(obj)
root = bpy.data.objects.new("VIGIL | Ground pivot", None)
robot.objects.link(root)
base = robot.objects["Actuator | base"]
base.parent = root
bpy.context.view_layer.update()

def soles():
    return [min((o.matrix_world @ v.co).z for o in robot.objects
                if o.type=="MESH" and o.parent and o.parent.name=="Actuator | foot"+side
                for v in o.data.vertices) for side in ("L","R")]

# Lens, horizon and ground hit match the website's 16:10 standing view.
aspect, focal, horizon, bottom = 1.6, 1.15, .536, .89
camera = scene.camera
camera.location = (36.2*aspect*.072/focal+.05, -3.2, 3.3)
camera.data.lens = camera.data.sensor_width*focal/aspect
camera.data.shift_y = (horizon-.5)/aspect
distance = camera.location.z*focal/(bottom-horizon)
offset = (.681-.5)*aspect*distance/focal
scale = distance/(focal*12.72)
root.location = (camera.location.x+offset,camera.location.y+distance,-min(soles())*scale)
root.rotation_euler.z = .395-math.atan2(offset,distance)
root.scale = (scale,)*3
robot.objects["Actuator | head"].rotation_euler.z = .21
sun = scene.objects["Evening"]
sun.rotation_euler = Vector((-.038,-1,-.118)).to_track_quat("-Z","Y").to_euler()
sun.data.color = (1,.60,.31)
sun.data.energy = 6.3
# Warm horizon, cool sky, neutral light reflected off the concrete.
world = scene.world
world.use_nodes = True
nodes = world.node_tree.nodes
connect = world.node_tree.links.new
tex = nodes.new("ShaderNodeTexCoord")
split = nodes.new("ShaderNodeSeparateXYZ")
ramp = nodes.new("ShaderNodeValToRGB")
connect(tex.outputs["Normal"],split.inputs[0])
absolute = nodes.new("ShaderNodeMath")
absolute.operation = "ABSOLUTE"
connect(split.outputs["Z"],absolute.inputs[0])
connect(absolute.outputs[0],ramp.inputs["Fac"])
colors = ramp.color_ramp.elements
colors[0].color = (1.6,.84,.34,1)
colors[1].color = (.06,.13,.2,1)
colors.new(.15).color = (.39,.38,.35,1)
colors.new(.42).color = (.115,.22,.325,1)
connect(ramp.outputs[0],nodes.get("Background").inputs[0])
bpy.context.view_layer.update()
print("Sole heights in metres",soles())
assert max(map(abs,soles()))<.0001
scene.render.resolution_percentage = 100
for area in bpy.context.screen.areas:
    if area.type=="VIEW_3D":
        area.spaces.active.region_3d.view_perspective = "CAMERA"
        area.spaces.active.overlay.show_overlays = False
        area.spaces.active.shading.color_type = "MATERIAL"
bpy.ops.wm.save_as_mainfile(filepath=str(models/"Vigil-Station.blend"),compress=True)
