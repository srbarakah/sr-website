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

/* ============ SERVIS ============
   Menu dan pilihan servis di laman utama dibina daripada senarai ini. Servis baru: buat foldernya, kemudian tambah satu baris.
   warna: [latar, tulisan]. gambar: satu skrin telefon dalam g/dinding. pendek: nama dalam borang. */
const SERVIS=[
 {nama:'Website perniagaan',pendek:'Website',link:'website/',ayat:'Pelanggan tengok harga dan tempah sendiri.',warna:['#0d1b1e','#ffffff'],gambar:'g/dinding/sembilan.webp',harga:()=>HARGA},
 {nama:'Kad kahwin',pendek:'Kad kahwin',link:'kad/',ayat:'Kad kahwin dengan lagu, peta dan RSVP.',warna:['#5a1228','#fff3e2'],gambar:'g/dinding/porselin.webp',harga:()=>HARGA_KAD},
 {nama:'Kad raya',pendek:'Kad raya',link:'kad-raya/',ayat:'Rumah terbuka raya. 10 rekaan, dari bunga api sampai balik kampung.',warna:['#0a1430','#f3d58a'],gambar:'g/dinding/rayaapi.webp',harga:()=>HARGA_KAD},
 {nama:'Kad bisnes',pendek:'Kad bisnes',link:'kad-bisnes/',ayat:'Satu link dengan WhatsApp, menu, Waze dan QR.',warna:['#fff5ef','#e2557a'],gambar:'g/dinding/bisnes.webp',harga:()=>HARGA_BISNES},
 {nama:'Menu digital',pendek:'Menu digital',link:'menu/',ayat:'Menu bergambar dengan QR meja. Pelanggan pesan terus dari meja.',warna:['#2f5d34','#f6f1e4'],gambar:'g/dinding/menu.webp',harga:()=>HARGA_MENU},
];
/* Dinding contoh dalam pembuka laman utama: lima lajur, [fail dalam g/dinding (340 x 687), nama, link] */
const DINDING=[
 [['pantai','Kad Pantai','kad/pantai/'],['sidai','Website pakaian','sidai/'],['nila','Kad Malam Nila','kad/nila/'],['zaitun','Kad Zaitun','kad/zaitun/']],
 [['talam','Website restoran','restoran/'],['taman','Kad Taman Diraja','kad/taman/'],['periuk','Website katering','katering/'],['surat','Kad Surat Cinta','kad/surat/']],
 [['sutera','Kad Sutera Songket','kad/sutera/'],['padan','Website streetwear','padan/'],['raya','Kad Bunga Raya','kad/raya/'],['satin','Kad Satin Lili','kad/satin/']],
 [['bumbung','Website kasut','bumbung/'],['sawah','Kad Sawah Bendang','kad/sawah/'],['porselin','Kad Porselin','kad/porselin/'],['pandu','Website sewa kereta','kereta/']],
 [['kala','Kad Kala Lili','kad/kala/'],['lemak','Website coklat','coklat/'],['larut','Website minyak wangi','wangi/'],['damask','Kad Damask','kad/damask/']],
];
/* Katalog: tambah satu blok setiap kali satu website siap. */
const KATALOG=[
 {nama:'Lemak',gerak:1,jenis:'Coklat dan hamper',ringkas:'Tarik coklat sampai patah.',ayat:'Inti pandan dituang dan ditutup coklat ikut skrol. Pelanggan tukar perisa, patahkan coklat dengan jari, kemudian susun kotak hadiah dengan nama penerima.',
  ada:['Coklat dituang ikut skrol','Patahkan dengan jari','Lima perisa, warna skrin bertukar','Kotak hadiah dengan nama'],
  komputer:'g/lemak-desktop.webp',telefon:'g/lemak-telefon.webp',link:'coklat/'},
 {nama:'Bumbung',gerak:1,jenis:'Kasut dan pakaian lelaki',ringkas:'Terbang keliling kasut sebesar rumah.',ayat:'Skrol, dan kamera terbang mengelilingi kasut gergasi di atas bumbung flat. Pelanggan tekan apa yang model pakai untuk beli, dan tukar warna kasut di penghujung.',
  ada:['Kamera terbang ikut skrol','Tekan baju model untuk beli','Tukar empat warna kasut','Saiz, stok dan beg'],
  komputer:'g/bumbung-desktop.webp',telefon:'g/bumbung-telefon.webp',link:'bumbung/'},
 {nama:'Padan',gerak:0,jenis:'Streetwear dan kasut',ringkas:'Campur baju, seluar dan kasut.',ayat:'Pelanggan leret baju, seluar dan kasut satu-satu sampai kena. Harga satu set terus berubah di belakang baju, dan semuanya boleh dipusing untuk tengok belakang.',
  ada:['80 padanan daripada 13 barang','Pusing depan dan belakang','Hantar padanan pada kawan','Saiz, stok dan beg'],
  komputer:'g/padan-desktop.webp',telefon:'g/padan-telefon.webp',link:'padan/'},
 {nama:'Sidai',gerak:0,jenis:'Butik',ringkas:'Leret rel, baju berpusing masuk.',ayat:'Baju bergantung pada rel macam dalam butik. Pelanggan leret, pusing untuk tengok belakang, tengok model memakainya, kemudian pilih saiz dan masukkan ke beg.',
  ada:['Rel baju yang bergerak ikut jari','Pusing baju depan dan belakang','Tengok baju dipakai model','Saiz, stok dan beg'],
  komputer:'g/sidai-desktop.webp',telefon:'g/sidai-telefon.webp',link:'sidai/'},
 {nama:'Larut',gerak:1,jenis:'Minyak wangi',ringkas:'Kain songket ditarik, botol pun muncul.',ayat:'Pelanggan masuk ke rumah Melayu lama waktu pagi. Dia pilih wangian, ukir nama, tulis kad, dan nampak kotaknya ditutup sebelum menempah.',
  ada:['Filem produk yang dikawal jari','Nama terukir terus pada botol','Kotak kayu ukir dan kad hadiah','Satu langkah pada satu skrin'],
  komputer:'g/larut-desktop.webp?v=2',telefon:'g/larut-telefon.webp?v=2',link:'wangi/'},
 {nama:'Talam',gerak:0,jenis:'Restoran',ringkas:'Pusing meja, pilih lauk, terus pesan.',ayat:'Lauk disusun atas meja bulat. Pelanggan leret untuk pusing, tekan untuk tengok dekat, kemudian terus pesan dari meja.',
  ada:['Meja yang berpusing ikut jari','Tengok setiap lauk dari dekat','Pesan ikut nombor meja atau bungkus','Tempah meja'],
  komputer:'g/talam-desktop.webp',telefon:'g/talam-telefon.webp',link:'restoran/'},
 {nama:'Faham',jenis:'Pusat tuisyen',ringkas:'Ibu bapa susun jadual anak, yuran terus dikira.',ayat:'Ibu bapa pilih kelas terus dalam jadual mingguan. Yuran dikira serta-merta, kelas yang bertindih atau penuh tertutup sendiri, dan yuran bulanan dibayar di website.',
  ada:['Jadual mingguan yang boleh dipilih','Yuran ikut subjek dan potongan adik','Yuran bulanan dan resit online','Kehadiran, yuran tertunggak dan belanja'],
  komputer:'g/faham-desktop.webp',telefon:'g/faham-telefon.webp',link:'tuisyen/business.html',pakej:3,urus:'tuisyen/urus.html?p=business'},
 {nama:'Sejuk Semula',jenis:'Servis aircond',ringkas:'Pelanggan pilih masalah, nampak harga dan tempah masa.',ayat:'Pelanggan pilih apa yang tak kena, terus nampak punca dan anggaran harga, kemudian memilih masa yang ada juruteknik kosong.',
  ada:['Anggaran ikut masalah, unit dan kawasan','Slot ikut kumpulan juruteknik','Senarai pelanggan yang perlu servis semula','Jadual harian, bil dan belanja'],
  komputer:'g/sejuk-desktop.webp',telefon:'g/sejuk-telefon.webp',link:'aircond/',pakej:2,urus:'aircond/urus.html'},
 {nama:'Sembilan',jenis:'Butik',ringkas:'Pelanggan cari saiz sendiri, kemudian terus bayar.',ayat:'Pelanggan mula dengan saiz sendiri, melihat kain dari dekat, kemudian membayar terus di website. Saiz yang habis tertutup sendiri.',
  ada:['Pembantu mencari saiz','Bayaran online, resit dan kod promo','Pelanggan jejak pesanan sendiri','Stok, staf dan laporan bulanan'],
  komputer:'g/sembilan-desktop.webp',telefon:'g/sembilan-telefon.webp',link:'butik/business.html',pakej:3,urus:'butik/urus.html?p=business'},
 {nama:'Periuk Besar',jenis:'Katering',ringkas:'Pelanggan susun lauk, jumlah terus dikira.',ayat:'Pelanggan beritahu berapa orang, pilih lauk dan terus nampak jumlahnya. Tarikh tutup sendiri bila dapur dah penuh.',
  ada:['Campur lauk, jumlah terus dikira','Had masakan untuk setiap hari','Senarai masak dan senarai beli automatik','Deposit, baki dan untung'],
  komputer:'g/periuk-desktop.webp?v=3',telefon:'g/periuk-telefon.webp?v=2',link:'katering/',pakej:2,urus:'katering/urus.html'},
 {nama:'Kerusi Tiga',jenis:'Barber',ringkas:'Pelanggan nampak kerusi yang kosong dan terus tempah.',ayat:'Pelanggan terus nampak kerusi mana kosong paling awal, kemudian memilih servis, barber dan masa. Slot yang sudah diambil tak boleh ditempah lagi.',
  ada:['Papan kerusi kosong, sentiasa terkini','Masa ikut lama servis dan cuti barber','Jadual tiga kerusi dan walk-in','Komisen barber dan nota potongan pelanggan'],
  komputer:'g/kerusi-desktop.webp',telefon:'g/kerusi-telefon.webp?v=2',link:'barber/',pakej:2,urus:'barber/urus.html'},
 {nama:'Baruh',jenis:'Homestay',ringkas:'Pelanggan pilih malam kosong dari kalendar.',ayat:'Pelanggan melalui satu hari di tepi sawah, menjelajah setiap bilik, kemudian memilih malam yang kosong. Jumlah dikira ikut hujung minggu dan musim cuti.',
  ada:['Pembuka yang bergerak dari pagi ke malam','Kalendar malam kosong','Harga biasa, hujung minggu dan cuti','Tempahan, bayaran, cuci rumah dan belanja'],
  komputer:'g/baruh-desktop.webp',telefon:'g/baruh-telefon.webp?v=2',link:'homestay/',pakej:2,urus:'homestay/urus.html'},
 {nama:'Pandu',jenis:'Sewa kereta',ringkas:'Pelanggan hanya nampak kereta yang kosong.',ayat:'Pelanggan memilih tarikh dan hanya nampak kereta yang kosong, dengan jumlah sewa siap dikira. Pemilik mengurus semuanya dari kalendar.',
  ada:['Carian ikut tarikh','Jumlah ikut hari dan tempat ambil','Semakan kereta kosong','Kalendar, bayaran dan belanja'],
  komputer:'g/pandu-desktop.webp',telefon:'g/pandu-telefon.webp',link:'kereta/',pakej:2,urus:'kereta/urus.html'},
];

