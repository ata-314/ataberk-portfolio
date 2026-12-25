// Continuous artwork for one turn around the 330 ml can. The seam is at the rear.
function canLabel(i){
  const c=document.createElement('canvas');c.width=2048;c.height=1350;
  const g=c.getContext('2d'),[name,ink,paint,shade,sun]=flavours[i],cream='#fff8df',blue='#083579';
  function text(str,x,y,px,width,weight=850,font='Onest',tracking=0){
    g.save();g.translate(x,y);g.font=weight+' '+px+'px '+font+', sans-serif';
    g.textAlign='center';g.letterSpacing=tracking+'px';
    g.scale(Math.min(width/g.measureText(str).width,1.35),1);g.fillText(str,0,0);g.restore();
  }
  const disk=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
  const wave=(y,h,n,color,offset)=>{
    g.fillStyle=color;g.beginPath();g.moveTo(0,1350);
    for(let x=0;x<=2048;x+=2)g.lineTo(x,y+h*Math.sin(n*x*Math.PI/1024+offset)+h*.31*Math.cos(n*x*Math.PI/512+.8));
    g.lineTo(2048,1350);g.fill();
  };
  g.fillStyle=paint;g.fillRect(0,0,c.width,c.height);
  // The fruit doubles as a setting sun, in the style of a screen-printed travel poster.
  for(const x of [0,1024,2048]){
    g.save();g.translate(x,825);
    for(let j=0;j<60;j++){
      g.rotate(Math.PI/30);g.fillStyle=sun;g.beginPath();
      g.moveTo(-4,-227);g.lineTo(0,j%2?-280:-331);g.lineTo(4,-227);g.fill();
    }
    disk(0,0,227,shade);disk(0,0,211,cream);disk(0,0,192,sun);
    g.fillStyle=shade;
    for(let j=0;j<11;j++){
      g.rotate(2*Math.PI/11);g.beginPath();g.moveTo(17,5);g.arc(0,0,182,.024,.54);g.closePath();g.fill();
      g.strokeStyle=cream;g.lineWidth=8;g.stroke();
    }
    disk(0,0,22,cream);g.restore();
  }
  wave(821,31,4,cream,1.2);wave(853,35,4,ink,1.35);
  wave(897,35,5,sun,0);wave(926,40,5,shade,.2);
  wave(986,48,3,cream,2);wave(1006,43,3,blue,1.8);wave(1055,34,3,ink,1.1);
  g.fillStyle=cream;
  for(const x of [0,1024,2048]){
    g.save();g.translate(x,0);g.rotate(-.036);
    text('S P A R K L I N G',0,108,37,372,800);
    g.save();g.translate(-25,373);g.transform(1,0,-.09,1,0,0);
    text(brandName(),0,0,267,654,900,'Anybody',-12);g.restore();
    text(tr?'MEYVELİ SODA':'FRUIT SODA',0,446,40,455,760,'Onest',5);g.restore();
    text(name.toLocaleUpperCase(tr?'tr':'en'),x,1164,73,592,900,'Anybody',-2);
    text('330 ml    /    11.16 FL OZ',x,1254,37,480,750,'Onest',1);
  }
  // Side panel and narrow registration stripes.
  g.fillStyle=cream;g.fillRect(1398,92,277,1167);
  g.fillStyle=blue;
  text(brandName(),1536,185,64,235,900,'Anybody',-3);
  text(name,1536,245,30,231);g.fillRect(1416,269,240,7);
  [tr?'İçindekiler':'Ingredients',...flavours[i][6].split(', '),tr?'Su, şeker':'Water, sugar',tr?'Karbondioksit':'Carbon dioxide','330 ml',tr?'Soğuk içiniz':'Serve chilled','ALU 41    ♻'].forEach((v,j)=>{
    text(v,1536,350+j*83,32,234,j?640:900);g.fillRect(1418,371+j*83,236,2);
  });
  for(let j=0;j<68;j++)g.fillRect(1423+j*3.35,1000,1+(j*7%5)*.48,153);
  text('8 691 030 007 30'+i,1536,1210,24,238,700,'monospace');
  g.save();g.translate(510,661);g.rotate(-Math.PI/2);g.fillStyle=cream;
  text('Nº 0'+(i+1)+'   •   '+name.toLocaleUpperCase(tr?'tr':'en'),0,0,72,1120,850,'Anybody',-2);g.restore();
  return c;
}

// Project a moving caustic field onto the actual mesh in view space.
// The water plane crosses the metal and the printed wrap at the same height.
const canRig={
  uniforms:`uniform vec3 lacquer; uniform float clock, waterline, submerged;`,
  surface:`
    if(vS==0 && mP.y<1.436 && mP.y>-1.42){
      base=mP.y>0.?lacquer:pow(texture(label,vec2(.45,.99)).rgb,vec3(2.2));
      metal=.23;rough=.225;
    }
    if(vS==1){
      base*=.965+.07*hash(floor(mP*610.));
      metal=.065;
      rough=.26;
    }`,
  light:`
    float edge=pow(1.-min(nv,1.),2.);
    vec3 key=normalize(vec3(-.63,.52,.55));
    diffuse*=vec3(.86,.83,.81)+vec3(.67,.62,.5)*max(0.,dot(n,key));
    specular+=vec3(.25,.49,.76)*edge+vec3(.035)*smoothstep(1.24,1.53,abs(mP.y));
    specular+=vec3(1.,.85,.58)*pow(max(dot(n,normalize(key+v)),0.),85.)*.5;
    float below=1.-smoothstep(waterline-.06,waterline+.06,vP.y);
    if(below>0.){
      vec2 q=vec2(vP.x-vP.y*.31+vP.z*.2,vP.y+.4*vP.z)*3.;
      q+=vec2(sin(q.y*1.62+clock),cos(q.x+clock*.76))*.44;
      float caustic=pow(1.-abs(sin(q.y*2.7+cos(q.x*2.+clock)+clock*.68)),7.);
      vec3 refraction=vec3(.24,.77,1.)*(.15+caustic*.87)*max(.1,n.y*.5+.6);
      diffuse=mix(diffuse,diffuse*vec3(.66,.91,1.)+base*refraction,below);
      specular+=below*(vec3(.02,.18,.34)*edge+refraction*.12);
      emit+=below*vec3(.0,.014,.034)*submerged;
    }`,
  bind(gl,loc,o){
    gl.uniform3fv(loc('lacquer'),o?.lacquer||[1,.08,.01]);
    gl.uniform1f(loc('clock'),o?.clock||0);
    gl.uniform1f(loc('waterline'),o?.waterline??-5);
    gl.uniform1f(loc('submerged'),o?.submerged||0);
  }
};
