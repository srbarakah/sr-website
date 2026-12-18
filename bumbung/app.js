// Bumbung. Tukar barang, harga, saiz habis dan kedudukan tanda di sini. Bingkai (t/ telefon, d/ komputer) dan warna kasut dibuat oleh aset/bumbung.py
const BARANG={
 atap:{nama:'Kasut Atap',harga:329,saiz:['40','41','42','43','44','45'],habis:{merah:['45'],lumut:['40'],nila:[],arang:['42','43']},ayat:'Suede dan kulit, tapak getah beralun.'},
 tangki:{nama:'Tee Tangki Air',harga:79,saiz:['S','M','L','XL'],habis:[],ayat:'Kapas tebal 260 gsm, potongan lebar.'},
 penyidai:{nama:'Seluar Penyidai',harga:149,saiz:['28','30','32','34','36'],habis:['28'],ayat:'Kapas drill, kaki lebar, poket dalam.'},
 lampu:{nama:'Tee Lampu Jalan',harga:79,saiz:['S','M','L','XL'],habis:['M'],ayat:'Kelabu arang, lembut macam dah basuh sepuluh kali.'},
 koridor:{nama:'Jean Koridor',harga:169,saiz:['28','30','32','34','36'],habis:[],ayat:'Denim 13 oz, jatuh lurus atas kasut.'}};
const WARNA=[['merah','Merah Atap','#a8382b'],['lumut','Hijau Lumut','#2f7548'],['nila','Biru Tangki','#2561b5'],['arang','Hitam Aspal','#2a3033']];
// hentian, id, x, y (0 hingga 1 pada gambar segi empat), kiri?
const TANDA=[[1,'tangki',.545,.43],[1,'penyidai',.43,.60,1],[1,'atap',.585,.80],[2,'lampu',.525,.44],[2,'koridor',.49,.66,1],[2,'atap',.545,.85]];
const N=142,HENTI=[0,47,94,141],JAL=[.3,1.35,.7,1.2,.7,1.4,.65];// skrin: tahan, terbang, tahan, terbang, tahan, terbang, tahan
const PERCUMA=200,POS=8;
const $=s=>document.getElementById(s),rm=n=>'RM'+n.toLocaleString('en-MY'),had=(v,a,b)=>Math.max(a,Math.min(b,v)),DIAM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,C,lebar,f=0,tuju=0,kotor=true,warna='merah',dulu=null,tw=0,folder='';

/* filem licin (gerak.js). Kalau telefon tidak menyokongnya, guna bingkai webp seperti biasa */
let LY=null,FL=null,MT=1;try{if(window.Gerak?.boleh)LY=new Gerak.Layar($('cv'))}catch{}
function jatuh(){if(!LY)return;LY=FL=null;const a=$('cv'),b=a.cloneNode();a.replaceWith(b);folder='';ukur()}
function filem(){FL=new Gerak.Filem(LY.gl,folder,{maks:lebar?20:24,poster:[0,`${folder}/000.webp`],ringan:folder+'-r',sedia:()=>{FL?.gagal?jatuh():kotor=true}});const F=FL;FL.janji.then(()=>F===FL&&hangat(),jatuh)}
/* gambar warna lain dibuka satu demi satu selepas filem siap, supaya tak berebut masa mula-mula buka */
let hg=0;async function hangat(){Gerak.perlahan(()=>{MT=.62;ukur()});if(hg)return;hg=1;for(const w of WARNA){await new Promise(r=>setTimeout(r,700));lapis(w[0])}}
/* bingkai: muat jarang dahulu, kemudian rapat */
let B=[],cache=new Map,giliran=0;const LAP={};
function mulaMuat(){const g=++giliran;B=[];cache.forEach(b=>b.close?.());cache.clear();const s=new Set([0,47,94,141]);for(const l of[12,6,3,2,1])for(let i=0;i<N;i+=l)s.add(i);const q=[...s];let k=0;
 const satu=async()=>{while(k<q.length&&g==giliran){const i=q[k++];try{const b=await(await fetch(`${folder}/${String(i).padStart(3,'0')}.webp`)).blob();if(g!=giliran)return;B[i]=b;if(Math.abs(i-f)<14)kotor=true}catch{}}};for(let i=0;i<6;i++)satu()}
