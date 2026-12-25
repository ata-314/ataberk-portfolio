const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),tr=document.documentElement.lang==='tr';
const mix=(x,y,k)=>x+(y-x)*k,limit=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ease=t=>t*t*(3-2*t),range=(a,b,x)=>ease(limit((x-a)/(b-a)));
const calm=matchMedia('(prefers-reduced-motion: reduce)'),labels=all('nav button'),chapters=all('section'),space=$('#space'),auto=$('#auto'),line=$('.track i');
let scene,progress=0,active=-1,autoplay=false,going=null,started=0,last=0,clock=0,manualUntil=0;
let px=0,py=0,tx=0,ty=0,drag=0,lean=0,turn=0,nod=0,grab=null,dirty=true;
const topY=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight);
const scrolled=()=>limit(4*scrollY/topY(),0,4);
const jump=p=>scrollTo({top:topY()*p/4,behavior:'instant'});
const brand=()=>$('header [data-brand]').textContent.trim();
const rest=$('#still'),pics=all('.photons img');
function updateBrand(){
 scene?.brand(brand());
 if($('#ticket').open)printPass();dirty=true;
}
function change(i){
 active=i;
 labels.forEach((b,k)=>b.setAttribute('aria-current',String(k===i)));
 $('#no').textContent='0'+(i+1);
 $('#prev').disabled=i===0;$('#next').disabled=i===4;
 $('#scroll').hidden=i!==0;
 if(i>0&&i<4)$('#dest').selectedIndex=i-1;
 if(!scene)rest.style.backgroundImage='url('+pics[i%4].src+')';
 frequency(i);
}
function play(value){
 autoplay=value;auto.setAttribute('aria-pressed',String(value));
}
function interrupt(){play(false);going=null;dirty=true}
function go(dest,tour=false){
 dest=limit(dest,0,4);
 all('dialog[open]').forEach(d=>d.close());
 interrupt();play(tour);
 clearTimeout(settle);const from=scrolled();
 if(calm.matches||Math.abs(from-dest)<.003){jump(dest);return}
 going={from,dest,at:performance.now(),ms:Math.min(3250,(tour?2850:1570)*Math.pow(Math.abs(from-dest),.62))};
}
function startTour(){
 if(autoplay){interrupt();return}
 if(calm.matches){go(active===4?0:active+1);return}
 if(progress>3.96){jump(0);progress=0}
 go(Math.floor(progress+.05)+1,true);
}
for(let i=0;i<5;i++){
 const b=document.createElement('button');b.dataset.to=i;
 b.innerHTML='<b>0'+(i+1)+'</b>'+labels[i].textContent+'<svg><use href="#arrow"/></svg>';$('#stops').append(b);
}
all('[data-to]').forEach(b=>b.onclick=()=>go(+b.dataset.to));
$('#prev').onclick=()=>go(active-1);$('#next').onclick=()=>go(active+1);
$('#scroll').onclick=()=>go(1);auto.onclick=startTour;$('#fly').onclick=startTour;
auto.hidden=calm.matches;
addEventListener('wheel',interrupt,{passive:true});
space.addEventListener('touchstart',interrupt,{passive:true});
let settle;
addEventListener('scroll',()=>{
 clearTimeout(settle);
 if(!going&&!calm.matches&&!autoplay)settle=setTimeout(()=>{
  const d=scrolled(),offset=Math.abs(Math.round(d)-d);
  if(!going&&!grab&&!autoplay&&!$('dialog[open]')&&offset>.24)go(Math.round(d));
 },950);
},{passive:true});
addEventListener('keydown',e=>{
 if($('dialog[open]'))return;
 if(['ArrowDown','ArrowUp','PageDown','PageUp','End','Home',' '].includes(e.key))interrupt();
 if(e.key==='Escape'){interrupt();turn=nod=0}
 if(e.target===space&&['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home'].includes(e.key)){
   e.preventDefault();
   if(e.key==='Home')turn=nod=0;
   else{turn+=e.key==='ArrowLeft'?-.35:e.key==='ArrowRight'?.35:0;nod=limit(nod+(e.key==='ArrowUp'?-.16:e.key==='ArrowDown'?.16:0),-1.3,1.3)}
   manualUntil=clock+3;dirty=true;
 }
});
space.onpointerdown=e=>{
 space.setPointerCapture(e.pointerId);
 grab={x:e.clientX,y:e.clientY,b:turn,c:nod,id:e.pointerId};
};
space.onlostpointercapture=()=>{grab=null;manualUntil=clock+2};
space.onpointermove=e=>{
 if(grab&&grab.id===e.pointerId){
  turn=grab.b+(e.clientX-grab.x)*.009;nod=limit(grab.c+(e.clientY-grab.y)*.005,-1.25,1.25);dirty=true;
 }else if(!calm.matches&&e.pointerType!=='touch'){
  tx=e.clientX/innerWidth-.5;ty=.5-e.clientY/innerHeight;
 }
};
space.onpointerleave=()=>{tx=ty=0};
addEventListener('resize',()=>{dirty=true});addEventListener('scroll',()=>{dirty=true},{passive:true});
calm.onchange=()=>{interrupt();auto.hidden=calm.matches;tx=ty=0};
addEventListener('gallerypreview',()=>{if(!calm.matches){turn=2*Math.PI;manualUntil=clock+1.85}});
function run(now){
 requestAnimationFrame(run);
 if(document.hidden||$('dialog[open]'))return;
 const dt=Math.min(.08,(now-last)*.001);last=now;
 const still=calm.matches;
 if(!still)clock+=dt;
 if(going){
  const k=limit((now-going.at)/going.ms);
  jump(mix(going.from,going.dest,ease(k)));
  if(k>=1){
   const dest=going.dest;
   going=null;
   if(autoplay&&dest<4)going={from:dest,dest:dest+1,at:now+3750,ms:3100};
   else play(false);
  }
 }
 if(still&&!dirty)return;
 dirty=false;
 const goal=scrolled(),delta=still?1:1-Math.exp(-dt*11);
 progress=still?Math.round(goal):mix(progress,goal,delta);
 if(Math.abs(progress-goal)<.00015&&!still)progress=goal;
 if(Math.round(progress)!==active)change(Math.round(progress));
 line.style.transform='scaleX('+(.2+.2*progress)+')';
 if(!grab&&!still&&clock>manualUntil){
   const base=Math.round(turn/(2*Math.PI))*Math.PI*2;
   turn=mix(turn,base,dt*2.3);nod=mix(nod,0,dt*2.3);
 }
 px=mix(px,tx,delta*.38);py=mix(py,ty,delta*.38);
 drag=mix(drag,turn,delta);lean=mix(lean,nod,delta);
 const enter=still?1:range(0,1.48,(now-started)/1000);
 chapters.forEach((el,k)=>{
  const d=progress-k,f=1-range(.06,.405,Math.abs(d));
  el.inert=f<.015;
  el.style.opacity=f*enter;
  if(f>0)el.style.transform='translateY('+(-d*23+4*(1-enter))+'vh)';
 });
 scene?.render(progress,clock,enter,px,py,drag,lean,still);
}
let audio,volume;
const oscillators=[];
function frequency(k){
 if(!audio)return;
 for(const [i,o] of oscillators.entries())o.frequency.setTargetAtTime([55,65.41,49,41.2,55][k]*[1,1.503,2,3.01,4.99][i],audio.currentTime,.55);
}
$('#sound').onclick=async()=>{
 if(!audio){
  audio=new AudioContext();volume=audio.createGain();volume.gain.value=0;volume.connect(audio.destination);
  [1,.34,.23,.18,.067].forEach((power,i)=>{
   const o=audio.createOscillator(),amp=audio.createGain(),lfo=audio.createOscillator(),mod=audio.createGain();
   amp.gain.value=power*.123;mod.gain.value=power*.048;lfo.frequency.value=.069+i*.027;
   lfo.connect(mod).connect(amp.gain);lfo.start();o.connect(amp).connect(volume);o.start();oscillators.push(o);
  });frequency(active);
 }
 await audio.resume();const on=$('#sound').getAttribute('aria-pressed')!=='true';
 $('#sound').setAttribute('aria-pressed',String(on));$('#state').textContent=on?(tr?'Ses açık':'Sound on'):(tr?'Ses kapalı':'Sound off');
 volume.gain.setTargetAtTime(on?.72:0,audio.currentTime,on?.42:.045);
};
document.addEventListener('visibilitychange',()=>{
 if(audio)document.hidden?audio.suspend():audio.resume();
});
$('#menu').onclick=()=>{interrupt();$('#routes').showModal()};
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){
  const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 }};
 d.onclose=()=>dirty=true;
});
const card=$('#card'),ctx=card.getContext('2d'),nameField=$('#name'),dest=$('#dest');
function printPass(){
 const pic=pics[dest.selectedIndex+1];
 ctx.fillStyle='#040713';ctx.fillRect(0,0,1500,850);
 if(pic.naturalWidth)ctx.drawImage(pic,0,0,1500,850);
 const g=ctx.createLinearGradient(0,0,0,850);
 g.addColorStop(0,'#020613aa');g.addColorStop(.48,'#03081750');g.addColorStop(1,'#000411f0');
 ctx.fillStyle=g;ctx.fillRect(0,0,1500,850);
 ctx.fillStyle='#fff';ctx.font='600 57px Unbounded';ctx.fillText(brand(),80,120,670);
 ctx.font='34px monospace';ctx.fillText('EVA — 07    /    0'+(dest.selectedIndex+1),1024,114);
 ctx.font='430 204px Unbounded';ctx.fillText(dest.value.toUpperCase(),69,481,1355);
 ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--accent');ctx.fillRect(80,610,1340,4);
 ctx.fillStyle='#fff';ctx.font='32px monospace';ctx.fillText(tr?'YOLCU':'PASSENGER',80,682);ctx.fillText(tr?'ANI KARTI':'SOUVENIR',1197,682);
 ctx.font='600 62px Onest';ctx.fillText(nameField.value.trim()||(tr?'Gezgin':'Explorer'),80,769,1050);
 ctx.font='500 55px Unbounded';ctx.fillText('07 A',1192,769);
}
all('.pass').forEach(b=>b.onclick=()=>{interrupt();$('#routes').close();printPass();$('#ticket').showModal()});
nameField.oninput=()=>{nameField.setCustomValidity('');printPass()};dest.onchange=printPass;
$('form').onsubmit=e=>{
 e.preventDefault();if(!nameField.value.trim()){nameField.setCustomValidity(tr?'Adını yaz.':'Enter a name.');nameField.reportValidity();return}
 printPass();const a=document.createElement('a');a.download='EVA-07-'+dest.value+'.png';a.href=card.toDataURL();a.click()
};
new MutationObserver(updateBrand).observe($('header [data-brand]'),{subtree:true,characterData:true,childList:true});
function backup(){
 $('#stage').classList.remove('ready');$('#stage').classList.add('fallback');space.tabIndex=-1;space.setAttribute('aria-hidden','true');scene=null;active=-1;dirty=true;
}
space.addEventListener('webglcontextlost',backup);
async function init(){
 change(0);
 try{
  scene=await orbital(space);
  await Promise.all([document.fonts.ready,document.fonts.load('520 70px Unbounded')]);
  updateBrand();
  scene.render(scrolled(),0,1,0,0,0,0,true);
  $('#stage').classList.add('ready');
 }catch(e){console.warn(e);backup()}
 started=performance.now();last=started-17;requestAnimationFrame(run);
}
init();
