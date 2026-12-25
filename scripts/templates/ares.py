"""Build with Blender 5.2 in background from the project root.
Generate the ARES geology, architecture, species, and compact web meshes.
The Blender scene uses Z up. Parameter space and web export use Y up.
"""
import bpy, math, os, random, struct, gzip
from mathutils.bvhtree import BVHTree
from math import pi, sin, cos, sqrt, exp, atan2
from mathutils import Vector, noise
from pathlib import Path
out=Path.cwd()/'templates/models'
random.seed(421)
noise.seed_set(81)
rnd=random.random
tau=pi*2
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
palette={'dust':'AD5534','lava':'563229','rock':'432F2C','stone':'463A36','brass':'B97744','iron':'252129','light':'FFAD58','emit':'FFF3D2','skin':'887162','bone':'DBC092','eye':'FF611C','black':'17111A','suit':'E0CBAD','jade':'53CEBB'}
palette.update(ceramic='E1D9C5',oxide='E6551B',glazing='09202B',carbon='24242B')
palette['gold']='C7873B'
mats={}
for n,v in palette.items():
    m=bpy.data.materials.new(n);m.use_nodes=True
    rgb=[(q/255)**2.2 for q in bytes.fromhex(v)]+[1]
    m.diffuse_color=rgb
    shader=m.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=rgb
    if n in ['light','eye','emit','jade']:
        shader.inputs['Emission Color'].default_value=rgb
        shader.inputs['Emission Strength'].default_value=6
    if n=='gold':shader.inputs['Roughness'].default_value=.11
    if n in ['iron','brass','gold']:shader.inputs['Metallic'].default_value=.72
    mats[n]=m
groups={}
def layer(name,loc=(0,0,0)):
    global group
    group=name
    collection=bpy.data.collections.new(name)
    scene.collection.children.link(collection)
    groups[name]=(collection,loc)
def vec(p):return Vector((p[0],-p[2],p[1]))
def part(name,vs,fs,mat,bevel=0,smooth=True):
    me=bpy.data.meshes.new(name)
    me.from_pydata([vec(p) for p in vs],[],fs)
    me.update()
    ob=bpy.data.objects.new(name,me);collection,loc=groups[group];collection.objects.link(ob)
    ob.location=vec(loc);me.materials.append(mats[mat])
    if smooth:me.polygons.foreach_set("use_smooth",[True]*len(me.polygons))
    if bevel:
        b=ob.modifiers.new('Light-catching chamfer','BEVEL');b.width=bevel;b.segments=2
        b.limit_method='ANGLE';b.angle_limit=.58
    return ob
def grid(name,mat,n,m,fn,reverse=False):
    vs=[fn(i/n,j/m) for i in range(n+1) for j in range(m+1)]
    faces=[]
    for i in range(n):
        for j in range(m):
            a=i*(m+1)+j;b=a+m+1;f=(a,b,b+1,a+1)
            faces.append(f[::-1] if reverse else f)
    ob=part(name,vs,faces,mat)
    if name in ('Node','Mantle'):ob['stream']=(n,m+1,m+1)
    return ob
def ball(mat,p,s,rot=0,n=16,groove=0):
    def point(u,v):
        a=tau*u;b=pi*(v-.5);k=1+groove*cos(12*a)*cos(b)**2
        x=s[0]*cos(a)*cos(b)*k;y=s[1]*sin(b);z=s[2]*sin(a)*cos(b)*k
        return p[0]+x*cos(rot)-y*sin(rot),p[1]+x*sin(rot)+y*cos(rot),p[2]+z
    return grid('Node',mat,n,n//2,point,True)
def tube(mat,path,width,sides=8,flat=1):
    v=[];fs=[];pts=[Vector(q) for q in path];up=Vector((0,0,1))
    for i,p in enumerate(pts):
        tang=(pts[min(len(pts)-1,i+1)]-pts[max(i-1,0)]).normalized()
        if abs(tang.dot(up))>.985:up=Vector((1,0,0))
        left=tang.cross(up).normalized();up=left.cross(tang).normalized()
        r=width[i] if isinstance(width,list) else width
        for j in range(sides):
            a=j*tau/sides
            v.append(p+left*r*cos(a)+up*r*flat*sin(a))
            if i:
                k=(i-1)*sides;h=(j+1)%sides
                fs.append((k+j,k+j+sides,k+h+sides,k+h))
    fs.extend([tuple(range(sides)),tuple(range(len(v)-1,len(v)-sides-1,-1))])
    ob=part('Spine',v,fs,mat)
    ob['stream']=(sides,1,len(path))
    return ob
def poly(mat,xy,z,d,bevel=.022,name="Lithic plate"):
    n=len(xy);verts=[(x,y,z+q*d) for q in [-.5,.5] for x,y in xy]
    faces=[tuple(reversed(range(n))),tuple(range(n,n*2))]
    faces+=[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    return part(name,verts,faces,mat,bevel,False)
def ring(mat,r,w,y,h,n=64,a=0,b=tau,vertical=False):
    vs=[];fs=[]
    for i in range(n+1):
        t=a+(b-a)*i/n
        for rr,yy in [(r-w/2,y-h/2),(r-w/2,y+h/2),(r+w/2,y+h/2),(r+w/2,y-h/2)]:
            x,z=rr*cos(t),rr*sin(t)
            vs.append((x,z,yy) if vertical else (x,yy,z))
        if i:
            for j in range(4):
                k=(i-1)*4;m=(j+1)%4
                fs.append((k+j,k+j+4,k+m+4,k+m))
    fs.extend([(0,1,2,3),tuple(reversed(range(n*4,n*4+4)))])
    return part("Orbital segment",vs,fs,mat,0,False)
def smooth(a,b,x):
    t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)
def field(x,z):return noise.noise(Vector((x,z,.371)),noise_basis='PERLIN_ORIGINAL')
def surface(x,z):
    r=math.hypot(x,z)
    q=field(x*.071,z*.08)
    fold=field(.033*x+.17*q,.046*z)
    shelf=smooth(7,31,r)
    high=3.2+9*fold+q*1.4+4.3*smooth(.1,.24,fold)
    mass=0
    for cx,cz,w,t in [(-22,-10,9,9),(23,-24,12,13),(-4,-44,14,5),(8,-15,4,3),(-13,6,6,3.6),(17,4,3,4)]:
        mass+=t*smooth(1.5,.58,math.hypot(x-cx,(z-cz)*1.32)/w+.31*q)
    relief=0
    for j in range(6):
        k=2**j;relief+=field(x*.39*k+q*.49,z*.6*k)*(.47**j)
    summit=shelf*(high*.78+mass*.91+relief*1.31)
    summit+=shelf*(.25*sin(summit*2.72)+.076*sin(summit*9.32))
    summit+=shelf*field(x*.64,z*.72)*.39
    # The impact pushed gravel into two berms and excavated a shallow trough.
    track=abs(z-1.67-.09*(x-5.51)+.065*field(4*x,3*z))
    wake=smooth(3.32,4.19,x)*smooth(13,8,x)
    summit+=wake*(.165*exp(-((track-.91)/.24)**2)-.159*exp(-(track/.77)**2))
    summit+=.155*exp(-((x-4.15)/1.38)**2-((z-2.24)/.39)**2)
    return summit+.091*shelf*sin(summit*5)+smooth(2.7,6,r)*(.43*q+.28*relief-.35+.13*sin(x+z))+.051*relief
# Keep both soles in contact with the small patch chosen for the EVA.
stance=surface(-2.86,3.91)
def H(x,z):
    u=smooth(.29,.68,math.hypot(x+2.86,z-3.91))
    return stance*(1-u)+u*surface(x,z)
layer('ground')
def axis(t):
    u=2*t-1
    return u*(12+61*u*u)
grid('Eroded basalt caldera','dust',318,318,lambda u,v:(axis(u),H(axis(u),axis(v)),axis(v)),True)
# Talus chunks share their silhouette with the floating fragments.
import bmesh
def crag(center,scale,mat,res=1):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=res,radius=1);bm.verts.index_update()
    vs=[];angle=rnd()*tau
    for vert in bm.verts:
        x,y,z=vert.co;d=.87+.21*rnd()+.112*field(2*x,2*y+z)
        vs.append((center[0]+(x*cos(angle)+z*sin(angle))*scale[0]*d,center[1]+(.78*y+.11*sin(y*5))*scale[1]*d,center[2]+(z*cos(angle)-x*sin(angle))*scale[2]*d))
    fs=[tuple(v.index for v in f.verts) for f in bm.faces];bm.free()
    return part('Regolith',vs,fs,mat,0,False)
