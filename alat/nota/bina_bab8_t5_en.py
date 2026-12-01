"""Bab 8 T5 Pemodelan Matematik. Nota ikut buku teks Matematik T5 KSSM (ayat buku, nombor dan nama ditukar; kiraan disemak).
CONTOH 1–4 ikut buku, didahului contoh proses pemodelan (beras). SUBS folder pemodelan dikekalkan (8.1.1, 8.1.2)."""
import os, sys, math
from fractions import Fraction as Fr
from decimal import Decimal as D, ROUND_HALF_UP
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "8.1.1", "name": "The Mathematical Modeling Process", "col": "#38BDF8"}, {"no": "8.1.2", "name": "Solving Problems through Modeling", "col": "#34D399"}]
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


def q2(v):
    return D(str(v)).quantize(D('0.01'), rounding=ROUND_HALF_UP)


def gsvg(g, aria, top=34, bot=46):
    return f'<svg class="sl-svg" viewBox="0 {f1(g.T_ - top)} 500 {f1(g.B - g.T_ + top + bot)}" role="img" aria-label="{aria}">{g.svg()}</svg>'


KOMP = ['Identifying and defining the problem', 'Making assumptions and identifying the variables', 'Applying mathematics to solve problems', 'Verifying and interpreting solutions in the context of the problem', 'Refining the mathematical model', 'Reporting the findings']

# =====================================================================
# 8.1.1 PROSES PEMODELAN MATEMATIK
# =====================================================================
s = '8.1.1'
c = COL[s]
S(s, 'DEFINITION', 'What is mathematical modeling?',
  de(s, 'A <b>mathematical model</b> is a mathematical relationship that describes a real-world situation. For example, the formula <i>I</i> = <i>Prt</i> shows the relationship between simple interest and the principal, interest rate and time.')
  + p('A mathematical model is a representation of a system or scenario that is used to gain a qualitative and/or quantitative understanding of real-world problems and to predict future behaviour.')
  + p('In <b>mathematical modeling</b>, a real-world problem is translated into a mathematical problem, solved, and its solution is reinterpreted in the context of the real-world problem.'),
  work([('Question 1 (routine problem)', ['In town P, there are 30 000 residents and 40% recycle plastic bottles. If each person uses 4 bottles a week, how many bottles are recycled every week?', 'All the information is given; we only need to carry out the calculation.']),
        ('Question 2 (open-ended question)', ['How long does it take to clean up an oil spill in the ocean?', 'The information is not sufficient. Mathematical modeling is most suitable for solving open-ended questions like this.'])], s, 1, 16))

flow = ''
for i, t in enumerate(KOMP):
    y = 20 + i * 66
    flow += f'<rect x="50" y="{y}" width="400" height="50" rx="12" fill="{c}22" stroke="{c}" stroke-width="2"/>'
    if len(t) > 45:
        cut = t.rfind(' ', 0, 40)
        flow += T_(250, y + 16, f'{i + 1}. {t[:cut]}', TX, 13, 'middle', 600) + T_(250, y + 34, t[cut + 1:], TX, 13, 'middle', 600)
    else:
        flow += T_(250, y + 25, f'{i + 1}. {t}', TX, 14, 'middle', 600)
    if i < 5:
        flow += GF.arrow((250, y + 50), (250, y + 64), MU3, 2.5)
flow += f'<path d="M450 {20 + 4 * 66 + 25} H475 V{20 + 2 * 66 + 25} H456" fill="none" stroke="{AM}" stroke-width="2.5" stroke-dasharray="6 4"/>' + GF.head((475, 20 + 2 * 66 + 25), (452, 20 + 2 * 66 + 25), AM, 2.5) + T_(480, 20 + 3 * 66 + 25, 'repeat', AM, 12, 'start')
S(s, 'CONCEPT', 'Components of mathematical modeling',
  p('There are six important components in mathematical modeling as shown in the flow chart. The process can be repeated if the mathematical model needs to be refined.')
  + note('Assumptions usually start with the simplest variables. After the problem is solved, more complicated assumptions can be considered.', 'Info:')
  + note('A variable is a quantity whose value is unknown.', 'Remember:'),
  f'<svg class="sl-svg" viewBox="0 10 520 400" role="img" aria-label="Flow chart of the modeling process">{flow}</svg>')

