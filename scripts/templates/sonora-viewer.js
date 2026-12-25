import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const id=s=>document.getElementById(s);
const panel=id('listening3d'),entry=id('enter3d'),stage=id('world3d'),status=id('status3d');
const buttons=Array.from(panel.querySelectorAll('[data-view]'));
const en=document.documentElement.lang==='en';
const V=(...p)=>new T.Vector3(...p);
const palette={blue:[0x779eff,0x192846,0x143b78],wine:[0xff597f,0x421029,0x781837],jade:[0x4ceac2,0x0b322e,0x12614c]};
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let world,camera,render,controls,clock,env,glb,pickup,rotor,lid,knob,light,edge,bulb,fill;
let lastTheme='',lastIndex=-1,open=false,loading=false,mode='turntable',closed=false,armYaw=0,spin=0,move=null;
let albums=[],mat={},pos=[],archive;
const get=name=>glb.getObjectByName(name);
const focusPoints=()=>{
 const portrait=stage.clientWidth/stage.clientHeight<.94;
 const factor=Math.max(1,.98*stage.clientHeight/stage.clientWidth);
 return {
 room:[V(-.15,1.55,0),V(0,2.39,10.92).multiplyScalar(portrait?1.2:1)],
 turntable:[V(0,1.05,0),V(2.7,2.62,5.18).multiplyScalar(Math.min(1.98,factor))],
 needle:[V(.48,1.046,.83),V(.52,.42,1.24).multiplyScalar(factor)],
 shelf:[V(0,.26,0),V(.05,.46,7.2).multiplyScalar(Math.max(1,factor*.79))],
 };
};
function applyTheme(){
 const theme=document.body.dataset.theme;if(theme===lastTheme)return;
 const [accent,wall,glaze]=palette[theme];lastTheme=theme;
 light.color.setHex(accent);edge.color.setHex(accent);
 for(const m of ['Plaster','Velour'])if(mat[m])mat[m].color.setHex(wall);
 mat['Glazed ceramic'].color.setHex(glaze);
 mat.Evening.color.setHex(accent);mat.Evening.emissive.setHex(accent);mat.Evening.emissiveIntensity=.06;
}
function preset(key,snap=false){
 mode=key;const shelf=mode==='shelf';
 for(const el of buttons)el.setAttribute('aria-pressed',el.dataset.view===mode);
 panel.classList.toggle('showAlbum',shelf);
 const [aim,offset]=focusPoints()[key];
 const changing=glb.visible===shelf;
 glb.visible=!shelf;
 archive.visible=shelf;
 controls.minDistance=shelf?2.65:mode==='needle'?.68:2.2;
 controls.maxDistance=shelf?19:mode==='room'?14:mode==='needle'?5:12;
 controls.minPolarAngle=.12;controls.maxPolarAngle=shelf?Math.PI-.12:Math.PI*.486;
 controls.minAzimuthAngle=shelf?-Infinity:-1.17;controls.maxAzimuthAngle=shelf?Infinity:1.17;
 move={from:camera.position.clone(),to:aim.clone().add(offset),a:controls.target.clone(),b:aim,start:performance.now()};
 if(snap||reduce.matches||changing){controls.target.copy(aim);camera.position.copy(move.to);move=null}
 controls.update();
}
function resize(){
 if(!render||!open)return;
 const w=stage.clientWidth,h=stage.clientHeight;
 if(!w||!h)return;
 camera.aspect=w/h;camera.updateProjectionMatrix();render.setSize(w,h,false);
 if(glb&&archive)preset(mode,true);
}
function prepareMaterials(){
 const processed=new Set();
 glb.traverse(obj=>{
  if(!obj.isMesh)return;
  const m=obj.material,k=m.name;
  mat[k]=m;
  obj.receiveShadow=true;
  obj.castShadow=!/Plexiglass|Silk|Opal|City|Evening|Velour/.test(k);
  if(processed.has(m))return;
  processed.add(m);
  if(k==='Plexiglass'){
   m.transparent=true;m.opacity=.21;m.depthWrite=false;m.roughness=.11;m.metalness=.34;m.side=T.FrontSide;
  }
  if(k==='Silk'){
   m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance*=0.87+normal.x*0.43;');
   };
  }
  if(k==='Silk'||k==='Opal'){
   m.emissive.setHex(0xffa054);m.emissiveIntensity=k==='Silk'?.94:2;
  }
  if(k==='Oiled walnut'||k==='Rosewood'||k==='Lacquer • LP'){
   const isDisc=k==='Lacquer • LP';
   m.customProgramCacheKey=()=>isDisc?'disc':'grain';
   m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 rawPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrawPos=position;');
    shader.fragmentShader='varying vec3 rawPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',isDisc?
    `#include <color_fragment>
    float radius=length(rawPos.xz);
    float band=sin(radius*785.+sin(radius*61.)*.32)*(1.-smoothstep(.002,.007,fwidth(radius)));
    diffuseColor.rgb*=1.0+.31*band;`:
    `#include <color_fragment>
    float u=(rawPos.z-rawPos.y);
    float f=u*58.+sin(rawPos.x*1.21+u*3.)*2.1+sin(u*11.+rawPos.x)*.91;
    float ripples=sin(rawPos.x*.78+sin(u*94.)*.75);
    float grain=.7+.104*sin(f+2.*ripples)+.073*sin(1.7*f+sin(rawPos.x*6.))+.062*cos(4.82*f)+.068*ripples;
    diffuseColor.rgb*=grain;`);
    if(isDisc)shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=0.275+0.043*band;');
   };
  }
  if(k==='Lacquer • LP'){m.color.setHex(0x14141a);m.metalness=.49}
  if(k==='Glazed ceramic'){m.roughness=.17;m.metalness=.31}
  if(k==='Rosewood'||k==='Oiled walnut'){m.roughness=.415;m.color.setHex(k==='Rosewood'?0x733818:0x5c2e17)}
 });
}
function contactShadows(){
 const cvs=document.createElement('canvas');cvs.width=cvs.height=128;
 const c=cvs.getContext('2d'),g=c.createRadialGradient(64,64,5,64,64,64);
 g.addColorStop(0,'#000');g.addColorStop(.6,'#000b');g.addColorStop(1,'#0000');
 c.fillStyle=g;c.fillRect(0,0,128,128);
 const map=new T.CanvasTexture(cvs);
 for(const [x,z,w,d,h] of [[0,0,7,5.12,0],[-3.29,-.88,1.94,1.94,0],[6.42,-.82,3.67,3.2,0],[-6.42,-.82,3.67,3.2,0],[3.36,-2.29,5,1.55,0],[-.44,-.082,4,4,.723],[1.67,-.934,1.21,1.21,.723]]){
  const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.98}));
  m.rotation.x=-Math.PI/2;m.position.set(x,h+.004,z);glb.add(m);
 }
}
function makeArchive(){
 archive=new T.Group();world.add(archive);
 // Reuse the five gatefolds exported from the Blender scene, including the vinyl inserts.
 for(let i=0;i<5;i++){
  const sleeve=get('Album'+i);albums.push(sleeve);pos.push(sleeve.position.clone());
  const copy=sleeve.clone(true);copy.position.set(0,0,0);copy.rotation.set(0,0,0);
  for(const part of copy.children){
   if(['Lacquer • LP','Vermilion','Ebonite'].includes(part.material.name))part.userData.insert=true;
  }
  copy.userData.id=i;archive.add(copy);
 }
}
function setAlbum(j){
 if(j===lastIndex)return;
 lastIndex=j;
 for(let i=0;i<5;i++){
  albums[i].position.copy(pos[(i-j+5)%5]);
  let d=(i-j+5)%5;if(d>2)d-=5;
  archive.children[i].userData.diff=d;
 }
 id('album3d').textContent=current().composer+' · '+current().name;
 mat.Vermilion.color.setHex([0xe65629,0x3c9998,0xd69240,0xd56d86,0x7078d2][j]);
}
function step(){
 if(!open||!glb)return;
 const t=performance.now(),dt=Math.min((t-clock)*.001,.065);clock=t;
 const on=!video.paused;
 applyTheme();setAlbum(index);
 if(move){
  const f=Math.min(1,(t-move.start)/840),u=f*f*(3-2*f);
  camera.position.lerpVectors(move.from,move.to,u);controls.target.lerpVectors(move.a,move.b,u);
  if(f===1)move=null;
 }
 if(mode==='shelf'){
  world.background.setHex(0x080c14);
  for(const copy of archive.children){
   const d=copy.userData.diff;
   const f=reduce.matches||!copy.userData.ready?1:1-Math.exp(-dt*8);
   copy.userData.ready=true;
   const shift=Math.sign(d)*(3.03+1.82*(Math.abs(d)-1));
   copy.position.lerp(V(shift,-Math.abs(d)*.16,-Math.abs(d)*1.16),f);
   copy.rotation.y+=(-Math.sign(d)*.72-copy.rotation.y)*f;
   for(const part of copy.children)if(part.userData.insert)part.position.y+=((d?0:.76)-part.position.y)*f;
  }
  light.intensity=15;edge.intensity=38;bulb.intensity=10;fill.intensity=2.4;
 }else{
  world.background.setHex(0x101827);
  light.intensity=29;edge.intensity=36;bulb.intensity=17;fill.intensity=.28;
 }
 const follow=reduce.matches?1:1-Math.exp(-dt*6);
 spin+=((on?1:0)-spin)*follow;
 if(!reduce.matches)rotor.rotation.y-=dt*spin*Math.PI*10/9;
 const progress=Math.min(1,(video.currentTime||0)/(video.duration||90));
 armYaw+=((-.42*progress)-armYaw)*follow;
 pickup.rotation.y=armYaw;
 pickup.position.y+=(1.18+(on?0:.075)-pickup.position.y)*follow;
 lid.rotation.x+=((closed?Math.PI/2+.245:0)-lid.rotation.x)*follow;
 lid.position.y=.81+.69*lid.rotation.x/(Math.PI/2+.245);
 knob.rotation.y+=(2*(.5-(video.muted?0:video.volume))-knob.rotation.y)*follow;
 controls.update();render.render(world,camera);
}
function toggleLid(){
 closed=!closed;id('lid3d').setAttribute('aria-pressed',closed);
 id('lid3d').textContent=closed?(en?'Open lid':'Kapağı aç'):(en?'Close lid':'Kapağı kapat');
}
async function build(){
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false});
 render=renderer;
 render.setPixelRatio(Math.min(devicePixelRatio,1.6));
 render.toneMapping=T.ACESFilmicToneMapping;render.toneMappingExposure=.93;
 render.shadowMap.enabled=true;render.shadowMap.type=T.PCFShadowMap;
 stage.appendChild(render.domElement);
 world=new T.Scene();world.background=new T.Color(0x11151e);
 const pm=new T.PMREMGenerator(render);
 const envRoom=new RoomEnvironment();
 env=pm.fromScene(envRoom,.04);world.environment=env.texture;world.environmentIntensity=.21;
 envRoom.dispose();pm.dispose();
 camera=new T.PerspectiveCamera(42,1,.04,80);camera.position.set(2.5,3.1,4.1);
 controls=new OrbitControls(camera,render.domElement);
 controls.enablePan=false;controls.enableDamping=true;controls.dampingFactor=.12;
 controls.addEventListener('start',()=>move=null);
 resize();
 const lights=(color,intensity,x,y,z)=>{
  const l=new T.PointLight(color,intensity,22,2);l.position.set(x,y,z);world.add(l);return l
 };
 light=lights(0xaacfff,36,-5.2,4.2,-2.6);edge=lights(0x7299ff,54,4.4,4.8,-1.3);
 bulb=lights(0xffb865,24,-3.29,2.11,-.88);
 fill=new T.HemisphereLight(0xffebd8,0x99796a,.57);world.add(fill);
 const key=new T.SpotLight(0xffdeba,23,25,.96,.72,2);key.position.set(1.85,6.23,3.6);key.castShadow=true;
 key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.00018;key.shadow.normalBias=.008;
 world.add(key);world.add(key.target);
 const data=await new GLTFLoader().loadAsync(asset('studio.glb'));
 glb=data.scene;world.add(glb);
 pickup=get('Pickup');rotor=get('SpinningLP');lid=get('DustCover');knob=get('VolumeDial');
 prepareMaterials();contactShadows();makeArchive();setAlbum(index);
 const ray=new T.Raycaster();
 let origin;
 render.domElement.addEventListener('pointerdown',e=>origin=[e.clientX,e.clientY]);
 render.domElement.addEventListener('pointerup',e=>{
  if(!origin||Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>6)return;
  const rect=render.domElement.getBoundingClientRect();
  ray.setFromCamera({x:(e.clientX-rect.x)/rect.width*2-1,y:1-(e.clientY-rect.y)/rect.height*2},camera);
  const targets=mode==='shelf'?[archive]:[rotor,pickup,lid,...albums];
  const hit=ray.intersectObjects(targets,true)[0];
  if(!hit)return;
  const group=hit.object.parent;
  if(mode==='shelf'&&group.userData.id!==index)choose(group.userData.id,!video.paused);
  else if(group===lid)toggleLid();
  else if(albums.includes(group))preset('shelf');
  else toggle();
 });
 clock=performance.now();preset(mode,true);
}
async function enter(view){
 panel.hidden=false;open=true;
 document.body.classList.add('inspecting');
 id('exit3d').focus({preventScroll:true});
 if(!glb){
  if(loading)return;
  mode=view;loading=true;status.hidden=false;
  try{await build();status.hidden=true}
  catch(error){
   console.error(error);
   status.textContent=en?'3D view unavailable. Close to return to the record player.':'3D görünüm açılamadı. Pikaba dönmek için kapatın.';
   render?.dispose();stage.replaceChildren();render=null;glb=null;return;
  }finally{loading=false}
 }
 if(!open)return;
 resize();preset(view,true);clock=performance.now();render.setAnimationLoop(step);
}
function leave(){
 if(!open)return;
 open=false;render?.setAnimationLoop(null);
 document.body.classList.remove('inspecting');panel.hidden=true;
}
entry.onclick=()=>enter('turntable');
if(location.hash==='#3d')enter('turntable');
id('sleeve3d').onclick=()=>enter('shelf');
id('exit3d').onclick=leave;
id('lid3d').onclick=toggleLid;
buttons.forEach(btn=>btn.onclick=()=>{if(glb)preset(btn.dataset.view)});
document.querySelectorAll('header a, #song').forEach(el=>el.addEventListener('click',leave));
addEventListener('resize',resize);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))leave()});
