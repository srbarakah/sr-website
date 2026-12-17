# Konsep "gulung": tetamu tarik kad keluar dari sampul, kemudian kertas panjang terbuka dari gulungan. Zaitun.
BIS='<p class="bs" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>'
G=lambda n,c='':f'<img src="../zaitun/{n}.webp" alt=""{f" class={chr(34)}{c}{chr(34)}" if c else ""}>'
KAD=lambda k,e,b='<span class="pr">&nbsp;</span>':f'''{G('muka')}<div class="lb"><span>Majlis perkahwinan</span><b>{e(k['p'])}</b><i>&amp;</i><b>{e(k['l'])}</b><span><em data-hari></em><br><em data-tarikh="p"></em></span>{b}</div>'''
def muka(k,e):
    return f'''<div class="spl" id="spl">{G('s-belakang','sb')}<div class="kd1" id="kdA">{KAD(k,e)}</div>{G('s-poket','sp')}<svg class="ank" viewBox="0 0 26 34" aria-hidden="true"><path d="M5 17l8-8 8 8"/><path d="M5 27l8-8 8 8"/></svg></div>'''
def bahagian(k,e,tel,S):
    return dict(S,
    mj=f'''<section class="mj" id="mj"><div class="kd1" id="kdB">{KAD(k,e,'<button id="pr" class="pr">Senyapkan lagu</button>')}</div></section>''',
    sl=f'''<section class="sl" id="jemput">{G('hias','w hs')}{BIS}<p>{e(k["salam"])}</p><p class="or">{e(k["bapa"])}<br>dan {e(k["ibu"])}</p><p>{e(k["jemput"])}</p><h2>{e(k["pp"])} <i>dan</i> {e(k["lp"])}</h2></section>''',
    masa=f'''<section id="masa"><div class="lk2">{G('lingkar','w')}<p id="tr"></p></div><ol id="mg" aria-hidden="true"></ol><p id="kira"></p><div id="jam4"></div><a class="btn" id="kal" target="_blank" rel="noopener">Simpan dalam kalendar</a></section><section id="aturan"><h2>Atur cara</h2><ul id="at"></ul></section>''',
    lokasi=f'''<section id="lokasi"><div class="bj2"><img src="../zaitun/luar.webp" alt="" id="pmd"></div><h2>{e(k["tempat"])}</h2><p>{e(k["alamat"])}.<br>{e(k["nota"])}</p><div class="kk"><a class="btn" id="wz" target="_blank" rel="noopener">Waze</a><a class="btn g" id="gm" target="_blank" rel="noopener">Google Maps</a></div><p class="tl">Ada soalan? {tel}</p></section>''',
    hadir=f'''<section id="hadir"><div class="rmb" id="rmb">{G('rumbai')}<div><h2>Sahkan<br>kehadiran</h2><p>Beritahu kami berapa orang yang akan datang.</p></div></div><div id="rs"></div></section>''',
    ucapan=f'''<section id="ucapan">{G('burung','w br')}<div class="bk3"><h2>Ucapan tetamu</h2><ul id="uc" tabindex="0"></ul><button class="tx" id="ul"></button></div></section>''',
    kaut=f'''<section id="kaut" class="plus"><button id="sk" aria-label="Buka salam kaut">{G('uncang')}</button><h2>Salam kaut</h2><p>Kehadiran anda sudah cukup. Kalau tetap nak menghulur, tekan uncang ini.</p></section><div class="gl" id="gl"><i></i><button id="trn" aria-label="Buka lagi gulungan"><svg viewBox="0 0 26 34" aria-hidden="true"><path d="M5 17l8 8 8-8"/><path d="M5 7l8 8 8-8"/></svg></button></div>''')
