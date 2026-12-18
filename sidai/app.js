// Sidai. Tukar baju, harga, stok dan warna di sini. id = nama folder bingkai dalam g/
const BAJU=[
 {id:'saga',n:['Kurung','Saga'],h:459,bg:'#bfa8e0',c:'#d8341f',kain:'Krep tebal, tak tembus cahaya.',x:'Potongan lurus, kain lipit penuh. Zip halus di belakang.',labuh:138,habis:['XS']},
 {id:'kunyit',n:['Kebaya','Kunyit'],h:529,bg:'#f2a9be',c:'#c98500',gelap:1,kain:'Krep tebal dengan lapik dalam.',x:'Pinggang dibentuk, tiga butang berbalut. Kain belah dengan lipit depan.',labuh:136,habis:['3XL']},
 {id:'laut',n:['Jubah','Laut'],h:489,bg:'#ffb48a',c:'#1f43c9',kain:'Krep lembut yang jatuh berat.',x:'Kedut di sebelah pinggang, kembang besar bila berjalan. Manset berbutang, senang ambil wuduk.',labuh:142,habis:[]},
 {id:'pandan',n:['Kaftan','Pandan'],h:559,bg:'#f4dc8c',c:'#2f6b2c',kain:'Satin sutera, sejuk di kulit.',x:'Lengan lebar, pinggang bergetah. Satu potongan sesuai untuk ramai bentuk badan.',labuh:140,habis:['XS','S']},
 {id:'manggis',n:['Peplum','Manggis'],h:539,bg:'#a9d8c0',c:'#5c1b49',kain:'Krep tebal yang pegang bentuk.',x:'Peplum pendek, hujung lengan kembang, kain duyung. Zip halus di belakang.',labuh:139,habis:['XL']}];
const SAIZ={XS:84,S:90,M:96,L:102,XL:110,'2XL':118,'3XL':126},PERCUMA=300,POS=12;

const $=s=>document.querySelector(s),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},ca=(a,b,t)=>a+(b-a)*t,md=(a,n)=>((a%n)+n)%n,rm=n=>'RM'+n.toLocaleString('en-MY');
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches,NB=BAJU.length,hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));BAJU.forEach(b=>b.r=hex(b.bg));

// ---- gambar: dibuka sebagai bitmap siap guna supaya telefon tak perlu buka fail masa baju bergerak
// rel: 0 hingga 90 darjah, setiap 5 darjah. dekat: 0 hingga 180, setiap 2.5 darjah, untuk baju yang dibuka sahaja
let kotor=true;const G=BAJU.map(()=>({r:Array(19),d:null,s:Array(19)}));let DK=null;
const buka=async(src,w,h)=>{const b=await(await fetch(src)).blob();let m;try{m=await createImageBitmap(b,{resizeWidth:w,resizeHeight:h,resizeQuality:'high'})}catch{m=new Image();m.src=URL.createObjectURL(b);await m.decode()}kotor=true;return m};
const no=k=>String(k).padStart(2,'0'),ramai=(kerja,n=6)=>Promise.all(Array.from({length:n},async()=>{while(kerja.length){try{await kerja.shift()()}catch{}}}));
// 1) ringan.bin: semua sudut dalam satu fail kecil, jadi rel boleh terus bergerak. 2) gambar tajam menggantikannya satu demi satu di belakang
const RG=BAJU.map(()=>[]);let sedia=false,panas=[];const nyah=(b,w,h)=>createImageBitmap(b,{resizeWidth:w,resizeHeight:h}).catch(()=>createImageBitmap(b));
async function ringan(){const pb=fetch('g/ringan.bin'),S=await(await fetch('g/ringan.json')).json(),r=(await pb).body.getReader(),d=new Uint8Array(S.reduce((a,b)=>a+b)),j=[];let g=0,n=0,o=0;
 for(;;){const{done,value}=await r.read();if(done)break;d.set(value,g);g+=value.length;while(n<S.length&&o+S[n]<=g){const i=n%NB,k=Math.floor(n/NB),b=RG[i][k]=new Blob([d.slice(o,o+S[n])],{type:'image/webp'});o+=S[n++];if(k<19)j.push(nyah(b,288,512).then(m=>{if(G[i].r[k])m.close();else{G[i].r[k]=m;panas.push(m)}kotor=true}))}if(n>=19*NB&&!sedia)Promise.all(j).then(()=>sedia=true)}}
