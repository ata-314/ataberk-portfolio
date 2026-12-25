// The room, the wall painting and the velvet barrier have separate depths.
// Work in a 1600 × 1000 composition, keeping the paintings in their own aspect.
function surface(w,h) {
  const c=document.createElement('canvas');
  c.width=w;
  c.height=h;
  return c;
}
function barrier() {
  const c=surface(3200,480), g=c.getContext('2d');
  g.scale(2,2);
  function stops(gradient,colors) {
    colors.forEach((s,i)=>gradient.addColorStop(i/(colors.length-1),s));
    return gradient;
  }
  const brass=['#2a1808','#886131','#ffdf91','#916027','#402812','#241306','#7b5124'];
  for(let x=-75;x<1800;x+=250) {
    g.save();
    g.translate(x,0);
    g.fillStyle='#160a05aa';
    g.beginPath(); g.ellipse(9,211,66,5,0,0,7); g.fill();
    g.beginPath(); g.moveTo(0,41); g.quadraticCurveTo(125,126,250,41);
    g.lineWidth=10; g.strokeStyle='#280809'; g.stroke();
    g.translate(0,-3);
    g.lineWidth=4; g.strokeStyle='#64191c'; g.stroke();
    g.lineWidth=1.5; g.strokeStyle='#b85d47'; g.stroke();
    g.translate(0,3);
    function band(y,w,h) {
      g.fillStyle=stops(g.createLinearGradient(-w,0,w,0),brass);
      g.fillRect(-w,y,w*2,h);
      g.fillStyle='#f7d49070'; g.fillRect(-w,y,2*w,1.5);
    }
    band(40,7,165); band(44,12,4); band(49,9,8); band(182,9,13);
    band(193,16,6); band(198,24,5); band(202,35,9);
    g.fillStyle=stops(g.createRadialGradient(-6,23,1,0,30,17),['#fffadb','#edc374','#704418','#321605','#835621']);
    g.beginPath(); g.arc(0,30,16,0,7); g.fill();
    g.restore();
  }
  return c;
}
exhibition.roomRenderer = function () {
  const canvas=$('#museum'), g=canvas.getContext('2d',{alpha:false});
  const wall=$('#gallery'), ropes=barrier();
  const night=surface(wall.naturalWidth,wall.naturalHeight);
  const n=night.getContext('2d');
  n.drawImage(wall,0,0);
  // Moonlight in the side windows, warm reflected light on the stone.
  const pixels=n.getImageData(0,0,night.width,night.height);
  const data=pixels.data;
  for(let i=0;i<data.length;i+=4) {
    const x=i/4%night.width/night.width, y=Math.floor(i/4/night.width)/night.height;
    const windowLight=(x<.17 && y<.54)?ease(205,253,data[i+2]):0;
    const light=.11+.48*Math.exp(-11*((x-.42)**2+(y-.56)**2));
    data[i]=data[i]*light+windowLight*12;
    data[i+1]=data[i+1]*light*.83+windowLight*47;
    data[i+2]=data[i+2]*light*.64+windowLight*100;
  }
  n.putImageData(pixels,0,0);
  // A bronze oil lamp remains lit in front of the second canvas.
  const lamp=surface(400,590), l=lamp.getContext('2d');
  const halo=l.createRadialGradient(200,194,0,200,194,190);
  halo.addColorStop(0,'#fff8caed'); halo.addColorStop(.09,'#ffaf506e');
  halo.addColorStop(.39,'#ee853330'); halo.addColorStop(1,'#fc762200');
  l.fillStyle=halo; l.fillRect(0,0,400,400);
  const bronze=l.createLinearGradient(194,0,208,0);
  bronze.addColorStop(0,'#110a05'); bronze.addColorStop(.4,'#91532d'); bronze.addColorStop(.7,'#311906');
  l.fillStyle=bronze; l.fillRect(194,220,12,325);
  l.strokeStyle='#1f1006'; l.lineWidth=6;
  l.stroke(new Path2D('M156 577 Q196 574 200 509 Q204 574 244 577 M200 528 V584'));
  l.fillStyle='#f7872c';
  l.fill(new Path2D('M197 207 Q177 199 205 154 C196 184 230 190 197 207'));
  l.fillStyle='#ffffda';
  l.fill(new Path2D('M197 208 Q185 201 201 174 Q214 195 197 208'));
  l.fillStyle='#241609';
  l.fill(new Path2D('M150 206 Q200 260 250 206 Z'));
  l.strokeStyle='#ce8845'; l.lineWidth=3;
  l.beginPath(); l.ellipse(200,206,49,5,0,0,7); l.stroke();
  const darkRope=surface(ropes.width,ropes.height), r=darkRope.getContext('2d');
  r.drawImage(ropes,0,0); r.globalCompositeOperation='source-atop';
  r.fillStyle='#0a0400aa'; r.fillRect(0,0,ropes.width,ropes.height);

  return function paint(p,dx,dy,detail) {
    const w=canvas.width, h=canvas.height, aspect=w/h;
    const end=p>.55, art=works[+end];
    const t=end?1-ease(.824,.99,p):ease(.022,.29,p);
    const m=ease(1.29,.52,aspect);
    const H=Math.max(h,w/1.78)*mix(1,.8,m), W=Math.max(w,H*mix(1.6,.96,m));
    const base=Math.min(.862*H,(end?.88:.968)*w);
    const target=h*(end?mix(2.05,1.30,m):mix(4.18,2.95,m));
    const width=base*Math.pow(target/base,t);
    const zoom=width/base;
    const height=width*art.naturalHeight/art.naturalWidth;
    const x=w/2-width*mix(.5,end?.55:.514,t)+dx*18*(1-t);
    const y=mix(h*mix(.386,.4,m),h*mix(.5,.43,m),t)-height*mix(.5,end?.505:.617,t)+dy*10*(1-t);
    if(detail) {
      const [u,v,scale]=detail;
      const centre=.5-.07*m;
      const size=Math.max(scale*h*(1-.30*m),w/Math.min(u,1-u)/2,
        h*centre/(v*.657),h*(1-centre)/((1-v)*.657));
      g.drawImage(art,w/2-size*u,h*(.5-.07*m)-size*.657*v,size,size*.657);
      return;
    }
    g.fillStyle='#160f08'; g.fillRect(0,0,w,h);
    if(zoom<3.7) {
      g.drawImage(end?night:wall,x+width/2-W*zoom/2,y+height/2-.386*H*zoom,W*zoom,H*zoom);
    }
    g.save();
    g.translate(x,y); g.scale(width/1150,height/751);
    // Follow the painted meander around Raphael's lunette.
    if(!end) {
      g.beginPath(); g.moveTo(48,734); g.lineTo(48,473);
      g.ellipse(575,473,527,475,0,Math.PI,2*Math.PI);
      g.lineTo(1102,734); g.closePath();
      g.shadowColor='#371707b3'; g.shadowBlur=12; g.shadowOffsetY=4;
      g.fillStyle='#512806'; g.fill(); g.shadowBlur=0; g.shadowOffsetY=0;
      g.clip();
    } else {
      g.shadowColor='#100602'; g.shadowBlur=18; g.shadowOffsetY=9;
      g.fillStyle='#110704'; g.fillRect(-24,-24,1198,799); g.shadowBlur=0; g.shadowOffsetY=0;
      for(const [d,color] of [[22,'#6a421b'],[19,'#271002'],[16,'#503319'],[8,'#211306'],[5,'#81572a']]) {
        g.fillStyle=color; g.fillRect(-d,-d,1150+d*2,751+d*2);
      }
    }
    g.drawImage(art,0,0,1150,751);
    if(!end) {
      g.globalCompositeOperation='multiply';
      g.fillStyle='rgba(182,138,102,.16)'; g.fillRect(0,0,1150,751);
      g.globalCompositeOperation='source-over';
      const beam=g.createLinearGradient(0,330,210,60);
      beam.addColorStop(0,'#fff6d908'); beam.addColorStop(.36,'#fff6d92e'); beam.addColorStop(.42,'#fff6d91a'); beam.addColorStop(.72,'#fff6d906'); beam.addColorStop(1,'#fff6d900');
      g.globalAlpha=1-t; g.fillStyle=beam; g.fillRect(0,0,1150,751);
    } else {
      g.fillStyle='rgba(18,7,1,'+(.18*(1-t))+')'; g.fillRect(0,0,1150,751);
    }
    g.restore();
    if(end&&zoom<2.9) {
      const size=H*zoom*(1+.12*(zoom-1));
      const cx=w*.5-size*mix(.345,.222,m)+dx*25;
      g.drawImage(lamp,cx-size*.13,h*.5-size*.006+dy*16,size*.26,size*.384);
    }
    const near=zoom/(1-.65*(zoom-1));
    if(zoom<1.63) {
      const rw=Math.max(w,H*mix(1.6,1.04,m))*near;
      g.drawImage(end?darkRope:ropes,(w-rw)*.5+dx*38,h*.5+near*h*mix(.222,.127,m)+dy*24,rw,rw*.15);
    }
    if(m) {
      const shade=g.createLinearGradient(0,0,0,h);
      shade.addColorStop(0,'#110d09'); shade.addColorStop(.12,'#110d09'); shade.addColorStop(.29,'#110d0900');
      shade.addColorStop(.73,'#110d0900'); shade.addColorStop(.89,'#110d09');
      g.globalAlpha=m*(1-t); g.fillStyle=shade; g.fillRect(0,0,w,h); g.globalAlpha=1;
    }
  };
};
