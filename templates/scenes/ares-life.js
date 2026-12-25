// Sample triangles by area. Both the solid and point layers share the same
// deformation function so that changing phase never breaks the silhouette.
const touch={value:new T.Vector3(0,0,-22)},ratio={value:1};
const viewportHeight={value:1},wake={value:new T.Vector3(0,0,0)};
const stroke={value:new T.Vector4()};
function stirPointer(next,dt,reduced){
 const w=wake.value,f=stroke.value;
 if(reduced){w.z=0;f.set(0,0,0,0);return}
 const oldX=w.x,oldY=w.y;
 w.lerp(next,1-exp(-dt*21));
 const dx=(w.x-oldX)*ratio.value,dy=w.y-oldY;
 const speed=Math.hypot(dx,dy);
 const gain=next.z/max(speed,.0001)*(1-exp(-speed/(dt*2.76)));
 const weight=1-exp(-dt*(speed>.002?19:8));
 f.set(dx,dy,mix(f.z,dx*gain,weight),mix(f.w,dy*gain,weight))
}
const fluidField=`
// Integrate the path swept since the last frame in screen space. This
// continuously moving vortex also circulates when the hand is at rest.
uniform vec4 stroke;
vec4 fluid(vec2 offset,float seed,float depth){
  vec2 drag=stroke.xy;
  float u=clamp(-dot(offset,drag)/max(.00001,dot(drag,drag)),0.,1.);
  vec2 v=offset+drag*u;
  float d2=dot(v,v);
  float speed=min(1.,length(stroke.zw));
  float amplitude=exp(-d2*(16.1-3.7*speed))*wake.z;
  float r=sqrt(d2+.00001);
  float phase=clock*(3.8+kind*.6)+depth*1.96-10.*r+seed*.85;
  vec2 spin=vec2(-v.y,v.x);
  // A rolling eddy pulls adjacent beads over and under each other.
  vec2 curl=spin*(1.78+.56*cos(phase))+v*(.31+.63*sin(phase));
  vec2 pull=stroke.zw*(.43+.29*seed)+vec2(cos(phase),sin(phase))*(.102+.046*seed);
  float rise=.17+.21*sin(phase+1.6)+.13*speed;
  return amplitude*vec4(curl+pull,rise,1.);
}
`;
const muscles=`
uniform float clock,kind;
vec3 form(vec3 p){
 float phase=clock*1.72;
 float y=p.y;
 float side=sign(p.x);
 if(kind<.5){
   float arm=smoothstep(.65,1.21,abs(p.x))*(1.-smoothstep(.09,.48,y));
   p.x+=side*arm*(.13+.16*sin(phase+y));
   p.z+=arm*.14*cos(phase+y);
   p.x*=1.+.033*sin(phase)*exp(-y*y*2.);
   p.z+=.037*sin(phase*.8)*smoothstep(.42,1.17,y);
   p.z+=.108*cos(phase+p.y*1.44)*smoothstep(.45,1.99,abs(y));
   p.y+=.05*sin(phase*.66+p.z);
 }else{
   float a=atan(p.x,p.z);
   float tendril=1.-smoothstep(-2.,.02,y);
   float ripple=sin(phase*1.42+y*2.1+a*.04);
   p.xz*=1.+.124*ripple*(1.-tendril);
   p.x+=tendril*.39*sin(phase+y*2.+sin(a)*.7);
   p.z+=tendril*.33*cos(phase*1.4+y*1.3+a);
   p.y+=.043*sin(a*7.+phase*1.3)*smoothstep(.8,1.53,length(p.xz))+.1*cos(phase*1.42+y)+.17*tendril*sin(y+phase);
 }
 return p;
}`;
// Map barycentric samples to the periodic rows exported by Blender.
// A bead can orbit a limb or flow around the mantle for as long as the
// scene stays open. Its path closes at the seam, including on tapered tips.
function pathFor(g,ids,k,u,v){
 const {section,offset,periodic}=g.userData;
 const h=section[ids[k]+offset];
 if(h<0)return [0,0,0,0];
 const start=periodic[h],period=periodic[h+1],stride=periodic[h+2],rows=periodic[h+3];
 let row=0,phase=0,lo=Infinity,hi=-1;
 for(let j=0;j<3;j++){
   const index=ids[k+j]+offset-start;
   const a=stride===1?index%period:floor(index/stride);
   const b=stride===1?floor(index/period):index%stride;
   const weight=j===0?1-u:j===1?u*(1-v):u*v;
   // Wrap tube faces across their final edge.
   const seam=stride===1&&a===0&&
       (((ids[k]+offset-start)%period===period-1||(ids[k+1]+offset-start)%period===period-1||(ids[k+2]+offset-start)%period===period-1));
   phase+=weight*(seam?period:a);row+=weight*b;
   lo=min(lo,b);hi=max(hi,b)
 }
 if(lo===hi||hi>=rows)return [0,0,0,0];
 const step=stride===1?period:1;
 return [start+lo*step,period,stride,(phase/period)+2*floor((row-lo)*1023+.5)]
}
function floatMap(data){
 const h=Math.ceil(data.length/1024);
 const a=new Float32Array(h*1024);a.set(data);
 const map=new T.DataTexture(a,256,h,T.RGBAFormat,T.FloatType);
 map.needsUpdate=true;
 return map
}
function shellMaps(models){
 const size=models.vesper.parts[0].g.userData.section.length;
 const xyz=new Float32Array(size*4),normal=new Float32Array(size*4);
 for(const model of [models.vesper,models.nemora])for(const {g} of model.parts){
   const {position,normal:n,visibility}=g.attributes;
   for(let i=0;i<position.count;i++){
     const k=4*(g.userData.offset+i);
     for(let j=0;j<3;j++){xyz[k+j]=position.array[3*i+j];normal[k+j]=n.array[3*i+j]}
     normal[k+3]=visibility.getX(i)
   }
 }
 return {shellP:{value:floatMap(xyz)},shellN:{value:floatMap(normal)}}
}
const advection=`
  uniform sampler2D shellP,shellN;
  vec4 loadVertex(sampler2D table,int id){
    return texelFetch(table,ivec2(id%256,id/256),0);
  }
  vec4 follow(sampler2D table,vec4 path){
    int period=int(path.y),stride=int(path.z);
    float weight=floor(path.w*.5)/1023.;
    float phase=mod(path.w,2.);
    float rate=stride==1?.279:.119;
    float travel=clock*rate+.049*sin(1.97*clock+path.x*.0015);
    float f=fract(phase+travel)*path.y;
    int a=int(path.x)+int(f)*stride;
    int b=int(path.x)+((int(f)+1)%period)*stride;
    int stepRow=stride==1?period:1;
    return mix(mix(loadVertex(table,a),loadVertex(table,b),fract(f)),
               mix(loadVertex(table,a+stepRow),loadVertex(table,b+stepRow),fract(f)),weight);
  }`;
