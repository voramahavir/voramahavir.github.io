// ---- The wizard intro: a closed book with the name on its cover. "Open with sound" or "Open quietly"
// ---- swings the cover open; light and sparks pour out and flood the screen, then fade into the page.
// ---- Plays once per visit (html.seen hides it before it paints). Skip with the button or Esc; after it
// ---- starts, any key ends it. With reduced motion the buttons stay but the page simply fades in.
{const intro=document.getElementById('intro');
 if(intro){let seen=false;try{seen=sessionStorage.getItem('intro')==='1'}catch(e){}
 if(seen)intro.remove();else{
  try{sessionStorage.setItem('intro','1')}catch(e){}
  document.body.classList.add('intro');
  const outside=[...document.body.children].filter(el=>el!==intro&&el.tagName!=='SCRIPT');outside.forEach(el=>el.inert=true);
  const btns=document.getElementById('ibtns'),skip=document.getElementById('skip'),tome=intro.querySelector('.tome');
  const cv=document.getElementById('ic'),x=!RM&&cv.getContext?cv.getContext('2d'):null;
  let done=false,started=false,raf=0,auto=0,t0=0,W=0,H=0,P=[];
  const fit=()=>{if(!x)return;const dp=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dp;cv.height=H*dp;x.setTransform(dp,0,0,dp,0,0)};fit();addEventListener('resize',fit);
  const finish=()=>{if(done)return;done=true;clearTimeout(auto);removeEventListener('resize',fit);
   document.body.classList.remove('intro');outside.forEach(el=>el.inert=false);
   const hadFocus=intro.contains(document.activeElement);if(hadFocus){const m=document.getElementById('main');if(m)m.focus({preventScroll:true})}
   intro.classList.add('out');setTimeout(()=>{cancelAnimationFrame(raf);intro.remove()},RM?0:750)};
  const begin=ws=>{if(started)return;started=true;clearTimeout(auto);
   if(ws!==undefined){snd=ws;try{localStorage.setItem('snd',snd?'1':'0')}catch(e){}lab()}
   if(snd)try{ac()}catch(e){}
   btns.hidden=true;if(RM){finish();return}
   intro.classList.add('open');play('open');t0=performance.now();
   setTimeout(()=>intro.classList.add('glow'),1250);setTimeout(finish,2500)};
  document.getElementById('ienter').addEventListener('click',()=>begin(true));
  document.getElementById('iquiet').addEventListener('click',()=>begin(false));
  skip.addEventListener('click',finish);
  addEventListener('keydown',e=>{if(done)return;if(e.key==='Escape'||(started&&!['Tab','Shift','Control','Alt','Meta'].includes(e.key)))finish()});
  auto=setTimeout(()=>begin(),9000);
  try{document.getElementById('ienter').focus({preventScroll:true})}catch(e){}
  // gold motes drift up from the book; when it opens they pour out
  const frame=now=>{if(!x)return;const r=tome.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.45,e=started?now-t0:0;
   const n=!started?(Math.random()<.35?1:0):e<1600?7:2;
   for(let j=0;j<n;j++){const a=-Math.PI/2+(Math.random()-.5)*(started?2.2:1.2),v=started?1.2+Math.random()*3.2:.3+Math.random()*.5;
    P.push({x:cx+(Math.random()-.5)*r.width*(started?.5:.9),y:cy+(Math.random()-.5)*r.height*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,s:.6+Math.random()*1.8})}
   if(P.length>900)P.splice(0,P.length-900);
   x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
   P=P.filter(q=>(q.l-=started?.012:.006)>0);
   for(const q of P){q.x+=q.vx;q.y+=q.vy;q.vy-=.004;q.vx*=.995;const al=q.l*q.l;
    x.fillStyle=`rgba(255,214,140,${(al*.25).toFixed(3)})`;x.beginPath();x.arc(q.x,q.y,q.s*3,0,6.283);x.fill();
    x.fillStyle=`rgba(255,246,220,${al.toFixed(3)})`;x.beginPath();x.arc(q.x,q.y,q.s*.8,0,6.283);x.fill()}
   x.globalCompositeOperation='source-over';raf=requestAnimationFrame(frame)};
  raf=requestAnimationFrame(frame)}}}
