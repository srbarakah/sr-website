/* Kamera berundur: satu kanvas lukis rumah, pintu dan bingkai; teks, kabus dan pengantin ikut kedudukan skrol. */
(()=>{
const $=i=>document.getElementById(i),H=document.documentElement,M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),nanti=t=>new Promise(r=>setTimeout(r,diam?0:t)),had=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),lem=x=>x*x*(3-2*x);
if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);H.classList.add('kunci');
const u=$('utk').textContent.trim();if(u&&u!=='Majlis perkahwinan'){$('dr').textContent=u;$('dr').hidden=false}
const W=majlis(M);$('tk1').textContent=$('tk2').textContent=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;{const z=hijrah(W);$('hj').textContent=`${z[0]} ${z[1]} ${z[2]}H`};
/* kanvas. Kotak dekat dan pintu dalam pecahan gambar rumah */
const c=$('kv'),x=c.getContext('2d'),S=.40865,KX=.3032,KY=.32223,FX=KX/(1-S),FY=KY/(1-S),PX=KX+S*.2835,PW=S*.3815,PY=KY+S*.1135,PH=S*.349,BX=KX+S*.469,BY=KY+S*.245;
const I={};for(const n of['rumah','dekat','pintu']){const g=new Image();g.src=`../kampung/${n}.webp`;g.decode().then(()=>{I[n]=g;kotor=1}).catch(()=>{})}
let w,h,d,kotor=1,buka=0,p=0,kejar=0,G;const ukur=()=>{const r=c.getBoundingClientRect();w=c.clientWidth;h=c.clientHeight;d=Math.min(2,devicePixelRatio||1);c.width=w*d;c.height=h*d;kotor=1};ukur();addEventListener('resize',ukur);
const nama=`${M.p?.[0]||q('.mgm').textContent[0]}&${q('.mgm').lastChild.textContent.trim()[0]}`;
function lukis(z){const bw=Math.max(w,h*9/16),bh=bw*16/9,ox=(w-bw)/2,oy=h-bh,X=v=>ox+FX*bw+(v-FX)*bw*z,Y=v=>oy+FY*bh+(v-FY)*bh*z;x.setTransform(d,0,0,d,0,0);x.imageSmoothingQuality='high';
 if(I.rumah){const s=I.rumah,a=Math.max(0,(0-X(0))/(bw*z)),b=Math.max(0,(0-Y(0))/(bh*z)),e=Math.min(1,(w-X(0))/(bw*z)),f=Math.min(1,(h-Y(0))/(bh*z));x.drawImage(s,a*s.width,b*s.height,(e-a)*s.width,(f-b)*s.height,X(a),Y(b),(e-a)*bw*z,(f-b)*bh*z)}
 if(I.dekat){x.drawImage(I.dekat,X(KX),Y(KY),S*bw*z,S*bh*z)}
 /* nama dalam bingkai emas */
 x.fillStyle='#f3cf73';x.textAlign='center';x.textBaseline='middle';x.font=`${.0245*bw*z}px Nori`;x.fillText(nama,X(BX),Y(BY));
 /* daun pintu buka ke dalam: lukis jalur menegak supaya nampak dalam */
 if(I.pintu&&buka<1){const s=I.pintu,t=buka*1.42,n=24,lw=PW/2*bw*z,hh=PH*bh*z,y0=Y(PY);for(const k of[0,1])for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,g=v=>{const zz=1+v*Math.sin(t)*.55;return[v*Math.cos(t)/zz,1/zz]},[xa,ka]=g(a),[xb]=g(b),xs=k?X(PX+PW)-xb*lw:X(PX)+xa*lw,hk=hh*ka,yy=y0+(hh-hk)*.42;x.save();if(k){x.translate(xs+(xb-xa)*lw/2,0);x.scale(-1,1);x.translate(-xs-(xb-xa)*lw/2,0)}x.drawImage(s,a*s.width,0,s.width/n,s.height,xs-.3,yy,(xb-xa)*lw+.9,hk);x.fillStyle=`rgba(16,7,3,${.12+buka*.55})`;x.fillRect(xs-.3,yy,(xb-xa)*lw+.9,hk);x.restore()}}}
