// Section motifs: original artwork that nods to six heroes without copying them.
// About: tech-suit display. Skills: lightning arcs. Experience: spell rings.
// Projects: web lines. Recognition: shield rings. Contact: woven pattern.
{
const NS='http://www.w3.org/2000/svg';
const svgEl=(cls,vb,html)=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',vb);s.setAttribute('class','motif '+cls);s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');s.innerHTML=html;return s};
const P=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
const f2=n=>n.toFixed(2);
const arc=(r,a0,a1)=>{const [x0,y0]=P(r,a0),[x1,y1]=P(r,a1);return `M${f2(x0)} ${f2(y0)}A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${f2(x1)} ${f2(y1)}`};
const ticks=(r,n,len,every,big)=>{let d='';for(let i=0;i<n;i++){const a=i/n*6.2832,l=i%every?len:big,[x0,y0]=P(r,a),[x1,y1]=P(r-l,a);d+=`M${f2(x0)} ${f2(y0)}L${f2(x1)} ${f2(y1)}`}return d};
const seen=(el,cb,th=.25)=>{if(!el)return;if(!('IntersectionObserver' in window)){cb();return}const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io.unobserve(e.target);cb()}},{threshold:th});io.observe(el)};

// ---- About: a heads-up display around the portrait
{const me=document.querySelector('#mind .me');if(me){
 const G='var(--mind)';let segs='';for(let k=0;k<6;k++){const a=k*1.0472-1.5708+.09;segs+=`<path d="${arc(138,a,a+.86)}"/>`}
 me.prepend(svgEl('hud','-150 -150 300 300',`<defs><linearGradient id="hudsw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd23f" stop-opacity="0"/><stop offset="1" stop-color="#ffd23f" stop-opacity=".55"/></linearGradient>
 <path id="hudt" d="M-122 0A122 122 0 0 1 122 0"/><path id="hudb" d="M-131 0A131 131 0 0 0 131 0"/></defs>
 <g class="r1" fill="none" stroke="${G}" stroke-width="2" opacity=".85">${segs}</g>
 <g class="r2" fill="none" stroke="${G}" opacity=".55"><path d="${ticks(146,90,3,5,7)}" stroke-width="1"/><circle r="112" stroke-width=".6" stroke-dasharray="2 6"/></g>
 <g class="r3" fill="none" stroke="#5cd6ff" opacity=".45" stroke-width=".8"><path d="${arc(118,-2.6,-1.3)}"/><path d="${arc(118,.5,1.9)}"/><circle r="141" stroke-dasharray="40 14 4 14" opacity=".6"/></g>
 <g class="sweep"><path d="M0 0L${f2(P(148,-.5)[0])} ${f2(P(148,-.5)[1])}A148 148 0 0 1 148 0Z" fill="url(#hudsw)" opacity=".35"/></g>
 <g class="lock"><text><textPath href="#hudt" startOffset="50%" text-anchor="middle">FRONTEND ARCHITECTURE</textPath></text>
 <text><textPath href="#hudb" startOffset="50%" text-anchor="middle">ACCESSIBILITY · AI ENGINEERING</textPath></text>
 <g stroke="${G}" stroke-width="1.5" fill="none"><path d="M-150 -40v-14h14M150 -40v-14h-14M-150 40v14h14M150 40v14h-14"/></g></g>`));
 const col=me.parentElement;if(col&&getComputedStyle(col).position==='static')col.style.position='relative';
 seen(document.getElementById('mind'),()=>setTimeout(()=>sfx('hud'),300),.3);
 ['tl','tr','bl','br'].forEach(c=>{const b=document.createElement('i');b.className='motif brk '+c;b.setAttribute('aria-hidden','true');col.appendChild(b)});
}}

