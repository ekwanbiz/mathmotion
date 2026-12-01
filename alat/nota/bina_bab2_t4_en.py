"""Bab 2 T4 Asas Nombor: nota ikut buku teks (ayat buku, nombor ditukar).
Subtopik folder asasnombor dikekalkan (2.1.1 – 2.1.4, setara SP 2.1.1 – 2.1.4 buku)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "2.1.1", "name": "Numbers in Various Bases", "col": "#38BDF8"}, {"no": "2.1.2", "name": "Conversion of Bases", "col": "#FB923C"},
        {"no": "2.1.3", "name": "Addition and Subtraction", "col": "#34D399"}, {"no": "2.1.4", "name": "Problem Solving", "col": "#A78BFA"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr


def nb(n, b):
    return f'{n}<sub>{b}</sub>'


def val(s, b):
    return int(str(s), b)


def tob(n, b):
    d = ''
    while n:
        d = str(n % b) + d
        n //= b
    return d or '0'


def pv(b, k):
    return pw(b, k)


def placetab(num, b, c, extra=None, fs=19):
    """jadual nombor / nilai tempat (/ baris tambahan)."""
    ds = list(str(num))
    n = len(ds)
    rows = [[f'<b>Base {b} number</b>'] + ds, ['Place value'] + [pv(b, n - 1 - k) for k in range(n)]]
    if extra:
        rows.append([extra[0]] + extra[1])
    return table(['', *[''] * n], rows, c, fs).replace('<thead><tr>' + ''.join(f'<th style="padding:7px 10px;text-align:center;font-size:{fs - 2}px;color:{c};border:1px solid #22304A;background:#0E1626"></th>' for _ in range(n + 1)) + '</tr></thead>', '')


def ladder(n, b, c, fs=19):
    """pembahagian berulang dengan nilai asas; baki dibaca dari bawah ke atas."""
    rows = []
    while n:
        rows.append((b, n, n % b))
        n //= b
    rows.append(('', 0, ''))
    out = ''
    for k, (bb, q, r) in enumerate(rows):
        bt = 'border-left:2px solid #94A3B8;border-bottom:2px solid #94A3B8;' if bb != '' else ''
        out += (f'<tr class="rv"><td style="padding:2px 10px;text-align:right;color:{c};font-weight:700">{bb}</td>'
                f'<td style="padding:2px 14px;text-align:right;{bt}">{q}</td>'
                f'<td style="padding:2px 10px;color:{AM}">{"– " + str(r) if r != "" else ""}</td></tr>')
    return f'<table style="border-collapse:collapse;font-size:{fs}px;font-weight:600;width:auto;align-self:flex-start">{out}</table>'


def colop(a, b2, base, op, res, carries='', borrow=None, fs=24):
    """operasi bentuk lazim (menegak). carries: rentetan sejajar digit a (kosong = tiada)."""
    w = max(len(a), len(b2), len(res)) + 1
    def cells(s, col=TX, rv=False, small=False):
        s = s.rjust(w)
        return ''.join(f'<td style="width:30px;text-align:center;color:{col};{"font-size:15px;" if small else ""}">{"" if ch == " " else ch}</td>' for ch in s)
    top = ''
    if carries:
        top = f'<tr class="rv">{cells(carries, AM, small=True)}<td></td></tr>'
    if borrow:
        top += f'<tr class="rv">{cells(borrow, AM, small=True)}<td></td></tr>'
    top = top.replace('<td></td></tr>', '<td></td></tr>')
    body = (top + f'<tr>{cells(a)}<td style="color:{MU};font-size:15px;vertical-align:bottom">{base}</td></tr>'
            + f'<tr>{cells(op + b2.rjust(w - 1))}<td style="color:{MU};font-size:15px;vertical-align:bottom">{base}</td></tr>'
            + f'<tr class="rv" style="border-top:2px solid #94A3B8">{cells(res, GR)}<td style="color:{MU};font-size:15px;vertical-align:bottom">{base}</td></tr>')
    return f'<table style="border-collapse:collapse;font-size:{fs}px;font-weight:700;font-family:Inter,sans-serif;margin:4px 0;width:auto;align-self:flex-start">{body}</table>'


def four(sub, a, b, c, d):
    return steps(sub, [f'<b>Understanding the problem:</b> {a}', f'<b>Planning a strategy:</b> {b}', f'<b>Implementing the strategy:</b> {c}', f'<b>Making a conclusion:</b> {d}'])


# =====================================================================
# 2.1.1 NOMBOR DALAM PELBAGAI ASAS (SP 2.1.1)
# =====================================================================
s = '2.1.1'
c = COL[s]
S(s, 'DEFINITION', 'Number base',
  de(s, 'A number base is a number system that includes the digits 0 to 9. A number system consists of various number bases.')
  + p('Base ten or decimal is the base that is widely used in daily life. Number bases such as base 2, base 8, base 10 and base 16 are among the number bases used in computer science.')
  + note('A digit is a symbol that is used or combined to form numbers in a numeral system. For example, 3 152 has 4 digits.', 'Info:')
  ,
  stack(table(['Number base', 'Digits'], [[f'Base {k}', ', '.join(str(d) for d in range(k))] for k in range(2, 11)], c, 18, rvrows=tuple(range(1, 9))),
        note('Each base has the digits 0 up to the digit that is less than its base. For example, base two only has the digits 0 and 1.', 'Tips:')))

ex1 = {2: ('11', '10110'), 3: ('12', '2102'), 4: ('31', '1302'), 5: ('24', '4031'), 6: ('53', '25014'), 7: ('46', '6153'), 8: ('75', '3627'), 9: ('68', '8402'), 10: ('97', '51 260')}
for b, (u, v) in ex1.items():
    assert all(int(ch) < b for ch in (u + v).replace(' ', ''))
S(s, 'EXAMPLE 1', 'Examples of numbers in various bases',
  p('Give two examples of numbers that represent base two to base ten numbers.')
  + note(f'The number {nb(342, 5)} is read as "three four two base five".', 'Info:')
  + note('Every digit in a number must be less than its base.', 'Reminder:'),
  table(['Base', 'Number', 'Number'], [[str(b), nb(u, b), nb(v, b)] for b, (u, v) in ex1.items()], c, 19, rvrows=tuple(range(9))))

pvrows = [[f'Base {b}'] + [f'{b ** k:,}'.replace(',', ' ') for k in range(5, -1, -1)] for b in range(2, 11)]
S(s, 'CONCEPT', 'Place value',
  p('Each base has place values according to its own base.')
  + de(s, f'The place value of a base is the repeated multiplication of that base. Let <i>a</i> be the base, then the place values of the base start with <i>a</i><sup>0</sup>, <i>a</i><sup>1</sup>, <i>a</i><sup>2</sup>, …, <i>a</i><sup><i>n</i></sup>.')
  + note('<i>a</i><sup>4</sup> = <i>a</i> × <i>a</i> × <i>a</i> × <i>a</i>; <i>a</i> is the base and <i>n</i> is the index.', 'Flashback:'),
  table(['Base', *[pw('<i>a</i>', k) for k in range(5, -1, -1)]], pvrows, c, 17))

assert val(5132, 7) and val(101101, 2)
S(s, 'EXAMPLE 2', 'Stating place values',
  p(f'State the place value of each digit in the numbers below. (a) {nb(5132, 7)} (b) {nb(101101, 2)}')
  + p('<b>Solution:</b>')
  + f'<div class="rv"><b style="color:{c}">(a)</b>' + placetab(5132, 7, c) + '</div>'
,
  stack(f'<div class="rv"><b style="color:{c}">(b)</b>' + placetab(101101, 2, c) + '</div>', note('The place value starts with <i>a</i><sup>0</sup> at the rightmost digit and increases by one power for each digit to the left.', 'Tips:')))

assert 6 * 9 ** 3 == 4374 and 2 * 6 ** 2 == 72 and 1 * 2 ** 1 == 2 and 2 * 3 ** 3 == 54
S(s, 'EXAMPLE 3', 'Digit value',
  de(s, 'The digit value in a number is the product of the digit and the place value that represents the digit.')
  + placetab(1010, 2, c, ('Digit value', ['', '', f'1 × {pw(2, 1)} = 2', '']))
  + p(f'<b>EXAMPLE 3</b> State the digit value of the underlined digit in each of the following numbers. (a) {nb("<u>6</u>031", 9)} (b) {nb("4<u>2</u>53", 6)}'),
  stack(f'<div class="rv"><b style="color:{c}">(a)</b>' + placetab(6031, 9, c) + f'<p class="sl-p">Digit value of 6 = 6 × {pw(9, 3)} = 4 374</p></div>',
        f'<div class="rv"><b style="color:{c}">(b)</b>' + placetab(4253, 6, c) + f'<p class="sl-p">Digit value of 2 = 2 × {pw(6, 2)} = 72</p></div>'))

assert val(10110, 2) == 22 and val(21012, 3) == 194 and val(2310, 4) == 180
S(s, 'CONCEPT', 'Number value',
  de(s, 'The number value of a number in various bases can be determined by calculating the sum of the digit values of the number.')
  + p(f'(a) Number value of a number in base two: {nb(10110, 2)}') + placetab(10110, 2, c, fs=18)
  + work([('', [f'Number value = (1 × {pw(2, 4)}) + (0 × {pw(2, 3)}) + (1 × {pw(2, 2)}) + (1 × {pw(2, 1)}) + (0 × {pw(2, 0)})', f'= 16 + 0 + 4 + 2 + 0 = {nb(22, 10)}'])], s, 1, 18),
  stack(p(f'(b) Base three: {nb(21012, 3)}'),
        work([('', [f'(2 × {pw(3, 4)}) + (1 × {pw(3, 3)}) + (0 × {pw(3, 2)}) + (1 × {pw(3, 1)}) + (2 × {pw(3, 0)})', f'= 162 + 27 + 0 + 3 + 2 = {nb(194, 10)}'])], s, 1, 18),
        p(f'(c) Base four: {nb(2310, 4)}'),
        work([('', [f'(2 × {pw(4, 3)}) + (3 × {pw(4, 2)}) + (1 × {pw(4, 1)}) + (0 × {pw(4, 0)})', f'= 128 + 48 + 4 + 0 = {nb(180, 10)}'])], s, 1, 18),
        note('Writing the base subscript for base 10 numbers is optional, that is it may or may not be written.', 'Info:')))

assert val(423, 5) == 113 and val(256, 7) == 139 and val(1374, 8) == 764
S(s, 'EXAMPLE 4', 'Determining the number value',
  p(f'Determine the number value of the following. (a) {nb(423, 5)} (b) {nb(256, 7)} (c) {nb(1374, 8)}')
  + work([('(a)', [f'Number value = (4 × {pw(5, 2)}) + (2 × {pw(5, 1)}) + (3 × {pw(5, 0)})', f'= 100 + 10 + 3', f'= {nb(113, 10)}']),
          ('(b)', [f'Number value = (2 × {pw(7, 2)}) + (5 × {pw(7, 1)}) + (6 × {pw(7, 0)})', f'= 98 + 35 + 6', f'= {nb(139, 10)}'])], s, 1, 19),
  stack(work([('(c)', [f'Number value = (1 × {pw(8, 3)}) + (3 × {pw(8, 2)}) + (7 × {pw(8, 1)}) + (4 × {pw(8, 0)})', f'= 512 + 192 + 56 + 4', f'= {nb(764, 10)}'])], s, 1, 19),
        note('The answer can be checked with a scientific calculator in BASE mode: press OCT, enter 1374, then press DEC.', 'Check the answer:')))

# =====================================================================
# 2.1.2 PENUKARAN ASAS (SP 2.1.2)
# =====================================================================
s = '2.1.2'
c = COL[s]
S(s, 'CONCEPT', 'Converting a number from one base to another base',
  p('A number can be converted to another base using various methods, namely the place value method and the division method. This process involves converting')
  + bul(s, ['(a) a number in base ten to another base,', '(b) a number from a base to base ten and then to another base,',
            '(c) a number in base two directly to base eight,', '(d) a number in base eight directly to base two.'])
,
  stack(p(f'A base ten number can be converted to another base by dividing the number using the place values or the value of the required base.'), work([('Example: 37₁₀ to base two', ['Divide 37 by 2 repeatedly. The remainders are read from bottom to top.'])], s, 1, 18), ladder(37, 2, c),
        p(f'{nb(37, 10)} = {nb(tob(37, 2), 2)}')))
assert tob(37, 2) == '100101'

assert tob(459, 5) == '3314' and tob(459, 8) == '713'
S(s, 'EXAMPLE 5', 'Base ten to other bases',
  p(f'Sungai Pahang is the longest river in Peninsular Malaysia, that is 459 kilometres. Convert {nb(459, 10)} to (a) base five (b) base eight.')
  + work([('(a) Division using place values', ['The value 625 is greater than 459, so start with 125.', '459 ÷ 125 = 3 remainder 84', '84 ÷ 25 = 3 remainder 9', '9 ÷ 5 = 1 remainder 4', '4 ÷ 1 = 4 remainder 0', f'{nb(459, 10)} = {nb(3314, 5)}'])], s, 1, 18)
  + note('The remainder is transferred to the previous place value for the next division until a remainder of zero is obtained.', 'Tips:'),
  stack(work([('Alternative method: division using the base value', [])], s, 1, 17),
        f'<div style="display:flex;gap:40px;align-items:flex-start"><div><b style="color:{c}">(a)</b>{ladder(459, 5, c, 18)}<p class="sl-p rv">{nb(459, 10)} = {nb(3314, 5)}</p></div>'
        f'<div><b style="color:{c}">(b)</b>{ladder(459, 8, c, 18)}<p class="sl-p rv">{nb(459, 10)} = {nb(713, 8)}</p></div></div>'))

assert val(341, 6) == 133 and tob(133, 9) == '157'
S(s, 'EXAMPLE 6', 'Base p to base ten and then to base q',
  p('A number in base <i>p</i> can be converted to base ten and then to base <i>q</i>.')
  + formula(f'Base <i>p</i> → Base 10 → Base <i>q</i>', c)
  + p(f'<b>EXAMPLE 6</b> Convert {nb(341, 6)} to base nine.')
  + work([('Step 1: Convert the number in base six to base ten.', [f'(3 × {pw(6, 2)}) + (4 × {pw(6, 1)}) + (1 × {pw(6, 0)})', f'= 108 + 24 + 1 = {nb(133, 10)}'])], s, 1, 19),
  stack(work([('Step 2: Convert the number in base ten to base nine.', [])], s, 1, 18), ladder(133, 9, c),
        p(f'<span class="rv">{nb(341, 6)} = {nb(133, 10)} = {nb(157, 9)}</span>')))

assert val(243, 5) == 73 and tob(73, 2) == '1001001'
S(s, 'EXAMPLE 7', 'Base five to base two',
  p(f'Convert {nb(243, 5)} to base two.')
  + work([('Step 1: Convert the number in base five to base ten.', [f'(2 × {pw(5, 2)}) + (4 × {pw(5, 1)}) + (3 × {pw(5, 0)})', f'= 50 + 20 + 3 = {nb(73, 10)}'])], s, 1, 19),
  stack(work([('Step 2: Convert the number in base ten to base two.', [])], s, 1, 18), ladder(73, 2, c, 17),
        p(f'<span class="rv">{nb(243, 5)} = {nb(73, 10)} = {nb(1001001, 2)}</span>')))

conv = table(['Base 2', *[f'{k:03b}' for k in range(8)]], [['Base 8', *[str(k) for k in range(8)]]], c, 17)
assert tob(val(101110, 2), 8) == '56' and tob(val(1011011, 2), 8) == '133'
S(s, 'EXAMPLE 8', 'Base two directly to base eight',
  p('A number in base two can be converted directly to base eight. Each digit in base eight is equivalent to three digits in base two.')
  + steps(s, ['Separate every three digits in the base two number starting from right to left.', 'Determine the sum of the digit values for each group of three base two digits.', 'Combine the numbers in base eight.'])
  + conv,
  stack(p(f'Convert the base two numbers to base eight numbers. (a) {nb(101110, 2)} (b) {nb(1011011, 2)}'),
        work([('(a)', ['101 | 110', f'(4 + 0 + 1) | (4 + 2 + 0)', '5 | 6', f'{nb(101110, 2)} = {nb(56, 8)}']),
              ('(b)', ['1 | 011 | 011', '(1) | (0 + 2 + 1) | (0 + 2 + 1)', '1 | 3 | 3', f'{nb(1011011, 2)} = {nb(133, 8)}'])], s, 1, 19)))

assert tob(val(642, 8), 2) == '110100010' and tob(val(357, 8), 2) == '11101111'
S(s, 'EXAMPLE 9', 'Base eight directly to base two',
  p('A number in base eight can be converted directly to base two. Each digit in base eight is replaced with three equivalent digits in base two.')
  + steps(s, ['Separate each digit in the base eight number.', 'Convert each digit to a base two number.', 'Combine all the digit values in base two.'])
  + conv,
  stack(p(f'Convert the base eight numbers to base two numbers. (a) {nb(642, 8)} (b) {nb(357, 8)}'),
        work([('(a)', ['6 | 4 | 2', '(4 + 2) | (4) | (2)', '110 | 100 | 010', f'{nb(642, 8)} = {nb(110100010, 2)}']),
              ('(b)', ['3 | 5 | 7', '(2 + 1) | (4 + 1) | (4 + 2 + 1)', '011 | 101 | 111', f'{nb(357, 8)} = {nb(11101111, 2)}'])], s, 1, 19)
        + note('The digit 0 on the left of a base two number can be ignored.', 'Tips:')))

# =====================================================================
# 2.1.3 TAMBAH DAN TOLAK (SP 2.1.3)
# =====================================================================
s = '2.1.3'
c = COL[s]
S(s, 'CONCEPT', 'Addition and subtraction in various bases',
  p('Addition and subtraction in number bases can be carried out by the following two methods.')
  + bul(s, ['(a) Vertical form, that is the way of writing numbers vertically in addition and subtraction.', '(b) Converting the numbers in a base to base ten.']),
  stack(work([('Vertical form (addition)', ['1. Add the given digits starting from right to left.', '2. The sum of the digits in base ten is converted to the given base to be written in the answer space.', '3. This process is repeated until all the digits in the numbers have been added.']),
              ('Conversion of bases', ['1. Convert the numbers to base ten and carry out the addition or subtraction.', '2. Convert the answer in base ten back to the required base.'])], s, 1, 18)))

assert tob(val(101, 2) + val(111, 2), 2) == '1100' and tob(val(547, 8) + val(356, 8), 8) == '1125'
S(s, 'EXAMPLE 10', 'Addition',
  p(f'Calculate the value of each of the following. (a) {nb(101, 2)} + {nb(111, 2)} (b) {nb(547, 8)} + {nb(356, 8)}')
  + f'<div style="display:flex;gap:40px"><div><b style="color:{c}">(a)</b>' + colop('101', '111', 2, '+', '1100', '11 ') + '</div>'
  + f'<div><b style="color:{c}">(b)</b>' + colop('547', '356', 8, '+', '1125', '11 ') + '</div></div>'
  + note('The small number above is the value carried forward to the next place value.', 'Tips:'),
  work([('(a)', ['1 + 1 = 2₁₀ = 10₂. Write 0, 1 is carried forward to the next place value.', '1 + 0 + 1 = 2₁₀ = 10₂. Write 0, carry 1.', '1 + 1 + 1 = 3₁₀ = 11₂',
                 f'Conversion of bases: {nb(101, 2)} → 5₁₀, {nb(111, 2)} → 7₁₀; 5 + 7 = 12₁₀ = {nb(1100, 2)}']),
        ('(b)', ['7 + 6 = 13₁₀ = 15₈. Write 5, carry 1.', '1 + 4 + 5 = 10₁₀ = 12₈. Write 2, carry 1.', '1 + 5 + 3 = 9₁₀ = 11₈',
                 f'Conversion of bases: 359₁₀ + 238₁₀ = 597₁₀ = {nb(1125, 8)}'])], s, 1, 17))

assert tob(val(2648, 9) + val(573, 9), 9) == '3332' and val(2648, 9) == 1988 and val(573, 9) == 471
S(s, 'EXAMPLE 10', 'Addition (continued)',
  p(f'(c) {nb(2648, 9)} + {nb(573, 9)}')
  + colop('2648', '573', 9, '+', '3332', '111 ')
  + p(f'Hence, {nb(2648, 9)} + {nb(573, 9)} = {nb(3332, 9)}'),
  work([('Vertical form', ['8 + 3 = 11₁₀ = 12₉. Write 2, carry 1.', '1 + 4 + 7 = 12₁₀ = 13₉. Write 3, carry 1.', '1 + 6 + 5 = 12₁₀ = 13₉. Write 3, carry 1.', '1 + 2 = 3₁₀ = 3₉']),
        ('Conversion of bases', [f'{nb(2648, 9)} → 1 988₁₀, {nb(573, 9)} → 471₁₀', '1 988 + 471 = 2 459₁₀', f'2 459₁₀ = {nb(3332, 9)}'])], s, 1, 19))

assert tob(val(3012, 6) - val(245, 6), 6) == '2323' and tob(val(5324, 7) - val(456, 7), 7) == '4535'
S(s, 'EXAMPLE 11', 'Subtraction',
  p('For subtraction, when the top digit is smaller, borrow one from the place value on the left. The value borrowed is equal to the base of the number.')
  + p(f'Calculate the value of each of the following. (a) {nb(3012, 6)} − {nb(245, 6)} (b) {nb(5324, 7)} − {nb(456, 7)}')
  + f'<div style="display:flex;gap:40px"><div><b style="color:{c}">(a)</b>' + colop('3012', '245', 6, '−', '2323') + '</div>'
  + f'<div><b style="color:{c}">(b)</b>' + colop('5324', '456', 7, '−', '4535') + '</div></div>',
  work([('(a) Regrouping numbers according to base six', ['(6 + 2) − 5 = 3; 1 becomes 0', '0 borrows from 3 through 0: (6 + 0) − 4 = 2', '0 becomes 5: 5 − 2 = 3', '3 becomes 2: 2 − 0 = 2', f'Check: 656₁₀ − 101₁₀ = 555₁₀ = {nb(2323, 6)}']),
        ('(b) Regrouping numbers according to base seven', ['(7 + 4) − 6 = 5', '2 becomes 1: (7 + 1) − 5 = 3', '3 becomes 2: (7 + 2) − 4 = 5', '5 becomes 4: 4 − 0 = 4', f'Check: 1 880₁₀ − 237₁₀ = 1 643₁₀ = {nb(4535, 7)}'])], s, 1, 18))

assert tob(val(461, 8) - val(75, 8), 8) == '364' and tob(val(2735, 9) - val(84, 9), 9) == '2641'
S(s, 'EXAMPLE 11', 'Subtraction (continued)',
  p(f'(c) {nb(461, 8)} − {nb(75, 8)} &nbsp;&nbsp; (d) {nb(2735, 9)} − {nb(84, 9)}')
  + f'<div style="display:flex;gap:40px"><div><b style="color:{c}">(c)</b>' + colop('461', '75', 8, '−', '364') + '</div>'
  + f'<div><b style="color:{c}">(d)</b>' + colop('2735', '84', 9, '−', '2641') + '</div></div>'
  + note('The difference of each digit is always less than the given base.', 'Reminder:'),
  work([('(c) Base eight', ['(8 + 1) − 5 = 4', '6 becomes 5: (8 + 5) − 7 = 6', '4 becomes 3: 3 − 0 = 3', f'Check: 305₁₀ − 61₁₀ = 244₁₀ = {nb(364, 8)}']),
        ('(d) Base nine', ['5 − 4 = 1', '(9 + 3) − 8 = 4', '7 becomes 6: 6 − 0 = 6', '2 − 0 = 2', f'Check: 2 057₁₀ − 76₁₀ = 1 981₁₀ = {nb(2641, 9)}'])], s, 1, 18))

# =====================================================================
# 2.1.4 PENYELESAIAN MASALAH (SP 2.1.4)
# =====================================================================
s = '2.1.4'
c = COL[s]
pct = [('Bas', 30), ('Car', 35), ('Walking', 15), ('Bicycle', 12), ('Motorcycle', 8)]
assert sum(v for _, v in pct) == 100
nbus, ncar, nwalk, nmot = 90, 105, 45, 24
assert tob(nbus, 4) == '1122' and tob(ncar, 4) == '1221' and tob(nbus + ncar, 4) == '3003' and tob(nwalk - nmot, 7) == '30'
S(s, 'EXAMPLE 12', 'Solving problems involving number bases',
  p('The table beside shows a survey on how 300 pupils come to school.')
  + bul(s, ['(a) Determine the number of pupils who come to school by bus and by car in base four.',
            '(b) Calculate the total number of pupils who come to school by bus and by car in base four.',
            '(c) Calculate the difference between the number of pupils who come to school on foot and by motorcycle in base seven.']),
  stack(table(['Way to school', 'Percentage (%)'], [[a, str(v)] for a, v in pct], c, 18), work([('Understanding the problem', ['Total pupils = 300. The given percentages need to be converted to the number of pupils.']),
              ('Planning a strategy', ['(a) Convert the number of pupils who take the bus and car to numbers in base four. (b) Add the answers in (a). (c) Subtract the number of pupils who ride a motorcycle from the number who walk. Convert the answer to a base seven number.'])], s, 1, 17)))

S(s, 'EXAMPLE 12', 'Solving the problem (continued)',
  work([('Implementing the strategy', [f'(a) Bas = {F(30, 100)} × 300 = {nb(90, 10)} = {nb(1122, 4)}', f'Car = {F(35, 100)} × 300 = {nb(105, 10)} = {nb(1221, 4)}'])], s, 1, 19)
  + f'<div style="display:flex;gap:36px;align-items:flex-start"><div><b style="color:{c}">(b)</b>' + colop('1122', '1221', 4, '+', '3003', '11  ') + '</div>'
  + f'<div class="rv" style="padding-top:6px"><b style="color:{c}">Check the answer:</b><br>90 + 105 = 195₁₀<br>195₁₀ = {nb(3003, 4)}</div></div>',
  stack(work([('', [f'(c) Walking = {F(15, 100)} × 300 = 45₁₀', f'Motorcycle = {F(8, 100)} × 300 = 24₁₀', f'45 − 24 = 21₁₀ = {nb(30, 7)}'])], s, 1, 19),
        f'<div style="display:flex;gap:30px"><div>{ladder(90, 4, c, 17)}</div><div>{ladder(21, 7, c, 17)}</div></div>',
        work([('Making a conclusion', [f'(a) Bus = {nb(1122, 4)}, car = {nb(1221, 4)}', f'(b) {nb(1122, 4)} + {nb(1221, 4)} = {nb(3003, 4)}', f'(c) Difference = {nb(30, 7)}'])], s, 1, 19)))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'asasnombor', 'slides_en.js')
HEAD = '/* Chapter 2 Form 4 notes (English DLP), following the Form 4 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
