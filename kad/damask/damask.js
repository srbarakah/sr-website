/* Mohor hilang, empat kepak damask berpusing keluar, pengantin berpusing. Penutup sampul terbuka bila bahagian sampai. */
(()=>{
const $=i=>document.getElementById(i),H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),nanti=t=>new Promise(r=>setTimeout(r,diam?0:t));
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const u=$('utk').textContent.trim();if(u&&u!=='Majlis perkahwinan'){$('dr').textContent=u;$('dr').hidden=false}
const W=majlis(M);$('tk1').textContent=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;
/* pengantin berpusing: enam lukisan, pudar silang */
const T=[...$('tari').children];let tari=0;const pusing=async()=>{if(tari||diam)return;tari=1;let a=T[0];for(const[i,t]of[[1,420],[2,330],[3,330],[4,330],[2,330],[3,330],[4,360],[1,480],[5,1500],[0,0]]){const b=T[i];b.style.zIndex=1;a.style.zIndex=0;b.animate([{opacity:0},{opacity:1}],{duration:170,fill:'both'});const l=a;setTimeout(()=>l.getAnimations().concat(l.animate([{opacity:1},{opacity:0}],{duration:110,fill:'both'}))&&0,110);a=b;await nanti(t||200)}await nanti(300);T.forEach(x=>{x.getAnimations().forEach(y=>y.cancel());x.style.zIndex=''});tari=0};$('psg').onclick=pusing;
const bk=$('bk');let dah=0;$('mh').onclick=()=>bk.click();
bk.addEventListener('click',async()=>{if(dah)return;dah=1;const m=$('muka'),habis=()=>{m.style.display='none';H.classList.remove('kunci');scrollTo(0,0)};if(diam)return habis();
 const an=[...q('.hr1').children].filter(x=>x.id!=='psg');an.forEach(x=>x.style.opacity=0);
 $('mh').animate([{scale:1,opacity:1},{scale:1.1,opacity:1,offset:.35},{scale:1.35,opacity:0}],{duration:620,easing:'ease-in',fill:'both'});await nanti(480);
 const o={duration:1750,easing:'cubic-bezier(.5,.02,.3,1)',fill:'both'},L=(s,r,d)=>q(s).animate([{transform:'none'},{transform:r(14),offset:.22},{transform:r(97)}],{...o,delay:d});
 L('.at1',a=>`rotateX(${a}deg)`,0);L('.bh1',a=>`rotateX(${-a}deg)`,130);L('.ki',a=>`rotateY(${-a}deg)`,300);L('.ka',a=>`rotateY(${a}deg)`,300);
 q('.tmn').animate([{transform:'scale(1.16)'},{transform:'none'}],{duration:2900,easing:'cubic-bezier(.2,.6,.2,1)'});
 an.forEach((x,i)=>{x.style.opacity='';x.animate([{opacity:0,filter:'blur(14px)'},{opacity:1,filter:'blur(0)'}],{duration:1200,delay:1500+i*340,easing:'ease-out',fill:'backwards'})});
 await nanti(2060);habis();await nanti(500);pusing()});
W.setHours(M.mula,0,0,0);const n2=n=>String(n).padStart(2,'0'),j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=n2(v[i]);if(b.textContent!==n)b.textContent=n})};k();setInterval(k,1e3);
/* ikon atur cara */
const I=[...$('ik').content.children];[...$('at').children].forEach((l,i,A)=>{const g=I[i===A.length-1?3:Math.min(i,2)].cloneNode(),s=document.createElement('span');s.append(...l.childNodes);l.append(g,s)});
const R=$('rel'),S=[...R.children],kn=()=>{const c=R.scrollLeft+R.clientWidth/2;let b=0,d=1e9;S.forEach((x,i)=>{const z=Math.abs(x.offsetLeft-R.offsetLeft+x.offsetWidth/2-c);if(z<d)d=z,b=i});return b},tt=()=>{const i=kn();S.forEach((x,j)=>x.classList.toggle('k',i===j));$('bil').textContent=`${i+1} daripada ${S.length}`},G=d=>{const x=S[(kn()+d+S.length)%S.length];R.scrollTo({left:x.offsetLeft-R.offsetLeft-(R.clientWidth-x.offsetWidth)/2,behavior:diam?'auto':'smooth'})};tt();R.addEventListener('scroll',tt,{passive:true});$('gk').onclick=()=>G(-1);$('gn').onclick=()=>G(1);
/* borang RSVP berlipat; tekan dari menu hanya membuka */
const b=$('bh'),lip=q('.lip');b.onclick=e=>{const a=lip.classList.contains('bk');if(a&&!e.isTrusted)return;lip.classList.toggle('bk',!a);$('hadir').inert=a;b.setAttribute('aria-expanded',!a);b.firstChild.textContent=a?'Isi borang RSVP':'Tutup borang'};
const P=document.querySelectorAll('.sp,.kr');P.forEach(e=>e.classList.add('sedia'));const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('sedia');o.unobserve(e.target)}}),{rootMargin:'0px 0px -22% 0px'});P.forEach(e=>o.observe(e));
new IntersectionObserver(E=>E[0].isIntersecting&&pusing(),{threshold:.6}).observe($('akh'));
})();
