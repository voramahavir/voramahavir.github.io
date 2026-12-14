// ---- The stone score: an original generative score. A soft pad follows the realm you are in,
// ---- each stone has its own short melody, and finding all six plays the full theme once.
// Semitones from D4. Each motif: [note, beats].
const MOTIF=[[[12,.5],[16,.5],[19,1],[14,1]],[[0,.75],[7,.25],[5,.5],[3,1.5]],[[12,.25],[12,.25],[19,.5],[17,.5],[15,1.5]],[[7,1],[14,1],[19,2]],[[3,.5],[2,.5],[-2,.5],[5,1.5]],[[0,1],[4,.5],[7,.5],[12,2]]];
const CHORD=[[0,7,15],[0,7,16],[-2,5,15],[-5,2,10],[0,7,14],[-2,3,10],[-7,0,11]];
const hz=n=>293.66*Math.pow(2,n/12);
let SCO=null;
const scoreBus=a=>{if(SCO)return SCO;const out=a.createGain();out.gain.value=0;out.connect(MG);
 const dl=a.createDelay(1.5);dl.delayTime.value=.42;const fb=a.createGain();fb.gain.value=.32;const wet=a.createGain();wet.gain.value=.35;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;
 const mel=a.createGain();mel.gain.value=1;mel.connect(out);mel.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wet);wet.connect(out);
 const pf=a.createBiquadFilter();pf.type='lowpass';pf.frequency.value=700;pf.Q.value=.6;const pg=a.createGain();pg.gain.value=.022;pf.connect(pg);pg.connect(out);
 const pad=[];CHORD[0].forEach((n,i)=>[-6,6].forEach(dt=>{const o=a.createOscillator();o.type=i?'triangle':'sawtooth';o.frequency.value=hz(n-12);o.detune.value=dt;o.connect(pf);o.start();pad.push([o,i])}));
 const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=.07;lg.gain.value=260;lfo.connect(lg);lg.connect(pf.frequency);lfo.start();
 SCO={out,mel,pad,realm:-1,next:0,step:0,theme:0};return SCO};
const note=(a,t,f,d,pk=.07)=>{[[1,'triangle',pk],[2,'sine',pk*.3]].forEach(([m,ty,g0])=>{const o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(g0,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+d+.9);o.connect(g);g.connect(SCO.mel);o.start(t);o.stop(t+d+1)})};
const BEAT=60/76;
const scoreTick=()=>{
 const on=snd&&AC&&AC.state==='running'&&!document.hidden&&!document.getElementById('intro');
 if(!on){if(SCO&&AC)SCO.out.gain.setTargetAtTime(0,AC.currentTime,.4);return}
 const a=AC;scoreBus(a);SCO.out.gain.setTargetAtTime(1,a.currentTime,1.2);
 const r=REALM?REALM.realm():0;
 if(r!==SCO.realm){SCO.realm=r;const ch=CHORD[r];SCO.pad.forEach(([o,i])=>o.frequency.setTargetAtTime(hz(ch[i]-12),a.currentTime,.8));SCO.step=0;SCO.next=Math.max(SCO.next,a.currentTime+.6)}
 if(SCO.theme>a.currentTime)return;
 if(SCO.next<a.currentTime)SCO.next=a.currentTime+.1;
 while(SCO.next<a.currentTime+.6){
  if(r===0){SCO.next+=BEAT*4;break}
  const m=MOTIF[r-1];
  if(SCO.step>=m.length){SCO.step=0;SCO.next+=BEAT*4;continue}
  const [n,b]=m[SCO.step++];note(a,SCO.next,hz(n),b*BEAT,FOUND.has(r-1)?.085:.06);SCO.next+=b*BEAT}};
setInterval(scoreTick,200);
const THEME=()=>{if(!snd)return chime(1046);const a=ac();scoreBus(a);SCO.out.gain.setTargetAtTime(1,a.currentTime,.3);let t=a.currentTime+.15;const bt=BEAT*.6;
 MOTIF.forEach(m=>m.forEach(([n,b])=>{note(a,t,hz(n),b*bt,.09);note(a,t,hz(n-12),b*bt,.04);t+=b*bt}));
 [0,4,7,12].forEach(n=>note(a,t,hz(n),BEAT*3,.07));SCO.theme=t+BEAT*3;SCO.next=SCO.theme;SCO.step=0};
