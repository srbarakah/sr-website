/* gerak.js: filem yang dikawal skrol. Video H.264 (dibuat oleh aset/filem.sh) dibuka oleh cip video melalui WebCodecs,
   disimpan sebagai tekstur WebGL, dan dua bingkai berjiran diadun supaya gerakan licin pada skrin 60 atau 120 Hz. */
(()=>{
const boleh='VideoDecoder'in window&&'EncodedVideoChunk'in window;
class Filem{
 constructor(gl,asas,{maks=22,poster,ringan,lepas,sedia=()=>{}}={}){Object.assign(this,{gl,maks,sedia,bt:0,lb:0,guna:'',fd:0,tx:new Map,tunda:new Map,pos:Infinity,n:0,siap:0,arah:1,kosong:[],jum:0,gagal:false});if(poster)this.poster(poster);
  /* filem ringan dahulu (kecil, siap sekejap), filem tajam menyusul di belakang */
  if(ringan&&boleh){const a=new Filem(gl,ringan,{maks:20,sedia:()=>a.gagal||this.sedia()});this.r=a;this.tunggu=a.janji.catch(()=>{this.r=null})}
  this.janji=this.mula(asas,lepas).catch(e=>{console.warn('filem',e);this.gagal=true;throw e})}
 tekstur(){const g=this.gl,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);return t}
 async poster([i,u]){const m=new Image;m.src=u;try{await m.decode();if(this.tx.size)return;const g=this.gl,t=this.tekstur();g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m);this.tx.set(i,t);this.sedia()}catch{}}
 async mula(asas,lepas){if(!boleh)throw Error('tiada WebCodecs');const pj=fetch(asas+'.json').then(r=>r.json());pj.catch(()=>{});if(this.tunggu){await this.tunggu;await lepas}const pb=fetch(asas+'.bin');pb.catch(()=>{});const j=await pj;this.cfg={codec:j.codec,codedWidth:j.w,codedHeight:j.h,optimizeForLatency:true,hardwareAcceleration:'prefer-hardware'};
  if(!(await VideoDecoder.isConfigSupported(this.cfg)).supported){this.cfg.hardwareAcceleration='no-preference';if(!(await VideoDecoder.isConfigSupported(this.cfg)).supported)throw Error('codec')}
  this.gop=j.gop;this.N=j.s.length;this.o=[0];for(const s of j.s)this.o.push(this.o.at(-1)+s);this.d=new Uint8Array(this.o.at(-1));this.buka();
  const q=await pb;if(!q.ok)throw Error(asas+' '+q.status);const r=q.body.getReader();let g=0;for(;;){const{done,value}=await r.read();if(done)break;this.d.set(value,g);g+=value.length;while(this.siap<this.N&&this.o[this.siap+1]<=g)this.siap++;this.sedia();if(!this.r)this.kerja()}}
 buka(){this.dk=new VideoDecoder({output:f=>this.masuk(f),error:e=>{console.warn('nyahkod',e);this.pos=Infinity;this.tunda.clear();if(++this.jum<4)setTimeout(()=>{this.buka();this.kerja()},60);else{this.gagal=true;this.sedia()}}});this.dk.configure(this.cfg)}
 masuk(v){const i=Math.round(v.timestamp/1000),g=this.gl;this.tunda.delete(i);if(this.tx.has(i)||Math.abs(i-this.n)>this.maks||(this.n-i)*this.arah>2){v.close();this.kerja();return}
  let t;if(this.tx.size>=this.maks){let k=-1,j=Math.abs(i-this.n);for(const a of this.tx.keys()){const b=Math.abs(a-this.n)+((a-this.n)*this.arah<0?3:0);if(b>j){j=b;k=a}}if(k<0){v.close();return}t=this.tx.get(k);this.tx.delete(k)}else t=this.tekstur();
  g.bindTexture(g.TEXTURE_2D,t);try{g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,v)}catch(e){v.close();this.gagal=true;this.sedia();return}
  v.close();this.tx.set(i,t);if(Math.abs(i-this.n)<3)this.sedia();this.kerja()}
 /* had: jangan pergi melebihi bahagian yang sudah sampai; had itu sendiri bergerak licin */
 minta(f,arah){const R=this.r,N=R?.N||this.N||1,S=Math.max(this.siap,R?R.siap:0),h=S>=N?N-1:Math.max(0,S-2);if(!this.tahan){this.bt=h;this.tahan=f>h}else if(this.bt<h){this.bt=Math.min(h,this.bt+Math.max(.15,Math.min(3,(Math.min(h,f)-this.bt)*.12)));if(this.bt>=f){this.tahan=false;this.bt=h}this.lagi()}f=Math.min(f,this.bt);
  if(arah)this.arah=arah;this.v=Math.abs(f-(this.fl??f));this.fl=f;this.n=Math.max(0,Math.min(N-1,Math.floor(f)));
  const n=this.n;this.ok=!R||this.siap>=Math.min(N,n+9);if(this.ok)this.kerja();if(R&&!(this.ok&&this.cukup(f))){R.minta(f,arah)}}
 lagi(){queueMicrotask(()=>this.sedia())}
 cukup(f){const a=Math.floor(f);return this.tx.has(a)&&(f-a<.001||this.tx.has(a+1))}
 kerja(){if(!this.dk||this.dk.state!='configured'||this.ok===false)return;const n=this.n,a=this.arah,mau=[n,n+1];for(let i=1;i<=9;i++)mau.push(a>0?n+1+i:n-i);mau.push(a>0?n-1:n+2);
  const m=mau.find(i=>i>=0&&i<this.siap&&!this.tx.has(i)&&!this.tunda.has(i));
  if(m===undefined){if((mau.slice(0,2).some(i=>this.tunda.has(i)))&&this.dk.decodeQueueSize==0&&!this.ft)this.ft=setTimeout(()=>{this.ft=0;if(this.tunda.size&&this.dk.state=='configured'&&this.dk.decodeQueueSize==0){this.pos=Infinity;this.dk.flush().catch(()=>{}).then(()=>{this.tunda.clear();this.kerja()})}},70);return}
  if(this.dk.decodeQueueSize>5&&Math.abs(m-n)>1)return;
  const kunci=m-m%this.gop;let s=m>=this.pos&&m-this.pos<this.gop?this.pos:kunci;
  if(s==kunci&&this.tunda.size>14&&Math.abs(m-n)<2){this.dk.reset();this.dk.configure(this.cfg);this.tunda.clear()}
  const e=a>0?Math.min(m+2,this.siap-1):m;for(let i=s;i<=e;i++){this.tunda.set(i,1);this.dk.decode(new EncodedVideoChunk({type:i%this.gop?'delta':'key',timestamp:i*1000,duration:1000,data:this.d.subarray(this.o[i],this.o[i+1])}))}this.pos=e+1;if(this.dk.decodeQueueSize<4)queueMicrotask(()=>this.kerja())}
 /* pilih filem tajam kalau bingkainya ada, kalau tidak filem ringan; pertukaran dipudarkan */
 dapat(f){f=Math.min(f,this.bt);const R=this.r;if(!R)return this.dua(f);const p=this.cukup(f),a=Math.floor(f);this.lb=p?this.lb+1:0;
  if(p&&(this.guna!='r'||this.lb>3)){if(this.guna=='r'&&R.tx.has(a))this.fd=performance.now();this.guna='t';const k=(performance.now()-this.fd)/220;if(k<1&&this.v<.05&&R.tx.has(a)){this.lagi();return[R.tx.get(a),this.tx.get(a),k]}return this.dua(f)}
  if(R.tx.has(a)||R.tx.has(a+1)){this.guna='r';if(p)this.lagi();return R.dua(f,this.v)}
  const d=m=>{let k=1e9;for(const i of m.keys())k=Math.min(k,Math.abs(i-f));return k};return d(this.tx)<=d(R.tx)?this.dua(f):R.dua(f,this.v)}
 /* dua tekstur berjiran dan nisbah adunan */
 dua(f,v=this.v){const a=Math.floor(f),b=a+1;if(this.tx.has(a)){const t=this.tx.get(a);if(!(this.tx.has(b)&&f>a))return[t,t,0];/* hampir berhenti: kembali kepada satu bingkai yang tajam */const m=f-a,k=Math.min(1,(v||0)/.05);return[t,this.tx.get(b),m*k+(m<.5?0:1)*(1-k)]}if(this.tx.has(b))return[this.tx.get(b),this.tx.get(b),0];let k=null;for(const i of this.tx.keys())if(k===null||Math.abs(i-f)<Math.abs(k-f))k=i;return k===null?null:[this.tx.get(k),this.tx.get(k),0]}
}
/* Layar: lukis satu segi empat filem dengan lapisan warna pilihan yang terbuka dalam bulatan */
class Layar{
 constructor(cv,o={}){const g=this.gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance',...o});if(!g)throw Error('tiada WebGL');this.cv=cv;const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},p=g.createProgram();
  g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;uniform vec4 K;uniform vec2 R;varying vec2 u;varying vec2 q;void main(){vec2 p=vec2(a.x*.5+.5,.5-a.y*.5)*R;q=p;u=(p-K.xy)/K.zw;gl_Position=vec4(a,0.,1.);}'));
  g.attachShader(p,sh(g.FRAGMENT_SHADER,'precision highp float;varying vec2 u,q;uniform sampler2D A,B,C,D;uniform float m,c,d;uniform vec3 O,L;uniform vec2 k;void main(){if(q.x<k.x||u.x<0.||u.x>1.||u.y<0.||u.y>1.){gl_FragColor=vec4(L,1.);return;}vec3 z=mix(texture2D(A,u).rgb,texture2D(B,u).rgb,m);if(c>0.)z=mix(z,texture2D(C,u).rgb,c);if(d>0.)z=mix(z,texture2D(D,u).rgb,d*(1.-smoothstep(O.z-2.,O.z+2.,distance(q,O.xy))));gl_FragColor=vec4(z,1.);}'));
  g.bindAttribLocation(p,0,'a');g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);this.U={};for(const n of['K','R','A','B','C','D','m','c','d','O','L','k'])this.U[n]=g.getUniformLocation(p,n);'ABCD'.split('').forEach((n,i)=>g.uniform1i(this.U[n],i))}
 lukis({w,h,t,kotak,latar=[0,0,0],kiri=0,c,ca=0,d,da=0,O=[0,0,0]}){const g=this.gl,U=this.U;g.viewport(0,0,this.cv.width,this.cv.height);const ik=(i,x)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,x)};ik(3,d||t[0]);ik(2,c||t[0]);ik(1,t[1]);ik(0,t[0]);
  g.uniform2f(U.R,w,h);g.uniform4f(U.K,...kotak);g.uniform1f(U.m,t[2]);g.uniform1f(U.c,c?ca:0);g.uniform1f(U.d,d?da:0);g.uniform3f(U.O,...O);g.uniform3f(U.L,...latar);g.uniform2f(U.k,kiri,0);g.drawArrays(g.TRIANGLES,0,3)}
}
/* tingkap yang tidak berubah saiz apabila bar alamat telefon muncul atau hilang */
const stabil=(el,fn)=>{let w=0,h=0;const s=()=>{const a=innerWidth,b=el.clientHeight;if(a==w&&Math.abs(b-h)<2)return;w=a;h=b;fn()};addEventListener('resize',s);new ResizeObserver(s).observe(el);s()};
/* kalau telefon tak cukup laju (lebih separuh bingkai melepasi 24 ms), panggil fn sekali untuk kurangkan resolusi */
const perlahan=fn=>{let a=[],p=0,y=-1,siap=false;const t=n=>{if(siap)return;if(p&&scrollY!=y&&n-p<200)a.push(n-p);p=n;y=scrollY;if(a.length>=50){a.sort((b,c)=>b-c);if(a[25]>24){siap=true;fn();return}a=[]}requestAnimationFrame(t)};requestAnimationFrame(t)};
window.Gerak={Filem,Layar,boleh,stabil,perlahan};
})();
