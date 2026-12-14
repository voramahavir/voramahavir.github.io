// ---- The realm journey: one WebGL canvas behind the page, a 3D stone core in the hero,
// ---- six realms that blend as you scroll. Falls back to the flat page if WebGL is missing.
const REALM=(()=>{
 try{if(navigator.connection&&navigator.connection.saveData)return null}catch(e){}
 const cv=document.createElement('canvas');cv.id='realm';cv.setAttribute('aria-hidden','true');
 let gl=null;try{gl=cv.getContext('webgl',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'low-power'})||cv.getContext('experimental-webgl')}catch(e){}
 if(!gl)return null;
 const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 R;uniform float T,S,SNAP,CA;uniform vec2 M;uniform vec3 C,G1,G2;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*n2(p);p=m*p;a*=.5;}return v;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 stone(int k){if(k==0)return vec3(1.,.82,.25);if(k==1)return vec3(.71,.55,1.);if(k==2)return vec3(.24,.88,.54);if(k==3)return vec3(.36,.72,1.);if(k==4)return vec3(1.,.35,.39);return vec3(1.,.6,.24);}
float found(int k){if(k==0)return G1.x;if(k==1)return G1.y;if(k==2)return G1.z;if(k==3)return G2.x;if(k==4)return G2.y;return G2.z;}
float stars(vec2 p,float sc){vec2 g=p*sc;vec2 i=floor(g),f=fract(g)-.5;float h=h21(i);vec2 o=(vec2(h21(i+3.1),h21(i+7.7))-.5)*.7;return step(.9,h)*smoothstep(.09,0.,length(f-o))*(.55+.45*sin(T*1.5+h*40.));}
vec3 r0(vec2 p){float n=fbm(p*2.+vec2(T*.01,0.));vec3 c=vec3(.05,.04,.14)*n*1.4+vec3(.12,.08,.32)*pow(fbm(p*2.6-T*.015+5.),3.)*1.6+vec3(0.,.09,.09)*pow(fbm(p*1.8+9.),3.)*smoothstep(.2,-.5,p.y);c+=vec3(.9,.92,1.)*(stars(p+M*.01,70.)*.6+stars(p+M*.02,34.)*.5);return c;}
vec3 r1(vec2 p){vec3 c=vec3(.07,.05,.012)*fbm(p*2.);for(int i=0;i<7;i++){float fi=float(i);float y=.32*sin(p.x*(1.1+fi*.3)+T*(.12+fi*.025)+fi*1.7)*cos(p.x*.5+fi)+(fi-3.)*.07;y+=.08*(fbm(vec2(p.x*1.4+fi,T*.08))-.5);float d=abs(p.y-y);c+=vec3(1.,.76,.22)*(.0011/(d+.003))*(.35+.65*n2(vec2(p.x*3.-T*.5,fi*3.)));}c+=vec3(1.,.9,.55)*stars(p+vec2(T*.008,0.),46.)*.8;return c*.75;}
vec3 r2(vec2 p){vec2 q=vec2(fbm(p*1.5+T*.05),fbm(p*1.5+vec2(5.2,1.3)-T*.04));float f=fbm(p*1.8+2.5*q+T*.03);vec3 c=mix(vec3(.03,.012,.07),vec3(.42,.2,.9),smoothstep(.25,.75,f));c+=vec3(.85,.7,1.)*pow(smoothstep(.5,.85,f),3.)*.9;float fil=abs(sin((f+q.x)*16.));c+=vec3(.5,.3,1.)*.008/(fil+.02)*smoothstep(.35,.7,f);return c*.8;}
vec3 r3(vec2 p){float r=length(p),a=atan(p.y,p.x);vec3 c=vec3(.01,.05,.03)*fbm(p*3.)*1.5;
 for(int i=0;i<6;i++){float fi=float(i),rr=.1+fi*.1,dir=mod(fi,2.)*2.-1.;float ring=.0009/(abs(r-rr)+.002);
  float tk=abs(fract((a/6.2831853)*(24.+fi*12.)+T*.02*dir*(1.+fi*.3))-.5);float ticks=smoothstep(.08,0.,tk)*smoothstep(.022,0.,abs(r-rr-.016));
  c+=vec3(.25,.95,.55)*(ring*.55+ticks*.7)*(.65+.35*sin(fi+T*.5));}
 vec2 hd=vec2(cos(T*.1),sin(T*.1));float hand=smoothstep(.005,0.,abs(dot(p,vec2(-hd.y,hd.x))))*step(0.,dot(p,hd))*step(r,.52);
 vec2 hd2=vec2(cos(T*.6),sin(T*.6));hand+=smoothstep(.004,0.,abs(dot(p,vec2(-hd2.y,hd2.x))))*step(0.,dot(p,hd2))*step(r,.38);
 c+=vec3(.5,1.,.7)*hand*.5;c*=smoothstep(1.1,.15,r);return c*.85;}
