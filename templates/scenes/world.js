const worldShader=`
float hash(vec2 p){
  vec3 p3=fract(p.xyx*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 uv){
  vec2 i=floor(uv),f=fract(uv);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
    mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float turbulence(vec2 uv){
  float h=0.,a=.5;
  for(int i=0;i<6;i++){h+=a*noise(uv);uv=mat2(1.6,1.2,-1.2,1.6)*uv;a*=.52;}
  return h;
}
void main(){
  vec3 n=normalize(N),light=normalize(vec3(-.85,.45,.46));
  if(T.z>.5){
    if(variant!=0)discard;
    float d=T.y;
    if((d>.59&&d<.64)||(d>.84&&d<.86)||d<.08)discard;
    float shadow=dot(P,light)<0.&&length(cross(P,light))<1.?.19:1.;
    float ice=.28+.7*noise(vec2(d*233.,0.))+.22*sin(65.*d);
    color=vec4(vec3(1.,.84,.65)*ice*shadow,1.);return;
  }
  vec2 uv=vec2(sin(T.x*6.28318),cos(T.x*6.28318))*3.3+T.y*12.;
  float h=turbulence(uv);
  vec3 albedo,haze;
  if(variant==0){
    float latitude=T.y*72.+h*1.8;
    float stripe=.52+.2*sin(latitude)+.12*cos(latitude*2.7)+.3*noise(vec2(latitude*4.,0.));
    albedo=mix(vec3(.37,.13,.06),vec3(1.,.87,.66),stripe);
    haze=vec3(1.,.65,.35);
  }else if(variant==1){
    albedo=mix(vec3(.04,.25,.44),vec3(.52,.72,.71),smoothstep(.54,.59,h));
    albedo=mix(albedo,vec3(.97),smoothstep(.49,.76,turbulence(uv*2.8+h)));
    haze=vec3(.35,.72,1.);
  }else{
    albedo=mix(vec3(.26,.09,.045),vec3(1.,.51,.23),smoothstep(.2,.75,h));
    albedo+=.16*turbulence(uv*9.);
    haze=vec3(1.,.33,.11);
  }
  float day=dot(n,light);
  float rim=pow(1.-max(0.,dot(n,normalize(vec3(0.,0.,9.52)-P))),3.);
  vec3 rgb=albedo*(.055+1.2*max(0.,day))+.85*haze*rim*smoothstep(-.48,.45,day);
  color=vec4(rgb,1.);
}`;
function sphere(lathe){
  const profile=Array.from({length:81},(_,j)=>{
    const a=j*Math.PI/80;
    return [Math.sin(a),-Math.cos(a),j/80];
  });
  lathe(profile,0);
  lathe([[1.12,0,0],[1.96,0,1]],1);
}
const globe=$('#globe');
let renderWorld;
if(!globe.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})){
  globe.hidden=true;
  all('section .read').forEach(button=>{
    button.lastChild.textContent=document.documentElement.lang==='tr'?'Saha günlüğünü oku':'Read field log';
  });
}
addEventListener('gallerypreview',()=>read(0));
function viewWorld(i){
  if(globe.hidden)return;
  try{
    renderWorld??=viewer(globe,worldShader,sphere,-.34,.28,.73);
    if(!renderWorld){globe.hidden=true;return}
    renderWorld(new ImageData(1,1),i);
    $('#photo img').hidden=true;
  }catch(e){console.warn(e);globe.hidden=true;$('#photo img').hidden=false}
}
globe.addEventListener('fallback',()=>{globe.hidden=true;$('#photo img').hidden=false});
