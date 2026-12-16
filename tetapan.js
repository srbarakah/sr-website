/* ============ UBAH DI SINI SAHAJA ============ */
const NAMA='SR Creative.ai';
const NO_WA='601156263643';

/* Database (Supabase). Publishable key memang untuk laman awam. Jangan letak secret key di sini.
   Kosongkan kedua-duanya = tempahan masuk melalui WhatsApp sahaja. */
const DB_URL='https://wdaqyceyfhiacjbbugfl.supabase.co',DB_KEY='sb_publishable_CiNDOuXbGMvypjuhegeaPA_Bsr3fl5M';

/* Gambar sebenar dari Pexels (lesen percuma untuk kegunaan komersial).
   Boleh ganti dengan fail sendiri, contoh 'g/kafe.webp'. */
const px=(id,w)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const GAMBAR={
 tutup:w=>px(20605749,w),
};
/* Video pembuka (Pexels 39681347). Kosongkan untuk guna gambar sahaja. */
const VIDEO={lebar:'v/kafe.mp4',telefon:'v/kafe-telefon.mp4'};

/* Cara kami bina ikut jenis bisnes */
const BISNES=[
 {nama:'Makan dan minum',ayat:'Menu dengan gambar, pilihan lauk dan waktu ambil. Pesanan sampai lengkap, tak perlu tanya dua kali.',gambar:34117379,fokus:'50% 20%'},
 {nama:'Kereta dan bengkel',ayat:'Pelanggan pilih servis, tarikh dan jenis kereta. Harga anggaran keluar sebelum mereka datang.',gambar:37809582,fokus:'50% 30%'},
 {nama:'Gunting dan salun',ayat:'Pilih orang, pilih masa, siap. Slot yang dah penuh tak boleh ditempah lagi.',gambar:14011984,fokus:'50% 60%'},
 {nama:'Butik dan jahitan',ayat:'Koleksi, ukuran dan tarikh siap dalam satu tempat. Sesuai untuk musim raya yang sibuk.',gambar:41215262,fokus:'36% 60%'},
];

/* Katalog: tambah satu blok setiap kali satu website siap. */
const KATALOG=[
 {nama:'Periuk Besar',jenis:'Katering',ayat:'Pelanggan beritahu berapa orang, pilih lauk dan terus nampak jumlahnya. Tarikh tutup sendiri bila dapur dah penuh.',
  ada:['Campur lauk, jumlah terus dikira','Had masakan untuk setiap hari','Senarai masak dan senarai beli automatik','Deposit, baki dan untung'],
  komputer:'g/periuk-desktop.webp?v=3',telefon:'g/periuk-telefon.webp?v=2',link:'katering/',pakej:2,urus:'katering/urus.html'},
 {nama:'Kerusi Tiga',jenis:'Barber',ayat:'Pelanggan terus nampak kerusi mana kosong paling awal, kemudian memilih servis, barber dan masa. Slot yang sudah diambil tak boleh ditempah lagi.',
  ada:['Papan kerusi kosong, sentiasa terkini','Masa ikut lama servis dan cuti barber','Jadual tiga kerusi dan walk-in','Komisen barber dan nota potongan pelanggan'],
  komputer:'g/kerusi-desktop.webp',telefon:'g/kerusi-telefon.webp?v=2',link:'barber/',pakej:2,urus:'barber/urus.html'},
 {nama:'Baruh',jenis:'Homestay',ayat:'Pelanggan melalui satu hari di tepi sawah, menjelajah setiap bilik, kemudian memilih malam yang kosong. Jumlah dikira ikut hujung minggu dan musim cuti.',
  ada:['Pembuka yang bergerak dari pagi ke malam','Kalendar malam kosong','Harga biasa, hujung minggu dan cuti','Tempahan, bayaran, cuci rumah dan belanja'],
  komputer:'g/baruh-desktop.webp',telefon:'g/baruh-telefon.webp?v=2',link:'homestay/',pakej:2,urus:'homestay/urus.html'},
 {nama:'Pandu',jenis:'Sewa kereta',ayat:'Pelanggan memilih tarikh dan hanya nampak kereta yang kosong, dengan jumlah sewa siap dikira. Pemilik mengurus semuanya dari kalendar.',
  ada:['Carian ikut tarikh','Jumlah ikut hari dan tempat ambil','Semakan kereta kosong','Kalendar, bayaran dan belanja'],
  komputer:'g/pandu-desktop.webp',telefon:'g/pandu-telefon.webp',link:'kereta/',pakej:2,urus:'kereta/urus.html'},
];