vec3 r4(vec2 p){vec3 c=vec3(.008,.02,.06)+vec3(.04,.13,.32)*pow(fbm(p*1.6+T*.01),2.5);
 for(int i=0;i<4;i++){float fi=float(i);float z=fract(T*.035+fi*.25);vec2 q=p*mix(10.,.7,z)+fi*7.3;vec2 id=floor(q),f=fract(q)-.5;float h=h21(id);vec2 o=(vec2(h,h21(id+1.7))-.5)*.6;float d=length(f-o);c+=vec3(.65,.82,1.)*smoothstep(.05*z+.012,0.,d)*step(.6,h)*smoothstep(0.,.3,z)*smoothstep(1.,.75,z)*1.4;}
 return c;}
vec3 r5(vec2 p){vec2 q=vec2(fbm(p*1.2+vec2(0.,T*.04)),fbm(p*1.2+vec2(3.1,-T*.03)));vec2 w=vec2(fbm(p*1.4+3.*q+T*.02),fbm(p*1.4+3.*q+vec2(1.7,9.2)));float f=fbm(p*1.6+3.5*w);
 vec3 c=mix(vec3(.025,0.,.012),vec3(.55,.04,.1),smoothstep(.22,.62,f));c=mix(c,vec3(1.,.38,.4),pow(smoothstep(.5,.82,f),3.)*.6);c+=vec3(1.,.22,.3)*.0012/(abs(f-.5)+.004);return c*.8;}
