"""Bab 3 T2 Rumus Algebra (ENGLISH / DLP): terjemahan nota BM (bina_bab3_t2.py)."""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'helpers.py')).read())
SUBS = [{"no": "3.1.1", "name": "Writing Formulae", "col": "#38BDF8"}, {"no": "3.1.2", "name": "Subject of Formula", "col": "#A78BFA"}, {"no": "3.1.3", "name": "Solving Problems", "col": "#34D399"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()


def E(s):
    s = s.replace('^2', '²').replace('*', ' × ').replace(' - ', ' − ').replace('(-', '(−').replace('= -', '= −')
    s = re.sub(r'^-', '−', s)
    return re.sub(r'([a-z]+)', r'<i>\1</i>', s)


def F(a, b):
    return f'<span class="fr"><span>{E(a)}</span><span>{E(b)}</span></span>'


def sq(x):
    return f'√<span style="display:inline-block;border-top:2px solid currentColor;padding:2px 3px 0;line-height:1.15">{x}</span>'


def pen(sub, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(sub, items)


def four(sub, a, b, c, d):
    return steps(sub, [f'<b>Understanding the problem:</b> {a}', f'<b>Planning the strategy:</b> {b}', f'<b>Implementing the strategy:</b> {c}', f'<b>Conclusion:</b> {d}'])


def work(blocks, sub, cols=1):
    c = COL[sub]
    out = []
    for lb, lines in blocks:
        inner = ''.join(f'<div class="rv">{ln}</div>' for ln in lines)
        out.append(f'<div>{f"<b style=\"color:{c}\">{lb}</b> " if lb else ""}{inner}</div>')
    return ('<div style="width:100%;align-self:flex-start;background:#131C2E;border:1px solid #22304A;border-radius:22px;padding:18px 22px;'
            + ('display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;' if cols == 2 else 'display:flex;flex-direction:column;gap:10px;') + 'font-size:19px;line-height:1.45">' + ''.join(out) + '</div>')


# =====================================================================
# 3.1.1 MEMBENTUK RUMUS
# =====================================================================
s = '3.1.1'
S(s, 'DEFINITION', 'Algebraic formulae',
  de(s, '<b>Algebraic expression</b> is a combination of two or more algebraic terms. The <b>algebraic formulae</b> combines an algebraic expression using addition, subtraction, multiplication or division and is written in the form of an equation.')
  + bul(s, ['<b>Variables</b> is a quantity where the value is not known or can be changed.', '<b>Constant</b> is a quantity where the value is fixed.',
            'Algebraic formulae involve equations that connect a few variables.']),
  work([('Example', [f'Perimeter of an isosceles triangle: {E("P = a + 2b")}', f'{E("P")}, {E("a")} and {E("b")} are variables.', '2 is a constant.'])], s))

th = 'padding: 10px 12px; text-align: left; font-size: 19px; border-bottom: 2px solid #22304A; color: #94A3B8'
td = 'padding: 10px 12px; font-size: 20px; font-weight: 600; border-bottom: 1px solid #22304A'
rows = [('Sumazau', 'a', '3c', '2a'), ('Kuda Kepang', '2b', 'b', '4b'), ('Lion', '2c', '2a', 'c')]
tab = (f'<div class="sl-table"><table style="width: 100%; border-collapse: collapse; background: #131C2E"><thead><tr><th style="{th}">Types of dance</th><th style="{th}">Malay</th><th style="{th}">Chinese</th><th style="{th}">Indian</th></tr></thead><tbody>'
       + ''.join(f'<tr><td style="{td}">{a}</td><td style="{td}">{E(b)}</td><td style="{td}">{E(c)}</td><td style="{td}">{E(d)}</td></tr>' for a, b, c, d in rows) + '</tbody></table></div>')
S(s, 'CONCEPT', 'Forming algebraic formulae',
  p('A cultural club will perform at a school-level cultural night. The table shows the number of dancers according to the types of dance and race represented by an alphabet. Write a formula for each of the following subject.')
  + bul(s, [f'(a) {E("s")}, number of Chinese dancers.', f'(b) {E("d")}, number of Kuda Kepang dancers.', f'(c) {E("w")}, number of Indian and Malay dancers.'])
  + note(f'{E("s")}, {E("d")} and {E("w")} are the subjects of the formulae and can be written on the left or the right.', 'Tips:'),
  '<div style="width:100%;display:flex;flex-direction:column;gap:12px">' + tab
  + work([('', [f'The formula formed {E("s = 3c + b + 2a")}', E('d = 2b + b + 4b = 7b'), E('w = 3a + 6b + 3c'), 'The formula is formed by the relationship between a few variables.'])], s) + '</div>')

S(s, 'EXAMPLE 1', 'Forming formulae from situations',
  p(f'Suzi sold two types of cakes of different prices. The chocolate cake sold at RM4 a slice. The cheese cake was sold at twice the price of the chocolate cake. In conjunction with the opening of a new branch, she gave 20% discount for all cakes. Determine a formula to calculate the selling price of the cake, if {E("m")} slices of chocolate cake and {E("n")} slices of cheese cake were sold.')
  + note(f'The variables in a formula can be represented by the letters {E("a")} to {E("z")}. {E("z")} in the formula written on the left is known as the subject of formula.', 'Tips:'),
  work([('', ['Price of cheese cake = twice the price of the chocolate cake = 2 × RM4 = RM8', f'Selling price, {E("z")} = [(number of chocolate cake × price) + (number of cheese cake × price)] × discount',
               f'= [({E("m")} × RM4) + ({E("n")} × RM8)] × (100% − 20%)', f'= (RM4{E("m")} + RM8{E("n")}) × 80%', E('= (4m + 8n) × 0.8'),
               f'where {E("z")} = selling price, {E("m")} = number of chocolate cake, {E("n")} = number of cheese cake', f'The algebraic formula: {E("z = 0.8(4m + 8n) = 3.2m + 6.4n")}'])], s))

# =====================================================================
# 3.1.2 MENUKAR PERKARA RUMUS
# =====================================================================
s = '3.1.2'
k = [P([(250, 60), (360, 370), (140, 370)], PU), '<text x="250" y="405" fill="#E6EDF7" font-family="Inter, sans-serif" font-size="22" font-weight="700" font-style="italic" text-anchor="middle">a</text>',
     '<text x="172" y="215" fill="#E6EDF7" font-family="Inter, sans-serif" font-size="22" font-weight="700" font-style="italic" text-anchor="middle">b</text>',
     '<text x="328" y="215" fill="#E6EDF7" font-family="Inter, sans-serif" font-size="22" font-weight="700" font-style="italic" text-anchor="middle">b</text>']
S(s, 'CONCEPT', 'Changing the subject of formula',
  de(s, 'The subject of a formula can be a variable for the algebraic formula and the variable can be the subject of an algebraic formula.')
  + p(f'Perimeter, {E("P")} for an isosceles triangle can be expressed in {E("a")} and {E("b")} as {E("P = a + 2b")}. The subject of formula of the equation above can be changed as shown.')
  + steps(s, [f'(i) {E("a = P − 2b")}', f'(ii) {E("b")} = {F("P − a", "2")}']),
  box(''.join(k + [T(250, 435, 'Tips: The coefficient of the subject of formula must be 1.', AM, 15), T(250, 457, 'The subject of formula is best written on the left.', AM, 15)]), 'Isosceles triangle with base a and two sides b'))

S(s, 'DEFINITION', 'Subject of formula',
  de(s, '<b>Subject of formula</b> is a dependant variable expressed in terms of an independent variable of a formula. The subject of formula always has coefficient 1.')
  + p('Determining the subject of formula involves')
  + bul(s, ['(a) one of the basic mathematical operations.', '(b) square operations or square root.', '(c) a combination of basic and square operations or square root.'])
  + note('You have learned to solve linear equation using the following three methods: (a) Trial and improvement (b) Application of equality concept (c) Back track.', 'Flashback:'), '')

S(s, 'EXAMPLE 2', 'Expressing m as the subject of formula',
  p(f'State {E("m")} as the subject of formula.')
  + bul(s, [f'(a) {E("k = m + r")}', f'(b) {E("c = 3s − m")}', f'(c) {E("a")} = {F("7", "3m")}', f'(d) {E("t")} = {F("m − n", "−4")}']),
  work([('(a)', [E('m + r = k'), E('m + r − r = k − r'), f'Hence, {E("m = k − r")}']),
        ('(b)', [E('3s − m = c'), E('3s − 3s − m = c − 3s'), E('−m = c − 3s'), f'Hence, {E("m = 3s − c")}']),
        ('(c)', [f'{E("a × 3m")} = {F("7", "3m")} × {E("3m")}', E('3am = 7'), f'Hence, {E("m")} = {F("7", "3a")}']),
        ('(d)', [f'{F("m − n", "−4")} × (−4) = {E("t")} × (−4)', E('m − n = −4t'), f'Hence, {E("m = n − 4t")}'])], s, 2))

S(s, 'EXAMPLE 3', 'Subject of formula involving squares and square roots',
  p(f'State {E("p")} as the subject of formula.')
  + bul(s, [f'(a) {E("k")} = {sq(E("p"))}', f'(b) {E("r = p^2")}', f'(c) {E("w")} = {sq(F("p", "5"))}', f'(d) {E("t")} = {F("1", "p^2")}'])
  + note(f'({sq(E("a"))})² = {E("a")}, {sq(E("a²"))} = {E("a")}. Both sides of the equation are squared or square rooted.', 'Tips:'),
  work([('(a)', [f'{sq(E("p"))} = {E("k")}', f'({sq(E("p"))})² = ({E("k")})²', E('p = k^2')]), ('(b)', [E('p^2 = r'), f'{sq(E("p²"))} = {sq(E("r"))}', f'{E("p")} = {sq(E("r"))}']),
        ('(c)', [f'({sq(F("p", "5"))})² = {E("w^2")}', f'{F("p", "5")} = {E("w^2")}', E('p = 5w^2')]), ('(d)', [E('tp^2 = 1'), f'{E("p^2")} = {F("1", "t")}', f'{E("p")} = {sq(F("1", "t"))}'])], s, 2))

# =====================================================================
# 3.1.3 MENENTUKAN NILAI PEMBOLEH UBAH DAN PENYELESAIAN MASALAH
# =====================================================================
s = '3.1.3'
S(s, 'EXAMPLE 4', 'Determining the value of variable',
  de(s, 'The value of a subject of a formula can be obtained when all variable values are given. On the other hand, the value of a variable can be obtained when the value of subject of the formula and the other variables are given.')
  + p(f'Given {E("w = 6t − 4u")}, calculate the following. (a) value {E("w")} when {E("t")} = 5 and {E("u")} = −3 (b) value {E("t")} when {E("w")} = 18 and {E("u")} = 3'),
  work([('(a)', [f'Substitute {E("t")} = 5 and {E("u")} = −3 into the formula.', E('w = 6(5) − 4(−3)'), '= 30 + 12', '= 42']),
        ('(b)', [f'Substitute {E("w")} = 18 and {E("u")} = 3 into the formula.', E('6t − 4(3) = 18'), E('6t = 18 + 12'), f'{E("t")} = {F("30", "6")}', E('t = 5')])], s))

S(s, 'EXAMPLE 5', 'Value of a variable involving squares',
  p(f'Given {E("m")} = {F("1", "4")}{E("(p − q)^2")}, calculate the value {E("q")} if {E("m")} = 9 and {E("p")} = 2.')
  + note(f'Alternative method: Substitute {E("m")} = 9 and {E("p")} = 2 directly into the formula: 9 = {F("1", "4")}(2 − {E("q")})², 36 = (2 − {E("q")})², 6 = 2 − {E("q")}, {E("q")} = −4', 'Tips:'),
  work([('', [f'{E("m")} × 4 = {F("1", "4")}{E("(p − q)^2")} × 4', E('4m = (p − q)^2'), f'{sq(E("4m"))} = {sq(E("(p − q)²"))}', f'{E("p − q")} = {sq(E("4m"))}', f'−{E("q")} = {sq(E("4m"))} − {E("p")}',
               f'{E("q")} = {E("p")} − {sq(E("4m"))}', f'{E("q")} = 2 − {sq("4(9)")}  (Substitute {E("m")} = 9 and {E("p")} = 2)', E('q = 2 − 6'), E('q = −4')])], s))

S(s, 'EXAMPLE 6', 'Solving problems',
  p('The price of a fried chicken at a school canteen is three times the price of a bun. With RM10, Azman bought two buns and a piece of chicken and saved the balance of RM5. With RM20, how many pieces of fried chicken can he buy with the same number of buns?')
  + note('Solve in four steps: understand, plan, implement and conclude.', 'Reminder:'),
  work([('Understanding the problem', ['The number of fried chicken bought with RM20.']),
        ('Planning the strategy', [f'Represent the price of bun and chicken with the letter {E("x")}. Price of bun = RM{E("x")}, Price of chicken = RM3{E("x")}', f'2(RM{E("x")}) + RM3{E("x")} + RM5 = RM10, {E("5x + 5 = 10")}, {E("x")} = {F("10 − 5", "5")} = 1',
                                'Thus, the price of a bun is RM1 and the price of a piece of chicken is RM3.']),
        ('Implementing the strategy', [f'Represent the number of fried chicken with {E("y")}.', f'(RM1 × 2) + (RM3 × {E("y")}) = RM20, {E("2 + 3y = 20")}, {E("y")} = {F("20 − 2", "3")} = 6']),
        ('Conclusion', ['Azman can buy 6 pieces of fried chicken.'])], s))

OUTFILE = os.path.join(HERE, '..', '..', 'rumus', 'slides_en.js')
HEAD = '/* Nota Bab 3 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
