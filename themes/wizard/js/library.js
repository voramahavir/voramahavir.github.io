// ---- The library: the wizard hero's 3D scene. An open book floats where .scene sits, in front of a
// ---- castle with lit windows on a cliff over a misty lake, under the moon (an owl crosses it now and then).
// ---- Light and sparks rise from the pages over a slowly turning circle of marks on the water, and candles
// ---- hang in the dark at three depths, swaying with the pointer. Genre only: an invented castle, no real place. One shader draws it all, after the page has loaded.
// ---- Motion off: one still frame. No WebGL or Data Saver: the soft glow in wizard.css stays instead.
(()=>{
 try{if(navigator.connection&&navigator.connection.saveData)return}catch(e){}
 const top=document.getElementById('top'),scene=top&&top.querySelector('.scene');if(!scene)return;

 const FS=`precision highp float;
uniform vec2 R,M;uniform vec3 B;uniform float T,L,S,G;
#define GOLD vec3(1.,.78,.42)
float h1(float n){return fract(sin(n*127.1+.7)*43758.5453);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float box(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
// a tower: a body and a pointed roof (x, half width, height), in castle units with y=0 at the cliff top
float tower(vec2 p,float x,float w,float h){vec2 d=p-vec2(x,0.);
 float body=max(abs(d.x)-w,d.y-h),rh=w*3.4,rw=w*1.3,ry=d.y-h;
 float roof=max(-ry,(abs(d.x)/rw+ry/rh-1.)*rw*.9);return min(body,roof);}
float castle(vec2 p){
 float d=tower(p,-1.,.05,.42);
 d=min(d,tower(p,-.84,.04,.66));
 d=min(d,max(abs(p.x+.6)-.17,max(p.y-.3,(abs(p.x+.6)*.55+p.y-.39))));
 d=min(d,tower(p,-.38,.035,.98));
 d=min(d,tower(p,-.24,.07,.5));
 d=min(d,tower(p,.06,.05,.36));
 d=min(d,tower(p,.3,.065,.62));
 d=min(d,tower(p,.47,.04,.88));
 d=min(d,max(abs(p.x-.66)-.13,max(p.y-.34,(abs(p.x-.66)*.55+p.y-.42))));
 d=min(d,tower(p,.86,.045,.72));
 d=min(d,tower(p,1.03,.06,.46));
 // curtain wall with battlements
 d=min(d,max(abs(p.x+.02)-1.12,p.y-.17-.03*step(.5,fract(p.x*26.))));
 return d;}
float cliff(float x){return .01+.06*n2(vec2(x*3.5,1.7))-smoothstep(.95,1.55,abs(x))*.42;}
// how much of a point is castle or rock (y above the waterline at -.3)
float solid(vec2 p,float e){return max(smoothstep(e,-e,castle(p)),smoothstep(e,-e,p.y-cliff(p.x)))*step(-.3,p.y);}
void main(){
 vec2 p=(gl_FragCoord.xy-.5*R)/R.y,uv=gl_FragCoord.xy/R;float ar=R.x/R.y,px=1.5/R.y;
 // night: deep blue below, violet haze above, cold moonlight from the top right
 vec3 col=mix(vec3(.03,.035,.065),vec3(.09,.07,.15),smoothstep(-.6,.55,p.y));
 col+=vec3(.2,.24,.4)*.3*exp(-5.*length(p-vec2(ar*.45,.6)));
 // slow light shafts through the haze
 col+=vec3(.55,.5,.7)*.035*pow(max(0.,sin((p.x*.7+p.y)*7.+n2(p*2.+T*.04)*1.5)),6.)*smoothstep(-.3,.5,p.y);
 // when all six runes are found, gold light ripples across the sky
 col+=vec3(1.,.8,.4)*G*.16*smoothstep(.0,.45,p.y)*pow(.5+.5*sin(p.x*5.+sin(p.y*7.+T*.4)*1.2+T*.3),3.)*(.6+.4*n2(p*3.+T*.1));
 // stars, twinkling
 vec2 g=p*55.,id=floor(g);float st=h21(id);
 if(st>.982)col+=vec3(1.,.95,.85)*smoothstep(.14,0.,length(fract(g)-.5))*(.45+.55*sin(T*1.7+st*60.))*.7*smoothstep(-.1,.45,p.y);

 float k=B.z;
 // the moon, and an owl that crosses it every so often
 float kc=k*.74,hz=B.y+k*.02;vec2 mo=vec2(min(B.x+kc*.9,ar*.5-.09),min(hz+kc*1.25,.4));float mr=.055*S;
 float md=length(p-mo);
 col+=vec3(.55,.6,.8)*.22*exp(-md*7.);
 col=mix(col,vec3(.93,.92,.84)*(.88+.12*n2((p-mo)*60.)),smoothstep(mr+px,mr-px,md));
 float ot=fract(T/17.);if(ot<.3){vec2 op=mo+vec2(-.32+ot/.3*.64,-.02+.05*sin(ot/.3*3.1416)*1.2);vec2 ob=(p-op)/(.011*S);
  float fl=sin(T*11.)*.5;float wing=min(length((rot(.5+fl)*(ob-vec2(-1.,0.)))*vec2(.45,1.8))-1.,length((rot(-.5-fl)*(ob-vec2(1.,0.)))*vec2(.45,1.8))-1.);
  float owl=min(length(ob*vec2(1.,.8))-.75,wing);col=mix(col,vec3(.03,.03,.05),smoothstep(.15,-.15,owl));}
 // the castle on its cliff, windows lit, and its reflection in the lake
 vec2 u=(p-vec2(B.x,hz))/kc;float up=px/kc;
 float sol=solid(u,up);
 col+=vec3(.2,.19,.34)*.55*exp(-abs(u.y-.25)*2.2)*smoothstep(1.9,.4,abs(u.x));
 col+=vec3(.35,.22,.14)*.12*exp(-abs(u.y+.02)*5.)*smoothstep(1.6,.6,abs(u.x));
 vec3 stone=mix(vec3(.018,.02,.035),vec3(.04,.04,.07),smoothstep(-.3,1.,u.y));
 vec2 wc=floor(vec2(u.x*46.,u.y*26.)),wf=fract(vec2(u.x*46.,u.y*26.));
 float win=step(.8-.5*G,h21(wc+5.))*step(.3,wf.x)*step(wf.x,.7)*step(.15,wf.y)*step(wf.y,.8)*step(castle(u),-.012)*step(.05,u.y);
 vec3 lit=vec3(1.,.7,.32)*(.75+.25*sin(T*.6+h21(wc)*30.))*L*(1.+.35*G);
 col=mix(col,stone+lit*win,sol);
 if(u.y<-.3){float wy=-.6-u.y;vec2 rp=vec2(u.x+.012*sin(u.y*80.+T*1.8)*(1.+(-.3-u.y)*3.),wy);
  float rs=solid(rp,up*3.),fade=exp((u.y+.3)*3.5);
  vec2 rc=floor(vec2(rp.x*46.,rp.y*26.));float rw=step(.8-.5*G,h21(rc+5.))*step(castle(rp),-.012)*step(.05,rp.y);
  col=mix(col,vec3(.02,.025,.045)+vec3(1.,.68,.3)*rw*.35*L,rs*.85*fade);
  col+=vec3(.6,.65,.85)*.05*exp(-abs(u.x-(mo.x-B.x)/kc)*6.)*smoothstep(.5,1.,n2(vec2(u.x*30.,u.y*90.+T*.6)));}
 // mist along the foot of the cliff
 col=mix(col,vec3(.2,.2,.3),.2*smoothstep(.15,0.,abs(u.y+.28))*n2(vec2(u.x*3.-T*.05,u.y*8.)));

 // the book: centre and size from .scene, floating gently
 vec2 c=B.xy+vec2(0.,.012*sin(T*.7))+M*vec2(.012,.008);
 vec2 q=(p-c)/k;q=rot(.035*sin(T*.45))*q;float qp=px/k;
 // a circle of marks under the book, seen from above, turning
 vec2 e=(q-vec2(0.,-.24))*vec2(1.,3.2);float er=length(e),ea=atan(e.y,e.x);
 float ew=qp*3.2;
 float ring=smoothstep(ew*1.5,0.,abs(er-.62))+smoothstep(ew,0.,abs(er-.5))*.6+exp(-abs(er-.56)*30.)*.12;
 float dots=smoothstep(.09,.0,length(vec2(fract((ea+T*.07)*36./6.2832)-.5,(er-.56)*7.)))*step(.5,er)*step(er,.62);
 float front=.35+.65*smoothstep(.2,-.5,e.y);
 col+=GOLD*(ring*.5+dots*.55)*front*L*(.85+.15*sin(T*1.3));
 // light rising from the pages
 float cone=exp(-pow(q.x/(.16+max(q.y,0.)*.55),2.)*1.6)*exp(-max(q.y,0.)*1.6)*smoothstep(-.05,.2,q.y);
 col+=GOLD*cone*.5*L;
 // pages: two curved leaves over a leather cover
 // seen from above and in front: the far edge is narrower, the pages foreshortened
 vec2 o=q;o.x*=1.+o.y*1.05;o.y*=1.3;
 float w=.44,ax=abs(o.x),cv=.08*sqrt(ax/w),tp=.15+cv,bt=-.15+cv*.5;
 float cover=max(ax-w-.022,max(o.y-tp+.01,bt-.06-o.y));
 float leaf=max(ax-w,max(o.y-tp,bt-o.y));
 float edge=max(ax-w+.004,max(o.y-bt+.001,bt-.034-o.y));
 vec3 lc=vec3(.24,.09,.07)*(.6+.4*L);
 col=mix(col,lc+GOLD*.25*smoothstep(qp*2.,0.,abs(cover)),smoothstep(qp,-qp,cover));
 col=mix(col,vec3(.78,.69,.52)*(.75+.25*sin(o.y*900.))*(.55+.45*L),smoothstep(qp,-qp,edge));
 vec3 pg=vec3(.94,.87,.69)*(.62+.38*smoothstep(0.,.18,ax))*(.55+.45*L);
 // lines of writing, made of noise, not letters
 float row=o.y*40.,inT=step(.06,ax)*step(ax,w-.05)*step(bt+.05,o.y)*step(o.y,tp-.05);
 float ink=inT*smoothstep(.45,.6,n2(vec2(o.x*34.,floor(row)*7.)))*smoothstep(.3,.42,fract(row))*smoothstep(.66,.54,fract(row));
 pg=mix(pg,vec3(.42,.31,.2),ink*.4);
 // a glowing circle drawn on the right page
 vec2 sg=o-vec2(.23,(tp+bt)*.5);float sr=length(sg),sa=atan(sg.y,sg.x);
 float sig=smoothstep(.006,0.,abs(sr-.09))+smoothstep(.005,0.,abs(sr-.06))*.8+smoothstep(.004,0.,abs(abs(fract((sa+T*.3)*3./6.2832)-.5)*.6-sr*1.6+.05))*step(sr,.09);
 pg=mix(pg,vec3(.85,.5,.12),clamp(sig,0.,1.)*(.7+.3*sin(T*1.6))*L);
 col=mix(col,pg,smoothstep(qp,-qp,leaf));
 col+=GOLD*.22*L*smoothstep(.05,0.,abs(leaf))*step(o.y,tp+.02)*step(bt,o.y);
 // sparks lifting off the pages
 for(int j=0;j<26;j++){float fj=float(j),y=fract(T*(.045+.06*h1(fj+7.))+h1(fj));
  vec2 mp=vec2((h1(fj+3.)-.5)*.75*(1.+y*.8)+.04*sin(T*.9+fj),.1+y*1.05);
  float d=length(q-mp);col+=GOLD*(smoothstep(.013,0.,d)*1.1+exp(-d*45.)*.3)*(1.-y)*smoothstep(0.,.08,y)*L;}

 // candles at three depths, away from the book
 for(int i=0;i<15;i++){float fi=float(i),z=.4+.6*h1(fi*5.3+2.);
  vec2 pos=vec2(mix(-ar*.5+.06,ar*.5-.06,h1(fi*3.1+.5)),mix(-.02,.44,h1(fi*7.7+1.3)));
  vec2 rel=pos-B.xy;if(abs(rel.x)<k*.56&&rel.y>-k*.35&&rel.y<k*.42)pos.x=B.x+sign(rel.x+.001)*(k*.56+.03+abs(rel.x)*.25);
  pos.y+=.012*sin(T*(.5+.3*z)+fi*2.);pos+=M*vec2(.03,.018)*z;
  float s=.055*z*S;vec2 d=(p-pos)/s;float sp=px/s;
  float fl=1.+.16*sin(T*10.+fi*5.)+.08*sin(T*17.3+fi*1.7);
  // halo
  float gd=length(p-pos-vec2(0.,.3*s));col+=vec3(1.,.68,.32)*(.0007*z*z*fl*S)/(gd*gd+.0005*S)*L;
  // body: ivory wax, lit on the side nearest the flame
  float bd=box(d-vec2(0.,-.95),vec2(.19,.95))-.02;
  vec3 bc=vec3(.93,.87,.74)*(.55+.45*smoothstep(.2,-.2,d.x))*(.45+.55*z)*(.6+.4*exp(-max(-d.y,0.)*.9))*L;
  col=mix(col,bc,smoothstep(sp,-sp,bd)*.96);
  // flame
  vec2 fq=d-vec2(0.,.33);fq.x+=.05*sin(T*7.+fi)*max(fq.y+.15,0.);
  float fd=length(fq*vec2(1.,.52/fl))-.15;
  vec3 fc=mix(vec3(1.,.5,.12),vec3(1.,.97,.86),smoothstep(.03,-.12,fd));
  col=mix(col,fc,smoothstep(sp*2.,-sp,fd)*L);}

 col*=1.-.38*length(uv-.5);
 col+=(h21(gl_FragCoord.xy+fract(T)*91.)-.5)*.014;
 gl_FragColor=vec4(col,1.);}`;

 let G=0,GT=0,gl,U={},cv,W=0,H=0,cw=0,ch=0,scale=1,raf=0,on=true,last=0,t0=0,T=0,acc=0,cnt=0,mx=0,my=0,tx=0,ty=0,drawn=false;
 const size=()=>{const r=top.getBoundingClientRect();cw=r.width;ch=r.height;W=Math.max(2,Math.round(cw*scale));H=Math.max(2,Math.round(ch*scale));cv.width=W;cv.height=H;gl.viewport(0,0,W,H)};
 // the book sits in the middle of .scene, as wide as the box allows
 const book=()=>{const r=scene.getBoundingClientRect(),b=top.getBoundingClientRect();if(ch<2)return[0,0,.5];
  const k=Math.min(r.height*.8,r.width*.82)/ch;return[(r.left+r.width/2-b.left-cw/2)/ch,(ch/2-(r.top+r.height*.56-b.top))/ch,k]};

 const frame=now=>{raf=0;if(!on||document.hidden){last=0;return}
  if(!t0)t0=now;const dt=last?Math.min(.05,(now-last)/1000):.016;
  // keep it smooth: lower the resolution if frames run slow
  if(last&&now-last<100&&!still()){acc+=now-last;if(++cnt===90){if(acc/cnt>24&&scale>.45){scale=Math.max(.45,scale*.82);size()}acc=cnt=0}}
  last=now;if(!still())T+=dt;else tx=ty=0;
  mx+=(tx-mx)*.05;my+=(ty-my)*.05;
  const lit=still()?1:Math.min(1,(now-t0)/1600),b=book(),sm=matchMedia('(max-width:860px)').matches;
  gl.uniform2f(U.R,W,H);gl.uniform2f(U.M,mx,my);gl.uniform3f(U.B,b[0],b[1],b[2]);gl.uniform1f(U.T,T+40.);gl.uniform1f(U.L,ease(lit));gl.uniform1f(U.S,sm?.8:1);G+=(GT-G)*(still()?1:Math.min(1,dt*.8));gl.uniform1f(U.G,G);
  gl.drawArrays(gl.TRIANGLES,0,3);
  if(!drawn){drawn=true;document.documentElement.classList.add('lib')}
  if(!still()||lit<1||Math.abs(GT-G)>.01||Math.abs(tx-mx)+Math.abs(ty-my)>.002)raf=requestAnimationFrame(frame)};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};

 const begin=()=>{
  cv=document.createElement('canvas');cv.id='lib';cv.setAttribute('aria-hidden','true');
  try{gl=cv.getContext('webgl',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance'})}catch(e){}
  if(!gl)return;
  // a software renderer (no GPU) would draw this on the CPU and stall the page: keep the CSS glow instead
  try{const d=gl.getExtension('WEBGL_debug_renderer_info'),r=String(d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER));if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r))return}catch(e){}
  // compile off the main thread where the browser can, so the shader never holds up the page
  const par=gl.getExtension('KHR_parallel_shader_compile');
  const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  const wait=()=>{if(par&&!gl.getProgramParameter(pr,par.COMPLETION_STATUS_KHR)){setTimeout(wait,40);return}
   if(gl.getProgramParameter(pr,gl.LINK_STATUS))boot(pr)};
  wait()};
 const boot=pr=>{
  gl.useProgram(pr);
  const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  ['R','M','B','T','L','S','G'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
  const small=matchMedia('(max-width:860px),(pointer:coarse)').matches;scale=small?.55:(devicePixelRatio>1.5?.85:.75);
  top.prepend(cv);size();
  addEventListener('pointermove',e=>{if(e.pointerType==='touch'||still())return;tx=e.clientX/innerWidth*2-1;ty=-(e.clientY/innerHeight*2-1);kick()},{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(()=>{size();kick()}).observe(top);else addEventListener('resize',()=>{size();kick()});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{on=es[0].isIntersecting;if(on)kick()}).observe(top);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
  addEventListener('calmchange',kick);
  addEventListener('runeswake',()=>{GT=1;kick()});if(document.documentElement.classList.contains('awake'))GT=1;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=false;document.documentElement.classList.remove('lib')});
  kick()};
 // Creating the context can take a moment on a slow phone, so it waits for the page to load and, on a first
 // visit, for the intro (which covers the hero) to start fading.
 const ready=()=>{const ii=document.getElementById('intro');if(ii&&!ii.classList.contains('out')){setTimeout(ready,150);return}begin()};
 if(document.readyState==='complete')setTimeout(ready,0);else addEventListener('load',()=>setTimeout(ready,0),{once:true});
})();
