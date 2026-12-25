// Shared by every theme: the section slots and nav, motion and sound settings, found items and a small sound kit (ac, env, noise, chime).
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
// Theme moments: core calls fx(name,...) at a few points (fx('project',stage,accent) when a project opens); THEME.fx may answer any of them.
const fx=(name,...a)=>{try{const f=THEME.fx&&THEME.fx[name];if(f)f(...a)}catch(e){}};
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
const chime=(f0=660)=>{if(!snd)return;try{const a=ac(),t=a.currentTime+.01;[[1,'triangle',.28],[2,'sine',.12],[3.01,'sine',.06]].forEach(([m,ty,pk])=>{const o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.value=f0*m;env(a,g,t,pk,.008,1.4);o.connect(g);g.connect(MG);o.start(t);o.stop(t+1.5)})}catch(e){}};
// lab() keeps the Sound button in step with snd. It is global: a theme that changes snd calls it (the Avengers intro does).
const sb=document.getElementById('snd'),lab=()=>{if(sb){sb.setAttribute('aria-pressed',snd);sb.title=snd?'Sound on':'Sound off'}};lab();
if(sb)sb.addEventListener('click',()=>{snd=!snd;try{localStorage.setItem('snd',snd?'1':'0')}catch(e){}lab();if(snd){try{ac()}catch(e){}chime(784)}});