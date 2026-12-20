"""Run with blender -b --factory-startup --python model.py -- <mesh directory> <blend directory>."""
import bpy, math, struct, sys, random
from math import pi,sin,cos
from mathutils import Vector
from pathlib import Path
meshdir,blenddir=map(Path,sys.argv[-2:])
for path in [meshdir,blenddir]:path.mkdir(parents=True,exist_ok=True)
bpy.context.preferences.filepaths.save_version=0
# Model in web axes (Y up, camera looking down -Z); Blender scene is Z up.
def xyz(p):return Vector((p[0],-p[2],p[1]))
def web(p):return p.x,p.z,-p.y
def reset():
 bpy.ops.wm.read_factory_settings(use_empty=True)
 global mats
 mats=[]
 for n,c,metal in [('Paint','ed5518',.36),('Aluminium','c1c5cc',.93),('Carbon','101117',.35),('Graphite','353b43',.62),('Glass','193040',.9),('Signal','ff4720',.3),('Scale','ddddda',.22),('Thermal foil','ce8526',.86),('Solar','182858',.55),('Monitor','42879b',.1),('Grip','202024',.2),('Optics','1e2537',.72)]:
  m=bpy.data.materials.new(n);m.diffuse_color=tuple((v/255)**2.2 for v in bytes.fromhex(c))+(1,);m.metallic=metal;m.roughness=.32;mats.append(m)
def obj(name,verts,faces,mat,uv=None,smooth=False,bevel=0):
 mesh=bpy.data.meshes.new(name)
 mesh.from_pydata([xyz(v) for v in verts],[],faces);mesh.update()
 ob=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(ob)
 mesh.materials.append(mats[mat]);ob['slot']=mat
 if uv:
  layer=mesh.uv_layers.new(name='Print')
  for loop in mesh.loops:layer.data[loop.index].uv=uv[loop.vertex_index]
 if smooth:
  for f in mesh.polygons:f.use_smooth=True
 if bevel:
  b=ob.modifiers.new('Machined edge','BEVEL');b.width=bevel;b.segments=3;b.harden_normals=True
  ob.modifiers.new('Face normals','WEIGHTED_NORMAL')
 return ob
def box(name,center,size,mat,bev=0):
 v=[tuple(center[j]+p[j]*size[j]*.5 for j in range(3)) for p in [(-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1),(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)]]
 return obj(name,v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(2,3,7,6),(3,0,4,7),(1,2,6,5)],mat,bevel=bev)
def turn(name,profile,mat,n=64,axis='y',center=(0,0,0),ratio=1,smooth=True):
 vs=[];uv=[];faces=[]
 for j,(radius,h,t) in enumerate(profile):
  for k in range(n+1):
   a=(k/n-.5)*2*pi;x=radius*sin(a)*ratio;z=radius*cos(a)
   q={'y':(x,h,z),'z':(x,-z,h),'x':(h,-x,z)}[axis]
   vs.append(tuple(q[i]+center[i] for i in range(3)));uv.append((k/n,t))
   if j and k:
    u=len(vs)-1;faces.append((u-n-2,u-n-1,u,u-1))
 return obj(name,vs,faces,mat,uv,smooth)
def cyl(name,center,r,length,mat,axis='z',n=32,ratio=1):
 h=length/2
 return turn(name,[(0,-h,1),(r,-h,1),(r,h,0),(0,h,0)],mat,n,axis,center,ratio,False)
def rod(name,a,b,r,mat,n=10):
 d=Vector(b)-Vector(a);mid=(Vector(a)+Vector(b))/2
 ob=cyl(name,(0,0,0),r,d.length,mat,'z',n)
 ob.rotation_mode='QUATERNION';ob.rotation_quaternion=xyz((0,0,1)).rotation_difference(xyz(d).normalized());ob.location=xyz(mid)
def ring(name,center,r,w,mat,axis='y',ratio=1,n=72):
 return turn(name,[(r+w*cos(2*pi*i/10),w*sin(2*pi*i/10),0) for i in range(11)],mat,n,axis,center,ratio)
def screen(center,w,h,side=False):
 a,b,c=center
 p=[(-1,-1),(1,-1),(1,1),(-1,1)]
 return obj('Preview monitor',[(a if side else a+x*w/2,b+y*h/2,c-x*w/2 if side else c) for x,y in p],[(0,1,2,3)],9,[(0,1),(1,1),(1,0),(0,0)])
