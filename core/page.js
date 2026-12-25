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

// ---- Theme switcher. Every theme lists the others in its footer. A choice is remembered on this device:
// ---- the home page (made by tools/set-default.mjs) sends a returning visitor to the theme they picked last.
// ---- Add a theme here once its page is finished; the starter is a template, so it is left out.
const THEMES=[['avengers','Heroes'],['wizard','Wizard']];
{const ft=document.querySelector('footer');
 if(ft&&THEMES.some(([id])=>id===THEME.id)){
  const nav=document.createElement('div');nav.className='themes';nav.setAttribute('role','navigation');nav.setAttribute('aria-label','Theme');
  nav.innerHTML='<span>Theme</span>'+THEMES.map(([id,n])=>id===THEME.id?`<a href="/themes/${id}/" aria-current="page">${n}</a>`:`<a href="/themes/${id}/" data-theme="${id}">${n}</a>`).join('');
  nav.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;try{localStorage.setItem('theme',a.dataset.theme||THEME.id)}catch(_){}});
  ft.appendChild(nav)}}
