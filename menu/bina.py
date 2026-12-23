# Bina contoh menu digital. python3 bina.py  (gambar 1.webp hingga 9.webp dalam folder setiap kedai)
import json, html, os
e = html.escape; V = 1; NO_WA = '601156263643'

def laman(m):
    j = json.dumps(dict(slug=m['slug'], nama=m['nama'], wa=NO_WA, item=m['item']), ensure_ascii=False).replace('</', '<\\/')
    cr = '<div class="cr"><input id="cr" type="search" placeholder="Cari minuman atau makanan" aria-label="Cari menu"></div>' if m.get('cari') else ''
    return f'''<!doctype html><html lang="ms"><head><meta charset="utf-8"><title>Menu {e(m["nama"])}</title><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="{m["tema"]}"><meta name="description" content="Menu digital {e(m["nama"])}. Pilih dari meja, pesanan terus ke dapur."><link rel="stylesheet" href="../asas.css?v={V}"><link rel="stylesheet" href="gaya.css?v={V}"><script>window.MENU={j}</script></head>
<body class="{m["slug"]}"><div class="wr"><header class="kp">{m["kepala"]}<span class="mj" id="mj"></span></header>{cr}<nav id="tb" aria-label="Kategori"></nav><main id="sn"></main>
<p class="kk">Contoh menu digital oleh <a href="../">SR Creative.ai</a>. Nama kedai dan harga ialah rekaan. Cuba buka dengan <a href="?meja=5">?meja=5</a> untuk lihat nombor meja.</p></div>
<button id="br" type="button" hidden><span id="bn"></span><span id="bj"></span><span>Tengok pesanan</span></button>
<dialog id="tr" aria-labelledby="th"><div class="sh"><header><h2 id="th">Pesanan anda</h2><button id="tt" type="button" aria-label="Tutup">×</button></header><ul id="ts"></ul><div class="jm"><span>Jumlah</span><span id="tj"></span></div><label>Nombor meja<input id="tm" inputmode="numeric" placeholder="Kosongkan kalau bungkus"></label><label>Nota untuk dapur<textarea id="nt" rows="2" placeholder="Contoh: kurang pedas, tak nak bawang"></textarea></label><button id="hp" type="button">Hantar pesanan ke dapur</button><p class="dm">Dalam contoh ini pesanan dihantar ke WhatsApp SR Creative.ai.</p></div></dialog>
<p id="nota" role="status"></p><script src="../menu.js?v={V}"></script></body></html>'''

def it(k, n, h, g, d='', **x): return dict(id=g.split('.')[0], k=k, n=n, h=h, g=g, d=d, **x)
MENU = [
 dict(slug='warung', nama='Warung Mak Jah', tema='#2f5d34', kepala='<div><p class="sp">Nasi campur, masakan kampung</p><h1>Warung Mak Jah</h1><p class="ay">Rasa kampung, macam masakan mak.</p></div>', item=[
   it('Nasi', 'Nasi putih', 2.0, '1.webp', 'Nasi panas, sepinggan'), it('Nasi', 'Nasi campur', 8.5, '2.webp', 'Nasi dengan tiga lauk pilihan hari ini'),
   it('Lauk', 'Ayam masak kicap', 6.5, '3.webp', 'Resipi kampung, kuah pekat'), it('Lauk', 'Sambal sotong', 9.0, '4.webp', 'Pedas manis, sotong segar'), it('Lauk', 'Sayur lemak cili api', 4.0, '5.webp', 'Labu dan sayur, kuah santan'), it('Lauk', 'Ikan keli berlado', 7.5, '6.webp', 'Digoreng garing, sambal lado', habis=True),
   it('Minuman', 'Teh O ais limau', 3.0, '7.webp'), it('Minuman', 'Sirap bandung', 3.0, '8.webp'), it('Pencuci mulut', 'Kuih seri muka', 1.5, '9.webp', 'Sepotong')]),
 dict(slug='ramen', nama='Ramen Hikari', tema='#0d0d0d', kepala='<div><p class="sp">Ramen, donburi dan sampingan</p><h1>RAMEN<br>HIKARI</h1></div>', item=[
   it('Ramen', 'Tonkotsu ramen', 18.9, '1.webp', 'Sup tulang 12 jam, chashu, telur separuh masak', pil=['Biasa', 'Pedas', 'Sangat pedas']), it('Ramen', 'Spicy miso ramen', 19.9, '2.webp', 'Miso merah, minyak cili rumah', pil=['Pedas', 'Sangat pedas']), it('Ramen', 'Shoyu ramen', 17.9, '3.webp', 'Sup jernih ayam, kicap Jepun', pil=['Biasa', 'Pedas']),
   it('Sampingan', 'Gyoza', 9.9, '4.webp', '6 keping, digoreng sebelah'), it('Sampingan', 'Karaage', 12.9, '5.webp', 'Ayam goreng Jepun, limau'), it('Donburi', 'Chashu don', 16.9, '6.webp', 'Nasi, chashu bakar, sos manis'),
   it('Sampingan', 'Edamame', 6.9, '7.webp', 'Garam laut'), it('Minuman', 'Teh hijau panas', 3.5, '8.webp', 'Boleh tambah percuma'), it('Pencuci mulut', 'Mochi ais krim', 8.9, '9.webp', '3 biji, rasa ikut hari', habis=True)]),
 dict(slug='kafe', nama='Kafe Senja', tema='#f7e3d6', cari=True, kepala='<div><h1>Kafe Senja</h1><p class="sp">Kopi, pastri, momen baik</p></div>', item=[
   it('Minuman', 'Iced latte', 12.0, '1.webp', pil=['Biasa', 'Kurang manis', 'Susu oat']), it('Minuman', 'Matcha latte', 13.0, '2.webp', pil=['Biasa', 'Kurang manis']), it('Minuman', 'Spanish latte', 14.0, '3.webp'),
   it('Pastri', 'Burnt cheesecake', 14.0, '4.webp'), it('Pastri', 'Butter croissant', 8.5, '5.webp', habis=True), it('Pastri', 'Lemon tart', 10.0, '6.webp'),
   it('Pastri', 'Muffin blueberry', 7.5, '7.webp'), it('Pencuci mulut', 'Tiramisu', 15.0, '8.webp'), it('Makanan', 'Roti avokado', 18.0, '9.webp', 'Telur rebus, bijan')]),
]
if __name__ == '__main__':
    for m in MENU:
        os.makedirs(m['slug'], exist_ok=True); open(f'{m["slug"]}/index.html', 'w').write(laman(m))
    print('siap')
