/* Pembuka sampul, piring hitam, kiraan, kolaj dan RSVP pada kad biru */
(()=>{
const $=i=>document.getElementById(i),B=document.body,H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),nanti=t=>new Promise(r=>setTimeout(r,diam?0:t));
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const u=$('utk').textContent.trim();if(u&&u!=='Majlis perkahwinan')q('.wl').textContent=u;
const bk=$('bk'),s=$('spl');let dah=0;s.addEventListener('click',()=>bk.click());
bk.addEventListener('click',async()=>{if(dah)return;dah=1;const habis=()=>{$('muka').style.display='none';H.classList.remove('kunci');scrollTo(0,0)};if(diam)return habis();
 /* mohor ditekan lalu tertanggal, sampul mendekat, kilat krim seperti kertas dibuka */
 q('.mh').animate([{transform:'none'},{transform:'scale(.9)',offset:.25},{transform:'scale(1.18) rotate(-8deg)',opacity:1,offset:.6},{transform:'translateY(90px) rotate(-26deg) scale(.9)',opacity:0}],{duration:850,easing:'ease-in-out',fill:'both'});await nanti(620);
 s.style.animation='none';s.animate([{transform:'none'},{transform:'scale(3.4)'}],{duration:900,easing:'cubic-bezier(.6,0,.7,.3)',fill:'both'});const k=document.createElement('div');k.className='kilat';B.append(k);k.animate([{opacity:0},{opacity:0,offset:.35},{opacity:1}],{duration:820,fill:'both'});await nanti(840);habis();
 k.animate([{opacity:1},{opacity:0}],{duration:1100,easing:'ease-out',fill:'both'}).onfinish=()=>k.remove();
 q('.mlm').animate([{opacity:0},{opacity:1}],{duration:2200,easing:'ease-out'});[['.na',500],['.nd',950],['.nb',1250],['.ab',1800],['#pr',2200]].forEach(([e,d])=>q(e).animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:1300,delay:d,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}))});
const L=window.LAGU,ik=()=>{B.classList.toggle('lagu',!L.paused);$('pt').textContent=L.paused?'Main lagu':'Henti lagu'};['play','pause'].forEach(e=>L.addEventListener(e,ik));ik();$('pr').onclick=()=>$('mz').click();
const W=majlis(M),n2=n=>String(n).padStart(2,'0');$('bt').textContent=[n2(W.getDate()),n2(W.getMonth()+1),W.getFullYear()].join(' . ');
try{const[d,m,y]=hijrah(W);$('hj').textContent=`bersamaan ${d} ${m} ${y}H`}catch(e){$('hj').hidden=true}
W.setHours(M.mula,0,0,0);const j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=i?n2(v[i]):String(v[i]);if(b.textContent!==n)b.textContent=n})};k();setInterval(k,1e3);
document.querySelectorAll('#at li').forEach((l,i)=>{const g=new Image;g.src=`../bulan/${(M.ikon||['i-buku','i-pengantin','i-pinggan','i-kamera','i-tangan'])[i%5]}.webp`;g.alt='';l.prepend(g)});
const h=$('hadir'),tutup=()=>h.close();$('bh').onclick=()=>{h.showModal();h.scrollTop=0};$('hx').onclick=tutup;h.addEventListener('click',e=>{if(e.target===h&&e.clientY<h.getBoundingClientRect().top)tutup()});
document.querySelectorAll('.sl>*,.dt>*,#masa>*,#aturan>h2,#at li,.pot>*,#ucapan>h2,#uc,#kaut>*,.hb>*').forEach(e=>e.classList.add('t1'));const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('nampak','tiba');o.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll('.t1,.kl1').forEach(e=>o.observe(e));
})();