P1, P2, n, sd, m, H = D('27.50'), D('25.40'), 2, 5, 16, D('2.05')
Sv = (P1 - P2) * n
Tv = D(sd) / m * H * 2
assert Sv == D('4.20') and q2(Tv) == D('1.28') and q2(Sv - Tv) == D('2.92') and q2(D(sd) / m) == D('0.31')
S(s, 'EXAMPLE', 'Modeling: buying rice at a supermarket further away',
  p('Supermarket B, which is located further from home, sells a 10 kg bag of rice at a lower price than the nearby supermarket A. Is it worth driving to supermarket B to buy two bags of rice?')
  + work([('Identifying and defining the problem', ['The price of a 10 kg bag of rice and the cost of petrol; the distances of the two supermarkets from home; the current petrol price and the petrol consumption rate of the car.']),
          ('Making assumptions', ['The house, supermarket A and supermarket B are on a straight line; driving a car; buying the same number of bags and brand of rice.'])], s, 1, 15),
  work([('Identifying the variables', ['<i>s</i>: distance between supermarkets A and B (km)', '<i>P</i>₁, <i>P</i>₂: price of a bag of rice at supermarkets A and B', '<i>m</i>: petrol consumption rate (km per litre); <i>H</i>: price of petrol (RM per litre)', '<i>n</i>: number of bags of rice',
                                         '<i>S</i>: difference in the price of rice; <i>T</i>: difference in the cost of petrol for the journey to supermarket B']),
        ('Applying mathematics', ['<i>P</i>₁ = RM27.50, <i>P</i>₂ = RM25.40, <i>n</i> = 2: saving 2 × (RM27.50 − RM25.40) = RM4.20', f'<i>s</i> = 5 km, <i>m</i> = 16 km/litre, <i>H</i> = RM2.05: petrol = {F("5", "16")} = 0.3125 litre',
                                    'Cost of petrol for a return trip = 0.3125 × RM2.05 × 2 = RM1.28', 'Money saved = RM4.20 − RM1.28 = RM2.92'])], s, 1, 15))

s_opt = Fr(42, 10) * 16 / Fr(41, 10)
p2max = D('27.50') - Tv / 2
assert round(float(s_opt), 2) == 16.39 and q2(p2max) == D('26.86')
S(s, 'EXAMPLE (continued)', 'Verifying, refining and reporting',
  formula(f'<i>S</i> = (<i>P</i>₁ − <i>P</i>₂) × <i>n</i> &nbsp;&nbsp; <i>T</i> = {F("<i>s</i>", "<i>m</i>")} × <i>H</i> × 2', c)
  + p('If <i>S</i> &gt; <i>T</i>, it is cheaper to buy rice at supermarket B. If <i>S</i> &lt; <i>T</i>, we should not drive to supermarket B.')
  + work([('Further exploration', [f'Optimum distance: (27.50 − 25.40) × 2 &gt; {F("<i>s</i>", "16")} × 2.05 × 2 → <i>s</i> &lt; 16.39 km', f'Maximum price at B: (27.50 − <i>P</i>₂) × 2 &gt; {F("5", "16")} × 2.05 × 2 → <i>P</i>₂ &lt; RM26.86'])], s, 1, 15),
  stack(work([('Refining the model', ['The assumption that the house and the two supermarkets are on a straight line needs to be reviewed. If a new assumption is made, the model needs to be changed.']),
        ('Reporting the findings', ['This model does not consider the value of a person\'s time and the impact on the environment, for example the emission of carbon dioxide.', 'Every model has its strengths and weaknesses; the report needs to recognise both.'])], s, 1, 15)
  , note('Open-ended questions may produce different mathematical models that are still valid.', 'Remember:')))

t1 = Fr(600) / (5000 * Fr(2, 100))
assert t1 == 6
S(s, 'EXAMPLE 1', 'Defining the problem and making assumptions',
  p('Farah saves RM5 000 in a bank at a simple interest rate of 2% per annum. Farah wants to buy a laptop priced at RM5 600 using her savings. How long does she need to save? (a) Identify and define the problem. (b) Determine the assumptions and identify the variables.')
  + note('Simple interest can be calculated using the formula <i>I</i> = <i>Prt</i> where <i>I</i> is the interest, <i>P</i> is the principal, <i>r</i> is the interest rate and <i>t</i> is the time in years.', 'Info:'),
  work([('(a)', ['We know the principal and the interest rate. The interest is the amount that Farah needs besides RM5 000 to buy the laptop. We need to find the period of Farah\'s savings in the bank.']),
        ('(b) Assumptions', ['The interest rate does not change throughout the period of interest calculation. Otherwise, the formula <i>I</i> = <i>Prt</i> becomes invalid.', 'The price of the laptop does not change when Farah has collected the amount of money needed.']),
        ('Variables', ['<i>I</i> for interest, <i>P</i> for principal, <i>r</i> for interest rate and <i>t</i> for time in years.', f'(Next: 600 = 5 000 × 0.02 × <i>t</i>, so <i>t</i> = 6 years.)'])], s, 1, 16))