// ---- Skills: lightning arcs that strike a panel on hover and when the section comes into view
{const panels=[...document.querySelectorAll('#skills .panel')];
 const bolt=(x0,y0,x1,y1,dis,out)=>{if(dis<3){out.push([x0,y0,x1,y1]);return}const mx=(x0+x1)/2+(Math.random()-.5)*dis,my=(y0+y1)/2+(Math.random()-.5)*dis;bolt(x0,y0,mx,my,dis/2,out);bolt(mx,my,x1,y1,dis/2,out)};
 const strike=p=>{const cv=p.querySelector('.bolt');if(!cv||RM||cv._busy)return false;const x=cv.getContext&&cv.getContext('2d');if(!x)return false;
  const dp=Math.min(2,devicePixelRatio||1),w=p.clientWidth,h=p.clientHeight;if(!w||!h)return false;cv.width=w*dp;cv.height=h*dp;x.setTransform(dp,0,0,dp,0,0);cv._busy=1;p.classList.add('zap');
  const meter=p.querySelector('.meter');const ty=meter?meter.offsetTop+3:h*.6;const segs=[];
  for(let k=0;k<2;k++){const sx=w*(.15+Math.random()*.7),ex=w*(.1+Math.random()*.8);bolt(sx,0,ex,ty,Math.max(40,ty*.45),segs);
   for(let b=0;b<3;b++){const s=segs[Math.floor(Math.random()*segs.length)];bolt(s[2],s[3],s[2]+(Math.random()-.5)*90,s[3]+20+Math.random()*50,26,segs)}}
  const t0=performance.now(),D=520;
  const draw=now=>{const k=(now-t0)/D;x.clearRect(0,0,w,h);if(k>=1){cv._busy=0;p.classList.remove('zap');return}
   const fl=(Math.random()<.25?.35:1)*(1-k);x.lineCap='round';
   [[7,'rgba(180,140,255,'+(.25*fl)+')'],[3,'rgba(205,180,255,'+(.7*fl)+')'],[1.2,'rgba(255,255,255,'+fl+')']].forEach(([lw,c])=>{x.lineWidth=lw;x.strokeStyle=c;x.beginPath();for(const s of segs){x.moveTo(s[0],s[1]);x.lineTo(s[2],s[3])}x.stroke()});
   requestAnimationFrame(draw)};requestAnimationFrame(draw);return true};
 panels.forEach((p,i)=>{const cv=document.createElement('canvas');cv.className='motif bolt';cv.setAttribute('aria-hidden','true');p.prepend(cv);
  p.addEventListener('mouseenter',()=>{if(strike(p))sfx('zap')});p.addEventListener('focusin',()=>{if(strike(p))sfx('zap')})});
 const sec=document.getElementById('power');let vis=false;
 seen(sec,()=>{panels.forEach((p,i)=>setTimeout(()=>strike(p),300+i*160));if(!RM)setTimeout(()=>sfx('thunder'),300)});
 if(sec&&'IntersectionObserver' in window){new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(sec)}
 if(!RM)setInterval(()=>{if(vis&&!CALM&&!document.hidden&&panels.length&&Math.random()<.5)strike(panels[Math.floor(Math.random()*panels.length)])},4200);
}

// ---- Experience: glowing spell rings behind the heading and at each career stage
{const sec=document.querySelector('#time .in');
 const glyphs=(r,n,sz)=>{let d='';for(let i=0;i<n;i++){const a=i/n*6.2832,[cx,cy]=P(r,a),t=i%4;const c=Math.cos(a),s=Math.sin(a),q=(u,v)=>`${f2(cx+u*c-v*s)} ${f2(cy+u*s+v*c)}`;
  d+=t===0?`M${q(-sz,0)}L${q(sz,0)}`:t===1?`M${q(-sz,-sz*.6)}L${q(sz,0)}L${q(-sz,sz*.6)}Z`:t===2?`M${q(0,-sz)}L${q(0,sz)}M${q(-sz*.6,0)}L${q(sz*.6,0)}`:`M${q(-sz*.7,-sz*.7)}L${q(sz*.7,-sz*.7)}L${q(sz*.7,sz*.7)}L${q(-sz*.7,sz*.7)}Z`}return d};
 const sq=(r,rot)=>{let d='';for(let k=0;k<4;k++){const [x,y]=P(r,rot+k*1.5708);d+=(k?'L':'M')+f2(x)+' '+f2(y)}return d+'Z'};
 const spell=(big)=>`<g class="s1" fill="none" stroke="var(--time)" stroke-width="${big?1.4:3}"><circle r="196"/><circle r="182" stroke-width="${big?.6:2}"/><path d="${glyphs(189,big?48:16,big?4.5:10)}" stroke-width="${big?1:2.5}"/></g>
  <g class="s2" fill="none" stroke="var(--time)" stroke-width="${big?1.1:3}"><path d="${sq(168,0)}"/><path d="${sq(168,.7854)}"/><circle r="120" stroke-dasharray="${big?'3 7':'10 14'}"/></g>
  <g class="s3" fill="none" stroke="#b8ffd8" stroke-width="${big?.8:2.5}" opacity=".8"><circle r="96"/><path d="${ticks(96,big?60:20,big?6:14,5,big?12:24)}"/><path d="${sq(68,.3)}"/><circle r="40"/></g>`;
 if(sec){sec.prepend(svgEl('spell','-200 -200 400 400',spell(true)))}
 document.querySelectorAll('#jobs .phase').forEach(ph=>{const s=svgEl('pring','-200 -200 400 400',`<g>${spell(false)}</g>`);ph.prepend(s);seen(ph,()=>ph.classList.add('on'),.4)});
}

