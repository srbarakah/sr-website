/* Pembantu kad raya: tarikh pada muka, gerak masuk bahagian, buka kad. */
window.RAYA=(o={})=>{const $=i=>document.getElementById(i),M=window.KAD,mk=$('muka'),diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
const W=majlis(M),t=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;document.querySelectorAll('.tk0').forEach(e=>e.textContent=o.jam?`${t}, ${M.jam}`:t);
const h1=document.querySelector('#muka>h1,#muka h1'),ov=document.querySelector(o.h1||'.ov');if(h1&&ov)ov.insertBefore(h1,ov.querySelector('.tk0'));
const io=new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ada');io.unobserve(x.target);o.masuk&&o.masuk(x.target)}}),{rootMargin:'0px 0px -14% 0px'});
document.querySelectorAll('#isi>section').forEach(s=>io.observe(s));
const pergi=(ms=0)=>setTimeout(()=>$('mula').scrollIntoView({behavior:diam?'auto':'smooth'}),diam?0:ms);
return {$,M,mk,diam,t,pergi}};
