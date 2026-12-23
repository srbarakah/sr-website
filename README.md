# SR Creative.ai, studio digital

- `index.html`, `utama.css`, `utama.js`: laman utama studio. Menu dan pilihan servis dibina daripada `SERVIS` dalam `tetapan.js`; dinding contoh daripada `DINDING` (gambar 340 x 687 dalam `g/dinding/`).
- `website/`: laman servis website perniagaan (dulu laman utama). Pautan lama seperti `/#banding` dibawa ke sini sendiri.
- `kad/`: laman servis kad jemputan.

## Tambah servis baru

1. Buat folder laman servis itu, contoh `video/`.
2. Letak harganya dalam `tetapan.js`, dan masukkan dalam `SEMUA_HARGA` supaya pengurusan mengenalinya.
3. Tambah satu baris dalam `SERVIS`. Menu dan pilihan di laman utama terus ikut.
4. Tambah pautan "Servis lain" di kaki laman `website/` dan `kad/`.

## Website perniagaan

`restoran/` (Talam) ialah contoh interaktif: meja berpusing. Lauk, harga dan air di atas `app.js`; gambar pinggan 800 x 800 lut sinar, nama fail sama dengan `id`.

- `tetapan.js`: nama jenama, nombor WhatsApp, katalog dan harga. Ubah di sini sahaja.
- `urus/`: pengurusan tempahan website (buka `/urus/`). `pangkalan-data.sql` untuk versi database.
- `kereta/`: website pertama dalam katalog (Pandu, versi demo). Gambar Pexels: 14788933, 5365875, 14724241, 9544521, 33145484, 37098546, 18240251.
- `katering/starter.html`, `katering/plus.html`: bisnes sama dalam pakej Starter dan Plus, untuk bahagian banding di laman utama (`BANDING`, `BEZA` dalam `tetapan.js`).
- `katering/`: Periuk Besar, katering contoh. Gambar Pexels: 36277250, 38406057, 37205601, 37339493, 36853608, 14272918, 36887470, 37090668. Video Pexels: 4932519.
- `homestay/`: website kedua dalam katalog (Baruh, versi demo). Rumah dan gambar dalam `data.js`. Gambar Pexels: 4280450 (video), 35930884, 28842041, 8645132, 29989224, 14025907, 4916166, 2245000, 10761022, 27638174, 37969576, 11912788.
- `barber/`: website ketiga dalam katalog (Kerusi Tiga, versi demo). Servis, barber dan waktu dalam `data.js`. Gambar Pexels: 37764947, 17665771.
- `g/`: gambar skrin. `f/`: fon. `v/`: video latar (tulis nama fail pada `VIDEO` dalam `tetapan.js`).
- Video pembuka dari Pexels 39681347. Gambar lain dipaparkan terus dari Pexels: 20605749, 34117379, 37809582, 14011984, 41215262.

## Tambah website baru ke katalog

1. Letak website dalam folder baru, contoh `makanan/`, atau guna alamat penuh laman itu.
2. Letak gambar skrin komputer (1280 × 800) dan telefon (390 × 800) dalam `g/`.
3. Tambah satu blok dalam `KATALOG` di `tetapan.js`.

## Tukar domain

Settings > Pages > Custom domain.

## Semasa laman dibuka kepada umum

Buang baris `<meta name="robots" content="noindex">` dalam `index.html` supaya Google boleh memaparkan laman.

- `pakej.js`, `pakej.css`: harga empat pakej dan bahagian "beza pakej" yang dikongsi semua website contoh dan laman utama. Setiap contoh ada `starter.html`, `plus.html` dan `index.html` (Pro). `business.html` ialah versi Business; pengurusannya `urus.html?p=business`. Tukar harga dalam `HARGA_PAKEJ`.

- `butik/`: Sembilan, butik baju kurung contoh. Keempat-empat halaman dijana oleh `butik/bina.py`. Pengurusan Business: `butik/urus.html?p=business`. Gambar Pexels (Azurite Has): 9537731, 9471966, 9471965, 9424993, 9537732, 9425556, 9398186, 9397491, 9397489.
- `bayar.js`: halaman bayaran contoh untuk pakej Business. Tiada duit bergerak. Laman pelanggan sebenar perlu payment gateway dan pengesahan bayaran di server.
- `niaga.js`, `niaga.css`: bahagian Business untuk website tempahan (kod promo, deposit, resit, jejak, laporan, login staf). Beza setiap bisnes ditulis dalam `A` di atas fail itu. `butik/` ada versinya sendiri.

