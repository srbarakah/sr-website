{
const $=i=>document.getElementById(i),M=DB.M,W=DB.sabtu(),ASAS=document.documentElement.dataset.kad==='asas',kurang=matchMedia('(prefers-reduced-motion:reduce)').matches;
const untuk=ASAS?'':(new URLSearchParams(location.search).get('untuk')||'').trim().slice(0,60);
document.title=`${M.p} dan ${M.l}, ${tarikh(W.toISOString())}`;
/* dalam telefon di laman pakej: sorok jalur, dan buka pautan di tetingkap utama */
if(top!==self){document.documentElement.classList.add('rangka');document.querySelectorAll('a[href]:not([href^="#"]):not([target])').forEach(a=>a.target='_top')}
/* ---- tingkap ---- */
const lagu=new Audio('lagu.mp3');lagu.loop=true;lagu.preload='none';lagu.volume=.75;const mz=$('mz');
const main=y=>{if(y)lagu.play().catch(()=>{});else lagu.pause()};const ik=()=>{mz.setAttribute('aria-pressed',!lagu.paused);mz.querySelector('span').textContent=lagu.paused?'Lagu':'Senyap'};lagu.onplay=lagu.onpause=ik;mz.onclick=()=>main(lagu.paused);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!lagu.paused){lagu.pause();lagu._s=1}else if(!document.hidden&&lagu._s){lagu._s=0;main(1)}});
let buka=false;const bukakan=()=>{if(buka)return $('isi').scrollIntoView();buka=true;document.body.classList.add('buka');$('bk').textContent='Baca jemputan';main(1)};
$('bk').onclick=bukakan;$('tg').onclick=()=>{if(!buka)bukakan()};
if(untuk)$('utk').innerHTML=`Untuk <b>${esc(untuk)}</b>`;
/* ---- isi ---- */
$('tr').innerHTML=`<span>${HR[W.getDay()]}</span><b>${W.getDate()} ${BLN[W.getMonth()]}</b><span>${W.getFullYear()}</span><span>11 pagi hingga 4 petang</span>`;
const bz=Math.ceil((new Date(W).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5);$('kira').textContent=`${bz} hari lagi`;
$('at').innerHTML=M.atur.map(([j,a])=>`<li><time>${j}</time><span>${a}</span></li>`).join('');
/* waktu Malaysia, walaupun tetamu membuka dari luar negara */
const hb=`${W.getFullYear()}${String(W.getMonth()+1).padStart(2,'0')}${String(W.getDate()).padStart(2,'0')}`;
$('kal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(`Majlis perkahwinan ${M.p} dan ${M.l}`)+`&dates=${hb}T110000/${hb}T160000&ctz=Asia/Kuala_Lumpur&location=${encodeURIComponent(M.alamat)}`;
$('gm').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(M.peta);$('wz').href='https://waze.com/ul?navigate=yes&q='+encodeURIComponent(M.peta);
/* ---- RSVP ---- */
let R={n:untuk,hadir:null,d:1,k:0,s:1,u:''},ralat='',hantar=null;
try{const i=localStorage.getItem('kad-saya');const r=DB.muat().jawab.find(x=>x.id===i);if(r&&(!untuk||r.n===untuk)){hantar=r;R={...r}}}catch(e){}
const bil=(k,n)=>`<div class="bl" role="group" aria-label="${n}"><span>${n}</span><button type="button" data-b="${k}" data-d="-1" aria-label="Kurangkan ${n.toLowerCase()}" ${R[k]<=(k==='d'?1:0)?'disabled':''}>&minus;</button><output>${R[k]}</output><button type="button" data-b="${k}" data-d="1" aria-label="Tambah ${n.toLowerCase()}" ${R[k]>=15?'disabled':''}>+</button></div>`;
function borang(f){$('rs').innerHTML=hantar?`<div id="tk" tabindex="-1"><h3>Terima kasih, ${esc(hantar.n)}</h3><p>${hantar.hadir?`Kami tunggu ${hantar.d+hantar.k} orang${ASAS?' di majlis nanti':`, pukul ${M.slot[hantar.s]}`}.`:'Tak apa, doa anda sudah cukup bermakna.'}</p><button type="button" class="btn g" data-tukar>Tukar jawapan</button><p class="kc">Ini kad contoh. <a href="urus.html${ASAS?'?p=asas':''}">Tengok apa yang pengantin nampak</a></p></div>`:`<form id="fr" novalidate><label>Nama<input name="n" autocomplete="name" maxlength="60" value="${esc(R.n)}"></label><fieldset><legend>Boleh datang?</legend><div class="pd"><label><input type="radio" name="hadir" value="1" ${R.hadir===true?'checked':''}><span>Datang</span></label><label><input type="radio" name="hadir" value="0" ${R.hadir===false?'checked':''}><span>Tak dapat</span></label></div></fieldset>${R.hadir?`${bil('d','Dewasa')}${bil('k','Kanak-kanak')}${ASAS?'':`<label>Nak datang pukul berapa?<select name="s">${M.slot.map((x,i)=>`<option value="${i}" ${i===+R.s?'selected':''}>${x}</option>`).join('')}</select></label>`}`:''}<label>Ucapan untuk pengantin<textarea name="u" rows="3" maxlength="200">${esc(R.u)}</textarea></label><p class="rl" role="alert" ${ralat?'':'hidden'}>${ralat}</p><button class="btn">Hantar jawapan</button></form>`;if(f)$('rs').querySelector(f)?.focus({preventScroll:true})}
const ucap=()=>{const L=DB.muat().jawab.filter(r=>r.u&&!r.x).sort((a,b)=>a.t<b.t?1:-1);$('uc').innerHTML=L.slice(0,semua?99:4).map(r=>`<li><p>${esc(r.u)}</p><b>${esc(r.n)}</b></li>`).join('');$('ul').hidden=semua||L.length<=4;$('ul').textContent=`Baca semua ${L.length} ucapan`};let semua=false;$('ul').onclick=()=>{semua=true;ucap()};
$('rs').addEventListener('input',e=>{const n=e.target.name;if(n==='hadir'){R.hadir=e.target.value==='1';ralat='';borang('[name=hadir]:checked')}else if(n)R[n]=n==='s'?+e.target.value:e.target.value});
$('rs').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b){const{b:k,d}=b.dataset;R[k]+=+d;borang(`[data-b=${k}][data-d="${d}"]`)}else if(e.target.closest('[data-tukar]')){R={...hantar};hantar=null;borang('[name=n]')}});
$('rs').addEventListener('submit',e=>{e.preventDefault();if(!R.n.trim()){ralat='Tulis nama anda dulu.';return borang('[name=n]')}if(R.hadir===null){ralat='Pilih sama ada boleh datang.';return borang('[name=hadir]')}ralat='';const D=DB.muat(),j=D.jemput.find(x=>x.n.toLowerCase()===R.n.trim().toLowerCase());let r=D.jawab.find(x=>R.id?x.id===R.id:j&&x.j===j.id);const v={n:R.n.trim(),hadir:R.hadir,d:R.hadir?R.d:0,k:R.hadir?R.k:0,s:R.s,u:R.u.trim(),t:DB.hari(0),j:j?.id||''};if(r)Object.assign(r,v);else{r={id:DB.id(),...v};D.jawab.push(r)}hantar=r;try{localStorage.setItem('kad-saya',r.id)}catch(x){}DB.simpan();borang('#tk');$('hadir').scrollIntoView()});
/* salam kaut */
if($('sk'))$('sk').onclick=()=>$('dk').showModal();document.addEventListener('click',e=>{if(e.target.closest('[data-tt]')||e.target===$('dk'))$('dk').close()});
DB.ubah(ucap);borang();ucap();
/* bar bawah muncul selepas tingkap */
new IntersectionObserver(e=>document.body.classList.toggle('bar',!e[0].isIntersecting),{rootMargin:'-35% 0px 0px'}).observe($('muka'));
}
