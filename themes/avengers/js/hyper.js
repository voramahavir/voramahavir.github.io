// ---- The hyper core: a 24-cell, a shape that only exists in four dimensions, turning through the
// ---- fourth dimension. Its 24 corners come in six sets of four, one per stone, and each set lies in
// ---- one of the six planes a 4D shape can turn in. Finding a stone sets its plane turning.
const HYPER=(()=>{
 const svg=document.getElementById('ring');if(!svg)return null;
 const cv=document.createElement('canvas');cv.className='hyperc';cv.setAttribute('aria-hidden','true');
 const x=cv.getContext('2d');if(!x)return null;
 const box=svg.parentNode;box.insertBefore(cv,svg);document.documentElement.classList.add('hyper');
 const PL=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
 const V=[],K=[];PL.forEach(([a,b],k)=>[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([sa,sb])=>{const v=[0,0,0,0];v[a]=sa;v[b]=sb;V.push(v);K.push(k)}));
 const E=[];for(let i=0;i<24;i++)for(let j=i+1;j<24;j++){let d=0;for(let c=0;c<4;c++)d+=(V[i][c]-V[j][c])**2;if(Math.abs(d-2)<1e-6)E.push([i,j])}
 const RGB=SC.map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
 const ang=[.3,.6,.9,.2,.5,.8],base=[.05,.035,.07,.04,.06,.05],spd=[0,0,0,0,0,0],flare=[0,0,0,0,0,0],seen=new Set(FOUND);
 let W=0,H=0,dpr=1,dragW=0,dragV=0,vx=0,vy=0,drag=null,last=0,raf=0,on=true,grey=0;
 const fit=()=>{const r=svg.getBoundingClientRect(),b=box.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;
  cv.style.left=(r.left-b.left)+'px';cv.style.top=(r.top-b.top)+'px';cv.style.width=W+'px';cv.style.height=H+'px';cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)};
 const P=new Array(24);
 const draw=()=>{x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);if(W<2)return;
  const cx=W/2,cy=H/2,sc=W*.145,g=grey; // about 20% smaller than the stone ring, so the stones orbit clear of it
  for(let i=0;i<24;i++){const v=V[i].slice();
   for(let k=0;k<6;k++){const [a,b]=PL[k],c=Math.cos(ang[k]),s=Math.sin(ang[k]),va=v[a],vb=v[b];v[a]=va*c-vb*s;v[b]=va*s+vb*c}
   const k4=3.2/(3.2-v[3]),X=v[0]*k4,Y=v[1]*k4,Z=v[2]*k4,k3=6/(6-Z);
   P[i]={x:cx+X*k3*sc,y:cy-Y*k3*sc,d:Math.max(0,Math.min(1,(v[3]+1.42)/2.84)),z:Z}}
  const core=x.createRadialGradient(cx,cy,0,cx,cy,W*.24);core.addColorStop(0,`rgba(150,170,255,${.16*(1-g)+.05})`);core.addColorStop(1,'rgba(150,170,255,0)');x.fillStyle=core;x.fillRect(0,0,W,H);
  x.globalCompositeOperation='lighter';x.lineCap='round';
  const col=(k,a)=>{const c=RGB[k],m=g*.85,l=(c[0]*.3+c[1]*.59+c[2]*.11);return `rgba(${Math.round(c[0]+(l-c[0])*m)},${Math.round(c[1]+(l-c[1])*m)},${Math.round(c[2]+(l-c[2])*m)},${a})`};
  for(const pass of [0,1])for(const [i,j] of E){const p=P[i],q=P[j],d=(p.d+q.d)/2,ki=K[i],kj=K[j];
   const lit=(FOUND.has(ki)?.5:0)+(FOUND.has(kj)?.5:0),a=(.18+.62*d)*(.55+.45*lit)*(1-g*.45);
   const gr=x.createLinearGradient(p.x,p.y,q.x,q.y);
   if(pass===0){gr.addColorStop(0,col(ki,a*.16));gr.addColorStop(1,col(kj,a*.16));x.lineWidth=(2+5*d)*(1+lit*.4)}
   else{gr.addColorStop(0,col(ki,a));gr.addColorStop(1,col(kj,a));x.lineWidth=.7+1.5*d}
   x.strokeStyle=gr;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}
  for(let i=0;i<24;i++){const p=P[i],k=K[i],f=FOUND.has(k),r=(1.6+2.6*p.d)*(f?1.5:1)+flare[k]*10;
   const h=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r*4);h.addColorStop(0,col(k,(.35+.5*p.d)*(f?1:.55)+flare[k]*.5));h.addColorStop(1,col(k,0));x.fillStyle=h;x.beginPath();x.arc(p.x,p.y,r*4,0,7);x.fill();
   x.fillStyle=`rgba(255,255,255,${(.25+.6*p.d)*(f?1:.5)*(1-g*.5)})`;x.beginPath();x.arc(p.x,p.y,r*.45,0,7);x.fill()}
  x.globalCompositeOperation='source-over'};
 const step=now=>{raf=0;const dt=Math.min(.05,last?(now-last)/1000:0);last=now;
  for(let k=0;k<6;k++){if(FOUND.has(k)&&!seen.has(k)){seen.add(k);flare[k]=1}spd[k]+=((base[k]+(FOUND.has(k)?.22:0))-spd[k])*.02;flare[k]*=.96;if(!still())ang[k]+=spd[k]*dt}
  if(!drag){vx*=.94;vy*=.94}ang[2]+=vx;ang[4]+=vy;
  grey+=((document.body.classList.contains('snapped')?1:0)-grey)*.05;
  draw();if((!still()||drag||Math.abs(vx)+Math.abs(vy)>1e-4||flare.some(f=>f>.01))&&on&&!document.hidden)raf=requestAnimationFrame(step)};
 const kick=()=>{if(!raf){last=0;raf=requestAnimationFrame(step)}};
 svg.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;drag={x:e.clientX,y:e.clientY};try{svg.setPointerCapture(e.pointerId)}catch(_){}kick()});
 svg.addEventListener('pointermove',e=>{if(!drag)return;vx=(e.clientX-drag.x)*.006;vy=(e.clientY-drag.y)*.006;drag={x:e.clientX,y:e.clientY};kick()});
 const up=()=>{drag=null};svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{on=es[0].isIntersecting;if(on)kick()}).observe(box);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
 addEventListener('calmchange',kick);
 document.addEventListener('click',()=>setTimeout(kick,50));
 let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{fit();kick()},120)});
 addEventListener('load',()=>{fit();kick()});fit();kick();
 // the web fonts arrive after load and change the text column's height, which moves the ring: follow it
 let rq=0;const refit=()=>{if(rq)return;rq=requestAnimationFrame(()=>{rq=0;fit();kick()})};
 if(window.ResizeObserver){const ro=new ResizeObserver(refit);ro.observe(box);const col=box.closest('.in');if(col)ro.observe(col)}
 if(document.fonts){document.fonts.ready.then(refit);document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',refit)}
 return{kick};
})();