for i in range(1100):
    a=rnd()*tau;r=3.4+16*rnd()**1.7
    x,z=r*sin(a),r*cos(a);sz=.028+rnd()**5*(.12+.067*r)
    if abs(x)<1.8 and z>1:sz*=.24
    if 3.2<x<9 and abs(z-1.67)<1.85:sz*=.14
    if math.hypot(x+2.86,z-3.91)<1.45:sz*=.052
    crag((x,H(x,z)-.08*sz,z),(sz,sz*(.35+rnd()*.73),sz*.9),random.choice(['lava','rock']),1 if sz<.17 else (2 if sz<.55 else 3))
for i in range(860):
    a=rnd()*tau;r=3.39+rnd()*10.86
    x,z=r*cos(a),r*sin(a);q=.014+rnd()**2*.108
    if math.hypot(x+2.86,z-3.91)<.92:q*=.16
    crag((x,H(x,z),z),(q*1.41,q*.63,q),'lava' if i%2 else 'rock')
layer('plinth')
for r,w,y,h,m in [(2.93,.82,.05,.21,'rock'),(2.43,.58,.17,.26,'iron'),(2.1,.12,.21,.06,'brass'),(2.7,.044,.318,.036,'light'),(1.83,.26,.13,.2,'iron'),(1.57,.033,.24,.02,'emit'),(.79,1.56,.09,.16,'black')]:
    ring(m,r,w,y,h,96)
for j in range(36):
    a=j*tau/36
    ring('stone',3.02,.86,.185,.26,4,a,a+.15)
    ring('brass' if j%3 else 'light',3.06,.43,.321,.028,1,a+.05,a+.06)
# Two offset carved stele halves, layered seams and recessed emissive circuitry.
for side in [-1,1]:
    layer("left" if side<0 else "right")
    for row,(lo,hi) in enumerate([(.58,1.28),(1.31,4.68),(4.715,5.52),(5.55,6.07)]):
        def extent(y):return 1.53-.066*y-.84*max(0,y-5.44)-.86*max(0,1.33-y)
        x=.059+.012*row
        polygon=[(x,lo),(extent(lo)-.12,lo),(extent(lo),lo+.105),(extent(hi),hi-.06),(extent(hi)-.09,hi),(x,hi)]
        def plate(mat,pts,z,d,b=.012):
            pts=[(side*x,y) for x,y in pts]
            return poly(mat,pts if side==1 else pts[::-1],z,d,b)
        plate('iron',polygon,0,1.19,.055)
        plate('stone',[(u*.95+.01,mix) for u,mix in polygon],.608,.092,.021)
        plate('light',[(x-.023,lo+.01),(x+.018,lo+.01),(x+.018,hi-.01),(x-.023,hi-.01)],.02,1.25,.006)
        for j in range(6):
            xx=.18+j*.063
            plate('brass' if j%3 else 'black',[(xx,lo+.045),(xx+.017,lo+.045),(xx+.017,hi-.045),(xx,hi-.045)],.662,.024,.003)
        if row==1:
            for n in range(25):
                xx=.77+.007*n;yy=1.63+n*.107
                plate('light' if n%7==0 else 'brass',[(xx,yy),(xx+.11+.11*rnd(),yy),(xx+.12,yy+.014),(xx,yy+.014)],.665,.014,.002)
            for n in range(4):
                xx=.64+n*.1
                plate('iron',[(xx,1.5),(xx+.055,1.5),(xx+.222,4.42),(xx+.197,4.42)],-.635,.11)
    for i in range(26):
        y=1.42+i*.119
        x=1.52-y*.066
        plate('brass' if i%8==0 else 'black',[(x-.133,y),(x+.019,y+.01),(x+.018,y+.062),(x-.143,y+.052)],.265,.72,.006)
        if i%2==0:ball('brass',(side*(x-.21),y,.661),(.023,.023,.015),n=8)
    for i in range(3):
        x=.491+i*.044
        plate('black',[(x,1.47),(x+.03,1.48),(x+.03,4.42),(x,4.45)],.67,.02,.004)
    for j in range(5):
        a=.61+j*1.1
        tube('brass',[(side*.88,a,-.63),(side*1.4,a+.21,-.82),(side*1.31,a+.42,-.24)],.05)
layer('crown',(0,3.28,-.92))
for j in range(24):
    a=tau*j/24
    ring('iron',2.62,.18,0,.36,8,a,a+.248,True)
    ring('brass',2.76,.038,0,.26,8,a,a+.25,True)
    ring('light',2.516,.035,.18,.042,8,a,a+.25,True)
    for k in range(4):
        ang=a+.033+k*.055
        ring('emit' if j%4==0 else 'brass',2.61,.082,.192,.026,1,ang,ang+.008,True)
# Crown castellations and locking studs
for i in range(48):
    a=tau*i/48
    ring('iron',2.861,.183,.012,.29,2,a+.01,a+.074,True)
    ring('brass',2.795,.136,.197,.058,2,a+.015,a+.033,True)
# EVA assembly, working in the local coordinate system of the suit.
layer('crew',(-2.86,H(-2.86,3.91)-.009,3.91))
def case(mat,x,y,z,w,h,l,b=.002):
    return poly(mat,[(x-w*.5,y-h*.5),(x+w*.5,y-h*.5),(x+w*.5,y+h*.5),(x-w*.5,y+h*.5)],z,l,b,'EVA | fitting')
def sleeve(mat,a,b,r,flutes=5,depth=.085,flat=.94):
    p=Vector(a);v=Vector(b)-p
    axis=v.normalized();u=axis.cross(Vector((0,0,1))).normalized();w=axis.cross(u)
    def fn(s,t):
        phi=s*tau
        fold=sin(tau*flutes*t+1.31*sin(2*phi+4*t)+.76*cos(phi+10*t)+.57*cos(13*t+phi*4))
        k=(1+depth*(.59*fold+.32*sin(3*phi+t*8)+.22*cos(phi*5-3*t)+.27*sin(8*phi+t*16)+.16*cos(3*phi-45*t)))*((1-t)*r[0]+t*r[1])
        return p+v*t+k*(u*cos(phi)+w*flat*sin(phi))
    grid('Woven pressure layer',mat,18,flutes*5,fn)
