// Padan. Tukar barang, harga dan saiz di sini sahaja. Gambar dalam g/: <id>.webp depan, <id>-b.webp belakang, letak.json kedudukan (dibuat oleh aset/padan.py)
const BARIS=[
 {nama:'Baju',saiz:['S','M','L','XL'],y:430,isi:[
  {id:'nila',nama:'Hoodie Teh Ikat',harga:189,habis:['S'],warna:'#2446b8'},
  {id:'kapur',nama:'Tee Kucing Kedai',harga:89,habis:[],warna:'#ee6a1c',butang:'#15161a'},
  {id:'bengkel',nama:'Jaket Bengkel',harga:259,habis:['XL'],warna:'#b02c20'},
  {id:'jersi',nama:'Jersi Nombor 7',harga:139,habis:[],warna:'#f08ba3',butang:'#1f2f6b',teks:'#15161a'},
  {id:'batik',nama:'Batik Raya',harga:159,habis:['M'],warna:'#dc9b1b',butang:'#15161a',teks:'#15161a'}]},
 {nama:'Seluar',saiz:['28','30','32','34','36'],y:1250,isi:[
  {id:'kargo',nama:'Kargo Batu',harga:169,habis:['28']},{id:'jean',nama:'Jean Longgar',harga:179,habis:[]},
  {id:'trek',nama:'Trek Malam',harga:129,habis:['36']},{id:'tukang',nama:'Seluar Tukang',harga:189,habis:[]}]},
 {nama:'Kasut',saiz:['40','41','42','43','44','45'],y:1745,isi:[
  {id:'petak',nama:'Kasut Petak',harga:299,habis:['45']},{id:'koko',nama:'Suede Kopi',harga:319,habis:['40','41']},
  {id:'perak',nama:'Larian Perak',harga:349,habis:[]},{id:'hitam',nama:'Kulit Hitam',harga:339,habis:['42']}]}];
const SET=[['m3','Budak bengkel','bengkel','tukang','hitam'],['m2','Lepak mamak','kapur','jean','koko'],['m1','Tangga flat','nila','kargo','petak'],['m5','Jalan pekan','batik','tukang','koko'],['m4','Futsal petang','jersi','trek','perak']];
const POS=8;
const $=s=>document.getElementById(s),rm=n=>'RM'+n.toLocaleString('en-MY'),mod=(a,n)=>((a%n)+n)%n,had=(v,a,b)=>Math.max(a,Math.min(b,v)),DIAM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const g=(id,b)=>`g/${id}${b?'-b':''}.webp`,SEMUA={};BARIS.forEach((r,i)=>r.isi.forEach((o,j)=>SEMUA[o.id]={...o,r:i,j}));
let L={},W,H,dpr,k,cx,y0,S,lebar,sisi=0,pusing=null,kotor=true,sentuh=false;
const R=BARIS.map(()=>({p:0,v:0,t:0,s:0,sv:0,m:'',i:0}));
(new URLSearchParams(location.search).get('p')||'nila.kargo.petak').split('.').forEach(id=>{const o=SEMUA[id];if(o)R[o.r].p=R[o.r].t=R[o.r].i=o.j});
const pilih=i=>BARIS[i].isi[R[i].i],jumlah=()=>BARIS.reduce((a,_,i)=>a+pilih(i).harga,0);

/* gambar dan bayang lampu flash */
const I={},panas=[];
function muat(id,b){const n=id+(b?'-b':'');return I[n]||(I[n]=(async()=>{const q=14,[,,w,h]=L[n],z=Math.min(1,k*dpr*1.05),bl=await(await fetch(g(id,b))).blob();let im;try{im=await createImageBitmap(bl,{resizeWidth:Math.round(w*z),resizeHeight:Math.round(h*z),resizeQuality:'high'})}catch{im=new Image;im.src=URL.createObjectURL(bl);await im.decode()}const c=document.createElement('canvas'),pd=6;c.width=w/q+pd*2;c.height=h/q+pd*2;const x=c.getContext('2d');const kc=document.createElement('canvas');kc.width=w/q;kc.height=h/q;kc.getContext('2d').drawImage(im,0,0,kc.width,kc.height);
 for(let a=0;a<12;a++){const t=a*Math.PI/6;x.globalAlpha=.16;x.drawImage(kc,pd+Math.cos(t)*1.5,pd+Math.sin(t)*1.5,w/q,h/q)}x.globalAlpha=1;x.globalCompositeOperation='source-in';x.fillStyle='#23262e';x.fillRect(0,0,c.width,c.height);
 I[n].ok={im,c,q,pd};panas.push(im);kotor=true;return I[n].ok})())}

