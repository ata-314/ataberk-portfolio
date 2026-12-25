// Polar observatory. Everything, including the sky, is drawn locally.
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
function climate(scene){
  const vars={grain:{value:noiseMap},clock:{value:0},night:{value:0}};
  const dome=mesh(scene,new T.SphereGeometry(146,40,20),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,fog:false,uniforms:vars,
    vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:noiseGL+`
    varying vec3 dir;uniform float clock,night;
    void main(){
      vec3 d=normalize(dir);
      float a=max(.02,d.y+.18);
      vec2 uv=d.xz/(a+.12)*1.5;
      float mist=fb(uv+clock*.011);
      float sun=pow(max(dot(d,normalize(vec3(.72,.32,-.76))),0.),16.);
      vec3 day=mix(vec3(.84,.90,.96),vec3(.29,.55,.76),smoothstep(.0,.74,a-.13*mist));
      day=mix(day,vec3(.98,.99,1.),.78*smoothstep(.4,.83,mist))+sun*vec3(.46,.34,.26);
      vec3 col=day;
      if(night>.01){
        vec3 dark=mix(vec3(.21,.43,.57),vec3(.016,.043,.138),smoothstep(.0,.59,a));
        float x=atan(d.x,-d.z),y=d.y;
        for(int i=0;i<3;i++){
          float f=float(i);float u=x*4.+clock*.13+f*2.6;
          float h=y-.13-.075*f-.10*sin(u)-.035*sin(u*3.+clock*.27);
          float curtain=smoothstep(-.04,.02,h)*exp(-max(h,0.)*8.);
          float streak=noise(vec2(x*230.+f*13.,clock*.23))*.34+noise(vec2(x*48.,f*30.+clock*.2))*.58;
          dark+=mix(vec3(.06,.99,.75),vec3(.44,.17,.76),smoothstep(.0,.17,h+f*.03))*curtain*(.33+streak)*.7;
        }
        vec2 star=vec2(x,y)*155.;
        dark+=smoothstep(.965,1.,noise(floor(star)))*(1.-smoothstep(.025,.21,length(fract(star)-.5)));
        col=mix(col,dark,night);
      }
      gl_FragColor=vec4(col,1.);
    }`
  }));
  dome.renderOrder=-100;
  return (cam,t,n)=>{dome.position.copy(cam.position);vars.clock.value=t;vars.night.value=n}
}
// Glacial relief from warped ridged noise, with a flat apron at the entrance.
const field=Float32Array.from({length:65536},rnd);
function noise(x,z){
  const i=floor(x),j=floor(z),u=smooth(0,1,x-i),v=smooth(0,1,z-j);
  const k=(i&255)+(j&255)*256;
  return mix(mix(field[k],field[(k+1)&65535],u),mix(field[(k+256)&65535],field[(k+257)&65535],u),v)
}
function height(x,z){
  const d=Math.hypot(x,z),far=smooth(6,33,d);
  let a=x*.057+noise(x*.09,z*.06)*.36,b=z*.06,n=0,w=1;
  for(let i=0;i<7;i++){n+=w*(.51-abs(noise(a,b)-.5));w*=.49;[a,b]=[a*1.7+b*1.17,b*1.7-a*1.17]}
  return (n-.5)*(.2+far*14.5)+far*1.45+smooth(3.2,8,d)*(.56*sin(.7*x+.4*z)+.31*cos(z)-.38+1.1*(n-.53))-.016
}
function mountains(scene){
  const n=innerWidth<700?214:344,g=new T.PlaneGeometry(2,2,n,n),pos=g.attributes.position;
  const axis=k=>k*(10+73*k*k);
  for(let i=0;i<pos.count;i++){
    const x=axis(pos.getX(i)),z=-axis(pos.getY(i));
    pos.setXYZ(i,x,height(x,z),z)
  }
  g.computeVertexNormals();
  const mat=new T.ShaderMaterial({
    uniforms:{night:{value:0},grain:{value:noiseMap}},
    vertexShader:`varying vec3 v,n;void main(){v=position;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}`,
    fragmentShader:noiseGL+`
    varying vec3 v,n;uniform float night;
    void main(){
      float dist=distance(v,cameraPosition);
      vec2 p=v.xz+v.y*vec2(.37,.71);
      float grit=fb(p*2.4);
      float drift=fb(v.xz*vec2(3.,10.)+grit);
      vec3 N=normalize(n+vec3(drift-.5,0.,grit-.5)*.44);
      float ice=smoothstep(.32,.65,N.y+.47*(grit-.5));
      float lit=clamp(dot(N,normalize(vec3(.92,.54,-.3))),0.,1.);
      vec3 snow=mix(vec3(.38,.50,.64),vec3(1.10,1.16,1.23),lit);
      vec3 col=mix(vec3(.23,.35,.48)*(.64+.65*lit),snow,ice);
      col+= .235*(grit+drift-1.)+.045*(texture2D(grain,p*.137).r-.5);
      float radial=length(v.xz);
      float shade=1.-smoothstep(2.7,4.65,radial);
      float shadowA=1.-smoothstep(2.48,3.33,length(vec2((v.x+2.4)*.61,v.z-.68)));
      float gate=1.-smoothstep(.9,1.66,length(vec2(v.x,v.z-3.48)));
      col*=1.-.43*max(gate,shade)-.21*shadowA;
      col+=vec3(.05,.53,.8)*exp(-length(vec2(v.x,v.z-4.12))*2.3);
      float fog=1.-exp(-.033*max(0.,dist-14.));
      col=mix(col,vec3(.80,.873,.936),fog);
      col=mix(col,col*vec3(.18,.38,.55)+lit*vec3(.1,.16,.19),night);
      gl_FragColor=vec4(col,1.);
    }`
  });
  const land=mesh(scene,g,mat);
  return n=>{mat.uniforms.night.value=n;land.position.y=-6*n}
}
function observatory(scene,accent){
  const base=group(scene),shell=group(base),rows=[],steel=lit(0x23405b),metal=lit(0x8aa5b7),light=ink(0xdbffff);
  function glacier(tint){
    return new T.ShaderMaterial({
      uniforms:{grain:{value:noiseMap},tint:{value:tint}},
      vertexShader:`varying vec3 P,N;varying vec2 U;void main(){
        P=(modelMatrix*vec4(position,1.)).xyz;
        N=mat3(modelMatrix)*normal;U=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }`,
      fragmentShader:noiseGL+`
      varying vec3 P,N;varying vec2 U;uniform float tint;
      void main(){
        vec3 eye=normalize(cameraPosition-P),n=normalize(N);
        vec2 q=vec2(P.x*.8+P.z*.72,P.y+.23*P.x-.12*P.z);
        float l=fb(q*5.1),r=fb(q*25.+l*2.);
        float k=texture2D(grain,q*.49).r;
        vec3 grainN=normalize(n+.21*vec3(l-.5,r-.5,k-.5));
        float sun=dot(grainN,normalize(vec3(.83,.65,-.42)));
        float shine=pow(1.-max(0.,dot(eye,grainN)),3.);
        float seam=min(min(U.x,U.y),min(1.-U.x,1.-U.y));
        float edge=exp(-seam*21.);
        float frost=smoothstep(.18,.89,.7*r+.34*l+.4*k-.17);
        vec3 base=mix(vec3(.23,.36,.50),vec3(.88,.947,.99),smoothstep(-.47,.84,sun));
        base*=tint*(.83+.12*n.y+.21*l)*(.74+.26*smoothstep(.0,.75,P.y));
        base+=frost*.137+.12*(r-.4)+.08*(k-.45);
        base+=vec3(.57,.9,1.)*(.53*shine+edge*.35+.19*smoothstep(2.2,4.1,P.y)*(.6+frost));
        gl_FragColor=vec4(base,1.);
      }`
    })
  }
  const frost=glacier(1),blue=glacier(.89);
  const core=ink(0xe5ffff);
  const rad=2.95,foot=.66;
  // Bend rounded brick edges onto each latitude, preserving the air gaps.
  const bands=[[0,.68,22],[.68,1.36,22],[1.36,2.03,20],[2.03,2.62,18],[2.62,3.13,14],[3.13,3.49,10],[3.49,3.66,6]];
  const radius=y=>sqrt(max(.09,rad*rad-pow(max(y-foot,0),2)));
  for(const [row,[lo,hi,count]] of bands.entries()){
    const span=tau/count,y=(lo+hi)/2,r=radius(y),tilt=Math.asin(clamp((y-foot)/rad));
    const h=(hi-lo)/max(.32,cos(tilt));
    const brick=new Round(span*r-.059,h-.059,.47,2,.059);
    const p=brick.attributes.position;
    for(let i=0;i<p.count;i++){
      const u=p.getX(i)/r,v=p.getY(i)/h,off=p.getZ(i);
      const lat=tilt+v*h/rad;
      const rr=row===0?rad+off:(rad+off)*cos(lat);
      const yy=row===0?y+p.getY(i):foot+(rad+off)*sin(lat);
      p.setXYZ(i,sin(u)*rr,yy-y,cos(u)*rr-r)
    }
    brick.computeVertexNormals();
    for(let i=0;i<count;i++){
      const a=span*(i+(row%2?.5:0)),front=abs(Math.atan2(sin(a),cos(a)));
      if((row<2&&front<.42)||(row===2&&front<.29))continue;
      const obj=mesh(shell,brick,rnd()<.12?blue:frost);
      rows.push({obj,a,y,r,row,phase:rnd()*tau})
    }
  }
  const inner=mesh(shell,new T.SphereGeometry(2.77,64,32,0,tau,0,PI*.5),core,0,foot);
  mesh(shell,new T.CylinderGeometry(2.77,2.77,.66,64),core,0,.33);
  const housing=group(shell,0,.93,3.34);
  // An extruded horseshoe airlock, ribbed on the inside.
  const arch=(r,m,z,depth)=>{
    const shape=new T.Shape();shape.moveTo(-r,-1.1);shape.lineTo(-r,0);
    shape.absarc(0,0,r,PI,0,true);shape.lineTo(r,-1.1);shape.closePath();
    return mesh(housing,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:32}),m,0,0,z)
  };
  arch(1.06,steel,-1.12,1.79);arch(.88,ink(0x102c46),.675,.01);
  for(let j=0;j<5;j++){
    const r=.84-j*.115,m=j===0||j===3?light:metal;
    const pts=[V(-r,-1,.69),V(-r,0,.69)];
    for(let i=1;i<=28;i++)pts.push(V(-r*cos(PI*i/28),r*sin(PI*i/28),.69));
    pts.push(V(r,-1,.69));
    curve(housing,m,pts,j===0?.035:.013)
  }
  const archBlock=new Round(.475,.53,1.85,2,.048);
  for(let i=0;i<7;i++){
    const a=PI*(i+.5)/7;
    mesh(housing,archBlock,frost,1.123*cos(a),1.123*sin(a),-.11).rotation.z=a;
  }
  for(const sign of [-1,1])for(let i=0;i<2;i++)mesh(housing,new Round(.48,.52,1.86,2,.05),frost,sign*1.12,-.27-i*.55,-.11);
  halo(housing,0,.03,.85,3.2,0x47e9ff,.83);
  halo(housing,0,-.3,.87,1.26,0xe1ffff,.92);
  for(let i=0;i<9;i++)mesh(shell,new T.BoxGeometry(1.42,.05,.23),metal,0,.03,4.17+i*.27);
  for(let i=0;i<17;i++){
    const z=6.7+i*.36,x=sin(z*.48)*.7+(i%2?.15:-.15);
    sphere(base,lit(0x7798ac),x,height(x,z)+.009,z,.074,.016,.138,12).rotation.y=.13
  }
  const flags=[];
  for(const [x,z,h] of [[-3.85,.8,3.76],[3.92,-1.65,2.36],[-1.23,5.33,.8],[1.23,5.33,.8]]){
    const mast=group(base,x,height(x,z),z);
    bar(mast,steel,V(0,-.45,0),V(0,h,0),.043,.022);
    for(let j=0;j<4;j++)bar(mast,j%2?light:accent,V(0,.09+j*.16,0),V(0,.25+j*.16,0),.048);
    sphere(mast,accent,0,h,0,.064);halo(mast,0,h,0,.65,0xff7228);
    if(h>2){
      const flag=mesh(mast,new T.PlaneGeometry(1.02,.32,21,4),accent,-.51,h-.37);
      flags.push(flag);
      for(const d of [-1,1])bar(mast,metal,V(0,h-.75,0),V(d*.84,-.55,.54),.009)
    }
  }
  const crown=group(shell,0,3.65,0);
  bar(crown,steel,V(),V(0,.24,0),.72,.57,48);
  bar(crown,light,V(0,.135,0),V(0,.20,0),.67,.63,48);
  bar(crown,metal,V(),V(0,1.18,0),.036,.015);
  bar(crown,accent,V(0,.36,0),V(0,.57,0),.125,.125);
  halo(crown,0,.46,.13,.78,0xff8134);
  for(const d of [-1,1])bar(crown,steel,V(-.42,.68+d*.09,0),V(.42,.68+d*.09,0),.014);
  for(let i=0;i<10;i++){
    const a=i*tau/10;
    halo(shell,2.41*sin(a),2.72,2.41*cos(a),2.5,0x94eaff,.38);
    halo(shell,1.78*sin(a),3.54,1.78*cos(a),2.62,0xc9f9ff,.38)
  }
  const bloom=halo(shell,0,2.94,1.88,6.9,0x82eaff,.67);
  return (s,t)=>{
    const open=smooth(0,.71,s);
    for(const {obj,a,r,y,row,phase} of rows){
      const k=max(0,row-2)/4,lift=k*(.48+.32*sin(phase+t*.86)),f=open*(.24+k*1.2);
      const angle=a+f*.84,rr=r+.84*lift+f*3;
      obj.position.set(sin(angle)*rr,y+lift*1.14+f*(1.55+sin(phase)),cos(angle)*rr);
      obj.rotation.set((lift+f)*sin(phase)*.64,angle,(lift+f)*cos(phase)*.76,'YXZ')
    }
    inner.scale.y=1-.44*open;
    crown.position.y=4.24+open*3;
    bloom.material.opacity=.53+.14*sin(t*2);
    for(const flag of flags){
      const p=flag.geometry.attributes.position;
      for(let i=0;i<p.count;i++){
        const u=.51-p.getX(i);
        p.setZ(i,.21*u*sin(9*u-4*t+p.getY(i)*3))
      }
      p.needsUpdate=true
    }
  }
}
function snow(scene,n){
  const geo=new T.BufferGeometry(),data=Float32Array.from({length:n*3},()=>rnd()*26-13);
  geo.setAttribute('position',new T.BufferAttribute(data,3));
  const obj=put(scene,new T.Points(geo,new T.ShaderMaterial({
    uniforms:{time:{value:0},speed:{value:1}},transparent:true,depthWrite:false,
    vertexShader:`uniform float time,speed;varying float fade;
    void main(){
      vec3 p=mod(position+vec3(-.67,-.45,.27)*time+13.,26.)-13.;
      p.x+=.4*sin(p.z+time);
      vec4 v=viewMatrix*vec4(p+cameraPosition,1.);
      fade=smoothstep(.3,2.,-v.z)*(1.-smoothstep(6.,13.,-v.z));
      gl_Position=projectionMatrix*v;gl_PointSize=clamp((18.+position.x*1.25)/-v.z,1.,22.);
    }`,
    fragmentShader:`varying float fade;void main(){gl_FragColor=vec4(.91,.98,1.,fade*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));}`
  })));
  obj.frustumCulled=false;
  return t=>obj.material.uniforms.time.value=t
}
