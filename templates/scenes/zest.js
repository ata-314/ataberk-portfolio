const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const root=document.documentElement, textures=$$('#textures img'), stage=$('.stage'), can=$('#can');
const brandName=()=>$('header [data-brand]').textContent.toUpperCase();
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=t=>Math.max(0,Math.min(t,1)), ease=t=>t*t*(3-2*t), ramp=(a,b,t)=>ease(clamp((t-a)/(b-a)));
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const wrap=i=>(i+flavours.length)%flavours.length;
const el=(tag,parent,cls)=>{const b=document.createElement(tag);if(cls)b.className=cls;parent.append(b);return b};
let active=0,drawCan,spin=null,painted=-1,loaded=false,visible=false,intro=0,frameId=0;
let order=[],toastTimer,px=0,py=0,mx=0,my=0,unit=1,phone=false;
const lineup=[],picker=[],qty=[],leaves=[];
function copy(to,src) {
  to.width=src.width;to.height=src.height;
  to.getContext('2d').drawImage(src,0,0);
}
function announce(msg){
  $('#toast').textContent=msg;clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('#toast').textContent='',1600);
}
function choose(i,dir=1){
  if(i===active)return;
  const old=painted<0?active:painted;
  active=i;
  spin=reduce.matches?null:{at:performance.now(),old,dir};
  drawCan?.release();
  updateHero();requestDraw();
  if(reduce.matches)return;
  for(const node of [$('.note h1'),$('.tasting h2'),$('.tasting p')])
    node.animate([{opacity:0,transform:'translateY(19px)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'});
}
const product=$('.product'),terrace=$('.terrace'),selector=$('#selector'),rack=[];
let inRack=false;
function fit(){
  const word=$('.word'),footer=$('footer .logo');
  word.style.fontSize='100px';footer.style.fontSize='100px';
  const width=word.offsetWidth/100;
  const size=Math.min(innerWidth*(phone?.875:.853)/width,innerHeight*(phone?.22:.52));
  word.style.fontSize=size+'px';
  word.style.visibility='visible';
  footer.style.fontSize=(innerWidth*.89/width)+'px';
}
function updateHero(){
  const [name,ink,paint,shade,sun,note]=flavours[active];
  $('h1').textContent=name;
  $('#num').textContent='0'+(active+1);
  $('#index').textContent='0'+(active+1)+' / 08';
  $('#selector h2').textContent=name;
  $('#selector p').textContent=note;
  root.style.setProperty('--peel',paint);
  root.style.setProperty('--ink',ink);
  root.style.setProperty('--tint','color-mix(in srgb,'+sun+' 30%,#fffbec)');
  for(const list of [picker,rack])list.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===active)));
  copy($('#still'),lineup[active]);
  for(const item of leaves)if(!item.leaf)for(const img of item.node.querySelectorAll('img'))img.src=textures[active].src;
  fit();
}
$('.pick-add').onclick=()=>$('.buy').click();
function changePack(k,delta){
  if(delta>0&&order.length<6)order.push(k);
  else if(delta<0&&order.includes(k))order.splice(order.lastIndexOf(k),1);
  renderPack();
}
function renderPack(){
  const n=order.length;
  $('#count').textContent=n;$('#sum').textContent=n+' / 6';
  $('#save').disabled=n!==6;$('#reset').disabled=!n;
  $('.buy span').textContent=n===6?(tr?'Paketi gör':'View pack'):(tr?'Pakete ekle':'Add to pack');
  $('.buy b').textContent=n===6?'↓':'+';
  $('.pick-add span').textContent=$('.buy span').textContent;$('.pick-add b').textContent=$('.buy b').textContent;
  qty.forEach(({a,b,t},i)=>{
    t.textContent=order.filter(x=>x===i).length;
    a.disabled=!order.includes(i);b.disabled=n===6;
  });
  $$('.slots button').forEach((b,j)=>{
    const k=order[j];
    b.classList.toggle('filled',k!=null);
    b.setAttribute('aria-label',k==null?(tr?'Aroma seç':'Pick a flavour'):(tr?'Çıkar ':'Remove ')+flavours[k][0]);
    const changed=b.dataset.k!==String(k);
    b.dataset.k=k;
    if(k==null)b.textContent='+';
    else {
      b.replaceChildren();copy(el('canvas',b),lineup[k]);
      if(changed&&!reduce.matches)b.animate([{transform:'translateY(-35%) rotate(-9deg)',opacity:0},{transform:'translateY(2%)',opacity:1},{transform:'none'}],380);
    }
  });
}
flavours.forEach(([name,,color],i)=>{
  let pick=el('button',$('.picker'));
  pick.append(textures[i].cloneNode());
  const b2=el('button',$('.rack'));
  b2.title=name;b2.setAttribute('aria-label',name);b2.append(textures[i].cloneNode());
  b2.onclick=()=>choose(i,i<active?-1:1);rack.push(b2);
  pick.title=name;pick.setAttribute('aria-label',name);pick.style.setProperty('--c',color);
  pick.onclick=()=>choose(i,i<active?-1:1);picker.push(pick);
  const card=el('button',$('.lineup'));el('span',card).textContent=name;
  card.style.setProperty('--angle',(i-3.5)*1.7+'deg');
  card.onclick=()=>{choose(i);$('#selector').scrollIntoView()};
  lineup.push(el('canvas',card));
  const row=el('div',$('.mix'));row.style.setProperty('--c',color);
  el('span',row).textContent=name;
  const a=el('button',row),t=el('b',row),b=el('button',row);
  a.textContent='−';b.textContent='+';
  a.setAttribute('aria-label',name+(tr?' azalt':' decrease'));b.setAttribute('aria-label',name+(tr?' artır':' increase'));
  a.onclick=()=>changePack(i,-1);b.onclick=()=>changePack(i,1);qty.push({a,b,t});
});
for(let j=0;j<6;j++){
  const b=el('button',$('.slots'));
  b.onclick=()=>{if(j<order.length){order.splice(j,1);renderPack()}else $('.mix button:last-child:not(:disabled)').focus()};
}
$('.buy').onclick=()=>{
  if(order.length===6)return $('#pack').scrollIntoView();
  changePack(active,1);announce(flavours[active][0]+'  ·  '+order.length+' / 6');
};
$('#balance').onclick=()=>{order=[0,1,2].flatMap(k=>Array(2).fill(wrap(active+k)));renderPack()};
$('#reset').onclick=()=>{order=[];renderPack()};
$('#save').onclick=()=>{
  const text=[brandName()+'   /   6 × 330 ml',...qty.flatMap(({t},i)=>Number(t.textContent)?[t.textContent+' × '+flavours[i][0]]:[])].join('\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.download=tr?'paket.txt':'pack.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
$('#info').onclick=()=>{
  $('#label').textContent=flavours[active][0];
  $('dialog p').textContent=flavours[active][6]+(tr?', su, şeker, karbondioksit.':', water, sugar, carbon dioxide.');
  $('dialog').showModal();
};
$('dialog button').onclick=()=>$('dialog').close();
$('#prev').onclick=()=>choose(wrap(active-1),-1);
$('#next').onclick=()=>choose(wrap(active+1));
function menu(open){
  $('nav').hidden=!open;
  $('#menu').setAttribute('aria-expanded',String(open));
  $('#menu span').textContent=open?(tr?'Kapat':'Close'):(tr?'Menü':'Menu');
  $('main').inert=open;$('footer').inert=open;
  document.body.style.overflow=open?'hidden':'';requestDraw();
}
$('#menu').onclick=()=>menu($('nav').hidden);
$$('nav a,header a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('nav').hidden){menu(false);$('#menu').focus()}
  if(!(visible||inRack)||!$('nav').hidden||$('dialog').open||e.defaultPrevented)return;
  if(e.key==='ArrowLeft')$('#prev').click();
  if(e.key==='ArrowRight')$('#next').click();
});

// Static product views use the same WebGL renderer and light maps. No extra
// WebGL contexts are created for the shelf, the pack or the selector.
function makeThumb(i,label){
  const c=lineup[i];
  c.width=252;c.height=720;
  const g=c.getContext('2d');
  if(drawCan) {
    drawCan(label,i,false);
    drawCan.pose({yaw:-.04,pitch:0,roll:0,zoom:1.04,waterline:-5,clock:0,submerged:0,lacquer:rgb(flavours[i][2]).map(x=>(x/255)**2.2)});
    const h=can.height*.957,w=h*.397;
    g.drawImage(can,(can.width-w)/2,(can.height-h)/2,w,h,0,0,c.width,c.height);
  } else {
    // Project the print around a cylinder in 2D if the device has no WebGL.
    const metal=g.createLinearGradient(0,0,c.width,0);
    ['#40414a','#fefefe','#555660','#b7b7b7','#fff','#484848'].forEach((v,j)=>metal.addColorStop(j/5,v));
    g.fillStyle=metal;g.beginPath();g.roundRect(16,4,220,712,18);g.fill();
    g.fillStyle=flavours[i][2];g.beginPath();g.roundRect(0,19,252,678,35);g.fill();
    for(let x=0;x<252;x++)g.drawImage(label,1024+Math.asin((x-126)/126)*325,0,3,1350,x,58,1,610);
    g.save();g.clip();g.fillStyle=flavours[i][1];g.fillRect(0,668,252,42);g.restore();
    const grad=g.createLinearGradient(0,0,252,0);
    ['#000b','#fff5','#fff0','#0001','#0007','#fff5'].forEach((v,j)=>grad.addColorStop(j/5,v));
    g.fillStyle=grad;g.fill();
  }
}
function repaint(){
  drawCan?.release();
  for(let i=0;i<lineup.length;i++)makeThumb(i,canLabel(i));

  painted=-1;updateHero();renderPack();requestDraw();
}
function paint(i){
  if(!drawCan||painted===i)return;
  drawCan(canLabel(i),i,false);
  painted=i;
}
function fallback(){drawCan=null;can.hidden=true;$('#still').hidden=false;if(loaded)repaint()}
can.addEventListener('fallback',fallback);
try{drawCan=studio(can,@model(Zesto),{rig:canRig,fill:.94,fov:27})}catch(e){console.warn(e.message)}
if(!drawCan)fallback();
else {drawCan.pose({yaw:0});drawCan.wet(.115)}
// Spinning citrus with a physical rind thickness and front/back textures.
for(const [x,y,size,tilt,angle,leaf] of [
  [-.265,.083,.173,24,38,0],[.234,-.044,.118,42,-31,0],[.335,.151,.195,55,38,0],
  [-.165,-.15,.084,34,-38,1],[.193,.134,.101,47,66,1],[-.354,.184,.076,12,42,1]
]){
  const node=el('i',$('.fruit'));
  if(!leaf)for(let j=-6;j<=6;j++)el('span',node).style.setProperty('--d',(j*.012)+'em');
  node.append(textures[leaf?8:0].cloneNode(),textures[leaf?8:0].cloneNode());
  leaves.push({x,y,size,tilt,angle,leaf,node});
}
const sky=$('.shore'),wash=$('.wash'),deep=$('.deep'),depth=$('.depth'),controls=$('.controls'),title=$('.word');
const spray=$('#spray'),ctx=spray.getContext('2d');
let viewW,viewH,last=0,progress=0,goal=0,historyReady=false;
function resize(){
  viewW=stage.clientWidth;viewH=stage.clientHeight;
  phone=matchMedia('(max-aspect-ratio:1/1),(max-width:720px)').matches;
  unit=Math.min(viewW*(phone?1.35:.86),viewH);
  const dpr=Math.min(1.45,devicePixelRatio);
  spray.width=viewW*dpr;spray.height=viewH*dpr;
  ctx.scale(dpr,dpr);
  fit();scrollScene();
}
// Droplets are launched from the impact point on parabolic trajectories.
// Below the surface the same depth layers rise at different terminal speeds.
const drops=Array.from({length:164},(_,i)=>({
  f:Math.random(),sign:i%2?1:-1,v:.1+Math.random()*.38,
  h:.048+Math.random()**2*.42,r:.7+Math.random()**3*4.5,across:Math.random()
}));
function water(t,sub,bounce,line){
  ctx.clearRect(0,0,viewW,viewH);
  if(line>-.03&&line<1.04){
    const path=[];
    for(let i=0;i<=60;i++){
      const x=i/60,y=line+.012*Math.sin(10*x+t*2)+.007*Math.cos(22*x-t*4)+.003*Math.sin(79*x+t);
      path.push((100*x)+'% '+(100*y)+'%');
      if(!i){ctx.beginPath();ctx.moveTo(0,y*viewH)}
      else ctx.lineTo(x*viewW,y*viewH);
    }
    deep.style.clipPath='polygon('+path.join(',')+',100% 100%,0 100%)';
    ctx.strokeStyle='#baf8ff6b';ctx.lineWidth=11;ctx.stroke();
    ctx.strokeStyle='#fcffedcc';ctx.lineWidth=2;ctx.stroke();
  }else deep.style.clipPath=line>1?'inset(100% 0 0)':'none';
  for(const {f,sign,v,h,r,across} of drops){
    const u=(f+t*(.1+v*.24))%1;
    const radius=r*(.36+sub*.9+.5*bounce)*Math.min(1.3,unit/650);
    const x=(viewW*.5+unit*sign*(.052+u*v+.12*bounce))*(1-sub)+sub*(viewW*across+Math.cos(u*8+f)*13);
    const y=(viewH*.77-unit*(4*u*(1-u)*h+.1*bounce))*(1-sub)+sub*(viewH*(1-u)*1.1);
    ctx.globalAlpha=Math.sin(u*Math.PI)*.82;
    ctx.beginPath();ctx.arc(x,y,radius,0,6.29);
    ctx.strokeStyle='#e5ffffb0';ctx.lineWidth=Math.max(.6,radius*.13);ctx.stroke();
    ctx.beginPath();ctx.arc(x-radius*.36,y-radius*.38,Math.max(.65,radius*.32),0,6.29);ctx.fillStyle='white';ctx.fill();
  }
  ctx.globalAlpha=1;
}
function requestDraw(){
  if(loaded&&!frameId)frameId=requestAnimationFrame(frame);
}
function frame(now){
  frameId=0;
  const calm=reduce.matches,dt=Math.min(.064,(now-last)/1000);last=now;
  const t=calm?0:now*.001;
  progress+= (goal-progress)*(1-Math.exp(-dt*15));
  const p=inRack||calm?0:progress;
  const enter=calm||inRack?1:ramp(0,1330,now-intro),away=ramp(0,.142,p);
  const q=spin&&!calm?clamp((now-spin.at)/935):1,dir=spin?.dir||1;
  const blend=ease(q),hit=Math.sin(Math.PI*blend);
  paint(q<.5?spin.old:active);
  if(q===1)spin=null;
  mx=calm?0:mx+(px-mx)*.075;my=calm?0:my+(py-my)*.075;
  const sub=ramp(.095,.36,p),arc=ramp(.025,.51,p),exit=ramp(.68,1,p);
  const line=1.06-sub*1.13;
  const pitch=.10+.12*my+.035*Math.sin(t*1.42);
  const bob=.008*Math.sin(t*1.97);
  const angle=-.253+.052*Math.sin(t*1.17)+mx*.098;
  const yaw=.022+Math.sin(t*.94)*.088+.37*mx;
  const turn=dir*blend*Math.PI*2;
  const roll=inRack?.07*hit:angle-.65*(1-enter)+.36*hit+.69*arc+.43*exit;
  const pose=inRack?{
    yaw:yaw*.55+turn,pitch:.09-.14*hit,roll,zoom:.649-.05*hit,y:.18*hit
  }:{
    yaw:yaw+turn+4.7*(1-enter)+Math.PI*2*arc+exit*3.5,
    pitch:pitch-.69*Math.sin(arc*Math.PI)+.32*exit+.29*hit,
    roll,zoom:(phone?.696:.726)*(.74+.26*enter-.099*hit+.43*Math.sin(arc*Math.PI)+.07*sub+1.02*exit),
    y:bob+.115*hit-.3*(1-enter)-.21*Math.sin(arc*Math.PI)+.13*exit
  };
  const coat=rgb(flavours[painted<0?active:painted][2]).map(v=>(v/255)**2.2);
  const waterline=(parseFloat(getComputedStyle(product).top)-line*viewH)/(product.offsetWidth*.284);
  drawCan?.pose({...pose,clock:t,lacquer:coat,waterline:inRack?-5:waterline,submerged:sub});
  if(!drawCan)$('#still').style.transform='rotate('+(-roll)+'rad) scale('+(pose.zoom/.69)+')';
  if(!inRack){
    const x=(phone?.066:.205)*arc*(1-exit),y=phone?-.086*sub:0;
    product.style.transform='translate('+viewW*x+'px,'+viewH*y+'px)';
    sky.style.transform='translateY('+(-sub*32)+'%) scale('+(1+.16*sub)+')';
    title.style.transform='translate(-50%,-50%) scale('+(1+away*.32)+') translate('+(-mx*2)+'%,'+((1-enter)*50-18*away)+'%)';
    title.style.opacity=enter*(1-away);
    controls.style.opacity=(1-away)*ramp(.15,.84,enter);
    controls.style.visibility=away>.98?'hidden':'visible';
    depth.style.opacity=ramp(.36,.53,p)*(1-ramp(.67,.81,p));
    depth.style.transform='translateY('+((1-arc)*35-exit*20)+'%)';
    wash.style.opacity=(1-ramp(.06,.19,p))*enter;
    wash.style.transform='translateY('+((1-enter)*22+sub*8)+'%) scale('+(1+.073*hit)+')';
    stage.style.setProperty('--fade',ramp(.78,.97,p));
    leaves.forEach(({node,x,y,tilt,size,angle,leaf},j)=>{
      const a=t*.73+j*1.71,disp=(phone?.80:1),d=unit*size*disp;
      const radius=1+.29*hit+1.15*(1-enter)+sub*.36;
      const phase=.026*Math.sin(a)+turn+arc*3.95;
      const X=x*radius*disp+Math.sin(a)*.018+mx*size*.5;
      const Y=y*radius+.022*Math.cos(a)+my*size*.45-arc*.055;
      node.style.width=node.style.height=node.style.fontSize=d+'px';
      node.style.opacity=enter*(1-ramp(.2,.54,p))*(1-hit*.37);
      node.style.transform='translate(-50%,-50%) translate3d('+unit*(X*Math.cos(phase)-Y*Math.sin(phase))+'px,'+unit*(Y*Math.cos(phase)+X*Math.sin(phase))+'px,'+Math.sin(a)*36+'px) rotateZ('+(angle+18*Math.cos(a))+'deg) rotateX('+(tilt+15*Math.sin(a)+170*hit)+'deg) rotateY('+(28*Math.cos(a)+turn*56)+'deg)';
    });
    water(t,sub,hit,line);
  }else{
    product.style.transform='none';
    $('.shadow').style.opacity=1-hit*.72;
  }
  if(!calm&&(visible||inRack)&&!document.hidden&&!$('dialog').open&&$('nav').hidden)requestDraw();
}
function scrollScene(){
  const h=innerHeight;
  goal=clamp(-$('#tour').getBoundingClientRect().top/Math.max(1,$('#tour').offsetHeight-viewH));
  if(!historyReady){progress=goal;historyReady=true}
  const shelf=$('#range').getBoundingClientRect().top/h;
  const u=reduce.matches?0:ramp(.02,.74,shelf);
  $("#range").style.opacity=reduce.matches?1:1-ramp(.34,.82,shelf);
  lineup.forEach((c,i)=>c.parentNode.style.setProperty('--flight',(u*(15+(i%4)*9))+'svh'));
  const box=terrace.getBoundingClientRect();
  const show=box.top<h&&box.bottom>0;
  $('header').classList.toggle('dark',selector.getBoundingClientRect().top<46&&$('footer').getBoundingClientRect().top>46);
  if(show!==inRack){
    inRack=show;
    (show?terrace:stage).append(product);
    drawCan?.release();
    requestDraw();
  }
  if(visible||inRack)requestDraw();
}
for(const zone of [stage,terrace]){
  zone.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse'){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5}
  });
  zone.addEventListener('pointerleave',()=>{px=py=0});
}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;requestDraw()}).observe(stage);
addEventListener('resize',resize);addEventListener('scroll',scrollScene,{passive:true});
addEventListener('visibilitychange',requestDraw);
addEventListener('gallerypreview',()=>{if(!reduce.matches)choose(1)});
$('dialog').addEventListener('close',requestDraw);
reduce.addEventListener('change',resize);
let brandTimer;
new MutationObserver(()=>{clearTimeout(brandTimer);brandTimer=setTimeout(()=>{if(loaded)repaint()},150)}).observe($('header [data-brand]'),{childList:true,characterData:true,subtree:true});
updateHero();renderPack();resize();
Promise.all([document.fonts.load('900 100px Anybody','İç Zesto').catch(()=>{}),document.fonts.load('850 100px Onest','İç Zesto').catch(()=>{}),document.fonts.ready,drawCan?.ready,...textures.map(im=>im.decode())]).then(()=>{
  loaded=true;repaint();intro=performance.now();requestDraw();
});
