DB.ready.then(()=>{
const TYPES={
hatch:{L:3.75,W:.83,H:1.5,nose:.84,cowl:1.0,tail:1.04,xf0:1.02,xf1:.3,xr1:-1.45,xr0:-1.74,R:.3,wf:1.2,wr:-1.22,cp:7},
sedan:{L:4.55,W:.89,H:1.45,nose:.78,cowl:.98,tail:1.04,xf0:1.05,xf1:.2,xr1:-1.05,xr0:-1.8,R:.33,wf:1.38,wr:-1.3,cp:6},
suv:{L:4.4,W:.93,H:1.7,nose:1.0,cowl:1.14,tail:1.2,xf0:1.08,xf1:.38,xr1:-1.6,xr0:-2.05,R:.37,wf:1.36,wr:-1.3,cp:7,clad:1,sill:.36},
mpv:{L:4.75,W:.92,H:1.78,nose:.94,cowl:1.1,tail:1.12,xf0:1.5,xf1:.62,xr1:-2.0,xr0:-2.28,R:.34,wf:1.5,wr:-1.4,cp:4},
pikap:{L:5.2,W:.95,H:1.82,nose:1.1,cowl:1.2,tail:1.16,xf0:1.15,xf1:.5,xr1:-.72,xr0:-.9,R:.41,wf:1.65,wr:-1.5,cp:4,clad:1,sill:.46,bed:1}};
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let CARS=[],cur=0,auto=!still,t0=performance.now(),go3=()=>{},build3=()=>{},sent=false,thumbs=[];
const nice=v=>v.split('-').reverse().join('/');
$('d1').min=$('d1').value=DB.day(1);$('d2').value=DB.day(3);
function jenama(h){const[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),L=(M+m)/2,d=M-m,s=d?d/(1-Math.abs(2*L-1)):0,H=d?60*(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4):0,S=Math.round(Math.min(s,.85)*100);return{g:hex(H,S,14),l:hex(H,S,Math.min(50,Math.max(34,L*100)))}}
function hex(h,s,l){s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)}
const blok=t=>String(t).split(/\n\s*\n/).filter(x=>x.trim()).map(x=>{const[q,...a]=x.trim().split('\n');return[q,a.join(' ')]}),caj=()=>+(DB.load().set.tempat.find(t=>t.n===$('loc').value)?.rm)||0;
const IKON=[...document.querySelectorAll('#steps svg')].map(x=>x.outerHTML);
function load(){const S=DB.load().set;
 CARS=DB.groups().slice(0,12).map(c=>{const p=DB.PAL[c.pal]||DB.PAL[0];return{n:c.nama,d:[c.seat+' tempat duduk',c.gear,c.nota].filter(Boolean).join(', '),p:+c.harga||0,c:p[1],g:p[2],l:p[3],s:TYPES[c.jenis]||TYPES.hatch,foto:/^data:image\//.test(c.foto)?c.foto:'',ids:c.ids}});
 const hx=/^#[0-9a-f]{6}$/i.test(S.jenama)&&S.tema==='jenama'?jenama(S.jenama):null;if(hx)CARS.forEach(c=>{c.g=hx.g;c.l=hx.l});
 if(!CARS.length)CARS=[{n:'Belum ada kereta',d:'Tambah kereta di pengurusan',p:0,c:DB.PAL[7][1],g:DB.PAL[0][2],l:DB.PAL[0][3],s:TYPES.hatch,foto:'',ids:[]}];
 cur=Math.min(cur,CARS.length-1);thumbs=CARS.map(c=>c.foto);
 document.querySelectorAll('.logo').forEach(e=>{if(/^data:image\//.test(S.logo)){const i=new Image;i.src=S.logo;i.alt=S.nama;e.replaceChildren(i)}else e.textContent=S.nama});
 if(DB.AWAN)document.title=S.nama+', kereta sewa';
 const H=['Archivo','Outfit','Barlow','Lexend'].includes(S.huruf)?S.huruf:'Archivo';if(H!=='Archivo'&&!$('hf')){const k=document.createElement('link');k.id='hf';k.rel='stylesheet';document.head.append(k)}if(H!=='Archivo')$('hf').href=`https://fonts.googleapis.com/css2?family=${H}:wght@400;550;650;750;800&display=swap`.replace(/550;650;750;/,'500;600;700;');document.body.style.fontFamily=`${H},Arial,sans-serif`;
 $('mq').hidden=!S.mq;$('cara').hidden=!S.cara;$('soalan').hidden=!S.soalan;document.querySelector('nav a[href="#cara"]').hidden=!S.cara;document.querySelector('nav a[href="#soalan"]').hidden=!S.soalan;
 $('mqi').innerHTML=S.jalur.split('\n').filter(x=>x.trim()).map(x=>`<span>${esc(x)}</span>`).join('').repeat(4);
 $('steps').innerHTML=blok(S.langkah).map(([q,a],i)=>`<li>${IKON[i%3]}<h3>${esc(q)}</h3><p>${esc(a)}</p></li>`).join('');
 $('loc').innerHTML=S.tempat.map(t=>`<option value="${esc(t.n)}">${esc(t.n)}${+t.rm?` (+RM${+t.rm})`:''}</option>`).join('');
 $('adr').textContent=S.alamat;$('adr').hidden=!S.alamat;$('sos').innerHTML=[['fb','Facebook'],['ig','Instagram'],['tiktok','TikTok']].filter(([k])=>/^https:\/\//.test(S[k])).map(([k,n])=>`<a href="${esc(S[k])}" target="_blank" rel="noopener">${n}</a>`).join('');$('h1').textContent=S.tajuk;$('hrs').textContent=S.waktu;
 $('faq').innerHTML=blok(S.faq).map(([q,a],i)=>`<details ${i?'':'open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
 $('dots').innerHTML=CARS.map((c,i)=>`<button data-i="${i}" aria-label="${esc(c.n)}" style="--c:${c.c}"><i></i></button>`).join('');
 $('car').innerHTML=CARS.map((c,i)=>`<option value="${i}">${esc(c.n)} (RM${c.p} sehari)</option>`).join('');
 $('grid').innerHTML=CARS.map((c,i)=>`<article style="--cg:${c.g};--cl:${c.l}"><img id="th${i}" alt="${esc(c.n)}"${c.foto?` src="${c.foto}"`:''}><div><h3>${esc(c.n)}</h3><p>${esc(c.d)}</p><footer><strong>RM${c.p} sehari</strong><a class="cta" href="#tempah" data-i="${i}">Sewa</a></footer></div></article>`).join('');
 pick(cur)}
function calc(){const a=$('d1').value,b=$('d2').value,c=CARS[cur],w=$('wa');sent=false;$('ok').hidden=true;$('wa').dataset.t='';
 if(a)$('d2').min=DB.day(1,a);
 const n=a&&b?DB.diff(a,b):0,ok=n>0&&a>=$('d1').min,f=ok?DB.free(c.ids,a,b):[],go=f.length>0,jum=n*c.p+caj();
 $('cnt').textContent=!ok?'Semak semula tarikh':go?`${n} hari × RM${c.p}${caj()?` + RM${caj()} hantar`:''}`:'Penuh pada tarikh ini. Cuba tarikh atau kereta lain.';$('tot').textContent=go?'RM'+jum.toLocaleString('en-MY'):'–';
 w.classList.toggle('no',!go);w.dataset.car=f[0]||'';w.dataset.t=jum;
 if(go)w.href=`https://wa.me/${DB.wa(DB.load().set.wa)}?text=`+encodeURIComponent(`Salam, saya ${$('nama').value||'...'} nak sewa ${c.n}.\nAmbil: ${nice(a)}\nPulang: ${nice(b)} (${n} hari)\nTempat: ${$('loc').value}\nAnggaran: RM${jum}`);else w.removeAttribute('href')}
$('wa').onclick=e=>{if(!$('wa').dataset.car||!$('fm').reportValidity()){e.preventDefault();return}if(sent)return;
 sent=true;const m=$('ok'),say=(h,t)=>{const b=document.createElement('b');b.textContent=h;m.replaceChildren(b,' '+t);m.hidden=false};say('Menghantar tempahan...','');
 DB.hantar({ids:DB.free(CARS[cur].ids,$('d1').value,$('d2').value),d1:$('d1').value,d2:$('d2').value,nama:$('nama').value.trim(),tel:$('tel').value.trim(),total:+$('wa').dataset.t,tempat:$('loc').value}).then(()=>say('Tempahan dah masuk sistem.','Hantar mesej WhatsApp untuk pengesahan.')).catch(x=>{sent=false;say(x.message||'Tempahan belum masuk sistem.','')})};
function pick(i,user){cur=(i+CARS.length)%CARS.length;const c=CARS[cur],r=document.documentElement.style;
 r.setProperty('--g',c.g);r.setProperty('--l',c.l);$('nm').textContent=c.n;$('sub').textContent=`RM${c.p} sehari, ${c.d.split(',')[0]}`;
 document.querySelectorAll('#dots button').forEach((b,k)=>b.setAttribute('aria-pressed',k===cur));
 $('car').value=cur;if(thumbs[cur]){$('pic').src=thumbs[cur];$('pic').alt=c.n}
 if(user){auto=false;$('pg').style.width=0}t0=performance.now();calc();go3()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)pick(+b.dataset.i,1);else if(e.target.closest('a[href="#tempah"]'))auto=false});
$('prev').onclick=()=>pick(cur-1,1);$('next').onclick=()=>pick(cur+1,1);$('car').onchange=e=>pick(+e.target.value,1);
$('fm').oninput=()=>{auto=false;calc()};$('fm').onsubmit=e=>e.preventDefault();
$('cv').onkeydown=e=>{if(e.key==='ArrowLeft')pick(cur-1,1);if(e.key==='ArrowRight')pick(cur+1,1)};
/* laman pengurusan dibuka di atas landing page */
let dirty=false;DB.on(()=>{if(!$('urus').hidden)dirty=true;else if(!sent){load();build3()}});
function route(){const on=location.hash==='#urus',u=$('urus');if(on&&u.hidden){auto=false;u.hidden=false;u.innerHTML='<iframe src="urus.html" title="Pengurusan sewa kereta"></iframe>';document.body.style.overflow='hidden'}
 else if(!on&&!u.hidden){u.hidden=true;u.innerHTML='';document.body.style.overflow='';if(dirty){dirty=false;load();build3()}}}
window.tutupUrus=()=>{location.hash='hero';route()};window.addEventListener('hashchange',route);
if(DB.AWAN)$('demo').remove();load();route();

/* ---------- kereta 3D ---------- */
try{
const T=THREE,cv=$('cv'),hero=$('hero');
const rn=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=1.05;
const env=new T.Scene;env.background=new T.Color(.06,.06,.07);
const soft=(x,y,z,w,h,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)};
soft(0,9,0,9,5,7);soft(-9,4,5,3,7,4);soft(9,3,4,2,8,5);soft(0,3,11,12,1.2,3);soft(0,4,-10,14,2,3);
const fl=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshBasicMaterial({color:0x2a2826}));fl.rotation.x=-Math.PI/2;fl.position.y=-3;env.add(fl);
const E=new T.PMREMGenerator(rn).fromScene(env,.02).texture;
const M=(c,o)=>new T.MeshPhysicalMaterial({color:c,side:2,envMap:E,...o});
const glass=M('#0b0e11',{roughness:.06,metalness:.2,clearcoat:1,envMapIntensity:.9}),blk=M('#131313',{roughness:.62}),dark=M('#050505',{roughness:1,envMapIntensity:.1}),rub=M('#121212',{roughness:.85,envMapIntensity:.5}),alu=M('#cfd2d4',{roughness:.24,metalness:1}),
 lamp=new T.MeshBasicMaterial({color:'#fff8e6',side:2}),lens=M('#c9d2d6',{roughness:.08,metalness:.7,clearcoat:1}),red=M('#b3060d',{roughness:.2,clearcoat:1,emissive:'#d0040c',emissiveIntensity:.7});
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=t=>(t=cl(t),t*t*(3-2*t));
function half(f,r,W,rf,rr,bow,n){const q=[],[F,C,S]=n;
 for(let i=0;i<F;i++){const z=(W-rf)*i/F;q.push([f,z])}
 for(let i=0;i<C;i++){const a=i/C*Math.PI/2;q.push([f-rf+rf*Math.cos(a),W-rf+rf*Math.sin(a)])}
 for(let i=0;i<=S;i++)q.push([lerp(f-rf,r+rr,i/S),W]);
 for(let i=1;i<=C;i++){const a=i/C*Math.PI/2;q.push([r+rr-rr*Math.sin(a),W-rr+rr*Math.cos(a)])}
 for(let i=1;i<=F;i++)q.push([r,(W-rr)*(1-i/F)]);
 const p=q.map(([x,z])=>{const m=(f+r)/2,u=(x-m)/((f-r)/2);return[x-Math.sign(u)*bow*(z/W)**2*Math.abs(u)**3,z*(1-.05*Math.abs(u)**3)]});
 return p.map(([x,z],i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)];let nx=-(a[1]-b[1]),nz=a[0]-b[0];nx=b[1]-a[1];const l=Math.hypot(nx,nz)||1;return{x,z,nx:i===0?1:i===p.length-1?-1:nx/l,nz:i===0||i===p.length-1?0:nz/l}})}
const full=h=>[...h,...h.slice(1,-1).reverse().map(p=>({...p,z:-p.z,nz:-p.nz}))];
function grid(rows,mats,mi){const R=rows.length,C=rows[0].length,g=new T.BufferGeometry,ps=new Float32Array(R*C*3),ix=mats.map(()=>[]);
 rows.forEach((r,i)=>r.forEach((p,j)=>ps.set(p,(i*C+j)*3)));
 for(let i=0;i<R-1;i++)for(let j=0;j<C;j++){const a=i*C+j,b=i*C+(j+1)%C;ix[mi?mi(i,j):0].push(a,b,a+C,b,b+C,a+C)}
 g.setAttribute('position',new T.BufferAttribute(ps,3));let o=0;const all=[];ix.forEach((x,k)=>{g.addGroup(o,x.length,k);o+=x.length;for(const v of x)all.push(v)});g.setIndex(all);g.computeVertexNormals();return new T.Mesh(g,mats)}
function plate(){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#0c0c0c';x.fillRect(0,0,256,64);x.fillStyle='#fff';x.font='700 46px Arial';x.textAlign='center';x.fillText('PANDU 1',128,49);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t})}
const pm=plate();
function wheel(R){const g=new T.Group,v=(a,b)=>new T.Vector2(a,b),add=(ge,m)=>{const q=new T.Mesh(ge,m);g.add(q);return q};
 const r=R*.7;
 add(new T.LatheGeometry([v(r*.97,-.1),v(R*.94,-.1),v(R,-.07),v(R,.07),v(R*.94,.1),v(r*.97,.1)],48),rub).rotation.x=Math.PI/2;
 add(new T.LatheGeometry([v(r*.86,-.08),v(r*.88,.06),v(r*.93,.1),v(r*1.0,.104),v(r,.07)],48),alu).rotation.x=Math.PI/2;
 const b=add(new T.CircleGeometry(r*.9,40),dark);b.position.z=-.03;const d=add(new T.RingGeometry(r*.25,r*.66,40),M('#77797b',{metalness:1,roughness:.4}));d.position.z=-.01;
 for(let i=0;i<5;i++)for(const k of[-1,1]){const s=new T.Shape;s.moveTo(-.014,0);s.lineTo(.014,0);s.lineTo(.02,r*.92);s.lineTo(-.02,r*.92);const e=add(new T.ExtrudeGeometry(s,{depth:.02,bevelSize:.006,bevelThickness:.008,bevelSegments:2}),alu);e.position.z=.055;e.rotation.z=i*Math.PI*.4+k*.17}
 const h=add(new T.CylinderGeometry(r*.17,r*.22,.04,24),alu);h.rotation.x=Math.PI/2;h.position.z=.075;return g}
function car(c){const s=c.s,G=new T.Group,hl=s.L/2,sill=s.sill||.25,paint=M(c.c,{roughness:.32,metalness:.12,clearcoat:1,clearcoatRoughness:.04}),Ra=s.R+.065,r0=.1;
 const top=x=>x>s.xf0?lerp(s.cowl,s.nose,sm((x-s.xf0)/(hl-s.xf0))**1.15):lerp(s.cowl,s.tail,sm((s.xf0-x)/(s.xf0+hl)*1.5));
 const S=190,N=[8,12,S],H=half(hl,-hl,s.W,.42,.3,.16,N),P=full(H);
 const bot=x=>{let y=sill;for(const w of[s.wf,s.wr]){const d=Math.abs(x-w);if(d<Ra)y=Math.max(y,s.R+Math.sqrt(Ra*Ra-d*d))}if(hl-Math.abs(x)<.3)y+=.05*(1-(hl-Math.abs(x))/.3);return y};
 const ins=(v,x)=>{let i=.07*Math.max(0,1-v/.22)**2+.09*Math.max(0,(v-.8)/.2)**2.4+.022*Math.exp(-(((v-.42)/.16)**2));if(x>hl-.5)i+=.1*Math.max(0,v-.45)**1.3;return i};
 const edge=x=>Math.sqrt(cl((hl-Math.abs(x)-.02)/.5));
 const pos=(p,y,o=0)=>{const sh=top(p.x)-r0,i=ins(cl((y-sill)/(sh-sill)),p.x)-o;return[p.x-p.nx*i,y,p.z-p.nz*i]};
 const rows=[];const A=18,B=9;
 for(let j=0;j<=A;j++)rows.push(P.map(p=>pos(p,lerp(bot(p.x),top(p.x)-r0,j/A))));
 for(let j=1;j<=B;j++){const a=j/B*Math.PI/2;rows.push(P.map(p=>{const q=pos(p,top(p.x)-r0);return[q[0],q[1]+r0*edge(p.x)*Math.sin(a)**.8,q[2]*Math.cos(a)**.75]}))}
 G.add(grid(rows,[paint]));
 /* kabin */
 const y0=s.cowl-.1,y1=s.H-.07,nn=[8,8,40],K=12,cr=[];
 for(let k=0;k<=K;k++){const t=k/K,e=t**1.12;cr.push(full(half(lerp(s.xf0+.08,s.xf1,e),lerp(s.xr0-.02,s.xr1,t**1.5),lerp(s.W*.93,s.W*.76,t**1.25),.2,.2,.13,nn)).map(p=>[p.x,lerp(y0,y1,t),p.z]))}
 const last=cr[K],cx=(s.xf1+s.xr1)/2;for(let k=1;k<=7;k++){const a=k/7*Math.PI/2,q=Math.cos(a);cr.push(last.map(p=>[cx+(p[0]-cx)*lerp(q,1,.0),y1+.07*Math.sin(a),p[2]*q]))}
 const hN=8+8+41+8+8,Tn=(hN-1)*2,sb=16+(s.bed?20:22);
 G.add(grid(cr,[paint,glass],(i,j)=>{const u=j<hN-1?j:Tn-1-j;if(i<1||i>K-2)return 0;if(u<13)return 1;if(u<17)return 0;if(u<56-s.cp+3)return u===sb?1:1;if(u<61)return 0;return i>2?1:0}));
 /* pilar B */
 const strip=(f,y0,y1,w,m)=>{for(const k of[-1,1]){const g=new T.PlaneGeometry(w,1,1,14),q=g.attributes.position;for(let i=0;i<q.count;i++){const t=q.getY(i)+.5,y=lerp(y0,y1,t),o=f(q.getX(i),y);q.setXYZ(i,o[0],o[1],o[2]*k)}g.computeVertexNormals();G.add(new T.Mesh(g,m))}};
 const near=x=>H.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)&&b.z>s.W*.8?b:a,H[60]);
 const gap=(x,a,b)=>strip((dx,y)=>{const p=near(x),q=pos(p,y,.004);return[x+dx,q[1],q[2]]},a,b,.013,dark);
 const dB=lerp(s.xf0,s.xr0,.5),dF=Math.min(s.xf0-.12,s.wf-Ra-.1),dR=Math.max(s.wr+Ra+.02,s.xr0+.12);
 for(const x of[dB,dF,dR])gap(x,sill+.06,top(x)-r0);
 strip((dy,y)=>{const x=lerp(dF,dR,(y-0));const q=pos(near(x),sill+.07+dy,.004);return[x,q[1],q[2]]},0,1,.013,dark);
 for(const x of[dB+.17,dR+.2])for(const k of[-1,1]){const h=new T.Mesh(new T.CapsuleGeometry(.014,.13,4,8),s.clad?blk:paint);h.rotation.z=Math.PI/2;h.position.set(x,top(x)-.2,k*(pos(near(x),top(x)-.2)[2]+.012));G.add(h)}
 /* lampu, gril, bampar */
 const patch=(i0,i1,ya,yb,m,o=.008,both=1)=>{for(const k of both?[-1,1]:[1]){const g=new T.PlaneGeometry(1,1,i1-i0,4),q=g.attributes.position;for(let n=0;n<q.count;n++){const u=q.getX(n)+.5,v=q.getY(n)+.5,p=H[Math.round(i0+u*(i1-i0))],a=pos(p,lerp(ya(u),yb(u),v),o);q.setXYZ(n,a[0],a[1],a[2]*k)}g.computeVertexNormals();G.add(new T.Mesh(g,m))}};
 const e=H.length-1,yn=s.nose-r0,c_=v=>()=>v;
 patch(7,21,u=>yn-.17+u*.07,u=>yn-.03+u*.02,blk,.006);patch(9,20,u=>yn-.14+u*.07,u=>yn-.055+u*.02,lens,.011);patch(9,20,u=>yn-.062+u*.02,u=>yn-.04+u*.02,lamp,.015);
 patch(0,7,c_(yn-.13),c_(yn-.05),blk,.006);patch(0,9,c_(sill+.1),u=>sill+.29-u*.03,blk,.008);patch(12,18,c_(sill+.13),c_(sill+.2),lamp,.008);patch(0,9,c_(sill+.185),c_(sill+.2),alu,.014);
 const yt=s.tail-r0;if(s.bed||s.H>1.6)patch(e-17,e-9,c_(yt-.36),c_(yt-.03),red,.009);else{patch(e-20,e-7,u=>yt-.12-u*.03,c_(yt-.03),red,.009)}patch(e-9,e,c_(sill+.06),c_(sill+.2),blk,.008);if(!s.bed)patch(e-8,e,c_(yt-.1),c_(yt-.07),red,.01);
 for(const k of[1,-1]){const p=new T.Mesh(new T.PlaneGeometry(.46,.115),pm),y=k>0?sill+.24:yt-.28;p.position.set(k*(hl+.018),y,0);p.rotation.y=k*Math.PI/2;G.add(p)}
 /* cermin sisi */
 for(const k of[-1,1]){const m=new T.Mesh(new T.SphereGeometry(.1,20,14),s.clad?blk:paint);m.scale.set(.62,.72,1.05);m.position.set(s.xf0-.26,s.cowl+.07,k*(s.W+.07));G.add(m);const a=new T.Mesh(new T.BoxGeometry(.05,.03,.16),blk);a.position.set(s.xf0-.26,s.cowl,k*(s.W-.04));G.add(a)}
 /* bawah, roda, gerbang */
 const ub=new T.Mesh(new T.BoxGeometry(s.L-.5,.3,s.W*1.1),dark);ub.position.y=sill+.18;G.add(ub);
 for(const x of[s.wf,s.wr])for(const k of[-1,1]){const w=wheel(s.R);w.position.set(x,s.R,k*(s.W-.125));if(k<0)w.rotation.y=Math.PI;G.add(w);
  const a=new T.Mesh(new T.CylinderGeometry(Ra+.01,Ra+.01,.4,40,1,true,0,Math.PI),dark);a.rotation.set(Math.PI/2,0,0);a.rotation.order='YXZ';a.geometry=new T.CylinderGeometry(Ra+.012,Ra+.012,.42,40,1,true,-Math.PI/2,Math.PI);a.rotation.x=-Math.PI/2;a.position.set(x,s.R,k*(s.W-.26));G.add(a);
  const bk=new T.Mesh(new T.CircleGeometry(Ra,32),dark);bk.position.set(x,s.R+.02,k*(s.W-.36));G.add(bk);
  if(s.clad){const t=new T.Mesh(new T.TorusGeometry(Ra+.015,.034,8,40,Math.PI),blk);t.position.set(x,s.R,k*(s.W-.035));G.add(t)}}
 if(s.clad){for(const k of[-1,1]){const b=new T.Mesh(new T.BoxGeometry(s.wf-s.wr-Ra*2,.1,.06),blk);b.position.set((s.wf+s.wr)/2,sill+.03,k*(s.W-.06));G.add(b);if(!s.bed){const r=new T.Mesh(new T.CapsuleGeometry(.017,s.xf1-s.xr1-.35,4,8),alu);r.rotation.z=Math.PI/2;r.position.set(cx,s.H+.02,k*s.W*.62);G.add(r)}}}
 if(s.bed){const a=s.xr0-.12,b=-hl+.12,w=s.W*.82,y=s.tail+.012,bx=(l,h,d,x,yy,z,m)=>{const q=new T.Mesh(new T.BoxGeometry(l,h,d),m);q.position.set(x,yy,z);G.add(q)};bx(a-b,.01,w*2,(a+b)/2,y,0,dark);for(const k of[-1,1])bx(a-b+.06,.07,.07,(a+b)/2,y+.02,k*w,blk);bx(.07,.07,w*2,b,y+.02,0,blk);
  const cu=new T.CatmullRomCurve3([[a-.5,y,-w],[a-.12,y+.42,-w*.86],[a-.1,y+.46,-w*.6],[a-.1,y+.46,w*.6],[a-.12,y+.42,w*.86],[a-.5,y,w]].map(v=>new T.Vector3(...v)),false,'catmullrom',.2);G.add(new T.Mesh(new T.TubeGeometry(cu,60,.035,10),blk))}
 return G}
/* bayang dan lantai */
const tex=(f,n=256)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const sh=tex((x,n)=>{const g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(.55,'rgba(0,0,0,.62)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,n,n)});
const sc=new T.Scene,cam=new T.PerspectiveCamera(28,1,.1,90);
const key=new T.DirectionalLight('#fff',2.2);key.position.set(3,7,5);sc.add(key);const amb=new T.AmbientLight('#fff',.35);sc.add(amb);
let items=[],NC=1;const tl=new T.TextureLoader;
function make(c){const g=new T.Group,s=new T.Mesh(new T.PlaneGeometry(c.s.L*1.25,c.s.W*3.1),new T.MeshBasicMaterial({map:sh,transparent:true,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.y=.006;g.add(s);
 if(c.foto){const m=new T.MeshBasicMaterial({transparent:true,alphaTest:.02,toneMapped:false}),q=new T.Mesh(new T.PlaneGeometry(1,1),m);q.visible=false;tl.load(c.foto,t=>{t.colorSpace=T.SRGBColorSpace;m.map=t;m.needsUpdate=true;const w=4.4,h=w*t.image.height/t.image.width;q.scale.set(w,h,1);q.position.y=h/2-.12;q.visible=true;wake()});g.add(q);g.userData.foto=1}else g.add(car(c));
 sc.add(g);return g}
function build(){items.forEach(g=>{sc.remove(g);g.traverse(o=>o.geometry&&o.geometry.dispose())});items=CARS.map(make);NC=items.length;
 const ex=rn.toneMappingExposure,rv=rings.visible;rings.visible=pts.visible=false;rn.toneMappingExposure=1.05;
 rn.setPixelRatio(1);rn.setSize(880,495,false);cam.clearViewOffset();cam.aspect=16/9;cam.position.set(0,1.6,9.3);cam.lookAt(0,.78,0);cam.updateProjectionMatrix();
 items.forEach((g,i)=>{if(CARS[i].foto)return;items.forEach(q=>q.visible=q===g);g.position.set(0,0,0);g.rotation.y=-.62;rn.render(sc,cam);thumbs[i]=cv.toDataURL('image/png');$('th'+i).src=thumbs[i]});
 items.forEach(q=>q.visible=true);rings.visible=pts.visible=true;rn.toneMappingExposure=ex;$('pic').src=thumbs[cur];$('pic').alt=CARS[cur].n}
/* gelang dan zarah cahaya */
const rings=new T.Group;sc.add(rings);for(const[r,o]of[[2.75,.75],[3.0,.25]]){const m=new T.Mesh(new T.RingGeometry(r,r+.022,120),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;rings.add(m)}
const N=46,pg=new T.BufferGeometry,pp=new Float32Array(N*3);for(let i=0;i<N;i++)pp.set([(Math.random()-.5)*12,Math.random()*4,(Math.random()-.5)*9],i*3);pg.setAttribute('position',new T.BufferAttribute(pp,3));
const dot=tex((x,n)=>{const g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,n,n)},32);
const pts=new T.Points(pg,new T.PointsMaterial({map:dot,size:.09,transparent:true,opacity:.6,depthWrite:false}));sc.add(pts);
let rot=cur,tgt=cur,spin=0,vel=0,drag=null,rx=6,rz=4,vis=true,raf=0,lit=still?1:0,start=performance.now(),prev=start,W=1,Hh=1;
function size(){W=hero.clientWidth;Hh=hero.clientHeight;rn.setPixelRatio(Math.min(devicePixelRatio||1,1.75));rn.setSize(W,Hh,false);const a=W/Hh,tan=Math.tan(14*Math.PI/180);cam.aspect=a;
 const ph=a<.95;rx=ph?2.5:Math.min(6.2,3.2+a*1.7);rz=ph?5:4.2;const z=Math.max(5.3/(2*tan*a),ph?0:10.6);cam.position.set(0,ph?3.6:2.5,z);cam.lookAt(0,ph?.95:.85,0);cam.setViewOffset(W,Hh,0,ph?-Hh*.02:-Hh*.035,W,Hh);cam.updateProjectionMatrix();wake()}
go3=()=>{let d=cur-((tgt%NC)+NC)%NC;if(d>NC/2)d-=NC;if(d<-NC/2)d+=NC;tgt+=d;vel=0;wake()};
const cA=new T.Color;
function draw(now){raf=0;const dt=Math.min(.05,(now-prev)/1000);prev=now;
 if(!still&&now-start>650)lit=Math.min(1,lit+dt*1.1);if(lit>.02)hero.classList.remove('off');
 const L=lit<.25&&!still?(Math.sin(now*.05)>0?lit:lit*.3):sm(lit);
 rot=still?tgt:lerp(rot,tgt,1-Math.exp(-dt*4.2));
 if(!drag){spin+=vel*dt;vel*=Math.exp(-dt*2.5);if(auto&&!still)spin+=dt*.16}
 items.forEach((g,i)=>{const a=(i-rot)*Math.PI*2/NC,f=sm((Math.cos(a)+.1)/1.1);g.position.set(Math.sin(a)*rx,0,(Math.cos(a)-1)*rz);g.rotation.y=g.userData.foto?0:-.62+a*.5+spin*f});
 rn.toneMappingExposure=.02+1.06*L;
 pts.rotation.y=now*.00003;
 if(auto&&vis&&NC>1){const k=(now-t0)/6500;$('pg').style.width=cl(k)*100+'%';if(k>=1){spin=0;pick(cur+1)}}
 rn.render(sc,cam);
 if(vis&&!document.hidden&&(!still||drag))raf=requestAnimationFrame(draw)}
function wake(){if(!raf)raf=requestAnimationFrame(draw)}
cv.onpointerdown=e=>{drag={x:e.clientX,t:performance.now()};auto=false;$('pg').style.width=0;cv.setPointerCapture(e.pointerId);wake()};
cv.onpointermove=e=>{if(!drag)return;const d=(e.clientX-drag.x)*.011,n=performance.now();spin+=d;vel=cl(d/Math.max(.008,(n-drag.t)/1000),-6,6);drag={x:e.clientX,t:n}};
cv.onpointerup=cv.onpointercancel=()=>{drag=null};
build();build3=()=>{build();rot=tgt=cur;size()};
const ro=new ResizeObserver(size);ro.observe(hero);
const io=new IntersectionObserver(q=>{vis=q[0].isIntersecting;if(vis){t0=prev=performance.now();wake()}});io.observe(hero);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){t0=prev=performance.now();wake()}});
}catch(e){console.error(e);$('hero').classList.remove('off')}
}).catch(e=>{console.error(e);document.getElementById('h1').textContent='Laman tak dapat dibuka. Cuba muat semula.'});
