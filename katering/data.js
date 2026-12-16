/* Periuk Besar (katering contoh). Data disimpan dalam pelayar pelawat sahaja. */
const px=(id,w)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const HR=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'],BLN=['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),rm=n=>{n=Math.round((+n||0)*100)/100;return(n<0?'-':'')+'RM'+Math.abs(n).toLocaleString('en-MY',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})};
const jam=h=>`${h%12||12} ${h<12?'pagi':h<14?'tengah hari':h<19?'petang':'malam'}`;
const DB=(()=>{
const K='periuk-demo-2',iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,tk=s=>new Date(s+'T12:00'),hari=(n,a)=>{const d=a?tk(a):new Date;d.setHours(12);d.setDate(d.getDate()+n);return iso(d)},beza=(a,b)=>Math.round((tk(b)-tk(a))/864e5),id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* b = bahan untuk satu orang */
const ASAL={had:300,min:20,tutupJam:18,cuti:1,diskaun:{dari:100,pct:8},tutup:[],
 menu:[
 {id:'dulang',n:'Nasi dulang kampung',rm:13,k:'Ayam suwir kunyit, mi goreng, sambal, sayur dan keropok.',a:'telur, gluten, udang',g:38406057,p:'50% 92%',b:{Beras:.11,Ayam:.6,Mi:.06,Telur:.5,'Kacang panjang':.05,'Cili kering':.01,Keropok:.015}},
 {id:'kunyit',n:'Nasi kunyit berlauk',rm:12.5,k:'Daging masak manis, telur, kerabu dan acar.',a:'telur, santan, soya',g:37205601,p:'50% 62%',z:1.85,o:'56% 60%',b:{'Beras pulut':.1,Daging:.09,Telur:.5,Santan:.04,Kunyit:.004}},
 {id:'rendang',n:'Nasi daging rendang',rm:13.5,k:'Daging dimasak perlahan sampai pekat, dengan nasi putih.',a:'santan',g:37339493,p:'50% 88%',b:{Beras:.11,Daging:.14,Santan:.06,'Cili kering':.012,Kelapa:.03}},
 {id:'bakar',n:'Nasi ayam bakar',rm:10,k:'Ayam berempah dari bara, ulam dan sambal.',a:'udang kering',g:36853608,p:'50% 100%',b:{Beras:.11,Ayam:1,Timun:.04,'Cili merah':.02,Ulam:.02}},
 {id:'cili',n:'Nasi ayam cili api',rm:10.5,k:'Ayam rangup, sambal cili api ditumbuk kasar. Pedas.',a:'gluten',g:14272918,p:'50% 50%',z:1.12,o:'50% 50%',b:{Beras:.11,Ayam:1,'Cili api':.03,Tepung:.03}},
 {id:'kampung',n:'Nasi goreng kampung',rm:11.5,k:'Ayam kunyit, ikan masin, tempe dan sambal belacan.',a:'ikan, udang, soya',g:36887470,p:'50% 62%',z:1.12,o:'50% 55%',b:{Beras:.11,Ayam:1,'Ikan masin':.04,Tempe:.05,'Cili api':.015}}],
 tambah:[{id:'kuih',n:'Kuih dua jenis',rm:2},{id:'air',n:'Air botol',rm:1},{id:'buah',n:'Potongan buah',rm:1.8}],
 hidang:[{id:'bungkus',n:'Bungkus',k:'Satu bungkus seorang, dengan sudu',rm:0},{id:'buffet',n:'Hidang buffet',k:'Dulang, pinggan dan pemanas',rm:4}],
 hantar:[{n:'Ambil di dapur',rm:0},{n:'Hantar, dalam 10 km',rm:20},{n:'Hantar, 10 hingga 25 km',rm:45}],jam:[7,8,9,11,12,13,16,17,18]};
const UNIT={Ayam:'ketul',Telur:'biji',Santan:'liter'};
let d=null,ls=[];const S=()=>muat().set,hidup=p=>p.s!=='batal',bil=p=>Object.values(p.lauk).reduce((a,b)=>a+b,0);
const guna=t=>muat().pesan.reduce((a,p)=>a+(p.t===t&&hidup(p)?bil(p):0),0),buka=t=>tk(t).getDay()!==+S().cuti&&!S().tutup.includes(t),baki=t=>buka(t)?Math.max(0,S().had-guna(t)):0;
const awal=()=>hari(new Date().getHours()<S().tutupJam?1:2);
function harga(p){const s=S(),n=bil(p),lauk=Object.entries(p.lauk).reduce((a,[i,q])=>a+q*(s.menu.find(m=>m.id===i)?.rm||0),0),tb=p.tambah.reduce((a,i)=>a+n*(s.tambah.find(x=>x.id===i)?.rm||0),0),hd=n*(s.hidang.find(x=>x.id===p.hidang)?.rm||0),dis=n>=s.diskaun.dari?Math.round(lauk*s.diskaun.pct)/100:0,ht=s.hantar[p.hantar]?.rm||0;return{n,lauk,tb,hd,dis,ht,jum:lauk+tb+hd-dis+ht}}
const bahan=L=>{const o={};for(const p of L)for(const[i,q]of Object.entries(p.lauk))for(const[n,k]of Object.entries(S().menu.find(m=>m.id===i)?.b||{}))o[n]=(o[n]||0)+k*q;return Object.entries(o).map(([n,v])=>({n,v,t:UNIT[n]&&UNIT[n]!=='liter'?`${Math.ceil(v)} ${UNIT[n]}`:`${(Math.ceil(v*10)/10).toLocaleString('en-MY')} ${UNIT[n]||'kg'}`}))};
function benih(){let r=11;const ac=()=>(r=(r*16807)%2147483647)/2147483647,pl=a=>a[ac()*a.length|0],N=['Puan Rohana','Encik Faizal','Cikgu Salmah','Mei Ling','Puan Norliza','Encik Ganesan','Syafiqah','Encik Azman','Kak Ina','Daniel Wong','Puan Zaiton','Hazwan'],X=['Mesyuarat pejabat','Kenduri doa selamat','Hari sukan sekolah','Majlis tunang','Kursus dua hari','Sarapan kilang','Gotong-royong taman','Jamuan akhir tahun'];
 d={set:JSON.parse(JSON.stringify(ASAL)),pesan:[],belanja:[],hari:hari(0)};let no=1200;
 for(let i=-40;i<=11;i++){const t=hari(i);if(tk(t).getDay()===1)continue;let sasar=i===4||i===5&&tk(hari(4)).getDay()===1?300:i>0?230-i*16+ac()*50:130+ac()*150,had=0,c=0;
  while(had<sasar-19&&c<7){let n=Math.min(sasar-had,20+(ac()*9|0)*10);n=Math.max(20,Math.round(n/5)*5);if(had+n>300)break;const a=d.set.menu[ac()*6|0],b=d.set.menu[ac()*6|0],k=Math.round(n/10)*5,l=a===b||n<40?{[a.id]:n}:{[a.id]:n-k,[b.id]:k},p={id:'s'+ ++no,no,t,j:pl(d.set.jam),lauk:l,tambah:d.set.tambah.filter(()=>ac()<.3).map(x=>x.id),hidang:n>=60&&ac()<.4?'buffet':'bungkus',hantar:ac()<.45?0:ac()<.65?1:2,n:pl(N),tel:'011-555 0'+String(100+(ac()*90|0)),nota:pl(X)};
   p.rm=harga(p).jum;p.s=i<0?'serah':i>1&&ac()<.34?'baru':'sah';p.byr=p.s==='serah'?(i>-5&&ac()<.2?Math.round(p.rm/2):p.rm):p.s==='baru'?0:Math.round(p.rm/2);d.pesan.push(p);had+=n;c++}
  if(i<0)d.belanja.push({id:id(),t,n:'Barang basah',rm:Math.round(had*4.1)});if(i<0&&i%9===0)d.belanja.push({id:id(),t,n:'Gas dan pembungkus',rm:185})}return d}
function muat(){if(d)return d;try{d=JSON.parse(localStorage.getItem(K))}catch(e){}if(!d?.pesan||Math.abs(beza(d.hari,hari(0)))>1)benih();return d}
function simpan(){let ok=true;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){ok=false}ls.forEach(f=>f());return ok}
addEventListener('storage',e=>{if(e.key===K){d=null;ls.forEach(f=>f())}});
return{hari,beza,tk,id,muat,simpan,S,hidup,bil,guna,buka,baki,awal,harga,bahan,ubah:f=>ls.push(f),semula(){benih();simpan()},no:()=>Math.max(1200,...muat().pesan.map(p=>p.no))+1}})();
const tarikh=(s,p)=>{const d=DB.tk(s);return`${p?HR[d.getDay()]+', ':''}${d.getDate()} ${BLN[d.getMonth()]}`},bila=t=>{const n=DB.beza(DB.hari(0),t);return n===0?'Hari ini':n===1?'Esok':HR[DB.tk(t).getDay()]};
const gambar=(m,w=900)=>`<span class="ft"><img src="${px(m.g,Math.round(w*(m.z||1)))}" alt="" loading="lazy" style="object-position:${m.p}${m.z?`;transform:scale(${m.z});transform-origin:${m.o||'50% 50%'}`:''}"></span>`;
