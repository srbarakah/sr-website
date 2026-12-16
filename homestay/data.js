/* Baruh (homestay contoh). Data disimpan dalam pelayar pelawat sahaja. */
const px=(id,w)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const RUMAH={
 ibu:{nama:'Rumah Ibu',maks:8,fakta:'Sehingga 8 tetamu, 3 bilik tidur, 2 bilik air.',ruang:[
  {n:'Halaman',t:'Tangga depan terus turun ke batas sawah. Boleh letak empat kereta.',g:29989224,f:'50% 62%'},
  {n:'Bilik kelambu',t:'Katil besar, kipas dan penghawa dingin. Dua bilik lagi ada katil bujang.',g:14025907,f:'70% 50%'},
  {n:'Dapur terbuka',t:'Dapur gas, peti ais, periuk nasi dan pinggan cukup untuk lapan orang.',g:4916166,f:'60% 50%'},
  {n:'Beranda barat',t:'Tempat duduk paling bagus bila matahari turun.',g:2245000,f:'50% 60%'}]},
 loteng:{nama:'Rumah Loteng',maks:3,fakta:'Sehingga 3 tetamu, 1 bilik loteng, 1 bilik air.',ruang:[
  {n:'Bilik loteng',t:'Dinding dan lantai kayu, dengan penghawa dingin. Tilam tambahan untuk seorang anak.',g:10761022,f:'50% 62%'},
  {n:'Sudut pagi',t:'Matahari masuk dari sebelah kanan sekitar pukul lapan. Langsir tebal kalau nak sambung tidur.',g:27638174,f:'50% 50%'},
  {n:'Langit malam',t:'Lampu halaman dipadam pukul sebelas supaya bintang nampak jelas.',g:37969576,f:'50% 40%'}]}};
