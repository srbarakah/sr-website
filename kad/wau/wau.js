/* Wau: wau ikut fizik spring ringkas dan angin; tali dari bawah kiri. Dilepaskan, wau naik dan reben terurai. */
(()=>{const {$,mk,diam,pergi}=RAYA({jam:1});const wu=$('wu'),tali=$('tali');let W,H,x,y,vx=0,vy=0,tx,ty,seret=null,naik=0,t=0;
const ukur=()=>{const r=mk.getBoundingClientRect();W=r.width;H=r.height;if(tx==null){tx=W*.55;ty=H*.36;x=tx;y=ty}};ukur();addEventListener('resize',ukur);
const lukis=()=>{t+=.016;const ax=Math.sin(t*1.3)*W*.04+Math.sin(t*.7)*W*.03,ay=Math.cos(t*1.1)*H*.015;
const gx=(seret?seret[0]:tx+ax),gy=(seret?seret[1]:ty+ay);vx+=(gx-x)*.02;vy+=(gy-y)*.02;vx*=.9;vy*=.9;x+=vx;y+=vy;
const rot=Math.max(-25,Math.min(25,vx*1.6+Math.sin(t*2)*4)),k=naik?Math.max(.62,1-(H*.36-y)/H):1,bw=wu.offsetWidth;
wu.style.transform=`translate(${x-bw/2}px,${y-bw*.6}px) rotate(${rot}deg) scale(${k})`;
const ex=x,ey=y+bw*.35*k,sx=-10,sy=H+10,cx=(sx+ex)/2+W*.08,cy=Math.max(ey,sy)-H*.05;tali.setAttribute('d',`M${sx} ${sy} Q${cx} ${cy} ${ex} ${ey}`);
requestAnimationFrame(lukis)};
if(!diam)requestAnimationFrame(lukis);else{x=tx;y=ty;wu.style.transform=`translate(${x-wu.offsetWidth/2}px,${y-wu.offsetWidth*.6}px)`}
const pos=e=>{const r=mk.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
wu.addEventListener('pointerdown',e=>{if(naik)return;seret=pos(e);wu.setPointerCapture(e.pointerId)});
wu.addEventListener('pointermove',e=>{if(seret)seret=pos(e)});
const lepas=()=>{if(!seret)return;seret=null;terbang()};wu.addEventListener('pointerup',lepas);wu.addEventListener('pointercancel',lepas);
const terbang=()=>{if(naik)return;naik=1;mk.classList.add('mula','naik');tx=W*.5;ty=H*.17;vy-=14;setTimeout(()=>mk.classList.add('urai'),1500);pergi(6000)};
$('bk').addEventListener('click',()=>{if(diam){mk.classList.add('mula','naik','urai');pergi();return}terbang()});
})();
