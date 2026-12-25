// ---- Sound on moments only: nothing plays while you simply browse.
// Finding all six stones plays one short original fanfare. Every other sound belongs to an effect or animation.
const FINALE=()=>{if(!snd)return chime(1046);let a;try{a=ac()}catch(e){return}
 const hz=n=>293.66*Math.pow(2,n/12),t0=a.currentTime+.08,bus=a.createGain();bus.gain.value=1;
 const dl=a.createDelay(1);dl.delayTime.value=.32;const fb=a.createGain();fb.gain.value=.28;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;
 bus.connect(MG);bus.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(MG);
 const note=(t,f,d,pk)=>{[[1,'triangle',pk],[2,'sine',pk*.3]].forEach(([m,ty,g0])=>{const o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(g0,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.8);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.9)})};
 [0,3,7,10,12,15].forEach((n,i)=>note(t0+i*.12,hz(n),.25,.08));
 [0,7,12,16,19].forEach(n=>note(t0+.8,hz(n-12),1.6,.06));
 setTimeout(()=>{try{bus.disconnect();lp.disconnect()}catch(e){}},4500)};