vec3 sky6(vec2 p,float hz){float y=p.y-hz;vec3 c=mix(vec3(.5,.2,.06),vec3(.035,.02,.045),smoothstep(0.,.42,y));float sun=length(p-vec2(.45,hz+.05));c+=vec3(1.,.58,.22)*(.018/(sun+.02))*.45+vec3(1.,.82,.55)*smoothstep(.05,.042,sun);c+=vec3(.35,.13,.04)*fbm(vec2(p.x*2.+T*.01,y*7.))*smoothstep(.35,0.,y)*.6;return c;}
vec3 r6(vec2 p){float hz=-.1;vec3 c;if(p.y>hz){c=sky6(p,hz);}else{float y=hz-p.y;vec2 rp=vec2(p.x+.025*sin(y*70.-T*1.4+p.x*9.)*min(y*4.,1.),hz+y);c=sky6(rp,hz)*.42*smoothstep(.55,0.,y)+vec3(.008,.008,.016);c+=vec3(1.,.7,.4)*smoothstep(.1,0.,abs(fract(y*36.-T*.25)-.5)-.38)*smoothstep(.07,0.,abs(p.x-.45))*.35*smoothstep(.4,0.,y);}return c*.75;}
vec3 realm(int k,vec2 p){if(k==0)return r0(p);if(k==1)return r1(p);if(k==2)return r2(p);if(k==3)return r3(p);if(k==4)return r4(p);if(k==5)return r5(p);return r6(p);}
float sdT(vec3 p,vec2 t){return length(vec2(length(p.xz)-t.x,p.y))-t.y;}
vec3 core(vec2 fc){vec2 q=(fc-C.xy)/C.z;float L=length(q);if(L>1.5)return vec3(0.);
 vec3 ro=vec3(0.,0.,3.);vec3 rd=normalize(vec3(q*.9,-1.8));float tx=.28+M.y*.25,ty=.16*sin(T*.21)+M.x*.35;vec3 col=vec3(0.);float t=0.;
 for(int i=0;i<72;i++){vec3 p=ro+rd*t;vec3 r=p;r.yz=rot(tx)*r.yz;r.xz=rot(ty)*r.xz;
  float ds=length(r)-.55;
  float d1=length(vec2(length(r.xy)-1.08,r.z))-.014;
  vec3 p2=r;p2.yz=rot(1.25)*p2.yz;p2.xy=rot(T*.25)*p2.xy;p2.xz=rot(.5)*p2.xz;float d2=sdT(p2,vec2(.8,.007));
  vec3 p3=r;p3.xz=rot(1.1)*p3.xz;p3.xy=rot(-T*.18)*p3.xy;p3.yz=rot(1.4)*p3.yz;float d3=sdT(p3,vec2(.68,.006));
  float u=(1.5708-atan(r.y,r.x))/1.0472;int k=int(mod(floor(u+.5),6.));float gap=smoothstep(.5,.43,abs(fract(u+.5)-.5));
  col+=stone(k)*(.55+1.3*found(k))*gap*.00007/(d1*d1+.0003);
  col+=vec3(.72,.66,1.)*.00002/(d2*d2+.0001)+vec3(.5,.8,1.)*.000015/(d3*d3+.0001);
  col+=vec3(.3,.42,1.)*.0003/(ds*ds+.006);
  if(ds<.002){vec3 n=normalize(r);vec3 nv=normalize(p);float fr=pow(1.-max(dot(nv,-rd),0.),2.5);vec3 sp=n;sp.xz=rot(T*.15)*sp.xz;float e=fbm(vec2(atan(sp.z,sp.x)*2.,sp.y*3.)+T*.12);
   col+=vec3(.02,.02,.07)+vec3(.22,.32,.9)*e*e*.8+vec3(.55,.72,1.)*fr*1.1;break;}
  t+=max(min(ds,min(d1,min(d2,d3)))*.85,.01);if(t>6.)break;}
 return col*smoothstep(1.5,1.1,L);}
