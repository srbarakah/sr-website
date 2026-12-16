/* Tanglung dinyalakan, malam jadi terang, nama muncul dari kabur. Latar kekal, panel naik di atasnya. */
(()=>{
const $=i=>document.getElementById(i),B=document.body,H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),nanti=t=>new Promise(r=>setTimeout(r,diam?0:t));
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const u=$('utk').textContent.trim();if(u&&u!=='Majlis perkahwinan')$('dr').textContent=u;
const W=majlis(M);$('tk1').innerHTML=`<span>${HR[W.getDay()]}</span><b>${W.getDate()}</b><span>${BLN[W.getMonth()]} ${W.getFullYear()}</span>`;
const bk=$('bk');let dah=0;$('tgl').onclick=()=>bk.click();
bk.addEventListener('click',async()=>{if(dah)return;dah=1;const m=$('muka'),habis=()=>{m.style.display='none';H.classList.remove('kunci');scrollTo(0,0)};if(diam)return habis();m.classList.add('nyala');const l=q('.ltr'),an=[...q('.hr1').children,$('pr')];an.forEach(x=>x.style.opacity=0);
 await nanti(950);m.animate([{opacity:1},{opacity:0}],{duration:1300,easing:'ease-in-out',fill:'both'});l.animate([{filter:'brightness(.17) saturate(.75)'},{filter:'brightness(.55)',offset:.35},{filter:'brightness(.45)',offset:.42},{filter:'brightness(1.12)',offset:.8},{filter:'none'}],{duration:2600,easing:'ease-out'});
 an.forEach((x,i)=>{x.style.opacity='';x.animate([{opacity:0,filter:'blur(14px)',transform:'translateY(10px)'},{opacity:1,filter:'blur(0)',transform:'none'}],{duration:1400,delay:900+i*330,easing:'ease-out',fill:'backwards'})});await nanti(1300);habis()});
const L=window.LAGU,ik=()=>{B.classList.toggle('lagu',!L.paused);$('pt').textContent=L.paused?'Main lagu':'Henti lagu'};['play','pause'].forEach(e=>L.addEventListener(e,ik));ik();$('pr').onclick=()=>$('mz').click();
W.setHours(M.mula,0,0,0);const n2=n=>String(n).padStart(2,'0'),j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=n2(v[i]);if(b.textContent!==n)b.textContent=n})};k();setInterval(k,1e3);
const R=$('rel'),T=$('ttk'),kn=()=>Math.round(R.scrollLeft/Math.max(1,R.clientWidth)),tt=()=>{const i=kn();[...T.children].forEach((x,j)=>x.classList.toggle('k',i===j))},G=d=>{const n=R.children.length;R.scrollTo({left:((kn()+d+n)%n)*R.clientWidth,behavior:diam?'auto':'smooth'})};T.innerHTML='<i></i>'.repeat(R.children.length);tt();R.addEventListener('scroll',tt,{passive:true});$('gk').onclick=()=>G(-1);$('gn').onclick=()=>G(1);
const h=$('hadir');$('bh').onclick=()=>{h.showModal();h.scrollTop=0};$('hx').onclick=()=>h.close();h.addEventListener('click',e=>{if(e.target===h&&e.clientY<h.getBoundingClientRect().top)h.close()});
document.querySelectorAll('.pn,.gb,.kt,.tb,.bk1').forEach(e=>e.classList.add('t1'));const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('nampak');o.unobserve(e.target)}}),{threshold:.06});document.querySelectorAll('.t1').forEach(e=>o.observe(e));
})();
