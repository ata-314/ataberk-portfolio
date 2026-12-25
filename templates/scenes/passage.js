// A gold arch opens on the gallery. The iris is a cut-out in the foreground,
// so the space behind it never has to wait for an animation to finish.
exhibition.opening = function (motion) {
  const veil=$('#curtain'), signature=$('.signature');
  let start=0;
  const canvas=document.createElement('canvas');
  canvas.className='full';
  veil.prepend(canvas);
  const g=canvas.getContext('2d');
  veil.style.background='none';
  signature.style.position='relative';
  return function show(now,skip) {
    if(veil.hidden) return false;
    if(!start) start=now;
    const t=skip||motion.matches?1:clamp((now-start)/2020);
    if(t>=1) {
      veil.hidden=true;
      stage.classList.remove('entering');
      canvas.width=1; canvas.height=1;
      return false;
    }
    stage.classList.add('entering');
    const w=innerWidth,h=innerHeight;
    const scale=Math.min(1.6,devicePixelRatio,1900/Math.max(w,h));
    if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)) {
      canvas.width=Math.round(w*scale); canvas.height=Math.round(h*scale);
    }
    g.setTransform(scale,0,0,scale,0,0);
    g.clearRect(0,0,w,h);
    const r=Math.min(w*.34,h*.251);
    const open=ease(.29,.975,t);
    const radius=r+Math.pow(open,2.1)*(Math.hypot(w,h)*.82);
    const spring=h*.485;
    const arch=new Path2D();
    arch.moveTo(w/2-radius,spring+radius*1.23);
    arch.arc(w/2,spring,radius,Math.PI,Math.PI*2);
    arch.lineTo(w/2+radius,spring+radius*1.23);
    arch.closePath();
    const shadow=g.createRadialGradient(w*.5,spring,0,w*.5,spring,Math.max(w,h)*.72);
    shadow.addColorStop(0,'#302112'); shadow.addColorStop(.54,'#110e09'); shadow.addColorStop(1,'#080705');
    g.fillStyle=shadow; g.fillRect(0,0,w,h);
    g.save();
    g.globalCompositeOperation='destination-out';
    g.globalAlpha=ease(.26,.57,t);
    g.fill(arch); g.restore();
    const length=radius*(Math.PI+4.46);
    g.lineWidth=1.1; g.strokeStyle=getComputedStyle(stage).getPropertyValue('--accent');
    g.setLineDash([length*ease(0,.37,t),length]);
    g.shadowBlur=15; g.shadowColor='#f0b65f';
    g.stroke(arch); g.setLineDash([]);
    g.save();
    g.translate(w/2,spring); g.scale(1+6/radius,1+6/radius); g.translate(-w/2,-spring);
    g.globalAlpha=.32*ease(.12,.39,t); g.stroke(arch); g.restore(); g.shadowBlur=0;
    signature.style.opacity=String(ease(0,.12,t)*(1-ease(.24,.43,t)));
    signature.style.transform='translateY('+(12*(1-ease(0,.25,t)))+'px)';
    return true;
  };
};

