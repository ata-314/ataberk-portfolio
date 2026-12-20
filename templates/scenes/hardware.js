// Studio key, rim lights and reflected strip boxes shared by both instruments.
const hardware=`
float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.00584))));}
void main(){
  int id=int(T.z+.5);
  vec3 n=normalize(N),v=normalize(vec3(0.,0.,9.52)-P);
  vec3 r=reflect(-v,n);
  float f=pow(1.-max(0.,dot(n,v)),3.);
  float soft=pow(max(0.,dot(r,normalize(vec3(-.35,.8,.5)))),5.);
  float strip=smoothstep(.78,.99,abs(r.x))*smoothstep(-.4,.3,r.y);
  float key=max(0.,dot(n,normalize(vec3(-.62,.87,.66))));
  float edge=max(0.,dot(n,normalize(vec3(.68,.5,-.48))));
  float seed=grain(gl_FragCoord.xy)-.5;
  vec3 base=vec3(.27,.28,.3);
  float metal=.45;
  if(id==1){base=vec3(.63,.65,.67);metal=1.;}
  if(id==2){base=vec3(.083,.089,.101);metal=.32;}
  if(id==3){base=vec3(.19,.2,.215);}
  if(id==5){base=vec3(1.,.21,.035);}
  if(id==6){base=vec3(.85,.84,.79);}
  if(id==7){
    float foil=sin(36.*P.y+sin(37.*P.x))+sin(48.*P.z+P.y*17.);
    base=vec3(.98,.55,.092)*(.92+.23*foil+seed*.18);metal=.8;
  }
  if(id==8){base=vec3(.09,.17,.36)+vec3(.04,.12,.18)*sin(r.z*6.);metal=.84;}
  if(id==10){base=vec3(.115);metal=.12;}
  vec3 rgb=base*(.49+.77*key)+metal*(.52*soft+.6*strip+.17*f)+vec3(.53,.65,.85)*edge*.44;
  rgb+=.024*seed;
  if(id==4){
    float a=dot(r,normalize(vec3(-.5,.6,.7)));
    float b=dot(r,normalize(vec3(.65,-.15,.6)));
    rgb=vec3(.026,.034,.05)+vec3(.05,.12,.19)*(.5+.5*sin(r.x*7.+r.y*5.));
    rgb+=pow(max(a,0.),18.)*vec3(.14,.44,.49)+pow(max(b,0.),35.)*vec3(.55,.22,.08);
    rgb+=.6*smoothstep(.97,.98,a)+f*.2;
  }
  if(id==9)rgb=texture(label,T.xy).rgb*1.12;
  color=vec4(rgb,1.);
}`;
