// A smoothed loft through elliptical sections. Body axis is X, dorsal side +Y.
function surface(n,m,vertex){
  const xyz=[],rgb=[],cells=[],g=new T.BufferGeometry();
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
    const [x,y,z,c]=vertex(i/n,j/m);
    xyz.push(x,y,z);rgb.push(c.r,c.g,c.b);
    const a=i*(m+1)+j,b=a+m+1;
    if(i<n&&j<m)cells.push(a,a+1,b,b,a+1,b+1)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setIndex(cells);g.computeVertexNormals();return g
}
function loft(parent,sections,paint,orient=(x,y,z)=>[x,y,z],quality=1,rough=.46){
  const path=new T.CatmullRomCurve3(sections.map(([x,y,ry])=>V(x,y,ry)),false,'catmullrom');
  const widths=new T.CatmullRomCurve3(sections.map(([x,y,ry,rz])=>V(x,rz,0)),false,'catmullrom');
  const geo=surface(48*quality,32*quality,(u,v)=>{
    const p=path.getPoint(u),y=p.y+p.z*cos(tau*v),z=widths.getPoint(u).y*sin(tau*v);
    return [...orient(p.x,y,z),paint(p.x,y,z,cos(tau*v),u)]
  });
  return mesh(parent,geo,lit(0xffffff,{vertexColors:true,side:T.DoubleSide,roughness:rough}))
}
function warp(obj){
  const geo=obj.geometry,pos=geo.attributes.position,src=pos.array.slice();
  return fn=>{
    for(let i=0;i<pos.count;i++){
      const j=i*3;
      fn(pos,i,src[j],src[j+1],src[j+2])
    }
    pos.needsUpdate=true;geo.computeVertexNormals()
  }
}
// Wings have separate primary, secondary and covert tracts. A travelling
// bend through the wrist delays the primaries relative to the shoulder.
function feathers(parent,side,detail){
  const all=[],steel=C(0x597389),pearl=C(0xf4fcff),slate=C(0x2c4458);
  const rows=detail?[[21,1],[18,.68],[14,.38]]:[[12,1]];
  function profile(u){
    return -.52-.54*sin(u*PI)+1.39*pow(u,3)
  }
  for(const [row,[n,length]] of rows.entries())for(let i=0;i<n;i++){
    const u=i/n,outer=smooth(.46,1,u);
    
    const geom=surface(10,6,(v,w)=>{
      const k=2*w-1,q=v*(1-.105*k*k),f=u+(.5+k*.76*sqrt(max(0,1-pow(v,5))))/n;
      const x=profile(f)+q*length*(1.01+.34*sin(PI*u)-.67*u*u)+outer*v*.18;
      const z=.104+2.49*f+outer*q*length*.67;
      const y=.11+.23*sin(f*PI)-.16*f+.085*sin(q*PI)-.12*q+.016*(1-k*k)+row*.032-i*.002;
      const c=pearl.clone().lerp(steel,.18+row*.11+k*k*.32-.18*v);
      if(row===0)c.lerp(slate,outer*(.31+.62*pow(v,3)));
      return [x,y,z*side,c]
    });
    all.push(geom)
  }
  const g=new T.BufferGeometry(),idx=[];
  for(const key of ['position','color']){
    const data=[];
    for(const part of all){
      const offset=data.length/3;
      if(key==='position')for(const i of part.index.array)idx.push(offset+i);
      data.push(...part.attributes[key].array)
    }
    g.setAttribute(key,new T.Float32BufferAttribute(data,3))
  }
  g.setIndex(idx);g.computeVertexNormals();
  const wing=mesh(parent,g,lit(0xffffff,{side:T.DoubleSide,vertexColors:true,roughness:.78}));
  const bend=warp(wing);
  return (phase,power)=>{
    const flap=power*sin(phase)*.58+.1,wrist=power*sin(phase-.87)*.55-.17;
    const a=cos(flap),b=sin(flap),c=cos(wrist),d=sin(wrist);
    bend((p,i,x,y,z)=>{
      const r=abs(z),arm=min(r,1.55),tip=max(0,r-arm);
      p.setXYZ(i,x+.04*b*r,y+arm*b+tip*d,(arm*a+tip*c)*side)
    })
  }
}
function tern(parent,detail=true){
  const root=group(parent),white=C(0xf4faff),cap=C(0x0c1723),back=C(0xaac6d7);
  const black=lit(0x081020,{roughness:.18}),glint=ink(0xffffff);
  loft(root,[[-1.25,.15,.012,.015],[-1.15,.16,.174,.16],[-.93,.17,.251,.241],[-.67,.08,.245,.245],[-.41,.01,.337,.32],[0,0,.31,.29],[.61,.046,.175,.196],[1,.085,.064,.089],[1.14,.09,.02,.02]],
    (x,y,z,h)=>white.clone().lerp(back,smooth(-.45,.19,h)*smooth(-.86,-.49,x)).lerp(cap,smooth(.168,.193,y+.12*(x+.95))*smooth(-.52,-.77,x)),undefined,detail?2:1);
  for(const d of [-1,1]){
    if(detail){
      sphere(root,black,-1.041,.195,.222*d,.05);
      sphere(root,glint,-1.057,.212,.266*d,.012);
      curve(root,black,[V(-1.68,.063,0),V(-1.45,.12,d*.041),V(-1.19,.135,d*.087)],.006)
    }
    loft(root,[[.68,.07,.02,.055],[1,.075,.035,.14],[1.47,.12,.018,.089],[2.09,.17,.002,.003]],
      (x,y,z,h)=>white.clone().lerp(back,.21*(1-h)),(x,y,z)=>[x,y,z+d*((x-.65)*.305+.02)])
  }
  loft(root,[[-1.7,.058,.002,.002],[-1.5,.101,.033,.037],[-1.22,.14,.086,.092],[-1.15,.16,.04,.088]],()=>C(0xf32e0b));
  const wings=[feathers(root,1,detail),feathers(root,-1,detail)];
  return {root,fly(phase,power){for(const flap of wings)flap(phase,power);root.rotation.z=.035*cos(phase);root.position.y=-.087*power*sin(phase)}}
}
function orca(parent){
  const root=group(parent),dark=C(0x081728);
  const body=loft(root,[[-3,.06,.02,.018],[-2.91,.12,.236,.24],[-2.66,.18,.44,.43],[-2.32,.19,.594,.523],[-1.55,.107,.769,.635],[-.66,.04,.824,.65],[.2,.02,.735,.56],[1,.012,.495,.344],[1.9,-.03,.309,.164],[2.75,-.105,.115,.101],[3.03,-.112,.04,.045]],
    ()=>dark,undefined,2,.29);
  // Interpolate local coordinates, then paint the markings per pixel.
  const rest=body.geometry.attributes.position.clone();
  body.geometry.setAttribute('rest',rest);
  body.material.onBeforeCompile=program=>{
    program.vertexShader='attribute vec3 rest; varying vec3 spot;\n'+program.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nspot=rest;');
    program.fragmentShader='varying vec3 spot;\n'+program.fragmentShader.replace('#include <color_fragment>',`
      vec2 p=vec2((spot.x+1.87)/.394,(spot.y-.33-.23*(spot.x+1.87))/.152);
      float mark=(1.-smoothstep(.963,1.03,dot(p,p)));
      float x=spot.x;
      float edge=-.06-.073*smoothstep(-3.,-2.7,x)-.45*smoothstep(-2.75,-1.36,x)
        -.21*exp(-pow(abs((x+.34)*2.),2.))+.46*exp(-pow(abs((x-1.)*1.38),2.));
      float white=max(mark,(1.-smoothstep(edge-.009,edge+.009,spot.y))*(1.-smoothstep(1.33,1.96,x)));
      float saddle=smoothstep(.37,.82,spot.y)*smoothstep(.13,.51,x)*(1.-smoothstep(.51,1.23,x));
      diffuseColor.rgb=mix(mix(vec3(.003,.008,.019),vec3(.104,.15,.21),saddle),vec3(.76,.89,.957),white);
    `)
  };
  const deform=warp(body),tail=group(root,2.69,-.11,0);
  const fin=()=>dark;
  loft(root,[[.48,.06,.53,.179],[.76,0,.392,.112],[1.19,.095,.242,.076],[1.66,.24,.125,.047],[1.97,.39,.02,.01]],fin,(u,v,w)=>[v,u,w]);
  const fins=[];
  for(const d of [-1,1]){
    const paddle=loft(root,[[.28,-1.19,.241,.09],[.62,-1.01,.39,.12],[1.25,-.59,.343,.077],[1.65,-.24,.183,.059],[1.73,-.14,.003,.005]],fin,(u,v,w)=>[v,w-.45-u*.18,d*u]);
    fins.push(paddle);
    loft(tail,[[0,.26,.197,.08],[.37,.31,.323,.076],[.79,.453,.22,.043],[1.21,.76,.006,.003]],fin,(u,v,w)=>[v,w+u*u*.11,d*u]);
    sphere(root,lit(0x030909),-2.316,.129,.526*d,.052);
    sphere(root,ink(0xbbecff),-2.335,.14,.572*d,.011);
    curve(root,lit(0x031224),[V(-2.981,.067,.119*d),V(-2.87,.011,.283*d),V(-2.62,-.041,.427*d),V(-2.34,-.066,.486*d),V(-2.18,-.04,.527*d)],.014)
  }
  return {root,swim(t){
    const wave=x=>.72*pow(clamp((x+.73)/3.65),2)*sin(2*t-x*.81);
    deform((p,i,x,y,z)=>p.setXYZ(i,x,y+wave(x),z));
    tail.position.y=-.11+wave(2.69);
    tail.rotation.z=(wave(2.96)-wave(2.49))*2;
    fins.forEach((f,i)=>f.rotation.x=(i?1:-1)*.105*sin(2*t));
    root.rotation.z=.08*cos(t);root.position.y=.16*sin(t*1.3)
  }}
}
// Barycentric samples stay attached to the animated surfaces during scanning.
function scanner(root){
  const parts=[],dot=new T.PointsMaterial({size:.018,color:0x97edff,transparent:true,opacity:.84,depthWrite:false,blending:T.AdditiveBlending});
  root.traverse(m=>{if(m.isMesh)parts.push(m)});
  const sampled=[];
  for(const m of parts){
    const g=m.geometry,ids=g.index?.array,src=g.attributes.position;
    if(!ids)continue;
    const area=[],a=V(),b=V(),c=V();let total=0;
    for(let i=0;i<ids.length;i+=3){
      a.fromBufferAttribute(src,ids[i]);b.fromBufferAttribute(src,ids[i+1]);c.fromBufferAttribute(src,ids[i+2]);
      total+=b.sub(a).cross(c.sub(a)).length()/2;area.push(total)
    }
    const count=min(22000,Math.ceil(total*1660)),pts=new T.BufferGeometry();
    const dst=new T.BufferAttribute(new Float32Array(count*3),3);pts.setAttribute('position',dst);
    const samples=[];let j=0;
    for(let i=0;i<count;i++){
      const f=(i+rnd())/count*total;
      while(area[j]<f)j++;
      const u=sqrt(rnd()),v=rnd();
      samples.push([ids[j*3],ids[j*3+1],ids[j*3+2],1-u,u*(1-v),u*v])
    }
    const cloud=put(m,new T.Points(pts,dot));cloud.frustumCulled=false;
    sampled.push(enabled=>{
      m.material.visible=!enabled;cloud.visible=enabled;
      if(!enabled)return;
      for(let i=0;i<count;i++){
        const [l,h,k,x,y,z]=samples[i];
        a.fromBufferAttribute(src,l).multiplyScalar(x).addScaledVector(b.fromBufferAttribute(src,h),y).addScaledVector(c.fromBufferAttribute(src,k),z);
        dst.setXYZ(i,a.x,a.y,a.z)
      }
      dst.needsUpdate=true
    })
  }
  return enabled=>sampled.forEach(update=>update(enabled))
}
function crystal(parent){
  const cage=group(parent),g=new T.IcosahedronGeometry(2.14,1);
  const mat=new T.ShaderMaterial({
    uniforms:{grain:{value:noiseMap}},transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`varying vec3 P,N,L;void main(){
      P=(modelMatrix*vec4(position,1.)).xyz;N=mat3(modelMatrix)*normal;L=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,
    fragmentShader:noiseGL+`
    varying vec3 P,N,L;
    void main(){
      vec3 n=normalize(N),eye=normalize(cameraPosition-P);
      vec2 uv=vec2(L.x+L.z*.5,L.y+L.z*.55);
      float v=fb(uv*6.);
      float cracks=1.-smoothstep(.0,.01,abs(fb(uv*2.5+v*.25)-.54));
      float f=pow(1.-abs(dot(n,eye)),2.);
      vec3 r=reflect(-eye,n);
      float ray=pow(max(0.,dot(r,normalize(vec3(-.6,1.,-.41)))),6.);
      vec3 ice=mix(vec3(.09,.45,.68),vec3(.84,1.,1.),f+ray+cracks*.55);
      gl_FragColor=vec4(ice,.065+.6*f+.3*ray+v*.085+cracks*.13);
    }`
  });
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const v=V().fromBufferAttribute(p,i);
    v.multiplyScalar(.93+.17*noise(v.x*8+v.y,v.z*11));
    p.setXYZ(i,v.x,v.y*1.2,v.z)
  }
  const pieces=[],outline=new T.LineBasicMaterial({color:0xd1ffff,opacity:.24,transparent:true,depthWrite:false});
  for(let j=0;j<p.count;j+=3){
    const face=new T.BufferGeometry(),points=[0,1,2].map(i=>V().fromBufferAttribute(p,j+i));
    const center=points.reduce((o,v)=>o.add(v),V()).multiplyScalar(1/3);
    face.setFromPoints(points.map(v=>v.sub(center)));face.computeVertexNormals();
    const shard=mesh(cage,face,mat);
    put(shard,new T.LineLoop(face,outline));
    pieces.push({shard,center,speed:rnd()+.45})
  }
  return (s,t)=>{
    const open=smooth(1.01,1.93,s);
    cage.visible=s<1.94;if(!cage.visible)return;
    cage.rotation.set(.19*sin(t*.27),t*.17+open,.12);
    for(const {shard,center,speed} of pieces){
      shard.position.copy(center).multiplyScalar(1+open*speed*2.3);
      shard.rotation.set(2*speed*open,open*.6,open*speed);
      shard.scale.setScalar(1-.99*open)
    }
  }
}
function chamber(lab,accent){
  const orb=group(lab),rings=[],ice=lit(0x457c99,{roughness:.22,metalness:.51});
  const glow=ink(0xb9faff),line=ink(0x53ccf9,{transparent:true,opacity:.42});
  const water=new T.ShaderMaterial({
    uniforms:{grain:{value:noiseMap},time:{value:0},depth:{value:0}},side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:noiseGL+`
    varying vec3 q;uniform float time,depth;
    void main(){
      vec3 d=normalize(q);vec2 uv=d.xy;
      float mist=fb(uv*4.+time*.025);
      float beam=fb(vec2((uv.x-.32)/(1.14-uv.y)*19.+time*.2,uv.y*.88-time*.08));
      float h=smoothstep(-.43,.63,d.y);
      vec3 color=mix(vec3(.011,.038,.09),vec3(.14,.57,.76),h*(.43+mist));
      color+=vec3(.22,.58,.66)*pow(beam,3.)*h*(.7+depth*3.);
      color+=vec3(.04,.23,.36)*exp(-3.7*length(uv))*(1.-depth);
      color+=vec3(.5,.8,1.)*exp(-5.*length(uv-vec2(.18,.58)))*depth;
      gl_FragColor=vec4(color,1.);
    }`
  });
  mesh(lab,new T.SphereGeometry(92,48,32),water).renderOrder=-100;
  for(let j=0;j<6;j++){
    const ring=group(orb,0,0,-1.75-j*1.9),r=3.76-j*.2;
    const n=j?9:14;
    mesh(ring,new T.TorusGeometry(r-.165,.012,5,144),glow);
    mesh(ring,new T.TorusGeometry(r+.36,.008,5,144),line);
    for(let i=0;i<n;i++){
      const a=tau*i/n;
      mesh(ring,new T.TorusGeometry(r,.118,8,20,tau/n-.044),i===2&&j===0?accent:ice).rotation.z=a;
      mesh(ring,new T.TorusGeometry(r+.184,.029,6,20,tau/n*.74),i%3?line:glow).rotation.z=a;
      if(i%3===1)halo(ring,r*cos(a),r*sin(a),.17,1.7,0x3fdfff,.6)
    }
    rings.push(ring)
  }
  const marks=[];
  for(let i=0;i<180;i++){
    const a=tau*i/180;
    for(const r of [3.2,i%5?3.25:3.38])marks.push(V(cos(a)*r,sin(a)*r,0))
  }
  put(rings[0],new T.LineSegments(new T.BufferGeometry().setFromPoints(marks),new T.LineBasicMaterial({color:0xb5faff,opacity:.52,transparent:true})));
  const shell=crystal(lab);
  const flock=group(lab),bird=tern(flock),pod=group(lab),whale=orca(pod);
  const dots= scanner(flock),specks=scanner(pod);
  const bubbles=group(lab),bubble=new T.MeshPhongMaterial({color:0x59cdea,transparent:true,opacity:.18,specular:0xffffff,shininess:60});
  for(let i=0;i<70;i++){
    const r=rnd()*.06+.013;
    sphere(bubbles,bubble,rnd()*15-7.5,rnd()*12-6,rnd()*9-6,r,r,r,10);

  }
  return (s,t,rotation,scan)=>{
    shell(s,t);
    const dive=smooth(2.11,2.94,s),pass=smooth(.64,1,s);
    water.uniforms.time.value=t;water.uniforms.depth.value=dive;
    orb.position.z=(1-pass)*12+smooth(2,2.87,s)*26;
    orb.visible=s<2.87;
    rings.forEach((o,i)=>{o.rotation.z=t*(i%2?-.091:.12)+i*1.4+pass*1.76});
    bubbles.visible=s>2.47;
    if(bubbles.visible)bubbles.children.forEach((obj,i)=>obj.position.y=(i*2.16+t*(.25+.056*(i%7)))%13-6.5);
    const unfold=smooth(1,1.96,s),depart=smooth(2.08,2.66,s);
    flock.visible=s<2.66;
    if(flock.visible){
      bird.fly(t*3.26,.58+.24*sin(t*.7));
      flock.scale.setScalar((.528+.46*unfold)*(1-.97*depart)*pass);
      flock.position.set(-depart*1.6,depart*3.41,-depart*11);
      flock.rotation.set(.25+sin(t*.65)*.18,rotation+.45*sin(t*.48)+.58+unfold*.42-depart*2.3,-.11);
      dots(scan)
    }
    pod.visible=s>2.39;
    if(pod.visible){
      whale.swim(t);specks(scan);
      pod.position.set((1-dive)*7,smooth(3.06,3.74,s)*3-.09,-(1-dive)*9);
      pod.rotation.set(.31+.19*sin(t*.45),rotation+.44+.28*sin(t*.43)+(dive-1)*2.36,.09);
    }
  }
}
function migration(day){
  const colony=group(day),birds=[];
  for(let i=0;i<10;i++){
    const holder=group(colony);
    const bird=tern(holder,i===0);
    const sign=i%2?1:-1;
    holder.rotation.y=-PI/2;
    holder.scale.setScalar(i===0?.6:.38+rnd()*.19);
    birds.push({holder,bird,x:i?sign*(1.82+i*.66):0,y:i?1+rnd()*2.6:1.03,z:i?-i*1.2-1:4.8})
  }
  return (s,t)=>{
    colony.visible=s>3.62;
    if(!colony.visible)return;
    birds.forEach(({holder,bird,x,y,z},i)=>{
      const phase=t*(2.76+i*.14)+i*1.96;
      bird.fly(phase,.1+.72*smooth(-.9,.7,sin(phase*.25)));
      holder.position.set(x+.51*sin(t*.47+i),y+.32*sin(t*.8+i),z+.84*cos(t*.27+i));
      holder.rotation.x=.19*sin(t*.62+i)
    })
  }
}