def socket(mat,p,q,r):
    tube(mat,[p,q],r,24)
def trim(mat,p,q,r):tube(mat,[p,q],r,10)
# Life support unit with a recessed service hatch and twin oxygen tanks
case('carbon',0,.389,-.093,.169,.217,.099,.015)
case('suit',0,.413,-.119,.148,.164,.067,.011)
case('iron',0,.413,-.153,.127,.138,.009)
case('suit',0,.449,-.16,.108,.048,.009)
case('oxide',0,.442,-.165,.106,.009,.003)
for j in range(9):case('carbon',0,.358+.0065*j,-.16,.098,.003,.009,.0007)
trim('iron',(-.064,.474,-.131),(-.072,.614,-.132),.0021)
trim('black',(-.064,.474,-.131),(-.066,.52,-.131),.004)
ball('eye',(-.072,.614,-.132),(.003,)*3,n=8)
for d in [-1,1]:
    x=.079*d
    socket('suit',(x,.317,-.103),(x,.464,-.103),.024)
    for y in [.318,.448]:socket('iron',(x,y,-.103),(x,y+.014,-.103),.025)
    for y in [.343,.419]:socket('oxide',(x,y,-.103),(x,y+.01,-.103),.0244)
    ball('iron',(x,.461,-.103),(.022,.018,.022))
    trim('emit',(x,.424,-.124),(x,.405,-.124),.002)
# Pressure bladder and waist bearings
ball('carbon',(0,.32,0),(.084,.069,.059),n=24)
sleeve('suit',(0,.291,0),(0,.44,0),(.077,.096),8,.065,.73)
ball('suit',(0,.414,0),(.104,.08,.065),n=30)
for y,r,m in [(.305,.081,'iron'),(.317,.084,'carbon'),(.327,.082,'suit')]:
    tube(m,[(0,y,0),(0,y+.012,0)],r,24,.78)
case('iron',0,.321,.068,.066,.034,.014,.004)
case('brass',0,.321,.078,.034,.018,.007)
case('carbon',0,.413,.064,.124,.086,.026,.008)
case('suit',0,.413,.077,.114,.077,.015,.006)
case('iron',-.012,.418,.087,.072,.041,.007)
case('glazing',-.012,.419,.091,.061,.032,.003)
for j in range(3):
    case('jade',-.026,.414+j*.005,.094,.023+.008*cos(j*3),.0016,.001,0)
    case(['light','carbon','iron'][j],.038,.432-j*.013,.089,.012,.007,.008)
case('oxide',0,.385,.086,.092,.007,.003)
# Pressurised neck seal, double helmet shell and metalised faceplate
for y,r,m in [(.468,.071,'iron'),(.478,.071,'suit'),(.486,.067,'carbon'),(.494,.064,'brass')]:
    socket(m,(0,y,0),(0,y+.009,0),r)
ball('suit',(0,.552,.005),(.079,.078,.078),n=44)
ball('carbon',(0,.551,.027),(.0785,.068,.078),n=40)
ball('gold',(0,.552,.036),(.0745,.059,.071),n=52)
# Crown guard with a gasket above the visor
for k in range(2):
    pts=[(.074*cos(a),.563+.051*sin(a),.047+.024*sin(a)) for a in [i*pi/36 for i in range(37)]]
    tube('suit' if k==0 else 'iron',[(x,y+.007*k,z-.002*k) for x,y,z in pts],.004,10)
for j in range(4):case('carbon',-.022+.014*j,.453,.084,.007,.003,.002,0)
for j in range(3):
    path=[]
    for k in range(65):
        a=k*tau/64
        path.append((cos(a)*(.069+j*.002),.55+(.051+j*.002)*sin(a),.066+.005*cos(2*a)-.003*j))
    tube(['iron','brass','carbon'][j],path,.0021,8)
for d in [-1,1]:
    socket('iron',(d*.069,.551,.005),(d*.081,.551,.005),.028)
    socket('suit',(d*.08,.551,.005),(d*.086,.551,.005),.021)
    socket('carbon',(d*.085,.551,.005),(d*.087,.551,.005),.011)
    case('iron',d*.054,.601,.036,.039,.022,.038,.005)
    case('emit',d*.054,.601,.057,.029,.011,.004)
    case('carbon',d*.061,.364,.044,.028,.035,.026)
    socket('brass',(d*.061,.364,.056),(d*.061,.364,.068),.012)
    path=[(d*(.061+.041*sin(t*pi)+.012*t),.364-.042*sin(t*pi*1.2)-.029*t,.068+.047*sin(t*tau)-.15*t) for t in [i/36 for i in range(37)]]
    tube('carbon',path,[.0082+.0014*cos(i*pi) for i in range(37)],12)
    tube('oxide',[(x+d*.006,y+.004,z) for x,y,z in path],.0025,6)
    # Load-bearing webbing, brass release latches and outer seam piping.
    tube('iron',[(d*.062,.343,.052),(d*.068,.409,.058),(d*.067,.452,.05),(d*.072,.475,.029),(d*.074,.468,-.063)],.009,8,.42)
    case('brass',d*.066,.383,.062,.015,.009,.006,.001)
    case('carbon',d*.066,.383,.065,.008,.004,.003,0)
    for j in range(3):
        case('iron',d*.078,.355+j*.028,-.155,.016,.01,.007)
    # articulated shoulders and cuffs, one arm bent to check the wrist gauge
    shoulder=(d*.103,.435,0);elbow=(d*.136,.332,.012 if d==1 else -.011)
    cuff=(d*.098,.364,.139) if d==1 else (d*.138,.247,.033)
    ball('carbon',shoulder,(.044,.048,.048))
    ball('suit',(d*.112,.432,.004),(.043,.049,.046),n=24)
    sleeve('suit',shoulder,elbow,(.039,.031),6,.108)
    def strip(a,b,t,width,r,mat):
        v=Vector(b)-Vector(a);start=Vector(a)+v*t
        socket(mat,start,start+width*v,r)
    strip(shoulder,elbow,.312,.125,.042,'oxide')
    strip(shoulder,elbow,.463,.044,.04,'carbon')
    ball('carbon',elbow,(.034,.036,.037))
    ball('iron',(d*.149,.336,elbow[2]),(.026,.032,.034),n=18)
    ball('suit',(d*.165,.336,elbow[2]),(.012,.021,.026),n=16)
    # Arm patch with embroidered chevron
    ball('carbon',(d*.132,.444,.035),(.018,.017,.006),n=16)
    trim('suit',(d*.124,.438,.041),(d*.131,.451,.041),.0019)
    trim('suit',(d*.131,.451,.041),(d*.14,.438,.041),.0019)
    trim('oxide',(d*.134,.45,.041),(d*.142,.438,.041),.0014)
    sleeve('suit',elbow,cuff,(.033,.025),5,.145)
    for t,m,r in [(.73,'iron',.031),(.82,'oxide',.03),(.91,'carbon',.028)]:
        strip(elbow,cuff,t,.095,r,m)
    if d==1:
        case('iron',.112,.386,.114,.056,.023,.038,.006)
        case('jade',.112,.398,.114,.039,.002,.021,0)
    hand=Vector(cuff)+(Vector(cuff)-Vector(elbow)).normalized()*.023
    ball('suit',hand,(.026,.031,.023))
    for k in range(4):
        x,y,z=hand
        q=.011*(k-1.5)
        if d==1:f=[(x+q,y,z+.008),(x+q-.006,y,z+.025),(x+q-.012,y-.013,z+.036),(x+q-.015,y-.024,z+.032)]
        else:f=[(x,y,z+q),(x-.001,y-.024,z+q),(x+.003,y-.038,z+q),(x+.015,y-.045,z+q)]
        tube('suit',f[:3],[.007,.006,.005],8);tube('carbon',f[2:],.0056,8)
    tube('carbon',[hand,hand+Vector((-.025*d,.001,.012)),hand+Vector((-.026*d,-.015,.02))],[.009,.008,.005])
    # Stable staggered stance, knee cups, boot gaiters and tread
    x=d*.064;z=d*.047
    hip=(d*.045,.291,0);knee=(d*.059,.165,z+.018);ankle=(x,.047,z)
    sleeve('suit',hip,knee,(.045,.036),7,.094)
    strip(hip,knee,.12,.112,.046,'iron')
    case('suit',d*.069,.234,z*.76+.031,.056,.066,.034,.007)
    case('iron',d*.069,.243,z*.76+.049,.049,.005,.002)
    sleeve('suit',knee,ankle,(.035,.03),7,.137)
    ball('carbon',knee,(.039,.044,.038))
    case('iron',knee[0],.165,knee[2]+.032,.061,.053,.021,.01)
    case('suit',knee[0],.166,knee[2]+.043,.049,.039,.013,.007)
    strip(knee,ankle,.41,.12,.037,'oxide')
    strip(knee,ankle,.73,.16,.038,'iron')
    case('suit',x,.041,z+.019,.072,.069,.112,.017)
    case('carbon',x,.026,z+.029,.078,.04,.138,.011)
    case('iron',x,.011,z+.028,.079,.012,.138)
    for i in range(3):
        case('carbon',knee[0],.156+i*.007,knee[2]+.05,.029,.002,.001,0)
    for k in range(2):
        trim('iron',(x-.027,.061+k*.012,z+.061),(x+.027,.069+k*.01,z+.061),.0023)
        case('suit',x,.029+k*.005,z+.098,.042,.0018,.0018,0)
    for k in range(9):case('carbon',x,.005,z-.031+.015*k,.078,.009,.01,.001)