/* nombor gergasi */
const AG=[...document.querySelectorAll('.ag')].map(e=>{e.innerHTML='<span>'+[...'0123456789'].map(n=>`<i>${n}</i>`).join('')+'</span>';return e.firstChild});let ai=0;
function tulis(){const n=String(jumlah()).padStart(3,'0');AG.forEach((e,i)=>e.style.transform=`translateY(${-n[i]*10}%)`);
 const o=pilih(0),s=document.documentElement.style;s.setProperty('--n',o.warna);s.setProperty('--c',o.butang||o.warna);s.setProperty('--nt',o.teks||'#fff');
 BR.forEach((b,i)=>{const p=pilih(i);b.querySelector('p').innerHTML=`<b>${p.nama}</b>${rm(p.harga)}`});$('as').textContent=`Ambil set, ${rm(jumlah())}`;
 clearTimeout(tulis.t);tulis.t=setTimeout(()=>$('ck').textContent=BARIS.map((_,i)=>pilih(i).nama).join(', ')+', '+rm(jumlah()),700)}

const BR=BARIS.map((r,i)=>{const d=document.createElement('div');d.className='b';d.innerHTML=`<p></p><button class="k" aria-label="${r.nama} sebelum"></button><button class="n" aria-label="${r.nama} seterusnya"></button>`;d.querySelector('.k').onclick=()=>langkah(i,-1);d.querySelector('.n').onclick=()=>langkah(i,1);$('br').append(d);return d});

let MT=1,ms=[],jl=false;
function ukur(){const e=$('pentas');W=e.clientWidth;H=e.clientHeight;dpr=Math.min(devicePixelRatio||1,2)*MT;const c=$('cv');c.width=W*dpr;c.height=H*dpr;lebar=W>=800;const al=$('al').offsetHeight,no=$('no').style;
 if(lebar){k=(H*.955-26)/1905;cx=W-Math.max(W*.285,440*k+210);y0=20;S=1050*k;const nw=cx-300*k-W*.03,fs=Math.min(nw/1.95,(H-al-130)/.8);Object.assign(no,{fontSize:fs+'px',top:88+'px',left:W*.028+'px',width:fs*1.95+'px',height:fs*.8+'px',right:'auto'})}
 else{const fs=Math.min(W/2.32,H*.215),cap=fs*.74,top=58;k=(H-al-top-cap*.56-12)/1905;k=Math.min(k,W/1120);y0=H-al-8-1905*k;cx=W/2;S=W*.86;Object.assign(no,{fontSize:fs+'px',top:top+'px',left:0,width:'100%',height:fs*.8+'px'})}
 document.querySelectorAll('.ag').forEach(a=>{a.style.height='100%';a.firstChild.style.top=parseFloat(no.fontSize)*-.105+'px'});
 BR.forEach((b,i)=>{b.style.top=y0+(!i&&!lebar&&k<.25?600:BARIS[i].y)*k+'px';});$('pt').style.top=y0+1400*k+'px';$('pt').style.left=cx+'px';kotor=true}

