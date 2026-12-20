const rig=$('#rig'),mode=$('#mode');
let drawCamera;
function changeMode(equipment){
 stage.classList.toggle('equipment',equipment);
 rig.hidden=!equipment;
 [...mode.children].forEach((b,i)=>b.setAttribute('aria-pressed',equipment===(i===0)));
 if(equipment)paintScreen();
}
function paintScreen(){
 if(!drawCamera||rig.hidden)return;
 const still=photos[active];
 if(!still.complete){still.addEventListener('load',paintScreen,{once:true});return}
 if(!still.naturalWidth)return;
 const preview=document.createElement('canvas');preview.width=512;preview.height=300;
 const ctx=preview.getContext('2d');
 ctx.drawImage(still,0,0,512,300);
 ctx.strokeStyle='#ffffffb0';ctx.lineWidth=2;ctx.strokeRect(24,19,464,262);
 ctx.fillStyle='#e43315';ctx.fillRect(38,36,20,20);ctx.fillStyle='white';ctx.font='bold 25px monospace';ctx.fillText('REC',67,55);
 ctx.font='bold 22px monospace';ctx.fillText(projects[active][0].toUpperCase(),38,266);
 drawCamera(preview,active,false);
}
function filmOnly(){changeMode(false);mode.hidden=true}
function initCamera(){
 try{
  drawCamera=studio(rig,@model(Forma),{tilt:.30,roll:.09,azimuth:.81,drift:.22,fill:.95});
  if(!drawCamera)return;
  mode.hidden=false;
  rig.addEventListener('fallback',filmOnly);
  mode.firstChild.onclick=()=>changeMode(true);
  mode.lastChild.onclick=()=>changeMode(false);
  changeMode(true);
 }catch(error){console.warn(error);filmOnly()}
}