layer('shard')
crag((0,0,0),(1,1.2,.9),'stone',2)
# VESPER: a bipedal drifter with fluted bone fans, chitin and sensory barbels.
layer('vesper',(12,3,0))
ball('skin',(0,.035,0),(.445,.806,.39),n=36,groove=.05)
ball('black',(0,.889,.046),(.506,.623,.423),n=40,groove=.025)
ball('skin',(0,1.16,-.029),(.551,.55,.46),n=36,groove=.052)
ball('bone',(0,.82,.415),(.098,.288,.107),n=24)
for d in [-1,1]:
    ball('bone',(d*.32,1.167,.27),(.338,.51,.146),-d*.467,32,.04)
    ball('black',(d*.266,.887,.412),(.277,.143,.102),d*.38,32)
    ball('eye',(d*.256,.89,.493),(.192,.058,.031),d*.37,28)
    ball('emit',(d*.226,.886,.52),(.035,.064,.024),d*.37)
    for k in range(4):
        ball('light',(d*(.22+.066*k),1.076+k*.027,.424),(.014,.02,.018),0,10)
    # Interlocking mandibles, cheek lamellae and articulated sternal plates.
    for j in range(5):
        w=.31-.037*j;y=.749-.042*j
        tube('bone',[(d*w,y,.384),(d*(w-.047),y-.064,.467),(d*.096,y-.081,.486),(d*.044,y-.081,.451)],[.029,.022,.015,.003],9)
        tube('skin',[(d*.246,.44-.112*j,.242),(d*.393,.379-.112*j,.168),(d*.421,.248-.112*j,-.029),(d*.237,.109-.112*j,-.287)],[.041,.045,.028,.011],9)
    tube('bone',[(d*.227,.744,.44),(d*.177,.58,.52),(d*.102,.49,.533),(d*.051,.517,.556)],[.041,.031,.018,.001],12)
    for j in range(7):
        def crown(u,j=j):
            return (d*(.34+(.96-.088*j)*u**.7),1.04+.07*j+(.95+.07*j)*u-.21*sin(pi*u),.13-.066*j-.43*u*u)
        tube('bone' if j%2==0 else 'skin',[crown(i/15) for i in range(16)],[.114*(1-i/15)**.79+.002 for i in range(16)],10,.64)
        if j<6:
            grid('Crown web','skin',16,3,lambda u,v:tuple(a*(1-v)+v*b for a,b in zip(crown(u*.95,j),crown(u*.95,j+1))))
    for i in range(6):
        y=.365-i*.125
        ball('bone',(d*(.183-i*.012),y,.306),(.24-i*.012,.082,.081),d*.34,22)
    ball('skin',(d*.507,.313,-.03),(.29,.347,.28),d*-.41,24,.066)
    for i in range(4):
        ball('bone',(d*(.48+i*.112),.449-i*.136,.035),(.218,.267,.246),d*.68,20,.026)
    tube('skin',[(d*.67,.145,0),(d*.93,-.27,-.121),(d*1.018,-.488,-.096),(d*1.154,-.862,.328)],[.194,.124,.131,.072],16)
    ball('bone',(d*1.111,-.644,.085),(.158,.338,.178),d*.236,20,.09)
    for j in range(4):
        tube('bone',[(d*(1.125+j*.032),-.876,.328),(d*(1.17+j*.065),-1.152,.391),(d*(1.07+j*.06),-1.37+j*.06,.54)],[.047,.036,.004],8)
    ball('skin',(d*.307,-.756,-.087),(.247,.438,.28),d*.41,22,.054)
    tube('skin',[(d*.295,-.63,-.066),(d*.493,-1.131,.123),(d*.462,-1.62,-.104),(d*.318,-1.966,.011)],[.181,.169,.092,.057],16)
    ball('bone',(d*.483,-1.19,.091),(.151,.344,.141),d*.13,24,.06)
    for j in range(3):
        tube('bone',[(d*.318,-1.919,0),(d*(.26+.067*j),-2.076,.115),(d*(.223+.09*j),-2.13,.299)],[.043,.038,.002])
    for k in range(4):
        tube('light' if k==0 else 'skin',[(d*(.32+.254*sin(q*pi)*sin(k+q*5)+q*(.9+.2*k)),.728-2.339*q,.09-.537*q+.27*cos(6*q+k)) for q in [i/29 for i in range(30)]],[.034*(1-i/30) for i in range(30)])
for j in range(16):
    ball('brass',(0,.5-j*.102,-.374),(.119,.072,.089),n=12)
# NEMORA: a buoyant siphonophore. Scalloped mantle, organ sacs, long filaments.
for side in [-1,1]:
    for j in range(6):
        y=.49-j*.115
        tube('skin',[(side*.32,y,.172),(side*.411,y-.062,.102),(side*.422,y-.19,-.068),(side*.241,y-.311,-.264)],[.061,.051,.037,.013],9)
    for i in range(5):
        a=.42+i*.087
        ball('bone',(side*(.104+.048*i),a,.382),(.045,.066,.053),side*.35,12)
    for i in range(5):
        pts=[(side*(.371+.191*u+.14*i*u),1.24+.69*u-.38*u*u,.371-.37*u) for u in [k/12 for k in range(13)]]
        tube('brass',pts,[.021*(1-.92*k/12) for k in range(13)],6)
