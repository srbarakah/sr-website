# Konsep "meja": sampul dibuka, barang jatuh satu-satu atas kain. Digunakan oleh Bunga Raya.
BIS='<p class="bs" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>'
G=lambda n,c='',a='':f'<img src="../raya/{n}.webp" alt="{a}"{f" class={c}" if c else ""}>'
KAD=lambda k,e:f"{G('renda')}<div><span>Majlis<br>perkahwinan</span><b>{e(k['p'])}</b><i>&amp;</i><b>{e(k['l'])}</b></div>"
# gambar sebenar pengantin: isi gambar=[bingkai,polaroid] dalam K
GB=lambda k,i,n:f'<img src="{k["gambar"][i]}" alt="">' if len(k.get('gambar',[]))>i else G(n)
def muka(k,e):
    return f'''<div class="sm3" id="smp"><img class="sd1" src="../raya/s-dalam.webp" alt=""><img class="pb" src="../raya/s-buka.webp" alt=""><div class="rn" id="rnA">{KAD(k,e)}</div><img class="sd2" src="../raya/s-poket.webp" alt=""><img class="pl1" src="../raya/s-penutup.webp" alt=""><span class="mhr"><img src="../enjin/mohor-merah.webp" alt=""><b>{e(k['p'][0])}{e(k['l'][0])}</b></span></div>'''
def bahagian(k,e,tel,S):
    hero=f'''<section class="mj" id="mj">
<div class="b lln" style="--d:9">{G('lilin')}</div>
<div class="b mtr" style="--d:4">{G('mutiara')}</div>
<div class="b tkt" style="--d:3"><span>Simpan tarikh</span><b data-tarikh="r"></b><span data-hari></span></div>
<div class="b rn" id="rnB" style="--d:0">{KAD(k,e)}</div>
<div class="b bkg" style="--d:1"><span class="gb">{GB(k,0,'gambar')}</span>{G('bingkai')}</div>
<div class="b bg1" style="--d:5">{G('bunga')}</div>
<button class="b prg" id="pr" aria-label="Main atau senyapkan lagu" style="--d:2">{G('piring')}<span>Tekan untuk lagu</span></button>
<div class="b ft" style="--d:6"><span class="gb">{GB(k,1,'dewan')}</span>{G('foto')}<b>Hari kami</b></div>
<div class="b cn" style="--d:7">{G('cincin')}</div>
<div class="b rsv" style="--d:8">{G('s-tutup')}<span class="mhr"><img src="../enjin/mohor-merah.webp" alt=""><b>{e(k['p'][0])}{e(k['l'][0])}</b></span></div>
<div class="b bg2" style="--d:10">{G('bunga')}</div>
</section><button id="trn" aria-label="Skrol ke bawah"><svg viewBox="0 0 26 34" aria-hidden="true"><path d="M5 17l8 8 8-8"/><path d="M5 7l8 8 8-8"/></svg></button>'''
    sl=f'''<section class="sl" id="jemput">{G('bujur','bj')}<div class="is">{BIS}<p>{e(k["salam"])}</p><p class="or">{e(k["bapa"])}<br>dan {e(k["ibu"])}</p><p>{e(k["jemput"])}</p><h2>{e(k["pp"])} <i>dan</i> {e(k["lp"])}</h2></div></section>'''
    masa='''<section id="masa"><div class="kr"><p id="tr"></p><div id="kld" aria-hidden="true"></div></div><p id="kira"></p><div id="jam4"></div><a class="btn" id="kal" target="_blank" rel="noopener">Simpan dalam kalendar</a></section><section id="aturan"><div class="tr1" aria-hidden="true"></div><div class="tr2" aria-hidden="true"></div><h2>Atur cara</h2><ul id="at"></ul></section>'''
    lokasi=f'''<section id="lokasi"><div class="lk"><img class="sd1" src="../raya/s-dalam.webp" alt=""><img class="pb" src="../raya/s-buka.webp" alt=""><div class="kr kd"><h2>{e(k["tempat"])}</h2><p>{e(k["alamat"])}.</p><p>{e(k["nota"])}</p><div class="kk"><a class="btn" id="wz" target="_blank" rel="noopener">Waze</a><a class="btn g" id="gm" target="_blank" rel="noopener">Google Maps</a></div></div><img class="sd2" src="../raya/s-poket.webp" alt=""></div><p class="tl">Ada soalan? {tel}</p></section>'''
    hadir=f'''<section id="hadir">{G('reben','rb')}<div class="kr"><h2>Sahkan kehadiran</h2><div id="rs"></div></div></section>'''
    ucapan=f'''<section id="ucapan">{G('bunga','bu')}<h2>Ucapan tetamu</h2><ul id="uc"></ul><button class="tx" id="ul"></button></section>'''
    kaut=f'''<section id="kaut" class="plus"><button id="sk" aria-label="Buka salam kaut">{G('hadiah')}</button><h2>Salam kaut</h2><p>Kehadiran anda sudah cukup. Kalau tetap nak menghulur, tekan kotak ini.</p></section>'''
    return dict(S,mj=hero,sl=sl,masa=masa,lokasi=lokasi,hadir=hadir,ucapan=ucapan,kaut=kaut)
