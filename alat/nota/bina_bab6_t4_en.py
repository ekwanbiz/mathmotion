"""Bab 6 T4 Ketaksamaan Linear dalam Dua Pemboleh Ubah: nota ikut buku teks (ayat buku, nombor dan nama ditukar).
Subtopik folder ketaksamaan dikekalkan (6.1, 6.2)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "6.1", "name": "Linear Inequalities in Two Variables", "col": "#38BDF8"}, {"no": "6.2", "name": "Systems of Linear Inequalities in Two Variables", "col": "#F472B6"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr


def i(s):
    return f'<i>{s}</i>'


X, Y = i('x'), i('y')
LE, GE = '≤', '≥'


def clip(poly, a, b, c, op):
    """simpan bahagian poligon yang memuaskan a x + b y (op) c."""
    sg = 1 if op in ('<', '<=') else -1
    f = lambda P: sg * (a * P[0] + b * P[1] - c)
    out = []
    for k in range(len(poly)):
        P, Q = poly[k], poly[(k + 1) % len(poly)]
        fp, fq = f(P), f(Q)
        if fp <= 1e-9:
            out.append(P)
        if (fp < -1e-9 and fq > 1e-9) or (fp > 1e-9 and fq < -1e-9):
            t = fp / (fp - fq)
            out.append((P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])))
    return out


def plane(bx, xr, yr, lines=(), shade=(), pts=(), col=None, xs=1, ys=1, fs=12, txt=(), labels=True, rv=True):
    """lines: (a, b, c, putus, label, (lx, ly)); shade: senarai (a, b, c, op) → rantau sepunya dilorek."""
    g = GF.Gr(bx, xr, yr, xs, ys, fs=fs, labels=labels)
    sc = col or TR
    if shade:
        poly = [(xr[0], yr[0]), (xr[1], yr[0]), (xr[1], yr[1]), (xr[0], yr[1])]
        for h in shade:
            poly = clip(poly, *h)
        if len(poly) > 2:
            d = ' '.join(f'{g.X(x):.1f},{g.Y(y):.1f}' for x, y in poly)
            g.add(f'<polygon points="{d}" fill="{sc}" fill-opacity="0.28" stroke="none"/>', rv)
    for ln in lines:
        a, b, c, dash, lab, lp = (list(ln) + [None, None, None])[:6]
        box = [(xr[0], yr[0]), (xr[1], yr[0]), (xr[1], yr[1]), (xr[0], yr[1])]
        P = []
        for k in range(4):
            (x1, y1), (x2, y2) = box[k], box[(k + 1) % 4]
            f1_, f2_ = a * x1 + b * y1 - c, a * x2 + b * y2 - c
            if abs(f1_ - f2_) > 1e-12 and f1_ * f2_ <= 0:
                t = f1_ / (f1_ - f2_)
                q = (x1 + t * (x2 - x1), y1 + t * (y2 - y1))
                if all(abs(q[0] - r[0]) + abs(q[1] - r[1]) > 1e-6 for r in P):
                    P.append(q)
        if len(P) >= 2:
            g.seg(P[0], P[1], AM, 3.5, '9 7' if dash else None)
        if lab:
            g.text(lp[0], lp[1], lab, AM, 15)
    for p_ in pts:
        x, y, lab = p_[:3]
        kw = p_[3] if len(p_) > 3 else {}
        g.pt(x, y, lab, kw.get('c', TX), kw.get('dx', 10), kw.get('dy', -14), kw.get('anchor', 'start'), 15)
    for x, y, s_, cc in txt:
        g.text(x, y, s_, cc, 15)
    return g.svg()


def SVh(inner, aria, h, y0=0):
    return f'<svg class="sl-svg" viewBox="0 {y0} 500 {h:.0f}" role="img" aria-label="{aria}">{inner}</svg>'


def frs(a, b):
    return f'<tspan>{a}/{b}</tspan>'


# =====================================================================
# 6.1 KETAKSAMAAN LINEAR DALAM DUA PEMBOLEH UBAH
# =====================================================================
s = '6.1'
c = COL[s]
assert 7000 - 3200 == 3800
S(s, 'CONCEPT', 'Representing situations in the form of linear inequalities',
  p('Inequalities are used to describe the relationship between two quantities that are not equal.')
  + work([('Situation 1', [f'The height warning sign at a tunnel is 4.5 m. Let the overall height of a vehicle be {i("h")}, then {i("h")} &lt; 4.5 m.', 'Only one quantity is involved, that is the height in metres.']),
          ('Situation 2', [f'The gross vehicle weight of a lorry (BDM, with load) is 7 000 kg and its kerb weight (BTM, without load) is 3 200 kg.', 'Value of load = BDM − BTM = (7 000 − 3 200) kg = 3 800 kg',
                         f'Let {Y} = BDM and {X} = BTM, then {Y} {LE} {X} + 3 800.'])], s, 1, 18),
  stack(table(['Symbol', 'Meaning'], [['&gt;', 'greater than'], ['&lt;', 'less than'], [GE, 'greater than or equal to'], [LE, 'less than or equal to']], c, 17),
        note(f'Linear equation in two variables: {i("a")}{X} + {i("b")}{Y} = {i("c")}. The highest power of the variables is 1.', 'Reminder:'), p(f'{X} and {Y} are two variables that represent two quantities with the same unit.')))

assert 12 * 2 + 8 * 8 <= 90
S(s, 'EXAMPLE 1', 'Forming linear inequalities',
  p('<b>EXAMPLE 1</b> The price of a reference book is RM12 and the price of an exercise book is RM8. The maximum amount that Faris can spend is RM90. Represent this situation in the form of a linear inequality.')
  + work([('Solution', [f'Let {X} = reference books and {Y} = exercise books.', f'Thus, 12{X} + 8{Y} {LE} 90', f'It can also be written as 12{X} {LE} 90 − 8{Y} or 8{Y} {LE} 90 − 12{X}'])], s, 1, 18)
  + note('The total price of the reference books and exercise books is less than or equal to RM90.', 'Info:'),
  stack(p('<b>EXAMPLE 2</b> The price of a small poster is RM10.50 and a large poster is RM16.50. The school allocation is RM120. Represent the purchase of both types of posters in the form of a linear inequality.'),
        work([('Solution', [f'Let {i("k")} = small posters and {i("b")} = large posters.', f'10.50{i("k")} + 16.50{i("b")} {LE} 120',
                                'Multiply both sides by 2:', f'21{i("k")} + 33{i("b")} {LE} 240'])], s, 1, 18)))

g = plane((60, 40, 450, 400), (-3, 4), (-2, 6), [(-1, 1, 1, False, f'y = x + 1', (2.9, 5.2))], txt=[(-1.4, 3.6, 'Region above', PK), (-1.4, 3.0, 'y &gt; x + 1', PK), (2.6, 0.9, 'Region below', GR), (2.6, 0.3, 'y &lt; x + 1', GR)])
S(s, 'CONCEPT', 'Points in regions and linear inequalities',
  p(f'If a straight line that represents the linear equation {Y} = {i("m")}{X} + {i("c")} is drawn on a Cartesian plane, all the points on the Cartesian plane can be categorised into three groups:')
  + bul(s, [f'Points on the straight line satisfy the equation {Y} = {i("m")}{X} + {i("c")}.', f'Points in the region above the straight line satisfy the inequality {Y} &gt; {i("m")}{X} + {i("c")}.', f'Points in the region below the straight line satisfy the inequality {Y} &lt; {i("m")}{X} + {i("c")}.'])
  + table(['Line', 'Region above / right', 'Region below / left'], [[f'{Y} = {i("h")}', f'{Y} &gt; {i("h")}', f'{Y} &lt; {i("h")}'], [f'{X} = {i("k")}', f'{X} &gt; {i("k")} (right)', f'{X} &lt; {i("k")} (left)']], c, 17),
  SVh(g, 'Region above and region below the line y = x + 1', 440))

P3 = [(1, 3), (4, 0), (3, 4), (2, 5), (0, 1), (2, -1)]
cls = {pt: ('=' if pt[1] == -pt[0] + 4 else '>' if pt[1] > -pt[0] + 4 else '<') for pt in P3}
assert [cls[q] for q in P3] == ['=', '=', '>', '>', '<', '<']
g = plane((60, 40, 450, 400), (-1, 5), (-2, 6), [(1, 1, 4, False, 'y = −x + 4', (3.9, 1.3))], pts=[(x, y, f'({x}, {GF.mn(y)})') for x, y in P3])
S(s, 'EXAMPLE 3', 'Determining the position of points from a graph',
  p(f'Draw the straight line {Y} = −{X} + 4 for −1 {LE} {X} {LE} 5. Plot the points (1, 3), (4, 0), (3, 4), (2, 5), (0, 1) and (2, −1). Determine whether each point satisfies {Y} = −{X} + 4, {Y} &gt; −{X} + 4 or {Y} &lt; −{X} + 4.')
  + work([('Solution', [f'When {X} = −1, {Y} = −(−1) + 4 = 5; when {X} = 5, {Y} = −5 + 4 = −1', f'(1, 3) and (4, 0) satisfy the equation {Y} = −{X} + 4.',
                            f'(3, 4) and (2, 5) satisfy the inequality {Y} &gt; −{X} + 4.', f'(0, 1) and (2, −1) satisfy the inequality {Y} &lt; −{X} + 4.'])], s, 1, 17),
  SVh(g, 'The line y = −x + 4 and six points', 440))

rows = []
for (x, y) in [(2, 4), (1, 1), (-1, 7), (0, 9)]:
    v = -2 * x + 5
    op = '=' if y == v else '&gt;' if y > v else '&lt;'
    rows.append([f'({x}, {y})'.replace('-', '−'), f'−2({x}) + 5 = {v}'.replace('(-', '(−'), f'{y} {op} {v}', f'{Y} {op} −2{X} + 5'])
assert [r[2].split()[1] for r in rows] == ['&gt;', '&lt;', '=', '&gt;']
S(s, 'EXAMPLE 4', 'Determining the position of points without drawing a graph',
  p(f'Given the linear equation {Y} = −2{X} + 5. Without drawing the graph of the straight line, determine whether the given points satisfy {Y} = −2{X} + 5, {Y} &gt; −2{X} + 5 or {Y} &lt; −2{X} + 5.')
  + p('(a) (2, 4) (b) (1, 1) (c) (−1, 7) (d) (0, 9)')
  + note(f'Substitute the value of {X} into −2{X} + 5, then compare the result with the value of {Y}.', 'Tips:'),
  table(['Point', f'−2{X} + 5', 'Compare', 'Point satisfies'], rows, c, 17))

g1 = plane((40, 40, 225, 230), (-3, 3), (-3, 3), [(-1, 1, 0, True)], [(-1, 1, 0, '>')], labels=False) + GF.T(132, 262, 'y &gt; x', TX, 16)
g2 = plane((285, 40, 470, 230), (-3, 3), (-3, 3), [(-1, 1, 0, False)], [(-1, 1, 0, '<=')], labels=False) + GF.T(377, 262, 'y ≤ x', TX, 16)
S(s, 'CONCEPT', 'Dashed lines and solid lines',
  table(['Inequality sign', 'Type of line', 'Meaning'], [['&gt;, &lt;', 'Dashed line', 'The region does not include the points on the straight line.'], [f'{GE}, {LE}', 'Solid line', 'The region includes the points on the straight line.']], c, 17, False)
  + bul(s, [f'{Y} &gt; {i("m")}{X} + {i("c")} or {Y} {GE} {i("m")}{X} + {i("c")}: shade the region above.', f'{Y} &lt; {i("m")}{X} + {i("c")} or {Y} {LE} {i("m")}{X} + {i("c")}: shade the region below.'])
  + note('Change the linear inequality into the form of a linear equation to draw the graph of the straight line.', 'Tips:'),
  SVh(g1 + g2, 'Dashed lines and solid lines', 280, 20))


def trio(specs):
    o = ''
    for k, (lab, ln, sh) in enumerate(specs):
        x0 = 8 + k * 166
        o += plane((x0 + 18, 30, x0 + 150, 180), (-4, 4), (-4, 4), [ln], [sh], xs=2, ys=2, fs=10) + GF.T(x0 + 84, 212, lab, TX, 15)
    return o


ga = trio([('(a) y &gt; ½x + 1', (-0.5, 1, 1, True), (-0.5, 1, 1, '>')), ('(b) y ≤ x − 2', (-1, 1, -2, False), (-1, 1, -2, '<=')), ('(c) y &lt; 2', (0, 1, 2, True), (0, 1, 2, '<'))])
gb = trio([('(d) y ≥ −x − 1', (1, 1, -1, False), (1, 1, -1, '>=')), ('(e) x &gt; −2', (1, 0, -2, True), (1, 0, -2, '>')), ('(f) y &gt; −3', (0, 1, -3, True), (0, 1, -3, '>'))])
S(s, 'EXAMPLE 5', 'Shading the region of a linear inequality',
  p('Shade the region that represents the given inequalities.')
  + work([('Solution', ['(a), (c), (e), (f): the sign &gt; or &lt;, so a dashed line.', '(b), (d): the sign ≥ or ≤, so a solid line.', '(a), (d), (f): shade the region above. (b), (c): shade the region below.', '(e): shade the region to the right of the line x = −2.'])], s, 1, 18),
  SVh(ga + f'<g transform="translate(0,230)">{gb}</g>', 'Six inequality regions', 450, 10))

ca = plane((50, 40, 230, 260), (-3, 3), (-3, 5), [(-2, 1, 2, False, 'y = 2x + 2', (-0.2, 4.4))], [(-2, 1, 2, '<=')], fs=10) + GF.T(140, 295, '(a) y ≤ 2x + 2', TX, 16)
cb = plane((300, 40, 480, 260), (-2, 5), (-5, 3), [(-1, 1, -3, True, 'y = x − 3', (2.6, 1.6))], [(-1, 1, -3, '<')], fs=10) + GF.T(390, 295, '(b) y &lt; x − 3', TX, 16)
S(s, 'EXAMPLE 6', 'Drawing graphs and shading regions',
  p('Draw the graph and shade the region that represents the following inequalities. (a) <i>y</i> ≤ 2<i>x</i> + 2 (b) <i>x</i> − <i>y</i> &gt; 3')
  + work([('(a)', [f'Draw {Y} = 2{X} + 2 with a solid line: ({X} = 0, {Y} = 2), ({X} = −1, {Y} = 0).', 'Shade the region below the straight line.']),
          ('(b)', [f'{X} − {Y} &gt; 3', f'Multiply by −1: −{X} + {Y} &lt; −3, so {Y} &lt; {X} − 3', f'Draw {Y} = {X} − 3 with a dashed line and shade the region below.'])], s, 1, 18)
  + note(f'Change the coefficient of {Y} to a positive value to make it easier to choose the region. The inequality sign changes when multiplied by a negative number.', 'Tips:'),
  SVh(ca + cb, 'Graphs of y ≤ 2x + 2 and y < x − 3', 320, 20))

# =====================================================================
# 6.2 SISTEM KETAKSAMAAN LINEAR
# =====================================================================
s = '6.2'
c = COL[s]
S(s, 'DEFINITION', 'Systems of linear inequalities',
  de(s, 'A combination of two or more linear inequalities is known as a system of linear inequalities.')
  + p('Daily problems such as determining the number of buses and vans with the minimum cost can be solved by constructing several related linear inequalities and determining the region that satisfies all the linear inequalities.'),
  table(['Situation', 'Inequality'], [[f'{Y} is greater than {X}', f'{Y} &gt; {X}'], [f'{Y} is less than {X}', f'{Y} &lt; {X}'], [f'{Y} is not less than {X}', f'{Y} {GE} {X}'], [f'{Y} is not more than {X}', f'{Y} {LE} {X}'],
                                      [f'{Y} is at least {i("k")} times {X}', f'{Y} {GE} {i("k")}{X}'], [f'{Y} is at most {i("k")} times {X}', f'{Y} {LE} {i("k")}{X}'], [f'The sum of {X} and {Y} is greater than {i("k")}', f'{X} + {Y} &gt; {i("k")}'],
                                      [f'The difference between {Y} and {X} is less than {i("k")}', f'{Y} − {X} &lt; {i("k")}'], [f'{Y} exceeds {X} by at least {i("k")}', f'{Y} − {X} {GE} {i("k")}']], c, 16))

S(s, 'EXAMPLE 7', 'Constructing systems of linear inequalities',
  p(f'<b>EXAMPLE 7</b> {Y} Form 4 pupils and {X} Form 5 pupils will join a Leadership Camp. Conditions: (a) the total number of participants is at most 45, (b) the number of Form 5 pupils is not less than the number of Form 4 pupils, (c) at least 12 Form 4 pupils join the camp.')
  + work([('Solution', [f'(a) {X} + {Y} {LE} 45', f'(b) {X} {GE} {Y}', f'(c) {Y} {GE} 12'])], s, 3, 19),
  stack(p(f'<b>EXAMPLE 8</b> A shop orders ink of brand {X} costing RM15 and brand {Y} costing RM20. Conditions: (a) the total amount of ink does not exceed 30 units, (b) the ink of brand {Y} is at least twice that of brand {X}, (c) the total purchase does not exceed RM500.'),
        work([('Solution', [f'(a) {X} + {Y} {LE} 30', f'(b) {Y} {GE} 2{X}', f'(c) 15{X} + 20{Y} {LE} 500, that is 3{X} + 4{Y} {LE} 100'])], s, 1, 18)))

tp = {'A': (5, 4), 'B': (1, 4), 'C': (1, 1), 'D': (6, 1)}
res = {k: (x + y <= 6, y >= 2) for k, (x, y) in tp.items()}
assert [k for k, v in res.items() if all(v)] == ['B']
g = plane((60, 40, 450, 400), (0, 8), (0, 7), [(1, 1, 6, False, 'x + y = 6', (6.6, 0.6)), (0, 1, 2, False, 'y = 2', (7.3, 2.4))], txt=[(6, 5, 'A', TX), (1.6, 3.4, 'B', TX), (1.8, 0.9, 'C', TX), (6.6, 1.2, 'D', TX)])
tk = lambda b: '✓' if b else '✗'
S(s, 'EXAMPLE 9', 'Points in the region of a system of inequalities',
  p(f'<b>EXAMPLE 9</b> Only one region out of regions A, B, C and D satisfies both linear inequalities {X} + {Y} {LE} 6 and {Y} {GE} 2. Determine the region by substituting at least one point from each region into the inequalities.')
  + table(['Region', 'Point', f'{X} + {Y} {LE} 6', f'{Y} {GE} 2'], [[k, f'{tp[k]}'.replace(' ', ' '), f'{sum(tp[k])} {LE} 6 {tk(res[k][0])}', f'{tp[k][1]} {GE} 2 {tk(res[k][1])}'] for k in 'ABCD'], c, 16, rvrows=(1,))
  + note(f'Only the point from region B satisfies both inequalities. Thus region B satisfies {X} + {Y} {LE} 6 and {Y} {GE} 2.', 'Conclusion:'),
  SVh(g, 'Four regions A B C D', 440))

g = plane((60, 30, 450, 400), (-4, 4), (-2, 7), [(-1, 1, 3, False, 'y = x + 3', (2.4, 6.4)), (1, 0, 2, True, 'x = 2', (2.7, -1.3))], [(-1, 1, 3, '<='), (1, 0, 2, '<')], col=PK)
S(s, 'EXAMPLE 10', 'Shading the common region',
  p('The region that satisfies a system of linear inequalities can be determined by the following steps.')
  + steps(s, ['Mark the region involved for each linear inequality with different markings.', 'Identify the common region that is marked with all the markings.', 'Shade the common region completely. Make sure the shading does not go outside the common region.'])
  + p(f'<b>EXAMPLE 10</b> Shade the region that satisfies {Y} {LE} {X} + 3 and {X} &lt; 2.'),
  stack(SVh(g, 'Common region of y ≤ x + 3 and x < 2', 400, 15), work([('Solution', [f'{Y} {LE} {X} + 3: the region below the solid line.', f'{X} &lt; 2: the region to the left of the dashed line {X} = 2.'])], s, 1, 17)))

assert abs(4 / 2 - 2) < 1e-9
g = plane((60, 30, 450, 400), (-1, 7), (-1, 7), [(-1, 2, 0, False, '2y = x', (6.2, 3.6)), (1, 1, 6, True, 'x + y = 6', (5.6, 1.4))], [(-1, 2, 0, '>='), (1, 1, 6, '<'), (-1, 0, 0, '<=')], col=PK)
S(s, 'EXAMPLE 11', 'Drawing and shading the region of a system of inequalities',
  p(f'Draw and shade the region that satisfies the system of linear inequalities 2{Y} {GE} {X}, {X} + {Y} &lt; 6 and {X} {GE} 0.')
  + work([('(a) Change into linear equations', [f'2{Y} = {X}: points (0, 0) and (6, 3), solid line', f'{X} + {Y} = 6: points (0, 6) and (6, 0), dashed line', f'{X} = 0: the {Y}-axis']),
          ('(b) Draw the graphs', ['Draw all three straight lines on the same Cartesian plane.']),
          ('(c) Shade the common region', [f'Above the line 2{Y} = {X}, below the line {X} + {Y} = 6 and to the right of the {Y}-axis.'])], s, 1, 17),
  SVh(g, 'Common region 2y ≥ x, x + y < 6, x ≥ 0', 430))

ga = plane((40, 30, 230, 230), (-1, 7), (-1, 7), [(1, 1, 6, True, 'x + y = 6', (4.6, 3.2))], [(1, 1, 6, '<'), (0, -1, 0, '<='), (-1, 0, 0, '<=')], col=PK, xs=2, ys=2, fs=10) + GF.T(135, 268, '(a)', TX, 17)
gb = plane((290, 30, 480, 230), (-7, 1), (-7, 1), [(1, 1, -5, False, 'x + y = −5', (-5.2, -5)), (0, 1, -1, True, 'y = −1', (-5.4, -1.6))], [(1, 1, -5, '>='), (0, 1, -1, '<'), (1, 0, 0, '<=')], col=PK, xs=2, ys=2, fs=10) + GF.T(385, 268, '(b)', TX, 17)
S(s, 'EXAMPLE 12 – 13', 'Writing inequalities for shaded regions',
  p('State three linear inequalities that define the shaded region in each of the following diagrams.')
  + work([('(a)', [f'The lines involved: {X} + {Y} = 6, the {X}-axis and the {Y}-axis.', f'The region is below the dashed line {X} + {Y} = 6, so {X} + {Y} &lt; 6.', f'Above the {X}-axis, so {Y} {GE} 0. To the right of the {Y}-axis, so {X} {GE} 0.']),
          ('(b)', [f'The lines involved: {X} + {Y} = −5, {Y} = −1 and the {Y}-axis.', f'Above the solid line {X} + {Y} = −5, so {X} + {Y} {GE} −5.', f'Below the dashed line {Y} = −1, so {Y} &lt; −1. To the left of the {Y}-axis, so {X} {LE} 0.'])], s, 1, 17),
  SVh(ga + gb, 'Two shaded regions', 290, 10))

assert 16 + 8 == 24 and 16 / 2 == 8
g = plane((70, 30, 460, 380), (0, 26), (0, 14), [(1, 1, 24, False, 'x + y = 24', (23.3, 4.5)), (-0.5, 1, 0, False, 'y = ½x', (23, 12.8)), (0, 1, 6, True, 'y = 6', (3.5, 6.8))],
          [(1, 1, 24, '<='), (-0.5, 1, 0, '<='), (0, -1, 0, '<=')], pts=[(12, 6, '12', {'dy': 20, 'anchor': 'middle', 'dx': 0}), (18, 6, '18', {'dy': 20, 'anchor': 'middle', 'dx': 0}), (16, 8, '(16, 8)')], col=PK, xs=4, ys=2, fs=11)
S(s, 'EXAMPLE 14', 'Solving problems on systems of inequalities',
  p('Puan Aishah needs to choose at most 24 pupils for a choir competition. The number of female participants is at least twice the number of male participants. (a) Write two linear inequalities other than <i>x</i> ≥ 0 and <i>y</i> ≥ 0. (b) Draw and shade the region. (c) (i) Determine the minimum and maximum number of female participants when there are 6 male participants. (ii) Is the condition met if 9 male pupils want to join?')
  + work([('Solution', [f'(a) Let {X} = female participants, {Y} = male participants. {X} + {Y} {LE} 24, {X} {GE} 2{Y} that is {Y} {LE} ½{X}',
                            '(c)(i) The line y = 6 in the region: minimum 12, maximum 18', '(ii) No, because the value y = 9 is outside the shaded region.'])], s, 1, 16),
  SVh(g, 'Region for choosing choir participants', 420, 10))

assert 18 + 18 == 36
g = plane((70, 30, 460, 380), (0, 40), (0, 40), [(1, 1, 36, False, 'x + y = 36', (33, 8)), (-1, 1, 0, False, 'y = x', (33, 37)), (1, 0, 20, True, 'x = 20', (23.5, 34))],
          [(1, 1, 36, '<='), (1, -1, 0, '<='), (-1, 0, 0, '<=')], pts=[(18, 18, '(18, 18)')], col=PK, xs=4, ys=4, fs=11)
S(s, 'EXAMPLE 15', 'Solving daily problems',
  p('The maximum number of passengers of a train at a theme park is 36. The number of adult passengers must be more than or equal to the number of child passengers. (a) Write two linear inequalities other than <i>x</i> ≥ 0 and <i>y</i> ≥ 0. (b) Draw and shade the region. (c) Determine the maximum number of children. (d) If there are 20 children, can they ride the train at the same time?')
  + work([('Understanding the problem', ['(a) Determine two linear inequalities according to the conditions. (b) Draw and shade the region. (c) Determine the values from the graph.']),
          ('Planning a strategy', [f'Let {X} = child passengers and {Y} = adult passengers. The graph is drawn in the first quadrant; the values are determined from the common region.'])], s, 1, 15),
  SVh(g, 'Region of train passengers', 420, 10))

S(s, 'EXAMPLE 15 (continued)', 'Implementing the strategy and conclusion',
  work([('Implementing the strategy', [f'(a) {X} + {Y} {LE} 36 and {Y} {GE} {X}', '(b) Draw the lines x + y = 36 and y = x; shade the common region.', '(c) The maximum number of children is 18.', '(d) No, because the value x = 20 is outside the shaded region.']),
              ('Conclusion', ['All the points in the common region satisfy the system of linear inequalities constructed based on the conditions of the situation.'])], s, 1, 18),
  SVh(g, 'Region of train passengers', 420, 10))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'ketaksamaan', 'slides_en.js')
HEAD = '/* Nota Bab 6 ikut buku teks Matematik T4 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
