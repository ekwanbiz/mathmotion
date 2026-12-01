"""Bab 1 T4 Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah: nota ikut buku teks (ayat buku, nombor ditukar).
Subtopik folder kuadratik dikekalkan (1.1.1, 1.1.3, 1.1.4, 1.1.6; digabung kepada 1.1 dalam bab.js).
Pemetaan ke standard pembelajaran buku: 1.1.1 → SP 1.1.1–1.1.2, 1.1.3 → SP 1.1.3, 1.1.4 → SP 1.1.4–1.1.5,
1.1.6 → SP 1.1.6–1.1.8."""
import os, sys
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX, mn, Gr

SUBS = [{"no": "1.1.1", "name": "Quadratic Expressions and Functions", "col": "#38BDF8"}, {"no": "1.1.3", "name": "Effects of Changing a, b and c", "col": "#A78BFA"},
        {"no": "1.1.4", "name": "Quadratic Equations and Roots", "col": "#34D399"}, {"no": "1.1.6", "name": "Factorisation, Sketching Graphs and Problem Solving", "col": "#FB923C"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr
x_ = '<i>x</i>'
fx = '<i>f</i>(<i>x</i>)'


def i(s):
    return f'<i>{s}</i>'


def x2(k=''):
    return f'{k}<i>x</i>²'


def SVc(inner, aria, vb):
    return f'<svg class="sl-svg" viewBox="{vb}" role="img" aria-label="{aria}">{inner}</svg>'


def four(sub, a, b, c, d):
    return steps(sub, [f'<b>Understanding the problem:</b> {a}', f'<b>Planning a strategy:</b> {b}', f'<b>Implementing the strategy:</b> {c}', f'<b>Making a conclusion:</b> {d}'])


def quad(a, b, c):
    return lambda v: a * v * v + b * v + c


def mini(g_box, fn, xr, yr, col, lab='', axis=None):
    """graf kecil tanpa label nombor."""
    g = Gr(g_box, xr, yr, 1, 1, labels=False, origin='O', fs=11)
    g.curve(fn, xr[0], xr[1], col, 3.2, 200)
    if axis is not None:
        g.seg((axis, yr[0]), (axis, yr[1]), AM, 2, '6 5')
    if lab:
        g.add(GF.T((g_box[0] + g_box[2]) / 2, g_box[3] + 26, lab, col, 15))
    return g.svg()


# =====================================================================
# 1.1.1 UNGKAPAN DAN FUNGSI KUADRATIK (SP 1.1.1, 1.1.2)
# =====================================================================
s = '1.1.1'
c = COL[s]
big = (f'<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:16px;background:#131C2E;border:1px solid #22304A;border-radius:22px;padding:28px">'
       f'<div style="font-size:52px;font-weight:800"><span style="color:{PK}">{i("a")}</span>{x_}² + <span style="color:{AM}">{i("b")}</span>{x_} + <span style="color:{GR}">{i("c")}</span></div>'
       f'<div style="display:flex;gap:26px;font-size:19px"><span><b style="color:{PK}">{i("a")}</b> : coefficient of {x_}²</span><span><b style="color:{AM}">{i("b")}</b> : coefficient of {x_}</span><span><b style="color:{GR}">{i("c")}</b> : constant</span></div>'
       f'<div style="font-size:19px;color:{MU3}">{i("a")}, {i("b")} and {i("c")} are constants, {i("a")} ≠ 0</div>'
       f'<div style="font-size:19px">{x2()} + 3{x_} − 2, &nbsp; −{i("y")}² + 5{i("y")}, &nbsp; {F(1, 4)}{i("m")}² − {i("m")} + 6, &nbsp; 3{i("n")}² + 1</div></div>')
S(s, 'DEFINITION', 'Quadratic expressions in one variable',
  p('Have you ever sketched the motion of a ball kicked by a player? The shape of this motion is known as a parabola.')
  + de(s, 'A quadratic expression in one variable is an expression in which the highest power of the variable is two.')
  + p(f'In general, the general form of a quadratic expression is {i("a")}{x2()} + {i("b")}{x_} + {i("c")}, where {i("a")}, {i("b")} and {i("c")} are constants and {i("a")} ≠ 0, {x_} is a variable.')
,
  stack(big, note(f'Besides {x_}, other letters can also be used as variables. The values of the constants {i("b")} and {i("c")} can be zero.', 'Tips:')))

S(s, 'EXAMPLE 1', 'Identifying quadratic expressions',
  p('Determine whether each of the following expressions is a quadratic expression in one variable. If not, give your justification.')
  + bul(s, [f'(a) 3{x2()} − 4 &nbsp;&nbsp; (b) {x_}³ + 2 &nbsp;&nbsp; (c) 2{x2()} + 5{i("y")} − 1',
            f'(d) {F(1, 3)}{i("p")}² &nbsp;&nbsp; (e) 4{x2()} − {F(5, x2())} &nbsp;&nbsp; (f) 3{x2()} − {pw(x_, F(1, 2))}'])
  + note(f'{F(5, x2())} = 5{pw(x_, "−2")} &nbsp;&nbsp; {pw(x_, F(1, 2))} = {sq(x_)}', 'Flashback:'),
  work([('', [f'(a) 3{x2()} − 4 is a quadratic expression in one variable.',
              f'(b) {x_}³ + 2 is not a quadratic expression because the highest power of the variable is three.',
              f'(c) 2{x2()} + 5{i("y")} − 1 is not a quadratic expression in one variable because there are two variables, {x_} and {i("y")}.',
              f'(d) {F(1, 3)}{i("p")}² is a quadratic expression in one variable.',
              f'(e) 4{x2()} − {F(5, x2())} is not a quadratic expression because there is a power that is not a whole number.',
              f'(f) 3{x2()} − {pw(x_, F(1, 2))} is not a quadratic expression because there is a power that is not a whole number.'])], s, 1, 17))

S(s, 'CONCEPT', 'Values of a, b and c',
  p(f'All quadratic expressions can be written in the form {i("a")}{x2()} + {i("b")}{x_} + {i("c")} where {i("a")} ≠ 0. In a quadratic expression,')
  + bul(s, [f'{i("a")} is the coefficient of {x2()},', f'{i("b")} is the coefficient of {x_},', f'{i("c")} is a constant.'])
  + note(f'Compare each term with {i("a")}{x2()} + {i("b")}{x_} + {i("c")}. If a term is missing, its value is zero.', 'Tips:'),
  table(['Quadratic expression', i('a'), i('b'), i('c')],
        [[f'3{x2()} − 2{x_} + 5', '3', '−2', '5'], [f'4{x2()} − 7', '4', '0', '−7'], [f'{F(1, 2)}{x2()} + 3{x_} − {F(5, 2)}', F(1, 2), '3', f'−{F(5, 2)}'],
         [f'−{x2()} + 2{x_}', '−1', '2', '0'], [f'−2{x2()} − {x_} − 6', '−2', '−1', '−6'], [f'{F(1, 4)}{x2()}', F(1, 4), '0', '0']], c, 19, rvrows=(1, 2, 3, 4, 5)))

g = Gr((60, 40, 455, 420), (-2, 4), (-2, 8), 1, 1, fs=12)
g.curve(quad(1, -2, 0), -2, 4, PK, 3.5)
g.seg((-2, 3), (4, 3), AM, 2.5, '7 6')
g.pt(-1, 3, '(−1, 3)', AM, -10, -16, 'end', reveal=True)
g.pt(3, 3, '(3, 3)', AM, 10, -16, reveal=True)
g.text(3.9, 7.4, f'{fx} = {x2()} − 2{x_}', PK, 16, 'end')
S(s, 'CONCEPT', 'Quadratic functions: many-to-one relation',
  p(f'A quadratic function is written in the form {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")}. For a quadratic function, {i("y")} = {fx}.')
  + p(f'The line {fx} = 3, which is parallel to the {x_}-axis, intersects the graph at two points, (−1, 3) and (3, 3).')
  + de(s, 'All quadratic functions have the same image from two different objects. In conclusion, the type of relation of a quadratic function is a many-to-one relation.')
,
  stack(SVc(g.svg(), 'The graph of f(x) = x² − 2x intersects the line f(x) = 3 at two points', '0 25 500 420'), note(f'For a point on a Cartesian plane, the {x_}-coordinate is the object and the {i("y")}-coordinate is the image.', 'Flashback:')))

body = (p('The curved shape of the graph of a quadratic function is called a <b>parabola</b>. There are only two shapes of graph and the value of ' + i('a') + ' determines the shape of the graph.')
        + p(f'Every sketch of the graph of a quadratic function has the highest or lowest value of the {i("y")}-coordinate based on the shape of the sketch.')
        + bul(s, [f'For {i("a")} < 0, the point with the highest value of the {i("y")}-coordinate is known as the <b>maximum point</b>.',
                  f'For {i("a")} > 0, the point with the lowest value of the {i("y")}-coordinate is known as the <b>minimum point</b>.'])
)
o = ''
for k, (bx, fn, yr, lab, tp, col) in enumerate([((40, 70, 230, 330), quad(1, -4, 1), (-4, 6), f'{i("a")} > 0', (2, -3, 'Minimum point (2, −3)'), GR),
                                                 ((280, 70, 470, 330), quad(-1, 2, 3), (-2, 6), f'{i("a")} < 0', (1, 4, 'Maximum point (1, 4)'), PA)]):
    g = Gr(bx, (-1, 5) if k == 0 else (-2, 4), yr, 1, 1, labels=False, fs=11)
    g.curve(fn, g.x0, g.x1, col, 3.5)
    g.pt(tp[0], tp[1], '', AM)
    o += g.svg() + GF.T((bx[0] + bx[2]) / 2, 30, lab, col, 20) + GF.T((bx[0] + bx[2]) / 2, 370, tp[2], AM, 15)
o += GF.T(135, 410, f'{fx} = {x2()} − 4{x_} + 1', GR, 15) + GF.T(375, 410, f'{fx} = −{x2()} + 2{x_} + 3', PA, 15)
S(s, 'CONCEPT', 'Shape of graph, maximum point and minimum point', body,
  stack(SVc(o, 'Two shapes of graphs of quadratic functions with a minimum point and a maximum point', '0 10 500 410'), note('The maximum point and minimum point are also known as stationary points or turning points.', 'Info:')))

g = Gr((60, 40, 455, 420), (-1, 5), (-4, 6), 1, 1, fs=12)
g.curve(quad(1, -4, 1), -1, 5, PK, 3.5)
g.seg((2, -4), (2, 6), AM, 2.5, '8 6', reveal=True)
g.pt(2, -3, '(2, −3)', AM, 12, 6, reveal=True)
g.pt(0, 1, '', PK).pt(4, 1, '', PK)
g.text(2.15, 5.4, f'{x_} = 2', AM, 17, 'start', reveal=True)
g.text(4.9, 4.4, f'{fx} = {x2()} − 4{x_} + 1', PK, 15, 'end')
S(s, 'CONCEPT', 'Axis of symmetry of the graph of a quadratic function',
  de(s, f'The axis of symmetry of the graph of a quadratic function is a straight line that is parallel to the {i("y")}-axis and divides the graph into two parts of the same size and shape.')
  + p('Every quadratic function has one axis of symmetry, and the axis of symmetry passes through the maximum point or minimum point of the quadratic function.')
  + p(f'For the graph beside, the minimum point is (2, −3). Hence, the equation of the axis of symmetry is {x_} = 2.')
  + note(f'The equation of a straight line that is parallel to the {i("y")}-axis is {x_} = {i("h")}.', 'Flashback:')
  + note(f'The equation of the axis of symmetry of the graph of a quadratic function is {x_} = −{F(i("b"), "2" + i("a"))}.', 'Smart Mind:'),
  SV(g.svg(), 'The graph of f(x) = x² − 4x + 1 with the axis of symmetry x = 2 passes through the minimum point (2, −3)'))

# =====================================================================
# 1.1.3 KESAN PERUBAHAN a, b DAN c (SP 1.1.3)
# =====================================================================
s = '1.1.3'
c = COL[s]
g = Gr((60, 40, 455, 420), (-3, 3), (-6, 6), 1, 1, fs=12)
for a, col, lab, pos in [(0.5, GR, f'½{x2()}', (2.9, 4.4)), (1, TR, x2(), (2.25, 5.5)), (3, PK, f'3{x2()}', (-1.5, 5.6))]:
    g.curve(quad(a, 0, 0), -3, 3, col, 3.2)
    g.curve(quad(-a, 0, 0), -3, 3, col, 3.2, reveal=True)
    g.text(pos[0], pos[1], f'{i("y")} = {lab}', col, 14, 'end' if a == 3 else 'middle')
g.text(0, -5.4, f'{i("y")} = −½{x2()}, −{x2()}, −3{x2()}', MU3, 15, reveal=True)
S(s, 'CONCEPT', 'Effects of changing the value of a',
  p(f'What is the effect of changing the value of {i("a")} on the graph of the quadratic function {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")}?')
  + de(s, f'The value of {i("a")} determines the shape of the graph. For the graph of the quadratic function {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")}, the smaller the value of {i("a")}, the wider the curve of the graph of the quadratic function, and vice versa.')
  + bul(s, [f'{i("a")} > 0: the graph is ∪-shaped and has a minimum point.', f'{i("a")} < 0: the graph is ∩-shaped and has a maximum point.'])
  + note(f'For {i("a")} < 0, compare the values of {i("a")} without the negative sign. For example, the graph of {i("y")} = −{F(1, 2)}{x2()} is wider than the graph of {i("y")} = −3{x2()}.', 'Note:'),
  SV(g.svg(), 'Graphs of y = ½x², x², 3x² and their reflections: the smaller the value of a, the wider the curve'))

o = ''
cases = [(1, 2, f'{i("b")} > 0'), (1, -2, f'{i("b")} < 0'), (1, 0, f'{i("b")} = 0'), (-1, 2, f'{i("b")} > 0'), (-1, -2, f'{i("b")} < 0'), (-1, 0, f'{i("b")} = 0')]
for k, (a, b, lab) in enumerate(cases):
    r, q = divmod(k, 3)
    bx = (25 + q * 160, 60 + r * 235, 155 + q * 160, 190 + r * 235)
    yr = (-2, 4) if a > 0 else (-4, 2)
    o += mini(bx, quad(a, b, 0), (-3, 3), yr, GR if a > 0 else PA, lab, -b / (2 * a))
o += GF.T(250, 28, f'{i("a")} > 0', GR, 18) + GF.T(250, 262, f'{i("a")} < 0', PA, 18)
S(s, 'CONCEPT', 'Effects of changing the value of b',
  de(s, f'The value of {i("b")} determines the position of the axis of symmetry.')
  + p(f'In general, for the graph of the quadratic function {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")},')
  + table(['', f'{i("b")} > 0', f'{i("b")} < 0', f'{i("b")} = 0'],
          [[f'{i("a")} > 0', f'the axis of symmetry is on the left of the {i("y")}-axis', f'the axis of symmetry is on the right of the {i("y")}-axis', f'the axis of symmetry is the {i("y")}-axis'],
           [f'{i("a")} < 0', f'the axis of symmetry is on the right of the {i("y")}-axis', f'the axis of symmetry is on the left of the {i("y")}-axis', f'the axis of symmetry is the {i("y")}-axis']], c, 17, rvrows=(1,)),
  SV(o, 'Position of the axis of symmetry for positive, negative and zero b'))

g = Gr((60, 40, 455, 420), (-3, 3), (-4, 7), 1, 1, fs=12)
for cc, col in [(4, PK), (1, TR), (-2, GR)]:
    g.curve(quad(1, 0, cc), -3, 3, col, 3.2)
    g.pt(0, cc, f'{cc}'.replace('-', '−'), col, 10, -12)
g.text(2.9, 6.3, f'{i("y")} = {x2()} + {i("c")}', MU3, 15, 'end')
S(s, 'CONCEPT', 'Effects of changing the value of c',
  p(f'What is the effect of the value of {i("c")} on the graph of the quadratic function {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")}?')
  + de(s, f'The value of {i("c")} determines the position of the {i("y")}-intercept of the graph of a quadratic function {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")}.')
  + note(f'The {i("y")}-intercept is the point where a graph cuts the {i("y")}-axis.', 'Flashback:'),
  SV(g.svg(), 'Graphs of y = x² + c for c = 4, 1 and −2: the value of c is the y-intercept'))

S(s, 'EXAMPLE 2', 'Calculating the value of c',
  p(f'The quadratic function {fx} = {x2()} − 5{x_} + {i("c")} passes through the point {i("A")}. Calculate the value of {i("c")} for each of the following cases. (a) {i("A")}(0, 6) (b) {i("A")}(−2, 9)')
  + work([('(a)', [f'The point {i("A")}(0, 6) is on the {i("y")}-axis, so the value of {i("c")} = 6.']),
          ('(b)', [f'Substitute the values {x_} = −2 and {fx} = 9 into the quadratic function,', f'9 = (−2)² − 5(−2) + {i("c")}', f'9 = 14 + {i("c")}', f'{i("c")} = −5'])], s, 1, 20)
  + note(f'{i("c")} is the {i("y")}-intercept of the graph of the quadratic function {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")}.', 'Tips:'))
assert 4 + 10 - 5 == 9

g = Gr((60, 40, 455, 420), (-3, 3), (-6, 4), 1, 1, fs=12)
g.curve(quad(2, 0, -5), -3, 3, PK, 3.5)
g.curve(quad(0.7, 0, -5), -3, 3, TR, 3.5, reveal=True)
g.text(1.25, 2.6, f'{fx} = 2{x2()} − 5', PK, 15, 'end')
g.text(2.95, -2.2, f'{i("g")}({x_}) = {i("p")}{x2()} − 5', TR, 15, 'end', reveal=True)
S(s, 'EXAMPLE 3', 'Range of values of a',
  p(f'The diagram beside shows two graphs of the quadratic functions {i("y")} = {fx} and {i("y")} = {i("g")}({x_}) drawn on the same axes. State the range of values of {i("p")}. Give your justification.')
  + pen(s, [f'Since the opening of the graph of {i("g")}({x_}) is wider, {i("p")} < 2.',
            f'For a ∪-shaped graph, {i("p")} > 0.', f'Hence, 0 < {i("p")} < 2.']),
  SV(g.svg(), 'Graphs of f(x) = 2x² − 5 and the wider g(x) = px² − 5'))

# =====================================================================
# 1.1.4 PERSAMAAN KUADRATIK DAN PUNCA (SP 1.1.4, 1.1.5)
# =====================================================================
s = '1.1.4'
c = COL[s]
o = (GF.box(40, 90, 150, 150) + GF.T(115, 70, f'{x_} cm', MU3, 17) + GF.T(22, 165, f'{x_} cm', MU3, 17, 'middle')
     + GF.box(230, 90, 250, 150) + GF.T(355, 70, f'(3{x_} − 2) cm', MU3, 17) + GF.T(495, 165, f'{x_} cm', MU3, 17, 'end')
     + GF.T(115, 165, 'Kad A', TR, 18) + GF.T(355, 165, 'Kad B', PK, 18)
)
assert all(v * v + v * (3 * v - 2) == 4 * v * v - 2 * v for v in range(1, 6)) and 4 * 25 - 10 == 90
S(s, 'EXAMPLE 4', 'Forming a quadratic function based on a situation',
  p(f'A quadratic function is written in the form {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")} whereas a quadratic equation is written in the general form, {i("a")}{x2()} + {i("b")}{x_} + {i("c")} = 0.')
  + p(f'<b>EXAMPLE 4</b> Encik Hafiz plans to make two types of cards to be used in a Mathematics Club activity. The measurements of the cards are as shown in the diagram. (a) Form a quadratic expression for the total area of both cards, {i("L")} cm², in terms of {x_}. (b) Given the total area of both cards is 90 cm², form a quadratic equation in terms of {x_}.')
,
  stack(SVc(o, 'A square card with sides of x cm and a rectangular card of x cm by (3x − 2) cm', '0 50 500 210'),
        work([('(a)', [f'{i("L")} = {x2()} + {x_}(3{x_} − 2)', f'= {x2()} + 3{x2()} − 2{x_}', f'= 4{x2()} − 2{x_}']),
              ('(b)', [f'4{x2()} − 2{x_} = 90', f'4{x2()} − 2{x_} − 90 = 0'])], s, 2, 18)))

g = Gr((60, 40, 455, 420), (-3, 5), (-7, 6), 1, 1, fs=12)
g.curve(quad(1, -2, -3), -3, 5, PK, 3.5)
g.pt(-1, 0, 'root', AM, -8, -18, 'end', reveal=True)
g.pt(3, 0, 'root', AM, 8, -18, reveal=True)
g.text(4.9, 5.3, f'{fx} = {x2()} − 2{x_} − 3', PK, 15, 'end')
S(s, 'DEFINITION', 'Meaning of the roots of a quadratic equation',
  de(s, f'The roots of the quadratic equation {i("a")}{x2()} + {i("b")}{x_} + {i("c")} = 0 are the values of the variable, {x_}, that satisfy the equation.')
  + bul(s, ['There are one or two values of the variable that satisfy a quadratic equation.',
            'The values of the variable that satisfy a quadratic equation are known as the roots of the quadratic equation.',
            f'The roots of a quadratic equation {i("a")}{x2()} + {i("b")}{x_} + {i("c")} = 0 are the points of intersection between the graph of the quadratic function {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")} and the {x_}-axis, and are also known as the {x_}-intercepts.'])
  + note(f'The roots of {x2()} − 2{x_} − 3 = 0 are −1 and 3.', 'Example:'),
  SV(g.svg(), 'The roots of the equation x² − 2x − 3 = 0 are the x-intercepts of the graph, that is −1 and 3'))

o = ''
fa5, fb5 = quad(2, 3, -9), quad(-1, 2, 8)
assert fa5(-3) == 0 and fa5(1.5) == 0 and fb5(-2) == 0 and fb5(4) == 0
ga = Gr((50, 50, 235, 400), (-4, 2), (-12, 12), 1, 4, fs=10)
ga.curve(fa5, -4, 2, PK, 3.2)
ga.pt(-3, 0, '−3', AM, -4, -16, 'end', 16, reveal=True).pt(1.5, 0, '1.5', AM, 4, -16, 'start', 16, reveal=True)
gb = Gr((290, 50, 475, 400), (-3, 5), (-8, 10), 1, 2, fs=10)
gb.curve(fb5, -3, 5, TR, 3.2)
gb.pt(-2, 0, '−2', AM, -4, -16, 'end', 16, reveal=True).pt(4, 0, '4', AM, 6, -16, 'start', 16, reveal=True)
o = ga.svg() + gb.svg() + GF.T(142, 445, '(a)', PK, 16) + GF.T(382, 445, '(b)', TR, 16)
S(s, 'EXAMPLE 5', 'Marking the roots on a graph',
  p('For each graph of the quadratic function beside, mark and state the roots of the given quadratic equation.')
  + bul(s, [f'(a) 2{x2()} + 3{x_} − 9 = 0', f'(b) −{x2()} + 2{x_} + 8 = 0'])
  + pen(s, [f'(a) The graph intersects the {x_}-axis at {x_} = −3 and {x_} = 1.5. The roots are −3 and 1.5.',
            f'(b) The graph intersects the {x_}-axis at {x_} = −2 and {x_} = 4. The roots are −2 and 4.']),
  SV(o, 'Graphs of 2x² + 3x − 9 and −x² + 2x + 8 with the roots marked on the x-axis'))
S_ = OUT[-1]

assert 2 - 9 + 4 == -3 and 2 * 16 - 36 + 4 == 0 and 3 * 4 - 10 + 4 == 6 and Fr(3) * Fr(2, 3) ** 2 - 5 * Fr(2, 3) + 4 == 2
S(s, 'EXAMPLE 6', 'Determining whether a value is a root',
  p(f'Determine whether each of the following values is a root of the given quadratic equation. (a) 2{x2()} − 9{x_} + 4 = 0; {x_} = 1, {x_} = 4 (b) 3{x2()} − 5{x_} + 4 = 2; {x_} = 2, {x_} = {F(2, 3)}')
  + note('The root of a quadratic equation is the value of ' + x_ + ' that satisfies the equation. Compare the value on the left with the value on the right of the equation.', 'Remember:'),
  work([('(a)', [f'When {x_} = 1: Left = 2(1)² − 9(1) + 4 = −3, Right = 0 (not equal)', f'Hence, {x_} = 1 is not a root of the equation 2{x2()} − 9{x_} + 4 = 0.',
                 f'When {x_} = 4: Left = 2(4)² − 9(4) + 4 = 32 − 36 + 4 = 0, Right = 0 (equal)', f'Hence, {x_} = 4 is a root of the equation 2{x2()} − 9{x_} + 4 = 0.']),
        ('(b)', [f'When {x_} = 2: Left = 3(2)² − 5(2) + 4 = 6, Right = 2 (not equal)', f'Hence, {x_} = 2 is not a root of the equation 3{x2()} − 5{x_} + 4 = 2.',
                 f'When {x_} = {F(2, 3)}: Left = 3({F(2, 3)})² − 5({F(2, 3)}) + 4 = {F(4, 3)} − {F(10, 3)} + 4 = 2, Right = 2 (equal)', f'Hence, {x_} = {F(2, 3)} is a root of the equation 3{x2()} − 5{x_} + 4 = 2.'])], s, 1, 17))

class Lk:
    """lakaran graf tanpa grid (paksi, lengkung, titik berlabel) dalam kotak bx."""

    def __init__(self, bx, xr, yr):
        self.g = Gr(bx, xr, yr, 1, 1, gx=1e9, gy=1e9, labels=False, fs=12)
        self.g.out = [o for o in self.g.out if 'stroke-width="1.2"' not in o]


def sketch(fn, xr, yr, roots, yint, col, extra=None, bx=(70, 40, 450, 420)):
    g = Lk(bx, xr, yr).g
    g.curve(fn, xr[0], xr[1], col, 3.5)
    for r in roots:
        g.pt(r, 0, mn(r), AM, 0, 20, 'middle', 17)
    g.pt(0, yint, mn(yint), AM, -10, -2, 'end', 17)
    if extra:
        g.pt(extra[0], extra[1], f'({mn(extra[0])}, {mn(extra[1])})', AM, 10, -14, 'start', 16)
    return g


def two(fa, fb, la, lb):
    """fa, fb = argumen sketch tanpa bx."""
    ga = sketch(*fa, bx=(40, 50, 225, 360)); gb = sketch(*fb, bx=(290, 50, 475, 360))
    return ga.svg() + gb.svg() + GF.T(132, 420, la, TX, 15) + GF.T(382, 420, lb, TX, 15)


sk_demo = sketch(quad(1, -4, 3), (-1, 5), (-2, 6), (1, 3), 3, PK).add(GF.T(345, 120, '∪-shaped', PK, 17)).svg()


# =====================================================================
# 1.1.6 PEMFAKTORAN, LAKARAN GRAF DAN PENYELESAIAN MASALAH (SP 1.1.6 – 1.1.8)
# =====================================================================
s = '1.1.6'
c = COL[s]
for v in (3, 4):
    assert v * v - 7 * v + 12 == 0
assert 2 * 0.25 + 2.5 - 3 == 0 and 2 * 9 - 15 - 3 == 0
assert all(v * (v - 3) == 2 * (4 * v - 15) for v in (5, 6)) and all((v + 2) * (v + 3) == 2 * (v + 12) for v in (3, -6))
S(s, 'EXAMPLE 7', 'Determining roots by factorisation',
  p('The factorisation method is one of the ways to determine the roots of an equation. Every quadratic equation needs to be written in the form ' + f'{i("a")}{x2()} + {i("b")}{x_} + {i("c")} = 0 before factorising.')
  + p(f'<b>EXAMPLE 7</b> Determine the roots of the following quadratic equations by factorisation. (a) {x2()} − 7{x_} + 12 = 0 (b) {x2()} + {F(5, 2)}{x_} = {F(3, 2)} (c) {F(x_, 2)} = {F(f"4{x_} − 15", f"{x_} − 3")} (d) ({i("y")} + 2)({i("y")} + 3) = 2({i("y")} + 12)')
  + note('Quadratic equations can also be solved by completing the square and by using the formula.', 'Info:'),
  work([('(a)', [f'{x2()} − 7{x_} + 12 = 0', f'({x_} − 3)({x_} − 4) = 0', f'{x_} = 3 or {x_} = 4']),
        ('(b)', [f'{x2()} + {F(5, 2)}{x_} = {F(3, 2)}', f'2{x2()} + 5{x_} = 3', f'2{x2()} + 5{x_} − 3 = 0', f'(2{x_} − 1)({x_} + 3) = 0', f'{x_} = {F(1, 2)} or {x_} = −3']),
        ('(c)', [f'{x_}({x_} − 3) = 2(4{x_} − 15)', f'{x2()} − 3{x_} = 8{x_} − 30', f'{x2()} − 11{x_} + 30 = 0', f'({x_} − 5)({x_} − 6) = 0', f'{x_} = 5 or {x_} = 6']),
        ('(d)', [f'{i("y")}² + 5{i("y")} + 6 = 2{i("y")} + 24', f'{i("y")}² + 3{i("y")} − 18 = 0', f'({i("y")} + 6)({i("y")} − 3) = 0', f'{i("y")} = −6 or {i("y")} = 3'])], s, 2, 16))

o = ''
for k, (a, col) in enumerate([(1, GR), (-1, PA)]):
    bx = (40 + k * 240, 70, 220 + k * 240, 300)
    g = Gr(bx, (-2, 4), (-5, 5) if a > 0 else (-5, 5), 1, 1, labels=False, fs=11)
    g.curve(quad(a, -2 * a, -3 * a), -2, 4, col, 3.4)
    g.pt(-1, 0, '', AM).pt(3, 0, '', AM)
    g.text(-1, 0.9 if a > 0 else -0.9, 'root', AM, 13).text(3, 0.9 if a > 0 else -0.9, 'root', AM, 13)
    o += g.svg() + GF.T((bx[0] + bx[2]) / 2, 35, f'{i("a")} > 0' if a > 0 else f'{i("a")} < 0', col, 18)
o += GF.T(250, 370, 'Characteristics of the sketch of a graph:', TX, 17)
S(s, 'CONCEPT', 'Determining roots by the graphical method',
  p('How do you determine the roots of a quadratic equation by the graphical method?')
  + de(s, f'The roots of a quadratic equation {i("a")}{x2()} + {i("b")}{x_} + {i("c")} = 0 can be obtained by the graphical method by reading the values of {x_} at the points of intersection between the graph of the quadratic function {fx} = {i("a")}{x2()} + {i("b")}{x_} + {i("c")} and the {x_}-axis.'),
  SV(o.replace(GF.T(250, 370, 'Characteristics of the sketch of a graph:', TX, 17), ''), 'The roots are the points of intersection of the graph with the x-axis for a > 0 and a < 0'))

S(s, 'CONCEPT', 'Sketching the graph of a quadratic function',
  p('The characteristics of the graph that need to be shown when sketching the graph of a quadratic function are as follows.')
  + steps(s, ['The correct shape of the graph.', f'The {i("y")}-intercept.', f'The {x_}-intercepts or a point that the graph passes through.'])
  + note(f'The constant {i("c")} of a quadratic function is the {i("y")}-intercept of the graph of the quadratic function.', 'Flashback:')
  + p(f'The graph of a quadratic function may intersect the {x_}-axis (Case 1) or not intersect the {x_}-axis (Case 2).'),
  SV(sk_demo, 'Sketch of a graph with its shape, y-intercept and x-intercepts'))




ga = (quad(1, -6, 5), (-1, 6), (-5, 7), (1, 5), 5, PK)
gb = (quad(1, -4, 4), (-1, 5), (-1, 6), (2,), 4, TR)
assert quad(1, -6, 5)(1) == 0 and quad(1, -6, 5)(5) == 0 and quad(1, -4, 4)(2) == 0
S(s, 'EXAMPLE 8', 'Sketching graphs: the graph intersects the x-axis',
  p(f'<b>Case 1</b> The graph of the quadratic function intersects the {x_}-axis. Sketch the graph of each of the following quadratic functions. (a) {fx} = {x2()} − 6{x_} + 5 (b) {fx} = {x2()} − 4{x_} + 4')
  + work([('(a)', [f'The value of {i("a")} = 1 > 0, ∪-shaped', f'The value of {i("c")} = 5, {i("y")}-intercept = 5', f'When {fx} = 0, {x2()} − 6{x_} + 5 = 0', f'({x_} − 1)({x_} − 5) = 0', f'{x_} = 1 or {x_} = 5']),
          ('(b)', [f'The value of {i("a")} = 1 > 0, ∪-shaped', f'The value of {i("c")} = 4, {i("y")}-intercept = 4', f'When {fx} = 0, {x2()} − 4{x_} + 4 = 0', f'({x_} − 2)({x_} − 2) = 0', f'{x_} = 2'])], s, 2, 17),
  SV(GF.rv(two(ga, gb, f'(a) {fx} = {x2()} − 6{x_} + 5', f'(b) {fx} = {x2()} − 4{x_} + 4')), 'Sketches of the graphs of x² − 6x + 5 and x² − 4x + 4'))

gc = (quad(-1, 2, 8), (-3, 5), (-3, 10), (-2, 4), 8, PK)
gd = (quad(-3, 0, 12), (-3, 3), (-3, 14), (-2, 2), 12, TR)
assert quad(-1, 2, 8)(-2) == 0 and quad(-3, 0, 12)(2) == 0
S(s, 'EXAMPLE 8', 'Sketching graphs: the graph intersects the x-axis (continued)',
  p(f'(c) {fx} = −{x2()} + 2{x_} + 8 &nbsp;&nbsp; (d) {fx} = −3{x2()} + 12')
  + work([('(c)', [f'The value of {i("a")} = −1 < 0, ∩-shaped', f'The value of {i("c")} = 8, {i("y")}-intercept = 8', f'When {fx} = 0, −{x2()} + 2{x_} + 8 = 0', f'{x2()} − 2{x_} − 8 = 0', f'({x_} − 4)({x_} + 2) = 0', f'{x_} = −2 or {x_} = 4']),
          ('(d)', [f'The value of {i("a")} = −3 < 0, ∩-shaped', f'The value of {i("b")} = 0, the axis of symmetry is the {i("y")}-axis', f'The value of {i("c")} = 12, {i("y")}-intercept = 12', f'When {fx} = 0, −3{x2()} + 12 = 0', f'{x2()} − 4 = 0', f'({x_} + 2)({x_} − 2) = 0', f'{x_} = −2, {x_} = 2'])], s, 2, 16),
  SV(GF.rv(two(gc, gd, f'(c) {fx} = −{x2()} + 2{x_} + 8', f'(d) {fx} = −3{x2()} + 12')), 'Sketches of the graphs of −x² + 2x + 8 and −3x² + 12'))

ge = (quad(1, 0, 2), (-3, 3), (-1, 8), (), 2, PK, (2, 6))
gf = (quad(-1, 0, -1), (-3, 3), (-4, 2), (), -1, TR, (1, -2))
assert quad(1, 0, 2)(2) == 6 and quad(-1, 0, -1)(1) == -2
S(s, 'EXAMPLE 9', 'Sketching graphs: the graph does not intersect the x-axis',
  p(f'<b>Case 2</b> The graph of the quadratic function does not intersect the {x_}-axis. Sketch the graph of each of the following quadratic functions. (a) {fx} = {x2()} + 2 (b) {fx} = −{x2()} − 1')
  + work([('(a)', [f'The value of {i("a")} = 1 > 0, ∪-shaped', f'The value of {i("b")} = 0, the axis of symmetry is the {i("y")}-axis', f'The value of {i("c")} = 2, the {i("y")}-intercept is 2, so the minimum point is (0, 2)', f'When {x_} = 2, {i("f")}(2) = 2² + 2 = 6']),
          ('(b)', [f'The value of {i("a")} = −1 < 0, ∩-shaped', f'The value of {i("b")} = 0, the axis of symmetry is the {i("y")}-axis', f'The value of {i("c")} = −1, the {i("y")}-intercept is −1, so the maximum point is (0, −1)', f'When {x_} = 1, {i("f")}(1) = −(1)² − 1 = −2'])], s, 2, 16)
  + note(f'If the value of the coefficient {i("b")} = 0 for a quadratic function, then the {i("y")}-axis is the axis of symmetry of the graph of the quadratic function.', 'Flashback:'),
  SV(GF.rv(two(ge, gf, f'(a) {fx} = {x2()} + 2', f'(b) {fx} = −{x2()} − 1')), 'Sketches of the graphs of x² + 2 and −x² − 1'))

assert 6 * 400 + 40 * 20 == 3200 and 3 * 400 + 20 * 20 - 1600 == 0 and 8 * 20 + 4 * 30 == 280 and abs(6 * 2.8 - 16.8) < 1e-9
# kuboid
P0 = [(170, 330), (360, 330), (360, 140), (170, 140)]
dx, dy = 90, -60
cub = ''.join(GF.L(P0[j], P0[(j + 1) % 4], TR, 3) for j in range(4))
cub += ''.join(GF.L((x0 + dx, y0 + dy), (x1 + dx, y1 + dy), TR, 3) for (x0, y0), (x1, y1) in [(P0[1], P0[2]), (P0[2], P0[3])])
cub += GF.L(P0[1], (P0[1][0] + dx, P0[1][1] + dy), TR, 3) + GF.L(P0[2], (P0[2][0] + dx, P0[2][1] + dy), TR, 3) + GF.L(P0[3], (P0[3][0] + dx, P0[3][1] + dy), TR, 3)
cub += GF.L(P0[0], (P0[0][0] + dx, P0[0][1] + dy), TR, 2, '6 6') + GF.L((P0[0][0] + dx, P0[0][1] + dy), (P0[1][0] + dx, P0[1][1] + dy), TR, 2, '6 6') + GF.L((P0[0][0] + dx, P0[0][1] + dy), (P0[3][0] + dx, P0[3][1] + dy), TR, 2, '6 6')
cub += GF.T(265, 355, f"{x_} cm", MU3, 18) + GF.T(435, 315, f"{x_} cm", MU3, 18) + GF.T(158, 235, f'({x_} + 10) cm', MU3, 18, 'end')
S(s, 'EXAMPLE 10', 'Solving problems involving quadratic equations',
  p('Joseph wants to make the frame of a cuboid-shaped box using wooden rods. The price of the wooden rods is RM6 per metre. The base of the cuboid is a square. The height of the cuboid is 10 cm more than the length of the base. The total surface area of the box is 3 200 cm². Joseph\'s budget to build the frame of one box is RM15. Determine whether Joseph has enough budget or not.')
  + work([('Understanding the problem', [f'Length of base = {x_} cm, height of cuboid = ({x_} + 10) cm, total surface area = 3 200 cm², budget = RM15 per box.'])], s, 1, 18),
  stack(SVc(cub, 'A cuboid with a square base of side x cm and a height of (x + 10) cm', '0 70 500 300'),
        work([('Planning a strategy', ['• Determine the expression for the surface area of the cuboid.', '• Form a quadratic equation.', '• Solve the quadratic equation.', '• Determine the measurements of the box and the budget.'])], s, 1, 18)))

S(s, 'EXAMPLE 10', 'Solving the problem (continued)',
  work([('Implementing the strategy', [f'Total surface area = 2({x_})({x_}) + 4({x_})({x_} + 10)', f'= 2{x2()} + 4{x2()} + 40{x_} = 6{x2()} + 40{x_}', f'6{x2()} + 40{x_} = 3 200', f'6{x2()} + 40{x_} − 3 200 = 0',
                                   f'3{x2()} + 20{x_} − 1 600 = 0', f'({x_} − 20)(3{x_} + 80) = 0', f'{x_} = 20 or {x_} = −{F(80, 3)}', f'{x_} = −{F(80, 3)} is not accepted, so {x_} = 20 cm'])], s, 1, 19)
  + note('A length cannot have a negative value.', 'Info:'),
  work([('', ['The measurements of the box are 20 cm × 20 cm × 30 cm', 'Total length of the frame = 8 × 20 cm + 4 × 30 cm', '= 160 cm + 120 cm = 280 cm = 2.8 m', 'Budget = RM6 × 2.8 = RM16.80']),
        ('Making a conclusion', ['Joseph does not have enough budget to build the frame of this box.']),
        ('Check the answer', ['When ' + x_ + ' = 20, luas = 6(20)² + 40(20) = 2 400 + 800 = 3 200'])], s, 1, 19))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'kuadratik', 'slides_en.js')
HEAD = '/* Chapter 1 Form 4 notes (English DLP), following the Form 4 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
