{
const $=i=>document.getElementById(i),S=DB.S,{mod,INT,BIZ}=PAKEJ,AS=mod==='starter',STOK=mod==='pro'||BIZ;
let saiz='',beg=[],kini=null,pilih='',tud=false,z=0,kod='',F={n:'',tel:'',al:''},ralat='',siap=null;
const SAYA='sembilan-saya',saya=()=>{try{return JSON.parse(localStorage.getItem(SAYA))||[]}catch(e){return[]}},simpanSaya=i=>{try{localStorage.setItem(SAYA,JSON.stringify([i,...saya()].slice(0,9)))}catch(e){}};
const gbr=(p,w,x='')=>`<img src="${px(p.g,w)}" width="4" height="5" alt="${esc(`${p.n}, ${p.w.toLowerCase()}`)}" ${x}>`,ada=p=>SZ.some(s=>DB.baki(p.id,s)>0),muat=(p,s)=>DB.baki(p.id,s)-beg.filter(i=>i.p===p.id&&i.s===s).reduce((a,i)=>a+i.q,0);
const buka=d=>{if(!d.open){d.showModal();d.scrollTop=0}};
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-tt]'))d.close()}));
const tutup='<button class="tt" data-tt aria-label="Tutup"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>';
/* pembuka: barisan model */
/* l r = tepi badan model dalam gambar, supaya setiap satu dipotong di luar bajunya */
$('baris').innerHTML=[['kirana',.365,.665],['seroja',.385,.715],['puspa',.325,.63],['karang',.26,.71]].map(([i,l,r])=>{const p=DB.pr(i),a=l-.08,w=r-l+.16;return`<button data-p="${i}" style="--w:${(w*.8).toFixed(3)}">${gbr(p,1100,`style="width:${(100/w).toFixed(1)}%;left:${(-a/w*100).toFixed(1)}%"${i==='kirana'?' fetchpriority="high"':''}`)}<span>${esc(p.n)}</span></button>`}).join('');
/* koleksi */
function koleksi(){
 $('sb').innerHTML=AS?'':`<div class="sz" role="group" aria-label="Tapis ikut saiz">${SZ.map(s=>`<button data-sz="${s}" aria-pressed="${s===saiz}">${s}</button>`).join('')}</div><button class="pt" data-cari>Bantu saya cari saiz</button>`;
 $('kl').innerHTML=S().produk.map(p=>{const h=STOK&&(saiz?DB.baki(p.id,saiz)<1:!ada(p)),b=STOK&&saiz?DB.baki(p.id,saiz):0;return`<button class="pr${h?' hb':''}" data-p="${p.id}"><span class="gb">${gbr(p,900,'loading="lazy"')}<i style="${kain(p,1100)}" aria-hidden="true"></i></span><span class="tx"><b>${esc(p.n)}</b><em>${rm(p.rm)}</em></span><small>${h?(saiz?`Saiz ${saiz} dah habis`:'Dah habis'):b&&b<3?`Tinggal ${b} untuk saiz ${saiz}`:esc(p.w)}</small></button>`}).join('')}
/* satu baju */
function baju(){const p=DB.pr(kini),T=pilih?muat(p,pilih):0;
 $('pd').innerHTML=`${tutup}<div class="pg1"><div class="gd">${gbr(p,1400)}</div><div class="kn" style="${kain(p,1700,.22)}" role="img" aria-label="Kain ${esc(p.n)} dari dekat"></div></div><div class="pt1"><h2 id="pdt">${esc(p.n)}</h2><p class="hg">${rm(p.rm)}</p><p>${esc(p.k)}</p><p class="kc">${esc(p.w)}. Tudung dalam gambar dijual berasingan.</p>
 ${AS?`<p class="kc">Saiz ${SZ[0]} hingga ${SZ[5]}. Tanya kami saiz yang masih ada.</p><button class="btn" data-wa="Salam Sembilan, saya berminat dengan baju ${esc(p.n)} (${rm(p.rm)}). Saiz apa yang masih ada?">Tanya di WhatsApp</button>`:
 `<div class="ss"><b>Pilih saiz</b><button class="pt" data-cari>Bantu saya cari saiz</button></div><div class="sz">${SZ.map(s=>{const b=DB.baki(p.id,s);return`<button data-s="${s}" aria-pressed="${s===pilih}" ${b<1?'disabled':''}>${s}${b<1?'<span class="baca"> habis</span>':''}</button>`}).join('')}</div><p class="kc" id="bk">${!pilih?'Saiz yang bergaris sudah habis.'.repeat(STOK?1:0):STOK?(T<1?'Semua yang tinggal sudah ada dalam beg anda.':T<3?`Tinggal ${T} helai saiz ${pilih}.`:`Saiz ${pilih} masih ada.`):`Dada sampai ${UKUR[pilih][0]} cm, pinggul sampai ${UKUR[pilih][1]} cm.`}</p>
 <label class="td"><input type="checkbox" id="tc" ${tud?'checked':''}><span>Tambah tudung yang dipakai model<b>${rm(S().tudung)}</b></span></label><button class="btn" data-beg ${pilih&&T<1?'disabled':''}>${pilih?`Masukkan ke beg, ${rm(p.rm+(tud?S().tudung:0))}`:'Pilih saiz dahulu'}</button>`}</div>`;buka($('pd'))}