const nyah=async i=>{if(cache.has(i)||!B[i])return;cache.set(i,null);const g=giliran;try{const b=await createImageBitmap(B[i]);if(g!=giliran)return b.close();cache.set(i,b);kotor=true}catch{cache.delete(i)}
 if(cache.size>26)for(const[k,v]of cache)if(v&&Math.abs(k-f)>15&&!HENTI.includes(k)){v.close();cache.delete(k);if(cache.size<=22)break}};
function dekatB(t){for(let d=0;d<N;d++)for(const j of d?[t-d,t+d]:[t])if(cache.get(j))return cache.get(j);return null}
function lapis(w){if(w=='merah')return null;const k=folder+w;if(!LAP[k]){const im=new Image;im.src=`${folder}/w-${w}.webp`;LAP[k]={im};im.decode().then(()=>{if(LY){const g=LY.gl,t=FL.tekstur();g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);LAP[k].im2=t}LAP[k].ok=1;kotor=true})}return LAP[k].ok?LY?LAP[k].im2:LAP[k].im:null}

let M={};// peta gambar ke skrin
function ukur(){W=innerWidth;H=$('pt').clientHeight;const l=W>=800;lebar=l;const cw=l?Math.min(H*1.12,W*.64):W;$('pt').style.setProperty('--cw',cw+'px');C={w:cw,h:H,x:W-cw};const c=$('cv'),d=Math.min(devicePixelRatio||1,(LY?l?1.5:2:l?2:2.5)*MT);c.width=cw*d;c.height=H*d;C.d=d;
 // telefon: bingkai 0.6 lebar, bermula 0.204; komputer: segi empat penuh
 const iw=l?1:.6,i0=l?0:.2042,fx=l?.5:.508;const s=Math.max(H,cw/iw);let ox=cw/2-fx*s;ox=had(ox,cw-(i0+iw)*s,-i0*s);M={s,ox,oy:(H-s)/2,i0,iw};
 const n=l?'d':'t';if(n!=folder){folder=n;LY?filem():mulaMuat()}TT.forEach((b,i)=>{const[,,x,y]=TANDA[i];const q=C.x+M.ox+x*s,bw=b.offsetWidth-14;b.style.left=(b.className.includes('k')?Math.max(q,C.x+bw):Math.min(q,W-bw))+'px';b.style.top=M.oy+y*s+'px'});kotor=true}

const AD=360/141;
function lukisGL(){const t=FL.dapat(f*AD);if(!t)return false;const a=had((f-138.5)/2,0,1),o={w:C.w,h:H,t,kotak:[M.ox+M.i0*M.s,M.oy,M.iw*M.s,M.s],latar:[.725,.54,.353]};
 if(a>0){if(dulu!=null&&tw<1){o.c=lapis(dulu);o.ca=a;o.d=lapis(warna)||t[0];o.da=a;o.O=[M.ox+.505*M.s,M.oy+.48*M.s,Math.hypot(C.w,H)*.62*tw*tw]}else{o.c=lapis(warna);o.ca=a}}LY.lukis(o);return true}
function lukis(){if(LY)return FL&&lukisGL();const x=$('cv').getContext('2d'),t=Math.round(f);x.setTransform(C.d,0,0,C.d,0,0);const b=dekatB(t);if(!b)return false;const r=[M.ox+M.i0*M.s,M.oy,M.iw*M.s,M.s];x.drawImage(b,...r);
 const a=had((f-138.5)/2,0,1);if(a>0){const L=w=>{const q=lapis(w);if(q)x.drawImage(q,...r)};x.globalAlpha=a;if(dulu!=null&&tw<1){L(dulu);if(dulu=='merah'&&cache.get(141))x.drawImage(cache.get(141),...r);const R=Math.hypot(C.w,H)*.62*tw*tw;x.save();x.beginPath();x.arc(M.ox+.505*M.s,M.oy+.48*M.s,R,0,7);x.clip();warna=='merah'?cache.get(141)&&x.drawImage(cache.get(141),...r):L(warna);x.restore()}else L(warna);x.globalAlpha=1}return true}

