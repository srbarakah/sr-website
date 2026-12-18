// Lemak. Tukar perisa, ayat, harga dan warna di sini. Bingkai b/ (tuang ke coklat siap), p/ (patah) dan g/ dibuat oleh aset/lemak.py
// warna: empat anak tangga dari gelap ke cerah untuk inti dan latar. null bermaksud warna asal video (hijau pandan)
const PERISA=[
 {id:'pandan',nama:'Pandan Kelapa',ayat:'Kaya pandan pekat dengan kelapa sangai.',harga:24,c:'#a9cf3f',d:'#04140d',w:null},
 {id:'gula',nama:'Gula Melaka',ayat:'Gula melaka cair, masin sikit di hujung.',harga:24,c:'#e88a2c',d:'#1b0a04',w:[[.09,.035,.012],[.42,.17,.04],[.88,.47,.10],[1,.90,.62]]},
 {id:'durian',nama:'Durian Kampung',ayat:'Isi durian betul. Simpan jauh daripada jiran.',harga:29,c:'#f6cb35',d:'#1d1503',w:[[.13,.085,.01],[.60,.42,.03],[1,.83,.20],[1,.98,.74]]},
 {id:'pulut',nama:'Pulut Hitam',ayat:'Bubur pulut hitam, santan dan kurma.',harga:24,c:'#b274d8',d:'#0d0515',w:[[.055,.02,.075],[.26,.10,.34],[.60,.30,.68],[.96,.82,1]]},
 {id:'teh',nama:'Teh Tarik',ayat:'Teh kaw, susu pekat. Tak payah bungkus.',harga:24,c:'#ef9a76',d:'#1a0806',w:[[.10,.032,.022],[.50,.20,.12],[.95,.56,.36],[1,.90,.80]]}];
const KOTAK=138,ISI=6,POS=10;
const NB=87,NP=18,BAR=86,JAL=[.15,2.2,.15,1.8,1.1];
const $=s=>document.getElementById(s),rm=n=>'RM'+n.toLocaleString('en-MY'),had=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{x=had((x-a)/(b-a),0,1);return x*x*(3-2*x)},DIAM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PM=Object.fromEntries(PERISA.map(p=>[p.id,p]));
let W,H,lebar,f=0,kotor=true,ke=0,dari=0,gs=1,arah=1,tarik=0,q=0,qv=0,retak=false,goyang=0;

/* filem licin (gerak.js): bingkai 0-240 tuang hingga coklat siap, 253 utuh, 254-336 patah */
let FL=null,ek=0;const AD=240/86,kF=()=>f<BAR-.05?f*AD:retak?254+82*Math.pow(had(q,0,1),2.2):240+ek*13;
/* bingkai */
const blob={b:[],p:[]},cache=new Map;
async function ambil(k,i){if(blob[k][i])return;try{blob[k][i]=await(await fetch(`${k}/${String(i).padStart(2,'0')}.webp`)).blob();kotor=true}catch{}}
const webp=async()=>{await ambil('b',0);const s=new Set;for(const l of[12,6,3,2,1])for(let i=0;i<NB;i+=l)s.add('b'+i);const a=[...s],u=a.splice(0,22);const L=[...u,...a,...Array.from({length:NP},(_,i)=>'p'+i)];let n=0;const j=async()=>{while(n<L.length){const x=L[n++];await ambil(x[0],+x.slice(1))}};for(let i=0;i<6;i++)j()};
async function buka(k,i){const n=k+i;if(cache.has(n)||!blob[k][i])return;cache.set(n,null);try{cache.set(n,await createImageBitmap(blob[k][i]));kotor=true}catch{cache.delete(n)}
 if(cache.size>46)for(const[m,v]of cache)if(v&&m[0]=='b'&&Math.abs(+m.slice(1)-f)>12&&m!='b86'){v.close();cache.delete(m);if(cache.size<40)break}}
