// Printed label for the Zesto can: brand, flavour, sun discs and a barcode, wrapped once around the body.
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
  g.font='900 137px Anybody, sans-serif';
  g.fillText(brandName(),768,226,488);
  g.font='bold 46px Onest, sans-serif';g.fillText(nameOf(i),911,418,293);
  g.font='bold 32px Onest, sans-serif';g.fillText('330 ml',768,1050);
  g.font='bold 36px Onest, sans-serif';g.fillText('330 ml',183,430);
  g.font='bold 23px Onest,sans-serif';
  g.fillText('S P A R K L I N G   /   0'+(i+1),768,280);
  g.fillStyle=paper;g.fillRect(1362,462,161,191);
  g.fillStyle=ink;
  for(let k=0;k<36;k++)g.fillRect(1372+k*3.86,480,k%3===0?3:1.5,143);
  g.font='bold 12px monospace';g.fillText('330 00'+(i+1)+'  026',1443,640);
  return c;
}
