const canvas=$('#sky'),motion=matchMedia('(prefers-reduced-motion:reduce)');
let yaw=0,px=0,py=0,scan=false;
function studio(){
 const context=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
 if(!context)throw new Error('WebGL 2 unavailable');
 const renderer=new T.WebGLRenderer({canvas,context});
 const camera=new T.PerspectiveCamera(38,1,.055,240),scene=new T.Scene();
 const day=group(scene),lab=group(scene);
 const sun=put(scene,new T.DirectionalLight(0xfff6e5,2.34),7,7,-2);
 const sky=put(scene,new T.HemisphereLight(0xe0f4ff,0x789dc2,1.55));
 const rim=put(scene,new T.DirectionalLight(0x88eaff,1.24),-5,3,-5);
 const accent=ink(0xff542b,{side:T.DoubleSide});
 function refresh(){accent.color.set(getComputedStyle(document.documentElement).getPropertyValue('--accent').trim())}
 refresh();addEventListener('accent',refresh);
 const station=group(day);
 const clouds=climate(day),ground=mountains(day),dome=observatory(station,accent),dust=snow(scene,3000);
 const archive=chamber(lab,accent),flight=migration(day);
 let scale=min(devicePixelRatio,1.6);
 function size(){
   const w=innerWidth,h=innerHeight;
   renderer.setPixelRatio(min(scale,sqrt(2250000/(w*h))));
   renderer.setSize(w,h,false);camera.aspect=w/h;
   camera.fov=2*Math.atan(.344*max(1,1.02/camera.aspect))*180/PI;camera.updateProjectionMatrix()
 }
 size();addEventListener('resize',size);
 return function render(s,t){
   const mobile=camera.aspect<.93,enter=smooth(.01,.68,s),angle=(-.47+px*.075+yaw)*(1-enter);
   const night=s>3.62,inside=s>.64&&!night;
   station.visible=!night;day.visible=!inside;lab.visible=inside;
   sky.intensity=night?1.86:inside?1.75:1.55;
   rim.intensity=inside?3.26:1.24;
   sun.position.set(inside?-4:7,7,inside?5:-2);
   if(inside){
     const distance=(mobile?11.55:9.44)-2.33*(1-smooth(.64,1,s))+.28*sin(PI*s)-smooth(3.08,3.66,s)*6.6;
     camera.position.set(.45*px,.32*py,distance);
     camera.lookAt(0,mobile?-.48:0,0);
     archive(s,t,yaw+px*.29,scan)
   }else{
     if(night){
       camera.position.set(1.34*px+.66*sin(t*.18),1.86+py*.47,(mobile?11.5:10.72)+(4-s)*13);
       camera.lookAt(.55*sin(t*.23),mobile?1.37:2.3,-2)
     }else{
       const r=mix(mobile?14.5:13.9,3.88,enter);
       camera.position.set(r*sin(angle),mix(3.56+py*.34,.94,enter),r*cos(angle));
       camera.lookAt(0,mix(mobile?.4:1.81,.9,enter),0);
       dome(s,t)
     }
     clouds(camera,t,night?1:0);ground(night?1:0);flight(s,t)
   }
   dust(t);
   renderer.render(scene,camera)
 }
}
const stops=[...document.querySelectorAll('article')],dialog=$('dialog'),auto=$('#auto'),sound=$('#sound'),scanButton=$('#scan');
const tr=document.documentElement.lang==='tr',wind=new Audio();
const windBytes=Uint8Array.from(atob(windClip.split(',')[1]),ch=>ch.charCodeAt(0));
wind.src=URL.createObjectURL(new Blob([windBytes],{type:'audio/mpeg'}));
wind.loop=true;wind.volume=.47;
const toggle=(button,on)=>button.setAttribute('aria-pressed',String(on));
let draw=null,active=-1,goal=0,position=0,t=1.45,prevTime=0,run=false,transition=null,pan=null,manualYaw=0;
try{draw=studio()}catch(err){console.warn('3D',err.message)}
function fallback(){
 draw=null;canvas.hidden=true;scan=false;active=-1;chapter(Math.round(position))
}
canvas.addEventListener('webglcontextlost',fallback);
function menu(notes){
 stop();$('#heading').textContent=notes?$('h1').textContent:tr?'Bölümler':'Chapters';
 $('#log').hidden=!notes;$('#chapters').hidden=notes;
 $('#log').textContent=stops[active].querySelector('aside').textContent;
 $('#num').textContent='0'+(active+1);
 dialog.showModal();$('#close').focus()
}
$('#index').onclick=()=>menu(false);$('#tag').onclick=()=>menu(true);
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()};
for(const [i,item] of stops.entries()){
 for(const id of ['rail','chapters']){
   const el=document.createElement('button'),name=item.querySelector('strong').textContent;
   el.innerHTML='<span class="mono">0'+(i+1)+'</span>';
   el.setAttribute('aria-label',name);
   if(id==='chapters')el.append(name);
   el.onclick=()=>{dialog.close();go(i)};
   $('#'+id).append(el)
 }
}
function chapter(i){
 if(i===active)return;
 active=i;
 const a=stops[i],name=a.querySelector('strong').textContent;
 $('#coords').textContent=a.dataset.id;
 $('#info .meta').textContent='0'+(i+1)+' / '+a.querySelector('i').textContent;
 $('h1').textContent=name;
 $('#info h1+div').textContent=a.querySelector('p').textContent;
 $('#prev').disabled=!i;
 $('#start span').textContent=i===4?(tr?'Başa dön':'Restart'):i===0?(tr?'Keşfe başla':'Explore'):(tr?'İlerle':'Continue');
 $('#next').setAttribute('aria-label',i===4?(tr?'Başa dön':'Restart'):(tr?'Sonraki':'Next'));
 $('#next path').setAttribute('d',i===4?'M4 9a9 9 0 1 1 0 7M4 3v6h6':'M4 12h16l-7-7M20 12l-7 7');
 for(const id of ['rail','chapters']) [...$('#'+id).children].forEach((b,k)=>b.setAttribute('aria-current',i===k?'true':'false'));
 scanButton.hidden=!draw||i===0||i===4;
 if(scanButton.hidden){scan=false;toggle(scanButton,false)}
 if(!draw){
   $('#photo').src=$('#plates').children[i].src;
   $('#photo').alt=name;
   $('#view').style.setProperty('--back','url("'+$('#photo').src+'")');
   if(i===1||i===2)$('#info h1+div').textContent=tr?'Saha notunu aç veya bir sonraki bölüme geç.':'Open the field note or go to the next chapter.'
 }
}
function read(){goal=clamp(scrollY/max(1,document.documentElement.scrollHeight-innerHeight))*4}
function seek(s){
 goal=s;scrollTo(0,s/4*(document.documentElement.scrollHeight-innerHeight))
}
function stop(){
 run=false;transition=null;toggle(auto,false);
 $('#auto path').setAttribute('d','M6 4 20 12 6 20Z');
 $('#auto span').textContent=tr?'Otomatik tur':'Auto tour';
 auto.setAttribute('aria-label',$('#auto span').textContent)
}
function go(i){
 stop();manualYaw=0;
 if(motion.matches||!draw){seek(i);position=i;return}
 transition={from:position,to:i,start:performance.now(),duration:1300+400*abs(position-i)}
}
function next(){go((active+1)%5)}
$('#prev').onclick=()=>go(max(0,active-1));$('#next').onclick=$('#start').onclick=next;
$('#home').onclick=()=>go(0);
auto.onclick=()=>{
 if(run){stop();return}
 if(position>3.98){seek(0);position=0}
 transition=null;run=true;toggle(auto,true);
 $('#auto path').setAttribute('d','M6 5H9V19H6ZM15 5H18V19H15Z');
 $('#auto span').textContent=tr?'Duraklat':'Pause';auto.setAttribute('aria-label',$('#auto span').textContent)
};
sound.onclick=async()=>{
 if(!wind.paused){wind.pause();return}
 try{await wind.play()}catch{toggle(sound,false)}
};
wind.onplay=()=>toggle(sound,true);wind.onpause=()=>toggle(sound,false);
scanButton.onclick=()=>{scan=!scan;toggle(scanButton,scan)};
addEventListener('scroll',read,{passive:true});
addEventListener('resize',read);
addEventListener('wheel',stop,{passive:true});
addEventListener('touchstart',stop,{passive:true});
addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End','PageDown','PageUp'].includes(e.key)){
   e.preventDefault();
   if(e.key==='Home')go(0);else if(e.key==='End')go(4);else go(max(0,min(4,active+(/Left|Up/.test(e.key)?-1:1))))
 }else if(e.key===' '&&e.target===document.body){e.preventDefault();next()}
});
canvas.onpointerdown=e=>{stop();pan=e.clientX;canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{
 if(pan!==null){
   manualYaw+=(e.clientX-pan)*5/innerWidth;pan=e.clientX;
   if(!active)manualYaw=max(-.94,min(1.85,manualYaw))
 }else if(e.pointerType==='mouse'&&!motion.matches){
   px=e.clientX/innerWidth*2-1;py=1-e.clientY/innerHeight*2
 }
};
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>pan=null;
let animationTime=0,inView=true,flashTime=0,lastFrame='',lastDraw=0;
addEventListener('accent',()=>{lastFrame=''});
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(!inView)wind.pause()}).observe($('#view'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)wind.pause()});
function frame(now){
 requestAnimationFrame(frame);
 const dt=min(.09,(now-prevTime)/1000);prevTime=now;
 if(!inView||document.hidden||dialog.open)return;
 const reduced=motion.matches;
 if(scanButton.hidden&&scan){scan=false;toggle(scanButton,false)}
 if(transition){
   const f=clamp((now-transition.start)/transition.duration);
   seek(mix(transition.from,transition.to,smooth(0,1,f)));
   if(f===1)transition=null
 }
 if(run){
   seek(min(4,goal+dt*.091));
   if(goal>=4)stop()
 }
 position=mix(position,goal,reduced||!draw?1:1-exp(-dt*9));
 if(abs(position-goal)<.0005)position=goal;
 if(position<.65)manualYaw=max(-.94,min(1.85,manualYaw));
 yaw=mix(yaw,manualYaw,reduced?1:1-exp(-dt*11));
 const i=position<.64?0:position<1.54?1:position<2.52?2:position<3.62?3:4;
 chapter(i);
 const key=[position,yaw,scan,innerWidth,innerHeight,px,py].join('/');
 if(reduced&&lastFrame===key)return;
 if(now-lastDraw<1000/65&&!reduced)return;
 lastDraw=now;lastFrame=key;
 if(!reduced)t+=min(.09,(now-animationTime)/1000);animationTime=now;
 $('#bar').style.transform='scaleX('+position/4+')';
 document.body.classList.toggle('night',i!==0);
 const flash=max(1-abs(position-.64)/.102,1-abs(position-3.62)/.096);
 flashTime=abs(goal-position)<.009&&!run?flashTime+dt:0;
 $('#wash').style.opacity=draw&&!reduced?max(0,flash)*.96*(1-smooth(.08,.32,flashTime)):0;
 if(draw)draw(position,t)
}
read();position=goal;
addEventListener("gallerypreview",()=>{if(!motion.matches)go(2)});
if(!draw)fallback();
requestAnimationFrame(frame)
