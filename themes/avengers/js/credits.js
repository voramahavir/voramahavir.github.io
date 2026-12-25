// Film touches outside the shared sections: the hero stats decode in like a readout, and the closing credits roll,
// with a button to replay the intro.
{
 const decode=el=>{const tn=el.firstChild;if(!tn||tn.nodeType!==3||RM)return;const fin=tn.nodeValue,G='0123456789#%&';let k=0;
  const id=setInterval(()=>{k++;tn.nodeValue=fin.split('').map((c,i)=>k>6+i*3?c:G[Math.floor(Math.random()*G.length)]).join('');if(k>7+fin.length*3){clearInterval(id);tn.nodeValue=fin}},55)};
 const go=()=>{if(document.getElementById('intro'))return setTimeout(go,300);document.querySelectorAll('.dossier .stats>div').forEach((el,i)=>setTimeout(()=>decode(el),i*180))};setTimeout(go,300)}
{const cr=document.getElementById('credits'),cd=document.getElementById('cdown');if(cr&&cd){
 cd.textContent='Designed, written and built by Mahavir Vora.';
 let ct=0;const cio=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){ct=setTimeout(()=>{cr.classList.add('roll');cio.disconnect()},RM?0:1100)}else clearTimeout(ct)}},{threshold:.4});cio.observe(cr);
 const rp=document.getElementById('replay');if(rp)rp.addEventListener('click',()=>{try{sessionStorage.removeItem('intro')}catch(e){}scrollTo(0,0);location.reload()})}}
