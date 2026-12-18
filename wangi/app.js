// Larut. Ubah harga, jenis dan ayat di sini.
const SAIZ=[['30 ml',149],['50 ml',219],['100 ml',349]],KOTAK=45;
const JENIS={
 gaharu:{n:'Larut Gaharu',x:'Kayu dan asap paling kuat',u:[255,120,40]},
 mawar:{n:'Larut Mawar',x:'Mawar paling kuat, gaharu di hujung',u:[255,70,110]},
 amber:{n:'Larut Amber',x:'Manis dan hangat, paling senang dipakai',u:[255,180,60]}};
const FON=[['Kemas','Belleza',1],['Klasik','BodoniI',.96],['Tangan','Allura',1.3]];
const BAU={
 gaharu:{f:[.22,.25],z:1.75,w:[58,92,70],t:'Gaharu',x:'Pekat macam kayu dan asap. Yang ni tinggal pada baju sampai esok.'},
 mawar:{f:[.74,.46],z:1.7,w:[205,18,48],t:'Mawar',x:'Yang mula-mula orang perasan bila awak lalu. Lepas setengah jam ia jadi lembut.'},
 amber:{f:[.2,.4],z:1.8,w:[255,140,22],t:'Amber',x:'Manis dan hangat. Keluar bila minyak dah sebati dengan kulit.'}};
const JAM=[[45,'Baru pakai. Mawar naik dulu, orang sebelah pun perasan.'],[180,'Mawar makin lembut, amber mula masuk. Waktu ni yang paling sedap.'],[360,'Amber dah sebati dengan kulit. Manis, tapi tak melekit.'],[600,'Tinggal gaharu dan sikit amber. Macam asap bukhur di hujung baju.'],[721,'Dah pagi. Baju semalam masih bau gaharu.']];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)},ca=(a,b,t)=>a+(b-a)*t;
const diam=matchMedia('(prefers-reduced-motion:reduce)').matches,telefon=/Mobi/.test(navigator.userAgent),lebar=()=>innerWidth>=800;

// ---- bingkai filem: kasar dulu, kemudian penuh. Hanya yang berdekatan dinyahkod supaya phone tak berat.
class Filem{
 constructor(N,url,awal){this.N=N;this.url=url;this.blob=Array(N);this.bm=new Map();this.s=new Set();this.f=0;this.k=true;this.g=[...awal];const ada=new Set(awal);for(const s of[8,4,2,1])for(let i=0;i<N;i+=s)if(!ada.has(i)){ada.add(i);this.g.push(i)}}
 mula(){if(this.jalan)return;this.jalan=1;for(let i=0;i<4;i++)this.muat()}
 async muat(){while(this.g.length){const i=this.g.shift();try{const r=await fetch(this.url(i));if(r.ok){this.blob[i]=await r.blob();if(Math.abs(i-this.f)<10)this.nyah(i);this.k=true}}catch{}}}
 async nyah(i){if(!this.blob[i]||this.bm.has(i)||this.s.has(i))return;this.s.add(i);try{this.bm.set(i,await createImageBitmap(this.blob[i]));this.k=true}catch{}this.s.delete(i)}
 ambil(f){this.f=f;const a=Math.round(f);for(let d=0;d<9;d++){this.nyah(a+d);nya(this,a-d)}for(const[k,b]of this.bm)if(Math.abs(k-a)>14&&this.bm.size>1){b.close();this.bm.delete(k)}
  let j=null;for(const k of this.bm.keys())if(j===null||Math.abs(k-f)<Math.abs(j-f))j=k;
  if(j===null||Math.abs(j-a)>2){let n=-1;for(let i=0;i<this.N;i++)if(this.blob[i]&&(n<0||Math.abs(i-a)<Math.abs(n-a)))n=i;if(n>=0)this.nyah(n)}
  return j===null?null:this.bm.get(j)}
}
const nya=(o,i)=>i>=0&&o.nyah(i);
const NA=41,NB=144,N=NA+NB,NT=85,nol=i=>String(i).padStart(3,'0');
const F1=new Filem(N,i=>`b/${nol(i)}.webp`,[0,NA-1,8,16,24,32,4,12,20,28,36,N-1]),F2=new Filem(NT,i=>NT===2?`g/titik-${i?'b':'a'}.webp`:`t/${nol(i)}.webp`,[0,NT-1]);