const rehat=()=>new Promise(r=>{const f=()=>Math.abs(laju)>.002||tarik?setTimeout(f,120):r();f()});
async function muat(){try{await ringan()}catch(e){console.warn('ringan',e)}sedia=true;const tajam=(i,k)=>async()=>{await rehat();const m=await buka(`g/${BAJU[i].id}/${no(k)}.webp`,405,720),l=G[i].r[k];G[i].r[k]=m;panas.push(m);l?.close?.()};
 await ramai(BAJU.map((b,i)=>()=>buka(`g/${b.id}.webp`,720,1280).then(g=>{G[i].d=g;panas.push(g)})),2);const j=[];for(const k of[0,18,9,4,13,2,6,11,15,1,3,5,7,8,10,12,14,16,17])for(let i=0;i<NB;i++)j.push(tajam(i,k));await ramai(j,3)}
function muatDekat(i){if(DK?.i===i)return;buangDekat();const q=DK={i,f:Array(73),siap:false,t:performance.now()},id=BAJU[i].id,j=[];for(const l of[4,2,1])for(let k=0;k<73;k+=l)if(!j.includes(k))j.push(k);
 const isi=(k,g)=>{if(DK!==q){g.close?.();return}const l=q.f[k];q.f[k]=g;l?.close?.();kotor=true};
 Promise.all(RG[i].map((b,k)=>nyah(b,288,512).then(g=>q.f[k*2]?g.close():isi(k*2,g)).catch(()=>{}))).then(()=>{if(RG[i].length===37)q.siap=true;
 ramai(j.map(k=>async()=>{if(DK!==q)return;isi(k,await buka(`g/${id}/${k%2?'h'+no((k-1)/2):no(k/2)}.webp`,480,853))}),5).then(()=>q.siap=true)})}
function buangDekat(){if(DK){DK.f.forEach(g=>g?.close?.());DK=null}}
// dua bingkai jiran dicampur ikut sudut sebenar, jadi pusingan tak melompat
const OF=BAJU.map(()=>{const c=document.createElement('canvas');c.width=480;c.height=853;return c});
function bingkai(i,sudut){// sudut 0..360 -> [gambar, cermin, nombor bayang]
 let a=md(sudut,360),m=false;if(a>180){a=360-a;m=true}const dk=DK?.i===i&&DK.f[0]&&DK.f[72],A=dk?DK.f:G[i].r,v=dk?a/2.5:Math.min(a,180-a)/5;
 let p=Math.floor(v+1e-6),q=Math.ceil(v-1e-6);while(p>=0&&!A[p])p--;while(q<A.length&&!A[q])q++;const P=A[p],Q=A[q],j=Math.round(Math.min(a,180-a)/5);if(!P&&!Q)return null;if(!P||!Q||p===q)return[P||Q,m,j];
 const t=(v-p)/(q-p);if(t<.02)return[P,m,j];if(t>.98)return[Q,m,j];const o=OF[i],x=o.getContext('2d');x.globalCompositeOperation='copy';x.globalAlpha=1-t;x.drawImage(P,0,0,480,853);x.globalCompositeOperation='lighter';x.globalAlpha=t;x.drawImage(Q,0,0,480,853);return[o,m,j]}
// bayang lembut: salinan kecil berwarna gelap
function bayang(i,j){const q=G[i].s[j];if(q)return q;const g=G[i].r[j]||G[i].r[0],c=document.createElement('canvas');c.width=68;c.height=120;const x=c.getContext('2d');x.filter='blur(2px)';x.drawImage(g,4,4,60,107);x.filter='none';x.globalCompositeOperation='source-in';x.fillStyle='#2a1038';x.fillRect(0,0,68,120);if(G[i].r[j])G[i].s[j]=c;return c}

