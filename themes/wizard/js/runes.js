// ---- The rune hunt: six small runes hide across the page, one per section. Each find lights its rune in
// ---- the footer, plays a harp note and says so (for screen readers too). Find all six and the castle in the
// ---- hero wakes: every window lights and gold light ripples across the sky. Finds last for the visit.
// ---- The runes are invented marks, not letters from any real script or story. Load before core/sections.js.
const RUNES=(()=>{
 const NAMES=['Insight','Craft','the Road','the Archive','Honour','the Word'];
 const GLYPH=['M12 3v18M12 10 6 4M12 10l6-6','M12 3l7 9-7 9-7-9zM12 3v18','M6 4l12 4-12 5 12 6','M12 21V3M6 9l6-6 6 6M7 15h10','M3 12q9-9 18 0q-9 9-18 0M12 10v4','M6 19C9 15 13 9 18 4M6 19l4-1M16 19h.01'];
 const KEY='found:'+THEME.id,FOUND=new Set();
 try{(sessionStorage.getItem(KEY)||'').split('').forEach(c=>{if(/[0-5]/.test(c))FOUND.add(+c)})}catch(e){}
 const svg=j=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${GLYPH[j]}"/></svg>`;
 const label=j=>FOUND.has(j)?`Rune of ${NAMES[j]} found`:'A hidden rune';
 const btn=(j,pos)=>`<button class="rune${FOUND.has(j)?' found':''}" type="button" data-rune="${j}" style="--k:${THEME.slots[j].color};${pos}" aria-label="${label(j)}"${FOUND.has(j)?' disabled':''}>${svg(j)}</button>`;
 // three runes ride on shared sections through the core's pins: a skill card, the current role, a featured project
 THEME.art.pin=(p,i)=>p==='skill'&&i===2?btn(1,'top:12px;right:12px'):p==='now'?btn(2,'top:-6px;right:0'):p==='project'&&i===4?btn(3,'left:calc(50% - 14px);bottom:3%'):'';

 const say=t=>{let w=document.getElementById('rsay');if(!w){w=document.createElement('div');w.id='rsay';w.className='rsay';w.setAttribute('role','status');document.body.appendChild(w)}
  w.textContent=t;w.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>w.classList.remove('on'),4200)};
 const mark=j=>{document.querySelectorAll(`[data-rune="${j}"]`).forEach(b=>{b.classList.add('found');b.disabled=true;b.setAttribute('aria-label',`Rune of ${NAMES[j]} found`)});
  const s=document.querySelector(`.rtally i[data-j="${j}"]`);if(s)s.classList.add('on');
  const t=document.querySelector('.rtally');if(t)t.setAttribute('aria-label',`Runes found: ${FOUND.size} of 6`)};
 const wake=quiet=>{document.documentElement.classList.add('awake');dispatchEvent(new CustomEvent('runeswake',{detail:{quiet}}))};
 // a small burst of gold where the rune was
 const glint=b=>{if(still()||!b)return;const r=b.getBoundingClientRect();for(let k=0;k<14;k++){const s=document.createElement('i');s.className='rspark';const a=Math.random()*6.283,d=24+Math.random()*40;
  s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--dx:${(Math.cos(a)*d).toFixed(1)}px;--dy:${(Math.sin(a)*d-20).toFixed(1)}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),900)}};
 const find=(j,b)=>{if(FOUND.has(j))return;FOUND.add(j);try{sessionStorage.setItem(KEY,[...FOUND].join(''))}catch(e){}
  glint(b);mark(j);play('rune',FOUND.size);
  if(FOUND.size===6){say('All six runes found. The castle wakes.');setTimeout(()=>{play('open');wake(false)},500)}
  else say(`Rune of ${NAMES[j]} found. ${FOUND.size} of 6.`)};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-rune]');if(b){e.preventDefault();find(+b.dataset.rune,b)}});

 // the other three runes, and the tally in the footer
 addEventListener('DOMContentLoaded',()=>{
  const put=(el,j,pos)=>{if(!el)return;if(getComputedStyle(el).position==='static')el.style.position='relative';el.insertAdjacentHTML('beforeend',btn(j,pos))};
  put(document.querySelector('#about .split>div:last-child'),0,'right:0;bottom:0');
  put(document.querySelectorAll('#recognition .chess')[1],4,'top:10px;right:10px');
  const ft=document.querySelector('footer');
  if(ft){const tally=document.createElement('span');tally.className='rtally';tally.setAttribute('role','img');
   tally.innerHTML=`<span>Six runes hide in these pages</span>${[0,1,2,3,4,5].map(j=>`<i data-j="${j}" style="--k:${THEME.slots[j].color}">${svg(j)}</i>`).join('')}`;
   const last=ft.lastElementChild;ft.insertBefore(tally,last);
   const cp=ft.querySelector('[data-fill="copyright"]');if(cp)cp.insertAdjacentHTML('afterend',btn(5,'').replace('class="rune','class="rune rune-in'))}
  FOUND.forEach(mark);const t=document.querySelector('.rtally');if(t)t.setAttribute('aria-label',`Runes found: ${FOUND.size} of 6`);
  if(FOUND.size===6)wake(true)});
 return{find,FOUND}})();
