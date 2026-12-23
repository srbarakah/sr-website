/* Ketupat: anyaman dileraikan jalur demi jalur, cahaya keluar, jemputan naik dari dalam. */
(()=>{
const $=i=>document.getElementById(i),M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,mk=$('muka');
const W=majlis(M),t=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;$('tk0').textContent=t;$('kt0').textContent=`${t}, ${M.jam}`;
document.querySelector('.ov').insertBefore(document.querySelector('#muka h1'),$('tk0'));
/* gambar ketupat dipotong jadi jalur serong; setiap jalur ditarik ke arah berlawanan */
const N=18,tt=$('tt');for(let i=0;i<N;i++){const a=i*2/N*100,b=(i+1)*2/N*100+.4,j=document.createElement('i');j.style.clipPath=`polygon(${a}% 0,${b}% 0,0 ${b}%,0 ${a}%)`;const s=i%2?1:-1;j.dataset.t=`translate(${s*70}%,${-s*70}%) rotate(${s*8}deg)`;j.style.transitionDelay=`${Math.abs(i-N/2)*55}ms`;tt.append(j)}
$('bk').addEventListener('click',()=>{if(mk.classList.contains('tarik'))return;mk.classList.add('tarik');
const lerai=()=>{mk.classList.add('lerai');tt.querySelectorAll('i').forEach(j=>j.style.transform=j.dataset.t)};
if(diam){lerai();mk.classList.add('keluar');$('mula').scrollIntoView();return}
setTimeout(lerai,720);setTimeout(()=>mk.classList.add('keluar'),3300);setTimeout(()=>$('mula').scrollIntoView({behavior:'smooth'}),4400)});
const o=new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ada');o.unobserve(x.target)}}),{rootMargin:'0px 0px -15% 0px'});
document.querySelectorAll('#isi>section').forEach(s=>o.observe(s));
})();
