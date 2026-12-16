{
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)],kurang=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pasang=(e,id,s)=>{e.srcset=[700,1200,1900].map(w=>`${px(id,w)} ${w}w`).join(', ');e.sizes=s;e.src=px(id,1200)};
/* ---------- satu hari ---------- */
$$('img[data-g]').forEach(e=>pasang(e,e.dataset.g,e.closest('.lp')?'(max-width:900px) 160vh, 110vw':'(max-width:900px) 100vw, 50vw'));
const lp=$$('#pentas .lp'),bb=$$('#babak>div'),MS=[400,765,1145,1280],KT=['Kabus belum naik','Matahari tegak','Nak masuk Maghrib','Lampu dah pasang'],jt=$('jam').firstElementChild,js=$('jam').lastElementChild;let dah=0,mj=MS[0],rj;
const tulis=m=>{mj=m;const r=Math.round(m/5)*5;jt.textContent=String(r/60|0).padStart(2,'0')+':'+String(r%60).padStart(2,'0')};
const tukarBabak=k=>{dah=k;lp.forEach((x,i)=>x.classList.toggle('on',i<=k));bb.forEach((x,i)=>x.classList.toggle('on',i===k));js.textContent=KT[k];cancelAnimationFrame(rj);const a=mj,b=MS[k],m=performance.now();if(kurang)return tulis(b);const f=n=>{const p=Math.min(1,(n-m)/800);tulis(a+(b-a)*(1-(1-p)**3));if(p<1)rj=requestAnimationFrame(f)};rj=requestAnimationFrame(f)};
const gulung=()=>{const h=$('hari'),L=h.offsetHeight-innerHeight,y=scrollY-h.offsetTop,k=Math.min(3,Math.max(0,Math.floor(y/L*4)));if(k!==dah)tukarBabak(k);$('kepala').classList.toggle('p',y>L)};
addEventListener('scroll',gulung,{passive:true});addEventListener('resize',gulung);gulung();
const main=()=>{if(kurang||navigator.connection?.saveData)return;const v=document.createElement('video'),kecil=matchMedia('(max-width:900px)').matches,u='https://videos.pexels.com/video-files/4280450/4280450-';Object.assign(v,{muted:true,defaultMuted:true,loop:true,playsInline:true,preload:'auto',src:u+(kecil?'sd_960_540':'hd_1920_1080')+'_30fps.mp4'});v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');
 v.addEventListener('playing',()=>v.classList.add('hidup'),{once:true});v.onerror=()=>v.remove();$('pagi').after(v);let n=true;const j=()=>n&&scrollY<innerHeight*1.5?v.paused&&v.play().catch(()=>{}):v.pause();new IntersectionObserver(e=>{n=e[0].isIntersecting;j()}).observe($('pentas'));addEventListener('scroll',j,{passive:true})};
document.readyState==='complete'?main():addEventListener('load',main);
/* ---------- rumah ---------- */
let r='ibu',ru=0;
$('dua').innerHTML=Object.entries(RUMAH).map(([k,x])=>`<button role="tab" data-r="${k}">${x.nama}</button>`).join('');
function rumah(){const x=RUMAH[r],s=x.ruang[ru];$$('#dua button').forEach(b=>b.setAttribute('aria-selected',b.dataset.r===r));
 const im=new Image;im.alt=`${s.n}, ${x.nama}`;im.style.objectPosition=s.f;pasang(im,s.g,'(max-width:900px) 130vw, 64vw');const g=$('gmb');g.append(im);const b=()=>{while(g.children.length>1&&g.lastChild===im)g.firstChild.remove()};im.decode?im.decode().then(b,b):im.onload=b;
 $('ruang').innerHTML=x.ruang.map((q,i)=>`<button data-i="${i}" aria-pressed="${i===ru}">${q.n}</button>`).join('');$('cerita').innerHTML=`<b>${s.n}</b>${s.t}`;
 $('fakta').textContent=`${x.fakta} Dari ${rm(DB.muat().harga[r].biasa)} semalam.`;$('pilihini').textContent=window.PAKEJ?.INT?`Pilih malam di ${x.nama}`:`Tengok malam kosong ${x.nama}`}
