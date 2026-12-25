// The career timeline with every project, project briefs and the hero profile summary.
const jobH=([w,r,o,b,now])=>`<div class="job${now?' now':''}">${now?hsB(2,'left:-38px;top:-2px'):''}<div class="when">${w}</div><h3>${r}</h3><div class="org">${o}</div><ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fd=v=>{if(!v)return 'present';const [y,mo]=v.split('-');return mo?`${MN[+mo-1]} ${y}`:y};
const dur=(a,b)=>{if(!a.includes('-')||(b&&!b.includes('-')))return '';const [y1,m1]=a.split('-').map(Number),e=b?b.split('-').map(Number):[new Date().getFullYear(),new Date().getMonth()+1];const n=(e[0]-y1)*12+(e[1]-m1)||1;const y=Math.floor(n/12),m=n%12;return [y?`${y} year${y>1?'s':''}`:'',m?`${m} month${m>1?'s':''}`:''].filter(Boolean).join(' ')};
const PW=['One','Two','Three','Four'];
const mchip=i=>`<button class="mchip${MS[i][2]?'':' live'}" type="button" data-m="${i}">${MS[i][0]}<small>${fd(MS[i][1])} – ${fd(MS[i][2])}</small></button>`;
const phH=p=>{const [k,t,w,d,js]=PH[p];return `<div class="phase"><div class="pk">${k} · ${w}</div><h3>${t}</h3><p>${d}</p><div class="mchips">${MS.map((m,i)=>m[3]===p?mchip(i):'').reverse().join('')}</div></div>`+js.map(j=>jobH(jobs[j])).join('')};
// Stages 3 and 4 show in full; Stages 1 and 2 (2015 to 2019) fold behind one button to keep the section short.
{const early=[1,0],nR=early.reduce((n,p)=>n+PH[p][4].length,0),nP=MS.filter(m=>early.includes(m[3])).length;
 document.getElementById('jobs').innerHTML=[3,2].map(phH).join('')+`<button class="more" type="button" id="moreb" aria-expanded="false" aria-controls="early"><span>Show early career</span><small>2015 to 2019 · ${nR} roles · ${nP} projects</small></button><div id="early" hidden>${early.map(phH).join('')}</div>`;
 const b=document.getElementById('moreb'),e=document.getElementById('early');
 b.addEventListener('click',()=>{const o=e.hidden;e.hidden=!o;b.setAttribute('aria-expanded',o);b.firstChild.textContent=o?'Hide early career':'Show early career';play('blip')})}
{const dlg=document.createElement('dialog');dlg.id='mfile';dlg.setAttribute('aria-labelledby','mft');
 dlg.innerHTML='<div class="mf"><button class="mx" type="button" aria-label="Close project brief">&times;</button><div id="mfb"></div><div class="mnav"><button type="button" id="mprev">Previous project</button><button type="button" id="mnext">Next project</button></div></div>';
 document.body.appendChild(dlg);let cur=0,opener=null;
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const fill=i=>{cur=(i+MS.length)%MS.length;const [n,a,b,p]=MS[cur],br=BRIEF[n],d=dur(a,b);
  const rows=br?[['Challenge',br.challenge],['My role',br.role],['Team',br.team],['Approach',br.approach],['Outcome',br.outcome],['Tech stack',br.stack]].filter(r=>r[1]):[];
  document.getElementById('mfb').innerHTML=`<div class="hd">Project ${String(cur+1).padStart(2,'0')} of ${MS.length} · ${PH[p][1]}</div><h3 id="mft">${esc(n)}</h3><div class="meta"><span>${fd(a)} to ${fd(b)}</span>${d?`<span>${d}</span>`:''}<b>${b?'Complete':'Active'}</b></div>${rows.length?`<dl>${rows.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:'<p class="pend">Project details are coming soon.</p>'}`};
 const open=(i,src)=>{opener=src||null;fill(i);if(typeof dlg.showModal==='function'){if(!dlg.open)dlg.showModal()}else dlg.setAttribute('open','');play('blip')};
 const close=()=>{if(typeof dlg.close==='function')dlg.close();else dlg.removeAttribute('open')};
 dlg.addEventListener('close',()=>{if(opener&&opener.focus)opener.focus()});
 dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
 dlg.querySelector('.mx').addEventListener('click',close);
 document.getElementById('mprev').addEventListener('click',()=>fill(cur-1));document.getElementById('mnext').addEventListener('click',()=>fill(cur+1));
 document.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){e.preventDefault();open(+b.dataset.m,b)}});
 window.__mission=open}
{
 const decode=el=>{const tn=el.firstChild;if(!tn||tn.nodeType!==3||RM)return;const fin=tn.nodeValue,G='0123456789#%&';let k=0;
  const id=setInterval(()=>{k++;tn.nodeValue=fin.split('').map((c,i)=>k>6+i*3?c:G[Math.floor(Math.random()*G.length)]).join('');if(k>7+fin.length*3){clearInterval(id);tn.nodeValue=fin}},55)};
 const go=()=>{if(document.getElementById('intro'))return setTimeout(go,300);document.querySelectorAll('.dossier .stats>div').forEach((el,i)=>setTimeout(()=>decode(el),i*180))};setTimeout(go,300)}