void main(){vec2 fc=gl_FragCoord.xy;vec2 p=(fc-.5*R)/R.y;
 float s=clamp(S,0.,6.);float i0=floor(s);float w=smoothstep(.3,.7,s-i0);float amt=sin(3.14159*w);
 vec2 pw=(p+M*.03)*rot(amt*.3);
 vec3 col=realm(int(i0),pw*(1.-.5*w));
 if(w>.001&&i0<6.){vec3 b=realm(int(i0)+1,pw*(1.6-.6*w));col=mix(col,b,w);}
 float ang=atan(p.y,p.x);vec3 tint=mix(stone(int(i0)>0?int(i0)-1:5),stone(int(i0)),w);col+=mix(tint,vec3(1.),.4)*pow(n2(vec2(ang*34.,T*.6)),16.)*amt*smoothstep(.15,.9,length(p))*.7;col+=amt*.03;
 col*=mix(1.,.68,clamp(s,0.,1.));
 if(CA>.01)col+=core(fc)*CA;
 float g=dot(col,vec3(.299,.587,.114));col=mix(col,vec3(g)*.5,SNAP*.85);
 col*=smoothstep(1.3,.25,length(p*vec2(.75,1.)));
 gl_FragColor=vec4(col,1.);}`;
 const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return gl.getShaderParameter(o,gl.COMPILE_STATUS)?o:null};
 const vs=sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),fs=sh(gl.FRAGMENT_SHADER,FS);
 if(!vs||!fs)return null;
 const pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
 gl.useProgram(pr);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const U={};['R','T','S','SNAP','CA','M','C','G1','G2'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
 document.body.prepend(cv);document.documentElement.classList.add('gl');
 const ring=document.getElementById('ring'),secs=['top','mind','power','time','space','reality','soul'].map(id=>document.getElementById(id));
 let anchors=[0,1,2,3,4,5,6],docH=0;
 const measure=()=>{docH=document.documentElement.scrollHeight;anchors=secs.map(el=>{if(!el)return 0;const r=el.getBoundingClientRect();return r.top+scrollY+Math.min(r.height,innerHeight*1.6)/2-innerHeight/2});anchors[0]=0;for(let i=1;i<7;i++)anchors[i]=Math.max(anchors[i],anchors[i-1]+40)};
 const target=()=>{const y=scrollY;for(let i=1;i<7;i++)if(y<anchors[i])return i-1+Math.max(0,(y-anchors[i-1])/(anchors[i]-anchors[i-1]));return 6};
 const small=innerWidth<760||matchMedia('(pointer:coarse)').matches;
 let base=small?.42:.6,sc=base,W=0,H=0;
 const size=()=>{W=Math.max(2,Math.round(innerWidth*sc));H=Math.max(2,Math.round(innerHeight*sc));cv.width=W;cv.height=H;gl.viewport(0,0,W,H)};
 let Sv=0,Sn=0,snapV=0,mx=0,my=0,tx=0,ty=0;const G=[0,0,0,0,0,0];
 addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
 let raf=0,lost=false,last=0,acc=0,cnt=0,lastDraw=0,still1=false;
 const draw=now=>{
  Sn=target();Sv=still()?Sn:Sv+(Sn-Sv)*.09;if(Math.abs(Sn-Sv)<.0005)Sv=Sn;
  mx+=(tx-mx)*.05;my+=(ty-my)*.05;
  snapV+=((document.body.classList.contains('snapped')?1:0)-snapV)*(still()?1:.04);
  for(let i=0;i<6;i++)G[i]+=((FOUND.has(i)?1:0)-G[i])*(still()?1:.05);
  let ca=0,cx=0,cy=0,cz=1;
  if(ca>0&&ring){const r=ring.getBoundingClientRect();if(r.bottom<0||r.width<2)ca=0;else{cx=(r.left+r.width/2)*sc;cy=(innerHeight-(r.top+r.height/2))*sc;cz=r.width*.486*sc}}
  gl.uniform2f(U.R,W,H);gl.uniform1f(U.T,still()?12:(now/1000)%900);gl.uniform1f(U.S,Sv);gl.uniform1f(U.SNAP,snapV);gl.uniform1f(U.CA,ca);
  gl.uniform2f(U.M,mx,-my);gl.uniform3f(U.C,cx,cy,cz);gl.uniform3f(U.G1,G[0],G[1],G[2]);gl.uniform3f(U.G2,G[3],G[4],G[5]);
  gl.drawArrays(gl.TRIANGLES,0,3)};
 const loop=now=>{raf=0;if(lost)return;if(!document.hidden){
   if(last){acc+=now-last;cnt++;if(cnt===90){if(acc/cnt>26&&sc>.26){sc=Math.max(.26,sc*.8);size()}acc=cnt=0}}last=now;
   const cover=!!document.getElementById('intro');
   if(!cover&&(now-lastDraw>=30||still()||!lastDraw)){lastDraw=now;draw(now)}
   if(still()&&!cover){still1=true;return}}else last=0;
  if(!RM)raf=requestAnimationFrame(loop)};
 const kick=()=>{if(!raf&&!lost)raf=requestAnimationFrame(loop)};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;document.documentElement.classList.remove('gl')});
 cv.addEventListener('webglcontextrestored',()=>{location.reload()});
 let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{measure();size();kick()},120)});
 if(RM){addEventListener('scroll',kick,{passive:true});document.addEventListener('click',()=>setTimeout(kick,60))}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
 addEventListener('calmchange',kick);
 if(!RM){addEventListener('scroll',()=>{if(CALM)kick()},{passive:true});document.addEventListener('click',()=>{if(CALM)setTimeout(kick,60)})}
 setInterval(()=>{if(document.documentElement.scrollHeight!==docH){measure();kick()}},1500);
 addEventListener('load',()=>{measure();kick()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{measure();kick()});
 measure();size();kick();
 return{realm:()=>Math.round(Math.max(0,Math.min(6,Sv)))};
})();
