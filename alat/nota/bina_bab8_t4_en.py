"""Bab 8 T4 Sukatan Serakan Data Tak Terkumpul: nota ikut buku teks (ayat buku, nombor dan nama ditukar).
SUBS lama dikekalkan (8.1.1, 8.2.1–8.2.4) dan digabung kepada 8.1 dan 8.2 melalui BAB.gabung."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "8.1.1", "name": "Dispersion", "col": "#38BDF8"}, {"no": "8.2.1", "name": "Range and Interquartile Range", "col": "#FB923C"}, {"no": "8.2.2", "name": "Variance and Standard Deviation", "col": "#F472B6"},
        {"no": "8.2.3", "name": "Box Plots", "col": "#A78BFA"}, {"no": "8.2.4", "name": "Effects of Changes and Comparisons", "col": "#34D399"}]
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


X = i('x')
SIG = 'σ'
XB = '<i>x̄</i>'


def SVh(inner, aria, h, y0=0):
    return f'<svg class="sl-svg" viewBox="0 {y0} 500 {h:.0f}" role="img" aria-label="{aria}">{inner}</svg>'


def med(v):
    v = sorted(v)
    n = len(v)
    return v[n // 2] if n % 2 else (v[n // 2 - 1] + v[n // 2]) / 2


def quart(v):
    v = sorted(v)
    n = len(v)
    lo, hi = v[:n // 2], v[(n + 1) // 2:]
    return med(lo), med(v), med(hi)


def nm(x):
    x = round(x, 4)
    return (str(int(x)) if x == int(x) else str(x)).replace('-', '−')


def var(v):
    m = sum(v) / len(v)
    return sum((a - m) ** 2 for a in v) / len(v)


assert quart([4, 4, 6, 8, 10, 13, 15, 16, 20, 22, 23]) == (6, 13, 20)  # semak kaedah buku


def numline(x0, x1, step, y, L=40, R=470, lab='', fs=14, sub=1):
    sx = (R - L) / (x1 - x0)
    X_ = lambda v: L + (v - x0) * sx
    o = GF.L((L - 10, y), (R + 10, y), MU3, 2.5)
    k = 0
    v = x0
    while v <= x1 + 1e-9:
        big = abs((v - x0) / step - round((v - x0) / step)) < 1e-9
        o += GF.L((X_(v), y - (6 if big else 3)), (X_(v), y + (6 if big else 3)), MU3, 2)
        if big:
            o += GF.T(X_(v), y + 20, nm(v), MU, fs)
        v = round(v + step / sub, 6)
    if lab:
        o += GF.T((L + R) / 2, y + 44, lab, TX, 15)
    return o, X_


def dotplot(data, x0, x1, step, y, lab='', col=TR, r=7, L=40, R=470, sub=1):
    o, X_ = numline(x0, x1, step, y, L, R, lab, sub=sub)
    cnt = {}
    for d in sorted(data):
        cnt[d] = cnt.get(d, 0) + 1
        o += f'<circle cx="{X_(d):.1f}" cy="{y - 4 - (2 * r + 3) * cnt[d] + r:.1f}" r="{r}" fill="{col}"/>'
    return o


def boxplot(mn_, q1, md, q3, mx, x0, x1, step, y, col=PU, L=40, R=470, h=50, lab=True):
    o, X_ = numline(x0, x1, step, y + h / 2 + 30, L, R)
    yc = y
    o += GF.L((X_(mn_), yc), (X_(q1), yc), col, 3) + GF.L((X_(q3), yc), (X_(mx), yc), col, 3)
    o += f'<rect x="{X_(q1):.1f}" y="{yc - h / 2:.1f}" width="{X_(q3) - X_(q1):.1f}" height="{h}" fill="{col}" fill-opacity="0.22" stroke="{col}" stroke-width="3"/>'
    o += GF.L((X_(md), yc - h / 2), (X_(md), yc + h / 2), col, 3)
    for v in (mn_, mx):
        o += GF.L((X_(v), yc - 12), (X_(v), yc + 12), col, 3)
    if lab:
        for v, t in [(mn_, 'Min'), (q1, 'Q₁'), (md, 'Q₂'), (q3, 'Q₃'), (mx, 'Max')]:
            o += GF.T(X_(v), yc - h / 2 - 14, t, AM, 14)
    return o


# =====================================================================
# 8.1 SERAKAN
# =====================================================================
s = '8.1.1'
c = COL[s]
J = [54, 61, 63, 46, 57, 49, 72, 68, 70, 65, 49, 52, 66, 50, 67, 78, 60, 64, 77, 71]
assert max(J) - min(J) == 32
SG = [3.2, 3.5, 4.0, 4.0, 4.4, 5.0, 5.0, 5.0, 5.6, 6.1, 6.6]
o = dotplot(SG, 3, 7, 1, 120, 'Length (cm)', TR, 7, sub=10)
S(s, 'CONCEPT', 'Meaning of dispersion',
  p('Measures of dispersion give an idea of how the values in a data set are distributed. The dispersion is small if the data set has a small range and vice versa.')
  + de(s, 'The measures of dispersion of data are quantitative measures such as range, interquartile range, variance and standard deviation.')
  + p('To see the dispersion of a data distribution, the difference between the largest observation and the smallest observation is taken into account. If the difference is large, the data are more widely dispersed.')
  + note('An observation is data or a finding obtained from an observation.', 'Info:'),
  stack(work([('EXAMPLE 1(a)', ['The mass, in kg, of 20 pupils:', ', '.join(map(str, J)), f'Difference in mass = {max(J)} kg − {min(J)} kg = 32 kg'])], s, 1, 16),
        SVh(o, 'Dot plot of insect lengths', 175, 0),
        work([('EXAMPLE 1(b)', ['The dot plot shows the lengths of several insect samples.', f'Difference = {SG[-1]} cm − {SG[0]} cm = {round(SG[-1] - SG[0], 1)} cm'])], s, 1, 16)))

M = [26, 28, 31, 33, 35, 35, 36, 37, 37, 38, 39, 39, 40, 40, 41, 42, 42, 42, 43, 43, 44, 45, 45, 46, 47, 47, 48, 48, 49, 49, 51, 52, 52, 53, 55, 56]
assert len(M) == 36
st = {}
for v in M:
    st.setdefault(v // 10, []).append(v % 10)
rows = [[str(k), ' '.join(map(str, st[k]))] for k in sorted(st)]
S(s, 'CONCEPT', 'Stem-and-leaf plots',
  p('A stem-and-leaf plot is a way to show the distribution of a data set. Through this plot, we can see whether the data tend towards one value, the value that occurs most often or the data that occur least.')
  + p('The data show the marks of 36 pupils in a test. We set the tens value as the <b>stem</b> and the units value as the <b>leaf</b>.')
  + p(', '.join(map(str, M)))
  + note('The leaf digits are arranged from the smallest value to the largest value.', 'Info:'),
  stack(table(['Stem', 'Leaf'], rows, c, 18, False), p('Key: 2 | 6 means 26'),
        p('The marks that occur most often are in the range 40 to 49.')))

Q = [0, 2, 4, 7, 6, 0, 5, 4, 1, 2, 3, 7, 7, 3, 5, 6, 7, 3, 8, 7]
assert len(Q) == 20 and max(Q) == 8 and min(Q) == 0 and max(set(Q), key=Q.count) == 7
S(s, 'CONCEPT', 'Dot plots',
  p('A dot plot is a statistical chart that contains dots plotted using a uniform scale. Each dot represents one observation.')
  + p('The following data show the scores of 20 pupils in a Biology quiz.')
  + p(', '.join(map(str, Q)))
  + bul(s, ['The highest observation is 8 and the lowest observation is 0.', 'The most pupils obtained a score of 7.'])
  + note('A dot plot is suitable to be used if the number of observations is not large.', 'Info:'),
  SVh(dotplot(Q, 0, 8, 1, 250, 'Score', TR, 9), 'Dot plot of Biology quiz scores', 310, 0))

SM = [10, 11, 11, 12, 12, 12, 13, 13, 13, 13, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15]
SS = [8, 9, 9, 10, 10, 10, 11, 11, 11, 11, 12, 12, 12, 13, 13, 13, 14, 14, 15, 15]
assert len(SM) == len(SS) == 20 and max(SS) - min(SS) == 7 and max(SM) - min(SM) == 5
o = dotplot(SM, 8, 15, 1, 150, 'Mathematics quiz scores', TR, 7) + dotplot(SS, 8, 15, 1, 360, 'Science quiz scores', PK, 7)
S(s, 'EXAMPLE 2', 'Comparing two data sets with dot plots',
  p('The dot plots show the scores of 20 pupils in a Mathematics quiz and a Science quiz. (a) Which data show a greater dispersion? (b) Which quiz has a higher difference in observations? (c) Which quiz has a better achievement?')
  + work([('Solution', ['(a) The dispersion of the Science quiz scores is greater because the difference in its observations is greater.', '(b) The Science quiz, that is 15 − 8 = 7.', '(c) The Mathematics quiz because most of the observations are concentrated on the right part of the dot plot.'])], s, 1, 17),
  stack(SVh(o, 'Two dot plots', 365, 55), note('Through dot plots, we can compare the shape, the dispersion of the dots, the frequency and the observations concentrated on the left or right for two data sets.', 'Info:')))

# =====================================================================
# 8.2.1 JULAT DAN JULAT ANTARA KUARTIL
# =====================================================================
s = '8.2.1'
c = COL[s]
D3 = [36, 25, 15, 28, 42, 27, 21]
sk = [2, 3, 4, 5, 6, 7, 8]
fk = [2, 5, 7, 11, 8, 4, 3]
assert max(D3) - min(D3) == 27
S(s, 'DEFINITION', 'Range',
  de(s, 'The range of a set of ungrouped data is the difference between the largest observation and the smallest observation.')
  + formula('Range = largest observation − smallest observation', c)
  + p('For example, a class that has a larger range of marks means the abilities of the pupils in the class are very different.')
  + work([('EXAMPLE 3', [f'Data set: {", ".join(map(str, D3))}', f'Range = {max(D3)} − {min(D3)} = 27'])], s, 1, 18),
  stack(p('<b>EXAMPLE 4</b> The table shows the scores of a group of pupils in a Chemistry quiz. Determine the range.'),
        table(['Score'] + list(map(str, sk)), [['Number of pupils'] + list(map(str, fk))], c, 17),
        work([('Solution', ['Smallest observation = 2, largest observation = 8', 'Range = 8 − 2 = 6'])], s, 1, 18)))

A = [3, 3, 5, 8, 10, 12, 15, 17, 19, 21, 24]
B = [10, 13, 13, 16, 18, 19, 19, 20, 23]
C_ = [2.2, 2.4, 2.4, 2.5, 2.7, 2.9, 3.1, 3.3]
qa, qb, qc = quart(A), quart(B), quart(C_)
assert qa == (5, 12, 19) and qb == (13, 18, 19.5) and qc == (2.4, 2.6, 3.0)
S(s, 'DEFINITION', 'Interquartile range',
  p(f'When the data are arranged in ascending order, the first quartile, Q₁ is the value at the first {F(1, 4)} position and the third quartile, Q₃ is the value at the {F(3, 4)} position of the whole data arrangement.')
  + steps(s, ['Arrange the data in ascending order.', 'Determine the median of the data.', 'Divide the data into the part before the median and the part after the median.', 'Q₁ is the data in the middle of the part before the median; Q₃ is the data in the middle of the part after the median.']),
  stack(formula('Interquartile range = Q₃ − Q₁', c), work([('EXAMPLE 5', [f'(a) {", ".join(map(str, A))}', 'Median = 12, Q₁ = 5, Q₃ = 19', 'Interquartile range = 19 − 5 = 14',
                            f'(b) {", ".join(map(str, B))}', 'Median = 18, Q₁ = (13 + 13) ÷ 2 = 13, Q₃ = (19 + 20) ÷ 2 = 19.5', 'Interquartile range = 19.5 − 13 = 6.5',
                            f'(c) {", ".join(map(str, C_))}', 'Median = (2.5 + 2.7) ÷ 2 = 2.6, Q₁ = 2.4, Q₃ = (2.9 + 3.1) ÷ 2 = 3.0', 'Interquartile range = 3.0 − 2.4 = 0.6'])], s, 1, 15),
        note('If the number of data is even, take the mean of the two data in the middle positions.', 'Tips:')))

sk6 = [1, 2, 3, 4, 5, 6, 7]
f6 = [4, 6, 7, 9, 11, 3, 4]
n6 = sum(f6)
cum = [sum(f6[:k + 1]) for k in range(7)]
data6 = [x for x, f in zip(sk6, f6) for _ in range(f)]
q1_6, q3_6 = data6[n6 // 4 - 1], data6[3 * n6 // 4 - 1]
assert n6 == 44 and (q1_6, q3_6) == (3, 5)
S(s, 'EXAMPLE 6', 'Interquartile range from frequency tables',
  p('Determine the interquartile range for the following frequency table.')
  + table(['Score'] + list(map(str, sk6)), [['Frequency'] + list(map(str, f6)), ['Cumulative frequency'] + list(map(str, cum))], c, 17, rvrows=(1,))
  + work([('Solution', [f'Total frequency = {n6}', f'Q₁ = ({F(1, 4)} × 44)th observation = 11th observation → score 3', f'Q₃ = ({F(3, 4)} × 44)th observation = 33rd observation → score 5', 'Interquartile range = 5 − 3 = 2'])], s, 1, 18),
  note('The cumulative frequency is determined by adding the frequency of a data to all the frequencies of the data before it. The 11th observation lies in C11 – C17 (score 3) and the 33rd observation in C27 – C37 (score 5).', 'Info:'))

# =====================================================================
# 8.2.2 VARIANS DAN SISIHAN PIAWAI
# =====================================================================
s = '8.2.2'
c = COL[s]
V7 = [3, 5, 6, 6, 10]
assert sum(V7) / 5 == 6 and var(V7) == 5.2 and sum(a * a for a in V7) == 206
S(s, 'DEFINITION', 'Variance and standard deviation',
  p('Variance and standard deviation are measures of dispersion that are often used in statistics.')
  + de(s, 'Variance is the mean of the squares of the differences between the data and the mean. Standard deviation is the square root of the variance and measures the dispersion of the data about the mean, with the same unit as the data.')
  + formula(f'{SIG}² = {F(f"Σ({X} − {XB})²", i("N"))} or {SIG}² = {F(f"Σ{X}²", i("N"))} − {XB}²', c)
  + formula(f'{SIG} = √variance', c),
  stack(p(f'<b>EXAMPLE 7</b> Determine the variance of the data set 3, 5, 6, 6, 10.'),
        work([('Solution', [f'{XB} = {F("3 + 5 + 6 + 6 + 10", 5)} = 6', f'{SIG}² = {F("(3 − 6)² + (5 − 6)² + (6 − 6)² + (6 − 6)² + (10 − 6)²", 5)}', f'= {F(26, 5)} = 5.2']),
              ('Alternative method', [f'Σ{X}² = 3² + 5² + 6² + 6² + 10² = 206', f'{SIG}² = {F(206, 5)} − 6² = 5.2'])], s, 1, 16)))

V8 = [4, 6, 7, 7, 9, 12, 14, 15, 15, 21]
m8 = sum(V8) / 10
sx2 = sum(a * a for a in V8)
v8 = sx2 / 10 - m8 ** 2
sd8 = math.sqrt(v8)
assert m8 == 11 and sx2 == 1462 and abs(v8 - 25.2) < 1e-9
S(s, 'EXAMPLE 8', 'Standard deviation',
  p(f'Determine the standard deviation of the data set {", ".join(map(str, V8))}.')
  + work([('Solution', [f'{XB} = {F(sum(V8), 10)} = 11', f'Σ{X}² = 4² + 6² + 7² + … + 21² = {sx2:,}'.replace(',', ' '), f'{SIG}² = {F(sx2, 10)} − 11² = 146.2 − 121 = 25.2',
                            f'{SIG} = √25.2 = {sd8:.3f}'])], s, 1, 18)
  + note(f'{SIG} is the symbol for standard deviation and {XB} is the symbol for mean.', 'Info:'),
  table([f'{X}', f'{X}²'], [[str(a), str(a * a)] for a in V8] + [[f'Σ{X} = 110', f'Σ{X}² = 1 462']], c, 16))

xb9 = [0, 1, 2, 3, 4]
f9 = [2, 6, 7, 3, 2]
n9 = sum(f9)
sfx = sum(a * b for a, b in zip(xb9, f9))
sfx2 = sum(a * a * b for a, b in zip(xb9, f9))
m9 = sfx / n9
v9 = sfx2 / n9 - m9 ** 2
assert n9 == 20 and sfx == 37 and sfx2 == 93 and abs(v9 - 1.2275) < 1e-9
S(s, 'EXAMPLE 9', 'Variance and standard deviation from tables',
  p('The table shows the number of books read by a group of pupils in a month. Calculate the variance and standard deviation.')
  + table(['Number of books, <i>x</i>'] + list(map(str, xb9)), [['Number of pupils, <i>f</i>'] + list(map(str, f9))], c, 17)
  + formula(f'{SIG}² = {F(f"Σ{i("f")}{X}²", f"Σ{i("f")}")} − {XB}², where {XB} = {F(f"Σ{i("f")}{X}", f"Σ{i("f")}")}', c),
  work([('Solution', [f'Σ{i("f")} = 20', f'Σ{i("f")}{X} = 2(0) + 6(1) + 7(2) + 3(3) + 2(4) = 37', f'{XB} = {F(37, 20)} = 1.85', f'Σ{i("f")}{X}² = 2(0)² + 6(1)² + 7(2)² + 3(3)² + 2(4)² = 93',
                          f'{SIG}² = {F(93, 20)} − 1.85² = 4.65 − 3.4225 = 1.2275', f'{SIG} = √1.2275 = {math.sqrt(v9):.4f}'])], s, 1, 17))

# =====================================================================
# 8.2.3 PLOT KOTAK
# =====================================================================
s = '8.2.3'
c = COL[s]
BC = [42, 47, 51, 55, 58, 60, 62, 65, 68, 70, 71, 74, 78, 82, 88]
q1, md, q3 = quart(BC)
assert (q1, md, q3) == (55, 65, 74)
o = boxplot(min(BC), q1, md, q3, max(BC), 40, 90, 10, 110, PU)
S(s, 'CONCEPT', 'Box plots',
  p('A box plot is a way to display the distribution of a data set based on five values, namely the minimum value, the first quartile, the median, the third quartile and the maximum value. A box plot can show whether a data set is symmetrical about the median.')
  + p(f'The data show the marks of 15 pupils in a Chinese Language test: {", ".join(map(str, BC))}')
  + table(['Minimum value', 'Q₁', 'Median', 'Q₃', 'Maximum value'], [[str(min(BC)), str(q1), str(md), str(q3), str(max(BC))]], c, 17)
  + note('A box plot is constructed above a number line. A box plot can also be drawn vertically.', 'Info:'),
  stack(SVh(o, 'Box plot of test marks', 200, 50), p(f'Interquartile range = {q3} − {q1} = {q3 - q1}; range = {max(BC)} − {min(BC)} = {max(BC) - min(BC)}')))

o1 = boxplot(15, 32, 50, 63, 82, 10, 90, 10, 70, PU)
o2 = boxplot(0, 6, 12, 22, 36, 0, 40, 5, 250, GR)
S(s, 'EXAMPLE 12', 'Interpreting box plots',
  p('For each box plot, state (i) the median, (ii) the first quartile, (iii) the third quartile, (iv) the interquartile range, (v) the minimum value, (vi) the maximum value, (vii) the range.')
  + table(['', '(a)', '(b)'], [['(i) Median', '50', '12'], ['(ii) Q₁', '32', '6'], ['(iii) Q₃', '63', '22'], ['(iv) Interquartile range', '63 − 32 = 31', '22 − 6 = 16'], ['(v) Minimum value', '15', '0'], ['(vi) Maximum value', '82', '36'], ['(vii) Range', '82 − 15 = 67', '36 − 0 = 36']], c, 16),
  SVh(o1 + o2 + GF.T(20, 70, '(a)', TX, 17) + GF.T(20, 250, '(b)', TX, 17), 'Two box plots', 330, 20))

# =====================================================================
# 8.2.4 KESAN PERUBAHAN DAN PERBANDINGAN
# =====================================================================
s = '8.2.4'
c = COL[s]
D10 = [12, 13, 13, 15, 19, 22, 23, 23, 26, 45]
q = quart(D10)
assert q[0] == 13 and q[2] == 23 and max(D10) - min(D10) == 33
S(s, 'EXAMPLE 10', 'Advantages and disadvantages of measures of dispersion',
  bul(s, ['The <b>range</b> is the simplest measure of dispersion to calculate, but it does not give a good picture of how the data are distributed.', 'The <b>interquartile range</b> is more suitable if there are outliers or extreme values.',
            'The <b>standard deviation</b> is usually used to compare two data sets. A small standard deviation shows the data are dispersed close to the mean; a large one shows the data are dispersed far from the mean.'])
  + p(f'<b>EXAMPLE 10</b> Calculate the range and interquartile range of the data set {", ".join(map(str, D10))}. Determine the more suitable measure of dispersion.'),
  work([('Solution', ['Range = 45 − 12 = 33', 'Q₁ = 13, Q₃ = 23', 'Interquartile range = 23 − 13 = 10', 'The interquartile range is more suitable because there is an outlier, 45.'])], s, 1, 18))

Ak = [75, 68, 80, 62, 70]
Bk = [72, 70, 74, 69, 70]
sa, sb = math.sqrt(var(Ak)), math.sqrt(var(Bk))
assert sum(Ak) == sum(Bk) == 355 and sb < sa
S(s, 'EXAMPLE 11', 'Comparing two data sets with standard deviation',
  p('The table shows the marks of two pupils in 5 Physics tests. One of the pupils will be chosen to represent the school in a Physics quiz competition. Determine who is eligible to be chosen and give your justification.')
  + table(['Pupil', 'Test 1', 'Test 2', 'Test 3', 'Test 4', 'Test 5'], [['Hafiz'] + list(map(str, Ak)), ['Kumar'] + list(map(str, Bk))], c, 17),
  stack(work([('Solution', ['Mean of both pupils = 355 ÷ 5 = 71', f'Hafiz: {SIG} = {sa:.3f}', f'Kumar: {SIG} = {sb:.3f}', 'Kumar is chosen because the standard deviation of his marks is lower, that is his achievement is more consistent.'])], s, 1, 18)
  , note('The standard deviation can be calculated with a scientific calculator (SD mode).', 'Tips:')))

base = [5, 8, 3, 4, 1]
add = [a + 5 for a in base]
mul = [a * 2 for a in base]
assert abs(var(add) - var(base)) < 1e-9 and abs(var(mul) - 4 * var(base)) < 1e-9
S(s, 'CONCEPT', 'Effects of data changes on dispersion',
  table(['Change in data', 'Range, interquartile range, standard deviation', 'Variance'],
        [[f'Each data is added or subtracted by a constant {i("k")}', 'Unchanged', 'Unchanged'], [f'Each data is multiplied or divided by a constant {i("k")}', f'Multiplied or divided by {i("k")}', f'Multiplied or divided by {i("k")}²'],
         ['There is an outlier', 'The range and standard deviation increase significantly', 'Increases'], ['A value is removed or added', 'May change, depending on the value', 'May change']], c, 16, False),
  work([('Example', [f'Original data set: 5, 8, 3, 4, 1 → range = 7, {SIG}² = {nm(var(base))}', f'Add 5: 10, 13, 8, 9, 6 → range = 7, {SIG}² = {nm(var(add))}', f'Multiply by 2: 10, 16, 6, 8, 2 → range = 14, {SIG}² = {nm(var(mul))} = 2² × {nm(var(base))}'])], s, 1, 18))

D13 = [3, 5, 6, 6, 8, 10, 11, 11]
def msd(d):
    m_ = sum(d) / len(d)
    return m_, math.sqrt(sum(x * x for x in d) / len(d) - m_ * m_)
r13 = [msd(D13), msd(D13[1:]), msd(sorted(D13 + [7])), msd(D13 + [18])]
assert [f'{a:.3f}/{b:.3f}' for a, b in r13] == ['7.500/2.784', '8.143/2.356', '7.444/2.629', '8.667/4.216']
S(s, 'EXAMPLE 13', 'Effects of removing or adding data',
  p(f'Given the data set 3, 5, 6, 6, 8, 10, 11, 11. Calculate the standard deviation of this data set. Hence calculate the new standard deviation when (a) 3 is removed, (b) 7 is added, (c) 18 is added.')
  + work([('Original data set', [f'Min = {F("60", "8")} = 7.5; {SIG} = √({F("Σ<i>x</i>²", "8")} − 7.5²) = 2.784'])], s, 1, 17),
  work([('(a) 3 is removed', ['New mean = 8.143; new σ = 2.356', 'A value far from the mean is removed: the standard deviation becomes smaller.']),
        ('(b) 7 is added', ['New mean = 7.444; new σ = 2.629', 'A value close to the mean is added: the standard deviation becomes smaller.']),
        ('(c) 18 is added', ['New mean = 8.667; new σ = 4.216', 'A value far from the mean is added: the standard deviation becomes larger.'])], s, 1, 16))

def msdf(xs, fs):
    n_ = sum(fs); m_ = sum(x * f for x, f in zip(xs, fs)) / n_
    return m_, math.sqrt(sum(x * x * f for x, f in zip(xs, fs)) / n_ - m_ * m_)
fA14, fB14 = [4, 2, 8, 2, 4], [1, 4, 10, 4, 1]
a14, b14 = msdf([5, 6, 7, 8, 9], fA14), msdf([5, 6, 7, 8, 9], fB14)
assert sum(fA14) == sum(fB14) == 20 and f'{a14[0]:.1f}/{a14[1]:.3f}' == '7.0/1.342' and f'{b14[0]:.1f}/{b14[1]:.3f}' == '7.0/0.894'
S(s, 'EXAMPLE 14', 'Comparing two data sets from frequency tables',
  p('The table shows the time taken by 20 workers from two factories to complete a task. Calculate the mean and standard deviation. Hence determine which factory\'s workers are more efficient. Give your justification.')
  + table(['Time (hours)', '5', '6', '7', '8', '9'], [['Factory A'] + [str(v) for v in fA14], ['Factory B'] + [str(v) for v in fB14]], c, 17),
  work([('Factory A', [f'Min = {F("(5 × 4) + (6 × 2) + (7 × 8) + (8 × 2) + (9 × 4)", "20")} = 7.0', f'{SIG} = 1.342']), ('Factory B', [f'Min = {F("(5 × 1) + (6 × 4) + (7 × 10) + (8 × 4) + (9 × 1)", "20")} = 7.0', f'{SIG} = 0.894']),
        ('Conclusion', ['The workers from Factory B are more efficient because their standard deviation is smaller, that is the time to complete the task is more consistent.'])], s, 1, 16))

sxA, sxB = 20 * 50, 15 * 54
sx2A, sx2B = 20 * (3 + 50 ** 2), 15 * (2 + 54 ** 2)
n, sx, s2 = 35, sxA + sxB, sx2A + sx2B
vv = s2 / n - (sx / n) ** 2
assert (sxA, sxB, sx2A, sx2B, sx, s2) == (1000, 810, 50060, 43770, 1810, 93830) and f'{sx / n:.3f}' == '51.714' and f'{math.sqrt(vv):.3f}' == '2.548'
S(s, 'EXAMPLE 15', 'Solving problems on measures of dispersion',
  p('The table shows information on the masses of two groups of pupils. All the pupils from groups A and B will be combined. Determine the standard deviation of the masses of the combined group of pupils.')
  + table(['Group', 'Number of pupils', 'Min', 'Variance'], [['A', '20', '50', '3'], ['B', '15', '54', '2']], c, 17),
  work([('Understanding the problem', ['Calculate the standard deviation of the combined masses of the two groups of pupils.']),
        ('Planning a strategy', [f'Identify Σ{X} and Σ{X}² for both groups, then calculate Σ{X} and Σ{X}² for the combination.']),
        ('Implementing the strategy', [f'A: 50 = {F(f"Σ{X}", "20")} → Σ{X} = 1 000; 3 = {F(f"Σ{X}²", "20")} − 50² → Σ{X}² = 50 060', f'B: 54 = {F(f"Σ{X}", "15")} → Σ{X} = 810; 2 = {F(f"Σ{X}²", "15")} − 54² → Σ{X}² = 43 770',
                                   f'Total Σ{X} = 1 810; total Σ{X}² = 93 830; mean = {F("1 810", "35")} = 51.714', f'{SIG} = √({F("93 830", "35")} − 51.714²) = √6.490 = 2.548']),
        ('Conclusion', ['The new standard deviation is 2.548.'])], s, 1, 15))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'serakan', 'slides_en.js')
HEAD = '/* Nota Bab 8 ikut buku teks Matematik T4 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
