/* Pembuka reben dan lipatan, lukisan mengikut skrol, pinggan tarikh */
(()=>{
const $=i=>document.getElementById(i),H=document.documentElement,B=document.body,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,q=(s,r=document)=>r.querySelector(s),nanti=t=>new Promise(r=>setTimeout(r,diam?0:t));
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');let dah=0;
const selesai=()=>{$('muka').style.display='none';H.classList.remove('kunci')};
$('bk').addEventListener('click',async()=>{if(dah)return;dah=1;if(diam)return selesai();await nanti(2750);
 /* kad membesar sehingga tepat di atas kad pada laman */
 const a=$('kdA'),b=$('kdB'),r=a.getBoundingClientRect(),n=a.cloneNode(true);n.removeAttribute('id');n.style.cssText=`position:fixed;z-index:40;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;transform-origin:0 0;opacity:1;box-shadow:0 10px 40px #0b1a4a80`;B.append(n);a.style.visibility='hidden';const t=b.getBoundingClientRect(),z=t.width/r.width;
 n.animate([{transform:'none'},{transform:`translate(${(r.width-r.width*1.06)/2}px,-14px) scale(1.06)`,offset:.22},{transform:`translate(${t.left-r.left}px,${t.top-r.top}px) scale(${z})`}],{duration:1500,easing:'cubic-bezier(.5,0,.2,1)',fill:'both'});await nanti(1500);selesai();n.animate([{opacity:1},{opacity:0}],{duration:260,fill:'both'});await nanti(260);n.remove()});
const mz=$('mz'),pr=$('pr');pr.onclick=()=>mz.click();const ik=()=>{pr.textContent=mz.getAttribute('aria-pressed')==='true'?'Senyapkan lagu':'Pasang lagu'};new MutationObserver(ik).observe(mz,{attributes:true});ik();
/* tarikh, kiraan, gambar atur cara */
const W=majlis(M);W.setHours(M.mula,0,0,0);const j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=String(v[i]);if(b.textContent!==n)b.textContent=n})};k();setInterval(k,1e3);
document.querySelectorAll('#at li').forEach((l,i)=>{const g=new Image;g.src=`../porselin/${(M.ikon||['teh','beca','kek','sampan'])[i%4]}.webp`;g.alt='';g.className='lk';l.prepend(g)});
document.querySelectorAll('.sl>p,.sl>h2,#aturan>h2,#at time,#at span,#lokasi>:not(.sg),#ucapan>h2,#kaut>:not(button),#jam4,#kal').forEach(e=>e.classList.add('tx1'));
const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('nampak');o.unobserve(e.target)}}),{threshold:.2,rootMargin:'0px 0px -6% 0px'});document.querySelectorAll('.lk,.tx1,#masa,#lokasi').forEach(e=>o.observe(e));
$('sk').addEventListener('click',()=>$('sk').classList.add('terbuka'));$('dk').addEventListener('close',()=>$('sk').classList.remove('terbuka'));
$('trn').onclick=()=>scrollBy({top:innerHeight*.72,behavior:diam?'auto':'smooth'});new IntersectionObserver(e=>B.classList.toggle('hujung',e[0].isIntersecting||e[0].boundingClientRect.top<0)).observe(M.asas?q('footer'):$('kaut'));
})();
