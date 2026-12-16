/* Simpanan data: demo dalam pelayar, atau Supabase bila config.js diisi. */
(()=>{
const C=window.CONFIG||{},AWAN=!!(C.url&&C.key),URUS=!!window.MOD_URUS,K='pandu-demo-2',iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const day=(n,from)=>{const d=from?new Date(from+'T12:00'):new Date;d.setDate(d.getDate()+n);return iso(d)},diff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const PAL=[['Oren','#f4501c','#0a3843','#1c93a0'],['Putih','#f3f2ec','#560d1c','#c4283d'],['Kuning','#f5b90a','#2c1650','#7040bd'],['Biru muda','#79b4e2','#59230a','#d4631c'],['Hijau','#1f6a55','#4b3508','#c8952a'],['Merah','#c3121f','#15304f','#3f7fc0'],['Hitam','#17181b','#5a2a06','#e08a1e'],['Perak','#a9afb4','#4a0f38','#b83a8c']];
/* Gambar sebenar (Pexels) ikut jenis: [id, tinggi/lebar, besar, titik tengah x, titik tengah y] */
const GB={hatch:[14724241,.666,1.17,.5,.69],sedan:[9544521,.6825,1.45,.506,.64],suv:[33145484,.666,1.43,.54,.69],mpv:[37098546,.666,1.2,.465,.69],pikap:[18240251,1.249,1,.48,.655]};
const gambar=(c,w=900)=>{if(/^(data:image\/|https:|g\/)/.test(c.foto||''))return`<img class="ku" src="${c.foto.replace(/"/g,'')}" alt="">`;const[i,a,s,x,y]=GB[c.jenis]||GB.hatch,h=s*a*1.5*100,k=(v,n)=>Math.min(0,Math.max(100-n,v)).toFixed(1),u=n=>`https://images.pexels.com/photos/${i}/pexels-photo-${i}.jpeg?auto=compress&cs=tinysrgb&w=${n}`;return`<img src="${u(w)}" srcset="${u(w)} 1x, ${u(Math.round(w*1.8))} 2x" alt="" loading="lazy" style="width:${s*100}%;left:${k(50-x*s*100,s*100)}%;top:${k(57-y*h,h)}%">`};
const JENIS={hatch:'Hatchback',sedan:'Sedan',suv:'SUV',mpv:'MPV',pikap:'Pikap'};
/* Nilai asal setiap tetapan. Apa yang pelanggan ubah disimpan berasingan. */
const ASAL={nama:AWAN?'Kereta Sewa':'Pandu',tajuk:'Kunci di tangan, jalan di depan',logo:'',wa:'',waktu:'Buka setiap hari, 8 pagi hingga 10 malam',alamat:'',fb:'',ig:'',tiktok:'',tema:'kereta',jenama:'#1c93a0',huruf:'Archivo',mq:true,cara:true,soalan:true,carabayar:'',
 jalur:'Hantar ke lapangan terbang\nHarian, mingguan, bulanan\nTempah di WhatsApp\nHarga terus nampak',
 tempat:[{n:'Ambil di pejabat',rm:0},{n:'Hantar ke lapangan terbang',rm:30},{n:'Hantar ke rumah atau hotel',rm:20}],
 langkah:`Pilih tarikh\nKereta yang kosong dan jumlah sewanya terus keluar.\n\nHantar dokumen\nKad pengenalan dan lesen memandu yang masih sah, melalui WhatsApp.\n\nAmbil kunci\nSemak kereta bersama staf, ambil gambar, terus jalan.`,
 faq:`Apa yang perlu saya bawa?\nKad pengenalan atau pasport, dan lesen memandu yang sah atas nama pemandu.\n\nMacam mana kira satu hari?\nSatu hari ialah 24 jam dari waktu ambil. Ambil Jumaat dan pulang Ahad dikira dua hari.\n\nBoleh hantar kereta ke lapangan terbang?\nBoleh. Pilih “Hantar ke lapangan terbang” masa tempah, caj penghantaran terus dikira dalam jumlah.\n\nMinyak macam mana?\nPulangkan dengan paras minyak yang sama seperti masa ambil.`};
function seed(){const c=(id,nama,plat,jenis,pal,harga,seat,nota,cukai,servis)=>({id,nama,plat,jenis,pal,harga,seat,gear:'auto',nota,cukai:day(cukai),servis:day(servis),papar:true,rosak:false,foto:''});
 const cars=[c('k1','Hatchback','PND 101','hatch',0,120,5,'jimat minyak',146,40),c('k2','Hatchback','PND 102','hatch',0,120,5,'jimat minyak',12,66),c('k3','Sedan','PND 201','sedan',1,180,5,'but besar',210,5),c('k4','SUV','PND 301','suv',2,250,5,'badan tinggi',88,30),c('k5','MPV','PND 401','mpv',3,280,7,'pintu luas',301,52),c('k6','Pikap 4x4','PND 501','pikap',4,320,5,'pacuan empat roda',175,21),c('k7','Sedan','PND 202','sedan',1,180,5,'but besar',95,44),c('k8','SUV','PND 302','suv',2,250,5,'badan tinggi',260,18),c('k9','MPV','PND 402','mpv',3,280,7,'pintu luas',33,70)].sort((x,y)=>x.plat<y.plat?-1:1);
 let n=0;const b=(car,a,l,nama,s,bayar,tempat='Ambil di pejabat')=>{const k=cars.find(x=>x.id===car);n++;return{id:'t'+n,no:1000+n,car,d1:day(a),d2:day(a+l),nama,tel:'011-555 01'+String(n).padStart(2,'0'),status:s,total:l*k.harga,bayar:bayar===1?l*k.harga:bayar,deposit:200,tempat,km1:'',km2:'',nota:''}};
 return{hari:day(0),set:{},cars,
 book:[b('k8',-2,3,'Daniel Raj','keluar',1),b('k9',5,3,'Keluarga Osman','sah',300),b('k1',-3,3,'Aiman Hakim','keluar',1),b('k2',-5,4,'Tan Wei Ling','keluar',300),b('k3',0,3,'Nurul Izzah Kamal','sah',200,'Hantar ke lapangan terbang'),b('k4',-1,4,'Kavitha Raj','keluar',1),b('k5',2,4,'Hafiz Rosli','sah',500),b('k6',1,2,'Jason Lim','baru',0),b('k1',3,5,'Siti Mariam','baru',0,'Hantar ke rumah atau hotel'),b('k3',6,3,'Farid Osman','sah',180),b('k4',7,5,'Melissa Wong','baru',0),b('k5',-8,5,'Suresh Kumar','pulang',1),b('k6',-9,6,'Azlan Shah','pulang',1),b('k3',-7,4,'Chong Mei Yee','pulang',1)],
 belanja:[{id:'b1',tarikh:day(-6),car:'k6',jenis:'Servis',rm:380},{id:'b2',tarikh:day(-4),car:'k3',jenis:'Tayar',rm:520},{id:'b3',tarikh:day(-2),car:'k5',jenis:'Cuci',rm:35}]}}
let d=null,ls=[],ls2=[],sb=null,asas=null;
const clone=x=>JSON.parse(JSON.stringify(x)),norm=x=>{x.set={...clone(ASAL),...(x.set||{})};return x};
/* ---- Supabase ---- */
const JD={cars:'kereta',book:'tempahan',belanja:'belanja'},NOL=['cukai','servis','km1','km2'];
const keluar=r=>{const o={...r};for(const k of NOL)if(k in o&&o[k]==='')o[k]=null;delete o.dibuat;return o},masuk=r=>{for(const k of NOL)if(r[k]===null)r[k]='';return r};
const cek=r=>{if(r.error)throw r.error;return r.data};
async function semua(t){const o=[];for(let i=0;;i+=1000){const r=cek(await sb.from(t).select('*').order('id').range(i,i+999));o.push(...r);if(r.length<1000)return o}}
async function tarik(){const[s,cars,book,belanja]=await Promise.all([sb.from('tetapan').select('data').eq('id',1).maybeSingle().then(cek),semua('kereta'),semua('tempahan'),semua('belanja')]);
 d=norm({set:s?.data,cars:cars.map(masuk),book:book.map(masuk),belanja});asas=clone(d)}
let giliran=Promise.resolve();
function tolak(){giliran=giliran.then(async()=>{const a=asas,b=clone(d);try{
  if(JSON.stringify(a.set)!==JSON.stringify(b.set))cek(await sb.from('tetapan').upsert({id:1,data:b.set}));
  for(const[k,t]of Object.entries(JD)){const lama=new Map(a[k].map(r=>[r.id,JSON.stringify(r)])),ada=new Set(b[k].map(r=>r.id)),ubah=b[k].filter(r=>lama.get(r.id)!==JSON.stringify(r)),buang=a[k].filter(r=>!ada.has(r.id)).map(r=>r.id);
   if(buang.length)cek(await sb.from(t).delete().in('id',buang));if(ubah.length)cek(await sb.from(t).upsert(ubah.map(keluar)))}
  asas=b;await tarik();ls.forEach(f=>f())}
 catch(e){const m=e.code==='23P01'?'Tak disimpan. Tarikh bertindih dengan tempahan lain.':'Tak dapat simpan. Semak internet dan cuba lagi.';try{await tarik()}catch(_){}ls.forEach(f=>f());ls2.forEach(f=>f(m))}})}

const DB=window.DB={PAL,JENIS,gambar,day,diff,AWAN,
 gagal(f){ls2.push(f)},
 load(){if(d)return d;if(AWAN)return norm({cars:[],book:[],belanja:[]});try{d=JSON.parse(localStorage.getItem(K))}catch(e){}return d=norm(d&&d.hari&&Math.abs(diff(d.hari,day(0)))<3?d:seed())},
 save(){if(AWAN){tolak();return true}let ok=true;try{localStorage.setItem(K,JSON.stringify(d))}catch(e){ok=false}ls.forEach(f=>{try{f()}catch(e){}});return ok},
 reset(){d=norm(seed());this.save()},on(f){ls.push(f)},id:()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),
 no(){return Math.max(1000,...this.load().book.map(b=>b.no))+1},
 end(b){return b.status==='keluar'&&b.d2<day(0)?day(1):b.d2},
 clash(car,a,z,skip){if(window.PAKEJ?.INT)return;return this.load().book.find(b=>b.car===car&&b.id!==skip&&['baru','sah','keluar'].includes(b.status)&&b.d1<z&&a<this.end(b))},
 groups(){const g=new Map;for(const c of this.load().cars){if(!c.papar)continue;const k=c.nama+'|'+c.jenis;g.has(k)?g.get(k).ids.push(c.id):g.set(k,{...c,ids:[c.id]})}return[...g.values()]},
 free(ids,a,z){return ids.filter(i=>!this.load().cars.find(c=>c.id===i)?.rosak&&!this.clash(i,a,z))},
 wa(t){let n=String(t).replace(/\D/g,'');return n.startsWith('0')?'6'+n:n}};
/* Tempahan dari landing page */
DB.hantar=async o=>{if(!AWAN){DB.load().book.push({id:o.id||DB.id(),no:DB.no(),car:o.ids[0],d1:o.d1,d2:o.d2,nama:o.nama,tel:o.tel,status:'baru',total:o.total,bayar:0,deposit:0,tempat:o.tempat,km1:'',km2:'',nota:'Dari laman web',...o.lebih});DB.save();return}
 const r=await fetch(C.url+'/rest/v1/rpc/hantar_tempahan',{method:'POST',keepalive:true,headers:{apikey:C.key,'content-type':'application/json'},body:JSON.stringify({p_kereta:o.ids[0],p_nama:o.nama,p_tel:o.tel,p_d1:o.d1,p_d2:o.d2,p_tempat:o.tempat})});
 if(!r.ok){const m=(await r.json().catch(()=>({}))).message;throw Error({PENUH:'Maaf, kereta ini baru sahaja penuh. Pilih tarikh lain.',HAD:'Anda sudah ada tempahan yang menunggu. Hubungi kami di WhatsApp.',MAKLUMAT:'Semak semula nama dan nombor telefon.',TARIKH:'Semak semula tarikh.'}[m]||'Tempahan belum masuk sistem. Teruskan melalui WhatsApp.')}return r.json()};
if(!AWAN)DB.ready=Promise.resolve();
else if(!URUS)DB.ready=fetch(C.url+'/rest/v1/rpc/laman_awam',{method:'POST',headers:{apikey:C.key,'content-type':'application/json'},body:'{}'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(x=>{d=norm({...x,belanja:[]})});
else{sb=window.supabase.createClient(C.url,C.key);DB.sb=sb;DB.tarik=async()=>{if(JSON.stringify(d)===JSON.stringify(asas)){await giliran;await tarik();ls.forEach(f=>f())}};DB.mula=tarik}
window.addEventListener('storage',e=>{if(!AWAN&&e.key===K){d=null;ls.forEach(f=>f())}});
})();