// ---- pilihan pelanggan
const P={jenis:'gaharu',nama:'',fon:0,saiz:1,kotak:false,kad:''};
const harga=()=>SAIZ[P.saiz][1]+(P.kotak?KOTAK:0);

// ---- ukiran pada kaca
function ukir(x,s,fon,cx,cy,lb,tg,ch,al,ki,u=[255,120,40]){
 if(al<.01||!s)return;const[,ff,fs]=FON[fon];x.save();x.globalAlpha=al;x.textAlign='center';x.textBaseline='middle';
 let z=tg*fs;x.font=`${z}px ${ff},Belleza`;const m=x.measureText(s).width;if(m>lb){z*=lb/m;x.font=`${z}px ${ff},Belleza`}
 const o=Math.max(.6,z*.02);x.fillStyle=`rgba(20,0,0,${.55+.2*ch})`;x.fillText(s,cx-o*.6,cy-o);x.fillStyle=`rgba(255,214,170,${.16+.5*ch})`;x.fillText(s,cx+o*.6,cy+o);
 const g=x.createLinearGradient(cx-lb*.6,0,cx+lb*.6,0),k=cl(ki,.18,.82),r=ca(70,255,ch),q=ca(62,206,ch),w=ca(70,158,ch);
 for(const[p,c]of[[0,`rgba(${r},${q},${w},.64)`],[k-.16,`rgba(${r},${q},${w},.68)`],[k,`rgba(255,248,232,${.5+.5*ch})`],[k+.16,`rgba(${r},${q},${w},.68)`],[1,`rgba(${r},${q},${w},.64)`]])g.addColorStop(p,c);
 x.shadowColor=`rgba(${u},${.55*ch})`;x.shadowBlur=z*.35;x.fillStyle=g;x.fillText(s,cx,cy);x.restore()}

