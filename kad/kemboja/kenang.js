/* Bunga menyisih, sampul terbang, kolaj jatuh satu demi satu atas daun yang sama */
(()=>{
const $=i=>document.getElementById(i),B=document.body,H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),nanti=t=>new Promise(r=>setTimeout(r,diam?0:t));
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const u=$('utk').textContent.trim();if(u&&u!=='Majlis perkahwinan')$('dr').textContent=u;
const bk=$('bk');let dah=0;$('spl').onclick=()=>bk.click();const N=[...document.querySelectorAll('[data-n]')];
bk.addEventListener('click',async()=>{if(dah)return;dah=1;const habis=()=>{$('muka').style.display='none';H.classList.remove('kunci');scrollTo(0,0)};if(diam)return habis();N.forEach(x=>x.style.opacity=0);const g=(e,k,o)=>e.animate(k,{fill:'both',easing:'cubic-bezier(.5,0,.3,1)',...o}),s=$('spl');
 document.querySelectorAll('.m1>*').forEach(x=>{x.style.animation='none'});g(s,[{transform:'none'},{transform:'scale(.95)',offset:.2},{transform:'translateY(-18px) scale(1.06)',opacity:1,offset:.5},{transform:'translateY(-70cqh) rotate(-9deg) scale(.8)',opacity:0}],{duration:1250});document.querySelectorAll('.mgm,.wl,.nm').forEach((x,i)=>g(x,[{opacity:1},{opacity:0,transform:'translateY(-30px)'}],{duration:520,delay:300+i*80}));
 await nanti(520);g(q('.s1'),[{transform:'none'},{transform:'translate(-75%,-45%) rotate(-28deg)'}],{duration:1250});g(q('.s2'),[{transform:'none'},{transform:'translate(75%,45%) rotate(-24deg)'}],{duration:1250});await nanti(560);habis();
 N.forEach((x,i)=>{x.style.opacity='';x.animate([{opacity:0,transform:`translateY(-70px) scale(1.35) rotate(${i%2?9:-9}deg)`},{opacity:1,offset:.5},{opacity:1,transform:'none'}],{duration:850,delay:i*130,easing:'cubic-bezier(.3,0,.25,1)',fill:'backwards'})})});
const L=window.LAGU,ik=()=>{B.classList.toggle('lagu',!L.paused);$('pt').textContent=L.paused?'Main lagu':'Henti lagu'};['play','pause'].forEach(e=>L.addEventListener(e,ik));ik();$('pr').onclick=()=>$('mz').click();
const W=majlis(M);$('tk1').textContent=`${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;
W.setHours(M.mula,0,0,0);const j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=String(v[i]);if(b.textContent!==n)b.textContent=n})};k();setInterval(k,1e3);
document.querySelectorAll('#at li').forEach((l,i)=>{const g=new Image;g.src=`../kemboja/${(M.ikon||['i-cincin','i-meja','i-pasangan','i-pulut','i-bot'])[i%5]}.webp`;g.alt='';l.prepend(g)});
const h=$('hadir');$('bh').onclick=$('bh2').onclick=()=>{h.showModal();h.scrollTop=0};$('hx').onclick=()=>h.close();h.addEventListener('click',e=>{if(e.target!==h)return;const r=h.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)h.close()});
document.querySelectorAll('.ayt>*,.jpt>*,.gbg>*,.but>*,.atr>h2,#at li,.rsv>*,.kdu,#kaut>*,.hb>*').forEach(e=>e.classList.add('t1'));const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('nampak');o.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.t1').forEach(e=>o.observe(e));
})();
