"""Bab 7 T5 Sukatan Serakan Data Terkumpul. Nota ikut buku teks Matematik T5 KSSM (ayat buku, data dan nama ditukar;
semua kiraan disemak; ogif dilukis dengan garis lurus antara titik, maka kuartil/persentil dibaca secara interpolasi linear).
CONTOH 1–13 ikut buku. SUBS folder serakanterkumpul dikekalkan (7.1, 7.2)."""
import os, sys, math
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "7.1", "name": "Dispersion", "col": "#38BDF8"}, {"no": "7.2", "name": "Measures of Dispersion", "col": "#F472B6"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr
T_, L_ = GF.T, GF.L


def f1(v):
    return f'{v:.1f}'


def nm(v):
    """nombor dengan ruang ribuan, tanpa .0"""
    if isinstance(v, Fr):
        v = float(v)
    s_ = f'{v:,.10g}' if isinstance(v, float) else f'{v:,}'
    if 'e' in s_:
        s_ = f'{v:,.4f}'.rstrip('0').rstrip('.')
    return s_.replace(',', ' ').replace('-', '−')


def d2(v):
    return f'{float(v):,.2f}'.replace(',', ' ')


# ---------- carta ----------
class Ch:
    """carta dalam ruang (u, v): u = indeks (0..n), v = nilai. xl/yl label paksi."""

    def __init__(self, bx, n, vmax, vstep, xlabels, ylab, xlab, fs=12, u0=0):
        self.g = GF.Gr(bx, (u0, n), (0, vmax), xs=1, ys=vstep, labels=False, origin='', xl='', yl='')
        g = self.g
        for i, t in xlabels:
            g.add(T_(g.X(i), g.Y(0) + 16, t, MU, fs, 'middle', 600))
        v = vstep
        while v <= vmax + 1e-9:
            g.add(T_(g.X(u0) - 8, g.Y(v), nm(v), MU, fs, 'end', 600))
            v += vstep
        g.add(T_(g.X(u0) - 8, g.Y(0), '0', MU, fs, 'end', 600))
        g.add(T_((g.L + g.R) / 2, g.B + 38, xlab, MU3, 13, 'middle', 600))
        g.add(f'<text x="{f1(g.L - 42)}" y="{f1((g.T_ + g.B) / 2)}" fill="{MU3}" font-family="Inter, sans-serif" font-size="13" font-weight="600" text-anchor="middle" transform="rotate(-90 {f1(g.L - 42)} {f1((g.T_ + g.B) / 2)})">{ylab}</text>')

    def bars(self, fs, col, start=0):
        g = self.g
        for i, f in enumerate(fs):
            x0, x1 = g.X(start + i), g.X(start + i + 1)
            g.add(f'<rect x="{f1(x0)}" y="{f1(g.Y(f))}" width="{f1(x1 - x0)}" height="{f1(g.Y(0) - g.Y(f))}" fill="{col}33" stroke="{col}" stroke-width="2"/>')
        return self

    def line(self, pts, col, w=3, dots=True, dash=None):
        g = self.g
        P = [g.P(*q) for q in pts]
        d = f' stroke-dasharray="{dash}"' if dash else ''
        s = f'<polyline points="{" ".join(f"{f1(a)},{f1(b)}" for a, b in P)}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linejoin="round"{d}/>'
        if dots:
            s += ''.join(f'<circle cx="{f1(a)}" cy="{f1(b)}" r="4.5" fill="{col}"/>' for a, b in P)
        g.add(s)
        return self

    def read(self, v, u, col=AM, lab=''):
        """garis bacaan mengufuk dari paksi-v ke lengkung, kemudian turun ke paksi-u."""
        g = self.g
        g.add(L_((g.L, g.Y(v)), (g.X(u), g.Y(v)), col, 2, '5 4') + L_((g.X(u), g.Y(v)), (g.X(u), g.Y(0)), col, 2, '5 4'))
        if lab:
            g.add(T_(g.X(u), g.Y(0) - 12, lab, col, 12))
        return self

    def svg(self, aria, extra='', more=0):
        g = self.g
        return f'<svg class="sl-svg" viewBox="0 {f1(g.T_ - 20)} 500 {f1(g.B - g.T_ + 70 + more)}" role="img" aria-label="{aria}">{g.svg()}{extra}</svg>'


def cum(fs):
    out, t = [0], 0
    for f in fs:
        t += f; out.append(t)
    return out


def interp(bd, cf, pos):
    """nilai pada kedudukan kekerapan longgokan pos (interpolasi linear antara sempadan atas)."""
    for i in range(1, len(cf)):
        if cf[i] >= pos:
            return bd[i - 1] + Fr(bd[i] - bd[i - 1]) * Fr(pos - cf[i - 1]) / (cf[i] - cf[i - 1])
    raise ValueError


def stats(mid, fs):
    sf = sum(fs); sfx = sum(Fr(str(x)) * f for x, f in zip(mid, fs)); sfx2 = sum(Fr(str(x)) ** 2 * f for x, f in zip(mid, fs))
    mean = sfx / sf; var = sfx2 / sf - mean ** 2
    return sf, sfx, sfx2, mean, var, math.sqrt(var)


# =====================================================================
# 7.1 SERAKAN
# =====================================================================
s = '7.1'
c = COL[s]
S(s, 'CONCEPT', 'Frequency table of grouped data',
  p('For a set of grouped data, we can see the dispersion by constructing a histogram and a frequency polygon. Before that, we need to know the class interval, lower limit, upper limit, midpoint, lower boundary, upper boundary and cumulative frequency.')
  + formula(f'Size of class interval = {F("largest data value − smallest data value", "number of classes")}', c)
  + note('A class interval is a measure of the range of a division of data.', 'Info:'),
  work([('', ['The <b>lower limit</b> is the smallest value and the <b>upper limit</b> is the largest value in each class interval.', f'Midpoint = {F("lower limit + upper limit", "2")}',
              f'Lower boundary = {F("upper limit of the previous class + lower limit of the class", "2")}', f'Upper boundary = {F("upper limit of the class + lower limit of the next class", "2")}'])], s, 1, 17))

data1 = [52, 47, 61, 55, 44, 58, 63, 49, 57, 53, 41, 66, 59, 50, 54, 68, 46, 56, 62, 51, 48, 60, 55, 57]
assert max(data1) == 68 and min(data1) == 41 and len(data1) == 24
cls1 = [(41 + 5 * i, 45 + 5 * i) for i in range(6)]
f1s = [sum(1 for v in data1 if a <= v <= b) for a, b in cls1]
assert sum(f1s) == 24 and f1s == [2, 5, 6, 6, 3, 2]
S(s, 'EXAMPLE 1', 'Constructing a frequency table',
  p('The data set shows the masses, to the nearest kg, of a group of Form 5 pupils.')
  + p(' &nbsp; '.join(str(v) for v in data1))
  + p('(a) Determine a suitable class interval so that the number of classes is 6. (b) Construct a frequency table and complete it with the lower limit, upper limit, midpoint, lower boundary and upper boundary.')
  + work([('(a)', ['The largest data value is 68 and the smallest data value is 41.', f'Size of each class interval = {F("68 − 41", "6")} = 4.5 ≈ 5'])], s, 1, 16),
  stack(table(['Mass (kg)', 'Frequency', 'Lower limit', 'Upper limit', 'Midpoint', 'Lower boundary', 'Upper boundary'],
              [[f'{a} – {b}', str(f), str(a), str(b), f'{(a + b) / 2:g}', str(a - 0.5), str(b + 0.5)] for (a, b), f in zip(cls1, f1s)], c, 14),
        note('Size of class interval = upper boundary − lower boundary = 45.5 − 40.5 = 5. Avoid using upper limit − lower limit (45 − 41 = 4, incorrect).', 'Remember:')))

f2 = [5, 9, 12, 6, 3]
cf2 = cum(f2)[1:]
assert cf2 == [5, 14, 26, 32, 35]
S(s, 'EXAMPLE 2', 'Cumulative frequency table',
  p('The cumulative frequency of a class interval is the sum of the frequency of that class interval and the total frequency of the previous classes.')
  + p('<b>EXAMPLE 2</b> Construct a cumulative frequency table from the frequency table of the ages of members of a club.')
  + note('The value 26 means there are 26 people aged 39 years and below.', 'Info:'),
  table(['Age', 'Frequency', 'Cumulative frequency'], [[f'{10 * (i + 1)} – {10 * (i + 1) + 9}', str(f), f'{cf2[i - 1]} + {f} = {cf2[i]}' if i else str(f)] for i, f in enumerate(f2)], c, 18))

f3 = [4, 12, 18, 26, 15, 5]
b3 = [59.5 + 10 * i for i in range(7)]
c3 = Ch((70, 20, 470, 300), 8, 30, 5, [(i, f'{59.5 + 10 * (i - 1):g}') for i in range(1, 8)], 'Number of cars', 'Speed (km h⁻¹)', u0=0)
c3.bars(f3, TR, 1).line([(0.5, 0)] + [(1.5 + i, f) for i, f in enumerate(f3)] + [(7.5, 0)], PK)
S(s, 'EXAMPLE 3', 'Histogram and frequency polygon',
  p('A <b>histogram</b> is a graphical representation of grouped data with adjacent bars; the height of each bar represents the frequency. A <b>frequency polygon</b> is constructed by joining the midpoints of each class at the top of each bar, including one class before the first class and after the last class with zero frequency.')
  + table(['Speed (km h⁻¹)', '60 – 69', '70 – 79', '80 – 89', '90 – 99', '100 – 109', '110 – 119'], [['Number of cars'] + [str(f) for f in f3]], c, 14)
  + note('Histograms and frequency polygons can only be constructed using continuous data.', 'Info:'),
  c3.svg('Histogram and frequency polygon of car speeds'))

f4 = [2, 5, 8, 4, 1]
c4 = Ch((70, 20, 470, 280), 7, 10, 2, [(i, f'{37 + 5 * i}') for i in range(7)], 'Number of participants', 'Midpoint, time (s)')
c4.line([(i, f) for i, f in enumerate([0] + f4 + [0])], GR)
assert sum(f4) == 20
S(s, 'EXAMPLE 4', 'Frequency polygon from a frequency table',
  steps(s, ['Find the midpoint of each class interval.', 'Add one class interval before the first class and after the last class with zero frequency.', 'Mark the midpoints with the corresponding frequencies.', 'Join each midpoint with straight lines.'])
  + table(['Time (s)', '35 – 39', '40 – 44', '45 – 49', '50 – 54', '55 – 59', '60 – 64', '65 – 69'], [['Number of participants', '0'] + [str(f) for f in f4] + ['0'], ['Midpoint'] + [str(37 + 5 * i) for i in range(7)]], c, 14),
  c4.svg('Frequency polygon of participants\' times'))


def mini(x, y, hs, col, lab):
    w = 14
    s_ = ''.join(f'<rect x="{x + i * w}" y="{y - h}" width="{w}" height="{h}" fill="{col}44" stroke="{col}" stroke-width="1.5"/>' for i, h in enumerate(hs))
    return s_ + L_((x - 4, y), (x + w * len(hs) + 4, y), MU, 1.5) + T_(x + w * len(hs) / 2, y + 16, lab, MU3, 12, 'middle', 600)


shp = mini(20, 90, [10, 25, 45, 60, 45, 25, 10], TR, 'Symmetrical (bell)') + mini(180, 90, [60, 50, 35, 22, 14, 8, 4], PK, 'Skewed to the right') + mini(340, 90, [4, 8, 14, 22, 35, 50, 60], GR, 'Skewed to the left') \
    + mini(20, 200, [35, 35, 35, 35, 35, 35, 35], AM, 'Uniform') + mini(180, 200, [8, 12, 18, 26, 36, 48, 62], PU, 'J-shaped') + mini(340, 200, [20, 45, 30, 15, 30, 48, 22], PA, 'Bimodal')
S(s, 'EXAMPLE 5', 'Shapes of data distribution',
  p('The shape of a data distribution is <b>symmetrical</b> if the shape and size of the distribution are almost the same when divided into left and right parts. The shape of a distribution is <b>skewed</b> if one end of the histogram is longer than the other end.')
  + work([('EXAMPLE 5', ['Two histograms represent the times taken by 25 runners in the 200 m and 400 m events. The 200 m histogram is uniform (range 24 s – 33 s) whereas the 400 m histogram is bell-shaped (range 52 s – 79 s).',
                                    '(a) Shape of distribution: 400 m is bell-shaped; 200 m is uniform.', '(b) The 400 m event has a wider dispersion because the difference in time is greater, that is 27 seconds (79 s − 52 s) compared to 9 seconds.'])], s, 1, 15),
  stack(f'<svg class="sl-svg" viewBox="0 15 500 220" role="img" aria-label="Bentuk-bentuk taburan">{shp}</svg>',
        note('The shape of a data distribution is not always perfect. Identify the shape of the distribution as a whole.', 'Remember:')))

fA = [2, 9, 14, 10, 6, 4, 3, 2]
fB = [1, 2, 3, 5, 8, 13, 12, 6]
assert sum(fA) == sum(fB) == 50
c6 = Ch((70, 20, 470, 290), 9, 15, 5, [(i, f'{82.5 + 35 * (i - 1):g}') for i in range(1, 9, 2)], 'Housing units', 'Midpoint of selling price (RM thousand)')
c6.line([(i, f) for i, f in enumerate([0] + fA + [0])], TR).line([(i, f) for i, f in enumerate([0] + fB + [0])], PK)
S(s, 'EXAMPLE 6', 'Comparing the dispersion of two frequency polygons',
  p('The frequency polygons show the selling prices of 50 housing units in two areas, A (blue) and B (pink), for the past six months. (a) State the shape of the distribution for both areas. (b) Compare the dispersion of the selling prices. (c) Which area might represent an urban area and a rural area?')
  + work([('Solution', ['(a) The distribution of prices in area A is skewed to the right whereas area B is skewed to the left.', '(b) The dispersion of the selling prices in both areas is almost the same even though the shapes of distribution are different.',
                                          '(c) Area A represents a rural area because most of its house prices are low; area B represents an urban area because most of its house prices are high.'])], s, 1, 15),
  c6.svg('Frequency polygons of house prices in areas A and B', T_(150, 40, 'A', TR, 16) + T_(400, 40, 'B', PK, 16)))

f7 = [3, 9, 16, 20, 10, 2]
bd7 = [99.5 + 50 * i for i in range(7)]
cf7 = cum(f7)
N7 = cf7[-1]
q7 = [interp(bd7, cf7, Fr(k * N7, 4)) for k in (1, 2, 3)]
assert N7 == 60 and [float(x) for x in q7] == [208.875, 254.5, 292.0]
c7 = Ch((70, 20, 470, 300), 6, 60, 10, [(i, f'{bd7[i]:g}') for i in range(7)], 'Cumulative frequency', 'Quantity of sugar (mg)')
c7.line([(i, f) for i, f in enumerate(cf7)], GR)
for k, qv in zip((1, 2, 3), q7):
    c7.read(k * 15, float((qv - Fr(199, 2)) / 50), AM, ['Q₁', 'Q₂', 'Q₃'][k - 1])
S(s, 'EXAMPLE 7', 'Constructing an ogive and determining quartiles',
  p('An <b>ogive</b> is an S-shaped cumulative frequency curve. Plot the cumulative frequencies against the corresponding upper boundaries, starting with one class before the first class with zero frequency.')
  + table(['Sugar (mg)', '100–149', '150–199', '200–249', '250–299', '300–349', '350–399'], [['Frequency'] + [str(f) for f in f7], ['Cumulative frequency'] + [str(x) for x in cf7[1:]]], c, 14)
  + work([('Solution (N = 60)', [f'Position of Q₁ = {F("1", "4")} × 60 = 15 → Q₁ ≈ 209 mg', f'Position of Q₂ = {F("1", "2")} × 60 = 30 → median ≈ 254.5 mg', f'Position of Q₃ = {F("3", "4")} × 60 = 45 → Q₃ ≈ 292 mg'])], s, 1, 15),
  stack(c7.svg('Ogive of sugar content in 60 types of drinks'), note('15 types of drinks contain less than or equal to 209 mg of sugar.', 'Info:')))

bd8 = [30.5 + 10 * i for i in range(7)]
cf8 = [0, 2, 8, 20, 36, 46, 50]
P10, P46, P92 = interp(bd8, cf8, 5), interp(bd8, cf8, 23), interp(bd8, cf8, 46)
at555 = cf8[2] + Fr(cf8[3] - cf8[2], 10) * 5
assert (float(P10), float(P46), float(P92)) == (45.5, 62.375, 80.5) and at555 == 14 and Fr(14, 50) * 100 == 28
c8 = Ch((70, 20, 470, 300), 6, 50, 10, [(i, f'{bd8[i]:g}') for i in range(7)], 'Cumulative frequency', 'Score')
c8.line([(i, f) for i, f in enumerate(cf8)], PU)
c8.read(5, 1.5, AM, 'P₁₀').read(23, float((P46 - Fr(605, 10)) / 10) + 3, AM, 'P₄₆').read(46, 5, PK, 'P₉₂')
S(s, 'EXAMPLE 8', 'Percentiles from an ogive',
  p('A <b>percentile</b> is a value that divides a set of data into 100 equal parts, represented by P₁, P₂, …, P₉₉. The ogive shows the intelligence test scores of 50 job candidates.')
  + p('(a) Find (i) P₁₀, (ii) P₄₆. (b) Only candidates who obtain the 92nd percentile and above are called for an interview. What is the minimum score? (c) What is the percentage of candidates who scored 55 and below?')
  + work([('Solution', [f'(a)(i) {F("10", "100")} × 50 = 5 → P₁₀ = 45.5', f'(ii) {F("46", "100")} × 50 = 23 → P₄₆ ≈ 62.4', f'(b) {F("92", "100")} × 50 = 46 → P₉₂ = 80.5. The minimum score is 80.5.',
                                          f'(c) From the ogive, 14 people scored 55.5 and below: {F("14", "50")} × 100% = 28%'])], s, 1, 15),
  stack(c8.svg('Ogive of intelligence test scores'), note('The 25th percentile is also known as the first quartile, the 50th percentile as the median and the 75th percentile as the third quartile.', 'Info:')))

# =====================================================================
# 7.2 SUKATAN SERAKAN
# =====================================================================
s = '7.2'
c = COL[s]
f9 = [5, 12, 22, 25, 10, 6]
bd9 = [399.5 + 100 * i for i in range(7)]
cf9 = cum(f9)
Q1_9, Q3_9 = interp(bd9, cf9, 20), interp(bd9, cf9, 60)
assert cf9[-1] == 80 and round(float(Q1_9), 1) == 613.1 and round(float(Q3_9), 1) == 783.5 and round(float(Q3_9 - Q1_9), 1) == 170.4 and 949.5 - 449.5 == 500
c9 = Ch((70, 20, 470, 300), 6, 80, 20, [(i, f'{bd9[i]:g}') for i in range(7)], 'Cumulative frequency', 'Mass (g)')
c9.line([(i, f) for i, f in enumerate(cf9)], PK)
c9.read(20, float((Q1_9 - Fr(3995, 10)) / 100), AM, 'Q₁').read(60, float((Q3_9 - Fr(3995, 10)) / 100), AM, 'Q₃')
S(s, 'EXAMPLE 9', 'Range and interquartile range',
  p('Pak Kassim recorded the masses of 80 mangoes picked from his orchard. Determine the range and interquartile range of the data.')
  + table(['Mass (g)', '400–499', '500–599', '600–699', '700–799', '800–899', '900–999'], [['Number of mangoes'] + [str(f) for f in f9]], c, 14)
  + work([('Solution', [f'Range = midpoint of the highest class − midpoint of the lowest class = {F("900 + 999", "2")} − {F("400 + 499", "2")} = 949.5 − 449.5 = 500 g',
                                          f'Position of Q₁ = {F("1", "4")} × 80 = 20 → Q₁ ≈ 613.1; position of Q₃ = {F("3", "4")} × 80 = 60 → Q₃ ≈ 783.5', 'Interquartile range = Q₃ − Q₁ = 783.5 − 613.1 = 170.4 g'])], s, 1, 15),
  stack(c9.svg('Ogive of the masses of mangoes'), note('The interquartile range is the difference in mass between the heaviest and the lightest mangoes for the middle 50% of the distribution.', 'Info:')))

mid10 = [154.5 + 10 * i for i in range(6)]
f10 = [3, 9, 18, 24, 14, 7]
sf, sfx, sfx2, mean, var, sd = stats(mid10, f10)
assert sf == 75 and float(sfx) == 13667.5 and float(sfx2) == 2502588.75 and f'{float(mean):.2f}' == '182.23' and f'{float(var):.2f}' == '158.86' and f'{sd:.2f}' == '12.60'
rows10 = [[f'{int(m - 4.5)} – {int(m + 4.5)}', str(f), f'{m:g}', d2(m * f).rstrip('0').rstrip('.'), d2(m * m).rstrip('0').rstrip('.'), d2(m * m * f).rstrip('0').rstrip('.')] for m, f in zip(mid10, f10)]
S(s, 'EXAMPLE 10', 'Variance and standard deviation of grouped data',
  formula(f'σ² = {F("Σ<i>fx</i>²", "Σ<i>f</i>")} − <i>x̄</i>² &nbsp;&nbsp; σ = {sq(F("Σ<i>fx</i>²", "Σ<i>f</i>") + " − <i>x̄</i>²")}', c)
  + p('(<i>x</i> = midpoint, <i>f</i> = frequency, <i>x̄</i> = mean). The table shows the volume of water (litres) used per day by 75 households. Calculate the variance and standard deviation.')
  + work([('Solution', [f'Min, <i>x̄</i> = {F("13 667.5", "75")} = 182.23 l', f'Variance, σ² = {F("2 502 588.75", "75")} − ({F("13 667.5", "75")})²', '= 158.86 l² (2 decimal places)', f'Standard deviation, σ = {sq("158.8622")} = 12.60 l'])], s, 1, 16),
  table(['Volume (l)', '<i>f</i>', '<i>x</i>', '<i>fx</i>', '<i>x</i>²', '<i>fx</i>²'], rows10 + [['', 'Σ<i>f</i> = 75', '', 'Σ<i>fx</i> = 13 667.5', '', 'Σ<i>fx</i>² = 2 502 588.75']], c, 13))

bd11 = [80, 90, 100, 110, 120, 130, 140, 150]
cf11 = [0, 4, 10, 18, 36, 70, 84, 90]
q11 = [interp(bd11, cf11, Fr(k * 90, 4)) for k in (1, 2, 3)]
assert [round(float(x), 1) for x in q11] == [112.5, 122.6, 129.3] and (q11[1] - q11[0]) > (q11[2] - q11[1])
c11 = Ch((70, 20, 470, 230), 7, 90, 30, [(i, str(bd11[i])) for i in range(8)], 'Cumulative frequency', 'Mass (g)')
c11.line([(i, f) for i, f in enumerate(cf11)], TR)
g = c11.g
Y0 = 310
uu = lambda v: g.X(float((Fr(v) - 80) / 10))
bx = L_((uu(80), Y0), (uu(q11[0]), Y0), PK, 2.5) + L_((uu(q11[2]), Y0), (uu(150), Y0), PK, 2.5) \
    + f'<rect x="{f1(uu(q11[0]))}" y="{Y0 - 20}" width="{f1(uu(q11[2]) - uu(q11[0]))}" height="40" fill="{PK}33" stroke="{PK}" stroke-width="2.5"/>' + L_((uu(q11[1]), Y0 - 20), (uu(q11[1]), Y0 + 20), PK, 3) \
    + L_((uu(80), Y0 - 12), (uu(80), Y0 + 12), PK, 2.5) + L_((uu(150), Y0 - 12), (uu(150), Y0 + 12), PK, 2.5)
for v, t in [(80, '80'), (q11[0], '112.5'), (q11[1], '122.6'), (q11[2], '129.3'), (150, '150')]:
    bx += T_(uu(v), Y0 + 34, t, MU3, 12)
S(s, 'EXAMPLE 11', 'Constructing and interpreting a box plot',
  p('A box plot displays data through five values: the minimum value, Q₁, median, Q₃ and the maximum value.')
  + bul(s, ['The median line is in the middle of the box and the whiskers are of equal length: symmetrical distribution.', 'The left part of the box is larger: distribution skewed to the left.', 'The right part of the box is larger: distribution skewed to the right.'])
  + work([('EXAMPLE 11', ['The ogive shows the masses of 90 guavas. Construct a box plot and state the shape of the distribution.', 'Minimum = 80, maximum = 150', f'Position of Q₁ = 22.5 → 112.5; Q₂ = 45 → 122.6; Q₃ = 67.5 → 129.3',
                                       'The data has a distribution skewed to the left because the left part of the box plot is larger than the right part.'])], s, 1, 15),
  c11.svg('Ogive and box plot of the masses of guavas', bx, 70))

mid12 = [13.2, 13.7, 14.2, 14.7, 15.2]
fA12, fB12 = [3, 6, 10, 13, 8], [8, 10, 9, 7, 6]
A = stats(mid12, fA12); B = stats(mid12, fB12)
assert A[0] == B[0] == 40 and float(A[3]) == 14.4125 and f'{A[5]:.2f}' == '0.59' and float(B[3]) == 14.1125 and f'{B[5]:.2f}' == '0.67'
assert float(A[1]) == 576.5 and float(A[2]) == 8322.75 and float(B[1]) == 564.5 and float(B[2]) == 7984.45
S(s, 'EXAMPLE 12', 'Comparing two sets of grouped data',
  p('A botanist sowed 40 samples of orchid seedlings from two hybrids, A and B. The table shows the diameters of the flowers of both hybrids. Based on the mean and standard deviation, determine the hybrid that produces larger and more consistent flowers.')
  + table(['Diameter (cm)', '13.0–13.4', '13.5–13.9', '14.0–14.4', '14.5–14.9', '15.0–15.4'], [['Hybrid A'] + [str(f) for f in fA12], ['Hybrid B'] + [str(f) for f in fB12], ['Midpoint, <i>x</i>'] + [str(m) for m in mid12]], c, 14),
  work([('Hybrid A', ['Σ<i>fx</i> = 576.5, Σ<i>fx</i>² = 8 322.75', f'<i>x̄</i> = {F("576.5", "40")} = 14.41 cm', f'σ = {sq(F("8 322.75", "40") + " − 14.4125²")} = 0.59 cm']),
        ('Hybrid B', ['Σ<i>fx</i> = 564.5, Σ<i>fx</i>² = 7 984.45', f'<i>x̄</i> = {F("564.5", "40")} = 14.11 cm', f'σ = {sq(F("7 984.45", "40") + " − 14.1125²")} = 0.67 cm']),
        ('Conclusion', ['Hybrid A produces larger flowers because its mean is larger (14.41 cm &gt; 14.11 cm) and more consistent flowers because its standard deviation is smaller (0.59 cm &lt; 0.67 cm).'])], s, 1, 16))

bd13 = [0.45, 0.95, 1.45, 1.95, 2.45, 2.95]
cf13 = [0, 5, 20, 50, 68, 80]
f13 = [cf13[i + 1] - cf13[i] for i in range(5)]
mid13 = [0.7, 1.2, 1.7, 2.2, 2.7]
R = stats(mid13, f13)
assert f13 == [5, 15, 30, 18, 12] and float(R[1]) == 144.5 and float(R[2]) == 285.35 and float(R[3]) == 1.80625 and f'{R[5]:.2f}' == '0.55'
c13 = Ch((70, 20, 470, 280), 5, 80, 20, [(i, f'{bd13[i]:g}') for i in range(6)], 'Cumulative frequency', 'Time (hours)')
c13.line([(i, f) for i, f in enumerate(cf13)], GR)
S(s, 'EXAMPLE 13', 'Solving problems involving measures of dispersion',
  p('The ogive shows the time (hours) taken by 80 customers to shop at a supermarket. (a) Construct a frequency table with classes 0.5 – 0.9, 1.0 – 1.4, 1.5 – 1.9, 2.0 – 2.4 and 2.5 – 2.9. (b) Estimate the mean and standard deviation.')
  ,
  c13.svg('Ogive of customers\' times at the supermarket'))

S(s, 'EXAMPLE 13 (continued)', 'Mean and standard deviation from an ogive',
  table(['Time (hours)', 'Frequency, <i>f</i>', 'Midpoint, <i>x</i>'], [[f'{0.5 + 0.5 * i:.1f} – {0.9 + 0.5 * i:.1f}', str(fq), str(m)] for i, (fq, m) in enumerate(zip(f13, mid13))], c, 16),
  work([('Understanding the problem', ['Determine the mean and standard deviation from the ogive.']), ('Planning a strategy', ['(a) Construct a frequency table from the ogive.', '(b) Calculate the mean and standard deviation using the formulae.']),
        ('Implementing the strategy', ['(a) Frequency = difference in cumulative frequencies: 5 − 0 = 5, 20 − 5 = 15, 50 − 20 = 30, 68 − 50 = 18, 80 − 68 = 12', '(b) Σ<i>f</i> = 80, Σ<i>fx</i> = 144.5, Σ<i>fx</i>² = 285.35',
                                   f'<i>x̄</i> = {F("144.5", "80")} = 1.81 hours; σ = {sq(F("285.35", "80") + " − 1.80625²")} = 0.55 hours']),
        ('Making a conclusion', ['The mean time is 1.81 hours and the standard deviation is 0.55 hours.'])], s, 1, 15))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'serakanterkumpul', 'slides_en.js')
HEAD = '/* Chapter 7 Form 5 notes (English DLP), following the Form 5 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
