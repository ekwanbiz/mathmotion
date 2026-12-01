"""Bab 1 T5 Ubahan: nota ikut buku teks Matematik T5 KSSM (ayat buku, nombor dan nama ditukar).
CONTOH 1–24 ikut buku. Subtopik folder ubahan dikekalkan (1.1, 1.2, 1.3). Penyelesaian masalah guna 4 kotak."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "1.1", "name": "Direct Variation", "col": "#38BDF8"}, {"no": "1.2", "name": "Inverse Variation", "col": "#F472B6"}, {"no": "1.3", "name": "Combined Variation", "col": "#FBBF24"}]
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


x, y, z, k = i('x'), i('y'), i('z'), i('k')
PR = '∝'


def SVh(inner, aria, h, y0=0):
    return f'<svg class="sl-svg" viewBox="0 {y0} 500 {h:.0f}" role="img" aria-label="{aria}">{inner}</svg>'


def near(a, b):
    return abs(a - b) < 1e-9


def ps4(a, b, c_, d, s, fs=15):
    return work([('Understanding the problem', a), ('Planning a strategy', b), ('Implementing the strategy', c_), ('Making a conclusion', d)], s, 2, fs)


# =====================================================================
# 1.1 UBAHAN LANGSUNG
# =====================================================================
s = '1.1'
c = COL[s]
g = GF.Gr((70, 30, 450, 300), (0, 5), (0, 5), 1, 1, xl=x, yl=y, labels=False)
g.seg((0, 0), (4.6, 4.6), TR, 4).text(3.3, 4.4, 'y = kx', AM, 16)
S(s, 'DEFINITION', 'Meaning of direct variation',
  p('A chef needs to determine the ingredients used according to the number of servings. If the ingredients used increase, then the number of servings also increases. Conversely, if the ingredients used decrease, then the number of servings also decreases.')
  + de(s, f'Direct variation describes the relation between two variables, such that when one variable {y} increases, the variable {x} also increases at the same rate and vice versa. This relation is also written as {y} varies directly as {x}.'),
  SVh(g.svg(), 'Graph of y against x for direct variation', 320, 10))

S(s, 'EXAMPLE 1', 'Changes in direct variation',
  p('In daily life, we often face situations involving the relation of changes in quantities. For example, the travel distance and the taxi fare.'),
  stack(work([('EXAMPLE 1', ['The total wage of a part-time salesperson varies directly as the number of hours he works. State the change in (a) the total wage if the number of hours is tripled, (b) the total wage if the number of hours decreases by 25%, (c) the number of working hours if the total wage is half of the original wage.']),
              ('Solution', ['(a) The total wage is tripled.', '(b) The total wage decreases by 25%.', '(c) The number of working hours is half of the original number of hours.'])], s, 1, 15)))

S(s, 'CONCEPT', 'Relation between two variables for direct variation',
  p(f'In direct variation, the quantity {y} is said to vary directly as {x} if and only if {F(y, x)} is a constant, known as the constant of proportionality, {k}.')
  + bul(s, [f'The graph of {y} against {x} is a straight line that passes through the origin.', f'{k} = {F(f"{y}₁", f"{x}₁")} = {F(f"{y}₂", f"{x}₂")} = {F(f"{y}₃", f"{x}₃")} = gradient of the straight line'])
  + formula(f'{y} {PR} {x}<sup>{i("n")}</sup> (variation relation) &nbsp;&nbsp; {y} = {k}{x}<sup>{i("n")}</sup> (equation form)', c)
  + p(f'where {i("n")} = 1, 2, 3, {F(1, 2)}, {F(1, 3)} and {k} is a constant. The graph of {y} against {x}<sup>{i("n")}</sup> is a straight line that passes through the origin where {k} is the gradient of the straight line.'),
  stack(table(['Statement', 'Relation'], [[f'{y} varies directly as {x}', f'{y} {PR} {x}'], [f'{y} varies directly as the square of {x}', f'{y} {PR} {x}²'], [f'{y} varies directly as the cube of {x}', f'{y} {PR} {x}³'],
                                    [f'{y} varies directly as the square root of {x}', f'{y} {PR} {sq(x)}'], [f'{y} varies directly as the cube root of {x}', f'{y} {PR} {sq(x, 3)}']], c, 15, False),
        note('The symbol ∝ means “is proportional to”. A constant is a value of a quantity that is fixed or does not change.', 'Info:')))

T2 = [2, 4, 6, 8, 10, 12]
Y2 = [9 * t for t in T2]
assert all(near(a / b, 9) for a, b in zip(Y2, T2))
S(s, 'EXAMPLE 2', 'Determining direct variation from a table',
  p(f'A toy car moves from rest. The distance travelled by the toy car, {y}, varies with time, {i("t")}, as shown in the table below. Determine whether {y} varies directly as {i("t")} or {i("t")}². Hence, write the relation in the form of variation.')
  + table([f'Time, {i("t")} (s)'] + [str(t) for t in T2], [[f'Distance, {y} (cm)'] + [str(v) for v in Y2]], c, 17),
  stack(table([f'{i("t")}'] + [str(t) for t in T2], [[F(y, i('t'))] + [str(v // t) for v, t in zip(Y2, T2)], [F(y, f'{i("t")}²')] + [f'{v / t ** 2:.2f}' for v, t in zip(Y2, T2)]], c, 16, rvrows=(0, 1)),
        work([('Solution', [f'{y} varies directly as {i("t")} because the value of {F(y, i("t"))} is a constant. Hence, {y} {PR} {i("t")}.', f'{y} does not vary directly as {i("t")}² because the value of {F(y, f"{i("t")}²")} is not a constant.'])], s, 1, 16)))

X3 = [1.0, 1.5, 2.0, 2.5]
Y3 = [6 * v * v for v in X3]
ga = GF.Gr((55, 30, 230, 240), (0, 3), (0, 40), 1, 10, xl=x, yl=y, fs=11)
for a, b in zip(X3, Y3):
    ga.pt(a, b, '', TR, r=5)
ga.curve(lambda t: 6 * t * t, 0.9, 2.55, TR, 3)
gb = GF.Gr((305, 30, 480, 240), (0, 7), (0, 40), 2, 10, xl=f'{x}²', yl=y, fs=11)
for a, b in zip(X3, Y3):
    gb.pt(a * a, b, '', GR, r=5)
gb.seg((0, 0), (6.6, 39.6), GR, 3)
S(s, 'EXAMPLE 3', 'Determining direct variation by drawing a graph',
  p(f'(a) By drawing the graph of {y} against {x}, determine whether {y} varies directly as {x}. (b) By drawing the graph of {y} against {x}², determine whether {y} varies directly as {x}².')
  + table([x] + [str(v) for v in X3], [[f'{x}²'] + [str(v * v) for v in X3], [y] + [str(v).rstrip('0').rstrip('.') for v in Y3]], c, 17)
  + work([('Solution', [f'(a) The graph of {y} against {x} is not a straight line that passes through the origin. Hence, {y} does not vary directly as {x}.', f'(b) The graph of {y} against {x}² is a straight line that passes through the origin. Hence, {y} varies directly as {x}².'])], s, 1, 17),
  SVh(ga.svg() + gb.svg() + GF.T(140, 285, '(a)', TX, 16) + GF.T(392, 285, '(b)', TX, 16), 'Graph of y against x and y against x squared', 300, 0))

assert near(1.2 / 0.064, 18.75) and near(1.2 / 0.4, 3) and near(4 / 250, 0.016)
S(s, 'EXAMPLE 4', 'Expressing the relation in the form of an equation',
  p(f'<b>EXAMPLE 4</b> It is given {i("m")} = 1.2 when {i("n")} = 0.064. Express {i("m")} in terms of {i("n")} if (a) {i("m")} varies directly as {i("n")}, (b) {i("m")} varies directly as the cube root of {i("n")}.')
  + work([('(a)', [f'{i("m")} {PR} {i("n")}', f'{i("m")} = {k}{i("n")}', f'1.2 = {k}(0.064)', f'{k} = {F("1.2", "0.064")} = 18.75', f'Hence, {i("m")} = 18.75{i("n")}']),
          ('(b)', [f'{i("m")} {PR} {sq(i("n"), 3)}', f'{i("m")} = {k}{sq(i("n"), 3)}', f'1.2 = {k}({sq("0.064", 3)})', f'{k} = {F("1.2", "0.4")} = 3', f'Hence, {i("m")} = 3{sq(i("n"), 3)}'])], s, 2, 17)
  + note(f'Write the relation in the form of an equation, then substitute the given values to obtain the value of {k}.', 'Tips:'),
  work([('EXAMPLE 5', [f'The extension of a spring, {x} cm, varies directly as the mass of the load, {i("w")} g, that it supports. It is given that the extension of the spring is 4 cm when a load of 250 g is placed. Express {x} in terms of {i("w")}.']),
        ('Solution', [f'{x} {PR} {i("w")}', f'{x} = {k}{i("w")}', f'4 = {k}(250)', f'{k} = {F(4, 250)} = 0.016', f'Hence, {x} = 0.016{i("w")}'])], s, 1, 17))

assert near(0.36 / 0.4, 0.9) and near(0.9 * 6, 5.4) and near(1.125 / 0.9, 1.25)
k7 = 6.93 / 4.2 ** 2
assert near(k7, 11 / 28) and near(math.sqrt(27.72 * 28 / 11), 8.4)
S(s, 'EXAMPLE 6', 'Calculating the value of a variable',
  p(f'<b>EXAMPLE 6</b> Given {y} varies directly as {x}. If {y} = 0.36 when {x} = 0.4, calculate the value of (a) {y} when {x} = 6, (b) {x} when {y} = 1.125.')
  + work([('Solution', [f'{y} = {k}{x}; 0.36 = {k}(0.4); {k} = 0.9. Hence, {y} = 0.9{x}', f'(a) When {x} = 6, {y} = 0.9(6) = 5.4', f'(b) When {y} = 1.125, 1.125 = 0.9{x}, {x} = {F("1.125", "0.9")} = 1.25'])], s, 1, 17),
  work([('EXAMPLE 7', [f'The area, {i("L")} cm², of a semicircle varies directly as the square of its diameter, {i("d")} cm. It is given that the area of the semicircle is 6.93 cm² when its diameter is 4.2 cm. Calculate the value of {i("d")} when {i("L")} = 27.72.']),
        ('Solution', [f'{i("L")} = {k}{i("d")}²; 6.93 = {k}(4.2)²; {k} = {F("6.93", "(4.2)²")} = {F(11, 28)}', f'Hence, {i("L")} = {F(11, 28)}{i("d")}²', f'When {i("L")} = 27.72, {i("d")}² = {F("27.72 × 28", 11)} = 70.56', f'{i("d")} = {sq("70.56")} = 8.4 cm']),
        ('Alternative Method (using the concept of proportion)', [f'{F(f"{i("L")}₁", f"{i("L")}₂")} = {F(f"({i("d")}₁)²", f"({i("d")}₂)²")}; {F("6.93", "27.72")} = {F("4.2²", f"({i("d")}₂)²")}; {i("d")}₂ = 8.4 cm'])], s, 1, 15))

assert near(1.6 / math.sqrt(16), 0.4) and near(0.4 * math.sqrt(36), 2.4)
S(s, 'EXAMPLE 8', 'Direct variation with a square root',
  p(f'The period of oscillation, {i("A")} seconds, of a simple pendulum varies directly as the square root of the length of the string, {i("p")} cm. It is given that a simple pendulum with a string length of 16 cm has a period of oscillation of 1.6 seconds. Calculate the period of oscillation, in seconds, if the length of the string is 36 cm.')
  + note('Robert Hooke introduced Hooke’s Law, which states that the extension of an elastic object is directly proportional to the force applied to stretch it, as long as it does not exceed its elastic limit.', 'Info:'),
  work([('Solution', [f'{i("A")} {PR} {sq(i("p"))}', f'{i("A")} = {k}{sq(i("p"))}', f'1.6 = {k}{sq(16)}', f'{k} = {F("1.6", 4)} = 0.4', f'Hence, {i("A")} = 0.4{sq(i("p"))}', f'When {i("p")} = 36, {i("A")} = 0.4{sq(36)} = 2.4 seconds']),
        ('Alternative Method', [f'{F(f"{i("A")}₁", f"{i("A")}₂")} = {F(sq(f"{i("p")}₁"), sq(f"{i("p")}₂"))}', f'{F("1.6", f"{i("A")}₂")} = {F(sq(16), sq(36))}', f'{i("A")}₂ = {F(f"1.6 × {sq(36)}", sq(16))} = 2.4 seconds'])], s, 1, 18))

S(s, 'DEFINITION', 'Joint variation',
  p(f'In Form 3, you learned how to calculate simple interest, {i("I")} = {i("Prt")}. This situation is one example of a joint variation relation.')
  + de(s, 'Joint variation is a direct variation in which one variable varies as the product of two or more other variables.')
  + formula(f'{y} {PR} {x}<sup>{i("m")}</sup>{z}<sup>{i("n")}</sup> &nbsp;&nbsp; {y} = {k}{x}<sup>{i("m")}</sup>{z}<sup>{i("n")}</sup>', c)
  + p(f'where {i("m")}, {i("n")} = 1, 2, 3, {F(1, 2)}, {F(1, 3)} and {k} is a constant.'),
  stack(work([('EXAMPLE 9', ['Write the relation using the symbol ∝ and the equation for each of the following.', f'(a) {i("a")} varies directly as {i("b")} and the square root of {i("c")}.', f'(b) {y} varies directly as the cube of {i("m")} and the square of {i("n")}.',
                                  f'(c) The volume of a prism, {i("V")} varies directly as its cross-sectional area, {i("A")} and its height, {i("h")}.', f'(d) The mass, {i("w")} of a cylindrical iron rod varies directly as its length, {i("p")} and the square of the diameter of its base, {i("d")}.']),
              ('Solution', [f'(a) {i("a")} {PR} {i("b")}{sq(i("c"))}, {i("a")} = {k}{i("b")}{sq(i("c"))}', f'(b) {y} {PR} {i("m")}³{i("n")}², {y} = {k}{i("m")}³{i("n")}²', f'(c) {i("V")} {PR} {i("Ah")}, {i("V")} = {k}{i("Ah")}', f'(d) {i("w")} {PR} {i("pd")}², {i("w")} = {k}{i("pd")}²'])], s, 1, 15),
        note(f'{y} {PR} {x}{z} is the combination of the two relations {y} {PR} {x} and {y} {PR} {z}.', 'Info:')))

assert near(8 / (2 ** 2 * 5), 0.4) and near(294.3 / (6 * 9.81 * 5), 1)
S(s, 'EXAMPLE 10', 'Joint variation in the form of an equation',
  p(f'<b>EXAMPLE 10</b> Given that {x} {PR} {y}²{z}, express {x} in terms of {y} and {z} if {x} = 8 when {y} = 2 and {z} = 5.')
  + work([('Solution', [f'{x} = {k}{y}²{z}', f'8 = {k}(2)²(5)', f'{k} = {F(8, 20)} = {F(2, 5)}', f'Hence, {x} = {F(f"2{y}²{z}", 5)}'])], s, 1, 18),
  stack(p(f'<b>EXAMPLE 11</b> The gravitational potential energy, {i("E")} Joules, of an object varies directly as its mass, {i("m")} kg, the gravitational acceleration, {i("g")} m s<sup>−2</sup> and its position at a height of {i("h")} m. Given that {i("E")} = 294.3 Joules when {i("m")} = 6 kg, {i("g")} = 9.81 m s<sup>−2</sup> and {i("h")} = 5 m, write an equation that relates {i("E")}, {i("m")}, {i("g")} and {i("h")}.'),
        work([('Solution', [f'{i("E")} {PR} {i("mgh")}', f'{i("E")} = {k}{i("mgh")}', f'294.3 = {k}(6)(9.81)(5)', f'{k} = {F("294.3", "(6)(9.81)(5)")} = 1', f'Hence, {i("E")} = {i("mgh")}'])], s, 1, 17)))

k12 = 9 / (1.2 * 2)
assert near(k12, 3.75) and near(k12 * 2 * 3, 22.5) and near((30 / (k12 * 4)) ** 3, 8)
S(s, 'EXAMPLE 12', 'Calculating values in joint variation',
  p(f'Three quantities, {i("S")}, {i("T")} and {i("U")} vary as shown in the table below. It is given that {i("S")} varies directly as {i("T")} and the cube root of {i("U")}. Calculate the value of {x} and of {y}.')
  + table([i('S'), i('T'), i('U')], [['9', '1.2', '8'], [x, '2', '27'], ['30', '4', y]], c, 18),
  work([('Solution', [f'{i("S")} = {k}{i("T")}{sq(i("U"), 3)}', f'9 = {k}(1.2)({sq(8, 3)}); {k} = {F(9, "(1.2)(2)")} = 3.75', f'Hence, {i("S")} = 3.75{i("T")}{sq(i("U"), 3)}',
                          f'When {i("T")} = 2 and {i("U")} = 27: {x} = 3.75(2)({sq(27, 3)}) = 22.5', f'When {i("S")} = 30 and {i("T")} = 4: 30 = 3.75(4){sq(y, 3)}', f'{sq(y, 3)} = {F(30, 15)} = 2, {y} = 2³ = 8'])], s, 1, 18))

k13 = 40 / 300
assert near(k13 * 270, 36)
S(s, 'EXAMPLE 13', 'Solving problems involving direct variation',
  p(f'Charles’ Law states that for a fixed mass of gas, the volume, {i("V")} cm³, of the gas is directly proportional to its absolute temperature, {i("T")} Kelvin, if the pressure of the gas is constant. It is given that a container contains 40 cm³ of gas at a temperature of 27°C. (a) Express {i("V")} in terms of {i("T")}. (b) Calculate the volume, in cm³, of the gas if the temperature changes to −3°C.')
  + note(f'Formula for converting temperature in degrees Celsius to Kelvin: {x}°C = (273 + {x}) K', 'Info:'),
  ps4([f'{i("V")} {PR} {i("T")}', f'{i("V")} = 40 when {i("T")} = (273 + 27) K'], ['(a) Write the direct variation in the form of an equation.', f'(b) Substitute the value of {i("T")} into the equation and calculate the volume of the gas.'],
      [f'(a) {i("V")} = {k}{i("T")}; 40 = {k}(273 + 27); {k} = {F(40, 300)} = {F(2, 15)}', f'(b) {i("V")} = {F(2, 15)}(273 − 3) = {F(2, 15)}(270) = 36 cm³'], [f'(a) {i("V")} = {F(2, 15)}{i("T")}', '(b) 36 cm³'], s, 15))

k14 = 360 / (6000 * 3)
assert near(k14, 0.02) and near(640 / (k14 * 8000), 4)
S(s, 'EXAMPLE 14', 'Joint variation problem',
  p(f'Puan Lina saves her money in a savings account. It is given that the interest, {i("I")} received varies directly as the principal, {i("p")} and the period in years, {i("t")} the money is saved. Puan Lina received an interest of RM360 when she saved RM6 000 for three years.')
  + p('(a) Calculate the saving period required for Puan Lina to receive an interest of RM640 with a principal of RM8 000. (b) Puan Lina wants to obtain the same amount of interest but reduce the saving period in (a). Should she increase or decrease her principal? Explain your answer.'),
  ps4([f'{i("I")} {PR} {i("pt")}', f'{i("I")} = 360 when {i("p")} = 6 000 and {i("t")} = 3'], [f'(a) Write the variation in the form of an equation and calculate the value of {i("t")} when {i("I")} = 640 and {i("p")} = 8 000.', '(b) Understand the change of each variable in the equation.'],
      [f'(a) 360 = {k}(6 000)(3); {k} = 0.02; {i("I")} = 0.02{i("pt")}', f'640 = (0.02)(8 000){i("t")}; {i("t")} = {F(640, 160)} = 4 years', f'(b) To maintain the value of {i("I")}: when {i("p")} increases, {i("t")} decreases.'],
      ['(a) 4 years', '(b) The principal needs to be increased because the amount of interest is directly proportional to the product of the principal and the period.'], s, 15))

# =====================================================================
# 1.2 UBAHAN SONGSANG
# =====================================================================
s = '1.2'
c = COL[s]
V15 = [4, 6, 8, 9, 12]
T15 = [36 / v for v in V15]
assert T15 == [9, 6, 4.5, 4, 3]
g = GF.Gr((70, 30, 450, 300), (0, 5), (0, 5), 1, 1, xl=x, yl=y, labels=False)
g.curve(lambda t: 2 / t, 0.42, 4.8, PK, 4).text(3.4, 1.2, 'y = k/x', AM, 16)
S(s, 'DEFINITION', 'Meaning of inverse variation',
  p('To balance a seesaw, a heavier person needs to sit closer to the fulcrum, or a lighter person needs to sit further away from the fulcrum. When the mass increases, the distance from the fulcrum decreases and vice versa.')
  + de(s, f'In inverse variation, the variable {y} increases when the variable {x} decreases at the same rate and vice versa. This relation is also written as {y} varies inversely as {x}.')
,
  SVh(g.svg(), 'Hyperbola graph of inverse variation', 320, 10))

S(s, 'EXAMPLE 15', 'Changes in inverse variation',
  p(f'Chia Ming runs a distance of 36 km. The table shows the relation between the time taken and his average speed. State the change in the average speed if the time taken (a) is doubled, (b) decreases by 1.5 times.'),
  stack(table([f'Time, {i("t")} (hours)'] + [str(t).rstrip('0').rstrip('.') for t in T15], [[f'Average speed, {i("v")} (km/h)'] + [str(v) for v in V15]], c, 16),
        work([('Solution', ['(a) Time 4.5 hours → 9 hours (×2), speed 8 → 4 (÷2). When the time taken is doubled, the average speed is halved.',
                                '(b) Time 9 hours → 6 hours (÷1.5), speed 4 → 6 (×1.5). When the time taken decreases by 1.5 times, the average speed increases by 1.5 times.'])], s, 1, 16)))

S(s, 'CONCEPT', 'Relation between two variables for inverse variation',
  bul(s, [f'The value of {x}{y} is a constant represented by {k}.', f'The graph of {y} against {x} is a hyperbola.', f'The graph of {y} against {F(1, x)} is a straight line that starts from the origin ({x} ≠ 0).', f'{k} = {x}₁{y}₁ = {x}₂{y}₂ = {x}₃{y}₃ = gradient of the graph of {y} against {F(1, x)}'])
  + formula(f'{y} {PR} {F(1, f"{x}<sup>{i("n")}</sup>")} (variation relation) &nbsp;&nbsp; {y} = {F(k, f"{x}<sup>{i("n")}</sup>")} (equation form)', c)
  + p(f'where {i("n")} = 1, 2, 3, {F(1, 2)}, {F(1, 3)} and {k} is a constant.'),
  stack(table(['Statement', 'Relation'], [[f'{y} varies inversely as {x}', f'{y} {PR} {F(1, x)}'], [f'{y} varies inversely as the square of {x}', f'{y} {PR} {F(1, f"{x}²")}'], [f'{y} varies inversely as the cube of {x}', f'{y} {PR} {F(1, f"{x}³")}'],
                                    [f'{y} varies inversely as the square root of {x}', f'{y} {PR} {F(1, sq(x))}'], [f'{y} varies inversely as the cube root of {x}', f'{y} {PR} {F(1, sq(x, 3))}']], c, 15, False)))

X16 = [2, 3, 4, 5, 6]
T16 = [480 // v for v in X16]
assert all(a * b == 480 for a, b in zip(X16, T16))
X17 = [2, 4, 5, 10]
Y17 = [4 / v for v in X17]
g = GF.Gr((80, 30, 450, 330), (0, 0.6), (0, 2.4), 0.1, 0.4, xl=F(1, x).replace('class="fr"', 'class="fr"') if False else '1/x', yl=y, fs=12)
for a, b in zip(X17, Y17):
    g.pt(1 / a, b, '', PK, r=5.5)
g.seg((0, 0), (0.55, 2.2), PK, 3)
S(s, 'EXAMPLE 16', 'Determining inverse variation',
  p(f'The time, {i("t")} minutes, needed to complete a furniture assembly job varies inversely as the number of workers, {x}. By calculating the values of {x}{i("t")} and {x}²{i("t")}, determine whether {i("t")} varies inversely as {x} or {x}².')
  + table([x] + [str(v) for v in X16], [[i('t')] + [str(v) for v in T16], [f'{x}{i("t")}'] + [str(a * b) for a, b in zip(X16, T16)], [f'{x}²{i("t")}'] + [str(a * a * b) for a, b in zip(X16, T16)]], c, 16, rvrows=(1, 2))
,
  work([('Solution', [f'The value of {x}{i("t")} is a constant, whereas the value of {x}²{i("t")} is not a constant.', f'Hence, {i("t")} varies inversely as {x}, that is {i("t")} {PR} {F(1, x)}.'])], s, 1, 19))

S(s, 'EXAMPLE 17', 'Showing inverse variation with a graph',
  p(f'Two quantities, {x} and {y}, vary according to the table. Draw the graph of {y} against {F(1, x)} and show that {y} varies inversely as {x}.')
  + table([x] + [str(v) for v in X17], [[F(1, x)] + [str(1 / v) for v in X17], [y] + [str(v).rstrip('0').rstrip('.') for v in Y17]], c, 17, rvrows=(0,))
  + p(f'The graph of {y} against {F(1, x)} is a straight line that starts from the origin. Hence, {y} varies inversely as {x}.'),
  SVh(g.svg(), 'Graph of y against 1/x', 360, 10))

assert near(5 * 0.16, 0.8) and near(5 * 0.4, 2) and near(20 * 1.5 ** 2, 45) and 3 * 8 / 1.5 == 16
S(s, 'EXAMPLE 18', 'Expressing inverse variation in the form of an equation',
  p(f'<b>EXAMPLE 18</b> Given {x} = 0.16 when {y} = 5. Express {y} in terms of {x} if (a) {y} varies inversely as {x}, (b) {y} varies inversely as the square root of {x}.')
  + work([('(a)', [f'{y} = {F(k, x)}', f'5 = {F(k, "0.16")}', f'{k} = 5(0.16) = 0.8', f'Hence, {y} = {F("0.8", x)}']), ('(b)', [f'{y} = {F(k, sq(x))}', f'5 = {F(k, sq("0.16"))}', f'{k} = 5(0.4) = 2', f'Hence, {y} = {F(2, sq(x))}'])], s, 2, 17),
  stack(p(f'<b>EXAMPLE 19</b> The gravitational force, {i("F")}, varies inversely as the square of the distance between two objects, {i("d")}. It is given that the gravitational force is 20 N when the distance is 1.5 cm. Write an expression of {i("F")} in terms of {i("d")}.'), work([('Solution of Example 19', [f'{i("F")} {PR} {F(1, f"{i("d")}²")}', f'{i("F")} = {F(k, f"{i("d")}²")}', f'20 = {F(k, "(1.5)²")}', f'{k} = 20(1.5)² = 45', f'Hence, {i("F")} = {F(45, f"{i("d")}²")}'])], s, 1, 17)))

S(s, 'EXAMPLE 20', 'Calculating values in inverse variation',
  p(f'Given {i("p")} varies inversely as {i("q")}. If {i("p")} = 3 when {i("q")} = 8, calculate the value of {i("p")} when {i("q")} = 1.5.'),
  work([('Solution', [f'{i("p")} {PR} {F(1, i("q"))}', f'{i("p")} = {F(k, i("q"))}', f'3 = {F(k, 8)}; {k} = 3(8) = 24', f'Hence, {i("p")} = {F(24, i("q"))}', f'When {i("q")} = 1.5, {i("p")} = {F(24, "1.5")} = 16']),
        ('Alternative Method (using the concept of proportion)', [f'{i("p")}₁{i("q")}₁ = {i("p")}₂{i("q")}₂', f'3 × 8 = {i("p")}₂ × 1.5', f'{i("p")}₂ = {F("3 × 8", "1.5")} = 16'])], s, 1, 18))

assert 200 * 60 == 12000 and 12000 / 150 == 80
S(s, 'EXAMPLE 21', 'Solving problems involving inverse variation',
  p(f'Based on Boyle’s Law, the pressure of a gas, {i("p")}, for a fixed mass of gas is inversely proportional to the volume of the gas, {i("V")}, if the temperature of the gas is constant. When the volume of gas in a cylinder is 60 cm³, the pressure of the gas is 200 kPa. Calculate the volume of the gas, in cm³, when the pressure of the gas in the cylinder is 150 kPa.'),
  ps4([f'{i("p")} is inversely proportional to {i("V")}', f'When {i("V")} = 60 cm³, {i("p")} = 200 kPa'], [f'Determine the relation between {i("p")} and {i("V")} in the form of an equation. Then, calculate the value of {i("V")} when {i("p")} = 150 kPa.'],
      [f'{i("p")} = {F(k, i("V"))}; 200 = {F(k, 60)}; {k} = 12 000', f'Hence, {i("p")} = {F("12 000", i("V"))}', f'When {i("p")} = 150, {i("V")} = {F("12 000", 150)} = 80 cm³'], [f'When {i("p")} = 150 kPa, {i("V")} = 80 cm³'], s, 16))

# =====================================================================
# 1.3 UBAHAN BERGABUNG
# =====================================================================
s = '1.3'
c = COL[s]
k22 = 6 * 4 / 9
assert near(k22, 8 / 3)
S(s, 'DEFINITION', 'Combined variation',
  de(s, 'Combined variation involves a combination of direct variation or joint variation, and inverse variation.')
  + p(f'For a combined variation, {y} varies directly as {x}<sup>{i("m")}</sup> and inversely as {z}<sup>{i("n")}</sup> can be written as')
  + formula(f'{y} {PR} {F(f"{x}<sup>{i("m")}</sup>", f"{z}<sup>{i("n")}</sup>")} &nbsp;&nbsp; {y} = {F(f"{k}{x}<sup>{i("m")}</sup>", f"{z}<sup>{i("n")}</sup>")}', c)
  + p(f'where {i("m")}, {i("n")} = 1, 2, 3, {F(1, 2)}, {F(1, 3)} and {k} is a constant.'),
  work([('EXAMPLE 22', [f'It is given that {y} varies directly as the square of {x} and inversely as the square root of {z}. If {y} = 6 when {x} = 3 and {z} = 16, express {y} in terms of {x} and {z}.']),
        ('Solution', [f'{y} {PR} {F(f"{x}²", sq(z))}', f'{y} = {F(f"{k}{x}²", sq(z))}', f'6 = {F(f"{k}(3)²", sq(16))}', f'{k} = {F("6(4)", 9)} = {F(8, 3)}', f'Hence, {y} = {F(f"8{x}²", f"3{sq(z)}")}'])], s, 1, 18))

k23 = 5 * 0.8 / 8
assert near(k23, 0.5) and near(27 / (2 * 13.5), 1) and near(0.4 * 2 * 1.25, 1)
S(s, 'EXAMPLE 23', 'Calculating values in combined variation',
  p(f'The table below shows the relation between {i("P")}, {i("Q")} and {i("R")}. Given {i("P")} varies directly as the cube of {i("Q")} and inversely as {i("R")}. Calculate the value of {x} and of {y}.')
  + table([i('P'), i('Q'), i('R')], [['5', '2', '0.8'], ['13.5', '3', x], ['0.4', y, '1.25']], c, 18),
  work([('Solution', [f'{i("P")} = {F(f"{k}{i("Q")}³", i("R"))}', f'5 = {F(f"{k}(2)³", "0.8")}; {k} = {F("5(0.8)", 8)} = 0.5', f'Hence, {i("P")} = {F(f"{i("Q")}³", f"2{i("R")}")}',
                          f'When {i("P")} = 13.5, {i("Q")} = 3: 13.5 = {F("3³", f"2{x}")}; {x} = {F(27, 27)} = 1', f'When {i("P")} = 0.4, {i("R")} = 1.25: 0.4 = {F(f"{y}³", "2(1.25)")}; {y}³ = 1; {y} = 1'])], s, 1, 18))

k24 = 40000 * 0.025 / 80
assert near(k24, 12.5) and near(k24 * 100 / 0.4, 3125)
S(s, 'EXAMPLE 24', 'Solving problems involving combined variation',
  p(f'The pressure, {i("p")} N m<sup>−2</sup>, on the wheel of a wheelbarrow varies directly as the mass of the wheelbarrow, {i("m")} kg, and inversely as the surface area of contact of the wheel with the ground, {i("l")} m². It is given that the pressure on the wheel is 40 000 N m<sup>−2</sup> when the mass of the wheelbarrow is 80 kg and the surface area of contact is 0.025 m².')
  + p(f'(a) Calculate the value of {i("p")} when {i("m")} = 100 and {i("l")} = 0.4. (b) What can be done so that the pressure on the wheel decreases if the mass of the wheelbarrow is constant?'),
  ps4([f'{i("p")} varies directly as {i("m")} and inversely as {i("l")}', f'When {i("m")} = 80 and {i("l")} = 0.025, {i("p")} = 40 000'],
      [f'(a) Determine the relation in the form of an equation, then substitute {i("m")} = 100 and {i("l")} = 0.4.', '(b) Understand the change of each variable in the equation.'],
      [f'(a) {i("p")} = {F(f"{k}{i("m")}", i("l"))}; 40 000 = {F(f"{k}(80)", "0.025")}; {k} = 12.5', f'{i("p")} = {F("(12.5)(100)", "0.4")} = 3 125 N m<sup>−2</sup>', f'(b) If {i("m")} is constant, {i("p")} decreases when {i("l")} increases.'],
      ['(a) 3 125 N m<sup>−2</sup>', '(b) Use a wider wheel because the pressure decreases when the surface area of contact increases.'], s, 15))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'ubahan', 'slides_en.js')
HEAD = '/* Chapter 1 Form 5 notes (English DLP), following the Form 5 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
