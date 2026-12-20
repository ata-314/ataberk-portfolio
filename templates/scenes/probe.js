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
 const renderProbe=viewer(probe,hardware,'@mesh(Scout)',.36,.34,.448,-.39,.25);
 if(renderProbe){
   approach.hidden=false;
   renderProbe(new ImageData(1,1),0);
   probe.addEventListener('fallback',onSurface);
   update();
 }else onSurface();
}catch(error){console.warn(error);onSurface()}