const DB=(()=>{
const K='baruh-demo-1',iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const tk=s=>new Date(s+'T12:00'),hari=(n,dari)=>{const d=dari?tk(dari):new Date;d.setHours(12);d.setDate(d.getDate()+n);return iso(d)},beza=(a,b)=>Math.round((tk(b)-tk(a))/864e5);
const ASAL={ibu:{biasa:380,hujung:480,cuti:560},loteng:{biasa:180,hujung:230,cuti:270},sarapan:12,deposit:30,musim:[{n:'Cuti hujung tahun',a:'12-18',z:'01-03'},{n:'Cuti pertengahan tahun',a:'05-22',z:'06-06'}]};
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let d=null,ls=[];
const musim=t=>{const m=t.slice(5);return muat().harga.musim.find(x=>x.a<=x.z?m>=x.a&&m<=x.z:m>=x.a||m<=x.z)};
const jenis=t=>musim(t)?'cuti':[5,6].includes(tk(t).getDay())?'hujung':'biasa';
const malam=(r,t)=>+muat().harga[r][jenis(t)];
const senarai=(a,z)=>Array.from({length:Math.max(0,beza(a,z))},(_,i)=>hari(i,a));
function kira(r,a,z,org,sarapan){const g={};for(const t of senarai(a,z)){const j=jenis(t),h=malam(r,t);(g[j]??={j,n:0,rm:0}).n++;g[j].rm+=h}const n=beza(a,z),s=sarapan?org*n*muat().harga.sarapan:0,j=Object.values(g),jum=j.reduce((x,y)=>x+y.rm,0)+s;return{malam:n,j,sarapan:s,jumlah:jum,deposit:Math.ceil(jum*muat().harga.deposit/100/10)*10}}
const aktif=b=>b.status!=='batal',kena=(r,t,kec)=>muat().tempah.find(b=>b.r===r&&b.id!==kec&&aktif(b)&&b.a<=t&&t<b.z),bertindih=(r,a,z,kec)=>muat().tempah.find(b=>b.r===r&&b.id!==kec&&aktif(b)&&b.a<z&&a<b.z);
function benih(){const h=JSON.parse(JSON.stringify(ASAL));d={harga:h,tempah:[],belanja:[],cuci:{}};let n=0;
 const t=(r,a,l,nama,org,sar,status,byr)=>{n++;const A=hari(a),Z=hari(a+l),k=kira(r,A,Z,org,sar);d.tempah.push({id:'t'+n,no:200+n,r,a:A,z:Z,nama,tel:'011-555 01'+String(n).padStart(2,'0'),org,sarapan:sar,jumlah:k.jumlah,bayar:byr==='penuh'?k.jumlah:byr==='dep'?k.deposit:0,status,nota:''})};
 t('ibu',-9,2,'Hafizah Musa',6,true,'sah','penuh');t('loteng',-8,3,'Daniel Lee',2,true,'sah','penuh');t('ibu',-5,3,'Ganesan Pillai',7,false,'sah','penuh');t('loteng',-3,3,'Amir Zaki',2,true,'sah','penuh');
 t('ibu',-2,2,'Rosnah Ibrahim',8,true,'sah','penuh');t('ibu',0,2,'Keluarga Syafiq',7,true,'sah','dep');t('loteng',1,2,'Chong Li Ying',2,true,'sah','dep');t('ibu',4,3,'Norliza Hamdan',8,true,'baru',0);t('loteng',6,3,'Prakash Nair',3,false,'sah','dep');t('ibu',10,4,'Azman Yusof',6,true,'sah','dep');t('loteng',13,2,'Nadia Farhan',2,true,'baru',0);t('ibu',18,2,'Melinda Tan',5,false,'sah','dep');t('loteng',20,4,'Zulkifli Omar',2,true,'sah','dep');t('ibu',26,3,'Faridah Salleh',8,true,'sah','dep');
 d.belanja=[[-8,'Cuci kain dan cadar',90],[-6,'Barang sarapan',145],[-4,'Upah potong rumput',80],[-1,'Bil elektrik',236]].map(([x,n,rm])=>({id:id(),t:hari(x),n,rm}));d.cuci={ibu:'perlu',loteng:'perlu'};return d}
function muat(){if(d)return d;try{d=JSON.parse(localStorage.getItem(K))}catch(e){}if(!d?.tempah)benih();return d}
function simpan(){let ok=true;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){ok=false}ls.forEach(f=>f());return ok}
addEventListener('storage',e=>{if(e.key===K){d=null;ls.forEach(f=>f())}});
return{hari,beza,tk,iso,id,jenis,musim,malam,senarai,kira,kena,bertindih,muat,simpan,ubah:f=>ls.push(f),semula(){benih();simpan()},no:()=>Math.max(200,...muat().tempah.map(b=>b.no))+1}})();
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),rm=n=>'RM'+(+n||0).toLocaleString('en-MY');
const BLN=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'],HR=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'];
const tarikh=(s,p)=>{const d=DB.tk(s);return `${p?HR[d.getDay()]+', ':''}${d.getDate()} ${BLN[d.getMonth()].slice(0,p?9:3)}`};
const NJ={biasa:'malam biasa',hujung:'malam hujung minggu',cuti:'malam musim cuti'};
/* Petak: bucu dikongsi antara petak bersebelahan supaya batasnya bersambung */
function petak(th,bl,isi){const mula=new Date(th,bl,1,12).getDay(),n=new Date(th,bl+1,0,12).getDate(),br=Math.ceil((mula+n)/7),g=(x,y,k)=>{if(x===0||x===7){if(!k)return 0}if(y===0||y===br){if(k)return 0}const v=Math.sin((x*12.9+y*78.2+k*37.7+bl*9.1)*1.7)*43758.5;return((v-Math.floor(v))-.5)*.2};
 let h='';for(let i=0;i<br*7;i++){const x=i%7,y=i/7|0,t=i-mula+1;if(t<1||t>n){h+='<span></span>';continue}
 const T=[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>[a+g(x+a,y+b,0),b+g(x+a,y+b,1)]),cx=T.reduce((s,p)=>s+p[0],0)/4,cy=T.reduce((s,p)=>s+p[1],0)/4,c=T.map(p=>p.map((v,k)=>((v+([cx,cy][k]-v)*.065+.12)/1.24*100).toFixed(1)+'%').join(' ')).join(',');
 h+=isi(`${th}-${String(bl+1).padStart(2,'0')}-${String(t).padStart(2,'0')}`,t,`--c:polygon(${c});--s:${[8,96,172,84,20,100][(x*3+y*5+bl)%6]}deg`)}return h}