# =====================================================================
# 8.1.2 MENYELESAIKAN MASALAH DENGAN PEMODELAN
# =====================================================================
s = '8.1.2'
c = COL[s]


def mini(bx, fn, xr, yr, col, lab):
    g = GF.Gr(bx, xr, yr, labels=False, origin='', xl='', yl='')
    g.out = [o for o in g.out if 'stroke="#1E2A40"' not in o and 'stroke="#26344F"' not in o]
    g.curve(fn, xr[0], xr[1], col, 3.5)
    g.add(T_((bx[0] + bx[2]) / 2, bx[3] + 22, lab, col, 14))
    return g.svg()


fg = mini((30, 30, 150, 150), lambda x: 0.5 + 0.8 * x, (0, 4), (0, 4), TR, 'Linear') + mini((190, 30, 310, 150), lambda x: -(x - 2) ** 2 + 4, (0, 4), (0, 4.5), PK, 'Quadratic') + mini((350, 30, 470, 150), lambda x: 2 ** x / 4, (0, 4), (0, 4.5), AM, 'Exponential')
S(s, 'CONCEPT', 'Linear, quadratic and exponential models',
  p('We can determine the type of function that might be used as a model for the data by studying the pattern of the graph.')
  + bul(s, ['<b>Linear function:</b> the graph resembles a straight line.', '<b>Quadratic function:</b> a curved graph shaped like a parabola; the curve may rise then fall, or fall then rise.',
            '<b>Exponential function:</b> a curved graph that illustrates a sharp increase or decrease in the data values, that is <i>y</i> = <i>Ca</i><sup><i>x</i></sup> where <i>a</i> is a positive real number, <i>a</i> ≠ 1 and <i>C</i> is the initial value.']),
  stack(f'<svg class="sl-svg" viewBox="0 10 500 180" role="img" aria-label="Linear, quadratic and exponential graphs">{fg}</svg>',
        note('Examples: resting pulse rate against hours of exercise (linear), product profit by year (quadratic), population growth (exponential).', 'Info:')))

k2 = Fr(40, 480)
assert k2 == Fr(1, 12) and k2 * 210 == Fr(35, 2)
S(s, 'EXAMPLE 2', 'Modeling with a linear function',
  p('Encik Rahman\'s car uses 40 litres of petrol to travel 480 km. If he wants to drive the same car on a journey of 210 km, how many litres of petrol are needed? Solve this problem through mathematical modeling.')
  + work([('Identifying and defining the problem', ['Determine the volume of petrol for a journey of 210 km. The longer the journey, the more petrol is needed; the amount of petrol varies directly as the distance.']),
          ('Making assumptions and identifying the variables', ['Assume that the driving speed for both journeys is the same.', '<i>x</i>: distance travelled; <i>y</i>: amount of petrol; <i>y</i> = <i>kx</i>'])], s, 1, 15),
  work([('Applying mathematics', [f'40 = <i>k</i>(480), so <i>k</i> = {F("1", "12")} and <i>y</i> = {F("1", "12")}<i>x</i>', f'When <i>x</i> = 210, <i>y</i> = {F("1", "12")}(210) = 17.5 litres']),
        ('Verifying and interpreting', [f'The model <i>y</i> = {F("1", "12")}<i>x</i> may not be suitable for all situations, for example the first journey on city roads and the second journey on a highway: the petrol consumption rates are different.']),
        ('Refining the model', ['The model cannot be refined because the information given is limited.']), ('Reporting the findings', ['Report the findings based on the interpretation of the solution above.'])], s, 1, 15))

