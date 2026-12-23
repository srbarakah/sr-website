/* Ketuk Pintu: tiga ketukan, salam berbalas, pintu terbuka, masuk ke ruang tamu. */
(()=>{const {$,mk,diam,pergi}=RAYA({jam:1});let ac;
const ketuk=t=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type='sine';o.frequency.setValueAtTime(140,n);o.frequency.exponentialRampToValueAtTime(60,n+.12);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.9,n+.005);g.gain.exponentialRampToValueAtTime(.0001,n+.16);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+.2)}catch(e){}};
const bb=$('bb'),cakap=(s,c)=>{bb.textContent=s;bb.className='bb ada'+(c?' '+c:'')};
$('bk').addEventListener('click',()=>{if(mk.classList.contains('mula'))return;mk.classList.add('mula','ketuk');
if(diam){mk.classList.add('buka','masuk');pergi();return}
[0,.42,.84].forEach(ketuk);
setTimeout(()=>cakap('Assalamualaikum!'),1300);setTimeout(()=>cakap('Waalaikumussalam, masuklah!','dlm2'),2600);
setTimeout(()=>{bb.className='bb';mk.classList.add('buka')},3900);setTimeout(()=>mk.classList.add('masuk'),5000);pergi(7000)});
})();
