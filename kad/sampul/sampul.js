/* Sampul Raya: penutup terbuka, kad ditarik keluar, kemudian setiap kad kecil masuk bila sampai. */
(()=>{
const $=i=>document.getElementById(i),M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,mk=$('muka');
const W=majlis(M),t=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;$('tk0').textContent=t;$('kt0').textContent=`${t}, ${M.jam}`;
document.querySelector('.ov').insertBefore(document.querySelector('#muka h1'),$('tk0'));
$('bk').addEventListener('click',()=>{if(mk.classList.contains('buka0'))return;mk.classList.add('buka0');setTimeout(()=>mk.classList.add('keluar'),diam?0:1800);setTimeout(()=>$('mula').scrollIntoView({behavior:diam?'auto':'smooth'}),diam?0:2700)});
const o=new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ada');o.unobserve(x.target)}}),{rootMargin:'0px 0px -12% 0px'});
document.querySelectorAll('#isi>section').forEach(s=>o.observe(s));
})();
