"""Bab 4 T1 (KP2027) Ungkapan Algebra: nota ikut buku teks (ayat dan susunan contoh ikut buku; nombor, nama dan konteks ditukar)."""
import os, sys, math
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
from graf import TR, PA, PU, AM, PK, GR, RD, MU, MU3, TX, NAV, mn

SUBS = [{"no": "4.1", "name": "Pemboleh Ubah dan Ungkapan Algebra", "col": "#34D399"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())
exec(open(os.path.join(HERE, 't1umum.py')).read())
s = '4.1'
c = COL[s]
URUT = {}


def sama(f_, g_, n):
    """dua ungkapan setara: diuji dengan beberapa nilai pecahan"""
    U = [Fr(3, 7), Fr(-5, 2), Fr(11, 3), Fr(-2), Fr(13, 5), Fr(7)]
    for k in range(6):
        v_ = [U[(k + 2 * j + j * j) % 6] + j for j in range(n)]
        assert f_(*v_) == g_(*v_), (v_, f_(*v_), g_(*v_))


x, y, a, b, m_, n, p_, q, h, k, r, t, w, z = (i(ch) for ch in 'xyabmnpqhkrtwz')
sm = lambda q_: f' &nbsp; <small style="color:{PK}">{q_}</small>'
lebar = lambda *xs: '<div style="display:flex;flex-direction:column;gap:12px;width:100%">' + ''.join(xs) + '</div>'
rup = lambda x0, y0, w_, h_, col, op=.2, rx=8, dash='': f'<rect x="{x0:.1f}" y="{y0:.1f}" width="{w_:.1f}" height="{h_:.1f}" rx="{rx}" fill="{col}" fill-opacity="{op}" stroke="{col}" stroke-width="2.5"{dash}/>'
GC = [TR, PA, PK, AM, GR, PU]


def guli(cx, cy, k_, u=1):
    return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{7.5 * u:.1f}" fill="{GC[k_ % 6]}"/><circle cx="{cx - 2.5 * u:.1f}" cy="{cy - 2.5 * u:.1f}" r="{2 * u:.1f}" fill="#fff" fill-opacity=".7"/>'


def balang(cx, y0, lab=True, u=1):
    """balang berisi guli yang tidak diketahui bilangannya; y0 = tapak"""
    W, H = 76 * u, 84 * u
    g = f'<clipPath id="bl{int(cx)}_{int(y0)}"><rect x="{cx - W / 2 + 4:.1f}" y="{y0 - H + 4:.1f}" width="{W - 8:.1f}" height="{H - 8:.1f}" rx="{16 * u:.1f}"/></clipPath><g clip-path="url(#bl{int(cx)}_{int(y0)})">'
    kk = 0
    for ro in range(5):
        for co in range(6):
            g += guli(cx - W / 2 + (9 + co * 14 + (ro % 2) * 7) * u, y0 - (11 + ro * 13) * u, kk * 5 + ro, u * .95); kk += 1
    g += '</g>'
    g += f'<rect x="{cx - W / 2:.1f}" y="{y0 - H:.1f}" width="{W:.1f}" height="{H:.1f}" rx="{18 * u:.1f}" fill="#fff" fill-opacity=".05" stroke="{MU3}" stroke-width="2.5"/><rect x="{cx - W * .34:.1f}" y="{y0 - H - 13 * u:.1f}" width="{W * .68:.1f}" height="{12 * u:.1f}" rx="4" fill="{NAV}" stroke="{MU3}" stroke-width="2.5"/>'
    return g + (f'<circle cx="{cx}" cy="{y0 - H * .46:.1f}" r="{17 * u:.1f}" fill="{NAV}" stroke="{AM}" stroke-width="2.5"/>' + T(cx, y0 - H * .46 + 1, '<i>x</i>', AM, 20 * u) if lab else '')


# ---------- 1 ----------
v = T(250, 32, 'Berapakah bilangan manik dalam setiap bekas?', MU3, 18)
for cx, l_, col in ((100, '<i>x</i>', AM), (250, '<i>y</i>', TR), (400, '<i>n</i>', PK)):
    v += balang(cx, 180, False, 1.25) + f'<circle cx="{cx}" cy="134" r="24" fill="{NAV}" stroke="{col}" stroke-width="3"/>' + T(cx, 135, l_, col, 27) + T(cx, 206, l_ + ' biji manik', col, 17)
v += L((90, 370), (300, 370), MU3, 4) + L((90, 370), (90 + 210 * math.cos(math.radians(40)), 370 - 210 * math.sin(math.radians(40))), PA, 5) + f'<path d="M160 370 A70 70 0 0 0 {90 + 70 * math.cos(math.radians(40)):.1f} {370 - 70 * math.sin(math.radians(40)):.1f}" fill="none" stroke="{AM}" stroke-width="3.5"/>' + T(178, 343, '<i>θ</i>', AM, 24) + T(290, 252, 'daun pintu pagar', PA, 16, 'start') + T(210, 392, 'kedudukan pintu tertutup', MU3, 15)
S(s, 'CONTOH 1', 'Pemboleh ubah',
  de(s, '<b>Pemboleh ubah</b> ialah kuantiti yang tidak diketahui atau berubah-ubah nilainya. Pemboleh ubah boleh diwakili dengan menggunakan huruf atau simbol.')
  + p('<b>CONTOH 1</b> Dengan menggunakan huruf atau simbol yang sesuai, wakilkan pemboleh ubah dalam setiap pernyataan berikut.<br>(a) Umur Encik Muthu yang bekerja sebagai pustakawan.<br>(b) Bilangan buku di Perpustakaan Desa.<br>(c) Sudut bukaan pintu pagar rumah Puan Lim.')
  + work([('', [f'(a) {x} = umur Encik Muthu', f'(b) {n} = bilangan buku di Perpustakaan Desa', f'(c) {i("θ")} = sudut bukaan pintu pagar rumah Puan Lim'])], s, 1, 20),
  stack(svgh(v, 'Tiga bekas manik yang tidak diketahui bilangannya diwakili x, y dan n; sudut bukaan pintu pagar diwakili theta', 412),
        note(f'{i("θ")} disebut sebagai <i>theta</i>. Simbol ini sering digunakan untuk mewakili sudut atau perubahan suhu.', 'Info:')))

# ---------- 2 ----------
v = f'<rect x="10" y="10" width="480" height="235" rx="16" fill="{TR}" fill-opacity=".16"/><rect x="10" y="225" width="480" height="125" rx="16" fill="{GR}" fill-opacity=".3"/>'
v += f'<circle cx="420" cy="60" r="26" fill="{AM}"/>' + T(308, 52, '<i>T</i> = suhu udara', TX, 17) + T(308, 74, 'di padang', TX, 17)
v += L((90, 290), (90, 50), MU3, 6) + f'<path d="M93 54 h84 v44 h-84 z" fill="{PK}" fill-opacity=".85"/>' + GF.arrow((62, 170), (62, 52), AM, 2.5) + GF.arrow((62, 170), (62, 288), AM, 2.5) + T(108, 150, '<i>h</i> = tinggi', TX, 17, 'start') + T(108, 172, 'tiang bendera', TX, 17, 'start')
for q_ in range(9):
    cx, cy = 215 + (q_ % 5) * 50 + (q_ // 5) * 24, 236 + (q_ // 5) * 46
    v += f'<circle cx="{cx}" cy="{cy - 12}" r="8" fill="#F3D3B0"/><path d="M{cx - 11} {cy + 20} v-12 a11 11 0 0 1 22 0 v12 z" fill="{(TR, PA)[q_ % 2]}"/>'
v += T(320, 328, '<i>n</i> = bilangan murid di padang', TX, 17)
S(s, 'CONTOH 2', 'Pemalar dan pemboleh ubah',
  p('Kuantiti yang diwakili oleh huruf atau simbol mungkin mempunyai nilai tetap atau nilai berubah.')
  + de(s, '<b>Pemalar</b> ialah nilai sesuatu kuantiti yang tetap atau tidak berubah.<br><b>Pemboleh ubah</b> merupakan kuantiti yang mempunyai nilai berubah-ubah mengikut masa atau keadaan.')
  + p(f'<b>CONTOH 2</b> Rajah menunjukkan suasana padang sebuah sekolah pada waktu pagi. Tentukan sama ada setiap kuantiti {i("T")}, {h} dan {n} ialah pemalar atau pemboleh ubah. Berikan sebab untuk jawapan anda.'),
  stack(f'<svg class="sl-svg" viewBox="0 0 500 360" style="width:100%;max-height:285px;min-height:0" role="img" aria-label="Padang sekolah dengan tiang bendera, matahari dan murid">{v}</svg>',
        table(['Kuantiti', 'Jenis', 'Sebab'], [[i('T'), 'Pemboleh ubah', 'Mempunyai nilai yang berubah kerana suhu udara berbeza pada setiap masa.'], [h, f'<span style="color:{AM}">Pemalar</span>', 'Mempunyai nilai yang tetap kerana tinggi tiang bendera tidak berubah.'], [n, 'Pemboleh ubah', 'Mempunyai nilai yang berubah kerana bilangan murid di padang berbeza pada setiap masa.']], c, 15, rvrows=(0, 1, 2))))

# ---------- 3 ----------
v = ''
for y0, js, gs, lab in ((112, 1, 0, '<i>x</i> biji guli'), (246, 1, 4, '(<i>x</i> + 4) biji guli'), (380, 3, 0, '3<i>x</i> biji guli')):
    v += rup(12, y0 - 106, 476, 122, GF.BD, .5, 14) + ''.join(balang(62 + 86 * q_, y0 + 4, True, .92) for q_ in range(js)) + ''.join(guli(122 + 22 * q_, y0 - 6, q_, 1.2) for q_ in range(gs)) + rvs(T(400, y0 - 40, lab, AM, 19))
wt = lambda t_, l_, col: f'<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.3"><span style="font-size:28px;font-weight:700;color:{col}">{t_}</span><small style="color:{col}">{l_}</small></span>'
S(s, 'KONSEP', 'Ungkapan algebra dan sebutan',
  p(f'Setiap balang mengandungi {x} biji guli. Bilangan guli dalam setiap situasi diwakili dengan <b>ungkapan algebra</b>, seperti {x}, {x} + 4 dan 3{x}.')
  + p(f'Jika {m_} biji guli ditambah kepada (5{x} + 6) biji guli, bilangan guli ialah')
  + f'<div style="display:flex;gap:18px;align-items:flex-start;justify-content:center;padding:14px;background:#131C2E;border:1px solid #22304A;border-radius:18px">{wt(m_, "Sebutan pertama", TR)}<span style="font-size:26px">+</span>{wt("5" + x, "Sebutan kedua", AM)}<span style="font-size:26px">+</span>{wt("6", "Sebutan ketiga", PK)}</div>'
  + bul(s, [f'{m_}: sebutan pertama terdiri daripada pemboleh ubah.', f'5{x}: sebutan kedua terdiri daripada pekali dan pemboleh ubah.', '6: sebutan ketiga ialah nombor (pemalar).'])
  + note(f'3{x} bermaksud 3 × {x}. Sebutan yang mengandungi pemboleh ubah ialah sebutan algebra.'),
  svgh(v, 'Balang guli: satu balang x biji, satu balang dan 4 biji guli, tiga balang 3x biji', 405))

# ---------- 4 ----------
sama(lambda x_, y_: 12 * x_ + Fr(12, 3) * y_, lambda x_, y_: 12 * x_ + 4 * y_, 2)
S(s, 'CONTOH 3', 'Membentuk ungkapan algebra',
  p('Bentukkan satu ungkapan algebra bagi setiap yang berikut.')
  + p(f'(a) {w} ditolak daripada 15.<br>(b) Kumar berlari sejauh {x} km dalam seminggu, manakala Jia Hui berlari sejauh {y} km dalam masa tiga minggu. Berapakah jumlah jarak larian mereka dalam tempoh 12 minggu?')
  + work([('(a)', [f'15 − {w}']), ('(b)', [f'Jarak larian Kumar dalam 12 minggu = 12 × {x} = 12{x}', f'Jarak larian Jia Hui dalam 12 minggu = {fr(12, 3)} × {y} = 4{y}', f'Jumlah jarak larian mereka = (12{x} + 4{y}) km'])], s, 1, 20),
  stack(table(['Pernyataan', 'Ungkapan algebra'], [[f'5 lebih daripada {x}', f'{x} + 5'], [f'7 kurang daripada {y}', f'{y} − 7'], [f'Hasil darab {p_} dan 2', f'2{p_}'], [f'{k} dibahagi dengan 4', fr(k, 4)], [f'Beza antara {a} dan {b}, jika {a} lebih besar daripada {b}', f'{a} − {b}'], [f'Harga 3 batang pen jika harga sebatang pen ialah RM{m_}', f'RM3{m_}']], c, 18),
        note(f'Perhatikan tertib penolakan. {w} ditolak daripada 15 ditulis 15 − {w}, bukan {w} − 15.', 'Awas:')))

# ---------- 5 ----------
sama(lambda s_, k_: 8 * (s_ - k_), lambda s_, k_: 8 * s_ - 8 * k_, 2)
v = T(30, 30, 'Satu bekas kerepek', MU3, 17, 'start') + rup(30, 50, 440, 50, AM, .2) + T(250, 75, 'harga jual, RM<i>y</i>', AM, 18) + rup(30, 112, 280, 50, TR, .2) + T(170, 137, 'harga kos, RM<i>k</i>', TR, 18) + rvs(rup(310, 112, 160, 50, GR, .3) + T(390, 128, 'keuntungan', GR, 16) + T(390, 148, 'RM(<i>y</i> − <i>k</i>)', GR, 16))
v += rvs(''.join(rup(30 + q_ * 55, 200, 50, 40, GR, .3) + T(55 + q_ * 55, 220, '<i>y</i> − <i>k</i>', GR, 14) for q_ in range(8)) + T(250, 266, '8 bekas: keuntungan RM8(<i>y</i> − <i>k</i>)', GR, 18))
S(s, 'CONTOH 4', 'Menulis pernyataan atau situasi',
  p('Tuliskan satu pernyataan atau situasi bagi setiap ungkapan algebra yang diberi.')
  + p(f'(a) 4{p_} + 9, dengan keadaan {p_} ialah pemboleh ubah.<br>(b) 8({y} − {k}), dengan keadaan {y} dan {k} masing-masing ialah harga jual dan harga kos bagi setiap bekas kerepek.')
  + work([('(a)', [f'Hasil tambah 4 kali pemboleh ubah {p_} dan 9.']), ('(b)', [f'Keuntungan bagi jualan 8 bekas kerepek, dengan harga jual RM{y} dan harga kos RM{k} bagi setiap bekas.'])], s, 1, 20)
  + note('Keuntungan = harga jual − harga kos', 'Ingat semula:'),
  stack(svgh(v, 'Model bar harga jual, harga kos dan keuntungan bagi 8 bekas kerepek', 290), note(f'Satu ungkapan boleh mewakili pelbagai situasi. Contohnya, 4{p_} + 9 juga boleh mewakili jumlah harga, dalam RM, bagi 4 buah buku berharga RM{p_} setiap satu dan sebuah beg berharga RM9.', 'Info:')))
URUT['4.1/5'] = 'b:1,f,b'

# ---------- 6 ----------
x2 = lambda ch, e=2: pw(i(ch), e)


def cip(items, col):
    return '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' + ''.join(f'<div style="padding:12px;border-radius:14px;border:2px solid {col};background:#131C2E;text-align:center;font-size:21px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px"><span>{t_}</span></div>' for t_ in items) + '</div>'


S(s, 'DEFINISI', 'Sebutan serupa dan sebutan tak serupa',
  de(s, '<b>Sebutan serupa</b> ialah sebutan-sebutan yang mempunyai pemboleh ubah yang sama dan kuasa yang sama.')
  + cip([f'{k} dan 6{k}', f'15{a}{b} dan {fr(1, 3)}{b}{a}', f'0.7{x2("t")}, {fr(5, 4)}{x2("t")} dan −2{x2("t")}', f'3{x2("p")}{q} dan 1.5{q}{x2("p")}'], GR)
  + note(f'{a}{b} = {b}{a} mengikut hukum kalis tukar tertib. Maka, 15{a}{b} dan {fr(1, 3)}{b}{a} ialah sebutan serupa.'),
  stack(f'<div class="sl-def" style="--c:{PK}"><p><b>Sebutan tak serupa</b> ialah sebutan-sebutan yang tidak mempunyai pemboleh ubah yang sama dan kuasa yang sama.</p></div>',
        cip([f'4{m_} dan 4{n}', f'−3{x}{y} dan 8{x}{z}', f'6{x2("w")} dan 6{w}', f'0.5{x2("a")}{x2("b", 3)} dan −{fr(3, 4)}{x2("a", 3)}{x2("b")}'], PK),
        note('Pekali tidak menentukan sama ada sebutan itu serupa. Bandingkan pemboleh ubah dan kuasanya sahaja.', 'Tip:')))

# ---------- 7 ----------
SR, ST = 'Sebutan serupa', f'<span style="color:{PK}">Sebutan tak serupa</span>'
S(s, 'CONTOH 5', 'Mengenal pasti sebutan serupa', '', '', lebar(
  p('Kenal pasti sama ada sebutan-sebutan dalam setiap ungkapan algebra berikut ialah sebutan serupa atau sebutan tak serupa. Berikan sebab untuk jawapan anda.'),
  table(['Ungkapan algebra', 'Sebutan serupa / Sebutan tak serupa', 'Sebab'], [
      [f'<span style="white-space:nowrap">(a) &nbsp; −8{k} + {fr(3, 4)}{k}</span>', SR, 'Pemboleh ubah yang sama dan kuasa yang sama.'],
      [f'<span style="white-space:nowrap">(b) &nbsp; 7{a}{b} + 2.6{b}{a}</span>', SR, f'Pemboleh ubah {a}{b} sama dengan {b}{a} dan kuasa yang sama.'],
      [f'<span style="white-space:nowrap">(c) &nbsp; 4{y} + 9{x2("y")}</span>', ST, f'Pemboleh ubah {y} mempunyai kuasa yang berbeza.'],
      [f'<span style="white-space:nowrap">(d) &nbsp; 5{m_}{n} − {m_}{k}</span>', ST, f'Pemboleh ubah {m_}{n} tidak sama dengan {m_}{k} walaupun kuasa kedua-dua sebutan sama.']], c, 20, rvrows=range(4))))

# ---------- 8 ----------
sama(lambda a_, b_: 6 * a_ * b_ ** 2, lambda a_, b_: (6 * a_) * b_ ** 2, 2); sama(lambda a_, b_: 6 * a_ * b_ ** 2, lambda a_, b_: (6 * a_ * b_) * b_, 2); sama(lambda a_, b_: 6 * a_ * b_ ** 2, lambda a_, b_: (6 * b_ ** 2) * a_, 2)
sama(lambda P_, Q_: 8 * P_ ** 3 * Q_, lambda P_, Q_: (8 * P_ * Q_) * P_ ** 2, 2); sama(lambda P_, Q_: 8 * P_ ** 3 * Q_, lambda P_, Q_: (8 * P_ ** 3) * Q_, 2)
HD = ['Hasil darab faktor', 'Pemboleh ubah / Sebutan algebra', 'Pekali']
S(s, 'CONTOH 6', 'Pekali bagi satu sebutan algebra',
  de(s, '<b>Pekali</b> ialah faktor yang didarab dengan satu pemboleh ubah atau sebutan algebra. Pekali boleh terdiri daripada nombor atau sebutan algebra.')
  + p(f'Jadual berikut menunjukkan pekali daripada hasil darab faktor 6{a}{x2("b")}.')
  + table(HD, [[f'6 × {a}{x2("b")}', f'{a}{x2("b")}', '6'], [f'6{a} × {x2("b")}', x2('b'), f'6{a}'], [f'6{a}{b} × {b}', b, f'6{a}{b}'], [f'6{x2("b")} × {a}', a, f'6{x2("b")}']], c, 19),
  stack(p(f'<b>CONTOH 6</b> Diberi 8{x2("p", 3)}{q}, tentukan pekali bagi setiap yang berikut.<br>(a) {x2("p", 3)}{q} &nbsp;&nbsp; (b) {x2("p")} &nbsp;&nbsp; (c) {q}'),
        table(HD, [[f'(a) 8 × {x2("p", 3)}{q}', f'{x2("p", 3)}{q}', '8'], [f'(b) 8{p_}{q} × {x2("p")}', x2('p'), f'8{p_}{q}'], [f'(c) 8{x2("p", 3)} × {q}', q, f'8{x2("p", 3)}']], PA, 19, rvrows=(0, 1, 2)),
        note(f'Dalam 4{x} − 3{y}, pekali {x} ialah 4 dan pekali {y} ialah −3. Pekali {x} dalam sebutan {x} ialah 1, dan dalam sebutan −{x} ialah −1.', 'Info:')))


# ---------- 9, 10 jubin algebra ----------
def jx(x0, y0, H=76):
    return f'<rect x="{x0}" y="{y0}" width="24" height="{H}" rx="4" fill="{GR}" fill-opacity=".75" stroke="{NAV}" stroke-width="2"/>' + T(x0 + 12, y0 + H / 2, '<i>x</i>', TX, 17)


def j1(x0, y0, neg=False):
    return f'<rect x="{x0}" y="{y0}" width="24" height="24" rx="4" fill="{RD if neg else PA}" fill-opacity=".8" stroke="{NAV}" stroke-width="2"/>' + T(x0 + 12, y0 + 13, '−1' if neg else '1', TX, 14)


sama(lambda x_: 1 + 2 * x_ + 3 + x_, lambda x_: 3 * x_ + 4, 1)
v = T(200, 24, 'Susun semula jubin yang serupa', MU3, 17)
v += j1(40, 78) + T(90, 91, '+', MU3, 20) + jx(116, 52) + jx(144, 52) + T(194, 91, '+', MU3, 20) + ''.join(j1(220, 52 + 26 * q_) for q_ in range(3)) + T(272, 91, '+', MU3, 20) + jx(298, 52)
v += T(52, 152, '1', TR, 20) + T(90, 152, '+', TR, 20) + T(142, 152, '2<i>x</i>', TR, 20) + T(194, 152, '+', TR, 20) + T(232, 152, '3', TR, 20) + T(272, 152, '+', TR, 20) + T(310, 152, '<i>x</i>', TR, 20)
v += rvs(GF.arrow((180, 176), (180, 206), PK, 3) + ''.join(jx(80 + 28 * q_, 218) for q_ in range(3)) + T(192, 257, '+', MU3, 20) + ''.join(j1(220 + 26 * (q_ // 2), 230 + 26 * (q_ % 2)) for q_ in range(4)) + T(120, 316, '3<i>x</i>', AM, 22) + T(192, 316, '+', AM, 22) + T(245, 316, '4', AM, 22))
v2 = j1(110, 45) + T(122, 86, '1', PK, 15) + T(98, 58, '1', PK, 15) + T(122, 112, 'Luas = 1 × 1 = 1 unit²', TX, 15) + jx(350, 18, 58) + T(338, 47, '<i>x</i>', PK, 16) + T(362, 88, '1', PK, 15) + T(362, 112, 'Luas = 1 × <i>x</i> = <i>x</i> unit²', TX, 15)
S(s, 'KONSEP', 'Kaedah jubin algebra',
  de(s, 'Penambahan dan penolakan sebutan algebra hanya boleh berlaku ke atas <b>sebutan serupa</b>.')
  + bul(s, [f'4{x} + 5{x} = 9{x} &nbsp; dan &nbsp; 8{y} − 2{y} = 6{y}', f'4{x} + 5{y} tidak boleh dipermudahkan lagi kerana 4{x} dan 5{y} ialah sebutan tak serupa.'])
  + p(f'Ungkapan algebra boleh dipermudahkan dengan kaedah jubin algebra. Contoh: 1 + 2{x} + 3 + {x}')
  + work([('', [f'1 + 2{x} + 3 + {x}', f'= 2{x} + {x} + 1 + 3', f'= 3{x} + 4'])], s, 1, 20),
  stack(f'<svg class="sl-svg" viewBox="0 0 400 338" style="width:100%;max-height:350px;min-height:0" role="img" aria-label="Jubin algebra bagi 1 tambah 2x tambah 3 tambah x disusun semula menjadi 3x tambah 4">{v}</svg>',
        f'<svg class="sl-svg" viewBox="0 0 500 128" style="width:100%;min-height:0" role="img" aria-label="Luas jubin algebra mewakili nilainya">{v2}</svg>'))
URUT['4.1/9'] = 'b:2,f,b'

sama(lambda x_: 3 * x_ + 2 + 2 * x_ - 5, lambda x_: 5 * x_ - 3, 1)
v = T(30, 26, '3<i>x</i> + 2 + 2<i>x</i> − 5', TR, 20, 'start')
v += ''.join(jx(30 + 28 * q_, 48) for q_ in range(3)) + j1(134, 61) + j1(134, 87) + ''.join(jx(184 + 28 * q_, 48) for q_ in range(2)) + ''.join(j1(262 + 27 * q_, 74, True) for q_ in range(5))
v += rvs(T(30, 160, 'Kumpulkan jubin yang serupa', MU3, 17, 'start') + ''.join(jx(30 + 28 * q_, 178) for q_ in range(5)) + ''.join(j1(262 + 27 * q_, 184) for q_ in range(2)) + ''.join(j1(262 + 27 * q_, 216, True) for q_ in range(5)))
v += rvs(''.join(f'<rect x="{259 + 27 * q_}" y="180" width="30" height="64" rx="8" fill="none" stroke="{PK}" stroke-width="2.5" stroke-dasharray="5 4"/>' + L((262 + 27 * q_, 241), (286 + 27 * q_, 184), PK, 2.5) for q_ in range(2)) + T(330, 196, '2 pasangan sifar', PK, 16, 'start'))
v += rvs(T(30, 290, 'Hasil', MU3, 17, 'start') + ''.join(jx(30 + 28 * q_, 308) for q_ in range(5)) + ''.join(j1(262 + 27 * q_, 334, True) for q_ in range(3)) + T(98, 408, '5<i>x</i>', AM, 22) + T(301, 408, '−3', AM, 22))
S(s, 'KONSEP', 'Jubin algebra bagi sebutan negatif',
  p(f'Permudahkan 3{x} + 2 + 2{x} − 5 dengan kaedah jubin algebra.')
  + steps(s, [f'Kumpulkan sebutan serupa: 3{x} + 2{x} + 2 − 5', 'Satu jubin 1 dan satu jubin −1 membentuk <b>pasangan sifar</b> kerana 1 + (−1) = 0. Keluarkan dua pasangan sifar.', f'Baki jubin ialah lima jubin {x} dan tiga jubin −1.', f'3{x} + 2 + 2{x} − 5 = 5{x} − 3'])
  + note(f'5{x} dan −3 ialah sebutan tak serupa. Maka, 5{x} − 3 tidak boleh ditulis sebagai 2{x}.', 'Awas:'),
  svgh(v, 'Jubin algebra bagi 3x tambah 2 tambah 2x tolak 5: dua pasangan sifar dikeluarkan, hasilnya 5x tolak 3', 430))
URUT['4.1/10'] = 'f:1,b:1,f:1,b:1,f:1,b:1,b'

# ---------- 11 ----------
sama(lambda x_: (3 * x_ + 9) + (4 * x_ - 5), lambda x_: 7 * x_ + 4, 1)
sama(lambda M_, N_: (6 * M_ * N_ + 2) - (N_ * M_ + 7), lambda M_, N_: 5 * M_ * N_ - 5, 2)
sama(lambda a_, b_: (4 * a_ + 3 * b_) - (a_ - 2 * b_), lambda a_, b_: 3 * a_ + 5 * b_, 2)
hl = lambda t_: f'<span style="background:{AM}33;border-radius:6px;padding:0 5px">{t_}</span>'
S(s, 'CONTOH 7', 'Menambah dan menolak ungkapan algebra',
  p(f'Permudahkan setiap yang berikut.<br>(a) (3{x} + 9) + (4{x} − 5) &nbsp;&nbsp; (b) (6{m_}{n} + 2) − ({n}{m_} + 7)')
  + work([('(a)', [f'(3{x} + 9) + (4{x} − 5)', f'= 3{x} + 9 + 4{x} − 5', f'= {hl(f"3{x} + 4{x}")} + 9 − 5{sm("Kumpul dan permudahkan sebutan serupa.")}', f'= 7{x} + 4'])], s, 1, 20)
  + note('Tanda + di hadapan kurungan tidak mengubah tanda sebutan di dalam kurungan. Tanda − mengubah tanda setiap sebutan di dalam kurungan.'),
  stack(work([('(b)', [f'(6{m_}{n} + 2) − ({n}{m_} + 7)', f'= 6{m_}{n} + 2 − {m_}{n} − 7{sm(f"{n}{m_} = {m_}{n}, hukum kalis tukar tertib")}', f'= {hl(f"6{m_}{n} − {m_}{n}")} + 2 − 7{sm("Kumpul sebutan serupa.")}', f'= 5{m_}{n} − 5'])], s, 1, 20),
        note(f'(4{a} + 3{b}) − ({a} − 2{b}) = 4{a} + 3{b} − {a} <b>+ 2{b}</b> = 3{a} + 5{b}. Kesilapan yang biasa berlaku ialah menulis −2{b} selepas membuka kurungan.', 'Awas:')))

# ---------- 12 ----------
sama(lambda x_: 3 * x_ * (-4 * x_), lambda x_: -12 * x_ ** 2, 1); assert 6 * 5 == 30 and Fr(-42, 7) == -6
sama(lambda h_: 4 * h_ * (-3 * h_), lambda h_: -12 * h_ ** 2, 1); sama(lambda M_, N_: 20 * M_ * N_ ** 3 / (4 * N_), lambda M_, N_: 5 * M_ * N_ ** 2, 2)
cr = lambda t_: f'<s style="text-decoration-thickness:2px;text-decoration-color:{PK}">{t_}</s>'
S(s, 'CONTOH 8', 'Mendarab dan membahagi sebutan algebra',
  p('Perhatikan tanda negatif semasa melakukan operasi asas aritmetik. Darab nombor dengan nombor dan pemboleh ubah dengan pemboleh ubah.')
  + formula(f'3{x} × (−4{x}) = 3 × (−4) × {x} × {x} = −12{x2("x")}', c)
  + p(f'<b>CONTOH 8</b> Permudahkan setiap yang berikut.<br>(a) 6 × 5{w} &nbsp; (b) −42{a}{b} ÷ 7 &nbsp; (c) 4{h} × (−3{h}) &nbsp; (d) 20{m_}{x2("n", 3)} ÷ 4{n}')
  + work([('(a)', [f'6 × 5{w} = 30{w}']), ('(b)', [f'−42{a}{b} ÷ 7 = {fr("−42", 7)}{a}{b}', f'= −6{a}{b}'])], s, 2, 20),
  stack(work([('(c)', [f'4{h} × (−3{h}) = 4 × (−3) × {h} × {h}', f'= −12 × {x2("h")}', f'= −12{x2("h")}']),
        ('(d)', [f'20{m_}{x2("n", 3)} ÷ 4{n} = {fr(f"20{m_}{x2("n", 3)}", f"4{n}")}', f'= {fr(f"{cr("20")} × {m_} × {cr(n)} × {n} × {n}", f"{cr("4")} × {cr(n)}")}{sm("20 ÷ 4 = 5")}', f'= 5 × {m_} × {n} × {n}', f'= 5{m_}{x2("n")}'])], s, 1, 20),
        note(f'{h} × {h} = {x2("h")}, bukan 2{h}. &nbsp; {h} + {h} = 2{h}.', 'Awas:')))

# ---------- 13 model bar ----------
sama(lambda x_: 3 * (2 * x_ + 5), lambda x_: 6 * x_ + 15, 1); sama(lambda x_: (9 * x_ + 12) / 3, lambda x_: 3 * x_ + 4, 1)
XB, NB = AM, GR


def bar1(x0, y0, ux=52, un=130):
    return ''.join(rup(x0 + q_ * ux, y0, ux, 38, XB, .28, 3) + T(x0 + (q_ + .5) * ux, y0 + 20, '<i>x</i>', TX, 18) for q_ in range(2)) + rup(x0 + 2 * ux, y0, un, 38, NB, .28, 3) + T(x0 + 2 * ux + un / 2, y0 + 20, '5', TX, 18)


v = bar1(110, 20) + T(162, 76, '2<i>x</i>', XB, 17) + T(279, 76, '5', NB, 17) + rvs(GF.arrow((227, 92), (227, 122), PK, 3) + T(262, 106, '× 3', PK, 18) + ''.join(bar1(110, 134 + 38 * q_) for q_ in range(3)) + f'<path d="M356 136 q12 0 12 14 v26 q0 15 12 15 q-12 0 -12 15 v26 q0 14 -12 14" fill="none" stroke="{PK}" stroke-width="2.5"/>' + T(388, 191, '3(2<i>x</i> + 5)', PK, 18, 'start')) + rvs(T(162, 272, '6<i>x</i>', XB, 20) + T(279, 272, '15', NB, 20) + T(220, 272, '+', TX, 20))
va = f'<svg class="sl-svg" viewBox="0 0 500 292" style="width:100%;max-height:306px;min-height:0" role="img" aria-label="Model bar 3 kali 2x tambah 5">{v}</svg>'
v = rup(30, 20, 240, 38, XB, .28, 3) + T(150, 40, '9<i>x</i>', TX, 18) + rup(270, 20, 200, 38, NB, .28, 3) + T(370, 40, '12', TX, 18) + T(250, 76, '9<i>x</i> + 12', MU3, 17)
v += rvs(GF.arrow((250, 92), (250, 122), PK, 3) + T(285, 106, '÷ 3', PK, 18) + ''.join(rup(30 + q_ * 80, 134, 80, 38, XB, .28, 3) + T(70 + q_ * 80, 154, '3<i>x</i>', TX, 18) for q_ in range(3)) + ''.join(rup(270 + q_ * 200 / 3, 134, 200 / 3, 38, NB, .28, 3) + T(270 + (q_ + .5) * 200 / 3, 154, '4', TX, 18) for q_ in range(3)))
v += rvs(''.join(rup(14 + q_ * 162, 204, 80, 38, XB, .28, 3) + T(54 + q_ * 162, 224, '3<i>x</i>', TX, 18) + rup(94 + q_ * 162, 204, 200 / 3, 38, NB, .28, 3) + T(94 + 100 / 3 + q_ * 162, 224, '4', TX, 18) + T(87 + q_ * 162, 264, '3<i>x</i> + 4', AM, 17) for q_ in range(3)))
vb = f'<svg class="sl-svg" viewBox="0 0 500 292" style="width:100%;max-height:306px;min-height:0" role="img" aria-label="Model bar 9x tambah 12 dibahagi 3">{v}</svg>'
kol = lambda t_, sv, j: f'<div style="display:flex;flex-direction:column;gap:10px"><div style="font-size:22px;font-weight:700;color:{c};min-height:54px;display:flex;align-items:center;gap:8px">{t_}</div>{sv}<div class="rv" style="font-size:22px;font-weight:700;color:{AM};min-height:54px;display:flex;align-items:center;gap:6px">{j}</div></div>'
S(s, 'KONSEP', 'Mendarab dan membahagi ungkapan algebra: model bar', '', '',
  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:26px;width:100%">' + kol(f'<span>1. &nbsp; 3(2{x} + 5)</span>', va, f'<span>3(2{x} + 5) = 6{x} + 15</span>') + kol(f'<span>2. &nbsp; {fr(f"9{x} + 12", 3)}</span>', vb, f'<span>{fr(f"9{x} + 12", 3)} = 3{x} + 4</span>') + '</div>')

# ---------- 14 ----------
sama(lambda n_: 4 * (3 * n_ - 7), lambda n_: 12 * n_ - 28, 1); sama(lambda P_: (24 * P_ + 40) / 8, lambda P_: 3 * P_ + 5, 1)
S(s, 'CONTOH 9', 'Mendarab dan membahagi ungkapan dengan pemalar',
  p(f'Permudahkan setiap yang berikut.<br>(a) 4(3{n} − 7) &nbsp;&nbsp; (b) {fr(f"24{p_} + 40", 8)}')
  + work([('(a)', [f'4(3{n} − 7)', f'= 4 × 3{n} − 4 × 7', f'= 12{n} − 28'])], s, 1, 21)
  + note(f'Hukum kalis agihan: {a} × ({b} − {i("c")}) = ({a} × {b}) − ({a} × {i("c")})', 'Ingat semula:')
  + note(f'4(3{n} − 7) bukan 12{n} − 7. Setiap sebutan di dalam kurungan mesti didarab dengan 4.', 'Awas:'),
  stack(work([('(b)', [fr(f'24{p_} + 40', 8), f'= {fr(f"24{p_}", 8)} + {fr(40, 8)}', f'= 3{p_} + 5'])], s, 1, 21), note('Asingkan ungkapan algebra kepada dua sebutan dan permudahkan.', 'Tip:')))

# ---------- 15 ----------
sama(lambda a_, b_: 4 * (3 * a_ - 2 * b_ + 5) - 3 * (a_ + 6 * b_ - 2), lambda a_, b_: 9 * a_ - 26 * b_ + 26, 2)
sama(lambda z_, r_: Fr(3, 4) * (8 * z_ + r_ - 12) + (24 * z_ - 14 * r_) / 8, lambda z_, r_: 9 * z_ - r_ - 9, 2)
hk = h + k
S(s, 'CONTOH 10', 'Gabungan operasi bagi ungkapan algebra',
  p(f'Permudahkan setiap yang berikut.<br>(a) 4(3{a} − 2{b} + 5) − 3({a} + 6{b} − 2)<br>(b) {fr(3, 4)}(8{hk} + {r} − 12) + {fr(f"24{hk} − 14{r}", 8)}')
  + work([('(a)', [f'4(3{a} − 2{b} + 5) − 3({a} + 6{b} − 2)', f'= 12{a} − 8{b} + 20 − 3{a} − 18{b} + 6', f'= 12{a} − 3{a} − 8{b} − 18{b} + 20 + 6', f'= 9{a} − 26{b} + 26'])], s, 1, 20)
  + note('−3 × (−2) = 6. Perhatikan tanda bagi setiap sebutan.', 'Awas:'),
  stack(work([('(b)', [f'{fr(3, 4)}(8{hk} + {r} − 12) + {fr(f"24{hk} − 14{r}", 8)}', f'= 6{hk} + {fr(3, 4)}{r} − 9 + ({fr(24, 8)}{hk} − {fr(14, 8)}{r})', f'= 6{hk} + {fr(3, 4)}{r} − 9 + 3{hk} − {fr(7, 4)}{r}', f'= 6{hk} + 3{hk} + {fr(3, 4)}{r} − {fr(7, 4)}{r} − 9', f'= 9{hk} − {r} − 9'])], s, 1, 20),
        note(f'{fr(3, 4)}{r} − {fr(7, 4)}{r} = −{fr(4, 4)}{r} = −{r}', 'Semak:')))

# ---------- 16 ----------
assert 200 - 18 * 3 - 12 * 5 == 86
v = f'<rect x="20" y="30" width="460" height="150" rx="16" fill="none" stroke="{MU}" stroke-width="2.5"/><path d="M20 46 a16 16 0 0 1 16 -16 h428 a16 16 0 0 1 16 16 v20 h-460 z" fill="{TR}" fill-opacity=".3"/>' + T(250, 49, 'Kolam Renang Ria: harga tiket', TX, 18)
for x0, l_, h_, col in ((40, 'Dewasa', 'RM18', AM), (260, 'Kanak-kanak', 'RM12', PK)):
    v += f'<path d="M{x0} 84 h200 v28 a10 10 0 0 0 0 20 v28 h-200 v-28 a10 10 0 0 0 0 -20 z" fill="{col}" fill-opacity=".15" stroke="{col}" stroke-width="2.5"/>' + T(x0 + 100, 108, l_, TX, 18) + T(x0 + 100, 136, h_, col, 22)
S(s, 'CONTOH 11', 'Penyelesaian masalah: dua pemboleh ubah',
  p(f'Puan Aisyah membeli {x} keping tiket dewasa dan {y} keping tiket kanak-kanak untuk masuk ke sebuah kolam renang, dengan harga masing-masing RM18 dan RM12 sekeping. Dia mempunyai wang berjumlah RM200. Berapakah baki wang Puan Aisyah, dalam sebutan {x} dan {y}, selepas membeli tiket-tiket itu?')
  + work([('', [f'Jumlah harga tiket dewasa (RM) = {x} × 18 = 18{x}', f'Jumlah harga tiket kanak-kanak (RM) = {y} × 12 = 12{y}', f'Baki wang (RM) = 200 − 18{x} − 12{y}'])], s, 1, 20),
  stack(f'<svg class="sl-svg" viewBox="0 0 500 200" style="width:100%;min-height:0" role="img" aria-label="Harga tiket kolam renang: dewasa RM18, kanak-kanak RM12">{v}</svg>',
        work([('Nilai ungkapan', [f'Jika {x} = 3 dan {y} = 5,', f'200 − 18{x} − 12{y}', '= 200 − 18(3) − 12(5)', '= 200 − 54 − 60', '= 86', 'Baki wang Puan Aisyah ialah RM86.'])], s, 1, 19)))

# ---------- 17, 18 ----------
D = [(0, 35), (5, 42), (10, 49), (15, 56)]
assert all(35 + Fr('1.4') * t_ == v_ for t_, v_ in D) and Fr(7, 5) == Fr('1.4')
S(s, 'CONTOH 12', 'Penyelesaian masalah: ungkapan daripada data',
  p(f'Sebuah tangki tadahan di kebun sekolah mengandungi 35 liter air. Sofea menghidupkan pam untuk mengisi tangki itu dan merekodkan isi padu air setiap 5 minit. Bagaimanakah isi padu air selepas {t} minit pam dihidupkan boleh diungkapkan?')
  + table([f'Masa, {t} (minit)', *[t_ for t_, _ in D]], [['<b>Isi padu air (liter)</b>', *[v_ for _, v_ in D]]], c, 19)
  + work([('Memahami masalah', ['Isi padu awal air = 35 liter', 'Isi padu air direkodkan setiap 5 minit.', f'Ungkapkan isi padu air selepas {t} minit.'])], s, 1, 19),
  stack(work([('Membuat andaian', ['Kadar aliran air dari pam adalah malar.', 'Tiada air yang bocor atau digunakan semasa tangki diisi.']),
              ('Membina ungkapan algebra', ['Daripada data, isi padu bertambah 7 liter setiap 5 minit.', f'Pertambahan isi padu setiap minit = {fr(7, 5)} = 1.4 liter', f'Pertambahan isi padu selepas {t} minit = 1.4{t}', f'Isi padu air selepas {t} minit', '= isi padu awal + pertambahan isi padu', f'= 35 + 1.4{t}'])], s, 1, 20)))

g, X = garis(200, 35, 56, 7, 40, 460, 18)
v = g + ''.join(L((X(35 + 1.4 * q_), 195), (X(35 + 1.4 * q_), 205), MU, 1.5) for q_ in range(16))
for q_ in range(15):
    v += f'<path d="M{X(35 + 1.4 * q_):.1f} 192 q14 -22 28 0" fill="none" stroke="{PU}" stroke-width="2"/>'
v += T(X(35) + 14, 168, '+1.4', PU, 13) + T(8, 252, 'isi padu awal', MU3, 14, 'start')
for (t_, v_), yy, col in zip(D[1:], (138, 98, 58), (PA, PK, TR)):
    v += rvs(f'<path d="M{X(35)} {yy + 10} v-8 H{X(v_)} v8" fill="none" stroke="{col}" stroke-width="2.5"/>' + T((X(35) + X(v_)) / 2, yy - 12, f'1.4<i>t</i> = 1.4({t_}) = {v_ - 35}', col, 15) + f'<circle cx="{X(v_):.1f}" cy="222" r="17" fill="none" stroke="{col}" stroke-width="2.5"/>' + T(X(v_), 252, f'selepas {t_} minit', col, 14, 'end' if t_ == 15 else 'middle'))
v = v.replace(T(X(56), 252, 'selepas 15 minit', TR, 14, 'end'), T(X(56) - 23, 252, 'selepas 15 minit', TR, 14))
v += T(250, 280, 'Isi padu air (liter)', MU3, 15)
S(s, 'CONTOH 12', 'Penyelesaian masalah (sambungan)',
  p(f'<b style="color:{c}">Menyemak jawapan</b>')
  + steps(s, ['Selepas 5 minit: 35 + 1.4(5) = 35 + 7 = 42', 'Selepas 10 minit: 35 + 1.4(10) = 35 + 14 = 49', 'Selepas 15 minit: 35 + 1.4(15) = 35 + 21 = 56', f'Isi padu selepas 5, 10 dan 15 minit sama dengan data yang direkodkan. Maka, ungkapan (35 + 1.4{t}) liter sesuai digunakan untuk mengungkapkan isi padu air selepas {t} minit pam dihidupkan.']),
  stack(svgh(v, 'Garis nombor isi padu air dari 35 ke 56 liter dengan pertambahan 1.4 liter setiap minit', 300),
        work([('Refleksi', ['Bagi tempoh masa yang lama, tangki akan penuh dan isi padu air tidak lagi bertambah.', 'Kadar aliran air juga mungkin berubah.', f'Maka, ungkapan 35 + 1.4{t} hanya sesuai digunakan sebelum tangki penuh.'])], s, 1, 18)))
URUT['4.1/18'] = 'f:1,b:1,f:1,b:1,f:1,b:1,b:1,f'

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'ungkapanalgebra', 'slides.js')
HEAD = '/* Nota Bab 4 ikut buku teks Matematik T1 KP2027. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