/* Harga ditukar dalam pakej.js */
const HARGA=[
 {nama:PAKEJ_NAMA[0],rm:HARGA_PAKEJ[0],hari:5,untuk:'Supaya bisnes mudah dijumpai dan nampak kemas.',isi:['Satu laman, direka khas','Sehingga 12 produk atau servis','Butang dan borang WhatsApp','Peta, waktu operasi dan media sosial']},
 {nama:PAKEJ_NAMA[1],rm:HARGA_PAKEJ[1],hari:10,untuk:'Supaya pelanggan boleh pilih dan tempah sendiri.',isi:['Semua dalam Starter','Animasi, video atau 3D','Kira harga automatik','Kalendar atau slot tempahan']},
 {nama:PAKEJ_NAMA[2],rm:HARGA_PAKEJ[2],hari:21,untuk:'Supaya bisnes diurus dari satu tempat.',isi:['Semua dalam Plus','Sistem pengurusan sendiri','Tempahan masuk terus ke sistem','Rekod bayaran, belanja dan resit']},
 {nama:PAKEJ_NAMA[3],rm:HARGA_PAKEJ[3],dari:1,hari:35,untuk:'Supaya pelanggan terus bayar, siang atau malam.',isi:['Semua dalam Pro','Bayar dengan e-wallet, kad atau FPX','Akaun pelanggan dan kod promo','Login staf dan laporan bulanan']},
];
/* Menu digital: menu bergambar, pesan dari meja */
const HARGA_MENU=[
 {nama:'Menu Digital',rm:199,hari:3,untuk:'Menu bergambar untuk kedai makan. Pelanggan pesan terus dari meja.',isi:['Pilih satu rupa dari contoh, warna ikut kedai anda','Sampai 40 item dengan gambar dan harga','Kategori, carian dan tanda habis','QR berasingan untuk setiap meja','Pesanan terus ke WhatsApp kedai, dengan nombor meja dan jumlah','Tukar harga dan menu 3 kali setahun, percuma']},
];
/* Kad bisnes digital: satu halaman, satu link, satu QR */
const HARGA_BISNES=[
 {nama:'Kad Bisnes',rm:49,hari:2,untuk:'Satu link untuk semua cara pelanggan hubungi anda.',isi:['Pilih satu rupa dari contoh, warna ikut bisnes anda','WhatsApp, telefon, Waze dan media sosial','Butang simpan kenalan terus ke telefon','Kod QR untuk dicetak','Tukar maklumat 2 kali setahun, percuma']},
 {nama:'Kad Bisnes Plus',rm:99,hari:3,untuk:'Untuk bisnes yang ada menu, produk atau senarai harga.',isi:['Semua dalam Kad Bisnes','Menu, produk atau senarai harga, sampai 20 item','Galeri gambar','Status buka atau tutup ikut waktu kedai','Tukar maklumat bila-bila, percuma setahun']},
];
/* Kad jemputan: harga dan pakej tersendiri */
const HARGA_KAD=[
 {nama:'Kad',rm:59,hari:2,untuk:'Reka bentuk siap, ditukar kepada nama, tarikh dan gambar anda.',isi:['Pilih satu rekaan dari galeri','Gambar anda dan lagu pilihan sendiri','Atur cara, kalendar, Waze dan Google Maps','Tetamu sahkan kehadiran dan tulis ucapan','Jumlah tetamu dikira sendiri','Tukar maklumat percuma sampai hari majlis'],urus:'pengantin.html?r=taman&p=asas'},
 {nama:'Kad Plus',rm:99,hari:3,untuk:'Untuk majlis besar, supaya anda tahu siapa datang dan pukul berapa.',isi:['Semua dalam Kad','Nama tetamu tertulis pada setiap kad','Senarai siapa yang belum jawab','Bilangan tetamu ikut masa, untuk katering','Gambar tambahan dan QR salam kaut pada menu bawah'],urus:'pengantin.html?r=taman'},
 {nama:'Kad Khas',rm:349,dari:1,hari:10,untuk:'Direka dari kosong ikut tema majlis, dan tak ada orang lain yang sama.',isi:['Semua dalam Kad Plus','Pembuka dan susunan yang direka khas','Dua majlis dalam satu kad, kalau perlu','2 pusingan pembetulan']},
];
/* Website bergerak: pakej sendiri. contoh = [fail dalam g/dinding, nama, link] */
const HARGA_GERAK=[
 {nama:'Interaktif',rm:3900,hari:21,untuk:'Pelanggan main dengan produk anda sebelum beli.',isi:['Satu cara interaktif direka khas untuk produk anda','Gambar produk dijana dan dipotong untuk animasi','Saiz, stok dan beg','Diuji pada telefon murah dan mahal'],contoh:[['sidai','Sidai','sidai/'],['padan','Padan','padan/'],['talam','Talam','restoran/']]},
 {nama:'Signature',rm:6900,dari:1,hari:35,untuk:'Produk anda dalam filem yang bergerak ikut jari pelanggan.',isi:['Filem produk khas, 3 atau 4 klip video','Gerakan ikut skrol yang lancar di telefon','Satu aksi utama, contohnya patahkan coklat atau tukar warna','Semua dalam Interaktif','Kos jana gambar dan video termasuk'],contoh:[['bumbung','Bumbung','bumbung/'],['lemak','Lemak','coklat/'],['larut','Larut','wangi/']]},
];
const SEMUA_HARGA=[...HARGA,...HARGA_GERAK,...HARGA_KAD,...HARGA_BISNES,...HARGA_MENU];
/* ya/tidak ikut susunan pakej, atau teks */
const BEZA=[
 ['Harga (RM)',...HARGA_PAKEJ.map((n,i)=>(i===3?'dari ':'')+n.toLocaleString('en-MY'))],
 ['Gambar, servis dan harga',1,1,1,1],
 ['Butang dan borang WhatsApp',1,1,1,1],
 ['Harga dikira automatik',0,1,1,1],
 ['Pilih tarikh, masa atau saiz',0,1,1,1],
 ['Animasi, video atau 3D',0,1,1,1],
 ['Yang penuh atau habis tertutup sendiri',0,0,1,1],
 ['Tukar harga sendiri',0,0,1,1],
 ['Rekod bayaran, belanja dan untung',0,0,1,1],
 ['Bayar online: FPX, kad, e-wallet',0,0,0,1],
 ['Resit keluar sendiri',0,0,0,1],
 ['Akaun pelanggan dan jejak pesanan',0,0,0,1],
 ['Kod promo',0,0,0,1],
 ['Login staf ikut tugas',0,0,0,1],
 ['Laporan untuk dimuat turun',0,0,0,1],
 ['Siap (hari bekerja)','5','10','21','dari 35'],
];
/* Janji kerja: dipaparkan di laman dan dipakai dalam pengurusan */
const DEPOSIT=50, PUSINGAN=2;
const JANJI=[
 ['Masa siap','Hari bekerja dikira selepas semua bahan diterima: logo, gambar, harga dan ayat.'],
 ['Pembetulan',`${PUSINGAN} pusingan pembetulan untuk setiap website. Perubahan selepas itu diberitahu harganya dulu.`],
 ['Bayaran',`Deposit ${DEPOSIT}% untuk bermula. Baki dibayar selepas anda setuju dan sebelum laman dibuka.`],
];
const JAGA={rm:89,isi:'Tukar harga, gambar dan ayat bila perlu, semakan berkala, salinan simpanan setiap bulan dan jawapan terus di WhatsApp.'};

