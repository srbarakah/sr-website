/* Sembilan (butik contoh). Data disimpan dalam pelayar pelawat sahaja. */
const px=(id,w)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const BLN=['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'],SZ=['XS','S','M','L','XL','XXL'];
/* ukuran badan paling besar yang muat, dalam sentimeter */
const UKUR={XS:[84,90],S:[90,96],M:[96,102],L:[104,110],XL:[112,118],XXL:[122,128]};
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),rm=n=>{n=Math.round((+n||0)*100)/100;return(n<0?'-':'')+'RM'+Math.abs(n).toLocaleString('en-MY',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})};
const DB=(()=>{
const K='sembilan-demo-2',iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,tk=s=>new Date(s+'T12:00'),hari=n=>{const d=new Date;d.setHours(12);d.setDate(d.getDate()+n);return iso(d)},id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
/* g = gambar, kx ky = titik kain untuk dipapar dekat, st = baki ikut saiz */
const ASAL={tudung:39,percuma:350,
 produk:[
 {id:'kirana',n:'Kirana',rm:189,w:'Merah saga, bunga merah jambu',k:'Kurung moden dengan kain duyung. Kainnya sejuk dan tak mudah renyuk.',g:9537731,kx:.527,ky:.76,modal:92,st:[2,5,7,4,3,1]},
 {id:'seroja',n:'Seroja',rm:229,w:'Hijau lumut, bunga kuning',k:'Baju kosong dengan sulaman dan manik di hujung. Kainnya bercorak penuh.',g:9471966,kx:.557,ky:.74,modal:118,st:[1,3,0,2,2,0]},
 {id:'puspa',n:'Puspa',rm:229,w:'Biru langit, bunga kelabu',k:'Sulaman renda di hadapan, pergelangan tangan bercorak sama dengan kain.',g:9471965,kx:.467,ky:.73,modal:118,st:[3,6,4,5,1,2]},
 {id:'karang',n:'Karang',rm:219,w:'Biru nila, corak terumbu',k:'Baju berikat di pinggang dengan lengan beropol. Kain kembang yang senang melangkah.',g:9424993,kx:.512,ky:.79,modal:110,st:[0,2,3,1,0,0]},
 {id:'cempaka',n:'Cempaka',rm:189,w:'Biru tua, bunga merah',k:'Kurung moden paras lutut dengan corak bunga besar dari atas sampai bawah.',g:9537732,kx:.482,ky:.657,modal:92,st:[4,6,8,6,4,3]},
 {id:'selasih',n:'Selasih',rm:199,w:'Ungu, corak batik',k:'Corak batik disusun bertemu di tengah baju, bersambung sampai ke kain.',g:9425556,kx:.512,ky:.49,modal:98,st:[2,0,2,3,1,1]},
 {id:'dahlia',n:'Dahlia',rm:209,w:'Hijau laut, kain mawar',k:'Baju longgar dengan lipatan di hadapan dan butang di pergelangan. Kain kembang penuh.',g:9398186,kx:.512,ky:.74,modal:104,st:[2,4,5,3,2,1]},
 {id:'peoni',n:'Peoni',rm:189,w:'Hitam, bunga putih dan merah',k:'Corak bunga besar di atas hitam. Sesuai untuk majlis malam.',g:9397491,kx:.482,ky:.79,modal:92,st:[1,2,0,0,1,0]},
 {id:'raya',n:'Bunga Raya',rm:179,w:'Putih, bunga raya merah',k:'Kapas ringan bercorak bunga raya dan daun. Sesuai untuk siang hari.',g:9397489,kx:.512,ky:.8,modal:84,st:[3,5,6,4,3,2]}],
 hantar:[{n:'Semenanjung',rm:8,k:'2 hingga 3 hari'},{n:'Sabah dan Sarawak',rm:15,k:'4 hingga 6 hari'},{n:'Ambil di butik',rm:0,k:'Bangi (contoh)'}],
 promo:[{k:'RAYA10',pct:10,on:true},{k:'SEMBILAN',pct:5,on:true}],staf:[{n:'Nadia',p:'Pemilik'},{n:'Iman',p:'Pembungkus'}]};
let d=null,ls=[];
const kira=(item,z,kod)=>{const s=muat().set,brg=item.reduce((a,i)=>a+(s.produk.find(p=>p.id===i.p).rm+(i.td?s.tudung:0))*i.q,0),pr=s.promo.find(x=>x.on&&x.k===(kod||'').trim().toUpperCase()),dis=pr?Math.round(brg*pr.pct)/100:0,h=brg-dis>=s.percuma?0:s.hantar[z].rm;return{brg,dis,h,pr,rm:Math.round((brg-dis+h)*100)/100}};
function benih(){d={set:JSON.parse(JSON.stringify(ASAL)),pesan:[],belanja:[]};let r=7;const R=n=>{r=(r*48271)%2147483647;return r%n},N=['Aisyah','Nurul','Farah','Siti','Hidayah','Aina','Liyana','Balqis','Zulaikha','Amira','Syafiqah','Wani','Hajar','Maisarah','Izzati','Azlin','Rohana','Salmah'],A=['Shah Alam','Kota Bharu','Ipoh','Muar','Kuantan','Alor Setar','Seremban','Klang'],B=['Kuching','Kota Kinabalu','Miri'],W=[14,9,11,6,15,8,9,12,10];
 for(let g=44;g>=0;g--){const n=g?1+R(3)+(g<14?1:0):3;for(let i=0;i<n;i++){const z=R(9)===0?1:R(8)===0?2:0,item=[];for(let j=0;j<(R(4)?1:2);j++){let x=R(W.reduce((a,b)=>a+b)),p=0;while(x>=W[p])x-=W[p++];item.push({p:ASAL.produk[p].id,s:SZ[[1,2,2,3,3,4,0,5,2,1][R(10)]],q:1,td:R(3)===0})}
  const kod=R(6)?'':'RAYA10',m=kira(item,z,kod),nm=R(N.length),tl=110+nm+18*R(5);d.pesan.push({id:id()+i,no:2100+d.pesan.length,t:hari(-g),n:N[nm],tel:'011-555 0'+tl,al:z===2?'':(z?B[R(3)]:A[R(8)]),z,item,kod:m.pr?kod:'',dis:m.dis,h:m.h,rm:m.rm,byr:g===0&&i===0?0:m.rm,c:['FPX','Kad','E-wallet'][R(3)],s:g===0?'baru':g===1?'bungkus':g<5?'hantar':'selesai',kj:g&&g<5&&z!==2?'SM'+(700100+R(89999)):''})}}
 [[-40,'Kain, tempahan kedua',3200],[-33,'Upah jahit',2850],[-21,'Kotak dan beg kurier',420],[-12,'Upah jahit',1900],[-6,'Gambar produk',650],[-3,'Iklan',300]].forEach(([g,n,v])=>d.belanja.push({id:id()+n,t:hari(g),n,rm:v}))}
function muat(){if(d)return d;try{d=JSON.parse(localStorage.getItem(K))}catch(e){}if(!d||!d.set||d.hb!==undefined&&d.hb<hari(-5)){benih();d.hb=hari(0)}return d}
const simpan=()=>{let ok=true;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){ok=false}ls.forEach(f=>f());return ok};
addEventListener('storage',e=>{if(e.key===K){d=null;ls.forEach(f=>f())}});
const pr=i=>muat().set.produk.find(p=>p.id===i),baki=(i,s)=>window.PAKEJ?.INT?9:pr(i).st[SZ.indexOf(s)],ubahStok=(item,n)=>item.forEach(i=>{const p=pr(i.p),k=SZ.indexOf(i.s);if(p)p.st[k]=Math.max(0,p.st[k]+n*i.q)});
const saiz=(a,b,lg)=>{let i=SZ.findIndex(s=>a<=UKUR[s][0]&&b<=UKUR[s][1]);return i<0?null:SZ[Math.min(5,i+(lg?1:0))]};
return{muat,S:()=>muat().set,kira,pr,baki,ubahStok,saiz,simpan,hari,tk,id,no:()=>Math.max(...muat().pesan.map(p=>p.no))+1,ubah:f=>ls.push(f),semula:()=>{benih();d.hb=hari(0);simpan()}}})();
const tarikh=t=>{const d=DB.tk(t);return`${d.getDate()} ${BLN[d.getMonth()]}`};
/* gambar kain: potongan dekat daripada gambar yang sama */
const kain=(p,w=900,b=.17)=>`background-image:url('${px(p.g,w)}');background-size:${100/b}% auto;background-position:${((p.kx-b/2)/(1-b)*100).toFixed(1)}% ${((p.ky-b*.4)/(1-b*.8)*100).toFixed(1)}%`;
