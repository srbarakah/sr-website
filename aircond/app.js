{
const $=i=>document.getElementById(i),S=DB.S,{mod,INT,BIZ}=PAKEJ,AS=mod==='starter';
let P={k:'',u:1,hp:false,w:0,t:'',m:null},F={n:'',tel:'',al:''},ralat='',siap=null,su=24,jm;
/* pembuka: bilik panas jadi sejuk. Boleh ditekan sendiri. */
const suhu=n=>{su=Math.max(20,Math.min(33,n));$('sh').textContent=su;$('hero').style.setProperty('--p',Math.max(0,Math.min(1,(su-24)/7)).toFixed(2));$('sk').textContent=su>29?'Panas, susah nak tidur.':su>25?'Ada angin, tapi belum sejuk.':'Baru boleh tidur lena.'};
if(matchMedia('(prefers-reduced-motion:reduce)').matches)suhu(24);else{suhu(31);setTimeout(()=>{jm=setInterval(()=>{suhu(su-1);if(su<=24)clearInterval(jm)},240)},1100)}
$('hero').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){clearInterval(jm);suhu(su+ +b.dataset.c)}});
const hariB=()=>{const o=[];for(let i=0;o.length<8;i++){const t=DB.hari(i);if(DB.buka(t))o.push(t)}return o};
function lukis(fokus){const s=S(),k=P.k&&DB.kj(P.k),h=k&&DB.kira(P);
 $('ms').innerHTML=s.kerja.map(x=>`<button data-k="${x.id}" aria-pressed="${x.id===P.k}"><span>${esc(x.n)}</span><em>${x.a===x.z?rm(x.a):`dari ${rm(x.a)}`}</em></button>`).join('');
 const R=$('kad');if(siap){R.innerHTML=BIZ?`<div id="siap" tabindex="-1">${NIAGA.siap(siap.id)}<p class="ig">Kami ingatkan anda untuk servis semula pada ${tarikh(DB.bulan(4,siap.t),1)}.</p><button class="btn g" data-baru>Buat tempahan lain</button></div>`:`<div id="siap" tabindex="-1"><h3>Kami datang ${tarikh(siap.t,1)}</h3><p>${MS[siap.m]}. ${esc(DB.kj(siap.k).k)}, ${unit(siap)}. Anggaran ${hg(siap)}.</p><p class="ig">Kami ingatkan anda untuk servis semula pada ${tarikh(DB.bulan(4,siap.t),1)}.</p><p>Ini laman contoh. Tempahan tadi sudah masuk ke pengurusan, seperti yang pemilik akan nampak.</p><div class="kk"><a class="btn" href="urus.html?t=${siap.t}">Lihat di pengurusan</a><button class="btn g" data-baru>Buat tempahan lain</button></div></div>`;if(fokus)$('siap').focus({preventScroll:true});return}
 if(!k){R.innerHTML='<p class="ks">Pilih masalah aircond anda. Punca, kerja dan harganya keluar di sini.</p>';return}
 const H=hariB(),c=h.a!==h.z;
 R.innerHTML=`<h3 tabindex="-1" id="kt">${esc(k.k)}</h3><p>${esc(k.s)}</p><p>${esc(k.b)}</p>
 <div class="br"><span>Berapa unit?</span><div class="lg"><button data-u="-1" aria-label="Kurang satu unit" ${P.u<2?'disabled':''}>&minus;</button><output>${P.u}</output><button data-u="1" aria-label="Tambah satu unit" ${P.u>5?'disabled':''}>+</button></div></div>
 <div class="br"><span>Saiz aircond</span><div class="pl"><button data-hp="" aria-pressed="${!P.hp}">1 atau 1.5 hp</button><button data-hp="1" aria-pressed="${P.hp}">2 hp ke atas</button></div></div>
 <label class="br"><span>Kawasan</span><select id="kw">${s.kawasan.map((x,i)=>`<option value="${i}" ${i===P.w?'selected':''}>${esc(x.n)}${+x.rm?`, +${rm(x.rm)}`:''}</option>`).join('')}</select></label>
 <div class="hj"><span>${c?'Anggaran':'Harga'}</span><b>${hg(h)}</b></div><p class="kc">${c?'Harga tepat diberitahu selepas kami periksa, sebelum kerja bermula.':'Harga tetap, termasuk upah dan bahan.'}${h.dis?` Sudah ditolak ${s.diskaun.pct}% untuk ${s.diskaun.dari} unit ke atas.`:''}</p>
 ${AS?`<button class="btn" data-wa="Salam Sejuk Semula, aircond saya: ${esc(k.n.toLowerCase())}. ${unit(P)}. Bila boleh datang?">Tanya di WhatsApp</button>`:`
 <h4>Bila kami boleh datang?</h4><div class="hr">${H.map(t=>{const a=[0,1,2,3].some(m=>DB.kosong(t,m,P.u).length);return`<button data-t="${t}" aria-pressed="${t===P.t}" ${a?'':'disabled'}><small>${HR[DB.tk(t).getDay()].slice(0,3)}</small><b>${DB.tk(t).getDate()}</b></button>`}).join('')}</div>
 ${P.t?`<div class="mm">${MS.map((n,m)=>`<button data-m="${m}" aria-pressed="${m===P.m}" ${DB.kosong(P.t,m,P.u).length?'':'disabled'}>${n}</button>`).join('')}</div>${P.u>3?'<p class="kc">Lebih tiga unit mengambil dua slot.</p>':''}`:''}
 ${P.m!==null?`<form id="fm" novalidate><label>Nama<input name="n" autocomplete="name" value="${esc(F.n)}"></label><label>Nombor telefon<input name="tel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(F.tel)}"></label><label>Alamat<textarea name="al" rows="2" autocomplete="street-address">${esc(F.al)}</textarea></label><p class="ralat" role="alert" ${ralat?'':'hidden'}>${esc(ralat)}</p><button class="btn">${INT?'Hantar di WhatsApp':BIZ?'Semak dan bayar deposit':`Tempah ${bila(P.t).replace('Hari','hari').replace('Esok','esok')}, ${MS[P.m]}`}</button><p class="kc">${BIZ?'Deposit RM50 untuk pegang slot, ditolak daripada bil.':INT?'Kami semak jadual dan sahkan masanya.':'Bayar selepas kerja siap, tunai atau QR.'}</p></form>`:''}`}`;
 if(fokus)R.querySelector(fokus)?.focus({preventScroll:true})}
