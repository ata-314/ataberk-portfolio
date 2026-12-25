const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const tr = document.documentElement.lang === 'tr';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width:680px) and (orientation:portrait), (max-aspect-ratio:4/5)');
const portrait = $('.robot'), screen3d = $('.robot canvas');
const skies = all('.sky'), groups = all('.row').map(el => [...el.children]);
const menu = all('nav button'), panel = $('dialog');
const plates = [[0,0],[1,1],[1,2],[2,2],[2,3],[3,3],[3,0],[0,3],[2,1]];
const palette = ['#ffdbad','#b4c3d5','#ef9163','#2a2940'];
const names = tr
  ? ['İlk filiz','Öğle sıcağı','Kuru yapraklar','Bakır ufuk','İlk kar','Gece nöbeti','Beyaz çiçekler','Buzlu sabah','Son ışık']
  : ['First shoots','Noon heat','Dry leaves','Copper horizon','First snow','Night watch','White blossoms','Frozen morning','Last light'];
let hour=2, season=1, plate=3, accent;
let yaw=.32, pitch=.025, roll=.225, gaze=null, model=null, start=null;
function tint(){
  const hex = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  accent=[1,3,5].map(i=>Math.pow(parseInt(hex.slice(i,i+2),16)/255,2.2));
}
tint();
addEventListener('accent',tint);
function fitName(){
  const title=$('h1'),name=$('h1 span');
  const original=name.textContent.trim()==='VIGIL';
  title.classList.toggle('original',original);
  if(!original)name.style.transform='scale('+Math.min(1,title.clientWidth/Math.max(1,name.offsetWidth))+')';
}
new MutationObserver(fitName).observe($('h1 span'),{childList:true});
document.fonts.ready.then(fitName);

// Each subassembly has its own rotation about the centre exported by Blender.
// The palette also transforms the baked normal map in the fragment shader.
const bones=asset.meta.skeleton;
const matrices=new Float32Array(16*bones.length);
const joints=bones.map(([name,parent,p],i)=>({
  name, parent:bones.findIndex(b=>b[0]===parent), p,
  m:matrices.subarray(i*16,(i+1)*16)
}));
function updateRig(angles,drop=0){
  for(const j of joints){
    const [a=0,b=0,c=0]=angles[j.name]||[];
    const X=Math.cos(a),x=Math.sin(a),Y=Math.cos(b),y=Math.sin(b),Z=Math.cos(c),z=Math.sin(c);
    const [u,v,w]=j.p, m=j.m;
    // Column-major Z Y X, translated to keep this joint's pivot stationary.
    m[0]=Z*Y; m[1]=z*Y; m[2]=-y;
    m[4]=Z*y*x-z*X;m[5]=z*y*x+Z*X;m[6]=Y*x;
    m[8]=Z*y*X+z*x;m[9]=z*y*X-Z*x;m[10]=Y*X;
    m[12]=u-m[0]*u-m[4]*v-m[8]*w;
    m[13]=v-m[1]*u-m[5]*v-m[9]*w;
    m[14]=w-m[2]*u-m[6]*v-m[10]*w;m[15]=1;
    if(j.parent<0){m[13]+=drop;continue}
    const p=joints[j.parent].m;
    for(let i=0;i<16;i+=4){
      const h=m[i],k=m[i+1],l=m[i+2];
      for(let r=0;r<3;r++)m[i+r]=p[r]*h+p[4+r]*k+p[8+r]*l+p[12+r]*m[i+3];
    }
  }
}
updateRig({});
let focus=0, power=1, dilate=1, cameraYaw=0;
// Rest angles and link lengths in the YZ plane. Both feet retain their bind
// transform while the pelvis and upper body settle into a guard or greeting.
const sole=-8.6239;
const [hip,knee,ankle]=['thighL','shinL','footL'].map(name=>joints.find(j=>j.name===name).p);
const upper=Math.hypot(hip[1]-knee[1],knee[2]-hip[2]);
const lower=Math.hypot(knee[1]-ankle[1],ankle[2]-knee[2]);
const restUpper=Math.atan2(hip[2]-knee[2],hip[1]-knee[1]);
const restLower=Math.atan2(knee[2]-ankle[2],knee[1]-ankle[1]);
function plantLegs(angles,bend){
  const flex=restLower-restUpper+2*bend;
  const depth=hip[2]-ankle[2];
  const height=Math.sqrt(upper*upper+lower*lower+2*upper*lower*Math.cos(flex)-depth*depth);
  const swing=Math.atan2(depth,height)-Math.atan2(lower*Math.sin(flex),upper+lower*Math.cos(flex));
  const thigh=swing-restUpper;
  for(const side of ['L','R']){
    angles['thigh'+side]=[thigh];
    angles['shin'+side]=[2*bend];
    angles['foot'+side]=[-thigh-2*bend];
  }
  return height-(hip[1]-ankle[1]);
}

