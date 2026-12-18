// Larut. Ubah harga, wangian dan ayat di sini.
const SAIZ=[['50 ml',890],['100 ml',1490]];
const WANGI={gaharu:{n:'Gaharu',x:'Kayu, damar dan sedikit asap.',u:[255,130,50],k:'songket hijau'},mawar:{n:'Mawar',x:'Mawar gelap di atas kayu.',u:[255,90,110],k:'songket merah'},amber:{n:'Amber',x:'Madu, damar dan cahaya petang.',u:[255,190,80],k:'songket biru'}};
const FON=[['Cor',1],['BodoniI',.92],['Allura',1.22]];
const KAYU='#0c0705';

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},ca=(a,b,t)=>a+(b-a)*t;
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches,telefon=/Mobi/.test(navigator.userAgent),L=()=>innerWidth>=800,rm=n=>'RM'+n.toLocaleString('en-MY');

// ---- filem: kamera masuk dekat, dikawal skrol
const N=121,blob=Array(N),bm=new Map(),sib=new Set();let fk=0,kotor=true;
const gilir=[0,N-1];for(const s of[16,8,4,2,1])for(let i=0;i<N;i+=s)if(!gilir.includes(i))gilir.push(i);
let LY=null,FL=null;try{if(window.Gerak?.boleh)LY=new Gerak.Layar(document.querySelector('#fl'))}catch{}
function jatuh(){if(!LY)return;LY=FL=null;const b=fl.cloneNode();fl.replaceWith(b);fl=b;c=b.getContext('2d');kotor=true;muat();muat()}
if(LY){FL=new Gerak.Filem(LY.gl,'d',{maks:22,poster:[0,'d/000.webp'],ringan:'d-r',lepas:new Promise(r=>{const k=document.querySelector('#kn'),t=setInterval(()=>{if(!k||k.ended||k.classList.contains('hb')||k.readyState>3){clearInterval(t);r()}},120);setTimeout(r,6000)}),sedia:()=>{FL?.gagal?jatuh():kotor=true}});FL.janji.then(()=>Gerak.perlahan(()=>{MT=.62;saiz()}),jatuh)}
async function muat(){while(gilir.length){const i=gilir.shift();try{const r=await fetch(`d/${String(i).padStart(3,'0')}.webp`);if(r.ok){blob[i]=await r.blob();if(Math.abs(i-fk)<10)nyah(i);kotor=true}}catch{}}}
async function nyah(i){if(!blob[i]||bm.has(i)||sib.has(i))return;sib.add(i);try{bm.set(i,await createImageBitmap(blob[i]));kotor=true}catch{}sib.delete(i)}
function ambil(f){fk=f;const a=Math.round(f);for(let d=0;d<9;d++){nyah(a+d);nyah(a-d)}for(const[k,b]of bm)if(Math.abs(k-a)>14&&bm.size>1){b.close();bm.delete(k)}let j=null;for(const k of bm.keys())if(j===null||Math.abs(k-f)<Math.abs(j-f))j=k;
 if(j===null||Math.abs(j-a)>2){let n=-1;for(let i=0;i<N;i++)if(blob[i]&&(n<0||Math.abs(i-a)<Math.abs(n-a)))n=i;if(n>=0)nyah(n)}return j===null?null:bm.get(j)}