layer('nemora',(-12,3,0))
def veil(a,u):
    r=(1.46+.105*cos(14*a)*u)*sin(u*1.83)
    return r*cos(a),.42+1.44*cos(u*1.91)+.16*sin(7*a+u)*u**3,r*sin(a)
grid('Mantle','skin',126,25,lambda u,v:veil(tau*u,v))
for i in range(28):
    a=tau*i/28
    tube('bone' if i%2 else 'jade',[veil(a,j/22) for j in range(23)],[.014+.036*(j/22)**2 for j in range(23)],7)
    def strand(u):
        r=1.24*(1-u*.42)+.18*sin(u*7+i)+.42*u**3
        return r*cos(a+u*.43)+.3*sin(7*u+i)*u,.07-u*(1.95+.6*cos(4*a)),r*sin(a+u*.43)+.25*u*cos(6*u)
    tube('jade' if i%4==0 else 'bone' if i%2 else 'skin',[strand(j/32) for j in range(33)],[.07*(1-j/33)**1.24+.004 for j in range(33)],8)
    for j in range(5):ball('jade',strand(j*.11+.1),(.053,.051,.05),n=8)
    if i%2==0:ball('black',(1.421*cos(a),.423,1.421*sin(a)),(.13,.194,.13),n=14)
    if i%2==0:ball('emit',(1.529*cos(a),.437,1.529*sin(a)),(.052,.065,.052),n=10)
ball('jade',(0,.128,0),(.609,.815,.601),n=32,groove=.09)
for k in range(11):
    a=tau*k/11
    tube('skin',[(.37*cos(a+u*5),-.117-2.27*u,.37*sin(a+u*5)) for u in [j/31 for j in range(32)]],[.153*(1-j/32) for j in range(32)],10)
for i in range(14):
    a=i*tau/14
    for j in range(2):
        path=[veil(a+(.025+.157*u)*(-1 if j else 1),.21+.72*u) for u in [k/19 for k in range(20)]]
        tube('bone',path,.019,6)
    for k in range(4):
        pos=veil(a+.11,.62+k*.064)
        ball('jade',pos,(.035,.035,.035),n=8)
# Filamentous gills under the mantle, branching sensory vessels.
for i in range(14):
    a=tau*(i+.5)/14
    for j in [-1,1]:
        def vein(u):
            p=veil(a+j*(.021+.146*u),.374+.566*u)
            return (p[0]*1.018,p[1]+.013,p[2]*1.018)
        tube('jade' if i%3==0 else 'bone',[vein(k/16) for k in range(17)],[.016-.011*k/16 for k in range(17)],6)
    tube('skin',[(cos(a+u*.41)*(.89+.131*sin(u*13)),.38-1.384*u,sin(a+u*.41)*(.89+.131*sin(u*13))) for u in [k/18 for k in range(19)]],[.091*(1-k/19) for k in range(19)],8,.39)
# Segmented descent gate, in the Blender scene beyond the cliffs.
layer('gate',(0,4,-24))
for j in range(12):
    a=tau*j/12
    for r,w,z,d,mat in [(3,.467,0,.65,'iron'),(2.811,.05,.341,.02,'emit'),(3.232,.046,.331,.045,'brass'),(3.346,.087,-.18,.38,'stone')]:
        ring(mat,r,w,z,d,12,a,a+.494,True)
    for k in range(7):
        t=a+.035+k*.064
        ring('brass' if k%3 else 'light',3.021,.12,.346,.028,1,t,t+.007,True)
# Relief details for the lab. Radial panels and conduit runs are modelled in
# local coordinates, so each assembly can move independently in the browser.
layer('podium',(0,-2.92,0))
ring('iron',1.16,2.31,.11,.18,112)
for r,w,y,h,m in [(2.39,.17,.148,.21,'brass'),(2.48,.066,.159,.098,'emit'),(2.565,.096,.14,.145,'iron'),(3.22,1.18,.056,.22,'iron'),(4.55,1.4,.05,.16,'stone'),(3.765,.084,.142,.049,'light'),(5.23,.073,.06,.09,'brass'),(5.41,.023,.041,.04,'light'),(6.89,2.8,-.087,.11,'rock')]:
    ring(m,r,w,y,h,112)
for j in range(32):
    a=j*tau/32
    ring('iron',1.93,.75,.211,.052,7,a+.003,a+.192)
    ring('stone',3.04,.75,.177,.17,6,a+.005,a+.191)
    ring('iron',4.49,1.21,.122,.07,7,a+.005,a+.191)
    for u in [a+.033,a+.155]:
        ball('brass',(3.26*cos(u),.269,3.26*sin(u)),(.03,.012,.03),n=8)
        ring('brass',4.08,.33,.166,.024,1,u,u+.004)
    for k in range(6):
        ang=a+k*.026+.021
        ring('light' if k==1 and j%4==0 else 'black',2.92,.29,.268,.02,1,ang,ang+.014)
    ring('iron',5.89,.98,.016,.11,4,a+.009,a+.184)
    ring('black',3.54,.136,.193,.101,4,a+.013,a+.187)
    ring('light' if j%4==0 else 'brass',3.54,.046,.251,.015,4,a+.031,a+.117)
for j in range(7):
    ring('black',.83+.102*j,.009,.205,.008,96)
layer('hangar',(0,0,0))
for r,w,y,h,m in [(13.8,1.1,.7,10,'iron'),(12.56,.26,-2.6,.37,'brass'),(12.28,.12,-2.46,.12,'light'),(12.83,.41,3.92,.62,'iron'),(12.6,.098,4.32,.063,'light'),(12.86,.38,4.78,.67,'stone'),(12.66,.052,2.89,.14,'brass')]:
    ring(m,r,w,y,h,136)
for j in range(32):
    a=j*tau/32
    for h in [-1.81,1.04,3.27]:
        ring('stone',13.11,.27,h,.72,4,a+.009,a+.189)
        ring('black',12.931,.26,h,.45,4,a+.024,a+.173)
    for r,w,m in [(12.39,.24,'brass'),(12.02,.38,'iron'),(11.82,.047,'light' if j%3==0 else 'brass')]:
        ring(m,r,w,.85,7.69,1,a,a+.021)
    for q in range(4):
        ring('emit' if j%4==1 else 'light',12.79,.045,1.06,.061,1,a+.051+q*.027,a+.068+q*.027)
    tube('iron',[(r*cos(a+.01),h,r*sin(a+.01)) for r,h in [(12.2,2.7),(11.76,3.31),(10.73,4.33),(10.52,5.56)]],.193)
    tube('brass',[(12.27*cos(a+.027+i*.005),-1.21-.22*sin(i/33*pi),12.27*sin(a+.027+i*.005)) for i in range(34)],.035,5)
layer('scanner',(0,3.16,0))
for m,r,w,y,h in [('iron',1.85,.77,.17,.32),('brass',1.41,.074,.12,.21),('emit',1.514,.078,-.044,.051),('light',2.07,.022,-.048,.043),('black',2.27,.23,.14,.39)]:
    ring(m,r,w,y,h,96)
for j in range(36):
    a=tau*j/36
    ring('stone',1.81,.38,-.033,.085,3,a,a+.15)
    ring('brass',1.77,.156,-.091,.033,1,a+.031,a+.05)
    ring('iron',2.24,.32,-.013,.14,3,a+.016,a+.151)

