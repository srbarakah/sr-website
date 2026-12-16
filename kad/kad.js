{
/* rekaan bertanda uji hanya dibuka melalui link */
const PAPAR=REKAAN.filter(x=>!x.uji);
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),rm=n=>'RM'+(+n).toLocaleString('en-MY');
/* kad sebenar hidup di dalam telefon pada skrin besar */
const LB=matchMedia('(min-width:901px)').matches;
if(LB){const tj=r=>{$('tf').innerHTML=`<iframe src="${r}/" title="Contoh kad kahwin, boleh dicuba"></iframe>`;$('pl').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===r))};$('pl').innerHTML=PAPAR.map(x=>`<button data-r="${x.r}">${esc(x.nama)}</button>`).join('');$('pl').onclick=e=>{const b=e.target.closest('button');if(b)tj(b.dataset.r)};tj('kahwin')}
/* galeri: setiap kad terbuka bila kelihatan */
$('rg').innerHTML=PAPAR.map(x=>`<a href="${x.r}/"><span class="rs2"><img src="../g/kad/${x.r}-a.webp" width="624" height="1152" loading="lazy" alt="Rekaan ${esc(x.nama)}, belum dibuka"><img src="../g/kad/${x.r}-b.webp" width="624" height="1152" loading="lazy" alt=""></span><b>${esc(x.nama)}</b><span>${esc(x.cara)}</span></a>`).join('')+`<div class="kh"><h3>Nak yang lain terus?</h3><p>Kad Khas direka dari kosong ikut tema majlis anda.</p><a class="btn" href="#tempah" data-p="Kad Khas">Pilih Kad Khas</a></div>`;
{const o=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('dk',e.isIntersecting)),{threshold:LB?.45:.6});document.querySelectorAll('#rg a').forEach(a=>o.observe(a))}
$('rk').innerHTML=PAPAR.map(x=>`<option>${esc(x.nama)}</option>`).join('')+'<option>Belum pasti</option>';
$('pk').innerHTML=HARGA_KAD.map(h=>`<article><h3>${esc(h.nama)}</h3><p class="rmk">${h.dari?'<small>dari</small> ':''}${rm(h.rm)}</p><p>${esc(h.untuk)}</p><ul>${[...h.isi,`Siap ${h.dari?'dari':'dalam'} ${h.hari} hari bekerja`].map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="t2"><a class="btn" href="#tempah" data-p="${esc(h.nama)}">Pilih ${esc(h.nama)}</a>${h.urus?`<a class="pu" href="${h.urus}">Halaman pengantin</a>`:''}</div></article>`).join('');
$('pj').innerHTML=HARGA_KAD.map((h,i)=>`<option value="${esc(h.nama)}" ${i===1?'selected':''}>${esc(h.nama)}, ${h.dari?'dari ':''}${rm(h.rm)}</option>`).join('');
const tk=()=>$('tj').value.split('-').reverse().join('/'),pautan=()=>{$('ht').href=`https://wa.me/${NO_WA}?text=`+encodeURIComponent(`Salam ${NAMA}, saya nak tempah kad kahwin digital.\n\nNama: ${$('na').value}\nTelefon: ${$('te').value}\nNama bisnes: ${$('pg').value}\nJenis: Kad kahwin\nPakej: ${$('pj').value}\nIdea: Rekaan ${$('rk').value}, majlis pada ${tk()}`)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-p]');if(a){$('pj').value=a.dataset.p;pautan()}});$('fm').oninput=pautan;$('fm').onsubmit=e=>e.preventDefault();pautan();
let dah='';$('ht').onclick=e=>{pautan();if(!$('fm').reportValidity()){e.preventDefault();return}if(!DB_URL||dah===$('ht').href)return;dah=$('ht').href;const s=$('st');s.hidden=false;s.textContent='Menghantar tempahan...';
 fetch(DB_URL+'/rest/v1/rpc/hantar_pesanan',{method:'POST',keepalive:true,headers:{apikey:DB_KEY,'content-type':'application/json'},body:JSON.stringify({p:{nama:$('na').value,tel:$('te').value,bisnes:$('pg').value.trim(),jenis:'Kad kahwin',pakej:$('pj').value,perlu:'',idea:`Rekaan ${$('rk').value}, majlis pada ${tk()}`}})}).then(r=>{if(!r.ok)throw 0;s.textContent='Tempahan diterima. Hantar mesej WhatsApp supaya kami boleh terus membalas.'}).catch(()=>{dah='';s.textContent='Tempahan belum masuk sistem. Hantar mesej WhatsApp dan kami balas di situ.'})};
}
