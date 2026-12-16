{
const $=i=>document.getElementById(i),pasang=(e,id,s)=>{e.srcset=[700,1200,2000].map(w=>`${px(id,w)} ${w}w`).join(', ');e.sizes=s;e.src=px(id,1200)};
pasang($('h1g'),37764947,'(max-width:900px) 150vw, 100vw');document.querySelectorAll('img[data-g]').forEach(e=>pasang(e,e.dataset.g,'(max-width:900px) 100vw, 45vw'));
let sv='potong',b='',t=DB.hari(0),a=null,siap=null,ralat='',isi={n:'',tel:''},dekat=false;
const S=()=>DB.muat().set,m=()=>DB.sv(sv).m;
/* ---------- papan: kerusi kosong paling awal ---------- */
function papan(){$('pp').innerHTML=S().barber.map(x=>{const w=DB.awal(x.id);return`<button data-b="${x.id}" ${w?`data-t="${w.t}" data-a="${w.a}"`:'disabled'}><span class="no">${x.no}</span><span><b>${esc(x.n)}</b><small>${esc(x.k)}</small></span><span class="ms">${w?`<b>${jam(w.a)}</b><small>${bila(w.t)}</small>`:'<small>Penuh</small>'}</span></button>`}).join('')}
$('pp').onclick=e=>{const x=e.target.closest('button');if(!x)return;siap=null;ralat='';b=x.dataset.b;t=x.dataset.t;a=+x.dataset.a;sv='potong';lukis();$('tempah').scrollIntoView()};
/* ---------- pilihan ---------- */
function semak(){if(a!==null&&!DB.slot(b,t,m()).some(x=>x.a===a))a=null}
function lukis(){semak();const s=S();
 $('sv').innerHTML=s.servis.map(x=>`<button data-v="${x.id}" aria-pressed="${x.id===sv}"><span><b>${esc(x.n)}</b><small>${x.m} minit${x.k?`. ${esc(x.k)}`:''}</small></span><span class="rm">${rm(x.rm)}</span></button>`).join('');
 $('br').innerHTML=[{id:'',n:'Siapa-siapa',k:'Paling cepat dapat'},...s.barber].map(x=>`<button data-v="${x.id}" aria-pressed="${x.id===b}"><span><b>${esc(x.n)}</b><small>${esc(x.k)}</small></span></button>`).join('');
 $('hr').innerHTML=Array.from({length:7},(_,i)=>{const d=DB.hari(i),ada=DB.slot(b,d,m()).length,w=DB.tk(d);return`<button data-v="${d}" aria-pressed="${d===t}" ${ada?'':'disabled'} aria-label="${tarikh(d,1)}${ada?'':', tiada masa kosong'}"><small>${HR[w.getDay()].slice(0,3)}</small><b>${w.getDate()}</b></button>`}).join('');
 const L=DB.slot(b,t,m()),K=[['Pagi',0,720],['Tengah hari dan petang',720,1140],['Malam',1140,1440]];
 $('ms').innerHTML=L.length?K.map(([n,x,z])=>{const q=L.filter(i=>i.a>=x&&i.a<z);return q.length?`<p class="wk">${n}</p><div class="ms2">${q.map(i=>`<button data-v="${i.a}" aria-pressed="${i.a===a}" aria-label="${jam(i.a)}">${jam(i.a,0)}</button>`).join('')}</div>`:''}).join(''):`<p class="ket">${DB.slot(b,t,30).length?'Servis ini perlu masa lebih panjang. Cuba hari lain.':'Tiada masa kosong pada hari ini. Pilih hari lain.'}</p>`;
 ringkas();bar()}
const pasangKlik=(i,f)=>$(i).onclick=e=>{const x=e.target.closest('button[data-v]');if(!x)return;siap=null;ralat='';f(x.dataset.v);lukis();$(i).querySelector(`[data-v="${x.dataset.v}"]`)?.focus({preventScroll:true})};
const ikutHari=()=>{if(!DB.slot(b,t,m()).length){const w=DB.awal(b,m());if(w)t=w.t}};
pasangKlik('sv',v=>{sv=v;ikutHari()});pasangKlik('br',v=>{b=v;ikutHari()});pasangKlik('hr',v=>t=v);pasangKlik('ms',v=>a=+v);
/* ---------- ringkasan ---------- */
function ringkas(){const R=$('ringkas'),s=DB.sv(sv);
 if(siap){const x=DB.br(siap.b);R.innerHTML=`<div id="siap" tabindex="-1"><h3>Kerusi ${x.no} untuk ${esc(siap.n)}</h3><p>${tarikh(siap.t,1)}, ${jam(siap.a)} dengan ${esc(x.n)}. Nombor tempahan ${siap.no}.</p><p>Ini laman contoh. Tempahan tadi sudah masuk ke pengurusan, seperti yang pemilik akan nampak.</p><a class="btn k" href="urus.html?t=${siap.t}">Lihat di pengurusan</a><button class="btn g" data-semula>Buat tempahan lain</button></div>`;return}
 R.innerHTML=`<h3>Tempahan anda</h3><div style="margin-top:10px"><div class="brs"><span>Servis</span><b>${esc(s.n)}</b></div><div class="brs"><span>Barber</span><b>${b?esc(DB.br(b).n):'Siapa-siapa'}</b></div><div class="brs"><span>Masa</span><b>${a===null?'Belum dipilih':`${tarikh(t,1)}<br>${jam(a)}`}</b></div><div class="brs j"><span>Bayar di kedai</span><b>${rm(s.rm)}</b></div></div>
 ${a===null?'<button class="btn" disabled>Pilih masa dahulu</button>':`<form novalidate><label>Nama<input name="n" autocomplete="name" value="${esc(isi.n)}"></label><label>Nombor telefon<input name="tel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(isi.tel)}"></label>${ralat?`<p class="ralat" role="alert">${ralat}</p>`:''}<button class="btn">Tempah ${jam(a)}</button></form>`}`}
$('ringkas').oninput=e=>{if(e.target.name)isi[e.target.name]=e.target.value};
$('ringkas').onclick=e=>{if(e.target.closest('[data-semula]')){siap=null;a=null;ikutHari();lukis();$('tempah').scrollIntoView()}};
$('ringkas').onsubmit=e=>{e.preventDefault();const n=isi.tel.replace(/\D/g,''),x=DB.slot(b,t,m()).find(i=>i.a===a);ralat=!isi.n.trim()?'Tulis nama anda dulu.':n.length<9||n.length>13?'Semak nombor telefon, nampak tak lengkap.':!x?'Masa ini baru sahaja diambil. Pilih masa lain.':'';
 if(ralat){if(!x)a=null;ringkas();$('ringkas').querySelector(isi.n.trim()?'[name=tel]':'[name=n]')?.focus();return}
 const p=x.siapa.sort((i,j)=>DB.ramai(i,t)-DB.ramai(j,t))[0],s=DB.sv(sv);siap={id:DB.id(),no:DB.no(),b:p,t,a,m:s.m,sv,rm:s.rm,n:isi.n.trim(),tel:isi.tel.trim(),s:'sah',cara:''};a=null;DB.muat().tempah.push(siap);DB.simpan();$('siap').focus({preventScroll:true});$('ringkas').scrollIntoView({block:'center'})};
/* ---------- bar telefon ---------- */
function bar(){$('bar').hidden=a===null||!dekat;if(a!==null)$('bt').innerHTML=`<b>${bila(t)}, ${jam(a)}</b><small>${esc(DB.sv(sv).n)}, ${rm(DB.sv(sv).rm)}</small>`}
const nampak={};new IntersectionObserver(q=>{q.forEach(e=>nampak[e.target.id||'g']=e.isIntersecting);dekat=nampak.g&&!nampak.ringkas;bar()},{rootMargin:'-70px 0px -60px'}).observe($('ringkas'));
const io=new IntersectionObserver(q=>{nampak.g=q[0].isIntersecting;dekat=nampak.g&&!nampak.ringkas;bar()});io.observe($('grid').firstElementChild);
const teks=()=>{const s=S();$('wb').textContent=`${jam(s.buka)} hingga ${jam(s.tutup)}, setiap hari.`;$('wj').textContent=`Rehat ${jam(s.jumaat[0])} hingga ${jam(s.jumaat[1])}.`};
DB.ubah(()=>{papan();lukis();teks()});ikutHari();papan();lukis();teks();setInterval(()=>{if(!document.hidden){papan();if(!siap&&!$('ringkas').contains(document.activeElement))lukis()}},60000);
}
