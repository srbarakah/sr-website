# Menjana semua kad contoh dan senarai.js. Jalankan dalam folder kad: python3 bina.py
# Kad pelanggan: tambah satu masukan dalam PELANGGAN (lihat README), guna mana-mana rekaan.
import json,html,os
V=4
P=lambda i,w=1200:f'https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&amp;cs=tinysrgb&amp;w={w}'
SLOT=['11 pagi hingga 12:30','12:30 hingga 2 petang','2 hingga 4 petang'];ATUR=[['11 pagi','Jamuan bermula'],['12:30 tengah hari','Ketibaan pengantin'],['1 petang','Makan beradab'],['4 petang','Majlis bersurai']]
MALAM=dict(slot=['7 hingga 8 malam','8 hingga 9 malam','9 hingga 10 malam'],atur=[['7 malam','Ketibaan tetamu'],['8 malam','Pengantin masuk'],['8:30 malam','Makan malam'],['10 malam','Majlis bersurai']],jam='7 hingga 10 malam',mula=19,tamat=22)
A=lambda x,**k:{**dict(slot=SLOT,atur=ATUR,jam='11 pagi hingga 4 petang',mula=11,tamat=16,salam='Assalamualaikum dan salam sejahtera',buka='Dengan penuh kesyukuran, kami',jemput='menjemput anda sekeluarga ke majlis perkahwinan anakanda kami'),**x,**k}
img=lambda i,w=1200,c='p',a='':f'<img class="{c}" src="{P(i,w)}" alt="{a}" fetchpriority="high">'
# rekaan: nama, ayat katalog, fail fon, butang, pembuka, gambar kedua, susunan, warna tema
R={
'kahwin':dict(nama='Tingkap',cara='Daun tingkap rumah kampung terbuka ke luar.',fon='rosarivo',btn='Buka tingkap',tema='#1b1c21',amp='&amp;',muka='<div id="tg" aria-hidden="true"><div class="dl">'+img(9709338,1500)+'</div><div class="dn k"></div><div class="dn n"></div></div>',g=[(9709535,'Pengantin bersandar di tingkap rumah kampung')]),
'lampu':dict(nama='Lampu',cara='Malam gelap, kemudian lampu dewan menyala.',fon='marcellus',btn='Pasang lampu',tema='#0f131c',amp='&amp;',muka='<div class="lt" id="tg">'+img(35629384,1800)+'</div>',g=[],susun='masa sl lokasi hadir ucapan kaut'),
'senja':dict(nama='Senja',cara='Pandangan beralih dari laut ke pengantin.',fon='fraunces',btn='Kalih pandangan',tema='#2a2438',amp='dan',muka='<div class="lt" id="tg">'+img(11965412,1800)+'</div>',g=[],susun='sl masa lokasi hadir ucapan kaut'),
'gerbang':dict(nama='Gerbang',cara='Masuk melalui gerbang masjid.',fon='amiri',btn='Masuk',tema='#dfe8ea',amp='dan',muka='<div class="lt" id="tg">'+img(29849656,900)+'<div class="ar">'+img(39367590,1200)+'</div></div>',g=[],awal='<p class="bs" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>'),
'sampul':dict(nama='Sampul',cara='Kad ditarik keluar dari sampul bermeterai.',fon='pinyon',btn='Buka sampul',tema='#e3e2e6',amp='&amp;',muka='<div class="lt" id="tg"><div class="ft">'+img(37930316,900)+'</div><div class="sp"></div></div>',g=[(12875819,'Pengantin menunjukkan cincin')],awal='<p class="kp">Kepada <span data-nama>tuan dan puan</span>,</p>'),
'langsir':dict(nama='Langsir',cara='Langsir diselak, cahaya pagi masuk.',fon='italiana',btn='Selak langsir',tema='#f4f3ef',amp='&amp;',muka='<div class="lt" id="tg">'+img(12804681,1200)+'<div class="kn a"></div><div class="kn b"></div></div>',g=[]),
'palma':dict(nama='Palma',cara='Daun palma menyisih ke tepi.',fon='yeseva',btn='Selak daun',tema='#0f3327',amp='&amp;',muka='<div class="lt" id="tg"><div class="gb">'+img(10258486,1500)+'</div>'+''.join(f'<i class="d{n}"></i>' for n in range(1,7))+'</div>',g=[],susun='sl lokasi masa hadir ucapan kaut'),
'pintu':dict(nama='Pintu Merah',cara='Pintu berkepala singa dibuka ke dalam.',fon='playfair',btn='Buka pintu',tema='#7d1a12',amp='&amp;',muka='<div class="lt" id="tg">'+img(18573869,1400)+'<div class="dn k"></div><div class="dn n"></div></div>',g=[],awal='<p class="xi" aria-hidden="true">囍</p>'),
'potret':dict(nama='Potret',cara='Gambar segera yang muncul perlahan-lahan.',fon='caveat',btn='Goncang gambar',tema='#cfdfee',amp='&amp;',muka='<div class="lt" id="tg"><figure class="c1">'+img(12909027,900)+'</figure><figure class="c2">'+img(12908954,700)+'</figure><figure class="c3">'+img(12908954,900)+'</figure></div>',g=[]),
'majalah':dict(nama='Majalah',cara='Kulit majalah diselak ke halaman pertama.',fon='anton',btn='Selak muka surat',tema='#ffffff',amp='&amp;',muka='<div class="lt" id="tg"><div class="dlm"><b data-nombor></b><p data-tarikh="p"></p>'+img(10850822,1400,'t')+'</div><div class="kt">'+img(10850822,1400)+'<p class="b1">Keluaran khas<br><span data-tarikh="p"></span></p><p class="b2">Jamuan, pelamin<br>dan siapa yang datang</p></div></div>',g=[],susun='masa sl lokasi hadir ucapan kaut'),
'genggam':dict(nama='Genggam',cara='Tekan dan tahan sampai warna penuh. Tanpa wajah.',fon='spectral-300',btn='Tekan dan tahan',tema='#16181d',amp='dan',tahan=1,muka='<div class="lt">'+img(15756058,1600)+'</div>',g=[],susun='sl masa lokasi hadir ucapan kaut'),
}
K={
'kahwin':A(dict(p='Aina',l='Luqman',pp='Aina Sofea',lp='Luqman Hakim',bapa='Razak bin Osman',ibu='Normah binti Salleh',tempat='Rumah pengantin perempuan',alamat='Kampung Talang, 33000 Kuala Kangsar, Perak',peta='Kampung Talang, Kuala Kangsar, Perak',nota='Kereta boleh diletakkan di padang sebelah surau.')),
'lampu':A(dict(p='Hani',l='Zikri',pp='Hani Raihana',lp='Ahmad Zikri',bapa='Mokhtar bin Yusof',ibu='Rohana binti Karim',tempat='Dewan Seri Tanjung',alamat='Jalan Kolam, 81100 Johor Bahru, Johor',peta='Johor Bahru, Johor',nota='Parkir di tingkat bawah, percuma untuk tetamu.'),**MALAM),
'senja':A(dict(p='Mira',l='Faris',pp='Mira Adlina',lp='Faris Haikal',bapa='Zainal bin Harun',ibu='Suriani binti Daud',tempat='Tepi Pantai Teluk Cempedak',alamat='Teluk Cempedak, 25050 Kuantan, Pahang',peta='Teluk Cempedak, Kuantan',nota='Bawa selipar. Majlis di atas pasir.'),**{**MALAM,'slot':['5 hingga 6 petang','6 hingga 7 petang','7 hingga 8 malam'],'atur':[['5 petang','Minuman petang'],['6:30 petang','Pengantin tiba'],['7:10 malam','Matahari terbenam'],['8 malam','Majlis bersurai']],'jam':'5 petang hingga 8 malam','mula':17,'tamat':20}),
'gerbang':A(dict(p='Nadia',l='Irfan',pp='Nadia Husna',lp='Muhammad Irfan',bapa='Abdul Halim bin Saad',ibu='Zaleha binti Musa',tempat='Masjid Jamek Al-Hidayah',alamat='Seksyen 13, 40100 Shah Alam, Selangor',peta='Seksyen 13, Shah Alam',nota='Akad nikah di ruang utama, jamuan di laman masjid.',jemput='menjemput anda sekeluarga ke majlis akad nikah dan walimatulurus anakanda kami'),atur=[['9 pagi','Akad nikah'],['11 pagi','Jamuan bermula'],['12:30 tengah hari','Ketibaan pengantin'],['3 petang','Majlis bersurai']],slot=['9 hingga 11 pagi','11 pagi hingga 1 petang','1 hingga 3 petang'],jam='9 pagi hingga 3 petang',mula=9,tamat=15),
'sampul':A(dict(p='Dewi',l='Arman',pp='Dewi Lestari',lp='Arman Danial',bapa='Suhaimi bin Latif',ibu='Kartini binti Ahmad',tempat='Dewan Komuniti Bukit Baru',alamat='Bukit Baru, 75150 Melaka',peta='Bukit Baru, Melaka',nota='Pintu masuk dari Jalan Muzaffar Shah.',buka='Kami',jemput='berbesar hati menjemput ke majlis perkahwinan anakanda kami')),
'langsir':A(dict(p='Sarah',l='Hafiz',pp='Sarah Nabila',lp='Hafiz Imran',bapa='Roslan bin Hamid',ibu='Faridah binti Omar',tempat='Rumah Anggerik',alamat='Bukit Damansara, 50490 Kuala Lumpur',peta='Bukit Damansara, Kuala Lumpur',nota='Ada ruang solat dan bilik menyusu di tingkat atas.')),
'palma':A(dict(p='Husna',l='Amir',pp='Husna Aqilah',lp='Amir Syafiq',bapa='Kamarul bin Idris',ibu='Salbiah binti Taib',tempat='Laman Pak Andak',alamat='Jalan Sungai Dua, 14300 Nibong Tebal, Pulau Pinang',peta='Nibong Tebal, Pulau Pinang',nota='Majlis di bawah kanopi. Pakaian ringan dialu-alukan.')),
'pintu':A(dict(p='Mei Ling',l='Wei Jie',pp='Tan Mei Ling',lp='Lim Wei Jie',bapa='Tan Boon Seng',ibu='Goh Siew Lan',tempat='Restoran Laut Timur',alamat='Jalan Dato Keramat, 10150 George Town, Pulau Pinang',peta='George Town, Pulau Pinang',nota='Jamuan sepuluh hidangan. Beritahu kami jika anda vegetarian.',salam='Dengan gembira, kami sekeluarga',buka='',jemput='menjemput anda ke jamuan perkahwinan anak kami',umum=1),**MALAM),
'potret':A(dict(p='Fatin',l='Azlan',pp='Fatin Najwa',lp='Azlan Shah',bapa='Mazlan bin Dollah',ibu='Hasnah binti Ali',tempat='Padang Kampung Labis',alamat='Labis, 85300 Segamat, Johor',peta='Labis, Johor',nota='Ada sudut gambar. Datang dengan senyuman.',salam='Hai! Assalamualaikum',buka='Kami berdua nak kahwin. Keluarga kami,',jemput='jemput semua datang makan')),
'majalah':A(dict(p='Raudhah',l='Syakir',pp='Raudhah Izzati',lp='Syakir Aiman',bapa='Nordin bin Samad',ibu='Maznah binti Isa',tempat='Galeri Kilang Lama',alamat='Jalan Hang Kasturi, 50050 Kuala Lumpur',peta='Jalan Hang Kasturi, Kuala Lumpur',nota='Dekat LRT Pasar Seni, lima minit berjalan.')),
'genggam':A(dict(p='Yana',l='Idris',pp='Nur Yana',lp='Idris Haqimi',bapa='Baharom bin Nik',ibu='Wan Aminah binti Wan Daud',tempat='Rumah Tok Ayah',alamat='Kampung Laut, 16100 Kota Bharu, Kelantan',peta='Kota Bharu, Kelantan',nota='Ikut papan tanda hitam dari simpang masjid.')),
}
NM=lambda n,u:n if u else next(w for w in n.split() if w not in('Abdul','Wan'))
TEL=lambda k:f'<a href="tel:0115550188">{NM(k["bapa"],k.get("umum"))}, 011-555 0188</a> atau <a href="tel:0115550199">{NM(k["ibu"],k.get("umum"))}, 011-555 0199</a>'
def laman(slug,k,kod='',tarikh='',fail='index.html',asas=0,tel=''):
    r=R[slug];e=html.escape
    S=dict(
     sl=f'<section class="sl">{r.get("awal","")}<p class="sm">{e(k["salam"])}</p>{"<p>"+e(k["buka"])+"</p>" if k["buka"] else ""}<p class="or">{e(k["bapa"])}<br>dan {e(k["ibu"])}</p><p>{e(k["jemput"])}</p><h2>{e(k["pp"])} <i>dan</i> {e(k["lp"])}</h2></section>',
     masa='<section id="masa"><p id="tr"></p><p id="kira"></p><ul id="at"></ul><a class="btn g" id="kal" target="_blank" rel="noopener">Simpan dalam kalendar</a></section>'+''.join(f'<figure class="plus"><img src="{P(i)}" alt="{a}" loading="lazy"></figure>' for i,a in r['g']),
     lokasi=f'<section id="lokasi"><h2>{e(k["tempat"])}</h2><p>{e(k["alamat"])}. {e(k["nota"])}</p><div class="kk"><a class="btn" id="wz" target="_blank" rel="noopener">Buka Waze</a><a class="btn g" id="gm" target="_blank" rel="noopener">Google Maps</a></div><p class="tl">Ada soalan? {tel or TEL(k)}</p></section>',
     hadir='<section id="hadir"><h2>Sahkan kehadiran</h2><div id="rs"></div></section>',
     ucapan='<section id="ucapan"><h2>Ucapan tetamu</h2><ul id="uc"></ul><button class="tx" id="ul"></button></section>',
     kaut='<section id="kaut"><h2>Salam kaut</h2><p>Kehadiran anda sudah cukup. Kalau tetap nak menghulur, boleh guna QR pengantin.</p><button class="btn g" id="sk">Tunjuk QR</button></section>')
    J={x:k[x] for x in('p','l','alamat','peta','slot','atur','jam','mula','tamat')};J['r']=slug
    for x in('umum',):
        if k.get(x):J[x]=1
    if r.get('tahan'):J['tahan']=1
    if kod:J.update(kod=kod,tarikh=tarikh)
    if asas:J['asas']=1
    css='gaya.css' if slug=='kahwin' else '../enjin/asas.css?v=%d"><link rel="stylesheet" href="gaya.css'%V
    h=f'''<!DOCTYPE html>
<html lang="ms" data-r="{slug}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(k["p"])} dan {e(k["l"])}</title><meta name="description" content="Jemputan majlis perkahwinan {e(k["p"])} dan {e(k["l"])}{"" if kod else " (kad contoh)"}."><meta name="robots" content="noindex"><meta name="theme-color" content="{r["tema"]}"><link rel="preconnect" href="https://images.pexels.com"><link rel="preload" href="../../f/{r["fon"]}.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="{css}?v={V}"></head><body>
{"" if kod else f'<p class="jl">Rekaan {r["nama"]}<span id="jp"></span>. <a href="../#rekaan">Tengok rekaan lain</a></p>'}
<section id="muka">{r["muka"]}<h1>{e(k["p"])} <i>{r["amp"]}</i> {e(k["l"])}</h1><div class="bw"><p id="utk">Majlis perkahwinan</p><button class="btn" id="bk">{r["btn"]}</button></div></section>
<main id="isi">{chr(10).join(S[x] for x in r.get("susun","sl masa lokasi hadir ucapan kaut").split())}
<dialog id="dk" aria-labelledby="dkt"><h3 id="dkt">QR pengantin</h3><p>Dalam kad sebenar, kod QR bank pengantin dipaparkan di sini. Duit masuk terus ke akaun pengantin.</p><button class="btn" data-tt>Tutup</button></dialog>
<footer><p>Kad oleh <a href="../">SR Creative.ai</a></p>{"" if kod else '<p>Nama dan tempat ialah rekaan untuk contoh. Gambar dari Pexels. <a data-urus href="#">Halaman pengantin</a></p>'}</footer></main>
<nav id="bar" aria-label="Kad"><a href="#masa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/></svg>Masa</a><a href="#lokasi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 00-14 0c0 4.800 7 11 7 11zM12 8a2 2 0 100 4 2 2 0 000-4"/></svg>Lokasi</a><a href="#hadir"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM8 12l3 3 5-6"/></svg>RSVP</a><button id="mz" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z"/></svg><span>Lagu</span></button></nav>
<script>window.KAD={json.dumps(J,ensure_ascii=False).replace("</","<"+chr(92)+"/")}</script>{'<script src="../../pakej.js?v=6"></script><script src="../../tetapan.js?v=17"></script>' if kod else ''}<script src="../enjin/data.js?v={V}"></script><script src="../enjin/enjin.js?v={V}"></script></body></html>
'''
    d=kod or slug;os.makedirs(d,exist_ok=True)
    if kod:h=h.replace('href="gaya.css',f'href="../{slug}/gaya.css')
    open(f'{d}/{fail}','w').write(h)
for s in R:laman(s,K[s])
laman('kahwin',K['kahwin'],fail='asas.html',asas=1)
PELANGGAN=[('ujian-sr','kahwin',K['kahwin'],'2027-02-20','')]  # contoh: ('kod-kad','senja',A(dict(p=...)),'2027-02-20','<a href="tel:...">...</a>')
for kod,s,k,t,tel in PELANGGAN:laman(s,k,kod,t,tel=tel)
open('senarai.js','w').write('/* dijana oleh bina.py */\nconst REKAAN='+json.dumps([dict(r=s,nama=R[s]['nama'],cara=R[s]['cara'],p=K[s]['p'],l=K[s]['l'],alamat=K[s]['alamat'],slot=K[s]['slot'],umum=K[s].get('umum',0)) for s in R],ensure_ascii=False)+';\n')
