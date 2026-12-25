// Builds skills, the career span bar, featured projects, recognition, nav highlights and the contact form.
// Theme parts come from THEME: skill order, accents and role lines, and the artwork in THEME.art.
const SK=THEME.skills;
document.getElementById('skillgrid').innerHTML=SK.order.map(i=>[skills[i],i]).map(([[t,pr,p],i])=>`<div class="panel" style="--c:${SK.colors[i]}">${THEME.art.pin('skill',i)}<div class="ph">${THEME.art.skill(i)}<div><h3>${t}</h3><span class="srole">${SK.roles[i]}</span></div></div><p class="proof">${pr}</p><div class="pills">${p.map(x=>`<span>${x}</span>`).join('')}</div></div>`).join('');

// Months in each role, oldest first, from dates like "May 2026 – present" (both months counted).
const MO={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
const ym=t=>{if(/present/i.test(t)){const d=new Date();return d.getFullYear()*12+d.getMonth()}const [m,y]=t.trim().split(/\s+/);return +y*12+MO[m]};
const months=jobs.map(([w])=>{const [a,b]=w.split(/\s+[–-]\s+/);return Math.max(1,ym(b)-ym(a)+1)}).reverse();
const tot=months.reduce((a,b)=>a+b,0);
{const sp=document.getElementById('span');if(sp)sp.innerHTML=months.map((m,i)=>`<i style="width:${m/tot*100}%;opacity:${(.35+i*.1).toFixed(2)}"></i>`).join('');}

const stage=document.getElementById('stage'),doors=document.getElementById('doors');
doors.innerHTML=files.map(([k,t,d,p,w],i)=>`<button class="door" role="tab" id="door${i}" style="--w:${w}" aria-selected="${i?'false':'true'}" aria-controls="stage"><i></i><span>${t}<small>${k}</small></span></button>`).join('');
const show=(i,quiet)=>{const [k,t,d,p,w,big]=files[i],art=THEME.art.portal(w),pin=THEME.art.pin('project',i);
 stage.style.setProperty('--w',w);
 stage.innerHTML=`<div><div class="hd">Project ${i+1} of ${files.length} · ${k}</div><h3>${t}</h3><p>${d}</p>${big?`<div class="big">${big.map(([n,l])=>`<div>${n}<small>${l}</small></div>`).join('')}</div>`:''}<div class="pills">${p.map(x=>`<span>${x}</span>`).join('')}</div></div>${art?`<div class="gate">${art}${pin}</div>`:pin}`;
 stage.classList.toggle('noart',!art);
 doors.querySelectorAll('.door').forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
 if(!quiet&&doors.scrollWidth>doors.clientWidth){const b=doors.children[i];doors.scrollTo({left:b.offsetLeft-doors.offsetLeft-12,behavior:RM?'auto':'smooth'})}
 if(!quiet)fx('project',stage,w)};
doors.addEventListener('click',e=>{const b=e.target.closest('.door');if(b)show(+b.id.slice(4))});
doors.addEventListener('keydown',e=>{const c=+document.activeElement.id.slice(4);if(isNaN(c))return;let n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(c+1)%files.length;if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(c+files.length-1)%files.length;if(e.key==='Home')n=0;if(e.key==='End')n=files.length-1;if(n!==null){e.preventDefault();show(n);document.getElementById('door'+n).focus()}});
show(0,true);

const li=a=>a.map(([t,s,u])=>{const n=t.replace(/&/g,'&amp;');return `<li><i></i><div>${n}${s?`<small>${s}</small>`:''}</div>${u?`<a class="vfy" href="${u}" target="_blank" rel="noopener" aria-label="Verify ${n} (opens in a new tab)">Verify <span aria-hidden="true">↗</span></a>`:''}</li>`}).join('');
document.getElementById('awards').innerHTML=li(awards);
document.getElementById('certs').innerHTML=li(certs);

const links=[...nav.querySelectorAll('a')];
const col=Object.fromEntries(SLOTS.map((id,i)=>[id,THEME.slots[i].color]));
// When the links don't all fit, fade the edge that hides more of them and keep the current one in view.
const navEdges=()=>{const m=nav.scrollWidth-nav.clientWidth;nav.classList.toggle('more-l',m>1&&nav.scrollLeft>1);nav.classList.toggle('more-r',m>1&&nav.scrollLeft<m-1)};
nav.addEventListener('scroll',navEdges,{passive:true});addEventListener('resize',navEdges);navEdges();
const navShow=a=>{if(nav.scrollWidth<=nav.clientWidth)return;const l=a.offsetLeft,r=l+a.offsetWidth;if(l<nav.scrollLeft+24||r>nav.scrollLeft+nav.clientWidth-24)nav.scrollTo({left:l-(nav.clientWidth-a.offsetWidth)/2,behavior:RM?'auto':'smooth'})};
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){links.forEach(a=>{const on=a.dataset.id===e.target.id;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','true');navShow(a)}else a.removeAttribute('aria-current')});document.body.style.setProperty('--glow',col[e.target.id])}},{rootMargin:'-45% 0px -50% 0px'});
SLOTS.forEach(id=>io.observe(document.getElementById(id)));
const lio=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('lit');lio.unobserve(e.target)}},{threshold:.25});
SLOTS.forEach(id=>lio.observe(document.getElementById(id)));

document.getElementById('f').addEventListener('submit',async e=>{
 e.preventDefault();
 const v=id=>document.getElementById(id).value.trim(),note=document.getElementById('fn'),btn=document.getElementById('sb');note.className='note';
 if(!v('n')||!v('e')||!v('m')){note.textContent='Please fill in your name, email and message.';return}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('e'))){note.textContent='Please enter a valid email address.';document.getElementById('e').focus();return}
 btn.disabled=true;btn.textContent='Sending...';
 const fd=new FormData();
 fd.append('entry.465740589',v('n'));fd.append('entry.1122199151',v('e'));fd.append('entry.1683567598',v('s'));fd.append('entry.563925830',v('m'));
 try{
  await fetch('https://docs.google.com/forms/d/e/1FAIpQLScUuigQBOJAXu1qIsMYfnr-evAyJ3TUgaYUzDCq1zdFJmP1Ow/formResponse',{method:'POST',mode:'no-cors',body:fd});
  note.className='note ok';note.textContent=`Thanks, your message is on its way. If you do not hear back, email ${SITE.email} directly.`;
  e.target.reset();
 }catch(err){note.className='note err';note.textContent=`Failed to send the message. Please email ${SITE.email} directly.`}
 finally{btn.disabled=false;btn.textContent='Send message'}
});

// Pause looping animations in sections that are far off screen, so the page does less work while you read.
if('IntersectionObserver' in window){const oio=new IntersectionObserver(es=>{for(const e of es)e.target.classList.toggle('off',!e.isIntersecting)},{rootMargin:'300px 0px'});document.querySelectorAll('header.hero,section.band,footer').forEach(el=>oio.observe(el))}
