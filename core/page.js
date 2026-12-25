// Puts the shared page text (SITE in content/site.js) wherever the theme's page asks for it with data-fill="<key>".
// Runs before the other section scripts, so effects that look for these elements find them.
{
const ROOT=new URL('../',document.currentScript?document.currentScript.src:location.href).href;
const url=p=>/^(https?:|mailto:|#)/.test(p)?p:new URL(p,ROOT).href.replace(location.href.replace(/[^/]*([?#].*)?$/,''),'');
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const li=SITE.linkedin.replace(/^https?:\/\/(www\.)?/,'');
const FILL={
 about:()=>SITE.about.map(p=>`<p class="lead">${esc(p)}</p>`).join(''),
 photo:()=>`<img src="${url((THEME.photo||SITE.photo).src)}" alt="${esc(SITE.photo.alt)}" loading="lazy" decoding="async" width="320" height="320">`,
 facts:()=>SITE.facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join(''),
 'a11y-title':()=>esc(SITE.a11y[0]),'a11y-text':()=>esc(SITE.a11y[1]),
 'chess-title':()=>esc(SITE.chess[0]),'chess-text':()=>esc(SITE.chess[1]),
 'chess-photos':()=>SITE.chessPhotos.map(([s,a,c])=>`<figure><img src="${url(s)}" alt="${esc(a)}" loading="lazy" decoding="async" width="720" height="1080"><figcaption>${esc(c)}</figcaption></figure>`).join(''),
 posts:()=>SITE.posts.map(([k,t,m,h])=>`<a class="post" href="${url(h)}"><small>${esc(k)}</small><h3>${esc(t)}</h3><span class="pm">${esc(m)}<b aria-hidden="true">${/^https?:/.test(h)?'↗':'→'}</b></span></a>`).join(''),
 'contact-intro':()=>esc(SITE.contactIntro),
 reach:()=>`<a href="mailto:${SITE.email}"><em>Email</em>${esc(SITE.email)}</a><a href="${SITE.linkedin}"><em>LinkedIn</em>${esc(li)}</a><span><em>Location</em>${esc(SITE.location)}</span>`,
 links:()=>`<a href="mailto:${SITE.email}">Email</a><a href="${SITE.linkedin}">LinkedIn</a><a href="${url(SITE.cv)}">CV</a><a href="#top">Back to top ↑</a>`,
 copyright:()=>esc(SITE.copyright)};
// The motto shares its line with a hidden item, so it goes in front of whatever the element already holds.
const BEFORE={motto:()=>SITE.motto};
document.querySelectorAll('[data-fill]').forEach(el=>{const k=el.dataset.fill;
 if(FILL[k])el.innerHTML=FILL[k]();else if(BEFORE[k])el.prepend(BEFORE[k]())})}

// ---- Theme switcher. Every finished theme gets a switch button in its top bar (a menu with a preview of each
// ---- theme) and a Theme row in its footer. Switching keeps your place: you land in the section you were
// ---- reading, the intro does not play again, and both pages animate the change (see "Theme switch" in
// ---- core/core.css; each page names its own style in <html data-switch="…">). The choice is remembered on
// ---- this device: the home page (made by tools/set-default.mjs) sends a returning visitor to it.
// ---- Add a theme here once its page is finished; the starter is a template, so it is left out.
const THEMES=[
 ['avengers','Heroes','A cinematic vault and six hidden stones'],
 ['wizard','Wizard','A candlelit library and six hidden runes']];
{const here=THEMES.find(([id])=>id===THEME.id);
 if(here){
  // the section in view, so the next theme opens at the same place
  const place=()=>{let id='';document.querySelectorAll('header[id],section[id]').forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.35)id=s.id});return id&&id!=='top'?'#'+id:''};
  const go=(e,a)=>{const t=a.dataset.theme;if(!t||e.metaKey||e.ctrlKey||e.shiftKey||e.button>0)return;e.preventDefault();
   try{localStorage.setItem('theme',t);sessionStorage.setItem('intro','1');
    if(!CALM)sessionStorage.setItem('switch',JSON.stringify({out:document.documentElement.dataset.switch||'fade',t:Date.now()}))}catch(_){}
   play('blip');location.href=a.getAttribute('href')+place()};
  const link=([id,n],extra='')=>id===THEME.id?`<a href="/themes/${id}/" aria-current="page">${extra}${n}</a>`:`<a href="/themes/${id}/" data-theme="${id}">${extra}${n}</a>`;
  // footer row
  const ft=document.querySelector('footer');
  if(ft){const row=document.createElement('div');row.className='themes';row.setAttribute('role','navigation');row.setAttribute('aria-label','Theme');
   row.innerHTML='<span>Theme</span>'+THEMES.map(t=>link(t)).join('');ft.appendChild(row)}
  // top-bar button and its menu
  const tgl=document.querySelector('nav .tgl'),mot=document.getElementById('mot');
  if(tgl&&'popover' in HTMLElement.prototype){
   const b=document.createElement('button');b.type='button';b.id='thm';if(mot)b.className=mot.className;
   b.setAttribute('aria-label','Change theme');b.title='Change theme';b.setAttribute('popovertarget','tmenu');b.setAttribute('aria-haspopup','true');
   b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="12" height="12" rx="2"/><path d="M9 3h10a2 2 0 0 1 2 2v10"/></svg>';
   tgl.prepend(b);
   const m=document.createElement('div');m.id='tmenu';m.className='tmenu';m.setAttribute('popover','');m.setAttribute('role','dialog');m.setAttribute('aria-label','Change theme');
   m.innerHTML='<p class="tmh">Choose a world</p>'+THEMES.map(([id,n,d])=>link([id,n],`<img src="/photos/theme-${id}.webp" alt="" width="200" height="105" loading="lazy" decoding="async"><b>`).replace(/<\/a>$/,`</b><small>${id===THEME.id?'You are here':d}</small></a>`)).join('');
   document.body.appendChild(m);
   m.addEventListener('toggle',e=>{b.setAttribute('aria-expanded',e.newState==='open')});b.setAttribute('aria-expanded','false')}
  document.addEventListener('click',e=>{const a=e.target.closest('a[data-theme]');if(a)go(e,a)})}}
