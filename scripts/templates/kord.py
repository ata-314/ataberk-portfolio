"""KORD / Fold 01. Run Blender -b -t 6 --factory-startup -P scripts/templates/kord.py -- templates/models templates/models --samples 32
Imports the site's M2 model exporter. The editable scene keeps sewing panels and hardware separate.
"""
import sys,math,random
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from model import *
from mathutils.bvhtree import BVHTree
from math import exp, sqrt, tanh
random.seed(42)

def coating(name,color,met,rough):
    m=mat(name,color,met,rough)
    m.diffuse_color=(*MATS[name]['c'],1)
    m.roughness=rough
    m.metallic=met
    return m

light=dict(back=[.012,.014,.027],floor=[.034,.026,.045],exposure=1.16, boxes=[
    ((-.55,.56,.7),24,84,3.8,(.88,.93,1),.22),
    ((-.95,.2,-.45),15,95,7,(.09,.24,1),.4),
    ((.86,.08,-.58),11,94,7.4,(1,.62,.41),.45),
    ((.66,.15,.76),9,67,3.5,(.45,.59,1),.35),
    ((-.65,-.43,-.7),8,50,3.3,(.3,.9,1),.4),
    ((.1,1.,.12),80,64,3.0,(1,.96,.92),.3),
    ((.15,-.35,.9),60,28,.26,(.67,.68,.9),.56)
])

def finish_wear(name,anchors):
    # Retain the high-density garment topology for curved highlights; encode
    # short-range visibility per vertex in the second UV set.
    order=list(MATS)
    bpy.ops.object.select_all(action='SELECT')
    bpy.context.view_layer.objects.active=bpy.context.selected_objects[0]
    for ob in bpy.context.selected_objects:
        if ob.type=='MESH' and not ob.data.uv_layers.get('tex'):
            ob.data.uv_layers.new(name='tex')
        if ob.type=='CURVE':ob.data.bevel_resolution=0
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND/(name+'.blend')),compress=True)
    bpy.ops.object.convert(target="MESH")
    bpy.ops.object.join()
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    ob=bpy.context.view_layer.objects.active
    me=ob.data
    if not me.uv_layers.get("tex"):me.uv_layers.new(name="tex")
    if name=='Kord':
        # Only the sewn patches sample an image. Discard generated UVs on
        # plain faces so neighbouring triangles share their vertex data.
        tex=me.uv_layers['tex']
        for face in me.polygons:
            if me.materials[face.material_index].name!='Woven patch':
                for loop in face.loop_indices: tex.data[loop].uv=(0,0)
    uv=me.uv_layers.new(name='lm')
    me.update()
    log('AO',name,len(me.vertices),len(me.polygons))
    tree=BVHTree.FromPolygons([v.co for v in me.vertices],[f.vertices[:] for f in me.polygons])
    ao=np.ones((len(me.vertices),),np.float32)
    rays=[]
    for i in range(SAMPLES):
        phi=i*2.399963
        h=(i+.5)/SAMPLES
        rays.append(Vector((cos(phi)*sqrt(h),sin(phi)*sqrt(h),sqrt(1.-h))))
    if name=='Kord':
        for v in me.vertices:
            n=v.normal
            if n.length_squared<.1: continue
            q=Vector((0,0,1)).rotation_difference(n)
            origin=v.co+n*.0025
            coverage=0
            for ray in rays:
                d=tree.ray_cast(origin,q@ray,.37)[3]
                if d is not None:coverage+=(1-d/.37)**1.3
            ao[v.index]=max(.065,1.-1.16*coverage/SAMPLES)
    ids=np.empty(len(me.loops),np.int32);me.loops.foreach_get('vertex_index',ids)
    uv.data.foreach_set('uv',np.stack([ao[ids],np.full(len(ids),.5,np.float32)],axis=1).ravel())
    save(np.repeat(np.linspace(0.,1.,256)[None,:,None],6,axis=0).repeat(3,axis=2),OUT/(name+'-ao.webp'),100)
    export(ob,name,light,order,anchors)

