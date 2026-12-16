{
const $=i=>document.getElementById(i),pasang=(e,id,s)=>{e.srcset=[700,1200,2000].map(w=>`${px(id,w)} ${w}w`).join(', ');e.sizes=s;e.src=px(id,1200)};
pasang($('h1g'),37764947,'(max-width:900px) 150vw, 100vw');document.querySelectorAll('img[data-g]').forEach(e=>pasang(e,e.dataset.g,'(max-width:900px) 100vw, 45vw'));
let sv='',b=null,t=DB.hari(0),a=null,siap=null,ralat='',isi={n:'',tel:''},buka='sv';
const S=()=>DB.muat().set,m=()=>sv?DB.sv(sv).m:30,seterus=()=>!sv?'sv':b===null?'br':a===null?'ms':'';
/* ---------- papan: kerusi kosong paling awal ---------- */
function papan(){if(window.PAKEJ?.INT){$('pp').innerHTML=S().barber.map(x=>`<button data-b="${x.id}"><span class="no">${x.no}</span><span><b>${esc(x.n)}</b><small>${esc(x.k)}</small></span><span class="ms"><small>Cuti ${HR[x.cuti]}</small></span></button>`).join('');return}$('pp').innerHTML=S().barber.map(x=>({x,w:DB.awal(x.id)})).sort((p,q)=>(p.w?p.w.t+String(p.w.a).padStart(4,0):'z')<(q.w?q.w.t+String(q.w.a).padStart(4,0):'z')?-1:1).map(({x,w})=>{return`<button data-b="${x.id}" ${w?`data-t="${w.t}" data-a="${w.a}"`:'disabled'}><span class="no">${x.no}</span><span><b>${esc(x.n)}</b><small>${esc(x.k)}</small></span><span class="ms">${w?`<b>${jam(w.a)}</b><small>${bila(w.t)}</small>`:'<small>Penuh</small>'}</span></button>`}).join('')}
$('pp').onclick=e=>{const x=e.target.closest('button');if(!x)return;siap=null;ralat='';b=x.dataset.b;sv='potong';if(x.dataset.t){t=x.dataset.t;a=+x.dataset.a;buka=''}else{a=null;ikutHari();buka='ms'}lukis();$('tempah').scrollIntoView()};
/* ---------- pilihan ---------- */
function semak(){if(a!==null&&!DB.slot(b||'',t,m()).some(x=>x.a===a))a=null}
function lukis(){semak();const s=S();
 $('sv').innerHTML=s.servis.map(x=>`<button data-v="${x.id}" aria-pressed="${x.id===sv}"><span><b>${esc(x.n)}</b><small>${x.m} minit${x.k?`. ${esc(x.k)}`:''}</small></span><span class="rm">${rm(x.rm)}</span></button>`).join('');
 $('br').innerHTML=[{id:'',n:'Siapa-siapa',k:'Paling cepat dapat'},...s.barber].map(x=>`<button data-v="${x.id}" aria-pressed="${x.id===b}"><span><b>${esc(x.n)}</b><small>${esc(x.k)}</small></span></button>`).join('');
 $('hr').innerHTML=Array.from({length:7},(_,i)=>{const d=DB.hari(i),ada=DB.slot(b||'',d,m()).length,w=DB.tk(d);return`<button data-v="${d}" aria-pressed="${d===t}" ${ada?'':'disabled'} aria-label="${tarikh(d,1)}${ada?'':', tiada masa kosong'}"><small>${HR[w.getDay()].slice(0,3)}</small><b>${w.getDate()}</b></button>`}).join('');
 const L=DB.slot(b||'',t,m()),K=[['Pagi',0,720],['Tengah hari dan petang',720,1140],['Malam',1140,1440]];
 $('ms').innerHTML=L.length?K.map(([n,x,z])=>{const q=L.filter(i=>i.a>=x&&i.a<z);return q.length?`<p class="wk">${n}</p><div class="ms2">${q.map(i=>`<button data-v="${i.a}" aria-pressed="${i.a===a}" aria-label="${jam(i.a)}">${jam(i.a,0)}</button>`).join('')}</div>`:''}).join(''):`<p class="ket">${DB.slot(b||'',t,30).length?'Servis ini perlu masa lebih panjang. Cuba hari lain.':'Tiada masa kosong pada hari ini. Pilih hari lain.'}</p>`;
 const N={sv:sv?`${esc(DB.sv(sv).n)}, ${rm(DB.sv(sv).rm)}`:'',br:b===null?'':b?esc(DB.br(b).n):'Siapa-siapa',ms:a===null?'':`${bila(t)}, ${jam(a)}`};
 for(const k of['sv','br','ms']){const e=$('l-'+k),q=e.firstElementChild,sedia=!!N[k]||k===seterus();q.querySelector('span').innerHTML=N[k];q.querySelector('em').hidden=!N[k]||buka===k;q.disabled=!sedia;q.setAttribute('aria-expanded',buka===k);e.lastElementChild.hidden=buka!==k}
 ringkas()}
$('lgk').addEventListener('click',e=>{const k=e.target.closest('.kl')?.dataset.l;if(k){buka=buka===k&&seterus()!==k?'':k;lukis()}});
const maju=()=>{buka=seterus();lukis();const e=buka?$('l-'+buka):$('ringkas'),y=e.getBoundingClientRect().top;(buka?e.firstElementChild:$('ringkas').querySelector('input'))?.focus({preventScroll:true});if(y<76||y>innerHeight*.45)scrollTo({top:scrollY+y-84})};
const pasangKlik=(i,f)=>$(i).onclick=e=>{const x=e.target.closest('button[data-v]');if(!x)return;siap=null;ralat='';f(x.dataset.v);if(i==='hr'){lukis();$(i).querySelector(`[data-v="${x.dataset.v}"]`)?.focus({preventScroll:true})}else maju()};
const ikutHari=()=>{if(!DB.slot(b||'',t,m()).length){const w=DB.awal(b||'',m());if(w)t=w.t}};
pasangKlik('sv',v=>{sv=v;ikutHari()});pasangKlik('br',v=>{b=v;ikutHari()});pasangKlik('hr',v=>t=v);pasangKlik('ms',v=>a=+v);
/* ---------- ringkasan ---------- */
function ringkas(){const R=$('ringkas'),s=sv?DB.sv(sv):{n:'Belum dipilih',rm:0};R.classList.toggle('belum',!siap&&a===null);$('grid').classList.toggle('siap',!!siap);$('tt').textContent=siap?'Tempahan diterima':'Tempah kerusi';
 if(siap&&window.PAKEJ?.BIZ){R.innerHTML=`<div id="siap" tabindex="-1">${NIAGA.siap(siap.id)}<button class="btn g" data-semula>Buat tempahan lain</button></div>`;return}
 if(siap){const x=DB.br(siap.b);R.innerHTML=`<div id="siap" tabindex="-1"><h3>Kerusi ${x.no} untuk ${esc(siap.n)}</h3><p>${tarikh(siap.t,1)}, ${jam(siap.a)} dengan ${esc(x.n)}. Nombor tempahan ${siap.no}.</p><p>Ini laman contoh. Tempahan tadi sudah masuk ke pengurusan, seperti yang pemilik akan nampak.</p><a class="btn k" href="urus.html?t=${siap.t}">Lihat di pengurusan</a><button class="btn g" data-semula>Buat tempahan lain</button></div>`;return}
 R.innerHTML=`<h3>Tempahan anda</h3><div style="margin-top:10px"><div class="brs"><span>Servis</span><b>${esc(s.n)}</b></div><div class="brs"><span>Barber</span><b>${b===null?'Belum dipilih':b?esc(DB.br(b).n):'Siapa-siapa'}</b></div><div class="brs"><span>Masa</span><b>${a===null?'Belum dipilih':`${tarikh(t,1)}<br>${jam(a)}`}</b></div><div class="brs j"><span>${window.PAKEJ?.BIZ?'Jumlah':'Bayar di kedai'}</span><b>${sv?rm(s.rm):'RM0'}</b></div></div>
 ${a===null?'<button class="btn" disabled>Pilih masa dahulu</button>':`<form novalidate><label>Nama<input name="n" autocomplete="name" value="${esc(isi.n)}"></label><label>Nombor telefon<input name="tel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(isi.tel)}"></label>${ralat?`<p class="ralat" role="alert">${ralat}</p>`:''}<button class="btn">${window.PAKEJ?.INT?'Hantar di WhatsApp':window.PAKEJ?.BIZ?'Semak dan bayar':`Tempah ${jam(a)}`}</button></form>`}`}
$('ringkas').oninput=e=>{if(e.target.name)isi[e.target.name]=e.target.value};
$('ringkas').onclick=e=>{if(e.target.closest('[data-semula]')){siap=null;a=null;sv='';b=null;buka='sv';lukis();$('tempah').scrollIntoView()}};
$('ringkas').onsubmit=e=>{e.preventDefault();const n=isi.tel.replace(/\D/g,''),x=DB.slot(b||'',t,m()).find(i=>i.a===a);ralat=!isi.n.trim()?'Tulis nama anda dulu.':n.length<9||n.length>13?'Semak nombor telefon, nampak tak lengkap.':!x?'Masa ini baru sahaja diambil. Pilih masa lain.':'';
 if(ralat){if(!x){a=null;buka='ms';lukis();return $('l-ms').scrollIntoView()}ringkas();$('ringkas').querySelector(isi.n.trim()?'[name=tel]':'[name=n]')?.focus();return}
 if(window.PAKEJ?.INT){const s=DB.sv(sv);return PAKEJ.hantar(`Salam Kerusi Tiga, saya nak tempah.\n\n${s.n}, ${rm(s.rm)}\nBarber: ${b?DB.br(b).n:'siapa-siapa'}\n${tarikh(t,1)}, ${jam(a)}\n\n${isi.n.trim()}\n${isi.tel.trim()}`)}
 const p=x.siapa.sort((i,j)=>DB.ramai(i,t)-DB.ramai(j,t))[0],s=DB.sv(sv),o={id:DB.id(),no:DB.no(),b:p,t,a,m:s.m,sv,rm:s.rm,n:isi.n.trim(),tel:isi.tel.trim(),s:'sah',cara:''},masuk=()=>{siap=o;a=null;DB.muat().tempah.push(o);if(window.PAKEJ?.BIZ)NIAGA.simpanSaya(o.id);DB.simpan();$('siap').focus({preventScroll:true});$('tempah').scrollIntoView()};
 if(window.PAKEJ?.BIZ)NIAGA.bayar({jumlah:s.rm,untuk:`${s.n} dengan ${DB.br(p).n}, ${tarikh(t)}, ${jam(o.a)}`},r=>{Object.assign(o,{rm:r.jumlah,ol:r.ol,cara:r.ol.c});masuk()});else masuk()};
const teks=()=>{const s=S();$('wb').textContent=`${jam(s.buka)} hingga ${jam(s.tutup)}, setiap hari.`;$('wj').textContent=`Rehat ${jam(s.jumaat[0])} hingga ${jam(s.jumaat[1])}.`};
DB.ubah(()=>{papan();lukis();teks()});papan();lukis();teks();setInterval(()=>{if(!document.hidden){papan();if(!siap&&!$('ringkas').contains(document.activeElement))lukis()}},60000);
}
