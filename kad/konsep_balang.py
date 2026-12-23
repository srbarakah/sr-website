# Konsep "balang": meja raya dari atas. Tekan, tudung balang diangkat satu-satu. Setiap bahagian kad tersimpan dalam satu balang; tudungnya terbuka bila tetamu sampai atau menekannya. Rumah terbuka Aidilfitri.
TUDUNG=[[0.0,5.27,21.96,10.3],[26.82,0.0,22.48,9.28],[55.73,0.0,22.14,8.54],[81.42,4.69,18.58,10.06]]
DALAM=[[0.0,2.31,94.76,60.81],[4.88,0.0,90.24,50.94],[4.95,0.0,90.11,47.68],[6.14,2.7,93.86,69.59]]
KUIH=['Kuih makmur','Tart nenas','Biskut dahlia','Kuih bangkit']
def muka(k,e):
    t=''.join(f'<img class="td" src="../balang/tudung{i}.webp" alt="" style="left:{x}%;top:{y}%;width:{w}%;--i:{i}">' for i,(x,y,w,h) in enumerate(TUDUNG))
    return f'''<div class="pt" aria-hidden="true"><img src="../balang/tutup.webp" alt="" fetchpriority="high" class="tt"><img src="../balang/buka.webp" alt="" class="bk0">{t}</div><div class="ov"><p class="sk">Jemput datang</p><p class="tk" id="tk0"></p></div>'''
def balang(i,n):
    x,y,w,h=DALAM[i%4]
    return f'<button class="blg" id="b-{n}" aria-expanded="false" aria-controls="i-{n}"><span class="jr"><img src="../balang/balang{i%4}.webp" alt="" loading="lazy"><img class="tdp" src="../balang/tudung{i%4}.webp" alt="" style="left:{x}%;top:{y}%;width:{w}%" loading="lazy"></span><span class="lb">Buka balang {KUIH[i%4].lower()}</span></button>'
def bahagian(k,e,tel,S):
    n=[0]
    def s(i,isi,c=''):
        j=n[0];n[0]+=1
        return f'<section class="sc {c}" id="{i}">{balang(j,i)}<div class="isi" id="i-{i}"><div class="kp">{isi}</div></div></section>'
    TL=lambda nm,t:f'<p class="tl"><b>{e(nm)}</b><a href="tel:{t}">{t[:3]}-{t[3:6]} {t[6:]}</a></p>'
    nm=lambda x:x.split(' binti ')[0].split(' bin ')[0]
    return dict(S,
    mj=f'''<section class="m1" id="mula"><p class="sk">Selamat Hari Raya</p><h2>Maaf zahir dan batin</h2><p>Ada enam balang atas meja. Setiap satu simpan satu perkara tentang hari raya kami. Skrol, tudungnya terbuka sendiri.</p></section>''',
    sl=s('jemput',f'''<h2>Jemputan</h2><p>{e(k["salam"])}.</p><p>{e(k["jemput"])}</p><p class="tn">{e(k["p"])}</p>'''),
    masa=s('masa','''<h2>Bila</h2><p id="tr"></p><p id="kira"></p><ul id="at"></ul><a class="bt" id="kal" target="_blank" rel="noopener">Simpan dalam kalendar</a>'''),
    lokasi=s('lokasi',f'''<h2>Rumah kami</h2><p class="tp">{e(k["tempat"])}</p><p>{e(k["alamat"])}</p><p class="nt">{e(k["nota"])}</p><div class="kk"><a class="bt" id="wz" target="_blank" rel="noopener">Waze</a><a class="bt g" id="gm" target="_blank" rel="noopener">Google Maps</a></div>'''),
    hadir=s('rsv','''<h2>Siapa nak datang?</h2><p>Beritahu kami berapa orang, supaya kuih cukup.</p><div id="hadir"><div id="rs"></div></div>'''),
    ucapan=s('ucapan','''<h2>Ucapan raya</h2><ul id="uc"></ul><button class="tx" id="ul"></button>'''),
    kaut=s('hub',f'''<h2>Hubungi kami</h2><p>Tak jumpa rumah? Telefon je.</p>{tel if '<p' in tel else TL(nm(k["bapa"]),'0115550188')+TL(nm(k["ibu"]),'0115550199')}''')+f'''<section class="m2" id="akhir"><p class="sk">Dari kami sekeluarga</p><p class="dq">Kosongkan perut, kami sediakan meja.</p><p class="tn">{e(k["p"])}</p></section>''')
