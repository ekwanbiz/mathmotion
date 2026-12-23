"""Bab 7 T1 (KP2027) Segi Tiga dan Sisi Empat: nota ikut buku teks (ayat dan susunan contoh ikut buku; nombor, nama dan konteks ditukar).
Semua rajah dilukis ikut skala daripada koordinat sebenar. Kelas R menyemak setiap tanda (sama panjang, selari, sudut tegak, panjang sisi, nilai sudut)."""
import os, sys, math, re
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
from graf import TR, PA, PU, AM, PK, GR, RD, MU, MU3, TX, NAV, mn
import rajah2d as RJ

SUBS = [{"no": "7.1", "name": "Segi Tiga", "col": "#FBBF24"},
        {"no": "7.2", "name": "Teorem Pythagoras", "col": "#38BDF8"},
        {"no": "7.3", "name": "Sisi Empat", "col": "#A78BFA"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())
exec(open(os.path.join(HERE, 't1umum.py')).read())

URUT = {}
_S0 = S


def S(sub, kicker, title, body, fig='', full=''):
    """_AB_ dalam teks menjadi AB condong"""
    q = lambda t: re.sub(r'_([^_<>]+)_', r'<i>\1</i>', t)
    _S0(sub, kicker, title, q(body), q(fig), q(full))


H = fr(1, 2)
D = lambda x: Fr(str(x))

# ---------------------------------------------------------------- geometri


def pol(p_, deg, r):
    return (p_[0] + r * math.cos(math.radians(deg)), p_[1] + r * math.sin(math.radians(deg)))


def isect(p_, a, q_, b):
    """persilangan garis dari p_ arah a° dan dari q_ arah b°"""
    ux, uy, vx, vy = math.cos(math.radians(a)), math.sin(math.radians(a)), math.cos(math.radians(b)), math.sin(math.radians(b))
    t = ((q_[0] - p_[0]) * vy - (q_[1] - p_[1]) * vx) / (ux * vy - uy * vx)
    return (p_[0] + t * ux, p_[1] + t * uy)


def sss(ab, bc, ca):
    """segi tiga ABC daripada tiga sisi; A(0, 0), B(ab, 0)"""
    x = (ab ** 2 + ca ** 2 - bc ** 2) / (2 * ab)
    return (0, 0), (ab, 0), (x, math.sqrt(ca ** 2 - x ** 2))


def mid(a, b):
    return ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)


