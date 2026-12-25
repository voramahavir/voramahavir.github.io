// ---- Wizard art for the shared sections: a small gold drawing on each skill card, and a magic circle behind
// ---- each featured project that draws itself when the project opens, with gold sparks and a page turn.
// ---- Generic wizard objects (wand, cauldron, books, clockwork, quill, crystal orb), nothing from any book or film.
{
 // drawings, indexed like skills in content/profile.js: Frontend, Backend, Databases, DevOps, Full-stack, AI and leadership
 const ICONS=[
  // a wand with a spark at its tip
  '<path d="M14 50 42 20"/><path d="M14 50l-3 3" stroke-width="5"/><path d="M47 9v8M43 13h8M41.5 7.5l2 2M50.5 16.5l2 2M52.5 7.5l-2 2" stroke-width="1.6"/><circle cx="47" cy="13" r="2.2" class="f"/>',
  // a cauldron with rising bubbles
  '<path d="M12 28h36"/><path d="M14 28c0 14 6 21 16 21s16-7 16-21"/><path d="M18 49l-3 5M42 49l3 5"/><circle cx="24" cy="20" r="2.5"/><circle cx="33" cy="15" r="3.4"/><circle cx="29" cy="7" r="1.8"/>',
  // a stack of books
  '<rect x="10" y="40" width="40" height="9" rx="1.5"/><rect x="14" y="31" width="34" height="9" rx="1.5"/><rect x="12" y="22" width="36" height="9" rx="1.5"/><path d="M16 22v9M44 31v9M16 40v9" stroke-width="1.4"/><path d="M38 22l5-12 4 2-4 10" stroke-width="1.6"/>',
  // clockwork: two gears
  '<circle cx="24" cy="32" r="9"/><circle cx="24" cy="32" r="3" class="f"/><path d="M24 19v4M24 41v4M11 32h4M33 32h4M14.8 22.8l2.8 2.8M30.4 38.4l2.8 2.8M14.8 41.2l2.8-2.8M30.4 25.6l2.8-2.8"/><circle cx="43" cy="18" r="6"/><path d="M43 9v3M43 24v3M34 18h3M49 18h3"/>',
  // a quill in an inkpot
  '<path d="M18 40h20l-2 12H20z"/><path d="M22 40v-4h12v4"/><path d="M29 36C33 22 41 12 52 6c-3 10-9 19-19 27"/><path d="M38 22l6-3M34 28l7-3" stroke-width="1.4"/>',
  // a crystal orb on a stand, a star inside
  '<circle cx="30" cy="25" r="15"/><path d="M19 44h22l-3-6H22z"/><path d="M16 50h28"/><path d="M30 18l1.8 4.4 4.7.3-3.6 3 1.2 4.6-4.1-2.6-4.1 2.6 1.2-4.6-3.6-3 4.7-.3z" class="f"/><path d="M22 18a10 10 0 0 1 6-5" stroke-width="1.4" opacity=".7"/>'];
 THEME.art.skill=i=>`<svg class="wic" viewBox="0 0 60 60" aria-hidden="true" style="--ic:${THEME.skills.colors[i]}">${ICONS[i]||''}</svg>`;

 // the magic circle: two rings, a ring of marks, a seven-sided figure and a crystal at the centre
 const marks=Array.from({length:36},(_,j)=>{const a=j*10*Math.PI/180,r1=118,r2=j%3?126:131,c=Math.cos(a),s=Math.sin(a);
  return `<path d="M${(150+r1*c).toFixed(1)} ${(150+r1*s).toFixed(1)}L${(150+r2*c).toFixed(1)} ${(150+r2*s).toFixed(1)}"/>`}).join('');
 const poly=n=>Array.from({length:n},(_,j)=>{const a=-Math.PI/2+j*2*Math.PI/n;return `${(150+92*Math.cos(a)).toFixed(1)},${(150+92*Math.sin(a)).toFixed(1)}`}).join(' ');
 const circle=w=>`<svg class="mcirc" viewBox="0 0 300 300" aria-hidden="true" style="--w:${w}"><defs><radialGradient id="mcg"><stop offset="0" stop-color="${w}" stop-opacity=".45"/><stop offset=".5" stop-color="${w}" stop-opacity=".08"/><stop offset="1" stop-color="${w}" stop-opacity="0"/></radialGradient></defs>
<circle cx="150" cy="150" r="148" fill="url(#mcg)" stroke="none"/>
<g class="mc1"><circle class="dr" cx="150" cy="150" r="138"/><circle cx="150" cy="150" r="112" stroke-dasharray="2 7"/><g stroke-width="1.4">${marks}</g></g>
<g class="mc2"><polygon class="dr" points="${poly(7)}"/><circle class="dr" cx="150" cy="150" r="92" opacity=".6"/></g>
<circle class="dr" cx="150" cy="150" r="52"/>
<path class="gem" d="M150 112l22 30-22 46-22-46z"/><path d="M128 142h44M150 112l-8 30 8 46 8-46z" stroke-width="1" opacity=".6"/></svg>`;
 THEME.art.portal=w=>circle(w)+'<canvas class="msp" aria-hidden="true"></canvas>';

 // opening a project: gold sparks rise out of the circle while it draws itself, and a page turns
 const burst=(cv,col)=>{const x=cv&&cv.getContext&&cv.getContext('2d');if(!x)return;const dp=Math.min(2,devicePixelRatio||1),b=cv.getBoundingClientRect(),w=b.width,h=b.height;
  cv.width=w*dp;cv.height=h*dp;x.setTransform(dp,0,0,dp,0,0);let P=[],t0=performance.now();
  const step=now=>{const e=now-t0;if(e<700)for(let j=0;j<6;j++){const a=Math.random()*6.283,r=Math.random()*w*.3;P.push({x:w/2+r*Math.cos(a),y:h/2+r*Math.sin(a),vx:(Math.random()-.5)*.8,vy:-.6-Math.random()*1.6,l:1,s:.6+Math.random()*1.4})}
   x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';P=P.filter(p=>(p.l-=.014)>0);
   for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy*=.99;x.fillStyle=col;x.globalAlpha=p.l*.25;x.beginPath();x.arc(p.x,p.y,p.s*3,0,6.283);x.fill();x.globalAlpha=p.l;x.fillStyle='#fff6dc';x.beginPath();x.arc(p.x,p.y,p.s*.8,0,6.283);x.fill()}
   x.globalAlpha=1;if(P.length||e<700)requestAnimationFrame(step);else x.clearRect(0,0,w,h)};
  requestAnimationFrame(step)};
 THEME.fx=Object.assign(THEME.fx||{},{project:(stage,w)=>{play('page');if(!still())burst(stage.querySelector('.msp'),w)}});
}
