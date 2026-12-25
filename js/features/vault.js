// ---- The vault: the hero's 3D room. Six stones float over a plinth and light the room in their
// ---- colours. One shader draws it all. The stones line up with the hero ring, so the 4D shape
// ---- floats at their centre. Without WebGL the flat ring sits in a still photo of the room
// ---- (html.novault, photos/vault-still.webp, made by lab/still.html); with Data Saver on, just the ring.
const VAULT=(()=>{
 try{if(navigator.connection&&navigator.connection.saveData)return null}catch(e){}
 const top=document.getElementById('top'),ring=document.getElementById('ring');if(!top||!ring)return null;
 const cv=document.createElement('canvas');cv.id='vault';cv.setAttribute('aria-hidden','true');
 let gl=null,par=null;
 const none=()=>{document.documentElement.classList.add('novault');return null};

 // Scene constants shared by the shader and by the maths that places the stone links.
 const RING_R=.78,RING_Y=1.95,TILT=.38,SPIN=.1,CAM_Z=6.6,CAM_Y=1.6,TA_Y=1.3,FL=1.75,PX=.15,PY=.08;
 const lin=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));
 const LC=new Float32Array(SC.flatMap(lin));

 const FS=`precision highp float;
uniform vec2 R;uniform float T,SNAP,CI,Z,SI,HC;uniform vec2 M,OFF;uniform vec3 LC[6],TN;uniform float LI[6],PL[6],FD[6];
#define PI 3.14159265
const float RR=${RING_R},RY=${RING_Y},TL=${TILT},SPN=${SPIN};
const vec3 SPOS=vec3(0.,5.4,.6),SCOL=vec3(1.,.9,.78),CORE=vec3(0.,${RING_Y},0.);
vec3 SPs[6];
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n2(p);p=p*2.03+17.1;a*=.5;}return v;}
float sdBox(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float sdCyl(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}
float sdOct(vec3 p,float s){p=abs(p);return (p.x+p.y+p.z-s)*.57735;}
vec3 stonePos(float fi){float a=T*SPN+fi*PI/3.+PI*.5;vec3 q=vec3(cos(a)*RR,sin(a)*RR,0.);q.yz=rot(TL)*q.yz;return q+vec3(0.,RY+.05*sin(T*.9+fi*1.7),0.);}
// the room: floor, back wall, two columns, a stepped plinth
float mapS(vec3 p){
 float d=p.y;
 d=min(d,p.z+1.9);
 vec3 q=p;q.x=abs(q.x)-2.7;q.z+=1.45;d=min(d,sdBox(q-vec3(0.,2.2,0.),vec3(.26,2.2,.26))-.02);
 d=min(d,sdCyl(p-vec3(0.,.05,0.),.95,.05)-.01);
 d=min(d,sdCyl(p-vec3(0.,.5,0.),.42,.42)-.02);
 d=min(d,sdCyl(p-vec3(0.,.95,0.),.7,.04)-.015);
 return d;}
// the six stones and the glass core (hidden when the 4D shape is drawn there instead)
float mapG(vec3 p,out float id){id=-1.;float bnd=length(p-CORE)-RR-.3;if(bnd>.25)return bnd;float d=1e5;
 for(int i=0;i<6;i++){vec3 q=p-SPs[i];q.xz=rot(T*.6+float(i))*q.xz;q.xy=rot(.22)*q.xy;float g=sdOct(q*vec3(1.,.68,1.),.05)*.68-.003;if(g<d){d=g;id=float(i);}}
 if(HC<.5){float c=length(p-CORE)-.15;if(c<d){d=c;id=6.;}}
 return d;}
float matS(vec3 p,float s){return p.y<=s+.002?1.:(p.z+1.9<=s+.002?2.:3.);}
vec3 nrmS(vec3 p,float k){vec2 e=vec2(k,-k);return normalize(e.xyy*mapS(p+e.xyy)+e.yyx*mapS(p+e.yyx)+e.yxy*mapS(p+e.yxy)+e.xxx*mapS(p+e.xxx));}
vec3 nrmG(vec3 p){vec2 e=vec2(.0035,-.0035);float i;return normalize(e.xyy*mapG(p+e.xyy,i)+e.yyx*mapG(p+e.yyx,i)+e.yxy*mapG(p+e.yxy,i)+e.xxx*mapG(p+e.xxx,i));}
float shadow(vec3 o,vec3 d,float mt){float r=1.,t=.03;for(int i=0;i<16;i++){float h=mapS(o+d*t);r=min(r,9.*h/t);t+=clamp(h,.04,.45);if(r<.01||t>mt)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float o=0.,w=1.;for(int i=1;i<=4;i++){float h=.03+.11*float(i);o+=(h-mapS(p+n*h))*w;w*=.65;}return clamp(1.-2.2*o,0.,1.);}
float scatter(vec3 o,vec3 d,vec3 P,float tm){vec3 q=o-P;float b=dot(d,q);float h=sqrt(max(dot(q,q)-b*b,1e-4));return (atan((tm+b)/h)-atan(b/h))/h;}
float halo(vec3 o,vec3 d,vec3 P,float tm){vec3 q=P-o;float s=dot(q,d);if(s<0.||s>tm+.25)return 0.;float h2=dot(q,q)-s*s;return .0025/(h2+.0015)+.004/(h2+.025);}
// light i: 0-5 are the stones (found ones burn brighter), 6 is the core
void light(int i,out vec3 P,out vec3 c,out float I){P=CORE;c=TN;I=CI*.5;
 for(int j=0;j<6;j++){if(j==i){P=SPs[j];c=LC[j];I=LI[j]*(1.+PL[j]*2.)*(1.+.3*FD[j]);}}}
float cone(vec3 q){return smoothstep(.955,.985,dot(normalize(q-SPOS),normalize(vec3(0.,1.,0.)-SPOS)));}
void main(){
 vec2 p=(gl_FragCoord.xy-.5*R)/R.y*Z-OFF;
 for(int i=0;i<6;i++)SPs[i]=stonePos(float(i));
 vec3 ro=vec3(M.x*${PX},${CAM_Y}+M.y*${PY},${CAM_Z});vec3 ta=vec3(0.,${TA_Y},0.);
 vec3 cw=normalize(ta-ro),cu=normalize(cross(cw,vec3(0.,1.,0.))),cv=cross(cu,cw);
 vec3 rd=normalize(p.x*cu+p.y*cv+${FL}*cw);
 float t=0.,m=-1.,sm=1e5,sid=-1.,st=0.;bool hit=false;
 for(int i=0;i<96;i++){vec3 q=ro+rd*t;float id;float g=mapG(q,id),s=mapS(q),d=min(g,s);
  if(g<s&&g/t<sm){sm=g/t;sid=id;st=t;}
  if(d<.0012*t+.0005){hit=true;m=g<s?10.+id:matS(q,s);break;}
  t+=d*.9;if(t>16.)break;}
 vec3 bg=vec3(.004,.005,.011),col=bg;float tm=hit?t:16.;
 if(hit){
  vec3 pos=ro+rd*t,v=-rd;
  if(m>=15.5){ // the core: a dark glass orb with the six colours turning inside
   vec3 n=nrmG(pos);float fr=pow(1.-max(dot(n,v),0.),2.5);vec3 sp=n;sp.xz=rot(T*.3)*sp.xz;
   float e=fbm(vec2(atan(sp.z,sp.x)*1.5,sp.y*2.5)+T*.15);
   float a=mod(atan(sp.y,sp.x)/(PI/3.)+e*2.,6.);vec3 sw=TN;for(int i=0;i<6;i++){float w=max(0.,1.-abs(a-float(i)-.5));sw+=LC[i]*LI[i]*w*1.5;}
   col=vec3(.01,.012,.03)+sw*CI*e*e*1.4+mix(TN,vec3(1.),.5)*fr*CI*1.1
    +SCOL*pow(max(dot(reflect(rd,n),normalize(SPOS-pos)),0.),60.)*SI*2.;
  }else if(m>=10.){ // a stone: bright heart, brighter rim, a glint from the spotlight
   vec3 n=nrmG(pos),P,c;float I;int k=int(m-10.+.5);light(k,P,c,I);float f=0.;for(int j=0;j<6;j++){if(j==k)f=FD[j];}
   float fr=pow(1.-max(dot(n,v),0.),2.5)*.75,heart=pow(max(dot(n,v),0.),2.);
   float Iv=min(I,1.25);col=c*Iv*(.2+2.*pow(heart,4.)+1.5*fr)+SCOL*pow(max(dot(reflect(rd,n),normalize(SPOS-pos)),0.),30.)*SI*1.4
    +vec3(1.)*pow(h21(sign(n.xz)+sign(n.y)*2.3+floor(T*2.+m)),30.-18.*f)*I*(.5+.5*f);
  }else{
   vec3 n=nrmS(pos,.0006*t);float alb,sp,gl,e=0.;
   if(m<1.5){float k=fbm(pos.xz*1.3);alb=.022*(.75+.6*k);sp=1.1*(.6+.8*k);gl=mix(70.,200.,k);
    float tile=max(step(.985,fract(pos.x*.8)),step(.985,fract(pos.z*.8)));alb*=1.-.4*tile;sp*=1.-.6*tile;}
   else if(m<2.5){float k=fbm(pos.xy*vec2(.9,1.6)+3.);alb=.03*(.6+.8*k);sp=.12;gl=10.;
    float seam=max(step(.988,fract(pos.x*.42+.5)),step(.99,fract(pos.y*.36)));alb*=1.-.6*seam;}
   else{alb=.06;sp=.9;gl=70.;
    float r=length(pos.xz); // a glowing inlay on the plinth top, in the room's current colour
    if(pos.y>.97)e=smoothstep(.03,.008,abs(r-.52))*(.8+.2*sin(T*2.));}
   float o=ao(pos,n);
   vec3 acc=vec3(.03,.032,.05)*(.5+.5*n.y)*o;
   for(int i=0;i<7;i++){
    vec3 P,c;float I;light(i,P,c,I);if(I<.002)continue;
    vec3 L=P-pos;float d2=dot(L,L);vec3 l=L*inversesqrt(d2);
    float ndl=max(dot(n,l),0.);if(ndl<=0.)continue;
    float att=I*1.6/(d2+.08);if(att*ndl<.015)continue;
    float sh=i<6?shadow(pos+n*.01,l,sqrt(d2)-.16):1.;
    acc+=c*att*ndl*sh*(alb+pow(max(dot(n,normalize(l+v)),0.),gl)*sp);}
   // the spotlight from above
   float k=cone(pos);
   if(k*SI>.001){vec3 L=SPOS-pos;float d2=dot(L,L);vec3 l=L*inversesqrt(d2);float ndl=max(dot(n,l),0.);
    if(ndl>0.){float sh=shadow(pos+n*.01,l,sqrt(d2)-.1);acc+=SCOL*SI*k*30./d2*ndl*sh*(alb+pow(max(dot(n,normalize(l+v)),0.),gl)*sp);}}
   col=acc*(.55+.45*o)+TN*e*CI*1.2;
   if(m<1.5){ // polished floor: soft reflections of every light
    vec3 rr=reflect(rd,n);float fr=.2+.8*pow(1.-max(dot(n,v),0.),4.);
    for(int i=0;i<7;i++){vec3 P,c;float I;light(i,P,c,I);col+=c*I*halo(pos,rr,P,20.)*.6*fr;}}
   col=mix(bg,col,exp(-max(t-6.,0.)*.12));
  }
 }
 // smooth stone edges: blend in a stone's glow where the ray only grazed it
 if(sid>=0.&&!(hit&&m>=10.)&&st<tm){float pix=2.2*Z/(R.y*${FL});float cov=1.-smoothstep(0.,pix,sm);cov*=cov*(3.-2.*cov);
  if(cov>0.){vec3 P,c;float I;light(int(sid+.5),P,c,I);vec3 ec=sid>5.5?mix(TN,vec3(1.),.5)*CI:c*min(I,1.25)*.75;col=mix(col,max(col,ec),cov);}}
 // light in the air: haze and halos around each stone
 for(int i=0;i<7;i++){vec3 P,c;float I;light(i,P,c,I);col+=c*I*(scatter(ro,rd,P,tm)*.0007+halo(ro,rd,P,tm)*.22);}
 // the spotlight's beam and the dust drifting through it
 float vol=0.,tv=min(tm,12.),j=h21(gl_FragCoord.xy+fract(T*7.));
 for(int i=0;i<12;i++){vec3 q=ro+rd*((float(i)+j)/12.*tv);vol+=cone(q)*smoothstep(0.,1.2,q.y);}
 vol*=tv/12.;
 vec2 dq=p*26.+vec2(sin(T*.13)*2.,-T*.18);vec2 di=floor(dq),df=fract(dq)-.5;float dh=h21(di);
 float mote=step(.9,dh)*smoothstep(.08,0.,length(df-(vec2(dh,h21(di+3.1))-.5)*.6))*(.5+.5*sin(T*1.7+dh*40.));
 col+=SCOL*SI*(vol*.028+mote*min(vol,1.)*.4);
 // film lens: a thin horizontal anamorphic streak through each lit stone, cooled toward blue
 for(int i=0;i<7;i++){vec3 P,c;float I;light(i,P,c,I);vec3 d=P-ro;float z=dot(d,cw);if(z<.1||I<.02)continue;
  vec2 dp=p-vec2(dot(d,cu),dot(d,cv))/z*${FL};col+=mix(c,vec3(.35,.6,1.),.45)*min(I,1.25)*exp(-abs(dp.y)*140.)*exp(-abs(dp.x)*2.6)*.055;}
 float g=dot(col,vec3(.299,.587,.114));col=mix(col,vec3(g)*.6,SNAP*.9);
 col=1.-exp(-col*1.1);
 col=pow(col,vec3(.4545));
 // film grade: crushed blacks, teal shadows, warm highlights
 {float l=dot(col,vec3(.299,.587,.114));col=max(col-.008,0.)*1.02;col*=mix(vec3(.88,1.,1.07),vec3(1.07,1.,.9),smoothstep(.08,.7,l));}
 vec2 u=gl_FragCoord.xy/R;col*=.55+.45*pow(16.*u.x*u.y*(1.-u.x)*(1.-u.y),.2);
 col+=(h21(gl_FragCoord.xy+fract(T))-.5)/255.;
 gl_FragColor=vec4(col,1.);}`;

 // One link per stone, laid over the drawn stone, so the vault works by keyboard and screen reader.
 // stones.js gives them the same chime and hunt hints as the ring's gems, so they exist from the start;
 // CSS hides them until the vault is drawing.
 const IDS=['mind','power','time','space','reality','soul'],LBL=['About','Skills','Experience','Projects','Recognition','Contact'];
 const box=document.createElement('div');box.id='vstones';
 box.innerHTML=IDS.map((id,i)=>`<a class="vst" href="#${id}" style="--k:${SC[i]}" aria-label="${SN[i]} stone, go to ${LBL[i]}"><span>${SN[i]} · ${LBL[i]}</span></a>`).join('');
 top.appendChild(box);
 const links=[...box.children];
 // Set up WebGL once the page has loaded, compiling off the main thread where the browser can, so the shader never
 // holds up the first paint. Until it is ready the hero keeps the flat ring.
 // Even creating the context can take a few hundred ms on a slow phone, so that waits for load too.
 let api=null;
 const begin=()=>{
  try{gl=cv.getContext('webgl',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance'})}catch(e){}
  if(!gl)return none();
  // A software renderer (no GPU) would draw this on the CPU and stall the page: use the still instead.
  try{const d=gl.getExtension('WEBGL_debug_renderer_info'),r=String(d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER));if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r)){none();return}}catch(e){}
  if(document.documentElement.classList.contains('novault'))return;
  par=gl.getExtension('KHR_parallel_shader_compile');
  const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  const wait=()=>{if(par&&!gl.getProgramParameter(pr,par.COMPLETION_STATUS_KHR)){setTimeout(wait,40);return}
   if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return none();api=boot(pr)};
  wait()};
 const boot=pr=>{
 gl.useProgram(pr);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const U={};['R','T','SNAP','CI','Z','SI','HC','M','OFF','LC','TN','LI','PL','FD'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
 gl.uniform3fv(U.LC,LC);
 top.prepend(cv);document.documentElement.classList.add('vault');

 let hover=-1;
 links.forEach((a,i)=>{const on=()=>{hover=i;kick()},off=()=>{if(hover===i)hover=-1;kick()};
  a.addEventListener('pointerenter',on);a.addEventListener('pointerleave',off);a.addEventListener('focus',on);a.addEventListener('blur',off);
  a.addEventListener('click',()=>{PLv[i]=1;kick()})});

 const small=innerWidth<760||matchMedia('(pointer:coarse)').matches;
 let scale=small?.5:(devicePixelRatio>1.5?.9:.75),half=false,odd=false,W=0,H=0,cw=0,ch=0;
 const size=()=>{const r=top.getBoundingClientRect();cw=r.width;ch=r.height;W=Math.max(2,Math.round(cw*scale));H=Math.max(2,Math.round(ch*scale));cv.width=W;cv.height=H;gl.viewport(0,0,W,H)};

 // Camera maths, the same as the shader's, for placing the scene and the links.
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const norm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const cam=(mx,my)=>{const ro=[mx*PX,CAM_Y+my*PY,CAM_Z],cw_=norm(sub([0,TA_Y,0],ro)),cu=norm(cross(cw_,[0,1,0]));return{ro,cw:cw_,cu,cv:cross(cu,cw_)}};
 const proj=(c,P)=>{const v=sub(P,c.ro),z=dot(v,c.cw);return[dot(v,c.cu)/z*FL,dot(v,c.cv)/z*FL]};
 const stonePos=(i,T)=>{const a=T*SPIN+i*Math.PI/3+Math.PI/2;let x=Math.cos(a)*RING_R,y=Math.sin(a)*RING_R,z=0;
  const c=Math.cos(TILT),s=Math.sin(TILT);[y,z]=[c*y-s*z,s*y+c*z];return[x,y+RING_Y+.05*Math.sin(T*.9+i*1.7),z]};
 // Fit the stone ring to the hero ring: its centre on the ring's centre, its radius at 40% of the ring's width.
 const c0=cam(0,0),u0=proj(c0,[0,RING_Y,0]),ru=proj(c0,[RING_R,RING_Y,0])[0]-u0[0];
 let off=[0,0],zoom=1,lastFade='';const narrow=matchMedia('(max-width:860px)');
 const fit=()=>{const r=ring.getBoundingClientRect(),b=cv.getBoundingClientRect();if(r.width<2||ch<2)return;
  zoom=ru*ch/(r.width*.4);
  // on one-column layouts the text sits below the ring: fade the room out before it
  const fade=narrow.matches?Math.round(r.bottom-b.top-r.height*.08)+'px':'',vt=narrow.matches?Math.round(r.top-b.top+r.height*.02)+'px':'';if(fade+vt!==lastFade){cv.style.setProperty('--vf',fade||null);cv.style.setProperty('--vt',vt||null);lastFade=fade+vt}off=[(r.left+r.width/2-b.left-cw/2)*zoom/ch-u0[0],(ch/2-(r.top+r.height/2-b.top))*zoom/ch-u0[1]]};

 const LI=new Float32Array(6),PLv=new Float32Array(6),FDv=new Float32Array(6),TNv=new Float32Array(3);
 let CI=0,SIv=0,snapV=0,T=0,mx=0,my=0,tx=0,ty=0,last=0,t0=0,raf=0,on=true,acc=0,cnt=0,shownC='';
 addEventListener('pointermove',e=>{if(e.pointerType==='touch'||still())return;tx=e.clientX/innerWidth*2-1;ty=-(e.clientY/innerHeight*2-1)},{passive:true});

 const frame=now=>{raf=0;
  if(!on||document.hidden){last=0;return}
  if(document.getElementById('intro')){last=0;raf=requestAnimationFrame(frame);return} // wait for the intro to finish
  if(!t0)t0=now;
  const dt=last?Math.min(.05,(now-last)/1000):.016;
  if(last&&now-last<100&&!still()){acc+=now-last;cnt++;if(cnt===90){if(acc/cnt>24){if(scale>.5){scale=Math.max(.5,scale*.85);size()}else half=true}acc=cnt=0}}
  last=now;if(!still())T+=dt;else{tx=ty=0}
  mx+=(tx-mx)*.05;my+=(ty-my)*.05;
  const k=still()?1:1-Math.pow(.002,dt),snap=document.body.classList.contains('snapped');
  // the lights come on one by one: spotlight, then each stone, then the core
  const el=(now-t0)/1000,lit=i=>still()?1:Math.min(1,Math.max(0,(el-.2-i*.22)/.5));
  let moving=Math.abs(tx-mx)+Math.abs(ty-my)>.002;
  const ease=(v,to)=>{const n=v+(to-v)*k;if(Math.abs(to-n)>.002)moving=true;return n};
  for(let i=0;i<6;i++){LI[i]=ease(LI[i],(snap?.04:hover<0?1:(i===hover?2.6:.22))*lit(i+1));PLv[i]*=Math.pow(.02,dt);if(PLv[i]>.01)moving=true;FDv[i]=ease(FDv[i],FOUND.has(i)?1:0)}
  CI=ease(CI,(snap?.03:hover<0?1:.35)*lit(7));SIv=ease(SIv,(snap?.06:hover<0?1:.75)*lit(0));snapV=ease(snapV,snap?1:0);
  let sw=0;TNv.fill(0);for(let i=0;i<6;i++){for(let j=0;j<3;j++)TNv[j]+=LC[i*3+j]*LI[i];sw+=LI[i]}for(let j=0;j<3;j++)TNv[j]=sw>.01?TNv[j]/sw:.3;
  const c=hover>=0?SC[hover]:'';if(c!==shownC){top.style.setProperty('--c',c||null);top.style.setProperty('--hc',c||null);top.classList.toggle('tint',!!c);shownC=c}
  fit();
  gl.uniform2f(U.R,W,H);gl.uniform1f(U.T,T);gl.uniform1f(U.SNAP,snapV);gl.uniform1f(U.CI,CI);gl.uniform1f(U.Z,zoom);gl.uniform1f(U.SI,SIv);
  let hc=0;try{hc=HYPER?1:0}catch(e){}gl.uniform1f(U.HC,hc);gl.uniform2f(U.M,mx,my);gl.uniform2f(U.OFF,off[0],off[1]);
  gl.uniform3fv(U.TN,TNv);gl.uniform1fv(U.LI,LI);gl.uniform1fv(U.PL,PLv);gl.uniform1fv(U.FD,FDv);
  odd=!odd;if(!half||odd||still())gl.drawArrays(gl.TRIANGLES,0,3);
  const cm=cam(mx,my);links.forEach((a,i)=>{const [x,y]=proj(cm,stonePos(i,T));a.style.transform=`translate(${(x+off[0])/zoom*ch+cw/2}px,${ch/2-(y+off[1])/zoom*ch}px)`});
  if(!still()||moving)raf=requestAnimationFrame(frame)};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};

 if('ResizeObserver' in window)new ResizeObserver(()=>{size();kick()}).observe(top);else addEventListener('resize',()=>{size();kick()});
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{on=es[0].isIntersecting;if(on)kick()}).observe(top);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
 addEventListener('calmchange',kick);addEventListener('scroll',()=>{if(still())kick()},{passive:true});
 document.addEventListener('click',()=>setTimeout(kick,60));
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=false;document.documentElement.classList.remove('vault');none()});
 size();kick();
 // realm.js skips its own frame while the vault fills the screen
 return()=>{if(!on)return false;const r=cv.getBoundingClientRect();return r.top<=64&&r.bottom>=innerHeight}};
 if(document.readyState==='complete')setTimeout(begin,0);else addEventListener('load',()=>setTimeout(begin,0),{once:true});
 return{covers:()=>!!api&&api()};
})();