const semak=()=>{if(P.t&&P.m!==null&&!DB.kosong(P.t,P.m,P.u).length)P.m=null};
document.addEventListener('click',e=>{const g=s=>e.target.closest(s);let b;
 if((b=g('[data-k]'))){const baru=P.k!==b.dataset.k;P.k=b.dataset.k;siap=null;ralat='';lukis();if(matchMedia('(max-width:900px)').matches&&baru)$('kad').scrollIntoView();$('kt').focus({preventScroll:true})}
 else if((b=g('[data-u]'))){P.u+= +b.dataset.u;semak();lukis(`[data-u="${b.dataset.u}"]:not(:disabled)`)}
 else if((b=g('[data-hp]'))){P.hp=!!b.dataset.hp;lukis(`[data-hp="${b.dataset.hp}"]`)}
 else if((b=g('#kad [data-t]'))){P.t=b.dataset.t;P.m=null;lukis(`[data-t="${P.t}"]`)}
 else if((b=g('[data-m]'))){P.m=+b.dataset.m;lukis(`[data-m="${P.m}"]`)}
 else if(g('[data-baru]')){siap=null;P={...P,k:'',t:'',m:null};lukis();$('masalah').scrollIntoView()}
 else if((b=g('[data-g]'))){document.querySelectorAll('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x===b));ingatan(+b.dataset.g)}});
$('kad').addEventListener('change',e=>{if(e.target.id==='kw'){P.w=+e.target.value;lukis('#kw')}});
$('kad').addEventListener('input',e=>{if(e.target.name in F)F[e.target.name]=e.target.value});
$('kad').addEventListener('submit',e=>{e.preventDefault();const t=F.tel.replace(/\D/g,''),X=[[!F.n.trim(),'Tulis nama anda dulu.','n'],[t.length<9||t.length>13,'Semak nombor telefon, nampak tak lengkap.','tel'],[F.al.trim().length<8,'Tulis alamat penuh supaya kami tak sesat.','al']].find(x=>x[0]);ralat=X?X[1]:'';if(X)return lukis(`[name=${X[2]}]`);
 const x=DB.kosong(P.t,P.m,P.u),k=DB.kj(P.k),h=DB.kira(P),s=S();if(!x.length){P.m=null;ralat='';return lukis('.mm button:not(:disabled)')}
 if(INT){lukis();return PAKEJ.hantar(`Salam Sejuk Semula, saya nak tempah.\n\n${k.n}: ${k.k.toLowerCase()}\n${unit(P)}\n${s.kawasan[P.w].n}\n${tarikh(P.t,1)}, ${MS[P.m]}\nAnggaran ${hg(h)}\n\n${F.n.trim()}, ${F.tel.trim()}\n${F.al.trim()}`)}
 const o={id:DB.id(),no:DB.no(),k:P.k,u:P.u,hp:P.hp,w:P.w,t:P.t,m:P.m,x:x[0],n:F.n.trim(),tel:F.tel.trim(),al:F.al.trim(),s:'baru',a:h.a,z:h.z,bil:0,byr:0,nota:''},masuk=()=>{siap=o;DB.muat().kerja.push(o);if(BIZ)NIAGA.simpanSaya(o.id);DB.simpan();lukis(1);$('kad').scrollIntoView()};
 if(BIZ)NIAGA.bayar({jumlah:h.a,julat:h.a!==h.z?hg(h):'',untuk:`${k.k}, ${unit(P)}, ${tarikh(P.t)}`},r=>{Object.assign(o,{a:r.jumlah,z:Math.max(r.jumlah,h.z-r.ol.dis),byr:r.byr,ol:r.ol,s:'sah'});masuk()});else masuk()});
function ingatan(n){$('it').innerHTML=`<b>${tarikh(DB.bulan(n),1).split(', ')[1]} ${DB.bulan(n).slice(0,4)}</b><span>Kalau diservis hari ini, kami hantar peringatan pada tarikh ini.</span>`}ingatan(4);
DB.ubah(()=>{if(!$('kad').contains(document.activeElement)||!document.activeElement.form)lukis()});lukis();
}
