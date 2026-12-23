"""Bab 3 T1 (KP2027) Nisbah, Kadar dan Perkadaran: nota ikut buku teks (ayat dan susunan contoh ikut buku; nombor, nama dan konteks ditukar)."""
import os, sys, math
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
from graf import TR, PA, PU, AM, PK, GR, RD, MU, MU3, TX, NAV, mn

SUBS = [{"no": "3.1", "name": "Nisbah", "col": "#A78BFA"}, {"no": "3.2", "name": "Kadar dan Perkadaran", "col": "#38BDF8"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())
exec(open(os.path.join(HERE, 't1umum.py')).read())
D = lambda x: Fr(str(x))
ml = 'ml'
lt = 'liter'
kc = lambda t: f'<small style="color:{PK}">{t}</small>'
R = lambda x: f'<span class="rv">{x}</span>'
URUT = {}


def mudah(*xs):
    """nisbah dalam bentuk termudah (senarai integer)"""
    xs = [D(x) if not isinstance(x, Fr) else x for x in xs]
    q = math.lcm(*[x.denominator for x in xs])
    ys = [int(x * q) for x in xs]
    g = math.gcd(*ys)
    return [y // g for y in ys]


def bar(x, y, n, u, col, h=40, isi=None, op=.85):
    s = ''
    for k in range(n):
        s += f'<rect x="{x + k * u:.1f}" y="{y}" width="{u:.1f}" height="{h}" fill="{col}" fill-opacity="{op}" stroke="{NAV}" stroke-width="3"/>'
        if isi:
            s += T(x + (k + .5) * u, y + h / 2 + 1, isi, TX, 16)
    return s


def kurung(x0, x1, y, col, lab, atas=True, fs=17):
    d = -1 if atas else 1
    m_ = (x0 + x1) / 2
    return (f'<path d="M{x0:.1f} {y} v{8 * d} H{m_:.1f} v{7 * d} v{-7 * d} H{x1:.1f} v{-8 * d}" fill="none" stroke="{col}" stroke-width="2.5" stroke-linejoin="round"/>'
            + T(m_, y + 28 * d, lab, col, fs))


# =====================================================================
# 3.1 NISBAH
# =====================================================================
s = '3.1'
c = COL[s]


def mangkuk(cx, cy, col, r=25):
    return (f'<ellipse cx="{cx}" cy="{cy}" rx="{r * .8:.1f}" ry="{r * .45:.1f}" fill="{TX}" fill-opacity=".85"/>'
            f'<path d="M{cx - r} {cy} H{cx + r} A{r} {r} 0 0 1 {cx - r} {cy} Z" fill="{col}"/>')


assert 5 + 2 + 1 == 8
v = T(250, 26, 'Bahan bagi satu adunan roti', TX, 19)
for y, nm, n, col in ((78, 'Tepung', 5, AM), (146, 'Air', 2, TR), (214, 'Gula', 1, PK)):
    v += T(98, y + 6, nm, col, 18, 'end') + ''.join(mangkuk(140 + 58 * k, y, col) for k in range(n)) + T(486, y + 6, f'{n} cawan', col, 17, 'end')
v += bar(50, 280, 5, 50, AM, 46) + bar(300, 280, 2, 50, TR, 46) + bar(400, 280, 1, 50, PK, 46) + kurung(50, 450, 334, MU3, 'Jumlah bahagian = 5 + 2 + 1 = 8 bahagian', False)
for x, n, col, t in ((175, 5, AM, 'Tepung'), (350, 2, TR, 'Air'), (425, 1, PK, 'Gula')):
    v += T(x, 398, t, col, 16) + sfr(x, 430, n, 8, col, 18)
S(s, 'KONSEP', 'Nisbah',
  de(s, '<b>Nisbah</b> ialah perbandingan antara dua atau lebih kuantiti yang mempunyai unit ukuran yang sama.')
  + bul(s, [f'Ditulis menggunakan tanda titik bertindih (:), contohnya {i("a")} : {i("b")}, dibaca nisbah {i("a")} kepada {i("b")}.',
            f'Boleh ditulis dalam bentuk pecahan, contohnya {i("a")} : {i("b")} menjadi {fr(i("a"), i("b"))}.',
            f'Nisbah {i("a")} kepada {i("b")} kepada {i("c")} ditulis {i("a")} : {i("b")} : {i("c")}.'])
  + p('Nisbah tepung : air : gula ialah 5 : 2 : 1 bermaksud bagi setiap 5 bahagian tepung, kita perlukan 2 bahagian air dan 1 bahagian gula.')
  + note('Susunan nisbah adalah penting. Tepung : air = 5 : 2, tetapi air : tepung = 2 : 5.'),
  svgh(v, 'Lima cawan tepung, dua cawan air dan satu cawan gula; model bar 8 bahagian', 460))

assert 5000 / 1000 == 5
v = ''
for k, (nm, w, kg, col) in enumerate((('Roti canai', '7 kg', 7, AM), ('Capati', '5 000 g', 5, GR), ('Puri', '4 kg', 4, TR))):
    y = 50 + k * 72
    v += T(118, y, nm, col, 18, 'end') + f'<rect x="134" y="{y - 22}" width="{kg * 38}" height="44" rx="6" fill="{col}" fill-opacity=".85"/>' + T(134 + kg * 38 + 12, y, w, TX, 18, 'start')
S(s, 'CONTOH 1', 'Menulis nisbah dua dan tiga kuantiti',
  p('Puan Devi menggunakan jisim tepung gandum yang berbeza untuk membuat roti canai, capati dan puri. Nyatakan')
  + p('(a) nisbah jisim tepung roti canai kepada jisim tepung puri.<br>(b) nisbah jisim tepung roti canai kepada jisim tepung capati kepada jisim tepung puri.')
  + work([('(a)', ['7 : 4']), ('(b)', ['7 kg : 5 000 g : 4 kg', f'= 7 kg : 5 kg : 4 kg &nbsp; {kc("Tukarkan unit gram kepada kilogram.")}', f'= 7 : 5 : 4 &nbsp; {kc("Tulis nisbah apabila semua unit telah sama.")}'])], s, 1, 20),
  stack(svgh(v, 'Jisim tepung: roti canai 7 kg, capati 5 000 g, puri 4 kg', 240), note('1 kg = 1 000 g. Nisbah ditulis tanpa unit.')))

assert Fr(15, 20) == Fr(3, 4) == Fr(30, 40) and Fr(3, 7) == Fr(18, 42) and mudah(20, 30, 45) == mudah(4, 6, 9)
v = (T(90, 60, '3 : 4', PU, 28) + T(170, 60, '=', TX, 26) + f'<rect x="192" y="34" width="116" height="52" rx="10" fill="none" stroke="{AM}" stroke-width="3"/>' + T(250, 61, '15 : 20', AM, 28) + T(330, 60, '=', TX, 26) + T(410, 60, '30 : 40', GR, 28)
     + f'<path d="M238 92 Q168 142 98 96" fill="none" stroke="{PU}" stroke-width="3.5" stroke-linecap="round"/>' + GF.head((130, 116), (94, 92), PU, 3.5) + T(168, 146, 'Bahagi 5', PU, 18)
     + f'<path d="M262 92 Q332 142 402 96" fill="none" stroke="{GR}" stroke-width="3.5" stroke-linecap="round"/>' + GF.head((370, 116), (406, 92), GR, 3.5) + T(332, 146, 'Darab 2', GR, 18))
S(s, 'DEFINISI DAN CONTOH 2', 'Nisbah setara',
  de(s, '<b>Nisbah setara</b> ialah nisbah yang mempunyai nilai yang sama apabila mendarab atau membahagi setiap bahagian dalam nisbah dengan nombor yang sama.')
  + p('Sebuah dewan mempunyai 15 buah meja bulat dan 20 buah meja segi empat. Nisbah bilangan meja ini boleh ditulis sebagai 15 : 20.')
  + f'<svg viewBox="0 26 500 136" role="img" aria-label="3 : 4 = 15 : 20 = 30 : 40" style="width:88%">{v}</svg>'
  + p('3 : 4, 15 : 20 dan 30 : 40 ialah nisbah setara.'),
  stack(p('<b>CONTOH 2</b> Lengkapkan nisbah setara bagi setiap yang berikut.<br>(a) 3 : 7 = ☐ : 42 &nbsp;&nbsp;&nbsp; (b) 20 : 30 : 45 = 4 : ☐ : ☐'),
        svgh(''.join([
            T(40, 40, '(a)', MU3, 18), T(120, 40, '3', TX, 26), T(175, 40, ':', TX, 26), T(230, 40, '7', TX, 26),
            rvs(GF.arrow((120, 62), (120, 112), PK) + GF.arrow((230, 62), (230, 112), PK) + T(134, 86, '× 6', PK, 17, 'start') + T(244, 86, '× 6', PK, 17, 'start')),
            T(175, 138, ':', TX, 26), T(230, 138, '42', TX, 26), f'<rect x="92" y="116" width="56" height="44" rx="8" fill="none" stroke="{AM}" stroke-width="3"/>', rvs(T(120, 139, '18', AM, 26)),
            T(40, 220, '(b)', MU3, 18), T(120, 220, '20', TX, 26), T(175, 220, ':', TX, 26), T(230, 220, '30', TX, 26), T(285, 220, ':', TX, 26), T(340, 220, '45', TX, 26),
            rvs(''.join(GF.arrow((x, 242), (x, 292), PK) + T(x + 14, 266, '÷ 5', PK, 17, 'start') for x in (120, 230, 340))),
            T(120, 318, '4', TX, 26), T(175, 318, ':', TX, 26), T(285, 318, ':', TX, 26), f'<rect x="202" y="296" width="56" height="44" rx="8" fill="none" stroke="{AM}" stroke-width="3"/><rect x="312" y="296" width="56" height="44" rx="8" fill="none" stroke="{AM}" stroke-width="3"/>', rvs(T(230, 319, '6', AM, 26) + T(340, 319, '9', AM, 26))]), 'Melengkapkan nisbah setara dengan mendarab 6 dan membahagi 5', 350)))

assert mudah(6, 8) == [3, 4] and math.gcd(6, 18) == 6 and mudah(6, 18) == [1, 3]
v = L((250, 14), (250, 176), MU, 2, '6 6')
for g in (0, 1):
    v += ''.join(f'<circle cx="{65 + 246 * g + 60 * k}" cy="55" r="22" fill="{GR}"/>' for k in range(3))
    v += ''.join(f'<polygon points="{40 + 246 * g + 57 * k},162 {62 + 246 * g + 57 * k},116 {84 + 246 * g + 57 * k},162" fill="{AM}" transform="translate(-22 0)"/>' for k in range(4))
S(s, 'KONSEP', 'Nisbah dalam bentuk termudah',
  f'<svg viewBox="0 0 500 180" role="img" aria-label="Enam bulatan dan lapan segi tiga dalam dua kumpulan yang sama" style="width:76%">{v}</svg>'
  + p('Nisbah bilangan bulatan kepada bilangan segi tiga ialah 6 : 8. Bagi setiap 3 bulatan, terdapat 4 segi tiga. Oleh itu, nisbah 6 : 8 boleh dipermudahkan kepada 3 : 4.')
  + de(s, f'Satu nisbah {i("a")} : {i("b")} dikatakan dalam <b>bentuk termudah</b> jika {i("a")} dan {i("b")} tidak mempunyai faktor sepunya kecuali 1.'),
  stack(p('Semua bahagian dalam nisbah boleh<br>(i) dibahagikan dengan Faktor Sepunya Terbesar (FSTB), atau<br>(ii) didarabkan dengan Gandaan Sepunya Terkecil (GSTK) penyebut, jika bahagian nisbah ialah pecahan.'),
        p('<b>Contoh:</b> 6 kampit beras dan 18 tin sardin dibahagikan secara adil kepada beberapa buah keluarga.'),
        work([('', ['<b>1</b> &nbsp;Kenal pasti nombor dalam nisbah: 6 : 18', '<b>2</b> &nbsp;Cari FSTB bagi 6 dan 18, iaitu 6.', '<b>3</b> &nbsp;Bahagi 6 dan 18 dengan 6.<br>6 ÷ 6 : 18 ÷ 6 = 1 : 3', '<b>4</b> &nbsp;Maka, setiap satu daripada 6 buah keluarga menerima 1 kampit beras dan 3 tin sardin.'])], s, 1, 18)))

assert mudah(Fr(3, 4), Fr(7, 10)) == [15, 14] and mudah('0.06', '0.24', '0.54') == [1, 4, 9] and mudah(30, 48, 12) == [5, 8, 2] and math.gcd(6, 24, 54) == 6 and math.gcd(30, 48, 12) == 6 and math.lcm(4, 10) == 20
S(s, 'CONTOH 3', 'Nisbah yang melibatkan pecahan, perpuluhan dan peratusan', '', '',
  p(f'Ungkapkan setiap nisbah yang berikut dalam bentuk termudah. &nbsp; (a) {fr(3, 4)} : {fr(7, 10)} &nbsp;&nbsp; (b) 0.06 : 0.24 : 0.54 &nbsp;&nbsp; (c) 30% : 48% : 12%')
  + work([('(a)', [f'{fr(3, 4)} : {fr(7, 10)}', f'= {fr(3, 4)} × 20 : {fr(7, 10)} × 20', kc('Darabkan dengan 20, iaitu GSTK bagi 4 dan 10.'), '= 15 : 14']),
          ('(b)', ['0.06 : 0.24 : 0.54', '= 0.06 × 100 : 0.24 × 100 : 0.54 × 100', kc('Tukar nombor perpuluhan kepada nombor bulat.'), '= 6 : 24 : 54', f'= {fr(6, 6)} : {fr(24, 6)} : {fr(54, 6)}', kc('Bahagikan dengan 6, iaitu FSTB.'), '= 1 : 4 : 9']),
          ('(c)', ['30% : 48% : 12%', '= 30 : 48 : 12', kc('Tulis nisbah tanpa simbol %.'), f'= {fr(30, 6)} : {fr(48, 6)} : {fr(12, 6)}', kc('Bahagikan dengan 6, iaitu FSTB.'), '= 5 : 8 : 2'])], s, 3, 20))

assert Fr(3, 8) == D('0.375') and D('0.375') * 100 == D('37.5')
v = (T(110, 50, 'Aina', AM, 18, 'end') + bar(124, 28, 3, 50, AM, 44) + T(110, 114, 'Kavitha', TR, 18, 'end') + bar(124, 92, 5, 50, TR, 44)
     + f'<path d="M388 28 h12 v108 h-12 M400 82 h10" fill="none" stroke="{MU3}" stroke-width="2.5"/>' + T(454, 72, '8', MU3, 20) + T(454, 94, 'bahagian', MU3, 16))
S(s, 'CONTOH 4', 'Menukar nisbah kepada pecahan, perpuluhan dan peratusan',
  p('Diberi bahawa nisbah wang simpanan Aina kepada Kavitha ialah 3 : 5.')
  + p('(a) Tulis nisbah wang simpanan Aina kepada jumlah wang simpanan mereka.<br>(b) Seterusnya, tukarkan nisbah itu kepada pecahan, perpuluhan dan peratusan.')
  + work([('(a)', ['Wang simpanan Aina : Jumlah wang simpanan', '= 3 : (3 + 5)', '= 3 : 8'])], s, 1, 21),
  stack(svgh(v, 'Model bar: Aina 3 bahagian, Kavitha 5 bahagian, jumlah 8 bahagian', 160), p('(b)'),
        table(['Bentuk', 'Nilai', 'Cara'], [['Nisbah', '3 : 8', ''], ['Pecahan', fr(3, 8), ''], ['Perpuluhan', '0.375', '3 ÷ 8'], ['Peratusan', '37.5%', '0.375 × 100%']], c, 20, rvrows=range(4))))

# =====================================================================
# 3.2 KADAR DAN PERKADARAN
# =====================================================================
s = '3.2'
c = COL[s]
assert Fr(240, 3) == 80 and 4 * 80 == 320 and Fr(36, 3) == 12
v = f'<rect x="6" y="6" width="488" height="196" rx="18" fill="{GF.SURF}" stroke="{GF.BD}" stroke-width="2"/>' + T(250, 34, 'Kereta bergerak 240 km dalam masa 3 jam', TX, 17) + L((60, 118), (440, 118), MU3, 4)
for k in range(4):
    x = 60 + k * 380 / 3
    v += L((x, 108), (x, 128), MU3, 3) + T(x, 88, f'{80 * k} km', TR, 17) + T(x, 150, f'{k} j', AM, 17)
v += T(250, 180, '80 km bagi setiap 1 jam', GR, 17)
S(s, 'DEFINISI', 'Perkaitan antara nisbah dengan kadar',
  p(f'Mei Ling memandu sejauh 240 km dalam masa 3 jam. Apabila kita membandingkan jarak yang dilalui dalam km dengan masa yang diambil dalam jam, nisbah {fr("240 km", "3 j")} merupakan satu kadar.')
  + de(s, '<b>Kadar</b> ialah nisbah yang membandingkan dua kuantiti yang berbeza unit. Kadar mempunyai unit khusus.')
  + p(f'{fr("240 km", "3 j")} = 80 km/j')
  + p('80 km/j dikenali sebagai laju dan dibaca sebagai 80 km per jam. 80 km/j bermaksud bergerak sejauh 80 km dalam satu jam.')
  + note('Nisbah ditulis tanpa unit, tetapi kadar mesti ditulis dengan unit.'),
  stack(svgh(v, 'Garis nombor berganda: 0, 80, 160 dan 240 km pada 0, 1, 2 dan 3 jam', 208),
        table(['Kadar', 'Membandingkan', 'Contoh unit'], [['Laju', 'jarak dengan masa', 'km/j, m/s'], ['Harga seunit', 'harga dengan jisim atau isi padu', f'RM/kg, RM/{lt}'], ['Pecutan', 'perubahan laju dengan masa', 'km/j per s, m/s²']], c, 18)))

nb = f'<b style="color:{PU}">Nisbah.</b>'
kd = f'<b style="color:{AM}">Kadar.</b>'
sama = 'Dua kuantiti tersebut adalah sama jenis dan diukur dalam unit yang sama.'
beza = 'Dua kuantiti tersebut adalah berbeza jenis dan unit.'
S(s, 'CONTOH 5', 'Nisbah atau kadar?', '', '',
  p('Tentukan sama ada perkaitan antara dua kuantiti dalam situasi berikut merupakan nisbah atau kadar. Berikan sebab untuk jawapan anda.')
  + table(['Situasi', 'Penyelesaian'], [
      ['(a) Jia Wei mempunyai 12 biji guli merah dan 8 biji guli biru.', R(f'{nb} {sama}')],
      ['(b) Nurul menaip 320 patah perkataan dalam masa 8 minit.', R(f'{kd} {beza}')],
      ['(c) Harga bagi 4 kilogram ikan kembung ialah RM60.', R(f'{kd} {beza}')],
      ['(d) Terdapat 7 orang guru perempuan bagi setiap 3 orang guru lelaki di sebuah sekolah.', R(f'{nb} {sama}')]], c, 19, center=False)
  + note('Bandingkan unit kedua-dua kuantiti dahulu. Unit sama: nisbah. Unit berbeza: kadar.', 'Tip:'))

assert Fr(350, 5) == 70 and 1800 / Fr(3, 4) == 2400 and Fr(30, 5) == 6
S(s, 'CONTOH 6', 'Mengungkapkan kadar dalam bentuk termudah',
  p(f'Ungkapkan kadar di bawah dalam bentuk termudah.<br>(a) 350 km bagi setiap 5 jam.<br>(b) 1 800 pusingan dalam masa {fr(3, 4)} minit.<br>(c) Laju bertambah 30 km/j dalam masa 5 minit.')
  + work([('(a)', [f'Kadar = {fr("350 km", "5 j")}', kc('Tulis kadar dalam bentuk pecahan dan permudahkan.'), f'= 70 km/j &nbsp; {kc("Tulis kadar dengan unit.")}'])], s, 1, 20),
  stack(work([('(b)', [f'Kadar = {fr("1 800 pusingan", fr(3, 4) + " min")}', f'= (1 800 × {fr(4, 3)}) pusingan/min', '= 2 400 pusingan/min']),
              ('(c)', [f'Kadar = {fr("30 km/j", "5 min")}', '= 6 km/j per min'])], s, 1, 20),
        note(f'Kadar yang mengungkapkan perubahan laju per masa dikenali sebagai <b>pecutan</b>.<br>Pecutan = {fr("Perubahan laju", "Masa")}', 'Info:')))

assert Fr(72 * 1000, 3600) == 20 and Fr(15, 1000) * 3600 == 54
S(s, 'CONTOH 7', 'Menukar unit ukuran kadar: laju',
  p('Tukarkan unit bagi yang berikut.<br>(a) Encik Ravi memandu kereta dengan kelajuan 72 km/j. Tukarkan 72 km/j kepada m/s.')
  + work([('(a)', [f'72 km/j = {fr("72 km", "1 j")}', f'= {fr("(72 × 1 000) m", "(1 × 60 × 60) s")}', f'= {fr("72 000 m", "3 600 s")}', '= 20 m/s'])], s, 1, 21)
  + note('72 km/j bermaksud bergerak sejauh 72 km dalam 1 jam.<br>1 km = 1 000 m &nbsp;|&nbsp; 1 jam = 60 minit &nbsp;|&nbsp; 1 minit = 60 saat', 'Ingat semula:'),
  stack(p('(b) Seekor kuda berlari dengan kelajuan 15 m/s. Tukarkan 15 m/s kepada km/j.'),
        work([('(b)', [f'15 m/s = {fr("15 m", "1 s")}', f'= ({fr(15, "1 000")}) km ÷ ({fr(1, "60 × 60")}) j', f'= ({fr(15, "1 000")} × {fr("60 × 60", 1)}) km/j', f'= ({fr(15, "1 000")} × {fr("3 600", 1)}) km/j', '= 54 km/j'])], s, 1, 21),
        note(f'15 m/s bermaksud bergerak sejauh 15 m dalam masa 1 saat.<br>1 m = {fr(1, "1 000")} km &nbsp;|&nbsp; 1 saat = {fr(1, "60 × 60")} jam', 'Ingat semula:')))

assert D('0.9') / 1000 * 100 ** 3 == 900
kub, pt = kubus(250, 214, 96, (TR, '#0284C7', '#7DD3FC'))
v = kub + T(250, 244, '1 cm × 1 cm × 1 cm = 1 cm³', TX, 18) + T(410, 120, '0.9 g', AM, 24)
S(s, 'CONTOH 7', 'Menukar unit ukuran kadar: ketumpatan (sambungan)',
  p('(c) Ketumpatan sejenis minyak masak ialah 0.9 g/cm³. Nyatakan ketumpatan minyak masak itu dalam kg/m³.')
  + work([('(c)', [f'0.9 g/cm³ = {fr("0.9 g", "1 cm³")}', f'= ({fr("0.9", "1 000")}) kg ÷ ({fr(1, 100)})<sup>3</sup> m³', f'= ({fr("0.9", "1 000")} × {fr("100<sup>3</sup>", 1)}) kg/m³', f'= ({fr("0.9", "1 000")} × 1 000 000) kg/m³', '= 900 kg/m³'])], s, 1, 21),
  stack(svgh(v, 'Kubus bersisi 1 cm berisi 0.9 g minyak masak', 262),
        note(f'0.9 g/cm³ bermaksud minyak masak berjisim 0.9 g dalam 1 cm³.<br>1 g = {fr(1, "1 000")} kg<br>1 cm³ = {fr(1, 100)} m × {fr(1, 100)} m × {fr(1, 100)} m = ({fr(1, 100)})<sup>3</sup> m³', 'Ingat semula:')))


def tiket(x, y, col, t):
    return f'<rect x="{x}" y="{y}" width="34" height="44" rx="6" fill="{col}" fill-opacity=".85"/>' + T(x + 17, y + 23, t, TX, 18)


assert Fr(5, 2) == Fr(15, 6) and Fr(2, 250) == Fr(8, 1000)
v = ''.join(tiket(24 + 42 * k, 40, GR, 'K') for k in range(5)) + ''.join(tiket(300 + 42 * k, 40, PA, 'D') for k in range(2)) + T(124, 18, '5 tiket kanak-kanak', GR, 17) + T(341, 18, '2 tiket dewasa', PA, 17)
v += rvs(''.join(tiket(24 + 42 * k, 128 + 52 * r, GR, 'K') for k in range(5) for r in range(3)) + ''.join(tiket(300 + 42 * k, 128 + 52 * r, PA, 'D') for k in range(2) for r in range(3)) + T(440, 204, '× 3', PK, 24)
         + T(124, 302, '15 tiket kanak-kanak', GR, 17) + T(341, 302, '6 tiket dewasa', PA, 17))
S(s, 'DEFINISI', 'Perkaitan antara nisbah dengan perkadaran',
  p('Satu rombongan ke muzium membeli tiket dengan nisbah 5 tiket kanak-kanak kepada 2 tiket dewasa. Jika rombongan itu membeli 15 keping tiket kanak-kanak, 6 keping tiket dewasa diperlukan untuk mengekalkan nisbah yang sama.')
  + p(f'{fr("5 tiket kanak-kanak", "2 tiket dewasa")} = {fr("15 tiket kanak-kanak", "6 tiket dewasa")}')
  + de(s, '<b>Perkadaran</b> ialah satu perkaitan yang menyatakan kesamaan antara dua nisbah atau dua kadar.'),
  stack(svgh(v, 'Tiket: 5 kanak-kanak dan 2 dewasa; didarab 3 menjadi 15 kanak-kanak dan 6 dewasa', 322),
        note(f'Tukarkan unit supaya sama sebelum menulis perkadaran. Contoh: 250 {ml} jus berharga RM2, maka 1 {lt} (1 000 {ml}) jus berharga RM8.<br>{fr("RM2", "250 " + ml)} = {fr("RM8", "1 000 " + ml)}')))

assert Fr(1, 12) == Fr(3, 36) and D('1.5') / 4 == Fr(6, 16)
S(s, 'CONTOH 8', 'Menulis perkadaran daripada situasi',
  p('Tulis satu perkadaran bagi setiap situasi yang berikut.')
  + p('(a) Satu garis panduan telah menetapkan seorang jurulatih bagi setiap 12 orang peserta dalam satu kelas renang. Sebuah kelas renang dengan 36 orang peserta mempunyai 3 orang jurulatih.')
  + work([('(a)', [f'{fr("1 orang jurulatih", "12 orang peserta")} = {fr("3 orang jurulatih", "36 orang peserta")}'])], s, 1, 24)
  + note('Kedua-dua bahagian didarab dengan 3.', 'Semak:'),
  stack(p('(b) Kuantiti sejenis baja untuk sebuah kebun sayur ialah 1.5 kg bagi setiap 4 m² tanah. Seorang pekebun menggunakan 6 kg baja itu bagi tanah seluas 16 m².'),
        work([('(b)', [f'{fr("1.5 kg", "4 m²")} = {fr("6 kg", "16 m²")}'])], s, 1, 24),
        note('Kedua-dua bahagian didarab dengan 4.', 'Semak:'),
        note('Kedudukan kuantiti mestilah sama pada kedua-dua belah, contohnya kg di atas dan m² di bawah.')))

assert Fr(30, 6) * 10 == 50 and 30 + 4 * 5 == 50
u = 34
v = (T(108, 82, '6 kumpulan', TR, 16, 'end') + bar(120, 60, 6, u, TR, 44, '5') + kurung(120, 120 + 6 * u, 54, TR, '30 buah buku')
     + rvs(T(108, 180, '10 kumpulan', AM, 16, 'end') + bar(120, 158, 6, u, TR, 44, '5', .4) + bar(120 + 6 * u, 158, 4, u, AM, 44, '5') + kurung(120 + 6 * u, 120 + 10 * u, 152, AM, 'tambahan 20 buah', fs=16)))
S(s, 'CONTOH 9', 'Mencari nilai yang tidak diketahui',
  p('Guru pusat sumber telah menyediakan 30 buah buku cerita untuk 6 buah kumpulan dengan setiap kumpulan menerima bilangan buku yang sama. Pada minggu berikutnya, bilangan kumpulan meningkat kepada 10 buah kumpulan.')
  + p('Jika setiap kumpulan masih menerima bilangan buku yang sama seperti minggu sebelumnya, hitung bilangan buku yang perlu disediakan.')
  + work([('Kaedah unitari', ['6 kumpulan = 30 buah buku', f'1 kumpulan = {fr(30, 6)} = 5 buah buku', 'Bilangan buku yang perlu disediakan', '= 10 × 5 = 50 buah buku'])], s, 1, 20),
  stack(p(f'<b style="color:{c}">Kaedah model bar</b>'), svgh(v, 'Model bar: 6 kumpulan menerima 30 buku, 4 kumpulan tambahan menerima 20 buku', 215),
        work([('', ['Bilangan buku yang perlu disediakan', '= 30 + 20', '= 50 buah buku'])], s, 1, 20)))
URUT['3.2/8'] = 'b,f'

assert 30 * 10 == 6 * 50 and Fr(240, 8) * 14 == 420 and 240 * 14 == 3360 == 8 * 420
a_, b_, c_, d_, x_ = map(i, 'abcdx')
v = (sfr(150, 56, 30, 6, TX, 30) + L((325, 56), (375, 56), TX, 2) + T(350, 37, '<i>x</i>', TX, 30) + T(350, 77, 10, TX, 30)
     + L((182, 38), (318, 74), PK, 3.5, '7 6') + L((182, 74), (318, 38), AM, 3.5, '7 6') + f'<circle cx="250" cy="56" r="17" fill="{GF.SURF}"/>' + T(250, 56, '=', TX, 30))
S(s, 'KAEDAH', 'Kaedah darab silang',
  de(s, f'Jika {fr(a_, b_)} = {fr(c_, d_)}, maka {a_} × {d_} = {b_} × {c_}.')
  + p(f'<b>Contoh 9 dengan kaedah darab silang:</b> Katakan {x_} ialah bilangan buku yang perlu disediakan untuk 10 kumpulan.')
  + svgh(v, 'Darab silang: 30 per 6 sama dengan x per 10', 112)
  + work([('', [f'6 × {x_} = 30 × 10 = 300', f'{x_} = {fr(300, 6)} = 50 buah buku'])], s, 1, 20),
  stack(p('<b>Contoh:</b> Sebuah mesin mencetak 240 helai kertas dalam masa 8 minit. Berapakah bilangan helai kertas yang dicetak dalam masa 14 minit pada kadar yang sama?'),
        work([('', [f'Katakan {x_} ialah bilangan helai kertas yang dicetak dalam masa 14 minit.', f'{fr("240 helai", "8 minit")} = {fr(x_ + " helai", "14 minit")}', f'8 × {x_} = 240 × 14', f'8{x_} = 3 360', f'{x_} = {fr("3 360", 8)} = 420', 'Maka, 420 helai kertas dicetak dalam masa 14 minit.'])], s, 1, 20)))

assert mudah(3 * 3, 4 * 3) == [3, 4] and 4 * 3 == 12


def jajar(y, r1, r2, n1, n2, k):
    """dua nisbah disusun supaya bahagian sepunya sejajar"""
    X = (190, 230, 270, 310, 350)
    it_ = lambda t: f'<i>{t}</i>'
    return (T(120, y, f'{it_(n1[0])} : {it_(n1[1])} =', TX, 22) + T(X[0], y, r1[0], TX, 24) + T(X[1], y, ':', TX, 24) + T(X[2], y, r1[1], AM, 24)
            + T(120, y + 46, f'{it_(n2[0])} : {it_(n2[1])} =', TX, 22) + T(X[2], y + 46, r2[0], AM, 24) + T(X[3], y + 46, ':', TX, 24) + T(X[4], y + 46, r2[1], TX, 24)
            + f'<rect x="246" y="{y - 22}" width="48" height="90" rx="10" fill="none" stroke="{PK}" stroke-width="2.5" stroke-dasharray="6 5"/>' + T(396, y + 23, k, PK, 16, 'start'))


y_, z_ = i('y'), i('z')
S(s, 'CONTOH 10', 'Menggabungkan dua nisbah',
  p(f'Tentukan nisbah tiga kuantiti berdasarkan dua nisbah yang diberi.<br>(a) Jika {a_} : {b_} = 5 : 3 dan {b_} : {c_} = 3 : 4, cari nisbah {a_} : {b_} : {c_}.')
  + svgh(jajar(40, (5, 3), (3, 4), 'ab', 'bc', 'sudah sama'), 'Nisbah a : b = 5 : 3 dan b : c = 3 : 4, b sejajar', 124)
  + work([('(a)', [f'Bahagian sepunya, {b_}, sudah sama, iaitu 3.', f'∴ {a_} : {b_} : {c_} = 5 : 3 : 4'])], s, 1, 21),
  stack(p(f'(b) Jika {x_} : {y_} = 3 : 4 dan {y_} : {z_} = 12 : 7, cari nisbah {x_} : {y_} : {z_}.'),
        svgh(jajar(40, (3, 4), (12, 7), 'xy', 'yz', 'belum sama'), 'Nisbah x : y = 3 : 4 dan y : z = 12 : 7, y sejajar', 124),
        work([('(b)', [f'Samakan bahagian {y_} kepada 12, iaitu GSTK bagi 4 dan 12.', f'{x_} : {y_} = 3 × 3 : 4 × 3', '= 9 : 12', f'∴ {x_} : {y_} : {z_} = 9 : 12 : 7'])], s, 1, 21), note('Kedua-dua nisbah hanya boleh digabungkan apabila nilai bahagian sepunya adalah sama.')))

assert Fr(60, 3) == 20 and 7 * 20 == 140 and 5 * 20 == 100
u = 44
v = ''
for y, nm, n, col, t in ((40, 'Ros', 7, PK, '?'), (110, 'Orkid', 3, PU, '60 kuntum'), (180, 'Lili', 5, AM, '?')):
    v += T(78, y, nm, col, 18, 'end') + bar(92, y - 22, n, u, col, 44) + T(92 + n * u + 12, y, t, TX, 18, 'start')
S(s, 'CONTOH 11', 'Nisbah tiga kuantiti apabila satu nilai diberi',
  p('Sebuah kedai menjual bunga ros, orkid dan lili. Nisbah bilangan bunga yang dijual ialah 7 : 3 : 5. Terdapat 60 kuntum orkid dijual pada suatu hari. Hitung bilangan bunga ros dan lili yang dijual.')
  + work([('', ['Ros : Orkid : Lili = 7 : 3 : 5', '3 bahagian = 60 kuntum', f'1 bahagian = {fr(60, 3)} = 20 kuntum'])], s, 1, 21),
  stack(svgh(v, 'Model bar: ros 7 bahagian, orkid 3 bahagian iaitu 60 kuntum, lili 5 bahagian', 215),
        work([('Bilangan bunga ros', ['= 7 × 20', '= 140 kuntum']), ('Bilangan bunga lili', ['= 5 × 20', '= 100 kuntum'])], s, 2, 21)))
URUT['3.2/11'] = 'b,f'

assert mudah('1.5', '2.5', '3.5') == [3, 5, 7] and math.gcd(15, 25, 35) == 5 and 300 * D('1.2') == 360 and Fr(300, 5) == 60 and 3 * 60 == 180 and 7 * 60 == 420
v = ''
for x, n, col, nm in ((90, 1.5, TR, 'P'), (250, 2.5, GR, 'Q'), (410, 3.5, PA, 'R')):
    h = n * 30
    v += f'<rect x="{x - 45}" y="{140 - h}" width="90" height="{h}" fill="{col}" fill-opacity=".85"/><path d="M{x - 52} 18 h7 V140 h90 V18 h7" fill="none" stroke="{MU3}" stroke-width="3.5" stroke-linejoin="round"/>' + T(x, 162, f'Cat <i>{nm}</i>', col, 17)
P_, Q_, R_ = i('P'), i('Q'), i('R')
S(s, 'CONTOH 12', 'Nisbah dengan perubahan peratusan',
  p('Di sebuah bengkel, tiga jenis cat dicampurkan untuk menghasilkan cat baharu.')
  + f'<svg viewBox="0 0 500 176" role="img" aria-label="Tiga bekas cat P, Q dan R dengan isi padu dalam nisbah 1.5 : 2.5 : 3.5" style="width:68%">{v}</svg>'
  + p(f'<b>Cat {P_} : Cat {Q_} : Cat {R_} = 1.5 : 2.5 : 3.5</b>')
  + p(f'(a) Ungkapkan nisbah isi padu ketiga-tiga cat itu dalam bentuk termudah.<br>(b) Jika isi padu cat {Q_} meningkat sebanyak 20% sehingga menjadi 360 {ml}, hitung isi padu cat {Q_} pada awalnya.<br>(c) Seterusnya, hitung isi padu cat {P_} dan cat {R_} pada awalnya.'),
  stack(work([('(a)', ['1.5 : 2.5 : 3.5', '= 15 : 25 : 35', f'= {fr(15, 5)} : {fr(25, 5)} : {fr(35, 5)}', '= 3 : 5 : 7']),
              ('(b)', ['100% + 20% = 120%', f'120% = 360 {ml}', f'1% = {fr(360, 120)} = 3 {ml}', '100% = 3 × 100', f'= 300 {ml}'])], s, 2, 19),
        work([('(c)', [f'Cat {P_} : Cat {Q_} : Cat {R_} = 3 : 5 : 7', f'5 bahagian = 300 {ml}', f'1 bahagian = {fr(300, 5)} = 60 {ml}', f'Isi padu cat {P_} pada awalnya = 3 × 60 = 180 {ml}', f'Isi padu cat {R_} pada awalnya = 7 × 60 = 420 {ml}'])], s, 1, 19)))

hs = [D('13.60') / 2, D('5.40') / D('0.75'), D('3.80') / D('0.5')]
assert hs == [D('6.8'), D('7.2'), D('7.6')] and D('24.5') / 7 == D('3.5') and 3 * D('3.5') == D('10.5') and mudah('24.5', '10.5') == [7, 3]
v = ''
for x, q, nm, hg in ((90, 2, '2 liter', 'RM13.60'), (255, .75, '750 ml', 'RM5.40'), (400, .5, '500 ml', 'RM3.80')):
    H = 92 * (q / 2) ** (1 / 3); W = H * 3 / 7; k = H * .13
    v += (f'<rect x="{x - W / 2:.1f}" y="{108 - H:.1f}" width="{W:.1f}" height="{H:.1f}" fill="{PA}"/><polygon points="{x + W / 2:.1f},{108 - H:.1f} {x + W / 2 + k:.1f},{108 - H - k:.1f} {x + W / 2 + k:.1f},{108 - k:.1f} {x + W / 2:.1f},108" fill="#C2410C"/>'
          f'<polygon points="{x - W / 2:.1f},{108 - H:.1f} {x - W / 2 + k:.1f},{108 - H - k:.1f} {x + W / 2 + k:.1f},{108 - H - k:.1f} {x + W / 2:.1f},{108 - H:.1f}" fill="#FDBA74"/>' + T(x, 108 - H * .55, 'JUS', TX, 11) + T(x + k / 2, 125, nm, TX, 18) + T(x + k / 2, 148, hg, AM, 18))
S(s, 'CONTOH 13', 'Penyelesaian masalah',
  p('Hafiz ingin membeli jus oren kotak di sebuah pasar raya. Terdapat tiga saiz jus dengan harga yang berbeza.')
  + svgh(v, 'Tiga kotak jus: 2 liter RM13.60, 750 ml RM5.40 dan 500 ml RM3.80', 164)
  + p('(a) Jus kotak yang manakah paling berbaloi dibeli oleh Hafiz?<br>(b) Diberi nisbah tinggi kepada lebar kotak jus ialah 7 : 3 dan ketiga-tiga saiz kotak jus itu adalah berkadaran. Berapakah lebar kotak jus dengan tinggi 24.5 cm?'),
  stack(work([('Memahami masalah', [f'(a) Harga kotak jus 2 {lt} = RM13.60<br>Harga kotak jus 750 {ml} = RM5.40<br>Harga kotak jus 500 {ml} = RM3.80<br>Cari jus kotak yang paling berbaloi dibeli.', '(b) Nisbah tinggi kepada lebar = 7 : 3<br>Cari lebar kotak jus dengan tinggi 24.5 cm.'])], s, 1, 19),
        work([('Merancang strategi', ['(a) Bandingkan harga per liter setiap saiz kotak jus. Jus kotak yang paling berbaloi ialah jus kotak dengan harga per liter yang paling rendah.', '(b) Gunakan konsep perkadaran untuk mencari lebar kotak jus.'])], s, 1, 19)))
S(s, 'CONTOH 13', 'Penyelesaian masalah (sambungan)',
  work([('Melaksanakan strategi (a)', [f'Jus kotak RM13.60: {fr("RM13.60", "2 " + lt)} = RM6.80/{lt}', f'Jus kotak RM5.40: {fr("RM5.40", "0.75 " + lt)} = RM7.20/{lt}', f'Jus kotak RM3.80: {fr("RM3.80", "0.5 " + lt)} = RM7.60/{lt}'])], s, 1, 20)
  + '<div style="height:12px"></div>' + work([('Melaksanakan strategi (b)', ['7 bahagian = 24.5 cm', f'1 bahagian = {fr("24.5", 7)} = 3.5 cm', 'Lebar kotak jus = 3 × 3.5 = 10.5 cm'])], s, 1, 20),
  stack(work([('Menyemak jawapan', [f'(a) Banding harga dengan isi padu yang sama, iaitu 1 {lt}.<br>RM6.80 &lt; RM7.20 dan RM7.20 &lt; RM7.60', f'(b) Tinggi : Lebar = 24.5 : 10.5 = 245 : 105<br>= {fr(245, 35)} : {fr(105, 35)} = 7 : 3'])], s, 1, 20),
        work([('Jawapan akhir', [f'(a) Jus kotak 2 {lt} berharga RM13.60 paling berbaloi dibeli.', '(b) Lebar kotak jus dengan tinggi 24.5 cm ialah 10.5 cm.'])], s, 1, 20)))

assert Fr(36000, 240) == 150 and Fr(28800, 180) == 160
S(s, 'APLIKASI', 'Kadar penggunaan air per kapita',
  p('Jadual menunjukkan jumlah penggunaan air dalam sehari di dua buah taman perumahan yang berhampiran. Penduduk taman manakah yang menggunakan air dengan lebih cekap?')
  + table(['Taman', 'Bilangan penduduk', f'Penggunaan air sehari ({lt})'], [['Melur', '240', '36 000'], ['Kenanga', '180', '28 800']], c, 20)
  + note('Per kapita bermaksud bagi setiap orang. Bandingkan kadar bagi setiap orang, bukan jumlah penggunaan.', 'Info:'),
  work([('Taman Melur', [f'Kadar = {fr("36 000 " + lt, "240 orang")}', f'= 150 {lt} seorang sehari']), ('Taman Kenanga', [f'Kadar = {fr("28 800 " + lt, "180 orang")}', f'= 160 {lt} seorang sehari']),
        ('Kesimpulan', ['150 &lt; 160', 'Maka, penduduk Taman Melur menggunakan air dengan lebih cekap kerana kadar penggunaan air per kapita lebih rendah.'])], s, 1, 20))

assert Fr(200, 5) == Fr(400, 10) and mudah(6, 24) == [1, 4]
S(s, 'RUMUSAN', 'Nisbah, kadar dan perkadaran', '', '',
  table(['', 'Nisbah', 'Kadar', 'Perkadaran'], [
      ['<b>Maksud</b>', 'Membandingkan dua atau lebih kuantiti dalam unit yang sama.', 'Membandingkan dua kuantiti dalam unit yang berbeza.', 'Perkaitan yang menyatakan bahawa dua nisbah atau dua kadar adalah sama.'],
      ['<b>Bentuk</b>', f'{a_} : {b_} atau {a_} : {b_} : {c_}', 'Boleh ditulis dalam bentuk pecahan.', 'Boleh ditulis dalam bentuk pecahan.'],
      ['<b>Unit</b>', 'Dinyatakan tanpa unit.', 'Perlu dinyatakan unit.', 'Unit pada kedua-dua belah mestilah sepadan.'],
      ['<b>Contoh</b>', '6 : 24 = 1 : 4<br>(setiap bahagian dibahagi 6)', 'Laju: 80 km/j atau 20 m/s', f'{fr("200 perkataan", "5 minit")} = {fr("400 perkataan", "10 minit")}'],
      ['<b>Kegunaan</b>', 'Membandingkan dan membahagikan kuantiti.', 'Menentukan pilihan terbaik semasa membeli produk.', 'Membuat jangkaan nilai dengan kaedah unitari, model bar atau darab silang.']], c, 19, rvrows=range(5)))

for x in OUT:
    for k in ('body', 'fig', 'full'):
        x[k] = x[k].replace(' : ', '\u00a0:\u00a0')  # nisbah tidak terputus di hujung baris

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'nisbahkadar', 'slides.js')
HEAD = '/* Nota Bab 3 ikut buku teks Matematik T1 KP2027. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
