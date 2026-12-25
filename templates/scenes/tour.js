const tr=document.documentElement.lang==='tr';
const stage=$('#stage'), dialog=$('dialog'), tour=$('#tour'), next=$('#next');
const labels=tr?['Atina Okulu','Sokrates’in Ölümü']:['The School of Athens','The Death of Socrates'];
const raphael=tr?'Raffaello · 1509–1511':'Raphael · 1509–1511';
const david='Jacques-Louis David · 1787';
// Position, artist, headline, marginal note. Newlines are intentional.
const chapters=tr?[
  [0,raphael,'Atina\nOkulu','Bir fresk, bir hücre. İki resimde aynı el hareketinin izini sür.'],
  [.146,raphael,'Platon ve\nAristoteles','Platon göğü işaret ediyor. Yanındaki Aristoteles avucunu yere doğru açıyor. Tartışmayı dinlemeden de aralarındaki farkı görebilirsin.'],
  [.265,raphael,'Hiç yapılmamış\nbir salon','Raffaello farklı yüzyıllarda yaşamış düşünürleri aynı çatı altında topladı. Birazdan soldaki kemerden geçeceğiz.'],
  [.362,'','Atina, MÖ 399. Devlet hapishanesi.',''],
  [.455,david,'Sokrates’in\nÖlümü','Sokrates bir eliyle zehir dolu kâseye uzanırken ötekiyle yukarıyı işaret ediyor. Platon’un elini hatırladın mı?'],
  [.55,david,'Kâsenin\nağzında','Kâseyi uzatan genç gözlerini kapatıyor. Sokrates’in parmaklarıysa henüz kâseye değmiyor.'],
  [.64,david,'Havada\nbir el','Platon’un freskteki hareketi bu kez hocasının elinde. Sokrates son anında da konuşmayı sürdürüyor.'],
  [.744,david,'Sessiz\ntanık','Yatağın ucundaki yaşlı adam Platon. David, o gün orada olmayan filozofu bize sırtı dönük resmetmiş.'],
  [.855,david,'Merdivenlerde\nbir veda','Kemerin ardında, kırmızılı bir kadın son kez dönüp elini kaldırıyor. Kalabalıktan uzaklaşınca bu küçük hareketi görebiliyoruz.'],
  [1,'Sokrates · MÖ 399','Sorgulanmamış hayat\nyaşamaya değmez.','Göğü gösteren bir parmak, kâseyi tutan bir el, uzaktan bir veda. Salondan çıkarken sen hangisini hatırlıyorsun?']
]:[
  [0,raphael,'The School\nof Athens','A fresco, a prison cell. Follow a single gesture across three centuries.'],
  [.146,raphael,'Plato and\nAristotle','Plato points to the sky. Beside him, Aristotle holds his palm towards the ground. Their hands tell you where they disagree.'],
  [.265,raphael,'A hall that\nnever stood','Raphael gathered thinkers from different centuries under one roof. Our path takes us through the arch on the left.'],
  [.362,'','Athens, 399 BC. The state prison.',''],
  [.455,david,'The Death\nof Socrates','One hand reaches for a cup of hemlock. The other points upwards. Do you remember Plato’s hand?'],
  [.55,david,'The waiting\ncup','The young man offering the cup covers his eyes. The fingers of Socrates have yet to touch the rim.'],
  [.64,david,'A hand\nraised','The gesture we saw in Raphael’s Plato now belongs to his teacher. Even here, Socrates continues to speak.'],
  [.744,david,'A silent\nwitness','Plato sits at the foot of the bed, his back to us. David puts him in a room he never entered that day.'],
  [.855,david,'One last\nfarewell','Beyond the arch, a woman in red turns and lifts her hand. Only as we leave the crowd do we see the small gesture.'],
  [1,'Socrates · 399 BC','The unexamined life\nis not worth living.','A finger pointing skyward, a hand offering a cup, a distant wave. Which gesture stays with you as you leave?']
];
const windows=[[0,.079],[.109,.19],[.211,.312],[.318,.402],[.414,.495],
  [.507,.591],[.6,.684],[.705,.784],[.814,.893],[.943,1]];
