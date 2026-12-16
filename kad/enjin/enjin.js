{
const $=i=>document.getElementById(i),M=window.KAD,ASAS=M.asas||new URLSearchParams(location.search).get('pakej')==='asas';DB.mula(M);const W=majlis(M),CONTOH=!M.kod;
if(ASAS)document.documentElement.dataset.kad='asas';
const untuk=ASAS?'':(new URLSearchParams(location.search).get('untuk')||'').trim().slice(0,60);document.title=`${M.p} dan ${M.l}, ${tarikh(iso(W))}`;
if(ASAS&&$('jp'))$('jp').textContent=', Kad';document.querySelectorAll('[data-urus]').forEach(a=>a.href=`../pengantin.html?r=${M.r}${ASAS?'&p=asas':''}`);
/* dalam telefon di laman pakej */
if(top!==self){document.documentElement.classList.add('rangka');document.querySelectorAll('a[href]:not([href^="#"]):not([target])').forEach(a=>a.target='_top')}
/* ---- lagu ---- */
const lagu=new Audio(M.lagu||'../enjin/lagu.mp3');lagu.loop=true;lagu.preload='none';lagu.volume=.75;const mz=$('mz'),main=y=>{if(y)lagu.play().catch(()=>{});else lagu.pause()},ik=()=>{mz.setAttribute('aria-pressed',!lagu.paused);mz.querySelector('span').textContent=lagu.paused?'Lagu':'Senyap'};lagu.onplay=lagu.onpause=ik;mz.onclick=()=>main(lagu.paused);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!lagu.paused){lagu.pause();lagu._s=1}else if(!document.hidden&&lagu._s){lagu._s=0;main(1)}});
/* ---- pembuka ---- */
const bk=$('bk'),mk=$('muka');let buka=false;const bukakan=()=>{if(buka)return $('isi').scrollIntoView();buka=true;document.body.classList.add('buka');bk.textContent='Baca jemputan';main(1)};
if(M.tahan){/* tekan dan tahan; papan kekunci dan pembaca skrin terus buka */
 let t0=0,r=0,cuba=0;const set=v=>mk.style.setProperty('--t',v),lari=()=>{const v=Math.min(1,(performance.now()-t0)/1300);set(v);if(v>=1){t0=0;bukakan()}else if(t0)r=requestAnimationFrame(lari)},lepas=()=>{if(!t0||buka)return;t0=0;cancelAnimationFrame(r);set(0);if(++cuba>1)bukakan();else bk.textContent='Tahan sekejap lagi'};
 bk.addEventListener('pointerdown',e=>{if(buka)return;bk.setPointerCapture?.(e.pointerId);t0=performance.now();lari()});['pointerup','pointercancel'].forEach(x=>bk.addEventListener(x,lepas));bk.addEventListener('contextmenu',e=>e.preventDefault());let siap=false;bk.addEventListener('click',e=>{if(buka){if(siap)return $('isi').scrollIntoView();siap=true}else if(e.detail===0){siap=true;bukakan()}});
}else{bk.onclick=bukakan;$('tg')?.addEventListener('click',()=>{if(!buka)bukakan()})}
if(untuk){$('utk').innerHTML=`Untuk <b>${esc(untuk)}</b>`;document.querySelectorAll('[data-nama]').forEach(x=>x.textContent=untuk)}
/* ---- masa ---- */
$('tr').innerHTML=`<span>${HR[W.getDay()]}</span><b>${W.getDate()} ${BLN[W.getMonth()]}</b><span>${W.getFullYear()}</span><span>${M.jam}</span>`;document.querySelectorAll('[data-tarikh]').forEach(x=>x.textContent=tarikh(iso(W),x.dataset.tarikh==='p'));document.querySelectorAll('[data-nombor]').forEach(x=>x.textContent=W.getDate());
const bz=Math.ceil((new Date(W).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/864e5);$('kira').textContent=bz>0?`${bz} hari lagi`:bz?'Majlis telah berlangsung':'Hari ini';
$('at').innerHTML=M.atur.map(([j,a])=>`<li><time>${esc(j)}</time><span>${esc(a)}</span></li>`).join('');
/* waktu Malaysia, walaupun tetamu membuka dari luar negara */
const hb=iso(W).replace(/-/g,''),jj=n=>String(n).padStart(2,'0')+'0000';$('kal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(`Majlis perkahwinan ${M.p} dan ${M.l}`)+`&dates=${hb}T${jj(M.mula)}/${hb}T${jj(M.tamat)}&ctz=Asia/Kuala_Lumpur&location=${encodeURIComponent(M.alamat)}`;
$('gm').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(M.peta);$('wz').href='https://waze.com/ul?navigate=yes&q='+encodeURIComponent(M.peta);
/* ---- RSVP ---- */
let R={n:untuk,hadir:null,d:1,k:0,s:1,u:''},ralat='',hantar=null,sibuk=false;const KS='kad-saya-'+(M.kod||M.r);
try{const r=JSON.parse(localStorage.getItem(KS));if(r&&(!untuk||r.n===untuk)){hantar=r;R={...r}}}catch(e){}
const bil=(k,n)=>`<div class="bl" role="group" aria-label="${n}"><span>${n}</span><button type="button" data-b="${k}" data-d="-1" aria-label="Kurangkan ${n.toLowerCase()}" ${R[k]<=(k==='d'?1:0)?'disabled':''}>&minus;</button><output>${R[k]}</output><button type="button" data-b="${k}" data-d="1" aria-label="Tambah ${n.toLowerCase()}" ${R[k]>=15?'disabled':''}>+</button></div>`;
function borang(f){$('rs').innerHTML=hantar?`<div id="tk" tabindex="-1"><h3>Terima kasih, ${esc(hantar.n)}</h3><p>${hantar.hadir?`Kami tunggu ${hantar.d+hantar.k} orang${ASAS?' di majlis nanti':`, pukul ${M.slot[hantar.s]}`}.`:'Tak apa, doa anda sudah cukup bermakna.'}</p><button type="button" class="btn g" data-tukar>Tukar jawapan</button>${CONTOH?`<p class="kc">Ini kad contoh. <a href="../pengantin.html?r=${M.r}${ASAS?'&p=asas':''}">Tengok apa yang pengantin nampak</a></p>`:''}</div>`:`<form id="fr" novalidate><label>Nama<input name="n" autocomplete="name" maxlength="60" value="${esc(R.n)}"></label><fieldset><legend>Boleh datang?</legend><div class="pd"><label><input type="radio" name="hadir" value="1" ${R.hadir===true?'checked':''}><span>Datang</span></label><label><input type="radio" name="hadir" value="0" ${R.hadir===false?'checked':''}><span>Tak dapat</span></label></div></fieldset>${R.hadir?`${bil('d','Dewasa')}${bil('k','Kanak-kanak')}${ASAS?'':`<label>Nak datang pukul berapa?<select name="s">${M.slot.map((x,i)=>`<option value="${i}" ${i===+R.s?'selected':''}>${x}</option>`).join('')}</select></label>`}`:''}<label>Ucapan untuk pengantin<textarea name="u" rows="3" maxlength="200">${esc(R.u)}</textarea></label><p class="rl" role="alert" ${ralat?'':'hidden'}>${ralat}</p><button class="btn">Hantar jawapan</button></form>`;if(f)$('rs').querySelector(f)?.focus({preventScroll:true})}
let semua=false,L=[];const papar=()=>{$('uc').innerHTML=L.slice(0,semua?200:4).map(r=>`<li><p>${esc(r.u)}</p><b>${esc(r.n)}</b></li>`).join('')||'<li><p>Jadilah yang pertama menulis ucapan.</p></li>';$('ul').hidden=semua||L.length<=4;$('ul').textContent=`Baca semua ${L.length} ucapan`},ucap=()=>DB.ucapan().then(x=>{L=x||[];papar()}).catch(()=>{$('uc').innerHTML='<li><p>Ucapan tak dapat dibuka sekarang.</p></li>'});$('ul').onclick=()=>{semua=true;papar()};
$('rs').addEventListener('input',e=>{const n=e.target.name;if(n==='hadir'){R.hadir=e.target.value==='1';R.d=R.d||1;ralat='';borang('[name=hadir]:checked')}else if(n)R[n]=n==='s'?+e.target.value:e.target.value});
$('rs').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b){const{b:k,d}=b.dataset;R[k]+=+d;borang(`[data-b=${k}][data-d="${d}"]`)}else if(e.target.closest('[data-tukar]')){R={...hantar};hantar=null;borang('[name=n]')}});
$('rs').addEventListener('submit',async e=>{e.preventDefault();if(sibuk)return;if(!R.n.trim()){ralat='Tulis nama anda dulu.';return borang('[name=n]')}if(R.hadir===null){ralat='Pilih sama ada boleh datang.';return borang('[name=hadir]')}ralat='';const v={id:R.id||'',n:R.n.trim(),hadir:R.hadir,d:R.hadir?R.d:0,k:R.hadir?R.k:0,s:ASAS?0:+R.s,u:R.u.trim()};sibuk=true;$('rs').querySelector('.btn').textContent='Menghantar...';
 try{v.id=await DB.jawab(v)}catch(x){ralat=x.message==='TIADA_KAD'?'Kad ini sudah ditutup.':'Jawapan belum dihantar. Semak internet dan cuba lagi.';sibuk=false;return borang('#fr .btn')}
 sibuk=false;hantar=v;try{localStorage.setItem(KS,JSON.stringify(v))}catch(x){}borang('#tk');$('hadir').scrollIntoView();ucap()});
if($('sk'))$('sk').onclick=()=>$('dk').showModal();document.addEventListener('click',e=>{if(e.target.closest('[data-tt]')||$('dk')&&e.target===$('dk'))$('dk').close()});
DB.ubah(()=>{ucap()});borang();ucap();
new IntersectionObserver(e=>document.body.classList.toggle('bar',!e[0].isIntersecting),{rootMargin:'-35% 0px 0px'}).observe(mk);
}
