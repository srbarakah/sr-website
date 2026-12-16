/* ============ PAKEJ: harga dan penerangan untuk semua website contoh ============
   Tukar harga di sini sahaja. Laman utama dan keempat-empat contoh terus ikut. */
const HARGA_PAKEJ=[690,1490,2900];
const PAKEJ_NAMA=['Asas','Interaktif','Lengkap'];
/* Setiap bisnes: [ayat pelanggan, mesej atau gambar yang sampai, kerja yang tinggal] ikut susunan pakej */
const PAKEJ_BISNES={
 katering:{url:'katering/',nama:'Periuk Besar',jenis:'Katering',p:[
  ['Pelanggan tengok menu, lepas tu bertanya.','Salam, nak tempah untuk 40 orang, 20 Disember. Rendang dan ayam bakar. Boleh beritahu harganya?','Anda kira harga, semak tarikh dan balas sendiri.'],
  ['Pelanggan pilih lauk dan tarikh. Harga keluar sendiri.','20 Nasi daging rendang\n20 Nasi ayam bakar\nSabtu, 19 Dis, 12 tengah hari\nJumlah RM470','Harga dah siap dikira. Anda semak tarikh dan sahkan.'],
  ['Pelanggan tempah sendiri. Tarikh yang penuh tertutup sendiri.','','Anda sahkan saja. Senarai masak, bayaran dan untung dikira sendiri.']]},
 barber:{url:'barber/',nama:'Kerusi Tiga',jenis:'Barber',p:[
  ['Pelanggan tengok servis dan harga, lepas tu bertanya.','Salam, nak potong rambut Sabtu ni. Pukul berapa yang kosong?','Anda semak jadual dan balas mesej satu persatu.'],
  ['Pelanggan pilih servis, barber dan masa sendiri.','Potong dan cuci, RM35\nBarber: Faiz\nSabtu, 19 Dis, 3:00 petang\nAmir, 011-555 0123','Anda semak kerusi itu kosong, kemudian sahkan.'],
  ['Pelanggan nampak kerusi yang kosong sekarang. Masa yang dah diambil hilang sendiri.','','Anda gunting saja. Jadual, komisen dan untung dikira sendiri.']]},
 homestay:{url:'homestay/',nama:'Baruh',jenis:'Homestay',p:[
  ['Pelanggan tengok rumah dan harga, lepas tu bertanya.','Salam, 15 Januari ada kosong tak? Dua malam, 6 orang. Berapa semuanya?','Anda semak kalendar, kira harga dan balas sendiri.'],
  ['Pelanggan pilih malam dan tetamu. Jumlah keluar sendiri.','Rumah Ibu, 2 malam\nJumaat, 15 Jan hingga Ahad, 17 Jan\n6 orang, dengan sarapan\nJumlah RM1,104','Jumlah dah siap dikira. Anda semak malam itu dan sahkan.'],
  ['Pelanggan hanya boleh pilih malam yang kosong. Tempahan tak akan bertindih.','','Anda sahkan saja. Kalendar, deposit, cuci rumah dan untung tersusun sendiri.']]},
 kereta:{url:'kereta/',nama:'Pandu',jenis:'Sewa kereta',p:[
  ['Pelanggan tengok kereta dan harga, lepas tu bertanya.','Salam, nak sewa 19 hingga 21 Disember. SUV ada tak? Berapa harganya?','Anda semak kereta, kira harga dan balas sendiri.'],
  ['Pelanggan pilih tarikh dan kereta. Jumlah sewa keluar sendiri.','SUV, 19 Dis hingga 21 Dis\n2 hari, RM500\nHantar ke lapangan terbang, RM30\nJumlah RM530','Jumlah dah siap dikira. Anda semak kereta itu dan sahkan.'],
  ['Pelanggan hanya nampak kereta yang kosong pada tarikh dia.','','Anda sahkan saja. Serahan, cukai jalan, bayaran dan untung tersusun sendiri.']]},
};
(()=>{
const k=document.currentScript?.dataset.bisnes,B=PAKEJ_BISNES[k];if(!B)return;
const mod=document.documentElement.dataset.pakej||'lengkap',m=['asas','interaktif','lengkap'].indexOf(mod),F=['asas.html','interaktif.html','./'],e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),rm=n=>'RM'+n.toLocaleString('en-MY');
/* dialog mesej: menunjukkan apa yang akan dihantar, tanpa menghantar apa-apa */
let d;const hantar=t=>{if(!d){d=document.createElement('dialog');d.className='pkd';d.setAttribute('aria-labelledby','pkdt');d.innerHTML='<h2 id="pkdt">Mesej ini yang pemilik terima</h2><p>Dalam website sebenar, WhatsApp pelanggan terbuka dengan mesej ini. Ini laman contoh, jadi tiada apa-apa dihantar.</p><div class="bb"></div><div class="pkk"><button type="button" class="bt">Tutup</button><a class="bt g" href="#pakej">Tengok beza pakej</a></div>';document.body.append(d);d.onclick=x=>{if(x.target===d||x.target.closest('.bt'))d.close()}}d.querySelector('.bb').textContent=t;d.showModal()};
window.PAKEJ={mod,INT:mod==='interaktif',hantar};
document.addEventListener('DOMContentLoaded',()=>{
 document.getElementById('kepala').insertAdjacentHTML('beforebegin',`<p class="atas">Contoh pakej ${PAKEJ_NAMA[m]}. <a href="#pakej">Tengok beza pakej</a></p>`);
 document.querySelector('body>footer').insertAdjacentHTML('beforebegin',`<section class="pkj" id="pakej" aria-labelledby="pkt"><div class="pki"><h2 id="pkt">Nak website macam ini untuk bisnes anda?</h2><p class="pi">Website ${e(B.jenis.toLowerCase())} ini kami bina dalam tiga pakej. Yang berbeza ialah berapa banyak kerja yang website buat untuk anda.</p><div class="pg">${B.p.map(([a,b,c],i)=>`<article${i===m?' class="ini"':''}><div class="pn1"><h3>${PAKEJ_NAMA[i]}</h3><b>${rm(HARGA_PAKEJ[i])}</b></div><p class="pb">${e(a)}</p><h4>Yang masuk ke telefon anda</h4><div class="tf">${b?`<p class="bb">${e(b)}</p>`:`<img src="../g/masuk-${k}.webp" width="740" height="640" loading="lazy" alt="Sistem pengurusan ${e(B.nama)}">`}</div><h4>Kerja anda</h4><p class="kj">${e(c)}</p>${i===m?`<p class="sn">Anda sedang tengok versi ini</p>${i===2?'<a class="bt" href="urus.html">Buka sistem pengurusan</a>':''}`:`<a class="bt" href="${F[i]}">Cuba versi ${PAKEJ_NAMA[i]}</a>`}</article>`).join('')}</div><a class="bt u" href="../#tempah">Tanya SR Creative.ai</a></div></section>`);
 if(location.hash==='#pakej')document.getElementById('pakej').scrollIntoView();
 /* versi Asas: butang dan borang WhatsApp */
 document.addEventListener('click',x=>{const w=x.target.closest('[data-wa]');if(w)hantar(w.dataset.wa)});
 document.querySelectorAll('form[data-fa]').forEach(f=>f.addEventListener('submit',x=>{x.preventDefault();const L=[...f.querySelectorAll('input,textarea,select')],r=f.querySelector('.ralat'),n=L.find(i=>i.required&&!i.value.trim());r.hidden=!n;if(n){r.textContent=n.dataset.r;return n.focus()}hantar(`Salam ${B.nama}, saya ${L[0].value.trim()}.\n\n${L.slice(1).filter(i=>i.value.trim()).map(i=>`${i.dataset.n}: ${i.value.trim()}`).join('\n')}\n\n${f.dataset.fa}`)}))});
})();