class R:
    """Rajah ikut skala. pts = titik matematik (y ke atas); box = (x, y, w, h) skrin; k = skala tetap (px seunit)."""

    def __init__(s, pts, box, rot=0, k=None):
        c_, n_ = math.cos(math.radians(rot)), math.sin(math.radians(rot))
        s.m = {a: (x * c_ - y * n_, x * n_ + y * c_) for a, (x, y) in pts.items()}
        X, Y = [q[0] for q in s.m.values()], [q[1] for q in s.m.values()]
        bw, bh = max(X) - min(X), max(Y) - min(Y)
        s.k = k or min(box[2] / bw, box[3] / bh)
        ox, oy = box[0] + (box[2] - bw * s.k) / 2, box[1] + (box[3] + bh * s.k) / 2
        s.p = {a: (ox + (x - min(X)) * s.k, oy - (y - min(Y)) * s.k) for a, (x, y) in s.m.items()}
        s.o, s.ref = [], (box[0] + box[2] / 2, box[1] + box[3] / 2)

    def len(s, ab):
        a, b = s.m[ab[0]], s.m[ab[1]]
        return math.hypot(a[0] - b[0], a[1] - b[1])

    def deg(s, abc):
        a, v, b = (s.m[q] for q in abc)
        d = math.degrees(math.atan2(a[1] - v[1], a[0] - v[0]) - math.atan2(b[1] - v[1], b[0] - v[0])) % 360
        return min(d, 360 - d)

    def poly(s, names, col, w=3):
        q = [s.p[n] for n in names]
        s.ref = (sum(x for x, _ in q) / len(q), sum(y for _, y in q) / len(q))
        s.o.append(RJ.poly(q, col, True, w))
        return s

    def seg(s, *abs_, col=TX, w=3, dash=None):
        for ab in abs_:
            s.o.append(L(s.p[ab[0]], s.p[ab[1]], col, w, dash))
        return s

    def tick(s, n, *abs_, t=.5, col=TX):
        """tanda sama panjang: semua sisi mesti sama panjang"""
        for ab in abs_:
            assert abs(s.len(ab) - s.len(abs_[0])) < 1e-6 * s.len(ab) + 1e-9, ('tick', abs_, ab)
            a, b = s.p[ab[0]], s.p[ab[1]]
            q = (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
            s.o.append(RJ.tick((q[0] - (b[0] - a[0]) * .1, q[1] - (b[1] - a[1]) * .1), (q[0] + (b[0] - a[0]) * .1, q[1] + (b[1] - a[1]) * .1), n, col))
        return s

    def par(s, n, *abs_, t=.5, col=GR):
        """anak panah selari: semua sisi mesti selari dan sama arah"""
        ar = lambda ab: math.atan2(s.m[ab[1]][1] - s.m[ab[0]][1], s.m[ab[1]][0] - s.m[ab[0]][0])
        for ab in abs_:
            assert abs(math.sin(ar(ab) - ar(abs_[0]))) < 1e-6 and math.cos(ar(ab) - ar(abs_[0])) > 0, ('par', abs_, ab)
            a, b = s.p[ab[0]], s.p[ab[1]]
            d = math.hypot(b[0] - a[0], b[1] - a[1])
            for j in range(n):
                z = t + (j - (n - 1) / 2) * 9 / d + 5 / d
                s.o.append(GF.head(a, (a[0] + (b[0] - a[0]) * z, a[1] + (b[1] - a[1]) * z), col, 3, 11))
        return s

    def rt(s, *abcs, z=13, col=TX):
        for q in abcs:
            assert abs(s.deg(q) - 90) < 1e-6, ('rt', q, s.deg(q))
            s.o.append(RJ.rt(s.p[q[1]], s.p[q[0]], s.p[q[2]], z, col))
        return s

    def ang(s, abc, lb='', v=None, n=1, r=26, lr=None, col=AM, size=16, tol=.35):
        """lengkok sudut; nilai pada label (atau v) disemak dengan rajah"""
        z = re.fullmatch(r'(\d+)°', lb)
        v = v if v is not None else (int(z.group(1)) if z else None)
        assert v is not None or not lb, ('nilai sudut tidak diberi', abc, lb)
        assert v is None or abs(s.deg(abc) - v) < tol, ('ang', abc, v, s.deg(abc))
        a, o, b = (s.p[q] for q in abc)
        for j in range(n):
            s.o.append(RJ.ang(o, a, b, lb if j == n - 1 else '', col, r + 5 * j, size, lr or r + 5 * (n - 1) + 19))
        return s

    def side(s, ab, lb, off=18, size=17, col=TX, ref=None, tol=.012, v=None):
        """label sisi di sebelah luar; nombor disemak dengan panjang dalam rajah"""
        z = re.match(r'[\d.]+', lb)
        w = v or (float(z.group(0)) if z else None)
        assert w is None or abs(s.len(ab) - w) <= tol * w, ('side', ab, w, s.len(ab))
        s.o.append(RJ.side(s.p[ab[0]], s.p[ab[1]], lb, col, off, size, ref or s.ref))
        return s

    def dim(s, ab, lb, off=26, v=None, size=17, ref=None, tol=.012):
        """anak panah ukuran sejajar AB, di sebelah luar"""
        z = re.match(r'[\d.]+', lb)
        w = v or (float(z.group(0)) if z else None)
        assert w is None or abs(s.len(ab) - w) <= tol * w, ('dim', ab, w, s.len(ab))
        a, b = s.p[ab[0]], s.p[ab[1]]
        d = math.hypot(b[0] - a[0], b[1] - a[1])
        nx, ny = -(b[1] - a[1]) / d, (b[0] - a[0]) / d
        q, m_ = ref or s.ref, mid(a, b)
        if (q[0] - m_[0]) * nx + (q[1] - m_[1]) * ny > 0:
            nx, ny = -nx, -ny
        a, b = (a[0] + nx * off, a[1] + ny * off), (b[0] + nx * off, b[1] + ny * off)
        m_ = mid(a, b)
        s.o.append(L(a, b, MU3, 2) + GF.head(a, b, MU3, 2, 9) + GF.head(b, a, MU3, 2, 9)
                   + (T(m_[0], m_[1] + (17 if ny > 0 else -15), lb, TX, size) if abs(ny) > .7 else T(m_[0] + (10 if nx > 0 else -10), m_[1], lb, TX, size, 'start' if nx > 0 else 'end')))
        return s

    def lab(s, names, off=16, size=18, col=TX, ref=None):
        for n in names:
            s.o.append(RJ.labp(s.p[n], ref or s.ref, i(n), off, col, size))
        return s

    def at(s, n, dx, dy, lb=None, size=18, col=TX, anchor='middle'):
        s.o.append(T(s.p[n][0] + dx, s.p[n][1] + dy, i(n) if lb is None else lb, col, size, anchor))
        return s

    def dot(s, *names, col=TX):
        s.o += [RJ.dot(s.p[n], col) for n in names]
        return s

    def __str__(s):
        return ''.join(s.o)


def fg(w, h, inner, aria, card=True, mw=None):
    """SVG bersaiz w x h; card = berbingkai"""
    k = 'class="sl-svg"' if card else ''
    inner = re.sub(r'_([^_<>]+)_', r'<tspan font-style="italic">\1</tspan>', str(inner))
    st = 'min-height:0;' + ('' if card else 'display:block;width:100%;height:auto;') + (f'max-width:{mw}px;margin:0 auto;' if mw else '')
    return f'<svg {k} viewBox="0 0 {w} {h}" style="{st}" role="img" aria-label="{aria}">{inner}</svg>'


def grid(n, *xs, gap=14, tpl=None):
    return f'<div style="width:100%;display:grid;grid-template-columns:{tpl or f"repeat({n},1fr)"};gap:{gap}px;align-items:stretch">' + ''.join(xs) + '</div>'


def kad(title, col, svg, html, fs=18, row=False, tpl='1fr 1fr', rv=False):
    """kad: tajuk, rajah dan ayat (row = rajah di kiri, ayat di kanan)"""
    isi = (f'<div style="display:grid;grid-template-columns:{tpl};gap:12px;align-items:center">{svg}<div>{html}</div></div>' if row else f'{svg}<div>{html}</div>')
    return (f'<div{" class=\"rv\"" if rv else ""} style="background:#131C2E;border:2px solid {col};border-radius:18px;padding:10px 16px 12px;font-size:{fs}px;line-height:1.42">'
            f'<div style="font-weight:800;color:{col};font-size:{fs + 1}px;margin-bottom:4px">{title}</div>{isi}</div>')


ul = lambda *xs: '<ul style="margin:0;padding-left:20px">' + ''.join(f'<li>{x}</li>' for x in xs) + '</ul>'
kecil = lambda t: f'<small style="color:{MU3}">{t}</small>'
col2 = lambda *xs: '<div style="display:flex;flex-direction:column;gap:12px;width:100%;margin-top:-16px">' + ''.join(xs) + '</div>'

# =====================================================================
# 7.1 SEGI TIGA
# =====================================================================
s = '7.1'
c = COL[s]

A, B, C = sss(6, 7, 7)
M = mid(A, B)
pj = lambda a, b, d=1.0: tuple(b[j] + (b[j] - a[j]) / math.dist(a, b) * d for j in (0, 1))
r1 = R({'A': A, 'B': B, 'C': C, 'U': pj(M, C, .9), 'V': pj(C, M, .9)}, (60, 6, 240, 178)).poly('ABC', PA).seg('UV', col=PK, w=2.5, dash='7 6').tick(1, 'AC', 'BC').ang('BAC', n=2, r=22).ang('ABC', n=2, r=22).ang('ACB', r=22)
A, B, C = sss(6, 6, 6)
e = {'A': A, 'B': B, 'C': C}
for n, (o, a, b) in zip('UVW', (('C', 'A', 'B'), ('A', 'B', 'C'), ('B', 'A', 'C'))):
    m_ = mid(e[a], e[b]); e[n], e[n.lower()] = pj(m_, e[o], .8), pj(e[o], m_, .8)
r2 = R(e, (60, 6, 240, 178)).poly('ABC', GR).seg('Uu', 'Vv', 'Ww', col=PK, w=2.5, dash='7 6').tick(1, 'AB', t=.3).tick(1, 'AC', 'BC', t=.3).ang('BAC', r=20).ang('ABC', r=20).ang('ACB', r=20)
A, B, C = sss(7.5, 5, 6.5)
r3 = R({'A': A, 'B': B, 'C': C}, (60, 20, 240, 150)).poly('ABC', PU).ang('BAC', r=22).ang('ACB', n=2, r=20).ang('ABC', n=3, r=20)
S(s, 'SIFAT', 'Segi tiga mengikut sifat sisi', '', '', col2(
    grid(3, kad('Segi tiga sama kaki', PA, fg(360, 190, r1, 'Segi tiga sama kaki dengan satu paksi simetri', False, 285), ul('Mempunyai sepasang sisi yang sama panjang.', 'Mempunyai sepasang sudut pedalaman yang sama nilai.', '<b>Bilangan paksi simetri = 1</b>')),
         kad('Segi tiga sama sisi', GR, fg(360, 190, r2, 'Segi tiga sama sisi dengan tiga paksi simetri', False, 285), ul('Semua sisi adalah sama panjang.', 'Semua sudut pedalaman adalah sama nilai, iaitu 60°.', '<b>Bilangan paksi simetri = 3</b>')),
         kad('Segi tiga tak sama kaki', PU, fg(360, 190, r3, 'Segi tiga tak sama kaki tanpa paksi simetri', False, 285), ul('Semua sisi tidak sama panjang.', 'Semua sudut pedalaman tidak sama nilai.', '<b>Bilangan paksi simetri = 0</b>'))),
    grid(2, de(s, f'<b>Paksi simetri</b> ialah garis lurus yang membahagikan satu bentuk geometri kepada dua bahagian yang sama saiz dan bentuk. <span style="color:{PK}">(garis putus-putus)</span>').replace('<p>', '<p style="font-size:19px">'),
    note('Sisi yang bertanda sama adalah sama panjang. Sudut yang bertanda sama adalah sama nilai.', 'Tanda:'), tpl='3fr 2fr')))

A, B = (0, 0), (5, 0)
C = isect(A, 65, B, 180 - 72)
r1 = R({'A': A, 'B': B, 'C': C}, (60, 16, 240, 160)).poly('ABC', AM).ang('BAC', '65°', col=TX).ang('ABC', '72°', col=TX).ang('ACB', '43°', col=TX, r=30)
r2 = R({'A': (0, 5), 'B': (0, 0), 'C': (8, 0)}, (60, 26, 240, 150)).poly('ABC', TR).rt('ABC', z=18).at('B', 38, -28, '90°', 16)
A, B = (0, 0), (5, 0)
C = isect(A, 28, B, 180 - 118)
r3 = R({'A': A, 'B': B, 'C': C}, (50, 26, 260, 150)).poly('ABC', PK).ang('ABC', '118°', col=TX, r=24, lr=44)
S(s, 'SIFAT', 'Segi tiga mengikut sifat sudut', '', '', col2(
    grid(3, kad('Segi tiga bersudut tirus', AM, fg(360, 190, r1, 'Segi tiga bersudut tirus 65, 72 dan 43 darjah', False, 330), ul('Semua sudut pedalaman ialah sudut tirus.', 'Sudut tirus: kurang daripada 90°')),
         kad('Segi tiga bersudut tegak', TR, fg(360, 190, r2, 'Segi tiga bersudut tegak', False, 330), ul('Terdapat satu sudut tegak (90°) dalam segi tiga.')),
         kad('Segi tiga bersudut cakah', PK, fg(360, 190, r3, 'Segi tiga bersudut cakah 118 darjah', False, 330), ul('Terdapat satu sudut cakah dalam segi tiga.', 'Sudut cakah: lebih daripada 90° dan kurang daripada 180°'))),
    note('Sebuah segi tiga boleh dinamakan mengikut sifat sisi dan juga mengikut sifat sudut. Contoh: segi tiga dengan sudut 45°, 45° dan 90° ialah segi tiga sama kaki dan juga segi tiga bersudut tegak.')))
assert 65 + 72 + 43 == 180

r1 = R({'A': (0, 9), 'B': (0, 0), 'C': (12, 0)}, (120, 14, 190, 104)).poly('ABC', PA).rt('ABC').side('AB', '9 cm').side('BC', '12 cm').side('AC', '15 cm')
A, B, C = sss(5, 5, 5)
r2 = R({'A': A, 'B': B, 'C': C}, (150, 158, 130, 120), rot=14).poly('ABC', GR).tick(1, 'AB', 'BC', 'AC')
B, A = (0, 0), (-7, 0)
r3 = R({'A': A, 'B': B, 'C': pol(B, 70, 7)}, (100, 316, 260, 110)).poly('ABC', PK).side('AB', '7 cm').side('BC', '7 cm', off=14).ang('ABC', '110°', r=22, lr=42)
S(s, 'CONTOH 1', 'Menamakan segi tiga',
  p('Namakan setiap jenis segi tiga yang berikut.')
  + pen(s, ['(a) Segi tiga bersudut tegak atau segi tiga tak sama kaki.', '(b) Segi tiga sama sisi atau segi tiga bersudut tirus.', '(c) Segi tiga sama kaki atau segi tiga bersudut cakah.'])
  + note('Perhatikan panjang sisi dahulu, kemudian perhatikan saiz sudut.', 'Tip:'),
  fg(460, 456, T(40, 34, '(a)', MU3, 18) + str(r1) + T(40, 178, '(b)', MU3, 18) + str(r2) + T(40, 330, '(c)', MU3, 18) + str(r3), 'Tiga segi tiga: bersisi 9, 12, 15 cm bersudut tegak; tiga sisi sama; dua sisi 7 cm dengan sudut 110 darjah'))

A, B, C = sss(4, 4, 4); q1 = R({'A': A, 'B': B, 'C': C}, (112, 242, 76, 66)).poly('ABC', GR).tick(1, 'AB', 'BC', 'AC')
A, B, C = sss(3, 5, 5); q2 = R({'A': A, 'B': B, 'C': C}, (118, 106, 64, 62)).poly('ABC', PA).tick(1, 'AC', 'BC')
A, B, C = sss(6, 4, 5); q3 = R({'A': A, 'B': B, 'C': C}, (352, 172, 96, 72)).poly('ABC', PU)
el = lambda cx, cy, rx, ry, col: f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{col}" fill-opacity=".10" stroke="{col}" stroke-width="3.5"/>'
v = (f'<rect x="8" y="10" width="504" height="368" rx="18" fill="none" stroke="{MU}" stroke-width="3"/>' + T(260, 34, 'Segi tiga', MU3, 19)
     + el(150, 208, 130, 158, PA) + T(150, 88, 'Segi tiga sama kaki', PA, 17) + str(q2) + el(150, 270, 100, 84, GR) + T(150, 222, 'Segi tiga sama sisi', GR, 15) + str(q1)
     + el(400, 208, 98, 128, PU) + T(400, 128, 'Segi tiga tak', PU, 17) + T(400, 150, 'sama kaki', PU, 17) + str(q3))
S(s, 'RUMUSAN', 'Gambar rajah Venn bagi segi tiga',
  p('Gambar rajah Venn di sebelah membandingkan segi tiga mengikut sifat sisi.')
  + bul(s, ['Segi tiga sama sisi juga ialah segi tiga sama kaki kerana mempunyai sepasang sisi yang sama panjang.', 'Segi tiga sama kaki tidak semestinya segi tiga sama sisi.', 'Segi tiga tak sama kaki tidak mempunyai sisi yang sama panjang. Maka, kawasannya berasingan.'])
  + note('Segi tiga sama sisi ialah segi tiga bersudut tirus kerana setiap sudutnya 60°.'),
  fg(520, 388, v, 'Gambar rajah Venn: segi tiga sama sisi di dalam segi tiga sama kaki; segi tiga tak sama kaki berasingan'))


def duatri(n1, n2, k1, k2, y, h, cl, tk):
    A, B, C = sss(7, 7.6, 5)
    o = ''
    for nm, k_, x in ((n1, k1, 10), (n2, k2, 236)):
        r_ = R({nm[0]: C, nm[1]: A, nm[2]: B}, (x, y, 230, h), k=k_).poly(nm, cl)
        if tk:
            r_.tick(1, nm[0] + nm[1]).tick(2, nm[1] + nm[2]).tick(3, nm[0] + nm[2])
        r_.ang(nm[1] + nm[0] + nm[2], n=1, r=20, col=GR).ang(nm[0] + nm[1] + nm[2], n=2, r=18, col=TR).ang(nm[0] + nm[2] + nm[1], n=3, r=18, col=RD).lab(nm)
        if not tk:
            z = round(k_ / 18, 3)
            for ab, u in ((nm[0] + nm[1], 5), (nm[1] + nm[2], 7), (nm[0] + nm[2], 7.6)):
                r_.side(ab, f'{u * z:g} cm', v=u, size=15, off=14)
        o += str(r_)
    return o


assert D('7.5') / 5 == D('10.5') / 7 == D('11.4') / D('7.6') == Fr(3, 2)
v1 = duatri('ABC', 'DEF', 22, 22, 22, 112, AM, True)
v2 = duatri('PQR', 'XYZ', 18, 27, 24, 136, PU, False)
S(s, 'DEFINISI', 'Kekongruenan dan keserupaan',
  de(s, '<b>Kekongruenan</b> ialah kesamaan bentuk dan saiz bagi dua rajah.')
  + p('Simbol "≅" boleh digunakan untuk menyatakan bahawa dua segi tiga adalah kongruen.')
  + p('Segi tiga _ABC_ ≅ segi tiga _DEF_ kerana<br>• semua sudut sepadan adalah sama saiz,<br>• semua sisi sepadan adalah sama panjang.')
  + de(s, '<b>Keserupaan</b> ialah dua bentuk geometri yang mempunyai bentuk yang sama tetapi saiz yang berbeza mengikut nisbah.'),
  stack(fg(476, 158, v1, 'Segi tiga ABC dan DEF yang kongruen'), fg(476, 186, v2, 'Segi tiga PQR dan XYZ yang serupa, sisi XYZ 1.5 kali sisi PQR'),
        p('Segi tiga _PQR_ dan segi tiga _XYZ_ adalah serupa kerana<br>• semua sudut sepadan adalah sama saiz,<br>• semua nisbah sisi sepadan adalah sama: <span style="white-space:nowrap">'
          + f'{fr("7.5", 5)} = {fr("10.5", 7)} = {fr("11.4", "7.6")} = 1.5</span>').replace('sl-p"', 'sl-p sm"')))

g = 31
Gx, Gy = (lambda x: 14 + g * x), (lambda y: 14 + g * y)
v = ''.join(L((Gx(k), Gy(0)), (Gx(k), Gy(8)), MU, 1) for k in range(16)) + ''.join(L((Gx(0), Gy(k)), (Gx(15), Gy(k)), MU, 1) for k in range(9))
TG = {'A': [(1, 1), (1, 5), (3, 5)], 'P': [(4, 1), (8, 1), (4, 3)], 'Q': [(4, 4), (4, 7), (7, 7)], 'R': [(9, 1), (11, 1), (9, 6)], 'S': [(14, 1), (14, 7), (11, 7)]}


def s2(t):  # kuasa dua sisi, disusun
    return sorted((t[a][0] - t[b][0]) ** 2 + (t[a][1] - t[b][1]) ** 2 for a, b in ((0, 1), (1, 2), (0, 2)))


nis = {n: {Fr(a, b) for a, b in zip(s2(t), s2(TG['A']))} for n, t in TG.items()}
assert nis['P'] == {1} and nis['S'] == {Fr(9, 4)} and len(nis['Q']) > 1 and len(nis['R']) > 1
for n, t in TG.items():
    q = [(Gx(x), Gy(y)) for x, y in t]
    rtv = {'A': 1, 'P': 0, 'Q': 1, 'R': 0, 'S': 1}[n]
    v += RJ.poly(q, PA if n == 'A' else GR, True, 3) + T(sum(x for x, _ in q) / 3, sum(y for _, y in q) / 3 + 1, i(n), TX, 18)
v += L((Gx(13), Gy(8) + 12), (Gx(14), Gy(8) + 12), PK, 3) + T(Gx(13.5), Gy(8) + 30, '1 unit', PK, 15) + L((Gx(15) + 10, Gy(7)), (Gx(15) + 10, Gy(8)), PK, 3) + T(Gx(15) + 16, Gy(7.5), '1 unit', PK, 15, 'start')
S(s, 'CONTOH 2', 'Segi tiga yang kongruen dan serupa',
  p('Gambar rajah di sebelah menunjukkan beberapa buah segi tiga dilukis pada grid segi empat sama.')
  + p('Antara segi tiga _P_, _Q_, _R_ dan _S_, yang manakah adalah<br>(a) kongruen dengan segi tiga _A_?<br>(b) serupa dengan segi tiga _A_?<br>Berikan sebab untuk jawapan anda.')
  + pen(s, ['(a) Segi tiga _P_. Semua sisi sepadan adalah sama panjang dan semua sudut sepadan adalah sama saiz.', f'(b) Segi tiga _S_. Semua sudut sepadan adalah sama saiz dan semua nisbah sisi sepadan adalah sama, iaitu {fr(3, 2)} = {fr(6, 4)}.'], False),
  fg(546, 306, v, 'Grid dengan segi tiga A, P, Q, R dan S'))


def baji(o, a1, a2, r, col, lb, lr=None):
    """sektor sudut dari a1 ke a2 (darjah, lawan arah jam) dengan label"""
    q1, q2 = (o[0] + r * math.cos(math.radians(a1)), o[1] - r * math.sin(math.radians(a1))), (o[0] + r * math.cos(math.radians(a2)), o[1] - r * math.sin(math.radians(a2)))
    m_ = math.radians((a1 + a2) / 2); lr = lr or r * .62
    return (f'<path d="M{o[0]:.1f} {o[1]:.1f} L{q1[0]:.1f} {q1[1]:.1f} A{r} {r} 0 {1 if a2 - a1 > 180 else 0} 0 {q2[0]:.1f} {q2[1]:.1f} Z" fill="{col}" fill-opacity=".55" stroke="{col}" stroke-width="2"/>'
            + T(o[0] + lr * math.cos(m_), o[1] - lr * math.sin(m_), i(lb), TX, 19))


pp, qq, rr = 62, 48, 70
assert pp + qq + rr == 180 and 180 - rr == pp + qq
rp, rq = (0, 0), (8, 0)
P_ = isect(rp, rr, rq, 180 - qq)
r_ = R({'R': rp, 'Q': rq, 'P': P_, 'K': (-3.2, 0)}, (30, 18, 420, 220))
v = str(r_.poly('PRQ', MU3)) + L(r_.p['K'], r_.p['R'], TX, 3) + baji(r_.p['P'], 180 + rr, 360 - qq, 46, GR, 'p') + baji(r_.p['Q'], 180 - qq, 180, 50, TR, 'q') + baji(r_.p['R'], 0, rr, 46, PK, 'r') + baji(r_.p['R'], rr, 180, 40, AM, 's')
assert abs(r_.deg('RPQ') - pp) < 1e-6 and abs(r_.deg('PRK') - 110) < 1e-6
o1, o2 = (128, 372), (356, 372)
v2 = (L((40, 372), (216, 372), TX, 3) + baji(o1, 0, qq, 70, TR, 'q') + baji(o1, qq, qq + pp, 70, GR, 'p') + baji(o1, qq + pp, 180, 70, PK, 'r') + T(128, 396, '_p_ + _q_ + _r_ = 180°', TX, 17)
      + L((268, 372), (444, 372), TX, 3) + baji(o2, 180 - 110, 180 - 110 + qq, 70, TR, 'q') + baji(o2, 70 + qq, 180, 70, GR, 'p') + baji(o2, 0, 70, 70, PK, 'r') + T(356, 396, '_s_ = _p_ + _q_', TX, 17))
S(s, 'KONSEP', 'Perkaitan sudut dalam segi tiga',
  bul(s, ['Hasil tambah semua sudut pedalaman sebuah segi tiga ialah 180°.<br>' + formula('_p_ + _q_ + _r_ = 180°', c),
          'Hasil tambah sudut pedalaman dan sudut peluaran bersebelahan ialah 180°.<br>' + formula('_r_ + _s_ = 180°', c),
          'Sudut peluaran adalah sama dengan hasil tambah sudut pedalaman yang bertentangan.<br>' + formula('_s_ = _p_ + _q_', c)])
  + note('Sudut peluaran terbentuk apabila satu sisi segi tiga dipanjangkan.'),
  fg(480, 416, v + v2, 'Segi tiga dengan sudut pedalaman p, q, r dan sudut peluaran s; sudut p, q dan r yang digunting tersusun pada garis lurus'))

assert 180 - 90 - 37 == 53 and 180 - 42 == 138 and 35 + 20 == 55
C, B = (0, 0), (4, 0)
A = isect(C, 90, B, 180 - 37)
r1 = R({'A': (A[0], A[1]), 'B': C, 'C': B}, (110, 18, 170, 118)).poly('ABC', TR).rt('ABC').ang('ACB', '37°', r=28, lr=50).ang('BAC', i('x'), v=53, r=22)
O_, W_ = (0, 0), (5, 0)
U_ = pol(O_, 42, 4.6)
r2 = R({'O': O_, 'W': W_, 'U': U_, 'K': (-3.4, 0)}, (60, 180, 260, 104), rot=-12).poly('OWU', GR).seg('KO').ang('WOU', '42°', r=30, lr=52).ang('UOK', i('x'), v=138, r=22)
A, B = (0, 0), (3.4, 0)
K = (7.4, 0)
C = isect(A, 35, B, 55)
r3 = R({'A': A, 'B': B, 'C': C, 'K': K}, (60, 330, 300, 114)).poly('ABC', PK).seg('BK').ang('BAC', '35°', r=30, lr=52).ang('KBC', i('x'), v=55, r=24).ang('ACB', '', v=20, r=36)
r3.o.append(L((r3.p['C'][0] - 74, r3.p['C'][1] + 3), (r3.p['C'][0] - 31, r3.p['C'][1] + 28), MU3, 2) + T(r3.p['C'][0] - 78, r3.p['C'][1], '20°', AM, 16, 'end'))
S(s, 'CONTOH 3', 'Mencari sudut dalam segi tiga',
  p('Cari nilai _x_ bagi setiap gambar rajah di sebelah.')
  + work([('(a)', ['_x_ + 90° + 37° = 180°', '_x_ = 180° − 90° − 37°', '_x_ = 53°']),
          ('(b)', ['42° + _x_ = 180°', '_x_ = 180° − 42°', '_x_ = 138°']),
          ('(c)', ['_x_ = 35° + 20°', '_x_ = 55°'])], s, 1, 20),
  fg(420, 456, T(34, 32, '(a)', MU3, 18) + str(r1) + T(34, 184, '(b)', MU3, 18) + str(r2) + T(34, 336, '(c)', MU3, 18) + str(r3), 'Tiga segi tiga dengan sudut x: sudut tegak dan 37 darjah; sudut 42 darjah dan peluarannya; sudut 35 dan 20 darjah dengan sudut peluaran'))

assert (180 - 124) // 2 == 28 and 124 - 75 == 49 and 180 - 28 - 49 == 103 and 28 + 75 == 103
Q, S_ = (0, 0), (5, 0)
P1 = pol(Q, 124, 5)
R1 = isect(Q, 124 + 180, S_, 180 + 49)
r_ = R({'P': P1, 'Q': Q, 'S': S_, 'R': R1, 'T': pj(R1, S_, 3)}, (60, 30, 370, 280)).poly('PRS', TR).seg('QS', 'ST').tick(1, 'PQ', 'QS').ang('PQS', '124°', r=24, lr=46).ang('PRS', '75°', r=24, lr=44).ang('PST', i('y'), v=103, r=24)
r_.lab('PR').at('Q', -18, 4).at('S', 8, 24).at('T', 14, -8)
S(s, 'CONTOH 4', 'Sudut dalam gabungan segi tiga',
  p('Gambar rajah di sebelah menunjukkan sebuah segi tiga _PRS_. _Q_ terletak pada _PR_ dan _RST_ ialah garis lurus. Cari nilai _y_.')
  + work([('Segi tiga _PQS_', ['124° + ∠_QPS_ + ∠_QSP_ = 180°', '2∠_QSP_ = 180° − 124°', f'∠_QSP_ = {fr("180° − 124°", 2)} = 28°']),
          ('Segi tiga _QRS_', ['124° = 75° + ∠_RSQ_', '∠_RSQ_ = 124° − 75° = 49°']),
          ('Garis lurus _RST_', ['_y_ + 28° + 49° = 180°', '_y_ = 180° − 28° − 49°', '_y_ = 103°'])], s, 2, 19),
  stack(fg(490, 340, r_, 'Segi tiga PRS dengan titik Q pada PR, PQ sama panjang dengan QS, sudut PQS 124 darjah, sudut R 75 darjah dan sudut peluaran y di S', mw=475),
        note('Segi tiga sama kaki _PQS_ mempunyai sepasang sudut pedalaman yang sama, iaitu ∠_QPS_ = ∠_QSP_.'),
        '<div class="rv">' + note('Bagi segi tiga _PRS_, _y_ ialah sudut peluaran. Maka, _y_ = 28° + 75° = 103°.', 'Cara lain:') + '</div>'))

yb, yt = 206, 66
v = L((14, yt), (486, yt), MU, 2, '7 6') + L((14, yb), (486, yb), MU, 2, '7 6')
u = 20
for x0, apx, lb in ((60, 60, 1), (212, 246, 2), (340, 456, 3)):
    a, b, t = (x0, yb), (x0 + 100, yb), (apx, yt)
    v += RJ.poly([a, b, t], GR, True, 3)
    q = (apx, yb)
    if lb > 1:
        v += L(t, q, TX, 2.2, '6 5')
    v += RJ.rt(q, t, (q[0] + (-20 if lb == 3 else 20), yb), 12) if lb < 3 else RJ.rt(q, t, (q[0] + 20, yb), 12)
    v += T((a[0] + b[0]) / 2, yb + 20, i('b'), TX, 19)
    if lb == 1:
        v += T(a[0] - 14, 136, i('a'), TX, 19) + T(126, 128, i('c'), TX, 19)
    elif lb == 2:
        v += T(218, 136, i('a'), TX, 19) + T(292, 128, i('c'), TX, 19) + T(258, 160, i('h'), PK, 19)
    else:
        v += T(384, 128, i('a'), TX, 19) + T(434, 152, i('c'), TX, 19) + T(470, 136, i('h'), PK, 19)
v += L((26, yt), (26, yb), PK, 2.5) + GF.head((26, yt), (26, yb), PK, 2.5, 9) + GF.head((26, yb), (26, yt), PK, 2.5, 9) + T(14, 136, i('h'), PK, 19) + T(250, 30, 'Tapak dan tinggi yang sama', MU3, 17)
S(s, 'RUMUS', 'Perimeter dan luas segi tiga',
  de(s, '<b>Perimeter segi tiga</b> = Hasil tambah ketiga-tiga sisi<br>= _a_ + _b_ + _c_')
  + de(s, f'<b>Luas segi tiga</b> = {H} × tapak × tinggi<br>= {H}_bh_')
  + bul(s, ['Tinggi, _h_, mestilah serenjang dengan tapak, _b_.', 'Tinggi boleh berada di dalam atau di luar segi tiga.'])
  + note('Ketiga-tiga segi tiga di sebelah memberikan luas yang sama kerana tapak dan tingginya sama. Perimeternya berbeza.'),
  fg(500, 246, v, 'Tiga segi tiga dengan tapak b dan tinggi h yang sama: tinggi pada sisi, di dalam dan di luar segi tiga'))

aP, aL, bP, bL = D('3') + 2 * D('2.5'), Fr(1, 2) * 3 * 2, 3 * D('2.6'), Fr(1, 2) * D('2.6') * D('2.25')
assert (aP, aL, bP, bL) == (8, 3, D('7.8'), D('2.925')) and (aL * 200, aP * 60, bL * 200, bP * 60) == (600, 480, 585, 468) and 600 + 480 == 1080 and 585 + 468 == 1053
r1 = R({'A': (0, 0), 'B': (3, 0), 'C': (1.5, 2), 'E': (0, 2)}, (76, 22, 150, 100)).poly('ABC', TR).tick(1, 'AC', 'BC').dim('AE', '2 m', off=12).dim('AB', '3 m', off=12)
r1.o.append(T(r1.p['C'][0] + 62, (r1.p['C'][1] + r1.p['B'][1]) / 2 - 4, '2.5 m', TX, 17, 'start'))
A, B, C = sss(2.6, 2.6, 2.6)
r2 = R({'A': A, 'B': B, 'C': C, 'E': (0, C[1])}, (76, 22, 150, 100), k=50).poly('ABC', PA).tick(1, 'AC', 'BC').dim('AE', '2.25 m', off=12).dim('AB', '2.6 m', off=12)
r2.tick(1, 'AB')
S(s, 'CONTOH 5', 'Penyelesaian masalah: kos papan tanda', '', '', col2(
    p('Sebuah majlis daerah ingin mendirikan papan tanda amaran di semua kawasan air terjun. Jadual di bawah menunjukkan dua reka bentuk papan tanda yang ditawarkan oleh dua buah syarikat. Kos bahan papan tanda ialah RM200 per m² dan kos bingkai keluli ialah RM60 per m. Tentukan syarikat yang akan dipilih jika majlis daerah melaksanakan langkah penjimatan.').replace('sl-p"', 'sl-p sm"'),
    grid(2, table(['Ciri-ciri', 'Syarikat Cahaya', 'Syarikat Damai'], [
        ['Reka bentuk', fg(300, 162, r1, 'Segi tiga sama kaki tapak 3 m, tinggi 2 m, sisi 2.5 m', False, 275), fg(300, 162, r2, 'Segi tiga sama sisi 2.6 m, tinggi 2.25 m', False, 275)],
        ['Bentuk', 'Segi tiga sama kaki', 'Segi tiga sama sisi']], c, 17),
        table(['Ciri-ciri', 'Syarikat Cahaya', 'Syarikat Damai'], [
            ['Perimeter', '3 + 2.5 + 2.5 = 8 m', '2.6 + 2.6 + 2.6 = 7.8 m'],
            ['Luas', f'{H}(3)(2) = 3 m²', f'{H}(2.6)(2.25) = 2.925 m²'],
            ['Kos papan', '3 × 200 = RM600', '2.925 × 200 = RM585'],
            ['Kos bingkai', '8 × 60 = RM480', '7.8 × 60 = RM468'],
            ['Jumlah kos', '600 + 480 = RM1 080', '585 + 468 = RM1 053']], c, 17, rvrows=range(5)), tpl='45fr 55fr'),
    ans('Maka, Syarikat Damai akan dipilih kerana kos yang lebih rendah.')))

# =====================================================================
# 7.2 TEOREM PYTHAGORAS
# =====================================================================
s = '7.2'
c = COL[s]

r0 = R({'A': (0, 5), 'B': (0, 0), 'C': (9, 0)}, (90, 26, 320, 130)).poly('ABC', TR).rt('ABC', z=16).seg('AC', col=PK, w=6)
r0.o.append(T(300, 66, 'Hipotenus', PK, 19, 'start') + GF.arrow((116, 134), (206, 98), AM, 4))
r1 = R({'P': (0, 0), 'Q': (6, 0), 'R': (6, 4)}, (44, 256, 160, 100)).poly('PQR', GR).rt('PQR').lab('PQR')
r2 = R({'K': (0, 0), 'L': pol((0, 0), 50, 5 * math.cos(math.radians(50))), 'M': (5, 0)}, (290, 262, 164, 90)).poly('KLM', PU).rt('KLM').lab('KLM')
S(s, 'DEFINISI DAN CONTOH 6', 'Mengenal pasti hipotenus',
  de(s, '<b>Hipotenus</b> ialah sisi yang terpanjang dalam segi tiga bersudut tegak. Sisi tersebut sentiasa bertentangan dengan sudut tegak.')
  + p('<b>CONTOH 6</b> Kenal pasti hipotenus bagi setiap segi tiga bersudut tegak yang berikut.')
  + pen(s, ['(a) _PR_ ialah hipotenus. Sisi _PR_ bertentangan dengan sudut tegak _Q_.', '(b) _KM_ ialah hipotenus. Sisi _KM_ bertentangan dengan sudut tegak _L_.'], False),
  stack(fg(500, 392, str(r0) + L((20, 196), (480, 196), '#22304A', 2) + T(40, 222, '(a)', MU3, 18) + str(r1) + T(282, 222, '(b)', MU3, 18) + str(r2), 'Hipotenus bertentangan dengan sudut tegak; segi tiga PQR bersudut tegak di Q dan segi tiga KLM bersudut tegak di L'), note('Cari sudut tegak dahulu. Sisi yang tidak menyentuh bucu sudut tegak itu ialah hipotenus.', 'Tip:')))

A, B, C = (0, 3), (0, 0), (4, 0)
r_ = R({'A': A, 'B': B, 'C': C, 'D': (-3, 3), 'E': (-3, 0), 'F': (0, -4), 'G': (4, -4), 'H': (3, 7), 'I': (7, 4)}, (20, 12, 440, 396))


def petak(P0, P1, P2, n, col):
    """segi empat sama n x n petak dengan sisi P0P1 dan P0P2"""
    o = RJ.poly([P0, P1, (P1[0] + P2[0] - P0[0], P1[1] + P2[1] - P0[1]), P2], col, True, 3)
    for k in range(1, n):
        f_ = k / n
        for a, b in ((P1, P2), (P2, P1)):
            q = (P0[0] + (a[0] - P0[0]) * f_, P0[1] + (a[1] - P0[1]) * f_)
            o += L(q, (q[0] + b[0] - P0[0], q[1] + b[1] - P0[1]), col, 1.4)
    return o


for a, b in (('AD', 3), ('AB', 3), ('BE', 3), ('BF', 4), ('BC', 4), ('AH', 5), ('AC', 5), ('HI', 5), ('CI', 5)):
    assert abs(r_.len(a) - b) < 1e-9
Z = r_.p
v = petak(Z['A'], Z['D'], Z['B'], 3, PA) + petak(Z['B'], Z['F'], Z['C'], 4, GR) + petak(Z['A'], Z['H'], Z['C'], 5, AM) + str(r_.poly('ABC', TX).rt('ABC', z=12))
cen = lambda *n: (sum(Z[q][0] for q in n) / len(n), sum(Z[q][1] for q in n) / len(n))
for ns, t, cl in (('ADBE', '9', PA), ('BCFG', '16', GR), ('ACHI', '25', AM)):
    q = cen(*ns); v += f'<circle cx="{q[0]:.1f}" cy="{q[1]:.1f}" r="21" fill="{NAV}" stroke="{cl}" stroke-width="2.5"/>' + T(q[0], q[1] + 1, t, cl, 20)
for ab, t in (('AB', '_b_ = 3'), ('BC', '_a_ = 4'), ('AC', '_c_ = 5')):
    q = mid(Z[ab[0]], Z[ab[1]])
    v += T(q[0] + (30 if ab == 'AB' else 0 if ab == 'BC' else -16), q[1] + (12 if ab == 'AB' else -13 if ab == 'BC' else 14), t, TX, 14) if ab != 'AC' else ''
v += T(Z['A'][0] - 6, Z['A'][1] - 20, '', TX) + T(Z['C'][0] + 14, Z['C'][1] + 22, '_c_ = 5 (hipotenus)', PK, 16, 'start')
v += L(Z['A'], Z['C'], PK, 5)
assert 9 + 16 == 25
S(s, 'KONSEP', 'Teorem Pythagoras',
  p('Segi empat sama dibina pada setiap sisi segi tiga bersudut tegak yang bersisi 3 unit, 4 unit dan 5 unit.')
  + bul(s, [f'<span style="color:{PA}">Luas = 3² = 9 petak</span>', f'<span style="color:{GR}">Luas = 4² = 16 petak</span>', f'<span style="color:{AM}">Luas = 5² = 25 petak</span>', 'Didapati 25 = 9 + 16, iaitu 5² = 4² + 3².'])
  + de(s, 'Perkaitan antara sisi-sisi _a_, _b_ dan _c_ bagi sebuah segi tiga bersudut tegak ditulis sebagai<br><span style="font-size:1.35em;font-weight:800">_c_² = _a_² + _b_²</span><br>dengan _c_ ialah hipotenus. Perkaitan ini dikenali sebagai <b>teorem Pythagoras</b>.'),
  fg(520, 420, v, 'Segi tiga bersudut tegak 3, 4, 5 dengan segi empat sama 9, 16 dan 25 petak pada setiap sisi'))

assert 13 ** 2 == 5 ** 2 + 12 ** 2
r1 = R({'A': (0, 0), 'B': (4.1, -2.46), 'C': (5.576, 0)}, (60, 40, 360, 150)).poly('ABC', PA).rt('ABC').side('AC', i('k')).side('AB', i('m')).side('BC', i('n'))
r2 = R({'X': (0, 5), 'Y': (12, 5), 'Z': (12, 0)}, (70, 40, 330, 150)).poly('XYZ', GR).rt('XYZ').side('XY', '12 cm').side('YZ', '5 cm', off=12).side('XZ', '13 cm').lab('XYZ')
S(s, 'CONTOH 7', 'Menulis perkaitan antara sisi', '', '', col2(
    p('Tuliskan perkaitan antara sisi bagi setiap segi tiga bersudut tegak yang berikut.'),
    grid(2, stack(p('<b>(a)</b>'), fg(480, 220, r1, 'Segi tiga bersudut tegak dengan sisi m, n dan hipotenus k', mw=520), work([('', ['Hipotenus ialah _k_.', '_k_² = _m_² + _n_²'])], s, 1, 21)),
         stack(p('<b>(b)</b>'), fg(480, 220, r2, 'Segi tiga bersudut tegak XYZ dengan sisi 12 cm, 5 cm dan hipotenus 13 cm', mw=520), work([('', ['Hipotenus ialah _XZ_ = 13 cm.', '13² = 5² + 12²'])], s, 1, 21)), gap=26)))

for a, b, h in ((5, 12, 13), (10, 24, 26), (15, 36, 39), (7, 24, 25), (3, 4, 5), (9, 40, 41)):
    assert a * a + b * b == h * h
v = ''
for k, x in ((1, 34), (2, 128), (3, 294)):
    r_ = R({'A': (0, 5 * k), 'B': (0, 0), 'C': (12 * k, 0)}, (x, 40 + 90 - 30 * k, 72 * k * .86, 30 * k * .86), k=6 * .86)
    # selaraskan tapak
    dy = 128 - r_.p['B'][1]
    r_.p = {n: (a, b + dy) for n, (a, b) in r_.p.items()}
    v += str(r_.poly('ABC', AM).rt('ABC', z=8 if k == 1 else 11).side('AB', str(5 * k), off=12, size=16).side('BC', str(12 * k), off=16, size=16).side('AC', str(13 * k), off=13, size=16))
    v += T((r_.p['B'][0] + r_.p['C'][0]) / 2, 172, ('Asal', 'Sisi didarab 2', 'Sisi didarab 3')[k - 1], MU3, 15)
S(s, 'DEFINISI', 'Trirangkap Pythagoras',
  de(s, '<b>Trirangkap Pythagoras</b> ialah set 3 nombor bulat (_a_, _b_, _c_) yang memuaskan teorem Pythagoras _a_² + _b_² = _c_².')
  + p('Kita boleh menggandakan satu trirangkap Pythagoras untuk mendapat trirangkap Pythagoras yang lain.')
  + table(['Trirangkap', '_a_² + _b_²', '_c_²'], [['5, 12, 13', '25 + 144 = 169', '13² = 169'], ['10, 24, 26', '100 + 576 = 676', '26² = 676'], ['15, 36, 39', '225 + 1 296 = 1 521', '39² = 1 521']], c, 19, rvrows=range(3)),
  stack(fg(500, 190, v, 'Segi tiga 5, 12, 13 digandakan 2 dan 3'),
        p('<b>Menentukan trirangkap daripada nombor ganjil</b>'),
        work([('', ['Pilih satu nombor ganjil: 7', 'Kuasa dua: 7² = 49', 'Bahagi dengan 2: 49 ÷ 2 = 24.5', '24.5 berada di antara 24 dan 25.', 'Trirangkap: 7, 24, 25 &nbsp; kerana &nbsp; 7² + 24² = 25²'])], s, 1, 19)))
assert 7 ** 2 / 2 == 24.5 and 5 ** 2 + 144 == 169 and 225 + 1296 == 1521


def aks(th, cl, rtg):
    r_ = R({'V': (0, 0), 'A': (5, 0), 'B': pol((0, 0), th, 4)}, (50, 22, 260, 124), rot=0).poly('VAB', cl).side('VA', i('a')).side('VB', i('b')).side('AB', i('c'), col=PK)
    r_.seg('AB', col=PK, w=5)
    assert r_.len('AB') > 5 and (r_.len('AB') ** 2 - 41 > .01) == (th > 90) and (r_.len('AB') ** 2 - 41 < -.01) == (th < 90)
    return r_.rt('AVB', z=16) if rtg else r_.ang('AVB', col=AM, r=24)


syr = lambda q, j: f'<div style="text-align:center;font-size:21px;font-weight:800;margin:2px 0 4px">Jika _c_² {q} _a_² + _b_²,</div>maka sudut yang bertentangan dengan sisi _c_ ialah <b>{j}</b>.'
S(s, 'KONSEP', 'Akas teorem Pythagoras', '', '', col2(
    p('Bandingkan _c_² dengan _a_² + _b_², dengan keadaan _c_ ialah sisi terpanjang segi tiga itu.'),
    grid(3, kad('Segi tiga bersudut tirus', GR, fg(360, 176, aks(72, GR, 0), 'Segi tiga bersudut tirus dengan sisi terpanjang c', False, 330), syr('&lt;', 'sudut tirus'), 19),
         kad('Segi tiga bersudut tegak', TR, fg(360, 176, aks(90, TR, 1), 'Segi tiga bersudut tegak dengan hipotenus c', False, 330), syr('=', 'sudut tegak'), 19),
         kad('Segi tiga bersudut cakah', PA, fg(360, 176, aks(120, PA, 0), 'Segi tiga bersudut cakah dengan sisi terpanjang c', False, 330), syr('&gt;', 'sudut cakah'), 19)),
    de(s, '<b>Akas teorem Pythagoras:</b> Jika _c_² = _a_² + _b_², maka sudut bertentangan dengan sisi _c_ ialah sudut tegak (90°).')))

assert 14 ** 2 == 196 > 8 ** 2 + 11 ** 2 == 185 and D('6.5') ** 2 + 81 == D('123.25') > 100 and D('7.5') ** 2 + 100 == D('156.25') == D('12.5') ** 2


def seg3(ab, bc, ca, n, cl, rot, aria):
    A, B, C = sss(ab, bc, ca)
    r_ = R({n[0]: A, n[1]: B, n[2]: C}, (70, 28, 220, 134), rot=rot).poly(n, cl)
    for q, u in ((n[0] + n[1], ab), (n[1] + n[2], bc), (n[0] + n[2], ca)):
        r_.side(q, f'{u:g} cm', size=16)
    return fg(360, 190, r_.lab(n), aria, True, 285)


S(s, 'CONTOH 8', 'Menentukan jenis segi tiga', '', '', col2(
    p('Tentukan jenis segi tiga bagi setiap yang berikut. Berikan sebab untuk jawapan anda.'),
    grid(3, stack(p('<b>(a)</b>'), seg3(8, 11, 14, 'ABC', PA, 6, 'Segi tiga ABC bersisi 8, 11 dan 14 cm'),
                  work([('', ['Sisi terpanjang ialah _AC_. Maka, 14² = 196.', 'Hasil tambah kuasa dua bagi dua sisi lain', '= 8² + 11²', '= 64 + 121 = 185', '196 &gt; 185, jadi _ABC_ ialah segi tiga bersudut <b>cakah</b>.'])], s, 1, 18)),
         stack(p('<b>(b)</b>'), seg3(9, 10, 6.5, 'KLM', GR, 0, 'Segi tiga KLM bersisi 9, 10 dan 6.5 cm'),
               work([('', ['Sisi terpanjang ialah _LM_. Maka, 10² = 100.', 'Hasil tambah kuasa dua bagi dua sisi lain', '= 6.5² + 9²', '= 42.25 + 81 = 123.25', '100 &lt; 123.25, jadi _KLM_ ialah segi tiga bersudut <b>tirus</b>.'])], s, 1, 18)),
         stack(p('<b>(c)</b>'), seg3(12.5, 7.5, 10, 'PQR', TR, -6, 'Segi tiga PQR bersisi 12.5, 7.5 dan 10 cm'),
               work([('', ['Sisi terpanjang ialah _PQ_. Maka, 12.5² = 156.25.', 'Hasil tambah kuasa dua bagi dua sisi lain', '= 10² + 7.5²', '= 100 + 56.25 = 156.25', 'Jadi, _PQR_ ialah segi tiga bersudut <b>tegak</b>.'])], s, 1, 18)))))

assert 15 ** 2 + 8 ** 2 == 289 == 17 ** 2 and 37 ** 2 - 12 ** 2 == 1369 - 144 == 1225 == 35 ** 2
r1 = R({'A': (0, 0), 'B': (15, 0), 'C': (15, 8)}, (60, 24, 330, 140)).poly('ABC', GR).rt('ABC').side('AB', '15 cm').side('BC', '8 cm', off=12).side('AC', i('x'))
r2 = R({'A': (0, 0), 'B': (0, 12), 'C': (35, 0)}, (60, 24, 360, 140), rot=8).poly('ABC', TR).side('AB', '12 cm', off=12).side('AC', i('x')).side('BC', '37 cm')
r2.rt('BAC')
S(s, 'CONTOH 9', 'Mencari panjang sisi yang tidak diketahui', '', '', col2(
    p('Cari nilai _x_ dalam setiap gambar rajah yang berikut.'),
    grid(2, stack(p('<b>(a)</b>'), fg(480, 200, r1, 'Segi tiga bersudut tegak dengan sisi 15 cm, 8 cm dan hipotenus x', mw=400), work([('', ['_x_² = 15² + 8²', '_x_² = 225 + 64', '_x_² = 289', f'_x_ = {sq(289)}', '_x_ = 17 cm'])], s, 1, 20)),
         stack(p('<b>(b)</b>'), fg(480, 200, r2, 'Segi tiga bersudut tegak dengan sisi 12 cm, x dan hipotenus 37 cm', mw=400), work([('', ['37² = 12² + _x_²', '1 369 = 144 + _x_²', '_x_² = 1 369 − 144 = 1 225', f'_x_ = {sq("1 225")}', '_x_ = 35 cm'])], s, 1, 20)), gap=26)))

assert 6 ** 2 + 8 ** 2 == 100 and 24 ** 2 + 100 == 676 == 26 ** 2 and 17 ** 2 - 8 ** 2 == 225 == 15 ** 2 and 15 - 4 == 11 and 2 * 121 == 242 and round(242 ** .5, 2) == 15.56
A, B, D_ = (0, 0), (6, 0), (0, 8)
r1 = R({'A': A, 'B': B, 'D': D_, 'C': (6 + 24 * .8, 24 * .6)}, (70, 24, 330, 170)).poly('ABCD', AM).seg('BD').rt('DAB', 'DBC').side('AB', '6 cm').side('AD', '8 cm').side('BC', '24 cm').lab('ACD').at('B', 12, 14)
r2 = R({'A': (-8, 0), 'B': (0, 0), 'C': (11, 0), 'D': (0, 11), 'E': (0, 15)}, (70, 24, 300, 178)).poly('ABE', AM).poly('BCD', PA)
r2.rt('EBA', 'DBC').tick(2, 'BD', 'BC').side('AE', '17 cm', ref=r2.p['C']).at('A', -14, 4).at('B', 0, 18).at('C', 14, 4).at('E', 0, -14).at('D', -13, 4)
r2.dim('AB', '8 cm', off=30, ref=r2.p['D']).dim('ED', '4 cm', off=14, ref=r2.p['A'])
S(s, 'CONTOH 10', 'Gabungan dua segi tiga bersudut tegak', '', '', col2(
    p('Cari panjang sisi _CD_ dalam setiap gambar rajah yang berikut.'),
    grid(2, stack(p('<b>(a)</b>'), fg(480, 222, r1, 'Segi tiga ABD bersudut tegak di A dan segi tiga BCD bersudut tegak di B', mw=430),
                  work([('', ['_BD_² = _AB_² + _AD_²', '_BD_² = 6² + 8² = 100']), ('', ['_CD_² = _BC_² + _BD_²', '_CD_² = 24² + 100 = 676', f'_CD_ = {sq(676)} = 26 cm'])], s, 2, 18)),
         stack(p('<b>(b)</b>'), fg(480, 260, r2, 'Segi tiga ABE dan segi tiga BCD bersudut tegak di B dengan BD sama panjang BC', mw=370),
               work([('', ['_AE_² = _AB_² + _BE_²', '_BE_² = 17² − 8² = 225', f'_BE_ = {sq(225)} = 15 cm', '_BD_ = 15 − 4 = 11 cm']), ('', ['_CD_² = _BC_² + _BD_²', '_CD_² = 11² + 11² = 242', f'_CD_ = {sq(242)}', '_CD_ ≈ 15.56 cm'])], s, 2, 18)), gap=26)))

assert 30 ** 2 - 24 ** 2 == 324 == 18 ** 2 and 50 ** 2 - 24 ** 2 == 1924 and round(1924 ** .5, 2) == 43.86 and D('43.86') - 18 == D('25.86') and 24 ** 2 + 20 ** 2 == 976 > 31 ** 2 == 961
BD = 1924 ** .5


def menara(names, E=False):
    r_ = R({'A': (0, 24), 'B': (0, 0), 'C': (18, 0), 'D': (BD, 0), 'E': (-20, 0)}, (40, 30, 420, 160))
    x0, y0 = r_.p['E'][0] - 24, r_.p['B'][1]
    r_.o.append(f'<rect x="{x0:.1f}" y="{y0:.1f}" width="{r_.p["D"][0] - x0 + 24:.1f}" height="9" fill="{GR}" fill-opacity=".45"/>')
    r_.seg('AB', col=MU3, w=9).seg('ED', col=TX, w=2.5)
    r_.ref = (r_.p['C'][0], r_.p['A'][1] + 60)
    if E:
        r_.seg('AE', col=PK, w=4, dash='9 6').rt('ABE')
        r_.at('E', 0, 26)
    r_.seg('AC', 'AD', col=AM, w=4).rt('ABC').dot('A', 'B', 'C', 'D')
    r_.at('A', 0, -17).at('B', 0, 26).at('C', 0, 26).at('D', 0, 26)
    return r_


m1 = menara('ABCD')
m1.o.append(T(m1.p['A'][0] - 14, 118, '24 m', TX, 17, 'end') + T((m1.p['A'][0] + m1.p['C'][0]) / 2 + 16, 118, '30 m', AM, 17, 'start') + T((m1.p['A'][0] + m1.p['D'][0]) / 2 + 26, 96, '50 m', AM, 17, 'start'))
S(s, 'CONTOH 11', 'Penyelesaian masalah: kabel menara',
  p('Gambar rajah di sebelah menunjukkan sebuah menara telekomunikasi menegak yang disambungkan kepada dua kabel keluli.')
  + p('Diberi bahawa tinggi menara _AB_ ialah 24 m, panjang bagi dua kabel keluli, _AC_ dan _AD_ masing-masing ialah 30 m dan 50 m.')
  + p('(a) Cari jarak, dalam m, di antara titik _C_ dan titik _D_.')
  + p('(b) Puan Kavitha, seorang jurutera, mencadangkan penggunaan kabel keluli sepanjang 31 m untuk menyambungkan titik _A_ dan titik _E_ bagi memperkukuh menara itu. Jika jarak di antara titik _E_ dan titik _B_ ialah 20 m, tentukan sama ada panjang kabel itu mencukupi.'),
  stack(fg(500, 226, m1, 'Menara AB dengan kabel AC dan AD ke tanah'),
        work([('(a) Segi tiga _ABC_', ['_AC_² = _AB_² + _BC_²', '_BC_² = 30² − 24²', '_BC_² = 324', f'_BC_ = {sq(324)} = 18 m']), ('Segi tiga _ABD_', ['_AD_² = _AB_² + _BD_²', '_BD_² = 50² − 24²', '_BD_² = 1 924', f'_BD_ = {sq("1 924")} ≈ 43.86 m'])], s, 2, 18),
        ans('_CD_ = _BD_ − _BC_ ≈ 43.86 − 18 = 25.86 m')))
m2 = menara('ABCDE', True)
m2.o.append(T(m2.p['A'][0] + 14, 128, '24 m', TX, 17, 'start') + T((m2.p['A'][0] + m2.p['E'][0]) / 2 - 12, 96, '31 m?', PK, 17, 'end') + T((m2.p['B'][0] + m2.p['E'][0]) / 2, m2.p['B'][1] + 26, '20 m', TX, 17))
S(s, 'CONTOH 11', 'Kabel menara (sambungan)',
  p('(b) Kabel keluli yang dicadangkan ialah 31 m dan jarak di antara titik _E_ dan titik _B_ ialah 20 m. Tentukan sama ada panjang kabel itu mencukupi.')
  + work([('(b)', ['_AB_² + _BE_² = 24² + 20²', '= 576 + 400', '= 976', 'Bagi kabel keluli 31 m, 31² = 961.', '961 &lt; 976, iaitu 31² &lt; _AB_² + _BE_²'])], s, 1, 21)
  + ans('Tidak cukup kerana 31² &lt; _AB_² + _BE_². Kabel keluli 31 m tidak cukup panjang untuk menyambungkan titik _A_ dan titik _E_ supaya menara kekal tegak, iaitu ∠_ABE_ = 90°.'),
  stack(fg(500, 236, m2, 'Menara AB dengan kabel cadangan AE'), '<div class="rv">' + note(f'Panjang kabel _AE_ yang diperlukan ialah {sq(976)} ≈ 31.24 m.', 'Semak:') + '</div>'))
assert round(976 ** .5, 2) == 31.24

# =====================================================================
# 7.3 SISI EMPAT
# =====================================================================
s = '7.3'
c = COL[s]


def bentuk(nm, box, cl, tanda=True, k=None, L_=False):
    """enam sisi empat dengan tanda yang betul; ABCD lawan arah jam bermula kiri bawah"""
    if nm == 'tepat':
        q = {'A': (0, 0), 'B': (7, 0), 'C': (7, 4), 'D': (0, 4)}
    elif nm == 'sama':
        q = {'A': (0, 0), 'B': (5, 0), 'C': (5, 5), 'D': (0, 5)}
    elif nm == 'selari':
        q = {'A': (0, 0), 'B': (6.5, 0), 'C': (8.5, 4), 'D': (2, 4)}
    elif nm == 'rombus':
        q = {'A': (-4, 0), 'B': (0, -2.7), 'C': (4, 0), 'D': (0, 2.7)}
    elif nm == 'lelayang':
        q = {'A': (-2.5, 0), 'B': (0, -2.7), 'C': (5.5, 0), 'D': (0, 2.7)}
    else:
        q = {'A': (0, 0), 'B': (7.5, 0), 'C': (5.4, 4), 'D': (1.6, 4)}
    r_ = R(q, box, k=k).poly('ABCD', cl)
    if tanda:
        if nm == 'tepat':
            r_.tick(1, 'AB', 'DC').tick(2, 'AD', 'BC').rt('DAB', 'ABC', 'BCD', 'CDA', z=11)
        elif nm == 'sama':
            r_.tick(1, 'AB', 'DC', 'AD', 'BC').rt('DAB', 'ABC', 'BCD', 'CDA', z=11)
        elif nm == 'selari':
            r_.tick(1, 'AB', 'DC', t=.36).par(1, 'AB', 'DC', t=.6).tick(2, 'AD', 'BC', t=.38).par(2, 'AD', 'BC', t=.68).ang('DAB', r=17).ang('BCD', r=17).ang('ABC', n=2, r=13).ang('CDA', n=2, r=13)
        elif nm == 'rombus':
            r_.tick(1, 'AB', 'BC', 'CD', 'DA').ang('DAB', r=17).ang('BCD', r=17).ang('ABC', n=2, r=13).ang('CDA', n=2, r=13)
        elif nm == 'lelayang':
            r_.tick(1, 'AB', 'AD').tick(2, 'BC', 'CD').ang('ABC', r=15).ang('CDA', r=15)
        else:
            r_.par(1, 'AB', 'DC')
    return r_


NM = {'selari': 'Segi empat selari', 'tepat': 'Segi empat tepat', 'sama': 'Segi empat sama', 'rombus': 'Rombus', 'lelayang': 'Lelayang', 'trapezium': 'Trapezium'}
CL = {'selari': GR, 'tepat': TR, 'sama': PU, 'rombus': PA, 'lelayang': PK, 'trapezium': AM}
sf = {'selari': ul('Dua pasang sisi yang selari dan sama panjang.', 'Dua pasang sudut bertentangan yang sama nilai.'),
      'tepat': ul('Dua pasang sisi yang sama panjang.', 'Semua sudut pedalaman ialah 90°.'),
      'sama': ul('Semua sisi adalah sama panjang.', 'Semua sudut pedalaman ialah 90°.'),
      'rombus': ul('Semua sisi adalah sama panjang.', 'Dua pasang sudut bertentangan yang sama nilai.'),
      'lelayang': ul('Dua pasang sisi bersebelahan yang sama panjang.', 'Sepasang sudut bertentangan yang sama nilai.'),
      'trapezium': ul('Sepasang sisi bertentangan yang selari.')}
S(s, 'SIFAT', 'Sifat sisi dan sudut bagi sisi empat', '', '', col2(
    grid(3, *[kad(NM[n], CL[n], fg(180, 130, bentuk(n, (12, 14, 156, 102), CL[n]), NM[n] + ' bertanda', False), sf[n], 16.5, True, '37fr 63fr') for n in ('selari', 'tepat', 'sama', 'rombus', 'lelayang', 'trapezium')]),
    note('Sisi yang bertanda sengkang sama adalah sama panjang. Sisi yang bertanda anak panah sama adalah selari.', 'Tanda:')))

v = (f'<rect x="8" y="10" width="504" height="290" rx="18" fill="{GR}" fill-opacity=".08" stroke="{GR}" stroke-width="3.5"/>' + T(260, 34, 'Segi empat selari', GR, 18)
     + f'<ellipse cx="184" cy="172" rx="160" ry="112" fill="{TR}" fill-opacity=".12" stroke="{TR}" stroke-width="3.5"/><ellipse cx="336" cy="172" rx="160" ry="112" fill="{PA}" fill-opacity=".12" stroke="{PA}" stroke-width="3.5"/>'
     + T(104, 116, 'Segi empat', TR, 16) + T(104, 135, 'tepat', TR, 16) + str(bentuk('tepat', (56, 156, 94, 58), TR)) + T(420, 125, 'Rombus', PA, 16) + str(bentuk('rombus', (370, 146, 104, 76), PA))
     + T(260, 116, 'Segi empat', PU, 16) + T(260, 135, 'sama', PU, 16) + str(bentuk('sama', (228, 156, 64, 64), PU))
     + f'<rect x="8" y="314" width="244" height="96" rx="16" fill="{AM}" fill-opacity=".08" stroke="{AM}" stroke-width="3"/>' + T(70, 362, 'Trapezium', AM, 16) + str(bentuk('trapezium', (128, 330, 110, 64), AM))
     + f'<rect x="268" y="314" width="244" height="96" rx="16" fill="{PK}" fill-opacity=".08" stroke="{PK}" stroke-width="3"/>' + T(326, 362, 'Lelayang', PK, 16) + str(bentuk('lelayang', (384, 328, 112, 68), PK)))
S(s, 'RUMUSAN', 'Gambar rajah Venn bagi sisi empat',
  p('Segi empat tepat, segi empat sama dan rombus juga ialah segi empat selari kerana mempunyai dua pasang sisi yang selari dan sama panjang.')
  + bul(s, ['Segi empat tepat dan segi empat sama: semua sudut pedalaman ialah 90°.', 'Segi empat sama dan rombus: semua sisi adalah sama panjang.', 'Segi empat sama mempunyai sifat kedua-duanya. Maka, segi empat sama berada di kawasan yang bertindih.'])
  + note('Setiap segi empat sama ialah segi empat tepat, tetapi segi empat tepat tidak semestinya segi empat sama.'),
  fg(520, 420, v, 'Gambar rajah Venn: segi empat tepat dan rombus di dalam segi empat selari, bertindih pada segi empat sama; trapezium dan lelayang berasingan'))


def pepen(nm, box):
    r_ = bentuk(nm, box, CL[nm], False)
    A, B, C, D__ = (r_.m[q] for q in 'ABCD')
    d1, d2 = math.degrees(math.atan2(C[1] - A[1], C[0] - A[0])), math.degrees(math.atan2(D__[1] - B[1], D__[0] - B[0]))
    O = isect(A, d1, B, d2)
    r_.m['O'] = O
    a, b = r_.p['A'], r_.p['C']
    t = math.dist(A, O) / math.dist(A, C)
    r_.p['O'] = (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
    r_.seg('AC', 'BD', w=2.4, dash='6 5')
    if nm in ('tepat', 'sama'):
        r_.tick(1, 'AO', 'OC', 'BO', 'OD')
    if nm in ('selari', 'rombus'):
        r_.tick(1, 'AO', 'OC').tick(2, 'BO', 'OD')
    if nm == 'lelayang':
        r_.tick(1, 'BO', 'OD')
        assert abs(r_.len('AO') - r_.len('OC')) > 1
    if nm in ('sama', 'rombus', 'lelayang'):
        r_.rt('COD', z=10, col=PK)
    return r_


pj_ = {'selari': ('Saling membahagi dua sama.', '0'), 'tepat': ('Sama panjang dan saling membahagi dua sama.', '2'), 'sama': ('Sama panjang, saling membahagi dua sama dan bersilang secara serenjang.', '4'),
       'rombus': ('Saling membahagi dua sama dan bersilang secara serenjang.', '2'), 'lelayang': ('Bersilang secara serenjang. Satu pepenjuru sahaja dibahagi dua sama.', '1'), 'trapezium': ('Tidak mempunyai ciri khas.', '0; trapezium sama kaki: 1')}
S(s, 'SIFAT', 'Pepenjuru dan paksi simetri bagi sisi empat', '', '', col2(
    grid(3, *[kad(NM[n], CL[n], fg(180, 130, pepen(n, (12, 14, 156, 102)), 'Pepenjuru ' + NM[n], False), f'{pj_[n][0]}<br><b>Paksi simetri = {pj_[n][1]}</b>', 17, True, '46fr 54fr') for n in ('selari', 'tepat', 'sama', 'rombus', 'lelayang', 'trapezium')]),
    note('Garis putus-putus ialah pepenjuru, iaitu garis yang menyambungkan dua bucu yang bertentangan.', 'Petunjuk:')))


def trapz(nm, box, k, cl, rot=0, tk=False):
    A, B, C, D__ = (0, 0), (8, 0), (5.2, 4.2), (1.6, 4.2)
    n = dict(zip(nm, (A, B, C, D__)))
    r_ = R(n, box, rot=rot, k=k).poly(nm, cl)
    a, b, c_, d = nm
    for q, w, z in ((d + a + b, 1, PK), (a + b + c_, 2, AM), (b + c_ + d, 3, TR), (c_ + d + a, 4, GR)):
        r_.ang(q, n=w, r=12, col=z)
    if tk:
        r_.tick(1, a + b).tick(2, b + c_).tick(3, c_ + d).tick(4, d + a)
    return r_.lab(nm)


v1 = str(trapz('ABCD', (20, 40, 200, 100), 19, AM, tk=True)) + str(trapz('EFGH', (270, 22, 170, 154), 19, AM, rot=-90, tk=True))
v2 = str(trapz('ABCD', (10, 30, 180, 130), 19, PU)) + str(trapz('PQRS', (214, 26, 240, 130), 28.5, PU))
S(s, 'DEFINISI', 'Sisi empat kongruen dan serupa',
  de(s, '<b>Kekongruenan</b> ialah kesamaan bentuk dan saiz bagi dua rajah.')
  + p('Simbol "≅" boleh digunakan untuk menyatakan bahawa dua sisi empat adalah kongruen.')
  + p('Sisi empat _ABCD_ ≅ sisi empat _EFGH_ kerana<br>• semua sudut sepadan adalah sama saiz,<br>• semua sisi sepadan adalah sama panjang.')
  + de(s, '<b>Keserupaan</b> ialah dua bentuk geometri yang mempunyai bentuk yang sama tetapi saiz yang berbeza mengikut nisbah.'),
  stack(fg(476, 196, v1, 'Sisi empat ABCD dan EFGH yang kongruen; EFGH diputarkan'), fg(476, 184, v2, 'Sisi empat ABCD dan PQRS yang serupa, PQRS 1.5 kali lebih besar'),
        p('Sisi empat _ABCD_ dan sisi empat _PQRS_ adalah serupa kerana<br>• semua sudut sepadan adalah sama saiz,<br>• semua nisbah sisi sepadan adalah sama.').replace('sl-p"', 'sl-p sm"')))


def namas(nm, nama, box):
    r_ = pepen(nm, box)
    peta = dict(zip('ABCD', nama))
    r_.p.update({peta[q]: r_.p[q] for q in 'ABCD'})
    return r_.lab(nama, off=15)


v = (T(20, 24, '(a)', MU3, 18) + str(namas('selari', 'STUV', (46, 40, 180, 90))) + T(268, 24, '(b)', MU3, 18) + str(namas('lelayang', 'EFGH', (296, 34, 170, 100)))
     + T(20, 190, '(c)', MU3, 18) + str(namas('tepat', 'KLMN', (54, 212, 160, 88))) + T(268, 190, '(d)', MU3, 18) + str(namas('rombus', 'PQRS', (298, 206, 164, 104))))
assert Fr(9, 6) != Fr(5, 4)
r1 = R({'A': (0, 0), 'B': (6, 0), 'C': (6, 4), 'D': (0, 4)}, (30, 40, 114, 76), k=19).poly('ABCD', PA).rt('DAB', 'ABC', 'BCD', 'CDA', z=10).side('AB', '6 cm').side('BC', '4 cm', off=10)
r2 = R({'A': (0, 0), 'B': (9, 0), 'C': (9, 5), 'D': (0, 5)}, (230, 20, 171, 96), k=19).poly('ABCD', PA).rt('DAB', 'ABC', 'BCD', 'CDA', z=10).side('AB', '9 cm').side('BC', '5 cm', off=10)
S(s, 'CONTOH 12 DAN 13', 'Jenis sisi empat dan keserupaan',
  p('<b>CONTOH 12</b> Namakan setiap jenis sisi empat yang berikut.')
  + fg(500, 332, v, 'Empat sisi empat dengan pepenjuru bertanda', mw=425)
  + work([('', ['(a) Segi empat selari', '(b) Lelayang']), ('', ['(c) Segi empat tepat', '(d) Rombus'])], s, 2, 20),
  stack(p('<b>CONTOH 13</b> Tentukan sama ada pasangan segi empat tepat berikut adalah serupa atau tidak.'),
        fg(470, 150, str(r1) + str(r2), 'Segi empat tepat 6 cm x 4 cm dan 9 cm x 5 cm'),
        work([('', ['Semua sudut sepadan adalah sama, iaitu 90°.', f'Nisbah sisi sepadan: {fr(9, 6)} = 1.5 dan {fr(5, 4)} = 1.25', 'Nisbah sisi sepadan adalah tidak sama.', 'Maka, pasangan segi empat tepat tersebut bukan segi empat tepat yang serupa.'])], s, 1, 20)))

# sudut sisi empat
Sx, Px = (0, 0), (7, 0)
Rx = pol(Sx, 82, 4)
Qx = isect(Rx, 12, Px, 180 - 62)
r_ = R({'S': Sx, 'P': Px, 'Q': Qx, 'R': Rx, 'K': (-3, 0)}, (30, 20, 400, 160)).poly('PQRS', TR).seg('KS').seg('RP', dash='6 5', w=2, col=MU3)
r_.ang('SPQ', i('p'), v=62, r=22, lr=40).ang('PQR', i('q'), v=106, r=20).ang('QRS', i('r'), v=110, r=20).ang('RSP', i('s'), v=82, r=20).ang('RSK', i('t'), v=98, r=26, col=PK)
assert abs(r_.deg('PQR') + r_.deg('QRS') + 62 + 82 - 360) < 1e-6
r1 = bentuk('selari', (16, 232, 206, 96), GR, False).tick(1, 'AB', 'DC', t=.36).par(1, 'AB', 'DC', t=.6).tick(2, 'AD', 'BC', t=.38).par(2, 'AD', 'BC', t=.7).ang('DAB', i('c'), v=63.4, r=20).ang('BCD', i('a'), v=63.4, r=20).ang('ABC', i('d'), v=116.6, r=16, n=2).ang('CDA', i('b'), v=116.6, r=16, n=2)
W = pol((0, 0), 66, 5)
r2 = R({'A': (0, 0), 'B': (5, 0), 'C': (5 + W[0], W[1]), 'D': W}, (262, 232, 190, 96)).poly('ABCD', PA).tick(1, 'AB', 'BC', 'CD', 'DA').ang('DAB', i('y'), v=66, r=18).ang('BCD', i('w'), v=66, r=18).ang('ABC', i('z'), v=114, r=14, n=2).ang('CDA', i('x'), v=114, r=14, n=2)
S(s, 'KONSEP', 'Perkaitan sudut dalam sisi empat',
  bul(s, ['Hasil tambah semua sudut pedalaman sebuah sisi empat ialah 360°.<br>' + formula('_p_ + _q_ + _r_ + _s_ = 360°', c),
          'Hasil tambah sudut pedalaman dan sudut peluaran bersebelahan ialah 180°.<br>' + formula('_s_ + _t_ = 180°', c),
          'Sudut pedalaman yang bertentangan dalam sebuah segi empat selari atau rombus adalah sama.<br>' + formula('_a_ = _c_ dan _b_ = _d_', c) + ' &nbsp; ' + formula('_w_ = _y_ dan _x_ = _z_', c)]),
  stack(fg(476, 372, str(r_) + str(r1) + T(120, 354, 'Segi empat selari', GR, 16) + str(r2) + T(356, 354, 'Rombus', PA, 16), 'Sisi empat dengan sudut p, q, r, s dan sudut peluaran t; segi empat selari dan rombus dengan sudut bertentangan yang sama'), note('Pepenjuru membahagikan sisi empat kepada dua segi tiga: 2 × 180° = 360°')))

assert 100 + 90 + 112 == 302 and 360 - 302 == 58 and 180 - 58 == 122 and 360 - 130 == 230 and 230 // 2 == 115
C, D_ = (0, 0), (5, 0)
B = pol(C, 100, 3.3)
A = isect(B, 100 - 90, D_, 180 - 58)
r_ = R({'A': A, 'B': B, 'C': C, 'D': D_, 'E': (8, 0)}, (60, 26, 360, 140)).poly('ABCD', TR).seg('DE').rt('ABC').ang('BCD', '100°', r=22, lr=44).ang('DAB', '112°', r=20, lr=42).ang('CDA', i('p'), v=58, r=22).ang('ADE', i('q'), v=122, r=22, col=PK).lab('AB').at('C', -4, 18).at('D', 0, 18).at('E', 8, 18)
A, B = (0, 0), (5.4, 0)
W = pol(A, 65, 4.4)
r2 = R({'A': A, 'B': B, 'C': (B[0] + W[0], W[1]), 'D': W}, (60, 26, 340, 140)).poly('ABCD', GR).par(1, 'AB', 'DC').par(2, 'AD', 'BC').ang('DAB', '65°', r=22, lr=42).ang('BCD', i('u'), v=65, r=22).ang('ABC', i('v'), v=115, r=20).lab('ABCD')
S(s, 'CONTOH 14 DAN 15', 'Mencari sudut dalam sisi empat',
  p('<b>CONTOH 14</b> _ABCD_ ialah sebuah sisi empat dan _CDE_ ialah garis lurus. Cari nilai _p_ dan nilai _q_.')
  + fg(480, 196, r_, 'Sisi empat ABCD dengan sudut 112, 90 dan 100 darjah, CDE garis lurus', mw=490)
  + work([('', ['_p_ + 100° + 90° + 112° = 360°', '_p_ + 302° = 360°', '_p_ = 360° − 302°', '_p_ = 58°']), ('', ['58° + _q_ = 180°', '_q_ = 180° − 58°', '_q_ = 122°'])], s, 2, 19),
  stack(p('<b>CONTOH 15</b> Gambar rajah di bawah menunjukkan sebuah segi empat selari _ABCD_. Cari nilai _u_ dan nilai _v_.'),
        fg(460, 194, r2, 'Segi empat selari ABCD dengan sudut A 65 darjah', mw=480),
        work([('', ['∠_BCD_ = ∠_BAD_', '_u_ = 65°', '∠_ADC_ = ∠_ABC_ = _v_']), ('', ['65° + _v_ + 65° + _v_ = 360°', '130° + 2_v_ = 360°', '2_v_ = 230°', f'_v_ = {fr("230°", 2)} = 115°'])], s, 2, 19)))

assert 180 - 110 == 70 and 360 - 70 - 104 == 186 and 186 // 3 == 62 and 360 - 90 - 90 - 126 == 54 and 130 - 54 == 76 and (360 - 152) // 2 == 104
E, F_ = (0, 0), (7, 0)
Hh = pol(E, 62, 4)
Gg = isect(Hh, 62 - 180 + 104, F_, 110)
r_ = R({'E': E, 'F': F_, 'G': Gg, 'H': Hh, 'K': (9.6, 0)}, (50, 28, 360, 140)).poly('EFGH', TR).seg('FK').ang('FEH', i('x'), v=62, r=22).ang('EHG', '104°', r=20, lr=42).ang('HGF', '2_x_', v=124, r=20, lr=38).ang('GFK', '110°', r=22, lr=44).lab('GH').at('E', -4, 18).at('F', 0, 18)
P0, Q0 = (0, 0), (8.6, 0)
Vv = (0, 4.6)
U0 = isect(Vv, 0, Q0, 180 - 54)
T0 = pol(Q0, 126, 3.3)
R0 = pol(Q0, 180 - 130, 3.3)
S0_ = (T0[0] + R0[0] - Q0[0], T0[1] + R0[1] - Q0[1])
r2 = R({'P': P0, 'Q': Q0, 'V': Vv, 'U': U0, 'T': T0, 'R': R0, 'S': S0_}, (50, 26, 370, 190)).poly('PQUV', PA).poly('TQRS', GR)
r2.par(1, 'PQ', 'VU').rt('VPQ').tick(1, 'TQ', 'QR', 'RS', 'ST').ang('VUQ', '126°', r=20, lr=42).ang('QRS', i('x'), v=104, r=20).ang('PQR', '130°', r=24, lr=30, col=PK)
r2.o.pop()
a_ = r2.p['Q']
r2.ang('PQR', '', v=130, r=22, col=PK)
r2.o.append(T(a_[0] - 48, a_[1] - 18, '130°', PK, 16))
r2.at('P', -8, 18).at('Q', 0, 18).at('V', -10, -12).at('U', 6, -14).at('T', -16, 8).at('R', 16, 2).at('S', 0, -14)
S(s, 'CONTOH 16', 'Sudut dalam gabungan bentuk',
  p('Cari nilai _x_ bagi setiap gambar rajah yang berikut.<br><b>(a)</b>')
  + fg(470, 198, r_, 'Sisi empat EFGH dengan sudut x, 104 darjah, 2x dan sudut peluaran 110 darjah', mw=440)
  + work([('', ['∠_EFG_ = 180° − 110° = 70°', '_x_ + 70° + 2_x_ + 104° = 360°', '3_x_ + 174° = 360°']), ('', ['3_x_ = 360° − 174° = 186°', f'_x_ = {fr("186°", 3)}', '_x_ = 62°'])], s, 2, 19),
  stack(p('<b>(b)</b> _PQUV_ ialah trapezium, _TQRS_ ialah rombus dan ∠_PQR_ = 130°.'), fg(470, 240, r2, 'Trapezium PQUV bersambung dengan rombus TQRS', mw=440),
        work([('', ['90° + 90° + 126° + ∠_PQU_ = 360°', '∠_PQU_ = 360° − 306° = 54°', '∠_TQR_ = 130° − 54° = 76°', '∠_TSR_ = ∠_TQR_ = 76°']), ('', ['∠_QTS_ = ∠_QRS_ = _x_', '_x_ + 76° + _x_ + 76° = 360°', '2_x_ = 208°', '_x_ = 104°'])], s, 2, 18)))


def rumusfig(nm):
    r_ = bentuk(nm, (34, 22, 128, 84), CL[nm], False)
    if nm == 'tepat':
        r_.tick(1, 'AB', 'DC').tick(2, 'AD', 'BC').rt('DAB', 'ABC', 'BCD', 'CDA', z=9).side('AB', i('a')).side('AD', i('b'))
    if nm == 'sama':
        r_.tick(1, 'AB', 'DC', 'AD', 'BC').rt('DAB', 'ABC', 'BCD', 'CDA', z=9).side('AB', i('a')).side('AD', i('a'))
    if nm == 'selari':
        r_.par(1, 'AB', 'DC', t=.3).par(2, 'AD', 'BC', t=.7).tick(1, 'AB', 'DC', t=.62).tick(2, 'AD', 'BC', t=.36).side('AB', i('b')).side('AD', i('a'))
        r_.m['X'], r_.p['X'] = (6.5, 4), (r_.p['B'][0], r_.p['C'][1])
        r_.seg('XB', w=2.2, dash='5 4', col=PK).rt('XBA', z=9).at('X', -10, 42, i('h'), 17, PK)
    if nm in ('lelayang', 'rombus'):
        r_.m['O'], r_.p['O'] = (0, 0), (r_.p['B'][0], r_.p['A'][1])
        r_.seg('AC', 'BD', w=2, dash='5 4', col=MU3).rt('COD', z=9)
        r_.dim('BD', i('a'), off=r_.p['D'][0] - r_.p['A'][0] + 10, ref=r_.p['C']).dim('AC', i('b'), off=r_.p['B'][1] - r_.p['A'][1] + 8, ref=r_.p['D'])
        if nm == 'rombus':
            r_.tick(1, 'AB', 'BC', 'CD', 'DA').side('CD', i('z'), off=14)
        else:
            r_.tick(1, 'AB', 'AD').tick(2, 'BC', 'CD').side('AD', i('x'), off=12).side('CD', i('y'), off=12)
    if nm == 'trapezium':
        r_.par(1, 'AB', 'DC').side('AB', i('b')).side('DC', i('a')).side('AD', i('c'), off=13).side('BC', i('d'), off=13)
        r_.m['X'], r_.p['X'] = (5.4, 0), (r_.p['C'][0], r_.p['A'][1])
        r_.seg('CX', w=2.2, dash='5 4', col=PK).rt('CXA', z=9).at('X', -11, -38, i('h'), 17, PK)
    return fg(196, 142, r_, NM[nm] + ' dengan label rumus', False)


rm_ = {'tepat': 'Perimeter = 2_a_ + 2_b_<br>Luas = panjang × lebar<br>= _ab_', 'sama': 'Perimeter = 4_a_<br>Luas = panjang × lebar<br>= _a_²', 'selari': 'Perimeter = 2_a_ + 2_b_<br>Luas = tapak × tinggi<br>= _bh_',
       'lelayang': f'Perimeter = 2_x_ + 2_y_<br>Luas = {H} × hasil darab panjang dua pepenjuru<br>= {H}_ab_', 'rombus': f'Perimeter = 4_z_<br>Luas = {H} × hasil darab panjang dua pepenjuru<br>= {H}_ab_',
       'trapezium': f'Perimeter = _a_ + _b_ + _c_ + _d_<br>Luas = {H} × hasil tambah sisi selari × tinggi<br>= {H}(_a_ + _b_)_h_'}
S(s, 'RUMUS', 'Perimeter dan luas sisi empat', '', '', col2(
    p('<b>Perimeter</b> ialah hasil tambah panjang semua sisi kawasan tertutup. <b>Luas segi empat tepat</b> ialah panjangnya darab dengan lebarnya.').replace('sl-p"', 'sl-p sm"'),
    grid(3, *[kad(NM[n], CL[n], rumusfig(n), rm_[n], 16.5, True, '44fr 56fr') for n in ('tepat', 'sama', 'selari', 'lelayang', 'rombus', 'trapezium')])))


def bul_(x, y, n):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="12" fill="{PU}"/>' + T(x, y + 1, n, '#FFFFFF', 15, halo=False)


# (i) segi empat selari -> segi empat tepat
q = {'A': (0, 0), 'B': (6, 0), 'C': (8, 4), 'D': (2, 4), 'E': (0, 4), 'F': (6, 4)}
r1 = R(q, (60, 26, 250, 120)).poly('ABCD', GR).seg('AE', 'BF', 'ED', dash='6 5', w=2.2).par(1, 'AB', 'DC').par(2, 'AD', 'BC', t=.45).tick(2, 'ED', 'FC').rt('AED', 'BFC', z=10).side('AB', i('b')).side('AE', i('h'), col=PK)
cn = lambda r_, n: tuple(sum(r_.p[z][j] for z in n) / len(n) for j in (0, 1))
r1.o.append(bul_(*cn(r1, 'AED'), 1) + bul_(*cn(r1, 'BFC'), 2))
# (ii) lelayang dalam segi empat tepat
q = {'A': (-2.5, 0), 'B': (0, -2.7), 'C': (5.5, 0), 'D': (0, 2.7), 'E': (-2.5, 2.7), 'F': (5.5, 2.7), 'G': (5.5, -2.7), 'H': (-2.5, -2.7), 'O': (0, 0)}
r2 = R(q, (60, 20, 240, 120)).poly('ABCD', PK).seg('EF', 'FG', 'GH', 'HE', 'AC', 'BD', dash='6 5', w=2.2, col=MU3).rt('COD', z=10).tick(1, 'AB', 'AD').tick(2, 'BC', 'CD').side('EH', i('a'), ref=r1.p['C']).side('HG', i('b'), ref=(180, 60))
for n, z in (('AOD', 1), ('COD', 2), ('AHB', 3), ('CGB', 4)):
    r2.o.append(bul_(*cn(r2, n), z))
# (iii) trapezium -> segi tiga
q = {'A': (0, 0), 'B': (6, 0), 'C': (4.8, 4), 'D': (1.8, 4), 'M': (.9, 2), 'N': (-3, 0), 'X': (4.8, 0)}
r3 = R(q, (40, 26, 290, 120)).poly('NBC', AM).seg('AM', 'MD', 'DC', dash='6 5', w=2.2).seg('CX', dash='5 4', w=2.2, col=PK).rt('CXA', z=10).tick(1, 'AM', 'MD').tick(2, 'NA', 'DC').dot('M').at('M', -14, -8).side('DC', i('a')).side('NA', i('a'), ref=(180, 40)).side('AB', i('b'), ref=(180, 40)).at('X', -11, -50, i('h'), 17, PK)
r3.o.append(bul_(*cn(r3, 'MDC'), 1) + bul_(*cn(r3, 'MNA'), 2))
S(s, 'KONSEP', 'Menerbitkan rumus luas sisi empat', '', '', col2(
    p('Luas segi empat selari, lelayang, rombus dan trapezium boleh diperoleh daripada luas segi empat tepat dan luas segi tiga.'),
    grid(3, kad('Segi empat selari', GR, fg(360, 184, r1, 'Segi empat selari disusun semula menjadi segi empat tepat', False), 'Luas kawasan segi tiga ① = Luas kawasan segi tiga ②<br>Maka, luas segi empat selari = luas segi empat tepat dengan sisi _b_ dan _h_<br><b>= _bh_</b>', 18),
         kad('Lelayang dan rombus', PK, fg(360, 184, r2, 'Lelayang di dalam segi empat tepat a kali b', False), f'Luas kawasan ① = Luas kawasan ③<br>Luas kawasan ② = Luas kawasan ④<br>Maka, luas lelayang ialah separuh daripada luas segi empat tepat<br><b>= {H}_ab_</b>', 18),
         kad('Trapezium', AM, fg(360, 184, r3, 'Trapezium disusun semula menjadi segi tiga dengan tapak a campur b', False), f'Titik _M_ membahagi dua sama sisi trapezium. Luas kawasan ① = Luas kawasan ②<br>Maka, luas trapezium = luas segi tiga dengan tapak (_a_ + _b_)<br><b>= {H}(_a_ + _b_)_h_</b>', 18))))

assert 5 ** 2 + 12 ** 2 == 13 ** 2 and 2 * (13 + 9) == 44 and 9 * 12 == 108 and 16 - 10 == 6 and 6 ** 2 + 8 ** 2 == 100 and 16 + 8 + 10 + 10 == 44 and Fr(1, 2) * 26 * 8 == 104
r1 = R({'A': (0, 5), 'B': (12, 0), 'C': (12, 9), 'D': (0, 14), 'X': (0, 0)}, (60, 22, 250, 170)).poly('ABCD', AM).par(1, 'AB', 'DC', t=.62).tick(1, 'AB', 'DC', t=.4).par(2, 'AD', 'BC', t=.62).tick(2, 'AD', 'BC', t=.38).side('BC', '9 cm', off=14).lab('ABCD')
r1.o.append(T((r1.p['A'][0] + r1.p['B'][0]) / 2 + 8, (r1.p['A'][1] + r1.p['B'][1]) / 2 - 20, '13 cm', TX, 17))
r1.dim('XB', '12 cm', off=18, ref=r1.p['D'])
r2 = R({'U': (0, 0), 'V': (7, 0), 'W': (7, 7), 'X': (0, 7)}, (90, 30, 190, 176), rot=-45).poly('UVWX', PK).tick(1, 'UV', 'VW', 'WX', 'XU').rt('XUV', 'UVW', 'VWX', 'WXU', z=12).side('WX', '7 cm').lab('UVWX')
S(s, 'CONTOH 17', 'Perimeter dan luas sisi empat',
  p('Tentukan perimeter dan luas bagi setiap jenis sisi empat yang berikut.<br><b>(a)</b> Segi empat selari')
  + fg(440, 236, r1, 'Segi empat selari ABCD dengan sisi 13 cm, 9 cm dan jarak mengufuk 12 cm', mw=375)
  + work([('', ['Perimeter = 13 + 9 + 13 + 9', '= 44 cm']), ('', ['Luas = tapak × tinggi', '= 9 × 12', '= 108 cm²'])], s, 2, 20),
  stack(p('<b>(b)</b> Segi empat sama'), fg(380, 238, r2, 'Segi empat sama UVWX bersisi 7 cm', mw=380), work([('', ['Perimeter = 4 × 7', '= 28 cm']), ('', ['Luas = panjang × lebar', '= 7 × 7', '= 49 cm²'])], s, 2, 20),
        note('Bagi (a), tapak ialah sisi mencancang 9 cm dan tinggi ialah jarak serenjang 12 cm.')))

assert 6 ** 2 + 8 ** 2 == 100 and 6 ** 2 + 5 ** 2 == 61 and round(61 ** .5, 2) == 7.81 and 20 + 2 * D('7.81') == D('35.62') and Fr(1, 2) * 12 * 13 == 78
r1 = R({'E': (0, 0), 'F': (16, 0), 'G': (16, 8), 'H': (6, 8)}, (60, 26, 300, 130)).poly('EFGH', GR).par(1, 'EF', 'HG').rt('EFG', 'FGH').side('EF', '16 cm').side('FG', '8 cm', off=12).side('HG', '10 cm').side('EH', '10 cm').lab('EFGH')
r2 = R({'J': (-6, 0), 'K': (0, -8), 'L': (6, 0), 'M': (0, 5), 'O': (0, 0)}, (100, 24, 200, 190)).poly('JKLM', PA).seg('JL', 'KM', dash='6 5', w=2.2, col=MU3).rt('LOM', z=11).tick(1, 'JK', 'KL').tick(2, 'JM', 'ML').lab('JKLM')
o_ = r2.p['O']
for n, lb, dx, dy in (('J', '6 cm', 4, 15), ('L', '6 cm', -4, 15), ('M', '5 cm', -21, 16), ('K', '8 cm', -25, -14)):
    assert abs(r2.len(n + 'O') - int(lb[0])) < 1e-9
    r2.o.append(T((r2.p[n][0] + o_[0]) / 2 + dx, (r2.p[n][1] + o_[1]) / 2 + dy, lb, TX, 15))
S(s, 'CONTOH 17', 'Perimeter dan luas (sambungan)',
  p('<b>(c)</b> Trapezium')
  + fg(430, 196, r1, 'Trapezium EFGH dengan sisi selari 16 cm dan 10 cm, tinggi 8 cm dan sisi condong 10 cm', mw=430)
  + work([('', ['Perimeter = 16 + 8 + 10 + 10', '= 44 cm']), ('', [f'Luas = {H} × (16 + 10) × 8', f'= {H} × 26 × 8', '= 104 cm²'])], s, 2, 19),
  stack(p('<b>(d)</b> Lelayang'), fg(400, 238, r2, 'Lelayang JKLM dengan pepenjuru 12 cm dan 13 cm', mw=360),
        work([('', ['_JK_² = 6² + 8² = 100', f'_JK_ = {sq(100)} = 10 cm', '_JM_² = 6² + 5² = 61', f'_JM_ = {sq(61)} ≈ 7.81 cm']), ('', ['Perimeter', '≈ 10 + 10 + 7.81 + 7.81', '= 35.62 cm', f'Luas = {H} × (6 + 6)(5 + 8)', f'= {H} × 12 × 13 = 78 cm²'])], s, 2, 18)))


def deret(rs, k, cl, H_=118):
    v, x = '', 12
    for a, b in rs:
        v += f'<rect x="{x}" y="{H_ - 26 - b * k:.1f}" width="{a * k:.1f}" height="{b * k:.1f}" fill="{cl}" fill-opacity=".4" stroke="{cl}" stroke-width="3"/>' + T(x + a * k / 2, H_ - 9, f'{a} × {b}', TX, 15)
        x += a * k + 26
    return v


K1, K2 = [(9, 1), (8, 2), (7, 3), (6, 4), (5, 5)], [(16, 1), (8, 2), (4, 4)]
assert {2 * (a + b) for a, b in K1} == {20} and [a * b for a, b in K1] == [9, 16, 21, 24, 25] and {a * b for a, b in K2} == {16} and [2 * (a + b) for a, b in K2] == [34, 20, 16]
S(s, 'KONSEP', 'Perimeter tetap dan luas tetap',
  p(f'<b style="color:{TR}">Kes 1: Perimeter segi empat tepat tetap (20 cm)</b>')
  + fg(520, 118, deret(K1, 11, TR), 'Lima segi empat tepat dengan perimeter 20 cm', mw=470)
  + table(['Sisi 1 × Sisi 2 (cm)', *[f'{a} × {b}' for a, b in K1]], [['Beza sisi (cm)', *[a - b for a, b in K1]], ['Perimeter (cm)', *[20] * 5], ['Luas (cm²)', *[a * b for a, b in K1]]], TR, 17, rvrows=(2,))
  + de(s, 'Bagi perimeter yang tetap, luas segi empat tepat semakin besar apabila beza antara sisi 1 dan sisi 2 semakin kecil. <b>Segi empat sama mempunyai luas yang paling besar.</b>'),
  stack(p(f'<b style="color:{PA}">Kes 2: Luas segi empat tepat tetap (16 cm²)</b>'),
        fg(440, 118, deret(K2, 12.5, PA), 'Tiga segi empat tepat dengan luas 16 cm persegi', mw=500),
        table(['Sisi 1 × Sisi 2 (cm)', *[f'{a} × {b}' for a, b in K2]], [['Beza sisi (cm)', *[a - b for a, b in K2]], ['Luas (cm²)', *[16] * 3], ['Perimeter (cm)', *[2 * (a + b) for a, b in K2]]], PA, 17, rvrows=(2,)),
        f'<div class="sl-def" style="--c:{PA}"><p>Bagi luas yang tetap, perimeter segi empat tepat semakin kecil apabila beza antara sisi 1 dan sisi 2 semakin kecil. <b>Segi empat sama mempunyai perimeter yang paling kecil.</b></p></div>'))

assert 8 + 6 + 8 + D('5.1') + 6 == D('33.1') and 21 - 8 - 7 == 6 and 6 ** 2 + 8 ** 2 == 100 and 21 + 10 + 7 + 8 + 8 + 8 == 62
A, B = (0, 0), (8, 0)
Dd = pol(A, 80, 6)
E = pol(A, 80 + 50, 6)
r1 = R({'A': A, 'B': B, 'C': (8 + Dd[0], Dd[1]), 'D': Dd, 'E': E}, (60, 28, 320, 130)).poly('ABCDE', AM).seg('AD').par(1, 'AB', 'DC').par(2, 'AD', 'BC').ang('AED', '65°', r=20, lr=40).ang('ADE', '65°', r=20, lr=40).side('AB', '8 cm').side('AE', '6 cm').side('DE', '5.1 cm', off=14).lab('BCDE').at('A', -6, 18)
q = {'P': (0, 0), 'Q': (8, 0), 'R': (21, 0), 'S': (15, 8), 'T': (8, 8), 'V': (0, 8), 'U': (4, 8 + 4 * 3 ** .5), 'X': (15, 0)}
r2 = R(q, (70, 26, 300, 196)).poly('PRSTUV', GR).seg('VT', 'TQ').tick(1, 'PQ', 'QT', 'VT', 'PV').rt('VPQ', 'TQP').par(1, 'VT', 'TS', 'QR', t=.74)
r2.ang('TVU', '60°', r=18, lr=36).ang('VTU', '60°', r=18, lr=36).ang('VUT', '60°', r=18, lr=36).side('TS', '7 cm').side('PV', '8 cm').at('P', -10, 12).at('Q', 0, 18).at('R', 14, 4).at('S', 14, -4).at('T', 14, -14).at('U', 0, -14).at('V', -13, -8)
r2.dim('PR', '21 cm', off=30, ref=r2.p['U'])
r2.o.append(rvs(L(r2.p['S'], r2.p['X'], PK, 2.5, '6 5') + RJ.rt(r2.p['X'], r2.p['S'], r2.p['R'], 11, PK) + T(r2.p['X'][0], r2.p['X'][1] + 18, i('X'), PK, 18)))
assert abs(r2.deg('SXR') - 90) < 1e-9
S(s, 'CONTOH 18', 'Perimeter bentuk gabungan',
  p('Tentukan perimeter bagi setiap gambar rajah yang berikut.<br><b>(a)</b>')
  + fg(450, 190, r1, 'Segi empat selari ABCD bergabung dengan segi tiga sama kaki ADE', mw=450)
  + work([('', ['_AE_ = _AD_ = _BC_ = 6 cm', '_AB_ = _CD_ = 8 cm', kecil('_AE_ = _AD_ kerana _ADE_ ialah segi tiga sama kaki.')]), ('', ['Perimeter', '= _AB_ + _BC_ + _CD_ + _DE_ + _AE_', '= 8 + 6 + 8 + 5.1 + 6', '= 33.1 cm'])], s, 2, 19),
  stack(p('<b>(b)</b>'), fg(450, 286, r2, 'Segi empat sama PQTV, segi tiga sama sisi TUV dan trapezium QRST', mw=400),
        work([('', ['_PQ_ = _QT_ = _TV_ = _TU_ = _UV_ = 8 cm', '_XR_ = 21 − 8 − 7 = 6 cm', '_RS_² = 6² + 8² = 100', f'_RS_ = {sq(100)} = 10 cm']), ('', ['Perimeter', '= _PR_ + _RS_ + _ST_ + _TU_ + _UV_ + _PV_', '= 21 + 10 + 7 + 8 + 8 + 8', '= 62 cm'])], s, 2, 17)))

assert 5 ** 2 - 4 ** 2 == 9 and 8 * 11 + Fr(1, 2) * 8 * 3 == 100
assert Fr(9 * (12 - 8), 12) == 3 and 15 + 3 == 18 and 15 ** 2 - 9 ** 2 == 144 and Fr(1, 2) * 18 * 12 == 108 and Fr(1, 2) * (15 + 9) * 8 == 96
q = {'G': (0, 0), 'H': (8, 0), 'J': (8, 11), 'L': (0, 11), 'K': (4, 14), 'M': (4, 11)}
r1 = R(q, (90, 24, 200, 206)).poly('GHJKL', TR).seg('LJ').tick(1, 'KL', 'KJ').rt('LGH', 'GHJ', z=12).side('KJ', '5 m', off=14).at('G', -12, 8).at('H', 13, 8).at('J', 14, 2).at('L', -13, 2).at('K', 0, -14)
r1.dim('GH', '8 m', off=16).dim('HJ', '11 m', off=26)
r1.o.append(rvs(L(r1.p['K'], r1.p['M'], PK, 2.5, '6 5') + RJ.rt(r1.p['M'], r1.p['K'], r1.p['J'], 10, PK) + T(r1.p['M'][0], r1.p['M'][1] + 16, i('M'), PK, 17)))
assert abs(r1.deg('KMJ') - 90) < 1e-9
S(s, 'CONTOH 19', 'Luas bentuk gabungan',
  p('Tentukan luas bagi setiap gambar rajah yang berikut.<br><b>(a)</b> Dinding hadapan sebuah pondok pameran, _GHJKL_, terdiri daripada segi empat tepat _GHJL_ dan segi tiga sama kaki _JKL_.')
  + work([('', ['_M_ ialah titik yang membahagi dua sama garis _JL_. Maka, _JM_ = 4 m.', '_JM_² + _KM_² = _KJ_²', '4² + _KM_² = 5²', '_KM_² = 5² − 4² = 9', f'_KM_ = {sq(9)} = 3 m']),
          ('Luas gambar rajah', ['= luas segi empat tepat _GHJL_ + luas segi tiga _JKL_', f'= (8 × 11) + ({H} × 8 × 3)', '= 88 + 12 = 100 m²'])], s, 1, 20),
  fg(400, 290, r1, 'Segi empat tepat 8 m x 11 m dengan bumbung segi tiga sama kaki bersisi 5 m'))
URUT['7.3/15'] = 'b:1,f,b'
q = {'A': (0, 0), 'B': (9, 0), 'C': (18, 0), 'D': (27, 0), 'E': (18, 12), 'F': (18, 8), 'H': (0, 8), 'G': (15, 8)}
r1 = R(q, (74, 30, 376, 190))
assert abs((r1.m['G'][0] - 9) * 12 - 8 * 9) < 1e-9  # G pada BE
r1.poly('ABGH', TR).poly('BDE', PA).seg('GF', 'FC').rt('HAB', 'AHG', 'FCB', 'GFC', z=11).tick(1, 'AB', 'BC', 'CD', t=.4).tick(2, 'BE', 'ED').ang('CBE', n=2, r=20, v=53.13).ang('CDE', n=2, r=20, v=53.13)
r1.side('AH', '8 cm').side('HG', '15 cm', ref=r1.p['B']).side('DE', '15 cm', ref=r1.p['B']).at('A', -6, 18).at('B', 0, 18).at('C', 0, 18).at('D', 6, 18).at('E', 0, -14).at('F', 14, -2).at('G', -12, -14).at('H', -10, -12)
r1.o.append(T((r1.p['G'][0] + r1.p['F'][0]) / 2 + 2, r1.p['G'][1] + 18, '3 cm', TX, 14))
assert abs(r1.len('GF') - 3) < 1e-9
S(s, 'CONTOH 19', 'Luas gabungan bentuk yang bertindih',
  p('<b>(b)</b> _BDE_ ialah segi tiga sama kaki, _ACFH_ ialah segi empat tepat dan _AB_ = _BC_ = _CD_. Tentukan luas seluruh gambar rajah itu.')
  + fg(500, 256, r1, 'Segi empat tepat ACFH bertindih dengan segi tiga sama kaki BDE', mw=600)
  + note('_C_ di tengah _BD_. Jadi, _CDE_ ialah segi tiga bersudut tegak.'),
  work([('', ['_HF_ = 15 + 3 = 18 cm', f'_AB_ = {fr("_AC_", 2)} = {fr(18, 2)} = 9 cm', '_AB_ = _BC_ = _CD_ = 9 cm']),
        ('Segi tiga _CDE_', ['_CE_² + _CD_² = _DE_²', '_CE_² = 15² − 9² = 144', f'_CE_ = {sq(144)} = 12 cm']),
        ('Luas gambar rajah', ['= luas segi tiga _BDE_ + luas trapezium _ABGH_', f'= ({H} × 18 × 12) + [{H} × (15 + 9) × 8]', '= 108 + 96', '= 204 cm²'])], s, 1, 20))

assert 75 ** 2 - 60 ** 2 == 2025 == 45 ** 2 and 15 ** 2 - 9 ** 2 == 144 and Fr(1, 2) * 120 * 90 == 5400 and Fr(1, 2) * 18 * 12 == 108 and 5400 + 216 == 5616
assert Fr(1, 2) * (18 + 36) * 12 == 324 and 5400 + 324 - 108 == 5616


def wau(full):
    q = {'D': (0, 120), 'A': (-45, 60), 'C': (45, 60), 'B': (0, 0), 'S': (-9, 12), 'R': (9, 12), 'P': (-18, 0), 'Q': (18, 0), 'M': (0, 60), 'N': (0, 12), 'X': (45, 120), 'Y': (45, 0)}
    h_ = 272
    r_ = R(q, (60, 26, 250, h_))
    # S dan R mesti terletak pada sisi rombus
    assert abs(r_.len('BR') + r_.len('RC') - 75) < 1e-9 and abs(r_.len('AS') + r_.len('SB') - 75) < 1e-9
    for ab in ('PS', 'BS', 'BR', 'RQ'):
        assert abs(r_.len(ab) - 15) < 1e-9
    assert abs(r_.len('SR') - 18) < 1e-9 and abs(r_.len('PB') - 18) < 1e-9
    r_.poly('PQRS', AM).poly('ABCD', TR).tick(1, 'AB', 'BC', 'CD', 'DA', t=.42).at('D', 0, -14).at('A', -15, 0).at('C', 14, 0).at('P', -10, 14).at('Q', 10, 14).at('B', 0, 16).at('S', -17, -4).at('R', 17, -4)
    r_.seg('SR', col=AM, w=2.5)
    r_.side('CD', '75 cm')
    if full:
        r_.seg('AC', 'DB', dash='6 5', w=2.2).rt('CMD', z=12).at('M', -13, 13).at('N', 11, -10, size=15)
    else:
        r_.ref = r_.p['A']
        r_.dim('XY', '120 cm', off=26)
    return r_


S(s, 'CONTOH 20', 'Penyelesaian masalah: luas wau',
  p('Gambar rajah di sebelah menunjukkan sebuah wau yang dilukis oleh Kok Wai. Wau itu terdiri daripada rombus _ABCD_ dengan hujungnya bertindih dengan trapezium _PQRS_. Segi tiga _PBS_, _SRB_ dan _BQR_ adalah kongruen.')
  + p('Diberi _PS_ = _BS_ = _BR_ = _RQ_ = 15 cm dan _SR_ = 18 cm. Cari luas, dalam cm², bagi wau itu.')
  + work([('Memahami masalah', ['_ABCD_ ialah rombus dan _PQRS_ ialah trapezium.', '△_PBS_ ≅ △_SRB_ ≅ △_BQR_', 'Cari luas bagi wau.']),], s, 1, 19),
  stack(fg(400, 330, wau(False), 'Wau: rombus ABCD bersisi 75 cm dan tinggi 120 cm, bertindih dengan trapezium PQRS', mw=380),
        work([('Merancang strategi', ['Gunakan teorem Pythagoras untuk mencari panjang _AC_ dan tinggi trapezium, _h_.', '_PB_ = _BQ_ = _SR_ kerana ketiga-tiga segi tiga adalah kongruen.', 'Gunakan rumus luas rombus dan segi tiga.'])], s, 1, 18)))
S(s, 'CONTOH 20', 'Luas wau (sambungan)',
  work([('Melaksanakan strategi', [f'_DM_ = {fr(120, 2)} = 60 cm', '_CM_² + _DM_² = _CD_²', '_CM_² = 75² − 60² = 2 025', f'_CM_ = {sq("2 025")} = 45 cm', 'Maka, _AC_ = 45 × 2 = 90 cm']),
        ('&nbsp;', [f'_NR_ = {fr(18, 2)} = 9 cm', '_NB_² + _NR_² = _BR_²', '_h_² = 15² − 9² = 144', f'_h_ = {sq(144)} = 12 cm', '_PB_ = _BQ_ = _SR_ = 18 cm'])], s, 2, 18)
  + work([('', ['Luas = luas _ABCD_ + luas _PBS_ + luas _BQR_', f'= ({H} × 120 × 90) + ({H} × 18 × 12) + ({H} × 18 × 12)', '= 5 400 + 108 + 108', '= 5 616 cm²'])], s, 1, 18),
  stack(fg(400, 332, wau(True), 'Wau dengan pepenjuru rombus dan titik N pada SR', mw=300),
        work([('Menyemak jawapan', [f'Luas trapezium _PQRS_ = {H} × (18 + 36) × 12 = 324 cm²', 'Tolak bahagian bertindih _SRB_ = 108 cm²', '5 400 + 324 − 108 = 5 616 cm²']), ('Jawapan akhir', ['Luas bagi wau itu ialah 5 616 cm².'])], s, 1, 18)))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'segitiga', 'slides.js')
HEAD = '/* Nota Bab 7 ikut buku teks Matematik T1 KP2027. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
