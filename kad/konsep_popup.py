# Konsep "popup": buku pop-up kertas. Tekan, kulit buku terangkat dan rumah kampung, pokok kelapa, budak-budak dan bunga berdiri dari halaman. Rumah terbuka Aidilfitri.
from konsep_sampul import KETUPAT
def muka(k,e):
    return f'''<div class="pt" aria-hidden="true"><img class="bku" src="../popup/buku.webp" alt="" fetchpriority="high"><div class="lb" id="lb"><p class="sk">Jemput beraya</p><p class="tk" id="tk0"></p></div><img class="ly kelapa" src="../popup/kelapa.webp" alt=""><img class="ly rumah" src="../popup/rumah.webp" alt=""><img class="ly budak" src="../popup/budak.webp" alt=""><img class="ly bunga" src="../popup/bunga.webp" alt=""><div class="kl"><div class="kd"><p class="k1">Buku raya</p><p class="k2">Rumah<br>Terbuka</p>{KETUPAT}<p class="k3">{e(k["p"])}</p></div></div></div><p class="ar">Buka buku, tengok apa yang keluar</p>'''
def bahagian(k,e,tel,S):
    s=lambda i,isi,c='':f'<section class="sc {c}" id="{i}"><div class="kp">{KETUPAT}{isi}</div></section>'
    TL=lambda nm,t:f'<p class="tl"><b>{e(nm)}</b><a href="tel:{t}">{t[:3]}-{t[3:6]} {t[6:]}</a></p>'
    nm=lambda x:x.split(' binti ')[0].split(' bin ')[0]
    return dict(S,
    mj=f'''<section class="m1" id="mula"><p class="sk">Selamat Hari Raya Aidilfitri</p><h2>Maaf zahir dan batin</h2><p>{e(k["salam"])}.</p><p>{e(k["jemput"])}</p><p class="tn">{e(k["p"])}</p></section>''',
    sl='',
    masa=s('masa','''<h2>Tarikh</h2><p id="tr"></p><p id="kira"></p><a class="bt" id="kal" target="_blank" rel="noopener">Simpan dalam kalendar</a>''')+s('aturan','''<h2>Atur cara</h2><ul id="at"></ul>'''),
    lokasi=s('lokasi',f'''<h2>Lokasi</h2><p class="tp">{e(k["tempat"])}</p><p>{e(k["alamat"])}</p><p class="nt">{e(k["nota"])}</p><div class="kk"><a class="bt" id="wz" target="_blank" rel="noopener">Waze</a><a class="bt g" id="gm" target="_blank" rel="noopener">Google Maps</a></div>'''),
    hadir=s('rsv','''<h2>Sahkan kehadiran</h2><p>Supaya kami tahu berapa ramai.</p><div id="hadir"><div id="rs"></div></div>'''),
    ucapan=s('ucapan','''<h2>Ucapan raya</h2><ul id="uc"></ul><button class="tx" id="ul"></button>'''),
    kaut=s('hub',f'''<h2>Hubungi</h2>{tel if '<p' in tel else TL(nm(k["bapa"]),'0115550188')+TL(nm(k["ibu"]),'0115550199')}''')+f'''<section class="m2" id="akhir"><p class="sk">Dengan ingatan tulus</p><p class="dq">Selamat menyambut Syawal. Semoga raya kita penuh berkat.</p><p class="tn">{e(k["p"])}</p></section>''')
