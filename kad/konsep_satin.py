# Konsep "satin": kain satin menutup skrin diikat mutiara; mutiara putus dan jatuh, kain diselak jadi bingkai; tiap bahagian ada bingkai satin, lili kembang, untaian mutiara berayun. Satin Lili.
G=lambda n,c='':f'<img src="../satin/{n}.webp" alt=""{f" class={chr(34)}{c}{chr(34)}" if c else ""}>'
GB=lambda k,i,n,a='':f'<img src="{k["gambar"][i]}" alt="{a}" loading="lazy">' if len(k.get('gambar',[]))>i else f'<img src="../satin/{n}.webp" alt="{a}" loading="lazy">'
def MT(c,*d):
    p=''.join(f'<path d="{x}"/>' for x in d)
    return f'<svg class="mt {c}" viewBox="0 0 200 160" aria-hidden="true"><g class="m1">{p}</g><g class="m2">{p}</g></svg>'
UT=lambda c:MT(c,'M20 6C30 92 150 100 176 20','M36 4C50 66 140 72 160 16')
HR='<span class="hr" aria-hidden="true"></span>'
def ST(i,isi,v='a',c='',sb='l2'):
    lili={'a':G('l1','la')+UT('ua'),'b':G('l1','lb')+UT('ub'),'c':''}[v]
    return f'<section class="st {v} {c}" id="{i}"><div class="rg" aria-hidden="true"></div><div class="hs0" aria-hidden="true">{lili}</div><div class="is">{isi}</div><div class="sb" aria-hidden="true">{G(sb)}</div></section>'
def muka(k,e):
    return f'''<canvas id="kc" aria-hidden="true"></canvas><p class="nm" id="nm">Majlis perkahwinan<b>{e(k['p'])} &amp; {e(k['l'])}</b></p><button class="kr" id="kr" aria-label="Buka kain satin">{G('kerongsang')}<span>{e(k['p'][0])}<i>&amp;</i>{e(k['l'][0])}</span></button><p class="dr" id="dr" hidden></p>'''
def bahagian(k,e,tel,S):
    nb=lambda s:next(w for w in s.split() if w not in('Abdul','Wan'))
    TL=lambda h,n,t:f'<p><b>{e(n)}</b><span>{h}</span><a class="pl1" href="tel:{t}">{t[:3]}-{t[3:6]} {t[6:]}</a></p>'
    return dict(S,
    mj=f'''<section class="st hr1" id="mula"><div class="rg" aria-hidden="true"></div><div class="hs0" aria-hidden="true">{G('l1','la')}{G('l1','lb')}{UT('ua')}{UT('ub')}</div><div class="is"><p>Majlis perkahwinan</p><h2 class="n1">{e(k['p'])}<i>&amp;</i>{e(k['l'])}</h2><p id="tk1"></p><p>{e(k['tempat'])}</p></div><div class="sb" aria-hidden="true">{G('reben')}</div></section>''',
    sl=ST('jemput1',f'''<p class="bs" lang="ar" dir="rtl">ٱلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ ٱللَّٰهِ وَبَرَكَاتُهُ</p><p class="ib">{e(k["bapa"])}<br>dan<br>{e(k["ibu"])}</p><p>{e(k["buka"]).rstrip().removesuffix("kami").rstrip(", ")}, kami {e(k["jemput"])}</p><p class="nn">{e(k["pp"])}</p><p>dan</p><p class="nn">{e(k["lp"])}</p>''','a'),
    masa=ST('masa',f'''<h2>Butiran majlis</h2>{HR}<p id="tr"></p><p id="kira" hidden></p><div id="jam4"></div><a class="pl1" id="kal" target="_blank" rel="noopener">Simpan tarikh</a>''','b','','reben')+ST('aturan',f'''<h2>Atur cara</h2>{HR}<ul id="at"></ul>''','a'),
    lokasi=ST('lokasi',f'''<h2>Lokasi</h2>{HR}<p class="tp">{e(k["tempat"])}</p><p>{e(k["alamat"])}</p><p>{e(k["nota"])}</p><div class="kk"><a class="pl1 g" id="gm" target="_blank" rel="noopener">Google Maps</a><a class="pl1 g" id="wz" target="_blank" rel="noopener">Waze</a></div>''','b','','reben'),
    hadir=ST('gambar',f'''<h2>Galeri</h2>{HR}<div class="gl" id="rel" tabindex="0" aria-label="Gambar pengantin"><figure>{GB(k,0,'g1','Naik tangga besar')}</figure><figure>{GB(k,1,'g2','Ketawa di sofa')}</figure><figure>{GB(k,2,'g3','Tangan dan bunga lili')}</figure><figure>{GB(k,3,'g4','Memandang lampu kota')}</figure></div><div class="tt" id="ttk"></div>''','c','gmb')+ST('rsv',f'''<h2>RSVP</h2>{HR}<p>Beritahu kami siapa yang datang.</p><div id="hadir"><div id="rs"></div></div>''','c','','reben'),
    ucapan=ST('ucapan',f'''<h2>Ucapan</h2>{HR}<ul id="uc"></ul><button class="tx" id="ul"></button>''','a'),
    kaut=ST('kaut',f'''<button id="sk" aria-label="Buka salam kaut">{G('uncang')}</button><h2>Salam kaut</h2><p>Kehadiran anda sudah cukup. Kalau tetap nak menghulur, tekan uncang ini.</p>''','c','','reben')+ST('hub',f'''<h2>Hubungi</h2>{HR}<div class="hb">{tel if '<p' in tel else TL('Bapa pengantin',nb(k['bapa']),'0115550188')+TL('Ibu pengantin',nb(k['ibu']),'0115550199')}</div>''','b')+ST('doa1',f'''<p class="bs" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p><p>Ya Allah, kami memohon Engkau memberkati perkahwinan ini.</p><p>Kurniakan mereka kebahagiaan, sikap saling memahami, dan kasih sayang yang berkekalan.</p><p>Cukupkan rezeki mereka, kuatkan mereka bila diuji, dan jadikan rumah tangga mereka penuh ketenangan.</p><p>Amin.</p>''','a','akhir'))
