/* Mohor dan penutup diangkat bersama, lukisan vila muncul, pasangan berjalan masuk menuju air pancut */
(()=>{
const $=i=>document.getElementById(i),B=document.body,H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),nanti=t=>new Promise(r=>setTimeout(r,diam?0:t));
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const u=$('utk').textContent.trim();if(u&&u!=='Majlis perkahwinan')$('dr').textContent='Jemputan khas u'+u.slice(1);
const W=majlis(M);$('tk1').textContent=`${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;
const pm=q('.pm img'),sedia=Promise.all([pm,q('#ps img')].map(i=>i.decode().catch(()=>{})));const bk=$('bk'),ps=$('ps');let dah=0,jalan=0;$('mhb').onclick=()=>bk.click();
bk.addEventListener('click',async()=>{if(dah)return;dah=1;const m=$('muka'),habis=()=>{m.style.display='none';H.classList.remove('kunci');scrollTo(0,0)};if(diam)return habis();const mh=$('mhb'),l=$('lpt'),r=l.getBoundingClientRect(),a=mh.getBoundingClientRect();mh.style.animation='none';
 const o={duration:1350,delay:260,easing:'cubic-bezier(.5,0,.5,1)',fill:'both'};mh.animate([{transform:'none'},{transform:'scale(.93)'},{transform:'none'}],{duration:300});
 /* mohor ikut melekat pada hujung penutup */
 mh.style.transformOrigin=`50% ${r.top-a.top}px`;l.animate([{transform:'none'},{transform:'rotateX(112deg)'}],o);mh.animate([{transform:'none',opacity:1},{transform:'rotateX(80deg)',opacity:1,offset:.75},{transform:'rotateX(112deg)',opacity:0}],o);q('.ut').animate([{opacity:1},{opacity:0}],{duration:400,fill:'both'});await Promise.all([nanti(1000),sedia]);
 jalan=1;const K=[],n=8;for(let i=0;i<=n;i++){const t=i/n,e=1-Math.pow(1-t,1.6);K.push({transform:`translateY(${(1-e)*46}%) scale(${1.75-.75*e}) rotate(${i===n?0:(i%2?.7:-.7)}deg)`,opacity:Math.min(1,t*4)})}
 ps.animate(K,{duration:5200,easing:'linear',fill:'backwards'}).onfinish=()=>{jalan=0;lata()};q('.pm img').animate([{transform:'scale(1.12)'},{transform:'none'}],{duration:5200,easing:'cubic-bezier(.2,.6,.2,1)'});
 [...q('.tj').children].forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:1300,delay:1100+i*380,easing:'ease-out',fill:'backwards'}));
 m.animate([{opacity:1},{opacity:0}],{duration:900,fill:'both'});await nanti(880);habis()});
/* bila skrol, pasangan bergerak sedikit lebih perlahan daripada lukisan */
let rf=0;const lata=()=>{rf=0;if(jalan||diam)return;const y=Math.min(scrollY,700);ps.style.transform=`translateY(${-y*.045}px) scale(${1-y*.00022})`};addEventListener('scroll',()=>{rf=rf||requestAnimationFrame(lata)},{passive:true});
W.setHours(M.mula,0,0,0);const n2=n=>String(n).padStart(2,'0'),j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=i?n2(v[i]):String(v[i]);if(b.textContent!==n)b.textContent=n})};k();setInterval(k,1e3);
const R=$('rel');requestAnimationFrame(()=>{const c=R.children[1];R.scrollLeft=c.offsetLeft-(R.clientWidth-c.offsetWidth)/2});
document.querySelectorAll('.jpt>*,.kir>:not(img),.gmb>*,.ksh>div>*,.atr>h2,#at li,.kp,.lm,.pnl>div>*,.rsv>:not(#rs),#rs,.ucp>*,#kaut>*,.hb>*').forEach(e=>e.classList.add('t1'));const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('nampak');o.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.t1').forEach(e=>o.observe(e));
})();
