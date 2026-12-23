# Bina contoh kad bisnes digital. python3 bina.py
# Setiap contoh ada rupa sendiri (gaya), tapi ciri sama: WhatsApp, telefon, Waze, simpan kenalan, kongsi, QR.
import json, html, io, os, urllib.parse as U
import qrcode, qrcode.image.svg

ASAS = 'https://srbarakah.github.io/sr-website/kad-bisnes/'
NO_WA = '601156263643'
V = 1
e = html.escape

IKON = {
 'wa': '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2Z"/>',
 'tel': '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/>',
 'peta': '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/>',
 'emel': '<path d="M3 5h18v14H3V5Zm2 2v.5l7 4.5 7-4.5V7H5Zm14 2.8-7 4.5-7-4.5V17h14V9.8Z"/>',
 'ig': '<path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5.2-3.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/>',
 'tt': '<path d="M16.5 2c.3 2.3 1.7 3.9 4 4v3.2a7.6 7.6 0 0 1-4-1.2v6.6A6.4 6.4 0 1 1 10 8.3v3.3a3.2 3.2 0 1 0 3.2 3.2V2h3.3Z"/>',
 'fb': '<path d="M14 22v-8h2.7l.4-3.2H14V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H8V14h2.7v8H14Z"/>',
 'simpan': '<path d="M15 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6Zm9 4c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4Z"/>',
 'kongsi': '<path d="M18 16a3 3 0 0 0-2.4 1.2l-6.7-3.4a3 3 0 0 0 0-1.6l6.7-3.4A3 3 0 1 0 15 7c0 .3 0 .5.1.8L8.4 11.2a3 3 0 1 0 0 3.6l6.7 3.4-.1.8a3 3 0 1 0 3-3Z"/>',
}
ik = lambda n, c='': f'<svg class="ik {c}" viewBox="0 0 24 24" aria-hidden="true">{IKON[n]}</svg>'

def qr(url):
    q = qrcode.QRCode(border=1, error_correction=qrcode.constants.ERROR_CORRECT_M)
    q.add_data(url); q.make(fit=True)
    b = io.BytesIO(); q.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(b)
    s = b.getvalue().decode()
    return s[s.index('<svg'):].replace('<svg ', '<svg role="img" aria-label="Kod QR kad ini" ', 1)

def wa(k):
    t = f'Salam SR Creative.ai, saya tekan butang WhatsApp pada contoh kad bisnes {k["nama"]}.'
    return f'https://wa.me/{NO_WA}?text=' + U.quote(t)

def waze(k): return 'https://waze.com/ul?navigate=yes&q=' + U.quote(k['peta'])

def sosial(k):
    nm = {'ig': 'Instagram', 'tt': 'TikTok', 'fb': 'Facebook'}
    return ''.join(f'<a href="#" class="so" data-contoh="Dalam kad sebenar, ini buka {nm[s]} anda." aria-label="{nm[s]}">{ik(s)}</a>' for s in k['sosial'])

def kaki(k):
    return f'''<footer class="kk mk"><div class="qr">{qr(ASAS + k["slug"] + "/")}</div><p>Imbas untuk buka kad ini, atau cetak QR pada kaunter dan pelekat.</p><button class="bk" id="kongsi" type="button">{ik("kongsi")}Kongsi kad ini</button><p class="sr">Contoh kad bisnes oleh <a href="../">SR Creative.ai</a>. Nama, nombor dan alamat ialah rekaan. <a href="../#tempah">Nak kad macam ni?</a></p></footer>'''

def kepala(k, css):
    j = json.dumps(dict(nama=k['nama'], org=k.get('org', ''), jawatan=k.get('jawatan', ''), tel=k['tel'], emel=k.get('emel', ''), alamat=k['alamat'], ayat=k['ayat'], jam=k.get('jam'), fail=k['slug']), ensure_ascii=False)
    return f'''<!doctype html><html lang="ms"><head><meta charset="utf-8"><title>{e(k["nama"])}</title><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="{e(k["ayat"])}"><meta name="theme-color" content="{k["tema"]}"><meta property="og:title" content="{e(k["nama"])}"><meta property="og:description" content="{e(k["ayat"])}"><meta property="og:image" content="{ASAS}{k["slug"]}/kongsi.webp"><link rel="stylesheet" href="../asas.css?v={V}"><link rel="stylesheet" href="{css}?v={V}"><script>window.KB={j}</script></head>'''

