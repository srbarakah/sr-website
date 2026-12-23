/* Pop-up: kulit buku terangkat, kepingan kertas berdiri satu-satu, label jemputan muncul. */
(()=>{
const $=i=>document.getElementById(i),M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,mk=$('muka');
const W=majlis(M),t=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;$('tk0').textContent=`${t}, ${M.jam}`;
$('lb').insertBefore(document.querySelector('#muka h1'),$('tk0'));
$('bk').addEventListener('click',()=>{if(mk.classList.contains('buka'))return;mk.classList.add('buka');
setTimeout(()=>$('mula').scrollIntoView({behavior:diam?'auto':'smooth'}),diam?0:5200)});
const o=new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ada');o.unobserve(x.target)}}),{rootMargin:'0px 0px -14% 0px'});
document.querySelectorAll('#isi>section').forEach(s=>o.observe(s));
})();