let fl=$('#fl'),c=LY?null:fl.getContext('2d');
const mula=$('#mula'),isi=$('#isi'),kn=$('#kn'),kt=$$('.kt'),art=$$('#isi article');
let D=1,W=0,Hh=0,pr=0,ps=0,qs=0,kk=0,lw=innerWidth,kainHabis=false;
let fp=0;function lukis(p){if(LY){const f=ss(0,1,cl((p-.06)/.8))*(N-1);FL.minta(f,f>=fp?1:-1);fp=f;const t=FL.dapat(f);if(!t)return;const l=L()?W*.44:0,w=W-l,S=Math.max(w/900,Hh/1600),dw=900*S,dh=1600*S;LY.lukis({w:W,h:Hh,t,kotak:[l+(w-dw)/2,(Hh-dh)/2,dw,dh],latar:[.047,.027,.02],kiri:l});return}const A=ambil(ss(0,1,cl((p-.06)/.8))*(N-1));if(!A)return;const l=L()?W*.44:0,w=W-l,S=Math.max(w/A.width,Hh/A.height),dw=A.width*S,dh=A.height*S;c.fillStyle=KAYU;c.fillRect(0,0,W,Hh);c.save();c.beginPath();c.rect(l,0,w,Hh);c.clip();c.drawImage(A,l+(w-dw)/2,(Hh-dh)/2,dw,dh);c.restore()}
function habisKain(){if(kainHabis)return;kainHabis=true;const s=()=>(bm.size||FL?.tx.size&&(!FL.r||FL.r.siap>40))?kn.classList.add('hb'):setTimeout(s,60);s()}
kn.addEventListener('ended',habisKain);kn.addEventListener('error',habisKain);
if(diam||scrollY>60)habisKain();else{const q=kn.play();q&&q.catch(()=>{addEventListener('pointerdown',()=>kn.play().catch(habisKain),{once:true});setTimeout(()=>kn.paused&&habisKain(),2500)})}
function bahan(p){art.forEach((e,i)=>{const a=i/3,b=(i+1)/3,m=i?ss(a-.05,a+.05,p):1,t=cl((p-a)/(b-a));e.style.opacity=m;e.style.visibility=m>0&&(i===2||p<b+.06)?'visible':'hidden';const im=e.firstElementChild,terang=.42+.66*ss(-.05,.42,t);im.style.opacity=terang.toFixed(3);im.style.transform=`scale(${(1.1-.08*t).toFixed(4)})`;const d=e.lastElementChild;d.style.opacity=(i?ss(.14,.34,t):ss(-.1,.16,t))*(i<2?1-ss(.8,.93,t):1)})}

// ---- pilihan
const P={w:'gaharu',nama:'',fon:0,saiz:0,kad:''};let lk=0;
const harga=()=>SAIZ[P.saiz][1];

// ---- ukiran
function ukir(x,s,fon,cx,cy,lb,tg,al,ki,u){if(al<.01||!s)return;const[ff,fs]=FON[fon];x.save();x.globalAlpha=al;x.textAlign='center';x.textBaseline='middle';let z=tg*fs;x.font=`${z}px ${ff},Cor`;const m=x.measureText(s).width;if(m>lb){z*=lb/m;x.font=`${z}px ${ff},Cor`}
 const o=Math.max(.5,z*.018);x.fillStyle='rgba(20,4,0,.7)';x.fillText(s,cx-o*.6,cy-o);x.fillStyle='rgba(255,226,180,.6)';x.fillText(s,cx+o*.6,cy+o);const g=x.createLinearGradient(cx-lb*.6,0,cx+lb*.6,0),k=cl(ki,.2,.8);for(const[p,q]of[[0,'rgba(240,206,150,.72)'],[k-.18,'rgba(240,206,150,.76)'],[k,'rgba(255,248,230,1)'],[k+.18,'rgba(240,206,150,.76)'],[1,'rgba(240,206,150,.72)']])g.addColorStop(p,q);x.shadowColor=`rgba(${u},.4)`;x.shadowBlur=z*.3;x.fillStyle=g;x.fillText(s,cx,cy);x.restore()}

