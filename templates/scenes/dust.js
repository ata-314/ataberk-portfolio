const dust=$('#dust'),brush=dust.getContext('2d');
const particles=Array.from({length:170},()=>[Math.random(),Math.random(),Math.random()]);
const still=matchMedia('(prefers-reduced-motion: reduce)');
let dustFrame=0,previous=0;
function sky(now){
  if(now-previous>40){
    previous=now;
    const w=dust.width,h=dust.height,t=now/1000;
    brush.clearRect(0,0,w,h);
    brush.fillStyle=['#ffd192','#c5ecff','#ff9368'][current];
    for(const [x,y,z] of particles){
      const x0=(x+t*(.005+z*.019)*(current===2?2:1))%1;
      const y0=(y+1+Math.sin(x*15+t*.33)*.025-t*.004*z+1000)%1;
      brush.globalAlpha=(.26+.18*Math.sin(t+x*40))*z;
      brush.beginPath();brush.arc(x0*w,y0*h,.45+z*z*1.85,0,Math.PI*2);brush.fill();
    }
  }
  dustFrame=requestAnimationFrame(sky);
}
function atmosphere(){
  cancelAnimationFrame(dustFrame);
  dust.width=Math.min(1600,dust.clientWidth);dust.height=Math.min(1100,dust.clientHeight);
  if(!still.matches&&!document.hidden&&!dialog.open)dustFrame=requestAnimationFrame(sky);
}
dialog.addEventListener('toggle',atmosphere);
still.addEventListener('change',atmosphere);
addEventListener('resize',atmosphere);
document.addEventListener('visibilitychange',atmosphere);
atmosphere();