# A carved travelling iris, cable loops and radiator fins on the pressure gates.
layer('mechanism',(0,3,-23.5))
for j in range(12):
    a=j*tau/12
    ring('brass',3.143,.12,.391,.081,9,a+.014,a+.454,True)
    ring('iron',3.29,.324,.321,.31,4,a+.032,a+.16,True)
    ring('iron',2.891,.341,.382,.097,2,a+.377,a+.454,True)
    ring('black',2.71,.057,-.23,.081,13,a+.036,a+.482,True)
    ring('light',2.717,.042,-.169,.072,12,a+.047,a+.343,True)
    for k in range(7):
        u=a+.183+.026*k
        ring('black',3.29,.26,.072,.44,1,u,u+.015,True)
    for r in [3.41,3.48]:
        tube('brass',[(r*cos(a+i*.037),r*sin(a+i*.037),.06+.26*sin(i/14*pi)) for i in range(15)],.028,6)
    for u in [a+.067,a+.121]:
        ball('brass',(3.31*cos(u),3.31*sin(u),.476),(.051,.051,.038),n=8)
layer('iris',(0,3,-24.8))
for j in range(14):
    a=tau*j/14
    pts=[(r*cos(a+d),r*sin(a+d)) for r,d in [(1.93,.52),(2.51,.058),(2.982,.03),(2.89,.41),(2.434,.66),(1.93,.925)]]
    poly('iron',pts,0,.153,.024,'Diaphragm')
    tube('brass',[(x,y,.089) for x,y in pts[:3]],.02,5)
    tube('light',[(x,y,.086) for x,y in pts[-2:]+pts[:1]],.013,5)

# Hexagonal prism with scarred tips. The glass and rough base have different normals.
layer('prism',(-12,3,0))
def quartz(u,v):
    segments=[(-1.05,.105),(-.94,.52),(-.77,.87),(-.45,.987),(.56,1),(.68,.91),(.89,.52),(1.06,.087)]
    y,r=segments[round(v*7)]
    a=tau*u
    swell=.061*sin(3*a+1.41)+.049*cos(4*a+v)
    return ((r+swell)*cos(a)+.151*y,y+.066*sin(3*a+v)+.024*sin(5*a),.83*(r+swell)*sin(a))
grid('Mineral planes','jade',10,7,quartz,True)
layer('inclusions',(-12,3,0))
for i in range(198):
    a=rnd()*tau;q=.014+.112*rnd()**2
    y=random.choice([-1,1])*(.672+rnd()*.317)
    r=.977-(abs(y)-.67)*1.79
    crag((r*cos(a)+y*.142,y,.84*r*sin(a)),(q*1.23,q*1.35,q),'stone' if i%8 else 'brass',2)
# Columnar basalt with hexagonal growth and striated fractures below the cavern.
layer('cavern',(-12,0,0))
for i in range(126):
    a=tau*i/126
    r=8.52+rnd()*3.4
    x,z=r*cos(a),r*sin(a)
    h=-.29+field(x*.18,z*.18)*4+1.23*cos(a*2.5)+rnd()*.42-5.6*smooth(2.1,6,z)
    w=.25+rnd()*.63
    def column(u,v):
        b=tau*u
        offset=w*(1+.13*sin(b*3+v)+.21*field(x+u,v*7))
        return (x+offset*cos(b)+.41*v,-8+(8+h)*v+.25*cos(b+2*a)*v,z+offset*sin(b)+.25*v)
    grid('Prismatic basalt','rock',6,6,column,True)
    part('Cap',[column(j/6,1) for j in range(6)],[(5,4,3,2,1,0)],'lava',0,False)
    if i%3==1:
        tube('jade',[column(.52,.67+k*.023) for k in range(15)],.019,5)
for i in range(170):
    a=rnd()*tau;r=4.4+6*rnd();w=.18+rnd()*.78
    crag((r*cos(a),-4.6+rnd()*.84,r*sin(a)),(w,w*1.72,w*1.6),'lava',2)

# Kestrel-04. Forward is -X. Cant the sheared nacelle into the soil.
layer('wreck',(5.51,.043,1.67))
def panel(mat,outline,z,w=.038,b=.009):
    return poly(mat,outline,z,w,b,'Kestrel | armour')
def loft(name,mat,sections,count=12,start=0,end=tau,cap=True):
    # Longitudinal stations: x, centre, transverse radii.
    vs=[];faces=[]
    for i,(x,y,z,h,w) in enumerate(sections):
        for j in range(count+1):
            a=start+(end-start)*j/count
            vs.append((x,y+h*cos(a),z+w*sin(a)))
            if i and j:
                k=len(vs)-1;l=k-count-1
                faces.append((l-1,l,k,k-1))
    if cap:faces.extend([tuple(reversed(range(count))),tuple(range(len(vs)-count-1,len(vs)-1))])
    return part(name,vs,faces,mat,0,False)
body=[(-2.64,-.12,.05,.095),(-2.28,-.085,.235,.34),(-1.67,.005,.38,.435),(-1.14,.045,.451,.47),(-.46,.05,.5,.53),(.3,.03,.53,.56),(.91,.035,.504,.51),(1.41,.03,.391,.435),(1.57,.05,.33,.35)]
loft('Keel','carbon',[(x,y,0,h,w) for x,y,h,w in body],12,-pi/12,23*pi/12)
def shell(a,b,t,offset=.016):
    x,y,h,w=[m*(1-t)+n*t for m,n in zip(a,b)]
    return x,y,0,h+offset,w+offset
for i,(a,b) in enumerate(zip(body,body[1:])):
    for j in range(-4,5):
        if (i,j) in [(5,2),(6,2),(6,1),(7,-1)]:continue
        mat='oxide' if i==4 or (i==2 and abs(j)==3) else 'ceramic' if i and abs(j)<4 else 'iron'
        loft('Ablative panels',mat,[shell(a,b,.013),shell(a,b,.985)],1,(j-.485)*pi/6,(j+.485)*pi/6,False)
# Segmented smoked pressure canopy, windshield ribs and hatch.
canopy=[(-2.14,.104,0,.036,.168),(-1.54,.319,0,.293,.338),(-1.26,.36,0,.365,.343),(-.88,.416,0,.295,.315),(-.55,.465,0,.13,.223)]
loft('Canopy','glazing',canopy,8,-1.83,1.83)
for i,(x,y,z,h,w) in enumerate(canopy):
    tube('iron' if i<3 else 'ceramic',[(x,y+h*cos(a*.183),w*sin(a*.183)) for a in range(-10,11)],.019 if i<3 else .031)
for angle in [-1.69,-.76,0,.76,1.69]:
    tube('iron',[(x,y+h*cos(angle),w*sin(angle)) for x,y,z,h,w in canopy],.011)
loft('Escape hatch','ceramic',[canopy[-2],canopy[-1],(-.23,.498,0,.064,.18)],6,-1.53,1.53,False)
for i in range(7):
    x=-.29+.068*i
    tube('carbon',[(x,.553,-.168),(x,.594,0),(x,.553,.168)],.017)
