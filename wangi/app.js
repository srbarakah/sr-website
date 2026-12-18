// Larut: filem dikawal skrol. Bingkai 000..(NA-1) = gelap ke terang, NA..(N-1) = botol terurai.
const NA=41,NB=144,N=NA+NB,$=s=>document.querySelector(s),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},ca=(a,b,t)=>a+(b-a)*t;
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
const main=$('main'),fl=$('#fl'),c=fl.getContext('2d'),hb=$('#hb'),h=hb.getContext('2d'),kt=[...document.querySelectorAll('.kt')],nm=$('#nama');
// had babak dalam skrol 0..1
const H=[.05,.31,.42,.76,.91];
// bau: titik fokus (pecahan bingkai), zum, warna lampu, ayat
const BAU={gaharu:{f:[.22,.25],z:1.75,w:[58,92,70],t:'Gaharu',x:'Pekat macam kayu dan asap. Yang ni tinggal pada baju sampai esok.'},mawar:{f:[.74,.46],z:1.7,w:[205,18,48],t:'Mawar',x:'Yang mula-mula orang perasan bila kau lalu. Lepas setengah jam ia jadi lembut.'},amber:{f:[.2,.4],z:1.8,w:[255,140,22],t:'Amber',x:'Manis dan hangat. Keluar bila minyak dah sebati dengan kulit.'}};
let W=0,Hh=0,D=1,nama='',bau=null,fk={x:.5,y:.5,z:1,w:[0,0,0],a:0},pr=0,ps=0,kk=-2,ptr=.5;

// ---- muat bingkai: kasar dulu, kemudian penuh. Hanya bingkai berdekatan dinyahkod supaya phone tak berat.
const blob=Array(N),bm=new Map(),sib=new Set();
const url=i=>`b/${String(i).padStart(3,'0')}.webp`;
const giliran=[0,NA-1,N-1];for(const s of[8,4,2,1])for(let i=0;i<N;i+=s)if(!giliran.includes(i))giliran.push(i);
async function muat(){while(giliran.length){const i=giliran.shift();try{const r=await fetch(url(i));if(r.ok){blob[i]=await r.blob();if(Math.abs(i-fs)<10)nyah(i);kotor=true}}catch{}}}
async function nyah(i){if(!blob[i]||bm.has(i)||sib.has(i))return;sib.add(i);try{bm.set(i,await createImageBitmap(blob[i]));kotor=true}catch{}sib.delete(i)}
let fs=0,kotor=true;
function urus(f){const a=Math.floor(f);for(let d=0;d<9;d++){nyah(a+d);nyah(a-d)}for(const[k,b]of bm)if(Math.abs(k-a)>14){b.close();bm.delete(k)}
 if(!bm.size||![...bm.keys()].some(k=>Math.abs(k-a)<3)){let j=-1;for(let i=0;i<N;i++)if(blob[i]&&(j<0||Math.abs(i-a)<Math.abs(j-a)))j=i;if(j>=0)nyah(j)}}
const dekat=f=>{let j=null;for(const k of bm.keys())if(j===null||Math.abs(k-f)<Math.abs(j-f))j=k;return j};

function saiz(){const r=fl.getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);W=Math.round(r.width*D);Hh=Math.round(r.height*D);fl.width=W;fl.height=Hh;hb.width=Math.round(innerWidth*D/2);hb.height=Math.round(r.height*D/2);kotor=true}

// ---- ukiran pada kaca: bayang di atas, cahaya di bawah, isi ikut cahaya botol
function ukir(x,cx,cy,lebar,tinggi,cahaya,al,kilau){
 const s=nama||'Larut';if(al<.01)return;x.save();x.globalAlpha=al;x.textAlign='center';x.textBaseline='middle';
 let z=tinggi;x.font=`${z}px Belleza`;const m=x.measureText(s).width;if(m>lebar){z*=lebar/m;x.font=`${z}px Belleza`}
 const o=Math.max(.6,z*.02);
 x.fillStyle=`rgba(20,0,0,${.55+.2*cahaya})`;x.fillText(s,cx-o*.6,cy-o);
 x.fillStyle=`rgba(255,190,130,${.16+.5*cahaya})`;x.fillText(s,cx+o*.6,cy+o);
 const g=x.createLinearGradient(cx-lebar*.6,0,cx+lebar*.6,0),k=cl(kilau,.02,.98),r=ca(70,255,cahaya),q=ca(62,196,cahaya),w=ca(70,138,cahaya);
 g.addColorStop(0,`rgba(${r},${q},${w},.62)`);g.addColorStop(Math.max(0,k-.16),`rgba(${r},${q},${w},.66)`);g.addColorStop(k,`rgba(255,246,228,${.5+.5*cahaya})`);g.addColorStop(Math.min(1,k+.16),`rgba(${r},${q},${w},.66)`);g.addColorStop(1,`rgba(${r},${q},${w},.62)`);
 x.shadowColor=`rgba(255,120,40,${.55*cahaya})`;x.shadowBlur=z*.35;x.fillStyle=g;x.fillText(s,cx,cy);x.restore()}

