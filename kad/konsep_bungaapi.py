# Konsep "bungaapi": malam raya di kampung tepi sungai. Tekan, bunga api dilancar dan percikannya membentuk "Selamat Hari Raya". Bunga api terus meletup di belakang kad. Rumah terbuka Aidilfitri.
from konsep_sampul import KETUPAT
def muka(k,e):
    return f'''<div class="kl0" aria-hidden="true"><img class="kti a" src="../bungaapi/ketupat.webp" alt=""><img class="kti b" src="../bungaapi/ketupat.webp" alt=""><img class="kti c" src="../bungaapi/ketupat.webp" alt=""></div><div class="ov"><p class="sk">Jemput beraya</p><p class="tk" id="tk0"></p></div><p class="ar" id="ar">Tekan dan tengok ke langit</p>'''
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
    kaut=s('hub',f'''<h2>Hubungi</h2>{tel if '<p' in tel else TL(nm(k["bapa"]),'0115550188')+TL(nm(k["ibu"]),'0115550199')}''')+f'''<section class="m2" id="akhir"><p class="sk">Dengan ingatan tulus</p><p class="dq">Selamat menyambut Syawal. Semoga raya kita penuh berkat.</p><p class="tn">{e(k["p"])}</p><button class="bt" id="lagi" type="button">Lancar lagi</button></section>''')
