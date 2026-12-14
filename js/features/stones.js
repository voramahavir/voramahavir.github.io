// Hero figures, nav, the stone ring, the stone hunt, the snap and Snap back.
const HC=['#b48cff','#ff5a64','#5cb8ff','#3ee08a','#ffd23f','#ff9a3c'];
const RN=['UI architecture','Services and APIs','Data design','Delivery pipeline','System design','Leadership and AI'];
const hero=i=>{const c=HC[i],id='hf'+i;
 const body='<circle cx="40" cy="17" r="9"/><path d="M27 30 L53 30 L49 63 L31 63Z"/><path d="M32 62 L29 104 L37 104 L40 72 L43 104 L51 104 L48 62Z"/>';
 const armsDown='<path d="M27 31 L19 61 L25 62 L32 40Z"/><path d="M53 31 L61 61 L55 62 L48 40Z"/>';
 const x=[
  armsDown+'<rect x="34" y="14" width="12" height="3" rx="1.5" fill="#06070c" opacity=".7"/><circle cx="40" cy="42" r="4.5" fill="#fff"/><circle cx="40" cy="42" r="8" fill="#fff" opacity=".25"/>',
  '<path d="M23 30 L57 30 L51 64 L29 64Z"/><path d="M24 31 L12 56 L20 60 L31 42Z"/><path d="M56 31 L68 56 L60 60 L49 42Z"/><circle cx="15" cy="59" r="5"/><circle cx="65" cy="59" r="5"/>',
  '<path d="M27 30 Q16 70 18 104 L62 104 Q64 70 53 30Z" opacity=".45"/>'+armsDown,
  '<path d="M28 34 L1 18 L9 46 L28 48Z" opacity=".55"/><path d="M52 34 L79 18 L71 46 L52 48Z" opacity=".55"/>'+armsDown,
  '<path d="M27 31 L19 61 L25 62 L32 40Z"/><path d="M53 31 L64 12 L69 15 L57 38Z"/><circle cx="67" cy="9" r="6" fill="#fff" opacity=".9"/><circle cx="67" cy="9" r="11" fill="#fff" opacity=".2"/>',
  '<path d="M27 31 L19 61 L25 62 L32 40Z"/><path d="M53 31 L63 50 L58 53 L48 40Z"/><rect x="61" y="6" width="3.5" height="98" rx="1.5"/><path d="M58 6 L62.75 -2 L67.5 6Z"/>'];
 return `<svg viewBox="-2 -4 84 112" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#1b1830"/></linearGradient></defs><ellipse cx="40" cy="105" rx="24" ry="3" fill="#000" opacity=".5"/><g fill="url(#${id})">${i===1?'<circle cx="40" cy="17" r="9"/><path d="M32 62 L29 104 L37 104 L40 72 L43 104 L51 104 L48 62Z"/>':body}${x[i]}</g><path d="M31 17 A9 9 0 0 1 40 8" stroke="#fff" stroke-width="1.5" fill="none" opacity=".6"/></svg>`};

const S=[["mind","About","#ffd23f"],["power","Skills","#b48cff"],["time","Experience","#3ee08a"],["space","Projects","#5cb8ff"],["reality","Recognition","#ff5a64"],["soul","Contact","#ff9a3c"]];
const nav=document.getElementById('links');
nav.innerHTML=S.map(([id,l,c])=>`<a href="#${id}" style="--k:${c}" data-id="${id}"><i></i><span>${l}</span></a>`).join('');

