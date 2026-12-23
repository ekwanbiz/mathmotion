"""Bab 1 T1 (KP2027) Nombor Nyata: nota ikut buku teks (ayat dan susunan contoh ikut buku; nombor, nama dan konteks ditukar)."""
import os, sys, math
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
from graf import TR, PA, PU, AM, PK, GR, RD, MU, MU3, TX, NAV, mn

SUBS = [{"no": "1.1", "name": "Nombor Nisbah dan Nombor Tak Nisbah", "col": "#38BDF8"},
        {"no": "1.2", "name": "Operasi Asas Aritmetik yang Melibatkan Nombor Nisbah", "col": "#F472B6"},
        {"no": "1.3", "name": "Kuasa Dua, Punca Kuasa Dua, Kuasa Tiga dan Punca Kuasa Tiga", "col": "#FBBF24"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())
exec(open(os.path.join(HERE, 't1umum.py')).read())

# =====================================================================
# 1.1 NOMBOR NISBAH DAN NOMBOR TAK NISBAH
# =====================================================================
s = '1.1'
c = COL[s]
Y = lambda v: 235 - v * 45
v = ('<rect x="20" y="235" width="460" height="205" rx="16" fill="#0C4A6E" fill-opacity=".45"/>' + L((20, 235), (480, 235), TR, 3)
     + L((120, 30), (120, 440), MU3, 3) + GF.head((120, 60), (120, 26), MU3, 3) + GF.head((120, 400), (120, 444), MU3, 3))
for k in range(-4, 5):
    v += L((113, Y(k)), (127, Y(k)), MU3, 2.5) + T(100, Y(k), mn(k), AM if k == 3 else PK if k == -3 else MU3, 18, 'end')
v += T(300, 212, 'aras laut (0 m)', TR, 16)
v += titik(Y(3), lambda q: 120, 0, AM) + f'<path d="M235 {Y(3) - 6} q22 -24 40 0 q18 -24 40 0" fill="none" stroke="{AM}" stroke-width="5" stroke-linecap="round"/>' + T(275, Y(3) + 26, 'burung: +3 m atau 3 m', AM, 17)
v += titik(Y(-3), lambda q: 120, 0, PK) + f'<path d="M240 {Y(-3) - 12} q30 -26 60 0 q-30 26 -60 0 M300 {Y(-3) - 12} l18 -13 v26 z" fill="{PK}"/><circle cx="254" cy="{Y(-3) - 15}" r="3" fill="{NAV}"/>' + T(275, Y(-3) + 24, 'ikan: −3 m', PK, 17)
S(s, 'KONSEP', 'Nombor positif dan nombor negatif',
  de(s, '<b>Nombor positif</b> ialah nombor yang nilainya lebih besar daripada sifar. <b>Nombor negatif</b> ialah nombor yang nilainya lebih kecil daripada sifar.')
  + bul(s, ['Ketinggian 3 m di atas aras laut ditulis +3 m atau 3 m. +3 m dibaca sebagai "positif 3 meter".', 'Kedalaman 3 m di bawah aras laut ditulis −3 m. −3 m dibaca sebagai "negatif 3 meter".',
            f'0.45, 2.7, {mx(4, 1, 3)}, 8 dan {fr(3, 5)} ialah nombor positif.'])
  + note('Sifar bukan nombor positif dan bukan nombor negatif.'),
  svgh(v, 'Garis menegak aras laut: burung pada positif 3 meter, ikan pada negatif 3 meter'))

g, X = garis(150, -5, 5)
v = g + L((X(-5), 205), (X(-1), 205), PK, 4) + T(X(-3), 230, 'Integer negatif', PK, 18) + T(X(0), 230, 'Sifar', TX, 18) + L((X(1), 205), (X(5), 205), AM, 4) + T(X(3), 230, 'Integer positif', AM, 18)
S(s, 'DEFINISI', 'Integer',
  de(s, '<b>Integer</b> ialah nombor bulat positif, sifar dan nombor bulat negatif (tidak termasuk nombor perpuluhan dan pecahan).')
  + p('<b>Integer positif</b> ialah nombor bulat yang lebih besar daripada sifar, manakala <b>integer negatif</b> ialah nombor bulat yang lebih kecil daripada sifar.')
  + p('Integer boleh diwakilkan pada garis nombor.')
  + note('Sifar ialah integer, tetapi bukan integer positif dan bukan integer negatif.'),
  svgh(v, 'Garis nombor integer dari negatif 5 hingga 5', 270))

S(s, 'CONTOH 1', 'Mewakilkan situasi dengan nombor positif atau nombor negatif',
  p('Suhu di dalam sebuah bilik darjah ialah 27.5°C. Suhu di dalam sebuah peti sejuk beku ialah 18°C di bawah 0°C.')
  + p('Wakilkan suhu di dalam bilik darjah dan peti sejuk beku itu, masing-masing dengan menggunakan nombor positif atau nombor negatif.')
  + pen(s, ['Bilik darjah: +27.5°C atau 27.5°C', 'Peti sejuk beku: −18°C']),
  table(['Situasi', 'Nombor positif', 'Nombor negatif'], [['Suhu', 'di atas 0°C', 'di bawah 0°C'], ['Kedudukan', 'di atas aras laut', 'di bawah aras laut'], ['Wang', 'keuntungan', 'kerugian'], ['Pergerakan', 'ke kanan', 'ke kiri']], c, 18))

S(s, 'DEFINISI', 'Nombor nisbah dan nombor tak nisbah',
  de(s, f'<b>Nombor nisbah</b> ialah nombor yang dapat diungkapkan dalam bentuk pecahan, iaitu {fr(i("a"), i("b"))}, bagi dua integer {i("a")} dan {i("b")}, dengan {i("b")} ≠ 0.')
  + bul(s, [f'Integer (Contoh: 5 = {fr(5, 1)})', 'Pecahan', f'Perpuluhan berakhir (Contoh: 0.4 = {fr(2, 5)})', f'Perpuluhan berulang (Contoh: 0.272727… = {fr(3, 11)})']),
  stack(f'<div class="sl-def" style="--c:{PK}"><p><b>Nombor tak nisbah</b> ialah nombor yang tidak dapat diungkapkan dalam bentuk pecahan, iaitu {fr(i("a"), i("b"))}, bagi dua integer {i("a")} dan {i("b")}, dengan {i("b")} ≠ 0.</p></div>',
        f'<ul class="sl-bul" style="--c:{PK}"><li><span>Perpuluhan tak berulang</span></li><li><span>{sq(3)} = 1.7320508… (tidak berulang)</span></li><li><span>π = 3.14159265… (tidak berulang)</span></li></ul>',
        note('Lihat digit selepas titik perpuluhan: berakhir, berulang atau tidak berulang?', 'Tip:')))
assert Fr(3, 11) * 11 == 3 and abs(3 / 11 - .272727272) < 1e-8 and Fr('0.4') == Fr(2, 5)

nn, tn = 'Nombor nisbah', f'<span style="color:{PK}">Nombor tak nisbah</span>'
S(s, 'CONTOH 2', 'Mengenal pasti nombor nisbah dan nombor tak nisbah', '', '',
  '<div style="display:flex;flex-direction:column;gap:8px;width:100%">' + p('Nyatakan sama ada setiap nombor di bawah ialah nombor nisbah atau nombor tak nisbah. Berikan sebab.')
  + table(['Nombor', 'Jenis nombor', 'Sebab'], [
      ['−9', nn, f'Dapat diungkapkan dalam bentuk pecahan, iaitu −9 = −{fr(9, 1)}.'],
      [f'−{fr(2, 7)}', nn, f'Merupakan nombor dalam bentuk pecahan, iaitu {fr(i("a"), i("b"))}, {i("b")} ≠ 0.'],
      ['0.444…', nn, f'Merupakan perpuluhan berulang yang dapat diungkapkan dalam bentuk pecahan, iaitu 0.444… = {fr(4, 9)}.'],
      [sq(7), tn, 'Merupakan perpuluhan tak berulang yang tidak dapat diungkapkan dalam bentuk pecahan.'],
      ['π', tn, 'Merupakan perpuluhan tak berulang yang tidak dapat diungkapkan dalam bentuk pecahan.'],
      ['6.1', nn, f'Merupakan perpuluhan berakhir yang dapat diungkapkan dalam bentuk pecahan, iaitu 6.1 = {fr(61, 10)}.'],
      [sq(81), nn, f'Dapat diungkapkan dalam bentuk pecahan, iaitu {sq(81)} = 9 = {fr(9, 1)}.']], c, 15, rvrows=range(7)) + '</div>')

el = lambda cx, cy, rx, ry, col: f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{col}" fill-opacity=".10" stroke="{col}" stroke-width="3.5"/>'
v = (f'<rect x="10" y="30" width="480" height="420" rx="18" fill="none" stroke="{MU}" stroke-width="3"/>' + T(250, 54, 'Nombor nyata', MU3, 20)
     + el(170, 262, 150, 172, TR) + T(170, 130, 'Nombor nisbah', TR, 18) + el(170, 318, 112, 108, GR) + T(170, 232, 'Integer', GR, 17) + el(170, 356, 80, 62, AM) + T(170, 326, 'Nombor bulat', AM, 15)
     + T(170, 354, '0, 1, 2,', TX, 18) + T(170, 382, '3, …', TX, 18) + T(88, 300, '−1', TX, 18) + T(252, 300, '−6', TX, 18) + T(170, 262, '−3', TX, 18)
     + sfr(88, 184, 2, 5) + T(168, 172, '−2.75', TX, 17) + T(250, 190, '0.444…', TX, 17)
     + el(408, 262, 68, 150, PK) + T(408, 92, 'Nombor', PK, 16) + T(408, 110, '', PK, 16) + T(408, 140, 'tak nisbah', PK, 15) + T(408, 192, 'π', TX, 22) + srt(408, 242, 7, TX, 20) + srt(408, 296, 10, TX, 20, '3') + T(408, 350, '1.7320…', TX, 17))
v = v.replace(T(408, 92, 'Nombor', PK, 16) + T(408, 110, '', PK, 16) + T(408, 140, 'tak nisbah', PK, 15), T(408, 84, 'Nombor tak nisbah', PK, 16))
S(s, 'RUMUSAN', 'Nombor nyata',
  de(s, '<b>Nombor nyata</b> terdiri daripada nombor nisbah dan nombor tak nisbah.')
  + bul(s, ['Semua nombor bulat ialah integer.', 'Semua integer ialah nombor nisbah.', 'Nombor nisbah termasuk integer, pecahan, perpuluhan berakhir dan perpuluhan berulang.', 'Nombor tak nisbah ialah perpuluhan tak berulang.'])
  + note('Tiada nombor yang merupakan nombor nisbah dan juga nombor tak nisbah.'),
  svgh(v, 'Gambar rajah Venn nombor nyata: nombor bulat di dalam integer, integer di dalam nombor nisbah; nombor tak nisbah berasingan'))

g, X = garis(170, -5, 5)
v = (g + GF.arrow((X(-1), 110), (X(-5), 110), PK) + T(X(-3), 86, 'nilai semakin berkurang', PK, 16) + GF.arrow((X(1), 110), (X(5), 110), AM) + T(X(3), 86, 'nilai semakin bertambah', AM, 16)
     + T(X(-3), 226, 'Nombor negatif', PK, 17) + T(X(0), 226, 'Sifar', TX, 17) + T(X(3), 226, 'Nombor positif', AM, 17) + T(250, 258, '(titik rujukan)', MU, 14))
S(s, 'KONSEP', 'Membanding nombor dengan garis nombor',
  bul(s, ['Satu nombor yang berada di sebelah <b>kanan</b> satu nombor lain adalah <b>lebih besar</b> daripada nombor itu.', 'Satu nombor yang berada di sebelah <b>kiri</b> satu nombor lain adalah <b>kurang</b> daripada nombor itu.'])
  + p('Simbol "&lt;" dan "&gt;" boleh digunakan untuk membanding nombor.')
  + table(['Simbol', 'Maksud'], [['&gt;', 'lebih besar daripada'], ['&lt;', 'kurang daripada']], c, 20)
  + p('4 berada di sebelah kanan 1, maka 4 &gt; 1.<br>−4 berada di sebelah kiri −1, maka −4 &lt; −1.'),
  svgh(v, 'Garis nombor: nilai bertambah ke kanan dan berkurang ke kiri', 290))

assert -4 > -9 and -2 < 5 and 2.5 > -1.5 and Fr(-1, 4) > Fr(-5, 8)
v = ''
for k, (y, lo, hi, st, A, B, t) in enumerate([(40, -10, 0, 1, -9, -4, '(a)'), (140, -4, 6, 1, -2, 5, '(b)'), (240, -2, 3, .5, -1.5, 2.5, '(c)')]):
    g, X = garis(y, lo, hi, st, 60, 460, 14)
    v += rvs(T(18, y, t, MU3, 16) + g + bulat(y, X, A, PK) + bulat(y, X, B, AM))
g, X = garis(340, -6, 2, 1, 60, 460, 14, labels=False)
v += rvs(T(18, 340, '(d)', MU3, 16) + g + ''.join((T(X(k), 370, '0', MU, 15) if k == 0 else sfr(X(k), 372, abs(k), 8, AM if k == -2 else PK if k == -5 else MU, 13, k < 0)) for k in range(-6, 3)) + f'<circle cx="{X(-2) - 2:.1f}" cy="372" r="21" fill="none" stroke="{AM}" stroke-width="2.5"/><circle cx="{X(-5) - 2:.1f}" cy="372" r="21" fill="none" stroke="{PK}" stroke-width="2.5"/>')
S(s, 'CONTOH 3', 'Membanding dua nombor',
  p(f'Isikan petak dengan simbol "&lt;" (kurang daripada) atau "&gt;" (lebih besar daripada).<br>(a) −4 ☐ −9 &nbsp; (b) −2 ☐ 5 &nbsp; (c) 2.5 ☐ −1.5 &nbsp; (d) −{fr(1, 4)} ☐ −{fr(5, 8)}')
  + pen(s, ['(a) −4 &gt; −9, kerana −4 berada di sebelah kanan −9.', '(b) −2 &lt; 5, kerana −2 berada di sebelah kiri 5.', '(c) 2.5 &gt; −1.5', f'(d) −{fr(1, 4)} &gt; −{fr(5, 8)}'], False),
  stack(svgh(v, 'Empat garis nombor untuk membanding nombor', 405), note(f'−{fr(1, 4)} = −{fr("1 × 2", "4 × 2")} = −{fr(2, 8)}', 'Ingat semula:')))

A4 = [(Fr(-5), '−5'), (Fr(-7, 2), None), (Fr(-8, 5), '−1.6'), (Fr(0), '0'), (Fr(1, 4), '25%')]
assert [a for a, _ in A4] == sorted(a for a, _ in A4)
g, X = garis(170, -6, 4, 1)
v = g
for (a, t), h in zip(A4, (58, 74, 58, 58, 96)):
    v += rvs(L((X(a), 164), (X(a), 170 - h + 22), PK, 2, '4 4') + titik(170, X, a, PK) + (T(X(a), 170 - h, t, PK, 17) if t else sfr(X(a) + 6, 170 - h, 1, 2, PK, 15, True, 3)))
v += rvs(T(X(Fr(1, 4)) + 30, 40, '', AM, 16) + T(400, 74, '= 25/100', AM, 1)).replace(T(400, 74, '= 25/100', AM, 1), T(392, 74, '= 0.25', AM, 17))
S(s, 'CONTOH 4', 'Menyusun nombor mengikut tertib',
  p(f'Diberi satu set nombor: −1.6, 25%, −5, 0, −{mx(3, 1, 2)}')
  + p('(a) Tandakan kedudukan setiap nombor pada garis nombor.<br>(b) Susun setiap nombor dalam set nombor itu mengikut (i) tertib menaik, (ii) tertib menurun.')
  + pen(s, [f'Tukar kepada perpuluhan: 25% = {fr(25, 100)} = 0.25 dan −{mx(3, 1, 2)} = −3.5', f'Tertib menaik: −5, −{mx(3, 1, 2)}, −1.6, 0, 25%', f'Tertib menurun: 25%, 0, −1.6, −{mx(3, 1, 2)}, −5']),
  stack(svgh(v, 'Garis nombor dengan kedudukan negatif 5, negatif 3 setengah, negatif 1.6, 0 dan 25 peratus', 230), note('Tertib menaik: kecil ke besar. Tertib menurun: besar ke kecil.')))

# =====================================================================
# 1.2 OPERASI ASAS ARITMETIK
# =====================================================================
s = '1.2'
c = COL[s]


def tig(baris, aria):
    v = ''
    for y, lo, hi, a, d, soal, jwb, col in baris:
        assert eval(jwb[1]) == a + d
        g, X = garis(y, lo, hi, 1, 44, 456, 14)
        v += T(44, y - 92, soal, TX, 19, 'start') + g + rvs(bulat(y, X, a, col) + lompat(y, X, a, a + d, col, f'{abs(d)} unit ke {"kanan" if d > 0 else "kiri"}') + titik(y, X, a + d, col)) + rvs(T(456, y - 92, jwb[0], AM, 19, 'end'))
    return svgh(v, aria, 470)


S(s, 'KONSEP', 'Penambahan integer',
  de(s, 'Penambahan integer <b>positif</b> diwakili pergerakan ke <b>kanan</b>. Penambahan integer <b>negatif</b> diwakili pergerakan ke <b>kiri</b>.')
  + bul(s, ['−3 + 5: Bermula dari −3, gerakkan lima unit ke kanan.', '3 + (−5): Bermula dari 3, gerakkan lima unit ke kiri.', '(−1) + (−4): Bermula dari −1, gerakkan empat unit ke kiri.'])
  + note('+ (−) hasilnya −. Contoh: 3 + (−5) = 3 − 5', 'Ingat:'),
  tig([(110, -5, 5, -3, 5, '−3 + 5', ('= 2', '-3+5'), TR), (262, -5, 5, 3, -5, '3 + (−5)', ('= −2', '3+(-5)'), PK), (414, -6, 4, -1, -4, '(−1) + (−4)', ('= −5', '(-1)+(-4)'), PK)], 'Tiga garis nombor penambahan integer'))

S(s, 'KONSEP', 'Penolakan integer',
  de(s, 'Untuk menolak integer, kita menambahkan <b>songsangan terhadap penambahan</b> bagi integer tersebut.')
  + bul(s, ['1 − 4: Untuk menolak 4, kita menambah songsangan terhadap penambahan bagi 4, iaitu −4.<br>1 − 4 = 1 + (−4)', '(−2) − 3 = (−2) + (−3)', '2 − (−3): Untuk menolak −3, kita menambah songsangan terhadap penambahan bagi −3, iaitu 3.<br>2 − (−3) = 2 + 3'])
  + note('− (−) hasilnya +.', 'Ingat:'),
  tig([(110, -5, 5, 1, -4, '1 − 4', ('= −3', '1-4'), PK), (262, -6, 4, -2, -3, '(−2) − 3', ('= −5', '-2-3'), PK), (414, -4, 6, 2, 3, '2 − (−3)', ('= 5', '2-(-3)'), TR)], 'Tiga garis nombor penolakan integer'))

for e, r in (('-6+(-4)', -10), ('9+(-5)', 4), ('-8+11', 3), ('3+(-9)', -6), ('5-12', -7), ('-4-6', -10), ('3-(-8)', 11), ('-2-(-9)', 7)):
    assert eval(e) == r
S(s, 'CONTOH 5 DAN 6', 'Menambah dan menolak integer',
  p('<b>CONTOH 5</b> Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) −6 + (−4) &nbsp; (b) 9 + (−5) &nbsp; (c) −8 + 11 &nbsp; (d) 3 + (−9)')
  + work([('(a)', ['−6 + (−4) = −6 − 4', '= −10']), ('(b)', ['9 + (−5) = 9 − 5', '= 4']), ('(c)', ['−8 + 11 = 3']), ('(d)', ['3 + (−9) = 3 − 9', '= −6'])], s, 2, 20) + note('+ (−) hasilnya −.'),
  stack(p('<b>CONTOH 6</b> Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) 5 − 12 &nbsp; (b) −4 − 6 &nbsp; (c) 3 − (−8) &nbsp; (d) −2 − (−9)'),
        work([('(a)', ['5 − 12 = −7']), ('(b)', ['−4 − 6 = −10']), ('(c)', ['3 − (−8) = 3 + 8', '= 11']), ('(d)', ['−2 − (−9) = −2 + 9', '= 7'])], s, 2, 20), note('− (−) hasilnya +.')))

a_, b_, c_ = i('a'), i('b'), i('c')
assert 6 * (4 + Fr(1, 3)) == 24 + 2 and 6 * (4 - Fr(1, 3)) == 24 - 2
S(s, 'HUKUM', 'Hukum operasi asas aritmetik', '', '',
  p(f'Jika {a_}, {b_} dan {c_} ialah nombor nisbah, maka hukum operasi asas aritmetik berikut adalah benar.')
  + table(['Hukum', 'Secara umum', 'Contoh'], [
      ['<b>Kalis tukar tertib</b>', f'{a_} + {b_} = {b_} + {a_}<br>{a_} × {b_} = {b_} × {a_}', '5 + 9 = 9 + 5<br>5 × 9 = 9 × 5'],
      ['<b>Kalis sekutuan</b>', f'({a_} + {b_}) + {c_} = {a_} + ({b_} + {c_})<br>({a_} × {b_}) × {c_} = {a_} × ({b_} × {c_})', '(8 + 3) + 7 = 8 + (3 + 7)<br>(8 × 3) × 7 = 8 × (3 × 7)'],
      ['<b>Kalis agihan</b>', f'{a_} × ({b_} + {c_}) = ({a_} × {b_}) + ({a_} × {c_})<br>{a_} × ({b_} − {c_}) = ({a_} × {b_}) − ({a_} × {c_})', f'6 × (4 + {fr(1, 3)}) = (6 × 4) + (6 × {fr(1, 3)})<br>6 × (4 − {fr(1, 3)}) = (6 × 4) − (6 × {fr(1, 3)})']], c, 19, rvrows=(0, 1, 2))
  + note('Kalis tukar tertib dan kalis sekutuan tidak benar bagi penolakan dan pembahagian. Contoh: 9 − 5 ≠ 5 − 9'))

assert 358 + 64 + 6 == 428 and 6 * (5 - Fr(2, 3)) == 26
S(s, 'CONTOH 7', 'Membuat pengiraan secara efisien',
  p('Melalui hukum operasi asas aritmetik, kita dapat menyusun semula sesuatu pengiraan supaya menjadi lebih mudah dihitung secara congak tanpa mengubah jawapan.')
  + p(f'<b>CONTOH 7</b> Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) 358 + 64 + 6 &nbsp;&nbsp; (b) 6 × (5 − {fr(2, 3)})'),
  work([('(a)', ['358 + 64 + 6 = 358 + (64 + 6) &nbsp; <span style="color:#F472B6">Kalis sekutuan</span>', '= 358 + 70', '= 428']),
        ('(b)', [f'6 × (5 − {fr(2, 3)}) = (6 × 5) − (6 × {fr(2, 3)}) &nbsp; <span style="color:#F472B6">Kalis agihan</span>', '= 30 − 4', '= 26'])], s, 1, 21))

S(s, 'KONSEP', 'Pendaraban integer',
  p('Anda pernah mempelajari bahawa 3 × 5 = 5 + 5 + 5 = 15.')
  + p('Dengan cara yang sama, 3 × (−5) = (−5) + (−5) + (−5) = −15.')
  + p('Dengan menggunakan hukum kalis tukar tertib, −3 × 5 = 5 × (−3) = −15.')
  + bul(s, ['Dalam Jadual 1, hasil darab berkurang 3 setiap baris.', 'Dalam Jadual 2, hasil darab bertambah 3 setiap baris.'])
  + de(s, 'Mengikut corak Jadual 2, hasil darab dua nombor negatif ialah nombor positif: −3 × (−2) = 6'),
  '<div style="width:100%;display:grid;grid-template-columns:1fr 1fr;gap:14px;align-self:flex-start">'
  + table(['Jadual 1'], [[f'3 × {k if k >= 0 else f"({mn(k)})"} = {mn(3 * k)}'] for k in (2, 1, 0, -1, -2)], TR, 21) + table(['Jadual 2'], [[f'−3 × {k if k >= 0 else f"({mn(k)})"} = {mn(-3 * k)}'] for k in (2, 1, 0, -1, -2)], AM, 21, rvrows=(3, 4)) + '</div>')

assert (-4) * (-3) == 12 and 7 * (-6) == -42 and (-9) * 4 == -36 and -12 * -5 == 60
S(s, 'CONTOH 8', 'Mendarab integer',
  p('Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) (−4)(−3) &nbsp; (b) 7 × (−6) &nbsp; (c) (−9) × 4 &nbsp; (d) −12(−5)')
  + table(['Operasi', 'Tanda hasil darab'], [['(+) × (+)', '+'], ['(+) × (−)', '−'], ['(−) × (+)', '−'], ['(−) × (−)', '+']], c, 20)
  + note('(−4)(−3) bermakna −4 × (−3).', 'Info:'),
  work([('(a)', ['(−4)(−3) = −4 × (−3)', '= 12 &nbsp; (−) × (−) = (+)']), ('(b)', ['7 × (−6) = −(7 × 6)', '= −42 &nbsp; (+) × (−) = (−)']), ('(c)', ['(−9) × 4 = −(9 × 4)', '= −36 &nbsp; (−) × (+) = (−)']), ('(d)', ['−12(−5) = −12 × (−5)', '= 60 &nbsp; (−) × (−) = (+)'])], s, 1, 20))

assert -24 / 6 == -4 and 45 / -9 == -5 and -96 / -8 == 12
S(s, 'CONTOH 9', 'Membahagi integer',
  p(f'Pembahagian ialah operasi songsang bagi pendaraban. 12 ÷ (−3) = 12 × {FRC(1, "−3")} = −4')
  + table(['Operasi', 'Tanda hasil bahagi'], [['(+) ÷ (+)', '+'], ['(+) ÷ (−)', '−'], ['(−) ÷ (+)', '−'], ['(−) ÷ (−)', '+']], c, 20)
  + note('Tanda sama, hasilnya positif. Tanda berlainan, hasilnya negatif.'),
  stack(p(f'<b>CONTOH 9</b> Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) (−24) ÷ 6 &nbsp; (b) 45 ÷ (−9) &nbsp; (c) {fr("−96", "−8")}'),
        work([('(a)', [f'(−24) ÷ 6 = {fr("−24", 6)} = −4 &nbsp; (−) ÷ (+) = (−)']), ('(b)', [f'45 ÷ (−9) = {fr(45, "−9")} = −{fr(45, 9)}', '= −5 &nbsp; (+) ÷ (−) = (−)']), ('(c)', [f'{fr("−96", "−8")} = {fr(96, 8)}', '= 12 &nbsp; (−) ÷ (−) = (+)'])], s, 1, 20)))

assert 9 - 12 + 3 * (2 - 8) == -21 and -7 - 24 / (-4 + -2) == -3
S(s, 'CONTOH 10', 'Gabungan operasi bagi integer',
  p('Operasi dilakukan mengikut tertib berikut.')
  + steps(s, ['Tanda kurung ( )', 'Pendaraban (×) dan/atau pembahagian (÷), dari kiri ke kanan', 'Penambahan (+) dan/atau penolakan (−), dari kiri ke kanan']).replace(' class="rv"', '')
  + p('<b>CONTOH 10</b> Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) 9 − 12 + 3 × (2 − 8)<br>(b) −7 − 24 ÷ [−4 + (−2)]'),
  work([('(a)', ['9 − 12 + 3 × (2 − 8)', '= 9 − 12 + 3 × (−6) &nbsp; <small>kurungan dahulu</small>', '= 9 − 12 + (−18) &nbsp; <small>seterusnya, pendaraban</small>', '= −3 − 18', '= −21']),
        ('(b)', ['−7 − 24 ÷ [−4 + (−2)]', '= −7 − 24 ÷ (−6) &nbsp; <small>kurungan dahulu</small>', '= −7 − (−4) &nbsp; <small>seterusnya, pembahagian</small>', '= −7 + 4', '= −3'])], s, 1, 19))

assert Fr(25, 4) - Fr(23, 8) == Fr(27, 8) and -Fr(2, 3) - Fr(3, 5) + Fr(16, 15) == -Fr(1, 5)
S(s, 'CONTOH 11', 'Menambah dan menolak pecahan dan nombor bercampur',
  p(f'Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) {mx(6, 1, 4)} + (−{mx(2, 7, 8)}) &nbsp;&nbsp; (b) −{fr(2, 3)} − {fr(3, 5)} − (−{mx(1, 1, 15)})')
  + work([('(a)', [f'{mx(6, 1, 4)} + (−{mx(2, 7, 8)}) = {mx(6, 1, 4)} − {mx(2, 7, 8)}', f'= {fr(25, 4)} − {fr(23, 8)}', f'= {fr(50, 8)} − {fr(23, 8)} &nbsp; <small>samakan penyebut 8</small>', f'= {fr(27, 8)} = {mx(3, 3, 8)}'])], s, 1, 19),
  stack(work([('(b)', [f'−{fr(2, 3)} − {fr(3, 5)} − (−{mx(1, 1, 15)})', f'= −{fr(2, 3)} − {fr(3, 5)} + {fr(16, 15)} &nbsp; <small>pecahan tak wajar</small>', f'= −{fr(10, 15)} − {fr(9, 15)} + {fr(16, 15)} &nbsp; <small>samakan penyebut 15</small>', f'= {fr("−10 − 9 + 16", 15)}', f'= {fr("−3", 15)}', f'= −{fr(1, 5)} &nbsp; <small>permudahkan</small>'])], s, 1, 19), note(f'Pecahan wajar: {fr(3, 4)}. Pecahan tak wajar: {fr(7, 4)}. Nombor bercampur: {mx(1, 3, 4)} = {fr("1 × 4 + 3", 4)} = {fr(7, 4)}', 'Ingat semula:')))

assert Fr(20, 9) * Fr(-6, 5) == Fr(-8, 3) and Fr(-8, 5) / Fr(-4, 15) == 6
S(s, 'CONTOH 12', 'Mendarab dan membahagi pecahan dan nombor bercampur',
  p(f'Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) {mx(2, 2, 9)} × (−{mx(1, 1, 5)}) &nbsp;&nbsp; (b) −{mx(1, 3, 5)} ÷ (−{fr(4, 15)})')
  + work([('(a)', [f'{mx(2, 2, 9)} × (−{mx(1, 1, 5)}) = {fr(20, 9)} × (−{fr(6, 5)}) &nbsp; <small>pecahan tak wajar</small>', f'= −{fr("4 × 2", "3 × 1")}', f'= −{fr(8, 3)}', f'= −{mx(2, 2, 3)}'])], s, 1, 20),
  stack(work([('(b)', [f'−{mx(1, 3, 5)} ÷ (−{fr(4, 15)}) = −{fr(8, 5)} ÷ (−{fr(4, 15)})', f'= −{fr(8, 5)} × (−{fr(15, 4)})', f'= {fr("2 × 3", "1 × 1")}', '= 6'])], s, 1, 20),
        note(f'Tukar ÷ kepada × dan salingan bagi −{fr(4, 15)} ialah −{fr(15, 4)}.', 'Info:'), note('Tukar nombor bercampur kepada pecahan tak wajar sebelum mendarab atau membahagi.', 'Tip:')))

assert Fr(-4, 3) * (Fr(-5, 4) - Fr(3, 2)) == Fr(11, 3)
S(s, 'CONTOH 13', 'Gabungan operasi bagi pecahan dan nombor bercampur',
  p(f'Tanpa menggunakan kalkulator, hitung −{mx(1, 1, 3)} × [−{fr(5, 4)} + (−{mx(1, 1, 2)})].')
  + note('Selesaikan operasi dalam tanda kurung dahulu.', 'Tip:') + note('Jawapan akhir hendaklah dalam bentuk termudah.', 'Ingat:'),
  work([('', [f'−{mx(1, 1, 3)} × [−{fr(5, 4)} + (−{mx(1, 1, 2)})]', f'= −{fr(4, 3)} × [−{fr(5, 4)} + (−{fr(3, 2)})]', f'= −{fr(4, 3)} × [−{fr(5, 4)} − {fr(6, 4)}]', f'= −{fr(4, 3)} × (−{fr(11, 4)})', f'= {fr(11, 3)}', f'= {mx(3, 2, 3)}'])], s, 1, 21))

D = lambda x: Fr(x)
assert D('45.3') + D('2.178') == D('47.478') and D('12.3') - D('5.8') == D('6.5') and D('2.13') * D('3.4') == D('7.242') and D('0.92') / D('0.4') == D('2.3')
mono = lambda t: f'<pre style="margin:4px 0 0;font:700 19px/1.35 ui-monospace,Menlo,Consolas,monospace;color:{AM}">{t}</pre>'
S(s, 'CONTOH 14', 'Menambah dan menolak perpuluhan',
  p('Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) 45.3 − (−2.178) &nbsp;&nbsp; (b) −5.8 + 12.3')
  + note('Letakkan titik perpuluhan pada kedudukan yang sejajar sebelum menambah atau menolak.', 'Tip:'),
  work([('(a)', ['45.3 − (−2.178)', '= 45.3 + 2.178', mono('  4 5 . 3 0 0\n+   2 . 1 7 8\n<u>             </u>\n  4 7 . 4 7 8'), '= 47.478']), ('(b)', ['−5.8 + 12.3', '= 12.3 − 5.8', mono('  1 2 . 3\n−   5 . 8\n<u>         </u>\n    6 . 5'), '= 6.5'])], s, 2, 19))
S(s, 'CONTOH 15', 'Mendarab dan membahagi perpuluhan',
  p('Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) −2.13 × 3.4 &nbsp;&nbsp; (b) 0.92 ÷ (−0.4)')
  + work([('(a)', [mono('     2 . 1 3   2 tempat perpuluhan (2 t.p.)\n×      3 . 4   1 tempat perpuluhan (1 t.p.)\n<u>             </u>\n       8 5 2\n+  6 3 9\n<u>             </u>\n   7 . 2 4 2   2 t.p. + 1 t.p. = 3 t.p.').replace('19px', '17px'), 'Maka, −2.13 × 3.4 = −7.242 &nbsp; (−) × (+) = (−)'])], s, 1, 19),
  work([('(b)', [f'0.92 ÷ (−0.4) = {fr("0.92", "−0.4")}', f'= {fr("0.92", "−0.4")} × {fr(10, 10)}', f'= {fr("9.2", "−4")} &nbsp; <small>pembahagi menjadi integer</small>', '9.2 ÷ 4 = 2.3', 'Maka, 0.92 ÷ (−0.4) = −2.3 &nbsp; (+) ÷ (−) = (−)'])], s, 1, 20))
assert 213 * 4 == 852 and 213 * 3 == 639 and 852 + 6390 == 7242

assert D('0.32') / D('0.8') * D('-0.45') / D('1.8') == D('-0.1') and D('-2.5') * (D('-3.6') - D('1.24')) == D('12.1')
S(s, 'CONTOH 16', 'Gabungan operasi bagi perpuluhan',
  p(f'Tanpa menggunakan kalkulator, hitung setiap yang berikut.<br>(a) {fr("0.32", "0.8")} × {FRC("−0.45", "1.8")} &nbsp;&nbsp; (b) −2.5 × [−3.6 + (−1.24)]')
  + work([('(b)', ['−2.5 × [−3.6 + (−1.24)]', '= −2.5 × (−3.6 − 1.24) &nbsp; <small>+ (−) hasilnya −</small>', '= −2.5 × (−4.84)', '= 12.1'])], s, 1, 20),
  stack(work([('(a)', [f'{fr("0.32", "0.8")} × {FRC("−0.45", "1.8")}', f'= {fr("3.2", 8)} × {FRC("−4.5", 18)}', '= 0.4 × (−0.25)', '= −0.1'])], s, 1, 20),
        note(f'Penyebut mestilah nombor bulat: {fr("0.32 × 10", "0.8 × 10")} = {fr("3.2", 8)}, atau gerakkan titik perpuluhan satu tempat ke kanan.', 'Info:')))

assert Fr(1, 2) + (Fr(-1, 8) + D('2.045')) == D('2.42') and D('0.8') + Fr(5, 2) * Fr(-1, 5) + D('0.2') == D('0.5') and (-8 * Fr(-5, 8) + -8 * Fr(1, 4)) / D('0.5') == 6
S(s, 'CONTOH 17', 'Pengiraan melibatkan pecahan, perpuluhan dan peratus', '', '',
  p(f'Selesaikan setiap yang berikut. &nbsp; (a) {fr(1, 2)} + (−{fr(1, 8)} + 2.045) &nbsp;&nbsp; (b) 0.8 + {mx(2, 1, 2)} × (−{fr(1, 5)}) + 20% &nbsp;&nbsp; (c) [(−8) × (−{fr(5, 8)}) + (−8) × {fr(1, 4)}] ÷ 0.5')
  + work([('(a)', [f'= [{fr(1, 2)} + (−{fr(1, 8)})] + 2.045', '<small>kalis sekutuan</small>', f'= ({fr(4, 8)} − {fr(1, 8)}) + 2.045', f'= {fr(3, 8)} + 2.045', '= 0.375 + 2.045', '= 2.42']),
          ('(b)', [f'= 0.8 + {fr(5, 2)} × (−{fr(1, 5)}) + {fr(20, 100)}', '<small>tukar peratus kepada pecahan; pendaraban dahulu</small>', f'= 0.8 + (−{fr(1, 2)}) + {fr(20, 100)}', '= 0.8 − 0.5 + 0.2', '= 0.5']),
          ('(c)', [f'= −8 × [−{fr(5, 8)} + {fr(1, 4)}] ÷ 0.5', '<small>kalis agihan</small>', f'= −8 × [−{fr(5, 8)} + {fr(2, 8)}] ÷ 0.5', f'= −8 × (−{fr(3, 8)}) ÷ {fr(1, 2)}', f'= 3 × {fr(2, 1)}', '= 6'])], s, 3, 20))

inc = 6300; sew = inc * Fr(3, 7); lain = (inc - sew) * Fr(3, 4); sim = inc - sew - lain
assert sim == 900 and (inc - sim) * D('1.025') == 5535 and inc - 5535 == 765
v = T(250, 22, 'RM6 300', TX, 19) + GF.arrow((250, 44), (30, 44), MU3) + GF.arrow((250, 44), (470, 44), MU3)
for k in range(7):
    v += f'<rect x="{30 + k * 62.9:.1f}" y="64" width="62.9" height="60" fill="{(PA, AM, GR)[(k > 2) + (k > 5)]}" fill-opacity=".85" stroke="{NAV}" stroke-width="3"/>'
v += T(30 + 1.5 * 62.9, 146, 'Sewa dan utiliti', PA, 14) + T(30 + 4.5 * 62.9, 146, 'Makanan, pengangkutan', AM, 14) + T(30 + 4.5 * 62.9, 166, 'dan rekreasi', AM, 14) + T(30 + 6.5 * 62.9, 146, 'Simpanan', GR, 14)
bar = f'<svg class="sl-svg" viewBox="0 0 500 180" style="width:86%;min-height:0" role="img" aria-label="Model bar: 7 bahagian, 3 sewa dan utiliti, 3 makanan pengangkutan rekreasi, 1 simpanan">{v}</svg>'
S(s, 'CONTOH 18', 'Penyelesaian masalah',
  p(f'Pendapatan Puan Salmah ialah RM6 300 sebulan. {fr(3, 7)} daripada pendapatan itu digunakan untuk sewa rumah dan utiliti. {fr(3, 4)} daripada baki itu digunakan untuk makanan, pengangkutan dan rekreasi. Puan Salmah menyimpan wang selebihnya setiap bulan.')
  + p('(a) Berapakah jumlah wang yang disimpan oleh Puan Salmah setiap bulan?<br>(b) Jika semua perbelanjaan Puan Salmah meningkat sebanyak 2.5% pada bulan seterusnya, berapakah wang yang dapat disimpan?'),
  stack(work([('Memahami masalah', [f'Sewa dan utiliti = {fr(3, 7)} daripada pendapatan', f'Makanan, pengangkutan dan rekreasi = {fr(3, 4)} daripada baki', 'Selebihnya ialah simpanan. Hitung simpanan setiap bulan.']),
              ('Merancang strategi', ['(a) Gunakan model bar untuk menunjukkan pecahan perbelanjaan.', '(b) Gunakan pengetahuan tentang peratus untuk menghitung jawapan.'])], s, 1, 19)))
S(s, 'CONTOH 18', 'Penyelesaian masalah (sambungan)',
  work([('Melaksanakan strategi (a)', [f'Baki = 1 − {fr(3, 7)} = {fr(4, 7)}, iaitu 4 bahagian', f'{fr(3, 4)} × 4 bahagian = 3 bahagian, maka simpanan = 1 bahagian', '7 bahagian = RM6 300', f'1 bahagian = {fr(1, 7)} × RM6 300 = RM900'])], s, 1, 19) + bar,
  work([('Melaksanakan strategi (b)', ['Jumlah perbelanjaan asal = 6 300 − 900 = RM5 400', f'Selepas meningkat 2.5%: {fr("102.5", 100)} × 5 400 = RM5 535', 'Simpanan baharu = 6 300 − 5 535 = RM765']),
        ('Menyemak jawapan', ['(a) 7 bahagian × 900 = RM6 300', '(b) 5 535 + 765 = RM6 300']),
        ('Jawapan akhir', ['(a) Jumlah wang yang disimpan setiap bulan ialah RM900.', '(b) Wang yang dapat disimpan ialah RM765.'])], s, 1, 19))

# =====================================================================
# 1.3 KUASA DAN PUNCA KUASA
# =====================================================================
s = '1.3'
c = COL[s]
big = (f'<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:14px;background:#131C2E;border:1px solid #22304A;border-radius:22px;padding:26px;align-self:flex-start">'
       f'<div style="font-size:84px;font-weight:800;line-height:1.1"><span style="color:{TR}">6</span><sup style="color:{PK};font-size:.55em">2</sup></div>'
       f'<div style="display:flex;gap:36px;font-size:20px"><span><b style="color:{TR}">6</b> ialah <b>asas</b></span><span><b style="color:{PK}">2</b> ialah <b>indeks</b></span></div>'
       f'<div style="font-size:22px;font-weight:700">{P(6, 2)} = 6 × 6 = 36</div><div style="font-size:18px;color:{MU3}">{P(6, 2)} ialah kuasa; 36 ialah nilai bagi kuasa tersebut</div>'
       f'<div style="font-size:18px;color:{MU3}">{P(6, 2)} dibaca "enam kuasa dua"</div><div style="font-size:18px;color:{MU3}">{P(6, 3)} dibaca "enam kuasa tiga"</div></div>')
S(s, 'DEFINISI', 'Kuasa dan punca kuasa',
  de(s, '<b>Kuasa</b> bagi satu nombor ialah pendaraban berulang nombor itu dengan dirinya sendiri.')
  + de(s, '<b>Punca kuasa</b> bagi satu nombor ialah nombor yang didarabkan dengan dirinya sendiri beberapa kali (pada kadar tertentu), menghasilkan nombor yang diberi.')
  + bul(s, [f'{P(6, 2)} = 6 × 6 (pendaraban berulang dua kali)', f'{P(6, 3)} = 6 × 6 × 6 (pendaraban berulang tiga kali)']), big)

sg = lambda x, y, n, u, col: ''.join(f'<rect x="{x + a * u}" y="{y + b * u}" width="{u}" height="{u}" fill="{col}" fill-opacity=".8" stroke="{NAV}" stroke-width="2.5"/>' for a in range(n) for b in range(n))
v = sg(130, 50, 5, 48, AM) + T(250, 318, '5 cm', TX, 20) + T(108, 170, '5 cm', TX, 20, 'end') + T(250, 356, 'Luas = 5 × 5 = 25 cm²', AM, 21)
S(s, 'KONSEP', 'Kuasa dua dan punca kuasa dua',
  p('Segi empat sama dengan luas 25 cm², panjang sisinya ialah 5 cm.')
  + work([('', ['Luas = 25', '= 5 × 5', f'= {P(5, 2)}'])], s, 1, 20)
  + de(s, f'Kuasa dua bagi 5 ialah 25. Maka, punca kuasa dua 25 ialah 5, iaitu {sq(25)} = 5.')
  + bul(s, [f'{sq(25)} dibaca sebagai "punca kuasa dua bagi 25".', f'Tatatanda {sq("&nbsp;&nbsp;")} digunakan untuk mewakili punca kuasa dua.', 'Punca kuasa dua adalah songsangan bagi kuasa dua.']),
  svgh(v, 'Segi empat sama 5 cm x 5 cm, luas 25 cm persegi', 390))

cb, pt = kubus(250, 334, 42, (TR, '#0EA5E9', '#7DD3FC'), 4)
p1, p2 = pt(2, 0, 0), pt(0, 2, 0)
v = cb + T(p1[0] + 26, p1[1] + 24, '4 cm', TX, 19) + T(p2[0] - 26, p2[1] + 24, '4 cm', TX, 19) + T(pt(4, 0, 2)[0] + 14, pt(4, 0, 2)[1], '4 cm', TX, 19, 'start') + T(250, 372, 'Isi padu = 4 × 4 × 4 = 64 cm³', TR, 20)
S(s, 'KONSEP', 'Kuasa tiga dan punca kuasa tiga',
  p('Kubus dengan isi padu 64 cm³, panjang sisinya ialah 4 cm.')
  + work([('', ['Isi padu = 64', '= 4 × 4 × 4', f'= {P(4, 3)}'])], s, 1, 20)
  + de(s, f'Kuasa tiga bagi 4 ialah 64. Maka, punca kuasa tiga 64 ialah 4, iaitu {sq(64, 3)} = 4.')
  + bul(s, [f'{sq(64, 3)} dibaca sebagai "punca kuasa tiga bagi 64".', f'Tatatanda {sq("&nbsp;&nbsp;", 3)} digunakan untuk mewakili punca kuasa tiga.', 'Punca kuasa tiga adalah songsangan bagi kuasa tiga.']),
  svgh(v, 'Kubus 4 cm, isi padu 64 cm padu', 390))


def kitar(cx, cy, a, k, n, col):
    r = 72
    ar = lambda a1, a2, q: (lambda x1, y1, x2, y2: f'<path d="M{x1:.1f} {y1:.1f} A{r} {r} 0 0 1 {x2:.1f} {y2:.1f}" fill="none" stroke="{q}" stroke-width="7"/>' + GF.head((x2 - (y2 - cy) * -.3, y2 + (x2 - cx) * -.3), (x2, y2), q, 5))(cx + r * math.cos(a1), cy + r * math.sin(a1), cx + r * math.cos(a2), cy + r * math.sin(a2))
    kt = lambda x, y, t: f'<rect x="{x - 30}" y="{y - 18}" width="60" height="36" rx="10" fill="#131C2E" stroke="{col}" stroke-width="2.5"/>' + t
    return (ar(math.pi + .45, 2 * math.pi - .45, AM) + ar(.45, math.pi - .45, GR) + kt(cx - r, cy, T(cx - r, cy, a, TX, 19)) + kt(cx + r, cy, T(cx + r, cy, k, TX, 19))
            + kt(cx, cy - r, T(cx, cy - r, f'{a}<tspan baseline-shift="super" font-size="70%">{n}</tspan>', AM, 19)) + kt(cx, cy + r, srt(cx, cy + r, k, GR, 18, '3' if n == 3 else ''))
            + T(cx, cy - r - 34, f'Kuasa {"dua" if n == 2 else "tiga"}', AM, 16) + T(cx, cy + r + 36, f'Punca kuasa {"dua" if n == 2 else "tiga"}', GR, 16))


assert 7 * 7 == 49 and 5 ** 3 == 125
S(s, 'CONTOH 19 DAN 20', 'Pendaraban berulang, bentuk indeks dan punca kuasa',
  p(f'<b>CONTOH 19</b> (a) Tuliskan dalam bentuk pendaraban berulang: (i) {P("(−5)", 2)} (ii) {P(8, 3)}<br>(b) Tuliskan dalam bentuk indeks: (i) 9 × 9 (ii) (−4) × (−4) × (−4)')
  + work([('(a)', ['(i) (−5) × (−5)', '(ii) 8 × 8 × 8']), ('(b)', [f'(i) {P(9, 2)}', f'(ii) {P("(−4)", 3)}'])], s, 2, 20)
  + p('<b>CONTOH 20</b> Lengkapkan perkaitan antara kuasa dengan punca kuasa bagi<br>(a) segi empat sama bersisi 7 cm dengan luas 49 cm²,<br>(b) kubus bersisi 5 cm dengan isi padu 125 cm³.'),
  svgh(rvs(T(120, 60, '(a)', MU3, 18) + kitar(122, 220, 7, 49, 2, TR)) + rvs(T(376, 60, '(b)', MU3, 18) + kitar(378, 220, 5, 125, 3, PK)) + rvs(T(122, 370, 'Luas = 49 = 7 × 7', TX, 16) + T(378, 370, 'Isi padu = 125 = 5 × 5 × 5', TX, 16)), 'Kitaran kuasa dan punca kuasa bagi 7 dan 5', 400))

S(s, 'DEFINISI', 'Kuasa dua sempurna dan kuasa tiga sempurna',
  de(s, 'Nombor yang dapat diungkapkan sebagai hasil darab <b>dua</b> nombor bulat yang sama ialah <b>kuasa dua sempurna</b>.')
  + table(['', *[f'{P(k, 2)}' for k in range(1, 6)]], [['=', *[k * k for k in range(1, 6)]]], AM, 20) + table(['', *[f'{P(k, 2)}' for k in range(6, 11)]], [['=', *[k * k for k in range(6, 11)]]], AM, 20)
  + p('Maka, 1, 4, 9, 16, 25, … ialah kuasa dua sempurna.'),
  stack(f'<div class="sl-def" style="--c:{TR}"><p>Nombor yang dapat diungkapkan sebagai hasil darab <b>tiga</b> nombor bulat yang sama ialah <b>kuasa tiga sempurna</b>.</p></div>',
        table(['', *[f'{P(k, 3)}' for k in range(1, 6)]], [['=', *[k ** 3 for k in range(1, 6)]]], TR, 20), table(['', *[f'{P(k, 3)}' for k in range(6, 11)]], [['=', 216, 343, 512, 729, '1 000']], TR, 20),
        p('Maka, 1, 8, 27, 64, 125, … ialah kuasa tiga sempurna.'), note(f'64 ialah kuasa dua sempurna dan juga kuasa tiga sempurna: {P(8, 2)} = {P(4, 3)} = 64', 'Info:')))

assert 13 ** 2 == 169 and 13 ** 2 < 190 < 14 ** 2 and 6 ** 3 == 216 and 5 ** 3 < 150 < 6 ** 3
S(s, 'CONTOH 21 DAN 22', 'Menentukan kuasa sempurna',
  p('<b>CONTOH 21</b> Tentukan sama ada setiap nombor yang berikut ialah kuasa dua sempurna atau bukan. Berikan sebab untuk jawapan anda. (a) 169 &nbsp; (b) 190')
  + work([('(a)', [f'{P(13, 2)} = 169. Jadi, 169 ialah kuasa dua sempurna.']), ('(b)', [f'{P(13, 2)} = 169 dan {P(14, 2)} = 196.', '190 bukan kuasa dua sempurna kerana tidak dapat diungkapkan sebagai hasil darab dua nombor bulat yang sama.'])], s, 1, 20),
  stack(p('<b>CONTOH 22</b> Tentukan sama ada setiap nombor yang berikut ialah kuasa tiga sempurna atau bukan. Berikan sebab untuk jawapan anda. (a) 216 &nbsp; (b) 150'),
        work([('(a)', [f'{P(6, 3)} = 216. Jadi, 216 ialah kuasa tiga sempurna.']), ('(b)', [f'{P(5, 3)} = 125 dan {P(6, 3)} = 216.', '150 bukan kuasa tiga sempurna kerana tidak dapat diungkapkan sebagai hasil darab tiga nombor bulat yang sama.'])], s, 1, 20)))

S(s, 'CONTOH 23', 'Menganggar nilai kuasa',
  p(f'Anggarkan nilai bagi (a) {P("6.96", 2)} &nbsp; (b) {P("5.1", 3)} &nbsp; (c) {P("(−3.2)", 3)}')
  + note('Bundarkan asas kepada nilai terhampir yang mudah dikira dahulu semasa menganggar.', 'Tip:')
  + note('Simbol ≈ bermaksud "hampir sama dengan".', 'Ingat:'),
  work([('(a)', ['6.96 ≈ 7', f'{P("6.96", 2)} ≈ {P(7, 2)}', f'Maka, {P("6.96", 2)} ≈ 49']), ('(b)', ['5.1 ≈ 5', f'{P("5.1", 3)} ≈ {P(5, 3)}', f'Maka, {P("5.1", 3)} ≈ 125']), ('(c)', ['−3.2 ≈ −3', f'{P("(−3.2)", 3)} ≈ {P("(−3)", 3)}', f'Maka, {P("(−3.2)", 3)} ≈ −27'])], s, 1, 20))


def anggar(y, a, b, x, n):
    g, X = garis(y, a, b, .5, 90, 410, 17)
    dekat = a if x ** (1 / n) < (a + b) / 2 else b
    tgh = (a + b) / 2
    return g + srt(X(a), y - 30, a ** n, MU3, 18, '3' if n == 3 else '') + srt(X(b), y - 30, b ** n, MU3, 18, '3' if n == 3 else '') + rvs(L((X(min(dekat, tgh)), y), (X(max(dekat, tgh)), y), PK, 7) + L((X(x ** (1 / n)), y - 50), (X(x ** (1 / n)), y - 8), AM, 2, '4 4') + titik(y, X, x ** (1 / n), AM) + srt(X(x ** (1 / n)), y - 66, x, AM, 18, '3' if n == 3 else ''))


assert round(52 ** .5) == 7 and round(60 ** (1 / 3)) == 4 and 52 - 49 < 64 - 52 and 64 - 60 < 60 - 27
s52, s60 = sq(52), sq(60, 3)
S(s, 'CONTOH 24', 'Menganggar nilai punca kuasa',
  p(f'Anggarkan nilai bagi (a) {s52} &nbsp; (b) {s60}')
  + work([('(a) <small>Cari kuasa dua sempurna terhampir.</small>', [f'Oleh sebab 49 &lt; 52 dan 52 &lt; 64,', f'maka {sq(49)} &lt; {s52} dan {s52} &lt; {sq(64)},', f'iaitu 7 &lt; {s52} dan {s52} &lt; 8.', f'52 lebih hampir dengan 49 daripada 64. Maka, {s52} ≈ 7']),
          ('(b) <small>Cari kuasa tiga sempurna terhampir.</small>', [f'Oleh sebab 27 &lt; 60 dan 60 &lt; 64,', f'maka {sq(27, 3)} &lt; {s60} dan {s60} &lt; {sq(64, 3)},', f'iaitu 3 &lt; {s60} dan {s60} &lt; 4.', f'60 lebih hampir dengan 64 daripada 27. Maka, {s60} ≈ 4'])], s, 1, 19),
  svgh(T(40, 40, '(a)', MU3, 18) + anggar(130, 7, 8, 52, 2) + T(40, 230, '(b)', MU3, 18) + anggar(320, 3, 4, 60, 3), 'Garis nombor anggaran punca kuasa dua 52 dan punca kuasa tiga 60', 370))

H2, H3 = f'<span style="font-size:.8em">{fr(1, 2)}</span>', f'<span style="font-size:.8em">{fr(1, 3)}</span>'
S(s, 'KONSEP', 'Punca kuasa dalam bentuk indeks',
  de(s, f'Punca kuasa ({sq("&nbsp;&nbsp;")} atau {sq("&nbsp;&nbsp;", 3)}) boleh diungkapkan sebagai indeks pecahan.')
  + bul(s, [f'{sq(25)} = {P(25, H2)}. Indeks {fr(1, 2)} mewakili punca kuasa dua.', f'{sq(27, 3)} = {P(27, H3)}. Indeks {fr(1, 3)} mewakili punca kuasa tiga.'])
  + work([('', [f'{sq(25)} = {sq(P(5, 2))} = 5', f'{sq(27, 3)} = {sq(P(3, 3), 3)} = 3'])], s, 1, 20),
  stack(p('<b>Perkaitan antara kuasa dengan tanda kurung</b>'),
        table(['Kuasa', 'Pendaraban berulang', 'Nilai'], [[f'−{P(5, 2)}', '−(5 × 5)', '−25'], [P('(−5)', 2), '(−5) × (−5)', '25'], [f'−{P(2, 3)}', '−(2 × 2 × 2)', '−8'], [P('(−2)', 3), '(−2) × (−2) × (−2)', '−8']], c, 20, rvrows=(0, 1, 2, 3)),
        note(f'−{P(5, 2)} tidak sama dengan {P("(−5)", 2)}. Tanpa kurungan, hanya 5 yang dikuasaduakan.', 'Awas:')))

assert 16 + 9 - 8 == 17 and 5 - 27 - 2 == -24 and 36 * 4 // 8 == 18 and Fr(3, 2) ** 3 == Fr(27, 8) and -27 + Fr(4, 10) * Fr(3, 2) == Fr(-264, 10)
S(s, 'CONTOH 25', 'Gabungan operasi melibatkan kuasa dan punca kuasa', '', '',
  p(f'Hitung nilai bagi setiap yang berikut. Lakukan pengiraan mengikut tertib operasi: <b>( ) → kuasa, punca kuasa → ×, ÷ (dari kiri ke kanan) → +, − (dari kiri ke kanan)</b>')
  + work([('(a)', [f'{P(4, 2)} + {sq(81)} + {P("(−2)", 3)}', '= 16 + 9 + (−8)', '= 25 − 8', '= 17']),
          ('(b)', [f'{P(25, H2)} + {P("(−3)", 3)} − {P(8, H3)}', f'= {sq(25)} + {P("(−3)", 3)} − {sq(8, 3)}', '= 5 + (−27) − 2', '= −22 − 2', '= −24']),
          ('(c)', [fr(f'{P(6, 2)} × {sq(64, 3)}', P(2, 3)), f'= {fr("36 × 4", 8)}', '= 18']),
          ('(d)', [f'−{P(3, 3)} + {sq("0.16")} × {sq(mx(3, 3, 8), 3)}', f'= −27 + 0.4 × {sq(fr(27, 8), 3)}', f'= −27 + 0.4 × {fr(3, 2)}', '= −27 + 0.6', '= −26.4'])], s, 4, 19))

assert 49 < 62 < 64 and round(62 ** .5) == 8
v = f'<rect x="120" y="30" width="200" height="200" rx="8" fill="{AM}" fill-opacity=".25" stroke="{AM}" stroke-width="7"/>' + T(220, 130, '62 cm²', AM, 26) + T(220, 256, '?', TX, 22) + T(98, 130, '?', TX, 22)
v2 = anggar(88, 7, 8, 62, 2)
S(s, 'CONTOH 26', 'Penyelesaian masalah: anggaran punca kuasa dua',
  p('Puan Devi ingin menampal reben pada sekeliling sekeping tapak bekas berbentuk segi empat sama. Luas permukaan tapak bekas itu ialah 62 cm². Anggarkan panjang reben yang diperlukan untuk mengelilingi tapak bekas tersebut.')
  + work([('Memahami masalah', ['Luas permukaan berbentuk segi empat sama = 62 cm²', 'Anggarkan panjang reben yang diperlukan.']), ('Merancang strategi', [f'Cari kuasa dua sempurna terhampir bagi {sq(62)} untuk menganggarkan nilainya.', 'Cari perimeter segi empat sama menggunakan nilai anggaran tersebut.'])], s, 1, 17),
  stack(f'<svg viewBox="0 0 500 130" role="img" aria-label="Garis nombor anggaran punca kuasa dua 62" style="width:100%">{v2}</svg>',
        work([('Melaksanakan strategi', [f'Oleh sebab 49 &lt; 62 dan 62 &lt; 64, maka 7 &lt; {sq(62)} dan {sq(62)} &lt; 8.', f'62 lebih hampir dengan 64. Jadi, {sq(62)} ≈ 8', 'Panjang reben = 4 × 8 = 32 cm']), ('Menyemak jawapan', ['Panjang sisi = 32 ÷ 4 = 8 cm', 'Luas = 8 × 8 = 64 ≈ 62 cm²']), ('Jawapan akhir', ['Panjang reben yang diperlukan ialah kira-kira 32 cm.'])], s, 1, 18)))

assert 15 ** 2 == 225 and 4 ** 3 == 64 and 225 * 3 + 190 == 865
S(s, 'CONTOH 27', 'Penyelesaian masalah: kuasa dua dan kuasa tiga',
  p('Sempena karnival sekolah, Farid dan rakan sekelasnya diberikan dua tugasan.')
  + bul(s, ['<b>Tugasan 1:</b> Bina papan dam gergasi berbentuk segi empat sama menggunakan 225 keping jubin segi empat sama.', '<b>Tugasan 2:</b> Bina kotak pameran besar berbentuk kubus untuk memuatkan 64 kotak hadiah kecil berbentuk kubus yang serupa, bersaiz 10 cm × 10 cm × 10 cm.'])
  + p('(a) Cari bilangan jubin pada satu sisi papan dam itu.<br>(b) Cari bilangan kotak hadiah kecil pada satu sisi kotak pameran.<br>(c) Harga sekeping jubin ialah RM3. Hitung jumlah kos membina papan dam dan kotak pameran.'),
  stack(table(['Saiz kotak pameran', 'Harga'], [['60 cm × 60 cm × 60 cm', 'RM320'], ['40 cm × 40 cm × 40 cm', 'RM190'], ['20 cm × 20 cm × 20 cm', 'RM70']], c, 18),
        work([('(a)', [f'Panjang sisi papan dam = {sq(225)} = 15 keping jubin']), ('(b)', [f'Panjang sisi kotak pameran = {sq(64, 3)} = 4 kotak hadiah kecil']), ('(c)', ['Panjang sisi kotak pameran = 4 × 10 cm = 40 cm', 'Jumlah kos = 225 × RM3 + RM190', '= RM675 + RM190', '= RM865'])], s, 1, 19)))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'nombornyata', 'slides.js')
HEAD = '/* Nota Bab 1 ikut buku teks Matematik T1 KP2027. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
