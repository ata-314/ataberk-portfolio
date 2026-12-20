// Rotate actual perpendicular faces around a shared vertical axis. Each face
// clips the same viewport-sized image, keeping the subject in register.
const motion=matchMedia('(prefers-reduced-motion: reduce)'),stage=$('main'),play=$('#play');
let playing=!motion.matches,inView=false,timer,progress;
function shutters(from,to,direction){
 const rack=$('#rack');
 rack.replaceChildren();
 if(motion.matches||dialog.open||!inView||from===to)return;
 const width=stage.clientWidth,height=stage.clientHeight,n=width<720?6:10;
 const depth=width/n/2;
 const poses=[from,to].map(img=>getComputedStyle(img).objectPosition);
 for(let j=0;j<n;j++){
  const blade=document.createElement('div');
  blade.style.width=width/n+.55+'px';blade.style.left=width*j/n+'px';
  blade.style.transformOrigin='50% 50% -'+depth+'px';
  [from,to].forEach((photo,i)=>{
    const face=document.createElement('div'),image=photo.cloneNode();
    image.className='';image.alt='';
    Object.assign(image.style,{width:width+'px',height:height+'px',left:-width*j/n+'px',objectPosition:poses[i]});
    face.style.transform='translateZ(-'+depth+'px) rotateY('+(i*direction*90)+'deg) translateZ('+depth+'px)';
    face.append(image);blade.append(face);
  });
  rack.append(blade);
  const rotation=blade.animate([
   {transform:'rotateY(0)'},{transform:'rotateY('+(-direction*90)+'deg)'}
  ],{duration:790,delay:(direction>0?j:n-j-1)*43,easing:'cubic-bezier(.7,.02,.2,1)',fill:'both'});
  rotation.onfinish=()=>blade.remove();
 }
}
function schedule(){
 clearTimeout(timer);progress?.cancel();
 play.textContent=playing?'Ⅱ':'▶';
 play.setAttribute('aria-label',playing?play.dataset.pause:play.dataset.play);
 $('h1').setAttribute('aria-live',playing?'off':'polite');
 if(!inView||document.hidden||dialog.open||!playing)return;
 progress=$('#elapsed').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:7200,fill:'both'});
 timer=setTimeout(()=>select(active+1,true),7200);
}
play.onclick=()=>{playing=!playing;schedule()};
motion.addEventListener('change',()=>{playing=!motion.matches;schedule()});
document.addEventListener('visibilitychange',schedule);
dialog.addEventListener('close',schedule);
new IntersectionObserver(([e])=>{inView=e.intersectionRatio>.45;schedule()},{threshold:[0,.45,1]}).observe(stage);

addEventListener('gallerypreview',()=>select(1));
