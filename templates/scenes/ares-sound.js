// The six regions are an original Sound effects reel. No synthetic tones.
// Slow gain ramps let the air in the valley blend into the resonance below.
// Original instrumental soundtrack generated with Sound. A crossfaded 65s
// loop runs independently of the environmental panner so the stereo field
// remains stable as the visitor drags the camera.
const musicPack='@mesh(AresScore)';
function soundscape(button){
 let score,scoreGain,tone;
 let ctx,bank,master,filter,pan,layers=[],ready=false,on=false,busy=false,previous=null,cueTime=-4;
 const regions=[[.76,9.85],[10.24,18.89],[19.006,22.93],[23,26.8],[27,31.57],[32,35.74]];
 function voice(index,level,loop=false,rate=1){
   const source=ctx.createBufferSource(),gain=ctx.createGain(),[start,end]=regions[index];
   source.buffer=bank;source.loop=loop;source.loopStart=start;source.loopEnd=end;source.playbackRate.value=rate;
   source.connect(gain);gain.connect(index<2?filter:pan);gain.gain.value=level;
   if(loop)source.start(0,start);else source.start(0,start,end-start);
   return {source,gain:gain.gain}
 }
 function cue(index,volume,rate=1){
   if(!ready||!on||ctx.currentTime-cueTime<.29)return;
   voice(index,volume*.69,false,rate);cueTime=ctx.currentTime
 }
 const set=(param,value,time=.11)=>param.setTargetAtTime(value,ctx.currentTime,time);
 function label(){
   button.setAttribute('aria-pressed',String(on));
   $('#sound span').textContent=tr?(on?'Ses açık':'Ses kapalı'):(on?'Sound on':'Sound off')
 }
 async function toggle(){
   if(busy)return;
   busy=true;
   try{
     if(!ctx)ctx=new AudioContext();
     if(!ready){
       await ctx.resume();
       [bank,score]=await Promise.all([audioPack,musicPack].map(data=>ctx.decodeAudioData(unb64(data).buffer)));
       master=ctx.createGain();master.gain.value=0;
       const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-10;limiter.ratio.value=7;
       master.connect(limiter);limiter.connect(ctx.destination);
       const player=ctx.createBufferSource();player.buffer=score;player.loop=true;
       tone=ctx.createBiquadFilter();tone.type='lowpass';tone.frequency.value=8800;tone.Q.value=.31;
       scoreGain=ctx.createGain();scoreGain.gain.value=0;
       player.connect(tone);tone.connect(scoreGain);scoreGain.connect(master);
       player.start();
       pan=ctx.createStereoPanner();pan.connect(master);
       filter=ctx.createBiquadFilter();filter.type='lowpass';filter.connect(pan);
       layers=[voice(0,0,true),voice(1,0,true),voice(5,0,true)];ready=true
     }
     await ctx.resume();on=!on;
     set(master.gain,on?.79:0,.05);label();
     if(on&&inspection)cue(2,.61);
     if(on&&active===1)cue(3,1.78);
     if(on&&active===5)cue(4,.62);
     if(!on)setTimeout(()=>{if(!on)ctx.suspend()},360)
   }catch(e){button.querySelector('span').textContent=tr?'Tekrar dene':'Retry';console.warn(e.message)}
   finally{busy=false}
 }
 button.onclick=toggle;
 document.addEventListener('visibilitychange',()=>{if(ctx&&on)document.hidden?ctx.suspend():ctx.resume()});
 return {cue,update(s,speed,turn,x){
   if(!ready||!on||ctx.state!=='running')return;
   const inside=smooth(.35,1.18,s),jump=smooth(2,2.53,s)*(1-smooth(3.1,3.68,s));
   const velocity=min(1,speed+.54*turn);
   const bloom=smooth(3.53,4.97,s);
   set(scoreGain.gain,.94+.14*bloom-.22*jump-.17*detail-.13*velocity,.36);
   set(tone.frequency,11800-5100*inside-3600*jump+7100*bloom-5200*detail+2300*velocity,.33);
   set(layers[0].gain,(1-inside)*4.45+.38+velocity*.81+detail*.93);
   set(layers[1].gain,.018+.129*inside+.059*jump+.134*detail);
   set(layers[2].gain,velocity*1.72+jump*.71+detail*.36);
   set(layers[1].source.playbackRate,.73+.08*inside+.27*jump+.083*sin(s*3));
   set(layers[2].source.playbackRate,.75+.64*velocity);
   set(filter.frequency,max(560,4300-3070*inside+6700*velocity-2380*detail));
   set(pan.pan,max(-.82,min(.82,x*.62)),.17);
   if(previous!==null){
     for(const [k,i,g] of [[.27,2,1.14],[1.07,3,1.72],[2.28,5,1.42],[2.96,2,.83],[3.69,4,.62],[4.46,5,1.85],[4.84,4,.53]]){
       if((previous<k)!==(s<k))cue(i,g,s>previous?1:.78)
     }
   }
   previous=s
 }}
}
