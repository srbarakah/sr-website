# Tujuh contoh kad bisnes tambahan. Diimport oleh bina.py.
# Gambar setiap contoh: a.webp b.webp c.webp d.webp (dari grid 2x2: kiri atas, kanan atas, kiri bawah, kanan bawah).
import urllib.parse as U
from bina import e, ik, wa, waze, sosial, kaki, kepala, V, NO_WA

def wat(k, t):
    return f'https://wa.me/{NO_WA}?text=' + U.quote(f'Salam SR Creative.ai, saya cuba butang pada contoh kad bisnes {k["nama"]}: {t}')
J = lambda: f'<script src="../kb.js?v={V}"></script>'

# ---------- Kopitiam: papan kapur ----------
def kopi(k):
    m = ''.join(f'<li><span>{e(a)}</span><i></i><b>{e(b)}</b></li>' for a, b in k['menu'])
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><img src="d.webp" alt="Dalam kedai kopi lama dengan meja marmar" width="1000" height="1000" fetchpriority="high"><div class="pp"><p class="th">Sejak 1987</p><h1>{e(k["nama"])}</h1><p class="st" id="status"></p></div></header>
<section class="hi mk"><img src="a.webp" alt="Kopi O panas dalam gelas" loading="lazy"><div><p class="lb">Hari ini</p><b>Kopi O kaw dan roti bakar</b><span>RM5.50 sebelum 10 pagi</span></div></section>
<section class="pk mk"><h2>Menu</h2><ul>{m}</ul></section>
<section class="ak"><a class="b1" href="{wat(k, "nak bungkus")}" target="_blank" rel="noopener">{ik("wa")}Pesan bungkus</a><a class="b2" href="{waze(k)}" target="_blank" rel="noopener">{ik("peta")}Waze</a><a class="b2" href="tel:{k["tel"]}">{ik("tel")}Telefon</a></section>
<section class="gl mk"><div class="gg"><img src="b.webp" alt="Roti bakar kaya dan telur separuh masak" loading="lazy"><img src="c.webp" alt="Nasi lemak bungkus daun pisang" loading="lazy"></div><p>{e(k["alamat"])}</p><p>Setiap hari, 6.30 pagi hingga 2 petang.</p><div class="sos">{sosial(k)}<button class="so" id="simpan" type="button" aria-label="Simpan kenalan">{ik("simpan")}</button></div></section>
{kaki(k)}</main>{J()}</body></html>'''

# ---------- Jurugambar: editorial hitam putih ----------
def gambar(k):
    pk = ''.join(f'<li><div><b>{e(a)}</b><span>{e(b)}</span></div><em>{e(c)}</em></li>' for a, b, c in k['pakej'])
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><p class="nm">{e(k["nama"])}</p><h1>Kahwin, tunang dan keluarga.<br>Cerita sebenar, bukan pose.</h1></header>
<section class="pf"><img class="t" src="a.webp" alt="Pengantin berjalan dalam cahaya tingkap" fetchpriority="high"><img src="b.webp" alt="Pasangan di pantai waktu senja" loading="lazy"><img src="c.webp" alt="Tangan dengan cincin dan inai" loading="lazy"><img class="l" src="d.webp" alt="Gambar keluarga di taman" loading="lazy"></section>
<section class="ak"><a class="b1" href="{wat(k, "nak semak tarikh kosong")}" target="_blank" rel="noopener">Semak tarikh kosong</a><button class="b2" id="simpan" type="button">{ik("simpan")}Simpan kenalan</button></section>
<section class="pkj mk"><h2>Pakej</h2><ul>{pk}</ul><p class="nt">Semua pakej termasuk gambar disunting dan galeri dalam talian untuk dikongsi dengan keluarga.</p></section>
<section class="kw mk"><p>Berpangkalan di {e(k["alamat"])}. Sanggup ke seluruh Semenanjung.</p><div class="sos">{sosial(k)}</div></section>
{kaki(k)}</main>{J()}</body></html>'''