const TENTANG={ayat:['Anda berurusan terus dengan orang yang membina website anda, dari perbincangan pertama sampai laman dibuka. Setiap laman kami cuba di telefon dulu, dan yang menyusahkan kami buang.']};

/* Tersembunyi sampai ada ulasan sebenar: {nama:'...',bisnes:'...',ayat:'...'} */
const ULASAN=[];

const SOALAN=[
 ['Boleh lain daripada yang ada dalam katalog?','Boleh, dan memang sepatutnya. Katalog menunjukkan mutu kerja. Website anda direka ikut bisnes anda sendiri.'],
 ['Ada bayaran lain selepas siap?','Nama domain dibayar setiap tahun kepada syarikat domain. Database untuk pakej Pro dan Business boleh mula percuma, dan ada pelan berbayar bila bisnes makin sibuk. Penjagaan bulanan ialah pilihan.'],
 ['Macam mana bayaran online berfungsi?','Akaun payment gateway dibuka atas nama bisnes anda, jadi duit masuk terus kepada anda. Biasanya anda perlukan SSM dan akaun bank bisnes. Caj setiap transaksi ditetapkan oleh syarikat gateway dan ditanggung oleh bisnes anda. Kami bantu sambungkan.'],
 ['Saya dapat mesej setiap kali ada tempahan?','Dalam Starter dan Plus, pelanggan sendiri menghantar tempahan ke WhatsApp anda. Dalam Pro dan Business, tempahan terus masuk ke sistem pengurusan yang dibuka dari telefon. Notifikasi e-mel atau WhatsApp automatik ialah tambahan. WhatsApp automatik ada caj mesej daripada pembekalnya, dan kami beritahu harganya dulu.'],
 ['Boleh guna domain sendiri?','Boleh. Kalau belum ada, beritahu nama yang anda mahu dan kami semak sama ada masih kosong.'],
 ['Apa yang perlu saya sediakan?','Nama bisnes, logo kalau ada, senarai produk atau servis dengan harga, gambar dan nombor WhatsApp.'],
];
