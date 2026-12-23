# Bina kad-bisnes/index.html daripada halaman kad raya (enjin kad.js sama, mod "bisnes").
import re, json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)) + '/..')
h = open('kad-raya/index.html').read()
def R(a, b, n=1):
    global h
    assert h.count(a) >= 1, a
    h = h.replace(a, b, n)
def S(sid, baru):
    global h
    m = re.search(r'<section id="%s".*?</section>' % sid, h, re.S)
    h = h.replace(m.group(0), baru)
R('<title>Kad raya digital, SR Creative.ai</title>', '<title>Kad bisnes digital, SR Creative.ai</title>')
R('content="Kad rumah terbuka raya digital dengan lagu, peta, RSVP dan ucapan. Dari RM59, kami yang siapkan."', 'content="Satu link untuk bisnes anda: WhatsApp, telefon, Waze, menu dan QR. Dari RM49, kami yang siapkan."')
R('<meta property="og:title" content="Kad raya digital">', '<meta property="og:title" content="Kad bisnes digital">')
h = h.replace('https://srbarakah.github.io/sr-website/kad-raya/"', 'https://srbarakah.github.io/sr-website/kad-bisnes/"')
R('<body data-majlis="raya">', '<body data-majlis="bisnes">')
R('<a href="../kad/">Kad kahwin</a>', '<a href="#guna">Cara guna</a>')
R('</head>', '<style>.gn{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.gn>div{padding:22px;border-radius:20px;background:#fff;box-shadow:0 1px 0 #0001}.gn b{display:block;font-size:18px;margin-bottom:6px}@media(max-width:760px){.gn{grid-template-columns:1fr}}</style></head>')
S('atas', '''<section id="atas"><div class="in"><div><h1>Satu link, pelanggan terus jumpa anda</h1><p>Kad bisnes digital dengan WhatsApp, telefon, Waze, menu dan QR. Letak di bio, status WhatsApp dan kaunter kedai.</p><div class="t2"><a class="btn l" href="#rekaan">Tengok contoh</a><a class="btn g" href="#harga">Lihat harga</a></div><div class="pl" id="pl" role="group" aria-label="Cuba contoh dalam telefon"></div></div><div class="tfn" id="tf"><a href="kek/" aria-label="Buka contoh kad bisnes Kek Mak Ngah"><img src="../g/bisnes/kek-a.webp" width="624" height="1152" alt="Kad bisnes kedai kek dengan butang WhatsApp untuk tempah"></a></div></div></section>''')
R('<h2>Setiap rekaan dibuka dengan cara sendiri</h2>', '<h2>Setiap bisnes, rupa sendiri</h2>')
h = re.sub(r'<p class="ket">Lancar bunga api.*?</p>', '<p class="ket">Sepuluh contoh, dari kedai kopi sampai jurulatih. Pilih yang paling dekat, kami tukar warna dan isi ikut bisnes anda.</p>', h, 1)
S('pengantin', '''<section id="guna" class="ruang terang"><div class="in"><div class="kepala2"><h2>Satu link, letak di mana-mana</h2><p class="ket">Bila maklumat berubah, kami tukar pada kad. Link dan QR kekal sama, jadi tak perlu cetak semula.</p></div><div class="gn"><div><b>Bio Instagram dan TikTok</b><p>Pelanggan tekan sekali, terus nampak menu dan butang WhatsApp.</p></div><div><b>QR di kaunter dan pelekat</b><p>Pelanggan imbas, dan nombor anda terus masuk ke telefon mereka.</p></div><div><b>Status dan group WhatsApp</b><p>Hantar satu link, bukan lima keping gambar menu.</p></div></div></div></section>''')
R('<h2>Bayar sekali untuk satu majlis</h2>', '<h2>Bayar sekali, tiada yuran tahunan</h2>')
h = re.sub(r'(<p[^>]*>)Kad kekal dibuka sehingga tiga bulan selepas rumah terbuka\.</p>', r'\1Kad kekal dibuka selagi bisnes anda guna. Tiada yuran bulanan atau tahunan.</p>', h)
S('soalan', '''<section id="soalan" class="ruang terang"><div class="in dua"><h2>Sebelum menempah</h2><div>
<details name="s"><summary>Apa yang perlu saya hantar?</summary><p>Nama bisnes, nombor WhatsApp, alamat, waktu buka, akaun media sosial dan logo kalau ada. Untuk Kad Bisnes Plus, hantar sekali menu atau senarai harga dan gambar.</p></details>
<details name="s"><summary>Boleh tukar maklumat lepas siap?</summary><p>Boleh. Link dan QR kekal sama, jadi pelanggan terus nampak yang baru. Kad Bisnes dapat 2 kali tukar setahun. Kad Bisnes Plus boleh tukar bila-bila sepanjang setahun.</p></details>
<details name="s"><summary>Pelanggan perlu pasang aplikasi?</summary><p>Tak perlu. Kad dibuka terus dalam pelayar telefon.</p></details>
<details name="s"><summary>Apa beza dengan website?</summary><p>Kad bisnes ialah satu halaman supaya orang boleh hubungi anda dengan cepat. Kalau nak pelanggan tempah sendiri, bayar dalam talian atau ada banyak halaman, tengok <a href="../website/">website perniagaan</a>.</p></details>
<details name="s"><summary>Boleh guna domain sendiri?</summary><p>Boleh, kalau anda dah ada domain. Kami bantu sambungkan.</p></details></div></div></section>''')
S('tempah', '''<section id="tempah" class="ruang"><div class="in dua"><div><h2>Bisnes apa?</h2><p class="ket">Beritahu nama bisnes dan pakej. Selebihnya kami tanya di WhatsApp.</p></div><form id="fm" class="terang"><label>Nama anda<input type="text" id="na" autocomplete="name" maxlength="80" required></label><label>Nombor telefon<input type="tel" id="te" autocomplete="tel" required></label><label>Nama bisnes<input type="text" id="pg" maxlength="80" placeholder="Kedai Kek Mak Ngah" required></label><label>Bila perlu siap<input type="date" id="tj" required></label><label>Pakej<select id="pj"></select></label><label>Rupa paling dekat<select id="rk"></select></label><a class="btn f" id="ht" target="_blank" rel="noopener">Hantar di WhatsApp</a><p class="f" id="st" role="status" hidden></p></form></div></section>''')
h = h.replace('<span>Nama keluarga dalam kad contoh ialah rekaan.</span>', '<span>Nama, nombor dan alamat dalam contoh ialah rekaan.</span>')
h = h.replace('<span>Gambar dilukis khas untuk setiap rekaan.</span>', '<span>Gambar dijana khas untuk setiap contoh.</span>')
h = h.replace('Servis lain: <a href="../kad/">Kad kahwin</a>, <a href="../website/">Website perniagaan</a>', 'Servis lain: <a href="../kad/">Kad kahwin</a>, <a href="../kad-raya/">Kad raya</a>, <a href="../website/">Website perniagaan</a>')
REK = [dict(r='kek', nama='Kedai Kek', cara='Krim dan merah jambu. WhatsApp untuk tempah, menu dengan harga dan waktu ambil.', jenis='Makanan', majlis='bisnes'),
       dict(r='hartanah', nama='Ejen Hartanah', cara='Biru malam dan emas. Simpan kenalan, senarai rumah dijual dan kawasan.', jenis='Profesional', majlis='bisnes'),
       dict(r='bengkel', nama='Bengkel Motor', cara='Hitam dan kuning. Harga servis, status buka sekarang dan butang telefon yang sentiasa ada.', jenis='Servis', majlis='bisnes'),
       dict(r='kopi', nama='Kopitiam', cara='Hijau botol dan papan kapur. Menu harian, menu istimewa dan pesan bungkus.', jenis='Makanan', majlis='bisnes'),
       dict(r='bunga', nama='Kedai Bunga', cara='Putih dan hijau daun. Katalog jambak dan kira detik untuk hantar hari sama.', jenis='Kedai', majlis='bisnes'),
       dict(r='tudung', nama='Butik Tudung', cara='Linen dan mocha. Katalog warna, setiap satu ada butang tempah sendiri.', jenis='Kedai', majlis='bisnes'),
       dict(r='andam', nama='Mak Andam', cara='Blush dan emas. Tiga pakej dalam tab, galeri solekan dan pelamin.', jenis='Servis', majlis='bisnes'),
       dict(r='gambar', nama='Jurugambar', cara='Hitam putih ala majalah. Portfolio besar dulu, kemudian pakej dan semak tarikh.', jenis='Profesional', majlis='bisnes'),
       dict(r='paip', nama='Kontraktor Paip', cara='Biru kerja. Pelanggan tanda kerja yang perlu dan hantar minta sebut harga.', jenis='Servis', majlis='bisnes'),
       dict(r='jurulatih', nama='Jurulatih Peribadi', cara='Hitam dan hijau neon. Harga sesi dan jadual slot yang masih kosong.', jenis='Profesional', majlis='bisnes')]
h, n = re.subn(r'<script src="../kad/senarai.js\?v=\d+"></script>', '<script>const REKAAN=' + json.dumps(REK, ensure_ascii=False) + '</script>', h)
assert n == 1
open('kad-bisnes/index.html', 'w').write(h)
print('siap')