# ---------- Butik tudung: katalog ----------
def tudung(k):
    p = ''.join(f'<article class="pr mk"><img src="{f}" alt="Tudung bawal warna {e(w)}" loading="lazy"><div><b>{e(w)}</b><span>Chiffon bawal, 45 inci</span><em>RM35</em><a href="{wat(k, "nak tempah tudung warna " + w)}" target="_blank" rel="noopener">{ik("wa")}Tempah warna ini</a></div></article>' for w, f in k['warna'])
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><p class="th">Butik tudung</p><h1>{e(k["nama"])}</h1><p class="ay">{e(k["ayat"])}</p><div class="cp"><span>Pos seluruh Malaysia</span><span>COD Lembah Klang</span><span>Tukar warna dalam 7 hari</span></div></header>
<section class="kt"><div class="tj"><h2>Koleksi Syawal</h2><p>4 warna</p></div><div class="gr">{p}</div></section>
<section class="ak mk"><a class="b1" href="{wa(k)}" target="_blank" rel="noopener">{ik("wa")}Tanya stok</a><a class="b2" href="#" data-contoh="Dalam kad sebenar, ini buka kedai Shopee atau TikTok Shop anda.">Kedai dalam talian</a><div class="sos">{sosial(k)}<button class="so" id="simpan" type="button" aria-label="Simpan kenalan">{ik("simpan")}</button></div></section>
{kaki(k)}</main>{J()}</body></html>'''

# ---------- Kontraktor paip dan elektrik: minta sebut harga ----------
def paip(k):
    kj = ''.join(f'<label><input type="checkbox" name="kj" value="{e(x)}"><span>{e(x)}</span></label>' for x in k['kerja'])
    kw = ''.join(f'<option>{e(x)}</option>' for x in k['kawasan'])
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><img src="a.webp" alt="Tukang paip membaiki paip bawah sinki" width="1000" height="1000" fetchpriority="high"><div class="tx"><p class="bd">Kecemasan 24 jam</p><h1>{e(k["nama"])}</h1><p>{e(k["ayat"])}</p></div></header>
<section class="ak"><a class="b1" href="tel:{k["tel"]}">{ik("tel")}Telefon sekarang</a><button class="b2" id="simpan" type="button">{ik("simpan")}Simpan nombor</button></section>
<section class="sh mk"><h2>Minta sebut harga</h2><p class="nt">Tandakan kerja yang perlu, kami balas harga anggaran di WhatsApp.</p><form id="sh"><fieldset><legend>Kerja</legend><div class="ch">{kj}</div></fieldset><label class="kw">Kawasan<select id="kw">{kw}</select></label><a class="b1" id="hsh" target="_blank" rel="noopener">{ik("wa")}Hantar ke WhatsApp</a></form></section>
<section class="ky mk"><ul><li><b>Datang dalam 1 jam</b><span>untuk kecemasan sekitar Kajang dan Bangi</span></li><li><b>Harga dulu</b><span>sebelum kerja dimulakan</span></li><li><b>Jaminan 3 bulan</b><span>untuk kerja yang sama</span></li></ul></section>
<section class="gl mk"><div class="gg"><img src="b.webp" alt="Juruelektrik di papan suis" loading="lazy"><img src="c.webp" alt="Bilik air siap diubah suai" loading="lazy"></div></section>
{kaki(k)}</main>{J()}
<script>{{const f=document.getElementById('sh'),a=document.getElementById('hsh'),k=document.getElementById('kw');const p=()=>{{const j=[...f.querySelectorAll('input:checked')].map(x=>x.value);a.href='https://wa.me/{NO_WA}?text='+encodeURIComponent('Salam SR Creative.ai, saya cuba borang sebut harga pada contoh kad bisnes {k["nama"]}.\\nKerja: '+(j.join(', ')||'belum pilih')+'\\nKawasan: '+k.value)}};f.addEventListener('change',p);p()}}</script></body></html>'''

