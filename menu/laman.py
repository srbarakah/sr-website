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
R('<title>Kad raya digital, SR Creative.ai</title>', '<title>Menu digital, SR Creative.ai</title>')
R('content="Kad rumah terbuka raya digital dengan lagu, peta, RSVP dan ucapan. Dari RM59, kami yang siapkan."', 'content="Menu bergambar dengan QR meja. Pelanggan pesan dari meja, pesanan terus ke WhatsApp kedai. RM199, kami yang siapkan."')
R('<meta property="og:title" content="Kad raya digital">', '<meta property="og:title" content="Menu digital">')
h = h.replace('https://srbarakah.github.io/sr-website/kad-raya/"', 'https://srbarakah.github.io/sr-website/menu/"')
R('<body data-majlis="raya">', '<body data-majlis="menu">')
R('<a href="../kad/">Kad kahwin</a>', '<a href="#guna">Cara guna</a>')
R('</head>', '<style>.gn{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.gn>div{padding:22px;border-radius:20px;background:#fff;box-shadow:0 1px 0 #0001}.gn b{display:block;font-size:18px;margin-bottom:6px}@media(max-width:760px){.gn{grid-template-columns:1fr}}</style></head>')
S('atas', '''<section id="atas"><div class="in"><div><h1>Pelanggan pesan dari meja, dapur terus tahu</h1><p>Menu bergambar dengan QR di setiap meja. Pelanggan pilih, tekan hantar, dan pesanan sampai ke WhatsApp kedai dengan nombor meja.</p><div class="t2"><a class="btn l" href="#rekaan">Tengok contoh</a><a class="btn g" href="#harga">Lihat harga</a></div><div class="pl" id="pl" role="group" aria-label="Cuba contoh dalam telefon"></div></div><div class="tfn" id="tf"><a href="warung/?meja=5" aria-label="Buka contoh menu Warung Mak Jah"><img src="../g/menu/warung-a.webp" width="624" height="1152" alt="Menu digital warung dengan kategori nasi dan lauk"></a></div></div></section>''')
R('<h2>Setiap rekaan dibuka dengan cara sendiri</h2>', '<h2>Setiap kedai, rupa sendiri</h2>')
h = re.sub(r'<p class="ket">Lancar bunga api.*?</p>', '<p class="ket">Warung, restoran tema dan kafe. Pilih yang paling dekat, kami tukar warna, menu dan harga ikut kedai anda.</p>', h, 1)
S('pengantin', '''<section id="guna" class="ruang terang"><div class="in"><div class="kepala2"><h2>Macam mana ia berjalan</h2><p class="ket">Tak perlu mesin, tak perlu aplikasi. Telefon pelanggan dan WhatsApp kedai dah cukup.</p></div><div class="gn"><div><b>Imbas QR di meja</b><p>Setiap meja ada QR sendiri, jadi menu tahu pelanggan duduk di meja mana.</p></div><div><b>Pilih dan hantar</b><p>Pelanggan pilih makanan, tulis nota seperti kurang pedas, dan tekan hantar.</p></div><div><b>Dapur terima di WhatsApp</b><p>Pesanan sampai dengan nombor meja, senarai dan jumlah harga. Tak salah dengar lagi.</p></div></div></div></section>''')
R('<h2>Bayar sekali untuk satu majlis</h2>', '<h2>Bayar sekali, guna terus</h2>')
h = re.sub(r'(<p[^>]*>)Kad kekal dibuka sehingga tiga bulan selepas rumah terbuka\.</p>', r'\1Menu kekal dibuka selagi kedai anda guna. Tiada yuran bulanan.</p>', h)
S('soalan', '''<section id="soalan" class="ruang terang"><div class="in dua"><h2>Sebelum menempah</h2><div>
<details name="s"><summary>Apa yang perlu saya hantar?</summary><p>Senarai menu dengan harga, gambar makanan kalau ada, logo, nombor WhatsApp kedai dan berapa meja. Kalau tiada gambar, menu boleh siap dulu tanpa gambar.</p></details>
<details name="s"><summary>Pelanggan perlu pasang aplikasi?</summary><p>Tak perlu. Imbas QR, menu terus terbuka dalam pelayar telefon.</p></details>
<details name="s"><summary>Pesanan masuk ke mana?</summary><p>Ke WhatsApp kedai, dengan nombor meja, senarai makanan, nota dan jumlah harga. Pelanggan hantar dari telefon mereka sendiri.</p></details>
<details name="s"><summary>Boleh tukar harga lepas siap?</summary><p>Boleh. Hantar senarai baru di WhatsApp, kami tukar. Percuma 3 kali setahun. QR di meja tak perlu dicetak semula.</p></details>
<details name="s"><summary>Ada bayaran dalam talian?</summary><p>Belum. Pelanggan bayar di kaunter macam biasa.</p></details></div></div></section>''')
S('tempah', '''<section id="tempah" class="ruang"><div class="in dua"><div><h2>Kedai apa?</h2><p class="ket">Beritahu nama kedai. Selebihnya kami tanya di WhatsApp.</p></div><form id="fm" class="terang"><label>Nama anda<input type="text" id="na" autocomplete="name" maxlength="80" required></label><label>Nombor telefon<input type="tel" id="te" autocomplete="tel" required></label><label>Nama kedai<input type="text" id="pg" maxlength="80" placeholder="Warung Mak Jah" required></label><label>Bila perlu siap<input type="date" id="tj" required></label><label>Pakej<select id="pj"></select></label><label>Rupa paling dekat<select id="rk"></select></label><a class="btn f" id="ht" target="_blank" rel="noopener">Hantar di WhatsApp</a><p class="f" id="st" role="status" hidden></p></form></div></section>''')
h = h.replace('<span>Nama keluarga dalam kad contoh ialah rekaan.</span>', '<span>Nama, nombor dan alamat dalam contoh ialah rekaan.</span>')
h = h.replace('<span>Gambar dilukis khas untuk setiap rekaan.</span>', '<span>Gambar dijana khas untuk setiap contoh.</span>')
h = h.replace('Servis lain: <a href="../kad/">Kad kahwin</a>, <a href="../website/">Website perniagaan</a>', 'Servis lain: <a href="../kad/">Kad kahwin</a>, <a href="../kad-raya/">Kad raya</a>, <a href="../website/">Website perniagaan</a>')
REK = [dict(r='warung', nama='Warung', cara='Hijau daun pisang. Senarai dengan gambar bulat, sesuai untuk nasi campur dan masakan kampung.', jenis='Menu', majlis='menu'),
       dict(r='ramen', nama='Restoran tema', cara='Hitam dan merah. Gambar besar dan pilihan tahap pedas pada setiap mangkuk.', jenis='Menu', majlis='menu'),
       dict(r='kafe', nama='Kafe', cara='Pastel dua lajur, kotak carian dan tanda habis. Pilihan kurang manis atau susu oat.', jenis='Menu', majlis='menu')]
h, n = re.subn(r'<script src="../kad/senarai.js\?v=\d+"></script>', '<script>const REKAAN=' + json.dumps(REK, ensure_ascii=False) + '</script>', h)
assert n == 1
h = h.replace('>Tempah kad<', '>Tempah menu<')
open('menu/index.html', 'w').write(h)
print('siap')