/* skrol ke bingkai */
const JUM=JAL.reduce((a,b)=>a+b);
function dari(y){let p=had(y,0,1)*JUM,a=0;for(let i=0;i<7;i++){if(p<=JAL[i]||i==6){if(i%2==0)return HENTI[i/2];const u=had(p/JAL[i],0,1),e=u*u*(3-2*u)*.6+u*.4;a=(i-1)/2;return HENTI[a]+(HENTI[a+1]-HENTI[a])*e}p-=JAL[i]}}
const pusat=s=>{let a=0;for(let i=0;i<s*2;i++)a+=JAL[i];return(a+JAL[s*2]/2)/JUM};
const jarak=()=>$('terbang').offsetHeight-H;
function pergi(s){scrollTo({top:$('terbang').offsetTop+(s?pusat(s):0)*jarak(),behavior:DIAM?'auto':'smooth'})}
const K=[0,1,2,3].map(i=>$('k'+i));
function teks(){const y=f;K.forEach((e,i)=>{const d=y-HENTI[i],a=i?1-had((Math.abs(d)-3)/6,0,1):1-had((d-2)/13,0,1);e.style.opacity=a;e.style.visibility=a>.01?'visible':'hidden';e.style.transform=`translateY(${DIAM?0:i?-d*3:-d*9}px)`});
 $('pt').style.setProperty('--g',had((y-30)/14,0,1));$('pt').classList.toggle('mlm',y>104);TT.forEach((b,i)=>b.classList.toggle('a',Math.abs(y-HENTI[TANDA[i][0]])<2.2));$('wr').classList.toggle('a',y>138);$('sk').classList.toggle('x',y>3);document.body.classList.toggle('lalu',y>12);document.body.classList.toggle('malam',y>104)}
let lt=0;function jalan(t){const dt=Math.min(.05,(t-lt)/1000);lt=t;const el=$('terbang');document.body.classList.toggle('bawah',scrollY>el.offsetTop+el.offsetHeight-60);tuju=dari((scrollY-el.offsetTop)/jarak());const d=tuju-f;if(Math.abs(d)>.004){f+=DIAM?d:d*(1-Math.exp(-dt*10));kotor=true}else if(f!=tuju){f=tuju;kotor=true}
 if(dulu!=null&&tw<1){tw=Math.min(1,tw+dt/(DIAM?.01:.75));kotor=true;if(tw==1)dulu=null}
 if(kotor&&scrollY<el.offsetTop+el.offsetHeight){kotor=false;const n=Math.round(f),a=tuju>=f?1:-1;if(LY)FL?.minta(f*AD,a);else{nyah(n);for(let i=1;i<9;i++)nyah(n+i*a);nyah(n-a);nyah(n-2*a);for(const h of HENTI)if(Math.abs(h-n)<30)nyah(h)}lukis();teks()}requestAnimationFrame(jalan)}

/* warna */
const nw=w=>WARNA.find(q=>q[0]==w)[1],gmb=(i,w)=>`g/${i=='atap'?'atap-'+w:i}.webp`;
const butir=(w,p)=>WARNA.map(([id,n,h])=>`<button type="button" class="wb" data-w="${id}" style="--w:${h}" aria-label="${n}" aria-pressed="${id==w}"></button>`).join('');
async function tukar(w){if(w==warna)return;const l=w!='merah'&&(lapis(w),LAP[folder+w].im);if(l)await l.decode().catch(()=>{});dulu=warna;warna=w;tw=0;kotor=true;tulisWarna()}
function tulisWarna(){$('wr').innerHTML=butir(warna);$('wn').textContent=nw(warna);$('bw').textContent=`${nw(warna)}, ${rm(BARANG.atap.harga)}`;const i=document.querySelector('#sm img');if(i)i.src=gmb('atap',warna)}
$('wr').onclick=e=>{const b=e.target.closest('.wb');if(b){tukar(b.dataset.w).then(()=>document.querySelector(`#wr [data-w=${warna}]`)?.focus({preventScroll:true}))}};