const HARGA=[
 {nama:'Asas',rm:690,hari:5,untuk:'Supaya bisnes mudah dijumpai dan nampak kemas.',isi:['Satu laman, direka khas','Sehingga 12 produk atau servis','Butang dan borang WhatsApp','Peta, waktu operasi dan media sosial']},
 {nama:'Interaktif',rm:1490,hari:10,untuk:'Supaya pelanggan boleh pilih dan tempah sendiri.',isi:['Semua dalam Asas','Animasi, video atau 3D','Kira harga automatik','Kalendar atau slot tempahan']},
 {nama:'Lengkap',rm:2900,hari:21,untuk:'Supaya bisnes diurus dari satu tempat.',isi:['Semua dalam Interaktif','Sistem pengurusan sendiri','Tempahan masuk terus ke sistem','Rekod bayaran, belanja dan resit']},
];
/* Satu bisnes dalam tiga pakej. Susunan sama dengan HARGA. */
const BANDING=[
 {tajuk:'Pelanggan tengok, kemudian bertanya',ayat:'Menu, harga dan lokasi ada di satu tempat. Harga untuk majlis mereka masih anda kira dan balas sendiri.',gambar:'g/banding-asas.webp',link:'katering/asas.html',
  mesej:'Salam Periuk Besar, saya Rohana.\n\nUntuk: 40 orang, 20 Disember\nLauk: rendang dan ayam bakar\n\nBoleh beritahu harganya?',kesan:'Anda kira harga, semak tarikh, kemudian balas.'},
 {tajuk:'Pelanggan pilih, harga terus keluar',ayat:'Mereka susun lauk, pilih tarikh dan masa, dan nampak jumlah sebelum menghantar. Anda terima pesanan yang dah lengkap.',gambar:'g/banding-interaktif.webp',link:'katering/interaktif.html',
  mesej:'Salam Periuk Besar, saya nak tempah.\n\n20 Nasi daging rendang\n20 Nasi ayam bakar\n\nSabtu, 19 Dis, 12 tengah hari\nAmbil di dapur\n\nJumlah RM470\n\nRohana\n011-555 0121',kesan:'Anda semak tarikh dan sahkan.'},
 {tajuk:'Pesanan masuk dan tersusun sendiri',ayat:'Laman tahu berapa tempat yang tinggal, jadi tarikh penuh tertutup sendiri. Senarai masak, senarai beli, bayaran dan untung dikira untuk anda.',gambar:'g/banding-lengkap.webp',link:'katering/',urus:'katering/urus.html',
  skrin:'g/banding-urus.webp',kesan:'Anda buka telefon dan terus tahu apa nak dimasak.'},
];
/* ya/tidak ikut susunan pakej, atau teks */
const BEZA=[
 ['Menu, gambar dan harga',1,1,1],
 ['Butang dan borang WhatsApp',1,1,1],
 ['Harga dikira automatik',0,1,1],
 ['Pilih tarikh dan masa',0,1,1],
 ['Animasi, video atau 3D',0,1,1],
 ['Tarikh penuh tertutup sendiri',0,0,1],
 ['Tukar harga dan menu sendiri',0,0,1],
 ['Rekod bayaran, belanja dan untung',0,0,1],
 ['Siap (hari bekerja)','5','10','21'],
];
/* Janji kerja: dipaparkan di laman dan dipakai dalam pengurusan */
const DEPOSIT=50, PUSINGAN=2;
const JANJI=[
 ['Masa siap','Hari bekerja dikira selepas semua bahan diterima: logo, gambar, harga dan ayat.'],
 ['Pembetulan',`${PUSINGAN} pusingan pembetulan untuk setiap website. Perubahan selepas itu diberitahu harganya dulu.`],
 ['Bayaran',`Deposit ${DEPOSIT}% untuk bermula. Baki dibayar selepas anda setuju dan sebelum laman dibuka.`],
];
const JAGA={rm:89,isi:'Tukar harga, gambar dan ayat bila perlu, semakan berkala, salinan simpanan setiap bulan dan jawapan terus di WhatsApp.'};

const TENTANG={ayat:['SR Creative.ai membina alat digital sendiri sebelum membina untuk orang lain. Cara kerja yang sama dipakai untuk website anda: cuba di telefon, buang yang menyusahkan, kekalkan yang orang betul-betul guna.','Anda berurusan terus dengan orang yang membina website anda, dari perbincangan pertama sampai laman dibuka.']};

/* Tersembunyi sampai ada ulasan sebenar: {nama:'...',bisnes:'...',ayat:'...'} */
const ULASAN=[];

const SOALAN=[
 ['Boleh lain daripada yang ada dalam katalog?','Boleh, dan memang sepatutnya. Katalog menunjukkan mutu kerja. Website anda direka ikut bisnes anda sendiri.'],
 ['Ada bayaran lain selepas siap?','Nama domain dibayar setiap tahun kepada syarikat domain. Database untuk pakej Lengkap boleh mula percuma, dan ada pelan berbayar bila bisnes makin sibuk. Penjagaan bulanan ialah pilihan.'],
 ['Boleh guna domain sendiri?','Boleh. Kalau belum ada, beritahu nama yang anda mahu dan kami semak sama ada masih kosong.'],
 ['Apa yang perlu saya sediakan?','Nama bisnes, logo kalau ada, senarai produk atau servis dengan harga, gambar dan nombor WhatsApp.'],
];
