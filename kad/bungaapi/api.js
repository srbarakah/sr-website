/* Bunga Api: bunga api dilancar, percikan membentuk "Selamat Hari Raya", kemudian terus meletup di belakang kad. */
(()=>{
const $=i=>document.getElementById(i),M=window.KAD,diam=matchMedia('(prefers-reduced-motion:reduce)').matches,mk=$('muka');
const W=majlis(M),t=`${HR[W.getDay()]}, ${W.getDate()} ${BLN[W.getMonth()]} ${W.getFullYear()}`;$('tk0').textContent=`${t}, ${M.jam}`;
document.querySelector('.ov').insertBefore(document.querySelector('#muka h1'),$('tk0'));
/* latar malam dan kanvas di belakang semua */
const lt=document.createElement('div');lt.id='lt';lt.innerHTML='<img src="../bungaapi/malam.webp" alt="" fetchpriority="high">';const cv=document.createElement('canvas');cv.id='api';cv.setAttribute('aria-hidden','true');lt.setAttribute('aria-hidden','true');document.body.prepend(cv);document.body.prepend(lt);
document.fonts?.load('40px Gd');const c=cv.getContext('2d');let w,h,dpr;const ukur=()=>{dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0)};ukur();addEventListener('resize',ukur);
const WR=[['#ffd36e','#fff2c4'],['#5ef0a8','#d8ffe9'],['#ff7aa8','#ffe0ec'],['#8fd3ff','#e6f6ff'],['#ffb24d','#ffe8c2'],['#ffffff','#fff6dc']];
let R=[],P=[],jalan=0,akhir=0;const rnd=(a,b)=>a+Math.random()*(b-a);
const roket=(x,y,f)=>R.push({x:x??rnd(w*.15,w*.85),y:h*.72,tx:x,ty:y??rnd(h*.1,h*.36),v:0,f,wr:WR[Math.random()*WR.length|0]});
const letup=(x,y,wr,n=Math.min(110,40+w/6),k=1)=>{for(let i=0;i<n;i++){const a=Math.PI*2*i/n+rnd(-.05,.05),s=rnd(1.6,4.4)*k*(w<500?.85:1);P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,d:rnd(.009,.016),r:rnd(1.2,2.2),c:Math.random()<.25?wr[1]:wr[0],g:.045})}};
/* titik tulisan */
const tulis=(txt)=>{const o=document.createElement('canvas'),ox=o.getContext('2d'),fw=Math.round(Math.min(w*.9,560)),fs=fw/5;o.width=fw;o.height=fs*2.6;ox.fillStyle='#fff';ox.textAlign='center';ox.font=`${fs}px Gd, Georgia, serif`;ox.fillText(txt[0],fw/2,fs*1.05);ox.fillText(txt[1],fw/2,fs*2.25);const d=ox.getImageData(0,0,o.width,o.height).data,pt=[],st=w<500?3:4;for(let y=0;y<o.height;y+=st)for(let x=0;x<fw;x+=st)if(d[(y*fw+x)*4+3]>140)pt.push([x+(w-fw)/2,y+h*.19]);return pt};
const bentuk=(x,y)=>{const pt=tulis(['Selamat','Hari Raya']);pt.forEach(([tx,ty])=>{const a=rnd(0,Math.PI*2),s=rnd(2,7);P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,tx,ty,l:1,d:0,r:rnd(1.2,1.8),c:Math.random()<.3?'#fff6dc':'#ffd36e',g:0,ts:performance.now()})})};
let tl=0;const lukis=now=>{const dt=Math.min(4,tl?(now-tl)/16.7:1);tl=now;const ez=1-Math.pow(.915,dt);c.globalCompositeOperation='destination-out';c.fillStyle='rgba(0,0,0,.22)';c.fillRect(0,0,w,h);c.globalCompositeOperation='lighter';
for(let i=R.length;i--;){const r=R[i];r.v+=.09;const ny=r.y-Math.max(2,9-r.v*.6)*(h/800);c.strokeStyle=r.wr[0];c.lineWidth=2;c.beginPath();c.moveTo(r.x,r.y);c.lineTo(r.x,ny+6);c.stroke();r.y=ny;if(r.y<=r.ty){R.splice(i,1);r.f?r.f(r.x,r.y):letup(r.x,r.y,r.wr)}}
for(let i=P.length;i--;){const p=P[i];if(p.tx!=null){const u=(now-p.ts)/1000;if(u<.35){p.x+=p.vx;p.y+=p.vy;p.vx*=.92;p.vy*=.92}else if(u<3.6){p.x+=(p.tx-p.x)*ez;p.y+=(p.ty-p.y)*ez}else{p.tx=null;p.d=rnd(.006,.012);p.g=.03;p.vx=rnd(-.4,.4);p.vy=rnd(-.2,.6)}const kl=u>1&&u<3.6?.55+.45*Math.sin(now/90+p.tx):1;c.globalAlpha=kl}else{p.vx*=.985;p.vy=p.vy*.985+p.g;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;c.globalAlpha=Math.max(p.l,0)}if(p.l<=0){P.splice(i,1);continue}c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}
c.globalAlpha=1;if(R.length||P.length||now<akhir)requestAnimationFrame(lukis);else{jalan=0;tl=0}};
const mula=()=>{if(!jalan&&!document.hidden){jalan=1;requestAnimationFrame(lukis)}};
const tembak=(x,y,f)=>{if(diam)return;roket(x,y,f);mula()};
/* sebelum dibuka: satu dua bunga api kecil sebagai isyarat */
let isyarat=setInterval(()=>{if(!mk.classList.contains('lancar')&&scrollY<h*.5)tembak(rnd(w*.55,w*.85),rnd(h*.12,h*.22))},3800);setTimeout(()=>tembak(w*.72,h*.18),900);
const lancar=()=>{if(mk.classList.contains('lancar'))return;mk.classList.add('lancar');clearInterval(isyarat);
if(diam){document.body.classList.add('selepas');$('mula').scrollIntoView();return}
akhir=performance.now()+6000;tembak(w*.25,h*.3);setTimeout(()=>tembak(w*.78,h*.26),350);setTimeout(()=>tembak(w*.5,h*.34,(x,y)=>{letup(x,y,WR[0],60,.7);bentuk(x,y)}),900);
setTimeout(()=>{tembak(w*.18,h*.2);tembak(w*.84,h*.18)},2300);
setTimeout(()=>{document.body.classList.add('selepas');$('mula').scrollIntoView({behavior:'smooth'})},5200)};
$('bk').addEventListener('click',lancar);
/* selepas dibuka: bunga api sekali-sekala, dan setiap kad yang muncul disambut satu letupan */
setInterval(()=>{if(document.body.classList.contains('selepas')&&Math.random()<.7)tembak()},2600);
const o=new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ada');o.unobserve(x.target);if(document.body.classList.contains('selepas'))tembak(rnd(w*.2,w*.8),rnd(h*.1,h*.25))}}),{rootMargin:'0px 0px -12% 0px'});
document.querySelectorAll('#isi>section').forEach(s=>o.observe(s));
$('lagi')?.addEventListener('click',()=>{for(let i=0;i<5;i++)setTimeout(()=>tembak(),i*260);setTimeout(()=>tembak(w/2,h*.3,(x,y)=>{letup(x,y,WR[1],50,.7);bentuk(x,y)}),700);akhir=performance.now()+6000});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(R.length||P.length))mula()});
})();
