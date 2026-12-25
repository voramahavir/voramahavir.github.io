// Original title theme, played in the browser with Web Audio during the intro.
// Low strings, rising brass, timpani and a choir-like pad in D minor, landing on a big chord as the name appears.
// It plays only when the visitor chose sound. themeScore() returns a function that fades it out early.
function themeScore(){
 if(!snd)return ()=>{};
 let a;try{a=ac()}catch(e){return ()=>{}}
 const t0=a.currentTime+.05,out=a.createGain();out.gain.value=.9;
 // A short generated hall so the parts blend.
 let wet=null;try{const len=Math.floor(a.sampleRate*2.6),b=a.createBuffer(2,len,a.sampleRate);for(let c=0;c<2;c++){const ch=b.getChannelData(c);for(let j=0;j<len;j++)ch[j]=(Math.random()*2-1)*Math.pow(1-j/len,2.4)}
  wet=a.createConvolver();wet.buffer=b;const wg=a.createGain();wg.gain.value=.38;out.connect(wet);wet.connect(wg);wg.connect(MG)}catch(e){}
 out.connect(MG);
 const hz=m=>440*Math.pow(2,(m-69)/12);
 const nodes=[];const keep=n=>(nodes.push(n),n);
 // One voice: detuned saws through a low-pass filter with its own swell.
 const voice=(m,at,dur,{peak=.08,att=.3,rel=.6,cut=1800,cutTo=0,type='sawtooth',det=7,vib=0,q=.7}={})=>{
  const t=t0+at,f=a.createBiquadFilter(),g=a.createGain();f.type='lowpass';f.Q.value=q;f.frequency.setValueAtTime(cut,t);if(cutTo)f.frequency.linearRampToValueAtTime(cutTo,t+Math.min(att*1.5,dur));
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+att);g.gain.setValueAtTime(peak,t+Math.max(att,dur-rel));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  f.connect(g);g.connect(out);
  [-det,det,0].forEach(d=>{const o=keep(a.createOscillator());o.type=type;o.frequency.value=hz(m);o.detune.value=d;
   if(vib){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=5.2;lg.gain.value=vib;l.connect(lg);lg.connect(o.detune);l.start(t);l.stop(t+dur+.1)}
   o.connect(f);o.start(t);o.stop(t+dur+.1)})};
 // Timpani: a tuned thump with a little skin noise.
 const timp=(m,at,v=.7)=>{const t=t0+at,o=keep(a.createOscillator()),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(hz(m)*1.5,t);o.frequency.exponentialRampToValueAtTime(hz(m),t+.08);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+1.4);o.connect(g);g.connect(out);o.start(t);o.stop(t+1.5);
  const n=keep(a.createBufferSource());n.buffer=noise(a);const nf=a.createBiquadFilter();nf.type='bandpass';nf.frequency.value=180;nf.Q.value=1.2;const ng=a.createGain();ng.gain.setValueAtTime(.0001,t);ng.gain.exponentialRampToValueAtTime(v*.5,t+.004);ng.gain.exponentialRampToValueAtTime(.0001,t+.25);n.connect(nf);nf.connect(ng);ng.connect(out);n.start(t);n.stop(t+.3)};
 // Cymbal swell into the big chord.
 const swell=(at,d)=>{const t=t0+at,n=keep(a.createBufferSource());n.buffer=noise(a);const f=a.createBiquadFilter();f.type='highpass';f.frequency.value=5000;const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+d);g.gain.exponentialRampToValueAtTime(.0001,t+d+1.6);n.connect(f);f.connect(g);g.connect(out);n.start(t);n.stop(t+d+1.7)};
 // Choir-like pad: saws shaped by two vowel bands.
 const choir=(m,at,dur,pk=.05)=>{const t=t0+at,g=a.createGain(),f1=a.createBiquadFilter(),f2=a.createBiquadFilter();f1.type=f2.type='bandpass';f1.frequency.value=720;f2.frequency.value=1150;f1.Q.value=f2.Q.value=6;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(pk,t+1.1);g.gain.setValueAtTime(pk,t+dur-1.2);g.gain.exponentialRampToValueAtTime(.0001,t+dur);f1.connect(g);f2.connect(g);g.connect(out);
  [-9,0,9].forEach(d=>{const o=keep(a.createOscillator());o.type='sawtooth';o.frequency.value=hz(m);o.detune.value=d;o.connect(f1);o.connect(f2);o.start(t);o.stop(t+dur+.1)})};

 // 0.0s: low strings rise out of silence (D and A).
 voice(38,0,7.2,{peak:.07,att:1.6,rel:2.4,cut:280,cutTo:1300,det:9,vib:6});voice(45,0,7.2,{peak:.05,att:1.8,rel:2.4,cut:300,cutTo:1200,det:8,vib:6});
 // Timpani pulse that speeds up toward the reveal.
 [[0,.55],[1.1,.45],[1.7,.5],[2.05,.55],[2.3,.6],[2.45,.65]].forEach(([s,v])=>timp(38,s,v));
 // 0.6s: the brass line climbs: D F G B-flat, then settles on A.
 [[62,.6,.5],[65,1.05,.42],[67,1.42,.4],[70,1.78,.55],[69,2.25,.45]].forEach(([m,s,d])=>voice(m,s,d+.25,{peak:.075,att:.06,rel:.2,cut:700,cutTo:2600,det:5,q:1.2}));
 [[50,.6,.5],[53,1.05,.42],[55,1.42,.4],[58,1.78,.55],[57,2.25,.45]].forEach(([m,s,d])=>voice(m,s,d+.25,{peak:.05,att:.06,rel:.2,cut:500,cutTo:1600,det:5}));
 // 1.6s: voices enter underneath.
 choir(62,1.6,5.6,.035);choir(65,1.9,5.3,.03);
 swell(1.9,.75);
 // 2.65s: the big chord as the name lands: D minor with an added ninth, across the orchestra.
 timp(38,2.65,.95);timp(26,2.66,.6);
 [38,45,50,57,62,65,69,76].forEach((m,i)=>voice(m,2.65,4.6,{peak:i<3?.07:.05,att:.05,rel:3.2,cut:900,cutTo:3200,det:6,vib:i>4?5:0}));
 choir(69,2.65,4.4,.04);choir(74,2.75,4.2,.025);
 // A final soft lift before the portal opens.
 [[74,4.0,.9],[76,4.45,1.6]].forEach(([m,s,d])=>voice(m,s,d,{peak:.04,att:.12,rel:.8,cut:1800,type:'triangle',det:3,vib:8}));
 return ()=>{try{const t=a.currentTime;out.gain.cancelScheduledValues(t);out.gain.setValueAtTime(out.gain.value,t);out.gain.exponentialRampToValueAtTime(.0001,t+.6);setTimeout(()=>{nodes.forEach(n=>{try{n.stop()}catch(e){}});try{out.disconnect()}catch(e){}},800)}catch(e){}}
}
