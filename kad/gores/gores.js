/* Gores: kerajang emas dilukis atas kanvas; jari memadamnya. Bila separuh lebih hilang, semua terbuka. */
(()=>{const {$,M,mk,diam,t,pergi}=RAYA({});
$('g1').textContent=t.split(', ')[1]||t;$('g2').textContent=`${t.split(', ')[0]}, ${M.jam}`;
const cv=$('kj'),c=cv.getContext('2d');let w,h,siap=0,lukis=0,lx,ly;
const kerajang=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);
const g=c.createLinearGradient(0,0,w,h);[['0','#b8862b'],['.25','#f3d98a'],['.5','#c99a3a'],['.75','#f6e3a1'],['1','#a8781f']].forEach(([o,k])=>g.addColorStop(+o,k));c.fillStyle=g;c.fillRect(0,0,w,h);
for(let i=0;i<900;i++){c.fillStyle=`rgba(255,255,255,${Math.random()*.25})`;c.fillRect(Math.random()*w,Math.random()*h,1,1)}
c.strokeStyle='#ffffff40';c.lineWidth=1;for(let x=-h;x<w;x+=9){c.beginPath();c.moveTo(x,0);c.lineTo(x+h,h);c.stroke()}
c.fillStyle='#7a5512cc';c.font=`700 ${Math.round(h*.16)}px Figtree, sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('GORES DI SINI',w/2,h/2);c.globalCompositeOperation='destination-out'};
kerajang();addEventListener('resize',()=>{if(!siap){c.globalCompositeOperation='source-over';kerajang()}});
const sapu=(x,y)=>{c.lineCap='round';c.lineWidth=Math.max(26,w*.1);c.beginPath();c.moveTo(lx??x,ly??y);c.lineTo(x,y);c.stroke();lx=x;ly=y};
const kira=()=>{const d=c.getImageData(0,0,cv.width,cv.height).data;let k=0,n=0;for(let i=3;i<d.length;i+=64){n++;if(d[i]<20)k++}return k/n};
const buka=()=>{if(siap)return;siap=1;mk.classList.add('mula','siap');percik();pergi(2600)};
const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{lukis=1;lx=ly=null;cv.setPointerCapture(e.pointerId);sapu(...pos(e))});
cv.addEventListener('pointermove',e=>{if(lukis)sapu(...pos(e))});
const lepas=()=>{if(!lukis)return;lukis=0;if(kira()>.42)buka()};cv.addEventListener('pointerup',lepas);cv.addEventListener('pointercancel',lepas);
/* butang: gores sendiri untuk yang malas */
$('bk').addEventListener('click',()=>{if(siap)return;mk.classList.add('mula');if(diam){buka();return}let i=0;lx=ly=null;const s=setInterval(()=>{const u=i/34;sapu(w*(.06+.88*((i%9)/8)),h*(.15+.7*u));if(++i>34){clearInterval(s);buka()}},28)});
/* serpihan emas */
const percik=()=>{if(diam)return;const k=document.createElement('canvas'),x=k.getContext('2d');k.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';document.body.append(k);const W=k.width=innerWidth,H=k.height=innerHeight,r=cv.getBoundingClientRect(),P=[];
for(let i=0;i<140;i++)P.push({x:r.left+Math.random()*r.width,y:r.top+Math.random()*r.height,vx:(Math.random()-.5)*7,vy:-Math.random()*9-2,s:3+Math.random()*5,a:Math.random()*6,va:(Math.random()-.5)*.3,k:['#f3d98a','#c99a3a','#fff3c4','#e8c66a'][i%4]});
let n=0;const f=()=>{x.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.25;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.k;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2*Math.abs(Math.cos(p.a*2))+1);x.restore()});if(++n<150)requestAnimationFrame(f);else k.remove()};f()};
})();
