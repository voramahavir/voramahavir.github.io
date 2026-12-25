// ---- Wizard sounds, all made by the browser (no recordings): a harp, a page turning and a soft shimmer.
// ---- Sound is off until the visitor turns it on (the intro's "Open with sound" or the Sound button).
// The core asks for 'blip' (a small pluck); the intro asks for 'open'; js/art.js asks for 'page' when a project opens.
{
 let RV=null;
 // a stone hall: a long, soft reverb tail made once from decaying noise
 const hall=a=>{if(RV)return RV;const len=Math.floor(a.sampleRate*3.2),ir=a.createBuffer(2,len,a.sampleRate);
  for(let c=0;c<2;c++){const ch=ir.getChannelData(c);for(let j=0;j<len;j++)ch[j]=(Math.random()*2-1)*Math.pow(1-j/len,3.6)}
  const cv=a.createConvolver();cv.buffer=ir;const wet=a.createGain();wet.gain.value=.4;cv.connect(wet);wet.connect(MG);RV=cv;return cv};
 const out=(a,vol=1,rv=.6,pan=0)=>{const g=a.createGain();g.gain.value=vol;let n=g;
  if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=pan;g.connect(p);n=p}
  n.connect(MG);const s=a.createGain();s.gain.value=rv;n.connect(s);s.connect(hall(a));return g};
 // one harp string: a bright attack that mellows as it rings
 const pluck=(a,t,f,vol=.22,pan=0)=>{const o=out(a,vol,.7,pan),lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(f*6,t);lp.frequency.exponentialRampToValueAtTime(f*1.5,t+1.2);lp.connect(o);
  [[1,'triangle',1],[2,'sine',.35],[3,'sine',.12]].forEach(([m,ty,pk])=>{const v=a.createOscillator(),g=a.createGain();v.type=ty;v.frequency.value=f*m;env(a,g,t,pk,.004,2.2/m+.4);v.connect(g);g.connect(lp);v.start(t);v.stop(t+2.8)})};
 // a page turning: a quick sweep of filtered air
 const page=(a,t,vol=.5)=>{const n=a.createBufferSource();n.buffer=noise(a);const bp=a.createBiquadFilter(),g=a.createGain(),o=out(a,vol,.25,(Math.random()-.5)*.4);
  bp.type='bandpass';bp.Q.value=1.4;bp.frequency.setValueAtTime(900,t);bp.frequency.exponentialRampToValueAtTime(3800,t+.18);bp.frequency.exponentialRampToValueAtTime(1600,t+.36);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.7,t+.05);g.gain.exponentialRampToValueAtTime(.25,t+.2);g.gain.exponentialRampToValueAtTime(.0001,t+.42);
  n.connect(bp);bp.connect(g);g.connect(o);n.start(t,Math.random()*2,.5)};
 // a shimmer: high, slow-blooming tones that drift
 const shimmer=(a,t,dur=2.2,vol=.07)=>{for(let j=0;j<7;j++){const f=1760*Math.pow(2,[0,4,7,9,12,16,19][j]/12),o=a.createOscillator(),g=a.createGain(),lf=a.createOscillator(),lg=a.createGain();
  o.type='sine';o.frequency.value=f;lf.frequency.value=4+j*.7;lg.gain.value=f*.004;lf.connect(lg);lg.connect(o.frequency);
  const s=t+j*.09;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(vol,s+.5);g.gain.exponentialRampToValueAtTime(.0001,s+dur);
  o.connect(g);g.connect(out(a,1,.9,(j/6-.5)*.8));o.start(s);lf.start(s);o.stop(s+dur+.1);lf.stop(s+dur+.1)}};
 const SCALE=[587,659,740,880,988,1175,1319]; // D major pentatonic, rising
 const sfx=(name,arg)=>{if(!snd)return;let a;try{a=ac()}catch(e){return}const t=a.currentTime+.02;
  if(name==='blip')pluck(a,t,SCALE[2+Math.floor(Math.random()*3)],.14);
  else if(name==='page'){page(a,t);pluck(a,t+.12,SCALE[3],.09);pluck(a,t+.22,SCALE[5],.08)}
  else if(name==='rune'){const n=Math.max(1,Math.min(6,+arg||1));pluck(a,t,SCALE[n-1],.2);pluck(a,t+.09,SCALE[n]*1.0,.12);shimmer(a,t+.05,1.1,.035)}
  else if(name==='open'){page(a,t,.6);SCALE.forEach((f,i)=>pluck(a,t+.25+i*.13,f,.18,(i/6-.5)*.6));shimmer(a,t+1.1);pluck(a,t+1.35,SCALE[0]/2,.2)}};
 THEME.sfx=sfx; // js/art.js plays 'page' when a project opens
}