/* pembantu saiz */
const U={a:'',b:'',l:0};
function cari(){const a=+U.a,b=+U.b,ok=a>=60&&a<=160&&b>=60&&b<=170,s=ok?DB.saiz(a,b,U.l):0;
 $('sh').innerHTML=!ok?'<p>Isi dua ukuran, saiz anda keluar di sini.</p>':s?`<p>Saiz anda</p><b>${s}</b><p>Muat dada sampai ${UKUR[s][0]} cm dan pinggul sampai ${UKUR[s][1]} cm.</p><button class="btn" data-guna="${s}">Guna saiz ${s}</button>`:'<p>Ukuran anda lebih besar daripada XXL. Hantar ukuran itu kepada kami, dan kami beritahu baju yang boleh dilaras.</p>'}
if(!AS){$('sd').addEventListener('input',e=>{const n=e.target.name;U[n]=n==='l'?+e.target.value:e.target.value;cari()});cari()}
/* beg */
const bil=()=>beg.reduce((a,i)=>a+i.q,0);
function kepala(){const b=$('bb');if(b)b.innerHTML=`Beg${bil()?` <i>${bil()}</i>`:''}`}
const LANGKAH=['Diterima','Dibungkus','Dihantar','Selesai'],NL={baru:0,bungkus:1,hantar:2,selesai:3};
const butir=p=>p.item.map(i=>`<div class="rs"><span>${esc(DB.pr(i.p).n)}, saiz ${i.s}${i.td?', dengan tudung':''}${i.q>1?`, ${i.q} helai`:''}</span><b>${rm((DB.pr(i.p).rm+(i.td?S().tudung:0))*i.q)}</b></div>`).join('')+(p.dis?`<div class="rs"><span>Diskaun ${esc(p.kod)}</span><b>${rm(-p.dis)}</b></div>`:'')+`<div class="rs"><span>${esc(S().hantar[p.z].n)}</span><b>${p.h?rm(p.h):'Percuma'}</b></div><div class="rs jm"><span>Jumlah</span><b>${rm(p.rm)}</b></div>`;
function lukisBeg(fokus){const s=S(),k=DB.kira(beg,z,BIZ?kod:''),kur=s.percuma-(k.brg-k.dis);
 if(siap){const p=siap;$('bg').innerHTML=`${tutup}<div class="bi" tabindex="-1" id="sp">${BIZ?`<h2 id="bgt">Bayaran diterima</h2><p>Resit ini dihantar ke WhatsApp dan e-mel anda dalam website sebenar.</p><div class="resit"><div class="rs"><span>Resit</span><b>No. ${p.no}</b></div><div class="rs"><span>Tarikh</span><b>${tarikh(p.t)}</b></div><div class="rs"><span>Dibayar dengan</span><b>${esc(p.c)}</b></div>${butir(p)}</div><div class="kk"><button class="btn" data-ak>Jejak pesanan</button><button class="btn g" data-ck>Cetak resit</button></div>`:`<h2 id="bgt">Pesanan diterima</h2><p>No. ${p.no}. Baju itu sudah disimpan untuk anda. Kami hantar butiran bayaran ke WhatsApp.</p><div class="resit">${butir(p)}</div><div class="kk"><button class="btn" data-tt>Tutup</button></div>`}<p class="kc">Ini pesanan contoh. <a href="urus.html${BIZ?'?p=business':''}">Tengok apa yang pemilik nampak</a></p></div>`;buka($('bg'));$('sp').focus();return}
 $('bg').innerHTML=`${tutup}<div class="bi"><h2 id="bgt">Beg anda</h2>${!beg.length?'<p>Belum ada apa-apa di sini.</p><div class="kk"><button class="btn" data-tt>Tengok koleksi</button></div>':`
 ${beg.map((i,x)=>{const p=DB.pr(i.p);return`<div class="it">${gbr(p,240)}<div><b>${esc(p.n)}, saiz ${i.s}</b>${i.td?`<small>Dengan tudung</small>`:''}<div class="qt"><button data-q="${x},-1" aria-label="Kurangkan ${esc(p.n)}">&minus;</button><span>${i.q}</span><button data-q="${x},1" aria-label="Tambah ${esc(p.n)}" ${muat(p,i.s)<1?'disabled':''}>+</button></div></div><b>${rm((p.rm+(i.td?s.tudung:0))*i.q)}</b></div>`}).join('')}
 <form id="fb" novalidate><fieldset><legend>Hantar ke mana?</legend><div class="zn">${s.hantar.map((h,i)=>`<label><input type="radio" name="z" value="${i}" ${i===z?'checked':''}><span><b>${esc(h.n)}</b><small>${esc(h.k)}</small></span><em>${h.rm?(k.h||i!==z)&&k.brg-k.dis<s.percuma?rm(h.rm):'Percuma':'Percuma'}</em></label>`).join('')}</div></fieldset>
 ${kur>0&&z<2?`<p class="kc">Tambah ${rm(kur)} lagi untuk penghantaran percuma.</p>`:''}
 <label>Nama<input name="n" autocomplete="name" value="${esc(F.n)}"></label><label>Nombor telefon<input name="tel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(F.tel)}"></label>${z<2?`<label>Alamat penghantaran<textarea name="al" rows="2" autocomplete="street-address">${esc(F.al)}</textarea></label>`:''}
 ${BIZ?`<div class="pm"><label>Kod promo<input name="kod" value="${esc(kod)}" autocapitalize="characters"></label><button type="button" class="btn g" data-kod>Guna</button></div><p class="kc" role="status">${k.pr?`Kod ${k.pr.k} memberi diskaun ${k.pr.pct}%.`:kod?'Kod itu tak dijumpai. Semak ejaannya.':'Cuba RAYA10.'}</p>`:''}
 <div class="resit"><div class="rs"><span>Baju</span><b>${rm(k.brg)}</b></div>${k.dis?`<div class="rs"><span>Diskaun</span><b>${rm(-k.dis)}</b></div>`:''}<div class="rs"><span>Penghantaran</span><b>${k.h?rm(k.h):'Percuma'}</b></div><div class="rs jm"><span>Jumlah</span><b>${rm(k.rm)}</b></div></div>
 <p class="ralat" role="alert" ${ralat?'':'hidden'}>${esc(ralat)}</p><button class="btn pn">${BIZ?`Bayar ${rm(k.rm)}`:INT?'Hantar di WhatsApp':'Hantar pesanan'}</button><p class="kc">${BIZ?'Bayar dengan FPX, kad atau e-wallet.':INT?'Kami semak stok dan balas dengan cara bayaran.':'Belum perlu bayar. Baju disimpan untuk anda selama 24 jam.'}</p></form>`}</div>`;buka($('bg'));if(fokus)$('bg').querySelector(fokus)?.focus()}
