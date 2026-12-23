/* Menu digital: kategori, carian, troli ikut meja (?meja=5), pesanan dihantar ke WhatsApp. Data dalam window.MENU. */
(()=>{const M=window.MENU,$=s=>document.querySelector(s),rm=n=>'RM'+n.toFixed(2),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const q=new URLSearchParams(location.search),KEY='menu-'+M.slug;let meja=q.get('meja')||'';
let T={};try{T=JSON.parse(sessionStorage.getItem(KEY)||'{}')}catch(e){}
const simpan=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(T))}catch(e){}},I=Object.fromEntries(M.item.map(x=>[x.id,x]));
const PIL={};
const nota=t=>{let n=$('#nota');n.textContent=t;n.classList.add('ada');clearTimeout(nota.t);nota.t=setTimeout(()=>n.classList.remove('ada'),2400)};
/* papar meja */
const mj=()=>{$('#mj').textContent=meja?`Meja ${meja}`:'Bungkus'};mj();
/* senarai */
const K=[...new Set(M.item.map(x=>x.k))];
$('#tb').innerHTML=K.map((k,i)=>`<a href="#k${i}" data-i="${i}"${i?'':' aria-current="true"'}>${esc(k)}</a>`).join('');
const kad=x=>`<article class="it${x.habis?' hbs':''}" data-id="${x.id}"><img src="${x.g}" alt="" loading="lazy" width="400" height="400"><div class="tx"><h3>${esc(x.n)}</h3>${x.d?`<p>${esc(x.d)}</p>`:''}${x.pil?`<div class="pl" role="group" aria-label="Pilihan ${esc(x.n)}">${x.pil.map((p,i)=>`<button type="button" aria-pressed="${!i}" data-p="${esc(p)}">${esc(p)}</button>`).join('')}</div>`:''}<div class="hb"><b>${rm(x.h)}</b>${x.habis?'<span class="hs">Habis</span>':'<span class="qt"></span>'}</div></div></article>`;
$('#sn').innerHTML=K.map((k,i)=>`<section class="kt" id="k${i}"><h2>${esc(k)}</h2><div class="gr">${M.item.filter(x=>x.k===k).map(kad).join('')}</div></section>`).join('');
const jml=id=>Object.entries(T).filter(([k])=>k.split('|')[0]===id).reduce((a,[,v])=>a+v,0);
const qt=el=>{const id=el.dataset.id,n=jml(id),s=el.querySelector('.qt');if(!s)return;s.innerHTML=n?`<button type="button" class="kr" aria-label="Kurang">−</button><output>${n}</output><button type="button" class="tm" aria-label="Tambah">+</button>`:`<button type="button" class="tm" aria-label="Tambah ${esc(I[id].n)}">+</button>`};
const bar=()=>{const n=Object.values(T).reduce((a,b)=>a+b,0),j=Object.entries(T).reduce((a,[k,v])=>a+I[k.split('|')[0]].h*v,0);$('#br').hidden=!n;$('#bn').textContent=`${n} item`;$('#bj').textContent=rm(j);document.querySelectorAll('.it').forEach(qt);return j};
document.addEventListener('click',e=>{const p=e.target.closest('.pl button');if(p){p.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===p));return}
 const b=e.target.closest('.tm,.kr');if(!b)return;const it=b.closest('[data-id]');if(!it)return;const id=it.dataset.id;
 if(b.closest('.sh')){const k=it.dataset.k;T[k]=(T[k]||0)+(b.classList.contains('tm')?1:-1);if(T[k]<=0)delete T[k];simpan();bar();sh();return}
 if(b.classList.contains('tm')){const pv=it.querySelector('.pl [aria-pressed=true]')?.dataset.p;const k=id+(pv?'|'+pv:'');T[k]=(T[k]||0)+1;navigator.vibrate?.(10)}
 else{const k=Object.keys(T).reverse().find(k=>k.split('|')[0]===id);if(k){T[k]--;if(!T[k])delete T[k]}}
 simpan();bar()});
/* carian */
$('#cr')?.addEventListener('input',e=>{const v=e.target.value.trim().toLowerCase();document.querySelectorAll('.it').forEach(a=>a.hidden=v&&!I[a.dataset.id].n.toLowerCase().includes(v));document.querySelectorAll('.kt').forEach(s=>s.hidden=!s.querySelector('.it:not([hidden])'))});
/* tab ikut skrol */
const tb=[...$('#tb').children];const io=new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){const i=x.target.id.slice(1);tb.forEach(a=>a.toggleAttribute('aria-current',a.dataset.i===i));tb[i].scrollIntoView({inline:'center',block:'nearest'})}}),{rootMargin:'-40% 0px -55% 0px'});document.querySelectorAll('.kt').forEach(s=>io.observe(s));
/* troli */
const dl=$('#tr');
const sh=()=>{const r=Object.entries(T);if(!r.length){dl.close();return}$('#ts').innerHTML=r.map(([k,v])=>{const[id,p]=k.split('|'),x=I[id];return `<li data-id="${id}" data-k="${esc(k)}"><div><b>${esc(x.n)}</b>${p?`<span>${esc(p)}</span>`:''}</div><span class="qt"><button type="button" class="kr" aria-label="Kurang">−</button><output>${v}</output><button type="button" class="tm" aria-label="Tambah">+</button></span><em>${rm(x.h*v)}</em></li>`}).join('');$('#tj').textContent=rm(bar());$('#tm').value=meja};
$('#br').addEventListener('click',()=>{sh();dl.showModal()});$('#tt').addEventListener('click',()=>dl.close());
$('#tm').addEventListener('input',e=>{meja=e.target.value.replace(/\D/g,'').slice(0,3);mj()});
$('#hp').addEventListener('click',()=>{const r=Object.entries(T);if(!r.length)return;const j=bar(),l=r.map(([k,v])=>{const[id,p]=k.split('|');return `${v} x ${I[id].n}${p?` (${p})`:''}  ${rm(I[id].h*v)}`}).join('\n'),nt=$('#nt').value.trim();
 const t=`Salam SR Creative.ai, ini pesanan cubaan dari contoh menu digital ${M.nama}.\n\n${meja?'Meja '+meja:'Bungkus'}\n${l}\n\nJumlah: ${rm(j)}${nt?'\nNota: '+nt:''}`;
 window.open(`https://wa.me/${M.wa}?text=${encodeURIComponent(t)}`,'_blank');T={};simpan();bar();dl.close();$('#nt').value='';nota('Pesanan dihantar. Dapur akan sediakan.')});
bar();
})();
