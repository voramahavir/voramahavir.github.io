// ---- Scroll light: below the vault, each section's stone keeps lighting the page. A light hangs
// ---- just above the top right of the screen and drifts a little with the pointer. Cards, buttons
// ---- and headings get a lit edge and a soft inner glow on the side that faces it, in their
// ---- section's colour, so they brighten and turn as they scroll past. The look is in effects.css.
// Runs once every script has built its cards (the timeline and project cards come from later scripts).
addEventListener('DOMContentLoaded',()=>{
 const els=[...document.querySelectorAll('section[data-s] :is(.panel,.phase,.mcard,.post,.chess,.door,.reach a,.reach span,.btn)')];
 const hs=[...document.querySelectorAll('section[data-s] h2')];
 if(!els.length||!('IntersectionObserver' in window))return;
 els.forEach(e=>e.classList.add('lit'));hs.forEach(e=>e.classList.add('lith'));
 const vis=new Set();let raf=0,px=0,tx=0;
 const kick=()=>{if(!raf)raf=requestAnimationFrame(upd)};
 const q=n=>Math.round(n*100)/100;
 function upd(){raf=0;px+=(tx-px)*.15;
  const W=innerWidth,H=innerHeight,lx=W*(.78+px*.3),ly=-H*.18,reach=Math.hypot(W,H)*.95;
  vis.forEach(el=>{const r=el.getBoundingClientRect();let dx=lx-(r.left+r.width/2),dy=ly-(r.top+r.height/2);const d=Math.hypot(dx,dy)||1;
   const near=Math.max(0,1-d/reach),li=q(.3+.7*near);dx=q(dx/d);dy=q(dy/d);
   const k=dx+','+dy+','+li;if(el._lk===k)return;el._lk=k; // only touch styles that changed
   el.style.setProperty('--ldx',dx);el.style.setProperty('--ldy',dy);el.style.setProperty('--li',li)});
  if(Math.abs(tx-px)>.002)kick()}
 const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));kick()},{rootMargin:'120px 0px'});
 els.concat(hs).forEach(e=>io.observe(e));
 addEventListener('pointermove',e=>{if(e.pointerType==='touch'||still())return;tx=e.clientX/innerWidth-.5;kick()},{passive:true});
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);addEventListener('calmchange',()=>{tx=0;kick()});
});