const ambil=()=>{const f=$('fb');if(f)for(const k of['n','tel','al'])if(f.elements[k])F[k]=f.elements[k].value;if(f?.elements.kod)kod=f.elements.kod.value.trim().toUpperCase()};
$('bg').addEventListener('change',e=>{if(e.target.name==='z'){ambil();z=+e.target.value;ralat='';lukisBeg('[name=z]:checked')}});
$('bg').addEventListener('close',()=>{if(siap){siap=null;koleksi()}});
$('bg').addEventListener('submit',e=>{e.preventDefault();ambil();const t=F.tel.replace(/\D/g,''),X=[[!F.n.trim(),'Tulis nama anda dulu.','n'],[t.length<9||t.length>13,'Semak nombor telefon, nampak tak lengkap.','tel'],[z<2&&F.al.trim().length<8,'Tulis alamat penuh supaya bungkusan sampai.','al']].find(x=>x[0]);ralat=X?X[1]:'';if(X)return lukisBeg(`[name=${X[2]}]`);
 const k=DB.kira(beg,z,BIZ?kod:''),h=S().hantar[z],L=beg.map(i=>`${DB.pr(i.p).n}, saiz ${i.s}${i.td?', dengan tudung':''}${i.q>1?`, ${i.q} helai`:''}`).join('\n');
 if(INT)return PAKEJ.hantar(`Salam Sembilan, saya nak pesan.\n\n${L}\n\n${h.n}, ${k.h?rm(k.h):'percuma'}\nJumlah ${rm(k.rm)}\n\n${F.n.trim()}, ${F.tel.trim()}${z<2?`\n${F.al.trim()}`:''}`);
 const masuk=c=>{const hb=beg.find(i=>DB.baki(i.p,i.s)<i.q);if(hb){ralat=`${DB.pr(hb.p).n} saiz ${hb.s} baru sahaja habis. Buang atau tukar saiz.`;return lukisBeg()}const p={id:DB.id(),no:DB.no(),t:DB.hari(0),n:F.n.trim(),tel:F.tel.trim(),al:z<2?F.al.trim():'',z,item:beg,kod:k.pr?.k||'',dis:k.dis,h:k.h,rm:k.rm,byr:c?k.rm:0,c:c||'',s:'baru',kj:''};DB.muat().pesan.push(p);DB.ubahStok(p.item,-1);beg=[];siap=p;DB.simpan();if(BIZ)simpanSaya(p.id);kepala();lukisBeg()};
 if(BIZ)BAYAR.mula({kedai:'Sembilan',untuk:`${bil()} helai baju, ${h.n}`,jumlah:k.rm,jaya:masuk});else masuk('')});
