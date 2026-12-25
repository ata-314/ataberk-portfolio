// Atmospheric lens, with a real offscreen view for radial refraction.
function lens(renderer){
 const target=new T.WebGLRenderTarget(1,1,{samples:innerWidth<680?0:2,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const back=new T.WebGLRenderTarget(1,1);
 const post=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,2);
 const uniforms={back:{value:back.texture},crossing:{value:0},tex:{value:target.texture},clock,vortex:{value:0},intro:{value:0},speed:{value:0},aspect:{value:1}};
 mesh(post,new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,
   vertexShader:`varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
   fragmentShader:`varying vec2 coord;uniform sampler2D tex,back;uniform float crossing;uniform float clock,vortex,intro,speed,aspect;
   float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
   void main(){
     vec2 uv=coord,q=uv-.5;
     float r=length(q*vec2(aspect,1.));
     float wave=sin(31.*r-7.*clock)*exp(-3.2*abs(r-.24))*vortex;
     uv+=q*wave*.16;
     vec2 d=q*(.0019+speed*.007+vortex*.045);
     vec3 col=vec3(texture2D(tex,uv+d).r,texture2D(tex,uv).g,texture2D(tex,uv-d).b);
     vec3 soft=textureLod(tex,uv,3.3).rgb;
     vec3 glow=textureLod(tex,uv,5.2).rgb;
     col+=max(soft-.39,vec3(0.))*.18+max(glow-.21,vec3(0.))*.24;
     if(crossing>0.)col=mix(col,texture2D(back,uv-d).rgb,crossing);
     col=mix(col,vec3(dot(col,vec3(.33,.52,.15)))*vec3(.9,.75,.65),intro*.78);
     col+=vortex*vortex*vec3(.58,.32,.18)*(.68+wave*.25);
     col=pow(max(vec3(0.),col),vec3(.455));
     col=(col-.42)*1.106+.422;
     col*=1.-.37*dot(q,q)-.31*smoothstep(.32,.63,abs(q.y))-.18*smoothstep(.38,.68,length(q));
     col+=.021*(rand(gl_FragCoord.xy+mod(floor(clock*22.),108.))-.5);
     gl_FragColor=vec4(col,1.);
   }`
 }));
 return {first(scene,cam){renderer.setRenderTarget(back);renderer.render(scene,cam)},resize(w,h){back.setSize(w,h);target.setSize(w,h);uniforms.aspect.value=w/h},draw(scene,cam,vortex,intro,speed,crossing){uniforms.crossing.value=crossing;
   uniforms.vortex.value=vortex;uniforms.intro.value=intro;uniforms.speed.value=speed;
   renderer.setRenderTarget(target);renderer.render(scene,cam);
   renderer.setRenderTarget(null);renderer.render(post,camera)
 }}
}
async function studio(canvas){
 const ctx=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
 if(!ctx)throw new Error('WebGL2 unavailable');
 const renderer=new T.WebGLRenderer({canvas,context:ctx});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(37,1,.055,220);
 const models=await importAres(),land=exterior(scene,models,renderer),inside=vault(scene,models,renderer,cam),film=lens(renderer);
 let portrait=false;
 function resize(){
   const w=innerWidth,h=innerHeight;
   ratio.value=w/h;portrait=w/h<.92;cam.aspect=w/h;
   cam.fov=portrait?2*Math.atan(.29/cam.aspect)*180/PI:37;
   cam.updateProjectionMatrix();
   renderer.setPixelRatio(min(devicePixelRatio,1.55,sqrt(1950000/(w*h))));
   renderer.setSize(w,h,false);viewportHeight.value=canvas.height;film.resize(canvas.width,canvas.height)
 }
 resize();addEventListener('resize',resize);
 return function render(s,t,intro=0,yaw=0,pitch=0,speed=0,scan=false){
    clock.value=t;
    const change=smooth(.765,1.09,s);
    if(change<1){
      land.root.visible=true;inside.root.visible=false;
      land.update(cam,s,t,intro,yaw,portrait);
      if(change>0)film.first(scene,cam)
    }
    if(change>0){
      land.root.visible=false;inside.root.visible=true;
      inside.update(cam,s,t,yaw,pitch,portrait,scan)
    }
    if(change>0)inside.refract(cam);
    const warp=max(sin(change*PI)*.77,exp(-pow((s-2.456)*8,2))*.64,exp(-pow((s-3.43)*8,2))*.69);
    film.draw(scene,cam,warp,intro,speed,change>0?1-change:0)
 }
}
