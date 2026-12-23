/* ============ CUBA DENGAN NAMA KEDAI SENDIRI ============
   Dipanggil oleh setiap website contoh. Nama dan warna dipilih di website/ (atau ?kedai=Nama&warna=210 pada alamat).
   Disimpan dalam localStorage 'sr-cuba' supaya kekal bila pelanggan bertukar halaman. ?kedai= kosong = buang.
   T: [nama asal, pemboleh ubah warna utama (kosong = warna tak ditukar kerana warnanya sebahagian produk)] */
(()=>{
const WA='601156263643'; // sama dengan NO_WA dalam tetapan.js
const T={coklat:['Lemak'],bumbung:['Bumbung','--l'],padan:['Padan'],sidai:['Sidai'],wangi:['Larut','--e'],restoran:['Talam','--cl'],tuisyen:['Faham','--pen --pen2'],aircond:['Sejuk Semula','--merah'],butik:['Sembilan','--merah'],katering:['Periuk Besar','--emas --emas2'],barber:['Kerusi Tiga','--merah'],homestay:['Baruh','--senja'],kereta:['Pandu','--garisjalan']};
const k=(location.pathname.match(/\/([a-z]+)\/[^/]*$/)||[])[1],C=T[k];if(!C)return;const[ASAL,VW]=C;
let D=null;try{D=JSON.parse(localStorage.getItem('sr-cuba'))}catch{}
const q=new URLSearchParams(location.search);
if(q.has('kedai')){const n=q.get('kedai').trim().slice(0,28),h=parseInt(q.get('warna'));D=n?{n,h:isNaN(h)?null:h}:null;try{D?localStorage.setItem('sr-cuba',JSON.stringify(D)):localStorage.removeItem('sr-cuba')}catch{}
 q.delete('kedai');q.delete('warna');history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash)}
if(!D||!D.n)return;const N=D.n;

/* warna: kekalkan kecerahan dan ketepuan asal, tukar rona sahaja */
const lin=c=>(c/=255)<=.04045?c/12.92:((c+.055)/1.055)**2.4,gam=c=>Math.round(255*Math.min(1,Math.max(0,c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055)));
function rona(hex,h){const m=hex.trim().match(/^#([0-9a-f]{6})$/i);if(!m)return null;const v=parseInt(m[1],16),r=lin(v>>16),g=lin(v>>8&255),b=lin(v&255);
 const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),M=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 const L=.2104542553*l+.793617785*M-.0040720468*s,A=1.9779984951*l-2.428592205*M+.4505937099*s,B=.0259040371*l+.7827717662*M-.808675766*s;let c=Math.max(Math.hypot(A,B),.09);
 const keluar=c=>{const a=c*Math.cos(h*Math.PI/180),bb=c*Math.sin(h*Math.PI/180),l3=(L+.3963377774*a+.2158037573*bb)**3,m3=(L-.1055613458*a-.0638541728*bb)**3,s3=(L-.0894841775*a-1.291485548*bb)**3;
  return[4.0767416621*l3-3.3077115913*m3+.2309699292*s3,-1.2684380046*l3+2.6097574011*m3-.3413193965*s3,-.0041960863*l3-.7034186147*m3+1.707614701*s3]};
 let o=keluar(c);while(c>.02&&o.some(x=>x<-.001||x>1.001)){c-=.01;o=keluar(c)}return'#'+o.map(x=>gam(x).toString(16).padStart(2,'0')).join('')}
if(VW&&D.h!=null){const st=getComputedStyle(document.documentElement);VW.split(' ').forEach(v=>{const x=rona(st.getPropertyValue(v),D.h);if(x)document.documentElement.style.setProperty(v,x)})}

/* nama */
const besar=e=>{if(!e||e.dataset.srCuba)return;e.dataset.srCuba=1;const f=parseFloat(getComputedStyle(e).fontSize),nisbah=ASAL.length*1.25/N.length;
 if(nisbah<1){if(f>=28)e.style.fontSize=f*Math.max(.5,nisbah)+'px';else Object.assign(e.style,{fontSize:f*Math.max(.72,nisbah)+'px',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',maxWidth:'62vw',display:getComputedStyle(e).display==='inline'?'inline-block':'',verticalAlign:'bottom'})}};
const tukar=t=>{const s=t.nodeValue,x=s.trim();if(!x)return;
 if(x===ASAL){t.nodeValue=s.replace(ASAL,N);besar(t.parentElement)}
 else if(x.startsWith(ASAL+' ialah ')&&!t.parentElement.closest('[data-sr-nota]')){t.parentElement.dataset.srNota=1;t.nodeValue=s.replace(ASAL,`Nama ${N} dimasukkan sebagai contoh. ${ASAL}`)}};
const jalan=r=>{if(r.nodeType===3)return tukar(r);if(r.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(r.nodeName))return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode())if(!t.parentElement.closest('script,style,textarea,#sr-cuba'))tukar(t)};
if(document.title.startsWith(ASAL))document.title=N+document.title.slice(ASAL.length);
const mula=()=>{jalan(document.body);new MutationObserver(m=>m.forEach(x=>{x.addedNodes.forEach(jalan);if(x.type==='characterData')tukar(x.target)})).observe(document.body,{childList:true,subtree:true,characterData:true});tab()};

/* tab kecil di tepi kanan: tempah website ini, atau buang nama */
function tab(){const st=document.createElement('style');st.textContent=`#sr-cuba{position:fixed;z-index:2147483000;right:0;top:42%;font:600 14px/1.35 system-ui,sans-serif;color:#111}#sr-cuba>button{all:unset;cursor:pointer;writing-mode:vertical-rl;transform:rotate(180deg);background:#111;color:#fff;padding:12px 7px;border-radius:0 10px 10px 0;font-size:12px;letter-spacing:.02em;box-shadow:0 4px 18px #0004}#sr-cuba>button:focus-visible,#sr-cuba a:focus-visible,#sr-cuba [data-b]:focus-visible{outline:3px solid #ffb43a;outline-offset:2px}#sr-cuba div{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:min(300px,82vw);background:#fff;border-radius:14px;padding:16px;box-shadow:0 12px 40px #0006}#sr-cuba p{margin:0 0 12px}#sr-cuba a,#sr-cuba [data-b]{all:unset;cursor:pointer;display:block;text-align:center;padding:12px;border-radius:10px;margin-top:8px;box-sizing:border-box;width:100%}#sr-cuba a{background:#1aa34a;color:#fff}#sr-cuba [data-b]{background:#eee}`;document.head.append(st);
 const e=document.createElement('aside');e.id='sr-cuba';e.setAttribute('aria-label','Contoh untuk kedai anda');const pesan=encodeURIComponent(`Salam SR Creative.ai, saya nak website macam ${ASAL} (${location.href.split('?')[0]}) untuk kedai saya, ${N}.`);
 e.innerHTML=`<button aria-expanded="false">Untuk ${N.replace(/[<>&"]/g,'')}</button><div hidden><p>Ini contoh dengan nama ${N.replace(/[<>&"]/g,'')}. Nak website macam ni?</p><a href="https://wa.me/${WA}?text=${pesan}" target="_blank" rel="noopener">Tanya di WhatsApp</a><span data-b="buang" role="button" tabindex="0">Guna nama asal</span><span data-b="tutup" role="button" tabindex="0">Tutup</span></div>`;document.body.append(e);
 const b=e.firstChild,p=e.lastChild,buka=v=>{p.hidden=!v;b.setAttribute('aria-expanded',v)};b.onclick=()=>buka(p.hidden);
 const aksi=x=>{const t=x.target.closest('[data-b]');if(!t)return;if(t.dataset.b==='buang'){try{localStorage.removeItem('sr-cuba')}catch{}location.reload()}else{buka(false);b.focus()}};
 p.onclick=aksi;p.onkeydown=x=>{if(x.key==='Enter'||x.key===' '){x.preventDefault();aksi(x)}if(x.key==='Escape'){buka(false);b.focus()}}}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',mula):mula();
})();
