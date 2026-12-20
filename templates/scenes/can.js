const canShader=`
void main(){
  vec3 n=normalize(N), eye=normalize(vec3(0.,0.,9.52)-P);
  vec3 r=reflect(-eye,n);
  float rim=pow(1.-max(0.,dot(eye,n)),3.);
  float key=max(0.,dot(n,normalize(vec3(-.7,.65,.85))));
  float strip=pow(max(0.,dot(r,normalize(vec3(-.7,.1,.65)))),14.);
  float edge=pow(max(0.,dot(r,normalize(vec3(.87,.1,-.47)))),12.);
  vec3 rgb;
  if(T.z<.5){
    vec3 ink=texture(label,T.xy).rgb;
    rgb=ink*(.5+.65*key)+vec3(.27*strip+.26*edge+.23*rim);
  }else{
    float band=.5+.5*sin(8.*r.x+2.*r.y);
    rgb=vec3(.33,.335,.34)*(.65+key)+.44*band+.45*strip+.32*edge+.23*rim;
    if(T.z>1.5)rgb*=.29;
  }
  color=vec4(rgb,1.);
}`;
function canMesh(lathe){
  lathe([[.56,-1.49,1],[.57,-1.435,.99],[.626,-1.36,.97],[.64,-1.31,.952],[.64,1.28,.05],[.632,1.33,.035],[.555,1.45,.01],[.55,1.49,0]],0);
  for(const side of [-1,1]){
    lathe([[0,side*1.46,0],[.49,side*1.46,0],[.515,side*1.49,0],[.523,side*1.51,0],[.553,side*1.516,0],[.569,side*1.502,0],[.57,side*1.474,0],[.548,side*1.46,0]],1);
  }
  lathe([[0,1.463,0],[.18,1.463,0]],2,.8,.245);
  lathe([[.09,1.49,0],[.11,1.508,0],[.2,1.508,0],[.215,1.48,0],[.18,1.466,0],[.09,1.48,0],[.09,1.49,0]],1,.59,-.13);
  lathe([[0,1.512,0],[.045,1.512,0],[.05,1.47,0]],1);
}
function canLabel(i){
  const c=document.createElement('canvas');c.width=1536;c.height=1152;
  const g=c.getContext('2d'),paper='#fff3d8',ink=flavours[i][1];
  g.fillStyle=flavours[i][2];g.fillRect(0,0,c.width,c.height);
  function disc(x,y,r,color){
    g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
  }
  for(const x of [0,768]){
    disc(x+180,412,197,paper);disc(x+203,707,218,ink);disc(x+19,876,130,paper);
  }
  disc(1481,876,130,paper);
  g.textAlign='center';g.fillStyle=ink;
  g.font='900 144px Anybody, sans-serif';
  g.fillText($('[data-brand]').textContent,768,195,512);
  g.font='bold 46px Onest, sans-serif';g.fillText(nameOf(i),923,418,306);
  g.font='bold 32px Onest, sans-serif';g.fillText('330 ml',768,1050);
  g.font='bold 36px Onest, sans-serif';g.fillText('330 ml',183,430);
  let seed=9;const random=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let j=0;j<1250;j++){
    const x=random()*1536,y=random()*1152,r=1+random()**4*8;
    const bead=g.createRadialGradient(x-r*.3,y-r*.4,0,x,y,r);
    bead.addColorStop(0,'#fffc');bead.addColorStop(.28,'#fff2');bead.addColorStop(.78,'#34140044');bead.addColorStop(1,'#fffa');
    disc(x,y,r,bead);
  }
  return c;
}
const switcher=$('#model'),can=$('#can');
let renderCan;
if(!can.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'}))switcher.hidden=true;
addEventListener('gallerypreview',()=>{if(!switcher.hidden&&can.hidden)switcher.click()});
function flat(){
 $('figure').classList.remove('model');switcher.setAttribute('aria-pressed','false');can.hidden=true;
}
can.addEventListener('fallback',()=>{flat();switcher.hidden=true});
switcher.onclick=()=>{
 if(!can.hidden)return flat();
 try{
   can.hidden=false;
   renderCan??=viewer(can,canShader,canMesh,-.2,-.19,.53);
   if(!renderCan)return flat();
   $('figure').classList.add('model');switcher.setAttribute('aria-pressed','true');
   renderCan(canLabel(active),active);
 }catch(e){console.warn(e);flat();switcher.hidden=true}
};
new MutationObserver(()=>{if(renderCan&&!can.hidden)renderCan(canLabel(active),active,false)}).observe($('[data-brand]'),{childList:true});
function fitHeadline(){
 const title=$('h1');
 title.style.fontSize='';
 const space=$('.copy').clientWidth-parseFloat(getComputedStyle($('.copy')).paddingLeft)-parseFloat(getComputedStyle($('.copy')).paddingRight);
 if(title.scrollWidth>space+1)title.style.fontSize=(parseFloat(getComputedStyle(title).fontSize)*space/title.scrollWidth*.97)+'px';
}
addEventListener('resize',fitHeadline);
document.fonts.ready.then(fitHeadline);
