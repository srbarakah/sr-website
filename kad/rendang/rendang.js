/* Rendang: tudung diangkat, wap naik dari periuk dan membentuk "Selamat Hari Raya". */
(()=>{const {$,mk,diam,pergi}=RAYA({jam:1});document.fonts?.load('40px Bt');
const cv=$('wp'),c=cv.getContext('2d');let w,h,P=[],jalan=0,tl=0,mulaT=0,bentuk=0;
const ukur=()=>{const d=Math.min(devicePixelRatio||1,1.5),r=mk.getBoundingClientRect();w=r.width;h=r.height;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0)};ukur();addEventListener('resize',ukur);
/* kedudukan mulut periuk pada skrin, ikut .pt */
const mulut=()=>{const r=document.querySelector('.pt').getBoundingClientRect(),m=mk.getBoundingClientRect();return{x:r.left-m.left+r.width*.5,y:r.top-m.top+r.height*.47,lw:r.width*.5}};
const titik=()=>{const o=document.createElement('canvas'),x=o.getContext('2d'),fw=Math.round(Math.min(w*.88,520)),fs=Math.round(fw/5.4);o.width=fw;o.height=Math.round(fs*2.5);x.fillStyle='#fff';x.textAlign='center';x.font=`700 ${fs}px Bt, Georgia, serif`;x.fillText('Selamat',fw/2,fs);x.fillText('Hari Raya',fw/2,fs*2.2);const d=x.getImageData(0,0,o.width,o.height).data,pt=[],st=w<500?4:5;for(let y=0;y<o.height;y+=st)for(let X=0;X<fw;X+=st)if(d[(y*fw+X)*4+3]>140)pt.push([X+(w-fw)/2,y+h*.14]);return pt};
const wap=(n,kuat=1)=>{const m=mulut();for(let i=0;i<n;i++)P.push({x:m.x+(Math.random()-.5)*m.lw,y:m.y,vx:(Math.random()-.5)*.4,vy:-(.6+Math.random()*1.4)*kuat,r:6+Math.random()*14,a:.0,l:1,d:.004+Math.random()*.004})};
const lukis=n=>{const dt=Math.min(3,tl?(n-tl)/16.7:1);tl=n;c.clearRect(0,0,w,h);const ez=1-Math.pow(.93,dt);
if(!bentuk&&!diam)wap(mk.classList.contains('mula')?3:1,mk.classList.contains('mula')?1.6:.6);
for(let i=P.length;i--;){const p=P[i];if(p.tx!=null){const u=(n-p.ts)/1000;if(u<4.2){p.x+=(p.tx-p.x)*ez;p.y+=(p.ty-p.y)*ez;p.a=Math.min(.9,p.a+.03*dt)}else{p.tx=null;p.vy=-.5-Math.random();p.vx=(Math.random()-.5);p.d=.012}}else{p.x+=p.vx*dt+Math.sin(n/600+p.y/40)*.3;p.y+=p.vy*dt;p.r+=.08*dt;p.a=Math.min(.22,p.a+.01*dt);p.l-=p.d*dt}
if(p.l<=0||p.y<-40){P.splice(i,1);continue}if(p.t){c.fillStyle=`rgba(255,246,232,${p.a*p.l})`;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();continue}const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);const al=p.a*p.l;g.addColorStop(0,`rgba(255,246,232,${al})`);g.addColorStop(1,'rgba(255,246,232,0)');c.fillStyle=g;c.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2)}
if(P.length||!bentuk)requestAnimationFrame(lukis);else jalan=0};
const mula=()=>{if(!jalan){jalan=1;requestAnimationFrame(lukis)}};if(!diam)mula();
$('bk').addEventListener('click',()=>{if(mk.classList.contains('mula'))return;mk.classList.add('mula');if(diam){mk.classList.add('siap');pergi(1500);return}
setTimeout(()=>{bentuk=1;const m=mulut(),t=performance.now();titik().forEach(([tx,ty])=>P.push({t:1,x:m.x+(Math.random()-.5)*m.lw*.8,y:m.y-Math.random()*40,tx,ty,r:1.6+Math.random()*1.4,a:0,l:1,d:0,ts:t+Math.random()*500}))},1300);
setTimeout(()=>{bentuk=0;mk.classList.add('siap')},5600);pergi(8200)});
})();