- `aircond/`: Sejuk Semula, servis aircond contoh. Laman dijana oleh `aircond/bina.py`. Masalah, harga dan kawasan dalam `data.js`. Gambar Pexels: 4473877, 6471913.
- `tuisyen/`: Faham, pusat tuisyen contoh. Laman dijana oleh `tuisyen/bina.py` (jalankan dalam folder itu). Jadual, yuran dan tempat dalam `data.js`. Dalam Business, setiap yuran bulanan ialah satu rekod dalam `niaga.js`. Gambar Pexels: 6238039, 8466705.

## Kad jemputan
- `kad/`: laman jualan kad, harga sendiri (`HARGA_KAD` dalam `tetapan.js`). Pautan kategori di laman utama: `./#kad`.
- `kad/bina.py` menjana semua kad dan `senarai.js` (jalankan dalam folder `kad`). `R` ialah 20 rekaan, `K` ialah maklumat majlis contoh. Susunan setiap rekaan dalam `kad/konsep_*.py`, gaya dan gerakannya dalam `kad/<rekaan>/`; asas, RSVP, menu bawah dan lagu dikongsi dalam `kad/enjin/`. Naikkan `V` bila mengubah fail yang dikongsi.
- Nama tetamu: `?untuk=Cikgu%20Hisham`. Pakej Kad: `?pakej=asas`.
- Kad pelanggan:
  1. Sekali sahaja: jalankan `kad/pangkalan-data.sql` dalam Supabase SQL Editor (projek sama dengan pengurusan).
  2. Jalankan `select public.kad_baru('kod-kad', 'Nama dan Nama', '2027-02-20');` dan simpan kunci yang keluar.
  3. Tambah dalam `PELANGGAN` di `bina.py`, jalankan, dan naikkan.
  4. Pautan tetamu: `kad/kod-kad/`. Pautan pengantin: `kad/pengantin.html?k=KUNCI`. Jangan simpan kunci dalam repo.
- Gambar setiap rekaan dijana khas di ElevenLabs. Gambar galeri: `g/kad/{rekaan}-a.webp` (belum dibuka) dan `-b.webp` (selepas dibuka), 624 × 1152.
- Halaman pengantin: `pengantin.html`, `pengantin.css`, `pengantin.js`.
- Menu bawah: senarai `menu` dalam `R`, dipaparkan oleh `enjin/menu.js`.

## Logo
Fail siap dalam `logo/`: `logo-*` (ikon dan tulisan), `ikon-*` (ikon sahaja), `tab.svg` (ikon tab), `ikon-180.png` (skrin utama telefon), `profil.png` (gambar profil media sosial).
Di website guna versi satu warna. Versi berwarna untuk profil, ikon dan video.
Gambar kongsi link: `g/kongsi-sr.jpg` dan `g/kongsi-kad.jpg`. Alamat `og:image` dan `og:url` ditulis penuh dalam `index.html` dan `kad/index.html`; tukar bila domain bertukar.

## Taman Diraja
`taman` ialah kad filem: `enjin/filem.js` dan `enjin/filem.css`. Kamera ikut skrol, dan filem bermain sendiri 27 saat selepas pintu dibuka sehingga tetamu menyentuh skrin. Gambar atur cara `a0` hingga `a3` ikut susunan `atur`; tukar susunan dengan `ikon`.

## Lagu latar
Muat naik fail bernama `lagu.mp3` ke dalam folder kad itu (contoh `kad/taman/lagu.mp3`). Kad terus menggunakannya. Kalau tiada, kad guna `kad/enjin/lagu.mp3`. Tetamu tekan Henti lagu pada menu bawah untuk berhenti. Pastikan ada hak untuk lagu yang dijual bersama kad.

`wangi/` (Larut) ialah contoh premium. Harga, wangian dan ayat di atas `app.js`. `kain.mp4` filem pembuka (kain songket ditarik), `d/` 121 bingkai kamera masuk dekat yang dikawal skrol, `w/` botol, bahan dan kotak 1152 x 2048. Botol dalam tiga gambar berada pada kedudukan yang sama, jadi ukiran nama kena pada tempatnya.