# ---------- Mak andam: tab pakej ----------
def andam(k):
    tb = ''.join(f'<button role="tab" aria-selected="{"true" if i == 0 else "false"}" data-i="{i}">{e(p[0])}</button>' for i, p in enumerate(k['pakej']))
    pn = ''.join(f'<div class="pn" role="tabpanel"{"" if i == 0 else " hidden"}><p class="rm">{e(p[1])}</p><ul>{"".join(f"<li>{e(x)}</li>" for x in p[2])}</ul><a class="b1" href="{wat(k, "nak tanya pakej " + p[0])}" target="_blank" rel="noopener">Tanya tarikh untuk pakej {e(p[0])}</a></div>' for i, p in enumerate(k['pakej']))
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><img src="a.webp" alt="Pengantin dengan solekan lembut dan veil renda" width="1000" height="1000" fetchpriority="high"><div class="tx"><p class="sk">Mak andam</p><h1>{e(k["nama"])}</h1><p>{e(k["ayat"])}</p></div></header>
<section class="tb mk"><h2>Pakej</h2><div class="tl" role="tablist">{tb}</div>{pn}</section>
<section class="gl mk"><div class="gg"><img src="d.webp" alt="Mak andam menyiapkan tudung pengantin" loading="lazy"><img src="c.webp" alt="Pelamin dihias bunga" loading="lazy"><img src="b.webp" alt="Berus solek dan aksesori emas" loading="lazy"></div></section>
<section class="ak mk"><a class="b2" href="{wa(k)}" target="_blank" rel="noopener">{ik("wa")}WhatsApp</a><a class="b2" href="tel:{k["tel"]}">{ik("tel")}Telefon</a><button class="b2" id="simpan" type="button">{ik("simpan")}Simpan</button><div class="sos">{sosial(k)}</div></section>
{kaki(k)}</main>{J()}
<script>{{const t=document.querySelector('[role=tablist]'),b=[...t.children],p=[...document.querySelectorAll('.pn')];t.addEventListener('click',x=>{{const c=x.target.closest('button');if(!c)return;b.forEach((y,i)=>{{y.setAttribute('aria-selected',y===c);p[i].hidden=y!==c}})}})}}</script></body></html>'''

# ---------- Jurulatih peribadi: jadual dan harga sesi ----------
def jurulatih(k):
    hg = ''.join(f'<li><b>{e(a)}</b><span>{e(b)}</span><em>{e(c)}</em></li>' for a, b, c in k['sesi'])
    sel = lambda x: '<td class="pn">Penuh</td>' if x == 'Penuh' else ('<td class="ks">Kosong</td>' if not x else '<td>Tutup</td>')
    jd = ''.join(f'<tr><th>{e(h)}</th>{"".join(sel(x) for x in r)}</tr>' for h, r in k['jadual'])
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><img src="a.webp" alt="Jurulatih membimbing klien angkat dumbel" width="1000" height="1000" fetchpriority="high"><div class="tx"><p class="nm">{e(k["nama"])}</p><h1>Kuat dulu.<br>Kurus kemudian.</h1></div></header>
<section class="ak"><a class="b1" href="{wat(k, "nak sesi percubaan percuma")}" target="_blank" rel="noopener">Sesi pertama percuma</a><a class="b2" href="tel:{k["tel"]}">{ik("tel")}</a><button class="b2" id="simpan" type="button" aria-label="Simpan kenalan">{ik("simpan")}</button></section>
<section class="hg mk"><h2>Harga</h2><ul>{hg}</ul></section>
<section class="jd mk"><h2>Slot minggu ini</h2><div class="sk"><table><thead><tr><th></th><th>Isn</th><th>Sel</th><th>Rab</th><th>Kha</th><th>Jum</th><th>Sab</th></tr></thead><tbody>{jd}</tbody></table></div><p class="nt">Slot kosong boleh ditempah di WhatsApp.</p></section>
<section class="gl mk"><div class="gg"><img src="c.webp" alt="Kumpulan larian pagi di taman" loading="lazy"><img src="d.webp" alt="Kotak makanan sihat" loading="lazy"></div><div class="sos">{sosial(k)}</div></section>
{kaki(k)}</main>{J()}</body></html>'''

