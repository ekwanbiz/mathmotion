"""Bab 5 T2 Bulatan (ENGLISH / DLP): terjemahan nota BM (bina_bab5_t2.py)."""
import math
import os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'helpers.py')).read())
SUBS = [{"no": "5.1", "name": "Properties of Circles", "col": "#FB923C"}, {"no": "5.2", "name": "Symmetrical Properties of Chords", "col": "#38BDF8"},
        {"no": "5.3", "name": "Circumference and Area of a Circle", "col": "#34D399"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()


def fr(a, b):
    return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'


def sq(x):
    return f'√<span style="display:inline-block;border-top:2px solid currentColor;padding:2px 3px 0;line-height:1.15">{x}</span>'


PI = fr('22', '7')
J = '<i>r</i>'


def pen(sub, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(sub, items)


def four(sub, a, b, c, d):
    return steps(sub, [f'<b>Understanding the problem:</b> {a}', f'<b>Planning the strategy:</b> {b}', f'<b>Implementing the strategy:</b> {c}', f'<b>Conclusion:</b> {d}'])


def work(blocks, sub):
    c = COL[sub]
    out = []
    for lb, lines in blocks:
        inner = ''.join(f'<div class="rv">{ln}</div>' for ln in lines)
        out.append(f'<div>{f"<b style=\"color:{c}\">{lb}</b> " if lb else ""}{inner}</div>')
    return ('<div style="width:100%;align-self:flex-start;background:#131C2E;border:1px solid #22304A;border-radius:22px;padding:18px 22px;'
            'display:flex;flex-direction:column;gap:12px;font-size:20px;line-height:1.5">' + ''.join(out) + '</div>')


CX, CY, R = 250, 225, 160


def pt(a, r=R):
    return (CX + r * math.cos(math.radians(a)), CY - r * math.sin(math.radians(a)))


def circ(col=OBJ, fill=True):
    return f'<circle cx="{CX}" cy="{CY}" r="{R}" fill="{col + "18" if fill else "none"}" stroke="{col}" stroke-width="3.5"/>'


def ln(a, b, col=TX, w=3, dash=False):
    d = ' stroke-dasharray="8 6"' if dash else ''
    return f'<line x1="{f(a[0])}" y1="{f(a[1])}" x2="{f(b[0])}" y2="{f(b[1])}" stroke="{col}" stroke-width="{w}"{d}/>'


def dot(p_, col=TX, r=5):
    return f'<circle cx="{f(p_[0])}" cy="{f(p_[1])}" r="{r}" fill="{col}"/>'


def lbl(p_, t, dx=0, dy=0, col=TX, s=19):
    return T(p_[0] + dx, p_[1] + dy + 6, t, col, s, fam=HEAD)


def sector(a1, a2, col, r=R):
    p1, p2 = pt(a1, r), pt(a2, r)
    large = 1 if (a2 - a1) % 360 > 180 else 0
    return f'<path d="M{CX} {CY} L{f(p1[0])} {f(p1[1])} A{r} {r} 0 {large} 0 {f(p2[0])} {f(p2[1])} Z" fill="{col}44" stroke="{col}" stroke-width="3"/>'


def segment(a1, a2, col, r=R):
    p1, p2 = pt(a1, r), pt(a2, r)
    large = 1 if (a2 - a1) % 360 > 180 else 0
    return f'<path d="M{f(p1[0])} {f(p1[1])} A{r} {r} 0 {large} 0 {f(p2[0])} {f(p2[1])} Z" fill="{col}44" stroke="{col}" stroke-width="3"/>'


def arcpath(a1, a2, col, r=R, w=6):
    p1, p2 = pt(a1, r), pt(a2, r)
    large = 1 if (a2 - a1) % 360 > 180 else 0
    return f'<path d="M{f(p1[0])} {f(p1[1])} A{r} {r} 0 {large} 0 {f(p2[0])} {f(p2[1])}" fill="none" stroke="{col}" stroke-width="{w}"/>'


def rmark(p_, ux, uy, vx, vy, s=14):
    a = (p_[0] + ux * s, p_[1] + uy * s); b = (a[0] + vx * s, a[1] + vy * s); c = (p_[0] + vx * s, p_[1] + vy * s)
    return f'<path d="M{f(a[0])} {f(a[1])} L{f(b[0])} {f(b[1])} L{f(c[0])} {f(c[1])}" fill="none" stroke="{TX}" stroke-width="2"/>'


O = (CX, CY)
# =====================================================================
# 5.1 SIFAT BULATAN
# =====================================================================
s = '5.1'
k = [circ(), dot(O), lbl(O, 'O', -16, 6), ln(O, pt(30), IMG, 3.5), lbl(pt(32, R * .55), 'radius', 0, -14, IMG, 16),
     ln(pt(200), pt(20), GR, 3.5), lbl(pt(200, R * .5), 'diameter', 0, 22, GR, 16), lbl(pt(110, R + 28), 'circumference', 0, 0, OBJ, 16)]
S(s, 'DEFINITION', 'The circle and its parts',
  de(s, 'A <b>circle</b> is a curved pathway locus of a point that is equidistant from a fixed point.')
  + bul(s, ['<b>Centre:</b> A fixed point where all points on the circumference are equidistant from it.', '<b>Radius:</b> A straight line from the centre of the circle to any point on the circumference.',
            '<b>Circumference:</b> Perimeter of a circle.', '<b>Diameter:</b> A straight line that touches the circumference through the centre of the circle.']),
  box(''.join(k), 'Circle with the centre, radius, diameter and circumference'))

k = [circ(OBJ, False), sector(20, 80, PU), segment(200, 290, AM), ln(pt(135), pt(170), IMG, 3.5), dot(O), lbl(O, 'O', 14, 18),
     lbl(pt(50, R * .55), 'sector', 0, 0, PU, 15), lbl(pt(245, R * .78), 'segment', -10, 0, AM, 15), lbl(pt(152, R - 30), 'chord', 30, 0, IMG, 15),
     arcpath(100, 125, GR, R, 7), lbl(pt(112, R + 26), 'arc', 0, 0, GR, 15)]
S(s, 'DEFINITION', 'Chords, arcs, sectors and segments',
  bul(s, ['<b>Chord:</b> A straight line that joins any two points on the circumference.', '<b>Arc:</b> Part of the circumference.',
          '<b>Sector:</b> The region enclosed by two radii and an arc.', '<b>Segment:</b> The region enclosed by a chord and an arc.'])
  + note('The diameter is the longest chord of a circle. Sectors and segments can be minor or major.', 'Reminder:'),
  box(''.join(k), 'Circle with a chord, arc, sector and segment'))

k = [circ(OBJ, False), sector(-40, 10, PU), dot(O), lbl(O, 'O', -16, 6), ln(pt(140), pt(220), IMG, 3.5), ln(pt(100), pt(280), GR, 3.5), ln(O, pt(60), AM, 3.5),
     arcpath(150, 200, TX, R, 2)]
for p_, t in [(pt(180, R - 22), 'a'), (pt(95, R * .62), 'b'), (pt(70, R * .45), 'c'), (pt(240, R + 24), 'd'), (pt(-15, R * .6), 'e'), (pt(30, R + 24), 'f')]:
    k.append(lbl(p_, t, 0, 0, TX, 20))
k.append(arcpath(15, 45, OBJ, R, 7))
S(s, 'EXAMPLE 1', 'Identifying the parts of a circle',
  p('In the diagram, O is the centre of the circle. Identify the following parts of the circle.')
  + pen(s, ['<i>a</i>, Chord &nbsp;&nbsp; <i>b</i>, Diameter', '<i>c</i>, Radius &nbsp;&nbsp; <i>d</i>, Circumference', '<i>e</i>, Sector &nbsp;&nbsp; <i>f</i>, Arc']),
  box(''.join(k), 'Circle with parts labelled a to f'))

Qp = pt(150, R * .45)
k = [f'<g class="rv">{circ(OBJ, False)}</g>', dot(O), lbl(O, 'O', 16, -10), dot(Qp, AM), lbl(Qp, 'Q', -14, -12, AM),
     f'<g class="rv">{ln(O, pt(0), IMG, 3)}{lbl(pt(0, R * .5), "4 cm", 0, -14, IMG, 16)}</g>', f'<g class="rv">{ln(pt(150), pt(330), GR, 3.5)}{lbl(pt(330, R * .6), "diameter", 10, 18, GR, 16)}</g>']
S(s, 'CONCEPT', 'Constructing a circle and a diameter',
  p('(a) Construct a circle with centre O when the radius of 4 cm is given. (b) Construct a diameter that passes through point Q in the circle with centre O.')
  + steps(s, ['(a) 1. Mark a point O. 2. Open the compasses to 4 cm on a ruler.', '3. Place the sharp point of the compasses on point O and draw a circle with the radius of 4 cm.',
              '(b) 1. Join points O and Q with a straight line using a ruler.', '2. Extend the line until it touches the circumference. Thus, this line through Q and the centre is the <b>diameter</b>.']),
  box(''.join(k), 'Construction of a circle with radius 4 cm and a diameter through Q'))

Pp, Ap = pt(120), pt(60)
k = [circ(OBJ, False), dot(O), lbl(O, 'O', -16, 6), dot(Pp, AM), lbl(Pp, 'P', -14, -14, AM),
     f'<g class="rv">{dot(Ap, AM)}{lbl(Ap, "A", 14, -14, AM)}</g>', f'<g class="rv">{ln(Pp, Ap, IMG, 3.5)}{lbl(pt(90, R + 18), "4 cm", 0, 0, IMG, 16)}</g>']
S(s, 'CONCEPT', 'Constructing a chord',
  p('(c) Construct a chord with a length of 4 cm from point P on the circle.')
  + steps(s, ['1. Open the compasses on the ruler to a width of 4 cm.', '2. Place the sharp point of the compasses on point P.', '3. Draw the arc that cuts the circumference and label it as A.',
              '4. Join point P to point A that was marked on the circumference.', '5. Thus, the line PA is a <b>chord</b>.']),
  box(''.join(k), 'Construction of a chord PA of length 4 cm'))

k = [f'<g class="rv">{circ(OBJ, False)}{dot(O)}{lbl(O, "O", -16, 6)}{ln(O, pt(270), TX, 3)}{lbl(pt(270), "A", 0, 22)}</g>',
     f'<g class="rv">{dot(pt(320), AM)}{lbl(pt(322, R * .5), "50°", 0, 0, PU, 16)}</g>', f'<g class="rv">{sector(270, 320, PU)}{lbl(pt(320), "B", 16, 10)}</g>']
S(s, 'CONCEPT', 'Constructing a sector of a circle',
  p('(d) Construct a sector of a circle with an angle of 50° at the centre of a circle with a radius of 3 cm.')
  + steps(s, ['1. Draw a circle with centre O and the length of the radius OA is 3 cm.', '2. Using a protractor, mark a point at an angle of 50° from the radius OA.',
              '3. Draw the radius OB by joining the centre O to the point with a straight line. Thus, AOB is a <b>sector of the circle</b>.']),
  box(''.join(k), 'Construction of a sector AOB with an angle of 50 degrees'))

# =====================================================================
# 5.2 SIFAT SIMETRI PERENTAS
# =====================================================================
s = '5.2'
M_, N_ = pt(135), pt(225)
K_ = ((M_[0] + N_[0]) / 2, (M_[1] + N_[1]) / 2)
k = [circ(), ln(pt(180), pt(0), AM, 2.5, True), ln(M_, N_, IMG, 3.5), dot(O), lbl(O, 'O', 16, -12), lbl(M_, 'M', -16, -10), lbl(N_, 'N', -16, 16),
     ln(K_, O, TX, 2), rmark(K_, 1, 0, 0, -1), T(250, 430, 'A radius that is perpendicular to the chord', TX, 15), T(250, 450, 'bisects the chord', TX, 15)]
S(s, 'CONCEPT', 'Properties of a circle',
  bul(s, ['The diameter of a circle is the axis of symmetry of the circle.', 'A radius that is perpendicular to the chord bisects the chord into two equal lengths.',
          'Perpendicular bisectors of two chords meet at the centre of the circle.', 'Equal chords or chords of the same length produce arcs of the same length.',
          'Equal chords are equidistant from the centre of the circle and vice versa.'])
  + note('A diameter is a chord that passes through the centre of the circle.', 'Tips:'), box(''.join(k), 'Radius perpendicular to the chord MN'))

M_, N_ = pt(127), pt(233)
K_ = (M_[0], CY)
k = [circ(), ln(pt(90), pt(270), TX, 2.5), ln(pt(180), pt(0), TX, 2.5), ln(M_, N_, IMG, 3.5), ln(O, N_, GR, 3), dot(O),
     lbl(O, 'O', 16, -12), lbl(pt(90), 'A', 0, -16), lbl(pt(270), 'B', 0, 22), lbl(pt(180), 'P', -18, 0), lbl(pt(0), 'Q', 18, 0), lbl(M_, 'M', -14, -12), lbl(N_, 'N', -14, 18),
     lbl(K_, 'K', -18, -14), rmark(K_, 1, 0, 0, -1)]
S(s, 'EXAMPLE 2', 'Axis of symmetry and Pythagoras theorem',
  p('The diagram on the right shows a circle with centre O and the line MN is a chord. (a) Name the axes of symmetry of this circle. (b) Given OK = 6 cm and NK = 8 cm, calculate the length of ON. (c) Name the angle that is equal to ∠ONK.')
  + pen(s, ['(a) AOB and POQ', f'(b) ON² = 8² + 6², ON = {sq("64 + 36")} = {sq("100")}, ON = 10. Hence, the length of ON is 10 cm.', '(c) ∠OMK']), box(''.join(k), 'Circle with centre O and chord MN'))

M_, N_ = pt(205), pt(335)
S_ = (CX, M_[1]); P_ = pt(270)
k = [circ(), ln(M_, N_, IMG, 3.5), ln(O, P_, TX, 3), ln(O, M_, GR, 2.5, True), dot(O), lbl(O, 'O', 0, -18), lbl(M_, 'M', -18, 6), lbl(N_, 'N', 18, 6), lbl(S_, 'S', -14, -14), lbl(P_, 'P', 0, 22),
     rmark(S_, 1, 0, 0, -1), lbl(((O[0] + M_[0]) / 2, (O[1] + M_[1]) / 2), '13 cm', -30, -8, GR, 15), lbl((CX, (CY + S_[1]) / 2), '5 cm', 30, 0, TX, 15)]
S(s, 'EXAMPLE 3', 'Radius perpendicular to the chord',
  p('The diagram on the right shows a circle with the chord MN that is perpendicular to the radius OP. (a) Is the length MS equal to the length of SN? Explain. (b) If the radius of the circle is 13 cm and OS = 5 cm, calculate the length of the chord MN.')
  + pen(s, ['(a) Yes, MS = SN. The radius OP that is perpendicular to the chord bisects the chord.', f'(b) MS = {sq("13² − 5²")} = {sq("169 − 25")} = {sq("144")}',
            'MS = SN = 12. Hence, MN = 24 cm.']), box(''.join(k), 'Circle with chord MN and radius OP'))

R2, S2, T2, U2 = pt(152), pt(28), pt(208), pt(332)
P2, Q2 = (CX, R2[1]), (CX, T2[1])
k = [circ(), ln(R2, S2, IMG, 3.5), ln(T2, U2, IMG, 3.5), ln(pt(90), pt(270), TX, 2.5), ln(O, R2, GR, 2.5, True), dot(O),
     lbl(O, 'O', 16, 4), lbl(R2, 'R', -16, -8), lbl(S2, 'S', 16, -8), lbl(T2, 'T', -16, 14), lbl(U2, 'U', 16, 14), lbl(P2, 'P', 14, -16), lbl(Q2, 'Q', 14, 22),
     lbl(pt(90), 'M', 0, -16), lbl(pt(270), 'N', 0, 22), rmark(P2, 1, 0, 0, 1), rmark(Q2, 1, 0, 0, -1)]
S(s, 'EXAMPLE 4', 'Equal chords',
  p('The diagram on the right shows two equal chords, RS and TU. POQ is a straight line passing through the centre of the circle O. Given OP = 8 cm and RS = 30 cm. (a) Calculate the length of PR. (b) Are minor arcs RMS and TNU equal in length? Explain. (c) Calculate the radius of the circle.')
  + pen(s, ['(a) A radius that is perpendicular to the chord bisects the chord into two equal lengths. PR = 30 ÷ 2 = 15 cm',
            '(b) Yes, chords that are equal in length produce arcs of the same length.', f'(c) OR = {sq("PR² + OP²")} = {sq("15² + 8²")} = {sq("289")} = 17 cm'], False),
  box(''.join(k), 'Circle with two equal chords RS and TU'))

P3, Q3, R3 = pt(110), pt(20), pt(200)
k = [circ(OBJ, False), ln(P3, Q3, IMG, 3), ln(P3, R3, IMG, 3), lbl(P3, 'P', -10, -16), lbl(Q3, 'Q', 16, -6), lbl(R3, 'R', -16, 10)]
for a_, b_ in [(P3, Q3), (P3, R3)]:
    mx, my = (a_[0] + b_[0]) / 2, (a_[1] + b_[1]) / 2; dx, dy = b_[0] - a_[0], b_[1] - a_[1]; L = (dx * dx + dy * dy) ** .5
    nx, ny = -dy / L, dx / L
    k.append(f'<g class="rv">{ln((mx - nx * 60, my - ny * 60), (mx + nx * 240, my + ny * 240), AM, 2.5, True)}</g>')
k.append(f'<g class="rv">{dot(O, GR, 7)}{lbl(O, "O", 18, 14, GR)}</g>')
S(s, 'CONCEPT', 'Centre and radius of a circle',
  de(s, 'A perpendicular bisector for any chord will always intersect at the centre of the circle.')
  + steps(s, ['Trace a circle on a piece of paper.', 'Construct two chords, PQ and PR from point P.', 'Construct a perpendicular bisector for the chords PQ and PR.',
              'The intersection point of the two perpendicular bisectors is indicated by O. Draw a line from O to the circumference and label it as OT.']),
  box(''.join(k), 'Perpendicular bisectors of two chords meet at the centre O'))

U4, S4 = pt(68), pt(292)
T4 = (U4[0], CY)
P4, R4 = pt(157.4), pt(202.6)
Q4 = (P4[0], CY)
k = [circ(), ln(P4, R4, IMG, 3.5), ln(U4, S4, IMG, 3.5), ln(Q4, T4, AM, 3.5), dot(O), lbl(O, 'O', 0, -16), lbl(P4, 'P', -12, -14), lbl(R4, 'R', -12, 18), lbl(Q4, 'Q', -16, -12),
     lbl(U4, 'U', 12, -14), lbl(S4, 'S', 12, 18), lbl(T4, 'T', 16, -12), T(250, 450, 'Diameter = 26 cm, QT = 17 cm, US = 24 cm', TX, 16)]
S(s, 'EXAMPLE 5', 'Solving problems',
  p('A blacksmith built a round window frame 26 cm in diameter. Three iron rods, PR, US and QT, not equal in length, support the window. Calculate the length of PR.')
  + four(s, 'Radius = 26 ÷ 2 = 13 cm. Calculate PR.', f'OT = {sq("OU² − UT²")}, OQ = QT − OT, PQ = {sq("OP² − OQ²")}, PR = PQ × 2',
         f'OT = {sq("13² − 12²")} = {sq("25")} = 5 cm. OQ = 17 − 5 = 12 cm. PQ = {sq("13² − 12²")} = 5 cm. PR = 5 + 5 = 10 cm', 'Hence, PR is 10 cm.'),
  box(''.join(k), 'Round window frame with iron rods PR, US and QT'))

# =====================================================================
# 5.3 LILITAN DAN LUAS BULATAN
# =====================================================================
s = '5.3'
k = [circ(GR), dot(O), ln(pt(180), pt(0), AM, 3.5), lbl(O, 'd', 0, -18, AM, 22),
     T(250, 430, 'Circumference ÷ Diameter = π', GR, 22)]
S(s, 'CONCEPT', 'Relationship between the circumference and the diameter',
  de(s, '<b>Circumference</b> is the measurement around a circle.')
  + p(f'The value of the ratio of the circumference to the diameter of a circle, that is π, is 3.142 or {PI}. &nbsp; {fr("Circumference", "Diameter")} = π')
  + cards(card('LILITAN', 'circumference = π × diameter = π<i>d</i>', '', GR), card('LILITAN', f'circumference = π × 2 × radius = 2π{J}', '', OBJ))
  + note('Diameter = 2 × Radius. π is read as "pi".', 'Reminder:'), box(''.join(k), 'Circle with diameter d'))

k = []
n = 8
for i in range(n):
    x0 = 70 + i * 45
    up = i % 2 == 0
    tip = (x0 + 22, 120) if not up else (x0 + 22, 300)
    base = [(x0, 300), (x0 + 45, 300)] if not up else [(x0, 120), (x0 + 45, 120)]
    k.append(f'<path d="M{tip[0]} {tip[1]} L{base[0][0]} {base[0][1]} Q{x0 + 22} {base[0][1] + (12 if not up else -12)} {base[1][0]} {base[1][1]} Z" fill="{GR}44" stroke="{GR}" stroke-width="2"/>')
k += [T(250, 345, 'base = ½ × circumference = π' + 'r', TX, 18), T(40, 215, 'r', TX, 20), T(250, 420, 'area of circle = πr²', AM, 24)]
k = [x.replace('π' + 'r', 'π<tspan font-style="italic">r</tspan>').replace('πr²', 'π<tspan font-style="italic">r</tspan>²') for x in k]
S(s, 'CONCEPT', 'Formula for area of a circle',
  p('The more sectors the circle is divided into, the clearer is the rectangular shape. It is found that area of circle = area of rectangle')
  + steps(s, ['= base × height', f'= {fr("1", "2")} × circumference × height', f'= {fr("1", "2")} × 2π{J} × {J} = π{J}²', f'<b>Hence, area of circle = π{J}²</b>']), box(''.join(k), 'Sectors of a circle arranged into a rectangle'))

S(s, 'EXAMPLE 6', 'Determining the circumference of a circle',
  p(f'Calculate the circumference of a circle if (a) diameter, <i>d</i> = 21 cm. (Use π = {PI}) (b) radius, {J} = 12.5 cm. (Use π = 3.142)'),
  work([('(a)', ['Circumference = π<i>d</i>', f'= {PI} × 21', '= 66 cm']), ('(b)', [f'Circumference = 2π{J}', '= 2 × 3.142 × 12.5', '= 78.55 cm'])], s))

S(s, 'EXAMPLE 7', 'Determining the diameter and radius',
  p(f'(a) The circumference of a circle is 132 cm. Calculate the diameter, in cm, of the circle. (Use π = {PI})')
  + p('(b) The circumference of a circle is 40.5 cm. Calculate the radius of the circle, in cm, and round off to two decimal places. (Use π = 3.142)'),
  work([('(a)', ['Circumference = π<i>d</i>', f'132 = {PI} × <i>d</i>', f'<i>d</i> = 132 × {fr("7", "22")}', '<i>d</i> = 42 cm']),
        ('(b)', [f'Circumference = 2π{J}', f'2 × 3.142 × {J} = 40.5', f'{J} = {fr("40.5", "6.284")}', f'{J} = 6.44 cm'])], s))

S(s, 'EXAMPLE 8', 'Determining the area of a circle',
  p(f'Calculate the area of a circle with (a) a diameter of 12 cm. (Use π = {PI}) (b) a radius of 14 cm. (Use π = {PI})')
  + note(f'radius, {J} = {fr("diameter", "2")}, diameter, <i>d</i> = 2{J}', 'Reminder:'),
  work([('(a)', [f'Area = π{J}²', f'= {PI} × ({fr("12", "2")})²', '= 113.14 cm²']), ('(b)', [f'Area = π{J}²', f'= {PI} × 14²', '= 616 cm²'])], s))

S(s, 'EXAMPLE 9', 'Radius and diameter from the area',
  p(f'Given the area of a circle is 154 cm². Calculate the radius and the diameter. (Use π = {PI})'),
  work([('', [f'Area = π{J}²', f'{PI} × {J}² = 154', f'{J}² = 154 × {fr("7", "22")}', f'{J}² = 49', f'{J} = {sq("49")}', f'{J} = 7 cm', 'Diameter = 2 × 7 = 14 cm'])], s))

S(s, 'EXAMPLE 10', 'Area from the circumference',
  p(f'Given the circumference of a circle is 88 cm. Calculate the area of the circle. (Use π = {PI})'),
  work([('', ['Circumference = 88 cm', f'2π{J} = 88', f'2 × {PI} × {J} = 88', f'{J} = 88 × {fr("7", "44")}', f'{J} = 14 cm', f'Area = π{J}² = {PI} × 14²', '= 616 cm²'])], s))

S(s, 'EXAMPLE 11', 'Circumference from the area',
  p(f'Given the area of a circle is 38.5 cm². Calculate the circumference of the circle. (Use π = {PI})'),
  work([('', [f'Area = π{J}²', f'{PI} × {J}² = 38.5', f'{J}² = 38.5 × {fr("7", "22")}', f'{J}² = 12.25', f'{J} = {sq("12.25")} = 3.5 cm', f'Circumference = 2π{J} = 2 × {PI} × 3.5', '= 22 cm'])], s))

k = [circ(GR, False), sector(50, 110, GR), dot(O), lbl(O, 'O', 0, 20), lbl(pt(80, R * .55), 'θ', 0, 0, AM, 22), arcpath(50, 110, AM, R, 7), lbl(pt(112), 'A', -14, -10), lbl(pt(48), 'B', 14, -10)]
S(s, 'CONCEPT', 'Length of arc of a circle',
  de(s, 'The arc of a circle is part of the circumference of the circle. The length of arc is proportional to the angle at the centre of the circle.')
  + cards(card('PANJANG LENGKOK', f'{fr("Length of arc", "Circumference of circle")} = {fr("Angle at centre", "360°")}', '', GR), card('MAKA', f'{fr("Length of arc", f"2π{J}")} = {fr("θ", "360°")}', '', AM))
, box(''.join(k + [T(250, 425, 'The symbol θ is read as theta, a Greek letter', AX, 15), T(250, 447, 'used to represent angle.', AX, 15)]), 'Sector with angle θ and arc AB'))

k = [circ(GR, False), sector(50, 130, GR), dot(O), lbl(O, 'O', 0, 20), lbl(pt(90, R * .45), '80°', 0, 0, AM, 18), arcpath(50, 130, AM, R, 7),
     lbl(pt(132), 'P', -14, -10), lbl(pt(48), 'Q', 14, -10), ln(O, pt(-60), TX, 2.5), lbl(pt(-60, R * .6), '21 cm', 34, 0, TX, 16)]
S(s, 'EXAMPLE 12', 'Length of minor arc',
  p('The diagram on the right shows a circle with a radius of 21 cm and centre O. Calculate the length of the minor arc PQ that subtends 80° at the centre. Give the answer to two decimal places.')
  + pen(s, [f'{fr("Length of arc", f"2π{J}")} = {fr("θ", "360°")}', f'Length of arc = {fr("θ", "360°")} × 2π{J}', f'Length of arc = {fr("80°", "360°")} × 2 × {PI} × 21', '= 29.33 cm'], False),
  box(''.join(k), 'Circle with radius 21 cm and minor arc PQ'))

k = [circ(GR, False), sector(225, 315, OBJ), arcpath(-45, 225, AM, R, 7), dot(O), lbl(O, 'O', 0, -18), lbl(pt(270, R * .45), '90°', 0, 0, TX, 18),
     lbl(pt(225), 'R', -16, 14), lbl(pt(315), 'S', 16, 14)]
S(s, 'EXAMPLE 13', 'Length of major arc',
  p('The diagram on the right shows a circle with a radius of 14 cm and centre O. ∠ROS is 90°. Calculate the length of the major arc RS.')
  + pen(s, ['Angle at the centre = 360° − 90° = 270°', f'{fr("Length of arc", f"2π{J}")} = {fr("θ", "360°")}', f'Length of arc = {fr("270°", "360°")} × 2 × {PI} × 14', '= 66 cm']),
  box(''.join(k), 'Circle with major arc RS'))

S(s, 'EXAMPLE 14', 'Radius from the length of arc',
  p('Given the length of arc of a circle is 22 cm and the angle at the centre of the circle is 60°. Calculate the length, in cm, of the radius of the circle.'),
  work([('', [f'{fr("θ", "360°")} = {fr("Length of arc", f"2π{J}")}', f'2π{J} = Length of arc × {fr("360°", "θ")}', f'2 × {PI} × {J} = 22 × {fr("360°", "60°")}',
               f'{J} = 22 × 6 × {fr("7", "22")} × {fr("1", "2")}', f'{J} = 21 cm'])], s))

k = [circ(GR, False), sector(30, 100, GR), dot(O), lbl(O, 'O', 0, 20), lbl(pt(65, R * .55), 'θ', 0, 0, AM, 22), lbl(pt(102), 'A', -14, -10), lbl(pt(28), 'B', 14, -10)]
S(s, 'CONCEPT', 'Area of a sector of a circle',
  de(s, 'The area of a sector is a region bounded by an arc and two radii. The area of the sector is proportional to the area of the circle.')
  + cards(card('LUAS SEKTOR', f'{fr("Area of sector", "Area of circle")} = {fr("Angle at centre", "360°")}', '', GR), card('MAKA', f'{fr("Area of sector AOB", f"π{J}²")} = {fr("θ", "360°")}', '', AM)),
  box(''.join(k), 'Sector AOB with angle θ'))

k = [circ(GR, False), sector(110, 245, GR), dot(O), lbl(O, 'O', 16, 4), lbl(pt(178, R * .5), '135°', 0, 0, AM, 18), lbl(pt(112), 'M', -14, -10), lbl(pt(245), 'N', -14, 16),
     ln(O, pt(0), TX, 2.5), lbl(pt(0, R * .55), '14 mm', 0, -14, TX, 16)]
S(s, 'EXAMPLE 15', 'Area of minor sector',
  p('The diagram on the right shows a circle with centre O and a radius of 14 mm. Calculate the area of the minor sector MON.')
  + pen(s, [f'{fr("Area of sector", f"π{J}²")} = {fr("θ", "360°")}', f'Area of sector MON = {fr("135°", "360°")} × {PI} × 14²', '= 231 mm²']),
  box(''.join(k), 'Circle with radius 14 mm and minor sector MON'))

S(s, 'EXAMPLE 16', 'Angle from the area of a sector',
  p('Given the area of sector QOP is 77 cm² and the radius is 14 cm. Calculate the value of θ.'),
  work([('', [f'{fr("Area of sector", f"π{J}²")} = {fr("θ", "360°")}', f'{fr("θ", "360°")} = {fr("77", f"{PI} × 14²")}', f'θ = {fr("77", f"{PI} × 14 × 14")} × 360°', 'θ = 45°'])], s))

k = [f'<rect x="60" y="80" width="380" height="270" fill="{GR}22" stroke="{GR}" stroke-width="3"/>']
for (x, y, a1) in [(60, 80, 270), (440, 80, 180), (440, 350, 90), (60, 350, 0)]:
    r_ = 55
    p1 = (x + r_ * math.cos(math.radians(a1)), y - r_ * math.sin(math.radians(a1))); p2 = (x + r_ * math.cos(math.radians(a1 + 90)), y - r_ * math.sin(math.radians(a1 + 90)))
    k.append(f'<path d="M{x} {y} L{f(p1[0])} {f(p1[1])} A{r_} {r_} 0 0 0 {f(p2[0])} {f(p2[1])} Z" fill="{PK}55" stroke="{PK}" stroke-width="2.5"/>')
k += [f'<circle cx="250" cy="215" r="75" fill="{OBJ}44" stroke="{OBJ}" stroke-width="2.5"/>', T(250, 385, '70 m', TX, 18), T(30, 220, '50 m', TX, 18), T(250, 222, 'pond', OBJ, 16)]
Q17 = p(f'A rectangular recreational park has a length of 70 m and a width of 50 m. At every corner of the park, a quadrant with a radius of 7 m will be planted with flowers and a circular fish pond with a diameter of 28 m will be built in the middle of the park. The remaining areas will be planted with carpet grass. Calculate the area planted with carpet grass. (Use π = {PI})')
S(s, 'EXAMPLE 17', 'Solving problems', Q17, box(''.join(k), 'Rectangular park with four quadrants and a pond'))
S(s, 'EXAMPLE 17', 'Solving problems (continued)',
  four(s, 'Radius of quadrant = 7 m. The park is rectangular, length = 70 m, width = 50 m. Diameter of fish pond = 28 m. Calculate the area planted with carpet grass.',
       f'Area of recreational park = length × width. Area of flowers = 4 × {fr("1", "4")} × π{J}². Area of fish pond = π{J}². Carpet grass area = area of park − area of flowers − area of fish pond',
       'See the calculation on the right.', 'Hence, the area planted with carpet grass is 2 730 m².'),
  work([('(i)', ['Area of recreational park = 70 × 50 = 3 500 m²']), ('(ii)', [f'Area of flowers = 4 × {fr("1", "4")} × {PI} × 7²', '= 154 m²']),
        ('(iii)', [f'Area of fish pond = {PI} × 14²', '= 616 m²']), ('', ['3 500 m² − 154 m² − 616 m² = 2 730 m²'])], s))

OUTFILE = os.path.join(HERE, '..', '..', 'circmotion', 'slides_en.js')
HEAD = '/* Nota Bab 5 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
