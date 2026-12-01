"""Bab 1 T2 Pola dan Jujukan (ENGLISH / DLP): terjemahan nota BM (bina_bab1_t2.py)."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'helpers.py')).read())
SUBS = [{"no": "1.1", "name": "Patterns", "col": "#FBBF24"}, {"no": "1.2", "name": "Sequences", "col": "#38BDF8"}, {"no": "1.3", "name": "Patterns and Sequences", "col": "#34D399"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()


def fr(a, b):
    return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'


def pen(sub, items):
    return p('<b>Solution:</b>') + steps(sub, items)


def four(sub, a, b, c, d):
    return steps(sub, [f'<b>Understanding the problem:</b> {a}', f'<b>Planning the strategy:</b> {b}', f'<b>Implementing the strategy:</b> {c}', f'<b>Conclusion:</b> {d}'])


def qa(sub, pairs):
    return f'<ul class="sl-bul" style="--c:{COL[sub]}">' + ''.join(f'<li><span>{q} <b class="rv" style="color:#34D399">→ {a}</b></span></li>' for q, a in pairs) + '</ul>'


def bx(x, y, s=34, col=AM, fill=True, dash=False):
    d = ' stroke-dasharray="6 5"' if dash else ''
    return f'<rect x="{f(x)}" y="{f(y)}" width="{s}" height="{s}" rx="4" fill="{col}{"44" if fill else "00"}" stroke="{col}" stroke-width="3"{d}/>'


def seq_svg(items, y=235, col=TX, gaps=None, gcol=AM, size=26, aria='Number sequence'):
    """jujukan nombor dengan anak panah lengkung dan label beza di bawah."""
    n = len(items); W = 460 / n
    out = []
    for i, t in enumerate(items):
        cx = 20 + W * (i + .5)
        out.append(T(cx, y, t, col, size, fam=HEAD))
        if gaps and i < n - 1 and gaps[i]:
            x1, x2 = cx + 6, cx + W - 6
            out.append(f'<g class="rv"><path d="M{f(x1)} {y + 18} Q{f((x1 + x2) / 2)} {y + 52} {f(x2)} {y + 18}" fill="none" stroke="{gcol}" stroke-width="2.5"/>'
                       + arrowhead((x1 + x2) / 2 + 20, y + 40, x2, y + 18, gcol, 2.5) + T((x1 + x2) / 2, y + 74, gaps[i], gcol, 18) + '</g>')
    return box(''.join(out), aria)


# =====================================================================
# 1.1 POLA
# =====================================================================
s = '1.1'
k = []
for i, n in enumerate([0, 1, 2]):          # corak bentuk T: 1, 4, 7 petak
    ox, oy, S_ = 40 + i * 150, 250, 30
    cells = [(0, 0)] + [(dx * j, dy * j) for j in range(1, n + 1) for dx, dy in ((-1, 0), (1, 0), (0, -1))]
    for cx, cy in cells:
        k.append(bx(ox + 45 + cx * S_, oy + cy * S_, S_, AM))
    k.append(T(ox + 60, 330, f'Pattern {i + 1}', TX, 17)); k.append(T(ox + 60, 360, f'{1 + 3 * n} squares', AM, 17))
k.append(T(250, 420, '1, 4, 7, ...   add 3', TX, 20, fam=HEAD))
S(s, 'DEFINITION', 'Patterns',
  de(s, '<b>Patterns</b> are list of numbers or objects arranged based on a rule or design.')
  + bul(s, ['The number of squares formed is 1, 4, 7, ..., that is, adding 3 to the number before it. Addition of 3 is the <b>pattern</b> for this sequence.',
            'The patterns seen are repetitions of a polygon.']), box(''.join(k), 'Patterns of 1, 4 and 7 squares'))

k = [T(30, 50, '(a)', AX, 18), T(30, 260, '(b)', AX, 18)]
for i, n in enumerate([1, 3, 5, 7]):
    cx = 70 + i * 105
    for j in range(n):
        col_, row_ = j % 2, j // 2
        k.append(f'<circle cx="{cx + col_ * 18}" cy="{170 - row_ * 18}" r="6" fill="{AM}"/>' if i < 3 else f'<g class="rv"><circle cx="{cx + col_ * 18}" cy="{170 - row_ * 18}" r="6" fill="{GR}"/></g>')
for i, n in enumerate([1, 2, 3, 4]):
    x0 = 60 + i * 105
    for j in range(n):
        tri = [(x0 + j * 18, 380), (x0 + j * 18 + 16, 380), (x0 + j * 18 + 8, 352)]
        k.append(P(tri, OBJ) if i < 3 else f'<g class="rv">{P(tri, GR)}</g>')
S(s, 'EXAMPLE 1', 'The next object',
  p('Draw the next object for the diagrams below. State its pattern.')
  + pen(s, ['(a) Pattern: Add two dots to the previous object.', '(b) Pattern: Add a triangle to the previous object.']),
  box(''.join(k), 'Dot pattern and triangle pattern'))

S(s, 'EXAMPLE 2', 'Patterns of a set of numbers',
  p('Determine the patterns for the following.')
  + bul(s, ['(a) −12, −5, 2, 9, ...', '(b) 20, 11, 2, −7, ...', '(c) 3, 12, 48, 192, ...'])
  + pen(s, ['(a) Pattern: Add 7 to the previous number.', '(b) Pattern: Subtract 9 from the previous number.', '(c) Pattern: Multiply the previous number by 4.']),
  seq_svg(['−12', '−5', '2', '9', '...'], 235, TX, ['+7', '+7', '+7', ''], aria='Sequence −12, −5, 2, 9 with a difference of add 7'))

S(s, 'EXAMPLE 2', 'Patterns of a set of numbers (continued)',
  p('Determine the patterns for the following.')
  + bul(s, ['(d) 128, 32, 8, 2, ...', f'(e) 1, {fr(4, 3)}, {fr(5, 3)}, 2, ...', '(f) −1.5, −1.9, −2.3, −2.7, ...'])
  + pen(s, ['(d) Pattern: Divide the previous number by 4.', f'(e) Pattern: Add {fr(1, 3)} to the previous number.', '(f) Pattern: Subtract 0.4 from the previous number.']),
  seq_svg(['128', '32', '8', '2', '...'], 235, TX, ['÷4', '÷4', '÷4', ''], aria='Sequence 128, 32, 8, 2 with the pattern divide by 4'))

nums = [3, 8, 13, 18, 23, 28, 33, 38, 43, 48, 53, 58, 63]
k = []
for i, v in enumerate(nums):
    x = 40 + (i % 7) * 70; y = 140 + (i // 7) * 120
    c = IMG if v % 2 else PU
    k.append(f'<g class="rv"><circle cx="{x}" cy="{y - 7}" r="27" fill="{c}22" stroke="{c}" stroke-width="2.5"/></g>' + T(x, y, str(v), TX, 20, fam=HEAD))
k.append(f'<g class="rv">{T(130, 400, "ganjil", IMG, 20)}{T(370, 400, "genap", PU, 20)}</g>')
S(s, 'EXAMPLE 3', 'Even numbers and odd numbers',
  bul(s, ['<b>Even numbers:</b> numbers that can be divided by 2 exactly, such as 2, 4, 6, 8, ...', '<b>Odd numbers:</b> numbers that cannot be divided by 2 exactly, such as 1, 3, 5, 7, ...'])
  + p('For the number sequence 3, 8, 13, 18, 23, ..., 63, state the number pattern for (i) odd numbers (ii) even numbers')
  + pen(s, ['(i) Odd numbers: 3, 13, 23, 33, 43, 53 and 63. The odd numbers are obtained by adding 10 to the previous number.',
            '(ii) Even numbers: 8, 18, 28, 38, 48 and 58. The even numbers are obtained by adding 10 to the previous number.']),
  box(''.join(k), 'Sequence 3 to 63, odd and even numbers'))

PASCAL = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1], [1, 5, 10, 10, 5, 1], [1, 6, 15, 20, 15, 6, 1]]


def pascal(rows_shown, rows_total, y0=60, dy=52, w=60):
    out = []
    for r in range(rows_total):
        for j, v in enumerate(PASCAL[r]):
            x = 250 + (j - r / 2) * w
            cell = f'<rect x="{f(x - 26)}" y="{y0 + r * dy - 20}" width="52" height="40" rx="8" fill="{OBJ if r < rows_shown else GR}33" stroke="{OBJ if r < rows_shown else GR}" stroke-width="2"/>' + T(x, y0 + r * dy + 7, str(v), TX, 19, fam=HEAD)
            out.append(cell if r < rows_shown else f'<g class="rv">{cell}</g>')
    return out


S(s, 'CONCEPT', "Pascal's Triangle",
  bul(s, ["The Pascal's Triangle starts with the number 1. The next row is 1, 1. All the rows start and end with 1. The other numbers can be obtained by adding the two numbers above.",
            'The number 2 (row 3) is found by adding the two numbers 1, 1 (row 2). Number 6 (row 5) is found by adding the two numbers 3 and 3 from the previous row.'])
  + note('Pattern of a set of numbers is a sequence of numbers that are arranged according to a rule.'), box(''.join(pascal(5, 5, 90, 64, 64)), "Pascal's Triangle with five rows"))

S(s, 'EXAMPLE 4', "Completing the Pascal's Triangle",
  p("Complete the Pascal's Triangle below.")
  + pen(s, ['Fifth row: 1, 4, 6, 4, 1', 'Sixth row: 1, 5, 10, 10, 5, 1', 'Seventh row: 1, 6, 15, 20, 15, 6, 1']),
  box(''.join(pascal(4, 7, 50, 60, 66)), "Pascal's Triangle with seven rows, the last three rows to be completed"))

k = seq_svg(['0', '1', '1', '2', '3', '5', '8', '...'], 200, TX, ['', '0+1', '1+1', '1+2', '2+3', '3+5', ''], aria='Fibonacci Numbers')
S(s, 'CONCEPT', 'Fibonacci Numbers',
  de(s, '<b>Fibonacci Numbers</b> are a pattern of numbers in a sequence.')
  + bul(s, ['This sequence starts with 0, 1, 1 and the next term is obtained by adding the previous two terms.']), k)

S(s, 'EXAMPLE 5', 'Completing the number sequence',
  p('Complete the number sequence below.')
  + bul(s, ['(a) 0, 1, 1, ☐, ☐, ☐, 8, 13, ☐, ...', '(b) 2, 5, ☐, ☐, 19, ...'])
  + pen(s, ['(a) 0, 1, 1, <b>2</b>, <b>3</b>, <b>5</b>, 8, 13, <b>21</b>, ...', '(b) 2, 5, <b>7</b>, <b>12</b>, 19, ...'])
  + note('Patterns are list of numbers or objects arranged following a rule or design. A pattern in a list of numbers is obtained from addition, subtraction, multiplication or division of the previous numbers. Whereas pattern in objects is obtained by observing the arrangements of the previous objects.', 'Summary:'),
  seq_svg(['2', '5', '7', '12', '19'], 235, TX, ['2+5', '5+7', '7+12', ''], aria='Sequence 2, 5, 7, 12, 19'))

# =====================================================================
# 1.2 JUJUKAN
# =====================================================================
s = '1.2'
k = []
for i, n in enumerate([1, 2, 3, 4]):
    cx = 75 + i * 115
    for r in range(n):
        for j in range(r + 1):
            k.append(f'<circle cx="{f(cx + (j - r / 2) * 22)}" cy="{f(170 + (r - n) * 22 + 60)}" r="7" fill="{GR}"/>')
    k.append(T(cx, 300, str(n * (n + 1) // 2), TX, 22, fam=HEAD))
k.append(T(250, 380, 'Triangular numbers: 1, 3, 6, 10, ...', AM, 18))
S(s, 'DEFINITION', 'Sequences',
  de(s, '<b>Sequence</b> is a set of numbers or objects arranged according to a certain pattern.')
  + bul(s, ['Based on the activities, the pattern can be determined by following the previous arrangement. An arrangement of numbers or objects following this pattern is known as sequence.',
            'Triangular numbers are numbers represented by dots to make an equilateral triangle.']), box(''.join(k), 'Triangular numbers 1, 3, 6 and 10'))

S(s, 'EXAMPLE 6', 'A sequence or not?',
  p('Determine whether each set of numbers is a sequence.')
  + bul(s, ['(a) −9, −4, 1, 6, 11, ...', '(b) 3, 4, −6, 9, −13, ...'])
  + pen(s, ['(a) Pattern: Add 5. Therefore, the set of numbers is a sequence.', '(b) Pattern: None. Therefore, the set of numbers is not a sequence.']),
  seq_svg(['3', '4', '−6', '9', '−13'], 235, TX, ['+1', '−10', '+15', '−22'], aria='Set of numbers 3, 4, −6, 9, −13 with no pattern'))

S(s, 'EXAMPLE 7', 'Completing number sequences',
  p('Complete the number sequences below.')
  + qa(s, [('(a) 5, 12, ☐, 26, ☐, ☐, ...', '19, 33, 40 (+7)'), ('(b) 95, ☐, 75, 65, ☐, ☐, ...', '85, 55, 45 (−10)'),
           ('(c) ☐, 0.2, ☐, 0.008, 0.0016, ☐, ...', '1, 0.04, 0.00032 (×0.2)'), (f'(d) ☐, ☐, {fr(1, 4)}, {fr(2, 4)}, ☐, ...', f'−{fr(1, 4)}, 0, {fr(3, 4)} (+{fr(1, 4)})')]),
  seq_svg(['5', '12', '19', '26', '33', '40'], 235, TX, ['+7', '+7', '+7', '+7', '+7'], aria='Sequence 5, 12, 19, 26, 33, 40'))

S(s, 'EXAMPLE 8', 'Sequences based on a pattern',
  p('Complete the number sequences below based on the given pattern.')
  + qa(s, [('(a) Subtract 6 from the previous number. 80, ...', '74, 68, 62, 56, 50'), ('(b) Multiply the previous number by 2. 6, ...', '12, 24, 48, 96, 192'),
           ('(c) Subtract 7 from the previous number. 15.4, ...', '8.4, 1.4, −5.6, −12.6, −19.6'), ('(d) Divide the previous number by 4. 512, ...', '128, 32, 8, 2, 0.5')]),
  seq_svg(['512', '128', '32', '8', '2', '0.5'], 235, TX, ['÷4', '÷4', '÷4', '÷4', '÷4'], aria='Sequence 512 divided by 4'))

# =====================================================================
# 1.3 POLA DAN JUJUKAN
# =====================================================================
s = '1.3'
S(s, 'EXAMPLE 9', 'Numbers, words and algebraic expressions',
  p('State the pattern for the number sequence 3, 10, 17, 24, 31, ... using numbers, words and algebraic expressions.')
  + pen(s, ['(i) <b>Numbers:</b> Hence, the pattern is +7.', '(ii) <b>Words:</b> Hence, the pattern for the sequence above is adding 7 to the previous number.',
            '(iii) <b>Algebraic expressions:</b> Hence, the pattern for the number sequence can be written as 3 + 7<i>n</i> where <i>n</i> = 0, 1, 2, 3, 4, ... .']),
  box(''.join([T(250, 60, '3,  10,  17,  24,  31, ...', TX, 26, fam=HEAD)]
              + [f'<g class="rv">{T(250, 110 + 38 * i, f"{3 + 7 * i} = 3 + 7({i})", GR, 22, fam=HEAD)}</g>' for i in range(5)]
              + [T(250, 330, 'An algebraic expression is an expression that combines', AX, 15), T(250, 352, 'numbers, variables or other mathematical symbols', AX, 15),
                 T(250, 374, 'with operations. Example: 2ab + 3c, 5a + 2b − 3c', AX, 15)]), 'Sequence 3, 10, 17, 24, 31 in the form 3 + 7n'))

k = []
for i, v in enumerate([5, 10, 15, 20]):
    x = 80 + i * 110
    k.append(T(x, 180, str(v), TX, 30, fam=HEAD)); k.append(T(x, 240, f'T<tspan font-size="14" dy="6">{i + 1}</tspan>', AM, 24, fam=HEAD))
k.append(T(250, 340, 'Tₙ = nth term', GR, 24))
S(s, 'CONCEPT', 'Terms of a sequence',
  de(s, 'The nth term in a number sequence is written as T<sub><i>n</i></sub> whereby T is the term and <i>n</i> is the position of the term.')
  + p('For example, 5, 10, 15, 20, ...') + p('From the sequence above, T<sub>1</sub> = 5, T<sub>2</sub> = 10, T<sub>3</sub> = 15, T<sub>4</sub> = 20, ...'),
  box(''.join(k), 'Sequence 5, 10, 15, 20 labelled T1 to T4'))

S(s, 'EXAMPLE 10', 'The fifth term',
  p('State the 5th term for the following number sequence. 3, 9, 15, ...')
  + pen(s, ['Step 1: Determine the pattern for the number sequence. Number pattern: Add 6 to the previous number.',
            'Step 2: List down the first 5 terms as shown below. T<sub>1</sub> = 3, T<sub>2</sub> = 9, T<sub>3</sub> = 15, T<sub>4</sub> = 21, T<sub>5</sub> = 27',
            'Hence, the 5th term is 27.']),
  seq_svg(['3', '9', '15', '21', '27'], 235, TX, ['+6', '+6', '+6', '+6'], aria='Sequence 3, 9, 15, 21, 27'))

S(s, 'EXAMPLE 11', 'Which term?',
  p('Given the number sequence 72, 66, 60, 54, ... . Determine which term in the number sequence is 36.')
  + pen(s, ['Step 1: Pattern: Subtract 6 from the previous number.',
            'Step 2: T<sub>1</sub> = 72, T<sub>2</sub> = 66, T<sub>3</sub> = 60, T<sub>4</sub> = 54, T<sub>5</sub> = 48, T<sub>6</sub> = 42, T<sub>7</sub> = 36',
            'Hence, 36 is the 7th term.']),
  seq_svg(['72', '66', '60', '54', '48', '42', '36'], 235, TX, ['−6'] * 6, aria='Sequence 72 to 36'))

k = []
for i, (t, lb) in enumerate([('6:15 a.m.', 'T₁'), ('2:15 p.m.', 'T₂'), ('10:15 p.m.', 'T₃')]):
    x = 90 + i * 160
    k.append(f'<circle cx="{x}" cy="200" r="14" fill="{GR}"/>' + T(x, 160, lb, AM, 22, fam=HEAD) + T(x, 250, t, TX, 19))
    if i < 2:
        k.append(f'<line x1="{x + 20}" y1="200" x2="{x + 140}" y2="200" stroke="{AX}" stroke-width="3"/>' + arrowhead(x + 100, 200, x + 140, 200, AX, 3) + T(x + 80, 190, '+8 hours', AX, 15))
S(s, 'EXAMPLE 12', 'Solving problems',
  p('Eng Wei feeds his fishes 3 times a day with the first feeding at 6:15 a.m. At what time is the third feeding?')
  + four(s, 'Time for the third feeding.', f'1 day = 24 hours, each feed = {fr(24, 3)} = 8 hours',
         'Pattern: 8 hours. T<sub>1</sub> = 6:15 a.m., T<sub>2</sub> = 6:15 a.m. + 8 hours = 2:15 p.m., T<sub>3</sub> = 2:15 p.m. + 8 hours = 10:15 p.m.',
         'Hence, fishes are fed for the third time at 10:15 p.m.'),
  box(''.join(k), 'Timeline of feeding the fishes'))

OUTFILE = os.path.join(HERE, '..', '..', 'pola', 'slides_en.js')
HEAD = '/* Nota Bab 1 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
