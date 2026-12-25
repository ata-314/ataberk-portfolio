"""Blender -b --factory-startup --python scripts/templates/valley.py -- templates/models templates/models
Station 07. Distances in metres, looking north (+Y). Exports a small indexed
mesh in the original Blender coordinates for the landscape WebGL pass.
"""
import sys
import struct
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from model import (bpy, Vector, mesh_obj, box, rod, link, reset, mat, MATS,
                   BLEND, OUT, sin, cos, pi, noise)

reset()
scene = bpy.context.scene
# Material order matches the surface IDs used in valley.js.
stone = mat("Cast concrete", "99918a", 0, .83)
desert = mat("Scree", "9b795c", 0, .95)
basalt = mat("Weathered basalt", "6c625b", 0, .87)
frame = mat("Dark steel", "424641", .66, .43)
white = mat("Oxide grey", "b8b6ad", .37, .48)
metal = mat("Galvanised steel", "8c8f8d", .72, .34)
ochre = mat("Safety ochre", "d98930", .26, .49)
lamp = mat("Transponder", "ffa956", .05, .24)
for name, data in MATS.items():
    m = bpy.data.materials[name]
    m.diffuse_color = (*data["c"], 1)
    bs = m.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value = m.diffuse_color
    bs.inputs["Roughness"].default_value = data["r"]
    bs.inputs["Metallic"].default_value = data["m"]
    if m == lamp:
        bs.inputs["Emission Color"].default_value = m.diffuse_color
        bs.inputs["Emission Strength"].default_value = 6
    if m in (stone, desert, basalt):
        tree = m.node_tree
        tex = tree.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Scale"].default_value = 86
        bump = tree.nodes.new("ShaderNodeBump")
        bump.inputs["Distance"].default_value = .045
        tree.links.new(tex.outputs["Fac"], bump.inputs["Height"])
        tree.links.new(bump.outputs["Normal"], bs.inputs["Normal"])

def grid(name, cols, rows, point, material, smooth=True):
    verts = [point(i, j) for j in range(rows+1) for i in range(cols+1)]
    faces = []
    for j in range(rows):
        for i in range(cols):
            k = j*(cols+1)+i
            faces.extend([(k,k+1,k+cols+2), (k,k+cols+2,k+cols+1)])
    return mesh_obj(name, verts, faces, material, smooth=smooth)

# Three contiguous folded ranges. The gap in the centre opens to the western light.
for layer,depth in enumerate([73, 145, 240]):
    def height(i,j):
        t = (i/256-.5)*2.54
        x, y = t*depth, depth*(.69+j*.044)
        q = Vector((t*4.2, j*.182, 24.8+layer*5.1))
        ridges = sum((.5**k)*abs(noise.noise(q*(2**k), noise_basis='PERLIN_NEW')) for k in range(5))
        h = .53 + .18*sin(t*10+layer*5) + .16*cos(t*5+layer) + .53*(.78-ridges)
        h *= 1 - .38*cos(t*4.6-.34+layer*.27)
        return (x,y,-.48+depth*(.087+layer*.045)*h*sin(pi*j/14)**1.65)
    grid("Ridge %02d"%(layer+1),256,14,height,basalt)
grid("Alluvial plain",100,12,lambda i,j: ((i-50)*1.68,20+j*6,
    -.18+.28*noise.noise(Vector((i*.23,j*.68,9.33)))),desert)
# Long joints across the apron catch the grazing light.
for j in range(6):
    for i in range(-5,5):
        box("Apron slab",((i+.5)*4.8,2.4+4.8*j,-.143),(4.786,4.786,.286),stone,.012,1)

def beam(a,b,r=.037,m=frame,n=6):
    return rod("Strut",a,b,r,m,n)
def spindle(z,h,r,m):
    rod("Azimuth bearing",(0,33,z),(0,33,z+h),r,m,32)
box("Plinth",(0,33,.14),(5.35,4.45,.58),stone,.08,2)
for s in [-1,1]:
    for t in [-1,1]:
        beam((2*s,33+1.62*t,.4),(.68*s,33+.61*t,3.68),.165,frame,10)
        beam((2*s,33+1.62*t,.4),(-.68*s,33+.61*t,3.68),.082)
        beam((2*s,33+1.62*t,.4),(.68*s,33-.61*t,3.68),.082)
        box("Bearing foot",(s*2,33+1.62*t,.525),(.59,.56,.21),metal)
spindle(3.42,.22,1.54,metal)
spindle(3.64,.46,1.19,frame)
spindle(4.1,.14,1.26,ochre)
spindle(4.24,.33,1.21,frame)
for s in [-1,1]:
    box("Yoke",(0,33+s*.83,4.86),(1.27,.29,1.12),metal,.07,2)
beam((0,31.91,5.29),(0,34.09,5.29),.445,frame,24)
beam((0,31.88,5.29),(0,34.12,5.29),.283,metal,24)
# An offset service ladder and the handrail of the maintenance walkway.
for x in (-1.35,-.82):
    beam((x,31.48,.43),(x,31.48,4.18),.031,metal)
for i in range(13):
    beam((-1.35,31.48,.68+i*.272),(-.82,31.48,.68+i*.272),.022,metal)
