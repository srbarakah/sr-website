/* ============ UBAH DI SINI SAHAJA ============ */
const NAMA='SR Creative.ai';
const NO_WA='601156263643';

/* Database. Kosong = tempahan masuk melalui WhatsApp sahaja. */
const DB_URL='',DB_KEY='';

/* Katalog: tambah satu blok setiap kali satu website siap.
   link boleh alamat penuh (https://...) atau folder dalam laman ini. */
const KATALOG=[
 {nama:'Pandu',jenis:'Kereta sewa',ayat:'Kereta 3D berpusing di pentas. Pelanggan pilih kereta, tarikh dan tempat ambil, harga terus keluar.',
  ada:['Pentas 3D','Kira harga ikut tarikh','Tempahan WhatsApp','Sistem pengurusan'],
  komputer:'g/kereta-d.webp',telefon:'g/kereta-m.webp',warna:'#1c7b87',tulisan:'#ffffff',link:'kereta/index.html',urus:'kereta/index.html#urus'},
];

/* Harga: ubah angka dan isi di sini. Laman, borang dan pengurusan ikut sama. */
const HARGA=[
 {nama:'Asas',rm:690,untuk:'Nak bisnes nampak kemas di internet',isi:['Satu laman, direka khas','Sehingga 12 produk atau servis','Butang dan borang WhatsApp','Peta, waktu operasi dan media sosial']},
 {nama:'Interaktif',rm:1490,untuk:'Nak pelanggan pilih dan tempah sendiri',isi:['Semua dalam Asas','Animasi atau 3D khas untuk bisnes','Kira harga automatik','Kalendar atau slot tempahan']},
 {nama:'Lengkap',rm:2900,untuk:'Nak urus bisnes dari satu tempat',isi:['Semua dalam Interaktif','Sistem pengurusan sendiri','Tempahan masuk terus ke sistem','Rekod bayaran, belanja dan resit']},
];
const JAGA={rm:89,isi:['Tukar harga, gambar dan ayat bila perlu','Pastikan website sentiasa hidup','Salinan simpanan setiap bulan','Jawapan terus di WhatsApp']};

/* Tentang saya. gambar: letak fail dalam g/ dan tulis di sini, contoh 'g/saya.webp' */
const TENTANG={gambar:'',ayat:['Saya bina alat digital sendiri, dari app perancang kahwin sampai alat untuk pencipta video. Saya guna cara yang sama untuk website anda: cuba dulu di telefon, buang yang susah, kekalkan yang orang betul-betul guna.','Anda berurusan terus dengan orang yang membina website anda.'],
 karya:[['KawinPlan','App perancang majlis kahwin'],['SR RekaHD','App templat video'],['SR RekaScene','Alat storyboard untuk pencipta video']]};

/* Ulasan: bahagian ini tersembunyi sampai ada ulasan sebenar.
   Contoh: {nama:'...',bisnes:'...',ayat:'...'} */
const ULASAN=[];
