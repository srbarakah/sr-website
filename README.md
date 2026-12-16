# Landing page website bisnes

Laman jualan servis buat website, dengan katalog website siap.

- `tetapan.js`: nama jenama, nombor WhatsApp, katalog dan harga. Ubah di sini sahaja.
- `urus/`: pengurusan tempahan website (buka `/urus/`). `pangkalan-data.sql` untuk versi database.
- `kereta/`: website pertama dalam katalog (Pandu, versi demo).
- `g/`: gambar skrin. `f/`: fon. `v/`: video latar (tulis nama fail pada `VIDEO` dalam `tetapan.js`).
- Video pembuka dari Pexels 39681347. Gambar lain dipaparkan terus dari Pexels: 20605749, 34117379, 37809582, 14011984, 41215262.

## Tambah website baru ke katalog

1. Letak website dalam folder baru, contoh `homestay/`, atau guna alamat penuh laman itu.
2. Letak gambar skrin komputer (1280 × 800) dan telefon (390 × 800) dalam `g/`.
3. Tambah satu blok dalam `KATALOG` di `tetapan.js`.

## Tukar domain

Settings > Pages > Custom domain.

## Semasa laman dibuka kepada umum

Buang baris `<meta name="robots" content="noindex">` dalam `index.html` supaya Google boleh memaparkan laman.