def grid(name,fn,n,m,cloth,reverse=False,thick=0,uv=False):
    pts=[fn(i/n,j/m) for j in range(m+1) for i in range(n+1)]
    tex=[(i/n,j/m) for j in range(m+1) for i in range(n+1)] if uv else None
    faces=[]
    for j in range(m):
        for i in range(n):
            a=j*(n+1)+i
            f=(a,a+1,a+n+2,a+n+1)
            faces.append(f[::-1] if reverse else f)
    ob=mesh_obj(name,pts,faces,cloth,uv=tex,smooth=True)
    if thick:
        mod=ob.modifiers.new('Turned edge','SOLIDIFY');mod.thickness=thick;mod.offset=-1
    return ob

def blend(a,b,x):return a+(b-a)*x
def ramp(a,b,x):
    k=min(1,max(0,(x-a)/(b-a)))
    return k*k*(3-2*k)
def bell(x,r):return exp(-(x/r)**2)
def profile(t,items):
    for (a,x),(b,y) in zip(items,items[1:]):
        if t<=b:return blend(x,y,ramp(a,b,t))
    return items[-1][1]
def path(name,fn,r,cloth,n=40):
    return tube(name,[fn(i/n) for i in range(n+1)],r,cloth)

def leg(s,a,t,offset=0):
    # Two joined fronts share their rise and gradually open into oval leg sections.
    phase=s*1.77
    k=ramp(.155,.345,t)
    p=(a+pi/2)*.5
    hip=profile(t,[(0,.672),(.058,.69),(.18,.857),(.32,.914)])
    rx=profile(t,[(0,.453),(.35,.461),(.47,.474),(.63,.411),(.71,.437),(.83,.41),(.935,.366),(.978,.256),(1,.243)])
    ry=rx*(1.0+.1*sin(7*t))
    cx=.455+.376*ramp(.31,1.14,t)+.057*sin(6*t+1.2)*ramp(.38,.85,t)
    cy=(.117*s-.119)*bell(t-.637,.22)+s*.12*ramp(.56,1,t)
    x=blend(hip*sin(p),cx+rx*sin(a),k)
    y=blend(-(.426+.067*ramp(.06,.29,t))*cos(p),cy-ry*cos(a),k)
    z=1.8-3.6*t+.046*s*ramp(.78,1,t)
    # Pinches at the waistband, bias folds across thighs, compressed knees
    # and stacked folds where the shock cord gathers the fabric.
    ang=blend(p,a,k)
    f=.006*sin(13*ang+41*t+phase)+.011*sin(8*ang-16*t+.6*sin(61*t))
    f+=.006*cos(29*ang+11*t+cos(18*ang+45*t))
    f+=bell(t-.068,.089)*(.022*cos(28*p+34*t)+.014*sin(53*p-7*t))
    f+=.023*sin(12*ang+3*sin(9*t)+phase)*bell(t-.148,.07)
    for j,(h,r,w,d) in enumerate([(.19,.029,.028,.048),(.254,.036,.022,.061),(.311,.052,.019,.046),(.375,.036,.025,-.052),(.519,.04,.022,.046),(.568,.048,.024,-.064),(.626,.043,.031,-.027),(.703,.066,.022,.042),(.744,.034,.024,-.047),(.792,.055,.026,-.035),(.855,.061,.026,.035),(.897,.042,.022,-.038),(.93,.05,.026,.01)]):
        v=t-h-d*sin(ang+.5*sin(j+phase))-.008*sin(4*ang+phase+j*3)-.007*sin(6*ang+j)
        f+=r*(bell(v,w)-.79*bell(v-.94*w,w*.59))*(.68+.32*cos(2*ang+1.8*j+phase))
    f+=.035*bell(t-.92,.073)*cos(11*a+20*t+s+sin(43*t))
    f+=.016*bell(t-.453,.13)*sin(6*a+17*t+phase)
    f*=ramp(.0,.053,t)*(1-.76*ramp(.956,.978,t))*blend(ramp(0,.28,sin(p)),1,k)
    f+=offset
    return (s*(x+f*sin(ang)),y-f*cos(ang),z+.009*sin(7*p+3*t)*bell(t,.05))