for i in range(20):
    a,b=i*pi/10,(i+1)*pi/10
    def ring(angle,z): return (1.64*cos(angle),33+1.64*sin(angle),z)
    beam(ring(a,3.52),ring(b,3.52),.098,metal)
    if i!=13:
        beam(ring(a,4.12),ring(b,4.12),.022,metal)
        beam(ring(a,3.81),ring(b,3.81),.017,metal)
    if i%2==0: beam(ring(a,3.52),ring(a,4.12),.024,metal)

# The entire reflector assembly tilts together about the elevation drive.
static = set(scene.objects)
pivot = Vector((0,33,5.29))
axis = Vector((.75,-.44,.57)).normalized()
u = Vector((-axis.z,0,axis.x)).normalized()
v = axis.cross(u)
radius = 4.45
focal = 3.44
def dish(r,a,dz=0):
    return pivot+axis*(.67+r*r/(4*focal)+dz)+r*(u*cos(a)+v*sin(a))
beam(pivot,dish(0,0),.67,frame,20)
# Reflector face, edge trim, concentric braces and rib trusses.
grid("Parabolic reflector",80,12,lambda i,j: dish(max(.01,j*radius/12),i*pi/40),white)
for i in range(40):
    a,b=i*pi/20,(i+1)*pi/20
    for r,z,w in [(radius,-.01,.057),(3.22,-.43,.044),(1.89,-.64,.05)]:
        beam(dish(r,a,z),dish(r,b,z),w,metal)
    if i%2: continue
    for r1,z1,r2,z2 in [(.68,-.63,1.89,-.64),(1.89,-.64,3.22,-.43),(3.22,-.43,radius,-.01)]:
        beam(dish(r1,a,z1),dish(r2,a,z2),.045)
        beam(dish(r1,a,z1),dish(r1,a,-.067),.033)
        beam(dish(r1,a,-.067),dish(r2,a,z2-.072),.025)
    if i%10==0:
        beam(dish(3.84,a),dish(0,0,focal),.051,metal,8)
        beam(dish(3.84,a+.23),dish(0,0,focal),.035)
        beam(dish(3.84,a),dish(3.84,a+.23),.045)
    beam(dish(3.22,a,-.43),dish(3.22,a,-.067),.024,metal)
beam(dish(0,0,focal-.36),dish(0,0,focal+.23),.247,frame,16)
beam(dish(0,0,focal+.23),dish(0,0,focal+.4),.185,ochre,16)
beam(dish(0,0,focal+.4),dish(0,0,focal+.53),.119,lamp,12)
moving = set(scene.objects)-static
hinge = link(bpy.data.objects.new("Elevation drive",None))
hinge.location = pivot
bpy.context.view_layer.update()
for ob in moving:
    ob.parent = hinge
    ob.matrix_parent_inverse = hinge.matrix_world.inverted()

camera = scene.camera = link(bpy.data.objects.new("Station camera",bpy.data.cameras.new("Station camera")))
camera.location = (3.32,0,3.3)
camera.rotation_euler.x = pi/2
camera.data.lens = 25.875
camera.data.shift_y = .0375
sun = link(bpy.data.objects.new("Evening",bpy.data.lights.new("Evening","SUN")))
sun.rotation_euler = Vector((-.32,-1,-.17)).to_track_quat("-Z","Y").to_euler()
sun.data.energy = 5
sun.data.angle = .03
sun.data.color = (1,.66,.39)
scene.world.color = (.35,.43,.56)
scene.render.resolution_x, scene.render.resolution_y = 1600,1000
scene.cycles.samples = 32
bpy.context.view_layer.update()
bpy.ops.wm.save_as_mainfile(filepath=str(BLEND/"Valley.blend"),compress=True)

# Quantise distances per band, preserving sub-centimetre precision at the dish.
# Layout: int16 xyz, signed byte xyz normal, surface byte (bit 7 = rotates).
vertices, indices = {}, []
deps = bpy.context.evaluated_depsgraph_get()
for ob in scene.objects:
    if ob.type!='MESH': continue
    evaluated = ob.evaluated_get(deps)
    me = evaluated.data
    transform = evaluated.matrix_world
    slot = list(MATS).index(ob.data.materials[0].name)
    precision = (512,256,96)[slot] if slot<3 else 512
    if ob in moving: slot |= 128
    me.calc_loop_triangles()
    for tri in me.loop_triangles:
        for i in tri.vertices:
            point = me.vertices[i]
            pos = transform @ point.co
            normal = transform.to_3x3() @ (point.normal if me.polygons[tri.polygon_index].use_smooth else tri.normal)
            key = struct.pack('<3h3bB',*(round(c*precision) for c in pos),*(round(c*127) for c in normal),slot)
            indices.append(vertices.setdefault(key,len(vertices)))
assert len(vertices)<65536
with (OUT/'Valley.bin').open('wb') as out:
    out.write(struct.pack('<I',len(vertices)))
    out.write(b''.join(vertices))
    out.write(struct.pack('<%dH'%len(indices),*indices))
print('Station:',len(vertices),'vertices',len(indices)//3,'triangles')