`sidai/` ialah contoh rel baju. Baju, harga, stok dan warna latar di atas `app.js`. `g/<id>/00-36.webp` pusingan 0 hingga 180 darjah (setiap 5 darjah, lut sinar), `g/<id>.webp` `g/<id>/h00-h35.webp` bingkai separuh langkah, `g/<id>.webp` gambar depan, `g/m-<id>.webp` model. Bingkai dibuat dengan `aset/sidai.py` daripada video berlatar hijau.

`padan/` ialah contoh padan baju, seluar dan kasut. Barang, harga, saiz habis dan set pilihan di atas `app.js`. Gambar dibuat dengan `aset/padan.py` (depan `<id>.webp`, belakang `<id>-b.webp`, kedudukan `letak.json`). Pautan `?p=nila.kargo.petak` membuka padanan itu terus.

`bumbung/` ialah contoh kamera terbang ikut skrol. Barang, warna, saiz habis dan kedudukan tanda di atas `app.js`. Bingkai `t/` (telefon), `d/` (komputer) dan `w-<warna>.webp` dibuat dengan `aset/bumbung.py` daripada tiga video.

`coklat/` ialah contoh Lemak. Perisa, ayat, harga dan warna di atas `app.js`; warna perisa dibuat oleh shader WebGL daripada satu set bingkai hijau. Bingkai `b/` (tuang), `p/` (patah) dan `g/` dibuat dengan `aset/lemak.py`.

`gerak.js` ialah enjin gerakan untuk `bumbung/`, `coklat/` dan `wangi/`: video (`.bin` dengan `.json`) dibuka oleh cip video telefon dan dua bingkai jiran dicampur ikut skrol. Telefon lama tanpa sokongan guna gambar `.webp` seperti dulu. Fail video dibuat dengan `aset/filem.sh`. `*-r.bin` ialah filem ringan yang dimuat dahulu. `sidai/g/ringan.bin` dibina dengan `aset/sidai_ringan.py`; jalankan semula kalau bingkai baju ditukar.

`cuba.js`: bakal pelanggan taip nama kedai (dan pilih warna) di `website/`, kemudian setiap contoh guna nama itu. Tambah contoh baru: satu baris dalam `T` di atas `cuba.js` dan `<script src="../cuba.js?v=1"></script>` sebelum script lain. Pautan terus: `bumbung/?kedai=Kedai%20Ali&warna=250`.

Website bergerak dijual sebagai pakej sendiri: `HARGA_GERAK` dalam `tetapan.js` (Interaktif RM3,900, Signature dari RM6,900). Contoh dalam `KATALOG` ditanda dengan `gerak:0` atau `gerak:1`. Bahagian `#bergerak` di `website/`.

## Kad raya
Kad boleh jadi jenis majlis lain: `jenis='raya'` dalam `K` (lihat `RAYA` dalam `kad/bina.py`). Enjin tukar tajuk, ayat ucapan, kalendar, tarikh contoh (Sabtu selepas 7 Syawal) dan ucapan contoh. Rekaan pertama: `pelita` (`konsep_pelita.py`, `kad/pelita/`). Gambar gelap dan terang mesti sejajar; kedudukan api dalam `API` di atas `pelita.js`. Rekaan raya lain: `balang` (Meja Raya, tudung balang dipotong daripada gambar dan dibuka satu-satu) dan `sampul` (Sampul Raya, kad ditarik keluar di antara `buka.webp` dan `depan.webp`).

## Kad bisnes (kad-bisnes/)
- Contoh: kad-bisnes/{kek,hartanah,bengkel}/ dibina oleh `python3 kad-bisnes/bina.py` (QR dijana masa bina, perlu `pip install qrcode`).
- Halaman servis kad-bisnes/index.html dibina oleh `python3 kad-bisnes/laman.py` daripada kad-raya/index.html; guna kad/kad.js mod `data-majlis="bisnes"` dan HARGA_BISNES dalam tetapan.js.
- Gambar galeri: g/bisnes/<slug>-a/b.webp. Kad raya baru guna kad/raya-asas.css dan raya-asas.js (RAYA2 dalam kad/bina.py).

## Menu digital (menu/)
- Contoh menu/{warung,ramen,kafe}/ dibina oleh `python3 menu/bina.py`; enjin menu.js (kategori, carian, troli ikut ?meja=N, pesanan ke WhatsApp).
- Halaman servis menu/index.html dibina oleh `python3 menu/laman.py`; kad.js mod `data-majlis="menu"`, harga HARGA_MENU.
- Pakej Plus (tuan kedai tukar harga sendiri) belum dibina, jadi belum dipapar.
