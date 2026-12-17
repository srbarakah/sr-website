/* Laman utama studio: menu, pilihan servis dan dinding contoh dibina daripada SERVIS dan DINDING dalam tetapan.js */
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('nv').innerHTML=SERVIS.map(s=>`<a href="${s.link}">${esc(s.nama)}</a>`).join('');
document.querySelectorAll('[data-wa]').forEach(a=>a.href=`https://wa.me/${NO_WA}?text=`+encodeURIComponent(a.dataset.wa));
const kp=$('kepala'),sk=()=>kp.classList.toggle('p',scrollY>$('hero').offsetHeight-80);addEventListener('scroll',sk,{passive:true});sk();
$('sv').innerHTML=SERVIS.map(s=>`<a class="sv" href="${s.link}" style="--sl:${s.warna[0]};--st:${s.warna[1]}"><h3>${esc(s.nama)}</h3><p>${esc(s.ayat)}</p><b>dari RM${Math.min(...s.harga().map(h=>h.rm)).toLocaleString('en-MY')}</b><span class="im"><img src="${s.gambar}" width="340" height="687" alt="" loading="lazy"></span></a>`).join('');
/* dinding contoh: naik sekali semasa dibuka, kemudian lajur bergerak berlawanan ikut skrol */
{const dg=$('dg');dg.innerHTML=DINDING.map((k,i)=>`<div>${k.map(([f,n,l],j)=>`<a href="${l}" aria-label="Buka ${esc(n)}"><img src="g/dinding/${f}.webp" width="340" height="687" alt=""${i===4||j>2?' loading="lazy"':''}></a>`).join('')}</div>`).join('');const L=[...dg.children],hr=$('hero');
 if(!diam){L.forEach((e,i)=>e.animate([{transform:`translateY(${420+i%2*160}px)`,opacity:0},{transform:'none',opacity:1}],{duration:1100,delay:80+i*90,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
 let rf=0;const g=()=>{rf=0;if(scrollY>hr.offsetHeight)return;const p=scrollY/hr.offsetHeight;L.forEach((e,i)=>e.style.setProperty('--y',(i%2?p*130:p*-150)+'px'))};addEventListener('scroll',()=>{rf=rf||requestAnimationFrame(g)},{passive:true});g()}}
/* butang terapung: keluar selepas pembuka, sorok bila borang nampak */
{const s=new Set,o=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?s.add(x.target):s.delete(x.target));$('tanya').classList.toggle('n',!s.size)});o.observe(document.querySelector('.kt1'));o.observe($('tempah'))}
/* borang ringkas: pakej dan butiran lain ditanya di WhatsApp */
const LAIN='Lain-lain',v=i=>$(i).value.trim(),pilih=()=>document.querySelector('[name=sv]:checked').value;
$('ps').innerHTML=[...SERVIS.map(s=>[s.nama,s.pendek]),[LAIN,LAIN]].map(([n,k],i)=>`<label><input type="radio" name="sv" value="${esc(n)}"${i?'':' checked'}><span>${esc(k)}</span></label>`).join('');
const pautan=()=>{const l=pilih()===LAIN;$('ll').hidden=!l;$('nt').required=l;$('ht').href=`https://wa.me/${NO_WA}?text=`+encodeURIComponent(`Salam ${NAMA}, saya nak ${l?`buat ${v('nt')||'sesuatu'}`:pilih().toLowerCase()}.\n\nNama: ${v('na')}\nTelefon: ${v('te')}`)};
$('tempah').oninput=pautan;$('tempah').onsubmit=e=>e.preventDefault();pautan();
let dah='';$('ht').onclick=e=>{pautan();if(!$('tempah').reportValidity()){e.preventDefault();return}if(!DB_URL||dah===$('ht').href)return;dah=$('ht').href;const s=$('st');s.hidden=false;s.textContent='Menghantar...';
 fetch(DB_URL+'/rest/v1/rpc/hantar_pesanan',{method:'POST',keepalive:true,headers:{apikey:DB_KEY,'content-type':'application/json'},body:JSON.stringify({p:{nama:v('na'),tel:v('te'),bisnes:pilih(),jenis:pilih(),pakej:'',perlu:'',idea:pilih()===LAIN?v('nt'):''}})}).then(r=>{if(!r.ok)throw 0;s.textContent='Dah terima. Hantar mesej WhatsApp tu sekali, senang kami balas.'}).catch(()=>{dah='';s.textContent='Belum masuk sistem. Hantar je mesej WhatsApp tu, kami balas di situ.'})};
}
