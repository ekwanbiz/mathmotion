"""Bab 11 T2 Isometric Transformations (ENGLISH / DLP): terjemahan nota BM (bina_bab11_t2.py)."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'helpers.py')).read())
for _s, _n in zip(SUBS, ['Transformations', 'Translation', 'Reflection', 'Rotation', 'Translation, Reflection and Rotation as an Isometry', 'Rotational Symmetry']): _s['name'] = _n


def pen(items):
    """Penyelesaian gaya buku: senarai baris yang muncul satu demi satu."""
    return p('<b>Solution:</b>') + steps(CUR[0], items)


CUR = ['11.1']


def four(sub, a, b, c, d):
    return steps(sub, [f'<b>Understanding the problem:</b> {a}', f'<b>Planning the strategy:</b> {b}', f'<b>Implementing the strategy:</b> {c}', f'<b>Conclusion:</b> {d}'])


def panels(n, labels, marks=None):
    """kotak panel (a)(b)(c) dalam 500x470."""
    out = []
    w = 460 / n
    for i in range(n):
        x = 20 + i * w
        out.append(f'<rect x="{f(x + 4)}" y="60" width="{f(w - 8)}" height="330" rx="16" fill="none" stroke="{GRID}" stroke-width="2"/>')
        out.append(T(x + 22, 88, f'({labels[i]})', AX, 18))
        if marks:
            ok = marks[i]
            out.append(f'<g class="rv">{T(x + w / 2, 425, "Yes" if ok else "No", GR if ok else "#F87171", 20)}</g>')
    return out


# =====================================================================
# 11.1 TRANSFORMASI
# =====================================================================
s = CUR[0] = '11.1'
g = Plane(0, 8, 0, 7, aria='Quadrilateral ABCD is moved 4 units to the right and 3 units up to become A′B′C′D′')
O_ = [(1, 1), (3, 1), (3, 3), (1, 4)]; I_ = [(x + 4, y + 3) for x, y in O_]
g.poly(O_, OBJ, labels=['A', 'B', 'C', 'D']); g.poly(I_, IMG, dash=True, labels=['A′', 'B′', 'C′', 'D′'])
g.line((2.1, 2.3), (5.7, 5.0), TX, 3, dash=True, arrow=True)
S(s, 'DEFINITION', 'Transformation',
  de(s, '<b>Transformation</b> is the process of changing the position, orientation or size of the image of an object through translation, reflection and rotation.')
  + bul(s, ['Before the transformation, the original shape is called the <b>object</b>. After the transformation, the shape is called the <b>image</b>.',
            'Transformation is a mapping of a point on a plane. When an object moves in a transformation, every point of the object follows the same pattern of movement.',
            'The diagram on the side shows the movement of object ABCD to image A′B′C′D′ with a movement of four units to the right and three units up.']), g.svg())

pan = []
boxes = [(20, 30), (260, 30), (20, 250), (260, 250)]
for (bx, by), lb in zip(boxes, 'abcd'):
    pan.append(f'<rect x="{bx}" y="{by}" width="220" height="190" rx="16" fill="none" stroke="{GRID}" stroke-width="2"/>')
    pan.append(T(bx + 18, by + 28, f'({lb})', AX, 18))
pan.append(P([(50, 190), (110, 190), (50, 110)], OBJ)); pan.append(P([(140, 160), (200, 160), (140, 80)], IMG, True))
pan.append(P([(300, 200), (300, 100), (350, 125), (300, 150)], OBJ)); pan.append(P([(420, 200), (420, 100), (370, 125), (420, 150)], IMG, True))
pan.append(P([(50, 400), (100, 400), (100, 350), (50, 350)], OBJ)); pan.append(P([(130, 400), (225, 400), (225, 370), (130, 370)], IMG, True))
pan.append(P([(290, 410), (350, 410), (290, 340)], OBJ)); pan.append(P([(380, 410), (450, 410), (440, 340), (390, 350)], IMG, True))
S(s, 'EXAMPLE 1', 'Identifying transformations',
  p('Which of the following shows a transformation and why?')
  + pen(['(a) A transformation because it does not change the shape.', '(b) A transformation because only the position changes and the shape does not change.',
         '(c) Not a transformation because the shape changes.', '(d) Not a transformation because the shape changes.']),
  box(''.join(pan), 'Four pairs of objects and images (a) to (d)'))

k = []
k.append(P([(40, 330), (170, 330), (40, 170)], OBJ)); k.append(T(90, 370, 'A', OBJ, 20, fam=HEAD))
k.append(P([(230, 200), (390, 200), (230, 330)], IMG, True)); k.append(T(290, 370, 'B', IMG, 20, fam=HEAD))
k.append(P([(330, 120), (395, 120), (330, 40)], PK, True)); k.append(T(420, 90, 'C', PK, 20, fam=HEAD))
S(s, 'DEFINITION', 'Congruence',
  de(s, '<b>Congruent</b> means having the same shape and the same size.')
  + bul(s, ['Two objects are congruent if both have the same shape and size, regardless of the orientation of the movement.',
            '<b>Orientation</b> is the direction of something. For example, clockwise, anticlockwise, left and right.',
            'All 10 sen coins are congruent, while 20 sen and 10 sen coins are similar but not congruent.']),
  box(''.join(k), 'Triangles A and B are congruent, triangle C is smaller'))

g = Plane(0, 10, 0, 7, label=False, aria='Quadrilateral ABCD is the object and PQRS is the image')
g.poly([(1, 1), (4, 1), (4, 3), (2, 5)], OBJ, labels=['A', 'B', 'C', 'D'])
g.poly([(9, 1), (6, 1), (6, 3), (8, 5)], IMG, dash=True, labels=['P', 'Q', 'R', 'S'])
S(s, 'EXAMPLE 2', 'Images of points, lines and angles',
  p('The diagram on the side shows ABCD is the object, while PQRS is the image. State the image of (a) point C (b) line AB (c) ∠BCD')
  + pen(['(a) The image of point C is R because it has the same shape but a different position.', '(b) The image of line AB is PQ because the image has the same length.',
         '(c) The image of ∠BCD is ∠QRS because ∠BCD has the same size as ∠QRS.']), g.svg())

k = panels(2, 'ab')
k.append(P([(50, 300), (120, 300), (50, 200)], OBJ)); k.append(P([(140, 300), (230, 300), (140, 170)], IMG, True))
k.append(P([(270, 300), (340, 300), (270, 200)], OBJ)); k.append(P([(370, 200), (440, 200), (440, 300)], IMG, True))
k.append(f'<g class="rv">{T(135, 425, "Not congruent", "#F87171", 18)}{T(365, 425, "Congruent", GR, 18)}</g>')
S(s, 'EXAMPLE 3', 'Congruent pairs',
  p('Which of the two pairs of diagrams below is congruent? State why.')
  + pen(['(a) Not congruent because the size is not the same.', '(b) Congruent as they are of the same size, although the position and orientation are not the same.']),
  box(''.join(k), 'Two pairs of triangles (a) and (b)'))

# =====================================================================
# 11.2 TRANSLASI
# =====================================================================
s = CUR[0] = '11.2'
g = Plane(0, 9, 0, 7, aria='A triangle is moved 5 units to the right and 2 units up')
O_ = [(1, 1), (3, 1), (1, 4)]; I_ = [(x + 5, y + 2) for x, y in O_]
g.poly(O_, OBJ); g.poly(I_, IMG, dash=True)
for a, b in zip(O_, I_):
    g.line(a, b, TX, 2.5, dash=True, arrow=True)
S(s, 'DEFINITION', 'Translation',
  de(s, '<b>Translation</b> is the transfer of all points on a plane in the same direction and through the same distance.')
  + bul(s, ['Under a translation, the object and the image have the same shape, size and orientation.']), g.svg())

k = panels(2, 'ab')
k.append(P([(50, 300), (110, 300), (110, 260), (80, 260), (80, 200), (50, 200)], OBJ))
k.append(P([(140, 220), (200, 220), (200, 180), (170, 180), (170, 120), (140, 120)], IMG, True))
k.append(P([(270, 300), (330, 300), (330, 260), (300, 260), (300, 200), (270, 200)], OBJ))
k.append(P([(440, 160), (380, 160), (380, 200), (410, 200), (410, 260), (440, 260)], IMG, True))
k.append(f'<g class="rv">{T(135, 425, "Translation", GR, 18)}{T(365, 425, "Not a translation", "#F87171", 18)}</g>')
S(s, 'EXAMPLE 4', 'Identifying translations',
  p('Identify the diagram that shows a translation. Justify.')
  + pen(['(a) A translation because the shape, size and orientation are the same.', '(b) Not a translation because the orientation is not the same.']),
  box(''.join(k), 'Two pairs of L shapes (a) and (b)'))

g = Plane(0, 7, 0, 6, aria='Point P moves 3 units to the right and 2 units down to P′')
g.pt(1, 5, 'P', OBJ, -26, -8); g.line((1, 5), (4, 5), OBJ, 4, arrow=True); g.line((4, 5), (4, 3), IMG, 4, arrow=True); g.pt(4, 3, 'P′', IMG, 12, 24)
g.text(2.5, 5.45, '+3', OBJ, 18); g.text(4.5, 4, '−2', IMG, 18)
S(s, 'CONCEPT', 'Translation vector',
  de(s, 'A <b>translation vector</b> is a movement that has direction and magnitude. This vector is also represented by an arrow.')
  + bul(s, [f'The form of a translation vector is {vec("<i>a</i>", "<i>b</i>", "#38BDF8")}. The translation for the diagram on the side is {vec("3", "−2")}.',
            '<i>a</i> represents the movement parallel to the <i>x</i>-axis. <i>a</i> is positive if the object moves to the right and negative if the object moves to the left.',
            '<i>b</i> represents the movement parallel to the <i>y</i>-axis. <i>b</i> is positive if the object moves up and negative if the object moves down.']), g.svg())

g = Plane(-3, 6, -2, 4, aria='Point P and its positions after two translations')
g.pt(1, 1, 'P', OBJ, -24, -8)
g.line((1, 1), (-2, 1), IMG, 3, dash=True, arrow=True, rv=True); g.line((-2, 1), (-2, -1), IMG, 3, dash=True, arrow=True, rv=True)
g.pt(-2, -1, '(a)', IMG, -34, 24, rv=True)
g.line((1, 1), (5, 1), PU, 3, dash=True, arrow=True, rv=True); g.line((5, 1), (5, 2), PU, 3, dash=True, arrow=True, rv=True)
g.pt(5, 2, '(b)', PU, 8, -10, rv=True)
S(s, 'EXAMPLE 5', 'Determining the position of a point',
  p('Determine the position of point P in the given diagram for each description of translation and draw the translation vector.')
  + bul(s, ['(a) Point P moves 3 units to the left and 2 units down.', '(b) Point P moves 4 units to the right and 1 unit up.'])
  + pen([f'(a) P′(−2, −1), translation vector {vec("−3", "−2")}', f'(b) P′(5, 2), translation vector {vec("4", "1")}']), g.svg())

g = Plane(-4, 4, -4, 3, aria='Q(−2, 1) is mapped to Q′(2, −2)')
g.pt(-2, 1, 'Q', OBJ, -26, -8); g.pt(2, -2, 'Q′', IMG, 12, 22)
g.line((-2, 1), (2, 1), OBJ, 3.5, dash=True, arrow=True, rv=True); g.line((2, 1), (2, -2), IMG, 3.5, dash=True, arrow=True, rv=True)
S(s, 'EXAMPLE 6', 'Determining a translation from a diagram',
  p('Determine the translation for the following diagram.')
  + note('A translation movement always starts with left or right, then up or down.', 'Tips:')
  + pen(['Point Q moves 4 units to the right and 3 units down.', f'Thus, the translation for the diagram is {vec("4", "−3")}.']), g.svg())

g = Plane(-3, 5, -1, 6, aria='T(4, 2) is translated to T′(−2, 5)')
g.pt(4, 2, 'T', OBJ, 10, 22); g.line((4, 2), (-2, 2), OBJ, 3.5, dash=True, arrow=True, rv=True); g.line((-2, 2), (-2, 5), IMG, 3.5, dash=True, arrow=True, rv=True)
g.pt(-2, 5, 'T′', IMG, 12, -8, rv=True)
S(s, 'EXAMPLE 7', 'Determining the coordinates of an image',
  note(f'To determine the image under a translation {vec("<i>a</i>", "<i>b</i>", "#38BDF8")}, the coordinates of object P(<i>x</i>, <i>y</i>) will be mapped to P′(<i>x</i> + <i>a</i>, <i>y</i> + <i>b</i>).', 'Formula:')
  + p(f'Determine the coordinates of the image of point T (4, 2) under the translation {vec("−6", "3", "#38BDF8")}.')
  + pen(['Method 1: Draw a Cartesian plane (see the diagram).', 'Method 2: Calculate. T (4, 2) → T′ (4 + (−6), 2 + 3) = (−2, 5)', 'Thus, the image of point T (4, 2) is (−2, 5).']), g.svg())

g = Plane(-6, 2, -1, 6, aria='Finding object A when image A′(−1, 3) is given')
g.pt(-1, 3, 'A′', IMG, 10, 24)
g.line((-1, 3), (-5, 3), AX, 3, dash=True, arrow=True, rv=True); g.line((-5, 3), (-5, 5), AX, 3, dash=True, arrow=True, rv=True)
g.pt(-5, 5, 'A', OBJ, -24, -8, rv=True)
S(s, 'EXAMPLE 8', 'Determining the coordinates of an object',
  note(f'To determine the object under a translation {vec("<i>a</i>", "<i>b</i>", "#38BDF8")}, the coordinates of R′(<i>x</i>′, <i>y</i>′) will be mapped to R(<i>x</i>′ − <i>a</i>, <i>y</i>′ − <i>b</i>).', 'Formula:')
  + p(f'Determine the coordinates of object point A if the coordinates of its image, A′ under the translation {vec("4", "−2", "#38BDF8")} are as follows. (a) (−1, 3) (b) (6, 0)')
  + pen(['(a) Coordinates of A = [−1 − 4, 3 − (−2)] = (−5, 5)', '(b) Coordinates of A = [6 − 4, 0 − (−2)] = (2, 2)']), g.svg())

g = Plane(0, 6, 0, 8, aria='P(1, 7) and P′(4, 3)')
g.pt(1, 7, 'P', OBJ, -24, -6); g.pt(4, 3, 'P′', IMG, 12, 22)
g.line((1, 7), (4, 7), AX, 3, dash=True, arrow=True, rv=True); g.line((4, 7), (4, 3), AX, 3, dash=True, arrow=True, rv=True)
nw = lambda t: f'<span style="white-space:nowrap">{t}</span>'
S(s, 'EXAMPLE 9', 'Vector from coordinates',
  note(f'Given the object (<i>x</i>, <i>y</i>) and the image (<i>x</i>′, <i>y</i>′). The translation vector is {vec(nw("<i>x</i>′ − <i>x</i>"), nw("<i>y</i>′ − <i>y</i>"), "#38BDF8")}.', 'Tips:')
  + p('Given P′ (4, 3) is the image of P (1, 7). Determine the translation.')
  + pen([f'Translation vector = {vec(nw("<i>x</i>′ − <i>x</i>"), nw("<i>y</i>′ − <i>y</i>"))} = {vec(nw("4 − 1"), nw("3 − 7"))} = {vec("3", "−4")}']), g.svg())

k = []
X0, Y0, C = 50, 25, 50
for r in range(8):
    for c in range(8):
        k.append(f'<rect x="{X0 + c * C}" y="{Y0 + r * C}" width="{C}" height="{C}" fill="{"#E6EDF7" if (r + c) % 2 == 0 else "#1E2A40"}"/>')
for (c, r), lb, col in [((1, 1), 'A', OBJ), ((4, 3), 'B', PU), ((2, 6), 'C', IMG)]:
    cx, cy = X0 + c * C + C / 2, Y0 + r * C + C / 2
    k.append(f'<circle cx="{cx}" cy="{cy}" r="19" fill="{AM}" stroke="#0B1220" stroke-width="3"/>' + T(cx, cy + 7, lb, '#0B1220', 20, fam=HEAD))
S(s, 'EXAMPLE 10', 'Problem solving',
  p('Agnes moves her checker piece from A to B and then to C. State each movement as a translation vector: (a) A to B. (b) B to C.')
  + four(s, 'Translation movements to the left or right, up or down.', '(a) 3 units to the right, 2 units down. (b) 2 units to the left, 3 units down.',
         f'(a) {vec("3", "−2")} (b) {vec("−2", "−3")}',
         f'(a) Thus, the translation vector from A to B is {vec("3", "−2")}. (b) Thus, the translation vector from B to C is {vec("−2", "−3")}.'),
  box(''.join(k), 'Checkerboard with checker pieces A, B and C'))

# =====================================================================
# 11.3 PANTULAN
# =====================================================================
s = CUR[0] = '11.3'
g = Plane(0, 8, 0, 6, label=False, aria='A flag reflected in a vertical line')
g.line((4, 0), (4, 6), AM, 3.5, dash=True); g.text(4, 5.7, 'axis of reflection', AM, 15)
g.poly([(3, 1), (3, 4), (1, 3.4), (3, 2.8)], OBJ); g.poly([(5, 1), (5, 4), (7, 3.4), (5, 2.8)], IMG, dash=True)
S(s, 'DEFINITION', 'Reflection',
  de(s, '<b>Reflection</b> is a transformation that occurs when all points on a plane are flipped on the same plane in a line. The line is called the <b>axis of reflection</b>.')
  + bul(s, ['A line of symmetry is a line that divides a shape into two congruent parts.',
            'This line is the perpendicular bisector of the lines that connect the object and the image.', 'The line of symmetry is the axis of reflection for the image and the object.']), g.svg())

g = Plane(0, 6, 0, 6, label=False, aria='Point A and image A′ are the same distance from the axis; point B on the axis does not change')
g.line((3, 0), (3, 6), AM, 3.5, dash=True)
g.pt(1, 3, 'A', OBJ, -24, -8); g.pt(5, 3, 'A′', IMG, 12, -8); g.line((1, 3), (5, 3), AX, 2, dash=True)
g.text(2, 2.55, '2 units', OBJ, 15); g.text(4, 2.55, '2 units', IMG, 15)
g.pt(3, 5, 'B = B′', GR, 12, -8)
S(s, 'PROPERTIES', 'Properties of reflection',
  p('Under a reflection,')
  + bul(s, ['the object and the image are on the opposite sides of the axis of reflection.', 'the object and its image have the same perpendicular distance from the axis of reflection.',
            'the shape and size of the image are the same as the object, but the orientation is reversed.', 'the image of a point on the axis of reflection is the point itself.']), g.svg())

k = panels(3, 'abc', [1, 0, 1])
k.append(f'<line x1="98" y1="110" x2="98" y2="360" stroke="{AM}" stroke-width="3" stroke-dasharray="8 6"/>')
k.append(P([(85, 300), (85, 180), (45, 200), (85, 225)], OBJ)); k.append(P([(111, 300), (111, 180), (151, 200), (111, 225)], IMG, True))
k.append(P([(195, 300), (195, 200), (235, 220), (195, 240)], OBJ)); k.append(P([(250, 260), (250, 160), (290, 180), (250, 200)], IMG, True))
k.append(f'<line x1="335" y1="235" x2="475" y2="235" stroke="{AM}" stroke-width="3" stroke-dasharray="8 6"/>')
k.append(P([(355, 220), (455, 220), (355, 150)], OBJ)); k.append(P([(355, 250), (455, 250), (355, 320)], IMG, True))
S(s, 'EXAMPLE 11', 'Orientation of a reflection',
  p('Which of the following patterns show the orientation of a reflection?')
  + note('The properties of the image of a reflection are the same shape and the same size as the object, and the image has a different orientation, inverted sides and forms mirror images with one another.')
  + pen(['(a) Yes', '(b) No', '(c) Yes']), box(''.join(k), 'Three patterns (a), (b) and (c)'))

g = Plane(-4, 4, -3, 3, aria='Point (3, 2) reflected in the x-axis and the y-axis')
g.pt(3, 2, '(3, 2)', OBJ, -20, -12); g.pt(3, -2, '(3, −2)', IMG, -24, 26); g.pt(-3, 2, '(−3, 2)', PU, -28, -12)
S(s, 'CONCEPT', 'Reflection in the x-axis and the y-axis',
  cards(card('PAKSI-X', '(<i>x</i>, <i>y</i>) → (<i>x</i>, −<i>y</i>)', 'The reflection of point (<i>x</i>, <i>y</i>) in the <i>x</i>-axis is the point (<i>x</i>, −<i>y</i>).', IMG),
        card('PAKSI-Y', '(<i>x</i>, <i>y</i>) → (−<i>x</i>, <i>y</i>)', 'The reflection of point (<i>x</i>, <i>y</i>) in the <i>y</i>-axis is the point (−<i>x</i>, <i>y</i>).', PU)), g.svg())

th = 'padding: 12px 14px; text-align: left; font-size: 20px; border-bottom: 2px solid #22304A; color: #94A3B8'
td = 'padding: 12px 14px; font-size: 20px; font-weight: 600; border-bottom: 1px solid #22304A'
rows = [('(2, 5)', 'Reflection in the <i>x</i>-axis', '(2, −5)'), ('(−4, −1)', 'Reflection in the <i>x</i>-axis', '(−4, 1)'),
        ('(2, 5)', 'Reflection in the <i>y</i>-axis', '(−2, 5)'), ('(−4, −1)', 'Reflection in the <i>y</i>-axis', '(4, −1)')]
tab = (f'<div class="sl-table"><table style="width: 100%; border-collapse: collapse; background: #131C2E"><thead><tr><th style="{th}">Object</th><th style="{th}">Transformation</th><th style="{th}">Image</th></tr></thead><tbody>'
       + ''.join(f'<tr><td style="{td}">{a}</td><td style="{td}">{b}</td><td class="rv" style="{td}; color: {GR}">{c}</td></tr>' for a, b, c in rows) + '</tbody></table></div>')
g = Plane(-5, 5, -5, 5, aria='Points (2, 5) and (−4, −1) and their images')
g.pt(2, 5, '(2, 5)', OBJ, 10, 4); g.pt(-4, -1, '(−4, −1)', OBJ, -30, 24)
g.pt(2, -5, '', IMG, rv=True); g.pt(-4, 1, '', IMG, rv=True); g.pt(-2, 5, '', PU, rv=True); g.pt(4, -1, '', PU, rv=True)
S(s, 'EXAMPLE 12', 'Completing a reflection table',
  p('Complete the table below.') + tab, g.svg())

g = Plane(-4, 4, -1, 4, aria='Triangle M and its image M′ under a reflection in the y-axis')
g.poly([(1, 1), (3, 1), (1, 3)], OBJ); g.text(1.65, 1.6, 'M', OBJ, 18)
g.poly([(-1, 1), (-3, 1), (-1, 3)], IMG, dash=True); g.text(-1.65, 1.6, 'M′', IMG, 18)
S(s, 'EXAMPLE 13', 'Describing a reflection',
  p('In the following diagram, triangle M′ is the image of triangle M under a reflection. Describe the reflection.')
  + pen(['Object M is reflected in the <i>y</i>-axis.']), g.svg())

g = Plane(-3, 7, 0, 5, aria='Triangle ABC reflected in the line LM')
g.line((2, 0), (2, 5), AM, 3.5, dash=True); g.text(2.4, 4.8, 'L', AM, 18); g.text(2.4, 0.3, 'M', AM, 18)
g.poly([(-2, 1), (0, 1), (-2, 4)], OBJ, labels=['A', 'B', 'C'])
for y in (1, 4):
    g.line((-2, y), (6, y), AX, 2, dash=True, rv=True)
g.poly([(6, 1), (4, 1), (6, 4)], IMG, dash=True, labels=['A′', 'B′', 'C′'], rv=True)
S(s, 'EXAMPLE 14', 'Drawing the image of a reflection',
  p('Draw the image of triangle ABC under a reflection in the line LM.')
  + pen(['Step 1: Select any vertex and construct a perpendicular line from the vertex to the line LM and extend it beyond the axis of reflection.',
         'Step 2: Draw parallel lines to all other vertices.',
         'Step 3: Determine the distance of each vertex from the axis of reflection and mark the same distance from the axis on the same line. Do the same for all vertices.']), g.svg())

g = Plane(-4, 6, -1, 7, aria='M and its image M′; finding the image of P under the same axis')
g.poly([(2, 0), (4, 0), (2, 1)], OBJ); g.text(2.6, 0.6, 'M', OBJ, 16)
g.poly([(2, 6), (4, 6), (2, 5)], IMG, dash=True); g.text(2.65, 5.4, 'M′', IMG, 16)
g.line((-4, 3), (6, 3), AM, 3.5, dash=True, rv=True); g.text(5, 3.4, 'y = 3', AM, 15, rv=True)
g.pt(-2, 0, 'P', OBJ, 10, -8); g.pt(-2, 6, 'P′', IMG, 10, -8, rv=True)
S(s, 'EXAMPLE 15', 'Problem solving',
  p('In the diagram on the side, M′ is the image of M under a reflection. Determine the coordinates of P′ under the same axis of reflection.')
  + four(s, 'Determine the axis of reflection.',
         'Determine the pairs of vertices of the image and the object. Draw a perpendicular line for both pairs of vertices. Construct or determine the bisector of the perpendicular lines.',
         'The axis of reflection is at <i>y</i> = 3.', 'With the axis of reflection <i>y</i> = 3, the coordinates of P′ are (−2, 6).'), g.svg())

# =====================================================================
# 11.4 PUTARAN
# =====================================================================
s = CUR[0] = '11.4'
g = Plane(0, 8, 0, 7, label=False, aria='A triangle rotated 90 degrees anticlockwise at point M')
Mx, My = 4, 3
O_ = [(5, 3), (7, 3), (5, 4)]; I_ = [(Mx - (y - My), My + (x - Mx)) for x, y in O_]
g.poly(O_, OBJ); g.poly(I_, IMG, dash=True); g.pt(Mx, My, 'M', AM, -26, 22)
g.line((Mx, My), (7, 3), AX, 2, dash=True); g.line((Mx, My), (4, 6), AX, 2, dash=True)
g.raw(arc(g.X(Mx), g.Y(My), 62, 8, 82, TX, True, 3)); g.text(5.6, 4.9, '90°', TX, 16)
S(s, 'DEFINITION', 'Rotation',
  p('Can you identify the movements of rotating objects around you such as the hands of a clock, a ceiling fan and the movement of tyres? All these movements have a centre of rotation.')
  + de(s, '<b>Centre of rotation</b>: a fixed point at which every point on the plane rotates through a certain angle and direction.')
  + bul(s, ['<b>Clockwise</b>: the direction of movement or rotation like the movement of the hands of a clock.', '<b>Anticlockwise</b>: the direction of movement opposite to the hands of a clock, from right to left.']), g.svg())

g = Plane(0, 7, 0, 6, label=False, aria='The distance from A to centre O is equal to the distance from A′ to centre O')
g.pt(3, 2, 'O', AM, -26, 22); g.pt(6, 2, 'A', OBJ, 10, 22); g.pt(3, 5, 'A′', IMG, 12, -6)
g.line((3, 2), (6, 2), OBJ, 3); g.line((3, 2), (3, 5), IMG, 3, dash=True)
g.text(4.5, 1.55, '3 units', OBJ, 15); g.text(2.25, 3.5, '3 units', IMG, 15)
S(s, 'PROPERTIES', 'Properties of rotation',
  p('Properties of the image of a rotation:')
  + bul(s, ['The resulting image has the same shape, size and orientation as the object.', 'The centre of rotation is a stationary point.',
            'The distance of all points of the image to the centre of rotation is the same as the distance of the object to the centre of rotation.'])
  + note('The orientation of the image of a rotation changes with the angle of rotation, for example the image becomes upside down after a 180° rotation. However, the image of a rotation is not a mirror image like in a reflection.', 'Note:'), g.svg())

g = Plane(-1, 6, -3, 4, aria='A triangle rotated 90 degrees clockwise at point T')
Tx, Ty = 2, 1
O_ = [(3, 1), (5, 1), (3, 2)]; I_ = [(Tx + (y - Ty), Ty - (x - Tx)) for x, y in O_]
g.poly(O_, OBJ, labels=['A', 'B', 'C']); g.poly(I_, IMG, dash=True, labels=['A′', 'B′', 'C′']); g.pt(Tx, Ty, 'T', AM, -24, -8)
S(s, 'EXAMPLE 16', 'Describing a rotation',
  de(s, 'When we describe a rotation, we need to state the centre, angle and direction of rotation that maps the object to the image.')
  + p('Describe the rotation for the diagram on the side.')
  + pen(['Clockwise rotation of 90° at point T.'])
  + note('The image produced by a 180° clockwise rotation is the same as a 180° anticlockwise rotation.'), g.svg())

g = Plane(-1, 7, 0, 6, aria='Triangle PQR rotated 90 degrees anticlockwise at M')
Mx, My = 2, 1
O_ = [(4, 1), (6, 1), (4, 3)]; I_ = [(Mx - (y - My), My + (x - Mx)) for x, y in O_]
g.poly(O_, OBJ, labels=['P', 'Q', 'R']); g.pt(Mx, My, 'M', AM, -26, 24)
g.line((Mx, My), (4, 1), AX, 2, dash=True, rv=True); g.line((Mx, My), (2, 3), AX, 2, dash=True, rv=True)
g.poly(I_, IMG, dash=True, labels=['P′', 'Q′', 'R′'], rv=True)
S(s, 'EXAMPLE 17', 'Determining the image of a rotation',
  p('Determine the image of △PQR when rotated 90° anticlockwise at point M.')
  + pen(['Step 1: Draw the line from point M to point P.', 'Step 2: Determine the angle of 90° anticlockwise.',
         'Step 3: Redraw the triangle PQR on tracing paper.', 'Step 4: Press the tip of a pencil at point M, turn the tracing paper 90° anticlockwise.']), g.svg())

g = Plane(0, 6, 0, 6, label=False, aria='Finding object Q of point Q′ under a rotation of 180 degrees at M')
g.pt(3, 3, 'M', AM, -26, -8); g.pt(5, 4, 'Q′', IMG, 10, -8)
g.line((5, 4), (3, 3), AX, 2.5); g.line((3, 3), (1, 2), AX, 2.5, dash=True, rv=True); g.pt(1, 2, 'Q', OBJ, -24, 22, rv=True)
S(s, 'EXAMPLE 18', 'Determining the object of a rotation',
  p('Determine the object of point Q′ when rotated 180° clockwise at point M.')
  + pen(['Step 1: Draw the line that connects points M and Q′ and extend it by the same distance as MQ′ in the opposite direction.',
         'Step 2: Mark point Q on the extended line with MQ = MQ′.']), g.svg())

g = Plane(0, 9, 0, 7, label=False, aria='Finding the centre of rotation with perpendicular bisectors')
g.poly([(1, 2), (1, 4), (2, 4)], OBJ, labels=['A', 'B', 'C']); g.poly([(5, 6), (7, 6), (7, 5)], IMG, dash=True, labels=['A′', 'B′', 'C′'])
g.line((1, 2), (5, 6), AX, 2, rv=True); g.line((1, 6), (6.3, 0.7), GR, 3, dash=True, rv=True)
g.line((1, 4), (7, 6), AX, 2, rv=True); g.line((3.6, 6.2), (5.3, 1.1), PU, 3, dash=True, rv=True)
g.pt(5, 2, 'D', AM, 12, 22, rv=True)
S(s, 'EXAMPLE 19', 'Centre, angle and direction of rotation',
  p('A′B′C′ is the image of ABC under a rotation. Determine the centre, angle and direction of the rotation.')
  + steps(s, ['Step 1: Join point A to A′. Construct the perpendicular bisector of the line segment AA′.', 'Step 2: Repeat step 1 for line BB′ or CC′.',
         'Step 3: The intersection point of the two perpendicular bisectors is the centre of rotation. Mark the centre of rotation as D.',
         'Step 4: Measure angle ADA′ using a protractor. Thus, the image is under a clockwise rotation of 90° at centre D.']), g.svg())

g = Plane(-4, 4, -4, 4, aria='Point A(3, 1) and its images under three rotations at the origin')
g.pt(3, 1, 'A', OBJ, 10, -8); g.pt(1, -3, '90° clockwise', IMG, 10, 6); g.pt(-1, 3, '90° anticlockwise', PU, 10, -8); g.pt(-3, -1, '180°', GR, -10, 24)
S(s, 'CONCEPT', 'Rotation at the origin',
  cards(card('PUTARAN 90° LAWAN ARAH JAM PADA ASALAN', '(<i>x</i>, <i>y</i>) → (−<i>y</i>, <i>x</i>)', '', PU),
        card('PUTARAN 180° PADA ASALAN', '(<i>x</i>, <i>y</i>) → (−<i>x</i>, −<i>y</i>)', '', GR),
        card('PUTARAN 270° LAWAN ARAH JAM PADA ASALAN', '(<i>x</i>, <i>y</i>) → (<i>y</i>, −<i>x</i>)', 'The same as a 90° clockwise rotation.', IMG))
  + note('If the question uses a square grid, rotations of 90°, 180° and 270° do not need a protractor.', 'Tips:'), g.svg())

g = Plane(-4, 4, -4, 4, aria='A(3, 1) rotated 90 degrees clockwise at the origin becomes A′(1, −3)')
g.pt(3, 1, 'A', OBJ, 10, -8); g.line((0, 0), (3, 1), OBJ, 3, rv=True)
g.line((0, 0), (1, -3), IMG, 3, dash=True, rv=True); g.pt(1, -3, 'A′', IMG, 10, 22, rv=True)
S(s, 'EXAMPLE 20', 'Determining the coordinates of an image',
  p('Determine the coordinates of the image of point A (3, 1) under a clockwise rotation of 90° at the origin O.')
  + pen(['Step 1: Join the line OA.', 'Step 2: Rotate the line OA at the origin O clockwise through an angle of 90° using a protractor.',
         'From the diagram, the coordinates of image A′ are (1, −3).']), g.svg())

g = Plane(-3, 5, -2, 4, aria='K′(3, 2) is the image of K under a clockwise rotation of 90 degrees at L(1, 0)')
g.pt(1, 0, 'L', AM, 8, 24); g.pt(3, 2, 'K′', IMG, 10, -8); g.line((1, 0), (3, 2), IMG, 3)
g.line((1, 0), (-1, 2), OBJ, 3, dash=True, rv=True); g.pt(-1, 2, 'K', OBJ, -24, -8, rv=True)
S(s, 'EXAMPLE 21', 'Determining the coordinates of an object',
  p('If K′ (3, 2) is the image of K under a clockwise rotation of 90° at point L (1, 0), determine the coordinates of K.')
  + pen(['Step 1: Reverse the direction of rotation to find the coordinates of the object, that is point K.', 'Step 2: Using a protractor, rotate the line K′L at point L, 90° anticlockwise.',
         'From the diagram, the coordinates of point K are (−1, 2).']), g.svg())

# =====================================================================
# 11.5 ISOMETRI
# =====================================================================
s = CUR[0] = '11.5'
g = Plane(-5, 5, -4, 5, aria='An object and three images: translation, reflection and rotation')
O_ = [(-4, 1), (-2, 1), (-4, 3)]
g.poly(O_, OBJ); g.text(-3.3, 3.7, 'object', OBJ, 15)
g.poly([(x + 5, y + 1) for x, y in O_], IMG, dash=True); g.text(2.2, 4.7, 'translation', IMG, 15)
g.poly([(x, -y) for x, y in O_], PU, dash=True); g.text(-3.2, -3.6, 'reflection', PU, 15)
g.poly([(-x, -y) for x, y in O_], GR, dash=True); g.text(3.2, -3.6, 'rotation', GR, 15)
S(s, 'DEFINITION', 'Isometry',
  de(s, 'An <b>isometry</b> is a transformation that preserves the distance between any two points on the original object. An isometric transformation preserves the original shape and size of the object.')
  + bul(s, ['If an object is mapped to an image that is always congruent, then it is an isometry.', 'You can identify that translation, reflection and rotation are isometries.']), g.svg())

k = []
L_ = lambda ox, oy, sc=1: [(ox, oy), (ox + 60 * sc, oy), (ox + 60 * sc, oy - 25 * sc), (ox + 25 * sc, oy - 25 * sc), (ox + 25 * sc, oy - 70 * sc), (ox, oy - 70 * sc)]
k.append(P(L_(40, 200), OBJ)); k.append(T(70, 230, 'Object', OBJ, 16))
k.append(P([(300, 110), (300, 170), (275, 170), (275, 135), (230, 135), (230, 110)], IMG, True)); k.append(T(265, 230, 'A', IMG, 20, fam=HEAD))
k.append(P(L_(360, 230, 1.5), PU, True)); k.append(T(405, 260, 'B', PU, 20, fam=HEAD))
k.append(P([(130, 420), (220, 420), (220, 395), (155, 395), (155, 350), (130, 350)], GR, True)); k.append(T(175, 445, 'C', GR, 20, fam=HEAD))
S(s, 'EXAMPLE 22', 'Identifying isometric images',
  p('Among diagrams A, B and C, which is an isometric image of the shaded object under an isometry?')
  + pen(['Diagram A is an isometric image because its shape and size are the same.', 'Diagram B is not an isometric image because its size is not the same.', 'Diagram C is not an isometry because its shape and size are not the same.']),
  box(''.join(k), 'L-shaped object and diagrams A, B and C'))

g = Plane(0, 10, 0, 5, label=False, aria='Quadrilateral ABCD is congruent to quadrilateral SRQP')
g.poly([(1, 1), (4, 1), (4, 3), (2, 4)], OBJ, labels=['A', 'B', 'C', 'D']); g.poly([(9, 1), (6, 1), (6, 3), (8, 4)], IMG, dash=True, labels=['S', 'R', 'Q', 'P'])
S(s, 'CONCEPT', 'Isometry and congruence',
  de(s, 'Under an isometry, objects and images are of equal shape and size. Therefore, objects and images are congruent. <b>Isometry is a transformation where the image is congruent with the object.</b>')
  + note('When naming congruent polygons, the order of the letters must be based on the corresponding vertices or angles. Quadrilateral ABCD and quadrilateral SRQP are congruent.'), g.svg())

g = Plane(-4, 5, -4, 5, aria='Congruent shapes A, B, C and D')
A_ = [(-3, 1), (-1, 1), (-3, 3)]
g.poly(A_, OBJ); g.text(-2.4, 1.6, 'A', OBJ, 18)
g.poly([(-x, -y) for x, y in A_], PU, dash=True); g.text(2.4, -1.6, 'B', PU, 18)
g.poly([(x + 5, y + 1) for x, y in A_], IMG, dash=True); g.text(2.6, 2.6, 'C', IMG, 18)
g.poly([(x, -y) for x, y in A_], GR, dash=True); g.text(-2.4, -1.6, 'D', GR, 18)
S(s, 'EXAMPLE 23', 'Stating the isometry',
  p('Objects A, B, C and D are congruent. State the isometry that maps (a) object A to object B. (b) object A to object C. (c) object A to object D.')
  + pen(['(a) Rotation', '(b) Translation', '(c) Reflection']), g.svg())

k = []
Cx, Cy = 250, 90
D_, S_, A_, P_ = (40, 90), (460, 90), (40, 340), (460, 340)
Q_ = (Cx + 250 * math.cos(math.radians(70)) / math.sin(math.radians(70)), 340); B_ = (2 * Cx - Q_[0], 340)
k.append(P([A_, B_, (Cx, Cy), D_], OBJ)); k.append(P([P_, Q_, (Cx, Cy), S_], IMG))
rm = lambda x, y, dx, dy: f'<path d="M{f(x + dx)} {f(y)} L{f(x + dx)} {f(y + dy)} L{f(x)} {f(y + dy)}" fill="none" stroke="{TX}" stroke-width="2"/>'
k += [rm(40, 90, 18, 18), rm(40, 340, 18, -18), rm(460, 90, -18, 18), rm(460, 340, -18, -18)]
for (x, y), lb, dx, dy in [(D_, 'D', -4, -12), ((Cx, Cy), 'C', 0, -14), (S_, 'S', 4, -12), (A_, 'A', -4, 28), (B_, 'B', 0, 28), (Q_, 'Q', 0, 28), (P_, 'P', 4, 28)]:
    k.append(T(x + dx, y + dy, lb, TX, 20, fam=HEAD))
k.append(T(Cx, Cy + 62, '40°', AM, 17))
S(s, 'EXAMPLE 24', 'Problem solving',
  p('In the diagram on the side, ABCD is the image of PQCS under an isometry. Given DCS is a straight line, calculate ∠PQC.')
  + four(s, 'ABCD is the image of PQCS. DCS is a straight line. ∠PQC is part of the angles of quadrilateral PQCS.',
         'Determine ∠QCS = (180° − 40°) ÷ 2 = 140° ÷ 2 = 70°', '∠PQC = 360° − 90° − 90° − 70° = 110°', 'Therefore, ∠PQC is 110°.'),
  box(''.join(k), 'Quadrilaterals ABCD and PQCS meet at C with an angle of 40 degrees'))

th = 'padding: 14px 16px; text-align: left; font-size: 21px; border-bottom: 2px solid #22304A'
td = 'padding: 14px 16px; font-size: 21px; font-weight: 600; border-bottom: 1px solid #22304A'
rows = [('Shape and size', 'Same', 'Same', 'Same'), ('Orientation', 'Same', 'Reversed (mirror image)', 'Changes with the angle of rotation'),
        ('Unchanged points', 'None', 'Points on the axis of reflection', 'Centre of rotation'), ('How to describe', 'Translation vector', 'Axis of reflection', 'Centre, angle and direction'),
        ('Isometry?', 'Yes', 'Yes', 'Yes')]
tab = (f'<div class="sl-table"><table style="width: 100%; min-width: 640px; border-collapse: collapse; background: #131C2E; border-radius: 20px; overflow: hidden"><thead><tr>'
       f'<th style="{th}; color: #94A3B8">Property</th><th style="{th}; color: {OBJ}">Translation</th><th style="{th}; color: {IMG}">Reflection</th><th style="{th}; color: {PU}">Rotation</th></tr></thead><tbody>'
       + ''.join(f'<tr><th style="{td}; text-align: left; color: #94A3B8">{r[0]}</th>' + ''.join(f'<td style="{td}">{c}</td>' for c in r[1:]) + '</tr>' for r in rows) + '</tbody></table></div>')
S(s, 'RUMUSAN', 'Translation, reflection and rotation', '', '', tab)

# =====================================================================
# 11.6 SIMETRI PUTARAN
# =====================================================================
s = CUR[0] = '11.6'
k = []
tri = reg(250, 230, 150, 3)
k.append(P(tri, PK)); k.append(f'<circle cx="250" cy="230" r="7" fill="{AM}"/>')
k.append(arc(250, 230, 60, 90, 210, TX, True, 3)); k.append(T(195, 175, '120°', TX, 17))
S(s, 'DEFINITION', 'Rotational symmetry',
  de(s, 'A shape has <b>rotational symmetry</b> if the shape does not change after a rotation of less than one full turn.')
  + bul(s, ['Symmetry is an exact match in size and shape between one part or side of an object and another.',
            'For rotational symmetry, a shape or image rotated less than 360° at a fixed point still looks the same.', 'The recycling symbol is an example of rotational symmetry.']),
  box(''.join(k), 'An equilateral triangle rotated 120 degrees at its centre'))

k = panels(3, 'abc', [0, 1, 0])
k.append(P([(60, 300), (130, 300), (60, 170)], PK))
k.append(P([(230, 180), (250, 180), (250, 220), (290, 220), (290, 240), (250, 240), (250, 280), (230, 280), (230, 240), (190, 240), (190, 220), (230, 220)], PK))
k.append(P([(345, 290), (445, 290), (445, 260), (375, 260), (375, 180), (345, 180)], PK))
S(s, 'EXAMPLE 25', 'Identifying rotational symmetry',
  p('Identify which of the following objects has rotational symmetry.') + pen(['(a) No', '(b) Yes', '(c) No']),
  box(''.join(k), 'Three objects (a), (b) and (c)'))

k = []
for i, (ang, lab) in enumerate([(0, 'Original'), (120, '120°'), (240, '240°'), (360, '360°')]):
    cx = 70 + i * 120
    pts = reg(cx, 200, 48, 3, -90 + ang)
    k.append(P(pts, PK, dash=i > 0)); tx, ty = pts[0]
    k.append(f'<circle cx="{f(tx)}" cy="{f(ty)}" r="6" fill="{AM}"/>'); k.append(T(cx, 290, lab, TX, 17))
k.append(T(250, 400, 'Order of rotational symmetry = 3', AM, 22))
S(s, 'CONCEPT', 'Order of rotational symmetry',
  de(s, 'The <b>order of rotational symmetry</b> is the number of times a shape fits onto itself in one complete rotation.')
  + bul(s, ['The number of images that can be produced at the same centre of rotation and look like the original object is called the order of rotational symmetry.',
            'The number of axes of symmetry is equal to the order of rotational symmetry.'])
  + note('The second sentence is true for regular polygons. For other shapes, it is not necessarily true. For example, a parallelogram has order 2 but no axis of symmetry.', 'Note:'),
  box(''.join(k), 'An equilateral triangle at rotations of 0, 120, 240 and 360 degrees'))

k = []
hexa = reg(250, 170, 120, 6)
k.append(P(hexa, AM))
for (x, y), lb in zip(hexa, 'ABCDEF'):
    dx, dy = (x - 250) * .2, (y - 170) * .2
    k.append(T(x + dx, y + dy + 7, lb, TX, 20, fam=HEAD))
chain = 'A → B → C → D → E'
k.append(f'<g class="rv">{T(250, 360, chain, TX, 22, fam=HEAD)}{T(250, 400, "first · second · third · fourth", AX, 16)}</g>')
k.append(f'<g class="rv">{T(250, 440, "Fourth order", GR, 20)}</g>')
S(s, 'EXAMPLE 26', 'Determining the order of rotational symmetry',
  p('Determine the order of rotational symmetry when the position of A is at position E in the diagram on the side.')
  + pen(['Using tracing paper, draw and determine the order of rotation from A to E.', 'A → B → C → D → E: first, second, third and fourth order.']),
  box(''.join(k), 'Regular hexagon ABCDEF'))

k = []
shapes = [(reg(90, 120, 55, 4, -45), '4'), ([(195, 90), (305, 90), (305, 150), (195, 150)], '2'), (reg(410, 120, 55, 6, 0), '6'),
          ([(60, 340), (160, 340), (190, 280), (90, 280)], '2'), ([(210, 350), (310, 350), (240, 260)], '1'), (reg(410, 305, 55, 5), '5')]
names = ['Square', 'Rectangle', 'Regular hexagon', 'Parallelogram', 'Irregular triangle', 'Regular pentagon']
pos = [(90, 210), (250, 210), (410, 210), (125, 395), (260, 395), (410, 395)]
for (pts, n), nm, (x, y) in zip(shapes, names, pos):
    k.append(P(pts, PK)); k.append(T(x, y, nm, TX, 14)); k.append(f'<g class="rv">{T(x, y + 24, "Order " + n, AM, 16)}</g>')
S(s, 'PRACTICE', 'Order of rotational symmetry',
  p('Determine the order of rotational symmetry of the following objects.'), box(''.join(k), 'Six shapes whose order of rotational symmetry is to be determined'))

OUTFILE = os.path.join(HERE, '..', '..', 'isomove', 'slides_en.js'); HEAD='/* Nota Bab 11 ikut buku teks Matematik T2 KSSM (v4, diluluskan guru 26 Nov 2026). Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
