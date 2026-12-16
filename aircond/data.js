/* Sejuk Semula (servis aircond contoh). Data disimpan dalam pelayar pelawat sahaja. */
const px=(id,w)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const BLN=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'],HR=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),rm=n=>{n=Math.round((+n||0)*100)/100;return(n<0?'-':'')+'RM'+Math.abs(n).toLocaleString('en-MY',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})};
const MS=['9 hingga 11 pagi','11 pagi hingga 1','2 hingga 4 petang','4 hingga 6 petang'];
const DB=(()=>{
const K='sejuk-demo-2',iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,tk=s=>new Date(s+'T12:00'),hari=(n,a)=>{const d=a?tk(a):new Date;d.setHours(12);d.setDate(d.getDate()+n);return iso(d)},bulan=(n,a)=>{const d=a?tk(a):new Date;d.setHours(12);const t=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(t,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)},beza=(a,b)=>Math.round((tk(b)-tk(a))/864e5),id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* a z = harga satu unit, paling rendah dan paling tinggi. Sama = harga tetap. */
const ASAL={besar:40,diskaun:{dari:3,pct:10},cuti:5,
 kerja:[
 {id:'servis',n:'Dah lama tak servis',k:'Servis biasa',a:90,z:90,s:'Debu menutup penapis dan gegelung, jadi aircond bekerja lebih kuat untuk sejuk yang sama.',b:'Cuci penapis, gegelung dan kipas. Periksa gas dan saliran air.'},
 {id:'sejuk',n:'Tak sejuk',k:'Cuci kimia dan semak gas',a:160,z:280,s:'Biasanya gegelung terlalu kotor, atau gas dah kurang.',b:'Cuci kimia dulu. Kalau gas kurang, kami cari kebocoran sebelum menambah.'},
 {id:'air',n:'Menitis air',k:'Bersihkan saliran',a:120,z:180,s:'Biasanya paip saliran tersumbat dengan lumut dan debu.',b:'Buka, sedut dan cuci saliran, kemudian uji dengan air.'},
 {id:'bau',n:'Berbau hapak',k:'Cuci kimia',a:160,z:160,s:'Kulat tumbuh pada gegelung dan kipas yang lembap.',b:'Buka unit dan cuci kimia setiap bahagian, kemudian keringkan.'},
 {id:'bunyi',n:'Bunyi kuat',k:'Periksa kipas dan motor',a:90,z:250,s:'Boleh jadi skru longgar, kipas kotor atau bearing motor haus.',b:'Cari punca, ketatkan dan bersihkan. Alat ganti diberitahu harganya dulu.'},
 {id:'mati',n:'Tak hidup',k:'Periksa elektrik',a:60,z:350,s:'Boleh jadi kapasitor, papan litar atau bekalan elektrik.',b:'RM60 untuk periksa. Ditolak daripada bil kalau anda teruskan pembaikan.'}],
 kawasan:[{n:'Shah Alam dan Klang',rm:0},{n:'Subang dan Petaling Jaya',rm:0},{n:'Puchong dan Kajang',rm:20},{n:'Rawang dan Sungai Buloh',rm:25}],
 kumpulan:[{id:'a',n:'Kumpulan Hafiz'},{id:'b',n:'Kumpulan Siva'}]};
let d=null,ls=[];
const kj=i=>muat().set.kerja.find(k=>k.id===i),hidup=j=>j.s!=='batal';
function kira(p){const s=muat().set,k=kj(p.k),t=p.hp?+s.besar:0,f=v=>{const x=(v+t)*p.u;return Math.round(p.u>=s.diskaun.dari?x*(100-s.diskaun.pct)/100:x)+(+s.kawasan[p.w].rm)};return{a:f(k.a),z:f(k.z),dis:p.u>=s.diskaun.dari,kw:+s.kawasan[p.w].rm}}
const buka=t=>tk(t).getDay()!==+muat().set.cuti,perlu=u=>u>3?2:1;
/* Plus: tempahan pergi ke WhatsApp, jadi laman tak tahu kumpulan mana yang penuh */
function kosong(t,m,u,kec){if(!buka(t)||t<hari(0)||t===hari(0)&&new Date().getHours()>=[8,10,13,15][m])return[];const n=perlu(u);if(m+n>4)return[];if(window.PAKEJ?.INT)return['a'];return muat().set.kumpulan.map(x=>x.id).filter(x=>!muat().kerja.some(j=>j.id!==kec&&hidup(j)&&j.t===t&&j.x===x&&j.m<m+n&&m<j.m+perlu(j.u)))}
function benih(){d={set:JSON.parse(JSON.stringify(ASAL)),kerja:[],belanja:[],ingat:{},hari:hari(0)};let r=11;const R=n=>{r=(r*48271)%2147483647;return r%n},N=['Puan Salina','Encik Razak','Mei Ling','Puan Norhayati','Arun','Cikgu Fauziah','Encik Lim','Puan Devi','Syahrul','Kak Ros','Encik Bakri','Jasmine','Puan Zaleha','Wei Han','Encik Muthu','Nadia'],J=['Jalan Kristal','Jalan Anggerik','Jalan Merbau','Jalan Teratai','Persiaran Damai','Jalan Cempaka'],KP=['servis','servis','sejuk','air','servis','bau','sejuk','bunyi','servis','mati'];let no=500;
 for(let g=-150;g<=5;g++){const t=hari(g);if(tk(t).getDay()===5)continue;for(const x of['a','b'])for(let m=0;m<4;m++){const sib=g<-30?20:g<0?58:g===0?75:Math.max(20,66-g*11);if(R(100)>=sib)continue;no++;const p=g<-112?100+(no*5)%40:(no*7)%96,k=KP[R(10)],u=[1,1,2,2,3,1][R(6)],w=R(4),q={k,u,hp:R(4)===0,w},h=kira(q),jam=new Date().getHours(),lps=g<0||g===0&&jam>=[11,13,16,18][m],bil=h.a+Math.round((h.z-h.a)*R(80)/100/5)*5;
  d.kerja.push({id:'s'+no,no,...q,t,m,x,n:N[p%16],tel:'011-555 0'+String(200+p),al:`${1+R(60)}, ${J[p%6]}`,s:lps?'siap':g===0&&jam>=[9,11,14,16][m]?'jalan':R(9)===0&&g>0?'baru':'sah',a:h.a,z:h.z,bil:lps?bil:0,byr:lps&&!(g>-12&&no%13===0)?bil:0,nota:''})}}
 d.belanja=[[-15,'Gaji juruteknik',6400],[-24,'Gas R32',780],[-17,'Cecair cuci kimia',260],[-11,'Minyak van',340],[-6,'Kapasitor dan paip',215],[-2,'Minyak van',180]].map(([g,n,v])=>({id:id()+g,t:hari(g),n,rm:v}));return d}
function muat(){if(d)return d;try{d=JSON.parse(localStorage.getItem(K))}catch(e){}if(!d?.kerja||Math.abs(beza(d.hari,hari(0)))>3)benih();return d}
function simpan(){let ok=true;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){ok=false}ls.forEach(f=>f());return ok}
addEventListener('storage',e=>{if(e.key===K){d=null;ls.forEach(f=>f())}});
/* pelanggan yang dah cukup masa untuk servis semula: 4 bulan selepas kerja terakhir */
function ingat(){const g={};for(const j of muat().kerja)if(hidup(j)){const o=g[j.tel]??={tel:j.tel,n:j.n,j,depan:false};if(j.t>=hari(0)&&j.s!=='siap')o.depan=true;if(j.t>=o.j.t)o.j=j}return Object.values(g).filter(o=>!o.depan&&o.j.s==='siap').map(o=>({...o,t:bulan(4,o.j.t),dah:muat().ingat[o.tel]})).sort((a,b)=>a.t<b.t?-1:1)}
return{muat,S:()=>muat().set,kj,kira,kosong,buka,perlu,hidup,ingat,hari,bulan,beza,tk,id,simpan,no:()=>Math.max(500,...muat().kerja.map(j=>j.no))+1,ubah:f=>ls.push(f),semula(){benih();simpan()}}})();
const tarikh=(s,p)=>{const d=DB.tk(s);return`${p?HR[d.getDay()]+', ':''}${d.getDate()} ${BLN[d.getMonth()].slice(0,p?9:3)}`},bila=t=>{const n=DB.beza(DB.hari(0),t);return n===0?'Hari ini':n===1?'Esok':HR[DB.tk(t).getDay()]},hg=h=>h.a===h.z?rm(h.a):`${rm(h.a)} hingga ${rm(h.z)}`,unit=p=>`${p.u} unit${p.hp?', 2 hp ke atas':''}`;
