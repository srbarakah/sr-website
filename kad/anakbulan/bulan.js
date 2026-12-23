/* Anak Bulan: seret panorama; bila anak bulan masuk ke tengah teropong, ia "dijumpai". */
(()=>{const {$,mk,diam,pergi}=RAYA({jam:1});const pn=$('pn'),BX=.836,BY=.62;let x=0,mn=0,sel=0,jumpa=0,mula=null,x0=0;
const had=()=>{mn=Math.min(0,innerWidth-pn.offsetWidth)};const letak=v=>{x=Math.max(mn,Math.min(0,v));pn.style.transform=`translateX(${x}px)`};
had();letak(0);addEventListener('resize',()=>{had();letak(jumpa?sasar():x)});
const sasar=()=>innerWidth/2-pn.offsetWidth*BX;
const semak=()=>{if(jumpa)return;const bx=x+pn.offsetWidth*BX,by=pn.offsetHeight*BY,cx=innerWidth/2,cy=innerHeight*.6,r=Math.min(innerWidth*.3,190);if(Math.hypot(bx-cx,by-cy)<r*.55)dapat()};
const dapat=()=>{jumpa=1;mk.classList.add('mula','jumpa');navigator.vibrate?.(40);const a=x,b=sasar(),t0=performance.now();const f=n=>{const u=Math.min(1,(n-t0)/700),e=1-Math.pow(1-u,3);letak(a+(b-a)*e);if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(()=>mk.classList.add('luas'),1300);pergi(5200)};
mk.addEventListener('pointerdown',e=>{if(jumpa||e.target.closest('.bw,.jl'))return;mula=e.clientX;x0=x;pn.setPointerCapture?.(e.pointerId)});
mk.addEventListener('pointermove',e=>{if(mula==null)return;letak(x0+(e.clientX-mula));semak()});
const lepas=()=>{mula=null;semak()};mk.addEventListener('pointerup',lepas);mk.addEventListener('pointercancel',lepas);
/* sedikit gerak sendiri supaya orang tahu boleh diseret */
if(!diam){let t=0;const g=setInterval(()=>{if(mula!=null||jumpa||mk.classList.contains('mula')){clearInterval(g);return}t+=.05;letak(-40*Math.sin(t)-40)},50)}
$('bk').addEventListener('click',()=>{if(jumpa)return;mk.classList.add('mula');if(diam){letak(sasar());dapat();return}const a=x,b=sasar(),t0=performance.now();const f=n=>{const u=Math.min(1,(n-t0)/2600),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;letak(a+(b-a)*e);if(u<1&&!jumpa)requestAnimationFrame(f);else semak()};requestAnimationFrame(f)});
})();
