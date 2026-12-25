// EVA 07 • metres, right handed, visor toward +Z. Pieces are built in joint space.
function expedition(map){
 const V=T.Vector3,PI=Math.PI,tau=2*PI;
 const suit=new T.Group(),limbs=[];
 const surface=(color,roughness=.56,metalness=.13)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const ivory=surface(0xdbe0e1,.32,.24),ceramic=surface(0xf1f4f7,.24,.36),seal=surface(0x12151b,.51,.14),steel=surface(0x717684,.25,.75),rim=surface(0x242839,.28,.6),gold=surface(0xb67334,.3,.63),stripe=surface(0xdf381c,.4,.23),fibre=surface(0xaab0bc,.68,.07);
 const lamp=new T.MeshBasicMaterial({color:0xd6fcff}),led=new T.MeshBasicMaterial({color:0xff6135});
 const tex=document.createElement('canvas');tex.width=tex.height=256;
 const ctx=tex.getContext('2d'),grain=ctx.createImageData(256,256);
 let seed=200;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<65536;i++){
  const q=98+rand()*114+20*Math.sin(i*1.57)*Math.cos(Math.floor(i/256)*1.57);
  grain.data.set([q,q,q,255],i*4);
 }
 ctx.putImageData(grain,0,0);
 const weave=new T.CanvasTexture(tex);weave.wrapS=weave.wrapT=T.RepeatWrapping;weave.repeat.set(3,2);
 const cloth=surface(0xd5d9de,.79,.03);cloth.bumpMap=weave;cloth.bumpScale=.0014;cloth.vertexColors=true;
 const stamp=document.createElement('canvas');stamp.width=512;stamp.height=176;
 const ink=stamp.getContext('2d'),tagMap=new T.CanvasTexture(stamp);
 tagMap.colorSpace=T.SRGBColorSpace;tagMap.anisotropy=4;
 function paint(text){
  ink.fillStyle='#0c111d';ink.fillRect(0,0,512,176);ink.fillStyle='#fff';ink.textAlign='center';ink.font='bold 103px Unbounded, sans-serif';ink.fillText(text,256,117,459);tagMap.needsUpdate=true;
 }
 const print=new T.MeshBasicMaterial({map:tagMap});
 function put(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
 const group=(p,x=0,y=0,z=0)=>put(p,new T.Group(),x,y,z);
 function mesh(p,g,m,x=0,y=0,z=0){
  const a=put(p,new T.Mesh(g,m),x,y,z);a.castShadow=a.receiveShadow=!m.isMeshBasicMaterial;return a
 }
 function box(p,m,x,y,z,w,h,d,b=.005){
  return mesh(p,new Round(w,h,d,1,b),m,x,y,z);
 }
 function oval(p,m,x,y,z,w,h,d,n=22){
  const a=mesh(p,new T.SphereGeometry(1,n,Math.max(10,n*.68|0)),m,x,y,z);a.scale.set(w,h,d);return a
 }
 function band(p,m,y,r,h,z=1,rt=r){
  const a=mesh(p,new T.CylinderGeometry(rt,r,h,40),m,0,y,0);a.scale.z=z;return a;
 }
 function wire(p,m,pts,r){
  return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new V(...v))),24,r,8,false),m);
 }
 function stud(p,m,x,y,z,r,d,axis='z'){
  const o=mesh(p,new T.CylinderGeometry(r,r,d,24),m,x,y,z);
  if(axis==='z')o.rotation.x=PI/2;else o.rotation.z=PI/2;return o
 }
 // Cut sections with variable pressure folds and darkened crease valleys.
 function quilt(p,y,length,r0,r1,depth,n,mag=1){
  const g=new T.CylinderGeometry(1,1,length,44,n*8,true),v=g.attributes.position,c=[],phase=rand()*tau;
  for(let i=0;i<v.count;i++){
   const y0=v.getY(i),u=.5-y0/length,x=v.getX(i),z=v.getZ(i),a=Math.atan2(x,z),e=Math.sin(PI*Math.max(0,Math.min(1,u)));
   const t=n*u+.21*Math.sin(a*2+u*12+phase)+.35*Math.sin(a-11*u)+.095*Math.sin(a*4+19*u)+.065*Math.sin(9*a+16*u);
   const ridge=Math.cos(t*tau)*.63+.27*Math.sin(t*3*PI+2*a)+.11*Math.cos(13*a+18*u);
   const gather=Math.pow(Math.max(0,-ridge),2);
   const r=(r0+(r1-r0)*u)*(1+.13*e+mag*(.072*ridge-.132*gather)*Math.pow(e,.44));
   v.setXYZ(i,r*x,y0,z*r*depth);
   const oc=.60+.38*e-.56*gather;
   c.push(oc,oc,oc);
  }
  g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(c,3));
  return mesh(p,g,cloth,0,y,0);
 }
 const spine=group(suit,0,.018,0),head=group(spine,0,.735,0);
 oval(spine,seal,0,.29,0,.248,.346,.186);
 quilt(spine,.20,.35,.22,.205,.77,6,.72);
 oval(spine,ivory,0,.427,0,.265,.20,.189);
 band(spine,seal,.535,.217,.064,.88,.19);
 for(const [h,r,m] of [[.549,.191,steel],[.571,.193,seal],[.59,.195,ceramic],[.604,.177,rim]])band(spine,m,h,r,.018,.98);
 box(spine,seal,0,.347,-.20,.48,.63,.274,.055);
 box(spine,ivory,0,.346,-.259,.47,.626,.208,.055);
 box(spine,rim,0,.302,-.361,.39,.49,.032,.01);
 box(spine,fibre,0,.314,-.38,.35,.395,.028,.015);
 for(let k=0;k<9;k++)box(spine,seal,0,.195+k*.028,-.393,.28,.012,.011);
 box(spine,ceramic,0,.584,-.33,.405,.095,.095,.014);
 for(const s of [-1,1]){
  const pack=group(spine,s*.214,.326,-.283);
  band(pack,steel,0,.055,.475);band(pack,ivory,0,.056,.352);
  for(const y of [-.173,.17])band(pack,rim,y,.057,.025);
  oval(pack,steel,0,.236,0,.055,.044,.055);
  box(spine,seal,s*.177,.431,.135,.051,.22,.06,.012).rotation.z=-s*.18;
  box(spine,fibre,s*.179,.445,.15,.038,.158,.052,.009).rotation.z=-s*.18;
  box(spine,ceramic,s*.184,.465,.186,.034,.081,.014);box(spine,lamp,s*.184,.474,.195,.021,.049,.008);
 }
 for(const s of [-1,1]){
  for(let i=0;i<7;i++){
   box(spine,steel,s*.18,.15+i*.045,-.392,.017,.026,.011,.002);
   box(spine,i%2?rim:steel,s*.221,.388-i*.039,-.331,.073,.009,.072,.002);
  }
  wire(spine,gold,[[s*.176,.58,-.253],[s*.25,.59,-.12],[s*.219,.54,.055],[s*.149,.435,.184]],.011);
  for(let i=0;i<5;i++)box(spine,rim,s*.203,.202+.053*i,-.104,.061,.027,.107);
 }
 box(spine,rim,0,.395,-.4,.231,.09,.015);
 box(spine,print,0,.4,-.411,.182,.056,.004,0).rotation.y=PI;
 box(spine,stripe,0,.086,-.38,.369,.039,.027);
 const dash=group(spine,0,.38,.178);dash.rotation.x=-.15;
 box(dash,seal,0,0,0,.318,.215,.106,.023);
 box(dash,ivory,0,0,.023,.302,.201,.104,.016);
 box(dash,rim,0,.024,.074,.258,.098,.017,.008);
 box(dash,print,-.036,.024,.084,.154,.054,.002,0);
 for(let i=0;i<4;i++)box(dash,i===3?led:lamp,.062+.013*i,.024,.084,.006,.037,.003);
 for(let i=-3;i<=3;i++)box(dash,i===-3?stripe:steel,.032*i,-.058,.08,.021,.027,.018);
 for(const s of [-1,1]){
  stud(spine,seal,s*.102,.188,.172,.056,.078);
  stud(spine,steel,s*.102,.188,.218,.046,.027);
  stud(spine,gold,s*.102,.188,.235,.034,.019);
  wire(spine,rim,[[s*.102,.188,.233],[s*.135,.132,.262],[s*.261,.119,.131],[s*.284,.166,-.085],[s*.224,.233,-.20]],.022);
  wire(spine,fibre,[[s*.112,.181,.242],[s*.145,.127,.26],[s*.267,.112,.126],[s*.292,.166,-.08],[s*.224,.236,-.2]],.007);
 }
 band(spine,seal,.057,.234,.08,.815);band(spine,rim,.06,.236,.032,.816);
 for(let i=-2;i<=2;i++){
  const a=i*.52;box(spine,i?fibre:steel,.223*Math.sin(a),.055,.185*Math.cos(a),.087,.069,.033,.006).rotation.y=a
 }
 // Helmet shell, shadow gasket, reflective gold visor, service fittings.
 oval(head,ceramic,0,.014,0,.218,.21,.218,48);
 oval(head,rim,0,.011,.045,.216,.191,.218,48);
 oval(head,seal,0,.013,.064,.211,.172,.212,48);
 const glass=new T.ShaderMaterial({uniforms:{envImage:{value:map},nextImage:{value:map},transition:{value:0},key:{value:new T.Color(1,.42,.1)}},
 vertexShader:`varying vec3 N,P;void main(){vec4 p=modelViewMatrix*vec4(position,1.);P=p.xyz;N=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`uniform sampler2D envImage,nextImage;uniform float transition;uniform vec3 key;varying vec3 N,P;
 void main(){
   vec3 n=normalize(N),v=normalize(-P),r=reflect(-v,n);
   float fres=pow(max(0.,1.-abs(dot(n,v))),2.);
   vec2 uv=vec2(.5+.43*r.x,.4+.53*r.y+.12*r.x);
   uv=clamp(uv,.001,.999);vec3 sky=mix(texture2D(envImage,uv).rgb,texture2D(nextImage,uv).rgb,transition);
   vec3 c=vec3(.004,.007,.013)+pow(sky,vec3(1.54))*vec3(2.1,.92,.27);
   c+=key*(.01+.51*fres+.16*pow(abs(n.y),3.));
   float reflection=abs(length(r.xy-vec2(.04,-.04))-.865);
   c+=key*exp(-65.*reflection)*.8;
   c+=vec3(1.,.68,.28)*pow(max(0.,dot(r,normalize(vec3(.8,.26,.38)))),80.)*4.;
   c+=vec3(.32,.51,.95)*smoothstep(.68,.99,-r.x)*smoothstep(.02,.74,r.y);
   c+=vec3(.7,.81,1.)*pow(max(0.,dot(r,normalize(vec3(-.55,.8,-.44)))),58.);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`});
 oval(head,glass,0,.015,.078,.202,.153,.208,52);
 for(const s of [-1,1]){
  stud(head,seal,s*.203,.004,-.008,.083,.053,'x');
  stud(head,ivory,s*.23,.004,-.008,.072,.023,'x');
  stud(head,steel,s*.244,.004,-.008,.048,.008,'x');
  stud(head,rim,s*.25,.004,-.008,.031,.009,'x');
  box(head,rim,s*.197,.092,.058,.064,.055,.129,.014);
  box(head,lamp,s*.197,.092,.123,.046,.026,.01);
  box(head,seal,s*.138,-.105,.145,.058,.018,.059,.008).rotation.z=s*.38;
 }
 for(const s of [-1,1]){
  for(let k=0;k<8;k++){
   const a=k*PI*.25;
   stud(head,rim,s*.243,.004+.059*Math.cos(a),-.008+.059*Math.sin(a),.005,.01,'x');
  }
  box(head,steel,s*.18,.111,-.045,.052,.034,.184);
  box(head,rim,s*.189,.118,-.042,.039,.034,.106);
 }
 box(head,rim,0,.213,.016,.103,.017,.139);
 box(head,stripe,0,.224,.017,.052,.006,.113);
 oval(suit,seal,0,-.055,0,.225,.137,.168);
 for(const s of [-1,1]){
  const arm=group(spine,s*.253,.446,0),elbow=group(arm,0,-.301,0),palm=group(elbow,0,-.308,0);
  const hip=group(suit,s*.129,-.054,0),knee=group(hip,0,-.423,0),boot=group(knee,0,-.36,0);
  oval(arm,seal,0,0,0,.127,.12,.126);
  oval(arm,ivory,0,-.018,0,.128,.127,.124);
  band(arm,rim,-.076,.123,.035);band(arm,stripe,-.096,.119,.017);
  quilt(arm,-.199,.21,.104,.087,1.05,4);
  box(arm,rim,s*.107,-.166,0,.014,.09,.095,.006);
  for(let i=-1;i<=1;i++)box(arm,i?ivory:stripe,s*.118,-.166+i*.019,0,.01,.012,.065);
  band(arm,steel,-.274,.095,.023);
  oval(elbow,seal,0,0,0,.094,.090,.098);
  quilt(elbow,-.143,.206,.092,.076,1.06,4);
  box(elbow,ivory,0,-.143,.083,.123,.161,.044,.018);
  box(elbow,rim,0,-.146,.106,.082,.107,.012);
  for(let k=0;k<4;k++)box(elbow,k?steel:lamp,0,-.11-.022*k,.114,.054,.008,.008);
  for(const [y,r,h,m] of [[-.243,.09,.04,rim],[-.264,.091,.017,gold],[-.28,.089,.018,ivory],[-.299,.074,.024,seal]])band(elbow,m,y,r,h);
  oval(palm,seal,0,-.061,0,.063,.082,.043);
  box(palm,ivory,0,-.055,.013,.117,.112,.061,.024);
  for(let i=0;i<4;i++){
   const knuckle=group(palm,(i-1.5)*.028,-.099,0);
   knuckle.rotation.z=(i-1.5)*.122;knuckle.rotation.x=.1+i*.055;
   const len=[.041,.05,.048,.039][i];
   oval(knuckle,ivory,0,-len*.54,0,.015,len*.7,.019,12);
   oval(knuckle,seal,0,-len,.001,.014,.017,.015,12);
   oval(knuckle,fibre,0,-len-.019,-.008,.013,.026,.016,12).rotation.x=.46;
   oval(knuckle,rim,0,-len-.036,-.021,.013,.014,.014,12);
  }
  oval(palm,ivory,-s*.069,-.071,-.015,.023,.056,.025,14).rotation.z=-s*.85;
  oval(palm,seal,-s*.098,-.105,-.03,.019,.032,.022,12).rotation.x=.48;
  oval(hip,rim,0,-.01,0,.129,.133,.144);
  quilt(hip,-.215,.337,.12,.098,1.135,6,.89);
  band(hip,rim,-.096,.132,.043,1.1);
  band(hip,stripe,-.11,.134,.013,1.09);
  const satchel=group(hip,s*.084,-.226,.077);satchel.rotation.y=s*.82;
  box(satchel,fibre,0,0,0,.149,.18,.095,.019);
  box(satchel,ivory,0,.048,.039,.149,.076,.044,.01);box(satchel,rim,0,.019,.062,.034,.071,.014);
  for(let i=0;i<3;i++)box(satchel,rim,-.043+i*.044,-.042,.053,.021,.066,.013);
  box(satchel,stripe,0,.066,.063,.103,.009,.005);
  for(const y of [-.131,-.32])band(hip,fibre,y,.13,.012,1.12);
  for(const y of [-.175,-.267])band(knee,rim,y,.114,.017,1.08);
  for(let i=0;i<4;i++){
    box(boot,fibre,0,-.015-i*.015,.141+i*.011,.124,.009,.014);
    box(knee,steel,0,-.032+i*.022,.144,.075,.005,.009);
  }
  band(hip,steel,-.352,.109,.034,1.117);
  oval(knee,seal,0,0,0,.103,.114,.117);
  box(knee,ivory,0,0,.102,.158,.16,.067,.031);
  box(knee,rim,0,0,.133,.113,.093,.021,.01);
  quilt(knee,-.217,.256,.106,.083,1.11,5,1.04);
  band(knee,rim,-.103,.111,.043,1.136);
  band(knee,stripe,-.129,.112,.02,1.14);
  box(knee,fibre,0,-.222,.109,.101,.131,.022,.008);
  band(knee,steel,-.327,.098,.05);band(knee,seal,-.35,.098,.031);
  box(boot,fibre,0,-.053,.048,.188,.149,.28,.042);
  box(boot,rim,0,-.093,.121,.194,.084,.173,.022);
  box(boot,seal,0,-.134,.049,.206,.052,.324,.014);
  for(let k=0;k<8;k++)box(boot,rim,0,-.16,-.085+k*.039,.192,.016,.023);
  limbs.push({s,arm,elbow,palm,hip,knee,boot});
 }
 function pose(t,fold,reach,look){
  spine.rotation.set(.055+.039*Math.cos(.86*t),.073*Math.sin(.52*t),-.04);
  head.rotation.set(-.11+.094*Math.sin(.64*t),.235*Math.cos(.47*t)+look,-.084+.046*Math.cos(.48*t));
  for(const {s,arm,elbow,palm,hip,knee,boot} of limbs){
   const a=Math.sin(t*.77+s*1.8),b=Math.cos(t*.6+s*1.1);
   arm.rotation.set(-.22-.12*a-.18*s-.32*reach,.17*s,s*(.654+.15*b+.18*s+.41*reach-.31*fold),'ZXY');
   elbow.rotation.set(-.55+.13*b-.38*fold,-.48*s,s*(.08+.22*a));
   palm.rotation.set(-.28+.14*a,.83*s+.17*b,.13*s);
   hip.rotation.set(-.53+.29*s+.14*b-.52*fold,.08*s,s*(.188+.068*a+.063*s));
   knee.rotation.set(.82-.22*s+.18*a+.47*fold,.12*s,.045*s);
   boot.rotation.x=.16+.18*b;
  }
 }
 // Keep each moving joint separate but batch its rigid hardware into one draw.
 // Surface parameters are stored with the vertices instead of issuing one call per fastener.
 const metal=new T.MeshStandardMaterial({vertexColors:true,metalness:1,roughness:1});
 metal.onBeforeCompile=shader=>{
   shader.vertexShader='attribute vec2 finish;varying vec2 vFinish;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFinish=finish;');
   shader.fragmentShader='varying vec2 vFinish;\n'+shader.fragmentShader.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=vFinish.x;roughnessFactor=vFinish.y;');
 };
 function batch(parent){
  const pieces=parent.children.filter(o=>o.isMesh&&o.material.isMeshStandardMaterial&&o.material!==cloth);
  for(const p of parent.children)if(p.isGroup)batch(p);
  if(pieces.length<2)return;
  const attrs={position:[],normal:[],color:[],finish:[]},indices=[];
  for(const obj of pieces){
   obj.updateMatrix();const g=obj.geometry.applyMatrix4(obj.matrix),a=g.attributes,offset=attrs.position.length/3;
   const m=obj.material,{r,g:green,b}=m.color;
   attrs.position.push(...a.position.array);attrs.normal.push(...a.normal.array);
   for(let i=0;i<a.position.count;i++){
    const shade=.8+.2*rand();
    attrs.color.push(r*shade,green*shade,b*shade);attrs.finish.push(m.metalness,m.roughness);
   }
   if(g.index)for(const id of g.index.array)indices.push(id+offset);
   else for(let i=0;i<a.position.count;i++)indices.push(offset+i);
   parent.remove(obj);g.dispose();
  }
  const geo=new T.BufferGeometry();
  for(const [key,a] of Object.entries(attrs))geo.setAttribute(key,new T.Float32BufferAttribute(a,key==='finish'?2:3));
  geo.setIndex(indices);mesh(parent,geo,metal);
 }
 batch(suit);
 return {suit,pose,paint,glass};
}