function lukis(p){
 // p -> bingkai
 const a=ss(H[0],H[1],p)*0+cl((p-H[0])/(H[1]-H[0])),b=cl((p-H[2])/(H[3]-H[2]));
 const f=b>0?NA-1+b*NB:a*(NA-1);fs=f;urus(f);
 const i0=f<NA-1?Math.floor(f):Math.round(f),i1=Math.min(N-1,i0+1),t=f-i0;let A=bm.get(i0),B=bm.get(i1);if(!A){const d=dekat(f);A=d===null?null:bm.get(d);B=null}
 if(!A)return;
 // kamera: tolak masuk sedikit masa tunggu, dan pergi ke bahan bila ditekan
 const tg=bau&&kk===3?BAU[bau]:null,e=diam?1:.07;fk.x=ca(fk.x,tg?tg.f[0]:.5,e);fk.y=ca(fk.y,tg?tg.f[1]:.5,e);fk.z=ca(fk.z,tg?tg.z:1,e);fk.a=ca(fk.a,tg?1:0,e);if(tg)fk.w=fk.w.map((v,i)=>ca(v,tg.w[i],e*1.4));
 const lebar=innerWidth>=800,tunggu=lebar||p<H[2]+.08?1+.05*ss(H[1]-.06,H[2],p)*(1-ss(H[2],H[2]+.08,p)):1;
 const sm=!lebar?ss(H[2],H[3],p)*(1-ss(1,1.5,fk.z)):0,iw=A.width,ih=A.height,S=(lebar?Hh/ih:ca(Math.max(W/iw,Hh/ih),Hh/ih*(Hh/W>1.95?.85:.77),sm))*tunggu*fk.z,dw=iw*S,dh=ih*S;
 let x=W*(lebar?.6+.08*fk.a:.5)-dw*fk.x,y=Hh/2-dh*(fk.z>1.001?ca(.5,fk.y+.1/fk.z,cl((fk.z-1)/.6)):.5);if(!lebar)x=dw<W?(W-dw)/2:cl(x,W-dw,0);else c.clearRect(0,0,W,Hh);y=Math.min(0,Math.max(y,Math.min(0,Hh-dh)));
 c.globalAlpha=1;if(dh<Hh-1){c.fillStyle='#050203';c.fillRect(0,0,W,Hh)}c.drawImage(A,x,y,dw,dh);if(B&&t>.02&&f<NA-1){c.globalAlpha=t;c.drawImage(B,x,y,dw,dh);c.globalAlpha=1}
 // nama
 const ch=ss(.25,1,a),n1=(1-ss(0,.12,b));ukir(c,x+dw*.5,y+dh*.535,dw*.275,dw*.1,ch,n1,ptr*.5+p*1.2);
 const n2=ss(.93,1,b)*(1-fk.a*.6);ukir(c,x+dw*.497,y+dh*.69,dw*.22,dw*.075,.9,n2,ptr*.5+.2);
 if(fk.a>.01){const[r,g,u]=fk.w,cx=x+dw*fk.x,cy=y+dh*fk.y,R=Math.max(W,Hh);c.globalCompositeOperation='multiply';let q=c.createRadialGradient(cx,cy,R*.1,cx,cy,R*.62);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(1,`rgba(${r*.22},${g*.22},${u*.22},${.93*fk.a})`);c.fillStyle=q;c.fillRect(0,0,W,Hh);c.globalCompositeOperation='soft-light';c.fillStyle=`rgba(${r},${g},${u},${.6*fk.a})`;c.fillRect(0,0,W,Hh);c.globalCompositeOperation='source-over'}
 // cahaya jari pada kaca
 if(lampu>.01){c.globalCompositeOperation='screen';const q=c.createRadialGradient(jx*D,jy*D,0,jx*D,jy*D,W*.34);q.addColorStop(0,`rgba(255,170,96,${.3*lampu})`);q.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=q;c.fillRect(0,0,W,Hh);c.globalCompositeOperation='source-over'}
 if(!lebar&&dw<W-1){const q=c.createLinearGradient(x,0,x+dw,0),o='rgba(5,2,3,';for(const[k,v]of[[0,1],[.12,0],[.88,0],[1,1]])q.addColorStop(k,o+v+')');c.fillStyle=q;c.fillRect(x,0,dw,Hh);c.fillStyle='#050203';c.fillRect(0,0,x+1,Hh);c.fillRect(x+dw-1,0,W,Hh)}
 if(lebar){c.globalCompositeOperation='destination-in';const kx=Math.max(x,W*.37),q=c.createLinearGradient(kx,0,Math.min(W,x+dw),0);for(const[o,v]of[[0,0],[.1,.22],[.26,1],[.74,1],[.9,.22],[1,0]])q.addColorStop(o,`rgba(0,0,0,${v})`);c.fillStyle=q;c.fillRect(0,0,W,Hh);c.globalCompositeOperation='source-over';const w=fk.w.map((v,i)=>ca([150,62,26][i],v,fk.a));$('#lt').style.cssText=`opacity:${ch*(.26+.2*fk.a)};--c:${w}`}}

