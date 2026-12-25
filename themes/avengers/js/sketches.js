// Career in three panels: original comic-ink drawings that draw themselves as you scroll.
// 2015 a late night at the desk, 2020 leading the team, 2026 setting the standard.
{
const NS='http://www.w3.org/2000/svg';
const host=document.querySelector('#experience .in');
if(host){
 // Shared ink and screentone definitions, defined once for every panel.
 const defs=document.createElementNS(NS,'svg');defs.setAttribute('class','sk-defs');defs.setAttribute('aria-hidden','true');defs.setAttribute('focusable','false');
 const dot=(id,c,s,r)=>`<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="${c}"/></pattern>`;
 defs.innerHTML=`<defs>
  <filter id="skw" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter>
  ${dot('skb','#5cb8ff',6,1.5)}${dot('skb2','#5cb8ff',7,.9)}${dot('skp','#b48cff',6,1.5)}${dot('skp2','#b48cff',7,.9)}${dot('sko','#ff9a3c',5,1.6)}${dot('sko2','#ff9a3c',7,1)}${dot('skg','#3ee08a',6,1.2)}
  <linearGradient id="skfg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="skfu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="skmd"><rect width="400" height="300" fill="url(#skfg)"/></mask>
  <mask id="skmu"><rect width="400" height="300" fill="url(#skfu)"/></mask>
  <radialGradient id="skglow"><stop offset="0" stop-color="#5cb8ff" stop-opacity=".45"/><stop offset="1" stop-color="#5cb8ff" stop-opacity="0"/></radialGradient>
 </defs>`;

 // Panel art. Elements with class "ink" are the line work that draws itself; "tone" is screentone that fades in after it.
 const head=(x,y,r)=>`<circle class="ink sil" cx="${x}" cy="${y}" r="${r}"/>`;
 const back=(x,top,w,bot=300)=>`<path class="ink sil" d="M${x-w} ${bot}C${x-w} ${top+30} ${x-w*.55} ${top} ${x} ${top}C${x+w*.55} ${top} ${x+w} ${top+30} ${x+w} ${bot}Z"/>`;
 const box=(x,y,w,h)=>`<rect class="ink" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
 const arrow=(x0,y0,x1,y1)=>{const a=Math.atan2(y1-y0,x1-x0),h=7,f=n=>n.toFixed(1);return `<path class="ink" d="M${x0} ${y0}L${x1} ${y1}M${f(x1-h*Math.cos(a-.5))} ${f(y1-h*Math.sin(a-.5))}L${x1} ${y1}L${f(x1-h*Math.cos(a+.5))} ${f(y1-h*Math.sin(a+.5))}"/>`};
 // Skyline: building tops left and right of the figure, with lit windows.
 const tops=[[0,22,190],[22,48,170],[48,70,196],[70,96,150],[96,118,182],[118,144,200],[144,156,160],[156,168,140],[168,182,160],[182,210,176],[210,236,158],[236,258,186],[258,290,164],[290,312,182],[312,338,150],[338,362,176],[362,384,160],[384,400,190]];
 let city='M0 236',wins='',n=0;for(const [a,b,t] of tops){city+=`V${t}H${b}`;for(let y=t+8;y<226;y+=11)for(let x=a+5;x<b-5;x+=9){if((n++*7)%5<2)wins+=`<rect x="${x}" y="${y}" width="4" height="5"/>`}}city+='V236Z';

 const art=[
 // 2015: late night at the desk, first commits
 `<rect class="tone" x="0" y="0" width="400" height="300" fill="url(#skb2)" mask="url(#skmd)" opacity=".5"/>
  <rect class="tone" x="42" y="32" width="106" height="116" fill="url(#skb)" opacity=".7"/>
  <g class="inkg">
   <rect class="ink" x="40" y="30" width="110" height="120" rx="2"/><path class="ink" d="M95 30V150M40 92H150"/>
   <circle class="ink sil moon" cx="122" cy="58" r="14"/><path class="ink" d="M58 48l4 0M60 46l0 4M72 118l3 0M73.5 116.5l0 3M132 120l4 0M134 118l0 4"/>
   <ellipse class="tone" cx="275" cy="140" rx="110" ry="80" fill="url(#skglow)"/>
   <path class="ink" d="M12 212H388M20 212V226H380V212M46 226V300M354 226V300"/>
   <rect class="ink sil" x="208" y="92" width="134" height="88" rx="4"/>
   <path class="ink code" d="M222 108h38M222 119h64M232 130h46M232 141h30M222 152h52M222 163h24"/>
   <rect class="cur" x="250" y="159" width="6" height="7"/>
   <path class="ink" d="M266 180L263 202M284 180L287 202M246 206H306"/>
   <path class="ink sil" d="M164 186h22v22a4 4 0 0 1-4 4h-14a4 4 0 0 1-4-4z"/><path class="ink" d="M186 191c9 0 9 13 0 13"/>
   ${back(275,188,40)}${head(275,166,19)}
   <path class="ink" d="M254 160a22 22 0 0 1 42 0"/><rect class="ink sil" x="250" y="158" width="8" height="14" rx="3"/><rect class="ink sil" x="292" y="158" width="8" height="14" rx="3"/>
   <path class="ink sil" d="M242 234h66a6 6 0 0 1 6 6v34h-78v-34a6 6 0 0 1 6-6z"/><path class="ink" d="M275 274V290M248 296H302"/>
  </g>
  <path class="steam" d="M171 180c-5-7 5-11 0-18M179 180c-5-7 5-11 0-18"/>`,
 // 2020: leading the team at the whiteboard
 `<rect class="tone" x="0" y="150" width="400" height="150" fill="url(#skp2)" mask="url(#skmu)" opacity=".6"/>
  <g class="inkg">
   <path class="ink" d="M0 40L40 60M400 30L360 52M0 120L40 110M400 128L360 118"/>
   <rect class="ink" x="48" y="24" width="304" height="160" rx="3"/><path class="ink" d="M62 190H338"/>
   ${box(78,52,62,30)}${box(170,52,62,30)}${box(262,52,62,30)}${box(170,118,62,30)}
   ${arrow(140,67,168,67)}${arrow(232,67,260,67)}${arrow(201,82,201,116)}${arrow(293,82,236,124)}
   <path class="ink code" d="M88 63h40M88 71h28M180 63h40M180 71h30M272 63h40M272 71h22M180 129h40M180 137h26"/>
   <rect class="tone" x="288" y="118" width="22" height="22" fill="url(#skp)" transform="rotate(-6 299 129)"/><rect class="tone" x="314" y="132" width="22" height="22" fill="url(#skg)" transform="rotate(5 325 143)"/>
   <rect class="ink" x="288" y="118" width="22" height="22" transform="rotate(-6 299 129)"/><rect class="ink" x="314" y="132" width="22" height="22" transform="rotate(5 325 143)"/>
   ${back(96,246,46)}${head(96,224,20)}
   ${back(304,246,46)}${head(304,224,20)}
   <path class="ink sil" d="M222 236L258 150L270 155L240 246Z"/><circle class="ink sil" cx="263" cy="148" r="8"/>
   ${back(200,226,50)}${head(200,200,22)}
  </g>
  <path class="burst" d="M276 132l8-14 2 13 12-8-6 12 14 1-13 6"/>`,
 // 2026: setting the standard, rooftop at sunset
 `<rect class="tone" x="0" y="0" width="400" height="240" fill="url(#sko2)" mask="url(#skmu)" opacity=".7"/>
  <circle class="tone" cx="292" cy="128" r="64" fill="url(#sko)"/>
  <g class="inkg">
   <circle class="ink" cx="292" cy="128" r="64"/>
   <path class="ink" d="M236 66l6 4 6-4M258 50l5 3 5-3M214 86l4 3 4-3"/>
   <path class="ink sil" d="${city}"/>
   <g class="tone win" fill="#ff9a3c">${wins}</g>
   <path class="ink sil" d="M0 236H400V300H0Z"/><path class="ink" d="M0 244H400M0 268H400"/>
   <path class="ink sil" d="M118 114C110 140 108 180 104 214L121 214L123 238L135 238L137 214L152 214C172 211 192 222 210 212C194 204 176 198 162 186C154 166 151 140 146 114Q132 106 118 114Z"/>
   ${head(132,98,13)}
  </g>
  <path class="wind" d="M18 74h70M36 90h44M150 60h56M210 206h60M240 220h40"/>`];

 const caps=[['2015 · First commit','Software engineer at BrillBrains, building web apps end to end.','space'],
  ['2020 · Leading the team','Technical lead at Encora, guiding front-end and back-end delivery.','power'],
  ['2026 · Setting the standard','Solutions architect at Coforge, owning frontend architecture and engineering standards.','soul']];

 const wrap=document.createElement('div');wrap.className='sketch';wrap.setAttribute('role','group');wrap.setAttribute('aria-label','Career highlights in three panels');
 wrap.innerHTML='<h3>Career highlights</h3><div class="sk-row"></div>';
 const row=wrap.querySelector('.sk-row');wrap.appendChild(defs);
 caps.forEach(([t,s,c],k)=>{
  const fig=document.createElement('figure');fig.className='skp';fig.dataset.c=c;
  fig.innerHTML=`<div class="sk-frame"><svg class="motif sk-art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${art[k]}</svg><b class="sk-cap">${t}</b></div><figcaption>${s}</figcaption>`;
  row.appendChild(fig);
  // Stagger: each panel starts after the one before it, lines in drawing order.
  fig.querySelectorAll('.ink').forEach((el,i)=>{el.setAttribute('pathLength','1');el.style.setProperty('--d',(k*1.3+Math.min(i*.07,1.5)).toFixed(2)+'s')});
  fig.style.setProperty('--t',(k*1.3+1.4).toFixed(2)+'s');
 });
 host.appendChild(wrap);
 const go=()=>wrap.classList.add('on');
 if(typeof RM!=='undefined'&&RM)go();
 else if(!('IntersectionObserver' in window))go();
 else{const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();go()}},{threshold:.2});io.observe(wrap)}
}
}
