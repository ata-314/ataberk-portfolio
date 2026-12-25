const $=s=>document.querySelector(s), V=(...v)=>new T.Vector3(...v), C=c=>new T.Color(c);
const {sin,cos,pow,abs,sqrt,PI,max,min,floor,exp}=Math, tau=2*PI;
const clamp=n=>max(0,min(n,1)), mix=(a,b,p)=>a+(b-a)*p;
function smooth(a,b,x){const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
let seed=3097;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function put(parent,obj,x=0,y=0,z=0){obj.position.set(x,y,z);parent.add(obj);return obj}
const group=(p,...v)=>put(p,new T.Group(),...v);
const mesh=(p,g,m,...v)=>put(p,new T.Mesh(g,m),...v);
const ink=(color,more={})=>new T.MeshBasicMaterial({color,...more});
const lit=(color,more={})=>new T.MeshStandardMaterial({color,roughness:.56,...more});
const sphere=(p,m,x,y,z,a,b=a,c=a,n=24)=>{
  const o=mesh(p,new T.SphereGeometry(1,n,n/2),m,x,y,z);o.scale.set(a,b,c);return o
};
function bar(p,m,a,b,r,tip=r,n=12){
  const dir=b.clone().sub(a),o=mesh(p,new T.CylinderGeometry(tip,r,dir.length(),n),m);
  o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o
}
function curve(p,m,points,r=.012){
  return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points),32,r,6),m)
}
function texture(size,draw){
  const cv=document.createElement("canvas");cv.width=cv.height=size;draw(cv.getContext("2d"),size);
  const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;return t
}
const soft=texture(128,(g,n)=>{
  const r=g.createRadialGradient(64,64,0,64,64,64);
  for(const [t,a] of [[0,1],[.09,.8],[.25,.35],[.6,.07],[1,0]])r.addColorStop(t,'rgba(255,255,255,'+a+')');
  g.fillStyle=r;g.fillRect(0,0,n,n)
});
function halo(p,x,y,z,size,color,opacity=.75){
  const h=put(p,new T.Sprite(new T.SpriteMaterial({map:soft,color,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity})),x,y,z);
  h.scale.setScalar(size);return h
}
function grainMap(){
  return texture(512,(g,n)=>{
    const d=g.createImageData(n,n);
    for(let i=0;i<d.data.length;i+=4){const v=rnd()*255;d.data.set([v,v,v,255],i)}
    g.putImageData(d,0,0)
  })
}
const noiseMap=grainMap();
const noiseGL=`
uniform sampler2D grain;
float noise(vec2 p){vec2 a=fract(p);a=a*a*(3.-2.*a);return texture2D(grain,(floor(p)+a+.5)/512.,-12.).r;}
float fb(vec2 p){
 float n=0.,w=.52;
 for(int i=0;i<5;i++){n+=w*noise(p);p=mat2(1.68,1.24,-1.24,1.68)*p+14.7;w*=.5;}
 return n;
}`;
const palette={gold:0xc88632,ceramic:0xeae2d3,carbon:0x252534,oxide:0xec5013,glazing:0x092231,dust:0xb05d38,lava:0x784435,rock:0x603d31,stone:0x584840,brass:0xca8d5d,iron:0x403c41,light:0xff8538,emit:0xffedd2,skin:0x846554,bone:0xd8b287,eye:0xff5125,black:0x161119,suit:0xe4d7c2,jade:0x57eecb};
const signal={value:C('#ff743d')},clock={value:0};
const unb64=str=>Uint8Array.from(atob(str),c=>c.charCodeAt(0));
// Packed Poly Haven CC0 material sets, projected in model space.
// https://polyhaven.com/a/metal_plate_02 and https://polyhaven.com/a/sandy_gravel_02
// Maintenance stencils applied to the sides of the pressure hull in unbanked space.
const stencil=texture(1024,(g,n)=>{
 g.clearRect(0,0,n,n);
 g.translate(512,512);g.scale(192,-192);
 g.fillStyle='#151a1e';
 function mark(x,y,w,h){g.fillRect(x,y,w,h)}
 function type(str,x,y,size,color){
   g.save();g.translate(x,y);g.scale(.005,-.005);g.fillStyle=color;
   g.font='900 '+(200*size)+'px Helvetica,Arial';g.fillText(str,0,0);g.restore()
 }
 type('04',-1.51,-.068,.216,'#1b2025');
 type('KESTREL',-1.487,-.137,.05,'#1b2025');
 type('04',1.19,.568,.214,'#f5ebe2');
 type('RCS',.385,.104,.071,'#231f1d');
 for(let j=0;j<9;j++)mark(.37+.021*j,.05,.007,.024);
 for(let j=0;j<16;j++){
   mark(-1.913+j*.073,-.182,.016,.009);
   mark(-.37+j*.038,.326,.014,.017)
 }
 for(let j=0;j<6;j++)mark(-.984,.263+j*.011,.113+(j%3)*.022,.005);
 g.fillStyle='#f6d9ad';
 for(let j=0;j<5;j++)mark(-.37+j*.073,.151,.044,.018);
 mark(-.38,.074,.35,.021);
});

