{
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),rm=n=>'RM'+(+n).toLocaleString('en-MY'),hr=h=>(h.dari?'dari ':'')+rm(h.rm),li=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
/* gambar */
const set=(e,f,s)=>{e.srcset=[640,1000,1500,2200].map(w=>`${f(w)} ${w}w`).join(', ');e.sizes=s;e.src=f(1500)};
$$('[data-g]').forEach(e=>set(e,GAMBAR[e.dataset.g],'(max-width:900px) 110vw, 60vw'));
/* video pembuka: dimuat selepas laman siap, berhenti bila tak kelihatan */
const main=()=>{if(!VIDEO||matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData)return;const v=document.createElement('video'),j=$('jeda');Object.assign(v,{muted:true,defaultMuted:true,loop:true,playsInline:true,preload:'auto',className:'lt',src:matchMedia('(max-width:900px)').matches?VIDEO.telefon:VIDEO.lebar});v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');let henti=false,nampak=true;const ikut=()=>henti||!nampak?v.pause():v.play().catch(()=>{});
 v.addEventListener('playing',()=>{v.classList.add('hidup');j.hidden=false},{once:true});v.onerror=()=>v.remove();document.querySelector('#hero picture').after(v);new IntersectionObserver(e=>{nampak=e[0].isIntersecting;ikut()}).observe($('hero'));
 j.onclick=()=>{henti=!henti;j.setAttribute('aria-pressed',henti);j.setAttribute('aria-label',henti?'Mainkan video':'Jeda video');ikut()}};
document.readyState==='complete'?main():addEventListener('load',main);
/* kepala dan masa tempatan */
const kp=$('kepala'),sk=()=>{kp.classList.toggle('g',scrollY>60);kp.classList.toggle('p',scrollY>innerHeight-90)};addEventListener('scroll',sk,{passive:true});sk();
/* katalog */
let kp1=0;const katalog=()=>{const k=KATALOG[kp1];$('kt').innerHTML=`<article class="kerja"><a class="skrin" style="display:block" href="${esc(k.link)}" aria-label="Buka website ${esc(k.nama)}"><div class="lap"><img src="${esc(k.komputer)}" width="2016" height="1260" alt="Website ${esc(k.nama)} pada komputer"></div><i></i><div class="fon"><img src="${esc(k.telefon)}" width="780" height="1688" alt=""></div></a><div class="butir"><div><h3 tabindex="-1">${esc(k.nama)}</h3><p class="ket"><b>${esc(k.jenis)}.</b> ${esc(k.ayat)}</p>${HARGA[k.pakej]?`<p class="pk">Dibina dengan pakej ${esc(HARGA[k.pakej].nama)}, ${hr(HARGA[k.pakej])}. <a href="${esc(k.link)}#pakej">Tengok beza pakej</a></p>`:''}<div class="t2"><a class="btn" href="${esc(k.link)}">Buka website</a>${k.urus?`<a class="btn g" href="${esc(k.urus)}">Cuba pengurusan</a>`:''}</div></div>${li(k.ada)}</div></article>${KATALOG.length>1?`<h3 class="ll">Website lain</h3><div class="lain">${KATALOG.map((x,i)=>i===kp1?'':`<button data-i="${i}"><img src="${esc(x.komputer)}" width="2016" height="1260" alt="" loading="lazy"><b>${esc(x.nama)}</b><span>${esc(x.jenis)}</span></button>`).join('')}</div>`:''}`};katalog();
$('kt').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;kp1=+b.dataset.i;katalog();$('kt').scrollIntoView();$('kt').querySelector('h3').focus({preventScroll:true})});
/* bisnes */
$('jalur').innerHTML=BISNES.map((b,i)=>`<button aria-expanded="${!i}"><img src="${esc(px(b.gambar,1000))}" style="object-position:${esc(b.fokus)}" alt="" loading="lazy"><span><b>${esc(b.nama)}</b><em>${esc(b.ayat)}</em></span></button>`).join('');
const bk=b=>$$('#jalur button').forEach(x=>x.setAttribute('aria-expanded',x===b));$$('#jalur button').forEach(b=>{b.onclick=()=>bk(b);b.onpointerenter=e=>{if(e.pointerType==='mouse')bk(b)}});
/* banding pakej: pilih bisnes, kemudian pakej. Penerangan dikongsi dengan laman contoh melalui pakej.js */
let bi=0,bb='butik';const VN=['starter','plus','pro','business'];
const banding=()=>{const B=PAKEJ_BISNES[bb],[a,m,k]=B.p[bi],h=HARGA[bi],g=x=>`g/banding-${bb}-${x}.webp`;
 $('bn').innerHTML=Object.entries(PAKEJ_BISNES).map(([i,x])=>`<button data-n="${i}" aria-pressed="${i===bb}">${esc(x.jenis)}</button>`).join('');
 $('bt').innerHTML=HARGA.map((p,i)=>`<button role="tab" data-b="${i}" aria-selected="${i===bi}" tabindex="${i===bi?0:-1}"><b>${esc(p.nama)}</b><span>${hr(p)}</span></button>`).join('');
 const c=bi===3&&!B.biz,U=c?PAKEJ_BISNES.butik:B;
 $('bd').innerHTML=`<div class="by"><h3>${esc(a)}</h3><p class="ket"><b>Kerja anda:</b> ${esc(k)}</p><div class="t2"><a class="btn" href="${U.url+PAKEJ_FAIL[bi]}">${c?'Cuba pada Sembilan':`Cuba versi ${esc(h.nama)}`}</a>${bi>1?`<a class="btn g" href="${U.url}urus.html${bi===3?'?p=business':''}">Cuba pengurusan</a>`:''}</div></div><figure><figcaption>${c?'Pelanggan nampak, contoh pada butik':'Pelanggan nampak'}</figcaption><div class="fon2"><img src="${c?'g/banding-butik-business.webp':g(VN[bi])}" width="780" height="1500" alt="Laman ${esc(U.nama)}, pakej ${esc(h.nama)}"></div></figure><figure><figcaption>Masuk ke telefon anda</figcaption>${m?`<div class="fon2 sembang"><div><p>${esc(m)}</p></div></div>`:`<div class="fon2"><img src="${g('urus')}" width="780" height="1500" alt="Sistem pengurusan ${esc(B.nama)}"></div>`}</figure>`};
