// ---- Sound effects: each one belongs to an effect or an action, and nothing plays while you simply browse.
// Big moments can use recorded sounds: put the files in sounds/ (portal.mp3, thunder.mp3, shield.mp3, snap.mp3,
// snapback.mp3) and list their names in RECORDED below. Until then, and for every small click, the browser makes the sound.
// Use only recordings that are free to use on a website (for example CC0), and keep each file short and under about 60 KB.
const RECORDED=[]; // e.g. ['portal','thunder','shield','snap','snapback']
const SFXBUF={},SFXLAST={};let SFXRV=null,SFXLOADED=false;
const sfxLoad=()=>{if(SFXLOADED||!RECORDED.length||location.protocol==='file:')return;SFXLOADED=true;let a;try{a=ac()}catch(e){return}
 RECORDED.forEach(n=>fetch('/sounds/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,no)=>a.decodeAudioData(b,ok,no))).then(buf=>{SFXBUF[n]=buf}).catch(()=>{}))};
if(snd)addEventListener('pointerdown',sfxLoad,{once:true,passive:true});
document.getElementById('snd').addEventListener('click',()=>{if(snd)sfxLoad()});

// A shared room reverb, generated once: a short decaying noise tail in stereo.
const sfxRoom=a=>{if(SFXRV)return SFXRV;const len=Math.floor(a.sampleRate*2.4),ir=a.createBuffer(2,len,a.sampleRate);
 for(let c=0;c<2;c++){const ch=ir.getChannelData(c);for(let j=0;j<len;j++)ch[j]=(Math.random()*2-1)*Math.pow(1-j/len,3.2)}
 const cv=a.createConvolver();cv.buffer=ir;const wet=a.createGain();wet.gain.value=.32;cv.connect(wet);wet.connect(MG);SFXRV=cv;return cv};
// Output node with optional pan and reverb send.
const sfxOut=(a,{pan=0,rv=.5,vol=1}={})=>{const g=a.createGain();g.gain.value=vol;let head=g;
 if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(MG);if(rv){const s=a.createGain();s.gain.value=rv;p.connect(s);s.connect(sfxRoom(a))}}
 else{g.connect(MG);if(rv){const s=a.createGain();s.gain.value=rv;g.connect(s);s.connect(sfxRoom(a))}}return head};
const nsrc=(a,t,dur,off)=>{const n=a.createBufferSource();n.buffer=noise(a);n.loop=true;n.start(t,off===undefined?Math.random()*1.5:off,dur+.05);return n};
const filt=(a,type,f,q)=>{const b=a.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;return b};
const tone=(a,t,type,f0,f1,dur,peak,at,out)=>{const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dur);env(a,g,t,peak,at,dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.05);return o};
// A burst of short, bright clicks: electric sparks.
const sparkBurst=(a,t,dur,dens,out,bright=4200)=>{const sr=a.sampleRate,len=Math.floor(sr*dur),b=a.createBuffer(1,len,sr),ch=b.getChannelData(0);
 for(let j=0;j<len;j++){const k=j/len,shape=Math.sin(Math.PI*Math.min(1,k*1.4));if(Math.random()<dens*shape){const L=8+Math.floor(Math.random()*90),amp=.5+Math.random()*.5;for(let m=0;m<L&&j+m<len;m++)ch[j+m]+=(Math.random()*2-1)*amp*Math.pow(1-m/L,2)}}
 const s=a.createBufferSource();s.buffer=b;const hp=filt(a,'highpass',bright*.4),pk=filt(a,'peaking',bright,1.2);pk.gain.value=6;s.connect(hp);hp.connect(pk);pk.connect(out);s.start(t)};

const SYNTH={
 // Portal opening: sparks swirl around you, then a whoosh pulls through.
 portal(a,t){const o=sfxOut(a,{rv:.6,vol:.9});let p=null;
  if(a.createStereoPanner){p=a.createStereoPanner();const l=a.createOscillator(),lg=a.createGain();l.frequency.value=2.2;lg.gain.value=.8;l.connect(lg);lg.connect(p.pan);l.start(t);l.stop(t+1.4);p.connect(o)}
  const sg=a.createGain();sg.gain.setValueAtTime(.0001,t);sg.gain.exponentialRampToValueAtTime(.55,t+.25);sg.gain.exponentialRampToValueAtTime(.0001,t+1.25);sg.connect(p||o);sparkBurst(a,t,1.2,.006,sg,5200);
  const n=nsrc(a,t,1.2),bp=filt(a,'bandpass',300,1.4),g=a.createGain();bp.frequency.setValueAtTime(300,t);bp.frequency.exponentialRampToValueAtTime(2600,t+.55);bp.frequency.exponentialRampToValueAtTime(500,t+1.1);env(a,g,t,.75,.45,1.15);n.connect(bp);bp.connect(g);g.connect(o);
  tone(a,t,'sine',55,92,1.1,.45,.3,o);tone(a,t+.02,'sawtooth',110,165,.9,.035,.4,o)},
 // Lightning: a sharp crack, then thunder rolling away.
 thunder(a,t){const o=sfxOut(a,{rv:.8,vol:1});
  const c=nsrc(a,t,.18),hp=filt(a,'highpass',900),cg=a.createGain();env(a,cg,t,1,.004,.18);c.connect(hp);hp.connect(cg);cg.connect(o);
  const n=nsrc(a,t,3.2),lp=filt(a,'lowpass',900,.7),g=a.createGain();lp.frequency.setValueAtTime(1200,t);lp.frequency.exponentialRampToValueAtTime(140,t+2.6);
  g.gain.setValueAtTime(.0001,t);let v=t+.05;g.gain.exponentialRampToValueAtTime(.9,v);
  for(let k=0;k<7;k++){const dt=.18+Math.random()*.35,lvl=.9*Math.pow(.72,k)*(.6+Math.random()*.6);v+=dt;g.gain.exponentialRampToValueAtTime(Math.max(.02,lvl),v)}g.gain.exponentialRampToValueAtTime(.0001,v+.8);
  n.connect(lp);lp.connect(g);g.connect(o);tone(a,t+.03,'sine',48,30,2.2,.6,.06,o)},
 // Hovering a skill panel: a short electric zap.
 zap(a,t){const o=sfxOut(a,{rv:.25,vol:.5,pan:Math.random()*.8-.4});sparkBurst(a,t,.28,.02,o,6000);tone(a,t,'square',140,90,.2,.05,.01,o)},
 // Recognition appearing: a ringing metal shield.
 shield(a,t){const o=sfxOut(a,{rv:.7,vol:.8});const f=420;
  [[1,.32,2.6],[2.32,.18,1.9],[4.25,.12,1.4],[6.63,.07,1.0],[9.38,.05,.7],[1.006,.2,2.8]].forEach(([m,pk,d])=>{tone(a,t,'sine',f*m,f*m*.995,d,pk,.003,o)});
  const n=nsrc(a,t,.08),bp=filt(a,'bandpass',2600,.9),g=a.createGain();env(a,g,t,.9,.002,.08);n.connect(bp);bp.connect(g);g.connect(o);tone(a,t,'sine',95,70,.35,.5,.004,o)},
 // Projects web: a quick zip as the lines spin out.
 zip(a,t){const o=sfxOut(a,{rv:.2,vol:.55,pan:-.3});const n=nsrc(a,t,.22),bp=filt(a,'bandpass',800,6),g=a.createGain();bp.frequency.setValueAtTime(700,t);bp.frequency.exponentialRampToValueAtTime(6000,t+.16);env(a,g,t,.9,.01,.22);n.connect(bp);bp.connect(g);g.connect(o);tone(a,t,'triangle',500,2400,.16,.05,.01,o)},
 // About display: a suit powering up, a rising whine with small servo blips.
 hud(a,t){const o=sfxOut(a,{rv:.35,vol:.6});const w=a.createOscillator(),wg=a.createGain(),lp=filt(a,'lowpass',2400);w.type='sawtooth';w.frequency.setValueAtTime(180,t);w.frequency.exponentialRampToValueAtTime(1500,t+.85);
  const vib=a.createOscillator(),vg=a.createGain();vib.frequency.value=11;vg.gain.value=14;vib.connect(vg);vg.connect(w.frequency);env(a,wg,t,.06,.6,1.05);w.connect(lp);lp.connect(wg);wg.connect(o);w.start(t);w.stop(t+1.1);vib.start(t);vib.stop(t+1.1);
  tone(a,t,'sine',90,180,.9,.25,.5,o);[.12,.3,.5,.95].forEach((d,i)=>tone(a,t+d,'square',1200+i*260,1200+i*260,.04,.03,.003,o))},
 // Stone found: a crystal chime over a low hum.
 crystal(a,t,f=880){const o=sfxOut(a,{rv:.7,vol:.7});[[1,.22,1.8],[1.003,.14,2],[2.01,.08,1.2],[3.99,.04,.8]].forEach(([m,pk,d])=>tone(a,t,'sine',f*m,f*m,d,pk,.004,o));tone(a,t,'sine',110,110,1.6,.12,.25,o);tone(a,t,'sine',110.6,110.6,1.6,.08,.25,o)},
 // The snap: a crisp finger snap, then dust sweeping away.
 snap(a,t){const o=sfxOut(a,{rv:.55,vol:1});
  const c=nsrc(a,t,.06,.1),bp=filt(a,'bandpass',2300,1.6),cg=a.createGain();env(a,cg,t,1.2,.002,.06);c.connect(bp);bp.connect(cg);cg.connect(o);tone(a,t,'sine',260,120,.05,.35,.002,o);
  const d=t+.12,sr=a.sampleRate,len=Math.floor(sr*3),b=a.createBuffer(2,len,sr);for(let ch=0;ch<2;ch++){const x=b.getChannelData(ch);for(let j=0;j<len;j++)if(Math.random()<.18)x[j]=(Math.random()*2-1)*(.3+Math.random()*.7)}
  const s=a.createBufferSource();s.buffer=b;const lp=filt(a,'lowpass',7000),g=a.createGain();lp.frequency.setValueAtTime(7000,d);lp.frequency.exponentialRampToValueAtTime(500,d+2.9);env(a,g,d,.28,.5,3);s.connect(lp);lp.connect(g);g.connect(o);s.start(d);
  tone(a,d,'sine',70,38,1.6,.35,.05,o)},
 // Snap back: the same sweep in reverse, swelling into a soft shimmer.
 snapback(a,t){const o=sfxOut(a,{rv:.65,vol:.9});const n=nsrc(a,t,2),bp=filt(a,'bandpass',400,1.2),g=a.createGain();bp.frequency.setValueAtTime(400,t);bp.frequency.exponentialRampToValueAtTime(4200,t+1.6);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.8,t+1.6);g.gain.exponentialRampToValueAtTime(.0001,t+1.75);n.connect(bp);bp.connect(g);g.connect(o);
  tone(a,t,'sine',40,80,1.6,.4,1.4,o);[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(a,t+1.62+i*.05,'sine',f,f,1.4,.08,.01,o))},
 // Opening a project brief: a short holographic blip.
 blip(a,t){const o=sfxOut(a,{rv:.3,vol:.5});[[880,1320,0],[1320,1760,.07]].forEach(([f0,f1,d])=>{const c=a.createOscillator(),m=a.createOscillator(),mg=a.createGain(),g=a.createGain();c.type='sine';c.frequency.setValueAtTime(f0,t+d);c.frequency.exponentialRampToValueAtTime(f1,t+d+.09);m.frequency.value=f0*1.5;mg.gain.value=f0*.6;m.connect(mg);mg.connect(c.frequency);env(a,g,t+d,.16,.004,.12);c.connect(g);g.connect(o);c.start(t+d);m.start(t+d);c.stop(t+d+.15);m.stop(t+d+.15)})}
};
// The minimum gap between two plays of the same sound, so quick hovers don't stack up.
const SFXGAP={zap:.45,zip:.6,blip:.15,crystal:.08};
// The core plays sounds through THEME.sfx (see play() in core/core.js).
const sfx=(name,arg)=>{if(!snd)return;let a;try{a=ac()}catch(e){return}
 // Before the first click or key press the browser keeps audio paused; skip rather than let sounds pile up and play at once later.
 if(a.state==='suspended'&&!(navigator.userActivation&&navigator.userActivation.isActive))return;const now=a.currentTime;if(SFXLAST[name]&&now-SFXLAST[name]<(SFXGAP[name]||.3))return;SFXLAST[name]=now;
 try{const t=now+.02,buf=SFXBUF[name];if(buf){const s=a.createBufferSource();s.buffer=buf;s.connect(sfxOut(a,{rv:.15,vol:1}));s.start(t)}else if(SYNTH[name])SYNTH[name](a,t,arg)}catch(e){}};