// ---- filem 1
const main=$('#mula'),fl=$('#fl'),c=fl.getContext('2d'),hb=$('#hb'),h=hb.getContext('2d'),kt=$$('.kt'),H=[.09,.58,.96];
let D=1,W=0,Hh=0,bau=null,fk={x:.5,y:.5,z:1,w:[150,62,26],a:0},pr=0,ps=0,kk=0,ptr=.45,buka=diam?1:0,tB=0,jx=0,jy=0,lampu=0,tekan=false,kotor=true;
function tepi(x0,x1,pad=0){const o='rgba(5,2,3,',q=c.createLinearGradient(x0,0,x1,0);for(const[k,v]of[[0,1],[.12,0],[.88,0],[1,1]])q.addColorStop(k,o+v+')');c.fillStyle=q;c.fillRect(x0,0,x1-x0,Hh);c.fillStyle='#050203';c.fillRect(0,0,x0+1,Hh);c.fillRect(x1-1,0,W,Hh)}
function lukis(p){
 const L=lebar(),b=cl((p-H[0])/(H[1]-H[0])),a=b>0?1:buka,f=b>0?NA-1+b*NB:a*(NA-1),A=F1.ambil(f);if(!A)return;
 const tg=bau&&kk===3?BAU[bau]:null,e=diam?1:.07;fk.x=ca(fk.x,tg?tg.f[0]:.5,e);fk.y=ca(fk.y,tg?tg.f[1]:.5,e);fk.z=ca(fk.z,tg?tg.z:1,e);fk.a=ca(fk.a,tg?1:0,e);if(tg)fk.w=fk.w.map((v,i)=>ca(v,tg.w[i],e*1.4));
 const r=Hh/W,awal=1-ss(.04,.3,b),sm=L?0:Math.max(awal*(r>1.95?.6:1),ss(0,1,b))*(1-ss(1,1.5,fk.z)),iw=A.width,ih=A.height;
 const penuh=Math.max(W/iw,Hh/ih),kecil=Hh/ih*(r>1.95?.85:.77),S=(L?Hh/ih:ca(penuh,kecil,sm))*fk.z*(1+.025*(1-buka)),dw=iw*S,dh=ih*S;
 let x=W*(L?.6+.08*fk.a:.5)-dw*fk.x,y=Hh/2-dh*(fk.z>1.001?ca(.5,fk.y+.1/fk.z,cl((fk.z-1)/.6)):.5);if(L)c.clearRect(0,0,W,Hh);else x=dw<W?(W-dw)/2:cl(x,W-dw,0);y=Math.min(0,Math.max(y,Math.min(0,Hh-dh)));
 // telefon: botol tertutup duduk di atas, beri ruang pada ayat
 if(!L&&b<.3&&dh<Hh)y=-dh*.07*awal;
 c.globalAlpha=1;if(y+dh<Hh-1){c.fillStyle='#050203';c.fillRect(0,0,W,Hh)}c.drawImage(A,x,y,dw,dh);
 const s=P.nama||'Larut',ch=ss(.25,1,a),u=[255,120,40];ukir(c,s,P.fon,x+dw*.5,y+dh*.535,dw*.275,dw*.1,ch,1-ss(0,.12,b),ptr,u);ukir(c,s,P.fon,x+dw*.497,y+dh*.69,dw*.22,dw*.075,.9,ss(.93,1,b)*(1-fk.a*.6),ptr,u);
 if(fk.a>.01){const[R,G,U]=fk.w,cx=x+dw*fk.x,cy=y+dh*fk.y,M=Math.max(W,Hh),q=c.createRadialGradient(cx,cy,M*.1,cx,cy,M*.62);c.globalCompositeOperation='multiply';q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(1,`rgba(${R*.22},${G*.22},${U*.22},${.93*fk.a})`);c.fillStyle=q;c.fillRect(0,0,W,Hh);c.globalCompositeOperation='soft-light';c.fillStyle=`rgba(${R},${G},${U},${.6*fk.a})`;c.fillRect(0,0,W,Hh);c.globalCompositeOperation='source-over'}
 if(lampu>.01){c.globalCompositeOperation='screen';const q=c.createRadialGradient(jx*D,jy*D,0,jx*D,jy*D,dw*.34);q.addColorStop(0,`rgba(255,170,96,${.3*lampu})`);q.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=q;c.fillRect(0,0,W,Hh);c.globalCompositeOperation='source-over'}
 if(!L&&dw<W-1)tepi(x,x+dw);
 if(L){c.globalCompositeOperation='destination-in';const kx=Math.max(x,W*.39),q=c.createLinearGradient(kx,0,Math.min(W,x+dw),0);for(const[o,v]of[[0,0],[.1,.22],[.26,1],[.74,1],[.9,.22],[1,0]])q.addColorStop(o,`rgba(0,0,0,${v})`);c.fillStyle=q;c.fillRect(0,0,W,Hh);c.globalCompositeOperation='source-over';$('#lt').style.cssText=`opacity:${ch*(.26+.2*fk.a)};--c:${fk.w.map((v,i)=>ca([150,62,26][i],v,fk.a))}`}}
