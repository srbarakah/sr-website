/* Satu pemandangan, lima waktu. Skrol menggerakkan masa: matahari melintas, langit bertukar, bulan naik. */
(()=>{
const $=i=>document.getElementById(i),H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,nanti=t=>new Promise(r=>setTimeout(r,diam?0:t)),had=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lembut=x=>x*x*(3-2*x);
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci','tunggu');
const u=$('utk').textContent.trim();if(u&&u!=='Majlis perkahwinan'){$('dr').textContent=u;$('dr').hidden=false}
const W=majlis(M);$('tk1').textContent=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;
[...$('at').children].forEach(l=>{const t=l.querySelector('time'),s=document.createElement('span');s.className='x';s.append(...[...l.childNodes].filter(n=>n!==t));l.append(s)});
const lg=$('lg'),A=[...lg.querySelectorAll(':scope>img')],C=[...$('bt0').children],B=[...$('dp').querySelectorAll('img')],mt=$('mt'),bn=$('bln'),kb=$('kb'),kk=$('kk0');
/* kelip-kelip */for(let i=0;i<18;i++){const e=document.createElement('i'),r=()=>Math.random();e.style.cssText=`left:${4+r(1)*92}%;top:${14+r(2)*66}%;--a:${3.4+r(3)*4}s;--b:-${r(4)*7}s;--x:${r(5)*50-25}px;--y:${-r(6)*34}px`;kk.append(e)}
let p0=-1;const waktu=p=>{/* 0 subuh 1 siang 2 petang 3 senja 4 malam */p=had(p,0,4);if(Math.abs(p-p0)<.002)return;p0=p;const a=Math.floor(p),f=lembut(p-a);for(const L of[A,B,C])L.forEach((m,i)=>{const o=i===a?1:i===a+1?f:0;m.style.visibility=o>0?'visible':'hidden';m.style.opacity=o});kb.style.opacity=had(1-p*1.15);kb.style.visibility=p<1?'visible':'hidden';kk.classList.toggle('ada',p>3.3);H.classList.toggle('gelap',p>2.42)};
const letak=(e,x,y,o)=>{const w=lg.clientWidth,h=lg.clientHeight;e.style.transform=`translate(${x*w}px,${y*h}px)`;e.style.opacity=o;e.style.visibility=o>0?'visible':'hidden'};
/* t 0..1: terbit di kanan, terbenam di kiri */const hari=t=>{const s=Math.sin(Math.PI*had(t)),x=.82-.66*t;letak(mt,x,.70-.57*Math.pow(s,.8),t<=0||t>=1?0:1);mt.classList.toggle('sn',t>.74)},bulan=t=>letak(bn,.86-.04*t,.68-.57*lembut(had(t)),t<=0?0:1);
const S=['lokasi','rsv','kaut'].map($),dk=$('doa1'),hb=$('hub');let dah=0,rf=0;
const skrol=()=>{rf=0;if(dah!==2)return;const h=innerHeight,V=lg.clientHeight*.625;/* had tukar: bila kepala bahagian melintas tengah langit */const T=S.map(e=>e.getBoundingClientRect().top);let p=1;T.forEach(t=>p+=had((V*.98-t)/(V*.62)));waktu(p);
 const y=scrollY,st=T[1]+y-V*.55;/* matahari habis terbenam sebelum borang */hari(.2+.8*had(y/Math.max(1,st)));const k0=T[2]+y-V*.5,k1=dk.getBoundingClientRect().top+y;bulan(had((y-k0)/Math.max(1,k1-k0)))};
addEventListener('scroll',()=>{rf=rf||requestAnimationFrame(skrol)},{passive:true});
const bawah=()=>{window.KAD.bawah=Math.max(0,innerHeight-66-lg.clientHeight*.625);skrol()};addEventListener('resize',bawah);bawah();waktu(0);hari(0);bulan(0);
/* bangau melintas */
const bu=$('bu');let tb=0;const terbang=()=>{if(diam||p0>2.4)return;tb=Date.now();const w=lg.clientWidth,h=lg.clientHeight,y0=h*(.07+Math.random()*.07);[[0,0,1],[-58,30,.82],[-96,-16,.68],[-140,40,.6]].forEach(([dx,dy,s],i)=>{const b=document.createElement('i');b.style.animationDelay=-i*.17+'s';bu.append(b);b.animate([{transform:`translate(${-90+dx}px,${y0+h*.09+dy}px) scale(${s})`},{transform:`translate(${w*.5+dx}px,${y0+h*.04+dy}px) scale(${s*.92})`,offset:.5},{transform:`translate(${w+170+dx}px,${y0-h*.05+dy}px) scale(${s*.8})`}],{duration:8200+i*260,easing:'linear'}).finished.then(()=>b.remove())})};
setInterval(()=>{if(dah===2&&!document.hidden&&Date.now()-tb>21000)terbang()},3000);
/* pembuka: matahari naik, kabus hilang, nama naik dari balik sawah */
const bk=$('bk'),mk=$('muka');for(const i of[0,1]){A[i].decode?.().catch(()=>{});B[i].decode?.().catch(()=>{})}
bk.addEventListener('click',async()=>{if(dah)return;dah=1;mk.classList.add('buka');const habis=()=>{dah=2;mk.style.display='none';H.classList.remove('kunci','tunggu');skrol()};if(diam){waktu(1);return habis()}
 const t0=performance.now(),L=3800,V=lg.clientHeight;const hr=$('mula');await nanti(350);hr.style.visibility='visible';[...hr.querySelectorAll('.ut,.nm>*')].forEach((e,i)=>e.animate([{transform:`translateY(${V*.62}px)`},{transform:'none'}],{duration:2700,delay:500+i*170,easing:'cubic-bezier(.16,.75,.25,1)',fill:'backwards'}));terbang();
 await new Promise(z=>{(function f(){const t=had((performance.now()-t0)/L);waktu(lembut(t));hari(.001+.199*lembut(t));t<1?requestAnimationFrame(f):z()})()});await nanti(350);hr.style.visibility='';habis()});
W.setHours(M.mula,0,0,0);const n2=n=>String(n).padStart(2,'0'),j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari lagi','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=i?n2(v[i]):String(v[i]);if(b.textContent!==n)b.textContent=n})};k();setInterval(k,1e3);
/* ampaian: gambar berayun bila dileret */
const am=$('am'),F=[...am.querySelectorAll('figure span')];let sx=0,ay=0,va=0,jl=0;const ayun=()=>{const d=am.scrollLeft-sx;sx=am.scrollLeft;va+=(had(d*.9,-9,9)-ay)*.09;va*=.91;ay+=va;F.forEach((e,i)=>e.style.setProperty('--r',(ay*(i%2?.8:1)+(i%2?1:-1)*.8).toFixed(2)+'deg'));Math.abs(ay)+Math.abs(va)>.03||d?requestAnimationFrame(ayun):jl=0};am.addEventListener('scroll',()=>{if(!jl&&!diam){jl=1;requestAnimationFrame(ayun)}},{passive:true});ayun();
})();
