const probe=$('#scout'),approach=$('#approach');
function onSurface(){
 approach.hidden=true;
 const title=$('#vela h2');
 if(title){
   const heading=document.createElement('h1');
   heading.innerHTML=title.innerHTML;title.replaceWith(heading);
 }
 update();
}
try{
 const renderProbe=studio(probe,@model(Scout),{tilt:.36,roll:.34,azimuth:-.39,drift:.25,fill:.95});
 if(renderProbe){
   approach.hidden=false;
   renderProbe(new ImageData(1,1),0);
   probe.addEventListener('fallback',onSurface);
   update();
 }else onSurface();
}catch(error){console.warn(error);onSurface()}
