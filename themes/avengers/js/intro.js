// The intro: a short title sequence with an original theme, then the portal opens into the page.
// Skip with the button, Esc or any key. It plays once per visit; reduced motion gets a short fade.
{const intro=document.getElementById('intro');let seen=false;try{seen=sessionStorage.getItem('intro')==='1'}catch(e){}
 const cv=document.getElementById('ic'),x=!RM&&!seen&&cv.getContext?cv.getContext('2d'):null;
 if(RM&&!seen){try{sessionStorage.setItem('intro','1')}catch(e){}
  intro.classList.add('rm');document.getElementById('ibtns').hidden=true;document.body.classList.add('intro');
  let gone=false;const end=()=>{if(gone)return;gone=true;document.body.classList.remove('intro');intro.remove()};
  document.getElementById('skip').addEventListener('click',end);addEventListener('keydown',()=>end());
  setTimeout(()=>{const t0=performance.now();const f=now=>{const k=Math.min(1,(now-t0)/500);intro.style.opacity=String(1-k);if(k<1&&!gone)requestAnimationFrame(f);else end()};requestAnimationFrame(f)},1100)}
 else if(!x)intro.remove();else{
  try{sessionStorage.setItem('intro','1')}catch(e){}
  document.body.classList.add('intro');
  const outside=[...document.body.children].filter(el=>el!==intro&&el.tagName!=='SCRIPT');outside.forEach(el=>el.inert=true);
  const btns=document.getElementById('ibtns'),sub=document.getElementById('isub'),ibox=intro.querySelector('.ibox'),skip=document.getElementById('skip'),ringSvg=document.getElementById('ring');
  const SH=[356,356,356,356,356,356],RS='#ff5a64',IG=210,TONES=[523,587,659,784,880,988],TD=4700,RV=2600;
  let stopTheme=()=>{},stars=[];const small=innerWidth<700;for(let j=0;j<(small?220:420);j++)stars.push({x:(Math.random()*2-1)*1.4,y:(Math.random()*2-1)*1.4,z:.05+Math.random(),pz:0});
  let W=0,H=0,P=[],raf=0,phase=0,tP=0,done=false,spin=0,auto=0;
  const fit=()=>{const dp=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*dp;cv.height=H*dp;x.setTransform(dp,0,0,dp,0,0)};fit();addEventListener('resize',fit);
  const geo=()=>{const r=ringSvg.getBoundingClientRect();if(r.width>40&&r.top>-r.height*.2&&r.bottom<H+r.height*.2)return{cx:r.left+r.width/2,cy:r.top+r.height/2,R:r.width*.35};return{cx:W/2,cy:H*.42,R:Math.min(W,H)*.24}};
  const finish=()=>{if(done)return;done=true;if(phase<1)stopTheme();cancelAnimationFrame(raf);clearTimeout(auto);removeEventListener('resize',fit);document.body.classList.remove('intro');outside.forEach(el=>el.inert=false);const hadFocus=intro.contains(document.activeElement);intro.remove();if(hadFocus){const m=document.getElementById('main');if(m)m.focus({preventScroll:true})}};
  const begin=ws=>{if(phase)return;clearTimeout(auto);if(ws!==undefined){snd=ws;try{localStorage.setItem('snd',snd?'1':'0')}catch(e){}lab()}if(snd)try{ac()}catch(e){}
   phase=.5;tP=performance.now();btns.hidden=true;intro.classList.add('ttl');stopTheme=typeof themeScore==='function'?themeScore():()=>{};setTimeout(()=>whoosh(2.2),250)};
  const portal=now=>{phase=1;tP=now;intro.classList.add('low');
   TONES.forEach((f,k)=>setTimeout(()=>chime(f),k*IG));setTimeout(boom,6*IG);setTimeout(()=>whoosh(1.5),6*IG+450)};
  document.getElementById('ienter').addEventListener('click',()=>begin(true));
  document.getElementById('iquiet').addEventListener('click',()=>begin(false));
  skip.addEventListener('click',finish);
  addEventListener('keydown',e=>{if(done)return;if(e.key==='Escape'||(phase&&!['Tab','Shift','Control','Alt','Meta'].includes(e.key)))finish()});
  auto=setTimeout(()=>begin(),7000);
  try{document.getElementById('ienter').focus({preventScroll:true})}catch(e){}
  const A=k=>(k*60-90)*Math.PI/180;
  const segOf=a=>Math.floor((((a*180/Math.PI)+90)%360+360)%360/60)%6;
  const emit=(cx,cy,R,a,n,sp,hu)=>{for(let j=0;j<n;j++){const aa=a===null?Math.random()*6.283:a+(Math.random()-.5)*.22,v=sp*(.5+Math.random());P.push({x:cx+R*Math.cos(aa),y:cy+R*Math.sin(aa),vx:-Math.sin(aa)*v+Math.cos(aa)*(Math.random()-.2)*1.6,vy:Math.cos(aa)*v+Math.sin(aa)*(Math.random()-.2)*1.6,l:1,w:.8+Math.random()*1.7,h:(hu===undefined?SH[segOf(aa)]:hu)+Math.random()*18-9})}const cap=small?1200:2400;if(P.length>cap)P.splice(0,P.length-cap)};
  const gem=(px,py,s,c,a,glow)=>{x.save();x.translate(px,py);x.scale(s,s);x.globalAlpha=a*.2;x.fillStyle=c;x.beginPath();x.arc(0,0,30,0,6.283);x.fill();x.globalAlpha=a;x.shadowColor=c;x.shadowBlur=glow;x.beginPath();x.moveTo(0,-24);x.lineTo(18,-6);x.lineTo(12,20);x.lineTo(-12,20);x.lineTo(-18,-6);x.closePath();x.fill();x.shadowBlur=0;x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(0,-24);x.lineTo(18,-6);x.lineTo(0,0);x.closePath();x.fill();x.restore()};
  // Stars rushing toward the viewer, drawn as streaks.
  const starfield=(sp,al=1)=>{const cx=W/2,cy=H*.45,f=Math.min(W,H)*.7;x.save();x.globalCompositeOperation='lighter';x.lineCap='round';
   for(const s of stars){s.pz=s.z;s.z-=sp;if(s.z<=.02){s.x=(Math.random()*2-1)*1.4;s.y=(Math.random()*2-1)*1.4;s.z=1;s.pz=1}
    const X=cx+s.x/s.z*f,Y=cy+s.y/s.z*f,PX=cx+s.x/s.pz*f,PY=cy+s.y/s.pz*f,b=Math.min(1,(1-s.z)*1.4)*al;
    x.strokeStyle=`rgba(210,225,255,${b.toFixed(3)})`;x.lineWidth=Math.max(.6,1.8*(1-s.z));x.beginPath();x.moveTo(PX,PY);x.lineTo(X+.01,Y);x.stroke()}x.restore()};
  // The title: six colored light trails spiral in, a lens flare, then the name.
  const title=(now,e,sp)=>{const cx=W/2,cy=H*.45,D=Math.hypot(W,H)*.6;x.clearRect(0,0,W,H);starfield(sp);
   x.save();x.globalCompositeOperation='lighter';x.lineCap='round';x.lineJoin='round';
   for(let k=0;k<6;k++){const s0=700+k*110,p=Math.min(1,Math.max(0,(e-s0)/1300)),pe=ease(p),fo=p<1?1:Math.max(0,1-(e-s0-1300)/400);if(!p||!fo)continue;
    const th=A(k)+.4,pt=u=>{const r=D*(1-u),a=th+u*2.4;return[cx+r*Math.cos(a),cy+r*Math.sin(a)*.62]};
    [[14,.16],[6,.4],[2,1]].forEach(([lw,al],li)=>{x.strokeStyle=li===2?'#fff':SC[k];x.globalAlpha=al*fo;x.lineWidth=lw;x.beginPath();const u0=Math.max(0,pe-.32);for(let j=0;j<=24;j++){const [px,py]=pt(u0+(pe-u0)*j/24);j?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()});
    const [hx,hy]=pt(pe);x.globalAlpha=fo;x.fillStyle=SC[k];x.beginPath();x.arc(hx,hy,4+3*Math.sin(now/60+k),0,6.283);x.fill()}
   const fl=e<2450?0:e<RV+50?(e-2450)/200:Math.exp(-(e-RV-50)/480);
   if(fl>0){x.globalAlpha=1;const g=x.createRadialGradient&&x.createRadialGradient(cx,cy,0,cx,cy,260*fl+40);if(g&&g.addColorStop){g.addColorStop(0,`rgba(255,255,255,${(.9*fl).toFixed(3)})`);g.addColorStop(.25,`rgba(160,200,255,${(.35*fl).toFixed(3)})`);g.addColorStop(1,'rgba(120,160,255,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,260*fl+40,0,6.283);x.fill()}
    const hl=x.createLinearGradient&&x.createLinearGradient(0,0,W,0);if(hl&&hl.addColorStop){hl.addColorStop(0,'rgba(120,170,255,0)');hl.addColorStop(.5,`rgba(220,235,255,${fl.toFixed(3)})`);hl.addColorStop(1,'rgba(120,170,255,0)');x.fillStyle=hl;const th=2+7*fl;x.fillRect(0,cy-th/2,W,th)}
    [[-.55,26,'rgba(92,184,255,'],[-.25,12,'rgba(255,210,63,'],[.35,40,'rgba(180,140,255,'],[.7,18,'rgba(62,224,138,']].forEach(([t,r,c])=>{x.fillStyle=c+(.22*fl).toFixed(3)+')';x.beginPath();x.arc(cx+t*W*.45,cy+t*H*.12,r*(1+fl),0,6.283);x.fill()});
    if(e>RV-50&&e<RV+500){x.globalCompositeOperation='source-over';x.fillStyle=`rgba(255,255,255,${(.5*fl*fl).toFixed(3)})`;x.fillRect(0,0,W,H)}}
   x.restore();x.globalAlpha=1};
  const frame=now=>{const G=geo(),cx=G.cx,cy=G.cy,R0=G.R,sc=R0/210,e=now-tP;let R=R0,hole=0,trace=0,rune=.22,fade=1;
   const sp=phase===0?.0025:phase===.5?(e<300?.004:e<2200?.004+.05*ease((e-300)/1900):e<RV?.054:Math.max(.006,.054*Math.exp(-(e-RV)/500))):.005;
   if(phase===.5){title(now,e,sp);if(e>=RV&&!intro.classList.contains('reveal'))intro.classList.add('reveal');if(e>=TD)portal(now);raf=requestAnimationFrame(frame);return}
   if(phase===0){if(Math.random()<.5)emit(cx,cy,R0,null,1,.6)}
   else if(phase===1){trace=Math.min(6,e/IG);rune=.22+.4*trace/6;const k=Math.min(5,Math.floor(trace));emit(cx,cy,R0,A(0)+trace*Math.PI/3,16,3.4,SH[k]);if(e>=6*IG){phase=2;tP=now}}
   else if(phase===2){trace=6;rune=.62+.38*Math.min(1,e/450);emit(cx,cy,R0,null,42,3);if(e>=520){phase=3;tP=now}}
   else if(phase===3){trace=6;rune=1;const k=Math.min(1,e/850);hole=ease(k)*R0*.84;emit(cx,cy,R0,null,36,2.8);ibox.style.opacity=String(1-k);skip.style.opacity=String(1-k);if(k>=1){phase=4;tP=now}}
   else{const k=Math.min(1,e/1000),D=Math.hypot(W,H)+60;trace=6;R=R0+(D-R0)*ease(k);hole=R-10;rune=1-k;fade=1-ease(k);emit(cx,cy,R,null,48,3.2);if(k>=1){finish();return}}
   intro.style.setProperty('--r',Math.max(0,hole).toFixed(1)+'px');intro.style.setProperty('--cx',cx.toFixed(1)+'px');intro.style.setProperty('--cy',cy.toFixed(1)+'px');
   spin+=.006;x.clearRect(0,0,W,H);starfield(sp,fade);
   if(rune>0){x.save();x.translate(cx,cy);x.globalAlpha=rune*.75;x.strokeStyle='rgba(255,120,130,.5)';x.lineWidth=1;
    x.save();x.rotate(spin);x.beginPath();x.arc(0,0,R*1.2,0,6.283);x.stroke();for(let j=0;j<48;j++){const a=j*6.283/48,r1=j%4?R*1.2:R*1.14;x.beginPath();x.moveTo(r1*Math.cos(a),r1*Math.sin(a));x.lineTo(R*1.25*Math.cos(a),R*1.25*Math.sin(a));x.stroke()}x.restore();
    x.save();x.rotate(-spin*1.7);x.setLineDash([2,12]);x.beginPath();x.arc(0,0,R*1.38,0,6.283);x.stroke();x.setLineDash([]);
    for(let j=0;j<6;j++){const a=A(j)+Math.PI/6;x.save();x.rotate(a);x.strokeStyle=RS;x.globalAlpha=rune*.6;x.beginPath();x.moveTo(R*1.34,0);x.lineTo(R*1.42,-6);x.lineTo(R*1.5,0);x.lineTo(R*1.42,6);x.closePath();x.stroke();x.restore()}x.restore();
    x.save();x.rotate(spin*.6);x.globalAlpha=rune*.35;x.beginPath();for(let j=0;j<6;j++){const a=j*Math.PI/3,b=a+Math.PI/3;x.moveTo(R*.62*Math.cos(a),R*.62*Math.sin(a));x.lineTo(R*.62*Math.cos(b),R*.62*Math.sin(b))}x.stroke();x.restore();x.restore()}
   x.globalAlpha=1;{const gr=x.createRadialGradient&&x.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.9);if(gr&&gr.addColorStop){gr.addColorStop(0,`rgba(255,60,80,${(.06+.16*rune).toFixed(3)})`);gr.addColorStop(1,'rgba(255,60,80,0)');x.fillStyle=gr;x.beginPath();x.arc(cx,cy,R*1.9,0,6.283);x.fill()}}x.strokeStyle='rgba(255,90,100,.2)';x.lineWidth=1;x.beginPath();x.arc(cx,cy,R,0,6.283);x.stroke();
   x.globalCompositeOperation='lighter';x.lineCap='round';
   for(let k=0;k<6;k++){const f=Math.max(0,Math.min(1,trace-k));if(!f)continue;const a0=A(k),a1=a0+f*Math.PI/3;
    x.globalAlpha=.32;x.strokeStyle=RS;x.lineWidth=16;x.beginPath();x.arc(cx,cy,R,a0,a1);x.stroke();
    x.globalAlpha=1;x.lineWidth=3;x.beginPath();x.arc(cx,cy,R,a0,a1);x.stroke();
    x.globalAlpha=.85;x.strokeStyle='#fff';x.lineWidth=1.1;x.beginPath();x.arc(cx,cy,R,a0,a1);x.stroke()}
   x.globalAlpha=1;P=P.filter(q=>(q.l-=.026)>0);
   for(const q of P){x.strokeStyle=`hsla(${q.h},100%,${55+q.l*35}%,${q.l})`;x.lineWidth=q.w;x.beginPath();x.moveTo(q.x,q.y);q.x+=q.vx;q.y+=q.vy;q.vy+=.045;q.vx*=.99;x.lineTo(q.x,q.y);x.stroke()}
   x.globalCompositeOperation='source-over';
   for(let k=0;k<6;k++){const lit=phase>0&&trace>k,age=phase===1?e-k*IG:9999,burst=lit&&age<240?1-age/240:0,px=cx+R0*Math.cos(A(k)),py=cy+R0*Math.sin(A(k));
    gem(px,py,sc*(1+burst*.35),SC[k],(lit?1:.28)*fade,lit?18+burst*40:0)}
   raf=requestAnimationFrame(frame)};
  tP=performance.now();raf=requestAnimationFrame(frame)}}