def panel(s,name,a,b,l,h,m,depth=.018,slant=0,bow=.0,n=18,j=10,thick=.006,uv=False):
    def fn(u,v):
        w=sin(pi*u)*sin(pi*v)
        return leg(s,blend(a,b,u),blend(l,h,v)+slant*(u-.5),depth+w*(bow+.004*cos(9*u+3*v)))
    grid(name,fn,n,j,m,s>0,thick,uv)
    return fn

def edge(fn,where,m,r=.004):
    for i in where:
        path('Bound seam',lambda t:fn(t,0) if i=='t' else fn(t,1) if i=='b' else fn(0,t) if i=='l' else fn(1,t),r,m,24)

def webbing(p0,end,s,width=.062):
    def fn(u,t):
        return (p0[0]+s*(.10*sin(t*3.62)+.18*t)+width*(u-.5)*cos(2.22*t),p0[1]-.10*t+.075*sin(t*5)+width*(u-.5)*sin(2.22*t),p0[2]-end*t)
    grid('Free adjustment tape',fn,3,21,tape,True,.009)
    edge(fn,'lr',thread,.0028)
    grid('Tape stop',lambda u,v:Vector(fn(u,.937+v*.059))+Vector((0,-.006,0)),3,2,trim,True,.006)

def garment():
    reset()
    global tape,thread,trim
    body=coating("Prism ripstop","334057",.28,.24)
    knee=coating("Bias-cut panels","3b4154",.28,.295)
    pocket=coating("Bellows","253047",.23,.28)
    tape=coating("Nylon webbing","111420",.02,.49)
    band=coating("Elastic","181e28",.06,.38)
    thread=coating("Graphite piping","11161e",.14,.29)
    steel=coating("Satin steel","939dac",.84,.21)
    trim=coating("Signal","d1ff48",.04,.34)
    label=coating("Woven patch","eeeeee",.0,.48)
    silver=coating("Reflective welt","adb5c7",.35,.28)
    inner=coating("Lining","080a0f",.0,.6)
    anchors={}
    for s in [-1,1]:
        grid('Shell '+str(s),lambda a,t:leg(s,a*2*pi-pi/2,t),78,147,body,s>0)
        panel(s,'Inside waist',-pi/2,pi*1.5,.004,.117,inner,-.032,n=54,thick=0)
        panel(s,'Inside cuff',-pi/2,pi*1.5,.861,1,inner,-.038,n=38,thick=0)
        for a in [pi*.5,-pi*.5]:
            path('Leg piping',lambda v:leg(s,a,.04+.94*v,.007),.008,thread,105)
        for h in [.028,.058,.973,.995]:
            path('Topstitch',lambda v:leg(s,v*2*pi-pi/2,h,.018),.006,thread,90)
        # Waist facing, continuous belt and raised keepers.
        panel(s,'Waist',-pi/2,1.5*pi,0,.061,band,.012,n=68,j=7,thick=.025)
        panel(s,'Belt',-pi/2,1.5*pi,.011,.047,tape,.039,n=68,j=6,thick=.018)
        for a in [-.67,.82,2.14,3.79]:
            panel(s,'Keeper',a-.108,a+.108,.002,.067,body,.06,bow=.018,n=4,j=6,thick=.012)
        # Hand pockets, sealed zipper and slider.

        def zipline(t):return leg(s,.044+t*.58,.083+t*.154,.026)
        path('Zip tape',zipline,.023,tape,28)
        path('Zip coil',lambda t:Vector(zipline(t))+Vector((.016*s,-.014,0)),.006,steel,28)
        z=Vector(zipline(.12))
        box('Zip slider',z,(.067,.071,.097),steel,.012,2)
        path('Lanyard',lambda u:z+Vector((s*.052*sin(u*2*pi),-.05-.05*sin(pi*u),-.21*sin(pi*u))),.009,thread,21)
        box('Pull',z+Vector((0,-.103,-.214)),(.052,.041,.106),trim,.008,2)
        # Dimensional thigh cargo pocket on a curved patch.
        a0=.04 if s==1 else -.14
        b0=1.81
        slant=-.036 if s==1 else .029
        base=panel(s,'Cargo surround',a0-.07,b0+.05,.268,.507,thread,.023,slant,.015,23,21)
        bag=panel(s,'Expanding pocket',a0,b0,.285,.497,pocket,.081,slant,.052,27,21,.066)
        edge(bag,'blr',thread,.009)
        flap=panel(s,'Fold-over storm flap',a0-.015,b0+.01,.264,.349,knee,.139,slant,.027,24,10,.041)
        edge(flap,'tb',thread,.009)
        path('Reflective lip',lambda u:Vector(flap(.04+.92*u,.915))+Vector((s*.005,-.005,0)),.007,silver,24)
        for a in [a0+.23,b0-.27]:
            loop=panel(s,'Pocket latch',a-.082,a+.082,.309,.403,tape,.16,slant,n=5,j=9,thick=.012)
            pos=Vector(loop(.5,.6))
            box('Closure',pos,(.085,.066,.094),thread,.014,2)
            box('Lock',pos+Vector((s*.012,-.034,0)),(.049,.013,.048),steel,.004,1)
        webbing(Vector(flap(.94,.84)),.63 if s==1 else .87,s)
        label_fn=panel(s,'Reflective size patch',a0+.12,a0+.94,.407,.461,label,.145,slant*.42,n=10,j=5,uv=True)
        if s<0:anchors['pocket']=label_fn(.48,.5)
        pad=panel(s,'Articulated knee',-1.13,1.39,.558,.713,knee,.019,.027,.02,32,19,.012)
        edge(pad,'tb',thread,.007)
        for h in [.541,.731]:
            path('Dart',lambda u:leg(s,-1.06+u*2.38,h+.026*(u-.5),.012),.0045,thread,36)
        panel(s,'Calf reinforcement',1.53,4.22,.702,.861,pocket,.012,-.048,.02,31,13)
        # Rear jet pocket and reflective tracking mark.
        rear=panel(s,'Jet pocket',2.31,4.19,.131,.197,pocket,.029,.008,.019,19,7)
        edge(rear,'b',thread,.011)
        path('Rear welt',lambda u:rear(.06+.88*u,.8),.007,silver,17)
        cuff=panel(s,'Cuff channel',-pi/2,1.5*pi,.967,1,band,.016,n=52,j=5,thick=.018)
        end=Vector(cuff(.494,.42))
        path('Shock cord',lambda u:end+Vector((s*.17*sin(pi*u),.051*sin(6.283*u),-.142*sin(pi*u))),.009,thread,19)
        box('Cord stop',end+Vector((.09*s,-.024,-.039)),(.08,.09,.069),trim,.012,2)
        if s==1:
            anchors['knee']=pad(.45,.39)
            anchors['cuff']=tuple(end)
    buckle=(0,-.49,1.691)
    box('Cam buckle',buckle,(.318,.094,.151),steel,.022,3)
    box('Buckle inset',(0,-.542,1.691),(.258,.029,.103),thread,.011,2)
    for x in [-.07,-.028,.014]:
        box('Lock bars',(x,-.559,1.69),(.017,.009,.057),trim,.003,1).rotation_euler.y=0
    anchors['belt']=buckle
    path('Fly seam',lambda t:leg(1,-pi/2+.214*(1-ramp(.75,1,t)),.066+.168*t,.012),.006,thread,27)
    finish_wear('Kord',anchors)

def layers():
    reset()
    # Four pieces cut on the same bias. Offset the real mesh positions in the
    # vertex shader to open the stack. Each ply has a different surface relief.
    for j,(title,col,metal,rough) in enumerate([
        ('Coated face','1a4168',.36,.18),('Woven grid','554486',.27,.31),
        ('Channel mesh','1b2782',.08,.36),('Skin side','6d7193',.03,.46)]):
        cloth=coating(title,col,metal,rough)
        def pt(u,v):
            x,y=(u-.5)*2.54,(v-.5)*2.26
            edge=.075*cos(3*x+.53*y)+.096*sin(2*y+.9*x)+.06*x*y
            z=(1.5-j)*.42+edge
            if j==2:z+=.112*abs(sin(5*pi*u))**.52-.04
            return x,y,z
        ob=grid(title,pt,54 if j!=2 else 90,26,cloth,False,.065 if j==2 else .022,True)
        if j==2:
            for v in [.19,.49,.82]:
                path('Baffle',lambda t:pt(t,v),.006,cloth,48)
    finish_wear('Ply',{})

if __name__=='__main__':
    garment()
    layers()