// The intro's pull-through whoosh.
const whoosh=(d=1.6)=>{if(!snd)return;try{const a=ac(),t=a.currentTime+.02;
 const n=a.createBufferSource();n.buffer=noise(a);const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(250,t);f.frequency.exponentialRampToValueAtTime(3200,t+d*.75);const g=a.createGain();env(a,g,t,.9,d*.35,d);n.connect(f);f.connect(g);g.connect(MG);n.start(t);n.stop(t+d+.05);
 const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(70,t);o.frequency.exponentialRampToValueAtTime(140,t+d);env(a,og,t,.55,d*.4,d);o.connect(og);og.connect(MG);o.start(t);o.stop(t+d+.05);
 const s2=a.createOscillator(),sg=a.createGain();s2.type='triangle';s2.frequency.setValueAtTime(660,t);s2.frequency.exponentialRampToValueAtTime(1320,t+d);env(a,sg,t,.06,d*.5,d);s2.connect(sg);sg.connect(MG);s2.start(t);s2.stop(t+d+.05)}catch(e){}};
// The low impact that lands as the sixth stone locks in the intro.
const boom=()=>{if(!snd)return;try{const a=ac(),t=a.currentTime+.02;const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(64,t);o.frequency.exponentialRampToValueAtTime(34,t+1.6);env(a,og,t,1,.02,1.8);o.connect(og);og.connect(MG);o.start(t);o.stop(t+1.9);
 const n=a.createBufferSource();n.buffer=noise(a);const f=a.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(1400,t);f.frequency.exponentialRampToValueAtTime(120,t+1.2);const g=a.createGain();env(a,g,t,.8,.01,1.3);n.connect(f);f.connect(g);g.connect(MG);n.start(t);n.stop(t+1.4)}catch(e){}};
THEME.sfx=sfx;