$('dua').onclick=e=>{const b=e.target.closest('button');if(b){r=b.dataset.r;ru=0;rumah();tukar()}};
$('ruang').onclick=e=>{const b=e.target.closest('button');if(b){ru=+b.dataset.i;rumah();$$('#ruang button')[ru].focus({preventScroll:true})}};
let sx=null;$('gmb').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});$('gmb').addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx,n=RUMAH[r].ruang.length;sx=null;if(Math.abs(d)>45){ru=(ru+(d<0?1:n-1))%n;rumah()}});
$('pilihini').onclick=()=>$('kalendar').scrollIntoView();
/* ---------- kalendar ---------- */
const kini=DB.hari(0);let th=+kini.slice(0,4),bl=+kini.slice(5,7)-1,a=null,z=null,org=2,sar=true,siap=null,isi={nama:'',tel:''},ralat='';const asal=th*12+bl;
$('pr').innerHTML=Object.entries(RUMAH).map(([k,x])=>`<button data-r="${k}">${x.nama}</button>`).join('');
$('pr').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.r!==r){r=b.dataset.r;ru=0;rumah();tukar()}};
const tukar=()=>{a=z=siap=null;ralat='';org=Math.min(org,RUMAH[r].maks);lukis()};
function kal(){$$('#pr button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===r));$('bl').textContent=`${BLN[bl]} ${th}`;$('bk').disabled=th*12+bl<=asal;$('bd').disabled=th*12+bl>=asal+11;
 $('ptk').innerHTML=petak(th,bl,(t,n)=>{const lalu=t<kini,p=DB.kena(r,t),x=a&&t>=a&&t<z,h=DB.malam(r,t);return`<button class="petak${lalu?' l':p?' p':''}${x?' x':''}" data-t="${t}" ${lalu||p?'disabled':''} aria-pressed="${!!x}" aria-label="${tarikh(t,1)}, ${lalu?'sudah lepas':p?'sudah ditempah':rm(h)}"><b>${n}</b>${lalu||p?'':`<small>${h}</small>`}</button>`})}
$('ptk').onclick=e=>{const t=e.target.closest('.petak')?.dataset.t;if(!t)return;siap=null;ralat='';const besok=DB.hari(1,t);
 if(!a||t<a||DB.beza(a,z)>1||(DB.beza(a,z)===1&&t===a)){if(a===t&&DB.beza(a,z)===1)a=z=null;else{a=t;z=besok}}
 else if(DB.bertindih(r,a,besok)){a=t;z=besok;ralat='Ada malam yang sudah ditempah di tengah. Pilihan dimulakan semula dari sini.'}else z=besok;
 lukis();document.querySelector(`.petak[data-t="${t}"]`)?.focus({preventScroll:true})};
const gerak=n=>{const m=th*12+bl+n;th=m/12|0;bl=m%12;kal()};$('bk').onclick=()=>gerak(-1);$('bd').onclick=()=>gerak(1);
function panel(){const K=$('kira'),h=DB.muat().harga;
 if(siap&&window.PAKEJ?.BIZ){K.innerHTML=`<div id="siap" tabindex="-1">${NIAGA.siap(siap.id)}<button class="btn g" data-k="semula">Buat tempahan lain</button></div>`;return}
 if(siap){K.innerHTML=`<div id="siap" tabindex="-1"><h3>Tempahan ${siap.no} diterima</h3><p>${esc(siap.nama)}, ${RUMAH[siap.r].nama} untuk anda dari ${tarikh(siap.a,1)} hingga ${tarikh(siap.z,1)}.</p><p>Ini laman contoh, jadi tiada bayaran diambil. Tempahan tadi sudah masuk ke pengurusan, seperti yang pemilik akan nampak.</p><a class="btn k" href="urus.html">Lihat di pengurusan</a><button class="btn g" data-k="semula">Buat tempahan lain</button></div>`;return}
 if(!a){K.innerHTML=`<h3>${RUMAH[r].nama}</h3><p class="kosong">Belum ada malam dipilih. Jumlah akan terus dikira di sini.</p><div id="pecah">${['biasa','hujung','cuti'].map(j=>`<div class="brs"><span>${{biasa:'Malam biasa',hujung:'Malam hujung minggu',cuti:'Musim cuti'}[j]}</span><b>${rm(h[r][j])}</b></div>`).join('')}</div>${ralat?`<p class="ralat" role="alert">${ralat}</p>`:''}`;return}
 const k=DB.kira(r,a,z,org,sar);
 K.innerHTML=`<h3>${RUMAH[r].nama}, ${k.malam} malam</h3><div class="tkh"><div><span>Masuk, 3 petang</span><b>${tarikh(a,1)}</b></div><div><span>Keluar, 12 tengah hari</span><b>${tarikh(z,1)}</b></div></div>
 <div class="brs"><span>Tetamu<small>Sehingga ${RUMAH[r].maks} orang</small></span><div class="lgk"><button data-k="-" aria-label="Kurang tetamu" ${org<2?'disabled':''}>−</button><output>${org}</output><button data-k="+" aria-label="Tambah tetamu" ${org>=RUMAH[r].maks?'disabled':''}>+</button></div></div>
 <div class="brs"><span id="ls">Sarapan<small>${rm(h.sarapan)} seorang setiap pagi</small></span><button class="suis" role="switch" aria-checked="${sar}" aria-labelledby="ls" data-k="sar"></button></div>
 <div id="pecah">${k.j.map(x=>`<div class="brs"><span>${x.n} ${NJ[x.j]}</span><span>${rm(x.rm)}</span></div>`).join('')}${k.sarapan?`<div class="brs"><span>Sarapan ${org} orang</span><span>${rm(k.sarapan)}</span></div>`:''}<div class="brs jum"><span>Jumlah</span><b>${rm(k.jumlah)}</b></div><div class="brs"><span>Deposit untuk simpan tarikh</span><span>${rm(k.deposit)}</span></div></div>
 <form novalidate><label>Nama<input name="nama" autocomplete="name" value="${esc(isi.nama)}"></label><label>Nombor telefon<input name="tel" type="tel" autocomplete="tel" inputmode="tel" value="${esc(isi.tel)}"></label>${ralat?`<p class="ralat" role="alert">${ralat}</p>`:''}<button class="btn k">${window.PAKEJ?.INT?'Hantar di WhatsApp':window.PAKEJ?.BIZ?'Semak dan bayar':`Tempah ${k.malam} malam`}</button></form>`}
$('kira').oninput=e=>{if(e.target.name)isi[e.target.name]=e.target.value};
$('kira').onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;if(k==='+')org++;if(k==='-')org--;if(k==='sar')sar=!sar;if(k==='semula')return tukar();panel();bar();(document.querySelector(`#kira [data-k="${k}"]:not(:disabled)`)||document.querySelector('#kira .lgk button:not(:disabled)'))?.focus({preventScroll:true})};
$('kira').onsubmit=e=>{e.preventDefault();const t=isi.tel.replace(/\D/g,'');ralat=!isi.nama.trim()?'Tulis nama anda dulu.':t.length<9||t.length>13?'Semak nombor telefon, nampak tak lengkap.':DB.bertindih(r,a,z)?'Tarikh ini baru sahaja ditempah. Pilih malam lain.':'';if(ralat){panel();$('kira').querySelector(isi.nama.trim()?'[name=tel]':'[name=nama]')?.focus();return}
 const k=DB.kira(r,a,z,org,sar);if(window.PAKEJ?.INT){panel();return PAKEJ.hantar(`Salam Baruh, saya nak tempah.\n\n${RUMAH[r].nama}, ${k.malam} malam\n${tarikh(a,1)} hingga ${tarikh(z,1)}\n${org} orang${sar?', dengan sarapan':''}\n\nJumlah ${rm(k.jumlah)}\nDeposit ${rm(k.deposit)}\n\n${isi.nama.trim()}\n${isi.tel.trim()}`)}const o={id:DB.id(),no:DB.no(),r,a,z,nama:isi.nama.trim(),tel:isi.tel.trim(),org,sarapan:sar,jumlah:k.jumlah,bayar:0,status:'baru',nota:''},masuk=()=>{siap=o;a=z=null;DB.muat().tempah.push(o);if(window.PAKEJ?.BIZ)NIAGA.simpanSaya(o.id);DB.simpan();lukis();$('siap').focus({preventScroll:true});$('kira').scrollIntoView({block:'center'})};
 if(window.PAKEJ?.BIZ)NIAGA.bayar({jumlah:k.jumlah,untuk:`${RUMAH[r].nama}, ${tarikh(a)} hingga ${tarikh(z)}`},x=>{Object.assign(o,{jumlah:x.jumlah,bayar:x.byr,ol:x.ol,status:'sah'});masuk()});else masuk()};
let dekat=false;function bar(){const b=$('bar');b.hidden=!a||!dekat;if(a){const k=DB.kira(r,a,z,org,sar);$('bt').innerHTML=`<b>${rm(k.jumlah)}</b><small>${k.malam} malam, ${org} tetamu</small>`}}
new IntersectionObserver(e=>{dekat=e[0].isIntersecting;bar()},{rootMargin:'0px 0px -30% 0px'}).observe($('ptk'));
function lukis(){kal();panel();bar()}
DB.ubah(()=>{rumah();if(a&&DB.bertindih(r,a,z))a=z=null;lukis();teks()});
const teks=()=>{const h=DB.muat().harga;$('hs').textContent=`${rm(h.sarapan)} seorang. Boleh ditambah semasa menempah.`;$('dp').textContent=`${h.deposit}% untuk simpan tarikh. Baki dibayar semasa masuk.`};
rumah();lukis();teks();
}
