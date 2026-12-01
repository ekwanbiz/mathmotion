"""Bab 5 T5 Kekongruenan, Pembesaran dan Gabungan Transformasi. Nota ikut buku teks Matematik T5 KSSM
(ayat buku, nombor, nama dan rajah ditukar; semua transformasi disemak dengan kiraan). CONTOH 1–22 ikut buku.
SUBS folder kekongruenan dikekalkan (5.1–5.4)."""
import os, sys, math
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "5.1", "name": "Congruency", "col": "#38BDF8"}, {"no": "5.2", "name": "Enlargement", "col": "#F472B6"}, {"no": "5.3", "name": "Combined Transformation", "col": "#34D399"}, {"no": "5.4", "name": "Tessellation", "col": "#FBBF24"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr
T_, L_ = GF.T, GF.L
GRID, GRID2 = GF.GRID, GF.GRID2


def SVh(inner, aria, h, y0=0):
    return f'<svg class="sl-svg" viewBox="0 {y0} 500 {h:.0f}" role="img" aria-label="{aria}">{inner}</svg>'


def f1(v):
    return f'{v:.1f}'


# ---------- transformasi (disemak dengan Fraction) ----------
def tr(v):
    return lambda p: (p[0] + v[0], p[1] + v[1])


def rot(c, deg):  # deg > 0 lawan arah jam
    k = {90: (0, -1, 1, 0), -90: (0, 1, -1, 0), 180: (-1, 0, 0, -1)}[deg]
    return lambda p: (c[0] + k[0] * (p[0] - c[0]) + k[1] * (p[1] - c[1]), c[1] + k[2] * (p[0] - c[0]) + k[3] * (p[1] - c[1]))


def ref(kind, a=0):
    return {'x': lambda p: (2 * a - p[0], p[1]), 'y': lambda p: (p[0], 2 * a - p[1]), 'yx': lambda p: (p[1], p[0])}[kind]


def enl(c, k):
    k = Fr(k)
    return lambda p: (c[0] + k * (p[0] - c[0]), c[1] + k * (p[1] - c[1]))


def ap(f, pts):
    return [f(q) for q in pts]


def area(pts):
    return abs(sum(Fr(pts[i][0]) * pts[(i + 1) % len(pts)][1] - Fr(pts[(i + 1) % len(pts)][0]) * pts[i][1] for i in range(len(pts)))) / 2


def cs(q):
    def n(v):
        v = Fr(v)
        return mn(v) if v.denominator == 1 else f'{float(v):g}'.replace('-', '−')
    return f'({n(q[0])}, {n(q[1])})'


mn = GF.mn


# ---------- lukisan ----------
def poly(g, pts, col, lab='', dash=None, fill=True, ls=17, lo=(0, 0)):
    P = [g.P(*q) for q in pts]
    d = f' stroke-dasharray="{dash}"' if dash else ''
    s = f'<polygon points="{" ".join(f"{f1(a)},{f1(b)}" for a, b in P)}" fill="{col + "33" if fill else "none"}" stroke="{col}" stroke-width="3" stroke-linejoin="round"{d}/>'
    if lab:
        cx = sum(a for a, _ in P) / len(P) + lo[0]; cy = sum(b for _, b in P) / len(P) + lo[1]
        s += T_(cx, cy, lab, col, ls)
    g.add(s)
    return g


def gsvg(g, aria, pad=34):
    xs = [g.L - pad, g.R + pad]
    return f'<svg class="sl-svg" viewBox="0 {f1(g.T_ - 40)} 500 {f1(g.B - g.T_ + 70)}" role="img" aria-label="{aria}">{g.svg()}</svg>'


def plain(bx, xr, yr):
    """grid tanpa paksi (untuk pembesaran pada pusat P)."""
    g = GF.Gr(bx, xr, yr, labels=False, equal=True)
    L0, T0, R0, B0 = g.L, g.T_, g.R, g.B
    g.out = []
    for x in range(xr[0], xr[1] + 1):
        g.out.append(L_((g.X(x), g.T_), (g.X(x), g.B), GRID2, 1.2))
    for y in range(yr[0], yr[1] + 1):
        g.out.append(L_((g.L, g.Y(y)), (g.R, g.Y(y)), GRID2, 1.2))
    return g


def shape(pts, names, col, sides=(), angs=(), ra=(), fill=True):
    """bentuk dalam koordinat skrin; label bucu ke luar; sides = [(i, j, teks)], angs = [(i, teks)], ra = [i] sudut tegak."""
    cx = sum(a for a, _ in pts) / len(pts); cy = sum(b for _, b in pts) / len(pts)
    s = f'<polygon points="{" ".join(f"{f1(a)},{f1(b)}" for a, b in pts)}" fill="{col + "26" if fill else "none"}" stroke="{col}" stroke-width="3" stroke-linejoin="round"/>'
    for (a, b), nm in zip(pts, names):
        dx, dy = a - cx, b - cy; r = math.hypot(dx, dy) or 1
        s += T_(a + 17 * dx / r, b + 17 * dy / r, nm, TX, 17)
    for i, j, t in sides:
        (a, b), (c_, d) = pts[i], pts[j]
        mx, my = (a + c_) / 2, (b + d) / 2
        nx, ny = mx - cx, my - cy; r = math.hypot(nx, ny) or 1
        s += T_(mx + 22 * nx / r, my + 20 * ny / r, t, MU3, 15, w=600)
    n = len(pts)
    for i, t in angs:
        a, b = pts[i]
        s += T_(a + 0.3 * (cx - a), b + 0.3 * (cy - b), t, AM, 14, w=600)
    for i in ra:
        a, b = pts[i]; p1, p2 = pts[i - 1], pts[(i + 1) % n]
        u = ((p1[0] - a), (p1[1] - b)); v = ((p2[0] - a), (p2[1] - b))
        lu, lv = math.hypot(*u), math.hypot(*v); u = (12 * u[0] / lu, 12 * u[1] / lu); v = (12 * v[0] / lv, 12 * v[1] / lv)
        s += f'<path d="M{f1(a + u[0])} {f1(b + u[1])} L{f1(a + u[0] + v[0])} {f1(b + u[1] + v[1])} L{f1(a + v[0])} {f1(b + v[1])}" fill="none" stroke="{MU3}" stroke-width="2"/>'
    return s


def ps4(a, b, c_, d, s, fs=15):
    return work([('Understanding the problem', a), ('Planning a strategy', b), ('Implementing the strategy', c_), ('Making a conclusion', d)], s, 2, fs)


# =====================================================================
# 5.1 KEKONGRUENAN
# =====================================================================
s = '5.1'
c = COL[s]
f0 = shape([(40, 250), (200, 250), (200, 120), (60, 110)], 'ABCD', TR, angs=[]) + shape([(300, 250), (460, 250), (440, 110), (300, 120)], 'RQPS', PK)
S(s, 'DEFINITION', 'Differentiating congruent and non-congruent shapes',
  p('Pairs of objects that have the same size and shape even though their positions or arrangements are different are said to be <b>congruent</b>.')
  + de(s, 'Two congruent polygons have the same measurements of <b>corresponding side lengths</b> and <b>corresponding angles</b>.')
  + table(['Corresponding side lengths', 'Corresponding angles'], [['AB = RQ', '∠BAD = ∠QRS'], ['BC = QP', '∠ABC = ∠RQP'], ['CD = PS', '∠BCD = ∠QPS'], ['AD = RS', '∠ADC = ∠RSP']], c, 16),
  stack(SVh(f0, 'Congruent quadrilaterals ABCD and PQRS', 190, 90),
        note('If one of the corresponding side lengths or corresponding angles is not equal between two shapes, then the two shapes are not congruent.', 'Remember:')))

assert math.isclose(math.degrees(math.atan(15 / 8)), 61.93, abs_tol=0.01) and 8 ** 2 + 15 ** 2 == 17 ** 2
fa = shape([(40, 230), (120, 230), (40, 80)], 'ABC', TR, sides=[(0, 1, '8 cm'), (0, 2, '15 cm')], angs=[(2, '28.1°')], ra=[0]) \
    + shape([(330, 230), (330, 80), (250, 80)], 'PRQ', PK, sides=[(0, 1, '15 cm'), (0, 2, '17 cm')], angs=[(2, '61.9°')], ra=[1])
fb = shape([(40, 400), (190, 400), (115, 300)], 'ABC', TR, angs=[(0, '65°'), (1, '65°')]) + shape([(260, 400), (410, 400), (335, 300)], 'PQR', PK, angs=[(2, '55°')])
assert 180 - 65 - 65 == 50
S(s, 'EXAMPLE 1', 'Determining pairs of congruent figures',
  p('Determine whether each of the following pairs of figures is congruent.')
  + work([('(a)', [f'BC = {sq("8² + 15²")} = 17 cm = QP and ∠ABC = 180° − 90° − 28.1° = 61.9° = ∠PQR', 'The measurements of all corresponding side lengths and corresponding angles are the same. Hence, the two figures are congruent.']),
          ('(b)', ['∠ACB = 180° − 65° − 65° = 50° ≠ ∠PRQ', 'Hence, the two figures are not congruent.'])], s, 1, 17),
  SVh(T_(20, 50, '(a)', MU, 16) + fa + T_(20, 290, '(b)', MU, 16) + fb, 'Two pairs of triangles', 400, 30))

S(s, 'CONCEPT', 'Congruency properties of triangles',
  table(['Property', 'Condition'], [['Side-Side-Side (SSS)', 'Each pair of corresponding sides is equal in length.'], ['Side-Angle-Side (SAS)', 'Two corresponding sides are equal in length and the corresponding included angle between the two sides is equal in size.'],
                              ['Angle-Side-Angle (ASA)', 'Two corresponding angles are equal in size and one corresponding side between the two angles is equal in length.'],
                              ['Angle-Angle-Side (AAS)', 'Two corresponding angles are equal in size and one of the corresponding sides that is not between the two angles is equal in length.']], c, 15, False),
  stack(table(['Property', 'Condition'], [['Angle-Angle-Angle (AAA)', 'All three corresponding angles are equal in size; the areas of the pair of triangles must be equal.'],
                                    ['Side-Side-Angle (SSA)', 'Two corresponding sides are equal in length and one corresponding angle that is not included is equal in size; the areas of the pair of triangles must be equal.']], c, 15, False),
        note('Right angle-Hypotenuse-Side (RHS) is a special congruency property for right-angled triangles: the hypotenuse and one corresponding side that is not the hypotenuse are equal.', 'Info:')))

f3 = shape([(40, 200), (190, 200), (150, 90)], 'ABC', TR) + shape([(270, 200), (420, 200), (380, 90)], 'DEF', PK)
S(s, 'EXAMPLE 2 – 4', 'Identifying congruency properties of triangles',
  work([('EXAMPLE 2', ['Two triangles have two corresponding sides and one corresponding angle (not included) that are equal, but their areas are not equal. Are the two triangles congruent?', 'No. The measurements of the other sides and angles are different. The areas are not equal.']),
        ('EXAMPLE 3', ['Triangles ABC and DEF are congruent by the Angle-Side-Angle (ASA) property. Given ∠ACB = ∠DFE. Complete the other characteristics.', 'Side: BC = EF; Angle: ∠ABC = ∠DEF', 'or Side: AC = DF; Angle: ∠BAC = ∠EDF'])], s, 1, 16),
  stack(SVh(f3, 'Triangles ABC and DEF', 160, 65),
        work([('EXAMPLE 4', ['Triangles XYZ and KLM have the same shape and size. State the congruency property if', '(a) ∠XZY = ∠KML, ∠XYZ = ∠KLM, XY = KL → AAS', '(b) XZ = KM, YZ = LM, XY = KL → SSS', '(c) XY = KL, ∠YXZ = ∠LKM, XZ = KM → SAS'])], s, 1, 16)))

f5 = shape([(60, 330), (440, 330), (250, 60)], 'KLM', TR, sides=[]) + GF.L((250, 60), (345, 195), PK, 2.5) + GF.L((250, 60), (155, 195), PK, 2.5) \
    + GF.L((60, 330), (345, 195), AM, 3) + GF.L((440, 330), (155, 195), GR, 3) + T_(130, 190, 'A', TX, 17) + T_(370, 190, 'B', TX, 17)
S(s, 'EXAMPLE 5', 'Proving two triangles are congruent',
  p('The diagram shows an isosceles triangle KLM such that KM = LM. A and B are the midpoints of sides KM and LM respectively. Show that triangles KBM and LAM are congruent.')
  + work([('Solution', ['KM = LM (given)', '∠KMB = ∠LMA (common angle)', f'BM = {F("1", "2")}LM = {F("1", "2")}KM = AM', 'Triangles KBM and LAM satisfy the Side-Angle-Side (SAS) property. Hence, triangles KBM and LAM are congruent.'])], s, 1, 17)
  + note('In engineering, the concept of congruent triangles is used to build bridge supports so that the bridge can be supported in a balanced condition.', 'Info:'),
  SVh(f5, 'Isosceles triangle KLM', 330, 30))

DC, AD, h6 = 16, 17, 15
x6 = int(math.isqrt(AD ** 2 - h6 ** 2))
CS = 96 - DC - AD - DC - AD
AB6 = DC + x6
assert x6 == 8 and CS == 30 and CS == 2 * h6 and 2 * Fr(1, 2) * (DC + AB6) * h6 == 600 and CS * DC + Fr(1, 2) * CS * x6 == 600
f6 = '<g transform="translate(60 10) scale(0.85)">' + shape([(100, 40), (260, 40), (260, 190), (20, 190)], ['D', 'C', 'B/P', 'A/Q'], TR, sides=[(0, 1, '16 cm'), (0, 3, '17 cm')], ra=[1]) \
    + shape([(260, 190), (260, 340), (100, 340), (20, 190)], ['', 'S', 'R', ''], PK, sides=[(1, 2, '16 cm'), (2, 3, '17 cm')], ra=[1]) + '</g>'
S(s, 'EXAMPLE 6', 'Solving problems involving congruency',
  p('Aiman prepares two congruent trapezium-shaped cards ABCD and QPSR with DC = SR = 16 cm and AD = QR = 17 cm. He joins the two cards to form a pentagon. If the perimeter of the pentagon is 96 cm, calculate the area, in cm², of the pentagon.')
  + work([('Understanding the problem', ['Trapeziums ABCD and QPSR are congruent; perimeter of pentagon = 96 cm; calculate the area of the pentagon.']),
          ('Planning a strategy', ['CS = 96 − AD − DC − QR − RS; calculate AB; area of pentagon = 2 × area of trapezium.'])], s, 1, 16),
  stack(SVh(f6, 'Pentagon from two trapeziums', 320, 5),
        work([('Implementing the strategy', ['CS = 96 − 17 − 16 − 17 − 16 = 30 cm, so CB = 15 cm', f'<i>x</i> = {sq("17² − 15²")} = 8 cm; AB = 16 + 8 = 24 cm', f'Area of pentagon = 2 × {F("1", "2")}(16 + 24)(15) = 600 cm²']),
              ('Making a conclusion', ['Hence, the area of the pentagon is 600 cm².'])], s, 1, 14)))

# =====================================================================
# 5.2 PEMBESARAN
# =====================================================================
s = '5.2'
c = COL[s]
f7 = shape([(40, 200), (170, 200), (70, 110)], 'ABC', TR, angs=[(0, '52°'), (1, '71°')]) + shape([(240, 200), (460, 200), (290, 50)], 'EFG', PK, angs=[(0, '52°'), (2, '57°')])
assert 180 - 52 - 71 == 57
S(s, 'CONCEPT', 'Similarity of geometric objects',
  p('Two geometric objects are <b>similar</b> when')
  + bul(s, ['all corresponding angles are equal, that is ∠A = ∠P, ∠B = ∠Q and ∠C = ∠R;', f'all ratios of corresponding sides are equal, that is {F("PQ", "AB")} = {F("QR", "BC")} = {F("RP", "CA")}.'])
  + note('If all corresponding sides of a pair of triangles are proportional, then all corresponding angles are equal in size and vice versa.', 'Remember:')
  + work([('EXAMPLE 7 (a)', ['∠C = 180° − 52° − 71° = 57° = ∠G; ∠A = ∠E = 52°; ∠B = ∠F = 71°', 'All corresponding angles are equal, so triangles ABC and EFG are similar.'])], s, 1, 16),
  stack(SVh(f7, 'Triangles ABC and EFG', 200, 30),
        work([('EXAMPLE 7 (b)', ['Quadrilaterals ABCD and PQRS have all corresponding angles equal. AB = 8 cm, BC = 6 cm, PQ = 12 cm, QR = 12 cm.', f'{F("PQ", "AB")} = {F("12", "8")} = {F("3", "2")}, {F("QR", "BC")} = {F("12", "6")} = 2', 'The ratios of corresponding sides are not equal. Hence, ABCD and PQRS are not similar.'])], s, 1, 15)))

S(s, 'DEFINITION', 'Enlargement and scale factor',
  p('The object and image under an enlargement are similar.')
  + de(s, '<b>Enlargement</b> is a transformation in which all the points of an object move from a fixed point with a constant ratio. The fixed point is known as the <b>centre of enlargement</b> and the constant ratio is known as the <b>scale factor</b>.')
  + formula(f'<i>k</i> = {F("distance of image point from P", "distance of corresponding object point from P")} = {F("corresponding side length of image", "side length of object")}', c)
  + note('When describing an enlargement, we need to state the centre of enlargement and the scale factor.', 'Remember:'),
  table(['Scale factor, <i>k</i>', 'Size of image', 'Position of image relative to P'], [['<i>k</i> &gt; 1', 'Larger', 'Same side as the object'], ['<i>k</i> = 1', 'Same size', 'Same side as the object'],
                                                                         ['0 &lt; <i>k</i> &lt; 1', 'Smaller', 'Same side as the object'], ['−1 &lt; <i>k</i> &lt; 0', 'Smaller', 'Opposite side'],
                                                                         ['<i>k</i> = −1', 'Same size', 'Opposite side'], ['<i>k</i> &lt; −1', 'Larger', 'Opposite side']], c, 15))

A8 = [(1, 2), (3, 2), (1, 4)]
c8a = (-1, 1)
A8i = ap(enl(c8a, 2), A8)
L8 = [(1, -1), (2, -1), (1, -2)]
c8b = (3, -1)
L8i = ap(enl(c8b, -2), L8)
assert A8i == [(3, 3), (7, 3), (3, 7)] and L8i == [(7, -1), (5, -1), (7, 1)]
g8 = GF.Gr((40, 20, 470, 330), (-4, 8), (-5, 8), equal=True)
poly(g8, A8, TR, 'A', ls=14); poly(g8, A8i, TR, "A′", dash='6 4', ls=14); poly(g8, L8, PK, 'L', ls=14); poly(g8, L8i, PK, "L′", dash='6 4', ls=14)
for a, b in zip(A8, A8i):
    g8.seg(c8a, b, MU, 1.5, '4 4')
for a, b in zip(L8, L8i):
    g8.seg(a, b, MU, 1.5, '4 4')
g8.pt(*c8a, '(−1, 1)', AM, dx=-8, dy=-14, anchor='end', size=14); g8.pt(*c8b, '(3, −1)', AM, dx=8, dy=16, anchor='start', size=14)
S(s, 'EXAMPLE 8', 'Describing an enlargement',
  p('The diagram shows two objects and their images under an enlargement. Describe each enlargement by determining the scale factor and the centre of enlargement.')
  + work([('(a) Object A', [f'Scale factor = {F("side length of image", "side length of object")} = {F("4", "2")} = 2', 'A′ is the image of A under an enlargement at centre (−1, 1) with a scale factor of 2.']),
          ('(b) Object L', [f'Scale factor = −{F("distance of L′ from centre", "distance of L from centre")} = −{F("4", "2")} = −2', 'L′ is the image of L under an enlargement at centre (3, −1) with a scale factor of −2.'])], s, 1, 15),
  stack(gsvg(g8, 'Enlargement on a Cartesian plane'), note('The centre of enlargement is the point of intersection of the lines joining each pair of corresponding points. Negative sign of <i>k</i>: the image is on the opposite side and inverted.', 'Info:')))

O10 = [(1, 1), (2, 1), (1, 3)]
P10 = (0, 0)
I10a = ap(enl(P10, 2), O10)
I10b = ap(enl(P10, Fr(-1, 2)), [(2, 2), (4, 2), (2, 4)])
g10 = plain((30, 30, 470, 360), (-3, 5), (-3, 6))
poly(g10, O10, TR, '', ls=13); poly(g10, I10a, TR, '', dash='6 4')
for q in I10a:
    g10.seg(P10, q, MU, 1.5, '4 4')
g10.pt(0, 0, 'P', AM, dx=-8, dy=12, anchor='end')
g10.text(1.3, 1.6, 'object', TR, 13); g10.text(2.8, 3.2, 'image', TR, 13)
S(s, 'EXAMPLE 9', 'Determining the image and object of an enlargement',
  p('The flow chart below shows the steps to determine the image or object of an enlargement.')
  + steps(s, ['Identify the centre of enlargement.', 'Identify the scale factor.', 'Draw projection lines from the centre of enlargement to each vertex.', 'Draw the image or object with a similar shape according to the scale factor.']),
  work([('EXAMPLE 9', ['Based on the given scale factor, determine the object and image of each enlargement.', f'(a) <i>k</i> = {F("3", "4")}: the size of the image is smaller than the object, so the larger shape is the object.', '(b) <i>k</i> = −2: the size of the image is larger than the object, so the smaller shape is the object.'])], s, 1, 18))

S(s, 'EXAMPLE 10 – 11', 'Drawing the image and object of an enlargement',
  work([('EXAMPLE 10', ['<i>k</i> = 2: the distance of each vertex of the image from P is 2 times the distance of the corresponding vertex of the object from P in the same direction (diagram).', f'<i>k</i> = −{F("1", "2")}: the distance of an image vertex is {F("1", "2")} of the distance of the object vertex in the opposite direction.']),
          ('EXAMPLE 11', [f'Given the image, <i>k</i> = {F("1", "3")}: the distance of each vertex of the object from P is 3 times the distance of the corresponding vertex of the image in the same direction.', '<i>k</i> = −3: the distance of each vertex of the object from P is ⅓ of the distance of the corresponding vertex of the image in the opposite direction.'])], s, 1, 17),
  SVh(g10.svg(), 'Enlargement at centre P with scale factor 2', 360, 20))

assert Fr(54, 6) == 9 and Fr(5, 2) ** 2 * 12 == 75 and Fr(81, 9) == 9
S(s, 'FORMULA', 'Area of the image of an enlargement',
  p('During an enlargement, the length of each corresponding side is in a fixed proportion. The ratio of the area of the image to the area of the object is the square of the scale factor.')
  + formula(f'{F("area of image", "area of object")} = <i>k</i>²', c) + formula('Area of image = <i>k</i>² × Area of object', c)
  + table(['', 'Area of object', 'Area of image', 'Scale factor, <i>k</i>'], [['(a)', '6 cm²', '54 cm²', '?'], ['(b)', '12 units²', '?', F('5', '2')], ['(c)', '?', '81 m²', '−3']], c, 16),
  work([('EXAMPLE 12', [f'(a) <i>k</i>² = {F("54", "6")} = 9, so <i>k</i> = 3 or −3', f'(b) Area of image = ({F("5", "2")})² × 12 = {F("25", "4")} × 12 = 75 units²', f'(c) (−3)² = {F("81", "area of object")}, so area of object = {F("81", "9")} = 9 m²'])], s, 1, 18))

k13 = Fr(25, 15)
L2 = Fr(160) / (1 - 1 / k13 ** 2)
assert k13 == Fr(5, 3) and L2 == 250
A13 = (60, 330)
f13 = shape([A13, (450, 330), (330, 80), (60, 80)], 'AEFG', PK, fill=True) + shape([A13, (294, 330), (222, 180), (60, 180)], 'ABCD', TR) \
    + T_(177, 350, '15 cm', MU3, 14, w=600) + T_(372, 350, '10 cm', MU3, 14, w=600)
S(s, 'EXAMPLE 13', 'Solving problems involving enlargement',
  p('In the diagram, trapezium AEFG is the image of trapezium ABCD under an enlargement at centre A. Given AB = 15 cm, BE = 10 cm and the area of the shaded region is 160 cm², calculate (a) the scale factor, (b) the area, in cm², of trapezium AEFG.')
  + work([('Solution', [f'(a) <i>k</i> = {F("AE", "AB")} = {F("15 + 10", "15")} = {F("5", "3")}', '(b) Let the area of ABCD = <i>L</i>₁ and the area of AEFG = <i>L</i>₂.', f'<i>L</i>₂ = ({F("5", "3")})² × <i>L</i>₁, so <i>L</i>₁ = {F("9", "25")}<i>L</i>₂',
                                         f'<i>L</i>₂ − {F("9", "25")}<i>L</i>₂ = 160 → {F("16", "25")}<i>L</i>₂ = 160 → <i>L</i>₂ = 250', 'Hence, the area of trapezium AEFG = 250 cm².'])], s, 1, 16),
  SVh(f13, 'Trapezium ABCD and its image AEFG', 330, 40))

k14 = Fr(4800, 108)
assert k14 == Fr(400, 9) and 12 * Fr(20, 3) == 80 and 9 * Fr(20, 3) == 60 and 80 * 60 == 4800
S(s, 'EXAMPLE 14', 'Enlarging a logo onto a banner',
  p('A rectangular logo measuring 12 cm × 9 cm is drawn by a member of the Young Entrepreneurs Club. The banner of the sales booth is designed based on an enlargement of the logo. If the area of the banner is 0.48 m², what are the length and width of the banner in cm?'),
  work([('Solution', ['Area of logo = 12 × 9 = 108 cm² and area of banner = 0.48 m² = 4 800 cm²', f'<i>k</i>² = {F("4 800", "108")} = {F("400", "9")}, so <i>k</i> = {F("20", "3")}', f'Length = 12 × {F("20", "3")} = 80 cm', f'Width = {F("4 800", "80")} = 60 cm',
                          'The banner measures 80 cm long and 60 cm wide.'])], s, 1, 18))

# =====================================================================
# 5.3 GABUNGAN TRANSFORMASI
# =====================================================================
s = '5.3'
c = COL[s]
S(s, 'CONCEPT', 'Combined transformation',
  table(['Transformation', 'Description that must be stated'], [['Translation', 'Translation vector, e.g. (4, −3) written vertically'], ['Reflection', 'Axis of reflection, e.g. the line <i>x</i> = 5'],
                                                            ['Rotation', 'Centre, angle and direction of rotation'], ['Enlargement', 'Centre of enlargement and scale factor']], c, 15, False)
  + p('To determine the object when the image is given: the translation is done in the opposite direction, a clockwise rotation becomes anticlockwise, and an enlargement with <i>k</i> = 2 becomes <i>k</i> = ½.'),
  stack(de(s, 'The combined transformation <b>AB</b> means transformation <b>B followed by transformation A</b>.'),
        steps(s, ['Object → perform transformation B → first image.', 'First image → perform transformation A → image.', 'To find the object: determine the object under A first, then the object under B.']),
        note('The combined transformation A² means transformation A occurs 2 times consecutively.', 'Remember:')))

A15 = [(-6, 2), (-4, 2), (-6, 5)]
P15, Q15, R15 = tr((6, -4)), rot((-3, 1), 90), enl((-8, -4), 2)
A15p = ap(P15, A15); A15pp = ap(P15, A15p)
B15p = ap(Q15, A15); B15pp = ap(R15, B15p)
assert A15pp == [(6, -6), (8, -6), (6, -3)] and B15p == [(-4, -2), (-4, 0), (-7, -2)] and B15pp == [(0, 0), (0, 4), (-6, 0)]
g15 = GF.Gr((40, 20, 470, 400), (-9, 9), (-7, 6), xs=2, ys=2, gx=1, gy=1, equal=True, fs=12)
poly(g15, A15, TR, 'A', ls=14); poly(g15, A15p, GR, "P(A)", dash='6 4', ls=12, lo=(0, 22)); poly(g15, A15pp, GR, "P²(A)", ls=12, lo=(20, -22))
poly(g15, B15p, PK, "Q(A)", dash='6 4', ls=12, lo=(-6, 22)); poly(g15, B15pp, PK, "RQ(A)", ls=12, lo=(-10, -6))
g15.pt(-3, 1, '(−3, 1)', AM, dx=-6, dy=-14, anchor='end', size=12); g15.pt(-8, -4, '(−8, −4)', AM, dx=4, dy=-12, size=12)
S(s, 'EXAMPLE 15', 'Determining the image under a combined transformation',
  p(f'Triangle A has vertices (−6, 2), (−4, 2) and (−6, 5). Given P = translation ({F("6", "−4")}), Q = a 90° anticlockwise rotation at centre (−3, 1) and R = an enlargement at centre (−8, −4) with a scale factor of 2. Determine the image of A under (a) P², (b) RQ.')
  + work([('(a)', ['A″ is the image of A′ = P(A) under P.', f'Vertices of A″: {cs(A15pp[0])}, {cs(A15pp[1])}, {cs(A15pp[2])}']),
          ('(b)', ['RQ means transformation Q followed by transformation R.', f'Image under Q: {", ".join(cs(q) for q in B15p)}', f'Image under RQ: {", ".join(cs(q) for q in B15pp)}'])], s, 1, 14),
  gsvg(g15, 'Image of triangle A under P squared and RQ'))

G16 = [(1, -8), (5, -8), (5, -4), (3, -4)]
W16, V16 = ref('y', -1), rot((0, 0), 180)
T16inv = enl((1, 4), Fr(-1, 2))
G16a1 = ap(W16, G16); G16a = ap(V16, G16a1)
G16b1 = ap(V16, G16); G16b = ap(T16inv, G16b1)
assert G16a == [(-1, -6), (-5, -6), (-5, -2), (-3, -2)] and G16b == [(2, 2), (4, 2), (4, 4), (3, 4)]
assert ap(V16, ap(W16, G16a)) and ap(W16, ap(V16, G16a)) == G16
assert ap(enl((1, 4), -2), ap(V16, G16b)) == G16 or ap(V16, ap(enl((1, 4), -2), G16b)) == G16
g16 = GF.Gr((40, 20, 470, 420), (-6, 7), (-9, 7), xs=2, ys=2, gx=1, gy=1, equal=True, fs=12)
poly(g16, G16, AM, "G″", ls=14); poly(g16, G16a1, MU3, '', dash='5 4', fill=False); poly(g16, G16a, TR, '(a)', ls=13)
poly(g16, G16b1, MU3, '', dash='5 4', fill=False); poly(g16, G16b, PK, '(b)', ls=13)
g16.seg((-6, -1), (7, -1), GR, 2, '8 5'); g16.text(6.2, -0.4, '<i>y</i> = −1', GR, 13)
S(s, 'EXAMPLE 16', 'Determining the object under a combined transformation',
  p(f'Trapezium G″ is the image of an object under a combined transformation. Given T = an enlargement at centre (1, 4) with a scale factor of −2, V = a 180° rotation about the origin and W = a reflection in the line <i>y</i> = −1. Determine the object of G″ under (a) WV, (b) VT.')
  + note('The order of transformations to find the object is reversed.', 'Remember:')
  + work([('(a)', ['Given the image, to find the object, transformation W is followed by transformation V.', f'Object: {", ".join(cs(q) for q in G16a)}']),
          ('(b)', ['Transformation V followed by transformation T. For T, perform an enlargement with <i>k</i> = −½ at centre (1, 4).', f'Object: {", ".join(cs(q) for q in G16b)}'])], s, 1, 15),
  gsvg(g16, 'Object of trapezium G twice'))

A17, B17, C17 = tr((-4, 3)), ref('yx'), rot((4, 6), -90)
P17 = (6, 2)
i1 = A17(B17(P17)); i2 = B17(C17(P17))
Q17 = (2, 8)
K1 = rot((4, 6), 90)(Q17); K = tr((4, -3))(K1)
assert i1 == (-2, 9) and i2 == (4, 0) and K1 == (2, 4) and K == (6, 1) and C17(A17(K)) == Q17
S(s, 'EXAMPLE 17', 'Combined transformation on points',
  p(f'Given points P(6, 2) and Q(2, 8) on a Cartesian plane. Given A = translation ({F("−4", "3")}), B = a reflection in the line <i>y</i> = <i>x</i> and C = a 90° clockwise rotation at centre (4, 6). (a) Determine the image of point P under the combined transformation (i) AB, (ii) BC. (b) Point Q is the image of point K under the transformation CA. Determine point K.'),
  work([('(a)(i)', ['P′ = B(P) = (2, 6)', f'P″ = A(P′) = (2 − 4, 6 + 3) = {cs(i1)}']), ('(a)(ii)', ['P′ = C(P) = (0, 4)', f'P″ = B(P′) = {cs(i2)}']),
        ('(b)', ['Given the image, to find the object, transformation C is followed by transformation A.', 'For C, perform a 90° anticlockwise rotation at centre (4, 6) on Q: K′ = (2, 4)',
                 f'For A, perform a translation ({F("4", "−3")}) on K′: K = {cs(K)}'])], s, 1, 16))
assert C17(P17) == (0, 4) and B17(P17) == (2, 6)

R18 = [(1, 1), (3, 1), (1, 4)]
A18, B18, C18 = tr((2, -1)), ref('x', 0), rot((0, 0), 180)
AB = ap(A18, ap(B18, R18)); BA = ap(B18, ap(A18, R18)); BC = ap(B18, ap(C18, R18)); CB = ap(C18, ap(B18, R18))
assert AB != BA and BC == CB
ga = GF.Gr((30, 20, 240, 230), (-5, 5), (-2, 5), xs=2, ys=2, gx=1, gy=1, equal=True, fs=11)
poly(ga, R18, TR, 'R', ls=13); poly(ga, AB, GR, 'AB', ls=11); poly(ga, BA, PK, 'BA', ls=11)
gb = GF.Gr((270, 20, 480, 230), (-5, 5), (-5, 5), xs=2, ys=2, gx=1, gy=1, equal=True, fs=11)
poly(gb, R18, TR, 'R', ls=13); poly(gb, BC, AM, 'BC = CB', ls=11, lo=(0, 18))
S(s, 'EXAMPLE 18', 'Commutative law',
  bul(s, ['The combined transformation AB obeys the commutative law if the images under AB and BA are the same.', 'The combined transformation AB does not obey the commutative law if the images under AB and BA are not the same.'])
  + p(f'<b>EXAMPLE 18</b> Given A = translation ({F("2", "−1")}), B = a reflection in the <i>y</i>-axis and C = a 180° rotation about the origin. Determine whether the combined transformations (a) AB, (b) BC obey the commutative law.')
  + work([('(a)', ['The images under AB and BA are not the same, so AB does not obey the commutative law.']), ('(b)', ['The images under BC and CB are the same, so BC obeys the commutative law.'])], s, 1, 16),
  f'<svg class="sl-svg" viewBox="0 -30 500 290" role="img" aria-label="Images AB, BA, BC and CB">{ga.svg()}{gb.svg()}{T_(135, 255, "(a)", MU, 14)}{T_(375, 255, "(b)", MU, 14)}</svg>')

E19 = [(1, 6), (2, 6), (1, 7)]
T19, S19 = rot((0, 5), 180), enl((3, 2), 2)
E19p = ap(T19, E19); E19pp = ap(S19, E19p)
assert E19pp == ap(enl((-1, 6), -2), E19) and E19pp == [(-5, 6), (-7, 6), (-5, 4)]
g19 = GF.Gr((40, 20, 470, 330), (-8, 4), (0, 9), xs=2, ys=2, gx=1, gy=1, equal=True, fs=12)
poly(g19, E19, TR, 'E', ls=13, lo=(14, 0)); poly(g19, E19p, MU3, "E′", dash='5 4', ls=12, lo=(-18, 0)); poly(g19, E19pp, PK, "E″", ls=13)
g19.pt(0, 5, '(0, 5)', AM, size=12); g19.pt(3, 2, '(3, 2)', AM, size=12); g19.pt(-1, 6, '(−1, 6)', GR, dy=-14, size=12)
S(s, 'EXAMPLE 19', 'Describing combined transformations',
  table(['Properties of image', 'Transformation'], [['Congruent, same orientation, distance between corresponding points the same', 'Translation'], ['Congruent, same orientation, distance between corresponding points different', 'Rotation'],
                                         ['Congruent, inverted orientation', 'Reflection'], ['Not congruent: similar and different size', 'Enlargement']], c, 14, False)
  + p('<b>EXAMPLE 19</b> E″ is the image of E under the combined transformation ST. (a) Describe the transformation (i) T, (ii) S. (b) Describe a single transformation which is equivalent to ST.')
  + work([('', ['(a)(i) T is a 180° rotation at centre (0, 5).', '(ii) S is an enlargement at centre (3, 2) with a scale factor of 2.', '(b) An enlargement at centre (−1, 6) with a scale factor of −2.'])], s, 1, 15),
  stack(gsvg(g19, 'Combined transformation ST'), note('Not all combined transformations can be described as a single transformation.', 'Info:')))

PRTU = [(-6, -3), (-2, -3), (-2, 1), (-6, 3)]
V20, U20 = enl((0, 1), Fr(1, 2)), rot((3, 6), 90)
ABCD1 = ap(V20, PRTU); ABCD = ap(U20, ABCD1)
assert ABCD1 == [(-3, -1), (-1, -1), (-1, 1), (-3, 2)] and ABCD == [(10, 0), (10, 2), (8, 2), (7, 0)]
assert area(ABCD) * 4 == area(PRTU) and 5 * 4 - 5 == 15
QRSV = ap(tr((-12, -1)), ABCD)
g20 = GF.Gr((30, 20, 480, 330), (-7, 11), (-4, 7), xs=2, ys=2, gx=1, gy=1, equal=True, fs=11)
poly(g20, PRTU, GR, '', ls=13); poly(g20, QRSV, TX, '', fill=False); poly(g20, ABCD, AM, 'ABCD', ls=12, lo=(0, -26))
for q, n in zip(PRTU, 'PRTU'):
    g20.text(q[0] - 0.5 if q[0] < -4 else q[0] + 0.5, q[1] + (-0.5 if q[1] < 0 else 0.5), n, TX, 13)
g20.pt(0, 1, '(0, 1)', MU3, size=12); g20.pt(3, 6, '(3, 6)', MU3, size=12)
S(s, 'EXAMPLE 20', 'Solving problems involving combined transformations',
  p('The diagram shows a map of a recreational forest area. The shaded region PRTU is a wildlife habitat and inside it there is an observation hut QRSV which is congruent to hut ABCD. ABCD is the image of PRTU under the combined transformation UV. (a) Describe the transformation (i) V, (ii) U. (b) Given the area of hut ABCD is 5 m², calculate the area, in m², of the shaded region.')
  ,
  SVh(g20.svg(), 'Map of the recreational forest', 330, -10))

S(s, 'EXAMPLE 20 (continued)', 'Solving the recreational forest problem',
  SVh(g20.svg(), 'Map of the recreational forest', 330, -10),
  ps4(['ABCD is the image of PRTU under UV.', 'Area of ABCD = 5 m²'], ['UV is an enlargement followed by a rotation. Hence, V is an enlargement and U is a rotation.', 'Use area of image = <i>k</i>² × area of object.'],
      ['(a)(i) V: an enlargement at centre (0, 1) with a scale factor of ½', '(ii) U: a 90° anticlockwise rotation at centre (3, 6)', '(b) 5 = (½)² × area of PRTU', 'Area of PRTU = 5 × 4 = 20 m²', 'Shaded area = 20 − 5 = 15 m²'],
      ['(a) V and U as beside.', '(b) The area of the shaded region is 15 m².'], s, 15))

# =====================================================================
# 5.4 TESELASI
# =====================================================================
s = '5.4'
c = COL[s]


def tri_tess(x0, y0, a, nx, ny, cols, lab=None):
    out = ''
    h = a * math.sqrt(3) / 2
    for j in range(ny):
        for i in range(nx):
            X = x0 + i * a / 2 + (j % 2) * 0; Y = y0 + j * h
            up = (i + j) % 2 == 0
            pts = [(X, Y + h), (X + a, Y + h), (X + a / 2, Y)] if up else [(X, Y), (X + a, Y), (X + a / 2, Y + h)]
            col = cols[(i + j) % len(cols)]
            out += f'<polygon points="{" ".join(f"{f1(p_)},{f1(q_)}" for p_, q_ in pts)}" fill="{col}33" stroke="{col}" stroke-width="2.5"/>'
            if lab and (i, j) in lab:
                out += T_(X + a / 2, Y + (2 * h / 3 if up else h / 3), lab[(i, j)], TX, 16)
    return out


def hex_tess(x0, y0, r, nx, ny, col):
    out = ''
    w = math.sqrt(3) * r
    for j in range(ny):
        for i in range(nx):
            cx = x0 + i * w + (j % 2) * w / 2; cy = y0 + j * 1.5 * r
            pts = [(cx + r * math.cos(math.radians(60 * k + 30)), cy + r * math.sin(math.radians(60 * k + 30))) for k in range(6)]
            out += f'<polygon points="{" ".join(f"{f1(p_)},{f1(q_)}" for p_, q_ in pts)}" fill="{col}33" stroke="{col}" stroke-width="2.5"/>'
    return out


def rh_tess(x0, y0, a, nx, ny, col):
    out = ''
    for j in range(ny):
        for i in range(nx):
            X = x0 + i * a + j * a / 2; Y = y0 + j * a * 0.7
            pts = [(X, Y + a * 0.7), (X + a, Y + a * 0.7), (X + a * 1.5, Y), (X + a / 2, Y)]
            out += f'<polygon points="{" ".join(f"{f1(p_)},{f1(q_)}" for p_, q_ in pts)}" fill="{col}33" stroke="{col}" stroke-width="2.5"/>'
    return out


tt = tri_tess(20, 30, 70, 6, 2, [AM, TR]) + hex_tess(290, 50, 34, 3, 3, PK)
S(s, 'DEFINITION', 'Meaning of tessellation',
  de(s, '<b>Tessellation</b> is a pattern of repeated shapes that fills a plane without any gaps or overlaps.')
  + p('The structure of a honeycomb is a form of tessellation. This structure provides maximum space to store honey.')
  + note('Johannes Kepler (1571–1630) used the concept of tessellation to explore and explain the structure of snowflakes.', 'Info:'),
  SVh(tt + T_(140, 200, 'Equilateral triangle', MU, 14) + T_(370, 200, 'Regular hexagon', MU, 14) + rh_tess(60, 240, 70, 4, 2, GR) + T_(250, 370, 'Rhombus', MU, 14), 'Examples of tessellation', 360, 20))

circ = ''.join(f'<circle cx="{300 + 50 * i}" cy="{80 + 50 * j}" r="24" fill="{TR}33" stroke="{TR}" stroke-width="2.5"/>' for i in range(4) for j in range(3))
S(s, 'EXAMPLE 21', 'Determining tessellations',
  p('Determine whether each of the following shapes is a tessellation.')
  + work([('(a)', ['It is a tessellation consisting of rhombuses only. The repeated shapes fill the plane without any gaps or overlaps.']),
          ('(b)', ['Not a tessellation because there are gaps between the circles.'])], s, 1, 17)
  + note('A tessellation can consist of one type of shape or a combination of several shapes, for example squares and regular octagons.', 'Info:'),
  SVh(rh_tess(20, 70, 52, 3, 3, GR) + T_(110, 210, '(a)', MU, 15) + circ + T_(375, 210, '(b)', MU, 15), 'Tessellation of rhombuses and arrangement of circles', 200, 40))

S(s, 'EXAMPLE 22', 'Designing tessellations using isometric transformations',
  p('Tessellations can be designed using isometric transformations (translation, reflection and rotation) which produce images that are congruent to the object.')
  + p('<b>EXAMPLE 22</b> The diagram shows a tessellation of equilateral triangles. State the transformations involved to produce (a) Q from P, (b) R from P.')
  + work([('(a)', ['Q is the image of P under a reflection in the line BC or a 60° clockwise rotation at centre B.']), ('(b)', ['R is the image of P under a translation of length AB to the right.'])], s, 1, 17)
  ,
  stack(SVh(tri_tess(40, 60, 140, 4, 1, [TR, AM], {(0, 0): 'P', (1, 0): 'Q', (2, 0): 'R'}) + T_(40, 200, 'A', TX, 17) + T_(180, 200, 'B', TX, 17) + T_(110, 45, 'C', TX, 17), 'Tessellation of triangles P, Q, R', 200, 20), note('An Escher-type tessellation (M. C. Escher, 1898–1972) is a tessellation whose shapes can be identified in real life.', 'Info:')))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'kekongruenan', 'slides_en.js')
HEAD = '/* Chapter 5 Form 5 notes (English DLP), following the Form 5 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