# ---------- Kedai bunga: katalog dan kira detik hantar hari sama ----------
def bunga(k):
    p = ''.join(f'<article class="pr mk"><img src="{f}" alt="{e(n)}" loading="lazy"><b>{e(n)}</b><em>{e(h)}</em><a href="{wat(k, "nak tempah " + n)}" target="_blank" rel="noopener">Tempah</a></article>' for n, h, f in k['katalog'])
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><p class="th">Florist, Petaling Jaya</p><h1>{e(k["nama"])}</h1><p class="ay">{e(k["ayat"])}</p><div class="kd2"><p>Hantar hari ini, tempah dalam</p><b id="kira">tunggu sekejap</b></div></header>
<section class="kt"><div class="gr">{p}</div></section>
<section class="ak mk"><a class="b1" href="{wa(k)}" target="_blank" rel="noopener">{ik("wa")}Tanya bunga lain</a><a class="b2" href="{waze(k)}" target="_blank" rel="noopener">{ik("peta")}Datang ke kedai</a><div class="sos">{sosial(k)}<button class="so" id="simpan" type="button" aria-label="Simpan kenalan">{ik("simpan")}</button></div></section>
<section class="gl mk"><img src="d.webp" alt="Sudut kedai bunga dengan baldi bunga segar" loading="lazy"><p>{e(k["alamat"])}</p></section>
{kaki(k)}</main>{J()}
<script>{{const b=document.getElementById('kira'),f=()=>{{const n=new Date(new Date().toLocaleString('en-US',{{timeZone:'Asia/Kuala_Lumpur'}})),t=new Date(n);t.setHours(14,0,0,0);let s=(t-n)/1000;if(s<=0){{b.textContent='Esok pagi. Tempahan selepas 2 petang dihantar esok.';b.className='lps';return}}const h=Math.floor(s/3600),m=Math.floor(s%3600/60),d=Math.floor(s%60);b.textContent=`${{h}} jam ${{m}} minit ${{d}} saat`}};f();setInterval(f,1000)}}</script></body></html>'''

KAD2 = [
 dict(slug='kopi', bina=kopi, tema='#0f3d2e', nama='Kopitiam Hj Salleh', org='Kopitiam Hj Salleh', tel='0115550544', ayat='Kopi O kaw, roti bakar dan nasi lemak sejak 1987.', alamat='No. 3, Jalan Pasar Lama, 30000 Ipoh, Perak', peta='Jalan Pasar Lama, Ipoh', sosial=['fb', 'ig'],
      jam={i: (6.5, 14) for i in range(7)}, menu=[('Kopi O kaw', 'RM2.20'), ('Teh tarik', 'RM2.50'), ('Roti bakar kaya', 'RM3.50'), ('Telur separuh masak', 'RM2.80'), ('Nasi lemak bungkus', 'RM3.50'), ('Mi goreng mamak', 'RM6.50')]),
 dict(slug='gambar', bina=gambar, tema='#111111', nama='Ruang Lensa', org='Ruang Lensa', tel='0115550655', ayat='Jurugambar kahwin, tunang dan keluarga di Lembah Klang.', alamat='Bangsar, Kuala Lumpur', peta='Bangsar, Kuala Lumpur', sosial=['ig', 'tt'],
      pakej=[('Nikah', '4 jam, 1 jurugambar, 300 gambar', 'RM1,200'), ('Nikah dan sanding', '2 hari, 2 jurugambar, 800 gambar', 'RM2,800'), ('Keluarga', '1 jam di taman, 60 gambar', 'RM450')]),
 dict(slug='tudung', bina=tudung, tema='#f2ebe1', nama='Teduh Tudung', org='Teduh Tudung', tel='0115550766', ayat='Bawal chiffon yang tak lari bentuk. Ditekap tangan, sekali gosok cukup.', alamat='Taman Melawati, Kuala Lumpur', peta='Taman Melawati, Kuala Lumpur', sosial=['tt', 'ig', 'fb'],
      warna=[('Dusty rose', 'a.webp'), ('Mocha', 'b.webp'), ('Sage', 'c.webp'), ('Navy', 'd.webp')]),
 dict(slug='paip', bina=paip, tema='#0b4f9c', nama='Pakar Paip Kajang', org='Pakar Paip Kajang', tel='0115550877', ayat='Paip bocor, sinki tersumbat, suis terpelantik. Kami datang hari ini juga.', alamat='Kajang, Selangor', peta='Kajang, Selangor', sosial=['fb'],
      kerja=['Paip bocor', 'Sinki tersumbat', 'Tandas tersumbat', 'Pemanas air', 'Suis terpelantik', 'Tambah soket', 'Pasang kipas', 'Ubah suai bilik air'],
      kawasan=['Kajang', 'Bangi', 'Semenyih', 'Cheras', 'Putrajaya']),
 dict(slug='andam', bina=andam, tema='#f8e9ea', nama='Seri Andaman Kak Ros', org='Seri Andaman Kak Ros', tel='0115550988', ayat='Solekan lembut yang tahan dari akad sampai sanding.', alamat='Seremban, Negeri Sembilan', peta='Seremban, Negeri Sembilan', sosial=['ig', 'tt', 'fb'],
      pakej=[('Akad', 'RM850', ['Solekan dan gubahan tudung pengantin perempuan', 'Solekan ringan pengantin lelaki', 'Bulu mata dan aksesori disediakan', 'Ujian solekan 2 minggu sebelum']), ('Sanding', 'RM1,200', ['Solekan dan gubahan tudung bertema', 'Tukar solekan untuk sesi petang', 'Mahkota dan veil dipinjamkan', 'Andaman ikut sampai habis majlis']), ('Akad dan sanding', 'RM1,800', ['Semua dalam pakej Akad dan Sanding', 'Dua hari berturut-turut', 'Solekan ibu pengantin, 1 orang', 'Pengangkutan dalam Negeri Sembilan'])]),
 dict(slug='jurulatih', bina=jurulatih, tema='#0c0f0a', nama='Coach Amir', org='Coach Amir', jawatan='Jurulatih peribadi', tel='0115551099', ayat='Latihan kekuatan untuk orang sibuk, 3 kali seminggu.', alamat='Cyberjaya, Selangor', peta='Cyberjaya', sosial=['ig', 'tt'],
      sesi=[('Sesi percubaan', '45 minit, nilai tahap kekuatan', 'Percuma'), ('8 sesi', 'sebulan, 2 kali seminggu', 'RM480'), ('12 sesi', 'sebulan, 3 kali seminggu', 'RM650'), ('Kumpulan kecil', '4 orang, harga seorang', 'RM40')],
      jadual=[('7 pagi', ['Penuh', '', 'Penuh', '', 'Penuh', '']), ('6 petang', ['', 'Penuh', '', 'Penuh', '', 'Penuh']), ('8 malam', ['Penuh', 'Penuh', '', 'Penuh', '', '—'])]),
 dict(slug='bunga', bina=bunga, tema='#f7f8f4', nama='Bunga Kasih', org='Bunga Kasih', tel='0115551100', ayat='Jambak bunga segar, gubah hari yang sama. Hantar sekitar PJ dan KL.', alamat='No. 18, Jalan SS 2/24, 47300 Petaling Jaya', peta='SS2, Petaling Jaya', sosial=['ig', 'fb'],
      katalog=[('Jambak ros merah jambu', 'RM89', 'a.webp'), ('Jambak bunga matahari', 'RM75', 'b.webp'), ('Kotak ros putih', 'RM129', 'c.webp')]),
]