def save(name):
 bpy.context.view_layer.update()
 # Save editable modifiers in the original; export evaluated geometry for the browser.
 bpy.ops.wm.save_as_mainfile(filepath=str(blenddir/(name+'.blend')),compress=True)
 graph=bpy.context.evaluated_depsgraph_get()
 keys={};idx=[]
 for ob in bpy.context.scene.objects:
  eo=ob.evaluated_get(graph);m=eo.to_mesh();m.calc_loop_triangles()
  world=eo.matrix_world;normal=world.to_3x3().inverted().transposed()
  layer=m.uv_layers.active
  for tri in m.loop_triangles:
   if tri.area<1e-10:continue
   for i in tri.loops:
    pos=web(world@m.vertices[m.loops[i].vertex_index].co)
    norm=web((normal@m.corner_normals[i].vector).normalized())
    uv=layer.data[i].uv if layer and (ob['slot'] in (0,9) or name=='Vela') else (0.,0.)
    key=struct.pack('<3h3bB2H',*[round(v*8000) for v in pos],*[round(min(1,max(-1,v))*127) for v in norm],ob['slot'],*[round(min(1,max(0,v))*65535) for v in uv])
    idx.append(keys.setdefault(key,len(keys)))
  eo.to_mesh_clear()
 assert len(keys)<65536,(name,len(keys))
 (meshdir/(name+'.bin')).write_bytes(struct.pack('<II',len(keys),len(idx))+b''.join(keys)+struct.pack('<%dH'%len(idx),*idx))
 print(name,len(keys),'vertices',len(idx)//3,'triangles')
reset()
turn('Drawn aluminium shell',[(.535,-1.474,1),(.552,-1.426,.983),(.6,-1.39,.973),(.63,-1.34,.958),(.64,-1.27,.94),(.64,1.26,.06),(.633,1.31,.048),(.6,1.376,.035),(.557,1.427,.017),(.55,1.476,0)],0,96)
turn('Concave base',[(0,-1.343,0),(.26,-1.361,0),(.397,-1.403,0),(.451,-1.465,0),(.471,-1.505,0),(.52,-1.51,0),(.548,-1.49,0),(.555,-1.44,0)],1,80)
turn('Stamped lid',[(.553,1.47,0),(.556,1.507,0),(.529,1.508,0),(.51,1.488,0),(.498,1.449,0),(.475,1.443,0),(.45,1.466,0),(0,1.466,0)],1,88)
ring('Rolled seam',(0,1.5,0),.543,.024,1)
ring('Score line',(0,1.468,.255),.174,.007,3,'y',1.21,40)
cyl('Scored lid',(0,1.468,.255),.166,.004,1,'y',40,1.21)
ring('Pull tab',(0,1.509,-.162),.134,.036,1,'y',.81,40)
box('Tongue',(0,1.502,.049),(.247,.03,.22),1,.014)
cyl('Rivet',(0,1.52,.012),.052,.024,1,'y',24)
ring('Rivet lip',(0,1.532,.012),.045,.006,3,n=24)
save('Zesto')
reset()
# Large format cinema camera. Lens optical axis +Z.
box('Magnesium chassis',(0,0,-.53),(1.4,1.28,1.23),3,.095)
box('Sensor housing',(0,0,.094),(1.31,1.21,.15),2,.04)
box('Battery plate',(0,0,-1.165),(1.25,1.14,.13),1,.03)
box('V mount battery',(0,0,-1.393),(1.17,1.16,.415),10,.065)
for j in range(8):
 box('Heat sink',(.704,.438-j*.09,-.94),(.023,.055,.266),2,.008)
 box('Vent',(-.706,.42-j*.105,-.52),(.015,.056,.82),2,.004)
for x in [-.55,.55]:
 for y in [-.495,.495]:
  cyl('Socket',(x,y,.175),.041,.026,1,n=12);cyl('Hex recess',(x,y,.192),.024,.01,2,n=6)
for j,(z,r,l,m) in enumerate([(.22,.54,.118,1),(.3,.522,.08,2),(.356,.53,.04,5),(.46,.51,.17,3),(.592,.55,.112,10),(.766,.526,.25,2),(.93,.556,.105,10),(1.074,.552,.186,3),(1.17,.578,.037,1),(1.242,.625,.115,2),(1.322,.633,.05,3),(1.35,.61,.04,2),(1.38,.516,.03,3),(1.401,.474,.026,2)]):
 cyl('Lens barrel %02d'%j,(0,0,z),r,l,m,n=56)
for z in [.59,.93]:
 for j in range(56):
  t=2*pi*j/56
  rod('Focus gear',(.555*cos(t),.555*sin(t),z-.055),(.555*cos(t),.555*sin(t),z+.055),.018,3,5)
for j in range(64):
 a=j*pi/32
 rod('Focus scale',(.529*cos(a),.529*sin(a),.68),(.529*cos(a),.529*sin(a),.77 if j%4==0 else .722),.006,6 if j%4 else 5,4)
turn('Coated front glass',[(.465,1.412,0),(.416,1.438,0),(.316,1.469,0),(.19,1.492,0),(0,1.501,0)],4,64,'z')
for x in [-.3,.3]:
 cyl('Rig rod',(x,-.768,-.04),.046,2.67,1,n=16)
 cyl('Rod plug',(x,-.768,1.3),.035,.01,2,n=12)
box('Baseplate',(0,-.7,-.32),(1.15,.15,1.32),2,.03)
box('Dovetail',(0,-.847,-.32),(.98,.106,1.42),3,.026)
for z in [-.93,-.06]:box('Handle foot',(0,.765,z),(.26,.315,.235),2,.043)
box('Handle',(0,.977,-.526),(.32,.18,1.42),3,.06)
for j in range(9):cyl('Thread insert',(0,1.071,-1.07+j*.14),.043,.018,2,'y',12)
box('Side display bezel',(.728,.139,-.359),(.079,.539,.792),2,.035)
screen((.77,.14,-.36),.71,.424,True)
for j in range(5):cyl('Function key',(.724,-.249,-.09-j*.133),.042,.053,6 if j else 5,'x',16)
cyl('Record',(.725,-.442,-.16),.105,.057,2,'x',24)
cyl('Record lamp',(.76,-.442,-.16),.084,.022,5,'x',24)
for j in range(3):cyl('Jack',(.718,-.44,-.43-j*.185),.07,.042,1,'x',12)
for j in range(7):box('Battery grip',(0,.42-j*.137,-1.603),(.89,.031,.03),3,.007)
save('Forma')
reset()
turn('Atmosphere',[(sin(j*pi/56),-cos(j*pi/56),j/56) for j in range(57)],0,96)
turn('Ice belt',[(1.12,0,0),(1.96,0,1)],1,128)
save('Vela')
reset()
# Deep space mapping satellite
box('Service module',(0,0,0),(.885,.87,.88),7,.055)
for y in [-.44,.44]:
 box('Deck',(0,y,0),(.932,.048,.928),1,.014)
for side in [-1,1]:
 for x in [-.38,0,.38]:
  box('Longeron',(x,0,.448*side),(.024,.85,.034),1)
 for y in [-.286,.286]:
  box('Stringer',(0,y,.452*side),(.855,.027,.027),1)
 cyl('Drive',(side*.55,0,0),.145,.32,1,'x',24)
 cyl('Hinge',(side*.728,0,0),.079,.2,7,'x',16)
 for j in range(3):
  x=side*(1.04+.548*j)
  box('Panel frame',(x,0,0),(.538,1.001,.042),1,.012)
  for z in [-.025,.025]:
   box('Photovoltaics',(x,0,z),(.506,.963,.009),8)
   for row in range(1,10):box('Cell busbar',(x,row*.0963-.482,z*1.266),(.51,.005,.006),6)
   for col in range(1,5):box('Cell rail',(x+col*.1012-.253,0,z*1.266),(.004,.966,.006),1)
 for z in [-.31,.31]:
  cyl('Thruster',(side*.318,-.516,z),.087,.14,3,'y',16)
  cyl('Nozzle',(side*.318,-.594,z),.06,.025,2,'y',16)
 rod('Whip antenna',(side*.36,.43,-.24),(side*.68,1.08,-.54),.012,1)
cyl('Antenna drive',(0,.527,0),.153,.17,2,'y',28)
turn('High gain dish',[(0,.54,0),(.15,.55,0),(.32,.604,0),(.47,.68,0),(.52,.73,0),(.515,.752,0),(.46,.706,0),(.31,.636,0),(.15,.59,0),(0,.577,0)],6,48)
for j in range(3):
 t=j*2*pi/3;rod('Dish strut',(.43*cos(t),.7,.43*sin(t)),(0,1.039,0),.012,3)
cyl('Feed horn',(0,1.04,0),.064,.12,7,'y',20)
for z,r,m in [(.495,.244,3),(.58,.208,6),(.663,.196,2),(.715,.169,4)]:
 cyl('Imaging optics',(0,0,z),r,.095,m)
cyl('Tracking beacon',(.318,.349,.48),.04,.034,5)
save('Scout')