const hd=Array.from({length:innerWidth<800?26:46},()=>({x:Math.random(),y:Math.random(),r:.4+Math.random()*1.3,v:.00012+Math.random()*.0003,f:Math.random()*6}));
function habuk(t,ch){h.clearRect(0,0,hb.width,hb.height);if(diam)return;h.fillStyle='#ffc48a';for(const o of hd){o.y-=o.v;if(o.y<-.02){o.y=1.02;o.x=Math.random()}const x=(o.x+Math.sin(t/2600+o.f)*.012)*hb.width,d=1-Math.min(1,Math.abs(x/hb.width-.5)*1.7);h.globalAlpha=(.1+.5*ch)*d*(.5+.5*Math.sin(t/900+o.f));h.beginPath();h.arc(x,o.y*hb.height,o.r*D/2,0,7);h.fill()}}
const gerak=e=>{const r=fl.getBoundingClientRect();jx=e.clientX-r.left;jy=e.clientY-r.top;ptr=cl(jx/r.width);tekan=true;kotor=true};
$('#pt').addEventListener('pointermove',gerak);$('#pt').addEventListener('pointerdown',gerak);addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')tekan=false});addEventListener('pointercancel',()=>tekan=false);$('#pt').addEventListener('pointerleave',()=>tekan=false);
function babak(p){const k=p<H[0]*.8?0:p<.18?-1:p<.42?2:p<H[1]-.03?-1:3;if(k===kk)return;kk=k;kt.forEach(e=>{const on=+e.dataset.k===k;e.classList.toggle('on',on);e.inert=!on});if(k!==3)pilihBau(null)}
function pilihBau(b){bau=b;$$('#bu button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.b===b));$('#bt').textContent=b?BAU[b].t:'Dalam ni ada tiga bau.';$('#bx').textContent=b?BAU[b].x:'Tekan satu untuk tengok dekat.';if(b)denting([392,587,494][Object.keys(BAU).indexOf(b)])}
$('#bu').addEventListener('click',e=>{const b=e.target.dataset.b;if(b)pilihBau(bau===b?null:b)});

// ---- filem 2: setitik
const ti=$('#titik'),ft=$('#ft'),d=ft.getContext('2d');let pt=0,pg=-1;
function lukisTitik(){const r=ti.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight*2.5)return;F2.mula();if(r.top>innerHeight)return;
 const p=cl(-r.top/(r.height-innerHeight));pt=diam?p:pt+(p-pt)*.16;$('.tt').style.opacity=ss(.05,.3,r.top<0?pt+.0:0)*1;if(Math.abs(pt-pg)<.0004&&!F2.k)return;if(pg<.7&&pt>=.7)denting(660);pg=pt;F2.k=false;
 const f=cl(pt/.86)*(NT-1),A=F2.ambil(f);if(!A)return;const w=ft.width,g=ft.height,L=lebar(),S=L?w*.62/A.width:Math.max(w/A.width,g/A.height),dw=A.width*S,dh=A.height*S,x=L?w-dw:(w-dw)/2,y=L?-dh*.12:(g-dh)*.0-dh*.02;d.fillStyle='#050203';d.fillRect(0,0,w,g);
 if(NT===2){const B=F2.bm.get(1),a=F2.bm.get(0);if(a)d.drawImage(a,x,y,dw,dh);if(B){d.globalAlpha=ss(.35,.6,pt);d.drawImage(B,x,y,dw,dh);d.globalAlpha=1}}else d.drawImage(A,x,y,dw,dh);
 if(L){const q=d.createLinearGradient(x,0,x+dw*.45,0);q.addColorStop(0,'#050203');q.addColorStop(1,'rgba(5,2,3,0)');d.fillStyle=q;d.fillRect(x,0,dw*.45,g)}
 const q=d.createLinearGradient(0,0,0,g);q.addColorStop(0,'#050203');q.addColorStop(.16,'rgba(5,2,3,0)');d.fillStyle=q;d.fillRect(0,0,w,g*.16)}

// ---- jam
const jr=$('#jr'),lapis=$$('.jl i');let sentuh=false;
function tetapJam(m){m=+m;jr.value=m;jr.style.setProperty('--v',m/7.2+'%');const t=20*60+m,j=Math.floor(t/60)%24,mi=t%60,j12=j%12||12,s=`${j12}.${String(mi).padStart(2,'0')} ${j>=19?'malam':j>=12?'petang':'pagi'}`;$('#jt').textContent=s;jr.setAttribute('aria-valuetext',s);const x=JAM.find(a=>m<a[0])[1];if($('#jx').textContent!==x)$('#jx').textContent=x;
 const k={mawar:1-ss(30,210,m),amber:ss(20,170,m)*(1-ss(330,560,m)),gaharu:ss(300,540,m)};for(const e of lapis){const v=k[e.dataset.n];e.style.opacity=v;e.style.transform=`scale(${1.04+.0002*m})`}$('#pagi').style.opacity=ss(590,720,m)}
jr.addEventListener('input',()=>{sentuh=true;tetapJam(jr.value)});jr.addEventListener('pointerdown',()=>sentuh=true);
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(diam||sentuh)return;let t0;const f=t=>{if(sentuh)return;t0??=t;const k=cl((t-t0)/9000);tetapJam(Math.round(720*k/5)*5);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.55}).observe($('#jam'));
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();lapis.forEach(i=>i.style.backgroundImage=`url(g/nota-${i.dataset.n}.webp)`)},{rootMargin:'150%'}).observe($('#jam'));
tetapJam(0);