const o=(e,v)=>{e.style.opacity=v;e.style.visibility=v>.002?'':'hidden'},tr=$('trek'),E={k1:$('kb1'),t1:$('t1'),dp:q('.dpn'),k2:$('kb2'),t2:$('t2'),dh:q('.dhn'),ps:$('psg'),t3:$('t3'),tn:$('tn'),kb:$('kbr')},rm=document.querySelectorAll('.rm');
function babak(){const s=innerHeight/100;/* p dalam svh */
 const z=1+1.6*Math.pow(1-lem(had(p,0,225)),1.5);lukis(z);
 const a=had(p,48,86)*(1-had(p,108,138));o(E.k1,a);o(E.t1,had(p,62,92)*(1-had(p,104,126)));const j=had(p,40,92),jk=had(p,108,150);E.dp.style.transform=`translateY(${(1-lem(j))*70+lem(jk)*95}%) scale(${1.15-.15*lem(j)+.25*jk})`;o(E.dp,Math.min(1,j*4)*(1-had(jk,.7,1)));
 const dh=had(p,130,178),dk=had(p,212,250);E.dh.style.transform=`translate(${(1-lem(dh))*60+lem(dk)*70}%,${-(1-lem(dh))*40}%) rotate(${Math.sin(performance.now()/1900)*1.2}deg)`;o(E.dh,Math.min(1,dh*3)*(1-had(dk,.8,1)));
 o(E.k2,had(p,148,182)*(1-had(p,202,226))*.96);o(E.t2,had(p,160,186)*(1-had(p,200,218)));
 const f=lem(had(p,212,272)),pk=had(p,208,222);E.ps.style.transform=`translateY(${(1-f)*62}%) scale(${1+(1-f)*1.5})`;E.ps.style.filter=f<.97?`blur(${(1-f)*9}px)`:'none';o(E.ps,pk*(1-had(p,310,345)));
 o(E.t3,had(p,252,278)*(1-had(p,300,330)));o(E.kb,had(p,300,350));rm.forEach(e=>o(e,had(p,14,30)*(1-had(p,300,320))));o(E.tn,tnj*(1-had(p,4,22)))}
let tnj=0,akhir=-1;(function gelung(){const t=(scrollY-tr.offsetTop)/innerHeight*100;kejar=Math.max(0,t);p+=(kejar-p)*(diam?1:.11);if(Math.abs(kejar-p)<.05)p=kejar;if(p<430&&(kotor||p!==akhir||p<252&&p>125)){kotor=0;akhir=p;babak()}requestAnimationFrame(gelung)})();
document.fonts?.load('40px Nori').then(()=>kotor=1);
const bk=$('bk');let dah=0;bk.addEventListener('click',async()=>{if(dah)return;dah=1;const m=$('muka');m.style.opacity=0;const t0=performance.now(),lama=diam?1:1900;await nanti(250);await new Promise(r=>{(function f(){const v=Math.min(1,(performance.now()-t0-250)/lama);buka=v<0?0:1-Math.pow(1-v,2.4);kotor=1;v<1?requestAnimationFrame(f):r()})()});buka=1;kotor=1;m.style.display='none';H.classList.remove('kunci');scrollTo(0,0);const a=performance.now();(function f(){tnj=Math.min(1,(performance.now()-a)/700);kotor=1;tnj<1&&requestAnimationFrame(f)})()});
W.setHours(M.mula,0,0,0);const n2=n=>String(n).padStart(2,'0'),j=$('jam4'),k=()=>{const s=Math.max(0,(W-new Date)/1e3|0),v=[s/86400|0,(s%86400)/3600|0,(s%3600)/60|0,s%60];if(!j.children.length)j.innerHTML=['hari','jam','minit','saat'].map(x=>`<span><b></b>${x}</span>`).join('');[...j.children].forEach((e,i)=>{const b=e.firstChild,n=n2(v[i]);if(b.textContent!==n){b.textContent=n;b.style.setProperty('--p',Math.min(.92,.12+v[i]/[120,24,60,60][i]*.8))}})};k();setInterval(k,1e3);
const P=document.querySelectorAll('.kt,.gmb');P.forEach(e=>e.classList.add('sedia'));const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('sedia');io.unobserve(e.target)}}),{threshold:.05});P.forEach(e=>io.observe(e));
})();