function cari(k,t,N){for(let d=0;d<N;d++)for(const j of d?[t-d,t+d]:[t])if(cache.get(k+j))return[k+j,cache.get(k+j)];return null}

/* lukisan: satu shader untuk letak gambar, sambung latar dan tukar warna hijau kepada warna perisa */
const cv=$('cv'),gl=cv.getContext('webgl',{alpha:false,antialias:false});let U={},tx,kini='';
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D t,t2;uniform float mm;uniform vec2 R,O;uniform float s,g,dr,ka,kb,mr;uniform vec3 A[4],B[4];
 vec3 sm(vec2 u){vec3 c=texture2D(t,u).rgb;return mm>0.?mix(c,texture2D(t2,u).rgb,mm):c;}
 float ed(float x,float m){return x<0.?min(-x,m):x>1.?1.-min(x-1.,m):x;}
 vec3 am(vec2 p,float dx){vec2 u=(p-O-vec2(dx,0.))/s;vec2 e=vec2(ed(u.x,mix(.004,.15,mr)),ed(u.y,u.y>1.?mix(.004,.07,mr):mix(.004,.3,mr)));vec2 o=max(-u,u-1.);float l=max(o.x,o.y);if(l<0.)return sm(e);
  vec2 d=o.x>o.y?vec2(0.,1.):vec2(1.,0.);float q=min(l*.5,.05)*(1.-mr)+.0005;vec3 c=vec3(0.);for(int i=0;i<9;i++)c+=sm(clamp(e+d*q*(float(i)-4.)*.5,.003,.997));return c/9.*(1.-mr*smoothstep(.04,.15,o.x));}
 vec3 w4(vec3 a,vec3 b,vec3 c,vec3 d,float l){return l<.25?mix(a,b,clamp((l-.06)/.19,0.,1.)):l<.6?mix(b,c,(l-.25)/.35):mix(c,d,clamp((l-.6)/.35,0.,1.));}
 float mk(vec3 c){float m=max(c.r,max(c.g,c.b))+.02;return smoothstep(-.10,.06,(c.g-c.r)/m)*smoothstep(0.,.06,(c.g-c.b)/m+.02);}
 vec3 wn(vec3 c,vec3 a,vec3 b,vec3 d,vec3 e,float k){float l=dot(c,vec3(.3,.59,.11));return mix(c,w4(a,b,d,e,l)*clamp(l/.06,.25,1.),mk(c)*k);}
 void main(){vec2 p=v*R;vec3 c;if(g>=1.)c=wn(am(p,0.),B[0],B[1],B[2],B[3],kb);else{float e=g*(R.x+s*.2);vec3 a=wn(am(p,-dr*e),A[0],A[1],A[2],A[3],ka),b=wn(am(p,dr*(R.x-e)),B[0],B[1],B[2],B[3],kb);float x=dr>0.?p.x:R.x-p.x;c=mix(a,b,smoothstep(R.x-e-s*.12,R.x-e+s*.12,x));}
 gl_FragColor=vec4(c,1.);}`));gl.linkProgram(p);gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
 for(const n of['R','O','s','g','dr','ka','kb','mr','A','B','mm','t2'])U[n]=gl.getUniformLocation(p,n);tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);for(const[a,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,v)}
if(gl)gl.uniform1i(U.t2,1);
const hijau=new Float32Array(12),wr=i=>PERISA[i].w?new Float32Array(PERISA[i].w.flat()):hijau;

if(gl&&window.Gerak?.boleh){FL=new Gerak.Filem(gl,'b',{maks:22,poster:[0,'b/00.webp'],ringan:'b-r',sedia:()=>{FL?.gagal?batal():kotor=true}});FL.janji.then(()=>Gerak.perlahan(()=>{MT=.62;ukur()}),()=>batal())}else webp();
function batal(){if(!FL)return;FL=null;kini='';webp()}
let MT=1;
let dp=1,BS,BX,BY,PS,PX,PY;
function ukur(){const e=$('pt');W=e.clientWidth;H=e.clientHeight;lebar=W>=800;dp=Math.min(devicePixelRatio||1,lebar?1.5:2)*MT;cv.width=W*dp;cv.height=H*dp;gl?.viewport(0,0,cv.width,cv.height);
 if(lebar){PS=H*1.06;PX=W*.66-PS/2;PY=-H*.02;BS=H*1.12;BX=W*.68-BS*.505;BY=H*.5-BS*.5}
 else{PS=Math.max(H*(gl?.84:1),W*1.45);PX=W*.5-PS*.475;PY=-H*.005;const a=H<640?150:172,z=H<640?158:176,t=(H-a-z)/.83;BS=Math.min(t,W*1.75);BX=W*.5-BS*.505;BY=a+(H-a-z)/2-BS*.5}
 $('tr').style.left=BX+BS*.46+'px';$('tr').style.top=BY+BS*.76+'px';kotor=true}

function lukis(){const bar=f>BAR-.5,pk=bar&&retak;let r=FL?FL.dapat(kF()):pk?cari('p',Math.round(had(q,0,1)*(NP-1)),NP):cari('b',Math.round(f),NB);if(!r)return;const[n,im]=FL?[]:r;
 const u=ss(48,78,f),S=PS+(BS-PS)*u;let ox=PX+(BX-PX)*u,oy=PY+(BY-PY)*u;if(goyang>0){const a=goyang*BS*.012;ox+=(Math.random()-.5)*a;oy+=(Math.random()-.5)*a+tarik*BS*.012}
 if(!gl){const x=cv.getContext('2d');x.setTransform(dp,0,0,dp,0,0);const z=im.width,R=ox+S,B=oy+S;x.fillStyle='#04140d';x.fillRect(0,0,W,H);if(oy>0)x.drawImage(im,0,2,z,1,ox,0,S,oy+1);if(B<H)x.drawImage(im,0,z-3,z,1,ox,B-1,S,H-B+1);if(ox>0)x.drawImage(im,2,0,1,z,0,oy,ox+1,S);if(R<W)x.drawImage(im,z-3,0,1,z,R-1,oy,W-R+1,S);x.drawImage(im,ox,oy,S,S);
  const w=PERISA[ke];if(w.w&&f>BAR-.5&&GK[w.id]?.ok&&pk&&q>.9){x.drawImage(GK[w.id],ox+.245*S,oy+.07*S,.545*S,.86*S)}return}
 if(FL){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,r[1]);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,r[0]);gl.uniform1f(U.mm,r[2])}else if(gl.bindTexture(gl.TEXTURE_2D,tx),gl.uniform1f(U.mm,0),n!=kini){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);kini=n}
 const kk=ss(52,74,f);gl.uniform2f(U.R,W,H);gl.uniform2f(U.O,ox,oy);gl.uniform1f(U.s,S);gl.uniform1f(U.g,gs);gl.uniform1f(U.dr,arah);gl.uniform1f(U.mr,1-ss(58,70,f));gl.uniform1f(U.ka,PERISA[dari].w?kk:0);gl.uniform1f(U.kb,PERISA[ke].w?kk:0);gl.uniform3fv(U.A,wr(dari));gl.uniform3fv(U.B,wr(ke));gl.drawArrays(gl.TRIANGLES,0,3)}

const GK={};if(!gl)PERISA.forEach(p=>{if(p.w){const i=GK[p.id]=new Image;i.onload=()=>{i.ok=1;kotor=true};i.src=`g/${p.id}.webp`}});
/* skrol */
const JUM=JAL.reduce((a,b)=>a+b),TT=[0,43,86];
function dr(y){let p=had(y,0,1)*JUM;for(let i=0;i<5;i++){if(p<=JAL[i]||i==4)return i%2?TT[(i-1)/2]+43*had(p/JAL[i],0,1):TT[i/2];p-=JAL[i]}}
const jarak=()=>$('tuang').offsetHeight-H,keBar=()=>scrollTo({top:$('tuang').offsetTop+jarak()*.86,behavior:DIAM?'auto':'smooth'});
const teks=[[-1,-1,9,17],[21,27,38,45],[52,58,66,74]];
function kata(){teks.forEach(([a,b,c,d],i)=>{const e=$('k'+i),v=Math.min(a<0?1:ss(a,b,f),1-ss(c,d,f));e.style.opacity=v;e.style.visibility=v>.01?'visible':'hidden'});$('ps').classList.toggle('a',f>84.5);$('pt').style.setProperty('--g',lebar?1:1-.35*ss(70,86,f))}
let lt=0,main=false;
function jalan(t){const dt=Math.min(.04,(t-lt)/1000);lt=t;const el=$('tuang'),tj=dr((scrollY-el.offsetTop)/jarak()),d=tj-f;if(Math.abs(d)>.004){f+=DIAM?d:d*(1-Math.exp(-dt*10));kotor=true}else if(f!=tj){f=tj;kotor=true}
 if(f<BAR-3&&retak)balik(true);document.body.classList.toggle('bawah',scrollY>el.offsetTop+el.offsetHeight-50);
 if(FL){if(f>BAR-.05&&!retak){if(ek<1){ek=Math.min(1,ek+dt*2);kotor=true}}else if(f<BAR-.05)ek=0;FL.minta(retak||f>BAR-.05?kF():f*AD,tutup?-1:tj>=f?1:-1)}
 if(gs<1){gs=Math.min(1,gs+dt/(DIAM?.001:.8));kotor=true}if(goyang>0){if(!main&&!T)goyang=Math.max(0,goyang-dt*4);kotor=true}
 if(retak&&!T&&q<1){q=Math.min(1,q+dt*(q<.45?1.5:.28));kotor=true}if(tutup){q-=dt*3.2;kotor=true;if(q<=0){q=0;tutup=false;retak=false;$('tr').classList.remove('x');$('ct').classList.remove('a')}}
 if(kotor&&scrollY<el.offsetTop+el.offsetHeight){kotor=false;const n=Math.round(f),a=tj>=f?1:-1;if(!FL){buka('b',n);for(let i=1;i<9;i++)if(n+i*a>=0&&n+i*a<NB)buka('b',n+i*a);buka('b',BAR);if(f>70)for(let i=0;i<NP;i++)buka('p',i)}lukis();kata()}requestAnimationFrame(jalan)}

/* tarik sampai patah */
let T=null,tutup=false,ac;
function bunyi(){try{ac=ac||new(window.AudioContext||webkitAudioContext);ac.resume();const n=ac.sampleRate*.13|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++){const t=i/n;d[i]=(Math.random()*2-1)*(Math.exp(-t*26)+.5*Math.exp(-Math.abs(t-.22)*70))}const s=ac.createBufferSource(),h=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;h.type='bandpass';h.frequency.value=2100;h.Q.value=.6;g.gain.value=.75;s.connect(h).connect(g).connect(ac.destination);s.start()}catch{}}
function patah(){if(retak)return;retak=true;tutup=false;q=.06;goyang=1;bunyi();navigator.vibrate?.(28);$('tr').classList.add('x');$('ct').classList.add('a');kotor=true}
function balik(c){if(!retak)return;T=null;if(c){retak=false;q=0;tutup=false;$('tr').classList.remove('x');$('ct').classList.remove('a')}else tutup=true;kotor=true}
const tr=$('tr');tr.onpointerdown=e=>{tr.setPointerCapture(e.pointerId);T={y:e.clientY,g:0};tr.classList.add('p')};
tr.onpointermove=e=>{if(!T)return;const d=Math.max(0,e.clientY-T.y);T.g=Math.max(T.g,d);const L=BS*.2;if(!retak){tarik=had(d/L,0,1);goyang=tarik*tarik;tr.style.transform=`translateY(${d*.35}px)`;kotor=true;if(tarik>=1)patah()}else{q=had(.06+(d-L)/(BS*.35)*.5,.06,.6);kotor=true}};
const lp=()=>{if(!T)return;const g=T.g;T=null;tarik=0;tr.style.transform='';tr.classList.remove('p');if(!retak&&g<6)regang()};tr.onpointerup=lp;tr.onpointercancel=lp;tr.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();regang()}};
function regang(){if(main||retak)return;if(DIAM)return patah();main=true;const t0=performance.now();const s=t=>{const u=(t-t0)/480;tarik=goyang=had(u*u,0,1);kotor=true;if(u<1)requestAnimationFrame(s);else{main=false;tarik=0;patah()}};requestAnimationFrame(s)}
$('ct').onclick=()=>balik();

/* perisa */
function tulis(){const p=PERISA[ke],r=document.documentElement.style;$('nm').textContent=p.nama;$('ay').textContent=p.ayat;$('hg').textContent=rm(p.harga);r.setProperty('--i',p.c);r.setProperty('--d',p.d);document.querySelectorAll('#pr button').forEach((b,i)=>b.setAttribute('aria-pressed',i==ke))}
function perisa(i,a){if(i==ke||gs<.5)return;arah=a||(i>ke?1:-1);dari=ke;ke=i;gs=0;kotor=true;tulis()}
$('pr').innerHTML=PERISA.map(p=>`<button style="--w:${p.c}" aria-label="${p.nama}"><i></i></button>`).join('');[...$('pr').children].forEach((b,i)=>b.onclick=()=>perisa(i));
let Q=null;cv.onpointerdown=e=>Q=[e.clientX,e.clientY];cv.onpointerup=e=>{if(!Q||f<84)return Q=null;const d=e.clientX-Q[0];if(Math.abs(d)>36){const n=PERISA.length;perisa((ke+(d<0?1:-1)+n)%n,d<0?1:-1)}else if(Math.hypot(d,e.clientY-Q[1])<8&&!retak)regang();Q=null};cv.onpointercancel=e=>{if(Q&&f>84&&Math.abs(e.clientX-Q[0])>36){const d=e.clientX-Q[0],n=PERISA.length;perisa((ke+(d<0?1:-1)+n)%n,d<0?1:-1)}Q=null};
addEventListener('keydown',e=>{if(f>84&&!e.target.closest('input,dialog')&&scrollY<$('tuang').offsetHeight){const n=PERISA.length;if(e.key=='ArrowRight')perisa((ke+1)%n,1);if(e.key=='ArrowLeft')perisa((ke+n-1)%n,-1)}});

/* kotak hadiah */
let KT=['pandan','gula','durian'],tt=false;
function kotak(){const l=KT.length;$('sl').innerHTML=Array.from({length:ISI},(_,i)=>KT[i]?`<button data-n="${i}" aria-label="Buang ${PM[KT[i]].nama}"><img src="g/${KT[i]}.webp" alt="" ${i==l-1&&kotak.b?'':'style="animation:none"'}></button>`:'<button disabled aria-label="Kosong"></button>').join('');
 $('tb').innerHTML=PERISA.map(p=>{const n=KT.filter(k=>k==p.id).length;return`<div><i style="--w:${p.c}"></i><span>${p.nama}</span><button data-p="${p.id}" data-d="-1" aria-label="Kurangkan ${p.nama}" ${n?'':'disabled'}>−</button><span>${n}</span><button data-p="${p.id}" data-d="1" aria-label="Tambah ${p.nama}" ${l<ISI?'':'disabled'}>+</button></div>`}).join('');
 $('kb').disabled=l<ISI&&!tt;$('kb').textContent=tt?'Dah masuk beg':l<ISI?`Pilih ${ISI-l} batang lagi`:`Tutup kotak, ${rm(KOTAK)}`;$('un').textContent=$('nu').value.trim()||'Mak Long';$('kt').classList.toggle('tt',tt);kotak.b=false}
const bk=()=>{tt=false};
$('tb').onclick=e=>{const b=e.target.closest('button');if(!b)return;bk();const p=b.dataset.p;if(b.dataset.d>0){KT.push(p);kotak.b=true}else KT.splice(KT.lastIndexOf(p),1);kotak();document.querySelector(`#tb [data-p=${p}][data-d="${b.dataset.d}"]:not(:disabled)`)?.focus()};
$('sl').onclick=e=>{const b=e.target.closest('[data-n]');if(b){bk();KT.splice(+b.dataset.n,1);kotak()}};$('nu').oninput=()=>$('un').textContent=$('nu').value.trim()||'Mak Long';
$('kb').onclick=()=>{if(tt)return;tt=true;BG.push({k:[...KT],u:$('nu').value.trim()});beg();kotak();$('kt').scrollIntoView({block:'center',behavior:DIAM?'auto':'smooth'});setTimeout(()=>pesan('Kotak dah masuk beg'),DIAM?0:900);setTimeout(()=>{tt=false;KT=[];$('nu').value='';kotak()},4200)};

