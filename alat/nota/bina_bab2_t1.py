"""Bab 2 T1 (KP2027) Faktor dan Gandaan: nota ikut buku teks (ayat dan susunan contoh ikut buku; nombor, nama dan konteks ditukar)."""
import os, sys, math
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
from graf import TR, PA, PU, AM, PK, GR, RD, MU, MU3, TX, NAV, mn

SUBS = [{"no": "2.1", "name": "Faktor, Faktor Perdana, Faktor Sepunya dan FSTB", "col": "#34D399"},
        {"no": "2.2", "name": "Gandaan, Gandaan Sepunya dan GSTK", "col": "#A78BFA"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())
exec(open(os.path.join(HERE, 't1umum.py')).read())


# ---------- semakan ----------
def faktor(n):
    return [k for k in range(1, n + 1) if n % k == 0]


def perdana(n):
    return len(faktor(n)) == 2


def gstk(*a):
    return math.lcm(*a)


def fstb(*a):
    return math.gcd(*a)


# ---------- pembantu rajah bab ini ----------
def rg(x, col=PK):
    """nombor dibulatkan dalam teks HTML"""
    return f'<span style="display:inline-block;min-width:1.55em;box-sizing:border-box;padding:0 5px;text-align:center;border:2px solid {col};border-radius:999px;line-height:1.35">{x}</span>'


def senarai(xs, bulatkan=(), ekor='', col=PK):
    return ', '.join(rg(x, col) if x in bulatkan else str(x) for x in xs) + ekor


def ayat(xs):
    xs = [str(x) for x in xs]
    return ', '.join(xs[:-1]) + ' dan ' + xs[-1]


def pelangi(n, y, dy=44, prime=False):
    """pasangan faktor bagi n disambung dengan garis bersarang; setiap pasangan muncul satu demi satu"""
    F = faktor(n); m_ = len(F); assert m_ % 2 == 0
    X = lambda k: 40 + k * 270 / (m_ - 1)
    cs = [GR, TR, PA, PU, AM]
    s = ''
    for k in range(m_ // 2):
        a, b = F[k], F[m_ - 1 - k]; assert a * b == n
        t = y - 34 - (m_ // 2 - 1 - k) * dy
        s += rvs(f'<path d="M{X(k):.1f} {y - 18} V{t} H{X(m_ - 1 - k):.1f} V{y - 18}" fill="none" stroke="{cs[k]}" stroke-width="3" stroke-linejoin="round"/>'
                 + T(X(k), y, a, TX, 20) + T(X(m_ - 1 - k), y, b, TX, 20) + L((X(m_ - 1 - k) + 8, t), (342, t), cs[k], 1.5, '4 5')
                 + f'<rect x="346" y="{t - 17}" width="142" height="34" rx="9" fill="{cs[k]}" fill-opacity=".14" stroke="{cs[k]}" stroke-width="2"/>' + T(417, t, f'{n} = {a} × {b}', TX, 17))
    if prime:
        s += rvs(''.join(f'<circle cx="{X(k):.1f}" cy="{y}" r="17" fill="none" stroke="{PK}" stroke-width="3"/>' for k, a in enumerate(F) if perdana(a)))
    return s


def tangga(x, y, nums, divs, mode, cw=58, rh=40, fs=20, box=True, rv=True):
    """pembahagian berulang. mode 'pf' / 'fstb' / 'gstk'. Pulang (svg, y bawah, hasil darab pembahagi)"""
    cur = list(nums); rows = [cur]
    for d in divs:
        assert perdana(d) and any(v % d == 0 for v in cur)
        if mode != 'gstk':
            assert all(v % d == 0 for v in cur)
        cur = [v // d if v % d == 0 else v for v in cur]; rows.append(cur)
    if mode == 'fstb':
        assert fstb(*cur) == 1 and math.prod(divs) == fstb(*nums)
    else:
        assert all(v == 1 for v in cur) and math.prod(divs) == gstk(*nums)
    W = cw * len(nums)
    wrap = rvs if rv else (lambda q: q)
    s = ''
    Yr = lambda k: y + k * rh
    baris = lambda k: ''.join(T(x + 34 + cw * (j + .5), Yr(k), f'{v}{"," if j < len(nums) - 1 else ""}', TX if k < len(divs) else AM, fs) for j, v in enumerate(rows[k]))
    s += baris(0)
    for k, d in enumerate(divs):
        s += wrap(T(x, Yr(k), d, PK, fs) + L((x + 26, Yr(k) - rh / 2 + 2), (x + 26, Yr(k) + rh / 2), MU3, 2.5) + L((x + 26, Yr(k) + rh / 2), (x + 34 + W, Yr(k) + rh / 2), MU3, 2.5) + baris(k + 1))
    if box:
        s += wrap(f'<rect x="{x - 17}" y="{y - rh / 2 + (3 if rh > 30 else -2)}" width="34" height="{rh * len(divs) - (6 if rh > 30 else -2)}" rx="8" fill="none" stroke="{PK}" stroke-width="2" stroke-dasharray="6 5"/>')
    return s, Yr(len(divs)), math.prod(divs)


def lajur(y, baris, kol, sepunya, mode, x0=96, dx=62, rh=46, fs=21, hasil=True):
    """pemfaktoran perdana disusun dalam lajur. baris = [(n, [ada/tiada])], kol = faktor perdana setiap lajur"""
    X = lambda j: x0 + 44 + j * dx
    Yr = lambda k: y + k * rh
    s = ''
    for k, (n, ada) in enumerate(baris):
        assert n is None or math.prod(q for q, a in zip(kol, ada) if a) == n
        t = T(x0, Yr(k), f'{n} =' if n else '<i>n</i> =', TX, fs, 'end'); first = True
        for j, a in enumerate(ada):
            if a:
                t += ('' if first else T(X(j) - dx / 2, Yr(k), '×', MU, fs - 2)) + T(X(j), Yr(k), kol[j], PK if j in sepunya else TX, fs); first = False
        s += rvs(t)
    b = ''
    for j in sepunya:
        r = [k for k, (n, ada) in enumerate(baris) if ada[j]]
        assert len(r) >= 2 and r == list(range(r[0], r[-1] + 1))
        if mode == 'fstb':
            assert len(r) == len(baris)
        b += f'<rect x="{X(j) - 17}" y="{Yr(r[0]) - 20}" width="34" height="{(len(r) - 1) * rh + 40}" rx="8" fill="none" stroke="{PK}" stroke-width="2" stroke-dasharray="6 5"/>'
    xs = [X(j) for j in sepunya]
    b += T((xs[0] + xs[-1]) / 2, y - 62, 'Faktor perdana sepunya', PK, 17) + L((xs[0], y - 42), (xs[-1], y - 42), PK, 2) + ''.join(GF.arrow((q, y - 42), (q, Yr(next(k for k, (n, ada) in enumerate(baris) if ada[j])) - 23), PK, 2) for q, j in zip(xs, sepunya))
    s += rvs(b)
    yb = Yr(len(baris)) + 22
    if hasil:
        pilih = sepunya if mode == 'fstb' else range(len(kol))
        t = ''
        for q, j in enumerate(pilih):
            last = max(k for k, (n, ada) in enumerate(baris) if ada[j])
            t += GF.arrow((X(j), Yr(last) + 24), (X(j), yb - 22), AM, 2) + ('' if q == 0 else T((X(j) + X(list(pilih)[q - 1])) / 2, yb, '×', MU, fs - 2)) + T(X(j), yb, kol[j], AM, fs)
        pr = math.prod(kol[j] for j in pilih); ns = [n for n, _ in baris]
        assert pr == (fstb(*ns) if mode == 'fstb' else gstk(*ns))
        s += rvs(t)
    return s, yb


def pokok(nod, tepi, fs=20):
    """pokok faktor. nod = {id: (x, y, n)}; tepi = {id: (kiri, kanan)}"""
    s = ''
    x, y, n = nod[next(iter(nod))]
    s += T(x, y, n, TX, fs + 3)
    for a, (b, c_) in tepi.items():
        assert nod[b][2] * nod[c_][2] == nod[a][2]
        t = ''
        for q in (b, c_):
            t += L((nod[a][0], nod[a][1] + 14), (nod[q][0], nod[q][1] - 19), PA, 2.5)
            pr = perdana(nod[q][2])
            t += (f'<circle cx="{nod[q][0]}" cy="{nod[q][1]}" r="19" fill="{TR}" fill-opacity=".2" stroke="{TR}" stroke-width="2.5"/>' if pr else '') + T(nod[q][0], nod[q][1], nod[q][2], TR if pr else TX, fs)
        s += rvs(t)
    return s


def nr(x, y, w, lines, col=PK, fs=15):
    """kotak catatan dalam rajah"""
    h = 16 + len(lines) * (fs + 6)
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="{col}" fill-opacity=".12" stroke="{col}" stroke-width="1.8"/>' + ''.join(T(x + 12, y + 8 + (k + .5) * (fs + 6), q, TX, fs, 'start', 600, False) for k, q in enumerate(lines))


URUT = {}
# =====================================================================
# 2.1 FAKTOR, FAKTOR PERDANA, FAKTOR SEPUNYA DAN FSTB
# =====================================================================
s = '2.1'
c = COL[s]


def blok(x, y, r, k, col, u=30):
    return ''.join(f'<rect x="{x + j * u}" y="{y + q * u}" width="{u - 2}" height="{u - 2}" rx="5" fill="{col}" fill-opacity=".85"/><circle cx="{x + j * u + u / 2 - 1}" cy="{y + q * u + u / 2 - 1}" r="7" fill="{NAV}" fill-opacity=".28"/>' for q in range(r) for j in range(k))


assert faktor(10) == [1, 2, 5, 10]
v = ''
for y, bh, r, k, t, col in ((74, 1, 1, 10, '1 bahagian, 10 petak kecil', GR), (168, 2, 1, 5, '2 bahagian, 5 petak kecil setiap satu', TR), (262, 5, 1, 2, '5 bahagian, 2 petak kecil setiap satu', PA), (356, 10, 1, 1, '10 bahagian, 1 petak kecil setiap satu', PU)):
    assert bh * r * k == 10
    w = bh * k * 30 + (bh - 1) * 12
    v += T(250, y - 24, t, MU3, 17) + ''.join(blok(250 - w / 2 + g * (k * 30 + 12), y, r, k, col) for g in range(bh))
v += T(250, 430, '10 = 1 × 10 = 2 × 5', AM, 20)
S(s, 'DEFINISI', 'Faktor',
  de(s, '<b>Faktor</b> bagi satu nombor ialah nombor bulat yang boleh membahagi nombor itu dengan tepat tanpa sebarang baki.')
  + p('Sebuah blok mainan mempunyai 10 petak kecil. Blok mainan itu boleh dikongsi secara adil kepada 1, 2, 5 atau 10 bahagian.')
  + bul(s, ['10 boleh dibahagi tepat dengan 1, 2, 5 dan 10. Nombor-nombor ini disebut sebagai faktor bagi 10.', '3 bukan faktor bagi 10 kerana 10 ÷ 3 mempunyai baki 1.', 'Setiap nombor yang lebih besar daripada 1 mempunyai sekurang-kurangnya dua faktor kerana nombor itu boleh dibahagi tepat dengan dirinya sendiri dan 1.'])
  + note('Nombor 1 hanya ada satu faktor, iaitu 1.'),
  svgh(v, 'Blok 10 petak kecil dikongsi kepada 1, 2, 5 dan 10 bahagian yang sama', 460))

assert faktor(28) == [1, 2, 4, 7, 14, 28]
S(s, 'CONTOH 1', 'Menyenaraikan faktor',
  p('Senaraikan semua faktor bagi 28.')
  + pen(s, ['Tulis 28 sebagai hasil darab dua nombor bulat, bermula dengan 1.', 'Teruskan sehingga semua pasangan faktor ditemui.', f'Faktor bagi 28 ialah {ayat(faktor(28))}.'])
  + note('Uji pembahagi mengikut tertib: 1, 2, 3, 4, … supaya tiada faktor yang tertinggal. 28 ÷ 3, 28 ÷ 5 dan 28 ÷ 6 mempunyai baki, maka 3, 5 dan 6 bukan faktor bagi 28.', 'Tip:'),
  svgh(pelangi(28, 220, 56), 'Pasangan faktor bagi 28: 1 dengan 28, 2 dengan 14, 4 dengan 7', 260))
URUT['2.1/2'] = 'b:1,f,b'

assert [k for k in faktor(42) if perdana(k)] == [2, 3, 7]
pr50 = [k for k in range(2, 50) if perdana(k)]
S(s, 'CONTOH 2', 'Faktor perdana',
  de(s, '<b>Faktor perdana</b> ialah faktor yang merupakan nombor perdana.')
  + p('<b>CONTOH 2</b> Senaraikan semua faktor perdana bagi 42.')
  + pen(s, [f'Faktor bagi 42 ialah {ayat(faktor(42))}.', 'Maka, faktor perdana bagi 42 ialah 2, 3 dan 7.']),
  stack(svgh(pelangi(42, 236, 50, True), 'Pasangan faktor bagi 42 dengan faktor perdana 2, 3 dan 7 dibulatkan', 270),
        note(f'Nombor perdana hanya mempunyai dua faktor, iaitu 1 dan nombor itu sendiri. Nombor perdana yang kurang daripada 50: {", ".join(map(str, pr50))}. Nombor 1 bukan nombor perdana.', 'Ingat semula:')))
URUT['2.1/3'] = 'f:4,b:1,f,b'

t, yb, pr = tangga(70, 60, [108], [2, 2, 3, 3, 3], 'pf', 70, 46, 22)
assert pr == 108
v = t + rvs(GF.arrow((70, yb - 22), (70, yb + 32), PK, 2.5) + T(40, yb + 56, '108 = 2 × 2 × 3 × 3 × 3', AM, 22, 'start')) + nr(225, 40, 262, ['Mulakan pembahagian dengan', 'nombor perdana terkecil.'])
v += nr(225, 146, 262, ['27 tidak boleh dibahagi tepat', 'dengan 2. Cuba nombor perdana', 'seterusnya, iaitu 3.']) + nr(225, yb - 26, 262, ['Lakukan pembahagian berulang', 'sehingga hasil bahaginya ialah 1.'])
S(s, 'CONTOH 3', 'Pemfaktoran perdana: pembahagian berulang',
  de(s, '<b>Pemfaktoran perdana</b> ialah proses mengungkapkan sesuatu nombor sebagai hasil darab faktor-faktor perdananya.')
  + p('Contohnya, pemfaktoran perdana bagi 18 ialah 2 × 3 × 3.')
  + p('<b>CONTOH 3</b> Ungkapkan 108 dalam bentuk pemfaktoran perdana.')
  + steps(s, ['Bahagi 108 dengan 2, kemudian ulang dengan hasil bahaginya sehingga mendapat 1.', 'Susun pembahagi ikut tertib menaik.<br>108 = 2 × 2 × 3 × 3 × 3']),
  svgh(v, 'Pembahagian berulang bagi 108 dengan pembahagi 2, 2, 3, 3, 3', yb + 86))
URUT['2.1/4'] = 'b:1,f,b'

v = pokok({'a': (130, 40, 108), 'b': (70, 120, 9), 'c': (190, 120, 12), 'd': (36, 205, 3), 'e': (100, 205, 3), 'f': (158, 205, 3), 'g': (222, 205, 4), 'h': (190, 290, 2), 'i': (254, 290, 2)}, {'a': ('b', 'c'), 'b': ('d', 'e'), 'c': ('f', 'g'), 'g': ('h', 'i')})
v2 = pokok({'a': (350, 40, 108), 'b': (310, 120, 2), 'c': (390, 120, 54), 'd': (350, 205, 2), 'e': (412, 205, 27), 'f': (372, 290, 3), 'g': (446, 290, 9), 'h': (412, 375, 3), 'i': (468, 375, 3)}, {'a': ('b', 'c'), 'c': ('d', 'e'), 'e': ('f', 'g'), 'g': ('h', 'i')})
v += rvs(L((286, 24), (286, 390), GF.BD, 2, '5 6')) + v2 + rvs(T(250, 432, '108 = 2 × 2 × 3 × 3 × 3', AM, 21))
assert 2 * 5 * 10 == 100 == 2 * 2 * 5 * 5
S(s, 'CONTOH 3', 'Pemfaktoran perdana: pokok faktor',
  p('Ungkapkan 108 dalam bentuk pemfaktoran perdana.')
  + steps(s, ['Tulis 108 sebagai hasil darab dua faktor secara berturutan sehingga semua faktor di hujung cabang ialah faktor perdana.', '108 = 2 × 2 × 3 × 3 × 3'])
  + note('Sekiranya pokok faktor dimulakan dengan pasangan faktor yang berbeza, contohnya 2 × 54, jawapan akhirnya masih sama.')
  + note('100 = 2 × 5 × 10 bukan pemfaktoran perdana kerana 10 bukan nombor perdana. Pokok faktornya belum lengkap. Pemfaktoran perdana bagi 100 ialah 2 × 2 × 5 × 5.', 'Awas:'),
  svgh(v, 'Dua pokok faktor bagi 108, bermula dengan 9 kali 12 dan 2 kali 54, memberi jawapan yang sama', 460))
URUT['2.1/5'] = 'b:1,f,b'

fs1 = [k for k in faktor(24) if k in faktor(40)]; fs2 = [k for k in faktor(18) if k in faktor(27) and k in faktor(45)]
assert fs1 == [1, 2, 4, 8] and fs2 == [1, 3, 9] and [k for k in faktor(12) if k in faktor(20)] == [1, 2, 4]
S(s, 'CONTOH 4', 'Faktor sepunya dan FSTB: kaedah penyenaraian',
  de(s, '<b>Faktor sepunya</b> ialah nombor yang merupakan faktor bagi dua atau lebih nombor. <b>Faktor sepunya terbesar (FSTB)</b> ialah faktor sepunya yang paling besar.')
  + p('Contohnya, faktor sepunya bagi 12 dan 20 ialah 1, 2 dan 4.')
  + p('<b>CONTOH 4</b> Cari faktor sepunya dan faktor sepunya terbesar (FSTB) bagi setiap set nombor yang berikut.<br>(a) 24 dan 40 &nbsp;&nbsp; (b) 18, 27 dan 45')
  + note('Bagi nombor yang mempunyai banyak faktor, kaedah pembahagian berulang atau pemfaktoran perdana lebih sesuai.', 'Tip:'),
  work([('(a)', [f'Faktor bagi 24 ialah {senarai(faktor(24), fs1)}.', f'Faktor bagi 40 ialah {senarai(faktor(40), fs1)}.', f'Faktor sepunya bagi 24 dan 40 ialah 1, 2, 4 dan {rg(8, AM)}.', 'Maka, FSTB bagi 24 dan 40 ialah 8.']),
        ('(b)', [f'Faktor bagi 18 ialah {senarai(faktor(18), fs2)}.', f'Faktor bagi 27 ialah {senarai(faktor(27), fs2)}.', f'Faktor bagi 45 ialah {senarai(faktor(45), fs2)}.', f'Faktor sepunya bagi 18, 27 dan 45 ialah 1, 3 dan {rg(9, AM)}.', 'Maka, FSTB bagi 18, 27 dan 45 ialah 9.'])], s, 1, 19))

t, yb, pr = tangga(60, 34, [36, 90], [2, 3, 3], 'fstb', 60, 40, 21)
assert pr == 18
sva = f'<svg class="sl-svg" viewBox="0 0 620 {yb + 26}" style="width:100%;min-height:0" role="img" aria-label="Pembahagian berulang bagi 36 dan 90">' + t + rvs(nr(270, 30, 340, ['Berhenti membahagi apabila tidak ada lagi', 'faktor sepunya kecuali 1.', '2 dan 5 merupakan hasil bahagi.'])) + '</svg>'
t, yb = lajur(94, [(36, [1, 1, 1, 1, 0, 0]), (60, [1, 1, 1, 0, 1, 0]), (84, [1, 1, 1, 0, 0, 1])], [2, 2, 3, 3, 5, 7], [0, 1, 2], 'fstb')
S(s, 'CONTOH 5', 'FSTB: dua kaedah lain',
  p('Cari faktor sepunya terbesar bagi (a) 36 dan 90, &nbsp; (b) 36, 60 dan 84.')
  + p(f'<b style="color:{c}">(a) Pembahagian berulang</b>') + sva
  + work([('', ['FSTB bagi 36 dan 90 = 2 × 3 × 3 &nbsp; <small>Darab semua pembahagi.</small>', '= 18'])], s, 1, 19),
  stack(p(f'<b style="color:{c}">(b) Pemfaktoran perdana</b>'), svgh(t, 'Pemfaktoran perdana 36, 60 dan 84 disusun dalam lajur; faktor perdana sepunya 2, 2, 3', yb + 24),
        work([('', ['FSTB bagi 36, 60 dan 84 = 2 × 2 × 3 ', '= 12 &nbsp; <small>Darab faktor perdana sepunya.</small>'])], s, 1, 19)))

assert fstb(4, 9) == 1 and fstb(14, 25) == 1 and fstb(10, 15) == 5
v = ''
for x0, n in ((130, 4), (370, 9)):
    F = faktor(n)
    v += T(x0, 34, n, TX, 24)
    for k, a in enumerate(F):
        x = x0 + (k - 1) * 66
        v += GF.arrow((x0 + (k - 1) * 8, 52), (x0 + (x - x0) * .86, 96), MU3, 2) + f'<circle cx="{x}" cy="122" r="22" fill="{GR if a == 1 else PA}" fill-opacity="{.3 if a == 1 else .08}" stroke="{GR if a == 1 else PA}" stroke-width="2.5"/>' + T(x, 122, a, TX, 20)
v += T(250, 176, 'Faktor sepunya = 1. Maka, 4 dan 9 ialah nombor koperdana.', AM, 16)
S(s, 'CONTOH 6', 'Nombor koperdana',
  de(s, '<b>Koperdana</b> ialah dua nombor bulat yang hanya mempunyai satu faktor sepunya, iaitu 1.')
  + p('<b>CONTOH 6</b> Tentukan sama ada setiap set nombor berikut ialah nombor koperdana atau bukan.<br>(a) 14 dan 25 &nbsp;&nbsp; (b) 10 dan 15')
  + work([('(a)', [f'Faktor bagi 14: {senarai(faktor(14), [1])}', f'Faktor bagi 25: {senarai(faktor(25), [1])}', 'Faktor sepunya 14 dan 25 ialah 1.', 'Maka, 14 dan 25 ialah <b>nombor koperdana</b>.']),
          ('(b)', [f'Faktor bagi 10: {senarai(faktor(10), [1, 5])}', f'Faktor bagi 15: {senarai(faktor(15), [1, 5])}', 'Faktor sepunya 10 dan 15 ialah 1 dan 5.', 'Maka, 10 dan 15 <b>bukan nombor koperdana</b>.'])], s, 2, 19),
  stack(svgh(v, 'Faktor bagi 4 ialah 1, 2, 4 dan faktor bagi 9 ialah 1, 3, 9; faktor sepunya hanya 1', 200),
        note('Nombor koperdana tidak semestinya nombor perdana. 4 dan 9 bukan nombor perdana, tetapi 4 dan 9 ialah koperdana.'),
        note('FSTB bagi dua nombor koperdana ialah 1. Tiada faktor perdana sepunya antara dua nombor itu.', 'Info:')))

A = (90, 126, 144); g = fstb(*A); assert g == 18 and [a // g for a in A] == [5, 7, 8]
S(s, 'CONTOH 7', 'Penyelesaian masalah: agihan menggunakan FSTB',
  p('Kelab Pertanian di sebuah sekolah mempunyai 90 anak pokok cili, 126 anak pokok terung dan 144 anak pokok tomato. Kelab itu perlu menyediakan set tanaman untuk penduduk taman. Setiap set mengandungi ketiga-tiga jenis anak pokok dan semua set tanaman adalah sama. Tiada anak pokok yang tertinggal.')
  + p('(a) Berapakah bilangan maksimum set tanaman lengkap yang boleh disediakan?<br>(b) Berapakah bilangan setiap jenis anak pokok dalam satu set tanaman?'),
  stack(table(['Anak pokok', 'Bilangan'], [['Cili', 90], ['Terung', 126], ['Tomato', 144]], c, 18),
        work([('Memahami masalah', ['Bilangan anak pokok cili = 90, terung = 126 dan tomato = 144', 'Cari bilangan maksimum set tanaman yang boleh disediakan.', 'Cari bilangan setiap jenis anak pokok dalam satu set.']),
              ('Merancang strategi', ['Cari FSTB bagi 90, 126 dan 144.', 'Hasil bahagi ketiga-tiga nombor merupakan bilangan setiap jenis anak pokok dalam satu set.'])], s, 1, 18)))

t, yb, pr = tangga(60, 34, A, [2, 3, 3], 'fstb', 74, 42, 21)
S(s, 'CONTOH 7', 'Penyelesaian masalah (sambungan)',
  p(f'<b style="color:{c}">Melaksanakan strategi</b>')
  + f'<svg class="sl-svg" viewBox="0 0 520 {yb + 26}" style="width:100%;min-height:0" role="img" aria-label="Pembahagian berulang bagi 90, 126 dan 144">{t}' + rvs(nr(330, yb - 56, 180, ['Bilangan anak pokok', 'dalam satu set.'])) + '</svg>'
  + work([('', ['FSTB bagi 90, 126 dan 144', '= 2 × 3 × 3', '= 18'])], s, 1, 20),
  stack(work([('Menyemak jawapan', ['Jumlah anak pokok bagi:', 'Cili: 18 × 5 = 90', 'Terung: 18 × 7 = 126', 'Tomato: 18 × 8 = 144']),
              ('Jawapan akhir', ['(a) Maka, bilangan maksimum set tanaman lengkap yang boleh disediakan ialah 18.', '(b) Setiap set tanaman mengandungi 5 anak pokok cili, 7 anak pokok terung dan 8 anak pokok tomato.'])], s, 1, 20),
        note('Perkataan seperti "bilangan maksimum" dan "dibahagi sama rata tanpa baki" menunjukkan bahawa FSTB digunakan.', 'Tip:')))

# =====================================================================
# 2.2 GANDAAN, GANDAAN SEPUNYA DAN GSTK
# =====================================================================
s = '2.2'
c = COL[s]
gd = lambda n, k: [n * q for q in range(1, k + 1)]


def lompatan(y, lo, hi, n, col, lab, x0=30, x1=470, fs=14, naik=62):
    g_, X = garis(y, lo, hi, n, x0, x1, fs)
    for a in range(0, hi, n):
        if a + n <= hi:
            g_ += lompat(y, X, a, a + n, col)
    return g_ + T(x0, y - naik, lab, col, 17, 'start'), X


g1, X = lompatan(110, 0, 48, 8, PU, 'Tambah 8 setiap kali')
v = g1 + ''.join(rvs(T(X(8 * k), 156, f'8 × {k}', AM, 15) + L((X(8 * k), 142), (X(8 * k), 146), AM, 2)) for k in range(1, 7))
assert gd(8, 6) == [8, 16, 24, 32, 40, 48] and 48 % 8 == 0
S(s, 'CONTOH 8', 'Gandaan',
  p('Perhatikan 9 × 1 = 9, 9 × 2 = 18, 9 × 3 = 27, …')
  + de(s, 'Nombor 9 didarab dengan 1, 2, 3, … untuk menghasilkan 9, 18, 27, … yang disebut sebagai <b>gandaan</b> bagi 9.')
  + p('<b>CONTOH 8</b> Senaraikan enam gandaan pertama bagi 8.')
  + pen(s, ['Darab 8 dengan 1, 2, 3, 4, 5 dan 6.', f'Enam gandaan pertama bagi 8 ialah {ayat(gd(8, 6))}.']),
  stack(svgh(v, 'Garis nombor dengan lompatan 8 dari 0 hingga 48', 185), table(['Faktor', 'Gandaan'], [['8 ialah faktor bagi 48.', '48 ialah gandaan bagi 8.'], ['Bilangan faktor bagi satu nombor adalah terhad.', 'Senarai gandaan bagi satu nombor tidak berakhir.']], c, 17),
        note('8 × 6 = 48. Jika 8 ialah faktor bagi 48, maka 48 ialah gandaan bagi 8.', 'Info:')))
URUT['2.2/1'] = 'b:1,f,b'

g1, X = lompatan(95, 0, 25, 2, TR, 'Gandaan bagi 2', naik=48)
g2, X = lompatan(275, 0, 25, 5, PA, 'Gandaan bagi 5', naik=80)
v = g1 + g2 + ''.join(rvs(L((X(q), 134), (X(q), 262), PK, 2.5, '5 6') + f'<circle cx="{X(q):.1f}" cy="117" r="15" fill="none" stroke="{PK}" stroke-width="3"/><circle cx="{X(q):.1f}" cy="297" r="14" fill="none" stroke="{PK}" stroke-width="3"/>') for q in (10, 20))
v += rvs(T(250, 345, 'Gandaan sepunya bagi 2 dan 5: 10, 20, …', AM, 18))
assert [q for q in gd(2, 10) if q in gd(5, 5)] == [10, 20] and gstk(2, 5) == 10
S(s, 'DEFINISI', 'Gandaan sepunya',
  de(s, '<b>Gandaan sepunya</b> ialah gandaan yang sama bagi dua atau lebih nombor.')
  + bul(s, [f'Sepuluh gandaan pertama bagi 2 ialah {ayat(gd(2, 10))}.', f'Lima gandaan pertama bagi 5 ialah {ayat(gd(5, 5))}.', 'Gandaan yang sama dalam kedua-dua senarai ini ialah 10 dan 20.'])
  + p('Gandaan sepunya yang berikutnya diperoleh dengan mendarab gandaan sepunya pertama dengan 2, 3, 4, …')
  + work([('', ['Gandaan sepunya pertama bagi 2 dan 5 = 10', '10 × 2 = 20, &nbsp; 10 × 3 = 30, &nbsp; 10 × 4 = 40, …'])], s, 1, 20),
  svgh(v, 'Dua garis nombor: lompatan 2 dan lompatan 5 bertemu di 10 dan 20', 375))
URUT['2.2/2'] = 'f,b'

a1 = [18, 36, 54, 72]
assert [q for q in gd(6, 12) if q in gd(9, 8)] == a1 and gstk(10, 12, 15) == 60 and not [q for q in range(1, 60) if q % 10 == q % 12 == q % 15 == 0]
S(s, 'CONTOH 9', 'Menentukan gandaan sepunya', '', '',
  '<div style="display:flex;flex-direction:column;gap:12px;width:100%">' + p('Tentukan empat gandaan sepunya pertama bagi &nbsp; (a) 6 dan 9, &nbsp;&nbsp; (b) 10, 12 dan 15.')
  + work([('(a)', [f'Gandaan bagi 6 ialah {senarai(gd(6, 12), a1, ", …")}', f'Gandaan bagi 9 ialah {senarai(gd(9, 8), a1, ", …")}', f'Maka, empat gandaan sepunya pertama bagi 6 dan 9 ialah {ayat(a1)}.']),
          ('(b)', [f'Gandaan bagi 10 ialah {senarai(gd(10, 6), [60], ", …")}', f'Gandaan bagi 12 ialah {senarai(gd(12, 5), [60], ", …")}', f'Gandaan bagi 15 ialah {senarai(gd(15, 4), [60], ", …")}', 'Gandaan sepunya pertama bagi 10, 12 dan 15 ialah 60.', '60 × 2 = 120, &nbsp; 60 × 3 = 180, &nbsp; 60 × 4 = 240', 'Maka, empat gandaan sepunya pertama bagi 10, 12 dan 15 ialah 60, 120, 180 dan 240.'])], s, 2, 20)
  + note('Kaedah pendaraban ini juga boleh digunakan untuk (a): 18 × 2 = 36, 18 × 3 = 54, 18 × 4 = 72.', 'Tip:') + '</div>')

t, yb, pr = tangga(70, 28, [4, 10], [2, 2, 5], 'gstk', 58, 34, 19, rv=False)
assert pr == 20
svb = f'<svg viewBox="0 0 300 {yb + 22}" style="width:100%;max-width:300px" role="img" aria-label="Pembahagian berulang bagi 4 dan 10">{t}</svg>'
t2, yb2 = lajur(82, [(4, [1, 1, 0]), (10, [1, 0, 1])], [2, 2, 5], [0], 'gstk', 80, 62, 40, 19)
t2 = t2.replace('<g class="rv">', '<g>')
svc = f'<svg viewBox="0 0 300 {yb2 + 18}" style="width:100%;max-width:300px" role="img" aria-label="Pemfaktoran perdana bagi 4 dan 10">{t2}</svg>'


def kad(t_, isi, jwb):
    return f'<div class="rv" style="background:#131C2E;border:1px solid #22304A;border-radius:18px;padding:14px 18px;display:flex;flex-direction:column;gap:8px;font-size:19px;line-height:1.5"><b style="color:{c}">{t_}</b><div style="flex:1">{isi}</div><div style="color:{AM};font-weight:700">{jwb}</div></div>'


S(s, 'KONSEP', 'Gandaan sepunya terkecil (GSTK)', '', '',
  '<div style="display:flex;flex-direction:column;gap:12px;width:100%">' + de(s, '<b>Gandaan sepunya terkecil (GSTK)</b> ialah gandaan sepunya yang paling kecil bagi dua atau lebih nombor.')
  + p('Kita boleh menentukan GSTK menggunakan tiga kaedah. Contohnya, GSTK bagi 4 dan 10.')
  + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">'
  + kad('1. Penyenaraian gandaan sepunya', f'Gandaan bagi 4: {senarai(gd(4, 6), [20], ", …")}<br>Gandaan bagi 10: {senarai(gd(10, 3), [20], ", …")}<br>Gandaan sepunya terkecil = 20', 'GSTK = 20')
  + kad('2. Pembahagian berulang', svb, 'GSTK = 2 × 2 × 5 = 20') + kad('3. Pemfaktoran perdana', svc, 'GSTK = 2 × 2 × 5 = 20') + '</div></div>')

assert gstk(10, 15) == 30 and gstk(7, 12, 14) == 84
t, yb, pr = tangga(50, 34, [7, 12, 14], [2, 2, 3, 7], 'gstk', 64, 42, 21)
v = t + nr(284, 20, 206, ['Mula bahagi dengan', 'faktor perdana terkecil.', 'Turunkan nombor yang', 'tidak boleh dibahagi.', 'Teruskan sehingga', 'semua hasil bahagi', 'menjadi 1.'])
S(s, 'CONTOH 10', 'GSTK: penyenaraian dan pembahagian berulang',
  p('(a) Tentukan gandaan sepunya terkecil (GSTK) bagi 10 dan 15.')
  + work([('Kaedah penyenaraian gandaan sepunya', [f'Gandaan bagi 10: {senarai(gd(10, 4), [30], ", …")}', f'Gandaan bagi 15: {senarai(gd(15, 3), [30], ", …")}', 'Maka, GSTK bagi 10 dan 15 ialah 30.'])], s, 1, 20)
  + note('Dalam kaedah pembahagian berulang bagi GSTK, pembahagi hanya perlu membahagi tepat sekurang-kurangnya satu nombor. Bagi FSTB, pembahagi mesti membahagi tepat semua nombor.', 'Awas:'),
  stack(p(f'(b) Tentukan gandaan sepunya terkecil bagi 7, 12 dan 14.<br><b style="color:{c}">Kaedah pembahagian berulang</b>'), svgh(v, 'Pembahagian berulang bagi 7, 12 dan 14 dengan pembahagi 2, 2, 3, 7', yb + 24),
        work([('', ['GSTK bagi 7, 12 dan 14 = 2 × 2 × 3 × 7', '= 84'])], s, 1, 20)))

t, yb = lajur(100, [(20, [1, 1, 0, 1, 0]), (30, [1, 0, 1, 1, 0]), (75, [0, 0, 1, 1, 1])], [2, 2, 3, 5, 5], [0, 2, 3], 'gstk', 110, 74, 52, 23)
assert gstk(20, 30, 75) == 300
S(s, 'CONTOH 10', 'GSTK: pemfaktoran perdana',
  p('(c) Tentukan gandaan sepunya terkecil bagi 20, 30 dan 75.')
  + p(f'<b style="color:{c}">Kaedah pemfaktoran perdana</b>')
  + steps(s, ['Ungkapkan setiap nombor dalam bentuk pemfaktoran perdana. Susun faktor yang sama dalam lajur yang sama.', 'Kenal pasti faktor perdana sepunya. Setiap lajur diambil sekali sahaja.', 'GSTK bagi 20, 30 dan 75 = 2 × 2 × 3 × 5 × 5<br>= 300'])
  + note('300 ÷ 20 = 15, 300 ÷ 30 = 10 dan 300 ÷ 75 = 4. Semuanya tepat tanpa baki.', 'Semak:'),
  svgh(t, 'Pemfaktoran perdana 20, 30 dan 75 dalam lajur; GSTK 2 kali 2 kali 3 kali 5 kali 5', yb + 34))
URUT['2.2/6'] = 'b:1,f:3,b:1,f,b'

assert min(n for n in range(1, 176) if gstk(n, 35) == 175) == 25 and 5 * 5 * 7 == 175
v = ''


def kotak11(y, tajuk, n_ada, col):
    X_ = lambda j: 200 + j * 80
    t_ = f'<rect x="70" y="{y}" width="360" height="172" rx="14" fill="none" stroke="{col}" stroke-width="2"/>' + T(250, y + 24, tajuk, MU3, 16)
    t_ += T(160, y + 60, '<i>n</i> =', TX, 21, 'end') + T(160, y + 98, '35 =', TX, 21, 'end') + T(160, y + 146, 'GSTK =', AM, 19, 'end')
    if n_ada:
        t_ += T(X_(0), y + 60, 5, PK, 21) + T(X_(.5), y + 60, '×', MU, 19) + T(X_(1), y + 60, 5, PK, 21) + f'<rect x="{X_(0) - 18}" y="{y + 42}" width="36" height="74" rx="8" fill="none" stroke="{PK}" stroke-width="2" stroke-dasharray="6 5"/>'
    t_ += T(X_(0), y + 98, 5, TX, 21) + T(X_(1.5), y + 98, '×', MU, 19) + T(X_(2), y + 98, 7, TX, 21)
    t_ += T(X_(0), y + 146, 5, AM, 21) + T(X_(.5), y + 146, '×', MU, 19) + T(X_(1), y + 146, 5, AM, 21) + T(X_(1.5), y + 146, '×', MU, 19) + T(X_(2), y + 146, 7, AM, 21)
    for j in ((0, 1, 2) if n_ada else (0, 2)):
        t_ += GF.arrow((X_(j), y + (76 if j == 1 else 120 if n_ada and j == 0 else 112)), (X_(j), y + 132), col, 2)
    return t_


v = rvs(kotak11(20, 'Bandingkan 35 dengan GSTK', False, MU3)) + rvs(GF.arrow((250, 196), (250, 226), MU3, 3) + kotak11(232, 'Lengkapkan faktor bagi n'.replace(' n', ' <i>n</i>'), True, PK))
S(s, 'CONTOH 11', 'Mencari nombor apabila GSTK diberi',
  p(f'Diberi gandaan sepunya terkecil bagi satu nombor {i("n")} dan 35 ialah 175. Cari nilai yang paling kecil bagi {i("n")}.')
  + pen(s, ['GSTK = 175 = 5 × 5 × 7 dan 35 = 5 × 7', f'GSTK mempunyai dua faktor 5 tetapi 35 hanya mempunyai satu. Maka, {i("n")} mesti mempunyai dua faktor 5.', f'Faktor 7 diabaikan kerana kita ingin nilai {i("n")} yang paling kecil.', f'{i("n")} = 5 × 5 = 25'], False)
  + note('25 × 7 = 175 dan 35 × 5 = 175. GSTK bagi 25 dan 35 ialah 175.', 'Semak:'),
  svgh(v, 'Perbandingan faktor perdana n, 35 dan GSTK 175', 425))
assert gd(25, 7)[-1] == 175 == gd(35, 5)[-1]
URUT['2.2/7'] = 'b:1,f:1,b:1,f,b'

B = (42, 56, 70); assert fstb(*B) == 14
S(s, 'CONTOH 12', 'Penyelesaian masalah: FSTB dan gandaan',
  p('Jadual menunjukkan inventori peralatan perkhemahan yang akan digunakan oleh Cikgu Devan untuk kem pengakap di sekolahnya.')
  + table(['Peralatan', 'Tali', 'Lampu suluh', 'Kompas'], [['<b>Bilangan</b>', '42 utas', '56 buah', '70 buah']], c, 18)
  + p('(a) Semua peralatan diagihkan supaya setiap kumpulan menerima agihan yang sama. Cari bilangan maksimum kumpulan yang boleh menyertai kem itu.<br>(b) Ketua pengakap menetapkan 5 kumpulan. Setiap kumpulan menerima agihan yang sama rata. Nyatakan bilangan peralatan yang diterima oleh setiap kumpulan.'),
  stack(work([('(a)', [f'Faktor bagi 42: {senarai(faktor(42), [14])}', f'Faktor bagi 56: {senarai(faktor(56), [14])}', f'Faktor bagi 70: {senarai(faktor(70), [14])}', 'FSTB bagi 42, 56 dan 70 ialah 14.', 'Maka, bilangan maksimum kumpulan ialah 14.'])], s, 1, 18),
        table(['Peralatan', 'Perubahan inventori', 'Setiap kumpulan'], [['Tali (42)', 'Bukan gandaan 5. Kurangkan 2 utas menjadi 40.', '40 ÷ 5 = 8'], ['Lampu suluh (56)', 'Bukan gandaan 5. Kurangkan 1 buah menjadi 55.', '55 ÷ 5 = 11'], ['Kompas (70)', 'Gandaan 5.', '70 ÷ 5 = 14']], c, 16, rvrows=(0, 1, 2)),
        f'<div class="rv" style="font-size:18px;line-height:1.45"><b style="color:{c}">(b)</b> Maka, setiap kumpulan menerima 8 utas tali, 11 buah lampu suluh dan 14 buah kompas.</div>'))
assert 40 // 5 == 8 and 55 // 5 == 11 and 70 // 5 == 14 and 42 - 2 == 40 and 56 - 1 == 55

t, yb, pr = tangga(60, 36, [4, 6, 10], [2, 2, 3, 5], 'gstk', 74, 44, 21)
assert pr == 60 and (60 // 4, 60 // 6, 60 // 10) == (15, 10, 6)
S(s, 'CONTOH 12', 'Penyelesaian masalah: GSTK (sambungan)',
  p('(c) Sebuah syarikat pembekal menjual peralatan perkhemahan dalam set seperti yang berikut. Cari bilangan minimum set yang perlu dibeli bagi setiap jenis peralatan supaya jumlah setiap jenis peralatan adalah sama.')
  + table(['Tali', 'Lampu suluh', 'Kompas'], [['4 utas setiap set', '6 buah setiap set', '10 buah setiap set']], c, 18)
  + work([('Maka, bilangan minimum set yang perlu dibeli bagi', ['tali: 60 ÷ 4 = 15 set', 'lampu suluh: 60 ÷ 6 = 10 set', 'kompas: 60 ÷ 10 = 6 set'])], s, 1, 20),
  stack(svgh(t + rvs(nr(326, yb - 60, 166, ['Semua hasil bahagi', 'menjadi 1.'])), 'Pembahagian berulang bagi 4, 6 dan 10 dengan pembahagi 2, 2, 3, 5', yb + 26),
        work([('', ['GSTK bagi 4, 6 dan 10 = 2 × 2 × 3 × 5', '= 60'])], s, 1, 20), note('Ini bermakna Cikgu Devan perlu menyamakan stok kepada 60 unit bagi setiap jenis peralatan.', 'Info:')))
URUT['2.2/9'] = 'f,b'

assert gstk(8, 12, 18) == 72 and 72 - 60 == 12 and [72 // k for k in (8, 12, 18)] == [9, 6, 4]
t, yb, pr = tangga(60, 30, [8, 12, 18], [2, 2, 2, 3, 3], 'gstk', 74, 34, 19)
S(s, 'MASALAH HARIAN', 'Penyelesaian masalah: jadual pengangkutan awam',
  p('Di sebuah stesen, bas <i>A</i> bertolak setiap 8 minit, bas <i>B</i> setiap 12 minit dan bas <i>C</i> setiap 18 minit. Ketiga-tiga bas bertolak serentak pada pukul 7:00 pagi. Pada pukul berapakah ketiga-tiga bas akan bertolak serentak sekali lagi?')
  + work([('Memahami masalah', ['Selang masa bertolak = 8 minit, 12 minit dan 18 minit', 'Cari waktu ketiga-tiga bas bertolak serentak sekali lagi.']), ('Merancang strategi', ['Cari GSTK bagi 8, 12 dan 18.', 'Tambah GSTK, dalam minit, kepada pukul 7:00 pagi.'])], s, 1, 18),
  stack(f'<svg class="sl-svg" viewBox="0 0 500 {yb + 20}" style="width:100%;min-height:0" role="img" aria-label="Pembahagian berulang bagi 8, 12 dan 18">{t}</svg>',
        work([('Melaksanakan strategi', ['GSTK = 2 × 2 × 2 × 3 × 3 = 72', '72 minit = 1 jam 12 minit']), ('Menyemak jawapan', ['72 ÷ 8 = 9, &nbsp; 72 ÷ 12 = 6, &nbsp; 72 ÷ 18 = 4 (tepat tanpa baki)']), ('Jawapan akhir', ['Ketiga-tiga bas bertolak serentak sekali lagi pada pukul 8:12 pagi.'])], s, 1, 18)))
URUT['2.2/10'] = 'b,f'

assert fstb(18, 24) == 6 and gstk(18, 24) == 72 and 6 * 72 == 18 * 24
t1, y1, _ = tangga(50, 18, [18, 24], [2, 3], 'fstb', 58, 23, 16, rv=False)
t2, y2, _ = tangga(50, 18, [18, 24], [2, 2, 2, 3, 3], 'gstk', 58, 23, 16, rv=False)
sv1 = f'<svg viewBox="0 0 230 {y1 + 20}" style="height:{y1 + 20}px" role="img" aria-label="Pembahagian berulang FSTB bagi 18 dan 24">{t1}</svg>'
sv2 = f'<svg viewBox="0 0 230 {y2 + 20}" style="height:{y2 + 20}px" role="img" aria-label="Pembahagian berulang GSTK bagi 18 dan 24">{t2}</svg>'
SB = lambda a, b: f'<div style="display:flex;align-items:center;justify-content:center;gap:16px">{a}<span style="color:{AM};text-align:left">{b}</span></div>'
S(s, 'RUMUSAN', 'FSTB atau GSTK?', '', '',
  '<div style="display:flex;flex-direction:column;gap:12px;width:100%">' + table(['', 'FAKTOR', 'GANDAAN'], [
      ['Senarai', f'Faktor bagi 18: {", ".join(map(str, faktor(18)))}<br>Faktor bagi 24: {", ".join(map(str, faktor(24)))}', 'Gandaan bagi 18: 18, 36, 54, 72, …<br>Gandaan bagi 24: 24, 48, 72, 96, …'],
      ['Sepunya', 'Faktor sepunya: 1, 2, 3, 6', 'Gandaan sepunya: 72, 144, 216, …'],
      ['Pembahagian berulang', SB(sv1, 'FSTB = 2 × 3<br>= 6'), SB(sv2, 'GSTK = 2 × 2 × 2 × 3 × 3<br>= 72')],
      ['Digunakan apabila', 'membahagi atau mengagih sama rata; mencari bilangan <b>maksimum</b> atau saiz <b>terbesar</b>', 'berlaku <b>serentak</b> sekali lagi; menyamakan jumlah; mencari bilangan <b>minimum</b>']], c, 17)
  + note('Bagi dua nombor, FSTB × GSTK = hasil darab dua nombor itu. Contohnya, 6 × 72 = 18 × 24 = 432. Ini boleh digunakan untuk menyemak jawapan.', 'Lanjutan:') + '</div>')
assert 18 * 24 == 432

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'faktorgandaan', 'slides.js')
HEAD = '/* Nota Bab 2 ikut buku teks Matematik T1 KP2027. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
