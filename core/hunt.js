// The hunt, shared by every theme: six items hidden across the page, one per section.
// The core keeps score for the visit, marks items found, announces finds and wires up every [data-hs] button (see hsB in core.js).
// A theme dresses it up through THEME.hunt, set before this file runs. Every part is optional:
//   mark(j)            show item j as found in the theme's own art (on load for earlier finds, and after each find)
//   found(j,src,done)  play the find, for example a flight and a sound; call done() when item j should show as found
//   progress(n)        n of 6 found: update the theme's hint or reward
//   all()              all six found
//   foundText(j,n)     what to announce; by default "<Name> <noun> found. n of 6."
//   word, wordReply    a word that finds all six when typed anywhere, or called in the console as word()
const HUNT=(()=>{const I=THEME.items,H=THEME.hunt||{};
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
 if(H.word){const w=H.word.toLowerCase();window[H.word]=()=>{all();return H.wordReply||`All six ${I.noun}s found.`};
  let typed='';addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;typed=(typed+(e.key||'')).slice(-w.length).toLowerCase();if(typed===w)window[H.word]()})}
 FOUND.forEach(mark);progress();
 return{find,say,all}})();