/* beg */
const pesan=s=>{const m=$('ms');m.textContent=s;m.classList.add('a');clearTimeout(pesan.t);pesan.t=setTimeout(()=>m.classList.remove('a'),2000)};
let BG=[];try{BG=JSON.parse(sessionStorage.lemak||'[]').filter(b=>b.k?b.k.every(x=>PM[x]):PM[b.id])}catch{}
function beg(){try{sessionStorage.lemak=JSON.stringify(BG)}catch{}$('bl').textContent=BG.length;const j=BG.reduce((a,b)=>a+(b.k?KOTAK:PM[b.id].harga),0),p=BG.some(b=>b.k)?0:POS;const b=$('bg');b.classList.remove('up');void b.offsetWidth;b.classList.add('up');
 $('bi').innerHTML=BG.length?BG.map((b,n)=>{const i=b.k?b.k[0]:b.id,r=b.k&&PERISA.map(p=>[b.k.filter(x=>x==p.id).length,p.nama]).filter(x=>x[0]).map(x=>x.join(' ')).join(', '),u=document.createElement('i');u.textContent=b.u||'';return`<li><img src="g/${i}.webp" alt=""><span><b>${b.k?'Kotak enam'+(b.u?' untuk '+u.innerHTML:''):PM[i].nama}</b>${b.k?r+'. '+rm(KOTAK):rm(PM[i].harga)}</span><button type="button" data-n="${n}" aria-label="Buang">Buang</button></li>`}).join(''):'<li class="kg">Kosong lagi. Patahkan satu dulu.</li>';
 $('jm').innerHTML=BG.length?`<p><span>Pos dengan ais gel</span><span>${p?rm(p):'Percuma'}</span></p><p class="t"><span>Jumlah</span><span>${rm(j+p)}</span></p>`:'';$('by').hidden=!BG.length;$('bn').textContent=''}
$('as').onclick=()=>{BG.push({id:PERISA[ke].id});beg();pesan(PERISA[ke].nama+' masuk beg')};$('bi').onclick=e=>{const b=e.target.closest('button');if(b){BG.splice(+b.dataset.n,1);beg()}};$('bg').onclick=()=>{beg();$('d2').showModal()};$('by').onclick=()=>$('bn').textContent='Ini laman contoh, jadi bayaran belum disambungkan. Untuk kedai sebenar, FPX dan kad masuk di sini.';$('d2').onclick=e=>{if(e.target==$('d2'))$('d2').close()};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});
tulis();beg();kotak();ukur();Gerak.stabil($('pt'),ukur);requestAnimationFrame(jalan);
