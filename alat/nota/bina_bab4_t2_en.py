"""Bab 4 T2 Poligon (ENGLISH / DLP): terjemahan nota BM (bina_bab4_t2.py)."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'helpers.py')).read())
SUBS = [{"no": "4.1", "name": "Regular Polygons", "col": "#38BDF8"}, {"no": "4.2", "name": "Interior & Exterior Angles", "col": "#FB923C"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()


def fr(a, b):
    return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'


def pen(sub, items):
    return p('<b>Solution:</b>') + steps(sub, items)


def four(sub, a, b, c, d):
    return steps(sub, [f'<b>Understanding the problem:</b> {a}', f'<b>Planning the strategy:</b> {b}', f'<b>Implementing the strategy:</b> {c}', f'<b>Conclusion:</b> {d}'])


def work(blocks, sub):
    c = COL[sub]
    out = []
    for lb, lines in blocks:
        inner = ''.join(f'<div class="rv">{ln}</div>' for ln in lines)
        out.append(f'<div>{f"<b style=\"color:{c}\">{lb}</b> " if lb else ""}{inner}</div>')
    return ('<div style="width:100%;align-self:flex-start;background:#131C2E;border:1px solid #22304A;border-radius:22px;padding:18px 22px;'
            'display:flex;flex-direction:column;gap:10px;font-size:19px;line-height:1.45">' + ''.join(out) + '</div>')


def ticks(pts, col=TX, n=1):
    """tanda sisi sama pada titik tengah setiap sisi."""
    out = []
    for i in range(len(pts)):
        (x1, y1), (x2, y2) = pts[i], pts[(i + 1) % len(pts)]
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        dx, dy = x2 - x1, y2 - y1; L = (dx * dx + dy * dy) ** .5
        nx, ny = -dy / L * 7, dx / L * 7
        for j in range(n):
            ox, oy = dx / L * (j - (n - 1) / 2) * 5, dy / L * (j - (n - 1) / 2) * 5
            out.append(f'<line x1="{f(mx + ox - nx)}" y1="{f(my + oy - ny)}" x2="{f(mx + ox + nx)}" y2="{f(my + oy + ny)}" stroke="{col}" stroke-width="2.5"/>')
    return ''.join(out)


def lab(x, y, t, col=TX, s=17):
    return T(x, y, t, col, s)


# =====================================================================
# 4.1 POLIGON SEKATA
# =====================================================================
s = '4.1'
k = [T(130, 50, 'Regular polygons', OBJ, 18), T(370, 50, 'Irregular polygon', IMG, 18)]
for pts in [reg(80, 140, 50, 3), reg(190, 140, 50, 4, -45), reg(80, 290, 50, 5), reg(190, 290, 50, 6)]:
    k.append(P(pts, OBJ) + ticks(pts))
k.append(P([(300, 180), (410, 180), (330, 100)], IMG)); k.append(P([(300, 320), (440, 320), (440, 260), (300, 260)], IMG))
k.append(P([(330, 420), (430, 420), (450, 370), (380, 340), (320, 370)], IMG))
S(s, 'DEFINITION', 'Regular polygons',
  de(s, '<b>Regular polygons</b> are polygons for which all sides are equal and all interior angles are of the same size.')
  + bul(s, ['Regular polygons have congruent interior angles.', '<b>Irregular polygons</b> are polygons for which not all sides are equal in length.'])
  + note('A polygon is a closed form on a plane that is bounded by three or more straight lines as the sides.', 'Flashback:'),
  box(''.join(k), 'Examples of regular polygons and irregular polygons'))

k = []
cells = [(90, 120), (250, 120), (410, 120), (90, 320), (250, 320), (410, 320)]
shapes = [[(40, 160), (140, 160), (60, 80)], [(195, 155), (305, 155), (305, 90), (195, 90)], reg(410, 120, 52, 6, 0),
          reg(90, 320, 52, 4, -45), [(205, 360), (295, 360), (295, 310), (250, 270), (205, 310)], reg(410, 320, 52, 5)]
reg_ = [0, 0, 1, 1, 0, 1]
for (cx, cy), pts, r, lb in zip(cells, shapes, reg_, 'abcdef'):
    k.append(T(cx - 70, cy - 75, f'({lb})', AX, 16)); k.append(P(pts, PK) + (ticks(pts) if r else ''))
    k.append(f'<g class="rv">{T(cx, cy + 85, "Regular" if r else "Irregular", GR if r else IMG, 16)}</g>')
S(s, 'EXAMPLE 1', 'Regular or irregular polygon?',
  p('Based on the diagrams, which one is a regular polygon and which is an irregular polygon?')
  + pen(s, ['(a) Irregular polygon &nbsp; (b) Irregular polygon', '(c) Regular polygon &nbsp; (d) Regular polygon', '(e) Irregular polygon &nbsp; (f) Regular polygon']),
  box(''.join(k), 'Six polygons (a) to (f)'))

k = []
pent = reg(130, 190, 95, 5)
k.append(P(pent, OBJ))
for i, (x, y) in enumerate(pent):
    ox, oy = 2 * 130 - x, 2 * 190 - y
    k.append(f'<line x1="{f(x)}" y1="{f(y)}" x2="{f(130 + (ox - 130) * .85)}" y2="{f(190 + (oy - 190) * .85)}" stroke="{AM}" stroke-width="2" stroke-dasharray="7 5"/>')
sq = reg(370, 190, 95, 4, -45)
k.append(P(sq, OBJ))
for (x1, y1, x2, y2) in [(370, 100, 370, 280), (280, 190, 460, 190), (303, 123, 437, 257), (437, 123, 303, 257)]:
    k.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{AM}" stroke-width="2" stroke-dasharray="7 5"/>')
k += [T(130, 330, '5 sides, 5 axes', TX, 17), T(370, 330, '4 sides, 4 axes', TX, 17)]
S(s, 'CONCEPT', 'Determining axis of symmetry',
  de(s, 'The number of axis of symmetry for a regular polygon is equal to the number of sides of the polygon.')
  + bul(s, ['For irregular polygons the number of axis of symmetry should be explored using the folding method.']),
  box(''.join(k), 'Regular pentagon with 5 axes of symmetry and square with 4 axes of symmetry'))

k = [f'<line x1="90" y1="330" x2="410" y2="330" stroke="{OBJ}" stroke-width="4"/>', T(80, 360, 'A', TX, 20, fam=HEAD), T(420, 360, 'B', TX, 20, fam=HEAD), T(250, 360, '6 cm', AX, 16),
     f'<g class="rv"><path d="M 410 330 A 320 320 0 0 0 216 36" fill="none" stroke="{AM}" stroke-width="2.5"/></g>',
     f'<g class="rv"><path d="M 90 330 A 320 320 0 0 1 284 36" fill="none" stroke="{AM}" stroke-width="2.5"/></g>',
     f'<g class="rv"><line x1="90" y1="330" x2="250" y2="53" stroke="{GR}" stroke-width="4"/><line x1="410" y1="330" x2="250" y2="53" stroke="{GR}" stroke-width="4"/>{T(250, 40, "C", TX, 20, fam=HEAD)}</g>']
S(s, 'CONCEPT', 'Constructing an equilateral triangle',
  p('Regular polygon can be constructed by using various methods. Construct an <b>equilateral triangle</b> with the sides 6 cm.')
  + steps(s, ['(a) Construct a line segment AB with length 6 cm.', '(b) Construct a curve with radius 6 cm from point A.',
              '(c) Construct a curve with radius 6 cm from point B so that it intersects the first curve. The intersection point is labelled C.', '(d) Draw lines from A to C and B to C. An equilateral triangle is formed.']),
  box(''.join(k), 'Construction of an equilateral triangle with compasses'))

k = [f'<line x1="110" y1="360" x2="390" y2="360" stroke="{OBJ}" stroke-width="4"/>', T(100, 390, 'A', TX, 20, fam=HEAD), T(400, 390, 'B', TX, 20, fam=HEAD), T(250, 390, '5 cm', AX, 16),
     f'<g class="rv"><line x1="110" y1="380" x2="110" y2="40" stroke="{AX}" stroke-width="2.5"/></g>',
     f'<g class="rv"><path d="M 150 80 A 280 280 0 0 0 70 80" fill="none" stroke="{AM}" stroke-width="2.5"/>{T(90, 70, "D", TX, 20, fam=HEAD)}</g>',
     f'<g class="rv"><path d="M 330 60 A 280 280 0 0 1 430 120" fill="none" stroke="{AM}" stroke-width="2.5"/><path d="M 350 120 A 280 280 0 0 0 420 40" fill="none" stroke="{AM}" stroke-width="2.5"/>{T(410, 70, "C", TX, 20, fam=HEAD)}</g>',
     f'<g class="rv"><path d="M 110 80 L 390 80 L 390 360" fill="none" stroke="{GR}" stroke-width="4"/></g>']
S(s, 'CONCEPT', 'Constructing a square',
  p('Construct a <b>square</b> with sides 5 cm.')
  + steps(s, ['(a) Construct a line segment AB with length 5 cm.', '(b) Construct a perpendicular line with AB through point A.',
              '(c) Construct a curve 5 cm from A so that it intersects the perpendicular line. The intersection point is labelled D.',
              '(d) Construct two curves 5 cm from B and D so that both the curves intersect. The intersection point is labelled C.']),
  box(''.join(k), 'Construction of a square with compasses'))

hexa = reg(250, 220, 150, 6, 180)
k = [f'<circle cx="250" cy="220" r="150" fill="none" stroke="{OBJ}" stroke-width="3"/>', f'<circle cx="250" cy="220" r="4" fill="{TX}"/>']
for i, ((x, y), lb) in enumerate(zip(hexa, 'ABCDEF')):
    dx, dy = (x - 250) * .16, (y - 220) * .16
    item = f'<circle cx="{f(x)}" cy="{f(y)}" r="5" fill="{AM}"/>' + T(x + dx, y + dy + 7, lb, TX, 20, fam=HEAD)
    k.append(item if i == 0 else f'<g class="rv">{item}</g>')
k.append(f'<g class="rv">{P(hexa, GR)}</g>')
k.append(T(250, 410, 'Tips: Regular polygons can also be constructed by dividing', AM, 14)); k.append(T(250, 430, 'the angles at the centre of a circle equally according to the number of sides.', AM, 14))
S(s, 'CONCEPT', 'Constructing a regular hexagon',
  p('Construct a regular <b>hexagon</b> with sides 3 cm.')
  + steps(s, ['(a) Construct a circle with the radius of 3 cm. Mark one point on the circumference and label it A.', '(b) Construct a curve 3 cm from A and label it B.',
              '(c) Construct a curve 3 cm from B and label it C, and repeat the step until F.', '(d) Draw lines AB, BC, CD, DE, EF and FA to form a regular hexagon.']),
  box(''.join(k), 'Construction of a regular hexagon in a circle'))

# =====================================================================
# 4.2 SUDUT PEDALAMAN DAN SUDUT PELUARAN
# =====================================================================
s = '4.2'
A_, B_, C_ = (110, 330), (390, 330), (230, 110)
k = [P([A_, B_, C_], OBJ),
     f'<line x1="390" y1="330" x2="470" y2="330" stroke="{IMG}" stroke-width="3" stroke-dasharray="8 6"/>',
     f'<line x1="230" y1="110" x2="270" y2="37" stroke="{IMG}" stroke-width="3" stroke-dasharray="8 6"/>',
     f'<line x1="110" y1="330" x2="30" y2="330" stroke="{IMG}" stroke-width="3" stroke-dasharray="8 6"/>',
     T(150, 318, 'b', OBJ, 20), T(352, 318, 'c', OBJ, 20), T(232, 150, 'a', OBJ, 20),
     T(70, 318, 'y', IMG, 20), T(430, 318, 'z', IMG, 20), T(270, 95, 'x', IMG, 20)]
S(s, 'DEFINITION', 'Interior angles and exterior angles',
  de(s, '<b>Interior angle</b> is an angle that is shaped by two adjacent sides of a polygon.')
  + de(s, '<b>Exterior angle</b> is an angle that is formed when one side of the polygon is extended. It is the supplementary angle to the interior angle.')
  + bul(s, ['Angles <i>a</i>, <i>b</i> and <i>c</i> are interior angles. Angles <i>x</i>, <i>y</i> and <i>z</i> are exterior angles.', 'Exterior angle + Interior angle = 180°']),
  box(''.join(k), 'Triangle with interior angles a, b, c and exterior angles x, y, z'))

th = 'padding: 9px 12px; text-align: left; font-size: 18px; border-bottom: 2px solid #22304A; color: #94A3B8'
td = 'padding: 8px 12px; font-size: 18px; font-weight: 600; border-bottom: 1px solid #22304A'
rows = [('Triangle', 3, 1, '1 × 180° = 180°'), ('Quadrilateral', 4, 2, '2 × 180° = 360°'), ('Pentagon', 5, 3, '3 × 180° = 540°'), ('Hexagon', 6, 4, '4 × 180° = 720°')]
tab = (f'<div class="sl-table"><table style="width: 100%; border-collapse: collapse; background: #131C2E"><thead><tr><th style="{th}">Polygon</th><th style="{th}">Number of sides (<i>n</i>)</th><th style="{th}">Number of triangles</th><th style="{th}">Total sum of interior angles</th></tr></thead><tbody>'
       + ''.join(f'<tr><td style="{td}">{a}</td><td style="{td}">{b}</td><td style="{td}">{c}</td><td class="rv" style="{td}; color: #34D399">{d}</td></tr>' for a, b, c, d in rows) + '</tbody></table></div>')
S(s, 'CONCEPT', 'Total sum of interior angles',
  p('There is a relationship between the number of sides of a polygon with the sum of the interior angles.') + tab
  + de(s, 'Total sum of interior angles of a polygon = (<i>n</i> – 2) × 180°.'), '')

S(s, 'EXAMPLE 2', 'Number of triangles in a polygon',
  p('State the number of triangles formed for each of the following polygons. (a) 15-sided polygon (b) 20-sided polygon')
  + pen(s, ['(a) Number of triangles = 15 – 2 = 13', '(b) Number of triangles = 20 – 2 = 18'])
  + note('A 15-sided polygon is named a pentadecagon and a 20-sided polygon is named an icosagon.', 'Do you know?'),
  box(''.join([P(reg(250, 220, 170, 15), OBJ)] + [f'<line x1="{f(reg(250, 220, 170, 15)[0][0])}" y1="{f(reg(250, 220, 170, 15)[0][1])}" x2="{f(x)}" y2="{f(y)}" stroke="{AM}" stroke-width="1.5"/>' for x, y in reg(250, 220, 170, 15)[2:-1]]),
      '15-sided polygon divided into triangles from one vertex'))

k = [T(30, 40, '(a)', AX, 17), T(270, 40, '(b)', AX, 17)]
pa = [(40, 330), (200, 330), (230, 200), (140, 100), (30, 190)]
k.append(P(pa, OBJ)); k += [lab(62, 315, '90°'), lab(180, 315, '70°'), lab(205, 210, '125°'), lab(140, 135, '105°'), lab(55, 200, 'x', AM, 20)]
pb = [(280, 330), (460, 330), (430, 130), (300, 170)]
k.append(P(pb, IMG)); k += [lab(302, 315, '90°'), lab(437, 315, '65°'), lab(418, 160, '120°'), lab(312, 195, 'x', AM, 20)]
k.append(T(250, 410, 'Diagram not drawn to scale', AX, 15))
S(s, 'EXAMPLE 3', 'Finding interior angles',
  p('Calculate the value of <i>x</i> for the following polygons.')
  + pen(s, ['(a) Total sum of interior angles = (<i>n</i> – 2) × 180° = (5 – 2) × 180° = 540°', 'Hence, <i>x</i> + 105° + 125° + 70° + 90° = 540°, <i>x</i> + 390° = 540°, <i>x</i> = 150°',
            '(b) Total sum of interior angles = (4 – 2) × 180° = 360°', 'Hence, <i>x</i> + 120° + 65° + 90° = 360°, <i>x</i> + 275° = 360°, <i>x</i> = 85°']),
  box(''.join(k), 'Pentagon and quadrilateral with interior angles'))

k = []
hexa = reg(250, 215, 140, 6)
k.append(P(hexa, OBJ))
for i in range(6):
    (x1, y1), (x2, y2) = hexa[i], hexa[(i + 1) % 6]
    k.append(f'<line x1="{f(x2)}" y1="{f(y2)}" x2="{f(x2 + (x2 - x1) * .45)}" y2="{f(y2 + (y2 - y1) * .45)}" stroke="{IMG}" stroke-width="3" stroke-dasharray="8 6"/>')
k.append(T(250, 225, '60° × 6 = 360°', IMG, 20))
S(s, 'CONCEPT', 'Total sum of exterior angles',
  de(s, 'The total sum of exterior angles of a polygon is 360°.')
  + note('A conjecture is a proposition or theorem that appears to be true. The result of a conjecture is not formally proven.', 'Tips:'),
  box(''.join(k), 'Hexagon with exterior angles'))

k = [T(20, 40, '(a)', AX, 16), P([(40, 300), (220, 300), (120, 150)], OBJ), f'<line x1="220" y1="300" x2="262" y2="300" stroke="{IMG}" stroke-width="3" stroke-dasharray="7 5"/>',
     f'<line x1="120" y1="150" x2="146" y2="111" stroke="{IMG}" stroke-width="3" stroke-dasharray="7 5"/>', f'<line x1="40" y1="300" x2="5" y2="300" stroke="{IMG}" stroke-width="3" stroke-dasharray="7 5"/>',
     lab(240, 288, '150°', IMG, 15), lab(22, 288, '125°', IMG, 15), lab(150, 135, 'x', AM, 18), T(270, 40, '(b)', AX, 16)]
pg = reg(375, 150, 85, 5)
A5, B5, C5, D5, E5 = pg
def meet(p1, p2, p3, p4):
    (x1, y1), (x2, y2), (x3, y3), (x4, y4) = p1, p2, p3, p4
    d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
    t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d
    return (x1 + t * (x2 - x1), y1 + t * (y2 - y1))
F5 = meet(B5, C5, E5, D5)
k += [P(pg, AM), f'<line x1="{f(C5[0])}" y1="{f(C5[1])}" x2="{f(F5[0])}" y2="{f(F5[1])}" stroke="{AM}" stroke-width="3"/>', f'<line x1="{f(D5[0])}" y1="{f(D5[1])}" x2="{f(F5[0])}" y2="{f(F5[1])}" stroke="{AM}" stroke-width="3"/>']
for (x, y), lb in zip(pg + [F5], 'ABCDEF'):
    k.append(T(375 + (x - 375) * 1.18, 150 + (y - 150) * 1.18 + 6 if lb != 'F' else y + 26, lb, TX, 17, fam=HEAD))
k += [lab(F5[0], F5[1] - 18, 'x', GR, 16), T(250, 440, 'Diagram not drawn to scale', AX, 14)]
S(s, 'EXAMPLE 4', 'Finding exterior angles',
  p('(a) Calculate the value of <i>x</i> for the diagram on the right. (b) ABCDE is a regular pentagon. BCF and EDF are straight lines. Calculate the value of <i>x</i> at point F.')
  + pen(s, ['(a) Total sum of exterior angles = 360°. <i>x</i> + 150° + 125° = 360°, <i>x</i> + 275° = 360°, <i>x</i> = 85°', f'(b) ∠FCD = {fr("360°", "5")} = 72°, <i>x</i> = 180° − 72° − 72° = 36°'])
  + note(f'Exterior angle of a regular polygon = {fr("360°", "<i>n</i>")}', 'Tips:'),
  box(''.join(k), 'Triangle with two exterior angles'))

S(s, 'CONCEPT', 'Interior angles, exterior angles and number of sides',
  cards(card('JUMLAH SUDUT PEDALAMAN', '(<i>n</i> − 2) × 180°', 'Number of triangles × 180°', OBJ),
          card('SUDUT PEDALAMAN', f'{fr("total sum of interior angles", "number of sides")} or 180° − exterior angle', '', IMG),
          card('SUDUT PELUARAN', f'{fr("360°", "number of sides")} or 180° − interior angle', '', GR)), '')

S(s, 'EXAMPLE 5', 'Interior angle of a regular polygon',
  p('Calculate the value of the interior angle for a regular octagon.'),
  work([('', ['Number of sides of a regular octagon, <i>n</i> = 8', 'Total sum of interior angles = (<i>n</i> − 2) × 180°', '= (8 − 2) × 180°', '= 6 × 180°', '= 1 080°',
               f'Hence, interior angle = {fr("Total sum of interior angles", "Number of sides")}', f'= {fr("1 080°", "8")}', '= 135°'])], s))

hp = reg(250, 230, 150, 7)
k = [P(hp, OBJ)]
labs = ['35° + b', 'b', '55°', '40°', '20°', '50°', '40°']
for i in range(7):
    (x1, y1), (x2, y2) = hp[i], hp[(i + 1) % 7]
    ex, ey = x2 + (x2 - x1) * .38, y2 + (y2 - y1) * .38
    k.append(f'<line x1="{f(x2)}" y1="{f(y2)}" x2="{f(ex)}" y2="{f(ey)}" stroke="{IMG}" stroke-width="2.5" stroke-dasharray="7 5"/>')
    vx, vy = (x2 - 250) * 1.22 + 250, (y2 - 230) * 1.22 + 230
    k.append(T(vx, vy + 6, labs[(i + 1) % 7].replace('b', '𝑏'), AM, 16))
k.append(T(250, 455, 'Diagram not drawn to scale', AX, 14))
S(s, 'EXAMPLE 6', 'Exterior angles with expressions',
  p('Calculate the value of <i>b</i> for the diagram on the right.')
  + pen(s, ['360° = (35° + <i>b</i> + <i>b</i> + 55° + 40° + 20° + 50° + 40°)', '360° = 240° + 2<i>b</i>', '2<i>b</i> = 360° − 240° = 120°', '<i>b</i> = 60°']),
  box(''.join(k), 'Heptagon with seven exterior angles'))

S(s, 'EXAMPLE 7', 'Exterior angle of a regular polygon',
  p('Calculate the value of the exterior angle of a regular decagon.'),
  work([('', ['Number of sides of a regular decagon, <i>n</i> = 10', 'Total sum of exterior angles = 360°', f'Hence, exterior angle = {fr("360°", "10")}', '= 36°'])], s))

S(s, 'EXAMPLE 8', 'Number of sides of a regular polygon',
  p('Calculate the number of sides of the following regular polygons when given the value of the interior angle. (a) 120° (b) 160°'),
  work([('(a)', ['Exterior angle = 180° − 120° = 60°', f'Number of sides, <i>n</i> = {fr("360°", "exterior angle")} = {fr("360°", "60°")}', '<i>n</i> = 6']),
        ('(b)', ['Exterior angle = 180° − 160° = 20°', f'Number of sides, <i>n</i> = {fr("360°", "20°")}', '<i>n</i> = 18'])], s))

hx = reg(250, 220, 160, 6)
Q, R_, S_, T_, U, P_ = hx[0], hx[1], hx[2], hx[3], hx[4], hx[5]
k = [P(hx, OBJ), f'<line x1="{f(U[0])}" y1="{f(U[1])}" x2="{f(Q[0])}" y2="{f(Q[1])}" stroke="{AM}" stroke-width="2.5"/>',
     f'<line x1="{f(R_[0])}" y1="{f(R_[1])}" x2="{f(T_[0])}" y2="{f(T_[1])}" stroke="{AM}" stroke-width="2.5"/>']
for (x, y), lb in zip(hx, 'QRSTUP'):
    k.append(T(250 + (x - 250) * 1.14, 220 + (y - 220) * 1.14 + 7, lb, TX, 20, fam=HEAD))
k += [T(P_[0] + 26, P_[1] + 8, 'y', IMG, 20), T(Q[0] - 40, Q[1] + 42, 'x', GR, 20), T(R_[0] - 12, R_[1] + 52, 'z', GR, 20)]
S(s, 'EXAMPLE 9', 'Solving problems',
  p('The diagram is a regular hexagon from the design of a football. (a) Calculate angle <i>y</i>. (b) Calculate the difference between <i>y</i> and (<i>x</i> + <i>z</i>).')
  + four(s, 'Calculate <i>y</i> using (<i>n</i> − 2) × 180° ÷ <i>n</i>.',
         f'(a) <i>y</i> = {fr("(6 − 2) × 180°", "6")} = 120° (b) <i>x</i> = <i>z</i> = {fr("180° − 120°", "2")} = 30°',
         '(b) <i>y</i> − (<i>x</i> + <i>z</i>) = 120° − (30° + 30°) = 60°', '(a) <i>y</i> = 120° (b) 60°'),
  box(''.join(k), 'Regular hexagon PQRSTU with diagonals UQ and RT'))

OUTFILE = os.path.join(HERE, '..', '..', 'poligon', 'slides_en.js')
HEAD = '/* Nota Bab 4 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
