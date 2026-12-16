{
const $=i=>document.getElementById(i),S=DB.S,{mod,INT,BIZ}=PAKEJ,AS=mod==='starter';
let A=[{n:'',t:0,kelas:[]}],k=0,F={w:'',tel:''},ralat='',siap=null,kata='';
const STOK=mod==='pro'||BIZ;
/* jadual: hari yang ada kelas untuk tahap ini, kelas disusun ikut masa */
function jadual(){const a=A[k],L=S().kelas.filter(x=>x.t===a.t),p=a.kelas.map(DB.kl),H=[1,2,3,4,5,6,0].filter(h=>L.some(x=>x.h===h));
 $('an').innerHTML=A.length>1||a.n?A.map((x,i)=>`<button data-a="${i}" aria-pressed="${i===k}">${esc(x.n||`Anak ${i+1}`)}</button>`).join(''):'';
 $('th').innerHTML=TH.map((n,i)=>`<button data-th="${i}" aria-pressed="${i===a.t}">${n}</button>`).join('');
 $('jd').innerHTML=H.map(h=>`<div class="hr"><h3>${HR[h]}</h3>${L.filter(x=>x.h===h).sort((x,y)=>x.j-y.j).map(x=>{const on=a.kelas.includes(x.id),t=!on&&p.find(y=>DB.tindih(x,y)),b=DB.baki(x.id)-A.reduce((n,y,i)=>n+(i!==k&&y.kelas.includes(x.id)?1:0),0),pn=STOK&&b<1&&!on;
  const isi=`<small>${slot(x)}</small><b>${esc(x.s)}</b><span>${esc(x.g)}</span>${t?`<em>Bertindih dengan ${esc(t.s)}</em>`:pn?'<em>Kelas penuh</em>':STOK&&b<4&&!on?`<em>Tinggal ${b} tempat</em>`:''}`;
  return AS?`<div class="kl">${isi}</div>`:`<button class="kl${t?' tb':''}" data-k="${x.id}" aria-pressed="${on}" ${pn||t?'disabled':''}>${isi}</button>`}).join('')}</div>`).join('');
 $('jd').style.setProperty('--n',H.length)}
function kad(fokus){const R=$('kd');if(AS)return;
 if(siap){const f=DB.kel(siap.f);R.innerHTML=`<div id="siap" tabindex="-1">${BIZ?NIAGA.siap(siap.id):`<h3>Pendaftaran diterima</h3><p>${esc(senarai(f.anak.map(x=>x.n)))} bermula ${namaBl(f.mula)}. Yuran pertama ${rm(siap.rm)}, termasuk pendaftaran.</p><p>Ini laman contoh. Pendaftaran tadi sudah masuk ke pengurusan, seperti yang pemilik akan nampak.</p><div class="kk"><a class="btn" href="urus.html">Lihat di pengurusan</a></div>`}<button class="btn g" data-baru>Daftar anak lain</button></div>`;if(fokus)$('siap').focus({preventScroll:true});return}
 const h=DB.kira(A),ada=A.some(x=>x.kelas.length);let q=-1;
 R.innerHTML=`<h3>${ada?'Jadual anak anda':'Belum ada kelas dipilih'}</h3>${ada?A.map((x,i)=>x.kelas.length?(q++,`<div class="ak"><div class="rs"><b>${esc(x.n||`Anak ${i+1}`)}</b><b>${rm(h.anak[q])}</b></div><p>${TH[x.t]}${q?`, potongan adik ${S().adik}%`:''}</p><ul>${x.kelas.map(DB.kl).sort((a,b)=>(a.h+6)%7-(b.h+6)%7||a.j-b.j).map(y=>`<li>${esc(y.s)}<span>${masa(y)}</span></li>`).join('')}</ul></div>`):'').join('')+`<div class="rs jm"><span>Yuran sebulan</span><b>${rm(h.bulan)}</b></div><div class="rs"><span>Pendaftaran, sekali sahaja</span><b>${rm(h.daftar)}</b></div><button class="tmb" data-tambah>Tambah anak lain</button>
 <form id="fm" novalidate>${A.map((x,i)=>x.kelas.length?`<label>Nama ${A.filter(y=>y.kelas.length).length>1?`anak ${i+1}`:'anak'}<input name="n${i}" autocomplete="off" value="${esc(x.n)}"></label>`:'').join('')}<label>Nama ibu, bapa atau penjaga<input name="w" autocomplete="name" value="${esc(F.w)}"></label><label>Nombor telefon<input name="tel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(F.tel)}"></label><p class="ralat" role="alert" ${ralat?'':'hidden'}>${esc(ralat)}</p><button class="btn">${INT?'Hantar di WhatsApp':BIZ?'Semak dan bayar':'Daftar'}</button><p class="kc">Kelas bermula ${namaBl(DB.bl(1))}. ${BIZ?'Bayar bulan pertama dan pendaftaran sekarang.':INT?'Kami semak tempat dan sahkan.':'Bayar pada hari pertama kelas.'}</p></form>`:`<p>Tekan kelas dalam jadual. Yuran dikira di sini, dan kelas yang bertindih ditutup sendiri.</p><div class="hg">${S().yuran.map((y,i)=>`<div class="rs"><span>${i+1} subjek</span><b>${rm(y)}</b></div>`).join('')}</div>`}`;
 if(fokus)R.querySelector(fokus)?.focus()}
const lukis=f=>{jadual();kad(f)};
document.addEventListener('click',e=>{const g=s=>e.target.closest(s);let b;
 if((b=g('[data-k]'))){const a=A[k],i=b.dataset.k;siap=null;a.kelas=a.kelas.includes(i)?a.kelas.filter(x=>x!==i):[...a.kelas,i];ralat='';lukis();document.querySelector(`[data-k="${i}"]`)?.focus({preventScroll:true});bar()}
 else if((b=g('[data-th]'))){const n=+b.dataset.th;if(n!==A[k].t){A[k]={...A[k],t:n,kelas:[]};siap=null}lukis();bar();document.querySelector(`[data-th="${n}"]`).focus({preventScroll:true})}
 else if((b=g('[data-a]'))){k=+b.dataset.a;lukis();document.querySelector(`[data-a="${k}"]`).focus({preventScroll:true})}
 else if(g('[data-tambah]')){A.push({n:'',t:A[k].t,kelas:[]});k=A.length-1;lukis();$('jadual').scrollIntoView()}
 else if(g('[data-baru]')){siap=null;A=[{n:'',t:0,kelas:[]}];k=0;lukis();bar();$('jadual').scrollIntoView()}});
if(!AS){$('kd').addEventListener('input',e=>{const n=e.target.name;if(n==='w'||n==='tel')F[n]=e.target.value;else if(/^n\d+$/.test(n))A[n.slice(1)].n=e.target.value});
$('kd').addEventListener('submit',e=>{e.preventDefault();const t=F.tel.replace(/\D/g,''),kn=A.findIndex(x=>x.kelas.length&&!x.n.trim()),X=kn>=0?['Tulis nama anak dulu.',`n${kn}`]:!F.w.trim()?['Tulis nama ibu, bapa atau penjaga.','w']:t.length<9||t.length>13?['Semak nombor telefon, nampak tak lengkap.','tel']:null;ralat=X?X[0]:'';if(X)return kad(`[name=${X[1]}]`);
 const P=A.filter(x=>x.kelas.length).map(x=>({n:x.n.trim(),t:x.t,kelas:[...x.kelas]})),h=DB.kira(P),pn=P.flatMap(x=>x.kelas).find(i=>DB.baki(i)<P.filter(x=>x.kelas.includes(i)).length);
 if(INT){kad();return PAKEJ.hantar(`Salam Faham, saya nak daftar.\n\n${P.map(x=>`${x.n}, ${TH[x.t]}\n${x.kelas.map(DB.kl).map(y=>`${y.s}, ${masa(y)}`).join('\n')}`).join('\n\n')}\n\nYuran sebulan ${rm(h.bulan)}\nPendaftaran ${rm(h.daftar)}\n\n${F.w.trim()}, ${F.tel.trim()}`)}
 if(pn){ralat=`Kelas ${DB.kl(pn).s} baru sahaja penuh. Pilih kelas lain.`;return lukis()}
 const masuk=o=>{const{a}=DB.daftar(F.w.trim(),F.tel.trim(),P,o);siap=a;if(BIZ)NIAGA.simpanSaya(a.id);A=[{n:'',t:0,kelas:[]}];k=0;DB.simpan();lukis();bar();kad(1);$('kd').scrollIntoView()};
 if(BIZ)NIAGA.bayar({jumlah:h.bulan+h.daftar,untuk:`Yuran ${namaBl(DB.bl(1))} dan pendaftaran, ${senarai(P.map(x=>x.n))}`},r=>masuk({rm:r.jumlah,byr:r.byr,ol:r.ol}));else masuk()})}
/* jalur di telefon: jumlah sentiasa nampak semasa memilih */
let dekat=false,borang=false;function bar(){const b=$('bar');if(!b)return;const n=A.reduce((a,x)=>a+x.kelas.length,0);b.hidden=!n||!dekat||borang||!!siap;b.querySelector('span').innerHTML=`<b>${rm(DB.kira(A).bulan)} sebulan</b>${n} kelas`}
if($('bar'))new IntersectionObserver(e=>{dekat=e[0].isIntersecting;bar()},{rootMargin:'0px 0px -45% 0px'}).observe($('jd'));
if($('bar'))new IntersectionObserver(e=>{borang=e[0].isIntersecting;bar()},{rootMargin:'0px 0px -35% 0px'}).observe($('kd'));
DB.ubah(()=>{jadual();if(!$('kd')?.contains(document.activeElement)||!document.activeElement.form)kad()});lukis();
}
