/* ============ PAKEJ: harga dan penerangan untuk semua website contoh ============
   Tukar harga di sini sahaja. Laman utama dan semua contoh terus ikut. Business ialah harga permulaan ("dari"). */
const HARGA_PAKEJ=[690,1490,2900,4900];
const PAKEJ_NAMA=['Starter','Plus','Pro','Business'],PAKEJ_FAIL=['starter.html','plus.html','','business.html'];
const PAKEJ_RM=i=>(i===3?'dari ':'')+'RM'+HARGA_PAKEJ[i].toLocaleString('en-MY');
/* Setiap bisnes: [ayat pelanggan, mesej atau gambar yang sampai, kerja yang tinggal] ikut susunan pakej.
   biz:1 = versi Business bisnes itu sudah siap. Kalau belum, butangnya membuka Sembilan. */
const PAKEJ_BISNES={
 katering:{url:'katering/',nama:'Periuk Besar',biz:1,jenis:'Katering',p:[
  ['Pelanggan tengok menu, lepas tu bertanya.','Salam, nak tempah untuk 40 orang, 20 Disember. Rendang dan ayam bakar. Boleh beritahu harganya?','Anda kira harga, semak tarikh dan balas sendiri.'],
  ['Pelanggan pilih lauk dan tarikh. Harga keluar sendiri.','20 Nasi daging rendang\n20 Nasi ayam bakar\nSabtu, 19 Dis, 12 tengah hari\nJumlah RM470','Harga dah siap dikira. Anda semak tarikh dan sahkan.'],
  ['Pelanggan tempah sendiri. Tarikh yang penuh tertutup sendiri.','','Anda sahkan pesanan dan rekod bayaran. Senarai masak, senarai beli dan untung dikira sendiri.'],
  ['Pelanggan bayar deposit terus di website, siang atau malam.','Deposit RM235 masuk\n40 orang, Sabtu, 19 Dis\nDibayar dengan FPX\nResit sudah dibuat','Anda semak pesanan dan memasak. Deposit, resit dan bayaran baki direkod sendiri.']]},
 butik:{url:'butik/',nama:'Sembilan',jenis:'Butik',biz:1,p:[
  ['Pelanggan tengok baju, lepas tu bertanya.','Salam, baju Kirana saiz M ada lagi tak? Berapa dengan pos ke Ipoh?','Anda semak stok, kira pos dan balas sendiri.'],
  ['Pelanggan cari saiz dan isi beg sendiri. Jumlah dengan pos terus keluar.','Kirana, saiz M, dengan tudung\nBunga Raya, saiz L\nSemenanjung, percuma\nJumlah RM407','Jumlah dah siap dikira. Anda semak stok dan hantar cara bayaran.'],
  ['Pelanggan hanya boleh pilih saiz yang masih ada. Stok ditolak sendiri.','','Anda semak bayaran, bungkus dan hantar. Stok, pesanan dan untung tersusun sendiri.'],
  ['Pelanggan bayar terus di website dan jejak bungkusan sendiri.','RM407 masuk\nKirana M dan Bunga Raya L\nDibayar dengan FPX\nResit sudah dibuat','Anda bungkus dan tanda dah dihantar. Bayaran, resit dan diskaun direkod sendiri.']]},
 barber:{url:'barber/',nama:'Kerusi Tiga',biz:1,jenis:'Barber',p:[
  ['Pelanggan tengok servis dan harga, lepas tu bertanya.','Salam, nak potong rambut Sabtu ni. Pukul berapa yang kosong?','Anda semak jadual dan balas mesej satu persatu.'],
  ['Pelanggan pilih servis, barber dan masa sendiri.','Potong dan cuci, RM35\nBarber: Faiz\nSabtu, 19 Dis, 3:00 petang\nAmir, 011-555 0123','Anda semak kerusi itu kosong, kemudian sahkan.'],
  ['Pelanggan nampak kerusi yang kosong sekarang. Masa yang dah diambil hilang sendiri.','','Anda tekan siap selepas setiap pelanggan. Jadual, komisen dan untung dikira sendiri.'],
  ['Pelanggan bayar masa menempah, jadi kerusi tak kosong kerana orang tak datang.','RM35 masuk\nPotong dan cuci dengan Faiz\nSabtu, 6:00 petang\nDibayar dengan e-wallet','Anda tekan siap selepas setiap pelanggan. Bayaran dan resit direkod sendiri, dan barber ada login sendiri.']]},
 homestay:{url:'homestay/',nama:'Baruh',biz:1,jenis:'Homestay',p:[
  ['Pelanggan tengok rumah dan harga, lepas tu bertanya.','Salam, 15 Januari ada kosong tak? Dua malam, 6 orang. Berapa semuanya?','Anda semak kalendar, kira harga dan balas sendiri.'],
  ['Pelanggan pilih malam dan tetamu. Jumlah keluar sendiri.','Rumah Ibu, 2 malam\nJumaat, 15 Jan hingga Ahad, 17 Jan\n6 orang, dengan sarapan\nJumlah RM1,104','Jumlah dah siap dikira. Anda semak malam itu dan sahkan.'],
  ['Pelanggan hanya boleh pilih malam yang kosong. Tempahan tak akan bertindih.','','Anda sahkan tempahan dan rekod bayaran. Kalendar, cuci rumah dan untung tersusun sendiri.'],
  ['Pelanggan bayar deposit terus, dan malam itu dikunci serta-merta.','Deposit RM340 masuk\nRumah Ibu, 15 hingga 17 Jan\nDibayar dengan kad\nResit sudah dibuat','Anda sambut tetamu dan tanda rumah siap cuci. Tak perlu semak gambar resit satu persatu.']]},
 kereta:{url:'kereta/',nama:'Pandu',biz:1,jenis:'Sewa kereta',p:[
  ['Pelanggan tengok kereta dan harga, lepas tu bertanya.','Salam, nak sewa 19 hingga 21 Disember. SUV ada tak? Berapa harganya?','Anda semak kereta, kira harga dan balas sendiri.'],
  ['Pelanggan pilih tarikh dan kereta. Jumlah sewa keluar sendiri.','SUV, 19 Dis hingga 21 Dis\n2 hari, RM500\nHantar ke lapangan terbang, RM30\nJumlah RM530','Jumlah dah siap dikira. Anda semak kereta itu dan sahkan.'],
  ['Pelanggan hanya nampak kereta yang kosong pada tarikh dia.','','Anda sahkan tempahan dan tanda kunci diserah atau dipulang. Cukai jalan, bayaran dan untung tersusun sendiri.'],
  ['Pelanggan bayar deposit terus, dan kereta itu dikunci untuk dia.','Deposit RM265 masuk\nSUV, 19 hingga 21 Dis\nDibayar dengan FPX\nResit sudah dibuat','Anda tanda kunci diserah dan dipulang. Bayaran, resit dan laporan bulanan siap sendiri.']]},
 aircond:{url:'aircond/',nama:'Sejuk Semula',jenis:'Servis aircond',biz:1,p:[
  ['Pelanggan tengok masalah dan harga, lepas tu bertanya.','Salam, aircond bilik saya menitis air. 2 unit. Berapa dan bila boleh datang?','Anda beri harga, susun jadual dan balas sendiri.'],
  ['Pelanggan pilih masalah, bilangan unit dan masa. Anggaran keluar sendiri.','Menitis air, 2 unit\nShah Alam dan Klang\nKhamis, 17 Dis, 2 hingga 4 petang\nAnggaran RM240 hingga RM360','Anggaran dah dikira. Anda semak jadual dan sahkan.'],
  ['Pelanggan hanya nampak masa yang ada juruteknik kosong.','','Anda sahkan tempahan dan masukkan bil. Jadual dan senarai pelanggan yang perlu servis semula tersusun sendiri.'],
  ['Pelanggan bayar deposit untuk pegang slot, dan baki selepas kerja siap.','Deposit RM50 masuk\nMenitis air, 2 unit\nKhamis, 2 hingga 4 petang\nDibayar dengan FPX','Anda masukkan bil bila kerja siap. Deposit, resit dan baki direkod sendiri.']]},
 tuisyen:{url:'tuisyen/',nama:'Faham',jenis:'Pusat tuisyen',biz:1,p:[
  ['Ibu bapa tengok jadual dan yuran, lepas tu bertanya.','Salam, anak saya Darjah 6. Kelas Matematik dan Sains ada tempat lagi tak? Yuran berapa?','Anda jawab tempat kosong, kira yuran dan catat pendaftaran sendiri.'],
  ['Ibu bapa pilih kelas dalam jadual. Yuran terus dikira, kelas bertindih ditutup.','Danish, Darjah 6\nMatematik, Sabtu 10:45 pagi\nSains, Ahad 9 pagi\nYuran sebulan RM150','Yuran dah dikira. Anda semak tempat dan sahkan.'],
  ['Ibu bapa nampak kelas yang masih ada tempat. Kelas penuh tertutup sendiri.','','Anda sahkan pendaftaran dan tanda siapa dah bayar. Senarai kelas, kehadiran dan yuran tertunggak tersusun sendiri.'],
  ['Ibu bapa bayar yuran online setiap bulan, dan simpan resit sendiri.','Yuran RM180 masuk\nDanish, Darjah 6\nMatematik dan Sains\nDibayar dengan FPX','Anda keluarkan yuran sekali sebulan. Siapa dah bayar dan siapa belum direkod sendiri.']]},
};
(()=>{
const k=document.currentScript?.dataset.bisnes,B=PAKEJ_BISNES[k];if(!B)return;
const mod=document.documentElement.dataset.pakej||'pro',m=['starter','plus','pro','business'].indexOf(mod),e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),pergi=i=>i===3&&!B.biz?['../butik/business.html','Tengok contoh pada Sembilan']:[PAKEJ_FAIL[i]||'./','Cuba versi '+PAKEJ_NAMA[i]];
/* dialog mesej: menunjukkan apa yang akan dihantar, tanpa menghantar apa-apa */
let d;const hantar=t=>{if(!d){d=document.createElement('dialog');d.className='pkd';d.setAttribute('aria-labelledby','pkdt');d.innerHTML='<h2 id="pkdt">Mesej ini yang pemilik terima</h2><p>Dalam website sebenar, WhatsApp pelanggan terbuka dengan mesej ini. Ini laman contoh, jadi tiada apa-apa dihantar.</p><div class="bb"></div><div class="pkk"><button type="button" class="bt">Tutup</button><a class="bt g" href="#pakej">Tengok beza pakej</a></div>';document.body.append(d);d.onclick=x=>{if(x.target===d||x.target.closest('.bt'))d.close()}}d.querySelector('.bb').textContent=t;d.showModal()};
window.PAKEJ={mod,INT:mod==='plus',BIZ:mod==='business',hantar};
document.addEventListener('DOMContentLoaded',()=>{
 document.getElementById('kepala').insertAdjacentHTML('beforebegin',`<p class="atas">Contoh pakej ${PAKEJ_NAMA[m]}. <a href="#pakej">Tengok beza pakej</a></p>`);
 document.querySelector('body>footer').insertAdjacentHTML('beforebegin',`<section class="pkj" id="pakej" aria-labelledby="pkt"><div class="pki"><h2 id="pkt">Nak website macam ini untuk bisnes anda?</h2><p class="pi">${B.biz?`Website ${e(B.jenis.toLowerCase())} ini kami bina dalam empat pakej.`:'Kami ada empat pakej.'} Yang berbeza ialah berapa banyak kerja yang website buat untuk anda.</p><div class="pg">${B.p.map(([a,b,c],i)=>`<article${i===m?' class="ini"':''}><div class="pn1"><h3>${PAKEJ_NAMA[i]}</h3><b>${PAKEJ_RM(i)}</b></div><p class="pb">${e(a)}</p><h4>Yang anda terima</h4><div class="tf">${b?`<p class="bb">${e(b)}</p>`:`<img src="../g/masuk-${k}.webp" width="740" height="640" loading="lazy" alt="Sistem pengurusan ${e(B.nama)}">`}</div><h4>Kerja anda</h4><p class="kj">${e(c)}</p>${i===m?`<p class="sn">Anda sedang tengok versi ini</p>${i>1?`<a class="bt" href="urus.html${i===3?'?p=business':''}">Buka sistem pengurusan</a>`:''}`:`<a class="bt" href="${pergi(i)[0]}">${pergi(i)[1]}</a>`}</article>`).join('')}</div><a class="bt u" href="../website/#tempah">Tanya SR Creative.ai</a></div></section>`);
 if(location.hash==='#pakej')document.getElementById('pakej').scrollIntoView();
 /* versi Starter: butang dan borang WhatsApp */
 document.addEventListener('click',x=>{const w=x.target.closest('[data-wa]');if(w)hantar(w.dataset.wa)});
 document.querySelectorAll('form[data-fa]').forEach(f=>f.addEventListener('submit',x=>{x.preventDefault();const L=[...f.querySelectorAll('input,textarea,select')],r=f.querySelector('.ralat'),n=L.find(i=>i.required&&!i.value.trim());r.hidden=!n;if(n){r.textContent=n.dataset.r;return n.focus()}hantar(`Salam ${B.nama}, saya ${L[0].value.trim()}.\n\n${L.slice(1).filter(i=>i.value.trim()).map(i=>`${i.dataset.n}: ${i.value.trim()}`).join('\n')}\n\n${f.dataset.fa}`)}))});
})();