// ---- keadaan rel
const nama=$('#nb'),rel=$('#rel'),cv=$('#cv'),c=cv.getContext('2d');let D=1,W=0,H=0,pos=diam?0:-2.6,sas=0,laju=0,tarik=false,kini=0,mod='rel',z=0,sudut=0,ls=0,auto=0,masuk=false,t0=0;
let PN=230;const ay=BAJU.map(()=>({a:0,v:0}));
let MT=1;function saiz(){D=Math.min(devicePixelRatio||1,2)*MT;const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*D);cv.height=Math.round(H*D);UT=null;kotor=true}
const L=()=>W>=800,U=()=>L()?Math.min(W*.3,H*.5):W*.545,RY=()=>L()?H*.135:Math.max(66,H*.1);
function lukis(){const pn=panas.shift();if(pn?.width){c.setTransform(1,0,0,1,0,0);c.drawImage(pn,0,0,1,1)}const a=((pos%NB)+NB)%NB,i0=Math.floor(a),i1=(i0+1)%NB,t=ss(.25,.75,a-i0),r=BAJU[i0%NB].r.map((v,k)=>Math.round(ca(v,BAJU[i1].r[k],t)));const w=`rgb(${r})`;if(w!==lukis.w){lukis.w=w;rel.style.backgroundColor=w}
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(D,0,0,D,0,0);const u=U(),ry=RY(),hem=L()?H*.765:H*.815,fh=(hem-ry)/.885,fw=fh*.5625,rapat=L()?u*.36:W*.15,e=z*z*(3-2*z);
 // rel keluli
 const ryy=ry-e*H*.2,g=c.createLinearGradient(0,ryy-4,0,ryy+5);g.addColorStop(0,'#70697a');g.addColorStop(.3,'#fff');g.addColorStop(.55,'#b9b3c4');g.addColorStop(1,'#4d4658');c.fillStyle='#2a103822';c.fillRect(0,ryy+13,W,7);c.fillStyle=g;c.fillRect(0,ryy-4,W,9);
 const jl=L()?5:2,S=[],T=[];for(let k=Math.floor(pos)-jl;k<=Math.ceil(pos)+jl;k++)S.push([k,k-pos]);S.sort((p,q)=>Math.abs(q[1])-Math.abs(p[1]));
 for(const[k,d]of S){const i=md(k,NB),n=Math.abs(d),sg=Math.sign(d),x=W/2+sg*(u*Math.min(n,1)+rapat*Math.max(0,n-1)),tengah=n<.5,ub=tengah?sudut*e:0;let su=90*ss(0,1,Math.min(1,n))+ub;
  if(Math.abs(x-W/2)>W/2+fw*.6)continue;const q=bingkai(i,su);if(!q)continue;let[im,cer,j]=q;const s0=md(su,360),halus=G[i].d?1-ss(.3,4,Math.min(s0,360-s0)):0;
  let sc=1,px=x,py=ry;if(tengah){sc=ca(1,L()?1.42:(H-PN)*.93/(fh*.96),e);py=ca(ry,L()?H*.07:H*.1,e);if(L())px=ca(x,W*.71,e)}else px=x+sg*e*W*.7;
  const hh=fh*sc,ww=fw*sc,sy=ay[i].a;c.save();c.translate(px,py);c.rotate(sy);if(cer)c.scale(-1,1);const ox=-ww/2+ww*(-.0),oy=-hh*.0435;
  c.globalAlpha=.2*(1-e*.4);const b=bayang(i,j);c.drawImage(b,ox+ww*(cer?-.1:.1)-ww*.066,oy+hh*.012-hh*.037,ww*1.133,hh*1.12);c.globalAlpha=1;if(halus<1)c.drawImage(im,ox,oy,ww,hh);if(halus){c.globalAlpha=halus;c.drawImage(G[i].d,ox,oy,ww,hh);c.globalAlpha=1}c.restore();if(!BAJU[i].gelap)T.push([px,py,sy,cer,ox,oy,ww,hh,im])}
 tulis(T,e)}
// nama baju: huruf dilukis sekali sahaja, selepas tu cuma dialihkan
let kl,UT=null;function huruf(){const n=md(Math.round(pos),NB),b=BAJU[n];if(UT&&UT.n===n)return UT;const gs=getComputedStyle(nama),fs=parseFloat(gs.fontSize),lh=fs*.74;let x=0,y=0;for(let e=nama;e&&e!==rel;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}
 const y0=y-fs*.12,w=cv.width,h=Math.ceil((lh*2+fs*.5)*D),mk=f=>{const o=document.createElement('canvas');o.width=w+Math.ceil(160*D);o.height=h;const g=o.getContext('2d');g.setTransform(D,0,0,D,80*D,-y0*D);g.font=`700 ${fs}px DG`;if('letterSpacing'in g)g.letterSpacing=`${-fs*.03}px`;g.fillStyle=f;(L()?[b.n.join(' ')]:b.n).forEach((s,i)=>g.fillText(s,x,y0+fs*.12+lh*(i+.86)));return o};return UT={n,y0,w,h,gelap:mk('#24122f'),putih:mk('#fff')}}
