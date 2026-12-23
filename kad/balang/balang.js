/* Meja Raya: tudung diangkat bila kad dibuka; setiap bahagian terbuka bila balangnya sampai ke tengah skrin atau ditekan. */
(()=>{
const $=i=>document.getElementById(i),M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
const W=majlis(M);$('tk0').textContent=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;
const ov=document.querySelector('.ov'),pt=document.querySelector('.pt');ov.insertBefore(document.querySelector('#muka h1'),$('tk0'));ov.append(document.querySelector('#muka .bw'));
$('bk').addEventListener('click',()=>{if(pt.classList.contains('angkat'))return;pt.classList.add('angkat');setTimeout(()=>$('mula').scrollIntoView({behavior:diam?'auto':'smooth'}),diam?0:1500)});
const buka=s=>{if(s.classList.contains('buka'))return;s.classList.add('buka');s.querySelector('.blg').setAttribute('aria-expanded','true')};
document.querySelectorAll('.blg').forEach(b=>b.addEventListener('click',()=>{const s=b.closest('.sc');buka(s);setTimeout(()=>s.querySelector('.isi').scrollIntoView({behavior:diam?'auto':'smooth',block:'start'}),diam?0:500)}));
/* sampai ke tengah: buka sendiri, satu demi satu */
const o=new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){const s=x.target.closest('.sc');setTimeout(()=>buka(s),diam?0:250);o.unobserve(x.target)}}),{rootMargin:'0px 0px -38% 0px',threshold:1});
document.querySelectorAll('.blg').forEach(b=>o.observe(b));
})();