function lukis(){const x=$('cv').getContext('2d');x.setTransform(1,0,0,1,0,0);const pn=panas.shift();if(pn){x.drawImage(pn,0,0,1,1);if(panas.length)setTimeout(()=>kotor=true)}x.clearRect(0,0,1e5,1e5);x.setTransform(dpr,0,0,dpr,0,0);
 const f=x.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,'#1a1d2470');f.addColorStop(.6,'#1a1d2430');f.addColorStop(1,'#1a1d2400');x.save();x.translate(cx+14*k,y0+1888*k);x.scale(330*k,42*k);x.fillStyle=f;x.fillRect(-1,-1,2,2);x.restore();
 for(const lap of[0,1])for(const i of[2,1,0]){const r=R[i],B=BARIS[i].isi,n=B.length,a=Math.floor(r.p);let th=sisi*Math.PI;if(pusing)th=pusing.dari*Math.PI+Math.PI*pusing.e[i];const bl=Math.cos(th)<0,c=Math.max(.03,Math.abs(Math.cos(th)));
  for(const j of[a,a+1]){const d=j-r.p;if(Math.abs(d)>=.98)continue;const id=B[mod(j,n)].id,o=muat(id,bl).ok||I[id]?.ok;if(!o)continue;const nm=I[id+(bl?'-b':'')]?.ok?id+(bl?'-b':''):id,[X,Y,w,h]=L[nm];
   x.save();x.globalAlpha=1-had((Math.abs(d)-(lebar?.2:.45))/.5,0,1);x.translate(cx+d*S,y0+Y*k);x.transform(1,0,r.s,1,0,0);x.scale(k*c,k);
   if(!lap){x.globalAlpha*=.42;x.drawImage(o.c,X-500+34-o.pd*o.q,20-o.pd*o.q,w+o.pd*2*o.q,h+o.pd*2*o.q)}else x.drawImage(o.im,X-500,0,w,h);x.restore()}}}

let lalu=0;
function jalan(t){if(jl&&MT===1&&t>9000&&t-lalu<200){ms.push(t-lalu);if(ms.length>=50){ms.sort((a,b)=>a-b);if(ms[25]>24){MT=.65;ukur()}ms=[]}}const dt=Math.min(.032,(t-lalu)/1000||.016);lalu=t;let hidup=kotor;
 R.forEach((r,i)=>{const p0=r.p;if(r.m=='kocok'){const u=had((t-r.mt)/r.md,0,1),e=1-Math.pow(1-u,4);r.p=r.ma+(r.t-r.ma)*e+(u<1?Math.sin(u*Math.PI)*.0:0);r.v=(r.p-p0)/dt;if(u>=1){r.m='';r.p=r.t;r.v=0;r.sv+=Math.sign(r.t-r.ma)*1.1}}
  else if(r.m!='tarik'){const a=(r.t-r.p)*190-r.v*21;r.v+=a*dt;r.p+=r.v*dt;if(Math.abs(r.t-r.p)<.0006&&Math.abs(r.v)<.004){r.p=r.t;r.v=0}}
  const mt=had(r.v*(lebar?.02:.028),-.16,.16);r.sv+=((mt-r.s)*150-r.sv*10)*dt;r.s+=r.sv*dt;
  const n=BARIS[i].isi.length,j=mod(Math.round(r.p),n);if(j!=r.i){r.i=j;tulis()}
  if(r.v||r.m||Math.abs(r.s)>.0004||Math.abs(r.sv)>.004)hidup=true;else r.s=r.sv=0});
 if(pusing){hidup=true;let siap=true;pusing.e=pusing.e.map((_,i)=>{const u=had((t-pusing.t-i*90)/620,0,1);if(u<1)siap=false;return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2});if(siap){sisi=1-pusing.dari;pusing=null}}
 jl=hidup;if(hidup){kotor=false;lukis()}requestAnimationFrame(jalan)}

const tahu=()=>{if(!sentuh){sentuh=true;$('pt').classList.add('x')}};
function langkah(i,d){tahu();R[i].m='';R[i].t=Math.round(R[i].t)+d}
function pergi(i,j){const r=R[i],n=BARIS[i].isi.length;let d=mod(j-Math.round(r.t),n);if(d>n/2)d-=n;r.m='';r.t=Math.round(r.t)+d}
async function balik(){if(pusing)return;tahu();if(!sisi)await Promise.all(BARIS.map((_,i)=>muat(pilih(i).id,1)));if(DIAM){sisi=1-sisi;kotor=true}else pusing={t:performance.now(),dari:sisi,e:[0,0,0]};$('pu').textContent=(pusing?pusing.dari:1-sisi)?'Tengok belakang':'Tengok depan'}
function kocok(ke){const t=performance.now();R.forEach((r,i)=>{const n=BARIS[i].isi.length;let j=ke?ke[i]:Math.floor(Math.random()*n);if(!ke&&j==r.i)j=mod(j+1,n);const a=Math.round(r.p);r.t=a+mod(j-a,n)+n*(1+(ke?0:1));if(DIAM){r.p=r.t;return}Object.assign(r,{m:'kocok',ma:r.p,mt:t,md:1000+i*380})})}