// ---- pentas: satu bilik, botol dan songket bertukar; kemudian kotak
const st=$('#st'),pn=$('#pn'),z=pn.getContext('2d'),gb={};let kotorP=true,lama=null,kini=null,mix=1,arah=1,tutup=0,kad=0,ki=.4,K={s:1,f:.515,t:.4};
function gambar(n){if(!gb[n]){const i=new Image();i.src=`w/${n}.webp`;i.decode().then(()=>{i.ok=1;kotorP=true}).catch(()=>{});gb[n]=i}return gb[n]}
const kunci=()=>lk>=3?`kotak-${P.w}`:P.w;
// s: zum, f: titik gambar yang difokus, t: kedudukannya pada skrin
function kamera(){const pendek=innerHeight<560;if(L())return lk>=3?{s:1.2,f:.47,t:.5,k:1}:lk===1?{s:1.5,f:.5,t:.52}:{s:lk===2?[1,1.12][P.saiz]:1.08,f:.5,t:.5};return lk>=3?innerHeight<720?{s:.74,f:.475,t:pendek?.25:.325,k:1}:{s:.8,f:.475,t:.345,k:1}:lk===1?{s:pendek?1.9:1.42,f:.555,t:pendek?.24:.385}:{s:lk===2?[1,1.12][P.saiz]:1,f:.515,t:.395}}
function lukisP(){const w=pn.width,g=pn.height,k=kunci();if(k!==kini){if(!gambar(k).ok)return;lama=kini;kini=k;mix=lama&&!diam?0:1;if(lama&&lama.startsWith('kotak')!==k.startsWith('kotak')){const t=kamera();K={...t}}kotorP=true}
 const t=kamera(),e=diam?1:.075,tt=lk===4?1:0,tk=lk>=3&&P.kad&&lk<4?1:0;if(Math.abs(K.s-t.s)+Math.abs(K.f-t.f)+Math.abs(K.t-t.t)>.0008||mix<1||Math.abs(tutup-tt)>.002||Math.abs(kad-tk)>.004)kotorP=true;if(!kotorP)return;kotorP=false;
 for(const q of['s','f','t'])K[q]=ca(K[q],t[q],e);tutup=diam?tt:Math.abs(tutup-tt)<.002?tt:ca(tutup,tt,.06);kad=diam?tk:ca(kad,tk,.12);mix=Math.min(1,mix+.026);
 z.globalAlpha=1;z.fillStyle=KAYU;z.fillRect(0,0,w,g);if(lama&&mix<1)satu(lama,1);const m=mix*mix*(3-2*mix);
 if(lama&&mix<1&&!k.startsWith('kotak')&&!lama.startsWith('kotak')){// kain baru menyapu dari kiri
  const l=L()?w*.44:0,lb=w-l,j=lb*.42,x=ca(l-j,w+j,arah>0?m:1-m),o=lapis(w,g),y=o.getContext('2d');y.clearRect(0,0,w,g);satu(k,1,y);y.globalCompositeOperation='destination-in';const q=y.createLinearGradient(x-j,0,x+j,0);q.addColorStop(arah>0?0:1,'#000');q.addColorStop(arah>0?1:0,'#0000');y.fillStyle=q;y.fillRect(0,0,w,g);y.globalCompositeOperation='source-over';z.drawImage(o,0,0)}else satu(k,m)}
let lp;function lapis(w,g){lp??=document.createElement('canvas');if(lp.width!==w||lp.height!==g){lp.width=w;lp.height=g}return lp}
function satu(k,al,x=z){const i=gambar(k);if(!i.ok)return;const W0=pn.width,g=pn.height,l=L()?W0*.44:0,w=W0-l,kot=k.startsWith('kotak');let S=L()?(kot?g/i.height*K.s:Math.max(w/i.width,g/i.height)*Math.max(1,K.s*.9)):Math.max(w/i.width,g/i.height)*K.s;
 const dw=i.width*S,dh=i.height*S,X=l+(w-dw)/2+(kot?0:-(dw*.003)),Y=kot?g*K.t-dh*K.f:Math.min(0,g*K.t-dh*K.f);x.save();x.beginPath();x.rect(l,0,w,g);x.clip();x.globalAlpha=al;x.drawImage(i,X,Y,dw,dh);const u=WANGI[k.replace('kotak-','')].u,n=P.nama;
 if(kot){ukir(x,n,P.fon,X+dw*.505,Y+dh*.51,dw*.23,dw*.088,al,ki,u);kertas(x,X,Y,dw,dh,al*kad);lid(x,X,Y,dw,dh,al)}else ukir(x,n,P.fon,X+dw*.503,Y+dh*.562,dw*.185,dw*.072,al,ki,u);
 const q=(a,b,c,d,r)=>{const q=x.createLinearGradient(a,b,c,d);q.addColorStop(0,KAYU);q.addColorStop(1,'#0c070500');x.fillStyle=q;x.fillRect(...r)};x.globalAlpha=al;if(dw<w){q(X,0,X+dw*.14,0,[X-1,0,dw*.14+1,g]);q(X+dw,0,X+dw*.86,0,[X+dw*.86,0,dw*.14+2,g])}if(Y>0)q(0,Y,0,Y+dh*.1,[l,Y-1,w,dh*.1]);if(Y+dh<g)q(0,Y+dh,0,Y+dh*.9,[l,Y+dh*.9,w,dh*.1+2]);x.restore()}