// The valley and robot share an off-axis perspective and a single sun.
// Camera values are in robot units, Y up and +Z toward the viewer.
const camera=new Float32Array([0,0,20,2.35]), framing=new Float32Array([.5,.5,1,0]);
const environment={sun:[.038,.118,-1],color:[1,.684,.37],sky:[.095,.211,.272],night:0,f:1.15,horizon:.562};
const header=new DataView(Uint8Array.from(atob(asset.mesh.slice(0,16)),c=>c.charCodeAt(0)).buffer);
const shadowCount=header.getUint32(6,true);
let shadowTarget,shadowTexture,maskWidth=0,maskHeight=0;
function drawShadows(gl,loc){
  gl.uniform1i(loc('renderPass'),0);
  gl.uniform1i(loc('silhouette'),4);
  if(framing[3]<.001)return;
  const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
  // Rasterise the posed mesh onto the apron from the sun direction. The
  // one-channel mask prevents overlapping parts from darkening twice.
  gl.activeTexture(gl.TEXTURE4);
  if(!shadowTarget){
    shadowTarget=gl.createFramebuffer();
    shadowTexture=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,shadowTexture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,shadowTarget);
  if(maskWidth!==w||maskHeight!==h){
    maskWidth=w;maskHeight=h;
    gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,w,h,0,gl.RED,gl.UNSIGNED_BYTE,null);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,shadowTexture,0);
  }
  gl.disable(gl.DEPTH_TEST);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.bindTexture(gl.TEXTURE_2D,null);
  gl.uniform1i(loc('renderPass'),1);
  gl.drawElements(gl.TRIANGLES,shadowCount,header.getUint32(2,true)>65535?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,0);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.bindTexture(gl.TEXTURE_2D,shadowTexture);
  gl.uniform1i(loc('renderPass'),2);
  gl.drawArrays(gl.TRIANGLES,0,3);
  gl.uniform1i(loc('renderPass'),0);
  gl.enable(gl.DEPTH_TEST);
  gl.activeTexture(gl.TEXTURE0);
}