for sign in [-1,1]:
    # Fully swept far wing, broken starboard leading edge and exposed spars.
    span=2.18 if sign<0 else 1.44
    for i in range(5):
        d=.34+(span-.34)*i/5;e=.34+(span-.34)*(i+1)/5-.008
        def wing(z):
            u=(z-.34)/1.84;v=-.127-.128*u
            return [(-1.12+2.66*u,v),(1.23+.61*u,v+.035),(1.18+.59*u,v-.042),(-1.11+2.69*u,v-.059)]
        vs=[(x,y,sign*z) for z in [d,e] for x,y in wing(z)]
        part('Split delta wing',vs,[(0,1,2,3),(4,5,6,7),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],'oxide' if i==3 else 'ceramic',.012,False)
    if sign>0:
        for n in range(6):
            x=.56+.17*n
            tube('iron',[(x,-.207,1.43),(x+.08,-.23,1.5),(x+.23,-.25-rnd()*.21,1.57+rnd()*.49)],.025,5)
    # Mid-body stabilisers and swept twin tails.
    panel('iron',[(.18,.23),(.92,.84),(1.38,.82),(1.28,.12)],sign*.36,.18)
    fin=[(.39,.39),(1.44,1.61),(1.86,1.61),(1.59,.71),(1.79,.36)] if sign<0 else [(.42,.36),(1.09,1.11),(1.21,1.02),(1.34,1.14),(1.59,.96),(1.5,.65),(1.78,.36)]
    panel('ceramic',fin,sign*.43,.095)
    if sign<0:
        panel('oxide',[(1.26,1.375),(1.45,1.598),(1.85,1.598),(1.786,1.375)],sign*.43,.103)
    panel('carbon',[(.68,.49),(1.14,.968),(1.46,.92),(1.43,.68),(1.56,.49)],sign*.43,.107)
    panel('oxide',[(.82,.56),(1.09,.843),(1.2,.843),(.945,.56)],sign*.43,.119)
    # Turbine bells with dark interiors, heat shielding, flange bolts and fuel pipes.
    def motor(x,r):
        return (x,.104-(.29*max(x-.65,0) if sign>0 else 0),sign*(.737+.112*max(0,x-.64)),r,r)
    loft('Engine core','carbon',[motor(x,r) for x,r in [(-.32,.218),(.13,.358),(.87,.363),(1.42,.336),(1.62,.21),(1.84,.248)]],28)
    for mat,x,r,b,s in [('iron',-.371,.236,-.29,.269),('ceramic',-.29,.27,.094,.368),('oxide',.1,.37,.26,.37),('ceramic',.27,.37,.79,.39),('iron',.81,.372,1.2,.388),('ceramic',1.22,.385,1.45,.369),('iron',1.5,.371,1.69,.289),('brass',1.7,.278,1.78,.277),('iron',1.79,.287,2.19,.397),('brass',2.19,.397,2.23,.398),('carbon',2.23,.39,2.21,.352),('iron',2.21,.35,1.85,.17)]:
        loft('Thruster cowling',mat,[motor(x,r),motor(b,s)],24,cap=False)
    for k in range(24):
        a=k*tau/24
        loft('Exhaust vane','iron' if k%2 else 'carbon',[motor(1.825,.311),motor(2.164,.397)],1,a,a+.20,False)
        loft('Heat sink','carbon',[motor(.837,.385),motor(1.19,.403)],1,a,a+.14,False)
        _,y,z,_,_=motor(1.34,.4)
        ball('iron',(1.34,y+.382*sin(a),z+.382*cos(a)),(.015,.016,.016),n=6)
    for k in range(5):
        a=k*.21-.65
        tube('brass' if k%2 else 'iron',[(x,y+r*cos(a),z+r*sin(a)) for x,y,z,r,_ in [motor(x,r) for x,r in [(.57,.37),(.84,.424),(1.08,.447),(1.32,.392),(1.45,.349)]]],.018)
    for j in range(3):
        tube('carbon',[(.76,.28,sign*.37),(.92,.46,sign*.5),(1.16,.43+j*.053,sign*.67),(1.29,.22,sign*.77)],.021)
    # Hull stripes and instrument beacons
    tube('light',[(-1.68,.061,sign*.457),(-1.41,.074,sign*.475)],.012)
    for k in range(5):
        x=-1.13+.079*k
        tube('iron',[(x,.053,sign*(.494+.006*k)),(x+.053,.167,sign*(.482+.006*k))],.017)
    # Recessed nozzle throats, overlapping exhaust petals, coupler collars
    for a,b,r,s,mat in [(1.84,1.92,.151,.175,'carbon'),(1.92,1.942,.175,.179,'brass'),(1.942,1.969,.179,.185,'iron'),(1.963,1.972,.164,.166,'carbon'),(2.23,2.251,.398,.385,'iron'),(2.251,2.249,.385,.35,'carbon')]:
        loft('Bell lining',mat,[motor(a,r),motor(b,s)],36,cap=False)
    for k in range(32):
        a=k*tau/32
        loft('Ceramic liner','iron' if k%4 else 'brass',[motor(1.944,.142),motor(2.215,.347)],1,a,a+.035,False)
        loft('Variable nozzle petals','carbon' if k%2 else 'iron',[motor(1.79,.296),motor(2.19,.414)],2,a,a+.153,False)
    for k in range(10):
        a=k*.218-.59
        for x in [.32,.729]:
            _,y,z,r,_=motor(x,.373)
            ball('carbon',(x,y+r*cos(a),z+sign*r*sin(a)),(.01,)*3,n=6)
    for i in range(4):
        x=.384+i*.072
        a=1.23
        _,y,z,r,_=motor(x,.388)
        loft('Ram intake','carbon',[motor(x,.391),motor(x+.036,.399)],4,a,a+.5,False)
    # Torn avionics trays, braided lines, and a shattered root.
    for k in range(7):
        x=.17+.161*k
        panel('iron',[(x,.35),(x+.053,.511),(x+.078,.538),(x+.1,.31)],sign*.43,.072,.004)
        tube('brass' if k%2 else 'carbon',[(x,.51,sign*.338),(x+.04,.57,sign*.419),(x+.11,.52,sign*.47),(x+.138,.39,sign*.64)],.012)
    for k in range(11):
        x=-.925+.114*k
        ball('carbon',(x,.228,sign*(.447+.01*k)),(.011,.011,.012),n=6)
    for k in range(4):
        x=-.483+k*.179
        panel('iron',[(x,.295),(x,.438),(x+.16,.426),(x+.157,.305)],sign*.366,.029,.004)
        panel('ceramic',[(x+.01,.303),(x+.014,.426),(x+.145,.419),(x+.143,.317)],sign*.391,.024,.003)
    if sign==1:
        for k in range(7):
            t=k/6
            tube('iron' if k%2 else 'brass',[(.69,.119,1.09),(.51+t*.57,.081,1.24),(.54+t*.58,-.03,1.42),(.51+t*.68,-.24-.18*cos(k),1.51+.113*sin(k))],[.018,.012,.013,.008],7)

# Main broken antenna
tube('iron',[(.63,.43,0),(.74,.73,0),(1.236,.93,.14)],[.048,.021,.009])
ball('eye',(1.236,.93,.14),(.031,.031,.031),n=8)
# Rotate in the mesh so the native and web geometry retain identical attitudes.
from mathutils import Matrix
tilt=Matrix.Rotation(.247,4,'Z') @ Matrix.Rotation(.267,4,'X')
for ob in groups[group][0].objects:ob.data.transform(tilt)
layer('ejecta')
for i in range(174):
    x=3.65+rnd()*6.25
    z=1.67+.09*(x-5.51)+random.choice([-1,1])*(.66+rnd()**2*1.51)
    y=H(x,z);q=.027+.158*rnd()**5
    if i%4:
        crag((x,y,z),(q*1.34,q*.86,q),'lava' if i%2 else 'rock')
    else:
        panel(random.choice(['ceramic','iron','oxide']),[(x-q,y-.051),(x+.021,y+q*.84),(x+q*2,y+.048),(x+q,y-.06)],z,q*.63,.004)
