/* Cat air: warna meresap melalui topeng 20 bingkai, bunga beralih jadi bingkai, huruf ditulis satu-satu. */
(()=>{
const $=i=>document.getElementById(i),H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),Q=s=>[...document.querySelectorAll(s)],nanti=t=>new Promise(r=>setTimeout(r,diam?0:t));
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const u=$('utk').textContent.trim();if(u&&u!=='Majlis perkahwinan'){$('dr').textContent=u;$('dr').hidden=false}
const W=majlis(M),z=hijrah(W);$('tk1').textContent=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;$('hj').textContent=`${z[0]} ${z[1]} ${z[2]}H`;
new Image().src='../kebun/resap.webp';
Q('.tl').forEach(e=>{const t=e.textContent;let i=0;e.setAttribute('aria-label',t);if(/^P$/.test(e.tagName))e.setAttribute('role','text');e.innerHTML=t.split(' ').map(w=>`<span class="pr" aria-hidden="true">${[...w].map(c=>`<span class="hf" style="--i:${i++}">${c.replace('&','&amp;').replace('<','&lt;')}</span>`).join('')}</span>`).join(' ')});
const bg=$('bg1'),i1=$('i1'),resap=e=>{if(diam)return;e.classList.add('meresap');e.addEventListener('animationend',()=>e.classList.remove('meresap'),{once:true})};
bg.classList.add('padat');i1.classList.add('besar');if(diam){bg.classList.remove('padat');i1.classList.remove('besar')}
const bk=$('bk'),mk=$('muka');let dah=0;mk.addEventListener('click',e=>{if(e.target!==bk)bk.click()});
bk.addEventListener('click',async()=>{if(dah)return;dah=1;const mn=q('.mono');if(diam){mk.style.display='none';H.classList.remove('kunci');return}
 mn.style.opacity=0;/* bunga meresap atas kertas muka */const s=bg.cloneNode(true);s.removeAttribute('id');s.style.zIndex=2;mk.append(s);await Promise.all([...s.querySelectorAll('img')].map(x=>x.decode().catch(()=>{})));resap(s);s.classList.add('meresap');await nanti(1750);
 mk.style.transition='none';mk.style.display='none';scrollTo(0,0);await nanti(250);mn.animate([{opacity:0},{opacity:1}],{duration:900,delay:500,fill:'backwards'});mn.style.opacity='';bg.getBoundingClientRect();bg.classList.remove('padat');await nanti(1700);i1.classList.remove('besar');await nanti(1200);
 const T=Q('.isi1 .tl');for(const t of[T[0],T[1],T[2],T[3]]){t.style.setProperty('--d',t.classList.contains('nm')?'70ms':'28ms');t.classList.add('tulis');await nanti(t.classList.contains('nm')?700:380)}H.classList.remove('kunci')});
W.setHours(M.mula,0,0,0);const n2=n=>String(n).padStart(2,'0'),j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=n2(v[i]);if(b.textContent!==n)b.textContent=n})};k();setInterval(k,1e3);
const I=[...$('ik').content.children];[...$('at').children].forEach((l,i)=>{const s=document.createElement('span');s.append(...l.childNodes);l.append(I[i%4].cloneNode(true),s)});
const o=new IntersectionObserver(E=>E.forEach(async e=>{if(!e.isIntersecting)return;const t=e.target;o.unobserve(t);if(t.classList.contains('lkr')){const w=t.querySelector('.wr');await w.decode().catch(()=>{});await nanti(350);t.classList.add('jadi');resap(w)}else if(t.classList.contains('tl'))t.classList.add('tulis');else t.classList.remove('lambat')}),{rootMargin:'0px 0px -14% 0px',threshold:.05});
Q('.lkr,.bh .tl').forEach(e=>o.observe(e));if(!diam)Q('.bh>*:not(.lkr):not(.tl):not(template)').forEach(e=>{e.classList.add('lambat');o.observe(e)});
})();
