// Shared by every theme: the section slots and nav, motion and sound settings, found items, basic sounds and canvas sparks.
// Load the theme's theme.js (THEME) before this file.
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease=t=>1-(1-t)**3;
// Visitors can pause ambient motion with the Motion button; the choice is remembered. RM is the system setting.
let CALM=false;try{CALM=localStorage.getItem('calm')==='1'}catch(e){}
const still=()=>RM||CALM;
{const h=document.documentElement;h.classList.toggle('calm',CALM);
 addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('mot');if(!b)return;
  const lab=()=>{b.setAttribute('aria-pressed',String(!still()));b.title=still()?'Motion off':'Motion on'};lab();
  if(RM){b.disabled=true;b.title='Motion is reduced by your system setting'}
  b.addEventListener('click',()=>{CALM=!CALM;try{localStorage.setItem('calm',CALM?'1':'0')}catch(e){}h.classList.toggle('calm',CALM);lab();dispatchEvent(new Event('calmchange'))})})}
// The six sections every theme shares, in page order. Each is a <section id> in the page; THEME.slots gives its label and color.
const SLOTS=['about','skills','experience','projects','recognition','contact'];
const nav=document.getElementById('links');
nav.innerHTML=SLOTS.map((id,i)=>`<a href="#${id}" style="--k:${THEME.slots[i].color}" data-id="${id}"><i></i><span>${THEME.slots[i].label}</span></a>`).join('');
// Old links (a theme's earlier section ids, like #soul) still land on the right section.
{const was=Object.fromEntries(THEME.slots.map((s,i)=>[s.was,SLOTS[i]]).filter(([w])=>w));
 const fix=()=>{const id=was[location.hash.slice(1)];if(!id)return;history.replaceState(null,'','#'+id);const el=document.getElementById(id);if(el)el.scrollIntoView()};
 fix();addEventListener('hashchange',fix)}
// Optional theme parts: a theme may leave any of these out and the page still works.
THEME.art=Object.assign({skill:()=>'',portal:()=>''},THEME.art);
const play=(name,arg)=>{try{if(THEME.sfx)THEME.sfx(name,arg)}catch(e){}};
// The hunt: which of the six hidden items the visitor has found this visit. Each theme keeps its own score.
const FOUND=new Set(),FOUND_KEY='found:'+THEME.id;
try{(sessionStorage.getItem(FOUND_KEY)||'').split('').forEach(c=>{if(/[0-5]/.test(c))FOUND.add(+c)})}catch(e){}
const hsB=(j,pos)=>{const f=FOUND.has(j);return `<button class="hs hs-abs${f?' found':''}" type="button" data-hs="${j}" style="--k:${THEME.slots[j].color};${pos}" aria-label="${f?`${THEME.items.names[j]} ${THEME.items.noun} found`:`Hidden ${THEME.items.names[j]} ${THEME.items.noun}`}"${f?' disabled':''}></button>`};
let AC=null,MG=null,NB=null,snd=false;
try{snd=localStorage.getItem('snd')==='1'}catch(e){}
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
const ac=()=>{if(!AC){const C=window.AudioContext||window.webkitAudioContext;AC=new C();const cp=AC.createDynamicsCompressor();cp.threshold.value=-20;cp.knee.value=12;cp.ratio.value=5;MG=AC.createGain();MG.gain.value=1.4;MG.connect(cp);cp.connect(AC.destination)}if(AC.state==='suspended')AC.resume();return AC};
const noise=a=>{if(!NB){const len=a.sampleRate*3;NB=a.createBuffer(1,len,a.sampleRate);const ch=NB.getChannelData(0);for(let j=0;j<len;j++)ch[j]=Math.random()*2-1}return NB};
['pointerdown','keydown','touchend'].forEach(ev=>addEventListener(ev,()=>{if(snd)try{ac()}catch(e){}},{passive:true}));
const env=(a,g,t,peak,at,d)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+at);g.gain.exponentialRampToValueAtTime(0.0001,t+d)};
const whoosh=(d=1.6)=>{if(!snd)return;try{const a=ac(),t=a.currentTime+.02;
 const n=a.createBufferSource();n.buffer=noise(a);const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(250,t);f.frequency.exponentialRampToValueAtTime(3200,t+d*.75);const g=a.createGain();env(a,g,t,.9,d*.35,d);n.connect(f);f.connect(g);g.connect(MG);n.start(t);n.stop(t+d+.05);
 const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(70,t);o.frequency.exponentialRampToValueAtTime(140,t+d);env(a,og,t,.55,d*.4,d);o.connect(og);og.connect(MG);o.start(t);o.stop(t+d+.05);
 const s2=a.createOscillator(),sg=a.createGain();s2.type='triangle';s2.frequency.setValueAtTime(660,t);s2.frequency.exponentialRampToValueAtTime(1320,t+d);env(a,sg,t,.06,d*.5,d);s2.connect(sg);sg.connect(MG);s2.start(t);s2.stop(t+d+.05)}catch(e){}};