# Detached wing tip, partly buried.
for i in range(4):
    x=6.09+.26*i;z=3.54+.1*i;y=H(x,z)
    panel(['iron','oxide','ceramic','ceramic'][i],[(x,y-.1),(x+.114,y+.25),(x+.48,y+.39),(x+.42,y+.14)],z,.106)
# Piled-up rock and soil along the near lip of the crash trough.
for i in range(326):
    x=3.24+3.96*rnd()
    u=(x-3.24)/3.96
    z=1.67+.32+u*.91+rnd()*.56
    q=.018+.13*rnd()**3
    if math.hypot(x+2.86,z-3.91)<1.45:sz*=.052
    crag((x,H(x,z)-.013,z),(q*1.51,q*(.65+.44*rnd()),q),'lava' if i%5 else 'rock',2 if q>.096 else 1)

# Poly Haven CC0, metal_plate_02 and sandy_gravel_02. Pack the PBR maps.
import tempfile
for family,names,scale in [('Iron',['ceramic','carbon','iron','oxide','brass'],.74),('Soil',['dust','rock','lava'],.38)]:
    maps={}
    with tempfile.TemporaryDirectory() as d:
        for kind in ['Color','Normal','Rough']:
            label='Ares'+family+kind
            src=Path(d)/(label+'.webp')
            src.write_bytes((out/(label+'.bin')).read_bytes())
            image=bpy.data.images.load(str(src))
            if kind!='Color':image.colorspace_settings.name='Non-Color'
            image.pack();image.filepath='//'+src.name
            maps[kind]=image
    for n in names:
        tree=mats[n].node_tree;new=tree.nodes.new;link=tree.links.new
        shader=tree.nodes.get('Principled BSDF')
        coord=new('ShaderNodeTexCoord');coord.location=(-1230,0)
        mapping=new('ShaderNodeMapping');mapping.location=(-1000,0)
        mapping.inputs['Scale'].default_value=(scale,)*3
        link(coord.outputs['Object'],mapping.inputs['Vector'])
        nodes={}
        for j,(kind,img) in enumerate(maps.items()):
            node=new('ShaderNodeTexImage');node.location=(-750,360-j*330)
            node.image=img;node.projection='BOX';node.projection_blend=.22
            link(mapping.outputs[0],node.inputs[0]);nodes[kind]=node.outputs[0]
        mix=new('ShaderNodeMixRGB');mix.location=(-320,280);mix.blend_type='OVERLAY'
        mix.inputs[0].default_value=.52;mix.inputs[1].default_value=mats[n].diffuse_color
        link(nodes['Color'],mix.inputs[2]);link(mix.outputs[0],shader.inputs['Base Color'])
        link(nodes['Rough'],shader.inputs['Roughness'])
        normal=new('ShaderNodeNormalMap');normal.location=(-340,-180)
        normal.space='OBJECT';normal.inputs['Strength'].default_value=.24
        link(nodes['Normal'],normal.inputs['Color']);link(normal.outputs[0],shader.inputs['Normal'])
# World, warm key and camera for editing the native file.
world=bpy.data.worlds.new('Atmosphere');scene.world=world;world.color=(.34,.16,.089)
bpy.ops.object.light_add(type='SUN',location=(6,10,17));sun=bpy.context.object;sun.data.energy=5;sun.data.angle=.041;sun.rotation_euler=(Vector((0,0,0))-sun.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(4,-16,3.4));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,3))-cam.location).to_track_quat('-Z','Y').to_euler();scene.camera=cam
scene.render.engine='CYCLES'
bpy.context.view_layer.update()
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Ares.blend'),compress=True)
# Store local indexed triangular surfaces. Each object has its own six-value range.
graph=bpy.context.evaluated_depsgraph_get()
packed=bytearray()
occlusion=bytearray()
# For periodic meshes keep the first vertex, period, step, and section count.
# The web player can advect beads across the shell without detaching them.
flow=bytearray()
gearAO=bytearray()
def bake_visibility(data,output,reach=.69):
    vertices=[];faces=[]
    for vs,ids in data.values():
        off=len(vertices)
        vertices.extend(vs)
        faces.extend([(off+i,off+j,off+k) for i,j,k in zip(ids[::3],ids[1::3],ids[2::3])])
    bvh=BVHTree.FromPolygons(vertices,faces,all_triangles=True)
    count=22
    rays=[]
    for i in range(count):
        y=(i+.5)*2/count-1
        r=sqrt(1-y*y);a=i*2.39996323
        rays.append(Vector((r*cos(a),y,r*sin(a))))
    for v in vertices:
        p=Vector(v);total=0
        for d in rays:
            hit=bvh.ray_cast(p+reach*.011*d,d,reach)[3]
            total+=1 if hit==None else min(1,hit/reach)
        output.append(int(255*min(1,total/(count*.78))))

for key,(col,loc) in groups.items():
    data={}
    paths={}
    for ob in col.objects:
        obj=ob.evaluated_get(graph)
        me=obj.to_mesh();me.calc_loop_triangles()
        vs,ids=data.setdefault(ob.data.materials[0].name,([],[]))
        off=len(vs)
        if 'stream' in ob:
            paths.setdefault(ob.data.materials[0].name,[]).append((off,*ob['stream']))
        vs.extend([(v.co.x,v.co.z,-v.co.y) for v in me.vertices])
        ids.extend([v+off for tri in me.loop_triangles for v in tri.vertices])
        obj.to_mesh_clear()
    if key in ("nemora","vesper"):
        index=len(occlusion)
        for material,(vs,ids) in data.items():
            for first,period,stride,rows in paths.get(material,[]):
                flow.extend(struct.pack('<4I',index+first,period,stride,rows))
            index+=len(vs)
        bake_visibility(data,occlusion)
    if key in ("crew","wreck"):bake_visibility(data,gearAO,.085 if key=="crew" else .47)
    for mat,(vs,ids) in data.items():
        low=[min(a) for a in zip(*vs)];s=[max(a)-low[i] or 1 for i,a in enumerate(zip(*vs))]
        packed.extend(struct.pack('<12s8s3fII6f',key.encode(),mat.encode(),*loc,len(vs),len(ids),*low,*s))
        for v in vs:packed.extend(struct.pack('<3H',*[max(0,min(65535,round(65535*(v[i]-low[i])/s[i]))) for i in range(3)]))
        last=0
        for index in ids:
            v=index-last;last=index;d=v*2 if v>=0 else -2*v-1
            while d>127:packed.append((d&127)|128);d>>=7
            packed.append(d)
    print(key,sum(len(v) for v,f in data.values()),flush=True)
(out/'Ares.bin').write_bytes(gzip.compress(bytes(packed),compresslevel=7,mtime=0))

(out/'AresAO.bin').write_bytes(gzip.compress(bytes(occlusion),mtime=0))

(out/'AresFlow.bin').write_bytes(bytes(flow))

(out/'AresGear.bin').write_bytes(gzip.compress(bytes(gearAO),mtime=0))