xs3 = [0, 5, 10, 15, 20, 25, 30]
a3 = Fr(-18, 1250)
b3 = -30 * a3
fn3 = lambda x: float(a3) * x * x + float(b3) * x
ys3 = [round(fn3(x), 1) for x in xs3]
assert ys3 == [0, 1.8, 2.9, 3.2, 2.9, 1.8, 0] and 625 * a3 + 25 * b3 == Fr(18, 10) and float(a3) == -0.0144 and float(b3) == 0.432 and round(fn3(15), 2) == 3.24
g3 = GF.Gr((60, 20, 470, 260), (0, 32), (0, 4), xs=5, ys=1, fs=12, xl='<i>x</i> (m)', yl='<i>y</i> (m)')
g3.curve(fn3, 0, 30, GR, 3)
for x, y in zip(xs3, ys3):
    g3.pt(x, y, '', AM, r=5)
g3.text(15, 3.6, '(15, 3.2)', AM, 13)
S(s, 'EXAMPLE 3', 'Modeling with a quadratic function',
  p('A hydrologist measures the depth of a river, <i>y</i> m, at different distances, <i>x</i> m, from the river bank. Using mathematical modeling, determine the depth of the river.')
  + table(['<i>x</i> (m)'] + [str(x) for x in xs3], [['<i>y</i> (m)'] + [f'{y:g}' for y in ys3]], c, 15)
  + work([('Assumptions and variables', ['The river is deepest in the middle and its depth decreases to 0 at the river banks.']),
          ('Applying mathematics', ['The data appears to rise then fall, resembling a quadratic function. From the graph, the depth of the river ≈ 3.2 m at a distance of 15 m.'])], s, 1, 15),
  stack(gsvg(g3, 'Graph of the depth of the river'),
        work([('Verifying', ['<i>y</i> = <i>ax</i>² + <i>bx</i> + <i>c</i>; use (0, 0), (25, 1.8), (30, 0): <i>c</i> = 0', '1.8 = 625<i>a</i> + 25<i>b</i> and 0 = 900<i>a</i> + 30<i>b</i> → <i>b</i> = −30<i>a</i>',
                                     '1.8 = −125<i>a</i> → <i>a</i> = −0.0144, <i>b</i> = 0.432', '<i>x</i> = 15: <i>y</i> = −0.0144(15)² + 0.432(15) = 3.24 (close to the graph)'])], s, 1, 14)))

A4 = [q2(D(15000) * D('1.03') ** t) for t in (1, 2, 3)]
assert A4 == [D('15450.00'), D('15913.50'), D('16390.91')] and round(15000 * 1.03 ** 20, 2) == 27091.67
g4 = GF.Gr((80, 20, 470, 250), (0, 20), (0, 30000), xs=5, ys=10000, fs=12, xl='<i>t</i> (years)', yl='<i>A</i>(<i>t</i>) (RM)')
g4.curve(lambda t: 15000 * 1.03 ** t, 0, 20, AM, 3.5)
g4.text(12, 26000, '<i>A</i>(<i>t</i>) = 15 000(1.03)<tspan dy="-6" font-size="11"><i>t</i></tspan>', AM, 14)
S(s, 'EXAMPLE 4', 'Modeling with an exponential function',
  p('At the beginning of a year, Puan Mei Ling saves RM15 000 in a savings account with an interest of 3% per annum compounded once a year. Derive a mathematical model for the total savings after <i>t</i> years.')
  + work([('Assumptions and variables', ['There are no withdrawals or additional deposits. Variables: principal <i>P</i>, annual interest rate <i>r</i>, time <i>t</i> years.']),
          ('Applying mathematics', ['Year 1: 15 000(1.03) = RM15 450.00', 'Year 2: 15 000(1.03)² = RM15 913.50', 'Year 3: 15 000(1.03)³ = RM16 390.91'])], s, 1, 15)
  + formula('<i>A</i>(<i>t</i>) = <i>P</i>(1 + <i>r</i>)<sup><i>t</i></sup> &nbsp; → &nbsp; <i>A</i>(<i>t</i>) = 15 000(1.03)<sup><i>t</i></sup>', c),
  stack(gsvg(g4, 'Graph of the exponential growth of savings'),
        work([('Refining the model', [f'If the interest is compounded <i>n</i> times a year: <i>A</i>(<i>t</i>) = <i>P</i>(1 + {F("<i>r</i>", "<i>n</i>")})<sup><i>nt</i></sup>', 'Example: compounded once a month, <i>n</i> = 12.'])], s, 1, 15)))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'pemodelan', 'slides_en.js')
HEAD = '/* Chapter 8 Form 5 notes (English DLP), following the Form 5 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