// ---- pentas tempahan: botol, kotak, kad, penutup
const pn=$('#pn'),z=pn.getContext('2d'),gb={};let babakP='botol',tutup=0,kePenutup=0,mix=1,lama=null,kini=null,zm=SAIZ.length,kotorP=true,kadA=0;
function gambar(n){if(!gb[n]){const i=new Image();i.src=`g/${n}.webp`;i.decode().then(()=>{i.ok=1;kotorP=true}).catch(()=>{});gb[n]=i}return gb[n]}
const kunciG=()=>babakP==='kotak'&&P.kotak?`kotak-${P.jenis}`:P.jenis;
let sz=[.82,.91,1][P.saiz];
function lukisP(){const w=pn.width,g=pn.height,k=kunciG();if(k!==kini){lama=kini;kini=k;mix=lama?0:1;kotorP=true}
 const ts=babakP==='kotak'?1:[.82,.91,1][P.saiz];if(mix<1||Math.abs(ts-sz)>.001||Math.abs(tutup-kePenutup)>.001||Math.abs(kadA-(P.kad&&P.kotak&&!kePenutup?1:0))>.004)kotorP=true;if(!kotorP)return;kotorP=false;
 mix=diam?1:Math.min(1,mix+.045);sz=diam?ts:ca(sz,ts,.12);tutup=diam?kePenutup:Math.abs(tutup-kePenutup)<.002?kePenutup:ca(tutup,kePenutup,.075);const kt_=P.kad&&P.kotak&&!kePenutup?1:0;kadA=diam?kt_:ca(kadA,kt_,.14);
 z.globalAlpha=1;z.fillStyle='#050203';z.fillRect(0,0,w,g);
 if(lama&&mix<1)satuP(z,w,g,lama,1);satuP(z,w,g,kini,mix*mix*(3-2*mix))}
function satuP(x,w,g,k,al,lain){const i=gambar(k);if(!i.ok)return;const kotak=k.startsWith('kotak'),y0=kotak?.1:.12,y1=kotak?.86:.78,s=lain?.scale??(kotak?1:sz);let S=g/(i.height*(y1-y0))*s;if(lebar()&&!lain)S=Math.min(S,w*1.25/i.width);
 const dw=i.width*S,dh=i.height*S,X=(w-dw)/2,Y=kotak?(g-dh*(y0+y1))/2:g*(lebar()?.86:.9)-dh*y1+(lebar()?0:g*.06);x.save();x.globalAlpha=al;x.drawImage(i,X,Y,dw,dh);
 const j=k.replace('kotak-',''),u=JENIS[j].u,n=P.nama||'Larut';
 if(kotak){ukir(x,n,P.fon,X+dw*.501,Y+dh*.515,dw*.235,dw*.085,.95,al,.45,u);kad(x,X,Y,dw,dh,al*kadA);penutup(x,X,Y,dw,dh,al)}else ukir(x,n,P.fon,X+dw*.5,Y+dh*.535,dw*.275,dw*.1,1,al,.42,u);
 if(dw<w){x.globalAlpha=al;const q=x.createLinearGradient(X,0,X+dw,0);for(const[o,v]of[[0,1],[.11,0],[.89,0],[1,1]])q.addColorStop(o,`rgba(5,2,3,${v})`);x.fillStyle=q;x.fillRect(X-1,0,dw+2,g)}
 if(Y>0){const q=x.createLinearGradient(0,Y,0,Y+dh*.12);q.addColorStop(0,'#050203');q.addColorStop(1,'rgba(5,2,3,0)');x.fillStyle=q;x.fillRect(0,Y-1,w,dh*.12)}x.restore()}
