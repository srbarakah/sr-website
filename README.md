# Landing page website bisnes

Laman jualan servis buat website, dengan katalog website siap.

- `tetapan.js`: nama jenama, nombor WhatsApp, katalog dan harga. Ubah di sini sahaja.
- `urus/`: pengurusan tempahan website (buka `/urus/`). `pangkalan-data.sql` untuk versi database.
- `kereta/`: website pertama dalam katalog (Pandu, versi demo). Gambar Pexels: 14788933, 5365875, 14724241, 9544521, 33145484, 37098546, 18240251.
- `katering/asas.html`, `katering/interaktif.html`: bisnes sama dalam pakej Asas dan Interaktif, untuk bahagian banding di laman utama (`BANDING`, `BEZA` dalam `tetapan.js`).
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

- `pakej.js`, `pakej.css`: harga tiga pakej dan bahagian "beza pakej" yang dikongsi semua website contoh dan laman utama. Setiap contoh ada `asas.html`, `interaktif.html` dan `index.html` (Lengkap). Tukar harga dalam `HARGA_PAKEJ`.
