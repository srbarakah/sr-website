/* Laman utama studio: menu, panel servis, kerja dan borang dibina daripada SERVIS, PEMBUKA dan KERJA dalam tetapan.js */
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),rm=n=>'RM'+(+n).toLocaleString('en-MY'),hr=h=>(h.dari?'dari ':'')+rm(h.rm),diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('nv').innerHTML=SERVIS.map(s=>`<a href="${s.link}">${esc(s.nama)}</a>`).join('')+'<a href="#kerja">Contoh</a><a href="#tentang">Tentang</a>';
$('kk1').innerHTML=SERVIS.map(s=>`<a href="${s.link}">${esc(s.nama)}</a>`).join(', ');
const kp=$('kepala'),sk=()=>{kp.classList.toggle('g',scrollY>30);kp.classList.toggle('p',scrollY>$('hero').offsetHeight-80)};addEventListener('scroll',sk,{passive:true});sk();
/* panel servis */
$('servis').innerHTML=SERVIS.map(s=>{const[a,b,c,d]=s.warna,m=Math.min(...s.harga().map(h=>h.rm));return `<article class="sv" style="--sl:${a};--st:${b};--sb:${c};--sbt:${d}"><div class="in"><div class="ay"><p class="un">${esc(s.untuk)}</p><h2>${esc(s.nama)}</h2><p>${esc(s.ayat)}</p><ul>${s.isi.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="hg"><small>dari</small> ${rm(m)}</p><div class="t2"><a class="btn" href="${s.link}">${esc(s.masuk)}</a><a class="btn g" href="${s.contoh[0]}">${esc(s.contoh[1])}</a></div></div><div class="gs" aria-hidden="true">${s.lebar?`<span class="lb0"><img src="${s.lebar}" alt="" loading="lazy"></span><a href="${s.link}" tabindex="-1"><img src="${s.gambar[0]}" alt="" loading="lazy"></a>`:s.gambar.map(g=>`<span class="f3"><img src="${g}" alt="" loading="lazy"></span>`).join('')}</div></div></article>`}).join('');
$('kr').innerHTML=KERJA.map(([n,j,g,l])=>`<a href="${l}"><img src="${g}" width="624" height="1152" loading="lazy" alt=""><b>${esc(n)}</b><span>${esc(j)}</span></a>`).join('');
/* dinding contoh: naik sekali semasa dibuka, kemudian lajur bergerak berlawanan ikut skrol */
{const dg=$('dg');dg.innerHTML=DINDING.map((k,i)=>`<div>${k.map(([f,n,l],j)=>`<a href="${l}" aria-label="Buka ${esc(n)}"><img src="g/dinding/${f}.webp" width="340" height="687" alt=""${i===4||j>2?' loading="lazy"':''}></a>`).join('')}</div>`).join('');const L=[...dg.children],hr=$('hero');
 if(!diam){L.forEach((e,i)=>e.animate([{transform:`translateY(${420+i%2*160}px)`,opacity:0},{transform:'none',opacity:1}],{duration:1100,delay:80+i*90,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
 let rf=0;const g=()=>{rf=0;if(scrollY>hr.offsetHeight)return;const p=scrollY/hr.offsetHeight;L.forEach((e,i)=>e.style.setProperty('--y',(i%2?p*130:p*-150)+'px'))};addEventListener('scroll',()=>{rf=rf||requestAnimationFrame(g)},{passive:true});g()}}
/* borang ikut servis */
const opt=s=>`<option value="">Belum pasti</option>`+s.harga().map(h=>`<option value="${esc(h.nama)}">${esc(h.nama)}, ${hr(h)}</option>`).join(''),MEDAN={
 niaga:s=>`<label>Jenis bisnes<input type="text" id="jb" maxlength="80" required></label><label>Pakej<select id="pj">${opt(s)}</select></label>`,
 majlis:s=>`<label>Nama pengantin<input type="text" id="jb" maxlength="80" placeholder="Aina dan Luqman" required></label><label>Tarikh majlis<input type="date" id="tj"></label><label class="f">Pakej<select id="pj">${opt(s)}</select></label>`,
 bebas:s=>(s.harga?`<label class="f">Pakej<select id="pj">${opt(s)}</select></label>`:'')+`<label class="f">Ceritakan sikit<textarea id="nt" rows="3" required></textarea></label>`};
const LAIN={id:'lain',nama:'Lain-lain',borang:'bebas'},SEMUA=[...SERVIS,LAIN],pilih=()=>SEMUA.find(s=>s.id===document.querySelector('[name=sv]:checked')?.value)||SERVIS[0],v=i=>$(i)?.value.trim()||'';
$('ps').innerHTML=SEMUA.map((s,i)=>`<label><input type="radio" name="sv" value="${s.id}"${i?'':' checked'}><span>${esc(s.nama)}</span></label>`).join('');
const medan=()=>{$('tb0').innerHTML=MEDAN[pilih().borang](pilih());pautan()},tkh=()=>v('tj').split('-').reverse().join('/');
const butir=()=>{const s=pilih();return{s,bisnes:v('jb')||s.nama,jenis:s.id==='website'?v('jb'):s.id==='kad'?'Kad kahwin':s.nama,pakej:v('pj'),idea:[v('tj')&&`Majlis pada ${tkh()}`,v('nt')].filter(Boolean).join('. ')}};
const pautan=()=>{const b=butir();$('ht').href=`https://wa.me/${NO_WA}?text=`+encodeURIComponent([`Salam ${NAMA}, saya berminat dengan ${b.s.id==='lain'?'servis anda':b.s.nama.toLowerCase()}.`,'',`Nama: ${v('na')}`,`Telefon: ${v('te')}`,b.s.borang==='niaga'&&`Jenis bisnes: ${v('jb')}`,b.s.borang==='majlis'&&`Pengantin: ${v('jb')}`,v('tj')&&`Tarikh: ${tkh()}`,$('pj')&&`Pakej: ${b.pakej||'belum pasti'}`,v('nt')&&`Butiran: ${v('nt')}`].filter(x=>x!==false&&x!==undefined&&x!==null&&(x!==''||1)).filter((x,i)=>x||i===1).join('\n'))};
$('ps').onchange=medan;$('fm').oninput=pautan;$('fm').onsubmit=e=>e.preventDefault();medan();
let dah='';$('ht').onclick=e=>{pautan();if(!$('fm').reportValidity()){e.preventDefault();return}if(!DB_URL||dah===$('ht').href)return;dah=$('ht').href;const b=butir(),s=$('st');s.hidden=false;s.textContent='Menghantar pertanyaan...';
 fetch(DB_URL+'/rest/v1/rpc/hantar_pesanan',{method:'POST',keepalive:true,headers:{apikey:DB_KEY,'content-type':'application/json'},body:JSON.stringify({p:{nama:v('na'),tel:v('te'),bisnes:b.bisnes,jenis:b.jenis,pakej:b.pakej,perlu:'',idea:b.idea}})}).then(r=>{if(!r.ok)throw 0;s.textContent='Pertanyaan diterima. Hantar mesej WhatsApp supaya kami boleh terus membalas.'}).catch(()=>{dah='';s.textContent='Pertanyaan belum masuk sistem. Hantar mesej WhatsApp dan kami balas di situ.'})};
$('tanya').href=`https://wa.me/${NO_WA}?text=`+encodeURIComponent(`Salam ${NAMA}, saya nak tanya.`);
{const s=new Set,o=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?s.add(x.target):s.delete(x.target));$('tanya').classList.toggle('n',!s.size)});o.observe($('hero'));o.observe($('tempah'))}
}
