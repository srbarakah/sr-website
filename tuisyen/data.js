/* Faham (pusat tuisyen contoh). Data disimpan dalam pelayar pelawat sahaja. Semua nama rekaan. */
const BLN=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'],HR=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'],TH=['Darjah 4 dan 5','Darjah 6','Tingkatan 1 hingga 3','Tingkatan 4 dan 5'];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),rm=n=>{n=Math.round((+n||0)*100)/100;return(n<0?'-':'')+'RM'+Math.abs(n).toLocaleString('en-MY',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})};
const jam=m=>{const h=m/60|0,n=m%60;return`${h%12||12}${n?':'+String(n).padStart(2,'0'):''} ${h<12?'pagi':h<14?'tengah hari':h<19?'petang':'malam'}`};
const slot=k=>{const a=jam(k.j),b=jam(k.j+90),x=a.replace(/^\S+ /,''),y=b.replace(/^\S+ /,'');return`${x===y?a.split(' ')[0]:a} hingga ${x===y||y==='malam'?b:b.split(' ')[0]}`};
const DB=(()=>{
const K='faham-demo-1',iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,tk=s=>new Date(s+'T12:00'),hari=n=>{const d=new Date;d.setHours(12);d.setDate(d.getDate()+n);return iso(d)},bl=(n,b)=>{const d=b?tk(b+'-01'):new Date;d.setDate(1);d.setHours(12);d.setMonth(d.getMonth()+n);return iso(d).slice(0,7)},id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* kelas: [tahap, subjek, hari (0 = Ahad), mula dalam minit, guru, tempat] */
const KL=[[0,'Matematik',6,540,'Cikgu Hana',9],[0,'Sains',6,645,'Cikgu Daniel',9],[0,'Bahasa Melayu',0,540,'Cikgu Rahim',9],[0,'Bahasa Inggeris',2,1200,'Cikgu Priya',9],[0,'Matematik',3,1200,'Cikgu Hana',8],
[1,'Matematik',6,645,'Cikgu Hana',9],[1,'Sains',0,540,'Cikgu Daniel',9],[1,'Bahasa Melayu',6,840,'Cikgu Rahim',9],[1,'Bahasa Inggeris',0,645,'Cikgu Priya',9],[1,'Sejarah',4,1200,'Cikgu Rahim',9],
[2,'Matematik',0,645,'Cikgu Wong',10],[2,'Sains',6,840,'Cikgu Daniel',10],[2,'Bahasa Inggeris',1,1200,'Cikgu Priya',10],[2,'Bahasa Melayu',2,1200,'Cikgu Rahim',10],[2,'Sejarah',0,840,'Cikgu Aida',10],[2,'Matematik',3,1200,'Cikgu Wong',8],
[3,'Matematik',6,540,'Cikgu Wong',10],[3,'Matematik Tambahan',0,840,'Cikgu Wong',8],[3,'Fizik',6,645,'Cikgu Aiman',9],[3,'Kimia',0,645,'Cikgu Aiman',9],[3,'Sejarah',1,1200,'Cikgu Aida',10],[3,'Bahasa Inggeris',4,1200,'Cikgu Priya',10]];
const ASAL={yuran:[80,150,210,260],lebih:50,adik:10,daftar:30,kelas:KL.map(([t,s,h,j,g,c],i)=>({id:'k'+i,t,s,h,j,g,c}))};
let d=null,ls=[];
const kl=i=>muat().set.kelas.find(k=>k.id===i),aktif=f=>f.s!=='henti';
const penuhi=i=>muat().keluarga.filter(aktif).reduce((a,f)=>a+f.anak.filter(x=>x.kelas.includes(i)).length,0);
const baki=i=>window.PAKEJ?.INT?9:Math.max(0,kl(i).c-penuhi(i));
const tindih=(a,b)=>a.id!==b.id&&a.h===b.h&&a.j<b.j+90&&b.j<a.j+90;
const satu=n=>{const y=muat().set.yuran;return n<1?0:n<=4?+y[n-1]:+y[3]+(n-4)*muat().set.lebih};
/* yuran bulanan satu keluarga; anak kedua dan seterusnya dapat potongan */
function kira(anak){const A=anak.filter(x=>x.kelas.length),b=A.map((x,i)=>{const p=satu(x.kelas.length);return i?Math.round(p*(100-muat().set.adik)/100):p});return{anak:b,bulan:b.reduce((a,x)=>a+x,0),daftar:A.length*muat().set.daftar}}
const invois=(f,b,daf,byr,t)=>{const k=kira(f.anak),v=k.bulan+(daf?k.daftar:0);return{id:id(),no:noI(),f:f.id,b,rm:v,daf:daf?k.daftar:0,byr:byr?v:0,t:t||hari(0)}};
let ni=3000;const noI=()=>d?.invois.length?Math.max(...d.invois.map(i=>i.no))+1:++ni;
function benih(){let r=5;const R=n=>{r=(r*48271)%2147483647;return r%n},W=['Puan Salmah','Encik Hairul','Puan Nor Azizah','Puan Tan','Encik Kumar','Puan Rozita','Encik Faisal','Puan Lee','Puan Maimunah','Encik Raj','Puan Haslina','Encik Johan','Puan Wong','Puan Syakirah','Encik Azmi','Puan Kavitha','Puan Normah','Encik Lim','Puan Zarina','Encik Bahrin','Puan Anita','Encik Ong','Puan Rafidah','Encik Suresh','Puan Hamidah','Encik Nazri','Puan Yusnita','Encik Teh','Puan Laila','Encik Roslan','Puan Devi','Encik Shukri','Puan Chong','Puan Asmah','Encik Vijay','Puan Fadzilah','Encik Hafiz','Puan Rohani','Puan Goh','Encik Idris'],M=['Aina','Danish','Sofea','Haziq','Iman','Harith','Balqis','Irfan','Alya','Luqman','Zara','Adam','Amin','Hidayat','Nuha','Syifa','Izzati','Rayyan','Damia','Aqil','Maisarah','Umar','Batrisyia','Fahmi','Insyirah','Ziyad','Humaira','Naufal','Qistina','Ammar','Wardah','Hakim','Safiya','Ikmal'],C=['Wei Jun','Mei Xin','Jia Wei','Li Wen','Zhi Hao','Xin Yi','Kai Jie','Hui Min','Yi Ling','Jun Hong'],I=['Arjun','Anjali','Kavin','Nisha','Divya','Rohan','Priyanka','Vikram'],G={c:0,i:0,m:0};
 d={set:JSON.parse(JSON.stringify(ASAL)),keluarga:[],invois:[],belanja:[],hadir:{},hari:hari(0)};const isi={},had=c=>c.c-[2,0,1,3,1][c.id.slice(1)%5];
 W.forEach((w,i)=>{const a=[];for(let j=0;j<(i%4===1?2:1);j++){const t=(i+j*2)%4,P=d.set.kelas.filter(k=>k.t===t),k=[];let n=2+R(3);for(let q=0;q<30&&k.length<n;q++){const c=P[R(P.length)];if(!k.includes(c.id)&&(isi[c.id]||0)<had(c)&&!k.some(y=>tindih(d.set.kelas.find(z=>z.id===y),c))&&!k.some(y=>d.set.kelas.find(z=>z.id===y).s===c.s)){k.push(c.id);isi[c.id]=(isi[c.id]||0)+1}}a.push({id:'a'+i+j,n:/Puan (Tan|Lee|Wong|Chong|Goh)|Encik (Lim|Ong|Teh)/.test(w)?C[G.c++%10]:/Kumar|Raj|Kavitha|Suresh|Devi|Vijay/.test(w)?I[G.i++%8]:M[G.m++%34],t,kelas:k})}
  d.keluarga.push({id:'f'+i,w,tel:'011-555 0'+(400+i),anak:a,s:i>37?'baru':'aktif',mula:bl(i>37?1:-1-R(8))})});
 ['k1','k7','k12'].forEach(i=>d.set.kelas.find(k=>k.id===i).c=isi[i]);
 for(let b=-2;b<=0;b++)d.keluarga.forEach((f,i)=>{if(f.s==='baru'||f.mula>bl(b))return;const h=+hari(0).slice(8),by=b<0?!(b===-1&&i%13===4):!(i%5===2||h<8&&i%2);d.invois.push(invois(f,bl(b),f.mula===bl(b),by,by?bl(b)+'-'+String(Math.min(b?28:h,1+R(9))).padStart(2,'0'):bl(b)+'-01'))});
 d.keluarga.filter(f=>f.s==='baru').forEach(f=>d.invois.push(invois(f,bl(1),1,0,hari(0))));
 d.belanja=[[3,'Sewa lot',1800],[5,'Elaun guru',3900],[8,'Cetak nota',240],[12,'Elektrik dan internet',310]].filter(x=>x[0]<=+hari(0).slice(8)).map(([h,n,v])=>({id:id()+h,t:bl(0)+'-'+String(h).padStart(2,'0'),n,rm:v}));return d}
function muat(){if(d)return d;try{d=JSON.parse(localStorage.getItem(K))}catch(e){}if(!d?.keluarga||d.hari.slice(0,7)!==bl(0))benih();return d}
function simpan(){let ok=true;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){ok=false}ls.forEach(f=>f());return ok}
addEventListener('storage',e=>{if(e.key===K){d=null;ls.forEach(f=>f())}});
/* pendaftaran baru: yuran bulan pertama dengan pendaftaran, dan yuran bulan seterusnya menunggu */
function daftar(w,tel,anak,o={}){const f={id:id(),w,tel,anak:anak.map(a=>({id:id(),...a})),s:o.byr?'aktif':'baru',mula:bl(1)};d.keluarga.push(f);const a=invois(f,bl(1),1,0);Object.assign(a,o);d.invois.push(a);if(o.byr)d.invois.push({...invois(f,bl(2)),t:bl(2)+'-01'});return{f,a}}
return{muat,S:()=>muat().set,kl,kira,satu,baki,penuhi,tindih,aktif,invois,daftar,hari,bl,tk,id,simpan,kel:i=>muat().keluarga.find(f=>f.id===i),ubah:f=>ls.push(f),semula(){benih();simpan()}}})();
const namaBl=b=>`${BLN[+b.slice(5)-1]}${b.slice(0,4)===String(new Date().getFullYear())?'':' '+b.slice(0,4)}`,tarikh=t=>{const d=DB.tk(t);return`${d.getDate()} ${BLN[d.getMonth()].slice(0,3)}`},masa=k=>`${HR[k.h]}, ${jam(k.j)}`,senarai=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' dan '+a.at(-1);
