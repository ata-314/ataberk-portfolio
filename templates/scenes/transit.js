// AERA • full-screen orbital portal, depth field, floating EVA.
async function orbital(canvas,signal){
 const engine=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'});
 engine.toneMapping=T.ACESFilmicToneMapping;
 engine.toneMappingExposure=1.12;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.05,75);
 const mobile=()=>innerWidth<760||innerHeight>innerWidth*1.09;
 const pics=await Promise.all([...document.querySelectorAll('.photons img')].map(async img=>{
  await img.decode();const t=new T.Texture(img);t.needsUpdate=true;return t;
 }));
 pics.push(pics[0]);
 const suit=expedition(pics[0]);
 scene.add(suit.suit);
 const letters=document.createElement('canvas');letters.width=2560;letters.height=480;
 const word=new T.CanvasTexture(letters);
 function brand(text){
  const g=letters.getContext('2d');g.clearRect(0,0,2560,480);
  g.font='520 420px Unbounded, sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#fff';
  const chars=Array.from(text.toUpperCase());
  const measure=chars.map(c=>g.measureText(c).width),gap=chars.length===4?65:24;
  let w=measure.reduce((a,b)=>a+b,0)+(chars.length-1)*gap;
  const mid=chars.length%2===0&&chars.length<=6?415:0;
  g.save();g.translate(1280,0);g.scale(2480/(w+mid),1);
  let x=-(w+mid)*.5;
  chars.forEach((ch,i)=>{if(i===chars.length/2)x+=mid;g.fillText(ch,x+measure[i]/2,395);x+=measure[i]+gap});
  g.restore();word.needsUpdate=true;suit.paint(text);
 }
 const u={one:{value:pics[0]},two:{value:pics[1]},title:{value:word},res:{value:new T.Vector2()},origin:{value:new T.Vector2()},pointer:{value:new T.Vector2()},tint:{value:new T.Vector3()},clock:{value:0},warp:{value:0},phase:{value:0},titleFade:{value:1},intro:{value:1},colorId:{value:0},arc:{value:0},ratio:{value:new T.Vector2()}};
 const screen=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:u,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`,
 fragmentShader:`varying vec2 v;
 uniform vec2 res,origin,pointer,ratio;
 uniform float clock,warp,phase,titleFade,intro,colorId,arc;
 uniform vec3 tint;uniform sampler2D one,two,title;
 float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);
 }
 vec2 fit(vec2 q,float a,float i){
  float ar=res.x/res.y;
  vec2 k=min(vec2(1.),vec2(ar/a,a/ar));
  float shift=i==1.?.19:i==2.?-.25:i==3.?.24:.03;
  return .5+q*k*.936+vec2((1.-k.x)*shift,0.)+.016*pointer;
 }
 void main(){
  float ar=res.x/res.y;
  vec2 z=vec2(ar,1.),p=(v-origin)*z;
  float r=length(p),a=atan(p.y,p.x),tm=clock*.34;
  vec2 around=vec2(cos(a),sin(a));
  float depth=1.-smoothstep(0.,.58,r);
  float front=mix(-.15,length(z)*.94,smoothstep(.17,.83,phase));
  float edge=front-r+.028*warp*noise(around*13.+tm);
  float through=smoothstep(-.095,.095,edge);
  vec2 q=(v-.5)*(1.-.18*warp-.12*(1.-intro))-.038*warp*around/z*sin(edge*19.)*exp(-abs(edge)*5.);
  vec3 sky=mix(texture2D(one,fit(q,ratio.x,colorId)).rgb,texture2D(two,fit(q,ratio.y,colorId+1.)).rgb,through);
  float n=noise(around*5.-tm)+.5*noise(around*13.+2.*tm)+.23*noise(around*36.-2.*tm);
  float fire=noise(around*42.+4.*tm+13.*r)+.5*noise(around*81.-3.*tm+28.*r);
  float w=r/arc,d=abs(w-1.+.009*(fire-.75));
  float heat=.25+.83*n*n;
  float sweep=pow(.5+.5*cos(a-tm*.77+1.2),16.);
  float arcLight=(.011/(.009+d)+.22*exp(-10.*d)+.059*exp(-3.*d))*(.65+.42*heat+sweep);
  float threads=.66*exp(-350.*abs(w-.987+.014*(n-.83)))+.36*exp(-610.*abs(w-1.035+.008*sin(a*7.+tm)));
  float haze=exp(-abs(w-1.)*4.)*(.15+.22*noise(p*6.+tint.xy*.8+tm))*(.1+n);
  vec3 c=sky*(1.-.22*depth)+tint*depth*.12;
  c+=tint*(haze+arcLight+threads)*(.75+.28*fire);
  c+=vec3(.9,.95,1.)*(1.3*exp(-260.*d)+.15*exp(-40.*d)*sweep);
  vec2 sparks=vec2(a*28.,w*21.-clock*.91);
  sparks.x+=floor(sparks.y)*7.+.97*clock;
  float hot=h(floor(sparks));
  vec2 cell=fract(sparks)-.5;
  float ion=exp(-230.*dot(cell,cell))*smoothstep(.25,.98,hot)*exp(-abs(w-1.)*6.);
  c+=(tint+.32)*ion*3.;
  c+=tint*(.46*exp(-16.*abs(edge))+.11*exp(-3.*abs(edge)))*warp;
  c+=vec3(.95,.86,.79)*warp*exp(-120.*abs(edge));
  if(warp>.001){
   float id=floor(a*96.);
   float speed=h(vec2(id,91.7));
   float streak=exp(-34.*abs(fract(a*96.)-.5))*smoothstep(.2,.88,speed);
   float trail=fract(1.6*r-phase*4.5+speed*8.);
   c+=streak*pow(1.-trail,4.)*warp*smoothstep(.04,.44,r)*(tint+.57)*2.8;
  }
  float width=min(.895,1.64/ar);
  vec2 tv=(v-vec2(.5,ar<.95?.535:.505))/vec2(width,width*ar*.185)+.5;
  c*=1.-.47*length(v-.5)*length(v-.5);
  float ink=texture2D(title,tv).a*titleFade;
  c=mix(c,mix(vec3(.76,.82,.91),vec3(1.),smoothstep(.08,.75,tv.y)),ink);
  c+=(h(gl_FragCoord.xy)-.5)*.023;
  gl_FragColor=vec4(c,1.);
 }`}));
 screen.renderOrder=-100;screen.frustumCulled=false;scene.add(screen);
 const key=new T.DirectionalLight(0xfff1e2,2.5),back=new T.DirectionalLight(0xff732b,8),fill=new T.DirectionalLight(0x74baff,3);
 scene.add(new T.HemisphereLight(0xcddfff,0x27385c,.74),key,back,fill);
 key.position.set(-3,5,3.2);fill.position.set(-4,1,-2);back.position.set(3,2,-2);
 engine.shadowMap.enabled=true;engine.shadowMap.type=T.PCFShadowMap;
 key.castShadow=true;key.shadow.mapSize.set(1024,1024);
 Object.assign(key.shadow.camera,{left:-1.5,right:1.5,top:1.5,bottom:-1.5,near:.1,far:12});
 key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.006;key.shadow.bias=-.00018;
 let seed=74;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
 // Fractured basalt. Consistent noise on duplicate face vertices keeps the silhouettes sealed.
 const rocks=[],shards=[],stone=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,metalness:.08});
 function value(x,y,z){
  const q=Math.sin(91*x+47*y+53*z)*13913.141;
  return q-Math.floor(q);
 }
 function stoneNoise(x,y,z,f){
  x*=f;y*=f;z*=f;
  const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),u=ease(x-a),v=ease(y-b);
  const blend=(j,k)=>mix(value(a,j,k),value(a+1,j,k),u);
  const layer=k=>mix(blend(b,k),blend(b+1,k),v);
  return mix(layer(c),layer(c+1),ease(z-c));
 }
 for(let k=0;k<5;k++){
  const g=new T.IcosahedronGeometry(1,k<2?27:10),pos=g.attributes.position;
  const colors=[];
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
   const sample=f=>stoneNoise(x+3.42*k,y,z,f);
   const f=.69+.45*sample(1.6)+.19*sample(4.9)+.11*sample(10.5)+.059*sample(21)+.027*sample(55);
   const tone=(.01+.07*sample(23)**2+.014*sample(67))*range(.72,1.055,f);
   colors.push(tone*.86,tone*.83,tone*.78);
   pos.setXYZ(i,x*f,y*f*.76,z*f*.91);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();shards.push(g);
 }
 for(let i=0;i<25;i++){
  const body=new T.Mesh(shards[i<2?i:2+i%3],stone);
  scene.add(body);
  const [x,y,r,z]=[[.08,.733,.075,1.28],[.984,.23,.077,.83],[.78,.856,.044,-1.9],[.245,.24,.045,-1.6],[.96,.69,.038,-.27],[.29,.88,.028,-1.1]][i]||[rnd(),rnd(),.006+rnd()**3*.025,-2.5*rnd()];
  rocks.push({body,x,y,r,z,i});
 }
 const dots=new T.BufferGeometry(),pos=[],col=[];
 for(let i=0;i<2000;i++){
  const x=(rnd()-.5)*12,y=(rnd()-.5)*8,z=rnd()*8-5;
  pos.push(x,y,z);const b=rnd()**3;
  col.push(b,b*(.54+rnd()*.42),b*(.34+rnd()*.76));
 }
 dots.setAttribute('position',new T.Float32BufferAttribute(pos,3));dots.setAttribute('color',new T.Float32BufferAttribute(col,3));
 const field=new T.Points(dots,new T.PointsMaterial({size:.008,opacity:.82,transparent:true,blending:T.AdditiveBlending,depthWrite:false,vertexColors:true}));scene.add(field);
 const tones=[[1,.348,.076],[.068,.64,1],[1,.146,.025],[.59,.217,1],[1,.412,.115]];
 const pilot=[.5,.64,.357,.63,.5],radius=[.365,.346,.328,.324,.347];
 const dist=[5.55,5.09,4.96,6.13,5.46],yaw=[-.39, .73,5.54,8.86,12.84],roll=[-.23,.32,.78,5.48,6.46],tilt=[-.09,.13,-.32,.39,-.16];
 const tintTarget=new T.Vector3();
 let ww=0,hh=0;
 function render(p,t,enter,mx,my,drag,lift,still){
  const w=innerWidth,h=innerHeight,ar=w/h,phone=mobile();
  if(w!==ww||h!==hh){
   ww=w;hh=h;cam.aspect=ar;cam.updateProjectionMatrix();engine.setPixelRatio(Math.min(1.8,devicePixelRatio,1850/Math.max(w,h)));engine.setSize(w,h,false);u.res.value.set(w,h);
  }
  const i=Math.min(3,Math.floor(p)),part=p-i,b=range(.04,.96,part),jump=still?0:Math.sin(Math.PI*b)**2;
  const at=(arr)=>mix(arr[i],arr[i+1],b),intro=1-enter,fade=1-range(.07,.38,p);
  const cx=phone?.5:at(pilot),cy=phone?.524+.094*(1-fade)*range(0,.41,4-p):.504;
  u.one.value=pics[i];u.two.value=pics[i+1];
  u.ratio.value.set(...[i,i+1].map(k=>pics[k].image.width/pics[k].image.height));
  u.origin.value.set(cx+mx*.018,cy+my*.014);
  u.tint.value.fromArray(tones[i]).lerp(tintTarget.fromArray(tones[i+1]),b);
  u.arc.value=at(radius)*(phone?Math.min(.69,ar*1.24):.96)*(1+jump*1.94+intro*.82);
  u.clock.value=t;u.phase.value=b;u.warp.value=jump;u.intro.value=enter;u.titleFade.value=fade*enter;u.colorId.value=i;
  u.pointer.value.set(mx,my);
  const color=new T.Color().setRGB(...u.tint.value.toArray());
  back.color.copy(color);back.intensity=7+5*jump;
  back.position.x=3-6*at([0,0,1,0,0]);key.intensity=2.22+.5*jump;
  suit.glass.uniforms.key.value.copy(color);
  suit.glass.uniforms.envImage.value=pics[i];suit.glass.uniforms.nextImage.value=pics[i+1];suit.glass.uniforms.transition.value=b;
  cam.position.z=at(dist)+intro*3+jump*2-1.92*Math.sin(2*Math.PI*b)*jump+(phone?(Math.max(7.82,.88/ar*4.05)-at(dist)):0);
  const units=cam.position.z*.61146;
  suit.suit.position.set((cx-.5)*units*ar+.042*Math.sin(t*.61)+mx*.128,(cy-.5)*units+.044*Math.sin(t*.83)+my*.11,0);
  suit.suit.rotation.set(at(tilt)+.068*Math.sin(t*.4)+lift+my*.17,at(yaw)+drag+.174*Math.sin(t*.53)+mx*.35-intro*1.7,at(roll)+.075*Math.cos(t*.49)+jump*.93+intro*.79,'ZXY');
  suit.pose(t,jump,.5+.34*Math.sin(t*.69),.19*Math.sin(p*3.42));
  field.rotation.z=t*.011+p*.58;field.position.z=jump*2;field.position.x=.23*mx;
  for(const {body,x,y,z,i:k,r} of rocks){
   const depth=cam.position.z-z,layer=depth*.61146,scale=(phone?.55:1)*layer;
   let rx=(x-.5)*ar,ry=y-.5;
   if(k>=6&&Math.abs(rx)<.28)rx+=Math.sign(rx)*.296;
   const offset=p*(k%2?.53:-.38)+.069*Math.sin(t*.13);
   const dx=rx*Math.cos(offset)-ry*Math.sin(offset),dy=rx*Math.sin(offset)+ry*Math.cos(offset);
   const near=1+z*.23;
   body.position.set((dx*(1+1.7*jump)+mx*near*.048)*layer,(dy*(1+1.7*jump)+.032*Math.sin(k+t*.4)+my*near*.042)*layer,z);
   body.rotation.set(k+.071*t,p*.93+k+.15*t,k*.72+.068*t);
   body.scale.setScalar(r*scale*(1+.36*jump)*(k<2?1:.65)*mix(1,.28,range(.28,.72,p)));
  }
  engine.render(scene,cam);
 }
 return {render,brand,engine,suit};
}
