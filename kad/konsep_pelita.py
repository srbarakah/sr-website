# Konsep "pelita": malam raya di rumah kayu. Tekan untuk nyalakan pelita satu demi satu, kemudian skrol berjalan naik ke rumah dan masuk ke ruang tamu. Rumah terbuka Aidilfitri.
def muka(k,e):
    return '''<p class="pk">Rumah terbuka Aidilfitri</p><p class="tk" id="tk0"></p>'''
def atas(k,e):
    return '''<div id="lt" aria-hidden="true"><div class="pt" id="pt"><img class="gl" src="../pelita/gelap.webp" alt="" fetchpriority="high"><img class="tr" id="tr0" src="../pelita/terang.webp" alt=""><div class="api" id="api"></div><img class="dl" id="dl" src="../pelita/dalam.webp" alt="" loading="lazy"></div><div class="lm" id="lm"></div></div>'''
def bahagian(k,e,tel,S):
    s=lambda i,isi,c='':f'<section class="sc {c}" id="{i}"><div class="kp">{isi}</div></section>'
    TL=lambda n,t:f'<p class="tl"><b>{e(n)}</b><a href="tel:{t}">{t[:3]}-{t[3:6]} {t[6:]}</a></p>'
    return dict(S,
    mj='<div class="jarak" id="jalan" aria-hidden="true"></div>'+s('mula',f'''<p class="ss">Selamat Hari Raya Aidilfitri</p><h2>Maaf zahir dan batin</h2><p class="tk" id="tk1"></p>''','m1'),
    sl=s('jemput',f'''<p>{e(k["salam"])}.</p><p>Raya tak lengkap kalau tak berjumpa. {e(k["jemput"])}</p><p class="tn">{e(k["p"])}</p>'''),
    masa=s('masa','''<h2>Bila</h2><p id="tr"></p><p id="kira"></p><a class="bt" id="kal" target="_blank" rel="noopener">Simpan dalam kalendar</a>''')+s('aturan','''<h2>Sepanjang hari</h2><ul id="at"></ul>'''),
    lokasi=s('lokasi',f'''<h2>Rumah kami</h2><p class="tp">{e(k["tempat"])}</p><p>{e(k["alamat"])}</p><p class="nt">{e(k["nota"])}</p><div class="kk"><a class="bt" id="wz" target="_blank" rel="noopener">Waze</a><a class="bt g" id="gm" target="_blank" rel="noopener">Google Maps</a></div>'''),
    hadir=s('rsv','''<h2>Siapa nak datang?</h2><p>Beritahu kami berapa orang, supaya rendang cukup.</p><div id="hadir"><div id="rs"></div></div>'''),
    ucapan=s('ucapan','''<h2>Ucapan raya</h2><ul id="uc"></ul><button class="tx" id="ul"></button>'''),
    kaut=s('hub',f'''<h2>Sesat jalan?</h2><p>Telefon je, kami datang ambil di simpang.</p>{tel if '<p' in tel else TL(k["bapa"].split(' bin ')[0].split(' binti ')[0],'0115550188')+TL(k["ibu"].split(' binti ')[0].split(' bin ')[0],'0115550199')}''')+s('akhir',f'''<p class="ss">Dari kami sekeluarga</p><p class="dq">Selamat hari raya. Kalau ada salah silap sepanjang tahun, kami minta maaf.</p><p class="tn">{e(k["p"])}</p>''','m2'))