$('bn').onclick=e=>{const b=e.target.closest('[data-n]');if(b){bb=b.dataset.n;banding();$('bn').querySelector('[aria-pressed=true]').focus({preventScroll:true})}};
$('bt').onclick=e=>{const b=e.target.closest('[data-b]');if(b){bi=+b.dataset.b;banding();$('bt').querySelector('[aria-selected=true]').focus({preventScroll:true})}};
$('bt').onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();bi=(bi+d+4)%4;banding();$('bt').querySelector('[aria-selected=true]').focus({preventScroll:true})}};banding();
$('bz').innerHTML=`<caption>Beza setiap pakej</caption><thead><tr><td></td>${HARGA.map(h=>`<th scope="col">${esc(h.nama)}</th>`).join('')}</tr></thead><tbody>${BEZA.map(([n,...v])=>`<tr><th scope="row">${esc(n)}</th>${v.map(y=>`<td>${y===1?'<svg viewBox="0 0 24 24" role="img" aria-label="Ada"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg>':y===0?'<span class="tk" role="img" aria-label="Tiada"></span>':esc(y)}</td>`).join('')}</tr>`).join('')}</tbody>`;
/* harga */
$('hg').innerHTML=HARGA.map(h=>`<article><h3>${esc(h.nama)}</h3><p>${esc(h.untuk)}</p><strong>${h.dari?'<small>dari</small>':''}${rm(h.rm)}</strong>${li([...h.isi,`Siap ${h.dari?"dari":"dalam"} ${h.hari} hari bekerja`])}<a class="btn g" href="#tempah" data-p="${esc(h.nama)}">Pilih ${esc(h.nama)}</a></article>`).join('');
$('jg').innerHTML=`<div><b>Penjagaan bulanan</b>${rm(JAGA.rm)} sebulan, pilihan</div><p>${esc(JAGA.isi)}</p>`;
$('ay').innerHTML=TENTANG.ayat.map(x=>`<p>${esc(x)}</p>`).join('');
$('sl').innerHTML=SOALAN.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
if(ULASAN.length){$('ulasan').hidden=false;$('ul').innerHTML=ULASAN.map(u=>`<div><blockquote>${esc(u.ayat)}</blockquote><p>${esc(u.nama)}, ${esc(u.bisnes)}</p></div>`).join('')}
$('jj').innerHTML=JANJI.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
/* pemilih pakej */
const TANYA=[['Apa yang pelanggan buat di website anda?',['Tengok dan hubungi saya','Pilih, kira harga dan tempah']],['Berapa tempahan dalam seminggu?',['Kurang 10','10 hingga 30','Lebih 30']],['Macam mana anda nak mengurus tempahan?',['WhatsApp dah cukup','Perlu jadual dan rekod bayaran','Perlu juga terima bayaran online']]];
$('ps').innerHTML=TANYA.map(([t,a],i)=>`<fieldset><legend>${t}</legend><div>${a.map((x,k)=>`<label><input type="radio" name="t${i}" value="${k}"><span>${x}</span></label>`).join('')}</div></fieldset>`).join('');
const cadang=()=>{const j=TANYA.map((_,i)=>document.querySelector(`[name=t${i}]:checked`)?.value),b=j.filter(x=>x===undefined).length;if(b){$('ph').innerHTML=`<p>${b===3?'Cadangan akan muncul di sini.':`Tinggal ${b} soalan lagi.`}</p>`;return}
 const[a,n,u]=j.map(Number),k=u===2?3:u?2:a?(n===2?2:1):0,h=HARGA[k],s=k===3?'Bayaran online, resit dan akaun pelanggan hanya ada dalam pakej ini.':u?'Anda perlukan sistem pengurusan, dan ia hanya ada dalam pakej ini.':k===2?'Lebih 30 tempahan seminggu sukar dijejak dalam WhatsApp. Sistem pengurusan menjimatkan masa anda.':k===1?'Pelanggan boleh menempah sendiri, dan anda masih mengurus melalui WhatsApp.':'Website yang kemas dengan butang WhatsApp dah mencukupi buat masa ini.';
 $('ph').innerHTML=`<div><b>${esc(h.nama)}, ${hr(h)}</b><p>${s}</p></div><a class="btn l" href="#tempah" data-p="${esc(h.nama)}">Pilih ${esc(h.nama)}</a>`};