function kertas(x,X,Y,dw,dh,al){if(al<.02)return;const w=dw*.47,t=w*.6;x.save();x.translate(X+dw*.52,Y+dh*(.725+.04*(1-al)));x.rotate(-.05);x.globalAlpha=Math.min(1,al);x.shadowColor='rgba(0,0,0,.65)';x.shadowBlur=w*.09;x.shadowOffsetY=w*.035;const q=x.createLinearGradient(-w/2,-t/2,w/2,t/2);q.addColorStop(0,'#f0e4ca');q.addColorStop(1,'#d8c297');x.fillStyle=q;x.fillRect(-w/2,-t/2,w,t);x.shadowColor='transparent';x.strokeStyle='#b5893f88';x.lineWidth=w*.004;x.strokeRect(-w*.47,-t*.45,w*.94,t*.9);x.fillStyle='#3a1a0c';x.textAlign='center';x.textBaseline='middle';
 let f=w*.12,b;for(;;){x.font=`${f}px Allura,Cor`;b=[];for(const p of P.kad.split('\n')){let s='';for(const k of p.split(' ')){const n=s?s+' '+k:k;if(x.measureText(n).width>w*.82&&s){b.push(s);s=k}else s=n}b.push(s)}if(f<w*.05||b.length*f*1.08<t*.78&&b.every(s=>x.measureText(s).width<w*.86))break;f*=.94}b.forEach((s,i)=>x.fillText(s,0,(i-(b.length-1)/2)*f*1.08));x.restore()}
function lid(x,X,Y,dw,dh,al){if(tutup<.004)return;const i=gambar('tutup');if(!i.ok)return;const a=[.115,.109,.769,.728],e=tutup,ty=-(1-e)*dh*.9,lx=X+dw*a[0],ly=Y+dh*a[1]+ty;x.save();x.globalAlpha=al*cl(e*5);x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=dw*.07*(1.4-e);x.shadowOffsetY=dw*.045*(1.4-e);x.drawImage(i,i.width*a[0],i.height*a[1],i.width*a[2],i.height*a[3],lx,ly,dw*a[2],dh*a[3]);x.shadowColor='transparent';
 const s=P.nama||'Larut',[ff,fs]=FON[P.nama?P.fon:0];let f=dw*.12*fs;x.font=`${f}px ${ff},Cor`;const m=x.measureText(s).width;if(m>dw*.4)x.font=`${f*dw*.4/m}px ${ff},Cor`;x.textAlign='center';x.textBaseline='middle';const cx=X+dw*.5,cy=Y+dh*.45+ty;x.globalAlpha*=ss(.55,1,e);x.fillStyle='rgba(20,6,0,.7)';x.fillText(s,cx,cy-dw*.003);x.fillStyle='#dfb672';x.fillText(s,cx,cy);x.restore()}