const g=document.getElementById('gems');
g.innerHTML=S.map(([id,l,c],i)=>{
  const a=(i*60-90)*Math.PI/180,x=300+210*Math.cos(a),y=300+210*Math.sin(a);
  return `<a href="#" role="button" aria-label="Collect the ${id} stone" data-j="${i}"><g class="gem" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
    <circle class="halo" r="40"/>
    <circle class="pulse" r="46" fill="${c}" opacity=".14" style="animation-delay:${-i*.7}s"/><circle r="30" fill="${c}" opacity=".2"/>
    <path d="M0-24 L18-6 L12 20 L-12 20 L-18-6Z" fill="${c}"/>
    <path d="M0-24 L18-6 L0 0Z" fill="#fff" opacity=".35"/>
    <path d="M-12 20 L12 20 L0 0Z" fill="#000" opacity=".25"/>
    <path d="M-18-6 L0 0 L-12 20Z" fill="#000" opacity=".12"/>
    <path d="M0-24 L18-6" stroke="#fff" stroke-width="1.5" opacity=".7"/>
  </g></a>`}).join('');
{const arcs=document.getElementById('arcs');
arcs.innerHTML=S.map(([id,l,c],i)=>{const a0=(i*60-90-24)*Math.PI/180,a1=(i*60-90+24)*Math.PI/180;return `<path class="arc" id="arc${i}" d="M${(300+150*Math.cos(a0)).toFixed(1)} ${(300+150*Math.sin(a0)).toFixed(1)} A150 150 0 0 1 ${(300+150*Math.cos(a1)).toFixed(1)} ${(300+150*Math.sin(a1)).toFixed(1)}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".15"/>`}).join('');
const hint=document.getElementById('hint'),got=new Set();let snapping=false;
const corec=document.getElementById('corec'),nc=document.getElementById('nc');
let coreP=0;const coreSet=()=>{const h=document.documentElement.scrollHeight-innerHeight;coreP=h>0?Math.min(1,scrollY/h):0;corec.setAttribute('opacity',(.25+.75*coreP).toFixed(3));nc.style.setProperty('--p',coreP.toFixed(3))};
let coreRaf=0;addEventListener('scroll',()=>{if(!coreRaf)coreRaf=requestAnimationFrame(()=>{coreRaf=0;coreSet()})},{passive:true});coreSet();
const flash=()=>{if(RM)return;corec.setAttribute('opacity','1');setTimeout(coreSet,900)};
const toast=document.createElement('div');toast.className='toast';toast.hidden=true;toast.setAttribute('role','status');
toast.innerHTML='<span>Half the page has turned to dust. Snap again to bring it back.</span><button id="trestore" type="button" aria-label="Snap back">'+['#ffd23f','#b48cff','#3ee08a','#5cb8ff','#ff5a64','#ff9a3c'].map(c=>`<i style="background:${c}"></i>`).join('')+'<span>Snap back</span></button>';
const sfl=document.createElement('div');sfl.className='sflash';sfl.setAttribute('aria-hidden','true');document.body.appendChild(sfl);
const crack=()=>{if(!snd)return;try{const a=ac(),t=a.currentTime+.01,len=Math.floor(a.sampleRate*.25),b=a.createBuffer(1,len,a.sampleRate),ch=b.getChannelData(0);for(let j=0;j<len;j++)ch[j]=(Math.random()*2-1)*Math.pow(1-j/len,6);const n=a.createBufferSource();n.buffer=b;const f=a.createBiquadFilter();f.type='highpass';f.frequency.value=900;const g=a.createGain();g.gain.value=1.6;n.connect(f);f.connect(g);g.connect(MG);n.start(t)}catch(e){}};document.body.appendChild(toast);
let dustEls=[],dcv=null,dx=null,DP=[],dRaf=0,fallback=0,restoring=false;
const ensureCv=()=>{if(RM||dcv)return;dcv=document.createElement('canvas');dcv.className='dustc';dcv.setAttribute('aria-hidden','true');document.body.appendChild(dcv);dx=dcv.getContext('2d');const dp=devicePixelRatio||1;dcv.width=innerWidth*dp;dcv.height=innerHeight*dp;if(dx)dx.setTransform(dp,0,0,dp,0,0)};
const dropCv=()=>{if(dcv){dcv.remove();dcv=dx=null}};
const dustLoop=()=>{dRaf=0;if(!dx)return;const now=performance.now();dx.clearRect(0,0,innerWidth,innerHeight);dx.globalCompositeOperation='lighter';
 DP=DP.filter(q=>{if(q.in){const k=(now-q.t0)/q.dur;if(k<0){q.a=0;return true}const kk=Math.min(1,k),e=ease(kk);q.x=q.sx+(q.tx-q.sx)*e;q.y=q.sy+(q.ty-q.sy)*e;q.a=kk<.2?kk/.2:1-Math.max(0,(kk-.8)/.2);return k<1}
  q.x+=q.vx+Math.sin((now-q.t0)/320+q.ph)*.3;q.y+=q.vy;q.vy-=.002;q.vx*=.997;q.a-=.0055;return q.a>0});
 for(const q of DP){if(q.a<=0)continue;dx.globalAlpha=Math.min(1,q.a);dx.fillStyle=q.c;dx.fillRect(q.x,q.y,q.s,q.s)}
 dx.globalAlpha=1;dx.globalCompositeOperation='source-over';if(DP.length)dRaf=requestAnimationFrame(dustLoop)};
const runDust=()=>{if(!dRaf&&dx)dRaf=requestAnimationFrame(dustLoop)};
const snap=()=>{snapping=true;document.body.classList.add('snapped');crackle();hint.textContent='Snap.';
 const sel='h1,h2,h3,p:not(#hint),.mcard,.mchip,.chips span,.stats>div,.btn,.pills span,.tag,.door,.gate,.list li,.scrollcue,.facts>div,.me,.cphotos figure,.job li,.shield svg,.ph svg,.big>div';
 const vis=[...document.querySelectorAll(sel)].filter(el=>el.getClientRects().length&&!el.closest('nav,.ring,.toast,.gaunt,.whisper,#intro'));
 dustEls=vis.filter(()=>Math.random()<.5);ensureCv();
 dustEls.forEach(el=>{const r=el.getBoundingClientRect(),onScreen=r.bottom>0&&r.top<innerHeight;if(!onScreen){el.classList.add('dusted');return}const d=Math.max(0,Math.min(1,r.left/innerWidth))*1600+Math.random()*600;
  setTimeout(()=>{if(dx){const r2=el.getBoundingClientRect(),n=Math.min(240,Math.max(16,r2.width*r2.height/80)),c=getComputedStyle(el).color,now=performance.now();for(let k=0;k<n;k++)DP.push({x:r2.left+Math.random()*r2.width,y:r2.top+Math.random()*r2.height,vx:.2+Math.random()*1.5,vy:-(.05+Math.random()*.7),a:1,c,s:1+Math.random()*2.2,t0:now,ph:Math.random()*6});runDust()}el.classList.add('dusted')},d)});
 setTimeout(()=>{hint.textContent='Half the page is dust. Snap back to bring it home.';toast.hidden=false},3000);
 fallback=setTimeout(restore,90000)};
const restore=()=>{if(!snapping||restoring)return;restoring=true;clearTimeout(fallback);document.body.classList.remove('snapped');toast.hidden=true;crack();setTimeout(rise,180);if(!RM){sfl.classList.remove('go');void sfl.offsetWidth;sfl.classList.add('go')}hint.textContent='Snapping back…';ensureCv();let last=0;
 dustEls.forEach(el=>{const r=el.getBoundingClientRect(),base=(1-Math.max(0,Math.min(1,r.left/innerWidth)))*1000+Math.random()*300,dur=1000+Math.random()*500;last=Math.max(last,base+dur);
  if(dx&&r.bottom>0&&r.top<innerHeight){const n=Math.min(180,Math.max(12,r.width*r.height/110)),c=getComputedStyle(el).color,now=performance.now();for(let k=0;k<n;k++){const tx=r.left+Math.random()*r.width,ty=r.top+Math.random()*r.height;DP.push({in:true,sx:tx+70+Math.random()*200,sy:ty-30-Math.random()*130,tx,ty,t0:now+base+Math.random()*300,dur,c,s:1+Math.random()*2,a:0})}}
  setTimeout(()=>{el.classList.add('undust');el.classList.remove('dusted')},base+dur*.75)});
 runDust();
 setTimeout(()=>{dustEls.forEach(el=>el.classList.remove('undust'));dustEls=[];flash();snapping=false;restoring=false;upd();say('Everyone is back. Snap again whenever you like.');if(!DP.length)dropCv();else setTimeout(dropCv,1500)},last+1300)};
document.getElementById('trestore').addEventListener('click',restore);
addEventListener('keydown',e=>{if(e.key==='Escape'&&snapping)restore()});
const SL=['About','Skills','Experience','Projects','Recognition','Contact'],SPOT=['beside the motto in About','on one of the Skills panels','at the present moment of the Experience timeline','inside the first project portal','in the heart of the accessibility shield','at the very end of the page'];
const wh=document.createElement('div');wh.className='whisper';wh.hidden=true;wh.setAttribute('role','status');document.body.appendChild(wh);let wt=0;
const say=t=>{wh.textContent=t;wh.hidden=false;clearTimeout(wt);wt=setTimeout(()=>{wh.hidden=true},4200)};
const gaunt=document.createElement('button');gaunt.type='button';gaunt.className='gaunt';gaunt.hidden=true;gaunt.innerHTML=SC.map(c=>`<i style="background:${c}"></i>`).join('')+'<span>Snap</span>';gaunt.setAttribute('aria-label','Snap with all six stones');document.body.appendChild(gaunt);
const navA=[...nav.querySelectorAll('a')];
const mark=j=>{const gm=g.querySelectorAll('.gem')[j];if(gm)gm.classList.add('got');const ar=document.getElementById('arc'+j);if(ar)ar.setAttribute('opacity','1');if(navA[j])navA[j].classList.add('got');
 document.querySelectorAll(`[data-hs="${j}"]`).forEach(b=>{b.classList.add('found');b.disabled=true;b.setAttribute('aria-label',SN[j]+' stone found')})};
const upd=()=>{const n=FOUND.size;hint.textContent=n===6?'All six stones found. The snap is ready.':n?`${n} of 6 stones found. Keep looking.`:'Six stones are hidden across this page. Find them all to unlock the snap.';gaunt.hidden=!(n===6&&!snapping);gaunt.classList.toggle('ready',n===6)};
const fly=(src,j)=>{const t=navA[j]&&navA[j].querySelector('i');if(RM||!src||!t||!src.animate)return;const a=src.getBoundingClientRect(),b=t.getBoundingClientRect(),dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
 const d=document.createElement('i');d.className='flyst';d.style.cssText=`left:${a.left+a.width/2-7}px;top:${a.top+a.height/2-7}px;background:${SC[j]};box-shadow:0 0 18px ${SC[j]},0 0 4px #fff`;document.body.appendChild(d);
 d.animate([{transform:'rotate(45deg) scale(1.8)'},{transform:`translate(${dx*.45}px,${dy*.45-90}px) rotate(225deg) scale(1.3)`,offset:.5},{transform:`translate(${dx}px,${dy}px) rotate(405deg) scale(.6)`,opacity:.9}],{duration:950,easing:'cubic-bezier(.45,0,.2,1)'}).onfinish=()=>d.remove()};
const find=(j,src)=>{if(FOUND.has(j))return;FOUND.add(j);try{sessionStorage.setItem('found',[...FOUND].join(''))}catch(e){}
 fly(src,j);chime([523,587,659,784,880,988][j]);setTimeout(()=>mark(j),src&&!RM?900:0);
 say(FOUND.size<6?`${SN[j]} stone found. ${FOUND.size} of 6.`:`${SN[j]} stone found. All six are yours. Press Snap when you're ready.`);upd();if(FOUND.size===6)setTimeout(()=>{try{THEME()}catch(e){chime(1046)}},900)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-hs]');if(b){e.preventDefault();find(+b.dataset.hs,b)}});
g.querySelectorAll('a').forEach((a,j)=>{a.setAttribute('href','#'+S[j][0]);a.removeAttribute('role');a.setAttribute('aria-label',`${SN[j]} stone, go to ${SL[j]}`);
 a.addEventListener('mouseenter',()=>chime([523,587,659,784,880,988][j]));
 a.addEventListener('click',()=>say(FOUND.has(j)?`${SN[j]} stone already found.`:`The ${SN[j]} stone is hidden ${SPOT[j]}.`))});
gaunt.addEventListener('click',()=>{if(snapping||FOUND.size<6)return;gaunt.hidden=true;snap()});
FOUND.forEach(mark);upd();
window.assemble=()=>{for(let j=0;j<6;j++)find(j,null);return 'All six stones found. Press Snap.'};
let typed='';addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;typed=(typed+(e.key||'')).slice(-8).toLowerCase();if(typed==='assemble')window.assemble()});
try{console.log('%cOnly one console call made it to production.','font:600 15px system-ui;color:#3ee08a');console.log('The other 268 were removed in one reviewed PR. Type assemble() to collect all six stones.')}catch(e){}
const sky=document.getElementById('sky');let r=7,st='';const rnd=()=>(r=(r*9301+49297)%233280)/233280;
 for(let i=0;i<140;i++)st+=`<circle cx="${(rnd()*100).toFixed(2)}%" cy="${(rnd()*100).toFixed(2)}%" r="${(rnd()*1.3+.3).toFixed(2)}" fill="#fff" opacity="${(rnd()*.5+.15).toFixed(2)}"/>`;
 sky.innerHTML=st;}