$('ps').onchange=cadang;cadang();
/* butang tanya di telefon: sorok pada pembuka dan borang */
$('tanya').href=`https://wa.me/${NO_WA}?text=`+encodeURIComponent(`Salam ${NAMA}, saya nak tanya tentang website.`);
{const s=new Set,o=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?s.add(x.target):s.delete(x.target));$('tanya').classList.toggle('n',!s.size)});o.observe($('hero'));o.observe($('tempah'))}
/* borang */
$('pj').innerHTML='<option value="">Belum pasti</option>'+HARGA.map(h=>`<option value="${esc(h.nama)}">${esc(h.nama)}, ${hr(h)}</option>`).join('');
$('fn').innerHTML=['Senarai produk','Borang tempahan','Kalendar','Kira harga automatik','Animasi atau 3D','Galeri gambar','Sistem pengurusan','Bayaran online'].map(x=>`<label><input type="checkbox" value="${x}"><span>${x}</span></label>`).join('');
const perlu=()=>$$('#fn :checked').map(x=>x.value).join(', ');
const pautan=()=>{$('ht').href=`https://wa.me/${NO_WA}?text=`+encodeURIComponent(`Salam ${NAMA}, saya nak buat website.\n\nNama: ${$('na').value}\nTelefon: ${$('te').value}\nBisnes: ${$('nb').value}\nJenis: ${$('jb').value}\nPakej: ${$('pj').value||'belum pasti'}\nPerlu ada: ${perlu()||'belum pasti'}\nIdea: ${$('nt').value||'-'}`)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-p]');if(a){$('pj').value=a.dataset.p;pautan()}});$('fm').oninput=pautan;$('fm').onsubmit=e=>e.preventDefault();pautan();
let dah='';$('ht').onclick=e=>{pautan();if(!$('fm').reportValidity()){e.preventDefault();return}if(!DB_URL||dah===$('ht').href)return;dah=$('ht').href;const s=$('st');s.hidden=false;s.textContent='Menghantar tempahan...';
 fetch(DB_URL+'/rest/v1/rpc/hantar_pesanan',{method:'POST',keepalive:true,headers:{apikey:DB_KEY,'content-type':'application/json'},body:JSON.stringify({p:{nama:$('na').value,tel:$('te').value,bisnes:$('nb').value,jenis:$('jb').value,pakej:$('pj').value,perlu:perlu(),idea:$('nt').value}})}).then(r=>{if(!r.ok)throw 0;s.textContent='Tempahan diterima. Hantar mesej WhatsApp supaya kami boleh terus membalas.'}).catch(()=>{dah='';s.textContent='Tempahan belum masuk sistem. Hantar mesej WhatsApp dan kami balas di situ.'})};
}