// ---- langkah
const lks=$$('.lk'),nm=$('#nama'),kd=$('#kad');
$('#tj').innerHTML=Object.entries(WANGI).map(([k,v])=>`<button type="button" data-v="${k}">${v.n}</button>`).join('');
$('#fn').innerHTML=FON.map((f,i)=>`<button type="button" data-v="${i}" aria-label="Gaya tulisan ${i+1}" style="font-family:${f[0]};font-size:${25*f[1]}px"></button>`).join('');
$('#sz').innerHTML=SAIZ.map((s,i)=>`<button type="button" data-v="${i}"><b>${s[0]}</b><span>${rm(s[1])}</span></button>`).join('');
function segar(){for(const[q,v]of[['#tj',P.w],['#fn',P.fon],['#sz',P.saiz]])$$(q+' button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v===String(v)));$$('#fn button').forEach(e=>e.textContent=P.nama&&P.nama.split(' ')[0].length<8?P.nama.split(' ')[0]:'Aisyah');$('#jt').textContent=WANGI[P.w].n;$('#jx').innerHTML=`${WANGI[P.w].x}<br>Dari ${rm(SAIZ[0][1])}`;$('#tn').textContent=P.nama?'Teruskan':'Teruskan tanpa nama';$('#rj').textContent=P.nama?`Untuk ${P.nama}`:`Larut ${WANGI[P.w].n}`;$('#rx').textContent=`${P.nama?`Larut ${WANGI[P.w].n}, `:''}${SAIZ[P.saiz][0]}, kotak kayu ukir dan ${WANGI[P.w].k}. ${rm(harga())}.`;kotorP=true;try{sessionStorage.larut2=JSON.stringify(P)}catch{}}
function pergi(n,fokus=true){lk=cl(n,0,4);lks.forEach((e,i)=>{e.classList.toggle('on',i===lk);e.inert=i!==lk});$('#bk').hidden=!lk;$('#jl').style.width=lk*25+'%';kotorP=true;denting(lk===4?196:[294,330,392,440][lk]);if(fokus)st.scrollIntoView({behavior:diam?'auto':'smooth',block:'start'})}
const tukar=(w,a)=>{if(w===P.w)return;arah=a;P.w=w;denting({gaharu:294,mawar:392,amber:494}[w]);segar()};
const susun=Object.keys(WANGI);
$('#tj').addEventListener('click',e=>{const v=e.target.dataset.v;if(v)tukar(v,susun.indexOf(v)>susun.indexOf(P.w)?1:-1)});
for(const[q,k]of[['#fn','fon'],['#sz','saiz']])$(q).addEventListener('click',e=>{const b=e.target.closest('button');if(b){P[k]=+b.dataset.v;denting(330);segar()}});
$$('[data-t]').forEach(b=>b.addEventListener('click',()=>{document.activeElement.blur();pergi(lk+1)}));$('#bk').addEventListener('click',()=>pergi(lk-1));
nm.addEventListener('input',()=>{P.nama=nm.value.trim().replace(/\s+/g,' ');segar()});nm.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();nm.blur()}});kd.addEventListener('input',()=>{P.kad=kd.value.trim();segar()});
let sx=null,sy=0;st.addEventListener('pointerdown',e=>{if(!e.target.closest('button,input,textarea')){sx=e.clientX;sy=e.clientY}});st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();ki=(e.clientX-r.left)/r.width;kotorP=true});
addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;if(lk===0&&Math.abs(d)>44&&Math.abs(d)>Math.abs(e.clientY-sy)){const i=susun.indexOf(P.w)+(d<0?1:-1);tukar(susun[(i+3)%3],d<0?1:-1)}sx=null});addEventListener('pointercancel',()=>sx=null);
st.addEventListener('touchend',e=>{if(sx===null)return;const t=e.changedTouches[0],d=t.clientX-sx;if(lk===0&&Math.abs(d)>44&&Math.abs(d)>Math.abs(t.clientY-sy)){const i=susun.indexOf(P.w)+(d<0?1:-1);sx=null;tukar(susun[(i+3)%3],d<0?1:-1)}},{passive:true});
$('#bo').addEventListener('submit',e=>{e.preventDefault();if(lk<4)return;$('#dm').textContent=['Salam, saya ingin menempah:',`Larut ${WANGI[P.w].n}, ${SAIZ[P.saiz][0]}`,P.nama?`Ukiran nama: ${P.nama}`:'Tanpa ukiran nama',...(P.kad?[`Kad: ${P.kad}`]:[]),`Jumlah: ${rm(harga())}`].join('\n');$('#dp').showModal()});
$('#dp').addEventListener('click',e=>{if(e.target===$('#dp'))$('#dp').close()});
$('#sp').addEventListener('click',async()=>{const b=$('#sp'),s=b.textContent;b.textContent='Sebentar';try{const i=gambar(P.w);await i.decode();const k=document.createElement('canvas');k.width=1080;k.height=1920;const x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,1080,1920);ukir(x,P.nama,P.fon,543,1079,200,78,1,.42,WANGI[P.w].u);const q=x.createLinearGradient(0,1440,0,1920);q.addColorStop(0,'#0c070500');q.addColorStop(1,'#0c0705e6');x.fillStyle=q;x.fillRect(0,1440,1080,480);x.textAlign='center';x.fillStyle='#f1e6cf';x.font='84px Cor';x.fillText('Larut',540,1800);
 const bl=await new Promise(r=>k.toBlob(r,'image/jpeg',.93)),f=new File([bl],`larut-${(P.nama||P.w).toLowerCase().replace(/[^a-z0-9]+/g,'-')}.jpg`,{type:'image/jpeg'});if(telefon&&navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}b.textContent=s}catch(e){b.textContent=e.name==='AbortError'?s:'Cuba lagi'}});
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();for(const k of[...susun,...susun.map(s=>'kotak-'+s),'tutup'])gambar(k)},{rootMargin:'200%'}).observe(st);