const opening=exhibition.opening(reduce), lighting=exhibition.light();
const duration=66000;
const closeUps=[[.525,.456,3.42],[.696,.309,3.76],[.271,.491,3.11],[.212,.405,5.5]];
const stops=chapters.map(c=>c[0]);
let room, corridor, current=-1, lastWork=-1, playing=false, audio, volume, chord, travel;
let progress=0, dx=0,dy=0,mx=0,my=0, frame=0, previous=0, drag=null, timer=0;
const total=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight);
const position=()=>clamp(scrollY/total());
const write=p=>scrollTo({top:p*total(),behavior:'instant'});
function nearest(p) {
  return stops.reduce((best,x,i)=>Math.abs(x-p)<Math.abs(stops[best]-p)?i:best,0);
}
function title(p) {
  const index=nearest(p);
  const [a,b]=windows[index];
  const fade=reduce.matches?1:(a?ease(a,a+.019,p):1)*(b<1?1-ease(b-.019,b,p):1);
  const guide=index===3, work=+(p>.394);
  const central=p>.103&&p<.9;
  if(current!==index) {
    current=index;
    const [,credit,heading,note]=chapters[index];
    stage.dataset.chapter=String(index);
    const focus=index===1?[.514,.617]:closeUps[index-5];
    const point=$('#work .point');
    point.hidden=!focus;
    if(focus) {
      point.style.left=(focus[0]*100)+'%';
      point.style.top=(focus[1]*100)+'%';
    }
    $('#info').hidden=guide; $('#aside').hidden=guide;
    $('#guide').hidden=!guide;
    $('#guide').textContent=guide?heading:'';
    $('#credit').textContent=credit; $('h1').textContent=heading;
    $('#aside').textContent=note;
    $('#info').classList.toggle('raised',index>0&&index<9);
    $('h1').classList.toggle('quote',index===9);
  }
  if(lastWork!==work) {
    lastWork=work;
    $('#work img').src=works[work].src;
    $('#work .caption').textContent='0'+(work+1)+' / '+labels[work];
    document.querySelectorAll('#chapters button').forEach((el,i)=>el.setAttribute('aria-current',String(i===work)));
    if(chord) chord.frequency.setTargetAtTime(work?130.81:146.83,audio.currentTime,.6);
  }
  $('#info').style.opacity=$('#aside').style.opacity=$('#guide').style.opacity=fade;
  $('#info').style.transform='translateY('+((1-fade)*22)+'px)';
  $('#info').style.clipPath=fade===1?'none':'inset(-8px -8px '+((1-fade)*70)+'% -8px)';
  const crossing=reduce.matches?0:Math.max(1-ease(0,.025,Math.abs(p-.166)),1-ease(0,.028,Math.abs(p-.481)));
  $('#work').style.opacity=String(1-crossing);
  $('#work').style.pointerEvents=crossing>.85?'none':'auto';
  $('#chapters').style.opacity=String(1-crossing*.82);
  $('#chapters').hidden=!central;
  $('#work').hidden=!central||guide;
  const back=p>.979;
  next.classList.toggle('back',back);
  const text=back?(tr?'Başa dön':'Restart'):p<.05?(tr?'Kaydır':'Scroll'):(tr?'İlerle':'Next');
  if(next.getAttribute('aria-label')!==text) {
    next.setAttribute('aria-label',text);
    $('#next span').textContent=text;
  }
  $('#line').style.transform='scaleX('+p+')';
}
// Use the same continuous framing on devices without WebGL. These points
// describe the camera centre in the original painting and its projected width.
const fallbackPath=[
  [.47,.55,.505,2.05], [.55,.525,.446,4.52], [.64,.653,.355,4.24],
  [.688,.51,.456,2.45], [.744,.271,.491,3.9], [.80,.216,.448,4.6],
  [.879,.212,.405,6.9], [.916,.55,.505,2.05]
];
function paintingDetail(p) {
  const i=fallbackPath.findIndex(key=>key[0]>=p);
  if(i<1) return null;
  const a=fallbackPath[i-1], b=fallbackPath[i], t=ease(a[0],b[0],p);
  return a.slice(1).map((v,j)=>mix(v,b[j+1],t));
}
function render(value,carry=0) {
  const p=reduce.matches?stops[nearest(value)]:value;
  title(p);
  if(!room) {
    stage.dataset.static=String(+(p>.394));
    return;
  }
  // A registered canvas bridges the two perspective rigs at David's painting.
  const first=ease(.155,.171,p)*(1-ease(.453,.47,p));
  const second=ease(.47,.491,p)*(1-ease(.883,.916,p));
  const blend=corridor?first+second:0;
  $('#hall').style.opacity=blend;
  if(blend<1) {
    const still=!corridor?paintingDetail(p):null;
    const roomTime=p<.394?Math.min(.29,p/.564):.824+.176*ease(.9,.99,p);
    room(roomTime,dx,dy,still);
  }
  if(blend>0) corridor(p,dx,dy,carry);
  // A soft rush of air follows each threshold in either direction.
  if(air && sound.getAttribute('aria-pressed')==='true') {
    const intensity=Math.max(0,1-Math.min(Math.abs(p-.166),Math.abs(p-.48),Math.abs(p-.9))*26);
    air.gain.setTargetAtTime(.92*intensity*intensity,audio.currentTime,.13);
  }
  lighting(p,blend>.48?$('#hall'):$('#museum'));
}
function request() {
  if(!frame) frame=requestAnimationFrame(tick);
}
// A damped follow-through lets short scrolls coast into the next framing.
// It is independent of the timeline, so pausing and reversing remain exact.
let trailing=0;
function tick(now) {
  frame=0;
  const dt=Math.min(64,now-previous);
  previous=now;
  if(travel) {
    const t=clamp((now-travel.time)/travel.duration);
    write(mix(travel.from,travel.to,ease(0,1,t)));
    if(t>=1) travel=null;
  } else if(playing) {
    timer+=dt;
    // Keep fractional scroll even when the browser rounds to a CSS pixel.
    const p=clamp(timer/duration);
    write(p);
    if(p>=1) play(false);
  }
  const target=position();
  progress=reduce.matches||Math.abs(progress-target)<.00015?target:mix(progress,target,1-Math.exp(-dt/95));
  dx=mix(dx,mx,1-Math.exp(-dt/140)); dy=mix(dy,my,1-Math.exp(-dt/140));
  const inCell=progress>.47&&progress<.916&&corridor&&!reduce.matches;
  if(inCell) {
    const speed=Math.tanh((target-progress)*72);
    trailing=mix(trailing,speed,1-Math.exp(-dt/(Math.abs(speed)>.04?190:530)));
    if(Math.abs(trailing)<.002) trailing=0;
  } else trailing=0;
  render(progress,trailing);
  const entering=room&&opening(now,!!(target>.001||playing||travel||dialog.open));
  if(entering||playing||travel||trailing||progress!==target||Math.abs(dx-mx)+Math.abs(dy-my)>.003) request();
}
function play(active) {
  playing=active;
  timer=position()*duration;
  tour.setAttribute('aria-pressed',String(active));
  $('#tour path').setAttribute('d',active?'M7 3V17 M13 3V17':'M5 3L16 10L5 17Z');
  request();
}
function interruptTour() {
  travel=null;
  if(playing) play(false);
}
function go(to) {
  interruptTour();
  if(dialog.open) dialog.close();
  const from=position();
  if(reduce.matches) write(to);
  else travel={from,to,time:performance.now(),duration:Math.min(3700,(from>=.45&&to>=.45?1310:850)+Math.abs(to-from)*7000)};
  request();
}
function advance(direction) {
  const p=travel?.to??position();
  const list=direction>0?stops:[...stops].reverse();
  go(list.find(v=>(v-p)*direction>.021)??0);
}
next.onclick=()=>advance(1);
$('#logo').onclick=()=>go(0);
// Keep long names entered in the portfolio customizer inside the masthead.
const brand=$('#logo span');
function fitBrand() {
  const length=brand.textContent.length;
  brand.style.fontSize=length>9?'clamp(11px,'+(length>17?'2.7':'3.4')+'vw,22px)':'';
}
new MutationObserver(fitBrand).observe(brand,{childList:true});
fitBrand();
tour.onclick=()=>{
  travel=null;
  if(!playing&&position()>.998) write(0);
  play(!playing);
};
$('#about').onclick=$('#work').onclick=()=>{interruptTour(); dialog.showModal()};
dialog.onclick=e=>{
  const rect=dialog.getBoundingClientRect();
  if(e.target===dialog && (e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)) dialog.close();
};
document.querySelectorAll('[data-go]').forEach(el=>{
  el.querySelector('img').src=works[+(Number(el.dataset.go)>.5)].src;
  el.onclick=()=>go(Number(el.dataset.go));
});
addEventListener('keydown',e=>{
  if(dialog.open||e.altKey||e.metaKey||e.ctrlKey) return;
  if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(e.key)) {
    e.preventDefault();
    if(e.repeat) return;
    if(e.key==='Home'||e.key==='End') go(+(e.key==='End'));
    else advance(['ArrowDown','ArrowRight'].includes(e.key)?1:-1);
  } else if(['PageUp','PageDown',' '].includes(e.key)&&e.target.tagName!=='BUTTON') interruptTour();
});
const world=$('#world');
world.onpointerdown=e=>{
  interruptTour();
  if(e.pointerType==='touch'||e.button!==0) return;
  drag={y:e.clientY,x:e.clientX,scroll:scrollY};
  world.setPointerCapture(e.pointerId);
};
world.onlostpointercapture=()=>{drag=null};
world.onpointermove=e=>{
  if(drag) write((drag.scroll+2*(drag.y-e.clientY+drag.x-e.clientX))/total());
  else if(!reduce.matches&&e.pointerType!=='touch') {
    mx=.5-e.clientX/innerWidth; my=.5-e.clientY/innerHeight; request();
  }
};
world.onpointerleave=()=>{ mx=my=0; request() };
addEventListener('wheel',interruptTour,{passive:true});
addEventListener('touchstart',e=>{if(!e.target.closest('button')) interruptTour()},{passive:true});
addEventListener('scroll',request,{passive:true});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden) interruptTour();
  if(audio) {
    if(document.hidden) audio.suspend();
    else if($('#sound').getAttribute('aria-pressed')==='true') audio.resume();
  }
});
let air;
const sound=$('#sound');
if(!window.AudioContext) sound.hidden=true;
sound.onclick=async()=>{
  if(!audio) {
    audio=new AudioContext();
    volume=audio.createGain(); volume.gain.value=0; volume.connect(audio.destination);
    const wind=audio.createBufferSource(), low=audio.createBiquadFilter();
    const noise=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate);
    const samples=noise.getChannelData(0);
    for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
    wind.buffer=noise; wind.loop=true; low.frequency.value=440; low.Q.value=.4;
    air=audio.createGain(); air.gain.value=0;
    wind.connect(low).connect(air).connect(volume); wind.start();
    for(const frequency of [98,146.83,196.35,293.66]) {
      const tone=audio.createOscillator(), gain=audio.createGain();
      const swell=audio.createOscillator(), depth=audio.createGain();
      tone.frequency.value=frequency; gain.gain.value=.094;
      swell.frequency.value=frequency/2400; depth.gain.value=.056;
      swell.connect(depth).connect(gain.gain); tone.connect(gain).connect(volume);
      if(frequency===146.83) chord=tone;
      swell.start(); tone.start();
    }
  }
  const on=sound.getAttribute('aria-pressed')!=='true';
  if(on) await audio.resume();
  chord.frequency.setTargetAtTime(lastWork?130.81:146.83,audio.currentTime,.6);
  volume.gain.setTargetAtTime(on?.32:0,audio.currentTime,.18);
  sound.setAttribute('aria-pressed',String(on));
  if(!on) air.gain.setTargetAtTime(0,audio.currentTime,.04);
  $('#sound span:last-child').textContent=on?(tr?'Ses açık':'Sound on'):(tr?'Ses':'Sound');
};
for(let i=0;i<78;i++) {
  const mote=document.createElement('i');
  mote.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*105+'%;animation-delay:-'+Math.random()*17+'s;animation-duration:'+(10+Math.random()*12)+'s';
  $('#dust').append(mote);
}
function resize() {
  const scale=Math.min(devicePixelRatio,2,2200/Math.max(innerWidth,innerHeight));
  for(const c of [$('#museum'),$('#hall'),$('#light')]) {
    c.width=Math.round(innerWidth*scale); c.height=Math.round(innerHeight*scale);
  }
  request();
}
addEventListener('resize',resize);
reduce.addEventListener('change',()=>{mx=my=dx=dy=0;request()});
$('#hall').addEventListener('webglcontextlost',e=>{e.preventDefault();corridor=null;request()});
$('#hall').addEventListener('webglcontextrestored',()=>{corridor=exhibition.portico();request()});
progress=position();
resize();
Promise.all([...works,$('#gallery'),$('#arch')].map(img=>img.decode())).then(()=>{
  room=exhibition.roomRenderer();
  delete stage.dataset.static;
  request();
  requestAnimationFrame(()=>{
    try { corridor=exhibition.portico() } catch(error) { console.warn(error) }
    request();
  });
}).catch(error=>{opening(0,true); console.warn(error)});
