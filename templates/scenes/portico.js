// Perspective walk from the middle of the fresco to the left-hand arcade.
// Coordinates are in metres, with +Z along the hall and +Y up.
exhibition.portico = function () {
  const canvas=$('#hall');
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true});
  if(!gl) return null;
  const program=gl.createProgram();
  function compile(type,src) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,'#version 300 es\n'+src);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  compile(gl.VERTEX_SHADER,`
    layout(location=0) in vec3 vertex;
    layout(location=1) in vec2 uv;
    uniform vec3 eye;
    uniform vec4 lens;
    uniform float roll, lift, pitch;
    out vec2 v;
    out vec3 pos;
    void main() {
      vec3 q=vertex-eye;
      float z=dot(q.xz,lens.xy);
      vec2 xy=vec2(dot(q.xz,vec2(lens.y,-lens.x)),q.y);
      float cp=cos(pitch), sp=sin(pitch);
      vec2 tilted=mat2(cp,sp,-sp,cp)*vec2(xy.y,z);
      xy.y=tilted.x;
      z=tilted.y;
      float c=cos(roll), s=sin(roll);
      xy=mat2(c,s,-s,c)*xy;
      gl_Position=vec4(xy*vec2(lens.z/lens.w,lens.z),1.001*z-.12,z);
      gl_Position.y+=lift*z;
      v=uv; pos=vertex;
    }`);
  compile(gl.FRAGMENT_SHADER,`
    precision highp float;
    in vec2 v;
    in vec3 pos;
    out vec4 frag;
    uniform sampler2D tex;
    uniform int kind;
    uniform float power;
    uniform vec3 eye;
    uniform float twilight, passage, focus;
    void main() {
      vec4 base=texture(tex,v);
      if(base.a<.46) discard;
      vec3 color=base.rgb;
      float d=length(eye-pos);
      float cell=smoothstep(2.4,5.,-pos.x);
      float light=power;
      if(kind==6) {
        // Rack focus as the camera sweeps from cup to hand to the stairwell.
        // Use the existing mip chain to soften planes outside the focus band.
        float defocus=smoothstep(.16,1.85,abs(pos.z-focus))*passage;
        if(defocus>.01) {
          float level=clamp(1.1+1.8*defocus,1.,2.9);
          color=mix(color,textureLod(tex,v,level).rgb,defocus*.87);
        }
        // Amber spill from above, with a second source behind the arch.
        float spot=exp(-.42*distance(pos.xy,vec2(-.62,1.56)));
        float rays=smoothstep(5.,8.5,pos.z)*smoothstep(.38,2.1,pos.y);
        float stripe=pow(max(0.,cos(7.*pos.x-3.*pos.y)),4.);
        float warmth=.08*passage+spot*.35+rays*.62;
        color*=light*(vec3(.94,.91,.89)+warmth*vec3(1.,.79,.52));
        color+=rays*vec3(.09,.064,.039)*(.56+stripe);
        frag=vec4(color,1.);
        return;
      }
      if(kind==1) {
        // The dark archways are genuine openings. The camera can pass through.
        if(max(color.r,color.b)<.085) discard;
        light*=.53+.45*smoothstep(.0,2.9,pos.y);
      }
      if(kind==2) {
        light*=.85+.22*cos(pos.z*1.396-1.7);
        light*=1.-.48*smoothstep(1.5,3.3,abs(pos.x));
      }
      if(kind==3) {
        light*=mix(1.,.67,smoothstep(0.,1.,v.y));
        color=(color-vec3(.51)) * 1.24 + vec3(.47);
      }
      if(kind==4) {
        frag=vec4(color,1.);
        return;
      }
      if(kind==5) {
        frag=vec4(0.05,0.018,0.0,.93*(1.-smoothstep(0.,.5,length(v-.5))));
        return;
      }
      light*=mix(1.,.24,cell);
      light*=1.-.33*twilight;
      color*=light*vec3(1.,.947,.864);
      color=mix(color,vec3(.97,.75,.48),smoothstep(3.,24.,d)*.14*(1.-twilight));
      frag=vec4(color,1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniform=name=>gl.getUniformLocation(program,name);
  const [eye,lens,roll,kind,power,twilight]=['eye','lens','roll','kind','power','twilight'].map(uniform);
  const focus=uniform('focus'), pitch=uniform('pitch'), shift=uniform('lift'), passage=uniform('passage');
  function texture(img) {
    const handle=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,handle);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    return handle;
  }
  const decor=texture($('#arch')), death=texture(works[1]);
  const mosaic=surface(768,768), g=mosaic.getContext('2d');
  g.drawImage(works[0],1970,2180,480,154,0,0,768,768);
  for(let y=0;y<768;y+=192) for(let x=0;x<768;x+=192) {
    g.fillStyle=(x+y)%384?'#593c2ee0':'#f2e0bad4';
    g.fillRect(x,y,192,192);
    g.strokeStyle='#463324'; g.strokeRect(x,y,192,192);
    g.strokeStyle='#ab9057'; g.strokeRect(x+7,y+7,178,178);
  }
  const floor=texture(mosaic);
  // Texture coordinates refer to the original 3697 × 2414 reproduction.
  const stone=surface(384,384), s=stone.getContext('2d');
  s.drawImage(works[1],2450,5,1260,550,0,0,384,384);
  const brick=texture(stone);
  const skyline=surface(800,880);
  skyline.getContext('2d').drawImage(works[0],1480,640,830,610,0,0,800,880);
  const vista=texture(skyline);
  // Trace the silhouettes once. The fresco is also the source for all figures.
  function figure(left,top,width,height,outline) {
    const crop=surface(width,height), c=crop.getContext('2d');
    c.translate(-left,-top); c.clip(new Path2D(outline));
    c.drawImage(works[0],-1000,-1190,3697,2414);
    return {image:texture(crop),ratio:width/height};
  }
  const pair=figure(700,76,400,494,`M715 155 L729 110 728 124 740 132 733 151 738 178 753 163 779 153 786 108 Q803 77 833 99 L844 121 843 153 867 157 900 180 932 151 952 147 947 124 951 116 942 106 947 87 Q986 73 998 103 L1003 130 988 146 1030 172 1059 232 1082 264 1085 306 1092 316 1077 325 1062 412 1049 453 1058 531 1038 535 1064 558 1053 562 1009 548 1010 535 982 530 985 556 955 557 966 525 930 528 933 488 913 402 904 365 889 347 882 422 867 492 842 519 858 535 849 544 822 539 827 560 815 565 795 552 753 553 783 544 766 488 748 336 743 239 724 261 715 209 Z`);
  const gold=figure(1100,75,280,520,`M1217 127 Q1219 79 1259 84 Q1291 96 1267 139 L1308 151 Q1337 171 1336 247 L1339 385 1310 428 1367 544 1380 585 1298 582 1269 569 1231 586 1224 581 1241 564 1215 495 1202 393 1180 345 1178 267 Q1174 235 1191 225 L1216 229 1215 205 1228 176 1216 178 1221 153 1217 148 Z`);
  const sage=figure(1300,215,251,555,`M1391 255 Q1417 193 1446 253 L1453 287 1474 301 1537 399 1519 420 1519 535 1510 624 1516 641 1505 718 1519 754 1491 758 1481 742 1484 706 1471 641 1434 596 1436 668 1391 671 1408 655 1377 555 1386 481 1376 467 1341 513 1347 481 1364 455 1346 428 1317 448 1315 438 1340 409 1356 398 1371 358 1391 332 1397 294 1391 266 Z`);
  const pupil=figure(464,120,190,470,`M544 181 Q546 122 601 134 L609 168 591 195 612 230 633 317 600 465 582 546 606 571 550 574 562 461 507 510 482 573 467 569 493 442 514 330 504 225 520 201 541 209 Z`);
  const verts=[], batches=[];
  function quad(img,k,lit,a,b,c,d,u=1,v=1) {
    const start=verts.length/5;
    verts.push(...a,0,0,...b,u,0,...c,0,v,...c,0,v,...b,u,0,...d,u,v);
    batches.push({img,k,lit,start});
  }
  function front(img,k,lit,x,y,z,w,h) {
    quad(img,k,lit,[x-w/2,y+h,z],[x+w/2,y+h,z],[x-w/2,y,z],[x+w/2,y,z]);
  }
  function side(img,k,lit,x,z,w,h) {
    quad(img,k,lit,[x,h,z-w/2],[x,h,z+w/2],[x,0,z-w/2],[x,0,z+w/2]);
  }
  // Real depth behind the colonnade, a coffered vault, and the side passage.
  front(vista,0,.96,0,0,19,13,10);
  for(const dir of [-1,1]) {
    for(let j=-2;j<3;j++) {
      const z=8+4.5*j;
      side(decor,1,dir<0?.88:1.07,dir*3.1,z,4.5,4.5);
      side(decor,1,.49,dir*3.47,z,4.5,4.5);
      if(dir>0||j!==0) side(brick,0,1.03,dir*3.8,z,4.5,5);
      for(const edge of [-1,1]) {
        const a=z+edge*1.23;
        front(decor,0,.5,dir*3.29,0,a,.4,2.58);
      }
    }
    quad(decor,0,.56,[dir*3.1,7,-3],[dir*3.1,7,19.25],[dir*3.1,4.5,-3],[dir*3.1,4.5,19.25],5,.18);
  }
  for(const z of [11.6,15.2,18.7]) front(decor,1,.91,0,0,z,6.3,6.8);
  for(let j=0;j<16;j++) {
    function arc(i,z) {
      const a=i*Math.PI/16;
      return [3.11*Math.cos(a),4.49+3.1*Math.sin(a),z];
    }
    quad(decor,0,.63,arc(j,-3),arc(j,19),arc(j+1,-3),arc(j+1,19),12,.087);
  }
  quad(floor,2,1,[ -3.8,0,19],[3.8,0,19],[-3.8,0,-3],[3.8,0,-3],3,9);
  quad(brick,0,1.5,[-9.3,0,4],[-9.3,0,12],[-3.1,0,4],[-3.1,0,12],3,3);
  for(const z of [4.2,11.8]) front(brick,0,2,-6.3,0,z,6.3,5);
  side(decor,1,.94,-3.97,8,4.5,4.3);
  side(death,4,1,-9.2,8,7.6,4.965);
  function person(f,x,z,h=1.85,lit=1,flip=false) {
    front(f.image,3,lit,x,0,z,f.ratio*h*(flip?-1:1),h);
    quad(floor,5,1,[x-.67,.009,z+.35],[x+.67,.009,z+.35],[x-.67,.009,z-.34],[x+.67,.009,z-.34]);
  }
  person(pair,0,3.44);
  person(gold,1.57,3.68,1.91,.96); person(pupil,-1.96,3.37,1.7);
  person(sage,-2.25,4.12,1.84,.89,true);
  person(gold,-1.76,6.33,1.87,.9,true); person(sage,1.72,6.4,1.91);
  person(pupil,.99,8.3,1.77,.94,true); person(sage,-.33,9.12,1.86,.98,true);
  person(pupil,-1.95,9.71,1.74,.9); person(pair,1.7,14.45,1.84,.94,true);
  person(gold,-1.3,14.3,1.84,.94);
  const split=batches.length;
  const cellCamera=exhibition.hemlock({texture,front,quad,brick});
  const scenes=[batches.slice(0,split),batches.slice(split)];
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);
  gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(.065,.047,.036,1);
  return function draw(value,dx,dy,carry) {
    const inside=value>=.47;
    const p=Math.min(.822,value/.564);
    const aspect=canvas.width/canvas.height, mobile=ease(1.29,.52,aspect);
    const focal=1.05*mix(1,.705,mobile);
    const turn=ease(.472,.665,p), walk=ease(.296,.518,p), cell=ease(.63,.822,p);
    const sway=Math.sin(walk*Math.PI);
    const pan=ease(.32,.43,p)*(1-ease(.455,.54,p));
    const target=-9.2+7.6*focal/mix(2.05,1.30,mobile);
    const x=-1.28*pan-.37*walk-1.47*turn+(target+1.84)*cell;
    const z=5.23*walk+2.77*ease(.48,.64,p)+.38*cell;
    const y=mix(1.01-.36*mobile,1.32,walk)+.036*sway*Math.sin(walk*13)+cell*(1.14-.095*mobile);
    const yaw=-turn*Math.PI*.5+.146*sway;
    const drift=ease(.32,.4,p)*(1-ease(.67,.81,p));
    const camera=inside ? cellCamera(value,mobile,dx,dy,carry) : {
      x:x+dx*.09*drift,y:y+dy*.07*drift,z,yaw,focal,
      bank:-sway*.079+.066*Math.sin(turn*Math.PI),lift:0,pitch:0
    };
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(eye,camera.x,camera.y,camera.z);
    gl.uniform1f(shift,camera.lift);
    gl.uniform1f(pitch,camera.pitch);
    gl.uniform1f(focus,camera.focus??0);
    gl.uniform1f(passage,ease(.47,.55,value));
    gl.uniform4f(lens,Math.sin(camera.yaw),Math.cos(camera.yaw),2*camera.focal,aspect);
    gl.uniform1f(roll,camera.bank);
    gl.uniform1f(twilight,ease(.46,.65,p));
    for(const b of scenes[+inside]) {
      gl.bindTexture(gl.TEXTURE_2D,b.img);
      gl.uniform1i(kind,b.k); gl.uniform1f(power,b.lit);
      gl.drawArrays(gl.TRIANGLES,b.start,6);
    }
  };
};