/* jari */
const c=$('cv');let T=null;
c.onpointerdown=e=>{const y=(e.offsetY-y0)/k,i=y<940?0:y<1640?1:2;T={i,x:e.clientX,y:e.clientY,p:R[i].p,s:[[e.timeStamp,e.clientX]],g:false}};
c.onpointermove=e=>{if(!T)return;const dx=e.clientX-T.x,r=R[T.i];if(!T.g){if(Math.abs(dx)<7)return;T.g=true;T.x=e.clientX;T.p=r.p;r.m='tarik';c.setPointerCapture(e.pointerId);c.classList.add('p');tahu();return}
 const n=T.p-(e.clientX-T.x)/S;T.s.push([e.timeStamp,e.clientX]);while(T.s.length>2&&e.timeStamp-T.s[0][0]>90)T.s.shift();const[a,b]=[T.s[0],T.s.at(-1)];r.v=b[0]>a[0]?-(b[1]-a[1])/S/(b[0]-a[0])*1000:0;r.p=n};
const lepas=e=>{if(!T)return;const r=R[T.i];c.classList.remove('p');if(T.g){if(e.timeStamp-T.s.at(-1)[0]>80)r.v=0;r.m='';const a=Math.round(T.p);r.t=had(Math.round(r.p+r.v*.16),a-2,a+2);r.v=had(r.v,-9,9)}else if(e.type=='pointerup'&&Math.abs(e.clientX-cx)<480*k)balik();T=null};
c.onpointerup=lepas;c.onpointercancel=lepas;
$('pu').onclick=balik;$('kc').onclick=()=>{tahu();kocok()};
const kata=s=>{const m=$('ms');m.textContent=s;m.classList.add('a');clearTimeout(kata.t);kata.t=setTimeout(()=>m.classList.remove('a'),2200)};
$('ks').onclick=async()=>{const u=location.origin+location.pathname+'?p='+BARIS.map((_,i)=>pilih(i).id).join('.');try{if(navigator.share)await navigator.share({title:'Padan',text:'Okay tak aku pakai ni?',url:u});else{await navigator.clipboard.writeText(u);kata('Pautan dah disalin')}}catch(e){if(e.name!='AbortError')kata('Tak dapat salin pautan')}};

