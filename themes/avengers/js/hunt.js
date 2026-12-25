// The stone hunt: six stones hidden across the page, one per section. Load right after core/core.js.
// This file keeps score for the visit, marks stones found, announces finds and wires up every [data-hs] button.
// FOUND and hsB() are used by the other Avengers scripts. stones.js adds the look through THEME.hunt:
//   mark(j)            show item j as found in the theme's own art (on load for earlier finds, and after each find)
//   found(j,src,done)  play the find, for example a flight and a sound; call done() when item j should show as found
//   progress(n)        n of 6 found: update the theme's hint or reward
//   all()              all six found
//   foundText(j,n)     what to announce; by default "<Name> <noun> found. n of 6."
//   word, wordReply    a word that finds all six when typed anywhere, or called in the console as word()
const FOUND=new Set(),FOUND_KEY='found:'+THEME.id;
try{(sessionStorage.getItem(FOUND_KEY)||'').split('').forEach(c=>{if(/[0-5]/.test(c))FOUND.add(+c)})}catch(e){}
// A hidden stone button; core places three of them through THEME.art.pin (see art.js).
const hsB=(j,pos)=>{const f=FOUND.has(j);return `<button class="hs hs-abs${f?' found':''}" type="button" data-hs="${j}" style="--k:${THEME.slots[j].color};${pos}" aria-label="${f?`${THEME.items.names[j]} ${THEME.items.noun} found`:`Hidden ${THEME.items.names[j]} ${THEME.items.noun}`}"${f?' disabled':''}></button>`};
const HUNT=(()=>{const I=THEME.items,H=new Proxy({},{get:(_,k)=>(THEME.hunt||{})[k]}); // THEME.hunt is set later, by stones.js
 const wh=document.createElement('div');wh.className='whisper';wh.hidden=true;wh.setAttribute('role','status');document.body.appendChild(wh);let wt=0;
 const say=t=>{wh.textContent=t;wh.hidden=false;clearTimeout(wt);wt=setTimeout(()=>{wh.hidden=true},4200)};
 const navA=[...nav.querySelectorAll('a')];
 const mark=j=>{if(navA[j])navA[j].classList.add('got');
  document.querySelectorAll(`[data-hs="${j}"]`).forEach(b=>{b.classList.add('found');b.disabled=true;b.setAttribute('aria-label',`${I.names[j]} ${I.noun} found`)});
  if(H.mark)H.mark(j)};
 const progress=()=>{if(H.progress)H.progress(FOUND.size)};
 const find=(j,src)=>{if(FOUND.has(j))return;FOUND.add(j);try{sessionStorage.setItem(FOUND_KEY,[...FOUND].join(''))}catch(e){}
  if(H.found)H.found(j,src,()=>mark(j));else mark(j);
  say(H.foundText?H.foundText(j,FOUND.size):`${I.names[j]} ${I.noun} found. ${FOUND.size} of 6.`);progress();
  if(FOUND.size===6&&H.all)H.all()};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-hs]');if(b){e.preventDefault();find(+b.dataset.hs,b)}});
 const all=()=>{for(let j=0;j<6;j++)find(j,null)};
 // Once every script has run: earlier finds, the hint, and the typed word.
 addEventListener('DOMContentLoaded',()=>{FOUND.forEach(mark);progress();
  if(H.word){const w=H.word.toLowerCase();window[H.word]=()=>{all();return H.wordReply||`All six ${I.noun}s found.`};
   let typed='';addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;typed=(typed+(e.key||'')).slice(-w.length).toLowerCase();if(typed===w)window[H.word]()})}});
 return{find,say,all}})();