/* akaun pelanggan (Business) */
function akaun(){const L=saya().map(i=>DB.muat().pesan.find(p=>p.id===i)).filter(Boolean);$('ak').innerHTML=`${tutup}<div class="bi"><h2 id="akt">Pesanan saya</h2>${L.map(p=>`<section class="ps"><div class="rs jm"><span>No. ${p.no}</span><b>${rm(p.rm)}</b></div>${p.s==='batal'?'<p>Pesanan ini dibatalkan.</p>':`<ol class="lk">${LANGKAH.map((l,i)=>`<li class="${i<=NL[p.s]?'s':''}"${i===NL[p.s]?' aria-current="step"':''}>${l}</li>`).join('')}</ol>${p.kj?`<p>Nombor jejak ${esc(p.kj)}</p>`:''}`}<div class="mn">${p.item.map(i=>gbr(DB.pr(i.p),200)).join('')}</div><button class="btn g" data-lagi="${p.id}">Beli semula</button></section>`).join('')||'<p>Belum ada pesanan. Cuba beli sehelai baju, kemudian kembali ke sini untuk menjejaknya.</p><div class="kk"><button class="btn" data-tt>Tengok koleksi</button></div>'}</div>`;buka($('ak'))}
/* tindakan */
document.addEventListener('click',e=>{const g=s=>e.target.closest(s);let b;
 if((b=g('[data-p]'))){kini=b.dataset.p;tud=false;pilih=saiz&&DB.baki(kini,saiz)>0?saiz:'';baju()}
 else if((b=g('[data-sz]'))){saiz=saiz===b.dataset.sz?'':b.dataset.sz;koleksi();$('sb').querySelector(`[data-sz=${b.dataset.sz}]`).focus()}
 else if((b=g('[data-s]'))){pilih=b.dataset.s;baju();$('pd').querySelector(`[data-s=${pilih}]`).focus()}
 else if(g('[data-cari]'))buka($('sd'));
 else if((b=g('[data-guna]'))){const s=b.dataset.guna;saiz=s;koleksi();$('sd').close();if($('pd').open){pilih=DB.baki(kini,s)>0?s:'';baju();if(!pilih)$('bk').textContent=`Saiz anda ${s}, tetapi ia sudah habis untuk ${DB.pr(kini).n}.`}else $('koleksi').scrollIntoView()}
 else if(g('[data-beg]')){if(!pilih)return $('pd').querySelector('[data-s]:not(:disabled)')?.focus();const x=beg.find(i=>i.p===kini&&i.s===pilih&&i.td===tud);x?x.q++:beg.push({p:kini,s:pilih,q:1,td:tud});$('pd').close();kepala();lukisBeg()}
 else if((b=g('[data-q]'))){ambil();const[x,n]=b.dataset.q.split(',').map(Number);beg[x].q+=n;if(beg[x].q<1)beg.splice(x,1);kepala();lukisBeg()}
 else if(g('[data-kod]')){ambil();lukisBeg('[name=kod]')}
 else if(g('[data-ck]'))print();else if(g('[data-bb]'))lukisBeg();else if(g('[data-ak]')){$('bg').close();akaun()}
 else if((b=g('[data-lagi]'))){const p=DB.muat().pesan.find(x=>x.id===b.dataset.lagi);beg=p.item.filter(i=>DB.baki(i.p,i.s)>=i.q).map(i=>({...i}));$('ak').close();kepala();lukisBeg()}});
$('pd').addEventListener('change',e=>{if(e.target.id==='tc'){tud=e.target.checked;baju();$('tc').focus()}});
const jd=$('jd');if(jd)jd.innerHTML=`<thead><tr><th scope="col">Saiz</th><th scope="col">Dada sampai</th><th scope="col">Pinggul sampai</th></tr></thead><tbody>${SZ.map(s=>`<tr><th scope="row">${s}</th><td>${UKUR[s][0]} cm</td><td>${UKUR[s][1]} cm</td></tr>`).join('')}</tbody>`;
DB.ubah(()=>{koleksi();if($('ak').open)akaun()});koleksi();kepala();
}