const chime=(f0=660)=>{if(!snd)return;try{const a=ac(),t=a.currentTime+.01;[[1,'triangle',.28],[2,'sine',.12],[3.01,'sine',.06]].forEach(([m,ty,pk])=>{const o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.value=f0*m;env(a,g,t,pk,.008,1.4);o.connect(g);g.connect(MG);o.start(t);o.stop(t+1.5)})}catch(e){}};
const boom=()=>{if(!snd)return;try{const a=ac(),t=a.currentTime+.02;const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(64,t);o.frequency.exponentialRampToValueAtTime(34,t+1.6);env(a,og,t,1,.02,1.8);o.connect(og);og.connect(MG);o.start(t);o.stop(t+1.9);
 const n=a.createBufferSource();n.buffer=noise(a);const f=a.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(1400,t);f.frequency.exponentialRampToValueAtTime(120,t+1.2);const g=a.createGain();env(a,g,t,.8,.01,1.3);n.connect(f);f.connect(g);g.connect(MG);n.start(t);n.stop(t+1.4)}catch(e){}};
// lab() keeps the Sound button in step with snd. It is global: a theme that changes snd calls it (the Avengers intro does).
const sb=document.getElementById('snd'),lab=()=>{if(sb){sb.setAttribute('aria-pressed',snd);sb.title=snd?'Sound on':'Sound off'}};lab();
if(sb)sb.addEventListener('click',()=>{snd=!snd;try{localStorage.setItem('snd',snd?'1':'0')}catch(e){}lab();if(snd){try{ac()}catch(e){}chime(784)}});
const hue=h=>{const r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255,M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;if(!d)return 0;const H=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;return Math.round(H*60+360)%360};
const sparks=(cv,getR,hu,dur,done)=>{const x=cv.getContext('2d');if(!x){done&&done();return()=>{}}let P=[],raf=0;const t0=performance.now(),dp=devicePixelRatio||1,bx=cv.getBoundingClientRect();cv.width=bx.width*dp;cv.height=bx.height*dp;x.setTransform(dp,0,0,dp,0,0);
 const w=bx.width,h=bx.height,cx=w/2,cy=h/2;
 const step=now=>{const k=Math.min(1,(now-t0)/dur),R=getR(k,w,h);x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';
  if(R>2)for(let j=0;j<36;j++){const a=Math.random()*6.283,sp=2+Math.random()*3;P.push({x:cx+R*Math.cos(a),y:cy+R*Math.sin(a),vx:-Math.sin(a)*sp+Math.cos(a)*(Math.random()-.5),vy:Math.cos(a)*sp+Math.sin(a)*(Math.random()-.5),l:1})}
  P=P.filter(p=>(p.l-=.04)>0);x.lineWidth=1.6;
  for(const p of P){x.strokeStyle=`hsla(${hu},100%,${50+p.l*35}%,${p.l})`;x.beginPath();x.moveTo(p.x,p.y);p.x+=p.vx;p.y+=p.vy;p.vy+=.06;x.lineTo(p.x,p.y);x.stroke()}
  if(R>2){x.strokeStyle=`hsla(${hu},100%,62%,.85)`;x.lineWidth=3;x.beginPath();x.arc(cx,cy,R,0,6.283);x.stroke()}
  if(k<1)raf=requestAnimationFrame(step);else{x.clearRect(0,0,w,h);done&&done()}};
 raf=requestAnimationFrame(step);return()=>{cancelAnimationFrame(raf);x.clearRect(0,0,w,h)}};
