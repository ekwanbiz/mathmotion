"""Bab 10 T2 Gradient of a Straight Line (ENGLISH / DLP): terjemahan nota BM (bina_bab10_t2.py)."""
import os, math, sys
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import Gr, mn, TR, PA, PU, AM, PK, GR, MU3, TX

SUBS = [{"no": "10.1.1", "name": "Gradient & Distance", "col": "#FBBF24"}, {"no": "10.1.2", "name": "Two-Point Formula", "col": "#38BDF8"},
        {"no": "10.1.3", "name": "Direction & Intercepts", "col": "#34D399"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()


def fr(a, b):
    return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'


def sub(v, k):
    return f'<i>{v}</i><sub>{k}</sub>'


X1, X2, Y1, Y2 = sub('x', 1), sub('x', 2), sub('y', 1), sub('y', 2)
MRUM = fr(f'{Y2} − {Y1}', f'{X2} − {X1}')
MPIN = '−' + fr('<i>y</i>-intercept', '<i>x</i>-intercept')


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def work(blocks, s, cols=1, fs=19):
    c = COL[s]
    out = []
    for lb, lines in blocks:
        inner = ''.join(f'<div class="rv">{ln}</div>' for ln in lines)
        out.append(f'<div>{f"<b style=\"color:{c}\">{lb}</b> " if lb else ""}{inner}</div>')
    return ('<div style="width:100%;align-self:flex-start;background:#131C2E;border:1px solid #22304A;border-radius:22px;padding:16px 20px;'
            + (f'display:grid;grid-template-columns:repeat({cols},1fr);gap:10px 18px;' if cols > 1 else 'display:flex;flex-direction:column;gap:8px;')
            + f'font-size:{fs}px;line-height:1.5">' + ''.join(out) + '</div>')


def formula(html, c):
    return f'<div style="display:inline-block;margin:6px 0;padding:10px 18px;border:2px solid {c};border-radius:14px;background:#131C2E;font-size:21px;font-weight:700">{html}</div>'


def SV(inner, aria):
    return GF.svg(inner, aria)


def tri(a, b, c_, col, op='22', w=3.5):
    return f'<polygon points="{a[0]:.1f},{a[1]:.1f} {b[0]:.1f},{b[1]:.1f} {c_[0]:.1f},{c_[1]:.1f}" fill="{col}{op}" stroke="{col}" stroke-width="{w}" stroke-linejoin="round"/>'


def ra(x, y, sx, sy, k=14, col=MU3):
    return f'<path d="M{x + sx * k:.1f} {y:.1f} L{x + sx * k:.1f} {y + sy * k:.1f} L{x:.1f} {y + sy * k:.1f}" fill="none" stroke="{col}" stroke-width="2"/>'


def frs(q):
    q = Fr(q)
    return mn(q.numerator) if q.denominator == 1 else fr(mn(q.numerator), q.denominator)


# =====================================================================
# 10.1.1 KECURAMAN DAN ARAH KECONDONGAN
# =====================================================================
s = '10.1.1'
c = COL[s]
o = f'<path d="M30 400 L120 330 L200 160 L260 110 L320 180 L470 400 Z" fill="{GR}22" stroke="{GR}" stroke-width="3.5" stroke-linejoin="round"/>'
for (x, y, lb) in ((75, 365, 'A'), (160, 245, 'C'), (230, 135, 'D'), (395, 290, 'E')):
    o += GF.T(x - 14, y - 6, lb, TX, 18, 'end' if lb != 'E' else 'start') if lb != 'E' else GF.T(x + 14, y - 6, lb, TX, 18, 'start')
o += GF.T(120, 230, 'steep', AM, 16, 'end') + GF.T(420, 330, 'downhill', AM, 16, 'start')
o += GF.T(250, 440, 'Route C is steeper than route A', MU3, 16, halo=False)
S(s, 'CONCEPT', 'Steepness and direction of inclination',
  p('The diagram shows a hilly area travelled by Amin and Badrul when they went cycling. They found it difficult to continue their ride when they were going up route <i>C</i>. However, when they were going down route <i>E</i>, their bicycles moved very fast. Why did this situation occur?')
  + de(s, 'The steepness of a straight line is determined by its gradient value: the greater the absolute value of the gradient, the steeper the straight line. The positive or negative sign of the gradient value determines the direction of inclination of the straight line.')
  + note('A line with a higher gradient has a larger angle.', 'Did you know:'),
  SV(o, 'Hilly area with routes A, C, D and E'))

# CONTOH 1
o = GF.box(14, 14, 230, 442) + GF.box(256, 14, 230, 442)
a1 = math.radians(25); a2 = math.radians(40)
N_, P_ = (40, 360), (220, 360); M_ = (220, 360 - 180 * math.tan(a1))
o += tri(N_, P_, M_, TR) + ra(220, 360, -1, -1) + GF.T(N_[0], N_[1] + 24, 'N', TX, 17) + GF.T(P_[0], P_[1] + 24, 'P', TX, 17) + GF.T(M_[0], M_[1] - 16, 'M', TX, 17)
o += GF.T(80, 348, '25°', AM, 16) + GF.T(129, 420, 'Stairs', MU3, 16)
S_, L_ = (282, 360), (462, 360); K_ = (462, 360 - 180 * math.tan(a2))
o += tri(S_, L_, K_, PK) + ra(462, 360, -1, -1) + GF.T(S_[0], S_[1] + 24, 'S', TX, 17) + GF.T(L_[0], L_[1] + 24, 'L', TX, 17) + GF.T(K_[0], K_[1] - 16, 'K', TX, 17)
o += GF.T(324, 348, '40°', AM, 16) + GF.T(371, 420, 'Escalator', MU3, 16)
S(s, 'EXAMPLE 1', 'Comparing steepness',
  p('Look at the diagram on the side. Compare the direction of inclination and the steepness of the line <i>MN</i> with <i>KL</i>. Draw conclusions from both diagrams.')
  + pen(s, ['The line <i>KL</i> has a higher inclination than the line <i>MN</i>.', 'The larger the angle value, the higher the gradient value.',
            'Thus, line <i>KL</i> is steeper than line <i>MN</i>.']),
  SV(o, 'Stairs at 25 degrees and escalator at 40 degrees'))

# Kecerunan = nisbah
o = tri((80, 380), (400, 380), (400, 140), AM) + ra(400, 380, -1, -1)
o += GF.T(400, 122, 'A', TX, 19) + GF.T(410, 395, 'B', TX, 19, 'start') + GF.T(66, 394, 'C', TX, 19, 'end')
o += GF.T(418, 260, '3 m', TX, 18, 'start') + GF.T(240, 404, '4 m', TX, 18)
o += GF.T(418, 285, 'vertical distance', AM, 14, 'start') + GF.T(240, 428, 'horizontal distance', AM, 14)
S(s, 'DEFINITION', 'Gradient',
  de(s, 'Gradient is the ratio of the vertical distance to the horizontal distance.')
  + p('The diagram on the side shows children going down a slide at a playground. The length of the straight line which connects point <i>A</i> and point <i>B</i> is 3 m. The length of the straight line that connects point <i>C</i> and point <i>B</i> is 4 m. <i>CB</i> is the <b>horizontal distance</b> and <i>AB</i> is the <b>vertical distance</b>.')
  + formula(f'Gradient, <i>m</i> = {fr("Vertical distance", "Horizontal distance")}', c)
  + note('<i>m</i> represents the gradient of a straight line.', 'Tips:'),
  SV(o, 'Slide ABC with a vertical distance of 3 m and a horizontal distance of 4 m'))

# CONTOH 2
o = GF.box(14, 14, 472, 214) + GF.box(14, 242, 472, 214) + GF.T(30, 36, '(a)', c, 16, 'start') + GF.T(30, 264, '(b)', c, 16, 'start')
o += tri((140, 60), (140, 200), (380, 200), TR) + ra(140, 200, 1, -1) + GF.T(128, 56, 'P', TX, 17, 'end') + GF.T(128, 204, 'Q', TX, 17, 'end') + GF.T(392, 204, 'R', TX, 17, 'start')
o += GF.T(128, 130, '3 m', MU3, 16, 'end') + GF.T(260, 220, '5 m', MU3, 16)
gb = Gr((110, 270, 400, 440), (0, 8), (0, 5), labels=False, equal=True)
gb.add(tri(gb.P(1, 1), gb.P(7, 1), gb.P(7, 4), PK)).add(ra(gb.X(7), gb.Y(1), -1, -1, 12))
gb.text(0.7, 1, '<i>P</i>', TX, 16, 'end').text(7.3, 4.2, '<i>R</i>', TX, 16, 'start').text(7.3, 0.8, '<i>S</i>', TX, 16, 'start')
o += gb.svg()
S(s, 'EXAMPLE 2', 'Vertical distance and horizontal distance',
  p('In each of the diagrams on the side, state the vertical distance and the horizontal distance between point <i>P</i> and point <i>R</i>.')
  + pen(s, ['(a) Vertical distance, <i>PQ</i> = 3 m. Horizontal distance, <i>QR</i> = 5 m', '(b) Vertical distance, <i>RS</i> = 3 units. Horizontal distance, <i>PS</i> = 6 units'])
  + note('On the Cartesian plane, count the number of squares to get the vertical distance and the horizontal distance.', 'Tips:'),
  SV(o, 'Two right-angled triangles for the vertical and horizontal distances'))

# CONTOH 3
o = GF.box(14, 14, 230, 442) + GF.box(256, 14, 230, 442) + GF.T(30, 36, '(a)', c, 16, 'start') + GF.T(272, 36, '(b)', c, 16, 'start')
ga = Gr((50, 70, 220, 420), (0, 4), (0, 7), labels=False, equal=True)
ga.add(tri(ga.P(1, 1), ga.P(3, 1), ga.P(3, 6), PU)).text(0.7, 1, '<i>Q</i>', TX, 16, 'end').text(3.3, 6.1, '<i>P</i>', TX, 16, 'start')
gc = Gr((280, 70, 470, 420), (0, 6), (0, 5), labels=False, equal=True)
gc.add(tri(gc.P(1, 1), gc.P(5, 1), gc.P(5, 3), PU)).text(0.7, 1, '<i>C</i>', TX, 16, 'end').text(5.3, 3.2, '<i>B</i>', TX, 16, 'start')
o += ga.svg() + gc.svg()
S(s, 'EXAMPLE 3', 'Determining the gradient',
  p('From the diagram on the side, specify the gradient of the straight lines <i>PQ</i> and <i>BC</i>. Describe the steepness of lines <i>PQ</i> and <i>BC</i>.')
  + work([('(a)', ['Vertical distance is 5 units. Horizontal distance is 2 units.', f'{fr("Vertical distance", "Horizontal distance")} = {fr(5, 2)}', f'Thus, the gradient of <i>PQ</i> is {fr(5, 2)}.']),
          ('(b)', ['Vertical distance is 2 units. Horizontal distance is 4 units.', f'{fr("Vertical distance", "Horizontal distance")} = {fr(2, 4)} = {fr(1, 2)}', f'Thus, the gradient of <i>BC</i> is {fr(1, 2)}.'])], s, 2, 18)
  + note('Line <i>PQ</i> is steeper than line <i>BC</i> because its gradient value is greater.', 'Remember:'),
  SV(o, 'Triangles PQ and BC on a grid'))

# =====================================================================
# 10.1.2 RUMUS KECERUNAN DUA TITIK
# =====================================================================
s = '10.1.2'
c = COL[s]
g = Gr((80, 50, 450, 400), (0, 8), (0, 7), labels=False, equal=True)
g.seg((1.5, 1.5), (6.5, 5.5), PK, 4).seg((1.5, 1.5), (6.5, 1.5), AM, 2.5, '7 6').seg((6.5, 1.5), (6.5, 5.5), AM, 2.5, '7 6')
g.seg((0, 5.5), (6.5, 5.5), MU3, 1.5, '4 4').seg((0, 1.5), (1.5, 1.5), MU3, 1.5, '4 4').seg((1.5, 0), (1.5, 1.5), MU3, 1.5, '4 4').seg((6.5, 0), (6.5, 1.5), MU3, 1.5, '4 4')
g.pt(1.5, 1.5, f'<i>A</i> ({X1}, {Y1})', TX, -6, -18, 'middle').pt(6.5, 5.5, f'<i>B</i> ({X2}, {Y2})', TX, -8, -16, 'end')
g.text(4, 1.1, f'{X2} − {X1}', AM, 16).text(6.75, 3.5, f'{Y2} − {Y1}', AM, 16, 'start')
g.text(1.5, -0.45, X1, MU3, 15).text(6.5, -0.45, X2, MU3, 15).text(-0.2, 1.5, Y1, MU3, 15, 'end').text(-0.2, 5.5, Y2, MU3, 15, 'end')
S(s, 'FORMULA', 'Formula of gradient of a straight line on the Cartesian plane',
  p(f'In the Cartesian coordinate system, the <b>gradient of a straight line</b> that passes through two points <i>A</i> ({X1}, {Y1}) and <i>B</i> ({X2}, {Y2}) can be calculated using the ratio of the vertical distance to the horizontal distance.')
  + bul(s, [f'Change in <i>y</i> = Vertical distance = {Y2} − {Y1}', f'Change in <i>x</i> = Horizontal distance = {X2} − {X1}'])
  + formula(f'Gradient, <i>m</i> = {fr("Vertical distance", "Horizontal distance")} = {MRUM}', c),
  SV(g.svg(), 'Line AB with vertical distance y2 − y1 and horizontal distance x2 − x1'))

assert Fr(7 - 1, 5 - 2) == 2 and Fr(4 - (-2), 3 - 5) == -3
g = Gr((70, 40, 460, 430), (-1, 7), (-3, 8), 1, 1, fs=11, equal=True)
g.seg((2, 1), (5, 7), PK, 3.5).pt(2, 1, '<i>A</i> (2, 1)', PK, 10, 8).pt(5, 7, '<i>B</i> (5, 7)', PK, 10, 0)
g.seg((5, -2), (3, 4), TR, 3.5).pt(5, -2, '<i>P</i> (5, −2)', TR, 10, 0).pt(3, 4, '<i>Q</i> (3, 4)', TR, -10, -6, 'end')
S(s, 'EXAMPLE 4', 'Gradient through two points',
  p('Determine the gradient of the following coordinate points. (a) <i>A</i> (2, 1) and <i>B</i> (5, 7) (b) <i>P</i> (5, −2) and <i>Q</i> (3, 4)')
  + work([('(a)', [f'<i>A</i> (2, 1) is ({X1}, {Y1}), <i>B</i> (5, 7) is ({X2}, {Y2})', f'Gradient = {MRUM}', f'= {fr("7 − 1", "5 − 2")}', f'= {fr(6, 3)}', '= 2']),
          ('(b)', [f'<i>P</i> (5, −2) is ({X1}, {Y1}), <i>Q</i> (3, 4) is ({X2}, {Y2})', f'Gradient = {MRUM}', f'= {fr("4 − (−2)", "3 − 5")}', f'= {fr(6, "−2")}', '= −3'])], s, 2, 18)
  + note('Whichever point is chosen as (<i>x</i><sub>1</sub>, <i>y</i><sub>1</sub>) does not change the gradient value, as long as the order is the same in the numerator and the denominator.', 'Remember:'),
  SV(g.svg(), 'Line AB and line PQ on the Cartesian plane'))

# =====================================================================
# 10.1.3 ARAH, PINTASAN DAN PENYELESAIAN MASALAH
# =====================================================================
s = '10.1.3'
c = COL[s]
o = GF.box(14, 14, 472, 214) + GF.box(14, 242, 472, 214)
g1 = Gr((70, 40, 440, 180), (0, 8), (0, 6), labels=False)
g1.seg((1.5, 1), (6, 5), PK, 4).pt(1.5, 1, f'<i>A</i> ({X1}, {Y1})', TX, 10, 10).pt(6, 5, f'<i>B</i> ({X2}, {Y2})', TX, -10, -12, 'end')
o += g1.svg() + GF.T(250, 212, f'Gradient, <i>m</i> = (<i>y</i><sub>2</sub> − <i>y</i><sub>1</sub>) ÷ (<i>x</i><sub>2</sub> − <i>x</i><sub>1</sub>)', TX, 15)
g2 = Gr((70, 268, 440, 410), (0, 8), (0, 6), labels=False)
g2.seg((0, 5), (5, 0), PK, 4).pt(0, 5, '(0, <i>y</i>) <i>y</i>-intercept', TR, 10, -6).pt(5, 0, '(<i>x</i>, 0) <i>x</i>-intercept', AM, 0, -16, 'middle')
o += g2.svg() + GF.T(250, 440, 'Gradient, <i>m</i> = −<i>y</i>-intercept ÷ <i>x</i>-intercept', TX, 15)
S(s, 'FORMULA', 'x-intercept and y-intercept',
  de(s, 'The intersection point between the straight line and the <i>x</i>-axis is called the <b><i>x</i>-intercept</b>, while the intersection point between the straight line and the <i>y</i>-axis is called the <b><i>y</i>-intercept</b>.')
  + formula(f'<i>m</i> = {MRUM} &nbsp; and &nbsp; <i>m</i> = {MPIN}', c)
  + note('The coordinates at the <i>y</i>-intercept are (0, <i>y</i>). The coordinates at the <i>x</i>-intercept are (<i>x</i>, 0).', 'Tips:'),
  SV(o, 'Gradient using two points and using intercepts'))

# CONTOH 5 & 6
o = GF.box(14, 14, 230, 300) + GF.box(256, 14, 230, 300) + GF.T(30, 36, '(a)', c, 16, 'start') + GF.T(272, 36, '(b)', c, 16, 'start')
ga = Gr((40, 60, 220, 290), (-5, 2), (-1, 7), labels=False)
ga.seg((-4.6, -0.9), (0.4, 6.6), PK, 3.5).pt(-4, 0, '−4', TX, 0, 18, 'middle').pt(0, 6, '6', TX, 10, 0)
gb = Gr((282, 60, 462, 290), (-1, 4), (-1, 6), labels=False)
gb.seg((-0.3, 5.75), (2.3, -0.75), PK, 3.5).pt(0, 5, '5', TX, -10, 0, 'end').pt(2, 0, '2', TX, 6, 18, 'start')
o += ga.svg() + gb.svg()
o += GF.box(14, 328, 472, 128) + GF.T(30, 352, 'EXAMPLE 6', c, 15, 'start')
o += GF.T(250, 388, '(a) <i>L</i> (3, 0) and <i>M</i> (0, 9)', TX, 17) + GF.T(250, 422, '(b) <i>G</i> (−2, 0) and <i>K</i> (0, 8)', TX, 17)
assert Fr(-6, -4) == Fr(3, 2) and Fr(-5, 2) == Fr(-5, 2) and Fr(-9, 3) == -3 and Fr(-8, -2) == 4
S(s, 'EXAMPLE 5', 'Gradient using intercepts',
  p('Determine the gradient of the following straight lines.')
  + work([('(a)', ['<i>y</i>-intercept = 6, <i>x</i>-intercept = −4', f'Gradient = −{fr(6, "(−4)")} = {fr(3, 2)}']), ('(b)', ['<i>y</i>-intercept = 5, <i>x</i>-intercept = 2', f'Gradient = −{fr(5, 2)}'])], s, 2, 17)
  + p('<b>EXAMPLE 6</b> Determine the gradient of the coordinates given.')
  + work([('(a)', ['<i>y</i>-intercept = 9, <i>x</i>-intercept = 3', f'Gradient = −{fr(9, 3)} = −3']), ('(b)', ['<i>y</i>-intercept = 8, <i>x</i>-intercept = −2', f'Gradient = −{fr(8, "(−2)")} = 4'])], s, 2, 17),
  SV(o, 'Two straight lines with the intercepts marked'))

# CONTOH 7
g = Gr((60, 50, 460, 400), (-5, 4), (-1, 5), 1, 1, fs=12, equal=True)
g.seg((-4, 0), (0, 2), PK, 3.5).seg((0, 2), (0.6, 2.3), PK, 2, '5 4').pt(-4, 0, '<i>A</i>', PK, 0, -16, 'middle').pt(0, 2, '<i>B</i>', PK, -10, -12, 'end')
g.seg((0, 4), (2, 0), TR, 3.5).pt(0, 4, '<i>P</i>', TR, 10, -8).pt(2, 0, '<i>Q</i>', TR, 8, -14)
assert Fr(-2, -4) == Fr(1, 2) and Fr(-4, 2) == -2
S(s, 'EXAMPLE 7', 'Gradient from a graph',
  p('Calculate the gradient of the straight lines <i>AB</i> and <i>PQ</i> based on the diagram on the side.')
  + pen(s, [f'Gradient, <i>m</i> = {MPIN}', f'(i) Gradient of <i>AB</i> = −{fr(2, "(−4)")} = {fr(2, 4)} = {fr(1, 2)}. Thus, the gradient of <i>AB</i> is {fr(1, 2)}.',
            f'(ii) Gradient of <i>PQ</i> = −{fr(4, 2)} = −2. Thus, the gradient of <i>PQ</i> is −2.']),
  SV(g.svg(), 'Lines AB and PQ with intercepts on the axes'))

# generalisasi
o = GF.box(14, 14, 230, 214) + GF.box(256, 14, 230, 214) + GF.box(14, 242, 230, 214) + GF.box(256, 242, 230, 214)
specs = [(14, 14, 'Positive', 'inclined to the right', ((50, 190), (210, 60))), (256, 14, 'Negative', 'inclined to the left', ((292, 60), (452, 190))),
         (14, 242, 'Zero', 'parallel to the x-axis', ((40, 360), (220, 360))), (256, 242, 'Undefined (∞)', 'parallel to the y-axis', ((371, 290), (371, 430)))]
for x0, y0, t1, t2, (a, b) in specs:
    o += GF.L(a, b, PK, 4) + GF.T(x0 + 115, y0 + 26, t1, c, 17) + GF.T(x0 + 115, y0 + 200, t2, MU3, 14)
S(s, 'CONCEPT', 'Gradient of a straight line',
  bul(s, ['A straight line that is inclined to the right has a positive gradient.', 'A straight line that is inclined to the left has a negative gradient.',
          'Any point on a straight line that is parallel to the <i>x</i>-axis has the same <i>y</i>-coordinate. Thus, its gradient is zero.',
          'The <i>x</i>-coordinate for any two points on a straight line that is parallel to the <i>y</i>-axis is the same. This will give an undefined gradient.'])
  + de(s, 'The more the straight line <i>AB</i> approaches the vertical, the greater the gradient value and vice versa. Thus, the greater the absolute value of the gradient, the steeper the straight line.'),
  SV(o, 'Four types of gradient: positive, negative, zero and undefined'))

# CONTOH 8
g = Gr((50, 50, 460, 420), (-5, 5), (-4, 4), labels=False)
lines = [((-4.5, 3), (-3, 1), 'E', 'F'), ((-2.5, -2.5), (-1, 1.5), 'G', 'H'), ((0.3, 3.3), (2, 3.3), 'A', 'B'), ((3.5, 2.5), (3.5, -1), 'P', 'Q'), ((1, -3), (4, -1.5), 'M', 'N')]
for a, b, la, lb in lines:
    g.seg(a, b, PK, 3.5).pt(*a, f'<i>{la}</i>', TX, -10, -10, 'end').pt(*b, f'<i>{lb}</i>', TX, 10, -10)
S(s, 'EXAMPLE 8', 'Types of gradient',
  p('Identify the straight lines that have a gradient value of positive, negative, zero or undefined in the diagram on the side. Justify.')
  + pen(s, ['The gradient of straight line <i>EF</i> is negative because it is inclined to the left', 'The gradients of straight lines <i>GH</i> and <i>MN</i> are positive because they are inclined to the right', 'The gradient of straight line <i>AB</i> is zero because the line is horizontal',
            'The gradient of straight line <i>PQ</i> is undefined because the line is vertical'], False),
  SV(g.svg(), 'Five straight lines with different directions of inclination'))

# CONTOH 9 + menentukan kecerunan
g = Gr((50, 50, 460, 420), (0, 8), (-2, 6), labels=False)
g.seg((1.5, -1.5), (2.7, 5.5), PK, 3.5).pt(1.5, -1.5, '<i>M</i>', PK, -10, 0, 'end').pt(2.7, 5.5, '<i>N</i>', PK, 10, 0)
g.seg((0, 0), (7, 2.2), GR, 3.5).pt(7, 2.2, '<i>J</i>', GR, 10, 0)
g.seg((3, -1), (6.5, 5.5), TR, 3.5).pt(3, -1, '<i>K</i>', TR, 10, 6).pt(6.5, 5.5, '<i>L</i>', TR, 10, 0)
g.text(-0.25, -0.35, '<i>O</i>', MU3, 15, 'end')
S(s, 'EXAMPLE 9', 'Highest and lowest gradient',
  p('Identify the straight lines in the diagram on the side that have the highest and the lowest gradient values, and state your reasons.')
  + pen(s, ['Straight line <i>MN</i> is the straight line that has the highest gradient because it is more vertically inclined.',
            'Straight line <i>OJ</i> is the straight line that has the lowest gradient because it is more horizontally inclined.'], False)
  + de(s, 'The ratio of \'the vertical distance to the horizontal distance\' is used to determine the gradient of a straight line. The greater the gradient value, the steeper the straight line.'),
  SV(g.svg(), 'Line MN is steep, KL is moderate and OJ is gentle'))

# CONTOH 10
o = GF.box(14, 14, 230, 300) + GF.box(256, 14, 230, 300) + GF.T(30, 36, '(a)', c, 16, 'start') + GF.T(272, 36, '(b)', c, 16, 'start')
o += tri((70, 260), (150, 260), (150, 60), PK) + ra(150, 260, -1, -1) + GF.T(60, 268, 'House', TX, 14, 'end') + GF.T(150, 50, 'Forest', TX, 14)
o += GF.T(160, 160, '60 − 24 m', MU3, 14, 'start') + GF.T(110, 282, '12 m', MU3, 14)
o += tri((290, 260), (460, 260), (460, 147), PK) + ra(460, 260, -1, -1) + GF.T(290, 300, 'River bank', TX, 14, 'start') + GF.T(460, 135, 'House', TX, 14)
o += GF.T(452, 205, '24 m', MU3, 14, 'end') + GF.T(375, 282, '36 m', MU3, 14)
o += GF.box(14, 328, 472, 128) + GF.T(250, 360, 'Forest: 60 m from the river level', MU3, 16) + GF.T(250, 390, 'House: 24 m from the river level', MU3, 16) + GF.T(250, 420, 'River → house: 36 m; house → forest: 12 m (horizontal)', MU3, 15)
assert Fr(36, 12) == 3 and Fr(24, 36) == Fr(2, 3)
S(s, 'EXAMPLE 10', 'Determining the gradient in a situation',
  p('Every day Danial fetches water from the river near his house and then goes into the forest to search for mushrooms. Calculate the gradient he travels from (a) his house to the forest. (b) the river bank to his house.')
  + work([('(a)', [f'Gradient = {fr("Vertical distance", "Horizontal distance")}', f'= {fr("60 − 24", 12)} = {fr(36, 12)} = 3', "Thus, the gradient from Danial's house to the forest is 3."]),
          ('(b)', [f'Gradient = {fr("Vertical distance", "Horizontal distance")}', f'= {fr(24, 36)} = {fr(2, 3)}', f'Thus, the gradient from the river bank to the house is {fr(2, 3)}.'])], s, 2, 18),
  SV(o, 'Triangles for the routes from the house to the forest and from the river bank to the house'))

# CONTOH 11 & 12
assert Fr(-(-6), -2) == -3 and -Fr(1, 3) * 9 == -3 and -Fr(-9, 3) == 3
ga = Gr((60, 50, 450, 400), (-5, 3), (-7, 2), 1, 1, fs=11)
ga.seg((-4, 2), (0.4, -6.8), PK, 3.5).pt(0, -6, '<i>P</i> (0, −6)', TX, 10, 0).pt(-3, 0, '<i>x</i>-intercept', AM, -10, -14, 'end')
ga.text(-1.6, -3.2, '<i>m</i> = −2', AM, 15, 'end')
S(s, 'EXAMPLE 11', 'Problem solving: intercepts',
  p('(a) Determine the <i>x</i>-intercept of a straight line that passes through the point <i>P</i> (0, −6) with the gradient −2.')
  + p('(b) Determine the coordinates of the <i>y</i>-intercept of a line that passes through the point <i>Q</i> (9, 0) with the gradient ' + fr(1, 3) + '.')
  + work([('(a)', ['Understanding the problem: Determine the <i>x</i>-intercept.', f'Planning the strategy: <i>x</i>-intercept = −{fr("(<i>y</i>-intercept)", "<i>m</i>")}, <i>y</i>-intercept = −6',
                   f'Implementing the strategy: <i>x</i>-intercept = −{fr("(−6)", "−2")} = −3', 'Conclusion: Thus, the <i>x</i>-intercept is −3 with the coordinates (−3, 0).']),
          ('(b)', ['Understanding the problem: Determine the position of the <i>y</i>-intercept.', 'Planning the strategy: <i>y</i>-intercept = −<i>m</i> × (<i>x</i>-intercept), <i>x</i>-intercept = 9',
                   f'Implementing the strategy: <i>y</i>-intercept = −{fr(1, 3)} × 9 = −3', 'Conclusion: <i>y</i>-intercept = −3. Thus, the coordinates of the <i>y</i>-intercept are (0, −3).'])], s, 2, 16),
  SV(ga.svg(), 'Line with gradient −2 through P(0, −6)'))

gb = Gr((80, 50, 450, 400), (-2, 5), (-10, 2), 1, 2, fs=11)
gb.seg((-0.3, -9.9), (3.6, 1.8), PK, 3.5).pt(0, -9, '−9', TX, -10, 0, 'end').pt(3, 0, '<i>v</i>', TX, 10, -14)
gb.text(2.2, -5, '<i>m</i> = 3', AM, 15, 'start')
S(s, 'EXAMPLE 12', 'Finding an unknown value',
  p('Calculate the value of <i>v</i> in the diagram on the side.')
  + work([('Understanding the problem', ['Determine the position of <i>v</i>. <i>v</i> = <i>x</i>-intercept']), ('Planning the strategy', [f'Using the formula: <i>x</i>-intercept = −{fr("(<i>y</i>-intercept)", "<i>m</i>")}']),
          ('Implementing the strategy', [f'<i>x</i>-intercept = −({fr("−9", 3)}) = 3']), ('Conclusion', ['Thus, <i>v</i> is 3.'])], s, 1, 19),
  SV(gb.svg(), 'Line with gradient 3, y-intercept −9 and x-intercept v'))

# CONTOH 13
A13, B13, C13, D13 = (-8, -3), (-6, 1), (-1, 2), (-3, -2)
g = Gr((60, 50, 460, 400), (-9, 1), (-4, 3), 1, 1, fs=11, equal=True)
g.add(f'<polygon points="{" ".join(f"{g.X(a):.1f},{g.Y(b):.1f}" for a, b in (A13, B13, C13, D13))}" fill="{TR}22" stroke="{TR}" stroke-width="3.5"/>')
g.pt(*A13, '<i>A</i> (−8, −3)', TX, 0, 18, 'middle').pt(*B13, '<i>B</i> (−6, 1)', TX, -10, -12, 'end').pt(*C13, '<i>C</i> (−1, 2)', TX, 0, -16, 'middle').pt(*D13, '<i>D</i> (−3, −2)', TX, 10, 14)
m = lambda P, Q: Fr(Q[1] - P[1], Q[0] - P[0])
assert m(A13, D13) == m(B13, C13) == Fr(1, 5) and m(D13, C13) == m(A13, B13) == 2
S(s, 'EXAMPLE 13', 'Problem solving: type of quadrilateral',
  p('Given <i>A</i> (−8, −3), <i>B</i> (−6, 1), <i>C</i> (−1, 2) and <i>D</i> (−3, −2) are the vertices of a quadrilateral. Determine the type of the quadrilateral.')
  + work([('Understanding the problem', ['Determine the type of the quadrilateral.']),
          ('Planning the strategy', [f'Determine the gradients of the straight lines <i>AD</i>, <i>BC</i>, <i>AB</i> and <i>DC</i> by using the formula <i>m</i> = {MRUM}. Draw the quadrilateral.']),
          ('Conclusion', ['<i>m</i><sub>1</sub> = <i>m</i><sub>2</sub>, thus straight line <i>AD</i> is parallel to straight line <i>BC</i>.', '<i>m</i><sub>3</sub> = <i>m</i><sub>4</sub>, thus straight line <i>AB</i> is parallel to straight line <i>DC</i>.',
                                  'Therefore, <i>ABCD</i> is a parallelogram.'])], s, 1, 17),
  SV(g.svg(), 'Quadrilateral ABCD on the Cartesian plane'))

S(s, 'EXAMPLE 13 (continued)', 'Implementing the strategy',
  work([('Gradient of line <i>AD</i>', [f'<i>m</i><sub>1</sub> = {MRUM}', f'= {fr("−2 − (−3)", "−3 − (−8)")}', f'= {fr(1, 5)}']),
        ('Gradient of line <i>DC</i>', [f'<i>m</i><sub>3</sub> = {MRUM}', f'= {fr("2 − (−2)", "−1 − (−3)")}', f'= {fr(4, 2)} = 2']),
        ('Gradient of line <i>BC</i>', [f'<i>m</i><sub>2</sub> = {MRUM}', f'= {fr("2 − 1", "−1 − (−6)")}', f'= {fr(1, 5)}']),
        ('Gradient of line <i>AB</i>', [f'<i>m</i><sub>4</sub> = {MRUM}', f'= {fr("1 − (−3)", "−6 − (−8)")}', f'= {fr(4, 2)} = 2'])], s, 2, 19),
  SV(g.svg(), 'Quadrilateral ABCD'))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'gradien', 'slides_en.js')
HEAD = '/* Nota Bab 10 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