/* saiz */
let PS={},KP=[];
function saiz(ids){KP=ids;PS={};$('sz').innerHTML=ids.map(id=>{const o=SEMUA[id],r=BARIS[o.r];return`<div class="sb" role="group" aria-label="Saiz ${o.nama}"><img src="${g(id)}" alt=""><p><span>${o.nama}</span><span>${rm(o.harga)}</span></p><div>${r.saiz.map(s=>`<button type="button" data-i="${id}" data-s="${s}" aria-pressed="false" ${o.habis.includes(s)?'disabled aria-label="'+s+', habis"':''}>${s}</button>`).join('')}</div></div>`}).join('');kira();$('d1').showModal()}
function kira(){const a=Object.keys(PS),n=a.length,b=$('mb');b.disabled=!n;b.textContent=!n?'Pilih saiz dulu':`Masukkan ${KP.length==1?'beg':n==KP.length?'satu set':n+' barang'}, ${rm(a.reduce((s,i)=>s+SEMUA[i].harga,0))}`}
$('sz').onclick=e=>{const b=e.target.closest('button');if(!b)return;const{i,s}=b.dataset;if(PS[i]==s)delete PS[i];else PS[i]=s;b.parentNode.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',PS[i]==q.dataset.s));kira()};
$('as').onclick=()=>saiz(BARIS.map((_,i)=>pilih(i).id));

/* beg */
let BG=[];try{BG=JSON.parse(sessionStorage.padan||'[]').filter(b=>SEMUA[b.i])}catch{}
function beg(){try{sessionStorage.padan=JSON.stringify(BG)}catch{}$('bl').textContent=BG.length;const j=BG.reduce((a,b)=>a+SEMUA[b.i].harga,0),set=[0,1,2].every(r=>BG.some(b=>SEMUA[b.i].r==r)),p=set?0:POS;
 $('bi').innerHTML=BG.length?BG.map((b,n)=>{const o=SEMUA[b.i];return`<li><img src="${g(b.i)}" alt=""><span><b>${o.nama}</b>Saiz ${b.s}, ${rm(o.harga)}</span><button type="button" data-n="${n}" aria-label="Buang ${o.nama}">Buang</button></li>`}).join(''):'<li class="kg">Kosong lagi. Padan satu set dulu.</li>';
 $('jm').innerHTML=BG.length?`<p><span>Pos</span><span>${p?rm(p):'Percuma'}</span></p><p class="t"><span>Jumlah</span><span>${rm(j+p)}</span></p>`:'';$('by').hidden=!BG.length;$('bn').textContent=''}
$('mb').onclick=()=>{for(const i in PS)BG.push({i,s:PS[i]});$('d1').close();beg();const b=$('bg');b.classList.remove('up');void b.offsetWidth;b.classList.add('up');$('d2').showModal()};
$('bi').onclick=e=>{const b=e.target.closest('button');if(b){BG.splice(+b.dataset.n,1);beg()}};$('bg').onclick=()=>{beg();$('d2').showModal()};$('by').onclick=()=>$('bn').textContent='Ini laman contoh, jadi bayaran belum disambungkan. Untuk kedai sebenar, FPX dan kad masuk di sini.';
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target==d)d.close()});

/* set pilihan dan semua barang */
$('sp').innerHTML=SET.map(([m,n,...a],i)=>`<li><button data-i="${i}"><img src="g/${m}.webp" alt="Lelaki memakai ${a.map(x=>SEMUA[x].nama).join(', ')}" width="576" height="1024" loading="lazy"><b><span>${n}</span><span>${rm(a.reduce((s,x)=>s+SEMUA[x].harga,0))}</span></b><small>${a.map(x=>SEMUA[x].nama).join(', ')}</small><u>Cuba set ni</u></button></li>`).join('');
const naik=ids=>{tahu();scrollTo({top:0,behavior:DIAM?'auto':'smooth'});setTimeout(()=>ids.length==3?kocok(ids.map(x=>SEMUA[x].j)):pergi(SEMUA[ids[0]].r,SEMUA[ids[0]].j),DIAM?0:420)};
$('sp').onclick=e=>{const b=e.target.closest('button');if(b)naik(SET[b.dataset.i].slice(2))};
$('sm').innerHTML=BARIS.map(r=>`<h3>${r.nama}</h3><ul>${r.isi.map(o=>`<li><button data-i="${o.id}"><span><img src="${g(o.id)}" alt="" loading="lazy"></span><b>${o.nama}</b>${rm(o.harga)}</button></li>`).join('')}</ul>`).join('');
$('sm').onclick=e=>{const b=e.target.closest('button');if(b)saiz([b.dataset.i])};

(async()=>{L=await(await fetch('g/letak.json')).json();ukur();tulis();beg();new ResizeObserver(ukur).observe($('pentas'));document.fonts?.ready.then(ukur);
 await Promise.all(BARIS.map((_,i)=>muat(pilih(i).id)));requestAnimationFrame(jalan);
 const semua=BARIS.flatMap(b=>b.isi.map(o=>o.id)),giliran=async(L,b)=>{await Promise.all([0,1,2].map(async()=>{while(L.length)await muat(L.shift(),b).catch(()=>{})}))};await giliran([...semua]);await new Promise(r=>{const f=()=>panas.length?setTimeout(f,40):r();f()});if(!DIAM&&!sentuh&&scrollY<80){kocok(R.map(r=>r.i));await new Promise(r=>setTimeout(r,2200))}await giliran([...semua],1)})();
