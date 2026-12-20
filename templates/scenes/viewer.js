function viewer(canvas, fragment, mesh, tilt, roll, zoom, azimuth=0, drift=0) {
  const gl = canvas.getContext("webgl2", {alpha:true, antialias:true, powerPreference:"low-power"});
  if (!gl) return null;
  const program = gl.createProgram();
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  compile(gl.VERTEX_SHADER, `#version 300 es
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec3 tex;
    uniform vec3 angles;
    uniform vec2 scale;
    out vec3 N,P,T;
    mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    vec3 turn(vec3 v){
      v.xz=rot(angles.x)*v.xz;
      v.yz=rot(angles.y)*v.yz;
      v.xy=rot(angles.z)*v.xy;
      return v;
    }
    void main(){
      N=turn(normal); P=turn(position); T=tex;
      gl_Position=vec4(P.xy*scale,-P.z*.2,1.-P.z*.105);
    }`);
  compile(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float;
    in vec3 N,P,T;
    out vec4 color;
    uniform sampler2D label;
    uniform int variant;
    ${fragment}`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const loc=name=>gl.getUniformLocation(program,name);
  // Blender export: uint32 counts, 14-byte packed vertices, uint16 triangle indices.
  const bytes=Uint8Array.from(atob(mesh),c=>c.charCodeAt(0));
  const data=new DataView(bytes.buffer);
  const count=data.getUint32(0,true),indexCount=data.getUint32(4,true);
  const vertices=new Float32Array(count*9);
  for(let i=0;i<count;i++){
    const p=8+i*14,b=i*9;
    for(let j=0;j<3;j++){
      vertices[b+j]=data.getInt16(p+j*2,true)/8000;
      vertices[b+j+3]=data.getInt8(p+6+j)/127;
    }
    vertices[b+6]=data.getUint16(p+10,true)/65535;
    vertices[b+7]=data.getUint16(p+12,true)/65535;
    vertices[b+8]=data.getUint8(p+9);
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(bytes.buffer,8+count*14,indexCount),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  for(let i=0;i<3;i++){
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12);
  }
  gl.enable(gl.DEPTH_TEST);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  const scale=loc("scale"),angles=loc("angles"),variant=loc("variant");
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  let phase=0,yaw=azimuth,pitch=tilt,drag=null,visible=false,raf=0,last=0,spin=true;
  function draw(){
    const w=canvas.width,h=canvas.height;
    const factor=zoom*Math.min(1,w/h*1.12);
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(scale,factor*h/w,factor);
    gl.uniform3f(angles,yaw,pitch,roll);
    gl.drawElements(gl.TRIANGLES,indexCount,gl.UNSIGNED_SHORT,0);
  }
  function size(){
    const dpr=Math.min(1.6,devicePixelRatio,1200/Math.max(1,canvas.clientWidth,canvas.clientHeight));
    canvas.width=Math.max(1,Math.round(canvas.clientWidth*dpr));
    canvas.height=Math.max(1,Math.round(canvas.clientHeight*dpr));
    draw();
  }
  function tick(t){
    if(t-last>=32){ const dt=Math.min(50,t-last);last=t;
      if(drift){
        phase+=dt*.00058;
        yaw=azimuth+Math.sin(phase)*drift;
        pitch=tilt+Math.sin(phase*1.6)*.052;
      }else yaw+=dt*.00022;
      draw() }
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(raf);
    if(visible && canvas.isConnected && !document.hidden && !drag && !reduce.matches && spin)raf=requestAnimationFrame(tick);
  }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    canvas.focus({preventScroll:true});
    drag={x:e.clientX,y:e.clientY,yaw,pitch};
    spin=false;sync();
  };
  canvas.onpointermove=e=>{
    if(!drag)return;
    yaw=drag.yaw-(e.clientX-drag.x)*.014;
    pitch=Math.max(-1.4,Math.min(1.4,drag.pitch+(e.clientY-drag.y)*.008));
    draw();
  };
  canvas.onlostpointercapture=()=>{drag=null;sync()};
  canvas.onkeydown=e=>{
    if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(e.key))return;
    e.preventDefault();e.stopPropagation();spin=false;sync();
    if(e.key==="Home"){phase=0;yaw=azimuth;pitch=tilt}
    else if(e.key==="ArrowLeft"||e.key==="ArrowRight")yaw+=e.key==="ArrowLeft" ? .3 : -.3;
    else pitch+=e.key==="ArrowUp" ? -.14 : .14;
    draw();
  };
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
  document.addEventListener("visibilitychange",sync);
  reduce.addEventListener("change",sync);
  canvas.addEventListener('webglcontextlost',()=>{spin=false;sync();canvas.dispatchEvent(new Event("fallback"))});
  return (image,index,reset=true)=>{
    gl.uniform1i(variant,index);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    gl.generateMipmap(gl.TEXTURE_2D);
    if(reset){phase=0;yaw=azimuth;pitch=tilt;spin=true}
    size();sync();
  };
}
