# Konsep "pintu": pintu kayu rumah kampung. Tetamu ketuk tiga kali, tuan rumah menjawab, pintu terbuka dan kamera masuk ke ruang tamu.
from konsep_raya2 import bahagian,ov
def muka(k,e):
    return f'''<div class="pt" aria-hidden="true"><img src="../pintu/luar.webp" alt="" class="lr" fetchpriority="high"><img src="../pintu/dalam.webp" alt="" class="dlm"><div class="dn kiri"></div><div class="dn kanan"></div></div>{ov()}<p class="bb" id="bb"></p><p class="ar">Ketuk pintu, tuan rumah ada di dalam</p>'''
