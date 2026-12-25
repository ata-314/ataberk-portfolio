const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const clamp=t=>Math.min(1,Math.max(0,t)),ease=t=>t*t*(3-2*t);
const section=(a,b,t)=>ease(clamp((t-a)/(b-a))),mix=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width:760px),(max-aspect-ratio:4/5)');
const label=()=>$('header [data-brand]').textContent;
const names=tr?['Gece','Fosfor','Oksit','Buz']:['Midnight','Volt','Oxide','Frost'];
const sizes=['XS','S','M','L','XL'];
const money=n=>new Intl.NumberFormat(tr?'tr-TR':'en-US',{style:'currency',currency:tr?'TRY':'USD',maximumFractionDigits:0}).format(n*(tr?6850:185));
const inventory=all('.look img'),viewer=$('#viewer'),stage=$('#stage'),sample=$('#sample');
const garment=$('#garment'),layers=$('#layers'),product=$('#product'),cart=$('#cart');
const shell=@model(Kord),cloth=@model(Ply);
let view,ply,variant=0,size=2,part=-1,manual=-1,rotation=0,spinning=false,previewAt=0;
let frameId=0,last=0,start=0,poseP=0,labP=0,poseGoal=0,labGoal=0,mx=0,my=0,tx=0,ty=0,angle=0,tilt=.06,zoom=.7,x=0,y=0;
let crop=1;
let area='hero',showLab=false,showHero=true,showFaq=false,focus=0,highlight=-1,shown=false;
const add=(tag,parent,text,cls)=>{
  const child=document.createElement(tag);
  if(text!==undefined)child.textContent=text;
  if(cls)child.className=cls;
  parent.append(child);return child;
};
function button(parent,text,aria,click){
  const b=add('button',parent,text);b.setAttribute('aria-label',aria);b.onclick=click;return b;
}
function mark(options,k){
  options.forEach((el,i)=>el.setAttribute('aria-pressed',String(k===i)));
}
function menu(on){
  $('#menu').setAttribute('aria-expanded',String(on));
  $('#menu').textContent=on?(tr?'Kapat':'Close'):(tr?'Menü':'Menu');
}
$('#menu').onclick=()=>menu($('#menu').getAttribute('aria-expanded')!=='true');
all('header a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
addEventListener('pointerdown',e=>{if(!e.target.closest('header'))menu(false)});
// The product window borrows the real garment viewer; it never loads a second mesh.
all('.look').forEach((b,i)=>{
  b.style.setProperty('--tone',i?dyes[i][1]:'#7486ff');
  const top=add('span',b,undefined,'id');b.prepend(top);
  add('small',top,'K–0'+(i+1));add('b',top,'+');
  add('strong',b,'FOLD–01');const foot=add('span',b,undefined,'foot');
  add('small',foot,names[i]);add('span',foot,money(1));
  b.onclick=()=>selectProduct(i);
  const opt=button($('#colors'),'',names[i],()=>setDye(i));
  opt.style.setProperty('--tone',i?dyes[i][1]:'#424c85');
});
function setDye(i){
  variant=i;
  $('#finish').textContent=(tr?'Renk / ':'Finish / ')+names[i];
  $('#poster').src=inventory[i].src;
  mark(all('#colors button'),i);
  wake();
}
$('.price').textContent=money(1);
function setSize(i){size=i;mark(all('#sizes button'),i)}
sizes.forEach((s,i)=>{
  button($('#sizes'),s,s,()=>setSize(i));
  const row=add('tr',$('tbody'));
  for(const value of [s,(66+i*6)+'–'+(72+i*6),99+i*2])add('td',row,value);
});
setSize(2);
$('#chart').onclick=()=>{
  const table=$('#measure');table.hidden=!table.hidden;
  $('#chart').setAttribute('aria-expanded',String(!table.hidden));
  if(!table.hidden)table.scrollIntoView({block:'nearest'});
};
function selectProduct(i){
  stopSpin();part=-1;mark(parts,-1);view?.release();menu(false);setDye(i);
  product.showModal();product.scrollTop=0;
  moveViewer('product');
  product.querySelector('.close').focus({preventScroll:true});wake();
}
all('.choose').forEach(b=>b.onclick=()=>selectProduct(variant));
for(const modal of [product,cart]){
  modal.querySelector('.close').onclick=()=>modal.close();
  modal.addEventListener('click',e=>{
    const b=modal.getBoundingClientRect();
    if(e.target===modal&&(e.clientX<b.x||e.clientX>b.right||e.clientY<b.y||e.clientY>b.bottom))modal.close();
  });
  modal.addEventListener('close',()=>{view?.release();scrollPage();wake()});
}
const bag=new Map();
function change(key,n){
  const count=(bag.get(key)||0)+n;
  if(count<=0)bag.delete(key);else bag.set(key,count);showBag();
}
function showBag(){
  const rows=$('#rows'),total=[...bag.values()].reduce((sum,n)=>sum+n,0);
  rows.replaceChildren();
  $('#count').textContent=total;
  $('#save').disabled=!total;
  if(!total)add('p',rows,tr?'Sepetin boş. Koleksiyondan renk ve beden seç.':'Your bag is empty. Choose a finish and size from the collection.');
  for(const [key,n] of bag){
    const [i,s]=key.split('/'),line=add('div',rows,undefined,'line');
    line.append(inventory[i].cloneNode());
    const info=add('div',line),desc=names[i]+' / '+sizes[s];
    add('strong',info,'FOLD–01');add('small',info,desc);add('span',info,money(n));
    button(line,'−',desc+(tr?' azalt':' decrease'),()=>change(key,-1));
    add('b',line,n);
    button(line,'+',desc+(tr?' artır':' increase'),()=>change(key,1));
  }
  $('.sum strong').textContent=money(total);
}
function openBag(){menu(false);showBag();cart.showModal()}
$('#add').onclick=()=>{change(variant+'/'+size,1);product.close();openBag()};
$('#bag').onclick=openBag;
$('.more').onclick=()=>{cart.close();$('#collection').scrollIntoView()};
$('#save').onclick=()=>{
  if(!bag.size)return;
  const lines=[label()+' / FW26',tr?'Örnek sepet — sipariş değildir.':'Demo bag — no order placed.',''];
  for(const [key,n] of bag){
    const [i,s]=key.split('/');
    lines.push(n+' × FOLD–01 / '+names[i]+' / '+sizes[s]+' / '+money(n));
  }
  lines.push('',(tr?'Toplam ':'Total ')+$('.sum strong').textContent);
  const a=document.createElement('a');
  a.download=tr?'sepet.txt':'bag.txt';a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};

// Pointer lattice: a fine stationary grid, a short decaying field of illuminated cells.
const net=$('#lattice'),ng=net.getContext('2d'),curves=$('#contour'),cg=curves.getContext('2d');
const cells=new Map();
let W,H,D,step,grid,streak,contour;
function surface(c,w,h){
  c.width=Math.round(w*D);c.height=Math.round(h*D);
  const g=c.getContext('2d');g.setTransform(D,0,0,D,0,0);return g;
}
function field(){
  W=innerWidth;H=stage.clientHeight;D=Math.min(devicePixelRatio,1.6);
  surface(net,W,innerHeight);surface(curves,W,H);
  step=Math.max(11,Math.round(W/103));
  grid=document.createElement('canvas');
  const g=surface(grid,W,innerHeight);
  g.fillStyle='#08090b';g.fillRect(0,0,W,innerHeight);
  for(let i=0;i<W/step;i++){
    for(let j=0;j<innerHeight/step;j++){
      g.fillStyle='rgba(122,134,162,'+(.019+Math.random()*.026)+')';
      g.fillRect(i*step,j*step,step-1.3,step-1.3);
      if(i%7===0&&j%7===0){g.fillStyle='#aeb2c339';g.fillRect(i*step-1.5,j*step-1.5,2,2)}
    }
  }
  ng.drawImage(grid,0,0,W,innerHeight);
  // Store a fan of threads in rest space. Both sides share its geometry.
  const width=Math.min(W*(narrow.matches?.59:.387),H*.79),height=Math.min(H*.34,width*.67);
  const rows=narrow.matches?48:72,cols=narrow.matches?70:104;
  const threads=[];
  for(let n=0;n<rows;n++){
    const f=n/(rows-1),line=new Float32Array(2*(cols+1));
    for(let k=0;k<=cols;k++){
      const t=k/cols;
      const u=width*(.042+.966*t-.19*f*t+.046*Math.sin(8*t+3*f));
      const wave=Math.sin(t*5.6+1.1*f)*.36+Math.sin(t*14-3*f)*.123;
      const v=height*section(.08,.29,t)*((t-.55)*(.56+1.7*f)+wave-.39+.31*Math.cos(f*4.4-t*9)+.048*Math.sin(45*t+f*6)+.026*Math.sin(90*t+f*18));
      line[2*k]=u;line[2*k+1]=v;
    }
    threads.push(line);
  }
  contour={width,height,threads,cols,shifts:new Float32Array(4*(cols+1)),phase:-1,amount:-1};
  drawThreads(beat,0);
}
// A compression travels outwards on the side of each planted leg.
// The blue-white highlight follows the same front as the moving creases.
function drawThreads(phase,amount){
  const {width,height,threads,cols,shifts}=contour;
  if(contour.phase===phase&&contour.amount===amount)return;
  contour.phase=phase;contour.amount=amount;
  cg.clearRect(0,0,W,H);
  const tau=2*Math.PI;
  for(const side of [-1,1]){
    const age=(phase+(side<0?.5:0))%1,a=tau*age;
    cg.save();cg.translate(W*.5,H*(narrow.matches?.47:.44));cg.scale(side,1);
    const crest=.08+age*1.21;
    for(let k=0;k<=cols;k++){
      const t=k/cols,u=tau*(age-.63*t),d=(t-crest)/.165;
      const w=section(.03,.32,t)*amount,pulse=Math.exp(-d*d);
      shifts[4*k]=width*w*(.038*Math.sin(u)+.029*pulse);
      shifts[4*k+1]=height*w*(.15*Math.sin(u+.47)-.14*pulse);
      shifts[4*k+2]=height*w*(.11*Math.cos(u+.4)+.039*Math.sin(5.1*tau*t-2*a));
      shifts[4*k+3]=1+w*(.107*Math.cos(u)+.21*pulse);
    }
    const shine=cg.createLinearGradient(0,0,width,0),mid=crest*.88+.034;
    for(let j=0;j<=24;j++){
      const f=j/24,light=amount*Math.exp(-Math.pow((f-mid)*8,2));
      shine.addColorStop(f,'rgba('+(154+83*light)+','+(177+65*light)+',255,'+(.18+.47*light)+')');
    }
    cg.strokeStyle=shine;
    for(let n=0;n<threads.length;n++){
      const line=threads[n],f=n/(threads.length-1),twist=Math.cos(4.1*f+.4);
      cg.beginPath();
      for(let k=0;k<=cols;k++){
        const j=k*4;
        cg.lineTo(line[k*2]+shifts[j]*(1-.39*f),line[k*2+1]*shifts[j+3]+shifts[j+1]+twist*shifts[j+2]);
      }
      cg.lineWidth=n%8?.65:1.16;
      cg.globalAlpha=n%8?.75:1;
      cg.stroke();
    }
    cg.restore();
  }
}
function trail(e){
  if(calm.matches||e.pointerType==='touch')return;
  tx=e.clientX/W-.5;ty=e.clientY/H-.5;
  for(let i=0;i<6;i++){
    const a=Math.floor(e.clientX/step)+(i?Math.round((Math.random()-.5)*6):0);
    const b=Math.floor(e.clientY/step)+(i?Math.round((Math.random()-.5)*6):0);
    cells.set(a+','+b,[a,b,performance.now(),i?.19:.58]);
  }
  if(!streak)streak=requestAnimationFrame(traces);
}
function traces(now){
  streak=0;
  for(const [key,[a,b,time,alpha]] of cells){
    const f=clamp(1-(now-time)/620),x=a*step,y=b*step;
    ng.fillStyle='#0c0e11';ng.fillRect(x,y,step-1.3,step-1.3);
    ng.fillStyle='rgba(186,201,255,'+alpha*f*f+')';ng.fillRect(x,y,step-1.3,step-1.3);
    if(f===0)cells.delete(key);
  }
  if(cells.size)streak=requestAnimationFrame(traces);
}
addEventListener('pointermove',trail,{passive:true});
document.addEventListener('pointerleave',()=>{tx=ty=0});
function decode(node){
  if(calm.matches)return;
  const textNodes=[...node.childNodes].filter(n=>n.nodeType===3);
  const words=textNodes.map(n=>n.textContent),chars='0149Z#><+@%';
  const at=performance.now();
  const tick=now=>{
    const f=clamp((now-at)/530);
    textNodes.forEach((n,i)=>n.textContent=Array.from(words[i],(ch,k)=>ch===' '||k<words[i].length*f?ch:chars[Math.floor(Math.random()*chars.length)]).join(''));
    if(f<1)requestAnimationFrame(tick);
  };requestAnimationFrame(tick);
}
const titles=new IntersectionObserver(list=>{for(const e of list)if(e.isIntersecting){decode(e.target);titles.unobserve(e.target)}});
all('main h2').forEach(el=>titles.observe(el));


// Heel contact, loading, mid-stance, toe-off, passing, extension.
// Angles in degrees at equal intervals. Periodic splines keep velocity
// continuous at the transition from one stride to the next.
const hipTrack=[25,22,17,11,5,-2,-8,-13,-15,-12,-4,9,21,28,30,28];
const kneeTrack=[5,13,16,12,7,5,6,9,15,29,49,61,55,37,18,7];
function joint(keys,phase){
  const n=keys.length,index=phase*n,i=Math.floor(index),t=index-i;
  const a=keys[(i+n-1)%n],b=keys[i%n],c=keys[(i+1)%n],d=keys[(i+2)%n];
  return (b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*(b-c)+d-a))))*Math.PI/180;
}
function legPose(phase,strength){
  const a=joint(hipTrack,phase)*strength,b=a-joint(kneeTrack,phase)*strength;
  return [Math.cos(a),Math.sin(a),Math.cos(b),Math.sin(b)];
}
function walkPose(phase,strength){
  if(!strength)return {stride:0};
  const a=phase*2*Math.PI,x=Math.sin(a),z=Math.cos(a);
  return {stride:strength,leftLeg:legPose((phase+.5)%1,strength),rightLeg:legPose(phase,strength),
    stepMotion:[x,z,strength*.095*z],pelvis:[strength*.088*x,strength*(-.049-.066*Math.cos(2*a-.27))]};
}
const gait=$('#gait');
let walking=true,beat=.46,trackTime=0,trackDraw=0;
function setWalking(next){
  walking=next;
  gait.setAttribute('aria-label',next?(tr?'Yürüyüşü duraklat':'Pause walk'):(tr?'Yürüyüşü sürdür':'Resume walk'));
  gait.classList.toggle('paused',!next);
  wake();
}
gait.onclick=()=>setWalking(!walking);

