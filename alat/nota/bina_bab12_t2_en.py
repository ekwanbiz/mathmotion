"""Bab 12 T2 Measures of Central Tendencies (ENGLISH / DLP): terjemahan nota BM (bina_bab12_t2.py)."""
import os, math, sys, random
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
import statrajah as SR
from graf import TR, PA, PU, AM, PK, GR, MU3, TX, mn

SUBS = [{"no": "12.1.1", "name": "Mode, Median and Mean", "col": "#38BDF8"}, {"no": "12.1.2", "name": "Effect of Changing Data", "col": "#FB923C"},
        {"no": "12.1.3", "name": "Grouped Data", "col": "#A78BFA"}, {"no": "12.1.4", "name": "Choosing a Measure", "col": "#34D399"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()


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
            + f'font-size:{fs}px;line-height:1.5">' + ''.join(out) + '</div>')


def formula(html, c):
    return f'<div style="display:inline-block;margin:6px 0;padding:10px 18px;border:2px solid {c};border-radius:14px;background:#131C2E;font-size:21px;font-weight:700">{html}</div>'


def table(head, rows, c, fs=18, rvrows=(), hl=None, center=True):
    al = 'center' if center else 'left'
    th = ''.join(f'<th style="padding:7px 10px;text-align:{al};font-size:{fs - 2}px;color:{c};border:1px solid #22304A;background:#0E1626">{h}</th>' for h in head)
    tb = ''
    for i, r in enumerate(rows):
        cls = ' class="rv"' if i in rvrows else ''
        tb += f'<tr{cls}>' + ''.join(f'<td style="padding:6px 10px;text-align:{al};font-size:{fs}px;font-weight:600;border:1px solid #22304A{";color:" + c if hl and (i, j) in hl else ""}">{x}</td>' for j, x in enumerate(r)) + '</tr>'
    return f'<div class="sl-table" style="width:100%"><table style="width:100%;border-collapse:collapse;background:#131C2E"><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'


def htable(rows, c, fs=18):
    """jadual mendatar: setiap baris (label, nilai...)."""
    out = ''
    for lb, *vals in rows:
        out += f'<tr><th style="padding:6px 10px;font-size:{fs - 1}px;color:{c};border:1px solid #22304A;background:#0E1626;text-align:left">{lb}</th>' + ''.join(f'<td style="padding:6px 10px;text-align:center;font-size:{fs}px;font-weight:600;border:1px solid #22304A">{v}</td>' for v in vals) + '</tr>'
    return f'<div class="sl-table" style="width:100%"><table style="width:100%;border-collapse:collapse;background:#131C2E">{out}</table></div>'


def stack(*xs):
    return '<div style="width:100%;display:flex;flex-direction:column;gap:12px;align-self:flex-start">' + ''.join(xs) + '</div>'


def SV(inner, aria):
    return GF.svg(inner, aria)


def d2(x):
    return f'{round(float(x) + 1e-12, 2):.2f}'


def median(xs):
    xs = sorted(xs); n = len(xs)
    return xs[n // 2] if n % 2 else Fr(xs[n // 2 - 1] + xs[n // 2], 2)


def RM(v):
    return f'RM{v:.2f}'


# =====================================================================
# 12.1.1 MOD, MEDIAN DAN MIN
# =====================================================================
s = '12.1.1'
c = COL[s]
S(s, 'DEFINITION', 'Measures of central tendencies',
  de(s, 'A measure of central tendency is a measure that can show the position of a group of data and describe the information of the whole data with only one value.')
  + p('This process is suitable using measures of central tendencies. The three types of <b>measures of central tendencies</b> are the mean, median and mode.')
  + note('Frequency is the number of times an item appears in a set of data. A frequency table is a table that lists each data item and the frequency of the item.', 'Recall:'),
  cards(card('MODE', 'The most frequent value', 'the value with the highest frequency', TR),
        card('MEDIAN', 'The value in the middle', 'data arranged in ascending or descending order', PK),
        card('MEAN', 'Sum of data values ÷ number of data', 'average value', GR)))

d1a = [6, 7, 3, 6, 8, 6, 7]
assert d1a.count(6) == 3
S(s, 'EXAMPLE 1', 'Mode',
  de(s, 'The <b>mode</b> of a set of data is the value with the <b>highest frequency</b>.')
  + p('Sometimes there are two modes in a set of data when the highest frequencies are the same. A set of data is said to have no mode when all the frequencies in the set of data are the same.')
  + p('<b>EXAMPLE 1</b> State the mode of each of the following sets of data.')
  + bul(s, ['(a) 6, 7, 3, 6, 8, 6, 7', '(b) <i>P</i>, <i>Q</i>, <i>R</i>, <i>Q</i>, <i>S</i>, <i>Q</i>, <i>R</i>, <i>Q</i>', '(c) Milo, Tea, Milo, Coffee, Tea, Milo, Coffee, Tea', '(d) 3, 5, 7, 9, 11']),
  work([('(a)', ['6 has the highest frequency, which is 3', 'Mode = 6']), ('(b)', ['<i>Q</i> has the highest frequency, which is 4', 'Mode = <i>Q</i>']),
        ('(c)', ['Milo and Tea have the highest frequency, which is 3', 'Mode = Milo and Tea']), ('(d)', ['No number is repeated', 'No mode'])], s))

o = '<rect x="20" y="40" width="460" height="90" rx="14" fill="#131C2E" stroke="#22304A" stroke-width="2"/>'
o += GF.T(250, 70, 'Median', AM, 20) + GF.T(250, 100, 'Data arranged in ascending or descending order', TX, 15)
o += GF.arrow((160, 130), (110, 190), MU3) + GF.arrow((340, 130), (390, 190), MU3)
o += GF.T(120, 160, 'Number of data', MU3, 13, 'end') + GF.T(380, 160, 'Number of data', MU3, 13, 'start')
o += '<rect x="20" y="195" width="200" height="56" rx="12" fill="#131C2E" stroke="#38BDF8" stroke-width="2"/><rect x="280" y="195" width="200" height="56" rx="12" fill="#131C2E" stroke="#F472B6" stroke-width="2"/>'
o += GF.T(120, 223, 'Even', TR, 19) + GF.T(380, 223, 'Odd', PK, 19)
o += GF.arrow((120, 251), (120, 300), MU3) + GF.arrow((380, 251), (380, 300), MU3)
o += GF.T(120, 330, 'Average of the two data values', TX, 16) + GF.T(120, 354, 'in the middle', TX, 16) + GF.T(380, 330, 'The data value', TX, 16) + GF.T(380, 354, 'in the middle', TX, 16)
S(s, 'DEFINITION', 'Median',
  de(s, 'The <b>median</b> of a set of data with an odd number of data is the value in the <b>middle</b>, while the median of a set of data with an even number of data is the average of the two numbers in the middle of the data arranged in ascending or descending order.')
  + note('Another method to determine the median is by eliminating data on the left and right in pairs (ascending or descending).', 'Tips:'),
  SV(o, 'Flow chart to determine the median for an even and an odd number of data'))

d3 = [0, 3, 2, 4, 1, 5, 2, 4, 3, 2]
d4a, d4b = [5, 8, 3, 6, 5, 9, 7, 4, 2], [32, 30, 25, 27, 28, 25, 29, 28]
assert median(d3) == Fr(5, 2) and median(d4a) == 5 and median(d4b) == 28
S(s, 'EXAMPLE 2', 'Determining the median',
  p('The data below are the pocket money of five pupils to school every day. Determine the median. &nbsp; RM6 &nbsp; RM9 &nbsp; RM4 &nbsp; RM8 &nbsp; RM6')
  + work([('', ['Arrange the data in ascending order: 4 &nbsp;6 &nbsp;<b>6</b> &nbsp;8 &nbsp;9', 'Mark the data in the middle. Median = RM6'])], s, 1, 18)
  + p('<b>EXAMPLE 3</b> The data below show the total number of goals scored by team Rusa in 10 games. Determine the median. &nbsp; 0 &nbsp; 3 &nbsp; 2 &nbsp; 4 &nbsp; 1 &nbsp; 5 &nbsp; 2 &nbsp; 4 &nbsp; 3 &nbsp; 2')
  + work([('', ['Arrange the data in ascending order: 0 &nbsp;1 &nbsp;2 &nbsp;2 &nbsp;<b>2</b> &nbsp;<b>3</b> &nbsp;3 &nbsp;4 &nbsp;4 &nbsp;5', f'Mark the data in the middle. Calculate the average of the two numbers: {fr("2 + 3", 2)} = 2.5', 'Median = 2.5'])], s, 1, 17),
  work([('EXAMPLE 4', ['Determine the median of each of the following sets of data.', '(a) 5, 8, 3, 6, 5, 9, 7, 4, 2 &nbsp; (b) 32, 30, 25, 27, 28, 25, 29, 28']),
        ('(a)', ['Arrange the data in ascending order.', '<s>2</s>, <s>3</s>, <s>4</s>, <s>5</s>, <b>5</b>, <s>6</s>, <s>7</s>, <s>8</s>, <s>9</s>', 'Median = 5']),
        ('(b)', ['Arrange the data in ascending order.', '<s>25</s>, <s>25</s>, <s>27</s>, <b>28</b>, <b>28</b>, <s>29</s>, <s>30</s>, <s>32</s>', f'Median = {fr("28 + 28", 2)} = 28'])], s, 1, 18))

# median daripada jadual kekerapan
f5a, f5b = [3, 2, 5, 1], [3, 3, 4, 2]
S(s, 'EXAMPLE 5', 'Median from a frequency table',
  p(f'<i>n</i> is the total frequency. If <i>n</i> is odd, the median is the data at the ({fr("<i>n</i> + 1", 2)})th position. If <i>n</i> is even, the median is the average of the data at the ({fr("<i>n</i>", 2)})th and ({fr("<i>n</i>", 2)} + 1)th positions.')
  + p('(a) The table shows the time taken by 11 groups of pupils to build a rocket model in a Science activity. Determine the median.')
  + htable([('Time (minutes)', 10, 20, 30, 40), ('Frequency', *f5a), ('Position of data', '1 - 3', '4 - 5', '<b>6</b> - 10', '11')], c, 17)
  + work([('', [f'Total frequency = 11. Median = the ({fr("11 + 1", 2)})th data = the 6th data', 'The 6th data is 30, so the median = 30.'])], s, 1, 17),
  stack(p('(b) The table shows the time taken to answer a crossword puzzle by 12 groups of pupils.'),
        htable([('Time (minutes)', 15, 25, 35, 45), ('Frequency', *f5b), ('Position of data', '1 - 3', '4 - <b>6</b>', '<b>7</b> - 10', '11 - 12')], c, 17),
        work([('', ['Total frequency = 12', f'Median = Average of the [({fr(12, 2)})th and ({fr(12, 2)} + 1)th] data', '= Average of the 6th and 7th data', f'= {fr("6th data + 7th data", 2)} = {fr("25 + 35", 2)} = 30'])], s, 1, 18)))

# CONTOH 6 plot titik & carta palang
o = GF.box(14, 14, 472, 200) + GF.box(14, 228, 472, 228) + GF.T(30, 36, '1.', c, 16, 'start') + GF.T(30, 250, '2.', c, 16, 'start')
o += SR.dotplot(100, 400, 170, [2, 3, 4, 3, 1], ['1', '2', '3', '4', '5'], TR, r=6)
o += SR.barchart((100, 270, 420, 410), ['1', '2', '3', '4', '5'], [3, 5, 4, 2, 2], 6, 1, 'Frequency', 'Number of food coupons sold', fs=12)
dp = [1] * 2 + [2] * 3 + [3] * 4 + [4] * 3 + [5]
bc = [1] * 3 + [2] * 5 + [3] * 4 + [4] * 2 + [5] * 2
assert median(dp) == 3 and median(bc) == Fr(5, 2)
S(s, 'EXAMPLE 6', 'Median from data representations',
  p('Calculate the median for the situations on the side.')
  + p('1. The dot plot shows the total number of pupils visiting the library in five days.')
  + work([('', [f'Total frequency = 13 (odd). Median = the ({fr("13 + 1", 2)})th data = the 7th data = 3'])], s, 1, 17)
  + p('2. The bar chart shows the number of food coupons sold by the class teacher of Form 2 Cemerlang in conjunction with Co-curriculum Day.')
  + work([('', ['Total frequency = 16 (even). Median = Average of the 8th and 9th data', f'= {fr("8th data + 9th data", 2)} = {fr("2 + 3", 2)} = 2.5'])], s, 1, 17),
  SV(o, 'Dot plot of library attendance and bar chart of food coupons'))

# MIN
j7 = [312.40, 405.00, 288.60, 450.20, 343.80]
assert abs(sum(j7) - 1800) < 1e-9
S(s, 'DEFINITION', 'Mean',
  p('The average value can also be called the <b>mean</b>.')
  + de(s, 'The <b>mean</b> of a set of data is the value obtained when <b>the sum of the data values is divided by the number of data</b>.')
  + formula(f'Mean = {fr("Sum of data values", "Number of data")}', c)
  + p('<b>EXAMPLE 7</b> Calculate the average jogathon money collected by Hafiz from each form.')
  + work([('', [f'Mean = {fr("RM312.40 + RM405.00 + RM288.60 + RM450.20 + RM343.80", 5)} = {fr("RM1 800.00", 5)} = RM360.00'])], s, 1, 17),
  SV(SR.barchart((80, 70, 470, 380), ['1', '2', '3', '4', '5'], j7, 500, 100, 'Collection (RM)', 'Form', vlabels=True), 'Bar chart of jogathon collections'))

f8 = [2, 3, 4, 6, 4, 3, 2]
assert sum(i * f for i, f in enumerate(f8)) == 72 and sum(f8) == 24
f9 = [3, 5, 10, 8, 4]
assert sum(f9) == 30 and sum((i + 1) * f for i, f in enumerate(f9)) == 95 and d2(95 / 30) == '3.17'
S(s, 'EXAMPLE 8', 'Mean from a dot plot and a frequency table',
  p('The dot plot shows the results of a survey on the number of cans of carbonated drinks taken by 24 pupils in a day. Calculate the mean number of cans of carbonated drinks taken by them in a day.')
  + work([('', [f'Mean = {fr("(2 × 0) + (3 × 1) + (4 × 2) + (6 × 3) + (4 × 4) + (3 × 5) + (2 × 6)", "2 + 3 + 4 + 6 + 4 + 3 + 2")}', f'= {fr(72, 24)} = 3',
                'Thus, the number of cans of carbonated drinks taken by them in a day is 3 cans.'])], s, 1, 17),
  SV(SR.dotplot(70, 430, 400, f8, None, TR, r=9, title='Number of cans of carbonated drinks'), 'Dot plot of the number of cans of carbonated drinks'))

S(s, 'EXAMPLE 9', 'Mean from a frequency table',
  de(s, 'The mean of data in a frequency table can be obtained by calculating the sum of the products of the data and the corresponding frequencies, then dividing by the total frequency.')
  + formula(f'Mean = {fr("Sum of (data × frequency)", "Total frequency")}', c)
  + p('The table shows the time spent using the Internet by the pupils of Form 2 Delima in a day. Calculate the mean of the data given in the frequency table above.')
  + htable([('Internet usage (hours)', 1, 2, 3, 4, 5), ('Number of pupils', *f9)], c, 17),
  stack(table(['Internet usage (hours)', 'Number of pupils', 'Internet usage × Number of pupils'],
        [[i + 1, f, f'{i + 1} × {f} = {(i + 1) * f}'] for i, f in enumerate(f9)] + [['<b>Total</b>', '<b>30</b>', '<b>95</b>']], c, 16, rvrows=(5,)),
        work([('', [f'Mean = {fr("95 hours", 30)} = 3.17 hours', 'Thus, the mean is 3.17 hours.'])], s, 1, 18)))

# nilai ekstrem
w12 = [2, 5, 5, 6, 7]; w12b = [2, 5, 5, 6, 37]
assert sum(w12) / 5 == 5 and sum(w12b) / 5 == 11 and median(w12) == median(w12b) == 5
S(s, 'EXAMPLE 10', 'Extreme value',
  de(s, 'An <b>extreme value</b> is a value that is <b>too small</b> or <b>too large</b> in a set of data, that is its value is too far from the values of the other data in the set.')
  + p('<b>EXAMPLE 10</b> The time, in minutes, taken by 7 pupils to complete a three-dimensional polygon model is 4, 5, 6, 6, 7, 8, 25. Which of the data is an extreme value? Explain.')
  + work([('Solution:', ['25 is an extreme value because its value is much larger than the other data.'])], s, 1, 17)
  ,
  SV(SR.dotplot(60, 440, 200, [0] * 0 + [1, 1, 2, 1, 1] + [0] * 0, ['4', '5', '6', '7', '8'], TR, gap=60, r=8)
     + f'<circle cx="440" cy="184" r="8" fill="{PK}"/>' + GF.T(440, 220, '25', PK, 15) + GF.L((340, 200), (440, 200), GF.AX, 2.5, '6 5') + GF.T(440, 150, 'extreme value', PK, 15)
     + GF.T(250, 300, 'The extreme value is far from the other data', MU3, 16, halo=False), 'Dot plot with an extreme value of 25'))

o11 = GF.L((40, 220), (460, 220), GF.AX, 2.5)
for v in range(-8, 7):
    X = 60 + (v + 8) * 27
    o11 += GF.L((X, 215), (X, 225), GF.AX, 2) + GF.T(X, 242, mn(v), MU3, 12)
for v, k in [(-8, 0), (1, 0), (2, 0), (3, 0), (4, 0), (4, 1), (6, 0)]:
    o11 += f'<circle cx="{60 + (v + 8) * 27}" cy="{202 - k * 18}" r="8" fill="{PK if v == -8 else TR}"/>'
o11 += GF.T(60, 170, 'extreme value', PK, 15)
S(s, 'EXAMPLE 11', 'Identifying an extreme value',
  p('Identify the extreme value in the set of data below. Explain your answer.')
  + p('<b>−8, 1, 2, 3, 4, 4, 6</b>')
  + work([('Solution:', ['−8 is an extreme value because its value is much smaller than the other data.'])], s, 1, 19),
  SV(o11, 'Dot plot with an extreme value of −8'))

S(s, 'EXAMPLE 12', 'Effect of an extreme value',
  p('1. The set of data below is the pocket money brought by five pupils to school: RM2, RM5, RM5, RM6, RM7. Calculate the mode, median and mean of the set of data.')
  + p('2. You are required to replace RM7 with RM37, then calculate the new values of the mode, median and mean.')
  + work([('1.', ['Mode = RM5', 'Median = RM5', f'Mean = {fr("RM2 + RM5 + RM5 + RM6 + RM7", 5)}', f'= {fr("RM25", 5)} = RM5']),
          ('2.', ['Mode = RM5', 'Median = RM5', f'Mean = {fr("RM2 + RM5 + RM5 + RM6 + RM37", 5)}', f'= {fr("RM55", 5)} = RM11'])], s, 2, 18),
  de(s, 'The calculations show that when an extreme value exists in a set of data, it will affect the value of the mean. As in the example above, the value of the mean increases by RM6 while the values of the median and mode do not change with the extreme value.'))

# =====================================================================
# 12.1.2 KESAN PERUBAHAN DATA
# =====================================================================
s = '12.1.2'
c = COL[s]
sc = [2, 3, 3, 5, 7]
rows = [['<i>n</i>', *sc, 4, 3, 3], ['<i>n</i> + 1', *[x + 1 for x in sc], 5, 4, 4], ['<i>n</i> × 2', *[2 * x for x in sc], 8, 6, 6]]
assert sum(sc) / 5 == 4 and median(sc) == 3
S(s, 'CONCEPT', 'Data changed uniformly',
  p('The table shows the scores of five pupils <i>A</i>, <i>B</i>, <i>C</i>, <i>D</i> and <i>E</i> in a quiz. Each original data is added by 1 (row 2) or multiplied by 2 (row 3).')
  + table(['Score', '<i>A</i>', '<i>B</i>', '<i>C</i>', '<i>D</i>', '<i>E</i>', 'Mean', 'Median', 'Mode'], rows, c, 17, rvrows=(1, 2)),
  stack(de(s, 'From the activity, when the data are changed uniformly, that is each original data is added by 1 or multiplied by 2, we find that the values of the mean, median and mode are also added by 1 or multiplied by 2.')
  + p('This means that <b>a uniform change in data</b> will result in <b>a uniform change in the mean, median and mode</b>. However, if <b>the data are changed in a non-uniform manner</b>, the values of the <b>mean, median and mode</b> will also <b>change in a non-uniform manner</b>.')))

b13 = [2, 3, 4, 4, 7]
assert sum(b13) / 5 == 4 and sum(x + 2 for x in b13) / 5 == 6 and sum(3 * x for x in b13) / 5 == 12
S(s, 'EXAMPLE 13', 'Uniform change in data',
  p('Kamal bought 5 types of stationery at the school cooperative, priced at RM2, RM3, RM4, RM4 and RM7 respectively. (a) Calculate the mean, median and mode of the set of data. (b) Calculate the new mean, median and mode if the price of each stationery is (i) added by RM2 (ii) multiplied by 3')
  + work([('(a) RM2, RM3, RM4, RM4, RM7', [f'Mean = {fr("RM2 + RM3 + RM4 + RM4 + RM7", 5)} = {fr("RM20", 5)} = RM4', 'Median = RM4, Mode = RM4'])], s, 1, 18)
  + note('Based on the example, when the data are changed uniformly, the new values of the mean, median and mode also change uniformly.', 'Conclusion:'),
  work([('(b)(i) New data: RM4, RM5, RM6, RM6 and RM9', [f'Mean = {fr("RM4 + RM5 + RM6 + RM6 + RM9", 5)} = {fr("RM30", 5)} = RM6', 'Median = RM6, Mode = RM6', 'The original mean, median and mode are also added by RM2.']),
        ('(b)(ii) New data: RM6, RM9, RM12, RM12 and RM21', [f'Mean = {fr("RM6 + RM9 + RM12 + RM12 + RM21", 5)} = {fr("RM60", 5)} = RM12', 'Median = RM12, Mode = RM12', 'The original mean, median and mode are also multiplied by 3.'])], s, 1, 18))

S(s, 'EXAMPLE 14', 'Non-uniform change in data',
  p("Zara's scores in an Arabic quiz are 2, 5 and 5. (a) Calculate the mean, median and mode of the set of data. (b) Add 1 to the first data, add 2 to the second data and add 3 to the third data. Then, calculate the new values of the mean, median and mode.")
  , stack(work([('(a)', [f'Mean = {fr("2 + 5 + 5", 3)} = {fr(12, 3)} = 4', 'Median = 5, Mode = 5']),
          ('(b)', ['The new data are (2 + 1), (5 + 2), (5 + 3), that is 3, 7 and 8.', f'Mean = {fr("3 + 7 + 8", 3)} = {fr(18, 3)} = 6', 'Median = 7, No mode'])], s, 1, 18),
  de(s, 'Based on the example, when the data are changed non-uniformly, the new values of the mean, median and mode also change non-uniformly.')))

# =====================================================================
# 12.1.3 DATA TERKUMPUL
# =====================================================================
s = '12.1.3'
c = COL[s]
marks = [12, 17, 25, 38, 31, 22, 36, 29, 33, 45, 52, 41, 58, 47, 55, 49, 50, 43, 57, 63, 71, 66, 78, 61, 74, 69, 85, 92, 81, 97]
rnd = random.Random(7); mk = marks[:]; rnd.shuffle(mk)
kls = [(0, 19), (20, 39), (40, 59), (60, 79), (80, 99)]
cnt = [sum(a <= m <= b for m in marks) for a, b in kls]
assert cnt == [2, 7, 10, 7, 4] and sum(cnt) == 30
grid = '<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;background:#131C2E;border:1px solid #22304A;border-radius:14px;padding:10px;font-size:19px;font-weight:700;text-align:center">' + ''.join(f'<span>{m}</span>' for m in mk) + '</div>'
S(s, 'CONCEPT', 'Frequency table for grouped data',
  de(s, 'For a frequency table of grouped data, the data are classified into certain classes with a uniform interval.')
  + p('These classes can categorise the data into several suitable groups such as grades of results, pass or fail, levels of achievement and so on. This information will help us to make conclusions. This situation is very important when we want to organise a large set of data.')
  + p('<b>EXAMPLE 15</b> The set of data shows the Mathematics test marks of 30 pupils of Form 2 Zamrud in the Mid-Year Examination. Organise the data in a frequency table according to the given classes. For example, the mark 85 is in the class 80 - 99.'),
  stack(p(f'<b style="color:{c}">Mathematics marks of Form 2 Zamrud</b>'), grid,
        table(['Marks', 'Tally', 'Frequency'], [[f'{a} - {b}', SR.tally(n), n] for (a, b), n in zip(kls, cnt)], c, 16, rvrows=(0, 1, 2, 3, 4))))

times = ['5:10', '5:25', '5:35', '5:48', '5:55', '6:02', '6:10', '6:15', '6:20', '6:24', '6:28', '6:31', '6:35', '6:40', '6:44', '6:50', '6:55', '6:58', '7:05', '7:20']
tm = times[:]; random.Random(3).shuffle(tm)
tk = [('5:00 - 5:29', 2), ('5:30 - 5:59', 3), ('6:00 - 6:29', 6), ('6:30 - 6:59', 7), ('7:00 - 7:29', 2)]


def tmin(t):
    h, m_ = t.split(':'); return int(h) * 60 + int(m_)


for lab, n in tk:
    a, b = [tmin(x.strip()) for x in lab.split('-')]
    assert sum(a <= tmin(t) <= b for t in times) == n
grid2 = '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;background:#131C2E;border:1px solid #22304A;border-radius:14px;padding:10px;font-size:18px;font-weight:700;text-align:center">' + ''.join(f'<span>{t}</span>' for t in tm) + '</div>'
S(s, 'EXAMPLE 16', 'Organising time data',
  p('Siew Lan interviewed 20 of her friends about the time they woke up in the morning during the last school holidays. Organise the time data (a.m.) in a frequency table according to the following classes. From the frequency table: (a) State the number of pupils who woke up at 6:00 a.m. - 6:29 a.m. (b) Describe the highest and lowest total frequencies of the times the pupils woke up.')
  + work([('Solution:', ['(a) 6 pupils', '(b) From the frequency table, most pupils woke up at 6:30 a.m. - 6:59 a.m., that is 7 pupils. Only 2 pupils woke up at 5:00 a.m. - 5:29 a.m. and 7:00 a.m. - 7:29 a.m.'])], s, 1, 16),
  stack(p(f'<b style="color:{c}">Morning wake-up time (a.m.)</b>'), grid2,
        table(['Time (a.m.)', 'Tally', 'Frequency'], [[lab, SR.tally(n), n] for lab, n in tk], c, 16, rvrows=(0, 1, 2, 3, 4))))

# kelas mod
ws = [5, 8, 10, 12, 15, 20, 18, 14, 11, 25, 22, 30, 28, 21, 26, 24, 29, 23, 35, 32, 40, 38, 31, 45, 42, 50, 48, 44, 55, 60]
wk = [(1, 10), (11, 20), (21, 30), (31, 40), (41, 50), (51, 60)]
wc = [sum(a <= w <= b for w in ws) for a, b in wk]
assert wc == [3, 6, 9, 5, 5, 2] and len(ws) == 30
wsh = ws[:]; random.Random(5).shuffle(wsh)
grid3 = '<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:3px;background:#131C2E;border:1px solid #22304A;border-radius:14px;padding:8px;font-size:17px;font-weight:700;text-align:center">' + ''.join(f'<span>{w}</span>' for w in wsh) + '</div>'
S(s, 'EXAMPLE 17', 'Modal class',
  p('The results of a study on the weekly pocket money, in RM, brought by 30 pupils of SMK Taman Bestari are shown in the table below. (1) Complete the frequency distribution table. (2) From the frequency distribution table, state the class with the highest frequency.')
  + grid3
  + work([('Solution:', ['2. The class with the highest frequency is the class 21 - 30.'])], s, 1, 17),
  stack(table(['Pocket money (RM)', 'Tally', 'Frequency'], [[f'{a} - {b}', SR.tally(n), n] for (a, b), n in zip(wk, wc)], c, 16, rvrows=tuple(range(6)), hl={(2, 0), (2, 2)}),
  de(s, 'After the data are organised, we will know the modal class from the highest frequency. In the example above, the highest frequency is 9 and the class is 21 - 30. Thus, the class 21 - 30 is known as the <b>modal class</b>.')))

f18 = [6, 8, 3, 10, 5, 4]
k18 = ['40 - 44', '45 - 49', '50 - 54', '55 - 59', '60 - 64', '65 - 69']
assert max(f18) == 10 and sum(f18) == 36
k19 = [(60, 64), (65, 69), (70, 74), (75, 79)]; f19 = [3, 9, 6, 2]
S(s, 'EXAMPLE 18', 'Modal class and midpoint',
  p('The frequency table below shows the marks of an intelligence test for 36 pupils. Identify the modal class.')
  + htable([('Marks', *k18), ('Frequency', *f18)], c, 16)
  + pen(s, ['Highest frequency = 10', 'Modal class = 55 - 59'], False)
  + p('<b>EXAMPLE 19</b> The frequency table records the number of newspapers sold by different shops in one week. Calculate the midpoint of each class.'),
  stack(table(['Number of newspapers', 'Midpoint', 'Number of shops (frequency)'], [[f'{a} - {b}', f'{fr(f"{a} + {b}", 2)} = {(a + b) // 2}', f] for (a, b), f in zip(k19, f19)], c, 17, rvrows=(0, 1, 2, 3)),
        note(f'To obtain the mean of a set of grouped data, the midpoint of each class interval needs to be determined first. Midpoint = {fr("Lower limit + upper limit", 2)}', 'Tips:')))

k20 = [(5, 9), (10, 14), (15, 19), (20, 24), (25, 29), (30, 34)]; f20 = [3, 6, 5, 7, 6, 3]
x20 = [(a + b) // 2 for a, b in k20]
sfx = sum(f * x for f, x in zip(f20, x20))
assert sum(f20) == 30 and sfx == 590 and d2(590 / 30) == '19.67'
S(s, 'EXAMPLE 20', 'Mean of grouped data',
  p('The table below records the heights of 30 seedlings observed by the Environment Club in a science experiment. Calculate the mean height of the seedlings.')
  + formula(f'Mean = {fr("Sum of (frequency × midpoint)", "Total frequency")} = {fr("∑<i>fx</i>", "∑<i>f</i>")}', c)
  + work([('', ['1. Calculate the midpoint of each class.', '2. Multiply each midpoint by the frequency.', f'3. Mean = {fr("∑<i>fx</i>", "∑<i>f</i>")} = {fr(590, 30)} = 19.67 cm'])], s, 1, 18)
  + note('∑ is read as "sigma", the notation for a sum. <i>fx</i> represents the frequency multiplied by the midpoint. The notation for the mean, <i>x̄</i>, is read as "<i>x</i> bar".', 'Tips:'),
  table(['Height of plant (cm)', 'Midpoint, <i>x</i>', 'Frequency, <i>f</i>', '<i>fx</i>'],
        [[f'{a} - {b}', x, f, f'{f} × {x} = {f * x}'] for (a, b), x, f in zip(k20, x20, f20)] + [['', '', '∑<i>f</i> = 30', '∑<i>fx</i> = 590']], c, 16, rvrows=(6,)))

# =====================================================================
# 12.1.4 MEMILIH SUKATAN
# =====================================================================
s = '12.1.4'
c = COL[s]
S(s, 'CONCEPT', 'Choosing a measure of central tendency',
  p('We can choose and justify any measure of central tendency to describe the distribution of a given set of data according to the suitability of the data. The type of data is very important when we want to choose a suitable measure of central tendency. The justification of the choice must also be clear so that it is accurate and can represent the whole data.'),
  cards(card('MEAN', 'Involves the whole data', 'The mean is chosen as the measure of central tendency because it involves the whole data. When there is an extreme value, the mean cannot give an accurate interpretation of the data because the extreme value affects the mean.', GR),
        card('MEDIAN', 'There is an extreme value', 'The median is the more suitable measure of central tendency when there is an extreme value. An extreme value does not affect the median.', PK),
        card('MODE', 'Categorical data', 'The mode is the most suitable when the data used are categorical data. For example, favourite items or popular items.', TR)))

S(s, 'EXAMPLE 21', 'Choosing a suitable measure',
  p('Determine the suitable measure of central tendency for the following situations.')
  + table(['Situation', 'Solution'], [
      ['1. A stem-and-leaf plot shows the masses of marbles in 10 plastic jars: 48, 51, 52, 55, 57, 60, 61, 63, 66, 69 g', 'Mean because there is no extreme value in the set of data.'],
      ['2. A pictograph shows the ice cream flavours favoured by the pupils of Tadika Ceria.', 'Mode because the data are categorical and we want to determine the favourite item.'],
      ['3. A table shows the time spent by the pupils of Form 2 Nilam surfing the Internet: 1 to 7 hours.', 'Mean because there is no extreme value in the set of data.'],
      ['4. A dot plot shows the time taken by 10 drivers from Kuantan to Kuala Terengganu: 3, 3, 4, 4, 4, 4, 5, 5, 5, 12 hours.', 'Median because there is an extreme value in the set of data.'],
      ['5. A pie chart shows the fruits favoured by the pupils of Form 2 Intan.', 'Mode because the data are categorical and we want to determine the favourite item.']], c, 14, rvrows=(0, 1, 2, 3, 4), center=False))

# CONTOH 22
o = GF.box(14, 14, 472, 214) + GF.box(14, 242, 472, 214) + GF.T(30, 36, '(a)', c, 16, 'start') + GF.T(30, 264, '(c)', c, 16, 'start')
o += SR.barchart((180, 50, 440, 180), ['Langkawi', 'Pangkor', 'Perhentian', 'Redang'], [9, 5, 10, 4], 12, 2, '', 'Number of tourists (thousands)', horizontal=True, fs=12)
o += SR.pie(250, 352, 90, [('Car', 100), ('Bas', 150), ('Motorcycle', 30), ('Walking', 80)], 12)
S(s, 'EXAMPLE 22', 'Mode from data representations',
  p('The use of measures of central tendencies in statistics or daily activities. Determine the mode of each of the following data representations.')
  + work([('', ['(a) Bar chart of the number of tourists to resort islands: The mode is Pulau Perhentian.',
                '(b) Pictograph of the fruits favoured by the pupils of Form 2 Mutiara, each fruit is favoured by 9 pupils: No mode.',
                '(c) Pie chart of the transport of pupils to school: The mode is bus.',
                '(d) Table of the percentage of profit from online sales (Books 75, Computer software 60, Movie tickets 82, Women\'s accessories 120, Tour packages 90): The mode is women\'s accessories.'])], s, 1, 17),
  SV(o, 'Bar chart of island tourists and pie chart of pupil transport'))

k23 = [40, 41, 42, 43, 44, 45]; f23 = [3, 6, 8, 7, 4, 2]
data23 = [k for k, f in zip(k23, f23) for _ in range(f)]
assert len(data23) == 30 and sum(data23) == 1269 and median(data23) == 42 and sum(f23[:3]) == 17
S(s, 'EXAMPLE 23', 'Mean, median and mode from a bar chart',
  p('The bar chart shows the commissions received by a group of workers in a restaurant in a week. (a) Calculate the mean, median and mode of the commissions received by the workers in a week. (b) Calculate the fraction of workers who received a commission of less than or equal to RM42.')
  + work([('(a)', [f'Mean = {fr("3(40) + 6(41) + 8(42) + 7(43) + 4(44) + 2(45)", 30)} = {fr(1269, 30)} = RM42.30',
                   f'Median = Average of the 15th and 16th data = {fr("42 + 42", 2)} = RM42, Mode = RM42']),
          ('(b)', [f'Fraction = {fr("3 + 6 + 8", 30)} = {fr(17, 30)}'])], s, 1, 16),
  SV(SR.barchart((80, 60, 460, 380), [f'{k}' for k in k23], f23, 10, 2, 'Frequency', 'Commission (RM)'), 'Bar chart of workers\' commissions'))

f24 = [3, 5, None, 6, 7, 4]
assert Fr(71 + 2 * 3, 25 + 3) == Fr(11, 4)
S(s, 'EXAMPLE 24', 'Finding an unknown value',
  p('The table shows the number of spelling mistakes made by the pupils of Form 2 Delima when writing a Malay essay.')
  + htable([('Number of spelling mistakes', 0, 1, 2, 3, 4, 5), ('Number of pupils', 3, 5, '<i>x</i>', 6, 7, 4)], c, 17)
  + bul(s, ['(a) If the mean number of spelling mistakes of the pupils is 2.75, calculate the value of <i>x</i>.', '(b) If the median of the frequency distribution is 3, calculate the maximum value of <i>x</i>.',
            '(c) If the mode of the spelling mistakes made by the pupils is 2, determine the minimum possible value of <i>x</i>.']),
  work([('(a)', [f'Mean = {fr("3(0) + 5(1) + <i>x</i>(2) + 6(3) + 7(4) + 4(5)", "3 + 5 + <i>x</i> + 6 + 7 + 4")} = 2.75', f'{fr("2<i>x</i> + 71", "<i>x</i> + 25")} = 2.75',
                 '2<i>x</i> + 71 = 2.75<i>x</i> + 68.75, 0.75<i>x</i> = 2.25, <i>x</i> = 3']),
        ('(b)', ['The number of data less than 3 is 8 + <i>x</i>. If <i>x</i> = 8, the total data = 33 and the median = the 17th data = 3.',
                 'If <i>x</i> = 9, the total data = 34 and the median = the average of the 17th and 18th data = 2.5.', 'Thus, the maximum value of <i>x</i> is 8.']),
        ('(c)', ['The other highest frequency is 7. Thus, the minimum possible value of <i>x</i> is 8.'])], s, 1, 16))

r25a, r25b = [150, 155, 190, 198, 207], [230, 228, 90, 240, 112]
assert sum(r25a) == sum(r25b) == 900 and max(r25a) - min(r25a) == 57 and max(r25b) - min(r25b) == 150
S(s, 'EXAMPLE 25', 'Making decisions',
  p('In making predictions or choosing the most suitable measure of central tendency, the importance of the range is also taken into consideration.')
  + p('Cikgu Rosli wants to choose a school representative for the zone-level bowling competition. Arif and Daniel are among the players shortlisted. In the last five training sessions before the selection, the scores obtained by Arif were 150, 155, 190, 198 and 207. The scores obtained by Daniel were 230, 228, 90, 240 and 112. Which player will be chosen as the school representative?')
  + note('The range is the difference between the smallest value and the largest value.', 'Recall:'),
  work([('', [f"Arif's mean score = {fr('150 + 155 + 190 + 198 + 207', 5)} = {fr(900, 5)} = 180", f"Daniel's mean score = {fr('230 + 228 + 90 + 240 + 112', 5)} = {fr(900, 5)} = 180",
              'Both players have the same mean. Therefore, the mean cannot be used in the decision to choose the school representative.',
              "Range of Arif's scores = 207 − 150 = 57", "Range of Daniel's scores = 240 − 90 = 150",
              "We find that the range of Arif's scores is lower than Daniel's because some of Daniel's scores are very low (extreme values), making his range large. Therefore, choosing Arif as the school representative is more accurate."])], s, 1, 17))

t26 = {'Kijang': [60, 90, 30, 92, 85], 'Harimau': [52, 88, 68, 84, 85], 'Seladang': [88, 82, 48, 45, 78]}
mn26 = {k: Fr(sum(v), 5) for k, v in t26.items()}; md26 = {k: median(v) for k, v in t26.items()}
assert float(mn26['Kijang']) == 71.4 and float(mn26['Harimau']) == 75.4 and float(mn26['Seladang']) == 68.2 and md26 == {'Kijang': 85, 'Harimau': 84, 'Seladang': 78}
S(s, 'EXAMPLE 26', 'Forming arguments',
  p('Cikgu Zaki formed three basketball teams. The table shows the total number of baskets scored by the teams in five competitions.')
  + bul(s, ['(a) You want to join one of the teams. (i) Taking the mean into account, which team will you join? (ii) If you take the median into account in making the decision, which team will you choose? Explain.',
            '(b) If Cikgu Zaki is asked to present a report on the achievement of team Harimau to the school principal, which measure of central tendency should Cikgu Zaki choose? Explain.']),
  table(['Team', '1', '2', '3', '4', '5'], [[k, *v] for k, v in t26.items()], c, 18))

S(s, 'EXAMPLE 26 (continued)', 'Solution',
  work([('(a)(i)', [f'Mean of Kijang = {fr(357, 5)} = 71.4', f'Mean of Harimau = {fr(377, 5)} = 75.4', f'Mean of Seladang = {fr(341, 5)} = 68.2',
                    'Team Harimau is chosen because the mean of team Harimau is the highest, which is 75.4.']),
        ('(b)', ['The mean. This is because the mean uses the whole set of data in the table. Therefore, the mean is very suitable because there is no extreme value in the set of data.'])], s, 1, 18),
  work([('(a)(ii)', ['The set of data of team Kijang is 30, 60, <b>85</b>, 90, 92. Thus, median = 85', 'The set of data of team Harimau is 52, 68, <b>84</b>, 85, 88. Thus, median = 84',
                     'The set of data of team Seladang is 45, 48, <b>78</b>, 82, 88. Thus, median = 78', 'Team Kijang is chosen because its median is the highest, which is 85.'])], s, 1, 18))

jan = [30, 80, 60, 130, 100]; feb = [20, 90, 70, 120, 100]
assert sum(jan) == sum(feb) == 400
o = GF.box(14, 14, 472, 214) + GF.box(14, 242, 472, 214)
lab27 = ['Fried M.', 'Mi G.', 'Fried R.', 'Coconut R.', 'Laksa']
o += GF.T(250, 34, 'January', c, 16) + SR.barchart((90, 60, 460, 190), lab27, jan, 140, 20, 'Frequency', fs=11)
o += GF.T(250, 262, 'February', c, 16) + SR.barchart((90, 288, 460, 418), lab27, feb, 140, 20, 'Frequency', fs=11)
S(s, 'EXAMPLE 27', 'Making conclusions',
  p('The bar chart on the side shows the food choices at the school canteen in January and February for sales to 400 pupils. (M. = Mee hoon, R. = Rice)')
  + bul(s, ['(a) Which measure of central tendency is suitable for the situation above? Explain.', '(b) Do you agree with the statement "Nasi lemak is the dish most favoured by the pupils"? Explain.',
            '(c) You are a member of the canteen committee in the Consumer Society. You are asked to suggest the food whose sales should be reduced. Give your reason.']),
  SV(o, 'Bar chart of canteen food choices for January and February'))

S(s, 'EXAMPLE 27 (continued)', 'Solution',
  pen(s, ['(a) From the graph above, the mean and median are not suitable because the data given are categorical data. Thus, the mode is more suitable.',
            '(b) Agree because nasi lemak is the mode for January and February.', '(c) Fried mee hoon should be reduced because it has the lowest frequency in January and February.'], False),
  SV(o, 'Bar chart of canteen food choices for January and February'))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'kecenderungan', 'slides_en.js')
HEAD = '/* Nota Bab 12 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