function kad(x,X,Y,dw,dh,al){if(al<.02)return;const w=dw*.5,t=w*.62;x.save();x.translate(X+dw*.53,Y+dh*(.735+.05*(1-al)));x.rotate(-.07);x.globalAlpha=Math.min(1,al);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=w*.08;x.shadowOffsetY=w*.03;const q=x.createLinearGradient(-w/2,-t/2,w/2,t/2);q.addColorStop(0,'#efe0c8');q.addColorStop(1,'#d9bf9c');x.fillStyle=q;x.fillRect(-w/2,-t/2,w,t);x.shadowColor='transparent';x.fillStyle='#4a160c';x.textAlign='center';x.textBaseline='middle';
 let f=w*.125,b;for(;;){x.font=`${f}px Allura,Belleza`;b=[];for(const p of P.kad.split('\n')){let s='';for(const k of p.split(' ')){const n=s?s+' '+k:k;if(x.measureText(n).width>w*.86&&s){b.push(s);s=k}else s=n}b.push(s)}if(f<w*.05||b.length*f*1.08<t*.86&&b.every(s=>x.measureText(s).width<w*.9))break;f*=.94}b.forEach((s,i)=>x.fillText(s,0,(i-(b.length-1)/2)*f*1.08));x.restore()}
function penutup(x,X,Y,dw,dh,al){if(tutup<.004)return;const i=gambar('kotak-tutup');if(!i.ok)return;const a=[.112,.108,.778,.73],e=tutup,ty=-(1-e)*dh*.95,lx=X+dw*a[0],ly=Y+dh*a[1]+ty;x.save();x.globalAlpha=al*cl(e*4);x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=dw*.06*(1.4-e);x.shadowOffsetY=dw*.04*(1.4-e);x.drawImage(i,i.width*a[0],i.height*a[1],i.width*a[2],i.height*a[3],lx,ly,dw*a[2],dh*a[3]);x.shadowColor='transparent';
 const s=P.nama||'Larut',[,ff,fs]=FON[P.fon];let f=dw*.13*fs;x.font=`${f}px ${ff},Belleza`;const m=x.measureText(s).width;if(m>dw*.5)x.font=`${f*dw*.5/m}px ${ff},Belleza`;x.textAlign='center';x.textBaseline='middle';const cx=X+dw*.5,cy=Y+dh*.46+ty;x.globalAlpha*=ss(.5,1,e);x.fillStyle='rgba(255,190,130,.3)';x.fillText(s,cx,cy+dw*.003);x.fillStyle='#d8a869';x.fillText(s,cx,cy);x.restore()}