const surfaces={};
async function primeSurfaces(){
 const packs={
   steel:['@mesh(AresIronColor)','@mesh(AresIronNormal)','@mesh(AresIronRough)'],
   soil:['@mesh(AresSoilColor)','@mesh(AresSoilNormal)','@mesh(AresSoilRough)']
 };
 await Promise.all(Object.entries(packs).map(async([key,images])=>{
   surfaces[key]=await Promise.all(images.map(async data=>{
     const img=new Image();img.src='data:image/webp;base64,'+data;
     await img.decode();
     const map=new T.Texture(img);
     map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;map.needsUpdate=true;
     return {value:map}
   }))
 }))
}
const materialGL=`
uniform sampler2D albedoTex,reliefTex,roughTex;
vec3 materialSample(sampler2D tex,vec3 p,vec3 w){
 return texture2D(tex,p.zy).rgb*w.x+texture2D(tex,p.xz).rgb*w.y+texture2D(tex,p.xy).rgb*w.z;
}
`;

async function importAres(){
 await primeSurfaces();
 const aoStream=new Blob([unb64('@mesh(AresAO)')]).stream().pipeThrough(new DecompressionStream('gzip'));
 const visibility=new Uint8Array(await new Response(aoStream).arrayBuffer());
 const gearStream=new Blob([unb64('@mesh(AresGear)')]).stream().pipeThrough(new DecompressionStream('gzip'));
 const gear=new Uint8Array(await new Response(gearStream).arrayBuffer());
 let gearIndex=0,offset=0;
 const periodic=new Uint32Array(unb64('@mesh(AresFlow)').buffer);
 const section=new Int32Array(visibility.length).fill(-1);
 for(let i=0;i<periodic.length;i+=4){
   const start=periodic[i],n=periodic[i+1],step=periodic[i+2],rows=periodic[i+3];
   section.fill(i,start,start+(step===1?n*rows:(n+1)*step))
 }
 const stream=new Blob([unb64('@mesh(Ares)')]).stream().pipeThrough(new DecompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 const view=new DataView(bytes.buffer),decoder=new TextDecoder(),models={};
 let o=0;
 const word=n=>decoder.decode(bytes.subarray(o,(o+=n))).replace(/\0/g,'');
 function f(){o+=4;return view.getFloat32(o-4,true)}
 function uint(){o+=4;return view.getUint32(o-4,true)}
 while(o<bytes.length){
   const id=word(12),mat=word(8),loc=[f(),f(),f()],n=uint(),m=uint(),lo=[f(),f(),f()],range=[f(),f(),f()];
   const data=new Float32Array(3*n),index=new (n>65535?Uint32Array:Uint16Array)(m);
   for(let i=0;i<data.length;i++,o+=2)data[i]=lo[i%3]+view.getUint16(o,true)*range[i%3]/65535;
   let last=0;
   for(let i=0;i<m;i++){
     let d=0,shift=0,b;
     do{b=bytes[o++];d|=(b&127)<<shift;shift+=7}while(b>127);
     index[i]=last+=(d>>>1)^-(d&1)
   }
   if(id==='ground'){
     // Cut a shallow camera corridor behind the landing site.
     for(let i=0;i<data.length;i+=3){
       const z=data[i+2];data[i+1]-=smooth(5,12,z)*(max(0,data[i+1])+2.12);
     }
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.BufferAttribute(data,3));g.setIndex(new T.BufferAttribute(index,1));g.computeVertexNormals();
   if(id==='vesper'||id==='nemora'){
     g.userData={periodic,section,offset};
     g.setAttribute('visibility',new T.BufferAttribute(visibility.subarray(offset,offset+n),1,true));offset+=n
   }
   if(id==='crew'||id==='wreck'){
     g.setAttribute('gearAO',new T.BufferAttribute(gear.subarray(gearIndex,gearIndex+n),1,true));gearIndex+=n
   }
   if(!models[id])models[id]={loc,parts:[]};
   models[id].parts.push({g,mat})
 }
 return models
}
const lights=['emit','light','jade','eye'];
function sculpture(parent,model,world=false){
 const root=group(parent);
 for(const {g,mat} of model.parts){
   const bright=lights.includes(mat),metal=['brass','iron'].includes(mat),terrain=mat==='dust';
   const m=bright?ink(palette[mat],{side:T.DoubleSide}):lit(palette[mat],{side:T.DoubleSide,metalness:metal?.48:.06,roughness:metal?.35:.76,flatShading:['stone','rock','lava','iron','brass'].includes(mat)});
   if(mat==='light')m.color=signal.value;
   if(!bright){
     const living=!!g.attributes.visibility,basalt=mat==='lava'||mat==='rock';
     const visor=mat==='gold',cockpit=mat==='glazing'||visor,ship=model.hull&&!cockpit;
     const equipment=!!g.attributes.gearAO,fabric=equipment&&mat==='suit';
     const pbr=ship||metal||basalt||terrain;
     if(ship){m.flatShading=true;m.metalness=metal?.51:.21;m.roughness=.57}
     if(cockpit){m.flatShading=!visor;m.metalness=.29;m.roughness=.12}
     m.onBeforeCompile=shader=>{
       shader.uniforms.grain={value:noiseMap};
       if(cockpit)shader.uniforms.reflectedWorld=model.reflection;
       if(ship)shader.uniforms.stencil={value:stencil};
       if(pbr){
         const [albedoTex,reliefTex,roughTex]=surfaces[terrain||basalt?'soil':'steel'];
         Object.assign(shader.uniforms,{albedoTex,reliefTex,roughTex})
       }
       shader.vertexShader=(living?'attribute float visibility;varying float exposure;':'')+'varying vec3 rockP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrockP=position;'+(living?'exposure=visibility;':''));
       if(equipment)shader.vertexShader='attribute float gearAO;varying float shelter;\n'+shader.vertexShader.replace('rockP=position;', 'rockP=position;shelter=gearAO;');
       shader.fragmentShader=(equipment?'varying float shelter;':'')+(cockpit?'uniform samplerCube reflectedWorld;':'')+(living?'varying float exposure;':'')+(ship?'uniform sampler2D stencil;':'')+(pbr?materialGL:'')+noiseGL+'\nvarying vec3 rockP;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
         vec2 mineral=rockP.xz+rockP.y*vec2(.63,-.44);
         float grit=texture2D(grain,mineral*.24).x;
         float scale=${terrain?'1.':'3.'};
         float sand=fb(mineral*scale*3.82);
         float layer=fb(vec2(mineral.x+mineral.y*.24,rockP.y*11.+sand*2.));
         float strata=sin(rockP.y*36.+layer*4.6+rockP.x*.4);
         diffuseColor.rgb*=.42+.74*sand+.41*layer+.25*(grit-.5);
         ${pbr?`
           vec3 faceN=normalize(cross(dFdx(rockP),dFdy(rockP)));
           vec3 weight=pow(abs(faceN),vec3(5.));
           weight/=dot(weight,vec3(1.));
           vec3 proj=rockP*${terrain?'.48':basalt?'.71':ship?'1.32':'.72'};
           vec3 albedo=materialSample(albedoTex,proj,weight);
           float gritR=materialSample(roughTex,proj,weight).r;
           float gray=dot(albedo,vec3(.29,.58,.13));
           diffuseColor.rgb*=clamp(.98+(gray-${terrain||basalt?'.49':'.285'})*${ship?'2.9':'2.24'},.21,1.68);
           ${ship?`
             float soot=smoothstep(.35,.83,rockP.x*.34+layer*.72+grit*.2)*.62;
             diffuseColor.rgb*=1.-soot;
             diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.055,.023),.56*(1.-smoothstep(-.5,.04,rockP.y+.17*grit)));
           `:''}
         `:''}
         ${terrain?`
           float gauge=abs(rockP.z-1.67-.09*(rockP.x-5.51));
           float scrape=(1.-smoothstep(.57,1.28,gauge+.36*(sand-.5)))*smoothstep(3.4,4.1,rockP.x)*(1.-smoothstep(8.,13.,rockP.x));
           diffuseColor.rgb*=1.-scrape*(.55+.165*sin(108.*gauge+layer));
           float underWing=length((rockP.xz-vec2(6.54,2.64))*vec2(.61,1.42));
           float hullShade=length((rockP.xz-vec2(5.32,1.69))*vec2(.39,.88));
           diffuseColor.rgb*=.21+.79*smoothstep(.21,1.19,min(underWing,hullShade));
           diffuseColor.rgb*=.45+.55*smoothstep(.09,.37,length((rockP.xz-vec2(-2.86,3.91))*vec2(.86,1.)));
           vec2 soles=rockP.xz-vec2(-2.86,3.91);
           vec2 localFeet=vec2(dot(soles,vec2(-.5137,-.858)),dot(soles,vec2(.858,-.5137)));
           float footprint=length((localFeet-vec2(.086,.101))*vec2(1.62,1.));
           footprint=min(footprint,length((localFeet-vec2(-.086,-.025))*vec2(1.62,1.)));
           diffuseColor.rgb*=.29+.71*smoothstep(.053,.151,footprint);
           float slope=abs(normalize(cross(dFdx(rockP),dFdy(rockP))).y);
           float ripple=sin(mineral.y*61.+sin(mineral.x*2.3+layer)*4.+sand*3.);
           float crust=smoothstep(.44,.92,1.-slope+.36*layer+.28*sand);
           diffuseColor.rgb*=mix(vec3(1.04,.97,.9),vec3(.49,.48,.53),crust);
           diffuseColor.rgb*=1.+mix(.044*ripple,.164*strata,crust)+.084*sin(rockP.y*7.+sand);
           diffuseColor.rgb*=.53+.47*smoothstep(2.91,4.32,length(rockP.xz));
           diffuseColor.rgb+=vec3(.123,.043,.024)*smoothstep(.45,.93,sand+.1*layer);
         `:basalt?`
           diffuseColor.rgb*=.77+.14*strata+.38*layer;
         `:living?`
           diffuseColor.rgb*=.28+exposure*.82;
           float pore=fb(mineral*71.);
           diffuseColor.rgb*=.69+.59*pore;
         `:`
           float etching=noise(vec2(mineral.x*53.,rockP.y*3.7+mineral.y*.25));
           float worn=smoothstep(.51,.77,layer+.18*grit);
           diffuseColor.rgb*=.84+.28*etching;
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.293,.118,.054),worn*.28);
         `}
         ${ship?`
           vec3 local=rockP;
           local.xy=mat2(.96965,-.24449,.24449,.96965)*local.xy;
           local.yz=mat2(.96456,-.26384,.26384,.96456)*local.yz;
           vec4 paint=texture2D(stencil,.5+local.xy*.1875);
           float stencilMask=smoothstep(.44,.78,abs(faceN.z))*(1.-smoothstep(.59,.72,abs(local.z)));
           if(local.y>.52&&local.z>0.)stencilMask=0.;
           diffuseColor.rgb=mix(diffuseColor.rgb,pow(paint.rgb,vec3(2.2)),paint.a*stencilMask*(.77+.23*grit));
           float charred=smoothstep(.77,1.43,local.x+layer*.7+gray*.45)*smoothstep(.51,.89,local.z);
           diffuseColor.rgb*=1.-charred*(.34+.54*grit);
         `:''}
         ${equipment?`
           diffuseColor.rgb*=mix(.24,1.08,smoothstep(.055,.86,shelter));
         `:''}
         ${fabric?`
           vec2 weave=rockP.xy*1080.+rockP.z*vec2(771.,373.);
           float thread=sin(weave.x)*cos(weave.y);
           float gritSuit=texture2D(grain,mineral*3.6).r;
           float dust=(1.-smoothstep(.04,.31,rockP.y+gritSuit*.063))*.83+.069*(1.-shelter);
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.083,.031),dust);
           diffuseColor.rgb*=.92+.16*gritSuit+.083*thread;
         `:''}
         ${ship?`
           vec2 rivet=local.xy*vec2(5.8,10.5);
           vec2 grid=abs(fract(rivet)-.5);
           float seam=1.-smoothstep(.005,.024,min(grid.x,grid.y));
           float pin=1.-smoothstep(.019,.041,length((grid-vec2(.071,.12))*vec2(1.6,1.)));
           float wound=fb(local.xy*12.+vec2(0.,4.*local.z))+grit*.18;
           float scorch=smoothstep(.35,.92,wound+.28)*smoothstep(.58,1.11,local.x+.29*local.z);
           diffuseColor.rgb*=1.-(.22*seam+.78*pin)*(.42+.58*grit);
           diffuseColor.rgb*=1.-scorch*.45;
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.081,.049),.76*smoothstep(.88,1.02,wound));
         `:''}
       `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        ${pbr?'roughnessFactor=clamp(roughnessFactor*.53+gritR*.59,.21,.96);':''}
       `).replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        ${pbr?`
          vec2 sx=texture2D(reliefTex,proj.zy).xy*2.-1.;
          vec2 sy=texture2D(reliefTex,proj.xz).xy*2.-1.;
          vec2 sz=texture2D(reliefTex,proj.xy).xy*2.-1.;
          vec3 bump=vec3(0.,sx.y,sx.x)*weight.x+vec3(sy.x,0.,sy.y)*weight.y+vec3(sz,0.)*weight.z;
          normal=normalize(normal+mat3(viewMatrix)*bump*${ship?'1.6':'1.14'});
        `:''}
        normal=normalize(normal+vec3(sand-.5,grit-.5,layer-.5)*${cockpit?'.012':ship?'.086':metal?'.108':living?'.16':'.365'});
       `).replace('#include <opaque_fragment>',`
         vec3 eyeDirection=normalize(vViewPosition);
         float fresnel=pow(1.-max(0.,dot(normal,eyeDirection)),3.);
         ${cockpit?`
         vec3 mirrorRay=transpose(mat3(viewMatrix))*reflect(-eyeDirection,normal);
         vec3 landscape=textureCube(reflectedWorld,mirrorRay).rgb;
         float glare=pow(max(0.,dot(mirrorRay,normalize(vec3(.63,.41,-.76)))),95.);
         ${visor?`
           outgoingLight=vec3(.021,.009,.005)+landscape*vec3(1.28,.83,.39)*(.85+.32*fresnel);
           outgoingLight+=vec3(1.,.82,.49)*glare+vec3(.39,.23,.07)*fresnel;
         `:`
           outgoingLight=vec3(.005,.015,.024)+vec3(.27,.47,.59)*landscape*(.52+fresnel*.85)+.26*glare;
           vec2 impact=rockP.xy-vec2(-1.55,.054);
           float r=length(impact);
           float crack=abs(sin(atan(impact.y,impact.x)*5.+r*9.+fb(impact*84.)*.67));
           outgoingLight+=.19*(1.-smoothstep(.0,.045,crack))*(1.-smoothstep(.041,.206,r));
         `}
         `:metal||ship?`
         vec3 reflected=reflect(-eyeDirection,normal);
         float wash=smoothstep(.14,.96,reflected.y)+2.1*pow(max(0.,dot(reflected,normalize(vec3(.3,.48,-.92)))),11.);
         outgoingLight+=(.027+.25*fresnel)*vec3(1.,.79,.61)*wash;
         outgoingLight+=vec3(.45,.72,.96)*(.021+.084*fresnel)*smoothstep(.67,1.,-reflected.x);
         `:living?`
         outgoingLight+=vec3(.33,.19,.13)*fresnel*.57*exposure;
         `:''}
         #include <opaque_fragment>
       `)
     };
     m.customProgramCacheKey=()=>equipment?'gear-'+ship+mat:cockpit?'glass':ship?'alloy'+metal:terrain?'regolith':metal?'metal':basalt?'basalt':living?'organism':'stone'
   }
   const obj=mesh(root,g,m);obj.name=mat;obj.castShadow=world&&!terrain&&!bright;obj.receiveShadow=world&&!bright
 }
 return root
}
function skies(root){
 const sky=mesh(root,new T.SphereGeometry(128,42,24),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,uniforms:{grain:{value:noiseMap},clock},
   vertexShader:`varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:noiseGL+`
    uniform float clock; varying vec3 v;
    void main(){
     vec3 d=normalize(v),l=normalize(vec3(-.084,.21,-.965));
     float y=d.y;
     vec2 uv=d.xz/(max(.01,y)+.22);
     float cloud=fb(uv*vec2(1.22,3.6)+clock*.014);
     float veil=fb(vec2(d.x*4.9,d.y*23.+d.x*2.)+cloud*1.31+clock*.014);
     float r=length(d-l);
     vec3 dust=mix(vec3(.99,.487,.239),vec3(.137,.061,.053),smoothstep(-.04,.54,y));
     dust+=vec3(.23,.16,.123)*(cloud-.34)+vec3(.3,.144,.063)*(veil-.43);
     dust=mix(dust,vec3(1.,.74,.46),exp(-r*4.)*.84);
     dust+=vec3(.67,.493,.393)*exp(-r*14.)+vec3(.95,.96,.76)*(1.-smoothstep(.023,.025,r));
     gl_FragColor=vec4(dust,1.);
    }`
 }));
 sky.renderOrder=-10;
 return cam=>sky.position.copy(cam.position)
}
function particles(parent,n,extent,isDust=false){
 const geo=new T.BufferGeometry(),p=Float32Array.from({length:n*3},()=>rnd()-.5);
 geo.setAttribute('position',new T.BufferAttribute(p,3));
 const obj=put(parent,new T.Points(geo,new T.ShaderMaterial({
   uniforms:{clock,width:{value:extent},dust:{value:isDust?1:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`uniform float clock,width,dust;varying float power;
   void main(){
    float k=clock/width;
    vec3 p=(fract(position+vec3(k*(dust*1.33+.082),k*.143,k*.15)+.5)-.5)*width;
    p.y+=.32*sin(p.x+clock*.64);
    vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
    gl_PointSize=clamp((21.+position.x*35.)/-v.z,1.,17.);
    power=.72*smoothstep(0.,2.,-v.z)*(.61+.32*sin(7.*position.z+clock));}`,
   fragmentShader:`varying float power;void main(){gl_FragColor=vec4(1.,.51,.234,power*(1.-smoothstep(.04,.5,length(gl_PointCoord-.5))));}`
 })));obj.frustumCulled=false;return obj
}
// Depth-tested ribbons of suspended regolith catch low sunlight.
function haze(parent,x,y,z,width,height,intensity,cold=false){
 const q=mesh(parent,new T.PlaneGeometry(width,height),new T.ShaderMaterial({
   uniforms:{grain:{value:noiseMap},clock,hue:{value:C(cold?0x90d8d1:0xffb679)},intensity:{value:intensity},offset:{value:z+x}},
   transparent:true,depthWrite:false,side:T.DoubleSide,
   vertexShader:`varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:noiseGL+`
    varying vec2 st;uniform vec3 hue;uniform float clock,intensity,offset;
    void main(){
      vec2 uv=st*vec2(10.,3.6)+vec2(offset-clock*.21,offset+clock*.049);
      float mist=fb(uv+.69*fb(uv*.66));
      float a=pow(max(0.,sin(st.x*3.14159)*sin(st.y*3.14159)),1.5);
      gl_FragColor=vec4(hue,intensity*a*smoothstep(.27,.79,mist));
    }`
 }),x,y,z);
 q.renderOrder=2;return q
}
// The small remaining pressure leak blows downwind from the port nacelle.
function smokeTrail(parent){
 const puffs=Array.from({length:26},(_,i)=>{
   const mat=new T.ShaderMaterial({
     uniforms:{grain:{value:noiseMap},age:{value:0},offset:{value:i*11.7},clock},
     transparent:true,depthWrite:false,
     vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
     fragmentShader:noiseGL+`
       uniform float offset,age,clock;varying vec2 st;
       void main(){
         vec2 p=st-.5;
         float f=fb(st*4.6+offset+vec2(.29,-.36)*clock);
         float d=length(p)+.25*(f-.5);
         float density=(1.-smoothstep(.06,.48,d))*smoothstep(.17,.76,f);
         gl_FragColor=vec4(mix(vec3(.026,.019,.019),vec3(.34,.21,.14),age),density*.88*(1.-age)*smoothstep(0.,.1,age));
       }`
   });
   return mesh(parent,new T.PlaneGeometry(1,1),mat)
 });
 return (cam,t)=>puffs.forEach((p,i)=>{
   const u=(t*.157+i/puffs.length)%1;
   p.position.set(6.28+u*u*3.1+.16*u*sin(i),.407+u*3.5,2.86+.31*u*cos(i));
   p.scale.setScalar(.26+u*2.46);p.quaternion.copy(cam.quaternion);p.rotateZ(i+u);
   p.material.uniforms.age.value=u
 })
}

function exterior(scene,models,renderer){
 const root=group(scene),daylight=skies(root),sand=particles(root,4300,26,true);
 sculpture(root,models.ground,true);
 // Cache the six faces once at each observation point. The reflection
 // changes with the view direction, without rendering twelve passes per frame.
 const probes=[models.crew,models.wreck].map(model=>{
   const rt=new T.WebGLCubeRenderTarget(192);
   model.reflection={value:rt.texture};
   return new T.CubeCamera(.028,120,rt)
 });
 models.wreck.hull=true;
 const wreck=sculpture(root,models.wreck,true);wreck.position.set(...models.wreck.loc);
 sculpture(root,models.ejecta,true);
 const trail=smokeTrail(root);
 const beacon=halo(root,6.475,1.236,1.56,.67,0xff2712,.91);
 const coal=put(root,new T.PointLight(0xff4109,1.7,1.84),6.53,.371,2.54);
 const spark=halo(root,6.51,.48,2.58,.56,0xff4b12,.74);
 const layers=[haze(root,0,2.61,-11,52,9,.64),haze(root,0,1.47,-5,32,5.2,.54),haze(root,0,.64,1.5,25,2.1,.27),haze(root,0,.37,5.8,27,1.21,.205)];
 const streak=halo(root,0,3.32,.87,1,0xff6229,.51);
 streak.scale.set(11.6,.145,1);
 const sunHalo=halo(root,-2.1,6.14,-22,20,0xffddae,.36);
 const crew=sculpture(root,models.crew,true);crew.scale.setScalar(1.34);crew.position.set(...models.crew.loc);
 crew.rotation.y=2.11;
 probes[0].position.copy(crew.position).add(V(.09,.743,-.04));
 probes[1].position.set(4.21,.48,1.72);
 const readyProbes=[false,false];
 const suitLight=put(root,new T.PointLight(0xb5d9ff,.69,2.2),-2.15,1.32,4.26);
 const plinth=sculpture(root,models.plinth,true);
 const halves=[sculpture(root,models.left,true),sculpture(root,models.right,true)];
 const crown=sculpture(root,models.crown,true);
 const axis=mesh(root,new T.CylinderGeometry(.014,.047,5.78,12),ink(0xffefbd),0,3.28,.11);
 const core=halo(root,0,3.46,.794,5,0xff6b22,1);
 const jet=halo(root,0,3.39,.709,1.3,0xffce83,.91);
 jet.scale.y=8.4;
 const lamp=put(root,new T.PointLight(0xff7221,19,8),0,2.89,.95);
 const shaft=halo(root,0,.69,.675,3,0xff8438,.92);
 const key=put(root,new T.DirectionalLight(0xffedce,3.65),8,6,-9);
 key.castShadow=true;key.shadow.mapSize.setScalar(innerWidth>850?2048:1024);
 Object.assign(key.shadow.camera,{top:12,bottom:-12,left:-12,right:12,near:.15,far:40});
 key.shadow.normalBias=.019;key.shadow.bias=-.00025;key.shadow.radius=2;
 put(root,new T.HemisphereLight(0xe1e7f5,0xf1996b,.76));
 put(root,new T.DirectionalLight(0xffceab,.57),-5,4,5);
 const debris=new T.InstancedMesh(models.shard.parts[0].g,lit(0x453128,{flatShading:true,side:T.DoubleSide}),91);root.add(debris);
 const rocks=Array.from({length:debris.count},()=>[rnd()*tau,rnd(),.019+.19*pow(rnd(),3),rnd()]);
 const tmp=new T.Object3D();
 const blueprint=group(root),blueM=new T.MeshBasicMaterial({wireframe:true,color:0xffcb87,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 for(const h of [...halves,crown,plinth]){
   const frame=group(blueprint);
   for(const o of h.children)mesh(frame,o.geometry,blueM)
 }
 const lines=[];
 for(let i=0;i<470;i++){
   const a=rnd()*tau,r=3+rnd()*11,p=V(sin(a)*r,rnd()*7,cos(a)*r);
   lines.push(p,p.clone().add(V(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(2)))
 }
 const wire=put(blueprint,new T.LineSegments(new T.BufferGeometry().setFromPoints(lines),new T.LineBasicMaterial({color:0xffdfb4,transparent:true})));
 const fog=new T.FogExp2(0xe68f59,.024);
 return {root,update(cam,s,t,intro,drag,mobile){
   scene.fog=fog;
   const split=smooth(.04,.89,s),high=smooth(.5,1.15,s);
   const orbit=(mobile?.8:.565)+.27*intro+.049*sin(t*.22)+drag*(1-high);
   const radius=(mobile?20.32:max(16.75,21/cam.aspect))+intro*5-4.1*split;
   cam.position.set(sin(orbit)*radius,2.94+intro*13+high*8,cos(orbit)*radius);
   const near=1-smooth(0,.71,s);
   const suit=portraitMix*near,close=max(0,detail-portraitMix)*near;
   const arc=.46+drag*.91+.118*sin(.19*t);
   const dist=mobile?11.19:max(7.35,10.52/cam.aspect);
   cam.position.lerp(V(5.51+sin(arc)*dist,2.27+.28*cos(arc*3),1.67+cos(arc)*dist),close);
   const angle=1.74+drag*3.07+.093*sin(t*.32),distance=mobile?1.59:1.82;
   // The rigid pack follows the torso as weight shifts over the boots.
   crew.rotation.z=.011*sin(t*1.83);
   crew.rotation.x=.016*sin(t*.98);
   const lens=crew.position.clone().add(V(0,.442,0));
   const station=lens.clone().add(V(sin(angle)*distance,.034+.082*sin(angle),cos(angle)*distance));
   const interest=V(mix((mobile?1.31:.86)*(1-split),5.51,close),mix(2.68+high*9.36,.31,close),1.67*close);
   cam.position.lerp(station,suit);
   cam.lookAt(interest.lerp(lens,suit));
   suitLight.intensity=.83+suit*.53;
   trail(cam,t);
   beacon.material.opacity=.08+.88*pow(max(0,sin(t*3.7)),9);
   coal.intensity=1.46+.28*sin(t*14.)+.43*cos(t*7.8);
   spark.material.opacity=.24*coal.intensity;
   fog.density=.024-.008*close;
   daylight(cam);
   layers.forEach((l,i)=>{l.rotation.y=orbit;l.position.x=(i*2-4)*sin(orbit);l.material.uniforms.intensity.value=[.61,.56,.24,.18][i]*(1-intro*.53)});
   layers[3].material.uniforms.intensity.value*=1.-suit*.85;
   layers[2].material.uniforms.intensity.value*=1.-suit*.55;
   streak.material.opacity=.36+.18*sin(t)+split*.32;
   sunHalo.position.copy(cam.position).add(V(-2.5,6.24,-28.72));
   sand.position.copy(cam.position);sand.position.z-=4;
   crown.position.set(0,3.34+split*.58,-.91);
   crown.rotation.z=t*.051+split*1.43;
   for(let i=0;i<2;i++){
     const side=i?1:-1,h=halves[i];
     h.position.set(side*(.018+split*1.51),.059*cos(t*1.04)+split*(i?1.22:1.91),0);
     h.rotation.set(side*.063*split,side*.31*split,-side*.19*split)
   }
   const q=.82+.16*sin(t*2.3)+.05*sin(t*9.);
   lamp.intensity=19*q+split*42;core.material.opacity=.66*q+split*.39;
   core.scale.setScalar(3.68+split*4);jet.scale.x=1.14+split;
   shaft.material.opacity=q;axis.scale.y=1+split*1.9;
   blueprint.visible=intro>.025;
   if(blueprint.visible){
     [...halves,crown,plinth].forEach((obj,i)=>{const other=blueprint.children[i];other.position.copy(obj.position);other.rotation.copy(obj.rotation)});
     blueM.opacity=.49*intro;wire.material.opacity=.44*intro
   }
   rocks.forEach(([a,b,c,k],i)=>{
     const u=a+t*(.12+k*.14)+split*(1+b),r=(1.6+1.57*k)*(1+.51*split);
     tmp.position.set(r*cos(u),.34+6*b+.21*cos(u*4)+split*(b*3+.5),r*sin(u)*.82-.41);
     tmp.rotation.set(u,t*k,a+t*.12);tmp.scale.setScalar(c*(.46+split));tmp.updateMatrix();debris.setMatrixAt(i,tmp.matrix)
   });
   debris.instanceMatrix.needsUpdate=true;
   for(let i=0;i<2;i++){
     if(readyProbes[i]||(i===0?suit:close)<.012)continue;
     const obj=i===0?crew:wreck;
     obj.visible=false;
     probes[i].update(renderer,scene);
     obj.visible=true;readyProbes[i]=true
   }
 }}
}
