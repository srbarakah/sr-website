# Landing page website bisnes

Laman jualan servis buat website, dengan katalog website siap.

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
- `kad/`: laman jualan kad, dengan harga sendiri (`HARGA_KAD` dalam `tetapan.js`). Kategori di laman utama ditukar oleh `#kg`; pautan terus `./#kad`.
- `kad/kahwin/`: kad contoh Aina dan Luqman. `index.html` (Kad Plus) dan `asas.html` (Kad) dijana oleh `bina.py`. Maklumat majlis dalam `M` di `data.js`. Nama tetamu: `?untuk=Cikgu%20Hisham`. Halaman pengantin: `urus.html` (`?p=asas` untuk Kad).
- `daun.webp`, `daun-n.webp` dan `dinding.webp` dipotong daripada gambar Pexels 9709338. Gambar lain: 9709535. `lagu.mp3` digubah sendiri, tiada hak cipta pihak lain.
- Jawapan tetamu dalam contoh disimpan dalam pelayar pelawat sahaja. Kad pelanggan sebenar perlu disambung ke database dulu.
