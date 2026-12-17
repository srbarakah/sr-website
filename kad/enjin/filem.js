/* Pentas filem. t = 0 di gerbang, 1 di hadapan pelamin. Selepas itu latar jadi kabur dan kandungan lalu. */
(()=>{
const $=i=>document.getElementById(i),H=document.documentElement,sd=$('sd'),mk=$('muka'),isi=$('isi'),L=Object.fromEntries([...sd.querySelectorAll('[data-l]')].map(e=>[e.dataset.l,e]));
const jepit=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rm=(t,a,b)=>{const x=jepit((t-a)/(b-a));return x*x*(3-2*x)},tk=(t,a,b,c,d)=>rm(t,a,b)*(1-rm(t,c,d)),cp=(a,b,x)=>a+(b-a)*x;
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches,M=window.KAD,F={s:.4,n:.285,...M.f};let t=0,tuju=0,q=0,h=innerHeight,w=sd.clientWidth,panjang=1,buka=false;
const ukur=()=>{h=sd.clientHeight;w=sd.clientWidth;panjang=isi.offsetTop-h*.55};addEventListener('resize',ukur);ukur();addEventListener('load',ukur);
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const letak=(e,o,tr)=>{if(!e)return;const v=o>.004;if(e._v!==v){e._v=v;e.style.visibility=v?'visible':'hidden'}if(!v)return;e.style.opacity=o;if(tr)e.style.transform=tr};
/* kapsyen: setiap baris masuk berturutan, dari kabur ke jelas */
const kap=(e,a,b,c,d)=>{if(!e)return;const o=1-rm(t,c,d),v=t>a&&t<d;if(e._v!==v){e._v=v;e.style.visibility=v?'visible':'hidden'}if(!v)return;e.style.opacity=o*rm(t,a,a+(b-a)*.4);const n=e.children.length;[...e.children].forEach((k,i)=>{const s=a+(b-a)*(i/n)*.8,x=rm(t,s,s+(b-a)*.45);k.style.setProperty('--o',x);k.style.setProperty('--b',x>.98?'0px':(1-x)*7+'px');k.style.setProperty('--y',(1-x)*16+'px')})};
function lukis(){
 const g=rm(t,0,.62);letak(L.luar,t<.665?1:0,`scale(${cp(1.04,2.15,g*g*.75+g*.25)})`);
 const s=1/Math.max(.2,1-t/.27);letak(L.gerbang,1-rm(s,2.1,3.4),`scale(${s})`);L.k0.style.opacity=buka?1-rm(s,1.25,1.8):0;
 const p=1/Math.max(.2,1-jepit((t-.12)/.36)),po=1-rm(p,1.9,3);letak(L.pokokA,po,`scale(${p})`);letak(L.pokokB,po,`scale(${p})`);
 /* pengantin: berjalan di laluan, kemudian di atas permaidani ke pelamin */
 const d=t>.645,x=d?rm(t,.645,.95):rm(t,.1,.62),ay=Math.abs(Math.sin(t*95))*(x<.99?1:0)*.004*h,sk=d?cp(.72,F.s,x):cp(1.02,.6,x),nk=d?cp(.05,F.n,x):cp(.02,.17,x);letak(L.pas,d?1:rm(t,.06,.14),`translate(-50%,${-nk*h-ay}px) scale(${sk}) rotate(${Math.sin(t*95)*.35*(x<.99)}deg)`);
 const f=jepit((t-.36)/.2),fo=tk(t,.36,.42,.5,.57)*.95;letak(L.bkA,fo,`translate(${-f*38}%,${f*26}%) scale(${1+f*1.1})`);letak(L.bkB,fo,`translate(${f*38}%,${f*26}%) scale(${-(1+f*1.1)},${1+f*1.1})`);
 letak(L.dalam,t>.63?1:0,`scale(${cp(1.3,1.04,rm(t,.63,.8))*cp(1,1.1,rm(t,.8,1))})`);letak(L.kabus,tk(t,.57,.64,.66,.75));
 kap(L.k1,.2,.31,.385,.425);kap(L.k2,.43,.52,.57,.61);kap(L.k3,.76,.86,.955,.99);letak(L.kabur,q);
}
let akhir=0;const gelung=n=>{requestAnimationFrame(gelung);const dt=Math.min(.05,(n-akhir)/1e3||0);akhir=n;if(auto)jalan(dt);const y=scrollY;tuju=jepit((y-0)/panjang);const q2=jepit((y-panjang)/(h*.5));const a=1-Math.pow(.0009,dt);const t0=t,q0=q;t+=(tuju-t)*a;q+=(q2-q)*a;if(Math.abs(t-t0)>1e-5||Math.abs(q-q0)>1e-4||!lukis.k){lukis.k=1;lukis()}rama(n/1e3)};
/* main sendiri selepas pintu dibuka; sentuhan pertama menyerahkan kawalan kepada tetamu */
let auto=false,ky=0;const lama=27,jalan=dt=>{ky+=panjang/lama*dt;scrollTo(0,ky);if(ky>=panjang+h*.32)auto=false};['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,()=>{auto=false},{passive:true}));
/* rama-rama */
const R=diam?[]:[[.2,.3,.9,34],[.8,.5,.7,26],[.5,.75,1.1,42]].map(([x,y,v,u],i)=>{const e=document.createElement('span');e.className='rm';e.innerHTML='<i></i><i></i>';e.style.width=e.style.height=u+'px';sd.append(e);return{e,x,y,v,i}});
const rama=s=>{if(!buka)return;R.forEach(r=>{const a=s*r.v*.22+r.i*2.1,x=.5+.46*Math.sin(a)+.06*Math.sin(a*3.1),y=r.y+.2*Math.sin(a*1.7+r.i)+.03*Math.sin(s*2.3+r.i),dx=Math.cos(a);r.e.style.opacity=1;r.e.style.transform=`translate(${x*w}px,${y*h}px) rotate(${dx*52}deg)`})};R.forEach(r=>r.e.style.opacity=0);
$('bk').addEventListener('click',()=>{if(buka)return;buka=true;L.k0.style.transition='opacity 1.2s 1.1s';L.k0.style.opacity=1;setTimeout(()=>{L.k0.style.transition='';H.classList.remove('kunci');ukur();if(diam)isi.scrollIntoView();else if(scrollY<5){ky=scrollY;auto=true}},3400);setTimeout(()=>{L.pintu.style.display='none';mk.style.display='none';ukur()},3600)});
new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting&&e.target.classList.add('nampak')),{threshold:.08}).observe(isi.firstElementChild);{const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('nampak');o.unobserve(e.target)}}),{threshold:.06});isi.querySelectorAll(':scope>section').forEach(s=>o.observe(s))}
/* pautan bar: lompat terus ke bahagian, filem dilangkau */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const s=document.querySelector(a.getAttribute('href'));if(!s)return;e.preventDefault();auto=false;s.classList.add('nampak');scrollTo({top:s.offsetTop+isi.offsetTop-8,behavior:'instant'});t=1});
/* kiraan masa dan gambar aturcara */
const W=majlis(M);W.setHours(M.mula,0,0,0);const j=$('jam4');if(j){const k=()=>{let s=Math.max(0,(W-new Date)/1e3|0);const v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=String(v[i]);if(b.textContent!==n){b.textContent=n;if(!diam)b.animate([{transform:'translateY(-35%)',opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'ease-out'})}})};k();setInterval(k,1e3)}
document.querySelectorAll('#at li').forEach((l,i)=>{const g=document.createElement('img');g.src=`../${M.r}/a${i%4}.webp`;g.alt='';g.loading='lazy';l.prepend(g)});
requestAnimationFrame(gelung);
})();
