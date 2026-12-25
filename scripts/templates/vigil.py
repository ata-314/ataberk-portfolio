"""Blender -b --factory-startup --python scripts/templates/vigil.py -- templates/models .scratch/blend --samples 64
Vigil-source.blend retains separate plates, cables and the head pivot. Vigil.blend is the baked web mesh.
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import json
from model import (OUT, bpy, bmesh, Matrix, Vector, MATS, BLEND, mat, mesh_obj, bevel, reset,
                   lathe, flip, box, rod, tube, smooth, teeth, cut, text, finish, link, pi, cos, sin)

reset()
white = mat("Salvaged petrol enamel", "377776", .61, .365, wear=.82)
trim = mat("Ochre paint", "f59326", .42, .31, wear=.94)
slate = mat("Gunmetal", "334150", .82, .37, wear=.83)
iron = mat("Cast iron", "252b34", .7, .43, wear=.87)
steel = mat("Hard chrome", "8f9ba4", .95, .27, wear=.6)
rubber = mat("Insulation", "191e24", .12, .53)
void = mat("Recess", "080a10", 0, 1, 8)
brass = mat("Oxidised brass", "bf7944", .91, .42, wear=.74)
lamp = mat("Amber optic", "ff9c33", .08, .24, 6)
ceramic = mat("Stencil", "cfdbde", .15, .42)
glass = mat("Smoked sapphire", "101a23", .67, .14)
iris = mat("Iris filament", "ffb24d", .39, .19, 6)
edge = mat("Satin titanium", "646867", .85, .37, wear=.58)
blue = mat("Basalt", "293539", .73, .3, wear=.78)
for name, data in MATS.items():
    m = bpy.data.materials[name]
    m.diffuse_color = (*data["c"],1)
    bs = m.node_tree.nodes.get("Principled BSDF")
    for key, value in [("Base Color",m.diffuse_color),("Metallic",data["m"]),("Roughness",data["r"])]:
        bs.inputs[key].default_value = value
    if m in [lamp,iris]:
        bs.inputs["Emission Color"].default_value = m.diffuse_color
        bs.inputs["Emission Strength"].default_value = 4

def solid(name, rings, m, edge=.012):
    n=len(rings[0])
    faces=[list(range(n)),list(range((len(rings)-1)*n,len(rings)*n))]
    for i in range(len(rings)-1):
        for j in range(n):
            a=i*n+j
            b=i*n+(j+1)%n
            faces.append([a,b,b+n,a+n])
    ob=mesh_obj(name,sum(rings,[]),faces,m)
    bm=bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    bm.to_mesh(ob.data)
    bm.free()
    if edge: bevel(ob,edge,2,25)
    return ob

def plate(name, points, delta, m, edge=.01):
    return solid(name,[points,[Vector(p)+Vector(delta) for p in points]],m,edge)

def drum(name,c,r,h,m,axis='y',s=1,n=24,bore=0):
    profile=[(bore,0),(r,0),(r,h*.84),(.94*r,h),(bore,h)]
    if bore: profile.append((bore,0))
    return lathe(name,profile if s>0 else flip(profile),m,n,axis=axis,center=c)

def bolt(c,r=.035,axis='y',s=1):
    drum("Socket cap",c,r,r*.36,steel,axis,s,12,r*.46)
    drum("Hex insert",c,r*.52,r*.33,void,axis,s,6)

def turnbox(name,c,size,m,angle,edge=.01,axis="Y"):
    ob=box(name,(0,0,0),size,m,edge,2)
    ob.matrix_world=Matrix.Translation(c) @ Matrix.Rotation(angle,4,axis)
    return ob

# Mk III. Groups are rigid assemblies. Their centres and parent order are
# shared between Blender's empties and the WebGL matrix palette.
scene=bpy.context.scene
joints=[]
assigned=set()
def group(name,parent,centre):
    objects=set(scene.objects)-assigned
    for obj in objects: obj["joint"]=len(joints)/64
    assigned.update(objects)
    joints.append((name,parent,centre))

def hull(name,rings,m,be=.022):
    # rounded rectangular cross-sections: height, half width/depth, centre
    def band(z,w,d,x=0,y=0):
        return [(x+w*a,y+d*b,z) for a,b in [(-.64,-1),(.64,-1),(.91,-.79),(1,-.48),
                (1,.55),(.75,.95),(.46,1),(-.46,1),(-.75,.95),(-1,.55),(-1,-.48),(-.91,-.79)]]
    return solid(name,[band(*r) for r in rings],m,be)
def axle(name,x,y,z,r,s):
    for i,(w,h,m) in enumerate([(1,.1,iron),(.87,.065,edge),(.7,.04,blue),(.43,.035,steel)]):
        drum(name,(x,y,z),r*w,h,m,'x',s,20 if i!=2 else 8)
        x+=s*h
    bolt((x,y,z),r*.21,'x',s)
def wire(name,points,r,m=rubber):
    o=tube(name,smooth(points,4),r,m)
    o.data.bevel_resolution=0
def vent(x,y,z,count,dx):
    for i in range(count):
        box("Heat sink",(x+dx*(i-(count-1)*.5),y,z),(.026,.021,.095),void,.006,1)

# A load-bearing pelvis with double moving hip bearings.
hull("Pelvis",[(-4.25,.42,.32),(-3.89,.78,.47),(-3.65,.64,.395)],iron)
hull("Hip girdle",[(-4.16,.37,.44,0,-.06),(-3.78,.71,.54),(-3.63,.62,.49)],blue)
box("Latch",(0,-.548,-3.824),(.45,.088,.189),edge,.04,2)
box("Latch inlay",(0,-.598,-3.822),(.244,.016,.063),trim,.01,1)
group("base",None,(0,0,-3.9))
# The waist rotates on nested, progressively smaller bearings.
for j in range(5):
    z=-3.66+j*.175
    drum("Stack",(0,0,z),.449+.021*j,.165,rubber,'z',n=24)
    drum("Rib",(0,0,z+.024),.478+.025*j,.067,edge if j%2 else blue,'z',n=16)
for s in (-1,1):
    a=Vector((s*.38,-.32,-3.646)); b=Vector((s*.798,-.284,-2.704))
    rod("Lift piston",a,b,.092,steel)
    rod("Cylinder",a.lerp(b,.35),b,.125,iron)
    for i in range(2):
        wire("Hydraulics",[(s*(.42+.11*i),.24,-3.72),(s*(.62+.09*i),.236,-3.28),(s*.67,.21,-2.46)],.047,trim if i else rubber)
hull("Monocoque",[(-3.035,.54,.446),(-2.41,1.053,.742),(-1.745,1.189,.705),(-1.42,.607,.45)],blue,.052)
hull("Breastplate",[(-3.05,.51,.49),(-2.7,.866,.652),(-2.48,1.003,.718)],white,.035)
vent(0,-.709,-2.536,9,.064)
text("Serial","V  /  0 7",.105,iron,.003,(0,-.635,-2.786),(79,0,0))
for s in (-1,1):
    box("Battery",(s*.504,.616,-2.118),(.841,.644,1.41),slate,.136,3)
    turnbox("Dorsal plate",(s*.56,.927,-2.11),(.675,.145,1.27),white,s*.105,.061)
    for j in range(5):
        box("Rear fin",(s*.58,1.006,-2.218+.109*j),(.39,.044,.05),iron,.009,1)
    rod("Shoulder axle",(s*.816,0,-1.906),(s*1.442,0,-1.906),.283,iron)
    for j in range(4):
        drum("Seal",(s*(1.094+j*.065),0,-1.906),.327,.041,edge if j==1 else rubber,'x',s)
    for i in range(3):
        wire("Trapezius loom",[(s*.327,-.27,-1.15-i*.056),(s*.538,-.38,-1.476-i*.066),
             (s*.914,-.208,-1.562-i*.051),(s*1.33,-.127,-1.88)],.041,brass if i==1 else iron)
    for j in range(3):
        turnbox("Floating rib",(s*(.736+.117*j),-.034,-2.812+.21*j),(.25,.845,.17),edge,-s*.29,.047)
    box("Collar pin",(s*.545,.222,-1.444),(.18,.53,.312),edge,.042,2)
drum("Collar",(0,0,-1.659),.605,.258,iron,"z")
drum("Neck bearing",(0,0,-1.417),.48,.109,steel,"z")
drum("Spindle",(0,0,-1.377),.303,.91,rubber,"z")
for j in range(6):
    drum("Flex seal",(0,0,-1.32+.107*j),.331,.076,blue if j%2 else edge,"z",n=16)
for s in (-1,1):
    for k in range(2):
        a=Vector((s*(.256+.173*k),-.3+.23*k,-1.443));b=Vector((s*.21,-.234+.29*k,-.531))
        rod("Cervical piston",a,b,.061,steel,12)
        rod("Insulator",a,a.lerp(b,.57),.081,iron,12)
        wire("Power line",[(s*.185,.11,-.51),(s*(.35+.084*k),.12,-.976),(s*.419,.22,-1.455)],.034,trim if k else rubber)
# Dynamo with a recessed turbine, outer ring and inner pilot light.
hub=(0,-.776,-2.112)
for radius,y,height,m,bore in [(.51,-.14,.163,iron,0),(.476,.024,.069,steel,.419),
        (.41,.02,.058,void,0),(.37,.062,.036,lamp,.349),(.214,.071,.048,blue,0),
        (.155,.118,.021,brass,.113),(.106,.106,.042,lamp,0)]:
    drum("Dynamo",(0,hub[1]-y,hub[2]),radius,height,m,n=48,bore=bore)
for j in range(12):
    a=j*pi/6
    bolt((.447*sin(a),-.864,hub[2]+.447*cos(a)),.018)
# Field receiver salvaged from station 07.
box("Transceiver",(0,1.01,-2.011),(1.072,.497,1.648),iron,.079,3)
box("Battery hatch",(0,1.25,-2.143),(.884,.092,1.103),white,.036,2)
for i in range(6):
    box("Heat vent",(0,1.31,-2.431+.11*i),(.692,.034,.046),slate,.012,2)
wire("Carry handle",[(-.404,1.09,-1.43),(-.384,1.09,-1.051),(.384,1.09,-1.051),(.404,1.09,-1.43)],.051,steel)
for i in range(4):
    wire("Power conduit",[(-.49-i*.058,-.209,-3.608),(-.574-i*.07,-.511,-3.02),
        (-.936-i*.024,-.503,-2.768),(-1.001,-.196,-2.231)],.036,brass if i==1 else rubber)
group("chest","base",(0,0,-3.569))
for j in range(19):
    a=2*pi*j/19
    turnbox("Impeller",(.273*sin(a),-.876,hub[2]+.273*cos(a)),(.059,.056,.139),edge,a+.32,.01)
group("fan","chest",hub)
for s,key in [(-1,'L'),(1,'R')]:
    def mirrored(coords): return [(x*s,y,z) for x,y,z in coords]
    plate("Clavicle",mirrored([(.075,-.765,-1.613),(.554,-.566,-1.416),(1.164,-.389,-1.685),
         (1.13,-.513,-2.138),(.741,-.807,-2.325),(.474,-.902,-2.187),(.35,-.9,-1.803)]),(0,.28,-.035),white,.038)
    plate("Lock trim",mirrored([(.556,-.859,-2.233),(.741,-.822,-2.327),(1.131,-.515,-2.146),
         (1.083,-.526,-2.304),(.709,-.81,-2.483),(.532,-.887,-2.387)]),(0,.124,.011),trim,.016)
    bolt((s*.53,-.86,-2.058),.038)
    for j in range(3):
        turnbox("Telemetry",(s*(.71+.058*j),-.734+.034*j,-1.845),(.028,.028,.091),lamp if j!=2 else iron,s*.38)
    group("plate"+key,"chest",(s*1.072,-.438,-1.755))

# Paired camera pods on a short cast spine. Leave the neck tendons exposed.
hull("Cranium",[(-.604,.405,.37),(-.245,.801,.634),(.208,.812,.625),
              (.48,.619,.492),(.61,.366,.35)],iron,.044)
hull("Scout cap",[(.338,.746,.625),(.478,.722,.628),(.603,.528,.517),
                  (.662,.351,.341)],white,.021)
for i in range(5):
    box("Roof radiator",((i-2)*.11,.026,.656),(.072,.654,.039),slate,.012,2)
turnbox("Survey stripe",(-.292,-.583,.543),(.183,.038,.173),trim,-.704,.009,"X")
box("Bridge",(0,-.711,.065),(.163,.19,.561),edge,.038,2)
box("Distance meter",(0,-.826,.067),(.139,.078,.302),blue,.026,2)
drum("Range lens",(0,-.861,.125),.052,.027,glass)
drum("Pilot",(0,-.868,.012),.023,.022,lamp)
for s in (-1,1):
    drum("Objective casing",(s*.421,-.346,-.018),.392,.474,iron,n=12)
    drum("Objective knurl",(s*.421,-.779,-.018),.371,.098,trim if s<0 else edge,n=36,bore=.322)
    for j in range(3):
        drum("Pod fin",(s*.421,-.576-.058*j,-.018),.396,.024,edge,n=20,bore=.35)
    for j in range(2):
        wire("Jaw cable",[(s*.835,-.107,-.14),(s*.817,-.311,-.372-j*.069),
             (s*.575,-.493,-.536-j*.058),(s*.307,-.61,-.47)],.035,brass if j else rubber)
    wire("Cheek roll bar",[(s*.932,-.121,-.123),(s*.834,-.554,-.355),
         (s*.619,-.739,-.496),(s*.31,-.81,-.582)],.048,edge)
    turnbox("Mandible",(s*.483,-.643,-.488),(.186,.23,.473),white,s*.875,.04)
    bolt((s*.478,-.765,-.486),.051)
    drum("Eyecup",(s*.421,-.716,-.018),.336,.157,blue,n=44)
    drum("Eye seal",(s*.421,-.831,-.018),.309,.072,rubber,n=44,bore=.268)
    drum("Copper trim",(s*.421,-.889,-.018),.321,.018,brass,n=48,bore=.303)
    for j in range(8):
        a=j*pi/4
        bolt((s*.421+.312*cos(a),-.908,-.018+.312*sin(a)),.014)
    for x,r,h,m in [(.849,.43,.132,iron),(.969,.383,.082,trim),(1.041,.329,.087,white),
                     (1.118,.232,.041,edge),(1.154,.184,.038,blue)]:
        drum("Auricular motor",(s*x,.034,-.025),r,h,m,"x",s,32)
    for j in range(4):
        a=j*pi*.5
        bolt((s*1.12,.034+.277*cos(a),-.025+.277*sin(a)),.024,'x',s)
    text("Registration","07",.143,ceramic,.002,(s*1.194,.036,-.022),(90,0,90*s))
    turnbox("Uplink",(s*.896,.496,.136),(.208,.289,.586),blue,-.22,.04,"X")
    for j in range(2):
        wire("Acoustic lead",[(s*1.01,.221,-.249),(s*.941,.347,-.533-j*.088),
             (s*.587,.418,-.736-j*.031),(s*.366,.254,-.528)],.04,brass if j else rubber)
    turnbox("Temple",(s*.84,-.203,.122),(.123,.671,.298),trim if s>0 else white,s*.18,.03)
    for j in range(3):
        turnbox("Temple breather",(s*(.818+.016*j),-.548,.081+j*.076),(.073,.023,.024),void,0,.003)
group("head","chest",(0,.032,-.542))
for s,key in [(-1,'L'),(1,'R')]:
    ec=(s*.421,-.818,-.018)
    def optic(r,z,h,m,bore=0):
        drum("Optic",(ec[0],ec[1]-z,ec[2]),r,h,m,n=40,bore=bore)
    optic(.246,-.045,.149,iron)
    optic(.22,.09,.041,steel,.17)
    optic(.181,.098,.056,glass)
    optic(.166,.148,.012,iris,.137)
    optic(.119,.155,.011,iris,.101)
    lens=lathe("Cornea",[(.098,.153),(.091,.169),(.055,.187),(0,.196)],glass,36,axis="y",center=ec)
    for j in range(18):
        a=j*pi/9
        turnbox("Aperture mark",(ec[0]+.197*sin(a),-.951,ec[2]+.197*cos(a)),(.011,.006,.03 if j%3==0 else .016),void,a,.001)
    group("eye"+key,"head",ec)
    # Two arcuate eyelids per optic sweep over the lens without scaling it.
    for direction,name in [(1,"upper"),(-1,"lower")]:
        def arc(lat):
            return [(ec[0]+.279*sin(lon)*cos(lat),ec[1]-.279*cos(lon)*cos(lat),
                    ec[2]+direction*.279*sin(lat)) for lon in [-1.36+i*2.72/18 for i in range(19)]]
        rows=[arc(i*1.52/8) for i in range(9)]
        faces=[(a,a+1,a+20,a+19) for i in range(8) for a in range(i*19,i*19+18)]
        shell=mesh_obj("Shutter",sum(rows,[]),faces if direction>0 else [f[::-1] for f in faces],blue,smooth=True)
        shell.modifiers.new("Rim","SOLIDIFY").thickness=.012
        tube("Lid rim",rows[0],.012,steel).data.bevel_resolution=0
        group(name+key,"head",ec)
    base=(s*.903,.485,.15)
    tip=(s*1.121,.523,1.137 if s==1 else .594)
    rod("Aerial",base,tip,.023,steel)
    rod("Sheath",base,Vector(base).lerp(Vector(tip),.44),.053,iron)
    for j in range(4):
        k=.43+j*.041
        rod("Ferrule",Vector(base).lerp(Vector(tip),k),Vector(base).lerp(Vector(tip),k+.025),.045,brass)
    drum("Beacon",tip,.044,.078,lamp,"z",n=10)
    group("ear"+key,"head",base)

# Pivoting eyebrows, independent of the camera shutters.
for side,key in [(-1,'L'),(1,'R')]:
    c=(side*.424,-.821,.37)
    box("Brow bumper",c,(.722,.282,.123),white if side==1 else trim,.047,3)
    box("Brow underlay",(side*.424,-.873,.323),(.615,.226,.032),iron,.012,2)
    for j in (-1,1):
        bolt((side*.424+j*.304,-.963,.374),.025)
    if side>0:
        text("Unit stencil","R  -  0 7",.084,ceramic,.002,(side*.425,-.964,.373),(90,0,0))
    else:
        for i in range(3):
            turnbox("Signal chevron",(-.498+.075*i,-.965,.373),(.037,.014,.103),iron,.37,.002)
    group("brow"+key,"head",c)
hull("Vocoder",[(-.751,.235,.193,0,-.571),(-.604,.414,.22,0,-.595),
                (-.368,.356,.193,0,-.559)],slate,.029)
turnbox("Voice port",(0,-.825,-.54),(.54,.074,.239),void,-.24,.029,"X")
for j in range(9):
    x=(j-4)*.056
    turnbox("Voice rail",(x,-.863,-.54),(.026,.028,.223-.014*abs(j-4)),brass,-.24,.006,"X")
for j in range(2):
    wire("Face guard",[(-.51,-.71,-.49-j*.101),(-.296,-.903,-.453-j*.15),
        (0,-.945,-.446-j*.185),(.296,-.903,-.453-j*.15),(.51,-.71,-.49-j*.101)],.022,steel)
box("Chin guard",(0,-.743,-.723),(.464,.233,.11),trim,.037,2)
group("jaw","head",(0,-.438,-.394))

# Four-link upper limbs, with independent wrist roll and gripping fingers.
for s,key in [(-1,"L"),(1,"R")]:
    x=s*1.515
    drum("Deltoid",(x,0,-2.208),.363,.629,slate,"z",n=20)
    armor=white if s<0 else trim
    hull("Shoulder bell",[(-2.184,.536,.555,x),(-1.87,.579,.651,x),
        (-1.526,.44,.531,x),(-1.398,.254,.319,x)],armor,.057)
    hull("Bumper",[(-2.291,.502,.544,x),(-2.164,.549,.565,x)],edge,.018)
    axle("Roll",x+s*.445,0,-1.91,.312,s)
    for i in [-1,1]:
        wire("Crash cage",[(x+i*.249,.447,-2.14),(x+i*.227,.412,-1.529),
            (x+i*.164,-.111,-1.358),(x+i*.257,-.6,-1.699),(x+i*.326,-.654,-2.015),
            (x+i*.245,-.483,-2.241)],.046,iron)
        bolt((x+i*.193,-.639,-1.916),.045)
    text("Shoulder ID","0 7" if s>0 else "RX",.183,iron if s>0 else ceramic,.003,(x,-.661,-1.867),(90,0,0))
    for i in range(4):
        turnbox("Heat exchanger",(x+s*.29,-.057,-2.36-.106*i),(.185,.415,.068),brass if i==0 else slate,-s*.11,.013)
    rod("Humerus",(x,0,-1.996),(x,0,-3.133),.212,rubber)
    for i in range(2):
        rod("Actuator",(x+s*(i-.5)*.236,-.173,-2.117),(x+s*(i-.5)*.236,-.173,-2.964),.058,steel,12)
    hull("Arm plate",[(-2.906,.227,.226,x+s*.033,.025),(-2.501,.315,.29,x+s*.048,.02),
                       (-2.35,.313,.296,x+s*.05,.035)],blue,.036)
    for i in range(3):
        turnbox("Cooler",(x,-.275,-2.455-i*.068),(.296,.045,.031),edge,s*.092,.004)
    group("arm"+key,"chest",(x,0,-1.903))
    drum("Elbow",(x-s*.249,0,-3.146),.252,.515,iron,"x",s)
    axle("Elbow joint",x+s*.156,0,-3.146,.218,s)
    wrist=(x,-.171,-4.406)
    rod("Ulna",(x,0,-3.146),wrist,.185,edge,16)
    hull("Gauntlet",[(-4.246,.292,.333,x,-.152),(-3.688,.447,.461,x,-.074),
        (-3.412,.411,.423,x,-.034),(-3.306,.285,.308,x,-.038)],armor,.042)
    turnbox("Wrist pad",(x,-.511,-3.838),(.362,.088,.526),iron,.084,.029,"X")
    for j in range(5):
        turnbox("Charge",(x,-.551-.008*j,-3.996+.079*j),(.225,.024,.034),lamp if j<3 else edge,.084,.005,"X")
    for i in [-1,1]:
        rod("Forearm brace",(x+.231*i,-.389,-4.163),(x+.344*i,-.412,-3.479),.048,steel)
    drum("Sleeve seal",(x,-.164,-4.334),.279,.113,blue,"z",n=16)
    group("fore"+key,"arm"+key,(x,0,-3.146))
    drum("Carpal",(x,-.171,-4.51),.155,.169,iron,"z",n=16)
    box("Palm",(x,-.17,-4.684),(.562,.294,.429),blue,.055,2)
    box("Back hand",(x,-.065,-4.669),(.501,.211,.323),white,.052,2)
    for j in range(3):
        box("Pad",(x+(j-1)*.146,-.323,-4.688),(.069,.031,.212),rubber,.013,1)
    rod("Opposing digit",(x-s*.224,-.179,-4.585),(x-s*.347,-.243,-4.821),.077,edge,10)
    rod("Thumb",(x-s*.347,-.243,-4.821),(x-s*.299,-.376,-4.953),.062,blue,10)
    group("hand"+key,"fore"+key,wrist)
    for j in range(4):
        px=x+s*(j-1.5)*.14
        box("Impact shield",(px,-.057,-4.917),(.128,.128,.219),armor,.027,2)
        for i in range(3):
            h=(.14 if not i else .111)*[.96,1.056,1,.801][j]
            z=-4.865-([0,.14,.251][i])*[.96,1.056,1,.801][j]
            box("Phalanx",(px,-.162-i*.031,z-h*.47),(.121,.148,h*.93),white if i<2 else blue,.017,1)
            drum("Knuckle",(px-.066,-.163-i*.031,z),.066,.132,iron,"x",n=8)
    group("grip"+key,"hand"+key,(x,-.17,-4.856))

    # Individually serviceable upper and lower leg modules.
    hip=(s*.527,0,-4.034)
    knee=(s*.704,-.065,-6.012)
    ankle=(s*.813,.014,-8.102)
    axle("Hip",s*.619,0,-4,.251,s)
    rod("Femur",hip,knee,.32,iron)
    hull("Thigh",[(-5.726,.263,.313,s*.671,-.047),(-4.683,.407,.439,s*.564),
        (-4.347,.386,.402,s*.544)],white,.06)
    turnbox("Thigh socket",(s*.666,-.387,-5.011),(.287,.134,.846),slate,-s*.094,.043)
    turnbox("Mark",(s*.666,-.456,-4.834),(.204,.019,.064),trim,-s*.095,.008)
    for j in range(3):
        box("Knee vent",(s*.671,-.447,-5.214+j*.067),(.149,.028,.031),edge,.004,1)
    group("thigh"+key,"base",hip)
    drum("Knee",(s*.377,-.065,-6.012),.317,.663,iron,'x',s)
    axle("Knee drive",s*.916,-.065,-6.012,.249,s)
    hull("Patella",[(-6.32,.165,.177,s*.704,-.275),(-5.952,.287,.208,s*.704,-.291),
                    (-5.793,.244,.171,s*.704,-.294)],blue,.037)
    box("Flash",(s*.704,-.496,-5.978),(.223,.027,.067),trim,.007)
    rod("Tibia",knee,ankle,.23,iron)
    hull("Shin",[(-7.798,.222,.266,s*.804,-.024),(-6.688,.385,.431,s*.743,.026),
                 (-6.388,.346,.362,s*.728)],white,.045)
    for j in (-1,1):
        rod("Achilles",(s*.806+j*.117,.183,-8.124),(s*.739+j*.117,.372,-6.569),.064,steel,12)
    turnbox("Shin guard",(s*.773,-.316,-7.199),(.261,.107,.897),edge,.129,.04,"X")
    drum("Gaiter",(s*.81,.014,-7.958),.266,.143,blue,"z",n=16)
    group("shin"+key,"thigh"+key,knee)
    x=s*.813
    axle("Ankle",x+s*.132,0,-8.096,.189,s)
    hull("Boot",[(-8.518,.367,.689,x,-.166),(-8.34,.352,.676,x,-.158),(-8.11,.271,.32,x,.026)],blue,.044)
    hull("Toe cap",[(-8.494,.349,.311,x,-.598),(-8.332,.337,.286,x,-.57),
                      (-8.256,.28,.108,x,-.451)],white,.031)
    for j in range(6):
        box("Tread",(x,-.744+.224*j,-8.561),(.654,.195,.126),rubber,.023,1)
    group("foot"+key,"shin"+key,ankle)

# Preserve the editable hierarchy in rest space. The web mesh uses a 0.68
# scale so signed 16-bit vertex positions retain submillimetre precision.
bpy.context.view_layer.update()
empties={}
for name,parent,pivot in joints:
    node=link(bpy.data.objects.new("Actuator | "+name,None))
    node.empty_display_size=.12
    if parent:
        node.parent=empties[parent]
        node.location=Vector(pivot)-empties[parent].matrix_world.translation
    else: node.location=pivot
    empties[name]=node
    bpy.context.view_layer.update()
for ob in assigned:
    ob.parent=empties[joints[round(ob["joint"]*64)][0]]
    ob.matrix_parent_inverse=ob.parent.matrix_world.inverted()
for key in ["L","R"]:
    empties["upper"+key].rotation_euler.x=-1.14
    empties["lower"+key].rotation_euler.x=1.14
cam=link(bpy.data.objects.new("Full length",bpy.data.cameras.new("Full length")))
scene.camera=cam
cam.location=(0,-24,-3.78)
cam.rotation_euler.x=pi/2
cam.data.lens=77
scene.render.resolution_x=scene.render.resolution_y=1200
scene.cycles.samples=32
lights=[]
for i,p in enumerate([(-5,-5,4),(4,2,1),(4,-5,-3)]):
    light=link(bpy.data.objects.new("Softbox",bpy.data.lights.new("Area","AREA")))
    light.location=p
    light.rotation_euler=(Vector((0,0,-2))-Vector(p)).to_track_quat("-Z","Y").to_euler()
    light.data.energy=[1100,1500,513][i]
    light.data.size=5
    lights.append(light)
bpy.ops.wm.save_as_mainfile(filepath=str(BLEND/"Vigil-source.blend"),compress=True)
scale=.68
for ob in assigned:
    ob.parent=None
    ob.matrix_basis=Matrix.Scale(scale,4) @ ob.matrix_basis
for ob in lights+[cam]+list(empties.values()): bpy.data.objects.remove(ob,do_unlink=True)
bpy.context.view_layer.update()
finish("Vigil",dict(back=[.11,.141,.19],floor=[.045,.039,.037],exposure=1.03,
    boxes=[((-.65,.65,.5),61,48,3.3,(1,.962,.916)),
           ((.15,.91,-.41),124,63,3.2,(.69,.82,1)),
           ((.74,.46,.6),22,66,2.3,(.8,.91,1)),
           ((-.9,.23,-.4),14,68,5,(.77,.9,1)),
           ((.84,.2,-.61),28,49,5,(1,.64,.42)),
           ((-.18,.12,.97),8,47,1,(.77,.86,1))]),2048,.007,
    anchors=dict(origin=(0,0,0)))
meta=OUT/'Vigil.json'
data=json.loads(meta.read_text())
data["scale"]=scale
data["skeleton"]=[(key,parent,[x,z,-y]) for key,parent,(x,y,z) in joints]
meta.write_text(json.dumps(data,separators=(',',':')))