// ---- habuk halus dalam cahaya
const hd=Array.from({length:innerWidth<800?26:46},()=>({x:Math.random(),y:Math.random(),r:.4+Math.random()*1.3,v:.00012+Math.random()*.0003,f:Math.random()*6}));
function habuk(t,ch){h.clearRect(0,0,hb.width,hb.height);if(diam)return;for(const o of hd){o.y-=o.v;if(o.y<-.02){o.y=1.02;o.x=Math.random()}const x=(o.x+Math.sin(t/2600+o.f)*.012)*hb.width,y=o.y*hb.height,d=1-Math.min(1,Math.abs(x/hb.width-.5)*1.7);h.globalAlpha=(.1+.5*ch)*d*(.5+.5*Math.sin(t/900+o.f));h.fillStyle='#ffc48a';h.beginPath();h.arc(x,y,o.r*D/2,0,7);h.fill()}}

let jx=0,jy=0,lampu=0,tekan=false;
const gerak=e=>{const r=fl.getBoundingClientRect();jx=e.clientX-r.left;jy=e.clientY-r.top;ptr=cl(jx/r.width);kotor=true};
$('#pt').addEventListener('pointermove',e=>{gerak(e);tekan=true});$('#pt').addEventListener('pointerdown',e=>{gerak(e);tekan=true});
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')tekan=false});addEventListener('pointercancel',()=>tekan=false);$('#pt').addEventListener('pointerleave',()=>tekan=false);

