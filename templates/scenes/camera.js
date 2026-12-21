// Monitor picture for the Forma camera: the active still with frame lines, REC and the project name.
function monitorPicture(i){
 const still=photos[i],c=document.createElement('canvas');c.width=640;c.height=376;
 const g=c.getContext('2d');g.fillStyle='#050505';g.fillRect(0,0,640,376);
 if(still.complete&&still.naturalWidth){
  const s=Math.max(640/still.naturalWidth,376/still.naturalHeight),w=still.naturalWidth*s,h=still.naturalHeight*s;
  g.drawImage(still,(640-w)/2,(376-h)/2,w,h);
 }
 g.strokeStyle='#ffffffa0';g.lineWidth=2;g.strokeRect(30,24,580,328);
 g.fillStyle='#ff3b1f';g.beginPath();g.arc(52,50,9,0,7);g.fill();
 g.fillStyle='#fff';g.font='bold 22px monospace';g.fillText('REC',70,58);
 g.fillText('T1.5  35mm  ISO 800',360,58);
 g.font='bold 24px monospace';g.fillText(projects[i][0].toUpperCase()+'  0'+(i+1),48,334);
 return c;
}
