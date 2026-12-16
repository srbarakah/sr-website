# Menjana index.html (Kad Plus) dan asas.html (Kad). Jalankan dalam folder ini: python3 bina.py
V=1
P=lambda i,w:f'https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&amp;cs=tinysrgb&amp;w={w}'
for f,A in(('index.html',0),('asas.html',1)):
    h=f'''<!DOCTYPE html>
<html lang="ms"{' data-kad="asas"' if A else ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Aina dan Luqman</title><meta name="description" content="Jemputan majlis perkahwinan Aina dan Luqman (kad contoh)."><meta name="robots" content="noindex"><meta name="theme-color" content="#1b1c21"><link rel="preconnect" href="https://images.pexels.com"><link rel="preload" href="../../f/rosarivo.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="daun.webp" as="image"><link rel="stylesheet" href="gaya.css?v={V}"></head><body>
<p class="jl">Contoh {'Kad' if A else 'Kad Plus'}. <a href="../#harga">Tengok harga</a></p>
<section id="muka"><h1>Aina <i>&amp;</i> Luqman</h1><div id="tg" aria-hidden="true"><div class="dl"><img src="{P(9709338,1500)}" alt=""></div><div class="dn k"></div><div class="dn n"></div></div><div class="bw"><p id="utk">Majlis perkahwinan</p><button class="btn" id="bk">Buka tingkap</button></div></section>
<main id="isi"><section class="sl"><p class="sm">Assalamualaikum dan salam sejahtera</p><p>Dengan penuh kesyukuran, kami</p><p class="or">Razak bin Osman<br>dan Normah binti Salleh</p><p>menjemput anda sekeluarga ke majlis perkahwinan anakanda kami</p><h2>Aina Sofea <i>dan</i> Luqman Hakim</h2></section>
<section id="masa"><p id="tr"></p><p id="kira"></p><ul id="at"></ul><a class="btn g" id="kal" target="_blank" rel="noopener">Simpan dalam kalendar</a></section>
{'' if A else f'<figure><img src="{P(9709535,1200)}" alt="Pengantin bersandar di tingkap rumah kampung sambil memegang jambangan bunga" loading="lazy"></figure>'}
<section id="lokasi"><h2>Rumah pengantin perempuan</h2><p>Kampung Talang, 33000 Kuala Kangsar, Perak. Kereta boleh diletakkan di padang sebelah surau.</p><div class="kk"><a class="btn" id="wz" target="_blank" rel="noopener">Buka Waze</a><a class="btn g" id="gm" target="_blank" rel="noopener">Google Maps</a></div><p class="tl">Ada soalan? <a href="tel:0115550188">Razak, 011-555 0188</a> atau <a href="tel:0115550199">Normah, 011-555 0199</a></p></section>
<section id="hadir"><h2>Sahkan kehadiran</h2><div id="rs"></div></section>
<section id="ucapan"><h2>Ucapan tetamu</h2><ul id="uc"></ul><button class="tx" id="ul"></button></section>
{'' if A else '<section id="kaut"><h2>Salam kaut</h2><p>Kehadiran anda sudah cukup. Kalau tetap nak menghulur, boleh guna QR pengantin.</p><button class="btn g" id="sk">Tunjuk QR</button></section><dialog id="dk" aria-labelledby="dkt"><h3 id="dkt">QR pengantin</h3><p>Dalam kad sebenar, kod QR bank pengantin dipaparkan di sini. Duit masuk terus ke akaun pengantin.</p><button class="btn" data-tt>Tutup</button></dialog>'}
<footer><p>Kad oleh <a href="../">SR Creative.ai</a></p><p>Pasangan, nama dan tempat ialah rekaan untuk contoh. Gambar dari Pexels. <a href="urus.html{'?p=asas' if A else ''}">Halaman pengantin</a></p></footer></main>
<nav id="bar" aria-label="Kad"><a href="#masa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/></svg>Masa</a><a href="#lokasi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.200 7-11a7 7 0 00-14 0c0 4.800 7 11 7 11zM12 8a2 2 0 100 4 2 2 0 000-4"/></svg>Lokasi</a><a href="#hadir"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM8 12l3 3 5-6"/></svg>RSVP</a><button id="mz" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z"/></svg><span>Lagu</span></button></nav>
<script src="data.js?v={V}"></script><script src="app.js?v={V}"></script></body></html>
'''
    open(f,'w').write(h)