// One camera follows the garment from the opening to the detail view.
// Re-parent only when the canvas moves to the support section or the dialog.
const parts=all('.parts button'),plis=all('#strata button'),spec=$('.spec'),pin=$('#pin');
const opening=all('.sight,.hero-foot');
const spin=$('#revolve');
function stopSpin(){
  if(rotation&&!calm.matches)angle-=Math.round(rotation/(2*Math.PI))*2*Math.PI;
  spinning=false;rotation=0;
  spin.setAttribute('aria-pressed','false');
  spin.querySelector('small').textContent=tr?'Döndür':'Rotate';
}
spin.onclick=()=>{
  if(calm.matches){rotation+=Math.PI*.5}
  else if(spinning)stopSpin();
  else{
    spinning=true;spin.setAttribute('aria-pressed','true');
    spin.querySelector('small').textContent=tr?'Durdur':'Pause';
  }
  view?.release();wake();
};
function detail(i){
  view?.release();stopSpin();
  part=i===part?-1:i;
  mark(parts,part);wake();
}
parts.forEach((b,i)=>b.onclick=()=>detail(i));
$('#resetView').onclick=()=>detail(-1);
plis.forEach((b,i)=>b.onclick=()=>{
  scrollPage();manual=i;ply?.release();wake();
});
function moveViewer(dest){
  if(dest===area)return;
  area=dest;
  (dest==='product'?$('#studio'):dest==='faq'?$('#outro'):stage).append(viewer);
  viewer.style.transform='none';view?.release();
  crop=1;angle=dest==='faq'?-.46:0;zoom=dest==='hero'?.71:dest==='faq'?1.01:.88;
  tilt=.065;x=y=0;
}
function scrollPage(){
  const h=innerHeight,top=$('#top').getBoundingClientRect(),tech=$('#tech').getBoundingClientRect(),end=$('#guide').getBoundingClientRect();
  const was=labGoal;
  poseGoal=clamp(-top.top/Math.max(1,top.height-H));
  labGoal=clamp(-tech.top/Math.max(1,tech.height-$('.lab').clientHeight));
  if(!calm.matches&&Math.abs(was-labGoal)>.002)manual=-1;
  showHero=top.bottom>0&&top.top<h;
  showFaq=end.top<h&&end.bottom>0;
  showLab=tech.top<h&&tech.bottom>0;
  moveViewer(product.open?'product':showFaq?'faq':'hero');
  const active=showFaq&&end.top<h*.4?'guide':tech.top<h*.4?'tech':$('#collection').getBoundingClientRect().top<h*.4?'collection':poseGoal>.29?'build':'';
  for(const a of all('#links a'))a.setAttribute('aria-current',String(a.hash==='#'+active));
  wake();
}
function wake(){if(!frameId&&shown)frameId=requestAnimationFrame(update)}
function update(now){
  frameId=0;
  const still=calm.matches,dt=Math.min(.085,(now-last)/1000);last=now;
  const advancing=walking&&!still&&showHero&&area==='hero'&&!cart.open&&!!view&&poseGoal<.54;
  if(advancing){
    trackTime+=dt;
    beat=(beat+dt/1.22)%1;
  }
  const t=still?0:area==='hero'?trackTime:now/1000;
  const smooth=still?1:1-Math.exp(-13*dt);
  poseP=mix(poseP,poseGoal,smooth);labP=mix(labP,labGoal,smooth);
  mx=mix(mx,still?0:tx,smooth*.38);my=mix(my,still?0:ty,smooth*.38);
  if(!still&&previewAt&&now-previewAt<2250)rotation=6.283*ease(clamp((now-previewAt)/2130));
  if(spinning&&!still)rotation+=dt*.98;
  if(area!=='hero'||showHero){
    const mobile=narrow.matches,hero=area==='hero',faq=area==='faq';
    const enter=still?1:section(0,1280,now-start);
    const p=still?(poseGoal>.29?1:0):poseP;
    const detailP=section(.035,.55,p),fade=section(.05,.31,p),display=section(.285,.562,p);
    const stride=hero&&view&&!still?enter*(1-section(.02,.37,p)):0;
    if(hero){
      gait.hidden=still||!view;
      if(fade<1&&(!trackDraw||now-trackDraw>=31||still)){
        drawThreads(beat,stride);trackDraw=now;
      }
      const hidden=fade>.99;
      opening.forEach(el=>{
        el.style.opacity=(1-fade)*section(.04,.68,enter);
        el.style.visibility=hidden?'hidden':'visible';
        el.style.transform='translateY('+(-95*fade+24*(1-enter))+'px)';
      });
      curves.style.opacity=(1-fade)*enter;
      curves.style.transform='translate('+(-mx*26)+'px,'+(-my*22)+'px) scale('+(.84+.16*enter+fade*.45)+')';
      spec.classList.toggle('zoomed',part>=0);
      spec.style.visibility=display>.02?'visible':'hidden';
      spec.style.opacity=display;
      if(fade<.08&&part!==-1){part=-1;mark(parts,-1)}
      if(display>.05&&(spinning||rotation!==0)){stopSpin();previewAt=0}
      if(!display&&previewAt&&now-previewAt>2250){previewAt=0;stopSpin()}
    }
    const turn=section(.08,.64,p);
    const at=hero&&display>.04?part:-1;
    const heroAngle=rotation+.21+stride*(.48+.317*Math.sin(t*.58))+.045*Math.sin(t*.88)+mx*.41+Math.PI*2*turn+.58*detailP-.32*section(.62,1,p);
    let targetAngle=hero?heroAngle:faq?-.36+Math.sin(t*.56)*.26:.18+mx*.42;
    let targetTilt=.095+my*.22+.025*Math.sin(t*.72);
    let targetZoom=hero?(mobile?.729:.732)+(mobile?-.077:.156)*detailP:faq?.99:.83;
    crop=mix(crop,at>=0?(mobile?1.21:1.37):1,smooth);
    let offX=0,offY=0;
    const csize=viewer.clientWidth;
    if(hero){
      targetAngle-=1.9*(1-enter);
      targetZoom*=(.76+.24*enter)*(1-.028*stride);
      targetTilt+=.31*(1-enter)+.14*Math.sin(turn*Math.PI);
      offY=detailP*H*(mobile?-.024:.078);
      if(at>=0){
        const key=parts[at].dataset.part;
        const pos=shell.meta.anchors[key];
        targetAngle=[.06,-.59,.66,1.18][at]+Math.PI*2+mx*.1;
        targetTilt=[.36,.07,.2,-.28][at];
        targetZoom=mobile?.865:1.0;
        const xx=Math.cos(targetAngle)*pos[0]-Math.sin(targetAngle)*pos[2];
        offX=-xx*csize*.21;
        offY+=pos[1]*csize*.218;
      }
    }
    if(!hero&&faq)offY=csize*.068;
    angle=mix(angle,targetAngle,smooth);tilt=mix(tilt,targetTilt,smooth);
    zoom=mix(zoom,targetZoom,smooth);x=mix(x,offX,smooth);y=mix(y,offY,smooth);
    viewer.style.transform='translate('+x+'px,'+y+'px) scale('+crop+')';
    view?.pose({yaw:angle,pitch:tilt,roll:hero?-.026*Math.sin(turn*Math.PI)-stride*.027*Math.sin(beat*2*Math.PI):faq?.059:0,zoom,variant,...walkPose(beat,stride),sway:Math.sin(t*1.37)*.65+mx});
    if(!view)$('#poster').style.scale=String(zoom);
    if(at>=0&&view){
      const pos=view.project(shell.meta.anchors[parts[at].dataset.part]),box=viewer.getBoundingClientRect();
      pin.style.display='block';pin.style.left=(pos[0]*crop+box.left)+'px';pin.style.top=(pos[1]*crop+box.top-stage.getBoundingClientRect().top)+'px';
    }else pin.style.display='none';
  }
  if(showLab&&!product.open){
    const i=manual<0?Math.min(3,Math.floor(labP*4)):manual;
    if(i!==highlight){mark(plis,i);highlight=i}
    focus=mix(focus,i,smooth);
    const gap=still?.14:mix(-.23,.14,section(0,.23,labP))+.012*focus;
    ply?.pose({yaw:.63+.16*labP+.067*Math.sin(t*.69)+mx*.22,pitch:.485+.052*Math.sin(t*.8)+my*.13,roll:0,gap,layer:focus,zoom:.887});
    if(ply&&!narrow.matches){
      const [a,b]=ply.project([.9,(1.5-i)*(.42+gap),-.39]),rect=sample.getBoundingClientRect(),target=plis[i].getBoundingClientRect();
      const top=$('.lab').getBoundingClientRect().top;
      const x0=a+rect.left,y0=b+rect.top-top,x1=target.left-12,y1=target.top+target.height/2-top;
      $('#leader path').setAttribute('d','M'+x0+' '+y0+' L'+(x1-35)+' '+y1+' H'+x1);
      $('#leader circle').setAttribute('cx',x0);$('#leader circle').setAttribute('cy',y0);
    }
  }
  if(!still&&!document.hidden&&!cart.open&&(showHero||showLab||showFaq||product.open))wake();
}
function fallback(which){
  if(which===garment){view=null;viewer.classList.remove('ready');spin.hidden=true}
  else {ply=null;sample.classList.remove('ready');$('#leader').style.display='none'}
  which.hidden=true;
}
function renderModel(canvas,asset,rig,fill){
  canvas.addEventListener('fallback',()=>fallback(canvas));
  try{
    const scene=studio(canvas,asset,{rig,fill,fov:22});
    if(scene){
      scene.pose({zoom:.71});
      scene(wovenPatch(label()),0,false);
      scene.ready.then(()=>{canvas.parentElement.classList.add('ready');wake()});
      return scene;
    }
  }catch(e){console.warn(e.message)}
  fallback(canvas);
  return null;
}
field();setDye(0);
view=renderModel(garment,shell,shellRig,1.1);
ply=renderModel(layers,cloth,stackRig,1.12);
function resize(){field();scrollPage()}
addEventListener('resize',resize);
addEventListener('scroll',scrollPage,{passive:true});
addEventListener('visibilitychange',wake);
addEventListener('gallerypreview',()=>{if(!calm.matches&&walking){previewAt=performance.now();wake()}});
addEventListener('accent',wake);
calm.addEventListener('change',()=>{previewAt=0;stopSpin();trackDraw=0;resize()});
for(const event of ['keydown','pointerdown','pointermove','lostpointercapture']){
  garment.addEventListener(event,()=>{if(event!=='pointermove')stopSpin();wake()});
  layers.addEventListener(event,wake);
}
let timer;
function reprint(){
  clearTimeout(timer);
  timer=setTimeout(()=>{
    if(view){view(wovenPatch(label()),0,false);wake()}
  },80);
}
new MutationObserver(reprint).observe($('header [data-brand]'),{childList:true,characterData:true,subtree:true});
document.fonts.ready.then(reprint);
scrollPage();poseP=poseGoal;labP=labGoal;start=performance.now();shown=true;wake();