function tulis(T,e){if(mod==='pakai')return;const n=Math.round(pos),d=pos-n,al=(1-ss(.08,.34,Math.abs(d)))*(1-ss(0,.35,e));if(al<.01)return;const{y0,w,h,gelap,putih}=huruf(),sx=(-80-d*70)*D,yy=Math.round(y0*D);
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=al;c.drawImage(gelap,sx,yy);c.restore();if(!T.length)return;kl??=document.createElement('canvas');if(kl.width!==w||kl.height!==h){kl.width=w;kl.height=h}const k=kl.getContext('2d');k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-over';k.clearRect(0,0,w,h);
 for(const[px,py,sy,cer,ox,oy,ww,hh,im]of T){k.setTransform(D,0,0,D,0,-y0*D);k.translate(px,py);k.rotate(sy);if(cer)k.scale(-1,1);k.drawImage(im,ox,oy,ww,hh)}k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-in';k.drawImage(putih,sx,0);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=al;c.drawImage(kl,0,yy);c.restore()}
const ty=$('#ty');
function tunjuk(i){kini=i;UT=null;const b=BAJU[i];nama.innerHTML=b.n.map(s=>`<span>${s}</span>`).join(' ');$('#hb').textContent=rm(b.h);document.documentElement.style.setProperty('--c',b.c);$('meta[name=theme-color]').content=b.bg;$('#dx').innerHTML=`<b>${b.n.join(' ')}</b>${b.kain} ${b.x}`}
let lt=0,ms=[],jl=false;function gelung(t){if(jl&&MT===1&&masuk&&t-t0>9000&&t-lt<200){ms.push(t-lt);if(ms.length>=50){ms.sort((a,b)=>a-b);if(ms[25]>24){MT=.65;saiz()}ms=[]}}jl=kotor;const dt=Math.min(32,t-lt||16)/16;lt=t;const p0=pos;
 if(!masuk){if(sedia||t-t0>9000){masuk=true;if(diam)pos=0}}else if(!tarik){const d=sas-pos;laju=diam?0:laju*Math.pow(.8,dt)+d*.026*dt;pos+=diam?d:laju*dt;if(Math.abs(d)<.0006&&Math.abs(laju)<.0006){pos=sas;laju=0}}
 const vv=(pos-p0)/dt;if(vv||z||kotor)kotor=true;
 let gr=false;ay.forEach((s,i)=>{s.v+=(-s.a*.035-vv*.09*(1+.15*i%2))*dt;s.v*=Math.pow(.955,dt);s.a=cl(s.a+s.v*dt*(diam?0:1),-.16,.16);if(Math.abs(s.a)>.0004||Math.abs(s.v)>.0004)gr=true});
 const tz=mod==='dekat'?1:0;if(Math.abs(z-tz)>.002){z=diam?tz:ca(z,tz,1-Math.pow(.88,dt));kotor=true}else if(z!==tz){z=tz;if(!tz){sudut=0;ls=0;buangDekat()}kotor=true}
 if(mod==='dekat'){if(auto>0&&DK&&!DK.siap&&t-DK.t<4000){}else if(auto>0){const s=Math.min(auto,1.9*dt*(.35+.65*ss(0,90,auto)));sudut+=s;auto-=s;kotor=true}else if(!tarik&&Math.abs(ls)>.02){sudut+=ls*dt;ls*=Math.pow(.94,dt);kotor=true}}
 const i=md(Math.round(pos),NB),n=Math.abs(pos-Math.round(pos));if(i!==kini)tunjuk(i);
 if((kotor||gr||panas.length)&&cv.getBoundingClientRect().bottom>0){kotor=false;jl=true;lukis()}else jl=false;requestAnimationFrame(gelung)}

// ---- jari
let sx=0,sy=0,sp=0,lx=0,vx=0,gerak=0,lt2=0;
cv.addEventListener('pointerdown',e=>{if(mod==='pakai')return;tarik=true;sx=lx=e.clientX;sy=e.clientY;sp=pos;gerak=0;vx=0;auto=0;lt2=e.timeStamp;try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{if(!tarik)return;const d=e.clientX-lx,dt=Math.max(1,e.timeStamp-lt2);lx=e.clientX;lt2=e.timeStamp;vx=ca(vx,d/dt,.5);gerak=Math.max(gerak,Math.hypot(e.clientX-sx,e.clientY-sy));if(mod==='dekat'){sudut+=d*.62;ls=d*.5}else{pos=sp-(e.clientX-sx)/(U()*1.05);sas=pos}kotor=true});
const lepas=e=>{if(!tarik)return;tarik=false;if(mod==='dekat'){if(gerak<8&&e.type==='pointerup')dekat(false);return}if(gerak<8&&e.type==='pointerup'){const d=(e.clientX-W/2)/U();if(Math.abs(d)<.6)dekat(true);else pergi(Math.round(pos)+Math.sign(d));return}
 const k=-vx*140/U();let s=Math.round(pos+cl(k,-2,2));if(s===Math.round(sp)&&Math.abs(e.clientX-sx)>44&&e.type==='pointerup')s=Math.round(sp)-Math.sign(e.clientX-sx);sas=s;laju=cl(-vx*16/U(),-.12,.12)};
cv.addEventListener('pointerup',lepas);cv.addEventListener('pointercancel',lepas);
function pergi(k){pakai(false);if(mod==='dekat')dekat(false);sas=k;kotor=true}
$('#k1').onclick=()=>pergi(Math.round(sas)-1);$('#k2').onclick=()=>pergi(Math.round(sas)+1);
cv.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const s=e.key==='ArrowRight'?1:-1;if(mod==='dekat'){sudut+=s*15;kotor=true}else pergi(Math.round(sas)+s)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();dekat(mod!=='dekat')}else if(e.key==='Escape')dekat(false)});
let wl=0;cv.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();const n=performance.now();if(n-wl<380||Math.abs(e.deltaX)<8)return;wl=n;pergi(Math.round(sas)+Math.sign(e.deltaX))},{passive:false});

