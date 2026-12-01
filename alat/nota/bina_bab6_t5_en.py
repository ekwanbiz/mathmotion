"""Bab 6 T5 Nisbah dan Graf Fungsi Trigonometri. Nota ikut buku teks Matematik T5 KSSM (ayat buku, nombor dan rajah ditukar;
semua nilai trigonometri disemak dengan math). CONTOH 1–11 ikut buku. SUBS folder trigograf dikekalkan (6.1, 6.2)."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "6.1", "name": "Values of Sine, Cosine and Tangent for Angle θ, 0° ≤ θ ≤ 360°", "col": "#38BDF8"}, {"no": "6.2", "name": "Graphs of Sine, Cosine and Tangent Functions", "col": "#F472B6"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr
T_, L_ = GF.T, GF.L
d2r = math.radians


def SVh(inner, aria, h, y0=0):
    return f'<svg class="sl-svg" viewBox="0 {y0} 500 {h:.0f}" role="img" aria-label="{aria}">{inner}</svg>'


def f1(v):
    return f'{v:.1f}'


def sn(d):
    return math.sin(d2r(d))


def ks(d):
    return math.cos(d2r(d))


def tn(d):
    return math.tan(d2r(d))


def r4(v):
    s_ = f'{v:.4f}'
    return s_.replace('-', '−')


def parc(cx, cy, r, a1, a2, col, w=2.5):
    """lengkok tanpa anak panah, a1 → a2 lawan arah jam (darjah matematik)."""
    x1, y1 = cx + r * math.cos(d2r(a1)), cy - r * math.sin(d2r(a1))
    x2, y2 = cx + r * math.cos(d2r(a2)), cy - r * math.sin(d2r(a2))
    large = 1 if (a2 - a1) % 360 > 180 else 0
    return f'<path d="M{f1(x1)} {f1(y1)} A{r} {r} 0 {large} 0 {f1(x2)} {f1(y2)}" fill="none" stroke="{col}" stroke-width="{w}"/>'


def ang_arc(cx, cy, r, th, col=AM):
    x1, y1 = cx + r, cy
    x2, y2 = cx + r * ks(th), cy - r * sn(th)
    large = 1 if th > 180 else 0
    return f'<path d="M{f1(x1)} {f1(y1)} A{r} {r} 0 {large} 0 {f1(x2)} {f1(y2)}" fill="none" stroke="{col}" stroke-width="2.5"/>'


def unit2(cx, cy, R, th, col=TR, alpha=True, pt='', fs=15, lab=''):
    s = f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="{MU}" stroke-width="2"/>'
    s += GF.arrow((cx - R - 16, cy), (cx + R + 20, cy), GF.AX, 2) + GF.arrow((cx, cy + R + 16), (cx, cy - R - 20), GF.AX, 2)
    s += T_(cx + R + 28, cy, '<i>x</i>', GF.AX, 14) + T_(cx, cy - R - 30, '<i>y</i>', GF.AX, 14) + T_(cx - 9, cy + 12, 'O', MU, 12)
    px, py = cx + R * ks(th), cy - R * sn(th)
    s += L_((cx, cy), (px, py), col, 3) + f'<circle cx="{f1(px)}" cy="{f1(py)}" r="5" fill="{col}"/>'
    s += ang_arc(cx, cy, 18, th)
    s += T_(cx + 34 * ks(th / 2) + (8 if th > 180 else 0), cy - 30 * sn(th / 2) - (14 if th > 180 else 0), lab or f'{th:g}°', AM, fs)
    q = int(th // 90)
    if alpha and th % 90 and q:
        a0, a1 = {1: (th, 180), 2: (180, th), 3: (th, 360)}[q]
        s += parc(cx, cy, 36, a0, a1, GR) + T_(cx + 54 * ks((a0 + a1) / 2), cy - 54 * sn((a0 + a1) / 2), 'α', GR, fs)
    if pt:
        s += T_(px + (10 if ks(th) >= 0 else -10), py + (-14 if sn(th) >= 0 else 16), pt, col, 13, 'start' if ks(th) >= 0 else 'end')
    return s


# =====================================================================
# 6.1 NILAI SINUS, KOSINUS DAN TANGEN
# =====================================================================
s = '6.1'
c = COL[s]
cx, cy, R = 250, 200, 140
fu = f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="{TR}14" stroke="{TR}" stroke-width="2.5"/>' + GF.arrow((cx - R - 30, cy), (cx + R + 30, cy), GF.AX, 2) + GF.arrow((cx, cy + R + 30), (cx, cy - R - 30), GF.AX, 2)
fu += T_(cx + R + 40, cy, '<i>x</i>', GF.AX, 16) + T_(cx, cy - R - 42, '<i>y</i>', GF.AX, 16) + T_(cx + R + 8, cy + 16, '1', MU, 14) + T_(cx - R - 12, cy + 16, '−1', MU, 14) + T_(cx + 12, cy - R - 10, '1', MU, 14, 'start') + T_(cx + 12, cy + R + 10, '−1', MU, 14, 'start')
for (qx, qy), t in zip([(1, -1), (-1, -1), (-1, 1), (1, 1)], ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV']):
    fu += T_(cx + qx * 70, cy + qy * 60, t, AM, 15)
fu += L_((cx, cy), (cx + R * ks(130), cy - R * sn(130)), PK, 3) + f'<circle cx="{f1(cx + R * ks(130))}" cy="{f1(cy - R * sn(130))}" r="6" fill="{PK}"/>' + T_(cx + R * ks(130) - 14, cy - R * sn(130) - 14, 'P', PK, 16) + ang_arc(cx, cy, 26, 130, AM) + T_(cx + 18, cy - 40, 'θ', AM, 16)
S(s, 'CONCEPT', 'Unit circle and quadrants',
  p('A <b>unit circle</b> is a circle with a radius of 1 unit and its centre at the origin. The <i>x</i>-axis and <i>y</i>-axis divide the unit circle into 4 equal quadrants, namely quadrants I, II, III and IV.')
  + p('Given P is a point moving along the circumference of the unit circle and θ is the angle formed by the radius OP from the positive <i>x</i>-axis in an anticlockwise direction. Point P lies in')
  + table(['Quadrant', 'Range of θ'], [['I', '0° &lt; θ &lt; 90°'], ['II', '90° &lt; θ &lt; 180°'], ['III', '180° &lt; θ &lt; 270°'], ['IV', '270° &lt; θ &lt; 360°']], c, 16),
  SVh(fu, 'Unit circle with four quadrants', 400, 0))

fa = ''
for k, (th, lab) in enumerate([(140, 'II'), (220, 'III'), (320, 'IV')]):
    fa += unit2(90 + 160 * k, 120, 60, th, fs=13)
S(s, 'CONCEPT', 'Corresponding reference angle',
  p('The corresponding reference angle, α, is always less than 90°. The reference angle in quadrants II, III and IV is the corresponding angle in quadrant I.')
  + table(['Quadrant', 'α', 'sin θ', 'cos θ', 'tan θ'], [['II', '180° − θ', '+ sin α', '− cos α', '− tan α'], ['III', 'θ − 180°', '− sin α', '− cos α', '+ tan α'], ['IV', '360° − θ', '− sin α', '+ cos α', '− tan α']], c, 16)
  + note('Quadrant I: all positive; quadrant II: sin θ positive; quadrant III: tan θ positive; quadrant IV: cos θ positive.', 'Tip to remember:'),
  SVh(fa, 'Reference angles in quadrants II, III and IV', 220, 20))

q1 = [(143, 'II', '180° − 143° = 37°', 37), (226, 'III', '226° − 180° = 46°', 46), (307, 'IV', '360° − 307° = 53°', 53)]
for th, _, _, a in q1:
    assert a == {1: 180 - th, 2: th - 180, 3: 360 - th}[th // 90]
fb = ''.join(unit2(90 + 160 * k, 110, 60, th, fs=13) for k, (th, *_r) in enumerate(q1))
S(s, 'EXAMPLE 1 – 2', 'Quadrants and corresponding reference angles',
  work([('EXAMPLE 1', ['Determine the quadrant and the corresponding reference angle of (a) 143°, (b) 226°, (c) 307°.'] + [f'({"abc"[k]}) {th}° lies in quadrant {qq}. α = {t}' for k, (th, qq, t, _) in enumerate(q1)])], s, 1, 16)
  + note('The corresponding reference angle is an acute angle.', 'Remember:'),
  stack(SVh(fb, 'Angles 143°, 226° and 307°', 200, 20),
        work([('EXAMPLE 2', ['State the relationship between the trigonometric functions and the corresponding reference angles.', '(a) 158° is in quadrant II: sin 158° = sin (180° − 158°) = sin 22°', '(b) 244° is in quadrant III: cos 244° = − cos (244° − 180°) = − cos 64°',
                                '(c) 341° is in quadrant IV: tan 341° = − tan (360° − 341°) = − tan 19°'])], s, 1, 15)))
assert math.isclose(sn(158), sn(22)) and math.isclose(ks(244), -ks(64)) and math.isclose(tn(341), -tn(19))

pa, pb = (round(ks(57), 4), round(sn(57), 4)), (round(ks(236), 4), round(sn(236), 4))
assert pa == (0.5446, 0.8387) and pb == (-0.5592, -0.829)
ta, tb = pa[1] / pa[0], pb[1] / pb[0]
assert f'{ta:.4f}' == '1.5400' and f'{tb:.4f}' == '1.4825'
fc = unit2(120, 140, 85, 57, pt='(0.5446, 0.8387)', fs=13, alpha=False) + unit2(370, 140, 85, 236, pt='(−0.5592, −0.8290)', fs=13, alpha=False, col=PK) + T_(40, 30, '(a)', MU, 15) + T_(290, 30, '(b)', MU, 15)
S(s, 'EXAMPLE 3', 'Sine, cosine and tangent in a unit circle',
  p('For a point (<i>x</i>, <i>y</i>) on the unit circle with angle θ,')
  + formula(f'sin θ = <i>y</i>-coordinate &nbsp; cos θ = <i>x</i>-coordinate &nbsp; tan θ = {F("<i>y</i>-coordinate", "<i>x</i>-coordinate")}', c)
  + p('<b>EXAMPLE 3</b> Each diagram shows a unit circle with angle θ. Determine the values of sin θ, cos θ and tan θ.')
  + work([('(a)', ['sin θ = 0.8387, cos θ = 0.5446', f'tan θ = {F("0.8387", "0.5446")} = 1.5400']), ('(b)', ['sin θ = −0.8290, cos θ = −0.5592', f'tan θ = {F("−0.8290", "−0.5592")} = 1.4825'])], s, 2, 16),
  SVh(fc, 'Two unit circles with coordinate points', 260, 10))

v4a, v4b = sn(76), -ks(35.4)
t4 = 318 + 25 / 60
a4 = 360 - t4
v4c = -tn(a4)
assert math.isclose(sn(104), v4a) and math.isclose(ks(215.4), v4b) and math.isclose(tn(t4), v4c)
assert (f'{v4a:.4f}', f'{v4b:.4f}', f'{v4c:.4f}') == ('0.9703', '-0.8151', '-0.8873')
S(s, 'EXAMPLE 4', 'Values of sine, cosine and tangent based on reference angles',
  steps(s, ['Determine the corresponding reference angle.', 'Determine the positive or negative sign of sine, cosine and tangent for angles in quadrants II, III and IV.'])
  + p('<b>EXAMPLE 4</b> Determine the value of each of the following based on the respective corresponding reference angle. (a) sin 104° (b) cos 215.4° (c) tan 318°25′')
  + note('Make sure your scientific calculator is in “Deg” mode.', 'Remember:'),
  work([('(a)', ['sin 104° = + sin (180° − 104°)', '= + sin 76° = 0.9703', '(the value of sine is positive in quadrant II)']), ('(b)', ['cos 215.4° = − cos (215.4° − 180°)', '= − cos 35.4° = −0.8151', '(the value of cosine is negative in quadrant III)']),
        ('(c)', ['tan 318°25′ = − tan (360° − 318°25′)', '= − tan 41°35′ = −0.8873', '(the value of tangent is negative in quadrant IV)'])], s, 1, 17))

S(s, 'EXAMPLE 5', 'Angles 30°, 45° and 60°',
  table(['Ratio', '30°', '45°', '60°'], [['sin θ', F('1', '2'), F('1', sq('2')), F(sq('3'), '2')], ['cos θ', F(sq('3'), '2'), F('1', sq('2')), F('1', '2')], ['tan θ', F('1', sq('3')), '1', sq('3')]], c, 19)
  + p('<b>EXAMPLE 5</b> Without using a scientific calculator, determine the value of each of the following based on the corresponding reference angle. (a) sin 120° (b) cos 225° (c) tan 330°'),
  work([('(a)', [f'sin 120° = + sin (180° − 120°) = sin 60° = {F(sq("3"), "2")}', '(the value of sine is positive in quadrant II)']), ('(b)', [f'cos 225° = − cos (225° − 180°) = − cos 45° = −{F("1", sq("2"))}', '(the value of cosine is negative in quadrant III)']),
        ('(c)', [f'tan 330° = − tan (360° − 330°) = − tan 30° = −{F("1", sq("3"))}', '(the value of tangent is negative in quadrant IV)'])], s, 1, 18))
assert math.isclose(sn(120), math.sqrt(3) / 2) and math.isclose(ks(225), -1 / math.sqrt(2)) and math.isclose(tn(330), -1 / math.sqrt(3))

a6 = [round(math.degrees(math.asin(0.4695))), round(math.degrees(math.acos(0.5878))), round(math.degrees(math.atan(2.1445)))]
assert a6 == [28, 54, 65]
for th in (28, 152):
    assert f'{sn(th):.4f}' == '0.4695'
for th in (126, 234):
    assert f'{ks(th):.4f}' == '-0.5878'
for th in (115, 295):
    assert f'{tn(th):.4f}' == '-2.1445'
S(s, 'EXAMPLE 6', 'Determining the angle when the value of a function is given',
  steps(s, ['Identify the quadrant based on the positive or negative sign of the value of the trigonometric function.', 'Determine the corresponding reference angle.', 'Calculate the angle θ based on the quadrant identified.'])
  + p('<b>EXAMPLE 6</b> Given 0° ≤ θ ≤ 360°, calculate the angle θ if (a) sin θ = 0.4695, (b) cos θ = −0.5878, (c) tan θ = −2.1445.'),
  work([('(a)', ['Positive sign. θ lies in quadrant I or II.', 'Reference angle = sin⁻¹ 0.4695 = 28°', 'θ = 28° or (180° − 28°) = 28° or 152°']),
        ('(b)', ['Negative sign. θ lies in quadrant II or III.', 'Reference angle = cos⁻¹ 0.5878 = 54°', 'θ = (180° − 54°) or (180° + 54°) = 126° or 234°']),
        ('(c)', ['Negative sign. θ lies in quadrant II or IV.', 'Reference angle = tan⁻¹ 2.1445 = 65°', 'θ = (180° − 65°) or (360° − 65°) = 115° or 295°'])], s, 1, 16))

Qp, Rp, Sp = (110, 330), (210, 330), (310, 330)
Pp = (110, 330 - 100 * 12 / 5)
assert 5 ** 2 + 12 ** 2 == 13 ** 2
f7 = f'<polygon points="{Qp[0]},{Qp[1]} {Rp[0]},{Rp[1]} {f1(Pp[0])},{f1(Pp[1])}" fill="{TR}22" stroke="{TR}" stroke-width="3"/>' + L_(Rp, Sp, TR, 3)
f7 += f'<path d="M{Qp[0]} {Qp[1] - 12} h12 v12" fill="none" stroke="{MU3}" stroke-width="2"/>'
aPR = math.degrees(math.atan2(-(Rp[1] - Pp[1]), Rp[0] - Pp[0]))
f7 += parc(Pp[0], Pp[1], 26, -90, aPR, AM) if False else ''
# sudut x: refleks di P, dari PR (arah ke R) lawan arah jam hingga PQ (arah ke bawah) → lengkok besar
f7 += f'<path d="M{f1(Pp[0] + 26 * math.cos(d2r(-aPR)))} {f1(Pp[1] + 26 * math.sin(d2r(-aPR)))} A26 26 0 1 0 {Pp[0]} {f1(Pp[1] + 26)}" fill="none" stroke="{AM}" stroke-width="2.5"/>'
f7 += T_(Pp[0] - 36, Pp[1] - 18, '<i>x</i>', AM, 18)
aRP = 180 - math.degrees(math.atan(12 / 5))
f7 += parc(Rp[0], Rp[1], 28, 0, aRP, PK) + T_(Rp[0] + 34, Rp[1] - 34, '<i>y</i>', PK, 18)
f7 += T_(Qp[0] - 14, Qp[1] + 14, 'Q', TX, 17) + T_(Rp[0], Rp[1] + 20, 'R', TX, 17) + T_(Sp[0] + 12, Sp[1] + 14, 'S', TX, 17) + T_(Pp[0] - 14, Pp[1] - 6, 'P', TX, 17)
f7 += T_(Qp[0] - 30, (Qp[1] + Pp[1]) / 2, '12 cm', MU3, 15)
S(s, 'EXAMPLE 7', 'Solving problems involving sine, cosine and tangent',
  p('In the diagram, QRS is a straight line. Given QS = 10 cm, QR = RS and PQ = 12 cm, calculate (a) cos <i>x</i>, (b) tan <i>y</i>.')
  + work([('Solution', ['QR = 10 cm ÷ 2 = 5 cm and PR = ' + sq('12² + 5²') + ' = 13 cm', '(a) 270° &lt; <i>x</i> &lt; 360°, so angle <i>x</i> lies in quadrant IV. ∠QPR is the corresponding reference angle of angle <i>x</i>.',
                                          f'cos <i>x</i> = + cos ∠QPR = {F("12", "13")}', '(b) 90° &lt; <i>y</i> &lt; 180°, so angle <i>y</i> lies in quadrant II. ∠PRQ is the corresponding reference angle of angle <i>y</i>.', f'tan <i>y</i> = − tan ∠PRQ = −{F("12", "5")}'])], s, 1, 16),
  SVh(f7, 'Triangle PQR with angles x and y', 300, 55))

th8 = 180 - round(math.degrees(math.acos(0.866)))
QR8, OR8 = 20 * sn(30), 20 * ks(30)
PQ8 = math.hypot(QR8, OR8 + 20)
assert th8 == 150 and math.isclose(QR8, 10) and f'{OR8:.2f}' == '17.32' and f'{PQ8:.2f}' == '38.64'
O8 = (300, 260); sc8 = 6
P8 = (O8[0] + 20 * sc8, O8[1]); Q8 = (O8[0] + 20 * sc8 * ks(150), O8[1] - 20 * sc8 * sn(150)); R8 = (Q8[0], O8[1])
f8 = L_(O8, P8, TR, 4) + L_(O8, Q8, TR, 4) + L_(Q8, R8, MU3, 2, '6 4') + L_(R8, O8, MU3, 2, '6 4') + L_(Q8, P8, PK, 2.5, '8 5') + ang_arc(O8[0], O8[1], 24, 150)
f8 += T_(O8[0] + 4, O8[1] - 40, 'θ', AM, 17) + T_(P8[0] + 12, P8[1] + 14, 'P', TX, 17) + T_(Q8[0] - 12, Q8[1] - 12, 'Q', TX, 17) + T_(R8[0] - 4, R8[1] + 18, 'R', TX, 17) + T_(O8[0], O8[1] + 18, 'O', TX, 17)
f8 += T_((O8[0] + P8[0]) / 2, O8[1] + 18, '20 cm', MU3, 14) + T_((O8[0] + Q8[0]) / 2 + 18, (O8[1] + Q8[1]) / 2 - 10, '20 cm', MU3, 14)
S(s, 'EXAMPLE 8', 'Robotic arm',
  p('A group of pupils produced a robotic arm with a length of 20 cm. The robotic arm is programmed to move an object from point P to point Q. Given that cos θ = −0.866 and 0° ≤ θ ≤ 180°, calculate the angle θ and the distance, in cm, between point P and point Q.')
  + SVh(f8, 'Robotic arms OP and OQ', 190, 170),
  work([('Solution', ['cos θ = −0.866. Negative sign, θ lies in quadrant II (0° ≤ θ ≤ 180°).', 'Corresponding reference angle = cos⁻¹ 0.866 = 30°', 'θ = 180° − 30° = 150°',
                          f'sin 30° = {F("QR", "20")} → QR = 20 sin 30° = 10 cm', f'cos 30° = {F("OR", "20")} → OR = 20 cos 30° = 17.32 cm', f'PQ = {sq("QR² + PR²")} = {sq("10² + 37.32²")} = 38.64 cm'])], s, 1, 17))

# =====================================================================
# 6.2 GRAF FUNGSI
# =====================================================================
s = '6.2'
c = COL[s]


def tg(bx, yr, fns, ys=1, xlab=True, fs=12, xmax=360, xs=90):
    g = GF.Gr(bx, (0, xmax), yr, xs=xs, ys=ys, fs=fs, skipx=tuple(range(0, xmax + 1, xs)))
    for v in range(xs, xmax + 1, xs):
        g.add(T_(g.X(v), g.Y(0) + 15 if yr[0] < 0 else g.B + 15, f'{v}°', MU, fs, 'middle', 600))
    for fn, col in fns:
        g.curve(fn, 0, xmax, col, 3, 600)
    return g


def tsvg(g, aria, extra=''):
    return f'<svg class="sl-svg" viewBox="0 {f1(g.T_ - 34)} 500 {f1(g.B - g.T_ + 60)}" role="img" aria-label="{aria}">{g.svg()}{extra}</svg>'


gs = tg((50, 30, 440, 170), (-1.3, 1.3), [(sn, TR)])
gk = tg((50, 240, 440, 380), (-1.3, 1.3), [(ks, PK)])
S(s, 'CONCEPT', 'Sine graph and cosine graph',
  work([('Sine graph, <i>y</i> = sin <i>x</i>', ['Maximum value 1 when <i>x</i> = 90° and minimum value −1 when <i>x</i> = 270°', 'Intercepts the <i>x</i>-axis at <i>x</i> = 0°, 180° and 360°', 'Intercepts the <i>y</i>-axis at <i>y</i> = 0']),
        ('Cosine graph, <i>y</i> = cos <i>x</i>', ['Maximum value 1 when <i>x</i> = 0° and 360° and minimum value −1 when <i>x</i> = 180°', 'Intercepts the <i>x</i>-axis at <i>x</i> = 90° and 270°', 'Intercepts the <i>y</i>-axis at <i>y</i> = 1'])], s, 1, 17),
  f'<svg class="sl-svg" viewBox="0 0 500 410" role="img" aria-label="Graphs of y = sin x and y = cos x">{gs.svg()}{gk.svg()}{T_(400, 40, "<i>y</i> = sin <i>x</i>", TR, 15)}{T_(400, 250, "<i>y</i> = cos <i>x</i>", PK, 15)}</svg>')


def tanf(x):
    if abs((x % 180) - 90) < 0.6:
        return None
    return tn(x)


gt = tg((50, 30, 440, 330), (-3, 3), [(tanf, GR)], ys=1)
for a in (90, 270):
    gt.seg((a, -3), (a, 3), MU, 1.5, '6 5')
S(s, 'CONCEPT', 'Tangent graph',
  work([('Tangent graph, <i>y</i> = tan <i>x</i>', ['The maximum value is ∞ and the minimum value is −∞', 'Intercepts the <i>x</i>-axis at <i>x</i> = 0°, 180° and 360°', 'Intercepts the <i>y</i>-axis at <i>y</i> = 0', 'The values of tan 90° and tan 270° are undefined'])], s, 1, 18)
  + table(['Graph', 'Maximum', 'Minimum', '<i>x</i>-intercept', '<i>y</i>-intercept'], [['sin <i>x</i>', '1', '−1', '0°, 180°, 360°', '0'], ['cos <i>x</i>', '1', '−1', '90°, 270°', '1'], ['tan <i>x</i>', '∞', '−∞', '0°, 180°, 360°', '0']], c, 15),
  tsvg(gt, 'Graph y = tan x', T_(150, 60, '<i>y</i> = tan <i>x</i>', GR, 15)))

S(s, 'CONCEPT', 'Effects of changing the constants <i>a</i>, <i>b</i> and <i>c</i>',
  p('The <b>period</b> is the interval of one complete cycle. Trigonometric functions are periodic functions; for example <i>y</i> = sin <i>x</i> is a periodic function with a period of 360°. The <b>amplitude</b> is the maximum distance measured from the equilibrium line.')
  + formula(f'Amplitude = {F("maximum value − minimum value", "2")}', c)
  + p('The value of <i>a</i> affects the amplitude of the function, the value of <i>b</i> affects the period of the function and the value of <i>c</i> affects the position of the graph of the function.'),
  stack(table(['', '<i>y</i> = <i>a</i> sin <i>bx</i> + <i>c</i>, <i>y</i> = <i>a</i> cos <i>bx</i> + <i>c</i>', '<i>y</i> = <i>a</i> tan <i>bx</i> + <i>c</i>'],
        [['<i>a</i> changes', 'The maximum and minimum values change; amplitude = <i>a</i>', 'The curve of the graph changes; no amplitude'], ['<i>b</i> changes', f'Period = {F("360°", "<i>b</i>")}', f'Period = {F("180°", "<i>b</i>")}'],
         ['<i>c</i> changes', '<i>c</i> &gt; 0: the graph moves <i>c</i> units up; <i>c</i> &lt; 0: the graph moves down', 'Same as sine and cosine']], c, 14, False),
  note('When the value of <i>b</i> increases, the graph appears compressed horizontally and the period of the function decreases.', 'Remember:')))

base = lambda x: sn(x)
gA = tg((40, 30, 230, 140), (-3.3, 3.3), [(base, MU), (lambda x: 3 * sn(x), TR)], ys=3, fs=10)
gB = tg((290, 30, 480, 140), (-1.3, 1.3), [(base, MU), (lambda x: sn(3 * x), PK)], ys=1, fs=10)
gC = tg((40, 220, 230, 330), (-2.3, 1.3), [(base, MU), (lambda x: sn(x) - 1, GR)], ys=1, fs=10)
gD = tg((290, 220, 480, 330), (-2.3, 2.3), [(base, MU), (lambda x: 2 * sn(3 * x), AM)], ys=2, fs=10)
f9 = gA.svg() + gB.svg() + gC.svg() + gD.svg() + T_(60, 10, '(a) <i>y</i> = 3 sin <i>x</i>', TR, 13, 'start') + T_(310, 10, '(b) <i>y</i> = sin 3<i>x</i>', PK, 13, 'start') + T_(60, 200, '(c) <i>y</i> = sin <i>x</i> − 1', GR, 13, 'start') + T_(310, 200, '(d) <i>y</i> = 2 sin 3<i>x</i>', AM, 13, 'start')
S(s, 'EXAMPLE 9', 'Sketching the graph of <i>y</i> = <i>a</i> sin <i>bx</i> + <i>c</i>',
  p('The graph of the function <i>y</i> = sin <i>x</i> (grey) for 0° ≤ <i>x</i> ≤ 360° is given. Sketch each of the following trigonometric functions on the same axes.')
  + work([('(a) <i>y</i> = 3 sin <i>x</i>', ['<i>a</i> = 3, the amplitude becomes 3; period = 360°']), ('(b) <i>y</i> = sin 3<i>x</i>', [f'<i>b</i> = 3, the period becomes {F("360°", "3")} = 120°; amplitude = 1']),
          ('(c) <i>y</i> = sin <i>x</i> − 1', ['<i>c</i> = −1, the graph moves 1 unit down']), ('(d) <i>y</i> = 2 sin 3<i>x</i>', ['Amplitude = 2; period = 120°'])], s, 1, 16),
  SVh(f9, 'Four sine graphs', 360, -10))

g10a = tg((50, 30, 440, 170), (-2.3, 4.3), [(lambda x: 3 * ks(x) + 1, PK)], ys=2, fs=11)
g10a.seg((0, 1), (360, 1), MU, 1.5, '6 5')


def tan_half(x):
    if abs(x - 180) < 1.2:
        return None
    return tn(x / 2) + 1


g10b = tg((50, 250, 440, 400), (-3, 5), [(tan_half, GR)], ys=2, fs=11)
g10b.seg((180, -3), (180, 5), MU, 1.5, '6 5')
assert 3 * ks(0) + 1 == 4 and math.isclose(3 * ks(180) + 1, -2)
S(s, 'EXAMPLE 10', 'Sketching cosine and tangent graphs',
  p('Sketch each of the following trigonometric functions for 0° ≤ <i>x</i> ≤ 360°. (a) <i>y</i> = 3 cos <i>x</i> + 1 (b) <i>y</i> = tan 0.5<i>x</i> + 1')
  + work([('(a)', ['<i>a</i> = 3, the amplitude of the function is 3', '<i>b</i> = 1, the period of the function is 360°', '<i>c</i> = +1, the graph moves 1 unit up', 'Maximum value = 3 + 1 = 4; minimum value = −3 + 1 = −2']),
          ('(b)', ['The tangent graph has no amplitude', f'<i>b</i> = 0.5, the period of the function is {F("180°", "0.5")} = 360°', '<i>c</i> = +1, the graph moves 1 unit up'])], s, 1, 16),
  f'<svg class="sl-svg" viewBox="0 0 500 430" role="img" aria-label="Graphs of y = 3 cos x + 1 and y = tan 0.5x + 1">{g10a.svg()}{g10b.svg()}{T_(330, 40, "(a) <i>y</i> = 3 cos <i>x</i> + 1", PK, 14)}{T_(110, 262, "(b)", GR, 14)}</svg>')

b11 = 360 / 6
y7 = 0.5 * sn(b11 * 7)
assert b11 == 60 and f'{y7:.2f}' == '0.43'
g11 = GF.Gr((60, 30, 450, 200), (0, 12), (-0.7, 0.7), xs=1, ys=0.5, fs=12, xl='Time (seconds)', yl='Velocity (l/s)')
g11.curve(lambda x: 0.5 * sn(60 * x), 0, 6, PK, 3.5, 300)
g11.curve(lambda x: 0.5 * sn(60 * x), 6, 12, PK, 2, 300)
g11.text(1.5, 0.62, 'Inhale', GR, 13); g11.text(4.5, -0.62, 'Exhale', AM, 13)
S(s, 'EXAMPLE 11', 'Solving problems involving graphs of trigonometric functions',
  p('The graph shows the velocity of air flow (litres per second) in the breathing cycle of an athlete at rest. One complete cycle occurs every 6 seconds. The velocity is positive when inhaling and negative when exhaling.')
  + p('(a) If <i>y</i> represents the velocity of air flow after <i>x</i> seconds, state the function in the form <i>y</i> = <i>a</i> sin <i>bx</i> + <i>c</i>. (b) Calculate the velocity of air flow when the time is 7 seconds.'),
  f'<svg class="sl-svg" viewBox="0 -10 500 260" role="img" aria-label="Graph of air flow velocity">{g11.svg()}</svg>')

S(s, 'EXAMPLE 11 (continued)', 'Modelling the breathing cycle',
  work([('Solution', ['(a) From the graph, amplitude = 0.5, so <i>a</i> = 0.5', f'Period = 6 seconds, so {F("360°", "<i>b</i>")} = 6 → <i>b</i> = 60', 'There is no shift up or down the <i>x</i>-axis, so <i>c</i> = 0',
                          'Function: <i>y</i> = 0.5 sin 60<i>x</i>', '(b) When <i>x</i> = 7, <i>y</i> = 0.5 sin (60 × 7) = 0.5 sin 420° = 0.43', 'Hence, the velocity of air flow is 0.43 litres per second at 7 seconds.'])], s, 1, 18),
  f'<svg class="sl-svg" viewBox="0 -10 500 260" role="img" aria-label="Graph of air flow velocity">{g11.svg()}</svg>')

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'trigograf', 'slides_en.js')
HEAD = '/* Chapter 6 Form 5 notes (English DLP), following the Form 5 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
