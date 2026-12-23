/* Pelita: tekan untuk nyalakan pelita satu-satu (dari depan ke rumah), kemudian skrol berjalan naik ke rumah dan masuk ke ruang tamu. */
(()=>{
const $=i=>document.getElementById(i),H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,had=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=had((x-a)/(b-a));return x*x*(3-2*x)};
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const W=majlis(M),hari=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;$('tk0').textContent=`${hari}, ${M.jam}`;$('tk1').textContent=hari;
/* kedudukan api (peratus gambar) mengikut turutan menyala: depan dahulu, rumah kemudian */
const API=[[11.1,76.7],[88.4,74.3],[29.8,70.6],[78.7,70],[74.3,68.8],[41.1,68.8],[45.9,68.2],[72.7,67.6],[49.8,67.5]],RUMAH=[[23.2,60],[57.3,61.3],[72.2,53],[89,52.5],[55.2,48.9],[39.5,47.5],[66,47.6]];
const bw=document.querySelector('#muka .bw'),pt=$('pt'),tr=$('tr0'),api=$('api'),dl=$('dl'),lm=$('lm');
api.innerHTML=API.map(([x,y],i)=>`<i style="left:${x}%;top:${y}%;--d:${(1.7+(i*.37)%1.1).toFixed(2)}s;width:${i?13-i*.6:17}%"></i>`).join('');const G=[...api.children];
const topeng=r=>{const w=pt.clientWidth,s=[...API.map((p,i)=>[p,r[i]*w*.22]),...RUMAH.map((p,i)=>[p,r[API.length+i]*w*.36])].filter(x=>x[1]>.5).map(([[x,y],q])=>`radial-gradient(circle at ${x}% ${y}%,#000 ${q*.35}px,#0000 ${q}px)`);const m=s.length?s.join(','):'linear-gradient(#0000,#0000)';tr.style.webkitMaskImage=tr.style.maskImage=m};
let nyala=false;function nyalakan(){if(nyala)return;nyala=true;H.classList.remove('kunci');api.classList.add('hidup');
 if(diam){tr.style.webkitMaskImage=tr.style.maskImage='none';G.forEach(g=>g.classList.add('on'));return}
 const t0=performance.now(),N=API.length+RUMAH.length,mula=i=>i<API.length?i*.2:1.5+(i-API.length)*.09,lama=i=>i<API.length?.9:1.2;
 const f=t=>{const s=(t-t0)/1000,r=Array.from({length:N},(_,i)=>{const u=had((s-mula(i))/lama(i));return 1-Math.pow(1-u,3)});r.slice(0,API.length).forEach((v,i)=>v>.25&&G[i].classList.add('on'));
  if(s<3.2){topeng(r);requestAnimationFrame(f)}else{/* semua menyala: buang topeng, terus guna gambar terang */const L=getComputedStyle(tr);tr.style.transition='none';tr.animate([{opacity:1},{opacity:1}],{duration:1});tr.style.webkitMaskImage=tr.style.maskImage='none'}};requestAnimationFrame(f)}
$('bk').addEventListener('click',nyalakan);
/* skrol: berjalan ke tangga, masuk ruang tamu, kemudian ruang tamu kekal di belakang tulisan */
const jl=$('jalan');let kotor=true,p0=-1;
const lukis=()=>{kotor=false;const a=jl.offsetTop+jl.offsetHeight-innerHeight*.35,p=had(scrollY/a,0,1.4);if(Math.abs(p-p0)<.001)return;p0=p;
 const z=diam?0:ss(0,1,p);pt.style.transform=`scale(${1+2.1*z})`;const d=ss(.68,1,p);dl.style.opacity=d;dl.style.transform=`scale(${(1/(1+2.1*z))*(1.08-.08*ss(.68,1.3,p))})`;
 api.style.opacity=1-ss(.45,.8,p);bw.style.opacity=1-ss(.02,.14,p);bw.style.visibility=p>.14?'hidden':'';lm.style.opacity=.75*ss(.9,1.2,p)+.25*ss(.3,.7,p)*(1-ss(.9,1.2,p))};
addEventListener('scroll',()=>{if(!kotor){kotor=true;requestAnimationFrame(lukis)}},{passive:true});addEventListener('resize',()=>{p0=-1;lukis()});lukis();
})();