# ---------- 1. Kedai kek ----------
def kek(k):
    menu = ''.join(f'<li><img src="{m[3]}" alt="" loading="lazy" width="120" height="120"><div><b>{e(m[0])}</b><span>{e(m[1])}</span></div><em>{e(m[2])}</em></li>' for m in k['menu'])
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><img class="sp" src="kek-lapis.webp" alt="Kek lapis Sarawak berwarna-warni" width="1024" height="1024" fetchpriority="high"><div class="lg" aria-hidden="true">MN</div></header>
<section class="id"><h1>{e(k["nama"])}</h1><p class="ay">{e(k["ayat"])}</p><p class="st" id="status"></p>
<div class="bt"><a class="b1" href="{wa(k)}" target="_blank" rel="noopener">{ik("wa")}WhatsApp untuk tempah</a><a class="b2" href="#menu">Tengok menu dan harga</a><a class="b2" href="{waze(k)}" target="_blank" rel="noopener">{ik("peta")}Ambil di kedai</a></div>
<div class="sos">{sosial(k)}<a class="so" href="tel:{k["tel"]}" aria-label="Telefon">{ik("tel")}</a><button class="so" id="simpan" type="button" aria-label="Simpan kenalan">{ik("simpan")}</button></div></section>
<section id="menu" class="mn mk"><h2>Menu</h2><p class="nt">Tempah sekurang-kurangnya 3 hari awal. Hantar sekitar Shah Alam, caj ikut jarak.</p><ul>{menu}</ul></section>
<section class="gl mk"><h2>Dari dapur kami</h2><div class="gg"><img src="kek-batik.webp" alt="Kek batik dipotong" loading="lazy"><img src="cupcake.webp" alt="Cupcake pastel atas dulang" loading="lazy"></div></section>
<section class="jm mk"><h2>Waktu ambil</h2><p>Selasa hingga Ahad, 10 pagi hingga 7 petang. Isnin cuti.</p><p>{e(k["alamat"])}</p></section>
{kaki(k)}</main><script src="../kb.js?v={V}"></script></body></html>'''

# ---------- 2. Ejen hartanah ----------
def hartanah(k):
    ls = ''.join(f'<article class="ls"><img src="{l[3]}" alt="{e(l[0])}" loading="lazy"><div><b>{e(l[0])}</b><span>{e(l[1])}</span><em>{e(l[2])}</em></div></article>' for l in k['senarai'])
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><div class="fr"><img src="faiz.webp" alt="Gambar Ahmad Faiz" width="512" height="512" fetchpriority="high"></div><h1>{e(k["nama"])}</h1><p class="jw">{e(k["jawatan"])}</p><p class="ay">{e(k["ayat"])}</p>
<button class="sv" id="simpan" type="button">{ik("simpan")}Simpan kenalan</button>
<nav class="ro" aria-label="Hubungi"><a href="tel:{k["tel"]}">{ik("tel")}<span>Telefon</span></a><a href="{wa(k)}" target="_blank" rel="noopener">{ik("wa")}<span>WhatsApp</span></a><a href="#" data-contoh="Dalam kad sebenar, ini buka e-mel anda.">{ik("emel")}<span>E-mel</span></a><a href="{waze(k)}" target="_blank" rel="noopener">{ik("peta")}<span>Pejabat</span></a></nav></header>
<section class="sn mk"><div class="tj"><h2>Sedang dijual</h2><p>Leret ke tepi</p></div><div class="lr">{ls}</div></section>
<section class="ky mk"><h2>Kenapa pembeli pilih Faiz</h2><ul><li><b>8 tahun</b><span>di Lembah Klang</span></li><li><b>120+</b><span>rumah bertukar tangan</span></li><li><b>Satu hari</b><span>untuk balas setiap pertanyaan</span></li></ul></section>
<section class="kw mk"><h2>Kawasan</h2><p>Shah Alam, Setia Alam, Klang dan Subang Jaya. Rumah terpakai dan projek baru.</p><div class="sos">{sosial(k)}</div></section>
{kaki(k)}</main><script src="../kb.js?v={V}"></script></body></html>'''