const rig={
  uniforms:`uniform mat4 joint[${bones.length}];
    uniform float power,dilate,night,seasonSnow;
    uniform vec3 origin,glow,solar,sunColor,skyColor;
    uniform vec4 camera,framing;
    uniform highp int renderPass;
    uniform sampler2D silhouette;
    const float floorY=${sole};`,
  normal:'R*mat3(joint[int(vT.x*64.+.5)])*m',
  vertex:`
    if(renderPass==2){
      vec2 corner=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
      gl_Position=vec4(corner*2.-1.,0.,1.);
      return;
    }
    int id=int(uv0.x*64.+.5);
    mP=(position-origin)/${asset.meta.scale};
    mat4 bone=joint[id];
    vN=R*mat3(bone)*normal;
    vec3 world=R*(bone*vec4(mP,1.)).xyz;
    if(renderPass==1)world-=solar*max(0.,world.y-floorY)/solar.y;
    vP=world+vec3(camera.x,-camera.y,-camera.z);
    float d=-vP.z;
    vec2 offset=vec2(2.*framing.x-1.,1.-2.*framing.y);
    gl_Position=vec4(2.*camera.w*vP.xy/vec2(framing.z,1.)+offset*d,1.001*d-.16,d);
    return;
  `,
  surface:`
    if(renderPass==1){ color=vec4(1.);return; }
    if(renderPass==2){
      vec2 px=1./vec2(textureSize(silhouette,0));
      vec2 screen=gl_FragCoord.xy*px;
      float below=1.-screen.y-framing.y;
      if(below<=0.)discard;
      float depth=camera.w*(camera.y-floorY)/below;
      vec3 relative=vec3((screen.x-framing.x)*framing.z*depth/camera.w-camera.x,0.,camera.z-depth);
      vec2 ground=(transpose(R)*relative).xz;
      // Signed distance to the tread rectangles, including the toe overhang.
      vec2 edge=abs(vec2(abs(ground.x)-.813,ground.y-.184)) - vec2(.33,.67);
      float gap=length(max(edge,vec2(0.)));
      float contact=.84*exp(-gap*10.)+.35*exp(-gap*2.2);
      float fade=clamp(length(ground)*.23,0.,1.);
      vec2 spread=px*(.9+3.6*fade);
      float shade=texture(silhouette,screen).r*4.;
      for(int i=0;i<8;i++){
        float a=.785398*float(i);
        shade+=texture(silhouette,screen+vec2(cos(a),sin(a))*spread).r;
      }
      shade*=mix(.58,.22,night)*(1.-fade*.27)/12.;
      float opacity=framing.w*(1.-(1.-min(.94,contact))*(1.-shade));
      color=vec4(vec3(.025,.029,.036)*opacity,opacity);
      return;
    }
    vec3 q=mP;
    float pits=noise(q*113.);
    float stain=noise(q*8.)*.54+noise(q*34.)*.31+pits*.15;
    if(B.z>0.){
      float scar=smoothstep(.78,.906,noise(vec3(q.x*14.,(q.y-.48*q.x)*520.,q.z*23.)));
      float chip=smoothstep(.675,.808,stain+.31*worn);
      base=mix(base,vec3(.186,.085,.037),chip*.8);
      base*=.8+.36*stain+.08*pits;
      base+=vec3(.18)*scar*smoothstep(.48,.71,stain);
      rough=clamp(rough+.31*(stain-.49)+.09*(pits-.5),.12,.72);
      n=normalize(n+.021*(vec3(noise(q*15.),noise(q*19.+7.),pits)-.5));
    }
    vec3 eye=vec3(abs(q.x)-.421,q.y+.018,q.z-.818);
    float radius=length(eye.xy);
    float az=atan(eye.y,eye.x);
    bool lens=abs(vT.x*64.-6.)<.1||abs(vT.x*64.-10.)<.1;
    if(lens){
      ao=max(ao,.74);base*=.86;
      float blades=.5+.5*cos(az*72.+radius*29.);
      float halo=exp(-abs(radius-.14)*36.);
      float aperture=smoothstep(.061*dilate,.066*dilate,radius);
      if(vS==11){
        emit=glow*(.9+1.75*blades)*power+vec3(.18,.11,.035);
      }else{
        emit=glow*halo*(.39+.7*blades)*aperture*power;
        if(radius<.101){
          base=vec3(.005,.012,.017);rough=.12;metal=.25;
          emit+=glow*aperture*(.2+.55*blades)*power;
        }
      }
    }else if(kind==6){
      float core=length(vec2(q.x,q.y+2.112));
      emit=glow*(core<.13?3.2:1.3)*power+vec3(.2,.09,.013);
    }else if(vT.x*64.>4.9&&vT.x*64.<13.1&&eye.z>0.){
      emit=glow*exp(-abs(radius-.18)*21.)*.24*power;
    }
  `,
  light:`
    // Let the same sky, horizon and ground illuminate both sets of materials.
    float day=1.-night;
    float warmth=clamp((sunColor.r-sunColor.b)*1.5,0.,1.);
    float snowBounce=seasonSnow*day;
    float under=max(-n.y,0.);
    vec3 fillLight=mix(vec3(.66,.74,.79),vec3(.69,.59,.48),warmth);
    fillLight+=skyColor*.26+under*(vec3(.12,.09,.064)+snowBounce*.19);
    fillLight=mix(fillLight,vec3(.098,.162,.265),night);
    diffuse*=fillLight;
    float incidence=max(0.,dot(n,solar));
    vec3 ray=reflect(-v,n);
    vec3 reflectSky=mix(vec3(.43,.39,.34)+snowBounce*.32,vec3(.44,.53,.64)+skyColor*.36,smoothstep(-.36,.6,ray.y));
    reflectSky=mix(reflectSky,vec3(.081,.15,.27),night);
    specular*=reflectSky*(1.-.14*warmth);
    float rim=pow(1.-nv,1.55);
    float sunGlow=pow(max(dot(ray,solar),0.),mix(72.,6.,rough));
    diffuse+=base*(1.-metal)*sunColor*incidence*1.4*ao*day;
    specular+=sunColor*ao*(rim*(.1+incidence*1.72)+sunGlow*1.56)*(.45+.55*day);
    float clearance=max(0.,vP.y+camera.y-floorY);
    float occlusion=1.-framing.w*(.54*exp(-clearance*6.)+.12*exp(-clearance*.78));
    diffuse*=occlusion;
    specular*=occlusion;
    emit*=1.-.31*night;
    if(lens&&radius<.1){
      float reflection=pow(max(0.,dot(reflect(-v,n),normalize(vec3(-.26,.53,.84)))),90.);
      specular+=vec3(.96,.99,1.)*reflection*2.5;
    }
  `,
  bind(gl,loc){
    gl.uniformMatrix4fv(loc('joint[0]'),false,matrices);
    gl.uniform4fv(loc('camera'),camera);
    gl.uniform4fv(loc('framing'),framing);
    gl.uniform3fv(loc('solar'),environment.sun);
    gl.uniform3fv(loc('sunColor'),environment.color);
    gl.uniform3fv(loc('skyColor'),environment.sky);
    gl.uniform1f(loc('night'),environment.night);
    gl.uniform1f(loc('seasonSnow'),Number(season===3));
    gl.uniform1f(loc('power'),power);
    gl.uniform1f(loc('dilate'),dilate);
    gl.uniform3fv(loc('origin'),asset.meta.anchors.origin);
    gl.uniform3fv(loc('glow'),accent);
    drawShadows(gl,loc);
  }
};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
const mix=(x,y,t)=>x+(y-x)*t;
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
const story=$('.story'), sections=all('.chapter'), steps=all('.steps button');
let dirty=true, progress=0, active=0, eyeX=0, eyeY=0, spin=0, fan=0, surprise=-10, hello=-10, boost=-10;
// Local radio simulation. Only an explicit press enables Web Audio.
const word=(turkish,english)=>tr?turkish:english;
const sound=$('.sound'), dial=$('#dial'), scope=$('.tuner canvas').getContext('2d');
const channel=1017;
let audio, bus, hiss, tuned=false, charged=false, sent=false, scanning=0, strength=0;
let guard=0, lockTime=-20, replyTime=-20;
function tones(reply=false){
  if(!audio||sound.getAttribute('aria-pressed')!=='true'||document.hidden)return;
  const t=audio.currentTime+.025;
  for(const [i,note] of (reply?[660,495,330,495]:[660,660,660]).entries()){
    const osc=audio.createOscillator(), level=audio.createGain(), at=t+i*.21;
    osc.frequency.value=note;
    osc.connect(level).connect(bus);
    level.gain.setValueAtTime(0,at);
    level.gain.linearRampToValueAtTime(.065,at+.016);
    level.gain.exponentialRampToValueAtTime(.0001,at+.16);
    osc.start(at);osc.stop(at+.17);
  }
}
function volume(){
  if(!audio)return;
  const on=sound.getAttribute('aria-pressed')==='true'&&!document.hidden;
  bus.gain.setTargetAtTime(on?1:0,audio.currentTime,.025);
  hiss.gain.setTargetAtTime(active===2?.044*(1-strength):0,audio.currentTime,.04);
}
document.addEventListener('visibilitychange',volume);
sound.onclick=async()=>{
  const on=sound.getAttribute('aria-pressed')!=='true';
  try{
    if(!audio){
      audio=new AudioContext();
      bus=audio.createGain();bus.gain.value=0;bus.connect(audio.destination);
      const src=audio.createBufferSource(), filter=audio.createBiquadFilter();
      const buf=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
      const data=buf.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
      src.buffer=buf;src.loop=true;filter.type='bandpass';filter.frequency.value=1350;
      hiss=audio.createGain();hiss.gain.value=0;
      src.connect(filter).connect(hiss).connect(bus);src.start();
    }
    if(on)await audio.resume();
    sound.setAttribute('aria-pressed',on);
    $('.sound span').textContent=on?word('Ses açık','Sound on'):word('Ses kapalı','Sound off');
    volume();
    if(on)tones(sent);
  }catch{sound.hidden=true}
};
function mission(){
  const ready=charged&&tuned;
  $('.power-view p').textContent=charged
    ?!tuned?word('Verici hazır. Şimdi alıcıya dön ve frekansı bul.','Transmitter ready. Return to the receiver and find the signal.'):word('Verici hazır. Son bölüme geç ve vadinin öbür ucuna seslen.','Transmitter ready. Go to the last chapter and call across the valley.')
    :word('Eski ring motorunda bir çağrıya yetecek kadar güç kaldı.','The old arena motor has enough power left for a single call.');
  $('.power-view .act').firstChild.textContent=charged?word('Tekrar hızlandır ','Rev again '):word('Türbini çalıştır ','Start turbine ');
  $('.hello-view h2').textContent=sent?word('Duyduk!','We hear you!'):word('Yankı','Echo');
  $('.hello-view p').textContent=sent
    ?word('“Işığı görüyoruz. Eve dönüyoruz.” Yedi yıl sonra ilk kez telsizden bir insan sesi geldi.','“We see the light. We’re coming home.” The first human voice in seven years.')
    :!tuned?word('Alıcıda hâlâ parazit var. Önce üç kısa sinyali bul.','There’s still static. Find the three short signals first.')
    :!charged?word('Frekans doğru. Yanıt göndermek için önce türbini çalıştır.','Right frequency. Start the turbine before sending your reply.')
    :word('101,7 MHz. Üç kısa ses daha. Bu defa yanıt verebilirsin.','101.7 MHz. Three more short tones. This time you can answer.');
  $('.hello-view .act').firstChild.textContent=!tuned?word('Sinyali bul ','Find signal '):!ready?word('Güç ver ','Power up '):sent?word('El salla ','Wave '):word('Yanıt gönder ','Send reply ');
  document.body.classList.toggle('sent',sent);
  if(!model)selectStill();
}
function tune(){
  const value=dial.valueAsNumber, found=value===channel;
  strength=1-Math.pow(Math.min(1,Math.abs(value-channel)/137),.7);
  if(found&&!tuned){lockTime=surprise=clock/1000;tones()}
  if(!found)sent=false;
  tuned=found;
  const label=(value/10).toFixed(1).replace('.',tr?',':'.')+' MHz';
  dial.setAttribute('aria-valuetext',label);
  $('.tuner output').textContent=label;
  $('.tuner').style.setProperty('--strength',(100*strength)+'%');
  $('.tuner').classList.toggle('locked',tuned);
  dial.style.setProperty('--position',((value-880)/2)+'%');
  $('.readout span').textContent=tuned?word('Bağlandı','Locked'):Math.round(strength*100)+'%';
  $('.gaze-view p').textContent=tuned
    ?charged?word('Frekansı buldun. Şimdi yanıt gönderebilirsin.','Signal locked. You can send a reply now.'):word('Üç kısa sinyal. Frekansı buldun. Şimdi vericiye güç ver.','Three short tones. You found the signal. Now power the transmitter.')
    :!model?word('Kadranı kaydırarak en güçlü sinyali bul.','Slide the dial to find the strongest signal.')
    :word('Gözleri seni izliyor. Kadranı kaydır ve en güçlü sinyali bul.','His eyes follow you. Slide the dial to find the strongest signal.');
  $('.scan').textContent=tuned?charged?word('Yanıtla ↓','Reply ↓'):word('Vericiye geç ↓','Transmitter ↓'):word('Otomatik tara','Auto scan');
  mission();volume();dirty=true;
}
function stopScan(){cancelAnimationFrame(scanning);scanning=0}
dial.oninput=()=>{stopScan();tune()};
$('.scan').onclick=()=>{
  if(tuned){go(charged?4:3);return}
  stopScan();
  const from=dial.valueAsNumber, begin=performance.now();
  function sweep(t){
    const f=reduced.matches?1:clamp((t-begin)/1150);
    dial.value=Math.round(mix(from,channel,f));
    tune();
    scanning=f<1&&!tuned?requestAnimationFrame(sweep):0;
  }
  sweep(begin);
};
function drawSignal(u){
  if(active!==2)return;
  scope.clearRect(0,0,620,70);
  scope.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  scope.lineWidth=3;scope.beginPath();
  for(let x=0;x<620;x+=2){
    const beat=Math.pow(.5-.5*Math.cos(x*.0304),3);
    const signal=Math.sin(x*.29-u*8)*beat*30;
    const noise=14*Math.sin(31*x+Math.cos(u*32+x)*4);
    scope.lineTo(x,35+mix(noise,signal,strength));
  }
  scope.stroke();
}
$('.guard').onclick=()=>{
  const b=$('.guard'), up=b.getAttribute('aria-pressed')!=='true';
  b.setAttribute('aria-pressed',up);
  b.textContent=up?word('Gardı indir','Guard down'):word('Gard al','Guard up');
  dirty=true;
};

