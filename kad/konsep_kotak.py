# Konsep "kotak": lipatan berikat reben dibuka, kad biru memenuhi skrin, kemudian laman putih yang melukis dirinya. Porselin.
BIS='<p class="bs" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>'
G=lambda n,c='',x='':f'<img src="../porselin/{n}.webp" alt=""{f" class={chr(34)}{c}{chr(34)}" if c else ""}{x}>'
KAD=lambda k,e,b='':f'''{G('muka')}<div class="lb"><span>Majlis perkahwinan</span><b>{e(k['p'])}</b><i>dan</i><b>{e(k['l'])}</b><span data-tarikh="p"></span>{b}</div>'''
def muka(k,e):
    return f'''<div class="ktk" id="ktk"><div class="dlm"></div><div class="kd1" id="kdA">{KAD(k,e,'<span id="prA">Senyapkan lagu</span>')}</div><div class="sy k"><i></i><i></i></div><div class="sy n"><i></i><i></i></div><div class="rb k"><i></i><u></u></div><div class="rb n"><i></i><u></u></div><div class="rb s"></div></div>'''
def bahagian(k,e,tel,S):
    L=' loading="lazy"'
    return dict(S,
    mj=f'''<section class="mj" id="mj"><div class="kd1" id="kdB">{KAD(k,e,'<button id="pr">Senyapkan lagu</button>')}</div></section><button id="trn" aria-label="Skrol ke bawah"><svg viewBox="0 0 26 34" aria-hidden="true"><path d="M5 17l8 8 8-8"/><path d="M5 7l8 8 8-8"/></svg></button>''',
    sl=f'''<section class="sl" id="jemput">{G('sudut','lk sd')}{BIS}<p>{e(k["salam"])}.</p><p>{e(k["buka"])}</p><p class="or">{e(k["bapa"])}<br>dan {e(k["ibu"])}</p><p>{e(k["jemput"])}</p><h2>{e(k["pp"])} <i>dan</i> {e(k["lp"])}</h2></section>''',
    masa=f'''<section id="masa"><div class="pg">{G('pinggan')}<p id="tr"></p></div><p id="kira"></p><div id="jam4"></div><a class="btn" id="kal" target="_blank" rel="noopener">Simpan dalam kalendar</a></section><section id="aturan"><h2>Atur cara</h2><ul id="at"></ul></section>''',
    lokasi=f'''<section id="lokasi"><div class="sg"><i></i></div><h2>{e(k["tempat"])}</h2><p>{e(k["alamat"])}.<br>{e(k["nota"])}</p><div class="kk"><a class="btn" id="wz" target="_blank" rel="noopener">Waze</a><a class="btn g" id="gm" target="_blank" rel="noopener">Google Maps</a></div><p class="tl">Ada soalan? {tel}</p></section>''',
    hadir=f'''<section id="hadir">{G('kalung','lk kl1')}<div class="br"><h2>Sahkan kehadiran</h2><div id="rs"></div></div></section>''',
    ucapan=f'''<section id="ucapan">{G('dahan','lk dh')}<h2>Ucapan tetamu</h2><ul id="uc"></ul><button class="tx" id="ul"></button></section>''',
    kaut=f'''<section id="kaut" class="plus"><button id="sk" aria-label="Buka salam kaut">{G('tempayan','bd')}{G('tempayan','td')}</button><h2>Salam kaut</h2><p>Kehadiran anda sudah cukup. Kalau tetap nak menghulur, tekan tempayan ini.</p></section>''')