// ---- Projects: web lines between the project cards, lit along the stage of the card in focus
{const log=document.querySelector('.mlog'),grid=document.getElementById('mgrid');
 if(log&&grid){const web=svgEl('web','0 0 10 10','');log.prepend(web);let built=false;
  const build=()=>{const lb=log.getBoundingClientRect(),W=lb.width,H=lb.height;if(!W||!H)return;web.setAttribute('viewBox',`0 0 ${f2(W)} ${f2(H)}`);
   const cards=[...grid.querySelectorAll('.mcard')],C=cards.map(c=>{const b=c.getBoundingClientRect();return [b.left-lb.left+b.width/2,b.top-lb.top+b.height/2,+c.dataset.m]});
   let h='';
   for(let i=0;i+1<C.length;i++){const [x0,y0]=C[i],[x1,y1]=C[i+1],mx=(x0+x1)/2,my=(y0+y1)/2+Math.min(40,Math.hypot(x1-x0,y1-y0)*.12);
    h+=`<path class="thread" pathLength="1" data-a="${C[i][2]}" data-b="${C[i+1][2]}" d="M${f2(x0)} ${f2(y0)}Q${f2(mx)} ${f2(my)} ${f2(x1)} ${f2(y1)}"/>`}
   for(let i=0;i+3<C.length;i+=3){const [x0,y0]=C[i],[x1,y1]=C[i+3];h+=`<path class="thread" pathLength="1" data-a="${C[i][2]}" data-b="${C[i+3][2]}" d="M${f2(x0)} ${f2(y0)}Q${f2((x0+x1)/2+18)} ${f2((y0+y1)/2)} ${f2(x1)} ${f2(y1)}"/>`}
   const hx=W-10,hy=8,R=Math.min(170,W*.3);let hub='';for(let k=0;k<9;k++){const a=Math.PI/2+k/8*Math.PI/2;hub+=`M${f2(hx)} ${f2(hy)}L${f2(hx+R*Math.cos(a)*-1)} ${f2(hy+R*Math.sin(a))}`}
   for(let r=R*.2;r<=R;r+=R*.16){let d='';for(let k=0;k<9;k++){const a=Math.PI/2+k/8*Math.PI/2;d+=(k?'L':'M')+f2(hx-r*Math.cos(a))+' '+f2(hy+r*Math.sin(a))}hub+=d}
   web.innerHTML=`<g class="hub"><path d="${hub}"/></g>`+h;if(built)web.classList.add('spun')};
  const go=()=>{build();built=true;sfx('zip');requestAnimationFrame(()=>requestAnimationFrame(()=>web.classList.add('spun')))};
  seen(log,go,.15);let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(built)build()},200)});
  const hot=m=>{web.classList.toggle('focus',m!==null);const st=m===null?-1:MS[m][3];web.querySelectorAll('.thread').forEach(p=>{const a=+p.dataset.a,b=+p.dataset.b;p.classList.toggle('hot',m!==null&&(a===m||b===m||(MS[a][3]===st&&MS[b][3]===st)))})};
  grid.addEventListener('mouseover',e=>{const c=e.target.closest('.mcard');if(c)hot(+c.dataset.m)});grid.addEventListener('mouseleave',()=>hot(null));
  grid.addEventListener('focusin',e=>{const c=e.target.closest('.mcard');if(c)hot(+c.dataset.m)});grid.addEventListener('focusout',()=>hot(null));
 }}

// ---- Recognition: concentric shield rings, and a ring pulse on each award as it appears
{const sec=document.querySelector('#reality .in');if(sec){
 sec.prepend(svgEl('rings','-200 -200 400 400',`<defs><clipPath id="rgc"><circle r="190"/></clipPath><linearGradient id="rgs" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
  <circle r="190" fill="var(--reality)"/><circle r="152" fill="#e9edf5"/><circle r="114" fill="var(--reality)"/><circle r="76" fill="var(--space)"/><circle r="40" fill="#e9edf5" opacity=".8"/>
  <g clip-path="url(#rgc)"><rect class="sheen" x="-80" y="-200" width="70" height="400" fill="url(#rgs)" transform="rotate(20)"/></g>
  <circle r="190" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>`));
 const lis=[...sec.querySelectorAll('.list li')];seen(sec.querySelector('.cols'),()=>{sfx('shield');lis.forEach((li,i)=>setTimeout(()=>{li.classList.add('ping');setTimeout(()=>li.classList.remove('ping'),1200)},i*140))},.3);
}}

// ---- Contact: a woven pattern with energy running through it
{const c=document.querySelector('.contact');if(c){
 const s=48,h=s*.866;let lat='';for(let r=-1;r<16;r++)for(let q=-1;q<30;q++){const x=q*s+(r%2?s/2:0),y=r*h;lat+=`M${f2(x)} ${f2(y)}l${s/2} ${f2(h)}l${-s} 0z`}
 const flow=(r0)=>{let d='',x=0,y=r0*h;d=`M0 ${f2(y)}`;for(let k=0;k<26;k++){x+=s/2;y+=(k%2?-h:h);d+=`L${f2(x)} ${f2(y)}`}return d};
 c.prepend(svgEl('weave','0 0 1200 640',`<path d="${lat}" fill="none" stroke="var(--power)" stroke-width="1" opacity=".7"/>
  <path d="${lat}" fill="none" stroke="var(--soul)" stroke-width=".5" opacity=".5" transform="translate(${s/2} ${f2(h/3)})"/>
  <path class="flow" d="${flow(3)}" fill="none" stroke="#d8b8ff" stroke-width="2.4" pathLength="600"/>
  <path class="flow" d="${flow(7)}" fill="none" stroke="var(--soul)" stroke-width="2.4" pathLength="600"/>
  <path class="flow" d="${flow(11)}" fill="none" stroke="#d8b8ff" stroke-width="2.4" pathLength="600"/>`));
 c.querySelector('.weave').setAttribute('preserveAspectRatio','xMaxYMid slice');
}}
}
