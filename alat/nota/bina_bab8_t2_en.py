"""Bab 8 T2 Graf Fungsi (ENGLISH / DLP): terjemahan nota BM (bina_bab8_t2.py)."""
import os, math, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import Gr, mn, TR, PA, PU, AM, PK, GR, MU3, TX, arrow_diagram

SUBS = [{"no": "8.1", "name": "Functions", "col": "#A78BFA"}, {"no": "8.2", "name": "Graphs of Functions", "col": "#38BDF8"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
x_, y_ = '<i>x</i>', '<i>y</i>'


def fr(a, b):
    return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'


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
            + f'font-size:{fs}px;line-height:1.45">' + ''.join(out) + '</div>')


def tv(xs, ys, c, hide=(), rvrow=False, fs=18):
    """jadual nilai dua baris. hide = indeks lajur y yang dikosongkan."""
    td = f'padding:6px 10px;text-align:center;font-size:{fs}px;font-weight:600;border:1px solid #22304A'
    th = f'padding:6px 10px;text-align:center;font-size:{fs}px;font-weight:800;color:{c};border:1px solid #22304A;background:#0E1626'
    r1 = f'<tr><th style="{th}"><i>x</i></th>' + ''.join(f'<td style="{td}">{mn(v)}</td>' for v in xs) + '</tr>'
    r2 = f'<tr{" class=\"rv\"" if rvrow else ""}><th style="{th}"><i>y</i></th>' + ''.join(f'<td style="{td}">{"" if i in hide else mn(v)}</td>' for i, v in enumerate(ys)) + '</tr>'
    return f'<div class="sl-table" style="width:100%;margin:2px 0"><table style="border-collapse:collapse;background:#131C2E;width:100%">{r1}{r2}</table></div>'


def SV(inner, aria):
    return GF.svg(inner, aria)


def r2(v):
    return round(v + 1e-12, 2)


def read(g, x, y, col=AM, reveal=True, tox=True, toy=True):
    o = ''
    if toy:
        o += GF.L(g.P(x, y), (g.X(x), g.Y(0) if g.y0 <= 0 <= g.y1 else g.B), col, 2.5, '6 5')
    if tox:
        o += GF.L(g.P(x, y), (g.X(0) if g.x0 <= 0 <= g.x1 else g.L, g.Y(y)), col, 2.5, '6 5')
    o += f'<circle cx="{g.X(x):.1f}" cy="{g.Y(y):.1f}" r="6" fill="{col}"/>'
    return g.add(o, reveal)


# =====================================================================
# 8.1 FUNGSI
# =====================================================================
s = '8.1'
c = COL[s]
o = arrow_diagram(250, 80, 260, [8, 27, 64], [2, 3, 4], [(0, 0), (1, 1), (2, 2)], 'Input', 'Output', '∛', PU, PK, 340, 'Set <i>A</i>', 'Set <i>B</i>', 20)
o += GF.T(250, 410, 'Each input has only one output', MU3, 17, halo=False)
S(s, 'DEFINITION', 'Relations and functions',
  de(s, 'Relation is the matching of items from set <i>A</i> to set <i>B</i>.')
  + p('Relations can be represented by using')
  + bul(s, ['(a) arrow diagrams', '(b) graphs', '(c) ordered pairs'])
  + de(s, 'Function is a relation where each input has only one output.'),
  SV(o, 'Arrow diagram of cube roots: 8 to 2, 27 to 3, 64 to 4'))

# CONTOH 1
A1, B1 = [1, 2, 3, 4], [3, 4, 5, 6]
o = arrow_diagram(250, 50, 170, A1, B1, [(i, i) for i in range(4)], 'Set <i>A</i>', 'Set <i>B</i>', '<i>f</i> : add 2', PU, PK, 300, '', '', 17)
g = Gr((150, 268, 400, 440), (0, 5), (0, 7), 1, 1, xl='Set <i>A</i>', yl='Set <i>B</i>', fs=11)
for a, b in zip(A1, B1):
    g.pt(a, b, '', PK, r=5)
o += g.svg() + GF.T(30, 40, '(a)', c, 17, 'start') + GF.T(30, 262, '(b)', c, 17, 'start')
S(s, 'EXAMPLE 1', 'Representing relations',
  p('The relation <i>f</i> : add 2 from set <i>A</i> = {1, 2, 3, 4} to set <i>B</i> = {3, 4, 5, 6} can be represented by')
  + bul(s, ['(a) Arrow diagram', '(b) Graph', '(c) Ordered pairs <i>P</i> = {(1, 3), (2, 4), (3, 5), (4, 6)}'])
  + note("<i>x</i> maps to <i>f</i>(<i>x</i>). The relation above is the function 'add 2', written with the following notation: <i>f</i> : <i>x</i> → <i>x</i> + 2 or <i>f</i>(<i>x</i>) = <i>x</i> + 2", 'Do you know:'),
  SV(o, 'Arrow diagram and graph of the function add 2'))

# CONTOH 2 (a)(b): fungsi
o = GF.box(14, 14, 472, 214) + GF.box(14, 242, 472, 214)
o += GF.T(32, 36, '(a)', c, 17, 'start') + GF.T(32, 264, '(b)', c, 17, 'start')
o += arrow_diagram(250, 58, 150, [1, 2, 3, 4], [3, 6, 9, 12], [(i, i) for i in range(4)], '<i>P</i>', '<i>Q</i>', '<i>f</i> : multiply by 3', PU, PK, 260, fs=16)
o += arrow_diagram(250, 286, 150, [10, 15, 25], [5], [(0, 0), (1, 0), (2, 0)], '<i>P</i>', '<i>Q</i>', '<i>f</i> : multiple', PU, PK, 260, fs=16)
S(s, 'EXAMPLE 2', 'Relations that are functions',
  p('There are two types of relations that are functions.')
  + p(f'<b style="color:{c}">(a) One-to-one function</b> is a relation where the object in the domain has only one image.')
  + p('Ordered pairs, <i>A</i> = {(1, 3), (2, 6), (3, 9), (4, 12)}')
  + p(f'<b style="color:{c}">(b) Many-to-one function</b> is a relation where more than one object is matched to the same image.')
  + p('Ordered pairs, <i>B</i> = {(10, 5), (15, 5), (25, 5)}'),
  SV(o, 'Arrow diagrams of one-to-one and many-to-one functions'))

# CONTOH 2 (c)(d): bukan fungsi
o = GF.box(14, 14, 472, 214) + GF.box(14, 242, 472, 214)
o += GF.T(32, 36, '(c)', c, 17, 'start') + GF.T(32, 264, '(d)', c, 17, 'start')
o += arrow_diagram(250, 58, 150, [2, 5], [4, 5, 10, 15], [(0, 0), (0, 2), (1, 1), (1, 2), (1, 3)], '<i>P</i>', '<i>Q</i>', '<i>f</i> : factor', PU, PK, 260, fs=16)
o += arrow_diagram(250, 286, 150, [12, 20, 30], [2, 5, 6], [(0, 0), (0, 2), (1, 0), (1, 1), (2, 0), (2, 1), (2, 2)], '<i>P</i>', '<i>Q</i>', '<i>f</i> : divided by', PU, PK, 260, fs=16)
assert all(b % a == 0 for a, b in [(2, 4), (2, 10), (5, 5), (5, 10), (5, 15)]) and all(a % b == 0 for a, b in [(12, 2), (12, 6), (20, 2), (20, 5), (30, 2), (30, 5), (30, 6)])
S(s, 'EXAMPLE 2 (continued)', 'Relations that are not functions',
  p('There are two types of relations that are not functions.')
  + p(f'<b style="color:{c}">(c) One-to-many relation</b> is a relation where the object in the domain has more than one image.')
  + p('Ordered pairs, <i>R</i> = {(2, 4), (2, 10), (5, 5), (5, 10), (5, 15)}')
  + p(f'<b style="color:{c}">(d) Many-to-many relation</b> is a relation where at least one object has more than one image, and more than one object has the same image.')
  + p('Ordered pairs, <i>S</i> = {(12, 2), (12, 6), (20, 2), (20, 5), (30, 2), (30, 5), (30, 6)}'),
  SV(o, 'Arrow diagrams of one-to-many and many-to-many relations'))

# Perwakilan fungsi
o = arrow_diagram(250, 90, 250, [4, 9, 16, 25], [1, 2, 3, 4, 5], [(0, 1), (1, 2), (2, 3), (3, 4)], '<i>P</i>', '<i>Q</i>', '<i>f</i>', PU, PK, 320, 'Domain', 'Codomain', 19)
S(s, 'CONCEPT', 'Function representation',
  p(f'The diagram shows the function, <i>f</i> that maps <i>x</i> to √<i>x</i>, written as <i>f</i>(<i>x</i>) = √<i>x</i>.')
  + de(s, 'Set <i>P</i> = {4, 9, 16, 25} is the domain and its elements are the objects. Set <i>Q</i> = {1, 2, 3, 4, 5} is the codomain. The elements in set <i>Q</i> that are matched to the objects in set <i>P</i> are the images. The range of the function is {2, 3, 4, 5}.')
  + note('Functions can be represented in the form of ordered pairs, tables, graphs and equations.', 'Reminder:'),
  SV(o, 'Square root function from domain P to codomain Q'))

# CONTOH 3
g = Gr((150, 60, 400, 400), (0, 4), (0, 7), 1, 1, fs=13)
for a in (1, 2, 3):
    g.pt(a, 2 * a, f'({a}, {2 * a})', PK, 10, -12, reveal=True)
S(s, 'EXAMPLE 3', 'Representing a function',
  p('Given set <i>P</i> = {1, 2, 3} and set <i>Q</i> = {2, 4, 6}. The function, <i>f</i> maps set <i>P</i> to set <i>Q</i> by multiplying by 2. Represent the relation above using (a) ordered pairs (b) a table (c) a graph (d) an equation.')
  + work([('(a)', ['{(1, 2), (2, 4), (3, 6)}']),
          ('(b)', ['<i>P</i> : 1, 2, 3 → <i>Q</i> : 2, 4, 6']),
          ('(c)', ['Graph on the right.']),
          ('(d)', ['2 = 2 × 1, 4 = 2 × 2, 6 = 2 × 3', '<i>y</i> = 2<i>x</i> or <i>f</i>(<i>x</i>) = 2<i>x</i>'])], s, 2, 18)
  + p('The function that maps <i>x</i> to <i>y</i> can be written using the function notation <i>f</i>(<i>x</i>). Therefore, this function can be written as <i>f</i>(<i>x</i>) = 2<i>x</i>.'),
  SV(g.svg(), 'Graph of the function multiply by 2 with the points (1, 2), (2, 4), (3, 6)'))

# =====================================================================
# 8.2 GRAF FUNGSI
# =====================================================================
s = '8.2'
c = COL[s]
g = Gr((80, 50, 450, 420), (-2, 3), (-3, 7), 1, 1, fs=12)
for a in range(-2, 4):
    g.pt(a, 2 * a + 1, f'({mn(a)}, {mn(2 * a + 1)})', PK, 10, 0)
S(s, 'CONCEPT', 'Graphs of functions and tables of values',
  p('We have learned that the representation of a function can be done in the form of a graph. A graph of function is the representation of a function on a Cartesian plane. By drawing a graph, we can explain the relationship between variables in the function. This graph also helps us identify information to solve problems.')
  + de(s, 'From the given function, a <b>table of values</b> can be constructed to determine the corresponding <b>ordered pairs</b> (<i>x</i>, <i>y</i>) before the graph is drawn.')
  + tv(list(range(-2, 4)), [2 * a + 1 for a in range(-2, 4)], c),
  SV(g.svg(), 'Ordered pairs of y = 2x + 1 plotted on a Cartesian plane'))

g = Gr((80, 50, 450, 420), (-2, 3), (-3, 7), 1, 1, fs=12)
g.curve(lambda v: 2 * v + 1, -2, 3, PK, 3.5, 2)
for a in range(-2, 4):
    g.pt(a, 2 * a + 1, '', PK)
g.text(1.6, 6.2, '<i>y</i> = 2<i>x</i> + 1', PK, 17, 'end')
S(s, 'CONCEPT', 'Steps to draw a graph',
  p('Next, the ordered pairs (<i>x</i>, <i>y</i>) can be plotted on a Cartesian plane according to the given scale. Then, the points are joined to form the graph. To make it easier to draw a graph of function, we can follow these steps.')
  + steps(s, ['Construct a table of values for the given function.', 'Draw each axis with the given scale or a suitable scale.',
              'Plot the points (<i>x</i>, <i>y</i>) of the ordered pairs from the table of values.', 'Join the points with a straight line or a smooth curve.']),
  SV(g.svg(), 'Straight line graph y = 2x + 1'))

# CONTOH 4
fa = lambda v: 4 - v
fb = lambda v: 2 * v * v - 3
xa, xb = [-2, -1, 0, 1], [-1, 0, 1, 2]
assert [fa(v) for v in xa] == [6, 5, 4, 3] and [fb(v) for v in xb] == [-1, -3, -1, 5]
S(s, 'EXAMPLE 4', 'Constructing a table of values',
  p('(a) Construct a table of values for the function <i>y</i> = 4 − <i>x</i>, for <i>x</i> = −2, −1, 0, 1. (b) Construct a table of values for the function <i>y</i> = 2<i>x</i>² − 3, for <i>x</i> = −1 to 2.')
  + work([('(a)', ['When <i>x</i> = −2<br><i>y</i> = 4 − (−2) = 6', 'When <i>x</i> = −1<br><i>y</i> = 4 − (−1) = 5', 'When <i>x</i> = 0<br><i>y</i> = 4 − 0 = 4', 'When <i>x</i> = 1<br><i>y</i> = 4 − 1 = 3']),
          ('(b)', ['When <i>x</i> = −1<br><i>y</i> = 2(−1)² − 3 = −1', 'When <i>x</i> = 0<br><i>y</i> = 2(0)² − 3 = −3', 'When <i>x</i> = 1<br><i>y</i> = 2(1)² − 3 = −1', 'When <i>x</i> = 2<br><i>y</i> = 2(2)² − 3 = 5'])], s, 2, 17),
  '<div style="width:100%;display:flex;flex-direction:column;gap:10px;align-self:flex-start">'
  + f'<div class="rv"><b style="color:{c}">(a)</b> Hence, the table of values for the function <i>y</i> = 4 − <i>x</i> is' + tv(xa, [fa(v) for v in xa], c) + '</div>'
  + f'<div class="rv"><b style="color:{c}">(b)</b> Hence, the table of values for the function <i>y</i> = 2<i>x</i>² − 3 is' + tv(xb, [fb(v) for v in xb], c) + '</div>'
  + note('Use a calculator to calculate the values for the table of values.', 'Tips:') + '</div>')


def graph_slide(kick, title, fn, xs, yr, ys, sx, sy, eq, ql, hide, comp, tip, tiplb='Tips:', gx=None, label_pts=True, extra_note=''):
    vals = [fn(v) for v in xs]
    g = Gr((80, 40, 455, 430), (xs[0], xs[-1]), yr, 1, ys, fs=12)
    g.curve(fn, xs[0], xs[-1], PK, 3.5, 400, reveal=True)
    for v, w in zip(xs, vals):
        g.pt(v, w, '', PK)
    g.text(xs[-1], yr[1] - (yr[1] - yr[0]) * 0.04, eq, PK, 17, 'end')
    body = (p(f'(a) Complete the table of values below for the function {eq}.') + tv(xs, vals, c, hide, fs=16)
            + p(f'(b) Using the scale of {sx} on the <i>x</i>-axis and {sy} on the <i>y</i>-axis, draw the graph of the function for {ql}.')
            + work([('', [ln]) for ln in comp], s, 3, 15)
            + (note(tip, tiplb) if tip else ''))
    return vals, g, body


# CONTOH 5 linear
f5 = lambda v: 2 * v + 1
x5 = [-2, -1, 0, 1, 2, 3]
v5, g5, b5 = graph_slide('EXAMPLE 5', '', f5, x5, (-4, 8), 2, '2 cm to 1 unit', '2 cm to 2 units', '<i>y</i> = 2<i>x</i> + 1', '−2 ≤ <i>x</i> ≤ 3', (1, 2, 4),
                         ['When <i>x</i> = −1<br><i>y</i> = 2(−1) + 1 = −1', 'When <i>x</i> = 0<br><i>y</i> = 2(0) + 1 = 1', 'When <i>x</i> = 2<br><i>y</i> = 2(2) + 1 = 5'],
                         'This graph is also known as the graph of a linear function; the highest power of the variable <i>x</i> is 1.')
assert v5 == [-3, -1, 1, 3, 5, 7]
S(s, 'EXAMPLE 5', 'Graph of a linear function', b5, SV(g5.svg(), 'Straight line graph y = 2x + 1 for −2 ≤ x ≤ 3'))

# CONTOH 6 kuadratik
f6 = lambda v: v * v - 2 * v - 8
x6 = [-2, -1, 0, 1, 2, 3, 4]
v6, g6, b6 = graph_slide('EXAMPLE 6', '', f6, x6, (-10, 2), 2, '2 cm to 1 unit', '2 cm to 2 units', '<i>y</i> = <i>x</i>² − 2<i>x</i> − 8', '−2 ≤ <i>x</i> ≤ 4', (1, 3, 5),
                         ['When <i>x</i> = −1<br><i>y</i> = (−1)² − 2(−1) − 8 = −5', 'When <i>x</i> = 1<br><i>y</i> = 1² − 2(1) − 8 = −9', 'When <i>x</i> = 3<br><i>y</i> = 3² − 2(3) − 8 = −5'],
                         'The shape of this graph is called a parabola. For the quadratic function <i>f</i>(<i>x</i>) = <i>ax</i>² + <i>bx</i> + <i>c</i>, the highest power of the variable <i>x</i> is 2, and <i>a</i> ≠ 0.', 'Do you know:')
assert v6 == [0, -5, -8, -9, -8, -5, 0]
S(s, 'EXAMPLE 6', 'Graph of a quadratic function', b6, SV(g6.svg(), 'Parabola graph y = x² − 2x − 8'))

# CONTOH 7 kubik
f7 = lambda v: 10 - v ** 3
x7 = [-3, -2, -1, 0, 1, 2, 3]
v7, g7, b7 = graph_slide('EXAMPLE 7', '', f7, x7, (-20, 40), 5, '2 cm to 1 unit', '2 cm to 5 units', '<i>y</i> = 10 − <i>x</i>³', '−3 ≤ <i>x</i> ≤ 3', (1, 4, 5),
                         ['When <i>x</i> = −2<br><i>y</i> = 10 − (−2)³ = 18', 'When <i>x</i> = 1<br><i>y</i> = 10 − (1)³ = 9', 'When <i>x</i> = 2<br><i>y</i> = 10 − (2)³ = 2'],
                         'For the cubic function <i>ax</i>³ + <i>c</i>, the highest power of the variable <i>x</i> is 3, and <i>a</i> ≠ 0.')
assert v7 == [37, 18, 11, 10, 9, 2, -17]
S(s, 'EXAMPLE 7', 'Graph of a cubic function', b7, SV(g7.svg(), 'Graph of the cubic function y = 10 − x³'))

# CONTOH 8 salingan
f8 = lambda v: 12 / v
x8 = [-4, -3, -2, -1, 1, 2, 3, 4]
v8 = [f8(v) for v in x8]
assert v8 == [-3, -4, -6, -12, 12, 6, 4, 3]
g8 = Gr((80, 40, 455, 430), (-4, 4), (-14, 14), 1, 2, fs=11)
g8.curve(f8, -4, -0.8, PK, 3.5, 300, reveal=True).curve(f8, 0.8, 4, PK, 3.5, 300, reveal=True)
for v, w in zip(x8, v8):
    g8.pt(v, w, '', PK)
g8.text(3.9, 12.5, '<i>y</i> = 12/<i>x</i>', PK, 17, 'end')
S(s, 'EXAMPLE 8', 'Graph of a reciprocal function',
  p(f'(a) Complete the table of values below for the function <i>y</i> = {fr(12, "<i>x</i>")}.') + tv(x8, v8, c, (1, 4, 6))
  + p('(b) Using the scale of 2 cm to 1 unit on the <i>x</i>-axis and 2 cm to 2 units on the <i>y</i>-axis, draw the graph of the function for −4 ≤ <i>x</i> ≤ 4.')
  + work([('', [f'When <i>x</i> = −3<br><i>y</i> = {fr(12, "−3")} = −4']), ('', [f'When <i>x</i> = 1<br><i>y</i> = {fr(12, 1)} = 12']), ('', [f'When <i>x</i> = 3<br><i>y</i> = {fr(12, 3)} = 4']),
          ], s, 3, 16)
  + note(f'The reciprocal function <i>y</i> = {fr("<i>a</i>", "<i>x</i>")} is undefined when <i>x</i> = 0. The reciprocal function can also be written as <i>y</i> = <i>ax</i><sup>−1</sup>. The shape of this graph is called a hyperbola.', 'Do you know:'),
  SV(g8.svg(), 'Hyperbola graph y = 12/x'))

# CONTOH 9 x^-2
f9 = lambda v: 4 / (v * v)
x9 = [-4, -3, -2, -1, -0.5, 0.5, 1, 2, 3, 4]
v9 = [r2(f9(v)) for v in x9]
assert v9 == [0.25, 0.44, 1, 4, 16, 16, 4, 1, 0.44, 0.25]
g9 = Gr((80, 40, 455, 430), (-4, 4), (0, 16), 1, 2, fs=11)
g9.curve(f9, -4, -0.5, PK, 3.5, 300, reveal=True).curve(f9, 0.5, 4, PK, 3.5, 300, reveal=True)
for v, w in zip(x9, v9):
    g9.pt(v, w, '', PK)
g9.text(3.9, 14.5, '<i>y</i> = 4<i>x</i>⁻²', PK, 17, 'end')
S(s, 'EXAMPLE 9', 'Graph of a reciprocal function y = ax⁻²',
  p('(a) Complete the table of values below for the function <i>y</i> = 4<i>x</i><sup>−2</sup>.') + tv(x9, v9, c, (1, 4, 8), fs=16)
  + p('(b) Using the scale of 2 cm to 1 unit on the <i>x</i>-axis and 2 cm to 2 units on the <i>y</i>-axis, draw the graph of the function for −4 ≤ <i>x</i> ≤ 4.')
  + work([('', ['When <i>x</i> = −3<br><i>y</i> = 4(−3)<sup>−2</sup> = 0.44']), ('', ['When <i>x</i> = −0.5<br><i>y</i> = 4(−0.5)<sup>−2</sup> = 16']), ('', ['When <i>x</i> = 3<br><i>y</i> = 4(3)<sup>−2</sup> = 0.44'])], s, 3, 16)
  + note('The shape of this graph is also a hyperbola. <i>y</i> = <i>ax</i><sup><i>n</i></sup> where <i>n</i> = −1, −2 is a reciprocal function.', 'Tips:'),
  SV(g9.svg(), 'Graph of y = 4x⁻² for −4 ≤ x ≤ 4'))

# 8.2.2 Tafsiran — CONTOH 10
g = Gr((80, 40, 455, 430), (-2, 4), (-3, 9), 1, 1, fs=12)
g.curve(lambda v: 2 * v + 1, -2, 4, PK, 3.5, 2).text(3.9, 8.4, '<i>y</i> = 2<i>x</i> + 1', PK, 16, 'end')
read(g, 2, 5); read(g, 3, 7, GR)
g0 = Gr((80, 40, 455, 430), (-2, 4), (-3, 9), 1, 1, fs=12)
g0.curve(lambda v: 2 * v + 1, -2, 4, PK, 3.5, 2).text(3.9, 8.4, '<i>y</i> = 2<i>x</i> + 1', PK, 16, 'end')
S(s, 'CONCEPT', 'Interpreting graphs of functions',
  de(s, 'From the graph of function that has been constructed, we can make interpretations and predictions about situations that happen or will happen according to the relationship obtained from the variables.')
  + steps(s, ['To find the value of <i>y</i>: at the given value of <i>x</i>, draw a vertical line until it meets the graph. Then, draw a horizontal line until it meets the <i>y</i>-axis. Read the value of <i>y</i>.',
              'To find the value of <i>x</i>: at the given value of <i>y</i>, draw a horizontal line until it meets the graph. Then, draw a vertical line until it meets the <i>x</i>-axis. Read the value of <i>x</i>.']),
  SV(g0.svg(), 'Graph y = 2x + 1'))

S(s, 'EXAMPLE 10', 'Interpreting graphs of functions',
  p('The diagram on the right shows the graph of the function <i>y</i> = 2<i>x</i> + 1. Based on the graph, determine')
  + bul(s, ['(a) the value of <i>y</i> when <i>x</i> = 2.', '(b) the value of <i>x</i> when <i>y</i> = 7.'])
  + pen(s, ['From the graph:', '(a) When <i>x</i> = 2, <i>y</i> = 5', '(b) When <i>y</i> = 7, <i>x</i> = 3'])
  ,
  SV(g.svg(), 'Graph y = 2x + 1 with readings at x = 2 and y = 7'))

# CONTOH 11
g = Gr((80, 40, 455, 430), (-4, 4), (-4, 14), 1, 2, fs=12)
g.curve(lambda v: v * v - 3, -4, 4, PK, 3.5).text(3.9, 13, '<i>y</i> = <i>x</i>² − 3', PK, 16, 'end')
read(g, 2, 1)
g.add(GF.L(g.P(-3, 6), g.P(3, 6), GR, 2.5, '6 5') + GF.L(g.P(-3, 6), (g.X(-3), g.Y(0)), GR, 2.5, '6 5') + GF.L(g.P(3, 6), (g.X(3), g.Y(0)), GR, 2.5, '6 5')
      + f'<circle cx="{g.X(-3):.1f}" cy="{g.Y(6):.1f}" r="6" fill="{GR}"/><circle cx="{g.X(3):.1f}" cy="{g.Y(6):.1f}" r="6" fill="{GR}"/>', True)
assert 2 * 2 - 3 == 1 and 3 * 3 - 3 == 6
S(s, 'EXAMPLE 11', 'Interpreting graphs of quadratic functions',
  p('The diagram shows the graph of the function <i>y</i> = <i>x</i>² − 3. Based on the graph, determine')
  + bul(s, ['(a) the value of <i>y</i>, when <i>x</i> = 2.', '(b) the values of <i>x</i>, when <i>y</i> = 6.'])
  + pen(s, ['From the graph:', '(a) When <i>x</i> = 2, <i>y</i> = 1', '(b) When <i>y</i> = 6, <i>x</i> = 3 and −3'])
  ,
  SV(g.svg(), 'Parabola graph y = x² − 3 with readings'))

# CONTOH 12 bola
g = Gr((80, 50, 440, 420), (0, 4), (0, 7), 1, 1, xl='Time (minutes)', yl='Height (metres)', fs=13)
g.seg((0, 6), (3, 0), PK, 3.5)
read(g, 1, 4); g.pt(3, 0, '', GR, reveal=True)
S(s, 'EXAMPLE 12', 'Interpreting graphs in situations',
  p('The graph of function on the right shows the movement of a ball dropped from a height of 6 metres. Based on the graph, determine')
  + bul(s, ['(a) the distance of the ball from the ground at the first minute.', '(b) the time the ball touches the ground.'])
  + pen(s, ['(a) When <i>x</i> = 1, <i>y</i> = 4. Hence, the distance of the ball from the ground at the first minute is 4 metres.',
            '(b) When the ball touches the ground, its height is zero. When <i>y</i> = 0, <i>x</i> = 3. Hence, the ball touches the ground at the 3rd minute.']),
  SV(g.svg(), 'Graph of the height of the ball against time from 6 metres to 0 at the 3rd minute'))

# CONTOH 13 Kumar
def g13(ext=False):
    g = Gr((90, 50, 440, 410), (0, 70 if ext else 60), (0, 30), 10, 5, xl='Number of packets', yl='Profit (RM)', fs=12)
    g.seg((0, 0), (50, 20), PK, 3.5)
    for k in range(1, 6):
        g.pt(10 * k, 4 * k, '', PK, r=4.5)
    return g


g = g13()
read(g, 20, 8); read(g, 50, 20, GR); read(g, 30, 12, PA)
S(s, 'EXAMPLE 13', 'Interpretations and predictions',
  p('In the last entrepreneurship expo, Kumar sold fried noodles at the Consumer Club stall. The graph on the right shows the number of packets of fried noodles sold and the profit made by Kumar. Based on the graph:')
  + bul(s, ['(a) How much profit did Kumar make if he sold 20 packets of fried noodles?', '(b) If Kumar made a profit of RM20, how many packets of fried noodles did he sell?',
            '(c) What is Kumar\'s profit if 30 packets of fried noodles are sold?', '(d) State a suitable inference for the sales graph.',
            '(e) Based on the trend of the graph, predict Kumar\'s profit if 60 packets of his fried noodles are sold.']),
  SV(g.svg(), 'Graph of profit against the number of packets of fried noodles'))

g = g13(True)
g.seg((50, 20), (60, 24), PK, 3, '8 6').add(GF.L(g.P(60, 24), (g.X(60), g.Y(0)), AM, 2.5, '6 5') + GF.L(g.P(60, 24), (g.X(0), g.Y(24)), AM, 2.5, '6 5') + f'<circle cx="{g.X(60):.1f}" cy="{g.Y(24):.1f}" r="6" fill="{AM}"/>', True)
assert 0.4 * 20 == 8 and 20 / 0.4 == 50 and 0.4 * 30 == 12 and 0.4 * 60 == 24
S(s, 'EXAMPLE 13 (continued)', 'Solution',
  pen(s, ['(a) Profit = RM8', '(b) Number of fried noodles = 50 packets', '(c) Profit = RM12',
          '(d) Kumar\'s total profit increases if the number of packets of fried noodles sold increases.', '(e) RM24'], False)
  + note('The graph is extended following the same trend to make a prediction.', 'Tips:'),
  SV(g.svg(), 'The graph is extended to predict the profit for 60 packets'))

# CONTOH 14 Johan & Erika
def g14():
    g = Gr((90, 50, 440, 410), (0, 30), (0, 160), 5, 20, xl='Number of days', yl='Money (RM)', fs=12)
    g.seg((0, 0), (30, 150), PK, 3.5).seg((0, 30), (30, 90), GR, 3.5)
    g.text(29, 160, 'Johan', PK, 16, 'end').text(29, 78, 'Erika', GR, 16, 'end')
    return g


assert 5 * 10 == 30 + 2 * 10 and 5 * 20 - (30 + 2 * 20) == 30 and 5 * 15 == 75 and 30 + 2 * 15 == 60 and 5 * 30 == 150 and 30 + 2 * 30 == 90
S(s, 'EXAMPLE 14', 'Solving problems',
  p('Every day, Johan and Erika receive pocket money from their father. They save part of the pocket money in a money box. The graph shows the total money (RM) saved according to the number of days. Based on the graph:')
  + bul(s, ['(a) What is the total money saved on the 15th day in the money box of (i) Johan (ii) Erika', '(b) When do Johan and Erika have the same total savings? (c) When do the savings of Johan and Erika have a difference of RM30?',
            '(d) Their father promised to give a present to the one who has the most money after a month. Who will get the present? Give your justification.']),
  SV(g14().svg(), 'Graph of the savings of Johan and Erika against the number of days'))

g = g14()
read(g, 15, 75, AM); read(g, 15, 60, AM, tox=True, toy=False); read(g, 10, 50, PA); read(g, 20, 100, TR, toy=False); read(g, 20, 70, TR); read(g, 30, 150, PU, toy=False); read(g, 30, 90, PU)
S(s, 'EXAMPLE 14 (continued)', 'Solution',
  work([('Understanding the problem', ['(a) Identify the money saved on the 15th day. (b) Identify the number of days for the same total savings. (c) Calculate the difference in savings of RM30. (d) Identify who will get the present.']),
        ('Planning the strategy', ['(a) Read the value of <i>y</i> when <i>x</i> = 15. (b) Read the value of <i>x</i> for the intersection point of the two lines. (c) Calculate the difference in values of RM30. (d) Read the value of <i>y</i> when <i>x</i> = 30.']),
        ('Implementing the strategy', ['(a) Johan\'s savings = RM75, Erika\'s savings = RM60', '(b) The intersection point is (10, 50).', '(c) On the 20th day, RM100 − RM70 = RM30.', '(d) When <i>x</i> = 30, Erika\'s graph, <i>y</i> = RM90; Johan\'s graph, <i>y</i> = RM150.']),
        ('Conclusion', ['(a) (i) Johan = RM75 (ii) Erika = RM60 (b) Johan and Erika have the same total savings on the 10th day. (c) Their savings have a difference of RM30 on the 20th day. (d) Johan will get the present from his father because on the 30th day Johan\'s money box has RM150 while Erika\'s money box only has RM90.'])], s, 2, 15),
  SV(g.svg(), 'Readings of the graph of the savings of Johan and Erika'))

# CONTOH 15 Jibam
def g15():
    g = Gr((90, 50, 440, 410), (0, 5), (0, 10), 1, 1, xl='Time (s)', yl='Height (m)', fs=12)
    g.curve(lambda v: 8 + 2 * v - v * v, 0, 4, PK, 3.5).seg((0, 0), (2.5, 10), GR, 3.5)
    g.text(3.4, 5, '<i>y</i> = 8 + 2<i>x</i> − <i>x</i>²', PK, 15, 'start').text(1.2, 7, '<i>y</i> = 4<i>x</i>', GR, 15, 'end')
    return g


assert 8 + 2 - 1 == 9 and 8 + 4 - 4 == 8 == 4 * 2 and 8 + 8 - 16 == 0
S(s, 'EXAMPLE 15', 'Solving problems',
  p('In an animation game, the cartoon Jibam jumps from a stone block. At the same time, a stone is thrown towards him to knock Jibam down. The graph of the function <i>y</i> = 8 + 2<i>x</i> − <i>x</i>² represents the movement of Jibam and the graph of the function <i>y</i> = 4<i>x</i> represents the movement of the stone. <i>y</i> represents the distance in metres and <i>x</i> is the time in seconds. Based on the graph:')
  + bul(s, ['(a) What is the maximum height of Jibam\'s jump?', '(b) At which second does the stone hit Jibam?', '(c) At which second does Jibam touch the ground?']),
  SV(g15().svg(), 'Graph of Jibam\'s jump and the stone throw'))

g = g15()
read(g, 1, 9, AM); read(g, 2, 8, PA); g.pt(4, 0, '(4, 0)', TR, -6, -16, 'end', reveal=True)
S(s, 'EXAMPLE 15 (continued)', 'Solution',
  work([('Understanding the problem', ['The function <i>y</i> = 8 + 2<i>x</i> − <i>x</i>² represents Jibam\'s jump. The function <i>y</i> = 4<i>x</i> represents the stone throw.',
                              'Identify the maximum height of Jibam\'s jump, the time the stone hits Jibam and the time Jibam reaches the ground.']),
        ('Planning the strategy', ['(a) Read the maximum height from the graph <i>y</i> = 8 + 2<i>x</i> − <i>x</i>².', '(b) Read the value of <i>x</i> for the intersection point of the two graphs.', '(c) Read the value of <i>x</i> when <i>y</i> = 0.']),
        ('Implementing the strategy', ['(a) The maximum point is (1, 9), so the maximum height is 9.', '(b) The intersection point is (2, 8). Hence, the stone hits Jibam at the 2nd second.', '(c) <i>y</i> = 0, <i>x</i> = 4. Hence, Jibam will touch the ground at the 4th second.']),
        ('Conclusion', ['(a) The maximum height of Jibam\'s jump is 9 metres. (b) The stone hits Jibam at the 2nd second. (c) Jibam will touch the ground at the 4th second.'])], s, 1, 16),
  SV(g.svg(), 'Readings of the maximum point, the intersection point and the point on the x-axis'))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'graphx', 'slides_en.js')
HEAD = '/* Nota Bab 8 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
