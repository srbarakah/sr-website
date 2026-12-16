/* Pembuka sampul, barang jatuh, kalendar dan kiraan masa untuk konsep meja */
(()=>{
const $=i=>document.getElementById(i),H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,q=(s,r=document)=>r.querySelector(s);
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const gerak=(e,k,o)=>e.animate(k,{fill:'both',easing:'cubic-bezier(.4,0,.2,1)',...o}),nanti=t=>new Promise(r=>setTimeout(r,diam?0:t));
let dah=0;const jatuh=()=>{document.querySelectorAll('.mj .b').forEach(b=>{if(b.id==='rnB')return;const d=+b.style.getPropertyValue('--d');if(diam)return;b.animate([{opacity:0,transform:`translateY(-90px) scale(1.55) rotate(${d%2?14:-12}deg)`,filter:'drop-shadow(0 60px 34px #0006)'},{opacity:1,offset:.45},{opacity:1,transform:'scale(.975)',filter:'drop-shadow(0 4px 4px #000a)',offset:.82},{opacity:1,transform:'none',filter:'drop-shadow(0 7px 7px #0009)'}],{duration:760,delay:130+d*170,easing:'cubic-bezier(.45,0,.6,1)',fill:'backwards'})})};
const selesai=()=>{$('muka').style.display='none';H.classList.remove('kunci')};
$('bk').addEventListener('click',async()=>{if(dah)return;dah=1;const s=$('smp'),pl=q('.pl1',s),pb=q('.pb',s),a=$('rnA'),mh=q('.mhr',s);
 if(diam){document.body.classList.add('siap');return selesai()}
 gerak(mh,[{},{transform:'scale(1.12) rotate(-5deg)',offset:.35},{transform:'translateY(60px) scale(.8) rotate(-24deg)',opacity:0}],{duration:620});await nanti(420);
 gerak(pl,[{transform:'none'},{transform:'rotateX(90deg)',filter:'brightness(1.12)'}],{duration:480,easing:'ease-in'});await nanti(480);pl.style.visibility='hidden';pb.style.visibility='visible';
 gerak(pb,[{transform:'rotateX(-90deg)',filter:'brightness(.6)'},{transform:'none',filter:'none'}],{duration:560,easing:'ease-out'});await nanti(420);
 gerak(a,[{transform:'none'},{transform:'translateY(-78%) rotate(-2deg)'}],{duration:1150});await nanti(1120);
 /* kad terbang ke tempatnya atas meja sementara sampul turun */
 const B=$('rnB'),r=a.getBoundingClientRect(),n=a.cloneNode(true);n.removeAttribute('id');n.style.cssText=`position:absolute;z-index:30;left:${r.left+r.width/2-a.offsetWidth/2}px;top:${r.top+scrollY+r.height/2-a.offsetHeight/2}px;width:${a.offsetWidth}px;rotate:-2deg;filter:drop-shadow(0 18px 16px #0009)`;document.body.append(n);a.style.visibility='hidden';
 const t=B.getBoundingClientRect(),z=B.offsetWidth/a.offsetWidth,dx=t.left+t.width/2-(r.left+r.width/2),dy=t.top+t.height/2-(r.top+r.height/2);
 gerak(s,[{transform:'none'},{transform:'translateY(130vh) rotate(7deg)'}],{duration:1150,easing:'cubic-bezier(.6,0,.9,.6)'});
 gerak(n,[{transform:'none'},{transform:`translate(${dx*.3}px,${dy*.3-20}px) scale(${z*1.16})`,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(${z}) rotate(-2deg)`}],{duration:1200});
 await nanti(700);B.style.opacity=0;document.body.classList.add('siap');jatuh();await nanti(500);gerak(B,[{opacity:0},{opacity:1}],{duration:260});await nanti(260);n.remove();B.style.opacity='';await nanti(1750);selesai()});
/* piring hitam ialah butang lagu */
const mz=$('mz');$('pr').onclick=()=>mz.click();const ik=()=>{const y=mz.getAttribute('aria-pressed')==='true';document.body.classList.toggle('main',y);q('span',$('pr')).textContent=y?'Senyapkan lagu':'Pasang lagu'};new MutationObserver(ik).observe(mz,{attributes:true});ik();
/* setiap bahagian masuk bila kelihatan */
document.querySelectorAll('.kr:not(.kd),.bj,#hadir .rb,#ucapan .bu,#jam4').forEach(e=>e.classList.add('jt'));const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('nampak');o.unobserve(e.target)}}),{threshold:.16});document.querySelectorAll('#isi>section:not(.mj)').forEach(s=>o.observe(s));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const s=q(a.getAttribute('href'));if(!s)return;e.preventDefault();s.classList.add('nampak');s.scrollIntoView({behavior:diam?'auto':'smooth',block:'start'})});
/* ikon terapung: satu tekan turun kurang satu skrin supaya tiada bahagian terlepas; hilang di hujung kad */
$('trn').onclick=()=>scrollBy({top:innerHeight*.72,behavior:diam?'auto':'smooth'});new IntersectionObserver(e=>document.body.classList.toggle('hujung',e[0].isIntersecting||e[0].boundingClientRect.top<0)).observe(q('#kaut h2').offsetParent?$('kaut'):q('footer'));
/* tarikh, kalendar bulan, kiraan */
const W=majlis(M);W.setHours(M.mula,0,0,0);const BP=['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'];document.querySelectorAll('[data-tarikh=r]').forEach(x=>x.textContent=`${W.getDate()} ${BP[W.getMonth()]} ${W.getFullYear()}`);
const h1=new Date(W.getFullYear(),W.getMonth(),1).getDay(),nh=new Date(W.getFullYear(),W.getMonth()+1,0).getDate();$('kld').innerHTML=['Ah','Is','Se','Ra','Kh','Ju','Sa'].map(x=>`<b>${x}</b>`).join('')+'<span></span>'.repeat(h1)+Array.from({length:nh},(_,i)=>`<span${i+1===W.getDate()?' class="ya"':''}>${i+1}</span>`).join('');
const j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=String(v[i]);if(b.textContent!==n)b.textContent=n})};k();setInterval(k,1e3);
const GB=['buku','kompang','hidang','telur'];document.querySelectorAll('#at li').forEach((l,i)=>{const g=new Image;g.src=`../raya/${(M.ikon||GB)[i%4]}.webp`;g.alt='';g.loading='lazy';l.prepend(g)});
})();