function dekat(b){if(b===(mod==='dekat'))return;pakai(false);sas=Math.round(sas);mod=b?'dekat':'rel';if(b){sudut=0;ls=0;auto=diam?0:360;muatDekat(md(sas,NB))}else{sudut=md(sudut,360);if(sudut>180)sudut-=360;auto=0}panel(b);kotor=true}
function panel(b){ty.classList.toggle('off',b);$('#dt').classList.toggle('off',!b);$('#dt').inert=!b;ty.inert=b;PN=$('#dt').offsetHeight;$('#ds').textContent=mod==='pakai'?'Gantung balik':'Balik ke rel'}
$('#pu').onclick=()=>dekat(true);$('#ds').onclick=()=>mod==='pakai'?pakai(false):dekat(false);
const mdl=$('#md');function pakai(b){if(b===(mod==='pakai'))return;mod=b?'pakai':'rel';panel(b);mdl.style.setProperty('--pn',PN+'px');if(b){const i=kini;mdl.src=`g/m-${BAJU[i].id}.webp`;mdl.alt=`Model memakai ${BAJU[i].n.join(' ')}`;mdl.hidden=false;mdl.decode().catch(()=>{}).then(()=>mod==='pakai'&&mdl.classList.add('on'))}else mdl.classList.remove('on')}
$('#pk').onclick=()=>pakai(true);panel(false);
let mx=null;$('#rel').addEventListener('pointerdown',e=>{if(mod==='pakai'&&!e.target.closest('button'))mx=e.clientX});addEventListener('pointerup',e=>{if(mx!==null){const d=e.clientX-mx;mx=null;if(Math.abs(d)>40)pergi(Math.round(sas)-Math.sign(d))}});addEventListener('pointercancel',()=>mx=null);