// ---- borang
$('#jn').innerHTML=Object.entries(JENIS).map(([k,v])=>`<button type="button" data-v="${k}"><span style="background-image:url(g/${k}.webp)"></span><div><b>${v.n}</b><small>${v.x}</small></div></button>`).join('');
$('#sz').innerHTML=SAIZ.map((s,i)=>`<button type="button" data-v="${i}"><b>${s[0]}</b><small>RM${s[1]}</small></button>`).join('');
$('#fn').innerHTML=FON.map((s,i)=>`<button type="button" data-v="${i}" aria-label="Tulisan ${s[0]}" style="font-family:${s[1]};font-size:${21*s[2]}px">${s[0]}</button>`).join('');
const nm=$('#nama');
function segar(){for(const[q,v]of[['#jn',P.jenis],['#sz',P.saiz],['#fn',P.fon]])$$(q+' button').forEach(e=>e.setAttribute('aria-pressed',e.dataset.v===String(v)));$$('#fn button').forEach((e,i)=>e.textContent=P.nama||FON[i][0]);document.body.dataset.j=P.jenis;$('#hs').textContent=`${JENIS[P.jenis].n}, ${SAIZ[P.saiz][0]}`;$('#hh').textContent='RM'+harga();$('#kd').hidden=!P.kotak;kotorP=kotor=true;try{sessionStorage.larut=JSON.stringify(P)}catch{}}
const pentas=b=>{if(b===babakP)return;babakP=b;kePenutup=0;kotorP=true};
for(const[q,k,n]of[['#jn','jenis'],['#sz','saiz',1],['#fn','fon',1]])$(q).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;P[k]=n?+b.dataset.v:b.dataset.v;pentas('botol');denting(k==='jenis'?{gaharu:392,mawar:587,amber:494}[P.jenis]:523);segar()});
nm.addEventListener('input',()=>{P.nama=nm.value.trim().replace(/\s+/g,' ');pentas('botol');segar()});
$('#ko').addEventListener('change',e=>{P.kotak=e.target.checked;pentas(P.kotak?'kotak':'botol');segar()});
$('#kad').addEventListener('input',e=>{P.kad=e.target.value.trim();pentas('kotak');kePenutup=0;segar()});
for(const i of[nm,$('#kad')]){i.addEventListener('focus',()=>{if(telefon||innerWidth<800)document.body.classList.add('taip');pentas(i===nm?'botol':P.kotak?'kotak':'botol')});i.addEventListener('blur',()=>document.body.classList.remove('taip'))}
nm.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();nm.blur()}});
$('#bo').addEventListener('submit',e=>{e.preventDefault();const L=['Salam, saya nak pesan:',`${JENIS[P.jenis].n}, ${SAIZ[P.saiz][0]}`,P.nama?`Ukir nama: ${P.nama} (tulisan ${FON[P.fon][0].toLowerCase()})`:'Tak perlu ukir nama'];if(P.kotak){L.push('Dengan kotak kayu');if(P.kad)L.push(`Kad: "${P.kad}"`)}L.push(`Jumlah: RM${harga()}`);$('#dm').textContent=L.join('\n');
 if(P.kotak){pentas('kotak');kePenutup=1;kotorP=true;denting(330);setTimeout(()=>$('#dp').showModal(),diam?0:2100)}else $('#dp').showModal()});
$('#dp').addEventListener('close',()=>{kePenutup=0;kotorP=true});$('#dp').addEventListener('click',e=>{if(e.target===$('#dp'))$('#dp').close()});
$('#sp').addEventListener('click',async()=>{const b=$('#sp'),s=b.textContent;b.textContent='Sekejap';try{const i=gambar(kunciG());await i.decode();const k=document.createElement('canvas');k.width=1080;k.height=1920;const x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,1080,1920);const u=JENIS[P.jenis].u,n=P.nama||'Larut';if(kunciG().startsWith('kotak')){ukir(x,n,P.fon,541,989,254,92,.95,1,.45,u);if(P.kad)kad(x,0,0,1080,1920,1)}else ukir(x,n,P.fon,540,1027,297,108,1,1,.42,u);x.textAlign='center';x.fillStyle='#f6dfc6';x.font='60px Belleza';x.fillText('Larut',540,1790);
 const bl=await new Promise(r=>k.toBlob(r,'image/jpeg',.92)),f=new File([bl],`larut-${(P.nama||'botol').toLowerCase().replace(/[^a-z0-9]+/g,'-')}.jpg`,{type:'image/jpeg'});if(telefon&&navigator.canShare?.({files:[f]}))await navigator.share({files:[f]});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}b.textContent=s}catch(e){b.textContent=e.name==='AbortError'?s:'Cuba lagi'}});
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();for(const k of['gaharu','mawar','amber','kotak-gaharu','kotak-mawar','kotak-amber','kotak-tutup'])gambar(k)},{rootMargin:'120%'}).observe($('#tempah'));

// ---- bunyi: dibuat terus dalam pelayar
let ac,gm,gp,gema,on=false,la=-1;
function siapBunyi(){ac=new(window.AudioContext||webkitAudioContext)();gm=ac.createGain();gm.gain.value=0;gm.connect(ac.destination);gema=ac.createConvolver();const n=ac.sampleRate*3.2,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)}gema.buffer=b;const gg=ac.createGain();gg.gain.value=.5;gema.connect(gg).connect(gm);gp=ac.createBiquadFilter();gp.type='lowpass';gp.frequency.value=420;const gv=ac.createGain();gv.gain.value=.5;gp.connect(gv);gv.connect(gm);gv.connect(gema);
 for(const[f,v]of[[55,.3],[82.4,.2],[110.3,.16],[164.8,.1],[220.6,.06],[277.2,.04]]){const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.value=v;l.frequency.value=.05+Math.random()*.1;lg.gain.value=v*.5;l.connect(lg).connect(g.gain);o.connect(g).connect(gp);o.start();l.start()}}
