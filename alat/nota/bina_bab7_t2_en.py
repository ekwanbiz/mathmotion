"""Bab 7 T2 Koordinat (ENGLISH / DLP): terjemahan nota BM (bina_bab7_t2.py)."""
import os, math, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import Gr, mn, rv, TR, PA, PU, AM, PK, GR, MU3, TX

SUBS = [{"no": "7.1", "name": "Distance in the Cartesian Coordinate System", "col": "#38BDF8"},
        {"no": "7.2", "name": "Midpoint in the Cartesian Coordinate System", "col": "#34D399"},
        {"no": "7.3", "name": "The Cartesian Coordinate System", "col": "#FB923C"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()

x_, y_ = '<i>x</i>', '<i>y</i>'


def fr(a, b):
    return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'


def sq(x):
    return f'<span style="white-space:nowrap">√<span style="display:inline-block;white-space:nowrap;border-top:2px solid currentColor;padding:2px 3px 0;line-height:1.15">{x}</span></span>'


def co(a, b):
    return f'({mn(a)}, {mn(b)})'


def sub(v, k):
    return f'<i>{v}</i><sub>{k}</sub>'


X1, X2, Y1, Y2 = sub('x', 1), sub('x', 2), sub('y', 1), sub('y', 2)


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def work(blocks, s, cols=1, fs=19):
    c = COL[s]
    out = []
    for lb, lines in blocks:
        inner = ''.join(f'<div class="rv">{ln}</div>' for ln in lines)
        out.append(f'<div>{f"<b style=\"color:{c}\">{lb}</b> " if lb else ""}{inner}</div>')
    return ('<div style="width:100%;align-self:flex-start;background:#131C2E;border:1px solid #22304A;border-radius:22px;padding:18px 22px;'
            + ('display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;' if cols == 2 else 'display:flex;flex-direction:column;gap:10px;')
            + f'font-size:{fs}px;line-height:1.5">' + ''.join(out) + '</div>')


def formula(html, c):
    return f'<div style="display:inline-block;margin:6px 0;padding:10px 18px;border:2px solid {c};border-radius:14px;background:#131C2E;font-size:21px;font-weight:700">{html}</div>'


def SV(inner, aria):
    return GF.svg(inner, aria)


def dist(a, b):
    return math.hypot(b[0] - a[0], b[1] - a[1])


def right_mark(g, x, y, sx, sy, k=0.35):
    """tanda sudut tegak di (x, y); sx, sy = arah (±1) ke kaki."""
    a = g.P(x + sx * k, y); b = g.P(x + sx * k, y + sy * k); c_ = g.P(x, y + sy * k)
    return f'<path d="M{a[0]:.1f} {a[1]:.1f} L{b[0]:.1f} {b[1]:.1f} L{c_[0]:.1f} {c_[1]:.1f}" fill="none" stroke="{MU3}" stroke-width="2"/>'


# =====================================================================
# 7.1 JARAK
# =====================================================================
s = '7.1'
c = COL[s]
g0 = Gr((60, 40, 460, 420), (-4, 4), (-4, 4), equal=True, fs=12)
g0.seg((3, 0), (3, 2), AM, 2.5, '6 5').seg((0, 2), (3, 2), AM, 2.5, '6 5').pt(3, 2, '<i>P</i> (3, 2)', PK, 10, -14)
g0.pt(0, 0, '', TX).text(-0.25, -0.75, 'origin (0, 0)', MU3, 15, 'end')
g0.text(0, -3.4, 'Coordinates (<i>x</i>, <i>y</i>): the value of <i>x</i> is written first', TX, 16).text(1.5, 2.4, '3 units from the <i>y</i>-axis', AM, 14).text(3.2, 1, '2 units', AM, 14, 'start')
S(s, 'CONCEPT', 'Coordinates and the Cartesian plane',
  p('A coordinate is a pair of numbers that is used to determine the position of a point on the Cartesian plane. The coordinate of a point is determined based on the distance from the <i>x</i>-axis, the distance from the <i>y</i>-axis and the origin.')
  + bul(s, ['The Cartesian plane has two axes. The horizontal line is the <i>x</i>-axis and the vertical line is the <i>y</i>-axis.',
            'The two axes intersect each other perpendicularly. The intersection point is the origin which is the starting point of the numbers on both the <i>x</i>-axis and the <i>y</i>-axis.',
            'The value of the numbers increases to the right and upwards, while the value of the numbers decreases to the left and downwards.']),
  SV(g0.svg(), 'Cartesian plane with the point P(3, 2) and the origin'))

g = Gr((50, 40, 470, 420), (0, 7), (0, 6), equal=True)
A, C, B = (1, 1), (5, 1), (5, 4)
g.seg(A, C, AM, 3, '7 6').seg(C, B, AM, 3, '7 6').add(right_mark(g, 5, 1, -1, 1))
g.seg(A, B, PK, 4)
g.pt(*A, 'A', TX, -14, -14, 'end').pt(*B, 'B', TX, 10, -12).pt(*C, 'C', TX, 10, 14)
g.text(3, 0.55, 'horizontal distance', AM, 15).text(5.35, 2.5, 'vertical', AM, 15, 'start').text(5.35, 2.15, 'distance', AM, 15, 'start')
assert dist(A, B) == 5
S(s, 'CONCEPT', 'Distance between two points on the Cartesian plane',
  de(s, 'To determine the distance between two points on a Cartesian plane, the right-angled triangle method is used. Identify the horizontal distance and the vertical distance of the two points.')
  + p('<i>AB</i> is the shortest distance, taken without going through <i>C</i>. The Pythagoras theorem is used to calculate the distance <i>AB</i>, that is')
  + formula(f'<i>AB</i>² = <i>AC</i>² + <i>CB</i>² , <i>AB</i> = {sq("<i>AC</i>² + <i>CB</i>²")}', c)
  + note('This distance can be determined from the scale on the <i>x</i>-axis and the <i>y</i>-axis.', 'Reminder:'),
  SV(g.svg(), 'Points A and B with the horizontal distance AC and the vertical distance CB'))

# CONTOH 1: skala
o = GF.box(14, 14, 230, 214) + GF.box(256, 14, 230, 214) + GF.box(14, 242, 230, 214) + GF.box(256, 242, 230, 214)
o += GF.T(32, 34, '(a)', c, 17, 'start') + GF.T(274, 34, '(b)', c, 17, 'start') + GF.T(32, 262, '(c)', c, 17, 'start') + GF.T(274, 262, '(d)', c, 17, 'start')
ga = Gr((60, 52, 220, 212), (-3, 3), (-3, 4), 1, 1, fs=11, equal=True); ga.pt(-1, 3, 'A', TX, -10, 0, 'end').pt(-1, -2, 'B', TX, -10, 0, 'end').seg((-1, 3), (-1, -2), PK, 3)
gb = Gr((290, 60, 466, 212), (-15, 20), (-3, 4), 5, 1, fs=11); gb.pt(-10, 2, 'P', TX, 0, -14, 'middle').pt(15, 2, 'Q', TX, 0, -14, 'middle').seg((-10, 2), (15, 2), PK, 3)
gc = Gr((50, 288, 226, 440), (-30, 30), (-3, 3), 10, 1, fs=11); gc.pt(-10, -2, 'D', TX, 0, -14, 'middle').pt(20, -2, 'E', TX, 0, -14, 'middle').seg((-10, -2), (20, -2), PK, 3)
gd = Gr((300, 288, 466, 440), (-4, 4), (-4, 10), 1, 2, fs=11); gd.pt(2, 8, 'F', TX, 10, 0).pt(2, -2, 'G', TX, 10, 0).seg((2, 8), (2, -2), PK, 3)
o += ga.svg() + gb.svg() + gc.svg() + gd.svg()
S(s, 'EXAMPLE 1', 'Distance based on scales',
  p('Determine the distance between two points in the following Cartesian planes.')
  + work([('(a)', ['The scale on the <i>x</i>-axis and the <i>y</i>-axis is 1 unit.', 'Distance <i>AB</i> = 5 × 1', '= 5 units']),
          ('(b)', ['The scale on the <i>x</i>-axis is 5 units, the <i>y</i>-axis is 1 unit.', 'Distance <i>PQ</i> = 5 × 5', '= 25 units']),
          ('(c)', ['The scale on the <i>x</i>-axis is 10 units, the <i>y</i>-axis is 1 unit.', 'Distance <i>DE</i> = 3 × 10', '= 30 units']),
          ('(d)', ['The scale on the <i>x</i>-axis is 1 unit, the <i>y</i>-axis is 2 units.', 'Distance <i>FG</i> = 5 × 2', '= 10 units'])], s, 2, 16)
  + note('Each box represents a unit. The scales can also be written in sequences such as 2, 4, 6, 8, ... or 5, 10, 15, ...', 'Do you know:'),
  SV(o, 'Four Cartesian planes with different scales'))

# 7.1.2 rumus garis mengufuk/mencancang
o = GF.box(14, 14, 472, 214) + GF.box(14, 242, 472, 214)
o += GF.T(32, 36, '(i)', c, 17, 'start') + GF.T(32, 264, '(ii)', c, 17, 'start')
o += GF.arrow((80, 200), (440, 200), GF.AX, 2.5) + GF.arrow((100, 215), (100, 40), GF.AX, 2.5) + GF.T(92, 214, 'O', MU3, 15, 'end')
o += GF.L((180, 120), (380, 120), PK, 4) + '<circle cx="180" cy="120" r="6" fill="#E6EDF7"/><circle cx="380" cy="120" r="6" fill="#E6EDF7"/>'
o += GF.T(180, 95, 'A', TX, 17) + GF.T(380, 95, 'B', TX, 17) + GF.T(180, 148, f'({X1}, {Y1})', TX, 16) + GF.T(380, 148, f'({X2}, {Y1})', TX, 16)
o += GF.arrow((80, 428), (440, 428), GF.AX, 2.5) + GF.arrow((100, 443), (100, 268), GF.AX, 2.5) + GF.T(92, 442, 'O', MU3, 15, 'end')
o += GF.L((260, 300), (260, 400), PK, 4) + '<circle cx="260" cy="300" r="6" fill="#E6EDF7"/><circle cx="260" cy="400" r="6" fill="#E6EDF7"/>'
o += GF.T(245, 300, 'C', TX, 17, 'end') + GF.T(245, 400, 'D', TX, 17, 'end') + GF.T(276, 300, f'({X1}, {Y2})', TX, 16, 'start') + GF.T(276, 400, f'({X1}, {Y1})', TX, 16, 'start')
S(s, 'FORMULA', 'Distance formula: lines parallel to an axis',
  p('Distance can be determined if,')
  + bul(s, [f'(i) two points have the same <i>y</i>-coordinate. Distance <i>AB</i> = ({X2} − {X1}) units',
            f'(ii) two points have the same <i>x</i>-coordinate. Distance <i>CD</i> = ({Y2} − {Y1}) units'])
  + note('A line with the same <i>y</i>-coordinate is parallel to the <i>x</i>-axis. A line with the same <i>x</i>-coordinate is parallel to the <i>y</i>-axis.', 'Reminder:'),
  SV(o, 'Horizontal line AB and vertical line CD'))

# CONTOH 2 & 3
g = Gr((150, 40, 470, 420), (0, 8), (0, 8), equal=True, fs=12)
Aa, Cc, Bb = (2, 7), (2, 1), (7, 1)
g.seg(Aa, Cc, AM, 3).seg(Cc, Bb, AM, 3).seg(Aa, Bb, PK, 3.5).add(right_mark(g, 2, 1, 1, 1))
g.pt(*Aa, '<i>A</i> (2, <i>y</i>)', TX, 10, -12).pt(*Cc, '<i>C</i> (2, 1)', TX, -8, 18, 'middle').pt(*Bb, '<i>B</i> (<i>x</i>, 1)', TX, 0, 18, 'middle')
g.text(1.6, 4, '6 units', AM, 15, 'end').text(4.5, 0.6, '5 units', AM, 15)
S(s, 'EXAMPLE 2', 'Distance of horizontal and vertical lines',
  p('Calculate the distance between the following pairs of points. (a) (−1, −3) and (5, −3) (b) (0, 4) and (0, −3)')
  + work([('(a)', ['The distance between the points is', '= 5 − (−1)', '= 6 units']), ('(b)', ['The distance between the points is', '= 4 − (−3)', '= 7 units'])], s, 2, 18)
  + p('<b>EXAMPLE 3</b> The diagram shows the distance between two points <i>A</i> and <i>B</i>. Complete the coordinates of <i>A</i> and <i>B</i>.')
  + work([('', ['<i>y</i> − 1 = 6 units', '<i>y</i> = 6 + 1 = 7 units', 'Therefore, the coordinates of <i>A</i> are (2, 7).']), ('', ['<i>x</i> − 2 = 5 units', '<i>x</i> = 5 + 2 = 7 units', 'Therefore, the coordinates of <i>B</i> are (7, 1).'])], s, 2, 18),
  SV(g.svg(), 'Right-angled triangle ACB with AC 6 units and CB 5 units'))

# 7.1.3 rumus
o = ''
g = Gr((60, 40, 470, 420), (0, 8), (0, 7), labels=False, equal=True)
P1, P2 = (1.5, 5.5), (6.5, 1.5)
g.seg(P1, (1.5, 1.5), AM, 3, '7 6').seg((1.5, 1.5), P2, AM, 3, '7 6').seg(P1, P2, PK, 4).add(right_mark(g, 1.5, 1.5, 1, 1))
g.pt(*P1, f'<i>A</i> ({X1}, {Y1})', TX, 10, -14).pt(*P2, f'<i>B</i> ({X2}, {Y2})', TX, -8, -18, 'middle')
g.text(4, 1.05, f'{X2} − {X1}', AM, 16).text(1.25, 3.5, f'{Y2} − {Y1}', AM, 16, 'end')
S(s, 'FORMULA', 'Distance between two points on a plane',
  p('If the straight line joining two points on a Cartesian plane is not parallel to the <i>x</i>-axis or the <i>y</i>-axis, the distance between the two points can be determined using the Pythagoras theorem.')
  + p('The distance <i>AB</i> is the hypotenuse. The Pythagoras theorem formula is used to determine the distance between two points on a Cartesian plane.')
  + formula(f'Distance between two points on a Cartesian plane = {sq(f"({X2} − {X1})² + ({Y2} − {Y1})²")}', c)
  + note(f'The Pythagoras theorem states that for any right-angled triangle, the square of the hypotenuse is equal to the sum of the squares of the other sides: <i>c</i> = {sq("<i>a</i>² + <i>b</i>²")}', 'Flashback:'),
  SV(g.svg(), 'Slanting line AB with horizontal distance x2 − x1 and vertical distance y2 − y1'))

# CONTOH 4
g = Gr((80, 40, 470, 420), (0, 8), (0, 7), equal=True, fs=12)
A4, B4, C4 = (2, 6), (7, 2), (2, 2)
g.seg(A4, C4, AM, 3, '7 6').seg(C4, B4, AM, 3, '7 6').seg(A4, B4, PK, 4).add(right_mark(g, 2, 2, 1, 1))
g.pt(*A4, '<i>A</i> (2, 6)', TX, 10, -12).pt(*B4, '<i>B</i> (7, 2)', TX, 0, -18, 'middle').pt(*C4, '<i>C</i>', TX, -12, 14, 'end')
g.text(1.7, 4, '4 units', AM, 15, 'end').text(4.5, 1.55, '5 units', AM, 15)
assert 5 ** 2 + 4 ** 2 == 41 and f'{math.sqrt(41):.2f}' == '6.40'
S(s, 'EXAMPLE 4', 'Distance between two points',
  p('Calculate the distance between point <i>A</i> and point <i>B</i> on the Cartesian plane in the diagram.')
  + work([('Method 1', ['Draw a right-angled triangle <i>ACB</i>. <i>AC</i> = 4 units, <i>BC</i> = 5 units', 'Using the Pythagoras theorem,', '<i>AB</i>² = <i>BC</i>² + <i>AC</i>²', '<i>AB</i>² = 5² + 4² = 25 + 16', f'<i>AB</i> = {sq("41")} = 6.40 units']),
          ('Method 2', [f'Distance = {sq(f"({X2} − {X1})² + ({Y2} − {Y1})²")}', f'Distance <i>AB</i> = {sq("(7 − 2)² + (2 − 6)²")}', f'= {sq("5² + (−4)²")}', f'= {sq("25 + 16")} = {sq("41")}', '= 6.40 units',
                        'Hence, the distance <i>AB</i> is 6.40 units.'])], s, 2, 17),
  SV(g.svg(), 'Points A(2, 6) and B(7, 2) with the right-angled triangle ACB'))

# CONTOH 5
o = GF.box(14, 14, 472, 200) + GF.box(14, 228, 472, 228) + GF.T(32, 34, '(a)', c, 17, 'start') + GF.T(32, 248, '(b)', c, 17, 'start')
Q_, R_, P_ = (110, 170), (390, 170), (390, 70)
o += f'<polygon points="{Q_[0]},{Q_[1]} {R_[0]},{R_[1]} {P_[0]},{P_[1]}" fill="{TR}22" stroke="{TR}" stroke-width="3.5"/>'
o += f'<path d="M376 170 L376 156 L390 156" fill="none" stroke="{MU3}" stroke-width="2"/>'
o += GF.T(96, 172, 'Q', TX, 17, 'end') + GF.T(400, 64, 'P', TX, 17, 'start') + GF.T(250, 192, '6 cm', MU3, 16) + GF.T(400, 122, '4 cm', MU3, 16, 'start')
gb = Gr((110, 262, 380, 440), (-4, 5), (-2, 6), fs=11, equal=True)
gb.seg((-3, 5), (3, -1), PK, 3.5).pt(-3, 5, '<i>P</i> (−3, 5)', TX, 8, -12).pt(3, -1, '<i>Q</i> (3, −1)', TX, 10, 0)
o += gb.svg()
assert f'{math.sqrt(52):.2f}' == '7.21' and f'{math.sqrt(72):.2f}' == '8.49'
S(s, 'EXAMPLE 5', 'Distance between point P and point Q',
  p('Calculate the distance between point <i>P</i> and point <i>Q</i>.')
  + work([('(a)', ['<i>PQ</i>² = 6² + 4²', '= 36 + 16', f'<i>PQ</i> = {sq("52")}', '= 7.21 cm', 'Hence, the distance <i>PQ</i> is 7.21 cm.']),
          ('(b)', [f'<i>PQ</i> = {sq("[3 − (−3)]² + (−1 − 5)²")}', f'= {sq("6² + (−6)²")}', f'= {sq("36 + 36")}', f'= {sq("72")}', '= 8.49 units', 'Hence, the distance <i>PQ</i> is 8.49 units.'])], s, 2, 18),
  SV(o, 'Right-angled triangle PQ and the points P(−3, 5), Q(3, −1)'))

# CONTOH 6 penyelesaian masalah
g = Gr((70, 60, 470, 400), (-1, 8), (-1, 6), equal=True, fs=12)
A6, B6, C6 = (1, 1), (4, 5), (7, 1)
g.add(f'<polygon points="{" ".join(f"{g.X(a):.1f},{g.Y(b):.1f}" for a, b in (A6, B6, C6))}" fill="{TR}22" stroke="{TR}" stroke-width="3.5"/>')
g.pt(*A6, '<i>A</i> (1, 1)', TX, -6, 18, 'middle').pt(*B6, '<i>B</i> (4, 5)', TX, 0, -16, 'middle').pt(*C6, '<i>C</i> (7, 1)', TX, 6, 18, 'middle')
assert dist(A6, B6) == 5 and dist(B6, C6) == 5 and dist(A6, C6) == 6
S(s, 'EXAMPLE 6', 'Solving problems',
  p('Calculate the perimeter of an isosceles triangle if the vertices of the triangle are <i>A</i> (1, 1), <i>B</i> (4, 5) and <i>C</i> (7, 1).')
  + work([('Understanding the problem', ['<i>ABC</i> is an isosceles triangle with vertices <i>A</i> (1, 1), <i>B</i> (4, 5) and <i>C</i> (7, 1).']),
          ('Planning the strategy', ['Draw the triangle and plot the points on the Cartesian plane.', 'Perimeter of ∆<i>ABC</i> = <i>AB</i> + <i>BC</i> + <i>AC</i>', 'Determine the distances <i>AC</i> and <i>AB</i>.']),
          ('Implementing the strategy', [f'Distance <i>AB</i> = {sq("3² + 4²")} = {sq("9 + 16")} = {sq("25")} = 5 units', '<i>AB</i> = <i>BC</i> = 5 units, <i>AC</i> = 7 − 1 = 6 units']),
          ('Conclusion', ['Hence, the perimeter of the triangle <i>ABC</i> is 5 + 5 + 6 = 16 units.'])], s, 1, 17),
  SV(g.svg(), 'Isosceles triangle A(1, 1), B(4, 5), C(7, 1)'))

# CONTOH 7
g = Gr((70, 40, 470, 420), (0, 9), (0, 15), 1, 2, equal=True, fs=12)
A7, B7 = (2, 2), (7, 14)
g.seg(A7, (7, 2), AM, 3, '7 6').seg((7, 2), B7, AM, 3, '7 6').seg(A7, B7, PK, 4).add(right_mark(g, 7, 2, -1, 1, .4))
g.pt(*A7, '<i>A</i> (<i>v</i>, 2)', TX, -10, 16, 'end').pt(*B7, '<i>B</i> (7, 14)', TX, -10, -4, 'end').pt(7, 2, '<i>C</i>', TX, 10, 14)
g.text(4.1, 8.8, '13 units', PK, 16, 'end')
assert (7 - 2) ** 2 + 12 ** 2 == 169
S(s, 'EXAMPLE 7', 'Finding an unknown coordinate',
  p('Given that the distance <i>AB</i> = 13 units. Calculate the value of <i>v</i>.')
  + work([('Understanding the problem', ['Calculate the value of <i>v</i>.']),
          ('Planning the strategy', ['Distance <i>AB</i> = 13', f'Distance formula = {sq(f"({X2} − {X1})² + ({Y2} − {Y1})²")}']),
          ('Implementing the strategy', [f'<i>AB</i> = {sq("(7 − <i>v</i>)² + (14 − 2)²")}', f'13 = {sq("(7 − <i>v</i>)² + 12²")} = {sq("(7 − <i>v</i>)² + 144")}',
                                     f'13² = (7 − <i>v</i>)² + 144, 169 − 144 = (7 − <i>v</i>)²', f'{sq("25")} = 7 − <i>v</i>, 5 = 7 − <i>v</i>, <i>v</i> = 7 − 5 = 2']),
          ('Conclusion', ['Hence, the value of <i>v</i> is 2.'])], s, 1, 17),
  SV(g.svg(), 'Line AB of length 13 units with A(v, 2) and B(7, 14)'))

# =====================================================================
# 7.2 TITIK TENGAH
# =====================================================================
s = '7.2'
c = COL[s]
o = GF.L((70, 200), (430, 200), TR, 4) + '<circle cx="70" cy="200" r="7" fill="#E6EDF7"/><circle cx="430" cy="200" r="7" fill="#E6EDF7"/>'
o += f'<circle cx="250" cy="200" r="8" fill="{c}"/>' + GF.T(70, 170, '<i>A</i>', TX, 20) + GF.T(430, 170, '<i>B</i>', TX, 20) + GF.T(250, 170, '<i>M</i>', c, 20)
for xm in (160, 340):
    o += GF.L((xm - 4, 188), (xm - 4, 212), MU3, 3) + GF.L((xm + 4, 188), (xm + 4, 212), MU3, 3)
o += GF.T(160, 236, 'equal length', MU3, 15) + GF.T(340, 236, 'equal length', MU3, 15)
o += GF.L((250, 90), (250, 320), c, 2.5, '7 6') + GF.T(250, 340, 'perpendicular bisector', c, 15)
o += GF.T(250, 400, '<i>AM</i> = <i>MB</i>', TX, 20)
S(s, 'DEFINITION', 'Midpoint',
  p('You have learned how to determine the radius of a diameter of a circle. Do you understand the concept of midpoint?')
  + de(s, 'The midpoint is the point that bisects a line segment.')
  + note('The midpoint of a line can be identified by constructing the perpendicular bisector of the line.', 'Reminder:'),
  SV(o, 'The midpoint M bisects the line segment AB'))

# CONTOH 8
def ruler(y, pts, mid_lab=None, ticks=()):
    x0, w = 70, 360
    r = GF.L((x0, y), (x0 + w, y), PK, 3)
    for v, lb in pts:
        X = x0 + w * v / pts[-1][0]
        r += GF.L((X, y - 8), (X, y + 8), PK, 3) + GF.T(X, y - 24, f'<i>{lb}</i>', TX, 18)
    return r


o = GF.box(14, 14, 472, 200) + GF.box(14, 228, 472, 228) + GF.T(32, 34, '(a)', c, 17, 'start') + GF.T(32, 248, '(b)', c, 17, 'start')
pa = [(0, 'A'), (2, 'K'), (4, 'M'), (5, 'N'), (8, 'B')]
o += ruler(110, pa)
o += GF.rv(GF.L((70, 150), (250, 150), AM, 2) + GF.L((250, 150), (430, 150), AM, 2) + GF.T(160, 168, '4 units', AM, 15) + GF.T(340, 168, '4 units', AM, 15) + f'<circle cx="250" cy="110" r="8" fill="{c}"/>')
pb = [(0, 'A'), (3, 'D'), (6, 'B'), (9, 'C')]
o += ruler(330, pb)
for xm in (70 + 360 * 1.5 / 9, 70 + 360 * 4.5 / 9):
    o += GF.L((xm - 4, 320), (xm - 4, 340), MU3, 2.5) + GF.L((xm + 4, 320), (xm + 4, 340), MU3, 2.5)
o += GF.rv(f'<circle cx="{70 + 360 * 3 / 9:.1f}" cy="330" r="8" fill="{c}"/>' + GF.T(190, 380, '<i>AD</i> = <i>DB</i>', AM, 17))
S(s, 'EXAMPLE 8', 'Midpoint of a straight line',
  p('Determine the midpoint of the straight line <i>AB</i>.')
  + pen(s, ['(a) The midpoint of the straight line <i>AB</i> is <i>M</i>.', '(b) The midpoint of the straight line <i>AB</i> is <i>D</i>.'])
  + note('The straight line <i>AB</i> in (b) is divided by the point <i>D</i> into two parts of equal length.', 'Note:'),
  SV(o, 'Two straight lines AB with points on them'))

# CONTOH 9
g = Gr((60, 40, 470, 420), (0, 8), (0, 7), equal=True, fs=12)
A9, B9, C9 = (1, 6), (7, 2), (1, 2)
g.seg(A9, C9, TR, 3).seg(C9, B9, TR, 3).seg(A9, B9, PK, 3.5).add(right_mark(g, 1, 2, 1, 1))
g.pt(*A9, '<i>A</i>', TX, 10, -10).pt(*B9, '<i>B</i>', TX, 10, -10).pt(*C9, '<i>C</i>', TX, -10, 14, 'end')
g.seg((-0.4 + 0, 4), (1.8, 4), GR, 2.5, reveal=True)
g.seg((4, 0.4), (4, 6.6), GR, 2.5, reveal=True)
g.pt(4, 4, '<i>P</i> (4, 4)', c, 10, -14, reveal=True)
assert ((1 + 7) / 2, (6 + 2) / 2) == (4, 4)
S(s, 'EXAMPLE 9', 'Constructing the midpoint',
  p('<i>P</i> is the midpoint of the straight line <i>AB</i>. Determine the coordinates of <i>P</i>.')
  + pen(s, ['Step 1: Determine the midpoints of the straight lines <i>AC</i> and <i>BC</i>.', 'Step 2: Draw the perpendicular bisectors of <i>AC</i> and <i>BC</i>.',
            'Step 3: The intersection of the perpendicular bisector of <i>AC</i> and the perpendicular bisector of <i>BC</i> is the midpoint of the line <i>AB</i>.',
            'Step 4: Hence, the point <i>P</i> is (4, 4).']),
  SV(g.svg(), 'Line AB with A(1, 6), B(7, 2) and the perpendicular bisectors'))

# rumus titik tengah
g = Gr((60, 40, 470, 420), (0, 8), (0, 6), equal=True, fs=12)
A_, B_ = (1, 1), (7, 5)
g.seg(A_, B_, PK, 4).seg(A_, (7, 1), AM, 2.5, '7 6').seg((7, 1), B_, AM, 2.5, '7 6')
g.seg((4, 1), (4, 3), GR, 2.5, '5 5').seg((7, 3), (4, 3), GR, 2.5, '5 5')
g.pt(*A_, '<i>A</i> (1, 1)', TX, 0, 18, 'middle').pt(*B_, '<i>B</i> (7, 5)', TX, -10, -14, 'end').pt(4, 3, '<i>M</i> (4, 3)', c, -10, -14, 'end')
assert ((1 + 7) / 2, (1 + 5) / 2) == (4, 3)
S(s, 'FORMULA', 'Midpoint formula',
  p('The midpoint of a slanting line can be determined by identifying the horizontal distance and the vertical distance, each divided into two.')
  + formula(f'Midpoint = ({fr(f"{X1} + {X2}", 2)}, {fr(f"{Y1} + {Y2}", 2)})', c)
  + p('The position of the midpoint can be shown by constructing the perpendicular bisector. The intersection of the perpendicular bisector with the line segment determines the coordinates of the midpoint on the Cartesian plane.')
  + p(f'<i>M</i> = ({fr("1 + 7", 2)}, {fr("1 + 5", 2)}) = (4, 3)'),
  SV(g.svg(), 'Midpoint M(4, 3) of the line A(1, 1) and B(7, 5)'))

# CONTOH 10 & 11
o = GF.box(14, 14, 230, 442) + GF.box(256, 14, 230, 442) + GF.T(32, 36, '(10)', c, 16, 'start') + GF.T(274, 36, '(11)', c, 16, 'start')
ga = Gr((50, 70, 226, 420), (0, 5), (0, 7), fs=11, equal=True)
ga.seg((3, 6), (3, 2), PK, 3.5).pt(3, 6, '<i>A</i> (3, 6)', TX, 8, -12).pt(3, 2, '<i>B</i> (3, 2)', TX, 8, 12).pt(3, 4, '(3, 4)', c, 8, 0, reveal=True)
gb = Gr((290, 70, 470, 420), (0, 13), (0, 9), 4, 2, fs=11)
gb.seg((12, 8), (2, 2), PK, 3.5).seg((2, 2), (12, 2), TR, 2.5, '6 5').seg((12, 2), (12, 8), TR, 2.5, '6 5')
gb.pt(12, 8, '<i>M</i>', TX, -10, -12, 'end').pt(2, 2, '<i>N</i>', TX, -4, -16, 'end').pt(7, 5, '(7, 5)', c, -8, -14, 'end', reveal=True)
gb.add(GF.T(gb.X(2), gb.B + 16, '2', GF.MU, 11) + GF.T(gb.X(12), gb.B + 16, '12', GF.MU, 11) + GF.T(gb.L - 7, gb.Y(8), '8', GF.MU, 11, 'end') + GF.L((gb.L, gb.Y(8)), (gb.X(12), gb.Y(8)), GF.MU, 1.5, '4 4'))
o += ga.svg() + gb.svg()
S(s, 'EXAMPLE 10', 'Coordinates of the midpoint',
  p('<b>10.</b> Calculate the coordinates of the midpoint of the straight line <i>AB</i> with <i>A</i>(3, 6) and <i>B</i>(3, 2). <b>11.</b> Calculate the coordinates of the midpoint of the straight line <i>MN</i> with <i>M</i>(12, 8) and <i>N</i>(2, 2).')
  + work([('10.', [f'<i>A</i> (3, 6) is ({X1}, {Y1}) and <i>B</i> (3, 2) is ({X2}, {Y2})', f'Midpoint of <i>AB</i> = ({fr(f"{X1} + {X2}", 2)}, {fr(f"{Y1} + {Y2}", 2)})',
                  f'= ({fr("3 + 3", 2)}, {fr("6 + 2", 2)}) = ({fr(6, 2)}, {fr(8, 2)})', '= (3, 4)', 'Hence, the midpoint of <i>AB</i> is (3, 4).']),
          ('11.', [f'<i>M</i> (12, 8) is ({X1}, {Y1}) and <i>N</i> (2, 2) is ({X2}, {Y2})', f'Midpoint of <i>MN</i> = ({fr("12 + 2", 2)}, {fr("8 + 2", 2)})',
                  f'= ({fr(14, 2)}, {fr(10, 2)})', '= (7, 5)', 'Hence, the midpoint of <i>MN</i> is (7, 5).'])], s, 2, 17),
  SV(o, 'Vertical line AB and slanting line MN'))

# CONTOH 12
g = Gr((80, 40, 470, 420), (-5, 5), (-1, 7), equal=True, fs=12)
P12, A12, Q12 = (-4, 6), (0, 3), (4, 0)
g.seg(P12, Q12, TR, 3.5).pt(*P12, '<i>P</i> (<i>x</i>, <i>y</i>)', TX, -4, -16, 'middle').pt(*A12, '<i>A</i> (0, 3)', TX, -10, 14, 'end').pt(*Q12, '<i>Q</i> (4, 0)', TX, -4, -16)
g.seg((0, 3), (4, 3), AM, 2.5, '6 5').seg((4, 3), Q12, AM, 2.5, '6 5').seg((-4, 6), (0, 6), AM, 2.5, '6 5').seg((0, 6), (0, 3), AM, 2.5, '6 5')
g.text(2.4, 2.65, '4 units', AM, 14).text(4.2, 1.5, '3 units', AM, 14, 'start').text(-2, 5.65, '4 units', AM, 14).text(0.2, 4.5, '3 units', AM, 14, 'start')
S(s, 'EXAMPLE 12', 'Solving problems',
  p('The diagram shows the line <i>PAQ</i> on a Cartesian plane. <i>A</i> is the midpoint of the straight line <i>PQ</i>. Determine the coordinates of <i>P</i>.')
  + work([('Understanding the problem', ['It is known that the distance <i>AP</i> = <i>AQ</i>. Let <i>P</i> = (<i>x</i>, <i>y</i>).']),
          ('Planning the strategy', ['Distance <i>AP</i> = <i>AQ</i>, so the horizontal and vertical distances are equal.']),
          ('Implementing the strategy', ['Calculate the horizontal and vertical positions starting from point <i>A</i>, which are 4 units and 3 units respectively.',
                                     f'Midpoint, <i>A</i> (0, 3): {fr("<i>x</i> + 4", 2)} = 0, {fr("<i>y</i> + 0", 2)} = 3', '<i>x</i> + 4 = 0, <i>x</i> = −4 ; <i>y</i> = 6']),
          ('Conclusion', ['Hence, the coordinates of <i>P</i> are (−4, 6).'])], s, 1, 17),
  SV(g.svg(), 'Line PAQ with the midpoint A(0, 3) and Q(4, 0)'))

# CONTOH 13
g = Gr((80, 40, 470, 420), (-5, 7), (0, 11), 1, 1, equal=True, fs=12)
K13, P13, L13 = (-4, 10), (1, 7), (6, 4)
g.seg(K13, L13, TR, 3.5).pt(*K13, '<i>K</i> (−4, 10)', TX, 10, -12).pt(*P13, '<i>P</i> (1, 7)', c, 10, -12).pt(*L13, '<i>L</i> (6, 4)', TX, -6, 18, 'middle', reveal=True)
assert ((-4 + 6) / 2, (10 + 4) / 2) == (1, 7)
S(s, 'EXAMPLE 13', 'Finding an end point',
  p('The point <i>P</i> is the midpoint of the straight line <i>KL</i>. Given the coordinates of <i>K</i> are (−4, 10) and the coordinates of <i>P</i> are (1, 7). Calculate the coordinates of <i>L</i>.')
  + work([('', [f'<i>K</i> (−4, 10) is ({X1}, {Y1}) and <i>L</i> ({X2}, {Y2})', f'Midpoint, <i>P</i> = ({fr(f"−4 + {X2}", 2)}, {fr(f"10 + {Y2}", 2)})',
                f'(1, 7) = ({fr(f"−4 + {X2}", 2)}, {fr(f"10 + {Y2}", 2)})', f'{fr(f"−4 + {X2}", 2)} = 1 , {fr(f"10 + {Y2}", 2)} = 7',
                f'−4 + {X2} = 2 , 10 + {Y2} = 14', f'{X2} = 6 , {Y2} = 4', 'Hence, the coordinates of <i>L</i> are (6, 4).'])], s, 1, 19),
  SV(g.svg(), 'Line KL with the midpoint P(1, 7)'))

# =====================================================================
# 7.3 SISTEM KOORDINAT CARTES
# =====================================================================
s = '7.3'
c = COL[s]
g = Gr((60, 40, 470, 420), (0, 15), (0, 9), 2, 1, gx=1, equal=True, fs=12)
D14, B14, A14, C14 = (2, 3), (14, 8), (8, 8), (8, 3)
g.add(f'<polygon points="{" ".join(f"{g.X(a):.1f},{g.Y(b):.1f}" for a, b in (A14, B14, C14, D14))}" fill="{TR}22" stroke="{TR}" stroke-width="3.5"/>')
g.seg(A14, C14, AM, 2.5, '7 6')
g.pt(*D14, '<i>D</i>', TX, -10, -10, 'end').pt(*B14, '<i>B</i> (14, 8)', TX, -10, -16, 'end').pt(*A14, '<i>A</i>', TX, 0, -16, 'middle').pt(*C14, '<i>C</i>', TX, 6, 18, 'start')
g.add(GF.T(g.L - 7, g.Y(3), '', TX))
assert B14[0] - D14[0] == 2 * 6 and ((8 + 8) / 2, (8 + 3) / 2) == (8, 5.5)
S(s, 'EXAMPLE 14', 'Solving coordinate problems',
  p('The diagram shows a parallelogram <i>ABCD</i> with <i>D</i> (2, 3). Given the distance between point <i>A</i> and point <i>B</i> is 6 units. Calculate')
  + bul(s, ['(a) the coordinates of <i>A</i>.', '(b) the midpoint of the straight line <i>AC</i>.'])
  + note('<i>AB</i> is parallel to the <i>x</i>-axis and <i>AC</i> is parallel to the <i>y</i>-axis.', 'Note:'),
  SV(g.svg(), 'Parallelogram ABCD with B(14, 8) and D(2, 3)'))

S(s, 'EXAMPLE 14 (continued)', 'Solution',
  work([('(a) Understanding the problem', ['Determine the point <i>A</i> when <i>AB</i> is parallel to <i>DC</i>.']),
        ('Planning the strategy', ['The straight line <i>AB</i> is parallel to the <i>x</i>-axis. The <i>y</i>-coordinate of point <i>A</i> is 8.']),
        ('Implementing the strategy', ['Distance <i>AB</i> = 6 units.', '<i>x</i>-coordinate = 14 − 6 = 8']),
        ('Conclusion', ['Hence, the coordinates of <i>A</i> are (8, 8).'])], s),
  work([('(b) Understanding the problem', ['The straight line <i>AC</i> is parallel to the <i>y</i>-axis. The points <i>A</i> and <i>C</i> have the same <i>x</i>-coordinate, that is 8.']),
        ('Planning the strategy', [f'Midpoint formula = ({fr(f"{X1} + {X2}", 2)}, {fr(f"{Y1} + {Y2}", 2)})']),
        ('Implementing the strategy', ['<i>A</i> (8, 8) <i>C</i> (8, 3)', f'({fr("8 + 8", 2)}, {fr("8 + 3", 2)}) = (8, 5.5)']),
        ('Conclusion', ['Hence, the midpoint of the straight line <i>AC</i> is (8, 5.5).'])], s))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'koordinat', 'slides_en.js')
HEAD = '/* Nota Bab 7 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
