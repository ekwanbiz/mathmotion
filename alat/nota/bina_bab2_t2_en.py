"""Bab 2 T2 Pemfaktoran (ENGLISH / DLP): terjemahan nota BM (bina_bab2_t2.py)."""
import re
import os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'helpers.py')).read())
SUBS = [{"no": "2.1", "name": "Expansion", "col": "#38BDF8"}, {"no": "2.2", "name": "Factorisation", "col": "#34D399"},
        {"no": "2.3", "name": "Algebraic Expressions and Laws of Basic Arithmetic Operations", "col": "#A78BFA"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()


def E(s):
    """ungkapan matematik: huruf condong, tolak tipografi, kuasa."""
    s = s.replace('^2', '²').replace('^3', '³').replace('*', ' × ').replace(' - ', ' − ').replace('(-', '(−').replace('= -', '= −')
    s = re.sub(r'^-', '−', s)
    return re.sub(r'([a-z]+)', r'<i>\1</i>', s)


def SV(s):
    """ungkapan untuk teks SVG (tspan condong)."""
    return E(s).replace('<i>', '<tspan font-style="italic">').replace('</i>', '</tspan>')


def F(a, b):
    return f'<span class="fr"><span>{E(a)}</span><span>{E(b)}</span></span>'


def work(blocks, sub):
    c = COL[sub]
    out = []
    for lb, lines in blocks:
        inner = ''.join(f'<div class="rv">{ln}</div>' for ln in lines)
        out.append(f'<div>{f"<b style=\"color:{c}\">{lb}</b> " if lb else ""}{inner}</div>')
    return ('<div style="width:100%;align-self:flex-start;background:#131C2E;border:1px solid #22304A;border-radius:22px;padding:18px 22px;'
            'display:flex;flex-direction:column;gap:10px;font-size:19px;line-height:1.45">' + ''.join(out) + '</div>')


def four(sub, a, b, c, d):
    return steps(sub, [f'<b>Understanding the problem:</b> {a}', f'<b>Planning the strategy:</b> {b}', f'<b>Implementing the strategy:</b> {c}', f'<b>Conclusion:</b> {d}'])


def cross(a1, a2, c1, c2, mid1, mid2, sumtxt, xv='x'):
    """rajah pendaraban silang dalam SVG."""
    k = []
    for (x, y, t) in [(90, 110, a1), (90, 250, a2), (260, 110, c1), (260, 250, c2), (400, 110, mid1), (400, 250, mid2)]:
        k.append(T(x, y, t, TX, 24, fam=HEAD))
    k.append(f'<line x1="115" y1="115" x2="235" y2="240" stroke="{OBJ}" stroke-width="3"/><line x1="115" y1="240" x2="235" y2="115" stroke="{OBJ}" stroke-width="3"/>')
    k.append(f'<line x1="320" y1="70" x2="320" y2="330" stroke="{AX}" stroke-width="2"/><line x1="40" y1="290" x2="470" y2="290" stroke="{AX}" stroke-width="2"/>')
    k.append(T(250, 186, '(×)', AX, 18)); k.append(T(445, 186, '(+)', AX, 18))
    k.append(f'<g class="rv">{T(400, 330, sumtxt, GR, 24, fam=HEAD)}</g>')
    return box(''.join(k), 'Cross multiplication diagram')


# =====================================================================
# 2.1 KEMBANGAN
# =====================================================================
s = '2.1'
k = [f'<rect x="60" y="110" width="250" height="230" fill="{OBJ}33" stroke="{OBJ}" stroke-width="3"/>',
     f'<rect x="310" y="110" width="120" height="230" fill="{AM}33" stroke="{AM}" stroke-width="3"/>',
     T(185, 95, SV('x'), OBJ, 22), T(370, 95, '3', AM, 22), T(40, 232, SV('x'), TX, 22),
     T(185, 235, SV('x^2'), TX, 26), T(370, 235, SV('3x'), TX, 26),
     f'<g class="rv">{T(245, 400, SV("x(x + 3) = x^2 + 3x"), GR, 24)}</g>']
S(s, 'DEFINITION', 'Expansion of algebraic expressions',
  de(s, '<b>Expansion of algebraic expression</b> is the product of multiplication of one or two expressions in brackets.')
  + bul(s, ['When doing expansion of algebraic expressions, every term within the bracket needs to be multiplied with the term outside the bracket.',
            f'An algebraic expression is an expression that combines numbers, variables or other mathematical symbols with operations. For example, {E("2a + 5")}.']),
  box(''.join(k), 'Area of a rectangle x times (x + 3)'))

S(s, 'EXAMPLE 1', 'Expansion of one expression',
  p('Expand each of the following expressions.')
  + bul(s, [f'(a) {E("4(2 + 5w)")}', f'(b) {E("2p(p - 3q)")}', f'(c) {E("-3k(m + 4)")}', f'(d) −{F("3y", "4")}{E("(8y - 4z + 12x)")}'])
  + note('(+) × (+) = + &nbsp; (+) × (−) = − &nbsp; (−) × (+) = − &nbsp; (−) × (−) = +', 'Flashback:'),
  work([('(a)', [E('4(2 + 5w)'), E('= (4 × 2) + (4 × 5w)'), E('= 8 + 20w')]),
        ('(b)', [E('2p(p - 3q)'), E('= (2p × p) + [2p × (−3q)]'), E('= 2p^2 − 6pq')]),
        ('(c)', [E('-3k(m + 4)'), E('= (−3k × m) + (−3k × 4)'), E('= −3km − 12k')]),
        ('(d)', [f'= (−{F("3y", "4")} × {E("8y")}) + [−{F("3y", "4")} × (−{E("4z")})] + (−{F("3y", "4")} × {E("12x")})', E('= −6y^2 + 3yz − 9xy')])], s))

k = [f'<rect x="70" y="60" width="230" height="230" fill="{OBJ}33" stroke="{OBJ}" stroke-width="3"/>', f'<rect x="300" y="60" width="120" height="230" fill="{PU}33" stroke="{PU}" stroke-width="3"/>',
     f'<rect x="70" y="290" width="230" height="120" fill="{AM}33" stroke="{AM}" stroke-width="3"/>', f'<rect x="300" y="290" width="120" height="120" fill="{GR}33" stroke="{GR}" stroke-width="3"/>',
     T(185, 50, SV('a'), TX, 22), T(360, 50, SV('b'), TX, 22), T(52, 182, SV('a'), TX, 22), T(52, 357, SV('b'), TX, 22),
     T(185, 183, SV('a^2'), TX, 26), T(360, 183, SV('ab'), TX, 26), T(185, 358, SV('ab'), TX, 26), T(360, 358, SV('b^2'), TX, 26),
     f'<g class="rv">{T(245, 450, SV("(a + b)^2 = a^2 + 2ab + b^2"), GR, 22)}</g>']
S(s, 'CONCEPT', 'Expansion on two algebraic expressions',
  de(s, 'When doing expansion on two algebraic expressions in two brackets, every term in the first bracket must be multiplied with every term in the second bracket.')
  + p(f'For example, {E("(a + 3)(a + 2) = a(a + 2) + 3(a + 2) = a^2 + 2a + 3a + 6 = a^2 + 5a + 6")}')
  + note(f'{E("(a + b)(a + b) = (a + b)^2")}, {E("(a - b)(a - b) = (a - b)^2")}, {E("(a + b)(a - b) = a^2 - b^2")}', 'Tips:')
  + note(f'{E("(a + b)(a + b) ≠ a^2 + b^2")} and {E("(a - b)(a - b) ≠ a^2 - b^2")}', 'Attention:'),
  box(''.join(k), 'Square (a + b) times (a + b)'))

S(s, 'EXAMPLE 2', 'Expansion of two expressions',
  p('Expand each of the following expressions.')
  + bul(s, [f'(a) {E("(y + 2)(y - 5)")}', f'(b) {E("(3 + 2r)(4 + r)")}', f'(c) {E("(2r + 5s)(r - 3s)")}', f'(d) {E("(2p + 3)^2")}'])
  + note('Algebraic terms are arranged from the highest power to the lowest power.', 'Tips:'),
  work([('(a)', [E('= y(y - 5) + 2(y - 5)'), E('= y^2 − 5y + 2y − 10'), E('= y^2 − 3y − 10')]),
        ('(b)', [E('= 12 + 3r + 8r + 2r^2'), E('= 2r^2 + 11r + 12')]),
        ('(c)', [E('= 2r(r - 3s) + 5s(r - 3s)'), E('= 2r^2 − 6rs + 5rs − 15s^2'), E('= 2r^2 − rs − 15s^2')]),
        ('(d)', [E('= (2p + 3)(2p + 3)'), E('= 4p^2 + 6p + 6p + 9'), E('= 4p^2 + 12p + 9')])], s))

S(s, 'CONCEPT', 'Combined operations including expansion',
  de(s, "Combined operations for algebraic terms must be solved by following the 'BODMAS' rule.")
  + bul(s, ['<b>B</b> = Brackets', '<b>O</b> = Order', '<b>D</b> = Division', '<b>M</b> = Multiplication', '<b>A</b> = Addition', '<b>S</b> = Subtraction'])
  + note(f'Distributive Law: {E("a × (b + c) = a × b + a × c")}', 'Reminder:'), '')

S(s, 'EXAMPLE 3', 'Simplify',
  p('Simplify.')
  + bul(s, [f'(a) {E("(2w - 3)(3w - 1) - 5w")}', f'(b) {E("(r - 2t)^2 + 3rt")}', f'(c) {E("(x + y)(x - y) + x(x - 3y)")}']),
  work([('(a)', [E('= 2w(3w − 1) − 3(3w − 1) − 5w'), E('= 6w^2 − 2w − 9w + 3 − 5w'), E('= 6w^2 − 16w + 3')]),
        ('(b)', [E('= (r − 2t)(r − 2t) + 3rt'), E('= r^2 − 2rt − 2rt + 4t^2 + 3rt'), E('= r^2 − rt + 4t^2')]),
        ('(c)', [E('= x^2 − xy + xy − y^2 + x^2 − 3xy'), E('= 2x^2 − 3xy − y^2')])], s))

k = [f'<rect x="60" y="120" width="380" height="200" rx="10" fill="{AM}22" stroke="{AM}" stroke-width="3"/>',
     T(250, 100, SV('(2r − 1)') + ' m', TX, 22), T(475, 225, SV('(r + 3)') + ' m', TX, 20, anchor='end')]
S(s, 'EXAMPLE 4', 'Solving problems',
  p(f'Puan Maria has a piece of carpet, {E("(2r − 1)")} metre in length and {E("(r + 3)")} metre in width. Calculate the area of her carpet.')
  + p('<b>Solution:</b>')
  + steps(s, [f'Area = length × width = {E("(2r − 1)(r + 3)")}', f'{E("= 2r^2 + 6r − r − 3")} {E("= 2r^2 + 5r − 3")}', f'Hence, the size of the carpet is {E("(2r^2 + 5r − 3)")} square metres.']),
  box(''.join(k), 'Rectangular carpet'))

S(s, 'EXAMPLE 5', 'Solving problems',
  p(f'Ramesh received RM40 pocket money for {E("(y − 5)")} days. Everyday he spends RM{E("(x − 2)")} for a cup of coffee and RM{E("(x + 3)")} for a bowl of mee rebus. How much pocket money is he left with?')
  + four(s, 'Identify the total price of the coffee and mee rebus.', f'Determine the total expenses for {E("(y − 5)")} days using expansion.',
         'Calculate the balance using expansion.', f'The balance of pocket money is RM{E("(45 − 2xy − y + 10x)")}'),
  work([('Understanding the problem', [E('(x − 2) + (x + 3) = 2x + 1')]), ('Planning the strategy', ['Days × Price', E('= (y − 5)(2x + 1)'), E('= 2xy + y − 10x − 5')]),
        ('Implementing the strategy', ['Pocket money − Total expenses', E('= 40 − (2xy + y − 10x − 5)'), E('= 45 − 2xy − y + 10x')])], s))

# =====================================================================
# 2.2 PEMFAKTORAN
# =====================================================================
s = '2.2'
k = [T(250, 120, SV('a(b + c)'), OBJ, 30, fam=HEAD), T(250, 330, SV('ab + ac'), IMG, 30, fam=HEAD),
     arc(250, 225, 95, 140, 220, GR, True, 4), arc(250, 225, 95, 320, 40, PU, True, 4),
     T(90, 230, 'Expansion', GR, 18), T(410, 230, 'Factorisation', PU, 18)]
S(s, 'DEFINITION', 'Factors and factorisation concept',
  de(s, '<b>Factorisation</b> is the process of determining the factors of an algebraic expression or algebraic terms and when multiplied together will form the original expression. Factorisation is the reverse process of an expansion.')
  + p(f'For example, the factors of {E("5q")}: {E("1 × 5q")} and {E("5 × q")}. Therefore, the factors of {E("5q")} are 1, 5, {E("q")} and {E("5q")}.'),
  box(''.join(k), 'Expansion and factorisation are reverse processes'))

S(s, 'DEFINITION', 'Common factors and HCF',
  de(s, '<b>Common factor</b> is the factor of an algebra term that divides two or more other terms exactly. <b>Highest Common Factor (HCF)</b> is the largest of those common factors.')
  + p(f'Observe the expression {E("6x + 3 = 3(2x + 1)")}. 3 is the common factor for the expression {E("6x")} and 3.')
  + note("'1' is a factor of all algebraic terms.", 'Attention:'), '')

S(s, 'EXAMPLE 6', 'Common factors',
  p('List out all the common factors for each of the following terms.') + bul(s, [f'(a) {E("4m, 6mn")}', f'(b) {E("8p^2q, 4q^2r, 12pqr")}']),
  work([('(a)', [E('4m = 1 × 4m = 2 × 2m = 4 × m'), E('6mn = 1 × 6mn = 2 × 3mn = 3 × 2mn = m × 6n = 2m × 3n'),
                 f'Therefore, the common factors for {E("4m")} and {E("6mn")} are 1, 2, {E("m")} and {E("2m")}.']),
        ('(b)', [E('8p^2q = 1 × 2 × 2 × 2 × p × p × q'), E('4q^2r = 1 × 2 × 2 × q × q × r'), E('12pqr = 1 × 2 × 2 × 3 × p × q × r'),
                 f'The common factors are 1, 2, 4, {E("q")}, {E("2q")} and {E("4q")} as they can divide all the above terms exactly.'])], s))

S(s, 'EXAMPLE 7', 'HCF and factorisation',
  p(f'Algebraic expressions can be factorised using the Highest Common Factor (HCF). For example, {E("4x")} is the HCF of {E("8x")} and {E("12x^2")}. Therefore, the algebraic expression {E("8x + 12x^2")} can be written as a product of two factors, that is {E("4x(2 + 3x)")}. This is known as <b>factorisation</b>.')
  + bul(s, [f'1. Determine the HCF for each of the following terms. (a) {E("8k, 12km")} (b) {E("6x^2y, 9xy^2, 3xyz")}', f'2. Factorise each of the following expressions. (a) {E("5x + 20")} (b) {E("9m + 15m^2")}']),
  work([('1. (a)', [f'FSTB = {E("4k")}']), ('1. (b)', [f'FSTB = {E("3xy")}']),
        ('2. (a)', [f'HCF = 5. Therefore, {E("5(x + 4)")}']), ('2. (b)', [f'HCF = {E("3m")}. Therefore, {E("3m(3 + 5m)")}'])], s))

S(s, 'EXAMPLE 8', 'Difference of squares of two terms',
  de(s, f'{E("x^2 − y^2")} is the difference of squares. {E("x^2 − y^2")} can be factorised by using difference of perfect squares. This method can only be used if the two algebraic terms are perfect squares.')
  + p('Factorise each of the following expressions.') + bul(s, [f'(a) {E("c^2 − 1")}', f'(b) {E("16n^2 − 25")}', f'(c) {E("2y^2 − 50")}', f'(d) {E("3k^2 − 27")}']),
  work([('(a)', [E('= c^2 − 1^2'), E('= (c + 1)(c − 1)')]), ('(b)', [E('= (4n)^2 − 5^2'), E('= (4n + 5)(4n − 5)')]),
        ('(c)', [E('= 2(y^2 − 25)'), E('= 2(y^2 − 5^2)'), E('= 2(y + 5)(y − 5)')]), ('(d)', [E('= 3(k^2 − 9)'), E('= 3(k + 3)(k − 3)')])], s))

S(s, 'CONCEPT', 'Cross multiplication',
  de(s, f'Algebraic expressions of {E("ax^2 + bx + c")}, where {E("a ≠ 0")} and {E("a")}, {E("b")}, {E("c")} are integers, can be factorised using cross multiplication.')
  + steps(s, [f'Step 1: Compare the coefficients of {E("x^2 + 7x + 10")}. Hence, {E("a")} = 1, {E("b")} = 7 and {E("c")} = 10.', f'Steps 2 and 3: Factors of 10 are 1, 2, 5, 10. 2 and 5 are selected because they conform to {E("c")}, i.e. 2 × 5 = 10, and to {E("b")}, i.e. 2 + 5 = 7.',
              f'Steps 4 and 5: Do cross multiplication. Factors for {E("x^2 + 7x + 10")} are {E("(x + 2)(x + 5)")}.']),
  cross(SV('x'), SV('x'), '+2', '+5', SV('2x'), SV('5x'), SV('7x')))

S(s, 'EXAMPLE 9', 'Cross multiplication',
  p('Factorise each of the following expressions.') + bul(s, [f'(a) {E("x^2 − 8x + 16")}', f'(b) {E("m^2 − 3m − 10")}'])
  + p('<b>Solution:</b>')
  + steps(s, [f'(a) Multiplication of factors of 16: (−4) × (−4). (−4) + (−4) = −8. Hence, {E("x^2 − 8x + 16 = (x − 4)(x − 4)")}.',
              f'(b) Multiplication of factors of 10: 2 × (−5). 2 + (−5) = −3. Hence, {E("m^2 − 3m − 10 = (m + 2)(m − 5)")}.']),
  cross(SV('m'), SV('m'), '+2', '−5', SV('2m'), SV('−5m'), SV('−3m')))

S(s, 'EXAMPLE 10', 'Cross multiplication (a ≠ 1)',
  p(f'Factorise the following expression. {E("3m^2 + 10m + 8")}')
  + p('<b>Solution:</b>')
  + steps(s, [f'Multiplication of factors of 8: 1 × 8, 2 × 4', f'First trial: {E("(3m + 2)(m + 4)")} gives {E("12m + 2m = 14m")} ✗', f'Second trial: {E("(3m + 4)(m + 2)")} gives {E("6m + 4m = 10m")} ✓',
              f'Hence, {E("3m^2 + 10m + 8 = (3m + 4)(m + 2)")}.'])
  + note('Check the answer using expansion.', 'Tips:'),
  cross(SV('3m'), SV('m'), '+4', '+2', SV('4m'), SV('6m'), SV('10m')))

S(s, 'EXAMPLE 11', 'Negative coefficients',
  p('Factorise the following expressions.') + bul(s, [f'(a) {E("−3y^2 − 7y + 6")}', f'(b) {E("−2x^2 + 5x + 3")}'])
  + p('<b>Solution:</b>')
  + steps(s, [f'(a) Hence, {E("−3y^2 − 7y + 6 = (3y − 2)(−y − 3)")}.', f'(b) Hence, {E("−2x^2 + 5x + 3 = (2x + 1)(−x + 3)")}.']),
  cross(SV('3y'), SV('−y'), '−2', '−3', SV('2y'), SV('−9y'), SV('−7y')))

S(s, 'EXAMPLE 12', 'Common factors involving four terms',
  p(f'Using common factors involving 4 algebraic terms: {E("ab + ac + bd + cd = (ab + ac) + (bd + cd) = a(b + c) + d(b + c) = (b + c)(a + d)")}')
  + note('Group the terms with common factors in one bracket.', 'Tips:')
  + p('Factorise each of the following expressions.') + bul(s, [f'(a) {E("mn + 2n + 3m + 6")}', f'(b) {E("3px + 10qy − 6py − 5qx")}']),
  work([('(a)', [E('= (mn + 2n) + (3m + 6)'), E('= n(m + 2) + 3(m + 2)'), E('= (n + 3)(m + 2)')]),
        ('(b)', [E('= (3px − 6py) − (5qx − 10qy)'), E('= 3p(x − 2y) − 5q(x − 2y)'), E('= (x − 2y)(3p − 5q)')])], s))

mini = (f'<svg viewBox="0 0 500 250" width="100%" role="img" aria-label="Padang dengan dua kawasan segi tiga ditenggelami air">'
        f'<rect x="50" y="20" width="400" height="190" fill="{GR}22" stroke="{GR}" stroke-width="3"/>' + P([(50, 20), (250, 20), (50, 210)], OBJ) + P([(250, 20), (450, 20), (450, 210)], OBJ)
        + T(250, 240, SV('6x'), TX, 22) + '</svg>')
S(s, 'EXAMPLE 13', 'Solving problems',
  p(f'The area of a rectangular shaped football field is {E("(6x^2 + 18x)")} square metres. The field was flooded as shown. If the width of the field is {E("6x")} metre and the two flooded regions are congruent right-angled triangles, what is the area of the region that is not flooded?')
  + four(s, 'Identify the length of the field.', 'Determine the base and the area of the two triangles.', 'Area of the field − Area of two triangles', f'{E("(3x^2 + 9x)")} m²'),
  '<div style="width:100%;display:flex;flex-direction:column;gap:10px">' + mini + work([('', [f'Length = {F("6x^2 + 18x", "6x")} = {F("6x(x + 3)", "6x")} = {E("x + 3")}',
        f'Base = {E("6x ÷ 2 = 3x")}. Area of two triangles = 2 × ({F("1", "2")} × {E("3x")} × {E("(x + 3)")}) = {E("3x^2 + 9x")}',
        E('6x^2 + 18x − (3x^2 + 9x) = 3x^2 + 9x')])], s) + '</div>')

# =====================================================================
# 2.3 UNGKAPAN ALGEBRA DAN HUKUM OPERASI ASAS ARITMETIK
# =====================================================================
s = '2.3'
S(s, 'EXAMPLE 14', 'Addition and subtraction of algebraic expressions',
  p('You have learned expansion, factorisation and problem solving. Now try solving the following combined operations with expansion and factorisation.')
  + p('Simplify.') + bul(s, [f'(a) {E("3x^2 − 3(x + 6)")}', f'(b) {E("2w(w + 3) − 8")}']),
  work([('(a)', [E('= 3x^2 − 3x − 18'), E('= 3(x^2 − x − 6)'), E('= 3(x − 3)(x + 2)')]), ('(b)', [E('= 2w^2 + 6w − 8'), E('= 2(w^2 + 3w − 4)'), E('= 2(w + 4)(w − 1)')])], s))

S(s, 'EXAMPLE 15', 'Algebraic fractions with the same denominators',
  p('Simplify each of the following.') + bul(s, [f'(a) {F("3a", "7")} + {F("2a", "7")}', f'(b) {F("m", "3n")} − {F("4m", "3n")}', f'(c) {F("x + 3", "4y")} − {F("x − 2", "4y")}'])
  + note('The negative sign cannot be in the denominator. (−) × (−) = +', 'Reminder:'),
  work([('(a)', [f'= {F("5a", "7")}']), ('(b)', [f'= {F("m − 4m", "3n")}', f'= {F("−3m", "3n")}', f'= −{F("m", "n")}']),
        ('(c)', [f'= {F("x + 3 − (x − 2)", "4y")}', f'= {F("x + 3 − x + 2", "4y")}', f'= {F("5", "4y")}'])], s))

S(s, 'EXAMPLE 16', 'One of the denominators is a multiple of the other',
  p('One of the denominators is a multiple of the other denominator. Simplify each of the following expressions.')
  + bul(s, [f'(a) {F("5", "6p")} − {F("1", "3p")}', f'(b) {F("3", "mn")} − {F("2k", "n")}']) + note('Equalise the denominators.', 'Tips:'),
  work([('(a)', [f'= {F("5", "6p")} − {F("1 × 2", "3p × 2")}', f'= {F("5 − 2", "6p")}', f'= {F("3", "6p")}', f'= {F("1", "2p")}']),
        ('(b)', [f'= {F("3", "mn")} − {F("2k × m", "n × m")}', f'= {F("3 − 2km", "mn")}'])], s))

S(s, 'EXAMPLE 17', 'Denominators with no common factors',
  p('The denominators of the fractions do not have common factors. Simplify each of the following expressions.')
  + bul(s, [f'(a) {F("4x", "5")} − {F("2x", "3")}', f'(b) {F("3a", "4")} + {F("b", "5c")}']),
  work([('(a)', [f'= {F("4x × 3", "5 × 3")} − {F("2x × 5", "3 × 5")}', f'= {F("12x − 10x", "15")}', f'= {F("2x", "15")}']),
        ('(b)', [f'= {F("3a × 5c", "4 × 5c")} + {F("b × 4", "5c × 4")}', f'= {F("15ac + 4b", "20c")}'])], s))

S(s, 'EXAMPLE 18', 'Denominators with common factors',
  p('The denominators of the fractions have common factors. Use the Lowest Common Multiple (LCM). Simplify each of the following expressions.')
  + bul(s, [f'(a) {F("1", "6p")} + {F("3", "4p")}', f'(b) {F("n", "2r")} − {F("3n", "10rs")}']),
  work([('(a)', [f'GSTK = {E("2p × 2 × 3 = 12p")}', f'= {F("1 × 2", "6p × 2")} + {F("3 × 3", "4p × 3")}', f'= {F("2", "12p")} + {F("9", "12p")}', f'= {F("11", "12p")}']),
        ('(b)', [f'GSTK = {E("2r × 5s = 10rs")}', f'= {F("n × 5s", "2r × 5s")} − {F("3n", "10rs")}', f'= {F("5ns − 3n", "10rs")}'])], s))

S(s, 'CONCEPT', 'Multiplication and division of algebraic expressions',
  de(s, 'To multiply and divide algebraic expressions, you need to factorise the expression and simplify similar expressions of the numerators and denominators if there are common factors.')
  + p(f'For example, {E("(2p + 6) ÷ (p^2 − 9)")} can be written as {F("2p + 6", "p^2 − 9")}.')
  + note('This process of simplification requires factorisation skills that you have learned.'),
  work([('', [f'{F("2p + 6", "p^2 − 9")} = {F("2(p + 3)", "(p + 3)(p − 3)")}', '(Factorise the numerator and the denominator)', f'= {F("2", "p − 3")}', '(Simplify similar expressions or terms, if any)'])], s))

S(s, 'EXAMPLE 19', 'Multiplication of algebraic expressions',
  p('Simplify.') + bul(s, [f'(a) {F("a^2 − 4", "3ab")} × {F("b^2", "a + 2")}', f'(b) {F("(h + k)^2", "3h − 3k")} × {F("2h − 2k", "h^2 − k^2")}']),
  work([('(a)', [f'= {F("(a + 2)(a − 2)", "3ab")} × {F("b × b", "a + 2")}', f'= {F("b(a − 2)", "3a")}']),
        ('(b)', [f'= {F("(h + k)(h + k)", "3(h − k)")} × {F("2(h − k)", "(h + k)(h − k)")}', f'= {F("2(h + k)", "3(h − k)")}'])], s))

S(s, 'EXAMPLE 19', 'Division of algebraic expressions',
  p('Simplify.') + bul(s, [f'(c) {F("4a", "a + 3b")} ÷ {F("2ab", "5a + 15b")}', f'(d) {F("m^2 − n^2", "6m − 3n")} ÷ {F("(m − n)^2", "4m − 2n")}'])
  + note(f'{F("1", "x")} ÷ {F("1", "x")}: the reciprocal of {F("1", "x")} is {F("x", "1")} and change the operation ÷ to ×.', 'Reminder:'),
  work([('(c)', [f'= {F("4a", "a + 3b")} × {F("5(a + 3b)", "2ab")}', f'= {F("20a", "2ab")}', f'= {F("10", "b")}']),
        ('(d)', [f'= {F("(m + n)(m − n)", "3(2m − n)")} × {F("2(2m − n)", "(m − n)(m − n)")}', f'= {F("2(m + n)", "3(m − n)")}'])], s))

S(s, 'EXAMPLE 20', 'Combined operations of algebraic expressions',
  p('Solve the following using combined operations.') + bul(s, [f'(a) {F("3", "4b")}{E("(8a + 12b)")} + {F("a", "b")}', f'(b) {F("4k^2 − 4k + 1", "(2k + 1)(2k − 1)")}']),
  work([('(a)', [f'= {F("3", "4b")} × {E("4(2a + 3b)")} + {F("a", "b")}', f'= {F("6a + 9b", "b")} + {F("a", "b")}', f'= {F("7a + 9b", "b")}']),
        ('(b)', [f'= {F("(2k − 1)(2k − 1)", "(2k + 1)(2k − 1)")}', f'= {F("2k − 1", "2k + 1")}'])], s))

S(s, 'EXAMPLE 20', 'Combined operations of algebraic expressions (continued)',
  p('Solve the following using combined operations.') + bul(s, [f'(c) {F("10m − 15m^2", "6n^2 − 18n")} × {F("n", "m")}', f'(d) {F("p − q", "2p + q")} ÷ {F("(p − q)^2", "6p + 3q")}'])
  + note(f'Factorising two, three or four terms. Example: {E("x^2 − 16 = (x + 4)(x − 4)")}, {E("x^2 − 4x − 21 = (x − 7)(x + 3)")}', 'Attention:'),
  work([('(c)', [f'= {F("5m(2 − 3m)", "6n(n − 3)")} × {F("n", "m")}', f'= {F("5(2 − 3m)", "6(n − 3)")}']),
        ('(d)', [f'= {F("p − q", "2p + q")} × {F("3(2p + q)", "(p − q)(p − q)")}', f'= {F("3", "p − q")}'])], s))

OUTFILE = os.path.join(HERE, '..', '..', 'pemfaktoran', 'slides_en.js')
HEAD = '/* Nota Bab 2 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
