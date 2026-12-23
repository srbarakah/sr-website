/* Balik Kampung: kamera ikut kereta dari kiri panorama hingga ke pagar rumah. */
(()=>{const {$,M,mk,diam,pergi}=RAYA({jam:1});const pn=$('pn'),kr=$('kr'),rd=kr.querySelectorAll('.rd');
$('pp').textContent=((M.peta||'').split(',').pop().trim()||'Kampung')+' 2 km';
const X0=.13,X1=.775;let u=0,pusing=0;
const letak=()=>{const iw=pn.offsetWidth,W=innerWidth,cx=(X0+(X1-X0)*u)*iw,kw=kr.offsetWidth;kr.style.transform=`translateX(${cx-kw/2}px)`;const cam=Math.max(W-iw,Math.min(0,W*.42-cx));pn.style.transform=`translateX(${cam}px)`;rd.forEach(r=>r.style.transform=`rotate(${pusing}deg)`)};
letak();addEventListener('resize',letak);
let ac;const hon=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();[0,.28].forEach(d=>{const t=ac.currentTime+d,g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.02);g.gain.setValueAtTime(.25,t+.16);g.gain.exponentialRampToValueAtTime(.0001,t+.22);g.connect(ac.destination);[400,505].forEach(f=>{const o=ac.createOscillator();o.type='square';o.frequency.value=f;o.connect(g);o.start(t);o.stop(t+.24)})})}catch(e){}};
const sampai=()=>{mk.classList.remove('jalan');mk.classList.add('sampai');hon();pergi(3600)};
$('bk').addEventListener('click',()=>{if(mk.classList.contains('mula'))return;mk.classList.add('mula','jalan');try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
if(diam){u=1;letak();sampai();return}const T=6200,t0=performance.now(),iw=pn.offsetWidth;let lu=0;
const f=n=>{const p=Math.min(1,(n-t0)/T);u=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;pusing+=(u-lu)*iw*(X1-X0)/(kr.offsetWidth*.151*Math.PI)*360;lu=u;letak();if(p<1)requestAnimationFrame(f);else sampai()};requestAnimationFrame(f)});
})();