/* tanda pada baju */
const TT=TANDA.map(([s,id,,,k])=>{const b=document.createElement('button');b.className=k?'k':'';b.innerHTML=`<i></i><span>${BARANG[id].nama}<small>${rm(BARANG[id].harga)}</small></span>`;b.onclick=()=>saiz(id);$('tt').append(b);return b});

/* saiz */
let P={};
function saiz(id){P={id,w:warna};$('sh').textContent=BARANG[id].nama;isi();$('d1').showModal()}
function isi(){const o=BARANG[P.id],k=P.id=='atap',h=k?o.habis[P.w]:o.habis;$('si').src=gmb(P.id,P.w);$('sx').innerHTML=`<b>${rm(o.harga)}</b><br>${k?nw(P.w)+'. ':''}${o.ayat}`;$('sw').innerHTML=k?butir(P.w):'';$('sw').hidden=!k;if(h.includes(P.s))P.s=null;
 $('sz').style.gridTemplateColumns=`repeat(${o.saiz.length},1fr)`;$('sz').innerHTML=o.saiz.map(s=>`<button type="button" data-s="${s}" aria-pressed="${s==P.s}" ${h.includes(s)?`disabled aria-label="${s}, habis"`:''}>${s}</button>`).join('');$('mb').disabled=!P.s;$('mb').textContent=P.s?`Masukkan beg, ${rm(o.harga)}`:'Pilih saiz dulu'}
$('sz').onclick=e=>{const b=e.target.closest('button');if(b){P.s=b.dataset.s;isi();document.querySelector(`#sz [data-s="${P.s}"]`).focus()}};$('sw').onclick=e=>{const b=e.target.closest('.wb');if(b){P.w=b.dataset.w;isi();tukar(P.w)}};$('as').onclick=()=>saiz('atap');$('sk').onclick=()=>pergi(1);

/* beg */
let BG=[];try{BG=JSON.parse(sessionStorage.bumbung||'[]').filter(b=>BARANG[b.id])}catch{}
function beg(){try{sessionStorage.bumbung=JSON.stringify(BG)}catch{}$('bl').textContent=BG.length;const j=BG.reduce((a,b)=>a+BARANG[b.id].harga,0),p=j>=PERCUMA?0:POS;
 $('bi').innerHTML=BG.length?BG.map((b,n)=>{const o=BARANG[b.id];return`<li><img src="${gmb(b.id,b.w)}" alt=""><span><b>${o.nama}</b>${b.id=='atap'?nw(b.w)+', ':''}${b.s}, ${rm(o.harga)}</span><button type="button" data-n="${n}" aria-label="Buang ${o.nama}">Buang</button></li>`}).join(''):'<li class="kg">Kosong lagi. Naik bumbung dulu, pilih satu.</li>';
 $('jm').innerHTML=BG.length?`<p><span>Pos</span><span>${p?rm(p):'Percuma'}</span></p><p class="t"><span>Jumlah</span><span>${rm(j+p)}</span></p>`:'';$('by').hidden=!BG.length;$('bn').textContent=''}
$('mb').onclick=()=>{BG.push({id:P.id,s:P.s,w:P.w});$('d1').close();beg();const b=$('bg');b.classList.remove('up');void b.offsetWidth;b.classList.add('up');$('d2').showModal()};
$('bi').onclick=e=>{const b=e.target.closest('button');if(b){BG.splice(+b.dataset.n,1);beg()}};$('bg').onclick=()=>{beg();$('d2').showModal()};$('by').onclick=()=>$('bn').textContent='Ini laman contoh, jadi bayaran belum disambungkan. Untuk kedai sebenar, FPX dan kad masuk di sini.';
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target==d)d.close()});

$('sm').innerHTML=Object.entries(BARANG).map(([id,o])=>`<li><button data-i="${id}"><span><img src="${gmb(id,warna)}" alt="" loading="lazy"></span><b>${o.nama}</b>${rm(o.harga)}</button></li>`).join('');$('sm').onclick=e=>{const b=e.target.closest('button');if(b)saiz(b.dataset.i)};
tulisWarna();beg();ukur();Gerak.stabil($('pt'),ukur);requestAnimationFrame(jalan);document.fonts?.ready.then(ukur);if(!LY)addEventListener('load',()=>setTimeout(hangat,4000));
