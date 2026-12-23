"""Bab 5 T1 (KP2027) Persamaan dan Ketaksamaan Linear dalam Satu Pemboleh Ubah: nota ikut buku teks (nombor, nama dan konteks contoh ditukar)."""
import os, sys, math
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
from graf import TR, PA, PU, AM, PK, GR, RD, MU, MU3, TX, NAV, mn

SUBS = [{"no": "5.1", "name": "Persamaan Linear dalam Satu Pemboleh Ubah", "col": "#38BDF8"},
        {"no": "5.2", "name": "Ketaksamaan Linear dalam Satu Pemboleh Ubah", "col": "#F472B6"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())
exec(open(os.path.join(HERE, 't1umum.py')).read())

LT, GT, LE, GE = '&lt;', '&gt;', '≤', '≥'
x_, y_, p_, q_, a_, b_, c_ = (i(k) for k in 'xypqabc')
D = Fr
URUT = {}


def hl(t):
    """operasi yang dilakukan pada kedua-dua belah"""
    return f'<b style="color:{AM}">{t}</b>'


def eq(l, o, r, nt=''):
    """satu baris jalan kerja dengan simbol =, <, > sejajar"""
    return (f'<div style="display:grid;grid-template-columns:1fr auto 1fr;gap:9px;align-items:center"><span style="text-align:right">{l}</span><span>{o}</span><span>{r}</span></div>'
            + (f'<div style="text-align:center;font-size:.8em;color:{MU3}">{nt}</div>' if nt else ''))


def nota_rv(h, lb='Ingat:'):
    """nota yang muncul selepas jawapan, supaya jawapan tidak terdedah awal"""
    return note(h, lb).replace('sl-note', 'sl-note rv')


def beza(f, sols, bukan):
    """semak ketaksamaan f(x) benar bagi sols, palsu bagi bukan"""
    assert all(f(Fr(v)) for v in sols) and not any(f(Fr(v)) for v in bukan)


def sinar(y, X, v, arah, padu, col, lab='', naik=30, x0=20, x1=480, lx=None):
    """sinar ketaksamaan di atas garis nombor; arah +1 kanan, -1 kiri; padu = bulatan penuh"""
    yy = y - naik; e = x1 if arah > 0 else x0
    o = L((X(v), yy), (e, yy), col, 4) + GF.head((X(v), yy), (e, yy), col, 4) + L((X(v), yy), (X(v), y), col, 1.5, '4 4')
    o += f'<circle cx="{X(v):.1f}" cy="{yy}" r="7" fill="{col if padu else NAV}" stroke="{col}" stroke-width="3"/>'
    return o + (T(lx if lx is not None else (X(v) + e) / 2, yy - 20, lab, col, 18) if lab else '')


def neraca(cx, cy, kiri, kanan, coret=0, d=0, w=112):
    """neraca: kiri/kanan = (blok x?, bilangan bebola); coret = bebola dipotong pada kedua-dua belah; d = condong (kanan turun)"""
    o = f'<path d="M{cx - 26} {cy + 58} L{cx - 11} {cy - 4} h22 L{cx + 26} {cy + 58} z" fill="#475569"/><rect x="{cx - 48}" y="{cy + 56}" width="96" height="9" rx="4" fill="#475569"/>'
    o += L((cx - w, cy - d), (cx + w, cy + d), MU3, 6) + f'<circle cx="{cx}" cy="{cy}" r="8" fill="{NAV}" stroke="{MU3}" stroke-width="4"/>'
    for sx, yy, (blok, n) in ((-w, cy - d, kiri), (w, cy + d, kanan)):
        px = cx + sx
        o += L((px, yy), (px, yy - 12), MU3, 5) + f'<path d="M{px - 62} {yy - 22} h124 l-14 12 h-96 z" fill="{AM}"/>'
        r = 12.5; dasar = yy - 22 - r
        bawah = {0: 0, 1: 1, 2: 2, 3: 3, 4: 3, 6: 4, 7: 4}[n]
        lebar = (34 if blok else 0) + bawah * 2 * r
        x0 = px - lebar / 2
        if blok:
            o += f'<rect x="{x0:.1f}" y="{yy - 22 - 31}" width="31" height="31" rx="4" fill="{GR}"/>' + T(x0 + 15.5, yy - 22 - 15, x_, NAV, 19, halo=False)
            x0 += 34
        pos = [(x0 + r + k * 2 * r, dasar) for k in range(bawah)] + [(x0 + 2 * r + k * 2 * r, dasar - 1.73 * r) for k in range(n - bawah)]
        for k, (bx, by) in enumerate(pos):
            o += f'<circle cx="{bx:.1f}" cy="{by:.1f}" r="{r - .8}" fill="{TR}"/>' + T(bx, by + 1, '1', NAV, 14, halo=False)
            if k >= len(pos) - coret:
                o += L((bx - 11, by + 11), (bx + 11, by - 11), RD, 3.5)
    return o


# =====================================================================
# 5.1 PERSAMAAN LINEAR
# =====================================================================
s = '5.1'
c = COL[s]
assert 23 == 4 * 5 + 3
r_ = i('r')
v = f'<path d="M45 70 h130 l-20 84 h-90 z" fill="{PA}" fill-opacity=".8"/>' + ''.join(f'<circle cx="{60 + k * 20}" cy="{64 - (k % 2) * 11}" r="12" fill="{RD}"/>' for k in range(6)) + T(110, 112, '23 biji', TX, 20)
v += GF.arrow((198, 108), (244, 108), MU3, 4)
for k in range(4):
    bx, by = 312 + (k % 2) * 118, 64 + (k // 2) * 96
    v += ''.join(f'<circle cx="{bx - 34 + j * 17}" cy="{by}" r="9" fill="{RD}"/>' for j in range(5)) + f'<path d="M{bx - 46} {by + 4} h92 q-10 38 -46 38 q-36 0 -46 -38 z" fill="{TR}" fill-opacity=".85"/>' + T(bx, by + 21, r_, NAV, 21, halo=False)
v += ''.join(f'<circle cx="{88 + j * 26}" cy="212" r="10" fill="{RD}"/>' for j in range(3)) + T(114, 240, 'baki 3 biji', MU3, 16)
v += T(250, 288, 'Bilangan rambutan dalam bakul', MU3, 16) + T(250, 312, '= bilangan rambutan selepas pembahagian + baki', MU3, 16) + T(250, 350, '23 = 4<i>r</i> + 3', AM, 28)
S(s, 'KONSEP', 'Persamaan',
  p('Mei Ling ingin membahagikan sebakul rambutan kepada 4 orang jiran secara sama rata.')
  + de(s, '<b>Persamaan</b> ialah pernyataan matematik yang menunjukkan kesamaan dua ungkapan yang sama nilainya.')
  + p('Simbol "=" menunjukkan nilai di sebelah kiri persamaan adalah sama dengan nilai di sebelah kanan persamaan.')
  + table(['Persamaan', 'Sebelah kiri', 'Sebelah kanan'], [[f'5{x_} + 2 = 17', f'5{x_} + 2', '17'], [f'4{x_} − 1 = {y_} + 9', f'4{x_} − 1', f'{y_} + 9'], [f'3{x_}² − 12 = 0', f'3{x_}² − 12', '0']], c, 19),
  stack(svgh(v, 'Dua puluh tiga biji rambutan dibahagikan kepada empat mangkuk, r biji setiap mangkuk, dengan baki tiga biji', 380), note('Simbol "≠" menunjukkan perkaitan bagi dua nilai yang tidak sama. Contohnya, 7 ≠ 3.', 'Info:')))

ya, bkn = f'<span style="color:{GR}">Ya</span>', f'<span style="color:{RD}">Bukan</span>'
S(s, 'DEFINISI', 'Persamaan linear dalam satu pemboleh ubah',
  de(s, '<b>Persamaan linear dalam satu pemboleh ubah</b> ialah satu persamaan yang hanya mempunyai satu pemboleh ubah dan kuasa tertinggi pemboleh ubah itu ialah satu.')
  + p('Ciri-ciri persamaan linear dalam satu pemboleh ubah:')
  + bul(s, ['Menggunakan simbol sama dengan (=).', 'Hanya mempunyai satu pemboleh ubah.', 'Kuasa tertinggi pemboleh ubah ialah satu.', 'Mempunyai satu penyelesaian.'],),
  stack(table(['Persamaan', 'Pemboleh ubah', 'Kuasa tertinggi', 'Linear dalam satu pemboleh ubah?'], [
      [f'2{x_} − 9 = 5', x_, '1', ya], [f'{fr(y_, 3)} − 4 = 2', y_, '1', ya], [f'5(2{p_} − 1) = {fr(3, 4)}', p_, '1', ya],
      [f'{q_}³ − 8 = 0', q_, '3', bkn], [f'{y_} − 3{x_} = 2', f'{x_} dan {y_}', '1', bkn], [f'4(2{i("n")} + 1) = {i("m")}²', f'{i("m")} dan {i("n")}', '2', bkn]], c, 18, rvrows=range(6)).replace('<tr class="rv"><td style="', '<tr class="rv"><td style="white-space:nowrap;'), note(f'{fr(6, x_)} + 1 = 3 bukan persamaan linear kerana kuasa tertinggi bagi {x_} bukan 1. Pemboleh ubah {x_} berada pada penyebut.', 'Awas:')))

k_, n_, w_ = i('k'), i('n'), i('w')
S(s, 'CONTOH 1', 'Mengenal pasti persamaan linear dalam satu pemboleh ubah', '', '',
  '<div style="display:flex;flex-direction:column;gap:14px;width:100%">' + p('Tentukan sama ada persamaan yang berikut ialah persamaan linear dalam satu pemboleh ubah atau bukan. Berikan sebab untuk jawapan anda.')
  + table(['Soalan', 'Penyelesaian'], [
      [f'(a) &nbsp; 7{k_} − 5 = 0', f'{ya}, kerana persamaan ini mempunyai satu pemboleh ubah, {k_}, dan kuasa tertinggi bagi {k_} ialah 1.'],
      [f'(b) &nbsp; {i("r")} + {i("s")} = 3{i("s")}', f'{bkn}, kerana persamaan ini mempunyai dua pemboleh ubah, {i("r")} dan {i("s")}.'],
      [f'(c) &nbsp; {n_}² + {n_} = 12', f'{bkn}, kerana kuasa tertinggi pemboleh ubah {n_} ialah 2.'],
      [f'(d) &nbsp; {fr(w_, 3)} − 2 = 5{w_}', f'{ya}, kerana persamaan ini mempunyai satu pemboleh ubah, {w_}, dan kuasa tertinggi bagi {w_} ialah 1.']], c, 22, center=False).replace('<tr><td style="', '<tr><td style="white-space:nowrap;')
  + '</div>')
# jawapan sahaja muncul satu demi satu
_f = OUT[-1]['full']; _parts = _f.split('</td><td style="')
OUT[-1]['full'] = _parts[0] + ''.join('</td><td style="' + q.replace('">', '"><span class="rv">', 1).replace('</td></tr>', '</span></td></tr>', 1) for q in _parts[1:])

assert 12 + 9 == 21 and 25 - 14 == 11 and 45 * 4 + 15 * 2 == 210
v = T(250, 26, 'Perkaitan bagi (c)', MU3, 17)
for bx, bw, t1, t2, t3, col in ((8, 142, '<i>n</i> tiket berharga', 'RM45 seorang', '45 × <i>n</i>', TR), (184, 142, '2 tiket berharga', 'RM15 seorang', '15 × 2', PK), (360, 132, 'Jumlah', 'bayaran', '210', AM)):
    v += GF.box(bx, 50, bw, 76, 12) + T(bx + bw / 2, 76, t1, col, 16) + T(bx + bw / 2, 100, t2, col, 16) + T(bx + bw / 2, 158, t3, col, 23)
v += T(167, 88, '+', TX, 24) + T(343, 88, '=', TX, 24) + T(167, 158, '+', TX, 22) + T(343, 158, '=', TX, 22)
S(s, 'CONTOH 2', 'Membentuk persamaan linear dalam satu pemboleh ubah',
  p('Bentukkan persamaan linear dalam satu pemboleh ubah bagi setiap yang berikut.')
  + p('(a) Hasil tambah satu nombor dengan 9 ialah 21.')
  + p(f'(b) Sebuah rak buku mempunyai 25 buah buku cerita. Terdapat 11 buah buku yang tinggal selepas {p_} buah buku dipinjam.')
  + p(f'(c) Kavitha membawa keluarganya melawat sebuah taman burung. Dia membayar RM210 untuk membeli {n_} keping tiket dewasa yang berharga RM45 seorang dan dua keping tiket kanak-kanak yang berharga RM15 seorang.'),
  stack(work([('(a)', [f'Katakan nombor itu ialah {x_}.', f'{x_} + 9 = 21']), ('(b)', [f'25 − {p_} = 11']), ('(c)', [f'45{n_} + 30 = 210'])], s, 1, 23),
        f'<svg class="rv" viewBox="0 0 500 185" style="width:100%" role="img" aria-label="45 darab n tambah 15 darab 2 sama dengan 210">{v}</svg>'))

h_ = i('h')
assert 4 * 4 - 7 == 9 and 12 * 8 == 96
S(s, 'CONTOH 3', 'Menulis pernyataan atau situasi daripada persamaan',
  p('Tulis pernyataan atau situasi bagi setiap persamaan yang berikut.')
  + p(f'(a) 4{x_} − 7 = 9, dengan keadaan {x_} ialah satu nombor.<br>(b) 12{h_} = 96, dengan keadaan {h_} ialah bilangan jam Jason bekerja.')
  + pen(s, ['(a) Empat kali satu nombor ditolak dengan 7, hasilnya ialah 9.', f'(b) Jason memperoleh RM96 selepas bekerja selama {h_} jam dengan kadar gaji RM12 per jam.']),
  stack(table(['Bahagian persamaan', 'Maksud'], [[f'4{x_}', 'empat kali satu nombor'], ['− 7', 'ditolak dengan 7'], ['= 9', 'hasilnya ialah 9']], c, 20),
        table(['Bahagian persamaan', 'Maksud'], [['12', 'gaji bagi satu jam (RM)'], [h_, 'bilangan jam bekerja'], ['= 96', 'jumlah gaji ialah RM96']], c, 20)))

assert 7 - 4 == 3
v = ''
for k, (ka, kn, cr, t1, t2) in enumerate((((1, 4), (0, 7), 0, '<i>x</i> + 4 = 7', ''), ((1, 4), (0, 7), 4, '<i>x</i> + 4 − 4 = 7 − 4', 'Tolak 4'), ((1, 0), (0, 3), 0, '<i>x</i> = 3', ''))):
    yy = 82 + k * 158
    v += rvs(f'<circle cx="16" cy="{yy - 62}" r="14" fill="{c}"/>' + T(16, yy - 61, k + 1, NAV, 17, halo=False) + neraca(184, yy, ka, kn, cr) + (T(428, yy - 32, t2, MU3, 15) if t2 else '') + T(428, yy - 4, t1, AM, 21 if k != 1 else 16))
S(s, 'KONSEP', 'Menyelesaikan persamaan linear dalam satu pemboleh ubah',
  p(f'Dalam rajah di sebelah, jisim blok mewakili pemboleh ubah {x_}, manakala jisim setiap bebola mewakili nilai 1 unit.')
  + p(f'Kedudukan penimbang yang seimbang menunjukkan jumlah nilai di kedua-dua belah adalah sama. Oleh itu, situasi tersebut boleh diwakili oleh persamaan linear {x_} + 4 = 7.')
  + de(s, 'Daripada situasi ini, 3 ialah nilai yang memuaskan persamaan linear tersebut.')
  + p('Persamaan linear dalam satu pemboleh ubah boleh diselesaikan dengan menggunakan <b>kaedah cuba jaya</b>, <b>kaedah pematahbalikan</b> dan <b>aplikasi konsep kesamaan</b>.'),
  svgh(v, 'Tiga penimbang seimbang: x tambah 4 sama dengan 7, tolak 4 daripada kedua-dua belah, x sama dengan 3', 474))

assert [2 * t + 3 for t in (-1, 2, 4)] == [1, 7, 11]
S(s, 'CONTOH 4', 'Kaedah cuba jaya', '', '',
  '<div style="display:flex;flex-direction:column;gap:14px;width:100%">' + p(f'Selesaikan persamaan 2{x_} + 3 = 11.') + p('<b>(a) Kaedah cuba jaya</b><br>Gantikan pemboleh ubah dengan satu nilai, kemudian semak sama ada nilai di sebelah kiri sama dengan nilai di sebelah kanan.')
  + table([f'Nilai {x_}', 'Sebelah kiri', 'Sebelah kanan', 'Semakan', 'Tindakan seterusnya'], [
      ['−1', '2(−1) + 3 = 1', '11', '1 ≠ 11', f'Gantikan {x_} dengan nilai lebih besar daripada −1.'],
      ['2', '2(2) + 3 = 7', '11', '7 ≠ 11', f'Gantikan {x_} dengan nilai lebih besar daripada 2.'],
      ['4', '2(4) + 3 = 11', '11', '11 = 11', f'{x_} = 4 ialah penyelesaian.']], c, 21, rvrows=(0, 1, 2))
  + f'<p class="sl-p rv">Maka, {x_} = 4</p></div>')

assert (11 - 3) / 2 == 4
X3 = (70, 250, 430)
v = ''.join(T(X3[k], 190, t, TX, 26) for k, t in enumerate(('<i>x</i>', '2<i>x</i>', '2<i>x</i> + 3')))


def lengkung(a, b, y, h, col, lab):
    return f'<path d="M{a} {y} Q{(a + b) / 2} {y + 2 * h} {b} {y}" fill="none" stroke="{col}" stroke-width="5" stroke-linecap="round"/>' + GF.head(((a + b) / 2 + (b - a) * .3, y + h * .75), (b, y), col, 5, 16) + T((a + b) / 2, y + h + (-22 if h < 0 else 22), lab, col, 23)


v += rvs(lengkung(X3[0] + 14, X3[1] - 14, 160, -45, TR, '× 2')) + rvs(lengkung(X3[1] + 14, X3[2] - 14, 160, -45, TR, '+ 3'))
v += rvs(T(X3[2], 230, '11', AM, 26)) + rvs(lengkung(X3[2] - 14, X3[1] + 14, 258, 45, PA, '− 3') + T(X3[1], 230, '8', AM, 26)) + rvs(lengkung(X3[1] - 14, X3[0] + 14, 258, 45, PA, '÷ 2') + T(X3[0], 230, '4', AM, 26))
v += T(250, 62, 'proses asal', TR, 16) + T(250, 354, 'proses berbalik', PA, 16)
S(s, 'CONTOH 4', 'Kaedah pematahbalikan',
  p(f'<b>(b) Kaedah pematahbalikan</b> &nbsp; 2{x_} + 3 = 11')
  + p(f'Katakan nilai awal = {x_} dan nilai akhir = 11.')
  + steps(s, [f'Mulakan dengan {x_}. Darabkan {x_} dengan 2 dan kemudian, tambah 3.', 'Lakukan proses berbalik bermula dengan 11.', '− 3 ialah pembalikan bagi + 3. &nbsp; 11 − 3 = 8', '÷ 2 ialah pembalikan bagi × 2. &nbsp; 8 ÷ 2 = 4', f'Maka, {x_} = 4']),
  svgh(v, 'Carta pematahbalikan: x darab 2 tambah 3 menjadi 11; berbalik 11 tolak 3 bahagi 2 menjadi 4', 390))
URUT['5.1/8'] = 'b:1,f:2,b:1,f:1,b:1,f:1,b:1,f:1,b'

UU = 40
assert UU * 11 == 440 and 2 * 4 + 3 == 11


def baris(y, atas, bawah):
    o = ''
    for yy, r, tinggi in ((y, atas, 27), (y + 27, bawah, 27)):
        xx = 30
        for n, t, col, cr in r:
            o += f'<rect x="{xx}" y="{yy}" width="{n * UU}" height="{tinggi}" fill="{col}" fill-opacity=".8" stroke="{NAV}" stroke-width="2.5"/>' + T(xx + n * UU / 2, yy + 14, t, NAV, 18, halo=False)
            if cr:
                o += L((xx + 6, yy + 23), (xx + n * UU - 6, yy + 4), RD, 3.5)
            xx += n * UU
    return rvs(o)


B = (4, x_, AM, 0)
v = (baris(16, [B, B, (3, 3, GR, 0)], [(11, 11, TR, 0)]) + baris(106, [B, B, (3, 3, GR, 1)], [(8, 8, TR, 0), (3, 3, TR, 1)]) + baris(196, [B, B], [(8, 8, TR, 0)])
     + baris(286, [B, B], [(4, 4, TR, 0), (4, 4, TR, 0)]) + baris(376, [B], [(4, 4, TR, 0)]))
S(s, 'CONTOH 4', 'Aplikasi konsep kesamaan',
  p('<b>(c) Aplikasi konsep kesamaan</b><br>Operasi yang sama dilakukan pada kedua-dua belah persamaan supaya kesamaan dikekalkan.')
  + p('<b>Perwakilan algebra</b>')
  + work([('', [eq(f'2{x_} + 3', '=', '11'), eq(f'2{x_} + 3 {hl("− 3")}', '=', f'11 {hl("− 3")}', 'Tolak 3 daripada kedua-dua belah.'), eq(f'2{x_}', '=', '8'), eq(fr(f'2{x_}', hl(2)), '=', fr(8, hl(2)), 'Bahagi kedua-dua belah dengan 2.'), eq(x_, '=', '4', 'Semak: 2(4) + 3 = 11')])], s, 1, 21),
  stack(p('<b>Perwakilan model bar</b>'), svgh(v, 'Model bar: x, x dan 3 bersamaan 11; tolak 3; x dan x bersamaan 8; bahagi 2; x bersamaan 4', 440)))
URUT['5.1/9'] = 'mix'

assert Fr(12) / 3 + 2 == 6 and 2 * (-6 - 5) == 3 * -6 - 4 == -22 and (3 * Fr(2, 3) + 4) / 8 == Fr(3, 4)
S(s, 'CONTOH 5', 'Menyelesaikan persamaan linear', '', '',
  p(f'Selesaikan persamaan linear yang berikut. &nbsp; (a) {fr(x_, 3)} + 2 = 6 &nbsp;&nbsp; (b) 2({x_} − 5) = 3{x_} − 4 &nbsp;&nbsp; (c) {fr(f"3{y_} + 4", 8)} = {fr(3, 4)}')
  + work([('(a)', [eq(f'{fr(x_, 3)} + 2', '=', '6'), eq(f'{fr(x_, 3)} + 2 {hl("− 2")}', '=', f'6 {hl("− 2")}', 'Tolak 2 daripada kedua-dua belah.'), eq(fr(x_, 3), '=', '4'), eq(f'{fr(x_, 3)} {hl("× 3")}', '=', f'4 {hl("× 3")}', 'Darab kedua-dua belah dengan 3.'), eq(x_, '=', '12')]),
          ('(b)', [eq(f'2({x_} − 5)', '=', f'3{x_} − 4'), eq(f'2{x_} − 10', '=', f'3{x_} − 4'), eq(f'2{x_} − 10 {hl("+ 10")}', '=', f'3{x_} − 4 {hl("+ 10")}'), eq(f'2{x_}', '=', f'3{x_} + 6'), eq(f'2{x_} {hl("− 3" + x_)}', '=', f'3{x_} + 6 {hl("− 3" + x_)}'), eq(f'−{x_}', '=', '6'), eq(fr(f'−{x_}', hl('−1')), '=', fr(6, hl('−1'))), eq(x_, '=', '−6')]),
          ('(c)', [eq(fr(f'3{y_} + 4', 8), '=', fr(3, 4)), eq(f'{hl(8)}({fr(f"3{y_} + 4", 8)})', '=', f'{hl(8)}({fr(3, 4)})'), eq(f'3{y_} + 4', '=', '6'), eq(f'3{y_} + 4 {hl("− 4")}', '=', f'6 {hl("− 4")}'), eq(f'3{y_}', '=', '2'), eq(fr(f'3{y_}', hl(3)), '=', fr(2, hl(3))), eq(y_, '=', fr(2, 3))])], s, 3, 20))

assert 50 + 90 + Fr(4, 5) * 50 == 180
S(s, 'CONTOH 6', 'Penyelesaian masalah: tempoh masa latihan',
  p(f'Jadual di bawah menunjukkan tempoh masa, dalam minit, bagi tiga sesi latihan renang Arvind. Jika jumlah tempoh masa latihan bagi ketiga-tiga sesi ialah 3 jam, cari nilai {x_}.')
  + table(['Sesi', 'Tempoh masa latihan'], [['1', f'{x_} minit'], ['2', '40 minit lebih daripada sesi 1'], ['3', f'{fr(4, 5)} kali tempoh masa latihan sesi 1']], c, 20)
  + note('3 jam = (3 × 60) minit = 180 minit')
  + note(f'{x_} + {x_} + {fr(4, 5)}{x_} = {fr(f"10{x_} + 4{x_}", 5)} = {fr(14, 5)}{x_}', 'Info:'),
  work([('Penyelesaian', [eq(f'{x_} + {x_} + 40 + {fr(4, 5)}{x_}', '=', '180'), eq(f'{fr(14, 5)}{x_} + 40', '=', '180'), eq(f'{fr(14, 5)}{x_} + 40 {hl("− 40")}', '=', f'180 {hl("− 40")}'), eq(f'{fr(14, 5)}{x_}', '=', '140'), eq(f'{fr(14, 5)}{x_} {hl("× 5")}', '=', f'140 {hl("× 5")}'), eq(f'14{x_}', '=', '700'), eq(fr(f'14{x_}', hl(14)), '=', fr(700, hl(14))), eq(x_, '=', '50')])], s, 1, 20))

assert 4 * 15 == 4 * (3 * 15) - 120 == 60
S(s, 'CONTOH 7', 'Penyelesaian masalah: duit saku',
  p('Suresh mendapat duit saku pada setiap minggu. Hakim pula mendapat tiga kali jumlah duit saku Suresh pada setiap minggu. Selepas empat minggu, Hakim menderma RM120 kepada tabung haiwan terbiar dan jumlah duit saku mereka adalah sama.')
  + p('Berapakah duit saku yang Suresh dapat pada setiap minggu?')
  + work([('Memahami masalah', [f'Duit saku Suresh pada setiap minggu = RM{x_}', 'Duit saku Hakim pada setiap minggu = tiga kali duit saku Suresh', 'Hakim menderma RM120.', 'Selepas empat minggu, duit saku Suresh = duit saku Hakim', f'Hitung nilai {x_}, iaitu duit saku Suresh.'])], s, 1, 18),
  work([('Merancang strategi', [f'Duit saku Suresh selepas empat minggu = 4{x_}', f'Duit saku Hakim setiap minggu = 3{x_}', f'Duit saku Hakim selepas empat minggu<br>= 4(3{x_}) − 120', f'Persamaan linear dalam satu pemboleh ubah yang dibentuk ialah <b style="color:{AM}">4{x_} = 4(3{x_}) − 120</b>.'])], s, 1, 21))
S(s, 'CONTOH 7', 'Penyelesaian masalah: duit saku (sambungan)',
  work([('Melaksanakan strategi', [eq(f'4{x_}', '=', f'4(3{x_}) − 120'), eq(f'4{x_} {hl("+ 120")}', '=', f'12{x_} − 120 {hl("+ 120")}'), eq(f'4{x_} + 120', '=', f'12{x_}'), eq(f'4{x_} + 120 {hl("− 4" + x_)}', '=', f'12{x_} {hl("− 4" + x_)}'), eq('120', '=', f'8{x_}'), eq(fr(120, hl(8)), '=', fr(f'8{x_}', hl(8))), eq('15', '=', x_), eq(x_, '=', '15')])], s, 1, 21),
  work([('Menyemak jawapan', [f'Apabila {x_} = 15,', 'Sebelah kiri persamaan = 4(15) = 60', 'Sebelah kanan persamaan = 4(3 × 15) − 120 = 60', 'Sebelah kiri persamaan = sebelah kanan persamaan', f'Maka, {x_} = 15 memuaskan persamaan linear dalam satu pemboleh ubah itu.']),
        ('Jawapan akhir', ['Suresh mendapat RM15 duit saku pada setiap minggu.'])], s, 1, 20))

assert 2 * (D(1, 2) + 4) == 9
v = f'<rect x="70" y="60" width="360" height="210" rx="6" fill="none" stroke="{MU3}" stroke-width="4"/>'
v += f'<rect x="190" y="36" width="120" height="48" fill="{NAV}"/>' + L((234, 34), (234, 86), AM, 5) + L((252, 46), (252, 74), AM, 9) + T(243, 18, 'bateri 9 V', AM, 17) + T(276, 62, '', TX)
v += L((190, 60), (234, 60), MU3, 4) + L((252, 60), (310, 60), MU3, 4)
v += f'<rect x="398" y="135" width="64" height="60" fill="{NAV}"/><rect x="416" y="130" width="28" height="70" rx="4" fill="{SURF if "SURF" in globals() else "#131C2E"}" stroke="{PK}" stroke-width="4"/>' + T(406, 165, '0.5 ohm', PK, 17, 'end')
v += f'<circle cx="250" cy="270" r="26" fill="{NAV}" stroke="{GR}" stroke-width="4"/>' + L((232, 252), (268, 288), GR, 4) + L((268, 252), (232, 288), GR, 4) + T(250, 318, 'mentol: <i>x</i> ohm', GR, 17)
v += GF.head((70, 190), (70, 150), TR, 5, 16) + T(88, 165, '2.0 A', TR, 18, 'start')
S(s, 'SITUASI HARIAN', 'Persamaan linear dalam bidang kejuruteraan',
  p(f'Seorang juruteknik menyambungkan sebiji mentol kepada bekalan bateri 9 V. Rintangan bateri ialah 0.5 ohm dan arus yang melalui mentol itu ialah 2.0 A. Diberi bahawa voltan, {i("V")}, bateri adalah sama dengan hasil darab arus, {i("I")}, dengan jumlah rintangan, {i("R")}, bateri dan mentol. Hitung rintangan mentol, dalam ohm.')
  + work([('', [f'Katakan rintangan mentol = {x_} ohm', f'{i("V")} = {i("I")}{i("R")}', eq('9', '=', f'2.0(0.5 + {x_})'), eq('9', '=', f'1 + 2{x_}'), eq(f'9 {hl("− 1")}', '=', f'1 + 2{x_} {hl("− 1")}'), eq('8', '=', f'2{x_}'), eq(x_, '=', '4')])], s, 1, 19),
  stack(svgh(v, 'Litar: bateri 9 volt, rintangan bateri 0.5 ohm, mentol x ohm dan arus 2.0 ampere', 345), nota_rv('2.0(0.5 + 4) = 2.0 × 4.5 = 9', 'Semak:'), ans('Rintangan mentol ialah 4 ohm.')))

# =====================================================================
# 5.2 KETAKSAMAAN LINEAR
# =====================================================================
s = '5.2'
c = COL[s]
assert 4095 > 2187 and 1 > -3 and -5 < -2
g, X = garis(400, -5, 5)
yk, yt = 300 - 4095 * .055, 300 - 2187 * .055
v = f'<path d="M20 300 L150 {yk:.1f} L285 300 z" fill="{TR}" fill-opacity=".75"/><path d="M285 300 L385 {yt:.1f} L485 300 z" fill="{GR}" fill-opacity=".75"/>' + L((10, 300), (490, 300), MU3, 3)
v += T(150, yk - 18, '4 095 m', TX, 18) + T(385, yt - 18, '2 187 m', TX, 18) + T(150, 282, 'Gunung Kinabalu', NAV, 16, halo=False) + T(385, 282, 'Gunung Tahan', NAV, 15, halo=False)
v += g + T(X(-3), 372, 'semakin kecil', PK, 15) + GF.arrow((X(-1.2), 386), (X(-5), 386), PK, 2.5) + T(X(3), 372, 'semakin besar', AM, 15) + GF.arrow((X(1.2), 386), (X(5), 386), AM, 2.5)
S(s, 'DEFINISI', 'Ketaksamaan',
  p('Tinggi Gunung Kinabalu ialah 4 095 m, manakala tinggi Gunung Tahan ialah 2 187 m. Secara perbandingan, tinggi Gunung Kinabalu adalah lebih besar daripada tinggi Gunung Tahan.')
  + de(s, f'<b>Ketaksamaan</b> ialah perkaitan antara dua kuantiti yang tidak sama nilai yang diwakili oleh simbol {LT}, {GT}, {LE} atau {GE}.')
  + p('Kita boleh membandingkan satu nombor dengan nombor yang lain menggunakan garis nombor.')
  + note('Pada garis nombor, nombor di sebelah kanan adalah lebih besar daripada nombor di sebelah kiri.', 'Ingat semula:')
  + bul(s, [f'1 berada di sebelah kanan −3, maka 1 {GT} −3.', f'−5 berada di sebelah kiri −2, maka −5 {LT} −2.']),
  svgh(v, 'Perbandingan tinggi dua gunung dan garis nombor dari negatif 5 hingga 5', 440))

assert -4 < 1 and Fr(1) > Fr(3, 4)
g, X = garis(100, -5, 2)
v = rvs(T(16, 40, '(a)', MU3, 18) + g + bulat(100, X, -4, PK) + bulat(100, X, 1, AM) + titik(100, X, -4, PK) + titik(100, X, 1, AM))
g, X = garis(260, 0, 1.25, .25, labels=False)
v += rvs(T(16, 200, '(b)', MU3, 18) + g + T(X(0), 284, '0', MU3, 17) + ''.join(sfr(X(k / 4), 290, k, 4, AM if k == 3 else MU3, 16) for k in (1, 2, 3, 5)) + T(X(1), 284, '1', PK, 18) + f'<circle cx="{X(1):.1f}" cy="283" r="16" fill="none" stroke="{PK}" stroke-width="2.5"/><circle cx="{X(.75):.1f}" cy="291" r="24" fill="none" stroke="{AM}" stroke-width="2.5"/>' + titik(260, X, .75, AM) + titik(260, X, 1, PK))
kt = lambda t: f'<b style="color:{AM}">{t}</b>'
S(s, 'CONTOH 8', 'Membanding nilai nombor',
  p('Isikan tempat kosong dengan menggunakan "lebih besar daripada" atau "kurang daripada".')
  + p(f'(a) −4 ________ 1<br>(b) 1 ________ {fr(3, 4)}')
  + pen(s, [f'(a) −4 {kt("kurang daripada")} 1<br>−4 berada di sebelah kiri 1.', f'(b) 1 {kt("lebih besar daripada")} {fr(3, 4)}<br>1 berada di sebelah kanan {fr(3, 4)}.']),
  svgh(v, 'Garis nombor membanding negatif 4 dengan 1, dan tiga perempat dengan 1', 340))
URUT['5.2/2'] = 'mixf'

v = neraca(250, 130, (1, 2), (0, 6), 0, 26, 130) + GF.box(60, 215, 120, 44, 10) + T(120, 238, '(<i>x</i> + 2) kg', PK, 19) + GF.box(320, 215, 120, 44, 10) + T(380, 238, '6 kg', AM, 19)
v += T(250, 310, '<i>x</i> + 2 &lt; 6 &nbsp; atau &nbsp; 6 &gt; <i>x</i> + 2'.replace('&nbsp;', '\u00a0'), AM, 25)
S(s, 'KONSEP', 'Memerihal dan membentuk ketaksamaan algebra',
  p('Penimbang di sebelah tidak seimbang. Setiap bebola berjisim 1 kg.')
  + p('Secara perbandingan, didapati bahawa')
  + bul(s, [f'jisim ({x_} + 2) kg <b>kurang daripada</b> jisim 6 kg, atau', f'jisim 6 kg <b>lebih besar daripada</b> jisim ({x_} + 2) kg.'])
  + p(f'Perbandingan ini boleh ditulis dalam bentuk ketaksamaan algebra menggunakan simbol "{LT}" atau "{GT}", iaitu')
  + de(s, f'{x_} + 2 {LT} 6 &nbsp; atau &nbsp; 6 {GT} {x_} + 2'),
  svgh(v, 'Penimbang condong ke kanan: x tambah 2 kilogram di kiri, 6 kilogram di kanan', 340))


def dua(y, t, a, b, ca, cb):
    return T(20, y - 44, t, MU3, 18) + GF.arrow((250, y), (460, y), MU3, 3) + GF.arrow((250, y), (40, y), MU3, 3) + ''.join(L((xx, y - 8), (xx, y + 8), MU3, 3) + T(xx, y + 30, tt, cc, 24) for xx, tt, cc in ((160, a, ca), (340, b, cb)))


S(s, 'CONTOH 9', 'Memerihal perkaitan daripada garis nombor',
  p(f'Perihalkan perkaitan antara {x_} dengan nombor yang diberikan pada garis nombor.<br>(i) Bentuk pernyataan.<br>(ii) Bentuk ketaksamaan algebra menggunakan simbol.')
  + pen(s, [f'(a) (i) {x_} kurang daripada 5.<br>&emsp;&nbsp; (ii) {x_} {LT} 5', f'(b) (i) {x_} lebih besar daripada −3.<br>&emsp;&nbsp; (ii) {x_} {GT} −3']),
  svgh(dua(90, '(a)', '<i>x</i>', '5', AM, TX) + dua(230, '(b)', '−3', '<i>x</i>', TX, AM), 'Garis nombor (a) x di kiri 5, (b) x di kanan negatif 3', 290))

v_ = i('v')
tanda = lambda cx, cy, r: f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#F8FAFC" stroke="#DC2626" stroke-width="{r * .24:.0f}"/>' + T(cx, cy + 2, '90', '#0F172A', r * .82, halo=False)
v = tanda(250, 46, 40) + T(250, 102, 'km/j', MU3, 15)
g, X = garis(222, 50, 130, 20)
v += T(20, 138, 'Mematuhi had laju', GR, 17, 'start') + g + sinar(222, X, 90, -1, True, GR, '<i>v</i> ≤ 90', 28)
g, X = garis(362, 50, 130, 20)
v += T(20, 282, 'Tidak mematuhi had laju', RD, 17, 'start') + g + sinar(362, X, 90, 1, False, RD, '<i>v</i> &gt; 90', 28)
S(s, 'KONSEP', 'Ketaksamaan dalam pendidikan keselamatan jalan raya',
  p('Papan tanda had laju memberi peringatan kepada pemandu supaya kelajuan kenderaan tidak melebihi 90 km/j.')
  + bul(s, ['Had laju 90 km/j bermaksud semua kenderaan mesti bergerak pada kelajuan kurang daripada atau sama dengan 90 km/j.',
            f'Secara matematik: {v_} {LE} 90 dengan keadaan {v_} ialah kelajuan kenderaan.',
            f'Simbol "{LE}" menggabungkan dua keadaan: {v_} {LT} 90 atau {v_} = 90.',
            'Kelajuan 90 km/j mematuhi had laju itu, maka 90 ditandakan dengan bulatan berisi.',
            f'Kelajuan 91 km/j tidak mematuhi had laju itu kerana 91 {GT} 90.']),
  stack(svgh(v, 'Papan tanda had laju 90 km/j dan dua garis nombor: v kurang daripada atau sama dengan 90, dan v lebih besar daripada 90', 400), note(f'Papan tanda had tinggi 4.5 m bermaksud {i("h")} {LE} 4.5, dengan keadaan {i("h")} ialah tinggi kenderaan dalam m.', 'Contoh lain:')))


def sg(arah, padu):
    a, b = (22, 150) if arah > 0 else (150, 22)
    return f'<svg viewBox="0 0 172 26" style="width:172px;height:26px" role="img" aria-label="bulatan {"berisi" if padu else "kosong"}, anak panah ke {"kanan" if arah > 0 else "kiri"}">' + L((a, 13), (b, 13), PK, 3.5) + GF.head((a, 13), (b, 13), PK, 3.5) + f'<circle cx="{a}" cy="13" r="6.5" fill="{PK if padu else NAV}" stroke="{PK}" stroke-width="3"/></svg>'


S(s, 'RUMUSAN', 'Simbol ketaksamaan', '', '',
  '<div style="display:flex;flex-direction:column;gap:16px;width:100%">'
  + table(['Simbol ketaksamaan', 'Takrif', 'Simbol pada garis nombor', 'Perkataan lain yang digunakan'], [
      [f'<span style="font-size:28px">{GT}</span>', 'lebih besar daripada', sg(1, 0), 'melebihi'], [f'<span style="font-size:28px">{LT}</span>', 'kurang daripada', sg(-1, 0), 'di bawah'],
      [f'<span style="font-size:28px">{GE}</span>', 'lebih besar daripada atau sama dengan', sg(1, 1), 'sekurang-kurangnya, minimum, tidak kurang daripada'], [f'<span style="font-size:28px">{LE}</span>', 'kurang daripada atau sama dengan', sg(-1, 1), 'selebih-lebihnya, maksimum, tidak melebihi']], c, 21, rvrows=range(4)).replace('vertical-align:top', 'vertical-align:middle')
  + note('Bulatan kosong menunjukkan nombor itu tidak termasuk. Bulatan berisi menunjukkan nombor itu termasuk.') + '</div>')

g, X = garis(110, 13, 19)
S(s, 'CONTOH 10', 'Membentuk ketaksamaan daripada syarat',
  p('Pemohon lesen belajar menunggang motosikal mestilah berumur sekurang-kurangnya 16 tahun.')
  + p(f'(a) Jika {p_} mewakili umur seorang pemohon, perihalkan ketaksamaan bagi situasi tersebut dalam perkataan.<br>(b) Wakilkan situasi itu pada garis nombor. Seterusnya, bentukkan ketaksamaan algebra bagi situasi itu.')
  + pen(s, [f'(a) {p_} lebih besar daripada atau sama dengan 16.', f'(b) {p_} {GE} 16']),
  stack(svgh(T(16, 34, '(b)', MU3, 18) + g + rvs(sinar(110, X, 16, 1, True, c, f'{p_} ≥ 16')), 'Garis nombor p lebih besar daripada atau sama dengan 16', 160), nota_rv('"Sekurang-kurangnya 16 tahun" bermaksud umur 16 tahun juga dibenarkan. Maka, bulatan pada 16 ialah bulatan berisi.')))
URUT['5.2/7'] = 'b:1,f:1,b:1,f'

m_ = i('m')
g, X = garis(110, -9, -3)
v = T(16, 40, '(a)', MU3, 18) + g + rvs(sinar(110, X, -6, 1, True, c, f'{m_} ≥ −6'))
g, X = garis(280, 15, 21)
v += T(16, 210, '(b)', MU3, 18) + g + rvs(sinar(280, X, 18, -1, False, c, f'{q_} &lt; 18'))
S(s, 'CONTOH 11', 'Melukis garis nombor bagi ketaksamaan algebra',
  p(f'Lukis garis nombor yang mewakili setiap ketaksamaan algebra yang berikut.<br>(a) {m_} {GE} −6<br>(b) {q_} {LT} 18')
  + pen(s, [f'(a) Simbol "{GE}": tandakan bulatan berisi pada −6 dan lukis anak panah ke kanan.', f'(b) Simbol "{LT}": tandakan bulatan kosong pada 18 dan lukis anak panah ke kiri.']),
  svgh(v, 'Garis nombor m lebih besar daripada atau sama dengan negatif 6 dan q kurang daripada 18', 330))
URUT['5.2/8'] = 'mix'

assert 4 > -7 and 2 < 8 < 13 and 2 < 13 and 0 < 8 - 2
S(s, 'SIFAT DAN CONTOH 12', 'Sifat-sifat ketaksamaan',
  cards(card('SIFAT 1', f'Jika {a_} {LT} {b_}, maka {b_} {GT} {a_}', f'Jika {a_} kurang daripada {b_}, maka {b_} lebih besar daripada {a_}.', TR),
        card('SIFAT 2', f'Jika {a_} {LT} {b_} {LT} {c_}, maka {a_} {LT} {c_}', f'Jika {a_} kurang daripada {b_} dan {b_} kurang daripada {c_}, maka {a_} kurang daripada {c_}.', AM),
        card('SIFAT 3', f'Jika {a_} {LT} {b_}, maka 0 {LT} {b_} − {a_}', f'Contoh: 2 {LT} 8, maka 0 {LT} 8 − 2, iaitu 0 {LT} 6.', GR)),
  stack(p(f'<b>CONTOH 12</b> Lengkapkan petak di bawah dengan simbol "{LT}" atau "{GT}".<br>(a) Jika −7 {LT} 4, maka 4 ☐ −7.<br>(b) Jika 2 {LT} 8 dan 8 {LT} 13, maka 2 ☐ 13.'),
        work([('Penyelesaian', [f'(a) Jika −7 {LT} 4, maka 4 {hl(GT)} −7. &nbsp; <small>Sifat 1</small>', f'(b) Jika 2 {LT} 8 dan 8 {LT} 13, maka 2 {hl(LT)} 13. &nbsp; <small>Sifat 2</small>'])], s, 1, 21)))

A, B2, C = 3, 9, 3
assert A + C < B2 + C and A - C < B2 - C and A + -C < B2 + -C and A - -C < B2 - -C and (A + C, B2 + C, A - C, B2 - C) == (6, 12, 0, 6)


def kad(syarat, brs, col):
    return (f'<div style="border:2px solid {col};border-radius:18px;background:#131C2E;padding:10px 18px;font-size:20px;line-height:1.5"><p style="margin:0 0 4px;font-weight:800;color:{col};text-align:center">{syarat}</p>'
            + ''.join(f'<div class="rv">{b}</div>' for b in brs) + '</div>')


kotak = lambda *k: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;width:100%">' + ''.join(k) + '</div>'
J = f'Jika {a_} {LT} {b_}, maka '
S(s, 'KONSEP', 'Tambah atau tolak kedua-dua belah ketaksamaan', '', '',
  '<div style="display:flex;flex-direction:column;gap:14px;width:100%">'
  + de(s, f'Apabila kedua-dua belah ketaksamaan <b>ditambah</b> atau <b>ditolak</b> dengan satu nombor positif, {c_}, atau nombor negatif, −{c_}, simbol ketaksamaan <b>tidak berubah</b>.')
  + p('Contoh: Kedua-dua belah 3 &lt; 9 ditambah atau ditolak dengan 3 atau −3.')
  + kotak(kad(f'{J}{a_} + {c_} {LT} {b_} + {c_}', [eq(f'3 {hl("+ 3")}', LT, f'9 {hl("+ 3")}'), eq('6', LT, '12')], TR),
          kad(f'{J}{a_} − {c_} {LT} {b_} − {c_}', [eq(f'3 {hl("− 3")}', LT, f'9 {hl("− 3")}'), eq('0', LT, '6')], GR),
          kad(f'{J}{a_} + (−{c_}) {LT} {b_} + (−{c_})', [eq(f'3 {hl("+ (−3)")}', LT, f'9 {hl("+ (−3)")}'), eq('0', LT, '6')], PA),
          kad(f'{J}{a_} − (−{c_}) {LT} {b_} − (−{c_})', [eq(f'3 {hl("− (−3)")}', LT, f'9 {hl("− (−3)")}'), eq('6', LT, '12')], PU)) + '</div>')

assert A * C < B2 * C and Fr(A, C) < Fr(B2, C) and A * -C > B2 * -C and Fr(A, -C) > Fr(B2, -C)
S(s, 'KONSEP', 'Darab atau bahagi kedua-dua belah',
  de(s, f'Apabila kedua-dua belah ketaksamaan <b>didarab</b> atau <b>dibahagi</b> dengan satu nombor <b>positif</b>, {c_}, simbol ketaksamaan <b>tidak berubah</b>. Contoh bagi 3 &lt; 9:')
  + '<div style="display:flex;flex-direction:column;gap:12px;margin-top:10px">'
  + kad(f'{J}{a_} × {c_} {LT} {b_} × {c_}', [eq(f'3 {hl("× 3")}', LT, f'9 {hl("× 3")}'), eq('9', LT, '27')], TR)
  + kad(f'{J}{fr(a_, c_)} {LT} {fr(b_, c_)}', [eq(fr(3, hl(3)), LT, fr(9, hl(3))), eq('1', LT, '3')], GR) + '</div>',
  stack(f'<div class="sl-def" style="--c:{AM}"><p>Apabila kedua-dua belah ketaksamaan <b>didarab</b> atau <b>dibahagi</b> dengan satu nombor <b>negatif</b>, −{c_}, simbol ketaksamaan <b>disongsangkan</b>. Contoh bagi 3 &lt; 9:</p></div>',
        kad(f'{J}{a_} × (−{c_}) {GT} {b_} × (−{c_})', [eq(f'3 {hl("× (−3)")}', GT, f'9 {hl("× (−3)")}'), eq('−9', GT, '−27')], AM),
        kad(f'{J}{fr(a_, "−" + c_)} {GT} {fr(b_, "−" + c_)}', [eq(fr(3, hl('−3')), GT, fr(9, hl('−3'))), eq('−1', GT, '−3')], PA)))

assert -3 > -9 and Fr(1, 3) > Fr(1, 9) and -9 < -3 and Fr(-1, 9) > Fr(-1, 3) and -3 < 9 and Fr(-1, 3) < Fr(1, 9)
S(s, 'KONSEP', 'Darab dengan −1 dan operasi salingan',
  de(s, 'Apabila kedua-dua belah ketaksamaan didarab dengan <b>−1</b>, simbol ketaksamaan <b>disongsangkan</b>.')
  + '<div style="margin:12px 0">' + kad(f'{J}−{a_} {GT} −{b_}', [eq('3', LT, '9'), eq(f'3 {hl("× (−1)")}', GT, f'9 {hl("× (−1)")}'), eq('−3', GT, '−9')], GR) + '</div>'
  + note(f'Pada garis nombor, −3 berada di sebelah kanan −9. Maka, −3 {GT} −9.'),
  stack(de(s, 'Apabila operasi <b>salingan</b> dilakukan pada kedua-dua belah ketaksamaan, simbol ketaksamaan <b>disongsangkan</b>.'),
        kad(f'{J}{fr(1, a_)} {GT} {fr(1, b_)}, dengan keadaan<br>{a_} {GT} 0 dan {b_} {GT} 0 atau {a_} {LT} 0 dan {b_} {LT} 0', [f'3 {LT} 9, maka {fr(1, 3)} {GT} {fr(1, 9)}', f'−9 {LT} −3, maka −{fr(1, 9)} {GT} −{fr(1, 3)}'], TR),
        note(f'{a_} dan {b_} mesti sama tanda. Jika tandanya berlainan, simbol tidak disongsangkan. Contoh: −3 {LT} 9 dan −{fr(1, 3)} {LT} {fr(1, 9)}.', 'Awas:')))

S(s, 'CONTOH 13', 'Membentuk ketaksamaan linear',
  p('Bentukkan satu ketaksamaan linear berdasarkan situasi yang berikut.')
  + p('(a) Kanak-kanak dengan tinggi di bawah 120 cm tidak dibenarkan menaiki kereta luncur di sebuah taman tema.')
  + p(f'(b) Seorang atlet perempuan dengan jisim badan {m_} kg ingin menyertai satu pertandingan silat. Syarat kelayakan jisim badan mestilah melebihi 65 kg.')
  + p(f'(c) Seutas tali dengan panjang {y_} m dipotong kepada 4 bahagian sama panjang supaya setiap bahagian sekurang-kurangnya 1.5 m.')
  + p(f'(d) Sebuah persatuan merancang untuk menghantar {x_} orang murid ke satu kem kepimpinan. Kos bagi setiap murid ialah RM80 dengan jumlah perbelanjaan tidak melebihi RM1 500.'),
  stack(work([('(a)', [f'Katakan {x_} cm ialah tinggi kanak-kanak yang tidak dibenarkan.', f'{x_} {LT} 120']), ('(b)', [f'{m_} {GT} 65']), ('(c)', [f'{fr(y_, 4)} {GE} 1.5']), ('(d)', [f'80{x_} {LE} 1 500'])], s, 1, 22),
        nota_rv(f'Dalam (a), kanak-kanak yang dibenarkan mempunyai tinggi {x_} {GE} 120.')))

J_, s_ = i('J'), i('s')
S(s, 'CONTOH 14', 'Menulis situasi berdasarkan ketaksamaan linear', '', '',
  '<div style="display:flex;flex-direction:column;gap:16px;width:100%">' + p('Tulis satu situasi berdasarkan ketaksamaan linear yang berikut.')
  + table(['Ketaksamaan linear', 'Situasi'], [
      [f'(a) &nbsp; {J_} {GE} 45, dengan keadaan {J_} ialah jisim badan, dalam kg, penderma yang dibenarkan untuk menderma darah.', '<span class="rv">Jisim badan penderma yang dibenarkan untuk menderma darah mestilah sekurang-kurangnya 45 kg.</span>'],
      [f'(b) &nbsp; {s_} {LT} 5, dengan keadaan {s_} ialah suhu, dalam °C, penyimpanan susu segar supaya tidak cepat rosak.', '<span class="rv">Suhu penyimpanan susu segar supaya tidak cepat rosak adalah kurang daripada 5°C.</span>']], c, 23, center=False)
  + note(f'"Sekurang-kurangnya" sepadan dengan simbol {GE}, manakala "kurang daripada" sepadan dengan simbol {LT}.', 'Tip:') + '</div>')

v = T(250, 120, '<i>x</i> + 5 &lt; 12', TX, 44) + GF.box(20, 200, 205, 74, 14) + T(122, 226, 'Satu pemboleh', AM, 19) + T(122, 250, 'ubah, <i>x</i>', AM, 19) + GF.box(275, 200, 205, 74, 14) + T(377, 226, 'Kuasa tertinggi', TR, 19) + T(377, 250, 'bagi <i>x</i> ialah 1', TR, 19)
v += GF.arrow((122, 200), (156, 148), AM, 3) + GF.arrow((340, 200), (178, 148), TR, 3) + GF.box(150, 14, 200, 46, 14) + T(250, 38, 'Simbol ketaksamaan', PK, 19) + GF.arrow((262, 60), (278, 92), PK, 3)
S(s, 'DEFINISI', 'Ketaksamaan linear dalam satu pemboleh ubah',
  de(s, f'<b>Ketaksamaan linear dalam satu pemboleh ubah</b> ialah perkaitan antara dua ungkapan menggunakan simbol ketaksamaan ({LT}, {GT}, {LE}, {GE}) dalam satu pemboleh ubah dan kuasa tertinggi pemboleh ubah itu ialah satu.')
  + table(['', 'Persamaan linear', 'Ketaksamaan linear'], [['Simbol', '=', f'{LT}, {GT}, {LE}, {GE}'], ['Pemboleh ubah', 'satu', 'satu'], ['Kuasa tertinggi', 'satu', 'satu'], ['Penyelesaian', 'satu nilai', 'dalam bentuk julat']], c, 20),
  stack(svgh(v, 'Ciri ketaksamaan linear x tambah 5 kurang daripada 12', 290), p(f'Contoh lain: {y_} − 4 {GT} 9 + 3{y_} dan {fr(f"3{y_} − 1", 4)} {LE} 5'), note('Penyelesaian ketaksamaan linear perlu mengambil kira simbol ketaksamaan linear.')))

beza(lambda x: x - 4 > 7, (12, Fr(111, 10)), (11, 10)); beza(lambda x: 3 + 4 * x >= 15, (3, 4), (2, Fr(29, 10)))
beza(lambda x: 2 - x / 3 <= 7, (-15, 0), (-16, Fr(-151, 10))); beza(lambda x: x + 11 < 3 * (1 + x), (5, Fr(41, 10)), (4, 0))
S(s, 'CONTOH 15', 'Menyelesaikan ketaksamaan linear', '', '',
  p(f'Selesaikan setiap ketaksamaan yang berikut. &nbsp; (a) {x_} − 4 {GT} 7 &nbsp;&nbsp; (b) 3 + 4{p_} {GE} 15 &nbsp;&nbsp; (c) 2 − {fr(y_, 3)} {LE} 7 &nbsp;&nbsp; (d) {q_} + 11 {LT} 3(1 + {q_})')
  + work([('(a)', [eq(f'{x_} − 4', GT, '7'), eq(f'{x_} − 4 {hl("+ 4")}', GT, f'7 {hl("+ 4")}'), eq(x_, GT, '11')]),
          ('(b)', [eq(f'3 + 4{p_}', GE, '15'), eq(f'3 + 4{p_} {hl("− 3")}', GE, f'15 {hl("− 3")}'), eq(f'4{p_}', GE, '12'), eq(fr(f'4{p_}', hl(4)), GE, fr(12, hl(4))), eq(p_, GE, '3')]),
          ('(c)', [eq(f'2 − {fr(y_, 3)}', LE, '7'), eq(f'2 − {fr(y_, 3)} {hl("− 2")}', LE, f'7 {hl("− 2")}'), eq(f'−{fr(y_, 3)}', LE, '5'), eq(f'−{fr(y_, 3)} {hl("× (−3)")}', f'<b style="color:{PK}">{GE}</b>', f'5 {hl("× (−3)")}', 'Songsangkan simbol ketaksamaan apabila didarab dengan nombor negatif.'), eq(y_, GE, '−15')]),
          ('(d)', [eq(f'{q_} + 11', LT, f'3(1 + {q_})'), eq(f'{q_} + 11', LT, f'3 + 3{q_}'), eq(f'{q_} + 11 {hl("− 11")}', LT, f'3 + 3{q_} {hl("− 11")}'), eq(q_, LT, f'−8 + 3{q_}'), eq(f'{q_} {hl("− 3" + q_)}', LT, f'−8 + 3{q_} {hl("− 3" + q_)}'), eq(f'−2{q_}', LT, '−8'), eq(fr(f'−2{q_}', hl('−2')), f'<b style="color:{PK}">{GT}</b>', fr('−8', hl('−2')), 'Songsangkan simbol ketaksamaan apabila dibahagi dengan nombor negatif.'), eq(q_, GT, '4')])], s, 4, 18))

un = lambda n: Fr(5, 2) * n - (Fr(7, 10) * n + 18)
assert un(110) == 180 and un(109) == Fr('178.2') and Fr(198) / Fr('1.8') == 110
S(s, 'CONTOH 16', 'Masalah keuntungan minimum',
  p('Priya ingin menjual gelang manik pada Hari Keusahawanan di sekolahnya. Dia telah membeli sebuah buku panduan berharga RM18.')
  + bul(s, ['Kos bahan bagi seutas gelang ialah 70 sen.', 'Harga jual seutas gelang ialah RM2.50.'])
  + p('Berapakah utas gelang minimum yang perlu dijual oleh Priya supaya dia memperoleh keuntungan tidak kurang daripada RM180?')
  + work([('Memahami masalah', ['Harga buku panduan = RM18', 'Seutas gelang: kos bahan = RM0.70, harga jual = RM2.50', 'Cari bilangan gelang minimum supaya keuntungan tidak kurang daripada RM180.'])], s, 1, 17),
  work([('Merancang strategi', ['Keuntungan ialah hasil jualan tolak perbelanjaan.', f'Katakan bilangan gelang yang dijual = {x_}', f'Hasil jualan = harga jual seutas gelang × bilangan gelang dijual<br>= 2.5{x_}', f'Perbelanjaan = (kos seutas gelang × bilangan gelang dijual) + harga buku panduan<br>= 0.7{x_} + 18', f'Keuntungan yang diingini {GE} 180', f'Bentukkan ketaksamaan linear:<br><b style="color:{AM}">2.5{x_} − (0.7{x_} + 18) {GE} 180</b>'])], s, 1, 20))
S(s, 'CONTOH 16', 'Masalah keuntungan minimum (sambungan)',
  work([('Melaksanakan strategi', [eq(f'2.5{x_} − (0.7{x_} + 18)', GE, '180'), eq(f'2.5{x_} − 0.7{x_} − 18', GE, '180'), eq(f'1.8{x_} − 18', GE, '180'), eq(f'1.8{x_} − 18 {hl("+ 18")}', GE, f'180 {hl("+ 18")}'), eq(f'1.8{x_}', GE, '198'), eq(fr(f'1.8{x_}', hl('1.8')), GE, fr(198, hl('1.8'))), eq(x_, GE, '110')])], s, 1, 21),
  work([('Menyemak jawapan', [f'Apabila {x_} = 110,', f'1.8{x_} − 18 = 1.8(110) − 18 = RM180', f'Apabila {x_} = 109,', f'1.8{x_} − 18 = 1.8(109) − 18 = RM178.20, kurang daripada RM180', 'Maka, minimum 110 utas gelang perlu dijual adalah betul.']), ('Jawapan akhir', ['Bilangan gelang minimum yang perlu dijual ialah 110 utas.'])], s, 1, 20))


def pita(X, a, b, y, h, xx=None):
    x0, x1 = X(a), (X(b) if b is not None else xx)
    return f'<rect x="{x0:.1f}" y="{y - h}" width="{x1 - x0:.1f}" height="{h}" fill="{PK}" fill-opacity=".22"/>'


def kosong(y, x0, x1, nilai, xs):
    """garis nombor ringkas dengan nilai sempadan sahaja"""
    return GF.arrow(((x0 + x1) / 2, y), (x1, y), MU3, 2.5) + GF.arrow(((x0 + x1) / 2, y), (x0, y), MU3, 2.5) + ''.join(L((xx, y - 7), (xx, y + 7), MU3, 2.5) + T(xx, y + 24, mn(n), TX, 18) for n, xx in zip(nilai, xs))


Xk = lambda n: {18: 150, 27: 350}[n]
v = kosong(100, 20, 480, (18,), (150,)) + sinar(100, Xk, 18, 1, False, TR, f'{x_} &gt; 18') + kosong(225, 20, 480, (27,), (350,)) + sinar(225, Xk, 27, -1, False, AM, f'{x_} &lt; 27')
v += rvs(pita(Xk, 18, 27, 380, 70) + kosong(380, 20, 480, (18, 27), (150, 350)) + sinar(380, Xk, 18, 1, False, TR, '', 28) + sinar(380, Xk, 27, -1, False, AM, '', 58) + T(250, 292, f'18 &lt; {x_} &lt; 27', PK, 22))
S(s, 'KONSEP', 'Ketaksamaan linear serentak dalam satu pemboleh ubah',
  p('Suhu di dalam sebuah rumah hijau dikekalkan antara 18°C dengan 27°C untuk anak pokok.')
  + p(f'Jika {x_}°C mewakili suhu di dalam rumah hijau itu, julat suhu tersebut boleh ditulis sebagai {x_} {GT} 18 dan {x_} {LT} 27.')
  + p(f'Dua ketaksamaan ini ialah <b>ketaksamaan linear serentak</b> dan boleh digabungkan sebagai 18 {LT} {x_} {LT} 27.')
  + de(s, 'Penyelesaian ketaksamaan linear serentak ialah nilai-nilai sepunya yang memuaskan kedua-dua ketaksamaan tersebut.'),
  stack(svgh(v, 'Garis nombor x lebih besar daripada 18, x kurang daripada 27 dan gabungannya', 420), note('Julat ialah lingkungan antara dua had yang dinyatakan dengan angka.', 'Info:')))

beza(lambda x: 4 * x - 5 > 7 and 3 * x + 2 > 20, (7, Fr(61, 10)), (6, 4, 0))
Xk = lambda n: {3: 170, 6: 290}[n]
v = rvs(kosong(190, 20, 480, (3, 6), (170, 290)) + sinar(190, Xk, 3, 1, False, TR, f'{x_} &gt; 3', 90, lx=230)) + rvs(sinar(190, Xk, 6, 1, False, AM, f'{x_} &gt; 6', 38)) + rvs(pita(Xk, 6, None, 190, 90, 470) + T(380, 238, 'nilai-nilai sepunya', PK, 17))
S(s, 'CONTOH 17', 'Menyelesaikan ketaksamaan linear serentak',
  p(f'Selesaikan ketaksamaan linear serentak yang berikut.<br>(a) 4{x_} − 5 {GT} 7 dan 3{x_} + 2 {GT} 20')
  + work([('', [eq(f'4{x_} − 5', GT, '7'), eq(f'4{x_}', GT, '12'), eq(x_, GT, '3')]), ('', [eq(f'3{x_} + 2', GT, '20'), eq(f'3{x_}', GT, '18'), eq(x_, GT, '6')])], s, 2, 22)
  + ans(f'{x_} {GT} 6'),
  stack(svgh(v, 'Garis nombor x lebih besar daripada 3 dan x lebih besar daripada 6; kawasan sepunya bermula dari 6', 270), nota_rv(f'Semak nilai: 5 memuaskan {x_} {GT} 3 tetapi tidak memuaskan {x_} {GT} 6. Maka, 5 bukan penyelesaian.')))
URUT['5.2/20'] = 'b:6,f:3,b:1,f'

beza(lambda x: 6 * x - 7 <= 4 * x + 9 and 2 - 5 * x < 11 - 2 * x, (8, 0, Fr(-29, 10)), (-3, 9, -4, Fr(81, 10)))
Xk = lambda n: {-3: 140, 8: 360}[n]
v = rvs(kosong(190, 20, 480, (-3, 8), (140, 360)) + sinar(190, Xk, 8, -1, True, AM, f'{x_} ≤ 8', 38, lx=250)) + rvs(sinar(190, Xk, -3, 1, False, TR, f'{x_} &gt; −3', 90, lx=250)) + rvs(pita(Xk, -3, 8, 190, 90) + T(250, 238, 'nilai-nilai sepunya', PK, 17))
S(s, 'CONTOH 17', 'Menyelesaikan ketaksamaan linear serentak (sambungan)',
  p(f'(b) 6{x_} − 7 {LE} 4{x_} + 9 dan 2 − 5{x_} {LT} 11 − 2{x_}')
  + work([('', [eq(f'6{x_} − 7', LE, f'4{x_} + 9'), eq(f'6{x_}', LE, f'4{x_} + 16'), eq(f'2{x_}', LE, '16'), eq(x_, LE, '8')]), ('', [eq(f'2 − 5{x_}', LT, f'11 − 2{x_}'), eq(f'−5{x_}', LT, f'9 − 2{x_}'), eq(f'−3{x_}', LT, '9'), eq(x_, f'<b style="color:{PK}">{GT}</b>', '−3')])], s, 2, 22)
  + ans(f'−3 {LT} {x_} {LE} 8'),
  stack(svgh(v, 'Garis nombor x kurang daripada atau sama dengan 8 dan x lebih besar daripada negatif 3; kawasan sepunya antara negatif 3 dengan 8', 270), nota_rv(f'−3 tidak termasuk (bulatan kosong), manakala 8 termasuk (bulatan berisi). Jika {x_} ialah integer, nilai {x_} ialah −2, −1, 0, 1, …, 8.')))
URUT['5.2/21'] = 'b:8,f:3,b:1,f'

sah = [n for n in range(200) if 6 * n <= 480 and 10 * n - 6 * n - 60 >= 200]
assert (sah[0], sah[-1]) == (65, 80)
Xk = lambda n: {65: 160, 80: 340}[n]
v = rvs(kosong(130, 20, 480, (65, 80), (160, 340)) + sinar(130, Xk, 80, -1, True, AM, f'{x_} ≤ 80', 34, lx=80) + sinar(130, Xk, 65, 1, True, TR, f'{x_} ≥ 65', 74, lx=420)) + rvs(pita(Xk, 65, 80, 130, 74) + T(250, 30, f'65 ≤ {x_} ≤ 80', PK, 20))
S(s, 'SITUASI HARIAN', 'Ketaksamaan serentak dalam perniagaan',
  p('Puan Lim menjual kek pisang di sebuah gerai. Kos bahan bagi sekotak kek ialah RM6 dan harga jualnya ialah RM10. Sewa gerai ialah RM60. Kos bahan tidak melebihi RM480 dan dia ingin memperoleh keuntungan sekurang-kurangnya RM200.')
  + p('Cari julat bilangan kotak kek yang perlu dibuat dan dijual.')
  + work([('Memahami masalah', [f'Katakan bilangan kotak kek = {x_}', f'Kos bahan {LE} 480 dan keuntungan {GE} 200']), ('Merancang strategi', [f'Kos bahan = 6{x_}; keuntungan = 10{x_} − 6{x_} − 60 = 4{x_} − 60', 'Selesaikan kedua-dua ketaksamaan dan cari nilai-nilai sepunya.'])], s, 1, 17),
  stack(work([('Melaksanakan strategi', [eq(f'6{x_}', LE, '480'), eq(x_, LE, '80')]), ('&nbsp;', [eq(f'4{x_} − 60', GE, '200'), eq(f'4{x_}', GE, '260'), eq(x_, GE, '65')])], s, 2, 18),
        f'<svg viewBox="0 0 500 165" style="width:100%" role="img" aria-label="Garis nombor 65 hingga 80">{v}</svg>',
        work([('Menyemak jawapan', ['65 kotak: keuntungan = 4(65) − 60 = RM200', '80 kotak: kos bahan = 6(80) = RM480']), ('Jawapan akhir', [f'Julat bilangan kotak kek ialah 65 {LE} {x_} {LE} 80.'])], s, 1, 18)))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'persamaanlinear', 'slides.js')
HEAD = '/* Nota Bab 5 ikut buku teks Matematik T1 KP2027. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
