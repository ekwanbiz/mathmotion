"""Bab 4 T4 Operasi Set: nota ikut buku teks (ayat buku, nombor dan nama ditukar).
Subtopik folder operasiset dikekalkan (4.1 Persilangan, 4.2 Kesatuan, 4.3 Gabungan; sama dengan buku)."""
import os, sys, itertools
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "4.1", "name": "Intersection of Sets", "col": "#34D399"}, {"no": "4.2", "name": "Union of Sets", "col": "#FB923C"}, {"no": "4.3", "name": "Combined Operations on Sets", "col": "#A78BFA"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr
CI, CU = '∩', '∪'


def i(s):
    return f'<i>{s}</i>'


def st(xs):
    return '{' + ', '.join(str(x) for x in xs) + '}' if xs else '{ }'


def srt(xs):
    return sorted(xs, key=lambda v: (isinstance(v, str), v))


# ---------------- gambar rajah Venn dengan kawasan berlorek ----------------
VID = [0]
CIRC2 = [(185, 240, 118), (315, 240, 118)]
CIRC3 = [(195, 185, 112), (305, 185, 112), (250, 290, 112)]
ANC2 = {(1, 0): (130, 240), (1, 1): (250, 240), (0, 1): (370, 240), (0, 0): (58, 415)}
ANC3 = {(1, 0, 0): (150, 140), (0, 1, 0): (350, 140), (0, 0, 1): (250, 360), (1, 1, 0): (250, 135), (1, 0, 1): (188, 262), (0, 1, 1): (312, 262),
        (1, 1, 1): (250, 222), (0, 0, 0): (60, 420)}
SETCOL = [TR, PK, GR]


def venn(names, circles=None, shade=None, elems=None, labs=None, col=AM, box=(18, 22, 482, 452), univ=True, fs=16, lab_pos=None, rv_shade=True, nums=None):
    """names: nama set; shade(*b) -> True bagi kawasan berlorek; elems: {bits: [unsur]}; nums: {bits: nombor}."""
    VID[0] += 1
    k = VID[0]
    n = len(names)
    circles = circles or (CIRC2 if n == 2 else CIRC3)
    L_, T_, R_, B_ = box
    defs = ''.join(f'<clipPath id="vc{k}_{j}"><circle cx="{x}" cy="{y}" r="{r}"/></clipPath>' for j, (x, y, r) in enumerate(circles))
    defs += f'<clipPath id="vu{k}"><rect x="{L_}" y="{T_}" width="{R_ - L_}" height="{B_ - T_}" rx="8"/></clipPath>'
    sh = ''
    if shade:
        for bits in itertools.product((0, 1), repeat=n):
            if not shade(*bits):
                continue
            mid = f'vm{k}_{"".join(map(str, bits))}'
            outs = ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="black"/>' for (x, y, r), b in zip(circles, bits) if not b)
            defs += f'<mask id="{mid}"><rect x="0" y="0" width="500" height="470" fill="white"/>{outs}</mask>'
            inner = f'<rect x="{L_}" y="{T_}" width="{R_ - L_}" height="{B_ - T_}" fill="{col}" fill-opacity=".42" mask="url(#{mid})"/>'
            g = f'<g clip-path="url(#vu{k})">{inner}</g>'
            for j, b in enumerate(bits):
                if b:
                    g = f'<g clip-path="url(#vc{k}_{j})">{g}</g>'
            sh += g
    o = f'<defs>{defs}</defs>'
    o += GF.rv(sh) if (sh and rv_shade) else sh
    if univ:
        o += f'<rect x="{L_}" y="{T_}" width="{R_ - L_}" height="{B_ - T_}" fill="none" stroke="{MU3}" stroke-width="2.5" rx="8"/>' + GF.T(L_ + 18, T_ + 22, 'ξ', TX, 22)
    for j, ((x, y, r), nm) in enumerate(zip(circles, names)):
        c = SETCOL[j % 3]
        o += f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{c}" stroke-width="3.2"/>'
        lx, ly = (lab_pos[j] if lab_pos else (x + (-0.78 if j == 0 else 0.78 if j == 1 else 0.0) * r, y - 0.86 * r if j < 2 else y + r + 22))
        o += GF.T(lx, ly, nm, c, 22)
    anc = ANC2 if n == 2 else ANC3
    for bits, lst in (elems or {}).items():
        ax, ay = anc[bits] if bits in anc else bits
        m = len(lst)
        cols = 1 if m <= 3 else 2
        rows = (m + cols - 1) // cols
        for q, e in enumerate(lst):
            cx = ax + ((q % cols) - (cols - 1) / 2) * 62
            cy = ay + ((q // cols) - (rows - 1) / 2) * 26
            o += f'<circle cx="{cx - len(str(e)) * 4.3 - 7:.1f}" cy="{cy:.1f}" r="3.2" fill="{TX}"/>' + GF.T(cx, cy, str(e), TX, fs)
    for bits, v in (nums or {}).items():
        ax, ay = anc[bits] if bits in anc else bits
        o += GF.rv(GF.T(ax, ay, str(v), AM, 22))
    return o


def mini_row(items, n=3, w=500):
    """deretan venn kecil: items = [(label, shade, names)]"""
    o = ''
    k = len(items)
    sc = 0.95 / k if k > 2 else 0.47
    for j, (lab, sh, names) in enumerate(items):
        inner = venn(names, shade=sh, rv_shade=False)
        x0 = j * (w / k) + (w / k - 500 * sc) / 2
        o += f'<g transform="translate({x0:.1f},10) scale({sc:.3f})">{inner}</g>' + GF.T(j * (w / k) + w / k / 2, 470 * sc + 38, lab, TX, 16)
    return o, 470 * sc + 60


def SVh(inner, aria, h):
    return f'<svg class="sl-svg" viewBox="0 0 500 {h:.0f}" role="img" aria-label="{aria}">{inner}</svg>'


def four(sub, a, b, c, d):
    return steps(sub, [f'<b>Understanding the problem:</b> {a}', f'<b>Planning a strategy:</b> {b}', f'<b>Implementing the strategy:</b> {c}', f'<b>Making a conclusion:</b> {d}'])


# =====================================================================
# 4.1 PERSILANGAN SET
# =====================================================================
s = '4.1'
c = COL[s]
S(s, 'DEFINITION', 'Intersection of sets',
  p('A solar eclipse occurs when the moon is between the sun and the earth in a straight line. The intersection between the moon and the sun can be seen when parts of the moon and the sun are in the same position.')
  + de(s, f'The intersection of sets exists when there is more than one set. The intersection of set {i("P")} and set {i("Q")} is written using the symbol {CI}. {i("P")} {CI} {i("Q")} is the set that contains the common elements of both set {i("P")} and set {i("Q")}.')
  + note(f'{i("P")} {CI} {i("Q")} is read as "the intersection of set {i("P")} and set {i("Q")}".', 'Info:'),
  SV(venn([i('P'), i('Q')], shade=lambda a, b: a and b) + GF.rv(GF.T(250, 425, f'{i("P")} {CI} {i("Q")}', AM, 22)), 'The shaded region is the intersection of set P and set Q'))

murid = {'Nabil': 'M', 'Afiq': 'MR', 'Hani': 'M', 'Amirul': 'R', 'Navin': 'R', 'Meena': 'M', 'Raj': 'MR', 'Jenny': 'M', 'Khairi': 'R', 'Benjamin': 'MR'}
A_ = [k for k, v in murid.items() if 'M' in v]
B_ = [k for k, v in murid.items() if 'R' in v]
AB = [k for k in A_ if k in B_]
S(s, 'CONCEPT', 'Determining the intersection of sets',
  p('A group of pupils were asked which local fruits they like, namely mangosteen or rambutan. The Venn diagram on the side shows their answers.')
  + bul(s, [f'{i("A")} = {{pupils who like to eat mangosteen}} = {st(A_)}', f'{i("B")} = {{pupils who like to eat rambutan}} = {st(B_)}',
            f'{i("A")} {CI} {i("B")} = {{pupils who like to eat both mangosteen and rambutan}} = {st(AB)}'])
  + de(s, f'The intersection of set {i("A")} and set {i("B")} has the common elements {", ".join(AB[:-1])} and {AB[-1]}, who like to eat mangosteen and rambutan.'),
  SV(venn([i('A'), i('B')], shade=lambda a, b: a and b, elems={(1, 0): [k for k in A_ if k not in AB], (1, 1): AB, (0, 1): [k for k in B_ if k not in AB]}, fs=14, univ=False), 'Venn diagram of pupils who like mangosteen and rambutan'))

xi = list(range(1, 13))
P = [x for x in xi if x % 2]
Q = [2, 3, 5, 7, 11]
R = [x for x in xi if x % 3 == 0]
I = lambda *ss: [x for x in xi if all(x in t for t in ss)]
assert I(P, Q) == [3, 5, 7, 11] and I(P, R) == [3, 9] and I(Q, R) == [3] and I(P, Q, R) == [3]
S(s, 'EXAMPLE 1', 'Listing the elements of the intersection of sets',
  p(f'Given the universal set, ξ = {{{i("x")} : {i("x")} is an integer, 1 ≤ {i("x")} ≤ 12}}, set {i("P")} = {{{i("x")} : {i("x")} is an odd number}}, set {i("Q")} = {{{i("x")} : {i("x")} is a prime number}} and set {i("R")} = {{{i("x")} : {i("x")} is a multiple of 3}}.')
  + p(f'(a) List all the elements of the following intersections of sets. (i) {i("P")} {CI} {i("Q")} (ii) {i("P")} {CI} {i("R")} (iii) {i("Q")} {CI} {i("R")} (iv) {i("P")} {CI} {i("Q")} {CI} {i("R")}')
  + p(f'(b) State the number of elements of the sets in (a).')
  + note(f'Set {i("B")} is a subset of set {i("A")}, {i("B")} ⊂ {i("A")}, when all the elements of set {i("B")} are in set {i("A")}.', 'Flashback:'),
  work([('', [f'{i("P")} = {st(P)}', f'{i("Q")} = {st(Q)}', f'{i("R")} = {st(R)}']),
        ('(a)', [f'(i) {i("P")} {CI} {i("Q")} = {st(I(P, Q))}', f'(ii) {i("P")} {CI} {i("R")} = {st(I(P, R))}', f'(iii) {i("Q")} {CI} {i("R")} = {st(I(Q, R))}', f'(iv) {i("P")} {CI} {i("Q")} {CI} {i("R")} = {st(I(P, Q, R))}']),
        ('(b)', [f'(i) {i("n")}({i("P")} {CI} {i("Q")}) = 4 &nbsp; (ii) {i("n")}({i("P")} {CI} {i("R")}) = 2', f'(iii) {i("n")}({i("Q")} {CI} {i("R")}) = 1 &nbsp; (iv) {i("n")}({i("P")} {CI} {i("Q")} {CI} {i("R")}) = 1'])], s, 1, 18))

subQ = [(250, 245, 175), (285, 270, 85)]
o, h = mini_row([(f'{i("P")} {CI} {i("Q")}', lambda a, b: a and b, [i('P'), i('Q')]), (f'{i("P")} {CI} {i("R")}', lambda a, b, cc: a and cc, [i('P'), i('Q'), i('R')]),
                 (f'{i("P")} {CI} {i("Q")} {CI} {i("R")}', lambda a, b, cc: a and b and cc, [i('P'), i('Q'), i('R')])])
sub_svg = venn([i('P'), i('Q')], circles=subQ, shade=lambda a, b: a and b, lab_pos=[(110, 120), (285, 160)], rv_shade=False)
S(s, 'CONCEPT', 'Intersection of sets with Venn diagrams',
  p('The intersection of two or more sets can be represented by the shaded region as in the Venn diagram on the side.')
  + bul(s, [f'The shaded region is the region that is common to all the sets involved.', f'If {i("Q")} ⊂ {i("P")}, then {i("P")} {CI} {i("Q")} = {i("Q")}.',
            f'If two sets do not have any common elements, their intersection is an empty set.'])
  + note('An empty set is a set that does not contain any elements and can be represented by the symbol φ or { }.', 'Flashback:'),
  stack(SVh(o, 'Shaded regions for the intersection of two and three sets', h),
        SVh(f'<g transform="translate(130,0) scale(0.48)">{sub_svg}</g>' + GF.T(250, 250, f'{i("Q")} ⊂ {i("P")}: {i("P")} {CI} {i("Q")} = {i("Q")}', TX, 16), 'Q is a subset of P', 265)))

J = [2, 4, 5, 7, 8]
K = [4, 5, 6]
Lx = [5, 7, 8, 9]
xi9 = list(range(1, 10))
def reg(sets, xs):
    d = {}
    for x in xs:
        d.setdefault(tuple(int(x in t) for t in sets), []).append(x)
    return d
ej = reg([J, K, Lx], xi9)
IJ = lambda *ss: [x for x in xi9 if all(x in t for t in ss)]
assert IJ(J, K) == [4, 5] and IJ(J, Lx) == [5, 7, 8] and IJ(K, Lx) == [5] and IJ(J, K, Lx) == [5]
S(s, 'EXAMPLE 2', 'Intersection of sets from Venn diagrams',
  p(f'The Venn diagram on the side shows set {i("J")}, set {i("K")} and set {i("L")} such that the universal set, ξ = {st(xi9)}.')
  + p(f'List all the elements of the following intersections of sets. (a) {i("J")} {CI} {i("K")} (b) {i("J")} {CI} {i("L")} (c) {i("K")} {CI} {i("L")} (d) {i("J")} {CI} {i("K")} {CI} {i("L")}')
  + work([('Solution', [f'(a) {i("J")} {CI} {i("K")} = {st(IJ(J, K))}', f'(b) {i("J")} {CI} {i("L")} = {st(IJ(J, Lx))}', f'(c) {i("K")} {CI} {i("L")} = {st(IJ(K, Lx))}', f'(d) {i("J")} {CI} {i("K")} {CI} {i("L")} = {st(IJ(J, K, Lx))}'])], s, 1, 19),
  SV(venn([i('J'), i('K'), i('L')], elems=ej), 'Venn diagram of sets J, K and L'))

A3 = [1, 2, 3, 4, 6, 12]
B3 = [1, 2, 3, 6]
C3 = [13, 14, 15]
assert all(x in A3 for x in B3)
c3 = [(195, 235, 160), (210, 255, 80), (420, 235, 50)]
lp3 = [(75, 110), (210, 162), (420, 170)]
e3 = {(150, 160): [4], (110, 300): [12], (210, 255): [1, 2, 3, 6], (420, 235): [13, 14, 15]}
va = venn([i('A'), i('B'), i('C')], circles=c3, shade=lambda a, b, cc: a and b, elems=e3, lab_pos=lp3, rv_shade=False, box=(18, 52, 482, 420))
S(s, 'EXAMPLE 3', 'Intersections that are subsets or empty sets',
  p(f'Given set {i("A")} = {{factors of 12}}, set {i("B")} = {{factors of 6}} and set {i("C")} = {{13, 14, 15}}.')
  + p(f'(a) List all the elements of the following intersections of sets. (i) {i("A")} {CI} {i("B")} (ii) {i("B")} {CI} {i("C")} (iii) {i("A")} {CI} {i("C")}')
  + p(f'(b) Draw a Venn diagram and shade the region {i("A")} {CI} {i("B")}.')
  + work([('(a)', [f'{i("A")} = {st(A3)}, {i("B")} = {st(B3)}, {i("C")} = {st(C3)}', f'(i) {i("A")} {CI} {i("B")} = {st(B3)}', f'(ii) {i("B")} {CI} {i("C")} = {{ }}', f'(iii) {i("A")} {CI} {i("C")} = φ'])], s, 1, 18),
  stack(f'<svg class="sl-svg" viewBox="0 45 500 380" role="img" aria-label="Set B di dalam set A, set C terpisah">{GF.rv(va)}</svg>',
        note(f'All the elements of set {i("B")} are in set {i("A")}, so {i("A")} {CI} {i("B")} = {i("B")}. Set {i("B")} and set {i("C")} do not have any common elements.', 'Info:')))

xi4 = list(range(1, 10))
A4, B4, C4 = [2, 3, 4, 5, 6, 7], [3, 5, 7], [2, 3, 4, 5]
comp = lambda xs: [x for x in xi4 if x not in xs]
I4 = lambda *ss: [x for x in xi4 if all(x in t for t in ss)]
assert comp(I4(A4, B4)) == [1, 2, 4, 6, 8, 9] and comp(I4(A4, C4)) == [1, 6, 7, 8, 9] and comp(I4(A4, B4, C4)) == [1, 2, 4, 6, 7, 8, 9]
o, h = mini_row([(f'({i("P")} {CI} {i("Q")})′', lambda a, b: not (a and b), [i('P'), i('Q')]), (f'({i("P")} {CI} {i("R")})′', lambda a, b, cc: not (a and cc), [i('P'), i('Q'), i('R')]),
                 (f'({i("P")} {CI} {i("Q")} {CI} {i("R")})′', lambda a, b, cc: not (a and b and cc), [i('P'), i('Q'), i('R')])])
S(s, 'EXAMPLE 4', 'Complement of the intersection of sets',
  de(s, f'The complement of the intersection of sets is written using the symbol " ′ ". ({i("A")} {CI} {i("B")})′ is read as "the complement of the intersection of sets {i("A")} and {i("B")}". The complement of the intersection of sets {i("A")} and {i("B")} means all the elements that are not in the intersection of sets {i("A")} and {i("B")}.')
  + p(f'<b>EXAMPLE 4</b> Given ξ = {{{i("x")} : {i("x")} is an integer, 1 ≤ {i("x")} ≤ 9}}, {i("A")} = {st(A4)}, {i("B")} = {st(B4)} and {i("C")} = {st(C4)}. List all the elements and state the number of elements of (a) ({i("A")} {CI} {i("B")})′ (b) ({i("A")} {CI} {i("C")})′ (c) ({i("A")} {CI} {i("B")} {CI} {i("C")})′'),
  stack(work([('', [f'ξ = {st(xi4)}', f'(a) {i("A")} {CI} {i("B")} = {st(I4(A4, B4))}; ({i("A")} {CI} {i("B")})′ = {st(comp(I4(A4, B4)))}; {i("n")}({i("A")} {CI} {i("B")})′ = 6',
                     f'(b) {i("A")} {CI} {i("C")} = {st(I4(A4, C4))}; ({i("A")} {CI} {i("C")})′ = {st(comp(I4(A4, C4)))}; {i("n")}({i("A")} {CI} {i("C")})′ = 5',
                     f'(c) {i("A")} {CI} {i("B")} {CI} {i("C")} = {st(I4(A4, B4, C4))}; ({i("A")} {CI} {i("B")} {CI} {i("C")})′ = {st(comp(I4(A4, B4, C4)))}; {i("n")} = 7'])], s, 1, 17),
        SVh(o, 'Shaded regions for the complement of the intersection of sets', h)))

xk = ['Scouts', 'Chess', 'Robotics', 'Silat', 'History', 'Netball', 'Youth Cadets']
Pk, Qk, Rk = ['Scouts', 'Chess', 'Robotics'], ['Silat', 'History', 'Netball'], ['Scouts', 'History', 'Youth Cadets']
ek = reg([Pk, Qk, Rk], xk)
compk = lambda xs: [x for x in xk if x not in xs]
Ik = lambda *ss: [x for x in xk if all(x in t for t in ss)]
assert Ik(Pk, Rk) == ['Scouts'] and Ik(Rk, Qk) == ['History'] and Ik(Pk, Qk, Rk) == []
ek_pos = {(1, 0, 0): (140, 150), (0, 1, 0): (360, 150), (0, 0, 1): (250, 375), (1, 0, 1): (175, 268), (0, 1, 1): (325, 268)}
ekx = {ek_pos[b]: v for b, v in ek.items()}
S(s, 'EXAMPLE 5', 'Complement of the intersection of sets with Venn diagrams',
  p(f'Given the co-curricular activities joined by three pupils as in set {i("P")}, set {i("Q")} and set {i("R")} such that ξ = {st(xk)}.')
  + p(f'{i("P")} = {st(Pk)}, {i("Q")} = {st(Qk)}, {i("R")} = {st(Rk)}. List all the elements of the sets (i) ({i("P")} {CI} {i("R")})′ (ii) ({i("R")} {CI} {i("Q")})′ (iii) ({i("P")} {CI} {i("Q")} {CI} {i("R")})′')
  + work([('Solution', [f'(i) {i("P")} {CI} {i("R")} = {{Pengakap}}; ({i("P")} {CI} {i("R")})′ = {st(compk(['Pengakap']))}',
                            f'(ii) {i("R")} {CI} {i("Q")} = {{Sejarah}}; ({i("R")} {CI} {i("Q")})′ = {st(compk(['Sejarah']))}',
                            f'(iii) {i("P")} {CI} {i("Q")} {CI} {i("R")} = {{ }}; ({i("P")} {CI} {i("Q")} {CI} {i("R")})′ = ξ'])], s, 1, 15),
  SV(venn([i('P'), i('Q'), i('R')], shade=lambda a, b, cc: not (a and cc), elems=ekx, fs=13) + GF.T(410, 440, f'({i("P")} {CI} {i("R")})′', AM, 18), 'Shaded region (P ∩ R)′'))

tot, sn, mt, bo = 150, 70, 60, 45
assert sn - bo == 25 and mt - bo == 15 and 25 + 45 + 15 == 85 and tot - 85 == 65
S(s, 'EXAMPLE 6', 'Solving problems involving the intersection of sets',
  p(f'A total of {tot} Form Five pupils were given the opportunity to join intensive classes for the subjects Science and Mathematics. A total of {sn} pupils chose the Science class, {mt} pupils chose the Mathematics class whereas {bo} pupils chose both the Science and Mathematics classes. Calculate (a) the total number of pupils who can join the intensive classes, (b) the total number of pupils who do not join any class.'),
  SV(venn([i('S'), i('M')], nums={(1, 0): 25, (1, 1): 45, (0, 1): 15, (0, 0): 65}), 'Venn diagram of the number of pupils in the Science and Mathematics classes'))

S(s, 'EXAMPLE 6', 'Solving problems (continued)',
  work([('Understanding the problem', [f'ξ = {{150 pupils}}, {i("S")} = {{Science class}}, {i("M")} = {{Mathematics class}}, {i("n")}({i("S")} {CI} {i("M")}) = 45.']),
          ('Planning a strategy', ['Draw a Venn diagram and fill in the given information.']),
          ('Implementing the strategy', ['Science only = 70 − 45 = 25', 'Mathematics only = 60 − 45 = 15', '25 + 45 + 15 = 85; 150 − 85 = 65']),
          ('Conclusion', ['(a) 85 pupils join the intensive classes. (b) 65 pupils do not join any class.'])], s, 2, 16),
  SV(venn([i('S'), i('M')], nums={(1, 0): 25, (1, 1): 45, (0, 1): 15, (0, 0): 65}), 'Venn diagram of the number of pupils in the Science and Mathematics classes'))

T7 = dict(tot=200, ph=160, lp=95, tb=40, lt=6, pl=48, pt=7, po=85)
x7 = T7['ph'] - T7['po'] - T7['pl'] - T7['pt']
y7 = T7['lp'] - T7['pl'] - T7['lt'] - x7
p7 = T7['tb'] - T7['pt'] - x7 - T7['lt']
q7 = T7['tot'] - T7['po'] - T7['pl'] - T7['pt'] - T7['lt'] - x7 - y7 - p7
assert (x7, y7, p7, q7) == (20, 21, 7, 6)
nums7 = {(1, 0, 0): 85, (1, 1, 0): 48, (1, 0, 1): 7, (0, 1, 1): 6, (1, 1, 1): f'x = {x7}', (0, 1, 0): f'y = {y7}', (0, 0, 1): f'p = {p7}', (0, 0, 0): f'q = {q7}'}
S(s, 'EXAMPLE 7', 'Intersection problems with three sets',
  p(f'A total of 200 university students were surveyed on the use of technological devices. The results of the study show that 160 own a mobile phone, 95 own a laptop, 40 own a tablet, 6 own a laptop and a tablet only, 48 own a mobile phone and a laptop only, 7 own a mobile phone and a tablet only and 85 own a mobile phone only. Calculate (a) the total number of students who own all three devices, (b) the total number of students who do not own any of the three devices.')
  + note(f'ξ = {{200 students}}, {i("B")} = {{mobile phone}}, {i("K")} = {{laptop}}, {i("T")} = {{tablet}}. Draw a Venn diagram and fill in the given information.', 'Planning a strategy:'),
  SV(venn([i('B'), i('K'), i('T')], nums={(1, 0, 0): 85, (1, 1, 0): 48, (1, 0, 1): 7, (0, 1, 1): 6, (1, 1, 1): 'x', (0, 1, 0): 'y', (0, 0, 1): 'p', (0, 0, 0): 'q'}), 'Venn diagram of technological device ownership'))

S(s, 'EXAMPLE 7', 'Intersection problems with three sets (continued)',
  work([('Understanding the problem', ['Calculate the number of students who own all three technological devices and those who do not own any device.']),
        ('Planning a strategy', ['Draw a Venn diagram and fill in the given information, starting with the intersection of all three sets.']),
        ('Implementing the strategy', [f'<i>x</i> = 160 − 85 − 48 − 7 = {x7}', f'<i>y</i> = 95 − 48 − 6 − {x7} = {y7}', f'<i>p</i> = 40 − 7 − {x7} − 6 = {p7}', f'<i>q</i> = 200 − 85 − 48 − 7 − 6 − {x7} − {y7} − {p7} = {q7}']),
        ('Conclusion', [f'(a) {x7} students own all three technological devices.', f'(b) {q7} students do not own any of the three technological devices.'])], s, 2, 16),
  SV(venn([i('B'), i('K'), i('T')], nums=nums7), 'Complete Venn diagram'))

# =====================================================================
# 4.2 KESATUAN SET
# =====================================================================
s = '4.2'
c = COL[s]
o, h = mini_row([(f'{i("P")} {CU} {i("Q")}', lambda a, b: a or b, [i('P'), i('Q')]), (f'{i("Q")} {CU} {i("R")}', lambda a, b, cc: b or cc, [i('P'), i('Q'), i('R')]),
                 (f'{i("P")} {CU} {i("Q")} {CU} {i("R")}', lambda a, b, cc: a or b or cc, [i('P'), i('Q'), i('R')])])
S(s, 'DEFINITION', 'Union of sets',
  p('Malaysia consists of various races. However, Malaysians of various races are united as citizens of Malaysia.')
  + de(s, f'The union of set {i("P")} and set {i("Q")} is written using the symbol {CU}. {i("P")} {CU} {i("Q")} represents all the elements in set {i("P")} or set {i("Q")} or both set {i("P")} and set {i("Q")}.')
  + p('The union of two or more sets can be represented by the shaded region as in the Venn diagram on the side.')
  + note('The same element is written only once in the union of sets.', 'Reminder:'),
  SVh(o, 'Union of two and three sets', h))

xi8 = list(range(1, 25))
P8 = [x for x in xi8 if 18 % x == 0]
Q8 = [x for x in xi8 if x % 3 == 0 and x < 20]
R8 = [x for x in xi8 if x % 4 == 0 and x < 20]
U = lambda *ss: sorted(set().union(*ss))
assert U(P8, Q8) == [1, 2, 3, 6, 9, 12, 15, 18] and U(Q8, R8) == [3, 4, 6, 8, 9, 12, 15, 16, 18]
e8 = reg([P8, Q8, R8], U(P8, Q8, R8))
assert (1, 0, 1) not in e8 and (1, 1, 1) not in e8
pos8 = {(1, 0, 0): (140, 150), (1, 1, 0): (250, 150), (0, 1, 0): (360, 150), (0, 1, 1): (318, 268), (0, 0, 1): (250, 370)}
S(s, 'EXAMPLE 8', 'Listing the elements of the union of sets',
  p(f'Given set {i("P")} = {{factors of 18}}, set {i("Q")} = {{multiples of 3 that are less than 20}} and set {i("R")} = {{multiples of 4 that are less than 20}}.')
  + p(f'(a) List all the elements of the sets (i) {i("P")} {CU} {i("Q")} (ii) {i("P")} {CU} {i("R")} (iii) {i("Q")} {CU} {i("R")} (iv) {i("P")} {CU} {i("Q")} {CU} {i("R")}')
  + work([('', [f'{i("P")} = {st(P8)}', f'{i("Q")} = {st(Q8)}', f'{i("R")} = {st(R8)}']),
          ('(a)', [f'(i) {i("P")} {CU} {i("Q")} = {st(U(P8, Q8))}', f'(ii) {i("P")} {CU} {i("R")} = {st(U(P8, R8))}', f'(iii) {i("Q")} {CU} {i("R")} = {st(U(Q8, R8))}', f'(iv) {i("P")} {CU} {i("Q")} {CU} {i("R")} = {st(U(P8, Q8, R8))}'])], s, 1, 17),
  stack(SV(venn([i('P'), i('Q'), i('R')], shade=lambda a, b, cc: a or b, elems={pos8[b]: v for b, v in e8.items()}, univ=False) + GF.T(250, 445, f'(b) {i("P")} {CU} {i("Q")}', AM, 18), 'Shaded region P ∪ Q')))

xi9b = list(range(40, 51))
G9 = [41, 43, 47]
H9 = [x for x in xi9b if x % 4 == 0]
I9 = [x for x in xi9b if x % 5 == 0]
cm9 = lambda xs: [x for x in xi9b if x not in xs]
assert cm9(U(G9, H9)) == [42, 45, 46, 49, 50] and cm9(U(G9, I9)) == [42, 44, 46, 48, 49] and cm9(U(H9, I9)) == [41, 42, 43, 46, 47, 49] and cm9(U(G9, H9, I9)) == [42, 46, 49]
o, h = mini_row([(f'({i("P")} {CU} {i("Q")})′', lambda a, b: not (a or b), [i('P'), i('Q')]), (f'({i("P")} {CU} {i("R")})′', lambda a, b, cc: not (a or cc), [i('P'), i('Q'), i('R')]),
                 (f'({i("P")} {CU} {i("Q")} {CU} {i("R")})′', lambda a, b, cc: not (a or b or cc), [i('P'), i('Q'), i('R')])])
S(s, 'EXAMPLE 9', 'Complement of the union of sets',
  de(s, f'The complement of the union of sets is written as ({i("A")} {CU} {i("B")})′, which is read as "the complement of the union of sets {i("A")} and {i("B")}". The complement of the union of sets {i("A")} and {i("B")} means all the elements that are not in set {i("A")} or set {i("B")}.')
  + p(f'<b>EXAMPLE 9</b> Given ξ = {{{i("x")} : {i("x")} is an integer, 40 ≤ {i("x")} ≤ 50}}, set {i("G")} = {{prime numbers}}, set {i("H")} = {{multiples of 4}} and set {i("I")} = {{multiples of 5}}. List all the elements and state the number of elements of (a) ({i("G")} {CU} {i("H")})′ (b) ({i("G")} {CU} {i("I")})′ (c) ({i("H")} {CU} {i("I")})′ (d) ({i("G")} {CU} {i("H")} {CU} {i("I")})′'),
  stack(work([('', [f'{i("G")} = {st(G9)}, {i("H")} = {st(H9)}, {i("I")} = {st(I9)}', f'(a) ({i("G")} {CU} {i("H")})′ = {st(cm9(U(G9, H9)))}; {i("n")} = 5', f'(b) ({i("G")} {CU} {i("I")})′ = {st(cm9(U(G9, I9)))}; {i("n")} = 5',
                     f'(c) ({i("H")} {CU} {i("I")})′ = {st(cm9(U(H9, I9)))}; {i("n")} = 6', f'(d) ({i("G")} {CU} {i("H")} {CU} {i("I")})′ = {st(cm9(U(G9, H9, I9)))}; {i("n")} = 3'])], s, 1, 17),
        SVh(o, 'Shaded regions for the complement of the union of sets', h)))

xs = ['Kota Kinabalu', 'Sandakan', 'Tawau', 'Kudat', 'Keningau', 'Lahad Datu', 'Semporna', 'Ranau']
As, Bs, Cs = ['Sandakan', 'Tawau', 'Kota Kinabalu', 'Ranau'], ['Sandakan', 'Tawau', 'Kudat', 'Keningau'], ['Sandakan', 'Ranau', 'Kudat', 'Semporna']
cms = lambda xx: [x for x in xs if x not in xx]
assert cms(U(As, Bs)) == ['Lahad Datu', 'Semporna'] and cms(U(Bs, Cs)) == ['Kota Kinabalu', 'Lahad Datu'] and cms(U(As, Bs, Cs)) == ['Lahad Datu']
es = reg([As, Bs, Cs], xs)
S(s, 'EXAMPLE 10', 'Complement of the union of sets with Venn diagrams',
  p(f'Three travel agencies, {i("A")}, {i("B")} and {i("C")}, were selected to hold tourism exhibitions in the state of Sabah.')
  + bul(s, [f'ξ = {st(xs)}', f'{i("A")} = {st(As)}', f'{i("B")} = {st(Bs)}', f'{i("C")} = {st(Cs)}'])
  + work([('List all the elements', [f'(i) ({i("A")} {CU} {i("B")})′ = {st(cms(U(As, Bs)))}', f'(ii) ({i("B")} {CU} {i("C")})′ = {st(cms(U(Bs, Cs)))}', f'(iii) ({i("A")} {CU} {i("B")} {CU} {i("C")})′ = {st(cms(U(As, Bs, Cs)))}'])], s, 1, 16),
  SV(venn([i('A'), i('B'), i('C')], shade=lambda a, b, cc: not (a or b or cc), elems={ANC3[b] if b != (0, 0, 0) else (90, 430): v for b, v in es.items()}, fs=12) + GF.T(410, 445, f'(iii) ({i("A")} {CU} {i("B")} {CU} {i("C")})′', AM, 15), 'Shaded region (A ∪ B ∪ C)′'))

assert 20 - 8 == 12 and 14 - 8 == 6 and 30 - 12 - 8 - 6 == 4 and 12 + 8 + 6 == 26
S(s, 'EXAMPLE 11', 'Solving problems involving the union of sets',
  p('A total of 30 pupils joined a camping programme by the river. The activities carried out were kayaking and fishing. 20 pupils went kayaking and 14 pupils went fishing whereas 8 pupils were involved in both activities. What is the total number of pupils involved in the activities of the programme?'),
  SV(venn([i('A'), i('B')], nums={(1, 0): 12, (1, 1): 8, (0, 1): 6, (0, 0): 4}, shade=lambda a, b: a or b), 'Venn diagram of pupils kayaking and fishing'))

S(s, 'EXAMPLE 11', 'Solving problems (continued)',
  work([('Understanding the problem', [f'ξ = {{30 pupils}}, {i("A")} = {{kayaking}}, {i("B")} = {{fishing}}, {i("n")}({i("A")} {CI} {i("B")}) = 8.']),
          ('Planning a strategy', ['Draw a Venn diagram and fill in the given information.']),
          ('Implementing the strategy', ['Kayaking only = 20 − 8 = 12', 'Fishing only = 14 − 8 = 6', 'Not involved = 30 − 12 − 8 − 6 = 4', f'{i("n")}({i("A")} {CU} {i("B")}) = 30 − 4 = 26 (Check: 12 + 8 + 6 = 26)']),
          ('Conclusion', ['26 pupils were involved in the activities of the programme.'])], s, 2, 16),
  SV(venn([i('A'), i('B')], nums={(1, 0): 12, (1, 1): 8, (0, 1): 6, (0, 0): 4}, shade=lambda a, b: a or b), 'Venn diagram of pupils kayaking and fishing'))

d12 = dict(tot=120, sk=45, mj=30, bc=20, skm=10, mb=8, skb=6, all=4)
skm, mb, skb = 10 - 4, 8 - 4, 6 - 4
sko, mjo, bco = 45 - skm - skb - 4, 30 - skm - mb - 4, 20 - skb - mb - 4
none = 120 - (sko + mjo + bco + skm + mb + skb + 4)
assert (sko, mjo, bco, none) == (33, 16, 10, 45)
S(s, 'EXAMPLE 12', 'Union problems with three sets',
  p('A total of 120 adults were involved in a study on their main choice of reading material. 45 chose newspapers, 30 chose magazines, 20 chose storybooks, 10 chose both newspapers and magazines, 8 chose both magazines and storybooks, 6 chose both newspapers and storybooks and 4 chose all three reading materials. How many did not choose any reading material?')
  + note(f'ξ = {{adults}}, {i("P")} = {{newspapers}}, {i("Q")} = {{magazines}}, {i("R")} = {{storybooks}}. Fill in the middle region first, which is 4.', 'Planning a strategy:'),
  SV(venn([i('P'), i('Q'), i('R')], nums={(1, 1, 1): 4, (1, 1, 0): skm, (0, 1, 1): mb, (1, 0, 1): skb}), 'Venn diagram of reading materials: intersection regions'))

S(s, 'EXAMPLE 12', 'Union problems with three sets (continued)',
  work([('Understanding the problem', ['Calculate the number of people who did not choose any reading material.']),
        ('Planning a strategy', ['Draw a Venn diagram and fill in the given information, starting with the intersection of all three sets.']),
        ('Implementing the strategy', ['10 − 4 = 6, 8 − 4 = 4, 6 − 4 = 2', f'Newspapers only = 45 − 6 − 2 − 4 = {sko}', f'Magazines only = 30 − 6 − 4 − 4 = {mjo}', f'Storybooks only = 20 − 2 − 4 − 4 = {bco}',
                                         f'{i("n")}({i("P")} {CU} {i("Q")} {CU} {i("R")})′ = 120 − 33 − 16 − 10 − 6 − 4 − 2 − 4 = {none}']),
        ('Conclusion', [f'{none} people did not choose any of the reading materials.'])], s, 2, 16),
  SV(venn([i('P'), i('Q'), i('R')], nums={(1, 1, 1): 4, (1, 1, 0): skm, (0, 1, 1): mb, (1, 0, 1): skb, (1, 0, 0): sko, (0, 1, 0): mjo, (0, 0, 1): bco, (0, 0, 0): none}), 'Complete Venn diagram of reading materials'))

# =====================================================================
# 4.3 GABUNGAN OPERASI SET
# =====================================================================
s = '4.3'
c = COL[s]
hobi = [('Aina', 'singing'), ('Zul', 'drawing'), ('Lina', 'dancing'), ('Emi', 'dancing and singing'), ('Gopal', 'drawing'), ('Ira', 'drawing, singing and dancing'),
        ('Adam', 'singing and dancing'), ('Mira', 'dancing and drawing'), ('Jun', 'singing and drawing'), ('Nadia', 'dancing')]
P13 = [n for n, h in hobi if 'singing' in h]
Q13 = [n for n, h in hobi if 'dancing' in h]
R13 = [n for n, h in hobi if 'drawing' in h]
a1 = [n for n, _ in hobi if (n in P13 or n in Q13) and n in R13]
a2 = [n for n, _ in hobi if n in Q13 or (n in P13 and n in R13)]
assert a1 == ['Ira', 'Mira', 'Jun'] and a2 == ['Lina', 'Emi', 'Ira', 'Adam', 'Mira', 'Jun', 'Nadia']
S(s, 'EXAMPLE 13', 'Combined operations on sets',
  de(s, f'Combined operations on sets involve both the intersection of sets ({CI}) and the union of sets ({CU}) at the same time. Combined operations on sets need to be solved from left to right, but if there are operations in brackets, the operations in brackets must be solved first.')
  + p('<b>EXAMPLE 13</b> The table on the side shows the hobbies of a group of pupils. ' + f'{i("P")} = {{pupils who sing}}, {i("Q")} = {{pupils who dance}} and {i("R")} = {{pupils who draw}}. List all the elements of (i) ({i("P")} {CU} {i("Q")}) {CI} {i("R")} (ii) {i("Q")} {CU} ({i("P")} {CI} {i("R")})'),
  stack(table(['Pupil', 'Hobby'], [[n, h] for n, h in hobi[:5]], c, 15).replace('</table>', '</table>') + table(['Pupil', 'Hobby'], [[n, h] for n, h in hobi[5:]], c, 15) if False else
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' + table(['Pupil', 'Hobby'], [[n, h] for n, h in hobi[:5]], c, 15) + table(['Pupil', 'Hobby'], [[n, h] for n, h in hobi[5:]], c, 15) + '</div>',
        work([('', [f'{i("P")} = {st(P13)}', f'{i("Q")} = {st(Q13)}', f'{i("R")} = {st(R13)}',
                f'(i) {i("P")} {CU} {i("Q")} = {st([n for n, _ in hobi if n in P13 or n in Q13])}; ({i("P")} {CU} {i("Q")}) {CI} {i("R")} = {st(a1)}',
                f'(ii) {i("P")} {CI} {i("R")} = {{Ira, Jun}}; {i("Q")} {CU} ({i("P")} {CI} {i("R")}) = {st(a2)}'])], s, 1, 15)))

e13 = reg([P13, Q13, R13], [n for n, _ in hobi])
pos13 = {(1, 0, 0): (140, 150), (0, 1, 0): (360, 150), (0, 0, 1): (250, 370), (1, 1, 0): (250, 140), (1, 0, 1): (186, 262), (0, 1, 1): (314, 262), (1, 1, 1): (250, 222)}
el13 = {pos13[b]: v for b, v in e13.items()}
va = venn([i('P'), i('Q'), i('R')], shade=lambda a, b, cc: (a or b) and cc, elems=el13, fs=13)
vb = venn([i('P'), i('Q'), i('R')], shade=lambda a, b, cc: b or (a and cc), elems=el13, fs=13)
S(s, 'EXAMPLE 13', 'Combined operations on sets with Venn diagrams',
  p(f'(b) Draw a Venn diagram and shade the region that represents each set (i) ({i("P")} {CU} {i("Q")}) {CI} {i("R")} (ii) {i("Q")} {CU} ({i("P")} {CI} {i("R")}).')
  + steps(s, [f'(i) Shade the region for the set ({i("P")} {CU} {i("Q")}).', f'Shade the region for set {i("R")}.', f'The set ({i("P")} {CU} {i("Q")}) {CI} {i("R")} is the common region covering both the set ({i("P")} {CU} {i("Q")}) and set {i("R")}.']),
  SV(va + GF.T(410, 440, f'({i("P")} {CU} {i("Q")}) {CI} {i("R")}', AM, 16), 'Shaded region (P ∪ Q) ∩ R'))

S(s, 'EXAMPLE 13', 'Combined operations on sets with Venn diagrams (continued)',
  steps(s, [f'(ii) Shade the region for set {i("Q")}.', f'Shade the region for the set ({i("P")} {CI} {i("R")}).', f'The set {i("Q")} {CU} ({i("P")} {CI} {i("R")}) is all the regions covering both set {i("Q")} and the set ({i("P")} {CI} {i("R")}).'])
  + note('Intersection: the common region of both sets. Union: all the regions of both sets.', 'Reminder:'),
  SV(vb + GF.T(410, 440, f'{i("Q")} {CU} ({i("P")} {CI} {i("R")})', AM, 16), 'Shaded region Q ∪ (P ∩ R)'))

xi14 = list(range(20, 31))
A14 = [x for x in xi14 if x % 3 == 0]
B14 = [x for x in xi14 if sum(map(int, str(x))) % 2]
C14 = [20, 23, 26, 29, 30]
cm14 = lambda xx: [x for x in xi14 if x not in xx]
i14 = lambda a, b: [x for x in xi14 if x in a and x in b]
u14 = lambda a, b: [x for x in xi14 if x in a or x in b]
r1 = i14(cm14(u14(A14, B14)), C14)
r2 = i14(cm14(A14), u14(B14, C14))
r3 = u14(cm14(i14(A14, C14)), i14(B14, C14))
assert A14 == [21, 24, 27, 30] and B14 == [21, 23, 25, 27, 29, 30] and r1 == [20, 26] and r2 == [20, 23, 25, 26, 29] and r3 == xi14
e14 = reg([A14, B14, C14], xi14)
S(s, 'EXAMPLE 14', 'Complement of combined operations on sets',
  p(f'The complement of combined operations on sets needs to be solved from left to right, but if there are operations in brackets, the operations in brackets must be solved first.')
  + p(f'<b>EXAMPLE 14</b> Given ξ = {{{i("x")} : {i("x")} is an integer, 20 ≤ {i("x")} ≤ 30}}, set {i("A")} = {{{i("x")} : {i("x")} is a multiple of 3}}, set {i("B")} = {{{i("x")} : the sum of the two digits of {i("x")} is an odd number}} and {i("C")} = {st(C14)}. List all the elements of (i) ({i("A")} {CU} {i("B")})′ {CI} {i("C")} (ii) {i("A")}′ {CI} ({i("B")} {CU} {i("C")}) (iii) ({i("A")} {CI} {i("C")})′ {CU} ({i("B")} {CI} {i("C")})')
  + work([('', [f'{i("A")} = {st(A14)}, {i("B")} = {st(B14)}', f'(i) ({i("A")} {CU} {i("B")})′ = {st(cm14(u14(A14, B14)))}; ({i("A")} {CU} {i("B")})′ {CI} {i("C")} = {st(r1)}',
                f'(ii) {i("A")}′ = {st(cm14(A14))}; {i("B")} {CU} {i("C")} = {st(u14(B14, C14))}; {i("A")}′ {CI} ({i("B")} {CU} {i("C")}) = {st(r2)}',
                f'(iii) ({i("A")} {CI} {i("C")})′ = ξ − {{30}}; {i("B")} {CI} {i("C")} = {st(i14(B14, C14))}; combined = ξ'])], s, 1, 15),
  SV(venn([i('A'), i('B'), i('C')], shade=lambda a, b, cc: (not (a or b)) and cc, elems={(ANC3[b] if b != (0, 0, 0) else (75, 405)): v for b, v in e14.items()}, fs=14) + GF.T(400, 445, f'(i) ({i("A")} {CU} {i("B")})′ {CI} {i("C")}', AM, 15), 'Shaded region (A ∪ B)′ ∩ C'))

bs, pp, bm, bspp, ppbm, al = 30, 22, 15, 5, 7, 3
ab, bc = bspp - al, ppbm - al
ao, bo_, co = bs - ab - al, pp - ab - al - bc, bm - bc - al
assert (ao, bo_, co) == (25, 13, 8) and ao + bo_ + co == 46
S(s, 'EXAMPLE 15', 'Solving problems involving combined operations on sets',
  p(f'The Taman Harmoni Residents Association organised several sports competitions. A total of {bs} people joined football, {pp} people joined ping pong and {bm} people joined badminton. {bspp} people joined football and ping pong, {ppbm} people joined ping pong and badminton and {al} people joined all three competitions. No participant joined badminton and football only. Calculate the total number of participants who joined only one competition.')
  + note(f'ξ = {{participants}}, {i("A")} = {{football}}, {i("B")} = {{ping pong}}, {i("C")} = {{badminton}}.', 'Planning a strategy:'),
  SV(venn([i('A'), i('B'), i('C')], nums={(1, 1, 1): al, (1, 1, 0): ab, (0, 1, 1): bc, (1, 0, 1): 0}, univ=False), 'Venn diagram of sports participants: intersection regions'))

S(s, 'EXAMPLE 15', 'Solving problems involving combined operations on sets (continued)',
  work([('Understanding the problem', ['Calculate the number of participants who joined one competition only.']),
        ('Planning a strategy', ['Draw a Venn diagram and fill in the given information, starting with the intersection of all three sets.']),
        ('Implementing the strategy', [f'{bspp} − {al} = {ab}, {ppbm} − {al} = {bc}', f'Football only = {bs} − {ab} − {al} = {ao}', f'Ping pong only = {pp} − {ab} − {al} − {bc} = {bo_}', f'Badminton only = {bm} − {bc} − {al} = {co}', f'{ao} + {bo_} + {co} = 46']),
        ('Conclusion', ['46 participants joined one competition only.'])], s, 2, 16),
  SV(venn([i('A'), i('B'), i('C')], nums={(1, 1, 1): al, (1, 1, 0): ab, (0, 1, 1): bc, (1, 0, 1): 0, (1, 0, 0): ao, (0, 1, 0): bo_, (0, 0, 1): co}, univ=False), 'Complete Venn diagram of sports participants'))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'operasiset', 'slides_en.js')
HEAD = '/* Nota Bab 4 ikut buku teks Matematik T4 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
