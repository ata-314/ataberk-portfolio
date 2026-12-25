// A two-tone spun nylon finish. The colour of the reflected light changes at grazing angles.
const dyes=[
  ['Smoke','#151e33','#5035a1'],
  ['Volt','#c6e54f','#f0fcaf'],
  ['Oxide','#ec5526','#fe9b76'],
  ['Frost','#becbdf','#ddfaff']
];
const linearColor=hex=>[1,3,5].map(k=>Math.pow(parseInt(hex.slice(k,k+2),16)/255,2.2));
const shellRig={
  uniforms:`uniform vec3 dye, pearlescent, signalColor; uniform float sway,stride; uniform vec4 leftLeg,rightLeg; uniform vec3 stepMotion; uniform vec2 pelvis;`,
  vertex:`
    // Two linked segments per leg. The inner seam shares the pelvis until
    // the legs separate. All stitched pieces follow the same bind positions.
    if (stride > 0.) {
      float s=position.x < 0. ? -1. : 1.;
      vec4 joints=s<0. ? leftLeg : rightLeg;
      vec3 p=position, n=normal;
      float below=1.-smoothstep(.44,1.2,p.y);
      float split=mix(1.,smoothstep(.01,.34,abs(p.x)),smoothstep(.38,.87,p.y));
      float weight=below*split;
      float knee=1.-smoothstep(-.69,-.09,p.y);
      float ankle=1.-smoothstep(-1.78,-.37,p.y);
      float flex=joints.y*joints.z-joints.x*joints.w;
      // Re-centre the relaxed, splayed cut for a narrower walking stance.
      p.x-=s*stride*(.239*ankle+.038*weight);
      p.z+=stride*(s*.115*ankle-(1.-s)*.112*exp(-pow(abs(p.y+.48)*1.31,2.)))*weight;
      vec2 hip=vec2(1.05,0.),hinge=vec2(-.39,0.);
      mat2 thigh=mat2(joints.x,-joints.y,joints.y,joints.x);
      mat2 shin=mat2(joints.z,-joints.w,joints.w,joints.z);
      vec2 upper=hip+thigh*(p.yz-hip);
      vec2 lower=hip+thigh*(hinge-hip)+shin*(p.yz-hinge);
      p.yz=mix(p.yz,mix(upper,lower,knee),weight);
      n.yz=mix(n.yz,mix(thigh*n.yz,shin*n.yz,knee),weight);
      // Extra fabric bunches at a bent knee. Webbing trails the leg.
      float crease=flex*exp(-pow(abs(position.y+.39)*3.7,2.));
      p+=n*(.042*crease*sin(position.y*33.+s*stepMotion.x));
      if(vS==3||vS==5||vS==7){
        float tail=smoothstep(1.02,1.23,abs(position.x))*(1.-smoothstep(-.28,.59,position.y))*smoothstep(-.6,-.22,position.y);
        p.z+=tail*stride*(s*.14*stepMotion.x-.071);
        p.x+=tail*stride*(s*.045+.055*stepMotion.y);
      }
      p.x+=s*ankle*stride*.031*stepMotion.x;
      float twist=stepMotion.z*(1.-knee*.75);
      mat2 turn=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
      p.xz=turn*p.xz;n.xz=turn*n.xz;
      p.xy+=pelvis.xy;
      vP=R*p-vec3(0.,0.,dist);
      vN=R*normalize(n);
    }
    if((vS==3||vS==5||vS==7) && abs(position.x)>.91 && position.y<.73 && position.y>-.6){
      float a=smoothstep(.91,1.16,abs(position.x))*(1.-smoothstep(-.19,.7,position.y));
      vP+=R*vec3(.042*a*sway,0.,-.044*a*sway);
    }`,
  surface:`
    ao=clamp(vL.x,.04,1.);
    if(vS<3){
      float facing=clamp(dot(n,v),0.,1.);
      float shift=.014+.47*pow(1.-facing,2.4);
      base=mix(dye,pearlescent,shift)*(vS==0?1.0:(vS==1?.64:.82));
      vec2 p=vec2(mP.x+.58*mP.z,mP.y+.28*mP.x);
      vec2 twill=abs(fract(p*25.)-.5);
      float aa=1.-smoothstep(.17,.7,length(fwidth(p*25.)));
      float stitch=(1.-smoothstep(.012,.058,min(twill.x,twill.y)))*aa;
      float fiber=noise(mP*275.)-.5;
      rough=rough+.053*fiber+.036*stitch+.05*(noise(mP*23.)-.5);
      base*=1.+.18*fiber+.18*stitch;
      n=normalize(n+.044*(vec3(noise(mP*54.),noise(mP*64.+70.),noise(mP*49.+36.))-.5));
    }
    if(vS==8) {
      vec2 uv=vec2(mP.x<0.?1.-vT.x:vT.x,vT.y);
      base=pow(texture(label,uv).rgb,vec3(2.2));
    }
    if(vS==7) {base=signalColor;emit=base*.43;}
    if(vS==3||vS==4)base*=.85+.28*step(.5,fract(mP.y*173.));`,
  light:`
    if(vS<3){
      float rim=pow(1.-min(nv,1.),2.);
      specular*=mix(vec3(.57,.68,.94),vec3(1.),smoothstep(.0,.25,dye.r));
      specular+=(pearlescent*.26+vec3(.015,.053,.11))*rim*ao;
      diffuse*=1.04;
    }
    if(vS==8||vS==9)emit=base*.27;`,
  bind(gl,loc,pose){
    const pair=dyes[pose?.variant||0];
    gl.uniform3fv(loc('dye'),linearColor(pair[1]));
    gl.uniform3fv(loc('pearlescent'),linearColor(pair[2]));
    gl.uniform3fv(loc('signalColor'),linearColor(getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()));
    gl.uniform1f(loc('stride'),pose?.stride||0);
    if(pose?.stride){
      gl.uniform4fv(loc('leftLeg'),pose.leftLeg);
      gl.uniform4fv(loc('rightLeg'),pose.rightLeg);
      gl.uniform3fv(loc('stepMotion'),pose.stepMotion);
      gl.uniform2fv(loc('pelvis'),pose.pelvis);
    }
    gl.uniform1f(loc('sway'),pose?.sway||0);
  }
};
function wovenPatch(name){
  const c=document.createElement('canvas');c.width=500;c.height=238;
  const g=c.getContext('2d');g.fillStyle='#11131c';g.fillRect(0,0,500,238);
  g.fillStyle='#f3f3ee';g.textAlign='center';
  g.font='900 106px Unbounded,sans-serif';g.fillText(name.toUpperCase(),250,126,442);
  g.font='bold 33px monospace';g.fillText('F O L D   /   0 1',250,196,425);
  return c;
}
// Each cloth sample is a separate, curved, double-sided part in the Blender mesh.
const stackRig={
  uniforms:`uniform float gap,focusLayer;`,
  vertex:`
    vec3 shiftP=vec3(.0,(1.5-float(vS))*gap,0.);
    vP+=R*shiftP;`,
  surface:`
    vec2 p=mP.xz;
    float threads=.5+.5*sin(p.x*620.)*cos(p.y*596.);
    if(vS==0){
      float v0=dot(n,v);
      base=mix(vec3(.005,.016,.051),vec3(.024,.091,.13),.35+.35*cos(7.*v0+p.x+p.y));
      vec2 q=fract(p*6.)-.5;
      vec2 id=floor(p*6.);
      q+=.46*(vec2(hash(vec3(id,2.)),hash(vec3(id,4.)))-.5);
      float r=.022+.22*pow(hash(vec3(id,7.)),1.85);
      if(length(q)<r){
        n=normalize(n+R*vec3(q.x,.08,-q.y)*5.);
        rough=.043;
        emit+=vec3(.32,.64,.91)*smoothstep(.86,1.,length(q)/r);
      }
    }else if(vS==1){
      vec2 grid=abs(fract(p*17.)-.5);
      base*=.65+threads*.45+step(min(grid.x,grid.y),.055)*.74;
    }else if(vS==2){
      base*=.75+.32*threads;
      n=normalize(n+.048*(vec3(noise(mP*47.),noise(mP*32.),noise(mP*67.))-.5));
    }else{
      float hole=length(fract(p*47.)-.5);
      base*=.12+smoothstep(.18,.34,hole);
    }
    base*=.7+.43*smoothstep(.0,.15,gap)+.15*threads;`,
  light:`
    float selected=1.-smoothstep(.1,.9,abs(float(vS)-focusLayer));
    diffuse*=.44+selected*.61;
    specular*=.31+selected*.47;
    emit+=selected*vec3(.013,.016,.032);
    if(vS==0)specular+=vec3(.025,.22,.31)*pow(1.-nv,1.9);`,
  bind(gl,loc,o){
    gl.uniform1f(loc('gap'),o?.gap??0);
    gl.uniform1f(loc('focusLayer'),o?.layer??0);
  }
};