// ---- bunyi: dengung rendah dan pukulan gamelan, dibuat terus dalam pelayar
let ac,gm,gema,on=false;
function siap(){ac=new(window.AudioContext||webkitAudioContext)();gm=ac.createGain();gm.gain.value=0;gm.connect(ac.destination);gema=ac.createConvolver();const n=ac.sampleRate*4,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}gema.buffer=b;const gg=ac.createGain();gg.gain.value=.55;gema.connect(gg).connect(gm);const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=340;const v=ac.createGain();v.gain.value=.34;lp.connect(v);v.connect(gm);v.connect(gema);for(const[f,a]of[[73.4,.3],[110,.18],[146.8,.14],[220,.06]]){const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),h=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.value=a;l.frequency.value=.04+Math.random()*.08;h.gain.value=a*.5;l.connect(h).connect(g.gain);o.connect(g).connect(lp);o.start();l.start()}}
function denting(f){if(!ac||!on)return;const t=ac.currentTime;for(const[m,v,d]of[[1,.2,3.4],[2.01,.07,2],[2.98,.05,1.2],[4.2,.02,.6]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(gm);g.connect(gema);o.start(t);o.stop(t+d+.1)}}
$('#bunyi').addEventListener('click',()=>{if(!ac)siap();on=!on;ac.resume();gm.gain.setTargetAtTime(on?.75:0,ac.currentTime,.5);$('#bunyi').setAttribute('aria-pressed',on);if(on)denting(294)});document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():on&&ac.resume()});

// ---- gelung
let MT=1;function saiz(){D=Math.min(devicePixelRatio||1,2);const r=$('#mula .pt').getBoundingClientRect();W=fl.width=Math.round(r.width*D*(LY?MT:1));Hh=fl.height=Math.round(r.height*D*(LY?MT:1));kotor=true}
new ResizeObserver(()=>{const r=st.getBoundingClientRect(),a=Math.round(r.width*D),b=Math.round(r.height*D);if(a!==pn.width||b!==pn.height){pn.width=a;pn.height=b;kotorP=true;lukisP()}}).observe(st);
addEventListener('resize',()=>{if(innerWidth!==lw||!telefon){lw=innerWidth;saiz()}});
let bg=-1,wk=0;function gelung(t){const dt=Math.min(.05,(t-wk)/1000||.016);wk=t;const r=mula.getBoundingClientRect(),q=isi.getBoundingClientRect(),s=st.getBoundingClientRect();pr=cl(-r.top/(r.height-innerHeight));const d=pr-ps;ps=diam||Math.abs(d)<.00005?pr:ps+d*(1-Math.exp(-dt*9));if(pr>.02)habisKain();
 if(r.bottom>0){const k=ps<.1?0:ps>.62?1:-1;if(k!==kk){kk=k;kt.forEach(e=>{const o=+e.dataset.k===k;e.classList.toggle('on',o);e.inert=!o})}if(kotor||Math.abs(d)>.00005){kotor=false;lukis(ps)}}
 if(q.top<innerHeight&&q.bottom>0){const t=cl(-q.top/(q.height-innerHeight));qs=diam?t:ca(qs,t,1-Math.exp(-dt*9));if(Math.abs(qs-bg)>.0003){bg=qs;bahan(qs)}}
 document.body.classList.toggle('dlm',lk>0&&s.top<80&&s.bottom>120);if(s.top<innerHeight&&s.bottom>0)lukisP();requestAnimationFrame(gelung)}
try{Object.assign(P,JSON.parse(sessionStorage.larut2||'{}'))}catch{}const qn=new URLSearchParams(location.search).get('nama');if(qn)P.nama=qn.slice(0,12);if(!WANGI[P.w])P.w='gaharu';if(!SAIZ[P.saiz])P.saiz=0;nm.value=P.nama;kd.value=P.kad;
kt.forEach(e=>e.inert=e.dataset.k!=='0');segar();pergi(0,false);bahan(0);saiz();K={...kamera()};Promise.all(['Cor','Allura','BodoniI'].map(f=>document.fonts.load(`40px ${f}`))).then(()=>kotorP=true);if(!LY)for(let i=0;i<4;i++)muat();requestAnimationFrame(gelung);
