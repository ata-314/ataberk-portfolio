const canvas=$('#sky'),motion=matchMedia('(prefers-reduced-motion:reduce)'),tr=document.documentElement.lang==='tr';
const auto=$('#auto'),dialog=$('dialog'),records=[...document.querySelectorAll('article')],stops=[0,1.34,2.175,2.85,4,5];
let inspection=false,detail=0,portraitMix=0;
let active=-1,draw=null,position=0,goal=0,yaw=0,pan=null,target=0,mouse=0,pitch=0,t=2.1;
const pointer=new T.Vector3();
function trackBeads(e){
 if(motion.matches)return;
 const x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2;
 if(wake.value.z<.015){wake.value.set(x,y,0);stroke.value.set(0,0,0,0)}
 pointer.set(x,y,1)
}
let run=false,transition=null,scan=false,inView=true,lastFrame='',last=0,elapsed=0,started=false;
const sound=soundscape($('#sound'));
const press=(el,on)=>el.setAttribute('aria-pressed',String(on));
function accent(){
 signal.value.set(getComputedStyle(document.documentElement).getPropertyValue('--accent').trim());
 lastFrame=''
}
accent();addEventListener('accent',accent);
function read(){goal=clamp(scrollY/max(1,document.documentElement.scrollHeight-innerHeight))*5}
function seek(s){
 goal=s;scrollTo(0,s/5*(document.documentElement.scrollHeight-innerHeight))
}
function stop(){
 run=false;transition=null;press(auto,false);
 $('#auto path').setAttribute('d','M6 4 20 12 6 20Z');
 $('#auto span').textContent=tr?'Otomatik tur':'Auto tour';auto.setAttribute('aria-label',$('#auto span').textContent)
}
function inspect(value){
 inspection=value;
 for(const [id,trName,enName] of [['wreck','Enkazı incele','Inspect wreck'],['eva','Astronot','Astronaut']]){
   const el=$('#'+id),chosen=value===id;
   press(el,chosen);
   el.querySelector('span').textContent=chosen?(tr?'Vadiye dön':'Valley view'):(tr?trName:enName)
 }
 if(active===0){active=-1;chapter(0)}
}
for(const id of ['wreck','eva'])$('#'+id).onclick=()=>{
 stop();elapsed=4;target=0;seek(0);inspect(inspection===id?false:id);
 sound.cue(2,.61)
};
function observation(){return inspection==='eva'?$('#evaLog'):$('#log')}
function go(i){
 inspect(false);
 stop();target=0;
 const to=stops[i];elapsed=4;
 if(motion.matches||!draw){seek(to);position=to;return}
 transition={from:position,to,start:performance.now(),duration:1410+475*abs(position-to)}
}
function chapter(i){
 if(i===active)return;
 active=i;
 const item=i===0&&inspection?observation():records[i],name=item.querySelector('strong').textContent;
 $('h1').textContent=name;
 $('.ticker').textContent='0'+(i+1)+' / '+item.querySelector('i').textContent;
 $('#label span').textContent=item.querySelector('b').textContent;
 $('#go span').textContent=i===5?(tr?'Başa dön':'Restart'):i===0?(tr?'Keşif için kaydır':'Scroll to explore'):(tr?'İlerle':'Continue');
 $('#prev').disabled=!i;
 $('#next path').setAttribute('d',i===5?'M4 9a9 9 0 1 1 0 7M4 3v6h6':'M3 12H21l-7-7M21 12l-7 7');
 $('#next').setAttribute('aria-label',i===5?(tr?'Başa dön':'Restart'):(tr?'İleri':'Next'));
 $('#scan').hidden=!draw||![1,4,5].includes(i);
 if($('#scan').hidden){scan=false;press($('#scan'),false)}
 for(const el of [$('#rail'),$('#list')])[...el.children].forEach((o,k)=>o.setAttribute('aria-current',k===i?'true':'false'));
 if(!draw&&$('#plates')){
   $('#still').src=$('#plates').children[inspection&&i===0?(inspection==="eva"?6:7):i].src;$('#still').alt=name;
   $('#view').style.setProperty('--plate','url("'+$('#still').src+'")')
 }
}
function menu(note){
 stop();
 const article=inspection&&active===0?observation():records[active];
 $('#id').textContent=note?article.dataset.id:(tr?'Mars seferi / 04':'Mars expedition / 04');
 $('#heading').textContent=note?$('h1').textContent:tr?'Keşif rotası':'Expedition route';
 $('#text').textContent=article.querySelector('p').textContent;
 $('#text').hidden=!note;$('#list').hidden=note;
 dialog.showModal();$('#close').focus()
}
$('#menu').setAttribute('aria-label',tr?'Rota':'Route');
$('#menu').onclick=()=>menu(false);$('#label').onclick=()=>menu(true);$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()};
records.forEach((item,i)=>{
 for(const id of ['rail','list']){
   const b=document.createElement('button'),name=item.querySelector('strong').textContent;
   b.setAttribute('aria-label',name);b.innerHTML='<span class="mono">0'+(i+1)+'</span>';
   if(id==='list')b.append(name);
   b.onclick=()=>{dialog.close();go(i)};$('#'+id).append(b)
 }
});
auto.onclick=()=>{
 if(run){stop();return}
 if(inspection)inspect(false);
 if(position>4.93){seek(0);position=0}
 transition=null;run=true;press(auto,true);
 $('#auto path').setAttribute('d','M6 5H9V19H6ZM15 5H18V19H15Z');
 $('#auto span').textContent=tr?'Duraklat':'Pause';auto.setAttribute('aria-label',$('#auto span').textContent)
};
$('#prev').onclick=()=>go(max(0,active-1));$('#next').onclick=$('#go').onclick=()=>go((active+1)%6);
$('#home').onclick=()=>go(0);
$('#scan').onclick=()=>{scan=!scan;press($('#scan'),scan);sound.cue(5,1.23,1.31)};
addEventListener('scroll',read,{passive:true});addEventListener('resize',read);
addEventListener('wheel',stop,{passive:true});addEventListener('touchstart',stop,{passive:true});
addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'&&inspection){$('#'+inspection).click();return}
 if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End','PageDown','PageUp'].includes(e.key)){
   e.preventDefault();
   if(e.key==='Home')go(0);else if(e.key==='End')go(5);else go(max(0,min(5,active+(/Left|Up/.test(e.key)?-1:1))))
 }else if(e.key===' '&&e.target===document.body){e.preventDefault();$('#go').click()}
});
canvas.onpointerdown=e=>{
 trackBeads(e);stop();pan=e.clientX;canvas.setPointerCapture(e.pointerId);
 const x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2;
 if((active===1||active>=4)&&Math.abs(x)*ratio.value<.78&&Math.abs(y)<.85){
   if(!motion.matches)touch.value.set(x,y,t);
   sound.cue(active===1?3:4,active===1?1.7:.57,1+y*.17)
 }
};
canvas.onpointermove=e=>{
 trackBeads(e);
 if(pan!==null){
   target+=(e.clientX-pan)*5/innerWidth;pan=e.clientX;
   if(!active)target=max(-1.16,min(.93,target))
 }else if(e.pointerType==='mouse'&&!motion.matches){
   mouse=e.clientX/innerWidth*2-1;pitch=1-e.clientY/innerHeight*2
 }
};
canvas.onpointerleave=()=>{pointer.z=0};
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{
 pan=null;if(e.pointerType!=='mouse')pointer.z=0
};
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(!inView&&$('#sound').getAttribute('aria-pressed')==='true')$('#sound').click()}).observe($('#view'));
addEventListener('gallerypreview',()=>{if(!motion.matches)go(1)});
const index=s=>s<.915?0:s<1.913?1:s<2.471?2:s<3.521?3:s<4.489?4:5;
function fallback(){
 draw=null;canvas.hidden=true;active=-1;chapter(index(position));document.body.classList.add('ready')
}
canvas.addEventListener('webglcontextlost',fallback);
function frame(now){
 requestAnimationFrame(frame);
 const dt=min(.095,(now-last)/1000);
 if(dt<.014)return;
 last=now;
 if(!inView||document.hidden)return;
 if(dialog.open){sound.update(position,0,0,0);return}
 const reduced=motion.matches;
 if(transition){
   const f=clamp((now-transition.start)/transition.duration);
   seek(mix(transition.from,transition.to,smooth(0,1,f)));if(f===1)transition=null
 }
 if(run){
   const pause=exp(-pow((goal-1.34)*4.2,2))+exp(-pow((goal-4.06)*4.2,2));
   seek(min(5,goal+dt*(.177-.096*pause)));
   if(goal>=5)stop()
 }
 stirPointer(pointer,dt,reduced);
 const before=position,old=yaw;
 position=mix(position,goal,reduced||!draw?1:1-exp(-dt*8));
 if(abs(position-goal)<.00035)position=goal;
 if(inspection&&position>.06)inspect(false);
 detail=mix(detail,inspection?1:0,reduced?1:1-exp(-dt*4.3));
 if(abs(detail-Number(!!inspection))<.001)detail=Number(!!inspection);
 const toSuit=inspection==='eva'?1:0;
 portraitMix=mix(portraitMix,toSuit,reduced?1:1-exp(-dt*4.3));
 if(abs(portraitMix-toSuit)<.001)portraitMix=toSuit;
 $('#subjects').hidden=position>.06;
 chapter(index(position));
 if(active===0)target=max(-1.16,min(.93,target));
 yaw=mix(yaw,target+(active?.23:.045)*mouse,reduced?1:1-exp(-dt*8.5));
 const speed=clamp(abs(position-before)/dt*.76),turn=clamp(abs(yaw-old)/dt*.32);
 sound.update(position,speed,turn,mouse+sin(yaw)*.57);
 const key=[position,yaw,detail,portraitMix,scan,innerWidth,innerHeight].join('/');
 if(reduced&&lastFrame===key)return;
 lastFrame=key;
 if(!reduced){t+=dt;elapsed+=dt}
 $('#track').style.transform='scaleX('+position/5+')';
 const intro=reduced?0:(1-smooth(.08,2.8,elapsed))*(1-smooth(.01,.3,position));
 if(draw)draw(position,t,intro,yaw,pitch,speed,scan);
 if(!started){started=true;document.body.classList.add('ready')}
}
// Open either specimen directly from a shared link.
function openSpecimen(){
 const eva=location.hash==='#astronot'||location.hash==='#astronaut';
 if(eva||location.hash==='#enkaz'||location.hash==='#wreck'){
   go(0);transition=null;seek(0);position=0;inspect(eva?"eva":"wreck");portraitMix=eva?1:0;detail=1;return
 }
 const chapter=location.hash==='#vesper'?1:location.hash==='#nemora'?5:-1;
 if(chapter<0)return;
 go(chapter);transition=null;position=stops[chapter];seek(position)
}
read();position=goal;
openSpecimen();addEventListener('hashchange',openSpecimen);
studio(canvas).then(r=>{draw=r;requestAnimationFrame(frame)}).catch(error=>{console.warn(error.message);fallback();requestAnimationFrame(frame)});
