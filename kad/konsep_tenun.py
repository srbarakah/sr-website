# Konsep "tenun": gulungan songket terbentang, torak menenun nama dengan benang emas, kain ditenun baris demi baris ikut skrol. Sutera Songket.
G=lambda n,c='':f'<img src="../sutera/{n}.webp" alt=""{f" class={chr(34)}{c}{chr(34)}" if c else ""}>'
GS=lambda k:[(k['gambar'][i] if len(k.get('gambar',[]))>i else f'../sutera/g{i+1}.webp') for i in range(4)]
AL=['Berjalan di serambi istana','Ketawa di bangku kayu','Tangan memegang songket','Melihat kain di alat tenun']
KP='<div class="kp" aria-hidden="true"><i class="rb"></i><i class="jl1"></i><i class="rb t"></i></div>'
JL='<div class="kp" aria-hidden="true"><i class="jl1"></i></div>'
KA=lambda i,isi,c='':f'<section class="ka {c}" id="{i}">{isi}</section>'
def muka(k,e):
    return f'''<div class="ls" aria-hidden="true"></div><div class="tb" id="tb" aria-hidden="true"><div class="tb0"></div></div><div class="gl0" id="gl0" aria-hidden="true">{G('gulung')}</div><div class="pm" id="pm"><p>Majlis perkahwinan</p><p class="n0">{e(k['p'])} &amp; {e(k['l'])}</p><p class="dr" id="dr" hidden></p></div>'''
def bahagian(k,e,tel,S):
    nb=lambda s:next(w for w in s.split() if w not in('Abdul','Wan'))
    TL=lambda h,n,t:f'<p><span><b>{e(n)}</b>{h}</span><a class="pl1" href="tel:{t}">{t[:3]}-{t[3:6]} {t[6:]}</a></p>'
    wr=''.join(f'<span><i style="background:{h}"></i>{e(n)}</span>' for h,n in k.get('warna',[]))
    return dict(S,
    mj=f'''<section class="ka hr1" id="mula"><div class="kp a" aria-hidden="true"><i class="jl1"></i><i class="rb t"></i></div><p class="ut">Walimatulurus</p><h2 class="sr">{e(k['p'])} &amp; {e(k['l'])}</h2><canvas id="kn" data-p="{e(k['p'])}" data-l="{e(k['l'])}" aria-hidden="true"></canvas><p class="ut" id="tk1"></p><img class="tr0" id="tr0" src="../sutera/torak.webp" alt=""><div class="kp b" aria-hidden="true"><i class="rb"></i></div></section>''',
    sl=JL+KA('jemput1',f'''<p class="bs" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p><p>{e(k["salam"])}</p><p class="ib">{e(k["bapa"])}<br>dan<br>{e(k["ibu"])}</p><p>{e(k["buka"]).rstrip().removesuffix("kami").rstrip(", ")}, kami {e(k["jemput"])}</p><p class="nn">{e(k["pp"])}</p><p>dan</p><p class="nn">{e(k["lp"])}</p>'''),
    masa=KP+KA('masa',f'''<h2>Tarikh majlis</h2><p id="tr"></p><p id="kira" hidden></p><div id="jam4"></div><a class="pl1" id="kal" target="_blank" rel="noopener">Simpan tarikh</a>''')+JL+KA('aturan',f'''<h2>Atur cara</h2><ul id="at"></ul>'''),
    lokasi=KP+KA('lokasi',f'''<h2>Lokasi</h2><p class="tp">{e(k["tempat"])}</p><p>{e(k["alamat"])}</p><div class="kk"><a class="pl1 g" id="gm" target="_blank" rel="noopener">Google Maps</a><a class="pl1 g" id="wz" target="_blank" rel="noopener">Waze</a></div><p>{e(k["nota"])}</p>{f'<div class="wr">{wr}</div>' if wr else ''}'''),
    hadir=JL+f'''<section class="ka gmb" id="gambar"><h2>Galeri</h2><div class="bl">{''.join(f'<button aria-expanded="{"true" if i==1 else "false"}" aria-label="{a}"><img src="{x}" alt="{a}" loading="lazy"></button>' for i,(x,a) in enumerate(zip(GS(k),AL)))}</div></section>'''+KP+KA('rsv',f'''<h2>Kehadiran</h2><p>Beritahu kami siapa yang datang.</p><div id="hadir"><div id="rs"></div></div>'''),
    ucapan=JL+KA('ucapan',f'''<h2>Ucapan tetamu</h2><ul id="uc"></ul><button class="tx" id="ul"></button>'''),
    kaut=KP+KA('kaut',f'''<button id="sk" aria-label="Buka salam kaut">{G('tepak')}</button><h2>Salam kaut</h2><p>Kehadiran anda sudah cukup. Kalau tetap nak menghulur, tekan tepak ini.</p>''')+JL+KA('hub',f'''<h2>Hubungi</h2><div class="hb">{tel if '<p' in tel else TL('Bapa pengantin',nb(k['bapa']),'0115550188')+TL('Ibu pengantin',nb(k['ibu']),'0115550199')}</div>''')+KP+KA('doa1','''<p class="dq">Semoga kasih mereka seperti songket ini: ditenun dengan sabar, kuat kerana bersilang, dan makin berharga bila disimpan lama.</p>''')+f'''<div class="alat" id="alat" aria-hidden="true"><div class="ls2"></div><div class="ss"></div>{G('torak','tr1')}</div>''')