exhibition.light = function () {
  const canvas=$('#light'), ctx=canvas.getContext('2d');
  const soft=surface(640,400), blur=soft.getContext('2d');
  const frame=surface(640,400), snapshot=frame.getContext('2d');
  let seed=702;
  function rnd() { seed=seed*16807%2147483647; return seed/2147483647 }
  const dust=Array.from({length:340},()=>[rnd()*Math.PI*2,rnd(),rnd(),rnd()]);
  let clear=true;
  function halo(x,y,r,k,color) {
    const grad=ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,color); grad.addColorStop(.34,'#c8773549'); grad.addColorStop(1,'#a86a2600');
    ctx.fillStyle=grad; ctx.globalAlpha=clamp(k);
    ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  function veil(source,k,w,h,x,y) {
    // A short zoom exposure restricted to the periphery. The centre stays sharp.
    const sw=soft.width, sh=Math.round(sw*h/w);
    if(soft.height!==sh) soft.height=frame.height=sh;
    snapshot.drawImage(source,0,0,sw,sh);
    blur.clearRect(0,0,sw,sh);
    for(let i=0;i<9;i++) {
      const progress=i/8, q=progress*.24*k;
      blur.globalAlpha=1/(i+1);
      blur.drawImage(frame,-q*x*sw/w,-q*y*sh/h,sw*(1+q),sh*(1+q));
    }
    const mask=blur.createRadialGradient(x*sw/w,y*sh/h,0,x*sw/w,y*sh/h,Math.max(sw,sh)*.54);
    mask.addColorStop(0,'#0000');mask.addColorStop(.24,'#0001');mask.addColorStop(1,'#000');
    blur.globalAlpha=1; blur.globalCompositeOperation='destination-in'; blur.fillStyle=mask;
    blur.fillRect(0,0,sw,sh);blur.globalCompositeOperation='source-over';
    ctx.globalAlpha=.85*k; ctx.drawImage(soft,0,0,w,h);
  }
  return function paint(p,source) {
    const w=canvas.width,h=canvas.height, r=Math.hypot(w,h);
    const first=p<.32, out=p>.75;
    const t=first?clamp((p-.106)/.121):out?clamp((p-.852)/.098):clamp((p-.416)/.129);
    const k=Math.sin(t*Math.PI)**2;
    const beams=ease(.77,.862,p)*(1-ease(.879,.917,p));
    if(!clear) ctx.clearRect(0,0,w,h);
    clear=true;
    if(reduce.matches||k+beams<.001) return;
    clear=false;
    const x=w*(first?.5:out?.45:.475),y=h*(w<h?.393:.455);
    ctx.save();
    if(k>.015) {
      veil(source,k,w,h,x,y);
      halo(x,y,r*.54,k*(first?.85:.65),first?'#fff6cfdf':'#ffc87da8');
      // The aperture passes the viewer as a pair of thin, broken gilt arcs.
      const radius=r*(.066+Math.pow(t,2.44)*.81);
      ctx.strokeStyle=first?'#fff0b9':'#eaa753';
      ctx.lineWidth=Math.max(.8,r*.0007);
      ctx.shadowBlur=12; ctx.shadowColor='#ffe6a6';
      for(let i=0;i<2;i++) {
        ctx.globalAlpha=k*(i?.32:.65);
        ctx.beginPath(); ctx.arc(x,y,radius+i*6,Math.PI*(1.09+t*.27),Math.PI*(1.91+t*.27));ctx.stroke();
        ctx.beginPath(); ctx.arc(x,y,radius+i*6,.1,.85*Math.PI);ctx.stroke();
      }
      ctx.shadowBlur=0;
      ctx.lineCap='round';
      for(const [angle,offset,size,speed] of dust) {
        const d=(offset+(.46+speed*.38)*t)%1;
        const dist=(.036+d*d*.69)*r;
        const streak=r*(.001+.022*speed*d*d)*k;
        const a=angle+.065*t, u=Math.cos(a),v=Math.sin(a);
        ctx.lineWidth=(.00038+.0012*size*size)*r;
        ctx.globalAlpha=clamp(k*1.3*d*(1-d)*3);
        ctx.strokeStyle=size>.72?'#fff6c6':'#d5974b';
        ctx.beginPath(); ctx.moveTo(x+dist*u,y+dist*v);
        ctx.lineTo(x+(dist+streak)*u,y+(dist+streak)*v); ctx.stroke();
      }
    }
    if(beams) {
      ctx.translate(w*.83,h*.08); ctx.rotate(.68);
      const pool=ctx.createLinearGradient(0,0,0,h);
      pool.addColorStop(0,'#ffda95'); pool.addColorStop(1,'#d8802200');
      ctx.fillStyle=pool;
      for(let j=0;j<35;j++) {
        ctx.globalAlpha=beams*(.014+.021*Math.sin(j*3.71)**2);
        const x0=Math.sin(j*7.7)*w*.11;
        ctx.beginPath(); ctx.moveTo(x0,-h*.28); ctx.lineTo(x0+w*.013,-h*.28);
        ctx.lineTo(x0*2.4+w*.06,h); ctx.lineTo(x0*2.4,h);ctx.fill();
      }
    }
    ctx.restore();
  };
};