# ---------- 3. Bengkel motor ----------
def bengkel(k):
    sv = ''.join(f'<li><span>{e(s[0])}</span><i></i><b>{e(s[1])}</b></li>' for s in k['servis'])
    return kepala(k, 'gaya.css') + f'''<body><main class="kd">
<header class="hero"><img src="bengkel.webp" alt="Mekanik sedang servis motosikal" width="1024" height="1024" fetchpriority="high"><div class="hz" aria-hidden="true"></div><div class="tx"><p class="nm">{e(k["nama"])}</p><h1>Servis motor siap hari sama</h1><p class="st" id="status"></p></div></header>
<section class="ak"><a class="b1" href="tel:{k["tel"]}">{ik("tel")}Telefon bengkel</a><a class="b2" href="{wa(k)}" target="_blank" rel="noopener">{ik("wa")}WhatsApp gambar kerosakan</a><a class="b2" href="{waze(k)}" target="_blank" rel="noopener">{ik("peta")}Waze ke bengkel</a></section>
<section class="hg mk"><h2>Harga servis</h2><ul>{sv}</ul><p class="nt">Harga untuk motor kapcai dan skuter bawah 150cc. Alat ganti lain dicaj ikut harga semasa.</p></section>
<section class="gl mk"><div class="gg"><img src="kedai.webp" alt="Depan bengkel dengan motosikal pelanggan" loading="lazy"><img src="tayar.webp" alt="Tayar baru bersusun" loading="lazy"><img src="minyak.webp" alt="Tukar minyak hitam" loading="lazy"></div></section>
<section class="jm mk"><h2>Waktu buka</h2><p><b>Isnin hingga Sabtu</b> 9 pagi hingga 7 malam</p><p><b>Ahad</b> tutup</p><p class="al">{e(k["alamat"])}</p><div class="sos">{sosial(k)}<button class="so" id="simpan" type="button" aria-label="Simpan kenalan">{ik("simpan")}</button></div></section>
{kaki(k)}</main><a class="lekat" href="tel:{k["tel"]}">{ik("tel")}Telefon sekarang</a><script src="../kb.js?v={V}"></script></body></html>'''

KAD = [
 dict(slug='kek', bina=kek, tema='#fff5ef', nama='Kek Mak Ngah', org='Kek Mak Ngah', tel='0115550211', ayat='Kek lapis dan kek batik buatan rumah. Tempah 3 hari awal.', alamat='No. 12, Jalan Kenari 7/2, Seksyen 7, 40000 Shah Alam', peta='Seksyen 7, Shah Alam', sosial=['ig', 'tt', 'fb'],
      jam={0: (10, 19), 2: (10, 19), 3: (10, 19), 4: (10, 19), 5: (10, 19), 6: (10, 19)},
      menu=[('Kek lapis Sarawak', 'Sebiji, 1 kg. Perisa ikut musim.', 'RM65', 'kek-lapis.webp'), ('Kek batik', 'Sebiji, 800 g. Lapisan coklat tebal.', 'RM45', 'kek-batik.webp'), ('Red velvet', 'Sebiji, 1 kg. Krim keju.', 'RM85', 'red-velvet.webp'), ('Cupcake', '12 biji, warna pilihan.', 'RM36', 'cupcake.webp')]),
 dict(slug='hartanah', bina=hartanah, tema='#0d1b2e', nama='Ahmad Faiz', jawatan='Ejen hartanah, Lembah Klang', org='Faiz Hartanah', tel='0115550322', emel='faiz@contoh.my', ayat='Beli atau jual rumah di Shah Alam dan Klang. Saya uruskan dari tengok rumah sampai serah kunci.', alamat='Pejabat Setia Alam, 40170 Shah Alam', peta='Setia Alam, Shah Alam', sosial=['ig', 'fb', 'tt'],
      senarai=[('Teres dua tingkat', 'Setia Alam, 22 x 75 kaki', '4 bilik, 3 bilik air', 'teres.webp'), ('Semi-D', 'Bukit Jelutong', '5 bilik, laman tepi', 'semid.webp'), ('Kondominium', 'Subang Jaya, tingkat 18', '3 bilik, pemandangan bandar', 'kondo.webp')]),
 dict(slug='bengkel', bina=bengkel, tema='#111111', nama='Bengkel Motor Abang Joe', org='Bengkel Motor Abang Joe', tel='0115550433', ayat='Servis motor siap hari sama. Kapcai, skuter dan motor kecil.', alamat='Lot 7, Jalan Industri 3, Taman Perindustrian Bukit Beruntung, 48300 Rawang', peta='Bukit Beruntung, Rawang', sosial=['tt', 'fb'],
      jam={1: (9, 19), 2: (9, 19), 3: (9, 19), 4: (9, 19), 5: (9, 19), 6: (9, 19)},
      servis=[('Tukar minyak hitam', 'RM25'), ('Servis penuh', 'RM60'), ('Tukar tayar (upah)', 'RM10'), ('Tukar pad brek', 'RM35'), ('Cuci karburator', 'RM40'), ('Semak elektrik', 'RM20')]),
]

if __name__ == '__main__':
  from bina2 import KAD2
  KAD += KAD2
  for k in KAD:
    os.makedirs(k['slug'], exist_ok=True)
    open(f'{k["slug"]}/index.html', 'w').write(k['bina'](k))
  print('siap', [k['slug'] for k in KAD])