let nextBlink=3.65,blinkAt=-5;
function aim(x,y){
  gaze=[x/innerWidth,y/innerHeight];
}
addEventListener('pointermove',e=>{if(!reduced.matches&&!panel.open)aim(e.clientX,e.clientY)});
addEventListener('pointerdown',e=>{
  if(panel.open)return;
  aim(e.clientX,e.clientY);
  if(!e.target.closest('button,input')&&!reduced.matches){
    if(active===4&&sent)hello=clock/1000;
    else if(active===3&&charged)boost=clock/1000;
    else surprise=clock/1000;
  }
});
document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')gaze=null});
addEventListener('keydown',e=>{
  if(panel.open||e.target===dial||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  gaze=[e.key==='ArrowLeft'?0:1,.44];
});
function go(i){
  if(panel.open)panel.close();
  scrollTo({top:i*(story.offsetHeight-$('main').offsetHeight)/4,behavior:reduced.matches?'instant':'smooth'});
}
steps.forEach((b,i)=>b.onclick=()=>go(i));
$('.explore').onclick=()=>go(1);
$('.home').onclick=()=>go(0);
$('.next').onclick=()=>go(Math.min(4,active+1));
steps.forEach(button=>button.dataset.label=button.getAttribute('aria-label'));
$('.top').onclick=()=>{
  charged=sent=false;dial.value=923;tune();
  if($('.guard').getAttribute('aria-pressed')==='true')$('.guard').click();
  actions.forEach(b=>b.removeAttribute('aria-pressed'));
  go(0);
};
const actions=all('.chapter .act');
actions.forEach((b,i)=>b.onclick=()=>{
  const t=clock/1000;
  gaze=null;
  if(i===0)spin+=Math.PI*(reduced.matches?.5:2);
  if(i===1)surprise=t;
  if(i===2){boost=t;fan+=.078;charged=true;tune();tones(true)}
  if(i===3){
    if(!tuned||!charged){go(tuned?3:2);return}
    sent=true;replyTime=hello=t;tones(true);mission();
  }
  if(reduced.matches){
    b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  }
  dirty=true;
});
let orbit=0, travel=0;
function scrollRead(){
  progress=clamp(scrollY/Math.max(1,story.offsetHeight-$('main').offsetHeight))*4;
  dirty=true;
}
addEventListener('scroll',scrollRead,{passive:true});
addEventListener('resize',scrollRead);
scrollRead();travel=progress;
function scene(p){
  const stage=Math.round(p);
  if(active!==stage){
    active=stage;
    if(stage!==2)stopScan();
    volume();
    if(active!==1)orbit=spin=0;
    document.body.classList.toggle('detail',stage===2||stage===3);
    selectStill();
    if(active===4&&sent)hello=clock/1000;
    if(active===2)surprise=clock/1000;
    if(active===3&&!charged)boost=-10;
    gaze=null;
  }
  steps.forEach((b,i)=>{if(i===stage)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
  const cover=stage===0;
  $('.next').hidden=cover||stage===4;
  if(!panel.open)menu[0].setAttribute('aria-pressed',cover);
  $('.index').classList.toggle('reading',!cover);
  for(const node of [$('.intro'),$('.controls'),$('.caption')]){
    node.inert=!cover;
    node.style.opacity=1-smooth(p*1.63);
  }
  sections.forEach((el,i)=>{
    const d=p-i-1;
    el.inert=stage!==i+1;
    el.style.opacity=1-smooth((Math.abs(d)-.18)*2.24);
    el.style.translate='0 '+(-d*9)+'vh';
  });
  $('main').style.setProperty('--progress',p/4);
  $('main').style.setProperty('--detail',smooth((p-1.19)/.65)*smooth((3.81-p)/.65));
  $('main').style.setProperty('--pulse',smooth(p-2));
}
let shown=-1;
function pose(t,dt){
  const still=reduced.matches, phone=mobile.matches;
  const a=still?1:1-Math.exp(-dt*.008);
  travel+= (progress-travel)*(still?1:1-Math.exp(-dt*.018));
  if(Math.abs(travel-progress)<.0004)travel=progress;
  const p=still?Math.round(travel):travel, u=clock/1000;
  if(p!==shown){scene(p);shown=p}
  const chapter=i=>smooth(1-Math.abs(p-i));
  const wide=chapter(1), close=chapter(2), chest=chapter(3), end=chapter(4);
  const stops=(...arr)=>arr.reduce((sum,value,i)=>sum+value*chapter(i),0);
  const wave=Math.sin(u*1.47), breathe=Math.sin(u*2.12);
  const [x,y]=gaze||[.45+.125*Math.sin(u*1.14)+.035*Math.sin(u*3.67),.46+.083*Math.cos(u*.86)];
  const dx=clamp((x-(phone?.51:mix(.68,.34,close)))*(phone?1.82:1.49),-.84,.78);
  const dy=clamp((y-.426)*.682,-.31,.35);
  const saccade=still?0:.046*Math.tanh(4*Math.sin(u*1.89+.85*Math.cos(u*2.52)));
  eyeX+=(dx*.64+saccade-eyeX)*(still?1:1-Math.exp(-dt*.032));
  eyeY+=(dy*.96+.021*wave-eyeY)*(still?1:1-Math.exp(-dt*.031));
  yaw+=(dx*.78-yaw)*a;
  pitch+=(dy*.84-pitch)*a;
  roll+=(.103-.087*dx+.047*wave-roll)*a;
  const ground=wide+end;
  $('main').style.setProperty('--ground',ground);
  terrain(dt);
  if(!model||start===null)return;
  if(still)fan=Number(actions[2].getAttribute('aria-pressed')==='true')*1.24;
  const enter=still||progress>0?0:Math.pow(1-clamp((t-start)/1030),3);
  if(u>nextBlink){blinkAt=u;nextBlink=u+3.1+Math.random()*3.7}
  const press=i=>actions[i].getAttribute('aria-pressed')==='true';
  const react=still?Number(press(1)):smooth((u-surprise)*6)*smooth((1.68-u+surprise)*1.6);
  const pulse=still?Number(press(2)):smooth((u-boost)*2.6)*smooth((3.52-u+boost)*1.2);
  const lift=still?Number(press(3)):smooth((u-hello)*1.45)*smooth((4.36-u+hello)*1.37);
  const blink=still?0:Math.max(1-smooth(Math.abs(u-blinkAt-.122)/.124),1-smooth(Math.abs(u-surprise-.104)/.109));
  const open=(1-blink)*(1+.163*react+.05*breathe)*(still&&react?.53:1);
  const raise=end*(sent?.16+.84*lift:0);
  guard+=(Number($('.guard').getAttribute('aria-pressed')==='true')-guard)*a;
  const block=wide*guard, listen=close*strength;
  const speak=still?0:Math.max(0,1-(u-Math.max(lockTime,replyTime))/2.1);
  const chatter=speak*(.5+.5*Math.sin(24*u));
  power=1+.46*listen+.6*chatter+.115*breathe+.23*react+.66*pulse;
  dilate=.89+.105*wave+.32*react;
  orbit+=(spin-orbit)*(still?1:1-Math.exp(-dt*.0034));
  if(!still&&spin>0&&Math.abs(spin-orbit)<.014)spin=orbit=0;
  if(!still)fan+=dt*(.0013+.006*pulse+.0017*chest);
  const shell=chest*(.54+.46*pulse);
  const angles={
    chest:[.018*breathe+.072*raise, .09*wave*(1-close)+yaw*.094-.16*raise-.32*block, -.019*wave+.051*raise],
    head:[pitch*(1-.69*close)+.037*breathe+.14*enter-.083*react+.137*block,
          yaw*(1-.61*close)+.105-.11*wide+.33*block+.044*wave,roll*(1-.77*close)-.19*react-.11*listen],
    jaw:[.026+.018*breathe+.18*chatter+.081*react],
    fan:[0,0,fan]
  };
  for(const sign of [-1,1]){
    const suffix=sign<0?'L':'R', w=sign>0?raise:0;
    angles['brow'+suffix]=[.16*blink-.16*react,0,sign*(.048+.047*wave-.156*react+.14*block)+.076*listen];
    angles['eye'+suffix]=[eyeY,eyeX-sign*.036,sign*.043*wave];
    angles['upper'+suffix]=[-1.078*open];
    angles['lower'+suffix]=[1.213*open];
    angles['ear'+suffix]=[.08*wave+.29*react,0,-sign*(.056+.042*breathe+.27*react+.18*listen)];
    angles['plate'+suffix]=[0,sign*.625*shell,-sign*.27*shell];
    angles['arm'+suffix]=[(.097*sign*wave+.05)*(1-w)-.085*w,sign*.031,sign*(.119+.031*breathe+1.082*w)];
    angles['fore'+suffix]=[(-.283-.091*sign*breathe)*(1-w)-.125*w,0,sign*(-.082+1.92*w)];
    angles['hand'+suffix]=[-.073+.021*wave+.168*w,sign*(.48-.46*w),sign*(.048+.464*Math.sin(u*6.34)*w)];
    angles['grip'+suffix]=[(-.41-.23*breathe)*(1-w)+.07*w];
    if(block>0){
      const blend=(key,target)=>angles[key+suffix]=target.map((v,i)=>mix(angles[key+suffix][i]||0,v,block));
      blend('arm',[-.79+sign*.12,-sign*.31,sign*.107]);
      blend('fore',[-1.95,0,sign*.05]);
      blend('hand',[-.12,sign*.33,-sign*.12]);
      blend('grip',[-1.67]);
    }
  }
  const bend=ground*(.063+.014*wave+.08*raise+.14*block);
  updateRig(angles,plantLegs(angles,bend));
  const aspect=screen3d.clientWidth/screen3d.clientHeight;
  const view=phone
    ?stops(Math.max(6.28,2.98/aspect),Math.max(17.35,5.1/aspect),Math.max(5.34,3.08/aspect),Math.max(5.87,3.1/aspect),Math.max(17.35,6.2/aspect))
    :stops(Math.max(4.68,4.48/aspect),12.72,Math.max(3.04,4.64/aspect),Math.max(3.94,6.22/aspect),12.72);
  const cx=phone?stops(.51,.5,.5,.51,.522):stops(.724,.681,.302,.717,.653);
  focus=stops(-.237,-3.81,0,-2.065,-3.81);
  const planted=(phone?.666:.89)-(focus-sole)/view;
  const cy=phone?stops(.529,planted,.321,.376,planted):stops(.424,planted,.515,.52,planted);
  // Match the valley lens and horizon in the full-body shots. Interpolate
  // into an offset portrait lens only while the feet leave the frame.
  const amount=smooth(ground);
  const focal=mix(2.352,environment.f,amount);
  const center=mix(cx,.5,amount),horizon=mix(cy,environment.horizon,amount);
  const xOffset=(cx-center)*aspect*view, depth=focal*view;
  cameraYaw=stops(.158,-.395,-.13,.334,.126)+orbit*wide+.041*wave*(1-ground)+Math.atan2(xOffset,depth);
  camera.set([xOffset,focus+(cy-horizon+.795*enter)*view,depth,focal]);
  framing.set([center,horizon,aspect,amount]);
  model.pose({yaw:cameraYaw,pitch:stops(.015,0,.004,.01,0)*(1-smooth(ground*2)),roll:0});
}
try {
  model=studio(screen3d,asset,{rig,fill:1,fov:24});
  if(model){
    portrait.classList.add('pending');
    model.pose({yaw,pitch,roll});
    model.ready.then(()=>{
      if(!model)return;
      start=performance.now();dirty=true;
      pose(start,0);
      portrait.classList.add('ready');
    });
    setTimeout(()=>{if(start===null)showStills()},8000);
  }
} catch(error){ console.warn(error);portrait.classList.remove('pending');model=null }
function selectStill(){
  const index=active===4&&!sent?1:active;
  all('.robot img').forEach((img,i)=>img.hidden=i!==index);
}
function showStills(){
  portrait.classList.remove('ready','pending');
  model=null;
  document.body.classList.add('static');
  selectStill();
}
if(!model)showStills();
screen3d.addEventListener('fallback',showStills);

// An independent context keeps the landscape cached while the robot animates.
const landscape=$('.valley'),groundCanvas=$('.terrain');
let renderGround,beacon,angle=0,stillProgress=-1;
function stillGround(){
  renderGround=null;
  document.body.classList.remove('modeled');
  locateBeacon();
}
try{
  renderGround=window.vigilStation(groundCanvas,valleyMesh);
  if(renderGround)document.body.classList.add('modeled');
}catch(error){console.warn(error)}
groundCanvas.addEventListener('webglcontextlost',stillGround);
function locateBeacon(){
  if(renderGround)return;
  const rect=landscape.getBoundingClientRect();
  const [w,h,x,y,align]=mobile.matches?[750,1624,216,519,.30]:[1600,1000,800,395,.46];
  const k=Math.max(rect.width/w,rect.height/h);
  beacon=[rect.left+(rect.width-w*k)*align+x*k,rect.top+(rect.height-h*k)*(mobile.matches?.05:.71)+y*k];
}
function terrain(dt){
  if(!renderGround){
    environment.night=Number(hour===3);
    environment.f=mobile.matches?.72:1.15;
    environment.horizon=mobile.matches?.473:.536;
    if(stillProgress!==shown){locateBeacon();stillProgress=shown}
    return;
  }
  const desired=sent?.31:tuned?.15:active===2?(dial.valueAsNumber-980)*.0025:0;
  angle+=reduced.matches?desired-angle:(desired-angle)*(1-Math.exp(-dt*.004));
  if(Math.abs(desired-angle)<.0006)angle=desired;
  beacon=renderGround(width,height,shown,mobile.matches,hour,season,angle,dt,reduced.matches,environment);
}
function broadcast(u){
  if(active===2||active===3||!beacon)return;
  const c=layers[0], [x,y]=beacon;
  const reply=sent&&active===4;
  const intensity=reply?1:.24+.65*Math.pow(.5+.5*Math.sin(3*u),6);
  c.save();c.translate(x,y);c.globalAlpha=intensity;
  const light=c.createRadialGradient(0,0,0,0,0,reply?50:18);
  light.addColorStop(0,'#ffffde');light.addColorStop(.12,'#ffd38e');light.addColorStop(.28,'#ff7927a6');light.addColorStop(1,'#ff601000');
  c.fillStyle=light;c.fillRect(-50,-50,100,100);
  if(reply){
    c.strokeStyle='#fff5b8';
    for(let i=0;i<3;i++){
      const phase=(Math.max(0,u-replyTime)*.51+i/3)%1;
      c.globalAlpha=.78*(1-phase)**2;
      c.beginPath();c.arc(0,0,10+phase*width*.28,0,Math.PI*2);c.stroke();
    }
  }
  c.restore();
}

// Foreground and distant particles drift at different speeds. Sprites are
// prepared only once, including the defocused leaves closest to the lens.
const layers=all('.air').map(el=>el.getContext('2d'));
let width,height;
function resize(){
  fitName();
  width=innerWidth; height=innerHeight;
  locateBeacon();
  const dpr=Math.min(devicePixelRatio,1.7);
  layers.forEach(c=>{
    c.canvas.width=width*dpr;c.canvas.height=height*dpr;
    c.scale(dpr,dpr);
  });
}
resize();addEventListener('resize',resize);
function sprite(type,color,near){
  const el=document.createElement('canvas');el.width=el.height=80;
  const c=el.getContext('2d');
  if(near)c.filter='blur(4px)';
  c.translate(40,40);
  c.fillStyle=color;
  if(type===0||type===2){
    c.beginPath();c.moveTo(0,-27);
    c.bezierCurveTo(-14,-12,-16,6,0,24);
    c.bezierCurveTo(11,10,17,-5,0,-27);
    c.fill();
    c.fillStyle='#ffdb8e42';c.fill();
    c.beginPath();c.moveTo(0,-27);c.quadraticCurveTo(4,5,0,29);
    c.strokeStyle='#4823115c';c.lineWidth=1.7;c.stroke();
    c.beginPath();c.moveTo(0,-27);c.bezierCurveTo(11,10,17,-5,0,24);c.fill();
  }else{
    const g=c.createRadialGradient(0,0,0,0,0,36);
    g.addColorStop(0,color);g.addColorStop(.3,color);g.addColorStop(1,(color==='#fff'?'#ffffff':color)+'00');
    c.fillStyle=g;c.fillRect(-40,-40,80,80);
  }
  return el;
}
const swatches=[['#fff8f1','#ffd6dd','#f8b5be'],['#ffde7e','#fff8b1'],['#872f21','#bd7220','#662c1d','#cc9321','#842723'],['#fff','#e7f5ff']];
const sprites=swatches.map((colors,i)=>[false,true].map(n=>colors.map(c=>sprite(i,c,n))));
let dust=[], previous=[], changed=-1000, clock=0;
function seed(){
  const count=[28,47,25,96][season];
  return Array.from({length:Math.round(count*Math.min(1.3,Math.max(.54,width/1100)))},(_,i)=>{
    const depth=i/count, near=depth>.93;
    const choices=sprites[season][+near];
    return {x:Math.random(),y:Math.random(),seed:Math.random()*40,d:depth,layer:depth>.82?1:0,
      img:choices[Math.floor(Math.random()*choices.length)],type:season};
  });
}
dust=seed();
function drift(items,dt,opacity){
  if(opacity<=0)return;
  for(const p of items){
    const c=layers[p.layer],t=clock*.001, a=p.seed+t*(1.4+p.d), snow=p.type===3, pollen=p.type===1;
    p.y+=dt*.0001*(.43+p.d*1.35)*(snow?.55:pollen?-.34:1);
    p.x+=dt*.00004*(.94+Math.sin(a)*1.5+p.d);
    const x=((p.x+1)%1*1.1-.05)*width, y=((p.y+1)%1*1.1-.05)*height;
    const size=(.48+p.d*p.d*1.17)*(p.d>.93?1.75:1)*[10,3.4,12,4][p.type]*Math.min(1.6,Math.max(.8,width/1080));
    c.save(); c.translate(x,y); c.rotate(.92*Math.sin(a)+p.seed+t*.63);
    c.globalAlpha=opacity*(.48+p.d*.42)*(snow?.75:pollen?.46+.36*Math.sin(a):1);
    if(!snow&&!pollen)c.scale(.26+.74*Math.abs(Math.cos(a*1.41)),1);
    c.drawImage(p.img,-size/2,-size/2,size,size);c.restore();
  }
}
let last=0, visible=true;
function frame(t){
  requestAnimationFrame(frame);
  if(!visible||t-last<15.5||reduced.matches&&!dirty||t<start)return;
  const dt=Math.min(67,t-last);last=t;dirty=false;
  if(!reduced.matches)clock+=dt;
  pose(t,dt);drawSignal(clock/1000);
  layers.forEach(c=>c.clearRect(0,0,width,height));
  broadcast(clock/1000);
  const blend=reduced.matches?1:Math.min(1,(clock-changed)/750);
  drift(previous,reduced.matches?0:dt,1-blend);
  drift(dust,reduced.matches?0:dt,blend);
}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;dirty=true}).observe($('main'));
for(const event of ['accent','resize','keydown','pointerdown']) addEventListener(event,()=>{dirty=true});
reduced.addEventListener('change',()=>{dirty=true});
requestAnimationFrame(frame);
function choose(h,s){
  hour=h;
  if(season!==s){season=s;previous=dust;dust=seed();changed=clock}
  const n=plates.findIndex(pair=>pair[0]===h&&pair[1]===s);
  plate=n;
  $('.caption div').textContent=n<0?word('Özel sahne','Custom scene'):word('Sahne ','Scene ')+'0'+(n+1)+' / 09';
  all('.setting output').forEach((el,j)=>el.textContent=groups[j][j?season:hour].textContent.trim());
  document.body.classList.toggle('dark',hour>1);
  skies.forEach((el,i)=>el.classList.toggle('on',i===hour));
  groups.forEach((buttons,j)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===[hour,season][j])));
  dirty=true;
}
groups.forEach((buttons,j)=>buttons.forEach((b,i)=>b.onclick=()=>j?choose(hour,i):choose(i,season)));
choose(hour,season);tune();
function show(which){
  if(!which){go(0);gaze=null;return}
  menu.forEach((b,i)=>b.setAttribute('aria-pressed',i===which));
  $('#heading').textContent=which===3?$('.index').textContent:menu[which].textContent;
  $('#notes').hidden=which!==1;
  panel.dataset.page=['','notes','archive','chapters'][which];
  const list=$('.entries');list.replaceChildren();
  const entry=(i,name,action)=>{
    const b=document.createElement('button'),num=document.createElement('em');
    num.textContent=String(i).padStart(2,'0');
    b.append(num,name);
    b.onclick=action;list.append(b);return b;
  };
  if(which===2)plates.forEach(([h,s],i)=>{
    const b=entry(i+1,names[i],()=>{choose(h,s);go(0)});
    const dot=document.createElement('i');dot.style.background=palette[h];b.append(dot);
    b.setAttribute('aria-current',plate===i);
  });
  if(which===3)steps.forEach((b,i)=>{
    const item=entry(i,b.getAttribute('aria-label'),()=>go(i));
    if(i===active)item.setAttribute('aria-current','true');
  });
  if(!panel.open)panel.showModal();
  $('.close').focus();
}
menu.forEach((button,i)=>button.onclick=()=>show(i));
$('.index').onclick=()=>show(3);
$('.close').onclick=()=>panel.close();
panel.onclose=()=>menu.forEach((b,i)=>b.setAttribute('aria-pressed',i===0&&active===0));
panel.onclick=e=>{
  const r=panel.getBoundingClientRect();
  if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))panel.close();
};
addEventListener('gallerypreview',()=>{
  if(reduced.matches)return;
  gaze=[.18,.7];choose(2,2);
  setTimeout(()=>{gaze=[.91,.26];choose(2,3)},1800);
  setTimeout(()=>{gaze=[.34,.41];choose(3,3)},3650);
});
