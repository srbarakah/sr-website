# Konsep "sampul": sampul duit raya hijau emas. Tekan, penutupnya terbuka dan kad ditarik keluar. Bahagian kad seperti kad-kad kecil dalam sampul. Rumah terbuka Aidilfitri.
KETUPAT='<svg class="kt" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 37 20 20 37 3 20Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11.5 11.5 28.5 28.5M28.5 11.5 11.5 28.5M15.7 7.3 32.7 24.3M24.3 7.3 7.3 24.3M7.3 15.7 24.3 32.7M32.7 15.7 15.7 32.7" stroke="currentColor" stroke-width="1"/></svg>'
def muka(k,e):
    return f'''<div class="pt" aria-hidden="true"><img class="tt" src="../sampul/tutup.webp" alt="" fetchpriority="high"><img class="bk0" src="../sampul/buka.webp" alt=""><div class="kd" id="kd"><p class="sk">Jemput beraya</p>{KETUPAT}<p class="kn">{e(k["p"])}</p><p class="kt0" id="kt0"></p></div><img class="dp" src="../sampul/depan.webp" alt=""></div><p class="tp0">Ada sampul untuk anda</p><div class="ov"><p class="sk">Salam Aidilfitri</p><p class="tk" id="tk0"></p></div>'''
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