// Each texel is a bead. Two RGBA16F attachments hold position and velocity.
// The previous frame is sampled read-only while its replacement is written.
function beadSolver(renderer,geo,params,pivot,cam){
 const gl=renderer.getContext();
 const available=!!gl.getExtension('EXT_color_buffer_float')&&renderer.capabilities.maxVertexTextures>0;
 params.field={value:null};params.simulated={value:false};
 if(!available)return ()=>{};
 const count=geo.attributes.position.count,width=256,height=Math.ceil(count/width);
 function attributes(key,component){
   const arr=new Float32Array(width*height*4);
   const pos=geo.attributes[key],seed=geo.attributes.seed;
   for(let i=0;i<count;i++){
     arr.set(pos.array.subarray(i*3,i*3+3),4*i);
     arr[4*i+3]=component===3?geo.attributes.tint.getW(i):seed.array[3*i+component]
   }
   const data=new T.DataTexture(arr,width,height,T.RGBAFormat,T.FloatType);
   data.needsUpdate=true;return data
 }
 const target=()=>new T.WebGLRenderTarget(width,height,{count:2,type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 let read=target(),write=target(),valid=false;
 const U={...params,links:{value:floatMap(geo.attributes.path.array)},anchors:{value:attributes('position',1)},normals:{value:attributes('normal',3)},lastP:{value:null},lastV:{value:null},dt:{value:0},initial:{value:true},viewFromObject:{value:new T.Matrix4()},proj:{value:new T.Matrix4()}};
 const solve=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
 mesh(solve,new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   glslVersion:T.GLSL3,uniforms:U,depthWrite:false,depthTest:false,
   vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:muscles+advection+`
    uniform sampler2D anchors,normals,lastP,lastV,links;
    uniform mat4 viewFromObject,proj;
    uniform float dt,ratio,trail;
    uniform bool initial;
    uniform vec3 wake,touch;
    ${fluidField}
    layout(location=0) out vec4 nextP;
    layout(location=1) out vec4 nextV;
    void main(){
      ivec2 texel=ivec2(gl_FragCoord.xy);
      vec4 a=texelFetch(anchors,texel,0),b=texelFetch(normals,texel,0);
      vec3 base=a.xyz,n=b.xyz;
      vec4 route=texelFetch(links,texel,0);
      if(route.y>1.){
        base=follow(shellP,route).xyz;
        n=follow(shellN,route).xyz;
      }
      float loose=pow(a.w,8.);
      float mask=1.-.52*b.w;
      float t=clock*1.23;
      // A rolling shear distorts whole patches, without independent jitter.
      float crest=base.y*3.42+base.x*1.37-t*2.06+.86*sin(base.z*3.12+t);
      vec3 flow=vec3(sin(base.y*4.6-t*2.+sin(base.z*3.+t)),
                     cos(base.z*3.7+t*1.4+base.x*2.),
                     sin(base.x*3.2-t*1.55+base.y*2.1));
      float lift=loose*pow(.5+.5*sin(crest+a.w*6.28),3.);
      vec3 p=form(base);
      vec3 tangent=cross(n,flow);
      float head=(1.-kind)*smoothstep(.39,.86,p.y)*(1.-smoothstep(1.23,1.78,p.y));
      vec3 target=p+mask*(1.-.6*head)*(.061*tangent+.047*flow+(.018*sin(crest)+.119*lift)*n);
      target.xz+=vec2(-p.z,p.x)*(.062*cos(crest)+trail*(.43+.18*sin(crest)+loose*.73));
      target.y+=.034*cos(crest)+.092*lift;
      // Convert screen gestures into a bounded force in model coordinates.
      vec4 history=texelFetch(lastV,texel,0);
      vec3 x=texelFetch(lastP,texel,0).xyz;
      vec3 vel=history.xyz;
      vec4 eye=viewFromObject*vec4(initial?target:mix(target,x,.52),1.);
      vec4 clip=proj*eye;
      vec2 uv=clip.xy/max(clip.w,.1);
      vec2 ray=(uv-touch.xy)*vec2(ratio,1.);
      float r=length(ray),age=clock-touch.z;
      float reach=r-1.14*age;
      float ring=exp(-42.*reach*reach)*(1.-smoothstep(.28,1.6,age));
      float tail=exp(-17.*(reach+.26)*(reach+.26))*(1.-smoothstep(.45,1.63,age));
      vec2 v=ray/max(.018,r);
      vec2 mouse=(uv-wake.xy)*vec2(ratio,1.);
      vec4 current=fluid(mouse,a.w,eye.z);
      float energy=initial?current.w:max(current.w,history.w*exp(-dt*3.45));
      vec2 impulse=v*(.27*ring-.13*tail)+vec2(-v.y,v.x)*(.25*ring-.16*tail);
      vec3 stir=vec3(impulse,.4*ring-.14*tail)+current.xyz*(.86+.76*loose);
      target+=transpose(mat3(viewFromObject))*stir*(1.-.55*b.w);
      // Retain momentum for the beads caught in the wake. The tighter
      // springs on the face keep eyes and sensory organs recognisable.
      float omega=mix(17.,9.,loose)*(.96+.074*sin(crest))*(1.-.34*energy);
      // Curl the velocity itself, not only the target. Adjacent beads
      // continue to turn during the spring return after the cursor leaves.
      vec3 axis=transpose(mat3(viewFromObject))*vec3(0.,0.,1.);
      float curlRate=energy*(4.6+loose*2.1);
      float damping=1.42-.39*energy;
      float stepTime=dt*.25;
      for(int j=0;j<4;j++){
        vel+=((target-x)*omega*omega-vel*omega*damping+cross(axis,vel)*curlRate)*stepTime;
        x+=vel*stepTime;
      }
      nextP=vec4(initial?target:x,lift+.68*energy);
      nextV=vec4(initial?vec3(0.):vel,energy);
    }`
 }));
 return (dt,active)=>{
   params.simulated.value=false;
   if(!active||motion.matches){valid=false;return}
   pivot.updateWorldMatrix(true,false);cam.updateMatrixWorld();
   U.viewFromObject.value.multiplyMatrices(cam.matrixWorldInverse,pivot.matrixWorld);
   U.proj.value.copy(cam.projectionMatrix);
   U.initial.value=!valid||dt>.17||dt<0;
   U.dt.value=min(.079,max(0,dt));
   U.lastP.value=read.textures[0];U.lastV.value=read.textures[1];
   const old=renderer.getRenderTarget();
   renderer.setRenderTarget(write);renderer.render(solve,ortho);renderer.setRenderTarget(old);
   [write,read]=[read,write];valid=true;
   params.field.value=read.textures[0];params.simulated.value=true
 }
}
function organism(root,model,kind,renderer,camera,maps){
 const pivot=group(root),skin=sculpture(pivot,model);
 const positions=[],normals=[],tints=[],seeds=[],ao=[],paths=[];
 const trail={value:0},drain={value:0};
 let previousAngle=0,previousTime=-1;
 const phase={value:1},scatter={value:0},params={...maps,phase,scatter,drain,clock,touch,ratio,viewportHeight,wake,stroke,trail,kind:{value:kind}};
 // Stratify candidates by triangle area, then remove near duplicates
 // in neighbouring grid cells so that visible beads keep similar spacing.
 const total=kind?131000:103000;
 const cell=.0245,occupied=new Map();
 function accept(x,y,z){
   const i=floor(x/cell),j=floor(y/cell),k=floor(z/cell);
   const key=i+j*512+k*262144;
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++){
     const h=occupied.get(key+a+b*512+c*262144);
     if(h===undefined)continue;
     const dx=x-positions[h],dy=y-positions[h+1],dz=z-positions[h+2];
     if(dx*dx+dy*dy+dz*dz<cell*cell)return false
   }
   occupied.set(key,positions.length);
   return true
 }
 const triangles=[];let area=0;
 const a=V(),b=V(),c=V();
 for(const obj of skin.children){
   const g=obj.geometry,pos=g.attributes.position,ids=g.index.array;
   const tint=C(palette[obj.name]),m=obj.material;
   const old=m.onBeforeCompile.bind(m);
   m.onBeforeCompile=program=>{
     old(program);Object.assign(program.uniforms,params);
     program.vertexShader=muscles+"\n"+program.vertexShader.replace('#include <begin_vertex>','vec3 transformed=form(position);');
     program.fragmentShader='uniform float phase,scatter;\n'+program.fragmentShader.replace('#include <alphatest_fragment>',`
       float seed=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
       if(seed<phase*.995+scatter) discard;
     `)
   };
   m.customProgramCacheKey=()=>kind+'-morph-'+obj.name;
   for(let i=0;i<ids.length;i+=3){
     a.fromBufferAttribute(pos,ids[i]);b.fromBufferAttribute(pos,ids[i+1]);c.fromBufferAttribute(pos,ids[i+2]);
     area+=b.sub(a).cross(c.sub(a)).length()*(lights.includes(obj.name)?1.62:1);
     triangles.push([area,g,i,tint,lights.includes(obj.name)])
   }
 }
 let j=0;
 for(let i=0;i<total;i++){
   const x=(i+rnd())/total*area;
   while(triangles[j][0]<x)j++;
   const [,g,k,color,bright]=triangles[j],ids=g.index.array;
   const u=sqrt(rnd()),v=rnd();
   const vertex=g.attributes.position;
   a.fromBufferAttribute(vertex,ids[k]).multiplyScalar(1-u);
   a.addScaledVector(b.fromBufferAttribute(vertex,ids[k+1]),u*(1-v)).addScaledVector(c.fromBufferAttribute(vertex,ids[k+2]),u*v);
   if(!bright&&!accept(a.x,a.y,a.z))continue;
   positions.push(a.x,a.y,a.z);
   const attr=g.attributes.normal;
   a.fromBufferAttribute(attr,ids[k]).multiplyScalar(1-u);
   a.addScaledVector(b.fromBufferAttribute(attr,ids[k+1]),u*(1-v)).addScaledVector(c.fromBufferAttribute(attr,ids[k+2]),u*v);
   a.normalize();
   normals.push(a.x,a.y,a.z)
   paths.push(...pathFor(g,ids,k,u,v));
   const occ=g.attributes.visibility;
   ao.push(occ.getX(ids[k])*(1-u)+occ.getX(ids[k+1])*u*(1-v)+occ.getX(ids[k+2])*u*v);
   tints.push(color.r,color.g,color.b,bright?1:0);
   seeds.push(rnd(),rnd(),rnd())
 }
 const geo=new T.BufferGeometry();
 for(const [id,arr,n] of [['position',positions,3],['normal',normals,3],['tint',tints,4],['seed',seeds,3]])geo.setAttribute(id,new T.Float32BufferAttribute(arr,n));
 geo.setAttribute('path',new T.Float32BufferAttribute(paths,4));
 geo.setAttribute('ambient',new T.Float32BufferAttribute(ao,1));
 const solve=beadSolver(renderer,geo,params,pivot,camera);
 const points=put(pivot,new T.Points(geo,new T.ShaderMaterial({
   uniforms:params,depthWrite:true,depthTest:true,
   vertexShader:muscles+advection+`
    uniform vec3 touch,wake;
    ${fluidField}
    uniform float ratio,viewportHeight,phase,scatter,trail,drain;
    attribute vec4 tint;
    attribute vec3 seed;
    attribute float ambient;attribute vec4 path;
    uniform sampler2D field;
    uniform bool simulated;
    varying vec3 albedo;
    varying vec3 geometry;
    varying float flare;
    // Smooth divergence-free travelling currents projected into the local
    // tangent plane. Neighbours ride the same wave, fine features flex less.
    vec3 current(vec3 p,float t){
      vec3 a=p.yzx*vec3(3.6,4.3,3.1)+t*vec3(-1.98,1.35,.96);
      vec3 b=p.zxy*vec3(2.8,4.4,3.6)+t*vec3(.91,-1.34,1.53);
      return .67*sin(a+b)+.46*cos(b-a);
    }
    void main(){
      vec3 n=normal*inversesqrt(max(dot(normal,normal),.000001));
      float occlusion=ambient;
      if(simulated&&path.y>1.){
        vec4 sampleN=follow(shellN,path);
        n=sampleN.xyz;occlusion=sampleN.w;
      }
      float local=clock+seed.z*.087;
      vec3 stream=current(position,local);
      float pulse=sin(5.4*position.y+2.3*stream.x+position.x*1.8-3.1*local);
      float face=(1.-kind)*smoothstep(.51,.84,position.y)*(1.-smoothstep(1.2,1.67,position.y));
      float flex=(1.-.63*face)*(1.-.44*tint.a);
      vec3 tangent=cross(n,stream);
      float foam=pow(seed.y,18.);
      float lift=pow(.5+.5*sin(2.8*position.y-2.09*local+seed.x*6.28),3.)*foam;
      vec3 p=position+flex*(tangent*(.057+.038*lift)+n*(.013*pulse+.107*lift+.009*seed.y));
      // A longer wave sweeps a band of beads from the feet to the crown.
      float crest=2.87*position.y-2.58*clock+1.46*position.x+.69*stream.x;
      p+=flex*(.036*sin(crest)*n+.056*cos(crest)*cross(n,vec3(.24,.85,.17)));
      p=form(p);
      float drag=trail*(.33+.47*seed.y+.24*sin(p.y*3.7-clock));
      if(simulated){
        vec4 state=texelFetch(field,ivec2(gl_VertexID%256,gl_VertexID/256),0);
        p=state.xyz;lift=state.w;drag=0.;
      }
      if(kind<.5&&tint.a>.5&&position.z>.45)p.z+=.049;
      float stage=clamp(scatter*1.34-.145*(1.-position.y*.33)-.12*seed.y,0.,1.);
      float k=stage*(.63+seed.z*.51);
      float spin=k*(5.6+.9*position.y)-drag;
      mat2 turn=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));
      p.xz=turn*p.xz;
      p+=k*(stream*1.87+vec3(seed.xy-.5,seed.z-.5)*(.71+3.12*k));
      p.y+=k*2.74;
      float river=smoothstep(.04,.61,drain);
      if(drain>0.){
        // Three phase-offset filaments feed a shrinking vortex above the iris.
        float strand=floor(seed.y*3.);
        float along=fract(seed.x+.23*clock);
        float q=.5-.5*cos(along*6.283185);
        float swirl=clock*1.58+q*4.21+strand*2.09439+drain*2.85;
        float width=mix(.079,.287,q);
        float span=(.19+q*2.78)*(1.-.92*smoothstep(.53,.97,drain));
        vec3 funnel=vec3(span*cos(swirl),1.49*q-.86-1.36*drain,span*sin(swirl));
        funnel+=width*(1.+seed.z)*stream+.09*normal;
        p=mix(p,funnel,river);
      }
      n.xz=turn*n.xz;
      vec4 v=modelViewMatrix*vec4(p,1.);
      vec4 clip=projectionMatrix*v;
      vec2 ndc=clip.xy/max(.01,clip.w);
      // A smooth wake follows the cursor. Distance is aspect-correct.
      vec2 offset=(ndc-wake.xy)*vec2(ratio,1.);
      vec4 flow=fluid(offset,seed.y,v.z);
      float eddy=flow.w;
      v.xyz+=flow.xyz*(.89+.54*foam)*(1.-.45*tint.a);
      vec2 ray=(ndc-touch.xy)*vec2(ratio,1.);
      float radius=length(ray);
      float age=clock-touch.z;
      float u=radius-age*1.13;
      float wave=exp(-u*u*44.)*(1.-smoothstep(.27,1.42,age));
      float tail=exp(-pow(abs(u+.24)*4.,2.))*(1.-smoothstep(.34,1.65,age));
      vec2 dir=ray/max(radius,.012);
      v.xy+=(dir*(.27*wave-.128*tail)+vec2(-dir.y,dir.x)*.15*wave)*(.74+seed.z*.51);
      v.z+=wave*(.18+.38*seed.y)-tail*.113;
      if(simulated)v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      float size=mix(.015,.0255,smoothstep(.01,.98,seed.x));
      size*=(1.-.28*tint.a)*(1.-.22*foam)*(1.+.08*pulse);
      size*=smoothstep(.01,.72,phase)*(1.-smoothstep(.04,.99,scatter)*.74);
      size*=1.+.43*river;
      float px=projectionMatrix[1][1]*viewportHeight*size/max(.001,-v.z);
      float diameter=clamp(px,1.42,23.);
      gl_PointSize=diameter;
      geometry=vec3(-v.z,size,diameter);
      vec3 N=normalize(normalMatrix*n+vec3(0.,0.,.00001));
      vec3 key=normalize(vec3(.54,.88,.37));
      float broad=smoothstep(-.63,.98,dot(N,key));
      float rim=pow(1.-abs(N.z),2.);
      vec3 pearl=mix(vec3(.98,.756,.54),vec3(.51,.89,.82),kind);
      vec3 shade=mix(vec3(.113,.064,.049),vec3(.023,.075,.104),kind);
      float tone=dot(tint.rgb,vec3(.25,.6,.15));
      vec3 body=mix(shade,pearl,broad)*(.66+.55*tone+.08*seed.y);
      vec3 cool=mix(vec3(.28,.414,.55),vec3(.22,.43,.66),kind);
      body+=rim*cool*(.22+.17*broad)+pearl*lift*.223;
      // The mantle lights up along the radial vessels. The carapace's
      // darker grooves follow its rib cage and the curve of the head.
      float edge=.5+.5*cos(atan(position.x,position.z)*14.+position.y*1.28);
      float ribs=.5+.5*sin(position.y*47.-abs(position.x)*12.);
      body*=mix(.81+.19*ribs,.69+.31*edge,kind);
      body+=kind*pow(edge,9.)*vec3(.017,.13,.12)*(.6+.4*pulse);
      body*=mix(.255,1.12,occlusion);
      body*=.94+.056*sin(position.y*3.3+position.x*1.3-2.6*clock);
      vec3 hot=mix(vec3(1.,.21,.043),vec3(.082,.79,.68),kind);
      albedo=mix(body,hot*(.74+.14*pulse)+.2*tint.rgb,tint.a);
      albedo+=wave*hot*.285+tail*hot*.067+eddy*(.147*hot+.11*pearl);
      albedo=mix(albedo,vec3(1.,.49,.16)+vec3(.26,.49,.74)*seed.z,river);
      flare=tint.a*.37+wave*.14+.71*river+.094*eddy;
      if(scatter>.78&&seed.z<smoothstep(.78,1.,scatter))gl_Position.w=-1.;
    }`,
    fragmentShader:`
      uniform mat4 projectionMatrix;
      varying vec3 albedo,geometry;
      varying float flare;
      void main(){
        // Intersect an orthographic viewing ray with each small sphere.
        // Write the curved depth so the nearest bead occludes its neighbours.
        vec2 xy=gl_PointCoord*vec2(2.,-2.)+vec2(-1.,1.);
        float rr=dot(xy,xy);
        if(rr>1.)discard;
        vec3 n=vec3(xy,sqrt(1.-rr));
        float z=geometry.x-n.z*geometry.y;
        gl_FragDepth=.5+.5*(-projectionMatrix[2][2]+projectionMatrix[3][2]/z);
        vec3 key=normalize(vec3(.52,.78,.54));
        float light=max(0.,dot(n,key));
        float fill=max(0.,dot(n,vec3(-.77,.43,.26)));
        float spec=pow(max(0.,dot(n,normalize(key+vec3(0.,0.,1.)))),21.);
        float contact=smoothstep(.02,.84,n.z);
        float fine=smoothstep(1.6,5.4,geometry.z);
        vec3 color=albedo*mix(.67,(.29+.66*light+.17*fill+flare)*(.42+.58*contact),fine);
        float sky=pow(max(0.,dot(n,normalize(vec3(-.61,.23,.77)))),32.);
        float fresnel=pow(1.-n.z,3.);
        color+=fine*(spec*(vec3(.23,.202,.157)+albedo*.26)+sky*vec3(.062,.136,.17)+fresnel*albedo*.26);
        gl_FragColor=vec4(color,1.);
      }`
 })));
 points.frustumCulled=false;
 return (visible,t,angle,amount,loose=0,unwind=0)=>{
   pivot.visible=visible;
   if(!visible){previousTime=-1;trail.value=0;return}
   const dt=t-previousTime;
   if(previousTime>=0&&dt>0&&dt<.15){
     trail.value=max(-.43,min(.43,trail.value*exp(-dt*6.4)+angle-previousAngle))
   }else trail.value=0;
   previousAngle=angle;previousTime=t;
   pivot.rotation.y=angle+.65*sin(t*.72);
   pivot.rotation.z=.039*cos(t*.73);pivot.rotation.x=.081*sin(t*.92);
   pivot.position.y=.093*sin(t*1.45);
   drain.value=unwind;scatter.value=loose;phase.value=amount;skin.visible=amount<.995&&loose<1;points.visible=amount>.01;solve(dt,points.visible)
 }
}
function vault(scene,models,renderer,camera){
 const root=group(scene),lab=group(root),well=group(root);
 const air=mesh(root,new T.SphereGeometry(98,36,24),new T.ShaderMaterial({
  uniforms:{clock,grain:{value:noiseMap},ice:{value:0}},depthWrite:false,side:T.BackSide,
  vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:noiseGL+`
   uniform float clock,ice;varying vec3 dir;
   void main(){
    vec3 d=normalize(dir);vec2 uv=d.xy;float a=atan(d.x,-d.z);
    float mist=fb(uv*4.+clock*.025),shafts=fb(vec2(a*29.+clock*.18,d.y*2.));
    float h=exp(-2.8*length(vec2(uv.x*.72,uv.y-.29)));
    vec3 col=mix(vec3(.235,.082,.034),vec3(.025,.15,.159),ice);
    vec3 fog=vec3(.009,.006,.009)+col*(.13+mist*mist*2.)*(.22+h*2.+shafts*shafts*smoothstep(-.15,.77,d.y));
    gl_FragColor=vec4(fog,1.);
   }`
 }));
 air.renderOrder=-10;
 const warm=put(root,new T.PointLight(0xff853b,94,18),2,4,-1.8);
 const fill=put(root,new T.DirectionalLight(0xffce9d,2.3),-6,6,4);
 put(root,new T.HemisphereLight(0xffe2b8,0x774244,.66));
 const dust=particles(root,3800,19);
 const maps=shellMaps(models);
 const first=organism(lab,models.vesper,0,renderer,camera,maps),second=organism(root,models.nemora,1,renderer,camera,maps);
 const stage=sculpture(lab,models.podium);
 stage.position.set(...models.podium.loc);
 const wall=sculpture(lab,models.hangar);wall.scale.set(1.28,1.14,1.28);
 const floor=mesh(lab,new T.CylinderGeometry(13,13,.14,112),lit(0x332f2e,{roughness:.37}),0,-3.11,0);
 const pad=halo(lab,0,-2.55,0,5.2,0xff762d,.54);
 const head=sculpture(lab,models.scanner);
 halo(head,0,-.09,0,6.4,0xff994a,.66);
 const ambient=group(lab);
 for(let j=0;j<14;j++){
   const a=(j+.5)*tau/14;
   const h=halo(ambient,11.18*sin(a),1.07,11.18*cos(a),4.63,0xff8747,.39);
   h.scale.set(1.89,8,1)
 }
 const beam=mesh(lab,new T.CylinderGeometry(1.46,2.28,5.51,64,1,true),new T.ShaderMaterial({
   uniforms:{clock,grain:{value:noiseMap}},side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:noiseGL+`
    varying vec2 q;uniform float clock;
    void main(){
      float shaft=fb(vec2(132.*q.x+clock*.34,q.y*1.77-clock*.36));
      float sweep=exp(-abs(q.y-.5-.47*sin(clock*.98))*143.);
      float scan=.07*pow(.5+.5*cos(6.283185*q.x*92.),12.);
      float alpha=(shaft*shaft+.062+scan)*(.195+.87*pow(q.y,4.))+.089*sweep;
      gl_FragColor=vec4(1.,.586,.29,alpha*.236);
    }`
 }),0,.092,0);
 const plateShadow=mesh(lab,new T.PlaneGeometry(4.85,4.85),ink(0x0a0505,{transparent:true,map:soft,opacity:.86,depthWrite:false}),0,-2.657,0);
 plateShadow.rotation.x=-PI/2;
 const labMist=haze(lab,0,-2.02,-2.29,16,1.9,.32);
 const gates=[];
 for(let i=0;i<6;i++){
   const gate=sculpture(well,models.gate);
   sculpture(gate,models.mechanism);
   const iris=sculpture(gate,models.iris);iris.position.z=-.43;
   for(let k=0;k<6;k++)halo(gate,2.83*cos(k*tau/6),2.83*sin(k*tau/6),.423,2.86,0xff894a,.47);
   gates.push({gate,iris})
 }
 const portal=halo(well,0,0,-42,15,0xff8d54,.84);
 const tunnelDust=particles(well,4900,17);
 const cave=group(root),basalt=sculpture(cave,models.cavern);
 const nebula=haze(cave,0,-2.84,-3,22,7,.42,true);
 const blooms=[];
 // Distant translucent organisms inhabit the same cavern.
 for(let j=0;j<9;j++){
   const body=group(cave);
   const size=.11+.12*rnd();
   body.scale.setScalar(size);
   const h=halo(body,0,.12,0,7.6,0x45ffdb,.28);
   for(const {g,mat} of models.nemora.parts){
     if(mat==='black'||mat==='bone')continue;
     mesh(body,g,ink(mat==='jade'?0x5ce5cb:0x317e82,{fog:true,transparent:true,opacity:mat==='jade'?.41:.19,depthWrite:false,side:T.DoubleSide}))
   }
   const x=(j%2?1:-1)*(3.28+(j%4)*1.18);
   blooms.push([body,x,-1.94+rnd()*5.49,-6.88+rnd()*4.05,h])
 }
 const strata=[];
 for(let i=0;i<17;i++){
   const a=i*tau/17;
   const h=halo(cave,7.4*sin(a),-1.96+.88*sin(a*3),7.4*cos(a),4.54,0x37f7d2,.37);
   strata.push(h)
 }
 const crystalPass=new T.WebGLRenderTarget(1,1);
 const glass=group(root);
 const rock=models.shard.parts[0].g;
 const amber=new T.ShaderMaterial({
   uniforms:{clock,grain:{value:noiseMap},picture:{value:crystalPass.texture},dims:{value:new T.Vector2()}},
   side:T.FrontSide,transparent:true,depthWrite:true,
   vertexShader:`varying vec3 v,l;void main(){l=position;vec4 p=modelViewMatrix*vec4(position,1.);v=p.xyz;gl_Position=projectionMatrix*p;}`,
   fragmentShader:noiseGL+`
   uniform sampler2D picture;uniform vec2 dims;
   varying vec3 v,l;
   void main(){
    vec3 n=normalize(cross(dFdx(v),dFdy(v))),eye=normalize(-v);
    vec2 q=l.xy+l.z*vec2(.35,.61);
    float vein=fb(q*5.8),rough=fb(q*42.);
    float cut=1.-smoothstep(.0,.009,abs(fb(q*3.+vein*.32)-.47));
    n=normalize(n+vec3(vein-.5,rough-.5,0.)*.19);
    vec3 r=reflect(-eye,n);
    float edge=pow(1.-abs(dot(n,eye)),2.1);
    vec2 uv=gl_FragCoord.xy/dims;
    vec2 bend=(refract(-eye,n,.706)+eye).xy*(.082+.047*vein);
    vec3 through=vec3(texture2D(picture,uv+bend*.89).r,texture2D(picture,uv+bend).g,texture2D(picture,uv+bend*1.12).b);
    float shine=pow(max(0.,dot(r,normalize(vec3(.4,.87,.18)))),14.);
    float stripe=pow(max(0.,dot(r,normalize(vec3(-.68,.21,.51)))),9.);
    vec3 reflection=vec3(.159,.61,.69)*(.27+edge)+vec3(.58,.96,.99)*shine+stripe*vec3(.19,.42,.51);
    vec3 tint=through*vec3(.72,.92,.94)+vec3(.004,.038,.055);
    tint=mix(tint,reflection,clamp(.129+edge+.23*cut+.09*rough,0.,1.));
    float mineral=pow(1.-smoothstep(.0,.036,abs(fb(q*5.+vein*.22)-.43)),2.);
    tint+=.56*shine+.06*stripe+cut*.105+vec3(.43,.83,.85)*mineral*edge*.33;
    gl_FragColor=vec4(tint,.97);
   }`
 });
 const gem=mesh(glass,models.prism.parts[0].g,amber);
 const inclusion=sculpture(glass,models.inclusions);
 for(const piece of inclusion.children){
   piece.material.color.setHex(piece.name==='stone'?0x709498:0xb48e6b);
   piece.material.emissive.setHex(0x062a29)
 }
 const shards=[];
 for(let i=0;i<48;i++){
   const o=mesh(glass,rock,amber);shards.push([o,V(rnd()-.5,rnd()-.5,rnd()-.5).normalize(),rnd()])
 }
 const fog=new T.FogExp2(0x432628,.058);
 return {root,refract(cam){
   if(!glass.visible)return;
   const dims=amber.uniforms.dims.value;
   renderer.getDrawingBufferSize(dims);
   crystalPass.setSize(dims.x,dims.y);
   glass.visible=false;
   const old=renderer.getRenderTarget();
   renderer.setRenderTarget(crystalPass);renderer.render(scene,cam);renderer.setRenderTarget(old);
   glass.visible=true
 },update(cam,s,t,rotation,pitch,mobile,scan){
   const arrive=smooth(.86,1.26,s),over=smooth(1.63,2.33,s),travel=smooth(2.25,3.68,s),deep=smooth(3.1,3.81,s);
   const close=smooth(3.20,3.94,s),open=smooth(4.02,4.87,s);
   const track=smooth(1.04,1.61,s)*(1.-over);
   const distance=(mobile?10.68:10.59)-track*.87-open*.48;
   const angle=over*1.558+.023+pitch*.16*(1-over);
   const r=distance+over*5.32+(1-arrive)*5.2;
   const toTunnel=smooth(2.27,2.87,s);
   if(s<=2.33){
     cam.position.set(.43*(1-over),r*sin(angle)-1.96*(1-arrive),r*cos(angle));
     cam.lookAt(0,(1-arrive)*-4.83,0)
   }else{
     const a=(1-toTunnel)*1.57;
     cam.position.set(0,r*sin(a),mix(r,distance,toTunnel)*cos(a));
     cam.lookAt(0,0,0)
   }
   scene.fog=fog;air.position.copy(cam.position);
   fog.color.set(0x533331).lerp(C(0x124452),deep);fog.density=.065+.022*deep;
   cave.visible=s>3.21;
   if(cave.visible){
     cave.position.y=-13.7*(1-deep);basalt.rotation.y=.11*sin(t*.17);
     blooms.forEach(([o,x,y,z,h],j)=>{
       o.position.set(x+.62*sin(t*.29+j*2.),y+.52*sin(t*.5+j),z+.7*cos(j+t*.16));
       o.rotation.set(.17*cos(t*.41+j),j+t*.27,.22*sin(t*.68+j));
       h.material.opacity=.31+.13*sin(t*1.83+j*2.)
     });
     strata.forEach((h,i)=>h.material.opacity=.32+.25*cos(i+t*.98))
   }
   warm.color.set(0xff853b).lerp(C(0x5affda),deep);
   fill.color.set(0xffce9d).lerp(C(0xaffff1),deep);
   air.material.uniforms.ice.value=deep;
   lab.visible=s<2.53;
   labMist.visible=s<1.86;lab.scale.setScalar(1-smooth(2.31,2.53,s)*.995);
   first(s<2.51,t,rotation+smooth(1.38,2.42,s)*tau+(1-arrive)*-1.75,scan?.001:1,1-arrive+smooth(1.98,2.42,s),smooth(1.94,2.36,s));
   head.visible=s<1.94;head.position.y=2.93+smooth(1.63,1.95,s)*9.;
   head.rotation.y=-t*.18;
   stage.rotation.y=t*.049+over*.8;wall.rotation.y=.026*sin(t*.21);
   plateShadow.material.opacity=.91-.15*sin(t*1.45);
   beam.material.opacity=1-over;
   beam.visible=s<1.87;beam.rotation.y=t*.058;
   ambient.rotation.y=.03*sin(t*.14);
   pad.position.y=-2.53;
   pad.material.opacity=.19+over*.79;
   pad.scale.setScalar(4.12+over*4.1);
   if(over>.2)fog.density*=1.-(.37*over*(1-deep));
   well.visible=s>2.13&&s<3.68;
   well.quaternion.copy(cam.quaternion);
   well.rotation.z+=t*.09+travel*2.87;
   well.position.copy(cam.position);
   portal.material.opacity=(.52+.19*sin(t*2.36))*smooth(2.2,2.59,s);
   portal.material.color.set(0xff813b).lerp(C(0x40f4ed),deep);
   tunnelDust.position.z=-8.6;tunnelDust.position.y=.27*sin(t);tunnelDust.rotation.z=travel*1.7;
   gates.forEach(({gate:g,iris},i)=>{
     const z=-20-i*4.61+(travel<.71?travel*37:26.27+(travel-.71)*64);
     iris.rotation.z=(i%2?1:-1)*t*.28+travel*4.;
     iris.scale.setScalar(1.+.35*smooth(-12,-4,z)+.037*sin(t+i));
     g.position.z=z;g.rotation.z=i*.49+t*(i%2?-.17:.13);
     g.rotation.x=sin(i*1.4+travel*4.)*.32;
     g.rotation.y=cos(i*1.81+t*.34)*.38+rotation*.32;
     g.scale.setScalar((1.32-.122*i)*smooth(2.13,2.43,s));
     g.visible=z<.8
   });
   glass.visible=s>3.22&&s<4.96;
   glass.position.y=(1-close)*4.66;
   glass.rotation.set(.21*sin(t*.34),rotation+t*.21+open*1.52,.16);
   gem.scale.set(1.94,2.51,2.11).multiplyScalar((1-smooth(4.015,4.56,s))*smooth(3.22,3.54,s));
   inclusion.scale.copy(gem.scale);
   gem.visible=inclusion.visible=s<4.555;
   shards.forEach(([o,d,k],j)=>{
     o.position.copy(d).multiplyScalar(1.94+.17*sin(t+j)+k*.51+open*(2.9+3.6*k));
     o.rotation.set(k*8,t*k,open*3);o.scale.setScalar((.042+k*.19)*(1-open)*smooth(3.22,3.61,s))
   });
   second(s>3.28,t,rotation-.42+.51*sin(t*.37),scan?.001:mix(.58,1,open),1-close+.004*(1-open));
   dust.rotation.y=t*.018
 }}
}