// ---- saiz dan beg
let beg=[],ps=null;try{beg=JSON.parse(sessionStorage.sidai||'[]').filter(b=>BAJU[b.i]&&SAIZ[b.s])}catch{}
const d1=$('#ds1'),db=$('#db');
function bukaSaiz(){ps=null;const b=BAJU[kini];$('#sh').textContent=b.n.join(' ');$('#sz').innerHTML=Object.keys(SAIZ).map(s=>`<button type="button" data-s="${s}" aria-pressed="false" ${b.habis.includes(s)?`disabled aria-label="${s}, habis"`:''}>${s}</button>`).join('');$('#sx').textContent=b.habis.length?`Saiz ${b.habis.join(' dan ')} dah habis.`:'Semua saiz masih ada.';$('#mb').disabled=true;$('#mb').textContent='Pilih saiz dulu';d1.showModal()}
$('#ps').onclick=$('#dp2').onclick=bukaSaiz;
$('#sz').addEventListener('click',e=>{const s=e.target.dataset.s;if(!s||e.target.disabled)return;ps=s;for(const b of $('#sz').children)b.setAttribute('aria-pressed',b.dataset.s===s);$('#sx').textContent=`Dada ${SAIZ[s]} cm, labuh ${BAJU[kini].labuh} cm. Ukur keliling dada awak, kemudian tambah 4 cm.`;$('#mb').disabled=false;$('#mb').textContent=`Masuk beg, ${rm(BAJU[kini].h)}`});
$('#mb').onclick=()=>{if(!ps)return;const a=beg.find(b=>b.i===kini&&b.s===ps);a?a.q++:beg.push({i:kini,s:ps,q:1});d1.close();terbang(kini);simpan()};
function terbang(i){const b=$('#bl'),r=b.getBoundingClientRect(),g=new Image();g.src=`g/${BAJU[i].id}/00.webp`;g.style.cssText=`position:fixed;z-index:8;left:50%;top:50%;height:60vh;translate:-50% -50%;pointer-events:none`;if(diam)return;document.body.append(g);g.animate([{transform:'none',opacity:1},{transform:`translate(${r.left+r.width/2-innerWidth/2}px,${r.top+r.height/2-innerHeight/2}px) scale(.04) rotate(14deg)`,opacity:.9}],{duration:720,easing:'cubic-bezier(.5,-.15,.6,1)'}).onfinish=()=>{g.remove();b.classList.remove('lm');void b.offsetWidth;b.classList.add('lm')}}
function simpan(){$('#bl').textContent=beg.reduce((a,b)=>a+b.q,0);try{sessionStorage.sidai=JSON.stringify(beg)}catch{}}
function isiBeg(){const j=beg.reduce((a,b)=>a+b.q*BAJU[b.i].h,0),p=j&&j<PERCUMA?POS:0;$('#bi').innerHTML=beg.map((b,k)=>`<li><img src="g/k-${BAJU[b.i].id}.webp" alt=""><div><b>${BAJU[b.i].n.join(' ')}</b>Saiz ${b.s}${b.q>1?`, ${b.q} helai`:''}<br>${rm(b.q*BAJU[b.i].h)}</div><button type="button" data-k="${k}" aria-label="Buang ${BAJU[b.i].n.join(' ')}">Buang</button></li>`).join('')||'<li style="display:block;padding:18px 0">Beg masih kosong. Pilih baju di rel dulu.</li>';$('#jm').innerHTML=j?`<span>${p?`Termasuk pos ${rm(p)}`:'Pos percuma'}</span><b>${rm(j+p)}</b>`:'';$('#jm').hidden=!j;$('#by').hidden=!j;$('#bn').textContent=''}
$('#bg').onclick=()=>{isiBeg();db.showModal()};$('#bi').addEventListener('click',e=>{const k=e.target.dataset.k;if(k===undefined)return;beg.splice(+k,1);simpan();isiBeg()});
$('#by').onclick=()=>$('#bn').textContent='Dalam kedai sebenar, pelanggan terus ke halaman bayaran FPX atau kad. Ini contoh, jadi tak ada bayaran diambil.';
for(const d of[d1,db])d.addEventListener('click',e=>{if(e.target===d)d.close()});

$('#sn').innerHTML=BAJU.map((b,i)=>`<li><button data-i="${i}"><span style="background:${b.bg}"><img src="g/${i?'k':'m'}-${b.id}.webp" alt="${b.n.join(' ')}" loading="lazy" width="540" height="960"></span><b>${b.n.join(' ')}</b><small>${rm(b.h)}</small></button></li>`).join('');
$('#sn').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,p=Math.round(sas);let d=md(i-md(p,NB),NB);if(d>NB/2)d-=NB;pergi(p+d);scrollTo({top:0,behavior:diam?'auto':'smooth'})});

let lw=0;new ResizeObserver(()=>{const r=cv.getBoundingClientRect();if(r.width!==W||Math.abs(r.height-H)>1)saiz()}).observe(cv);
const qi=BAJU.findIndex(b=>b.id===new URLSearchParams(location.search).get('baju'));if(qi>0){sas=qi;pos=diam?qi:qi-2.6}tunjuk(md(sas,NB));simpan();saiz();document.fonts.load('700 40px DG').then(()=>{UT=null;kotor=true});requestAnimationFrame(t=>{t0=t;gelung(t)});muat();
