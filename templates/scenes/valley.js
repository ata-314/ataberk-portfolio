// Station 07. Coordinates match Blender (Z up). Only redraw the environment
// when the camera, antenna or lighting moves, independently of the robot.
window.vigilStation = function station(canvas, encoded) {
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true});
  if(!gl)return null;
  const program=gl.createProgram();
  function compile(type,source){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,'#version 300 es\nprecision highp float;\n'+source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  compile(gl.VERTEX_SHADER,`
    layout(location=0) in vec3 point;
    layout(location=1) in vec3 normal;
    layout(location=2) in float material;
    uniform vec4 view;
    uniform float depth;
    uniform mat2 tilt;
    uniform bool sky;
    out vec3 p,n;
    flat out int surface;
    void main(){
      if(sky){
        vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
        gl_Position=vec4(2.*q-1.,.99999,1.);
        p=vec3((q.x-.5)*view.w,view.z,q.y-1.+view.y);
        surface=-1;n=vec3(0.);return;
      }
      surface=int(material)&127;
      p=point/(surface==2?96.:surface==1?256.:512.);
      n=normal;
      if(material>127.){
        p.xz=tilt*(p.xz-vec2(0.,5.29))+vec2(0.,5.29);
        n.xz=tilt*n.xz;
      }
      vec3 local=p-vec3(view.x,depth,3.3);
      gl_Position=vec4(2.*view.z*local.x/view.w,
          2.*view.z*local.z+(1.-2.*view.y)*local.y,
          1.002*local.y-.65,local.y);
    }`);
  compile(gl.FRAGMENT_SHADER,`
    in vec3 p,n;
    flat in int surface;
    uniform sampler2D grain;
    uniform vec3 zenith,horizon,sunlight,light;
    uniform vec4 view;
    uniform float depth;
    uniform float night,snow;
    out vec4 color;
    float noise2(vec2 q){return texture(grain,q/256.).r;}
    float terrain(vec2 q){
      mat2 turn=mat2(1.66,1.17,-1.17,1.66);
      float t=noise2(q)*.51;
      q=turn*q;t+=noise2(q)*.26;
      q=turn*q;t+=noise2(q)*.14;
      q=turn*q;return t+noise2(q)*.09;
    }

    float gaussian(vec2 x){return exp(-dot(x,x));}
    void main(){
      vec3 ray=normalize(surface<0?p:p-vec3(view.x,depth,3.3));
      float dist=length(ray-light);
      float halo=exp(-dist*4.2);
      vec3 air=mix(horizon,sunlight,.54*halo);
      vec3 c;
      if(surface<0){
        float h=max(ray.z,0.);
        vec2 plane=ray.xy/(h+.082);
        float streak=terrain(plane*vec2(1.12,3.1)+8.);
        float wisps=terrain(plane*vec2(3.2,11.)+streak);
        float clouds=smoothstep(.45,.77,.69*streak+.31*wisps);
        c=mix(zenith,air,exp(-h*5.3));
        c=mix(c,mix(zenith,air,.51)+sunlight*halo*.36,clouds*.52);
        c+=sunlight*(.27*halo+.31*exp(-dist*17.)+.32*exp(-dist*63.));
        c+=vec3(1.,.96,.81)*(1.-smoothstep(.010,.0125,dist))*(1.-night);
        if(night>.01){
          float star=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.545);
          c+=night*smoothstep(.9983,1.,star)*smoothstep(.02,.26,h)*.65;
        }
      }else{
        vec3 N=normalize(n);
        float range=length(p-vec3(view.x,depth,3.3));
        vec2 uv=p.xy+p.z*vec2(.27,1.34);
        float grit=noise2(uv*43.);
        float variation=terrain(uv*.67);
        float sun=max(0.,dot(N,light));
        vec3 ambient=mix(vec3(.128,.158,.18),zenith,.4);
        float haze=1.-exp(-range*.004);
        if(surface==2){
          float ridge=terrain(uv*.34);
          float fold=terrain(p.xz*vec2(.34,.14)+vec2(p.y*.19,ridge));
          float slope=clamp(dot(N,vec3(.67,-.46,.31))+.53*(fold-.5),0.,1.);
          float snowline=smoothstep(8.,32.,p.z+ridge*7.)*smoothstep(.58,.95,N.z);
          vec3 rock=vec3(.22,.218,.212)*(.54+.53*ridge+.18*grit+.28*fold);
          rock=mix(rock,vec3(.79,.82,.85),snow*snowline);
          c=rock*(ambient*2.9+sunlight*(.06+sun*.94+.43*slope)*(.47+.53*N.z));
          haze=1.-exp(-range*(.0038+.006*exp(-max(0.,p.z)*.109)));
        }else if(surface<=1){
          // Rough concrete near the camera gives way to dry, gravelly soil.
          vec2 edge=abs(fract(p.xy/4.8+.5)-.5)*4.8;
          float seam=min(edge.x,edge.y);
          float slab=surface==0?noise2(floor(p.xy/4.8)+.5):.5;
          float pits=smoothstep(.72,.93,grit);
          vec3 base=surface==0?vec3(.52,.49,.456):vec3(.53,.414,.315);
          base*=.63+.25*variation+.14*slab+.14*grit-.21*pits;
          if(surface==0)base*=.73+.27*smoothstep(.0,.038,seam);
          base=mix(base,vec3(.76,.81,.85),snow*smoothstep(.34,.74,variation)*.8);
          c=base*(ambient*2.7+sunlight*(.2+.65*sun));
          float spec=pow(max(0.,dot(reflect(ray,N),light)),70.);
          c*=.8+.27*terrain(uv*.35)+.12*noise2(uv*3.);
          c+=sunlight*spec*(.068+.18*grit+.25*variation);
          c*=1.-.42*gaussian((p.xy-vec2(-1.,31.))/vec2(5.,2.7));
          haze=1.-exp(-max(0.,range-12.)*.015);
        }else{
          vec3 paint=surface==3?vec3(.27,.264,.237):surface==4?vec3(.76,.765,.716):
            surface==5?vec3(.56,.565,.537):vec3(.97,.55,.16);
          float gloss=pow(max(0.,dot(reflect(ray,N),light)),14.);
          c=paint*(ambient*(1.34+.45*N.z)+sunlight*(.048+.74*sun));
          c*=.82+.27*variation+.08*grit;
          if(surface==4){
            float rings=length(p-vec3(0.,33.,5.29));
            float join=abs(fract(rings*1.18)-.5);
            c*=.94+.06*smoothstep(0.,.036,join);
          }
          c+=sunlight*gloss*.46;
          if(surface==7)c=vec3(1.,.69,.2);
          haze=.105;
        }
        c=mix(c,air,haze);
        float drift=terrain(vec2(p.x*.056,p.z*.59+p.y*.02));
        float mist=exp(-abs(p.z)*.54)*smoothstep(25.,70.,range);
        c=mix(c,air,mist*(.13+.43*drift));
      }
      c+=.012*(noise2(gl_FragCoord.xy)-.5);
      color=vec4(c,1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
  const count=new DataView(bytes.buffer).getUint32(0,true);
  const offset=4+count*10;
  gl.bindVertexArray(gl.createVertexArray());
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,bytes.subarray(4,offset),gl.STATIC_DRAW);
  for(const [i,size,type,start] of [[0,3,gl.SHORT,0],[1,3,gl.BYTE,6],[2,1,gl.UNSIGNED_BYTE,9]]){
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,size,type,i===1,10,start);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,bytes.subarray(offset),gl.STATIC_DRAW);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  let seed=339;
  const grain=Uint8Array.from({length:65536},()=>((seed=Math.imul(seed,1664525)+1013904223)>>>24));
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,grain);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.enable(gl.DEPTH_TEST);
  const uniforms={};
  const loc=k=>uniforms[k]??=gl.getUniformLocation(program,k);
  // Zenith, horizon haze, sunlight, direction and night weight.
  const skies=[
    [.23,.34,.49, .998,.788,.634, 1,.78,.65, -.26,1,.10,0],
    [.17,.397,.61, .833,.87,.876, 1,.969,.899, .39,1,.72,0],
    [.095,.211,.272, .974,.735,.478, 1,.684,.37, .065,1,.118,0],
    [.019,.043,.092, .217,.306,.39, .22,.29,.43, .28,1,.25,1]
  ];
  let values,previous,feed;
  return function draw(w,h,p,phone,hour,season,angle,dt,still,scene){
    const dpr=Math.min(1.7,1650/Math.max(w,h),devicePixelRatio);
    const width=Math.round(w*dpr),height=Math.round(h*dpr);
    const key=[w,h,p,hour,season,angle].join('/');
    if(previous===key)return feed;
    if(width!==canvas.width||height!==canvas.height){
      canvas.width=width;canvas.height=height;
    }
    const target=skies[hour];
    if(!values||still)values=target.slice();
    let moving=false;
    values=values.map((value,i)=>{
      const diff=target[i]-value;
      if(Math.abs(diff)<.001)return target[i];
      moving=true;
      return value+diff*(1-Math.exp(-dt*.006));
    });
    previous=moving?null:key;
    const wide=Math.max(0,1-Math.abs(p-1),p-3);
    const detail=Math.max(0,Math.min(1,p-1,4-p));
    const aspect=w/h;
    const f=(phone?Math.min(.83,(1.37-.21*wide)*aspect):Math.min(1.15,.825*aspect))*(1+.09*detail);
    const horizon=phone
      ? .411+.062*wide+Math.min(.069,Math.max(0,(aspect-.47)*.53))*(1-wide)
      : .562-.026*wide;
    const depth=-3.2*wide+1.1*detail;
    const cam=(33-depth)*aspect*(phone?.337+.053*wide:.072)/f+(phone?-.16:.05)*wide;
    const s=Math.sin(angle),c=Math.cos(angle);
    gl.viewport(0,0,width,height);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(loc('view'),cam,horizon,f,aspect);
    gl.uniform1f(loc('depth'),depth);
    gl.uniformMatrix2fv(loc('tilt'),false,[c,s,-s,c]);
    for(const [i,k] of ['zenith','horizon','sunlight','light'].entries()){
      const rgb=values.slice(i*3,i*3+3);
      if(i===3&&phone)rgb[0]+=.195;
      if(i===3&&!phone)rgb[0]-=.027;
      if(i===3){
        const length=Math.hypot(...rgb);
        const [x,y,z]=rgb.map(value=>value/length);
        scene.sun=[x,z,-y];
        gl.uniform3fv(loc(k),[x,y,z]);
      }else gl.uniform3fv(loc(k),rgb);
    }
    Object.assign(scene,{f,horizon,night:values[12],color:values.slice(6,9),sky:values.slice(0,3)});
    gl.uniform1f(loc('night'),values[12]);
    gl.uniform1f(loc('snow'),season===3?1:0);
    gl.uniform1i(loc('sky'),1);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.uniform1i(loc('sky'),0);
    gl.drawElements(gl.TRIANGLES,(bytes.length-offset)/2,gl.UNSIGNED_SHORT,0);
    // Project the tip of the rotating feed onto the 2D light layer.
    const r=4.58/Math.hypot(.75,.44,.57);
    const scale=h*f/(33-.44*r-depth);
    feed=[w*.5+scale*(r*(.75*c-.57*s)-cam),h*horizon-scale*(1.99+r*(.75*s+.57*c))];
    return feed;
  };
};