function denting(f){if(!ac||!on)return;const t=ac.currentTime;for(const[m,v]of[[1,.16],[2.76,.07],[5.4,.03]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*m*2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+2.6/m);o.connect(g);g.connect(gm);g.connect(gema);o.start(t);o.stop(t+3)}}
$('#bunyi').addEventListener('click',()=>{if(!ac)siapBunyi();on=!on;ac.resume();gm.gain.setTargetAtTime(on?.7:0,ac.currentTime,.4);$('#bunyi').setAttribute('aria-pressed',on);if(on)denting(392)});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():on&&ac.resume()});

// ---- gelung utama
let lw=innerWidth,jl=0;
function saiz(){D=Math.min(devicePixelRatio||1,2);const r=$('#pt').getBoundingClientRect();W=fl.width=Math.round(r.width*D);Hh=fl.height=Math.round(r.height*D);hb.width=W/2;hb.height=Hh/2;ft.width=W;ft.height=Hh;saizP();kotor=F2.k=true}
function saizP(){const r=pn.getBoundingClientRect(),a=Math.round(r.width*D),b=Math.round(r.height*D);if(a!==pn.width||b!==pn.height){pn.width=a;pn.height=b;kotorP=true}}
new ResizeObserver(()=>{saizP();lukisP()}).observe(pn);
const sasar=()=>{pr=cl(scrollY/(main.offsetHeight-innerHeight))};
addEventListener('scroll',()=>{sasar();kotor=true},{passive:true});addEventListener('resize',()=>{if(innerWidth!==lw||!telefon){lw=innerWidth;saiz()}sasar()});
function pergi(p,ms){const y0=scrollY,y1=p*(main.offsetHeight-innerHeight);if(diam)return scrollTo(0,y1);const s=performance.now(),id=++jl;const f=t=>{if(id!==jl)return;const k=cl((t-s)/ms);scrollTo(0,y0+(y1-y0)*(k*k*(3-2*k)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
for(const e of['wheel','touchstart'])addEventListener(e,()=>jl++,{passive:true});
$('#dalam').addEventListener('click',()=>pergi(.68,8000));
let tl=0;function gelung(t){const dt=Math.min(50,t-tl);tl=t;const dp=pr-ps;ps=diam||Math.abs(dp)<.00005?pr:ps+dp*.14;lampu=ca(lampu,tekan?1:0,.09);
 if(buka<1&&F1.blob[0]&&F1.blob[NA-1]&&(F1.blob.filter(Boolean).length>=8)){tB+=dt;buka=ss(0,1,tB/2800);kotor=true}
 if(scrollY<main.offsetHeight){babak(ps);if(Math.abs(dp)>.00005||kotor||F1.k||lampu>.01||fk.a>.01||fk.z>1.002){kotor=F1.k=false;lukis(ps)}habuk(t,buka);if(ac&&on){const v=260+cl((ps-H[0])/(H[1]-H[0]))*1100;if(Math.abs(v-la)>4){la=v;gp.frequency.setTargetAtTime(v,ac.currentTime,.25)}}}
 lukisTitik();const r=pn.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)lukisP();requestAnimationFrame(gelung)}

try{Object.assign(P,JSON.parse(sessionStorage.larut||'{}'))}catch{}
const qn=new URLSearchParams(location.search).get('nama');if(qn)P.nama=qn.slice(0,12);if(!JENIS[P.jenis])P.jenis='gaharu';nm.value=P.nama;$('#ko').checked=P.kotak;$('#kad').value=P.kad;sz=[.82,.91,1][P.saiz];
kt.forEach(e=>e.inert=e.dataset.k!=='0');segar();saiz();sasar();ps=pr;Promise.all(['Belleza','Allura','BodoniI'].map(f=>document.fonts.load(`40px ${f}`))).then(()=>{kotor=kotorP=true});F1.mula();requestAnimationFrame(gelung);