function babak(p){const k=p<.09?0:p<H[1]-.05?-1:p<H[2]+.02?1:p<H[3]-.03?(p>H[2]+.07?2:-1):p<H[4]?3:4;if(k===kk)return;kk=k;kt.forEach(e=>{const on=+e.dataset.k===k;e.classList.toggle('on',on);e.inert=!on});$('#sk').style.opacity=k===0||k===-1||k===1?1:0;if(k!==3)pilih(null)}
function pilih(b){bau=b;document.querySelectorAll('#bu button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.b===b));if(b){$('#bt').textContent=BAU[b].t;$('#bx').textContent=BAU[b].x;denting([392,587,494][Object.keys(BAU).indexOf(b)])}else if(kk!==4){$('#bt').textContent='Nak kenal yang mana?';$('#bx').textContent='Tekan satu. Lampu pun ikut tukar.'}}
$('#bu').addEventListener('click',e=>{const b=e.target.dataset.b;if(b)pilih(bau===b?null:b)});

const sasar=()=>{pr=cl(scrollY/(main.offsetHeight-innerHeight))};
addEventListener('scroll',()=>{sasar();kotor=true},{passive:true});
let lw=0;addEventListener('resize',()=>{if(innerWidth!==lw||!/Mobi/.test(navigator.userAgent)){lw=innerWidth;saiz()}sasar()});
function gelung(t){const d=pr-ps;ps=diam||Math.abs(d)<.00005?pr:ps+d*.14;lampu=ca(lampu,tekan?1:0,.09);babak(ps);
 const ch=ss(H[0]+.05,H[1],ps);if(document.visibilityState==='visible'){if(Math.abs(d)>.00005||kotor||lampu>.01||fk.a>.01||fk.z>1.002){kotor=false;lukis(ps)}habuk(t,ch)}aras(ch);requestAnimationFrame(gelung)}

// ---- nama
function tetapNama(v){nama=v.trim().replace(/\s+/g,' ').slice(0,12);$('#tj').textContent=nama?`Ni botol ${nama}.`:'Ni botol kau.';$('#sh').textContent=nama?`Simpan botol ${nama}.`:'Simpan botol kau.';try{sessionStorage.larut=nama}catch{}kotor=true}
nm.addEventListener('input',()=>tetapNama(nm.value));
let jalan=0;
function pergi(p,ms){const y0=scrollY,y1=p*(main.offsetHeight-innerHeight);if(diam)return scrollTo(0,y1);const s=performance.now(),id=++jalan;const f=t=>{if(id!==jalan)return;const k=cl((t-s)/ms);scrollTo(0,y0+(y1-y0)*(k*k*(3-2*k)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
for(const e of['wheel','touchstart'])addEventListener(e,()=>jalan++,{passive:true});
$('#bn').addEventListener('submit',e=>{e.preventDefault();nm.blur();pergi((H[1]+H[2])/2,4200)});
$('#tk').addEventListener('click',()=>{pergi(0,1600);setTimeout(()=>nm.focus({preventScroll:true}),diam?50:1700)});
let awal='';try{awal=new URLSearchParams(location.search).get('nama')||sessionStorage.larut||''}catch{}nm.value=awal.slice(0,12);tetapNama(nm.value);

// ---- simpan gambar botol 1080x1920
$('#sp').addEventListener('click',async()=>{const b=$('#sp'),s=b.textContent;b.textContent='Sekejap';try{const i=NA-1;blob[i]??=await(await fetch(url(i))).blob();const g=await createImageBitmap(blob[i]),k=document.createElement('canvas');k.width=1080;k.height=1920;const x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(g,0,0,1080,1920);ukir(x,540,1920*.535,1080*.275,108,1,1,.42);x.textAlign='center';x.fillStyle='#f6dfc6';x.font='64px Belleza';x.fillText('Larut',540,1770);
 const bl=await new Promise(r=>k.toBlob(r,'image/jpeg',.92)),f=new File([bl],`larut-${(nama||'botol').toLowerCase().replace(/[^a-z0-9]+/g,'-')}.jpg`,{type:'image/jpeg'});
 if(/Mobi/.test(navigator.userAgent)&&navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}b.textContent=s}catch(e){b.textContent=e.name==='AbortError'?s:'Tak jadi, cuba lagi'}});

// ---- bunyi: dengung rendah dan denting kaca, dibuat terus dalam pelayar
let ac,gm,gp,gema;
function siapBunyi(){ac=new(window.AudioContext||webkitAudioContext)();gm=ac.createGain();gm.gain.value=0;gm.connect(ac.destination);gema=ac.createConvolver();const n=ac.sampleRate*3.2,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)}gema.buffer=b;const gg=ac.createGain();gg.gain.value=.5;gema.connect(gg).connect(gm);
 gp=ac.createBiquadFilter();gp.type='lowpass';gp.frequency.value=160;const gv=ac.createGain();gv.gain.value=.5;gp.connect(gv);gv.connect(gm);gv.connect(gema);
 for(const[f,v]of[[55,.3],[82.4,.2],[110.3,.16],[164.8,.1],[220.6,.06],[277.2,.04]]){const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.value=v;l.frequency.value=.05+Math.random()*.1;lg.gain.value=v*.5;l.connect(lg).connect(g.gain);o.connect(g).connect(gp);o.start();l.start()}}
function denting(f){if(!ac||!on)return;const t=ac.currentTime;for(const[m,v]of[[1,.16],[2.76,.07],[5.4,.03]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*m*2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+2.6/m);o.connect(g);g.connect(gm);g.connect(gema);o.start(t);o.stop(t+3)}}
let on=false,la=-1;function aras(ch){if(!ac||!on)return;const b=cl((ps-H[2])/(H[3]-H[2])),v=160+ch*420+b*900;if(Math.abs(v-la)>4){la=v;gp.frequency.setTargetAtTime(v,ac.currentTime,.25)}}
$('#bunyi').addEventListener('click',()=>{if(!ac)siapBunyi();on=!on;ac.resume();gm.gain.setTargetAtTime(on?.7:0,ac.currentTime,.4);$('#bunyi').textContent=on?'Matikan bunyi':'Hidupkan bunyi';$('#bunyi').setAttribute('aria-pressed',on);if(on)denting(392)});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():on&&ac.resume()});

lw=innerWidth;saiz();sasar();ps=pr;document.fonts.load('40px Belleza').then(()=>kotor=true);for(let i=0;i<4;i++)muat();requestAnimationFrame(gelung);
