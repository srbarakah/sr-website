/* Kerusi Tiga (barber contoh). Data disimpan dalam pelayar pelawat sahaja. Masa dikira dalam minit dari tengah malam. */
const px=(id,w)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const BLN=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'],HR=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),rm=n=>'RM'+(+n||0).toLocaleString('en-MY',{maximumFractionDigits:2});
const jam=(m,p=1)=>{const h=m/60|0;return`${h%12||12}:${String(m%60).padStart(2,'0')}${p?h<12?' pagi':h<14?' tengah hari':h<19?' petang':' malam':''}`};
const DB=(()=>{
const K='kerusi-demo-1',iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,tk=s=>new Date(s+'T12:00'),hari=(n,a)=>{const d=a?tk(a):new Date;d.setHours(12);d.setDate(d.getDate()+n);return iso(d)},beza=(a,b)=>Math.round((tk(b)-tk(a))/864e5),kini=()=>{const d=new Date;return d.getHours()*60+d.getMinutes()},id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const ASAL={buka:660,tutup:1260,jumaat:[765,885],tarikhTutup:[],
 servis:[{id:'potong',n:'Potong rambut',m:30,rm:25},{id:'cuci',n:'Potong dan cuci',m:45,rm:35},{id:'budak',n:'Potong budak',m:30,rm:18,k:'Bawah 12 tahun'},{id:'janggut',n:'Kemas janggut',m:30,rm:20},{id:'lengkap',n:'Potong, janggut dan cuci',m:60,rm:50},{id:'warna',n:'Warna rambut',m:90,rm:90}],
 barber:[{id:'faiz',no:1,n:'Faiz',k:'Fade dan pendek',cuti:1,kom:45},{id:'kumar',no:2,n:'Kumar',k:'Janggut dan cukur',cuti:2,kom:45},{id:'jun',no:3,n:'Jun',k:'Panjang dan warna',cuti:4,kom:40}]};
let d=null,ls=[];
const sv=i=>muat().set.servis.find(x=>x.id===i)||{n:'Servis dibuang',m:30,rm:0},br=i=>muat().set.barber.find(x=>x.id===i);
const hidup=b=>b.s!=='batal';
const bekerja=(b,t)=>tk(t).getDay()!==+br(b).cuti&&!muat().set.tarikhTutup.includes(t);
/* Interaktif: tempahan pergi ke WhatsApp, jadi laman tak tahu kerusi mana dah diambil */
const tindih=(b,t,a,m,kec)=>window.PAKEJ?.INT?undefined:(idx()[b+t]||[]).find(x=>x.id!==kec&&hidup(x)&&x.a<a+m&&a<x.a+x.m);
let ix=null;const idx=()=>{if(!ix){ix={};for(const b of muat().tempah)(ix[b.b+b.t]??=[]).push(b)}return ix};
function boleh(b,t,a,m,kec){const s=muat().set;if(!bekerja(b,t)||a<s.buka||a+m>s.tutup)return false;if(tk(t).getDay()===5&&a<s.jumaat[1]&&s.jumaat[0]<a+m)return false;return!tindih(b,t,a,m,kec)}
function slot(b,t,m){const s=muat().set,o=[],lewat=t===hari(0)?kini()+5:t<hari(0)?9999:0;for(let a=s.buka;a+m<=s.tutup;a+=30)if(a>=lewat){const siapa=(b?[b]:s.barber.map(x=>x.id)).filter(i=>boleh(i,t,a,m));if(siapa.length)o.push({a,siapa})}return o}
const awal=(b,m=30)=>{for(let i=0;i<14;i++){const t=hari(i),x=slot(b,t,m)[0];if(x)return{t,a:x.a,b:x.siapa[0]}}return null};
const ramai=(b,t)=>(idx()[b+t]||[]).filter(hidup).length;
function benih(){let r=7;const acak=()=>(r=(r*16807)%2147483647)/2147483647,N=['Aiman','Hafiz','Syahmi','Danish','Irfan','Azlan','Ridzuan','Farhan','Zikri','Amirul','Wei Jie','Jia Hao','Kah Seng','Arvind','Prakash','Suresh','Ganesh','Haziq','Luqman','Nabil'],B=['Rahman','Osman','Ismail','Yusof','Tan','Lim','Nair','Kamal','Zaki','Roslan','Idris'];
 d={set:JSON.parse(JSON.stringify(ASAL)),tempah:[],belanja:[],nota:{},hari:hari(0)};let no=3000,u=0;const T0=kini();
 for(let i=-48;i<=6;i++){const t=hari(i),w=tk(t).getDay(),sibuk=(w===6||w===0?.86:w===5?.78:.62)*(i>0?Math.max(.18,.7-i*.1):1);
  for(const b of d.set.barber){if(w===b.cuti)continue;let a=660;while(a<1260){const x=acak(),s=d.set.servis[x<.45?0:x<.62?1:x<.74?2:x<.85?3:x<.96?4:5],j=w===5&&a<885&&765<a+s.m;if(!j&&a+s.m<=1260&&acak()<sibuk){const jalan=acak()<.3&&i<=0&&(i<0||a<T0);let p;do p=(u+=7)%220;while(i>-30&&p%9===0);no++;
    const akhir=a+s.m,st=i<0||(i===0&&akhir<=T0)?(acak()<.04?'hilang':'siap'):i===0&&a<=T0?'duduk':'sah';
    d.tempah.push({id:'s'+no,no,c:1,b:b.id,t,a,m:s.m,sv:s.id,rm:s.rm,n:jalan?'Walk-in':`${N[p%20]} ${B[p%11]}`,tel:jalan?'':'011-555 0'+String(p).padStart(3,'0'),s:st,cara:st==='siap'?(acak()<.6?'QR':'Tunai'):''});a=Math.ceil((a+s.m)/30)*30}else a+=30}}}
 d.belanja=[[-21,'Sewa kedai',1800],[-12,'Pisau dan bilah',120],[-6,'Syampu dan pomade',260],[-3,'Bil elektrik',310],[-1,'Cuci tuala',45]].map(([x,n,v])=>({id:id(),t:hari(x),n,rm:v}));d.nota['011-555 0035']='Fade rendah nombor 1, atas gunting sahaja.';ix=null;return d}
function muat(){if(d)return d;try{d=JSON.parse(localStorage.getItem(K))}catch(e){}if(!d?.tempah||d.hari!==hari(0))benih();else{const T=kini(),t=hari(0);for(const b of d.tempah)if(b.c&&b.t===t){if(['sah','duduk'].includes(b.s)&&b.a+b.m<=T){b.s='siap';b.cara='QR'}else if(b.s==='sah'&&b.a<=T)b.s='duduk'}}return d}
function simpan(){ix=null;let ok=true;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){ok=false}ls.forEach(f=>f());return ok}
addEventListener('storage',e=>{if(e.key===K){d=null;ix=null;ls.forEach(f=>f())}});
return{hari,beza,tk,iso,id,kini,sv,br,boleh,tindih,bekerja,slot,awal,ramai,hidup,muat,simpan,ubah:f=>ls.push(f),semula(){benih();simpan()},no:()=>Math.max(3000,...muat().tempah.map(b=>b.no))+1}})();
const tarikh=(s,p)=>{const d=DB.tk(s);return`${p?HR[d.getDay()]+', ':''}${d.getDate()} ${BLN[d.getMonth()].slice(0,p?9:3)}`},bila=t=>{const n=DB.beza(DB.hari(0),t);return n===0?'Hari ini':n===1?'Esok':HR[DB.tk(t).getDay()]};
