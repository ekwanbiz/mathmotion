"""Bab 3 T4 Penaakulan Logik: nota ikut buku teks (ayat buku, nombor dan nama ditukar).
Subtopik folder logik dikekalkan (digabung kepada 3.1 dan 3.2 dalam bab.js). Pemetaan ke standard pembelajaran buku:
3.1.1 → SP 3.1.1–3.1.2, 3.1.3 → SP 3.1.3, 3.1.4 → SP 3.1.4–3.1.6, 3.2.1 → SP 3.2.1–3.2.3, 3.2.4 → SP 3.2.4–3.2.6."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX, RD

SUBS = [{"no": "3.1.1", "name": "Statements & Negation", "col": "#38BDF8"}, {"no": "3.1.3", "name": "Compound Statements", "col": "#FB923C"},
        {"no": "3.1.4", "name": "Implication", "col": "#A78BFA"}, {"no": "3.2.1", "name": "Deductive Arguments", "col": "#34D399"},
        {"no": "3.2.4", "name": "Inductive Arguments", "col": "#F472B6"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr
B, P_ = f'<b style="color:{GR}">True</b>', f'<b style="color:{RD}">False</b>'


def i(s):
    return f'<i>{s}</i>'


def tv(v):
    return B if v else P_


def arg(lines, c, fs=19):
    """hujah: [(label, ayat), ...]"""
    rows = ''.join(f'<div class="rv" style="display:grid;grid-template-columns:120px 1fr;gap:8px"><b style="color:{c}">{a}</b><span>{b}</span></div>' for a, b in lines)
    return f'<div style="width:100%;background:#131C2E;border:1px solid #22304A;border-radius:18px;padding:12px 18px;display:flex;flex-direction:column;gap:6px;font-size:{fs}px;line-height:1.45">{rows}</div>'


def four2(sub, a, b, c, d):
    return work([('Understanding the problem', a), ('Planning a strategy', b), ('Implementing the strategy', c), ('Making a conclusion', d)], sub, 1, 18)


# =====================================================================
# 3.1.1 PERNYATAAN DAN PENAFIAN (SP 3.1.1, 3.1.2)
# =====================================================================
s = '3.1.1'
c = COL[s]
S(s, 'DEFINITION', 'Statement',
  p('Most mathematical results often involve statements.')
  + de(s, 'A statement is a sentence whose truth value can be determined, that is whether it is true or false, but not both.')
  + bul(s, ['Questions, exclamations and instructions are not statements. The truth of these sentences cannot be determined.',
            'Statements can be divided into true statements and false statements.']),
  stack(work([('Teacher:', ['Pupils, how many vertices does a cuboid have?']), ('Amir:', ['A cuboid has 8 vertices.']), ('Lina:', ['A cuboid has 12 vertices.'])], s, 1, 19),
        p(f'Both answers are statements. The statement "a cuboid has 8 vertices" is a {B} statement whereas the statement "a cuboid has 12 vertices" is a {P_} statement.')))

S(s, 'EXAMPLE 1', 'Statement or not a statement',
  p('Determine whether the following sentences are statements or not. Give your justification.')
  + bul(s, ['(a) Please close the door.', '(b) Mount Kinabalu is the highest mountain in Malaysia.', '(c) How old are you?', f'(d) 2{i("x")} − 1 = 7.', '(e) −3 < −9.'])
  + note('Mount Kinabalu in Sabah, at 4 095 metres, is the highest mountain in Malaysia.', 'My Malaysia:'),
  work([('', ['(a) Not a statement because the truth value of the sentence cannot be determined.', '(b) A statement because the sentence is true.',
              '(c) Not a statement because the truth value of the sentence cannot be determined.', '(d) Not a statement because the truth value of the sentence cannot be determined.',
              '(e) A statement because the sentence is false.'])], s, 1, 19))

assert (3 - 1) ** 2 == 4 and 3 ** 2 - 1 ** 2 == 8 and 5 + 4 * 3 > 3 + 4 * 2
S(s, 'EXAMPLE 2', 'Truth values of mathematical statements',
  p('Not all mathematical statements are true. The truth values of all mathematical statements can be determined.')
  + p('Determine whether the following statements are true or false. If false, prove it.')
  + bul(s, [f'(a) ({i("x")} − {i("y")})² = {i("x")}² − {i("y")}², {i("x")} ≠ 0, {i("y")} ≠ 0', f'(b) ({i("x")} − 4)² < 0, {i("x")} ∈ R', '(c) 5 + 4(3) > 3 + 4(2)',
            '(d) 3 ∈ {Factors of 12}', '(e) {1, 3, 5} ∪ {Odd numbers} = {1, 3, 5}'])
  + note(f'{i("x")} ∈ R means {i("x")} is an element of the real numbers.', 'Info:'),
  work([('', [f'(a) False. Let {i("x")} = 3 and {i("y")} = 1, (3 − 1)² = 4 but 3² − 1² = 8. Hence ({i("x")} − {i("y")})² ≠ {i("x")}² − {i("y")}².',
              '(b) False. (5 − 4)² = 1 > 0', '(c) True', '(d) True', '(e) False. {1, 3, 5} ∪ {1, 3, 5, 7, 9, …} = {Odd numbers}'])], s, 1, 19))

S(s, 'EXAMPLE 3', 'Statements with "all" and "some"',
  p('Determine whether the following mathematical statements are true or false. If false, prove it.')
  + bul(s, ['(a) All quadrilaterals have right angles.', '(b) Some multiples of 4 are even numbers.', '(c) All multiples of 6 are multiples of 3.', '(d) Some triangles are equilateral triangles.']),
  work([('', ['(a) False. A trapezium does not necessarily have right angles.', '(b) False. All multiples of 4 are even numbers.', '(c) True', '(d) True'])], s, 1, 20))

S(s, 'EXAMPLE 4', 'Negating a statement',
  p('We use the word "not" or "no" to negate a statement.')
  + de(s, f'The negation of a statement {i("p")} is written as ~{i("p")}. The truth value changes from true to false or vice versa through negation.')
  + note(f'~{i("p")} is read as "tilde {i("p")}".', 'Info:')
  + p(f'<b>EXAMPLE 4</b> Form a negation (~{i("p")}) for each of the following statements ({i("p")}) using the word "not" or "no". Then, determine the truth value of the negation. Refer to the table beside.'),
  table([i('p'), 'Value', f'~{i("p")}', 'Value'],
        [['15 is a multiple of 4.', P_, '15 is not a multiple of 4.', B], ['37 is a prime number.', B, '37 is not a prime number.', P_],
         ['All multiples of 4 are multiples of 8.', P_, 'Not all multiples of 4 are multiples of 8.', B], ['0.5 kg is equal to 500 g.', B, '0.5 kg is not equal to 500 g.', P_]], c, 17, False, rvrows=(0, 1, 2, 3)))

# =====================================================================
# 3.1.3 PERNYATAAN MAJMUK (SP 3.1.3)
# =====================================================================
s = '3.1.3'
c = COL[s]
S(s, 'EXAMPLE 5', 'Compound statements',
  de(s, 'A compound statement is a combination of two or more statements using the word "and" or "or".')
  + p(f'<b>EXAMPLE 5</b> Combine the following statements {i("p")} and {i("q")} using the words (i) and, (ii) or.')
  + bul(s, [f'(a) {i("p")} : A hexagon has nine diagonals. &nbsp; {i("q")} : An octagon has 20 diagonals.',
            f'(b) {i("p")} : A cone has one vertex. &nbsp; {i("q")} : A cone has one flat surface.', f'(c) {i("p")} : −7 is an integer. &nbsp; {i("q")} : 3 is an integer.']),
  work([('(a)', ['(i) A hexagon has nine diagonals and an octagon has 20 diagonals.', '(ii) A hexagon has nine diagonals or an octagon has 20 diagonals.']),
        ('(b)', ['(i) A cone has one vertex and one flat surface.', '(ii) A cone has one vertex or one flat surface.']),
        ('(c)', ['(i) −7 and 3 are integers.', '(ii) −7 or 3 is an integer.'])], s, 1, 19))

S(s, 'EXAMPLE 6', 'Determining two statements from a compound sentence',
  p(f'Determine two statements {i("p")} and {i("q")} from the compound sentences below.')
  + bul(s, ['(a) 7 + 2 > 7 and 7 − 2 < 7.', '(b) 15 and 51 are prime numbers.', '(c) 3² = 9 or 3³ = 27.', '(d) −8 < 6 or 8 < 6.'])
  + note('The word "and" in a mathematical statement means both, whereas the word "or" means either one or both.', 'Reminder:'),
  work([('(a)', [f'{i("p")} : 7 + 2 > 7. &nbsp; {i("q")} : 7 − 2 < 7.']), ('(b)', [f'{i("p")} : 15 is a prime number. &nbsp; {i("q")} : 51 is a prime number.']),
        ('(c)', [f'{i("p")} : 3² = 9. &nbsp; {i("q")} : 3³ = 27.']), ('(d)', [f'{i("p")} : −8 < 6. &nbsp; {i("q")} : 8 < 6.'])], s, 1, 20))

S(s, 'CONCEPT', 'Truth values of compound statements',
  p(f'Three statements are formed: {i("p")} : Aiman is running. {i("q")} : Mei Ling is running. {i("r")} : Kavitha is running. Aiman and Mei Ling are running, but Kavitha is not.')
  + bul(s, [f'"{i("p")} and {i("q")}" : Aiman and Mei Ling are running. True because both Aiman and Mei Ling are running.',
            f'"{i("p")} and {i("r")}" : Aiman and Kavitha are running. False because not both Aiman and Kavitha are running.',
            f'"{i("q")} or {i("r")}" : Mei Ling or Kavitha is running. True because part of the statement is true.']),
  stack(p('Hence, the truth values of compound statements can be concluded as shown in the following truth table.'),
        table([i('p'), i('q'), f'{i("p")} and {i("q")}', f'{i("p")} or {i("q")}'], [[B, B, B, B], [B, P_, P_, B], [P_, B, P_, B], [P_, P_, P_, P_]], c, 20, rvrows=(0, 1, 2, 3))))

c7 = [('(a)', '3 is greater than 5.', '−4 is greater than 5.', '3 and −4 are greater than 5.', 0, 0, 'and'),
      ('(b)', f'{i("x")} + 2 < {i("x")} − 3.', '77 is an odd number.', f'{i("x")} + 2 < {i("x")} − 3 and 77 is an odd number.', 0, 1, 'and'),
      ('(c)', '64 is a perfect square.', '4 is a factor of 24.', '64 is a perfect square and 4 is a factor of 24.', 1, 1, 'and'),
      ('(d)', f'{i("y")} = 2{i("x")} is parallel to {i("y")} − 2{i("x")} = 3.', f'The {i("y")}-intercept of the straight line {i("y")} − 2{i("x")} = 3 is 2.', '—', 1, 0, 'and'),
      ('(e)', '3 + 4 = 34.', '3 × 4 = 34.', '3 + 4 = 34 or 3 × 4 = 34.', 0, 0, 'or'),
      ('(f)', '2 × 2 × 2 = 2³.', f'{sq(16)} = 8.', f'2 × 2 × 2 = 2³ or {sq(16)} = 8.', 1, 0, 'or'),
      ('(g)', 'The sum of the interior angles of a triangle is 540°.', 'The sum of the interior angles of a pentagon is 540°.', 'The sum of the interior angles of a triangle or a pentagon is 540°.', 0, 1, 'or'),
      ('(h)', '5 − (−3) = 8.', '5 + 3 = 8.', '5 − (−3) = 8 or 5 + 3 = 8.', 1, 1, 'or')]
assert 5 - (-3) == 8 and 64 == 8 ** 2 and 24 % 4 == 0 and (5 - 2) * 180 == 540


def c7rows(rows):
    out = []
    for lb, a, b, _, va, vb, op in rows:
        r = (va and vb) if op == 'and' else (va or vb)
        out.append([lb, f'{i("p")} : {a}<br>{i("q")} : {b}', f'{tv(va)}<br>{tv(vb)}', f'{i("p")} {op} {i("q")} : {tv(r)}'])
    return out


S(s, 'EXAMPLE 7', 'Determining the truth values of compound statements',
  p('Determine the truth values of the following compound statements.')
  + bul(s, [f'{x[0]} {x[3]}' if x[0] != '(d)' else f'(d) {i("y")} = 2{i("x")} is parallel to {i("y")} − 2{i("x")} = 3 and the {i("y")}-intercept of the straight line {i("y")} − 2{i("x")} = 3 is 2.' for x in c7[:4]]),
  table(['', 'Statement', 'Truth', ''], c7rows(c7[:4]), c, 16, False, rvrows=(0, 1, 2, 3)))

S(s, 'EXAMPLE 7', 'Determining the truth values of compound statements (continued)',
  bul(s, [f'{x[0]} {x[3]}' for x in c7[4:]])
  + note(f'The compound statement "{i("p")} or {i("q")}" is false only when both {i("p")} and {i("q")} are false.', 'Reminder:'),
  table(['', 'Statement', 'Truth', ''], c7rows(c7[4:]), c, 16, False, rvrows=(0, 1, 2, 3)))

# =====================================================================
# 3.1.4 IMPLIKASI (SP 3.1.4 – 3.1.6)
# =====================================================================
s = '3.1.4'
c = COL[s]
S(s, 'EXAMPLE 8', 'Implication "if p, then q"',
  p('Teacher, can I play football on the field? "If you can complete all the questions, then you can play on the field."')
  + de(s, f'The statement "if {i("p")}, then {i("q")}" is known as an implication where {i("p")} is known as the <b>antecedent</b> and {i("q")} is known as the <b>consequent</b>.')
  + p(f'<b>EXAMPLE 8</b> Form the implication "if {i("p")}, then {i("q")}" with the following antecedent and consequent.')
  + bul(s, [f'(a) Antecedent : {i("m")} is divisible by 3. Consequent : {i("m")} is a multiple of 3.', f'(b) Antecedent : Set {i("A")} is a subset of set {i("B")}. Consequent : {i("n")}({i("A")}) ≤ {i("n")}({i("B")}).']),
  stack(work([('Solution 8', [f'(a) If {i("m")} is divisible by 3, then {i("m")} is a multiple of 3.', f'(b) If set {i("A")} is a subset of set {i("B")}, then {i("n")}({i("A")}) ≤ {i("n")}({i("B")}).'])], s, 1, 19),
        work([('EXAMPLE 9', [f'Determine the antecedent and the consequent of the following implications. (a) If {i("x")} is a factor of 12, then {i("x")} is a factor of 36. (b) If {i("a")} − {i("b")} < 0, then {i("a")} < {i("b")}.']),
              ('(a)', [f'Antecedent : {i("x")} is a factor of 12.', f'Consequent : {i("x")} is a factor of 36.']),
              ('(b)', [f'Antecedent : {i("a")} − {i("b")} < 0.', f'Consequent : {i("a")} < {i("b")}.'])], s, 1, 19)))

S(s, 'EXAMPLE 10', 'Implication "p if and only if q"',
  p(f'Besides the implication "if {i("p")}, then {i("q")}", the implication "{i("p")} if and only if {i("q")}" is also frequently used in logical reasoning.')
  + de(s, f'The implication "{i("p")} if and only if {i("q")}" consists of the following two implications: if {i("p")}, then {i("q")}; if {i("q")}, then {i("p")}.')
  + p(f'<b>EXAMPLE 10</b> Form the implication "{i("p")} if and only if {i("q")}" for the following implications.')
  + bul(s, [f'(a) If {i("k")} is an even number, then {i("k")} is divisible by 2. If {i("k")} is divisible by 2, then {i("k")} is an even number.',
            f'(b) If the straight line {i("y")} = {i("m")}{i("x")} + {i("c")} is parallel to the {i("x")}-axis, then {i("m")} = 0. If {i("m")} = 0, then the straight line {i("y")} = {i("m")}{i("x")} + {i("c")} is parallel to the {i("x")}-axis.']),
  stack(work([('Solution 10', [f'(a) {i("k")} is an even number if and only if {i("k")} is divisible by 2.', f'(b) The straight line {i("y")} = {i("m")}{i("x")} + {i("c")} is parallel to the {i("x")}-axis if and only if {i("m")} = 0.'])], s, 1, 18),
        work([('EXAMPLE 11', [f'Write two implications based on the following implications. (a) {sq(i("r"))} = 12 if and only if {i("r")} = 144. (b) {i("x")} < 4 if and only if {i("x")} + 7 < 11.']),
              ('(a)', [f'Implication 1: If {sq(i("r"))} = 12, then {i("r")} = 144.', f'Implication 2: If {i("r")} = 144, then {sq(i("r"))} = 12.']),
              ('(b)', [f'Implication 1: If {i("x")} < 4, then {i("x")} + 7 < 11.', f'Implication 2: If {i("x")} + 7 < 11, then {i("x")} < 4.'])], s, 1, 18)))

S(s, 'CONCEPT', 'Converse, inverse and contrapositive',
  p('Observe the differences between the four types of statements with the following example.')
  + table(['', 'Example'], [['Statement', 'If Siti is a prefect, then Siti is a disciplined person.'], ['Converse', 'If Siti is a disciplined person, then Siti is a prefect.'],
                          ['Inverse', 'If Siti is not a prefect, then Siti is not a disciplined person.'], ['Contrapositive', 'If Siti is not a disciplined person, then Siti is not a prefect.']], c, 17, False, rvrows=(1, 2, 3)),
  stack(p('In general,'),
        table(['', 'Form'], [['Statement', f'If {i("p")}, then {i("q")}.'], ['Converse', f'If {i("q")}, then {i("p")}.'], ['Inverse', f'If ~{i("p")}, then ~{i("q")}.'], ['Contrapositive', f'If ~{i("q")}, then ~{i("p")}.']], c, 21),
        note(f'~{i("p")} is the complement of {i("p")}. Hence, the complement of {i("a")}² − {i("b")}² < 0 is {i("a")}² − {i("b")}² ≥ 0.', 'Tips:')))

S(s, 'EXAMPLE 12', 'Writing the converse, inverse and contrapositive',
  p('Write the converse, inverse and contrapositive of the following given implications.')
  + bul(s, [f'(a) If {i("x")} is a negative number, then {i("x")} is less than 0.', f'(b) If {i("a")}² − {i("b")}² < 0, then ({i("a")} + {i("b")})({i("a")} − {i("b")}) < 0.', f'(c) If {i("x")} = 4, then {i("x")} + 3 = 7.']),
  work([('(a)', [f'Converse : If {i("x")} is less than 0, then {i("x")} is a negative number.', f'Inverse : If {i("x")} is not a negative number, then {i("x")} is not less than 0.',
                 f'Contrapositive : If {i("x")} is not less than 0, then {i("x")} is not a negative number.']),
        ('(b)', [f'Converse : If ({i("a")} + {i("b")})({i("a")} − {i("b")}) < 0, then {i("a")}² − {i("b")}² < 0.', f'Inverse : If {i("a")}² − {i("b")}² ≥ 0, then ({i("a")} + {i("b")})({i("a")} − {i("b")}) ≥ 0.',
                 f'Contrapositive : If ({i("a")} + {i("b")})({i("a")} − {i("b")}) ≥ 0, then {i("a")}² − {i("b")}² ≥ 0.']),
        ('(c)', [f'Converse : If {i("x")} + 3 = 7, then {i("x")} = 4.', f'Inverse : If {i("x")} ≠ 4, then {i("x")} + 3 ≠ 7.', f'Contrapositive : If {i("x")} + 3 ≠ 7, then {i("x")} ≠ 4.'])], s, 1, 17))

assert 3 * 4 == 12 and 10 - 3 * 4 != 28
S(s, 'EXAMPLE 13', 'Comparing truth values',
  bul(s, [f'The truth value of the contrapositive is the same as the truth value of the implication "if {i("p")}, then {i("q")}".', 'The converse and the inverse are contrapositives of each other and have the same truth value.'])
  + table([i('p'), i('q'), 'Statement', 'Converse', 'Inverse', 'Contrapositive'], [[B, B, B, B, B, B], [B, P_, P_, B, B, P_], [P_, B, B, P_, P_, B], [P_, P_, B, B, B, B]], c, 16)
  + de(s, f'The truth value of the implication "if {i("p")}, then {i("q")}" is always true except when {i("p")} is true and {i("q")} is false at the same time.'),
  stack(p(f'<b>EXAMPLE 13</b> Determine the truth values of the implication, converse, inverse and contrapositive of the implication "If 3 × 4 = 12, then 10 − 3 × 4 = 28."'),
        table(['Statement', 'Antecedent', 'Consequent', 'Value'],
              [['Implication: If 3 × 4 = 12, then 10 − 3 × 4 = 28.', B, P_, P_], ['Converse: If 10 − 3 × 4 = 28, then 3 × 4 = 12.', P_, B, B],
               ['Inverse: If 3 × 4 ≠ 12, then 10 − 3 × 4 ≠ 28.', P_, B, B], ['Contrapositive: If 10 − 3 × 4 ≠ 28, then 3 × 4 ≠ 12.', B, P_, P_]], c, 15, False, rvrows=(0, 1, 2, 3))))

S(s, 'EXAMPLE 14', 'Counter-examples',
  de(s, 'For every false statement, at least one counter-example can be given to negate the truth of the statement.')
  + p('For example, the statement "All polygons have two or more diagonals." is false because a triangle has no diagonals. The triangle here is a counter-example.')
  + p('<b>EXAMPLE 14</b> Determine the truth values of the mathematical statements beside. If false, give one counter-example to support your answer.'),
  stack(bul(s, ['(a) All polygons have a sum of interior angles of 360°.', '(b) Some multiples of 5 are odd numbers.', '(c) 3 and 9 are factors of 21.', '(d) 8 or 48 is a multiple of 12.']),
  work([('', ['(a) False because a triangle has a sum of interior angles of 180°.', '(b) True.', '(c) False because 9 is not a factor of 21.', '(d) True.'])], s, 1, 20)))

assert (-3) ** 2 > 4
S(s, 'EXAMPLE 15', 'Writing statements and counter-examples',
  p('Write the mathematical statement required in brackets for each of the following. Then, determine the truth value of the statement written. If false, give one counter-example to support your answer.')
  + bul(s, ['(a) 5 ∈ {1, 3, 5}. (Negation)', '(b) All multiples of 6 are multiples of 3. (Negation)', f'(c) If {i("x")} > 7, then {i("x")} > 2. (Converse)',
            f'(d) If {i("x")} is a root of {i("x")}³ − 8 = 0, then {i("x")} = 2. (Inverse)', f'(e) If {i("m")}² > 4, then {i("m")} > 2. (Contrapositive)']),
  work([('', ['(a) Negation: 5 ∉ {1, 3, 5}. False because 5 is an element of {1, 3, 5}.', '(b) Negation: Not all multiples of 6 are multiples of 3. False because all multiples of 6 are divisible by 3.',
              f'(c) Converse: If {i("x")} > 2, then {i("x")} > 7. False because 3 > 2 but 3 < 7.', f'(d) Inverse: If {i("x")} is not a root of {i("x")}³ − 8 = 0, then {i("x")} ≠ 2. True.',
              f'(e) Contrapositive: If {i("m")} ≤ 2, then {i("m")}² ≤ 4. False because −3 ≤ 2 but (−3)² = 9 > 4.'])], s, 1, 18))

# =====================================================================
# 3.2.1 HUJAH DEDUKTIF (SP 3.2.1 – 3.2.3)
# =====================================================================
s = '3.2.1'
c = COL[s]
S(s, 'DEFINITION', 'Arguments, premises and conclusions',
  de(s, 'The process of making a conclusion based on statements is known as arguing. An argument can consist of several premises and one conclusion.')
  + bul(s, ['A <b>premise</b> is a statement that gives information before a conclusion is made.', 'A <b>conclusion</b> is an ending of an opinion or a decision.',
            'A simple argument usually consists of at least two premises and one conclusion.'])
  + note('A specific statement is a statement that refers to a particular case, whereas a general statement is a statement that describes a concept as a whole.', 'Reminder:'),
  stack(table(['Statement', 'Type'], [['The area of triangle <i>PQR</i> is 12 cm².', 'Specific'], ['All prisms have a uniform cross section.', 'General'], ['18 is divisible by 3.', 'Specific'],
                                       ['Volume of a cube = <i>x</i>³, where <i>x</i> is the side of the cube.', 'General'], ['The height of cylinder <i>K</i> is 50 cm.', 'Specific']], c, 17, False, rvrows=(0, 1, 2, 3, 4))))

c16 = [('(a)', 'All obtuse angles are greater than 90°. Angle <i>ABC</i> is an obtuse angle. Hence, angle <i>ABC</i> is greater than 90°.',
        'All obtuse angles are greater than 90°. (General)', 'Hence, angle <i>ABC</i> is greater than 90°. (Specific)', 'Deductive argument'),
       ('(b)', 'All members of the netball team are members of the Sports Club. Mei Ling is a member of the netball team. Hence, Mei Ling is a member of the Sports Club.',
        'All members of the netball team are members of the Sports Club. (General)', 'Hence, Mei Ling is a member of the Sports Club. (Specific)', 'Deductive argument'),
       ('(c)', '1 + 3 = 2². 1 + 3 + 5 = 3². 1 + 3 + 5 + 7 = 4². Hence, the sum of the first <i>n</i> odd numbers is <i>n</i>².',
        '1 + 3 = 2². (Specific)', 'Hence, the sum of the first <i>n</i> odd numbers is <i>n</i>². (General)', 'Inductive argument'),
       ('(d)', 'The sum of the digits of 12 is divisible by 3. The sum of the digits of 21 is divisible by 3. The sum of the digits of 45 is divisible by 3. Hence, the sum of the digits of multiples of 3 is divisible by 3.',
        'The sum of the digits of 12 is divisible by 3. (Specific)', 'Hence, the sum of the digits of multiples of 3 is divisible by 3. (General)', 'Inductive argument')]
for k, half in enumerate((c16[:2], c16[2:])):
    S(s, 'EXAMPLE 16', 'Deductive arguments and inductive arguments' + (' (continued)' if k else ''),
      (de(s, 'A deductive argument is a process in which a specific conclusion is made based on general premises. An inductive argument is a process in which a general conclusion is made based on specific premises.')
       + p('<b>EXAMPLE 16</b> Determine whether the following arguments are deductive arguments or inductive arguments.') if not k else '')
      + bul(s, [f'{x[0]} {x[1]}' for x in half]),
      stack(*[f'<b style="color:{c}">{x[0]} {x[4]}</b>' + arg([('Premise 1:', x[2]), ('Conclusion:', x[3])], c, 17) for x in half]))

S(s, 'CONCEPT', 'Validity and soundness of deductive arguments',
  p('A valid deductive argument can be categorised into the following three forms.')
  + table(['', 'Form I', 'Form II', 'Form III'], [['Premise 1', 'All <i>A</i> are <i>B</i>', 'If <i>p</i>, then <i>q</i>', 'If <i>p</i>, then <i>q</i>'],
                                                    ['Premise 2', '<i>C</i> is <i>A</i>', '<i>p</i> is true', 'Not <i>q</i> is true'],
                                                    ['Conclusion', '<i>C</i> is <i>B</i>', '<i>q</i> is true', 'Not <i>p</i> is true']], c, 18)
  + de(s, 'A deductive argument is said to be sound if all its premises and its conclusion are true. The validity of an argument is determined based on the form of the argument, not based on the truth of the premises or the conclusion.'),
  stack(arg([('Premise 1:', 'All painters can sing.'), ('Premise 2:', 'Farah is a painter.'), ('Conclusion:', 'Farah can sing.')], c, 18),
        p('This argument is valid because it satisfies Form I, but it is not sound because Premise 1 is false (not all painters can sing).'),
        arg([('Premise 1:', 'All painters can sing.'), ('Premise 2:', 'Farah can sing.'), ('Conclusion:', 'Farah is a painter.')], c, 18),
        p('This argument is not valid because it does not comply with any of the three valid deductive forms.')))

c17 = [('(a)', ['All multiples of 12 are even numbers.', '48 is a multiple of 12.', '48 is an even number.'], 'Valid and sound.'),
       ('(b)', ['All footballs are spherical.', 'The moon is spherical.', 'The moon is a football.'], 'Not valid because it does not comply with a valid form of deductive argument. Not sound because the conclusion is false.'),
       ('(c)', ['If <i>w</i> < 7, then <i>w</i> < 15.', '3 < 7.', '3 < 15.'], 'Valid and sound.'),
       ('(d)', ['If <i>a</i> ≠ 0, then <i>ax</i><sup><i>n</i></sup> + <i>bx</i> + <i>c</i> is a quadratic expression.', '<i>a</i> ≠ 0.', '<i>ax</i><sup><i>n</i></sup> + <i>bx</i> + <i>c</i> is a quadratic expression.'], 'Valid but not sound because premise 1 and the conclusion are not true.'),
       ('(e)', ['If <i>k</i> is divisible by 6, then <i>k</i> is divisible by 3.', '9 is not divisible by 6.', '9 is not divisible by 3.'], 'Not valid because it does not comply with a valid form of deductive argument. Not sound because the conclusion is false.'),
       ('(f)', ['If <i>k</i> is an odd number, then <i>k</i> + 1 is an even number.', '7 + 1 is an even number.', '7 is an odd number.'], 'Not valid because it does not comply with a valid form of deductive argument, but sound because all the premises and the conclusion are true.')]
for half, lab in ((c17[:2], 'EXAMPLE 17'), (c17[2:4], 'EXAMPLE 17'), (c17[4:], 'EXAMPLE 17')):
    S(s, lab, 'Valid and sound' + ('' if half[0][0] == '(a)' else ' (continued)'),
      (p('Are the arguments below valid and sound? If not, give your justification.') if half[0][0] == '(a)' else '')
      + ''.join(f'<p class="sl-p" style="margin:6px 0 2px"><b style="color:{c}">{lb}</b></p>' + arg([('Premise 1:', a), ('Premise 2:', b), ('Conclusion:', k)], c, 17).replace(' class="rv"', '') for lb, (a, b, k), _ in half),
      work([(lb, [ans_]) for lb, _, ans_ in half], s, 1, 19))

S(s, 'EXAMPLE 18', 'Forming valid deductive arguments',
  p('Form a valid deductive argument for each of the following situations.')
  + bul(s, ['(a) All birds lay eggs. A pigeon is a bird. A pigeon lays eggs.', '(b) If <i>x</i> is less than 0, then <i>x</i> is negative. −4 is less than 0. −4 is negative.',
            '(c) If <i>x</i> is an even number, then <i>x</i> + 1 is an odd number. 15 + 1 is not an odd number. 15 is not an even number.']),
  stack(*[f'<b style="color:{c}">{lb}</b>' + arg(L, c, 17) for lb, L in [
      ('(a) Form I', [('Premise 1:', 'All birds lay eggs.'), ('Premise 2:', 'A pigeon is a bird.'), ('Conclusion:', 'A pigeon lays eggs.')]),
      ('(b) Form II', [('Premise 1:', 'If <i>x</i> is less than 0, then <i>x</i> is negative.'), ('Premise 2:', '−4 is less than 0.'), ('Conclusion:', '−4 is negative.')]),
      ('(c) Form III', [('Premise 1:', 'If <i>x</i> is an even number, then <i>x</i> + 1 is an odd number.'), ('Premise 2:', '15 + 1 is not an odd number.'), ('Conclusion:', '15 is not an even number.')])]]))

assert 2 * 9 - 3 == 15 and 2 * 16 - 3 != 15
S(s, 'EXAMPLE 19', 'Writing conclusions for deductive arguments',
  p('Write the conclusion for each of the following deductive arguments to form a valid and sound deductive argument.')
  + f'<b style="color:{c}">(a)</b>' + arg([('Premise 1:', 'All whole numbers are real numbers.'), ('Premise 2:', '52 is a whole number.'), ('Conclusion:', '<span class="rv">52 is a real number.</span>')], c, 17).replace('<div class="rv"', '<div')
  + f'<b style="color:{c}">(b)</b>' + arg([('Premise 1:', 'If <i>ax</i>² + <i>bx</i> + <i>c</i> = 0 has real roots, then <i>b</i>² − 4<i>ac</i> ≥ 0.'), ('Premise 2:', '3<i>x</i>² + <i>kx</i> − 1 = 0 has real roots.'),
                                            ('Conclusion:', '<span class="rv"><i>k</i>² − 4(3)(−1) ≥ 0.</span>')], c, 17).replace('<div class="rv"', '<div'),
  stack(f'<b style="color:{c}">(c)</b>' + arg([('Premise 1:', 'If the straight line <i>y</i> = <i>mx</i> + <i>c</i> is parallel to the <i>x</i>-axis, then <i>m</i> = 0.'), ('Premise 2:', '<i>m</i> ≠ 0.'),
                                            ('Conclusion:', '<span class="rv">The straight line <i>y</i> = <i>mx</i> + <i>c</i> is not parallel to the <i>x</i>-axis.</span>')], c, 17).replace('<div class="rv"', '<div'),
        note('For 3<i>x</i>² + <i>kx</i> − 1 = 0, <i>a</i> = 3, <i>b</i> = <i>k</i> and <i>c</i> = −1.', 'Flashback:'),
        note('Choose a suitable form of argument: Form I for (a), Form II for (b) and Form III for (c).', 'Tips:')))

S(s, 'EXAMPLE 20', 'Writing premises for deductive arguments',
  p('Write the premise for each of the following deductive arguments to form a valid and sound deductive argument.')
  + f'<b style="color:{c}">(a)</b>' + arg([('Premise 1:', '<span class="rv">All prime numbers have only two factors.</span>'), ('Premise 2:', '41 is a prime number.'), ('Conclusion:', '41 has only two factors.')], c, 17).replace('<div class="rv"', '<div')
  + f'<b style="color:{c}">(b)</b>' + arg([('Premise 1:', 'If the annual sales of Company XYZ exceed two million, then its employees get a bonus of two months\' salary.'), ('Premise 2:', '<span class="rv">The employees of Company XYZ do not get a bonus of two months\' salary.</span>'),
                                              ('Conclusion:', 'The annual sales of Company XYZ do not exceed two million.')], c, 17).replace('<div class="rv"', '<div'),
  stack(f'<b style="color:{c}">(c)</b>' + arg([('Premise 1:', 'If <i>x</i> = <i>k</i>, then <i>k</i> is a root of the equation 2<i>x</i>² − 3 = 15.'), ('Premise 2:', '<span class="rv">4 is not a root of the equation 2<i>x</i>² − 3 = 15.</span>'),
                                              ('Conclusion:', '<i>x</i> ≠ 4.')], c, 17).replace('<div class="rv"', '<div'),
        note('2<i>x</i>² − 3 = 15 has the roots 3 and −3. Hence, 4 is not a root of the equation.', 'Check:')))

# =====================================================================
# 3.2.4 HUJAH INDUKTIF (SP 3.2.4 – 3.2.6)
# =====================================================================
s = '3.2.4'
c = COL[s]
S(s, 'CONCEPT', 'Strength of inductive arguments',
  p('A deductive argument emphasises the validity of the argument, whereas an inductive argument emphasises the strength of the argument.')
  + de(s, 'The strength of an inductive argument is determined by the level of probability that the conclusion is true, assuming that all the premises are true. Whether an argument is cogent or not needs to be discussed based on the truth of its premises and conclusion.')
  + p('The number of premises does not guarantee a strong argument because the strength of an argument depends on the truth value of the conclusion. A weak argument is not cogent, whereas a strong argument is cogent only if all its premises are true.'),
  table(['Conclusion', 'Strength', 'Premises', 'Argument'], [['True', 'Strong', 'All premises are true', '<b style="color:#34D399">Cogent</b>'], ['True', 'Strong', 'Some premises are false', 'Not cogent'],
                                                     ['False', 'Weak', '—', 'Not cogent']], c, 18, rvrows=(0, 1, 2)))

S(s, 'EXAMPLE 21', 'Strong or weak, cogent or not',
  p('Determine whether the given arguments are strong or weak, and cogent or not cogent. Give your justification.')
  + bul(s, ['(a) The door of class 4A is blue. The door of class 4B is blue. The door of class 4C is blue. Conclusion: All the doors in the school are blue.',
            '(b) 36 is a multiple of 4. 100 is a multiple of 4. Conclusion: All multiples of 8 are multiples of 4.',
            '(c) Sparrows can fly. Eagles can fly. Conclusion: All birds can fly.',
            '(d) 13 × 2 = 26. 14 × 2 = 28. Conclusion: All multiples of 2 end with an even digit.',
            ]),
  stack(bul(s, ['(e) 9 is a prime number. 3 is a prime number. 5 is a prime number. Conclusion: All prime numbers have exactly two factors.']), work([('', ['(a) This argument is weak and not cogent because the premises are true but the conclusion may be false.', '(b) This argument is strong and cogent because all the premises and the conclusion are true.',
              '(c) This argument is weak and not cogent because the premises are true but the conclusion is false. For example, penguins cannot fly.',
              '(d) This argument is strong and cogent because all the premises and the conclusion are true.', '(e) This argument is strong but not cogent because premise 1 is false.'])], s, 1, 17)))

assert [2 * n * n - 1 for n in range(1, 5)] == [1, 7, 17, 31] and [3 * n + 2 for n in range(4)] == [2, 5, 8, 11]
S(s, 'EXAMPLE 22', 'Forming strong inductive arguments',
  p('A strong and cogent inductive argument depends on true premises and a true conclusion. Inductive reasoning can be carried out according to the following steps.')
  + steps(s, ['Examine several specific examples or situations.', 'Observe the common characteristics.', 'Make a general conclusion.'])
  + p('<b>EXAMPLE 22</b> Form a strong inductive conclusion for each of the following number patterns.'),
  work([('(a) Pattern ' + ', '.join(F(1, 2 * k) for k in range(1, 5)) + ', …', [', '.join(f'{F(1, 2 * k)} = {pw(f"(2 × {k})", "−1")}' for k in range(1, 5)), f'Conclusion: {pw("(2<i>n</i>)", "−1")}; <i>n</i> = 1, 2, 3, 4, …']),
        ('(b) Pattern 0.2, 0.04, 0.008, 0.0016, …', ['0.2 = (0.2)¹, 0.04 = (0.2)², 0.008 = (0.2)³, 0.0016 = (0.2)⁴', 'Conclusion: (0.2)<sup><i>n</i></sup>; <i>n</i> = 1, 2, 3, 4, …']),
        ('(c) Pattern 2, 5, 8, 11, …', ['2 = 3(0) + 2, 5 = 3(1) + 2, 8 = 3(2) + 2, 11 = 3(3) + 2', 'Conclusion: 3<i>n</i> + 2; <i>n</i> = 0, 1, 2, 3, …']),
        ('(d) Pattern 1, 7, 17, 31, …', ['1 = 2(1)² − 1, 7 = 2(2)² − 1, 17 = 2(3)² − 1, 31 = 2(4)² − 1', 'Conclusion: 2<i>n</i>² − 1; <i>n</i> = 1, 2, 3, 4, …'])], s, 1, 17))

assert 2 ** 9 == 512 and 2 ** 12 == 4096
o = ''
for lv in range(4):
    nn = 2 ** lv
    for k in range(nn):
        x = 250 + (k - (nn - 1) / 2) * (440 / max(nn, 1)) * (0.9 if lv == 3 else 1)
        y = 60 + lv * 110
        o += f'<circle cx="{x:.1f}" cy="{y}" r="{18 - lv * 3}" fill="{c}" fill-opacity="0.25" stroke="{c}" stroke-width="2.5"/>'
        if lv < 3:
            for d in (0, 1):
                x2 = 250 + ((2 * k + d) - (2 * nn - 1) / 2) * (440 / (2 * nn)) * (0.9 if lv == 2 else 1)
                o += GF.L((x, y + 16 - lv * 3), (x2, y + 110 - 16 + lv * 3), MU3, 2)
    o += GF.T(470, 60 + lv * 110 - 30, 'Sel A' if lv == 0 else f'Day {lv}: {nn}', TX if lv == 0 else AM, 15, 'end')
def k4(lb, a, b, c_, d, fs=15):
    return stack(f'<div style="font-weight:700;color:{c}">{lb}</div>', work([('Understanding the problem', a), ('Planning a strategy', b), ('Implementing the strategy', c_), ('Conclusion', d)], s, 2, fs))


S(s, 'EXAMPLE 23', 'Solving problems: deductive arguments',
  p('The diagram beside shows the growth of a type of cell starting with cell A. On the first day, two new cells are produced. Each cell will produce two other cells on the next day. Given the number of cells grown is <i>P</i>(<i>t</i>) = 2<sup><i>t</i></sup>, where <i>t</i> is the number of days.')
  + p('(a) How many new cells will be produced on the 9th day? (b) On which day will the number of new cells be 4 096?'),
  SV(o, 'Cell growth: each cell produces two new cells every day'))

assert 2 ** 9 == 512 and 2 ** 12 == 4096
S(s, 'EXAMPLE 23 (continued)', 'Solution of Example 23',
  k4('(a)', ['Making a conclusion deductively.', 'Calculate <i>P</i>(9), where <i>t</i> = 9.'], ['Substitute <i>t</i> with 9 into <i>P</i>(<i>t</i>) = 2<sup><i>t</i></sup>.'], ['<i>P</i>(9) = 2⁹ = 512'], ['512 new cells will be produced on the 9th day.']),
  k4('(b)', ['Calculate <i>t</i>, where <i>P</i>(<i>t</i>) = 4 096.'], ['Solve 2<sup><i>t</i></sup> = 4 096.'], ['2<sup><i>t</i></sup> = 4 096', '2<sup><i>t</i></sup> = 2¹²'], ['<i>t</i> = 12. On the 12th day the number of new cells is 4 096.']))

rows24 = [('8:00 a.m.', 330), ('9:00 a.m.', 630), ('10:00 a.m.', 930), ('11:00 a.m.', 1230)]
assert all(v == 300 * (k + 1) + 30 for k, (_, v) in enumerate(rows24)) and 300 * 15 + 30 == 4530 and 4530 * 5 == 22650 and 300 * 17 + 30 == 5130 and 5130 * 5 == 25650
S(s, 'EXAMPLE 24', 'Solving problems: inductive arguments',
  p('The table beside shows the total number of toy cars produced by the MAINAN Factory in one morning.')
  + bul(s, ['(a) Construct a general formula for the number of toy cars produced based on the table.',
            '(b) The MAINAN Factory operates from 7 a.m. to 10 p.m., 5 days a week. (i) How many toy cars can be produced in one day? (ii) An order of 25 000 toy cars needs to be completed within a week. Can the factory deliver it on time? If not, suggest a solution.']),
  table(['Time', 'Total number of toy cars'], [[a, f'{v:,}'.replace(',', ' ')] for a, v in rows24], c, 18))

S(s, 'EXAMPLE 24 (continued)', 'Solution of Example 24',
  k4('(a)', ['Making a conclusion inductively.', 'Constructing a general formula for the number of toy cars.'], ['Observing the number pattern formed by the toy cars produced.'],
     ['330 = 300 + 30', '630 = 2(300) + 30', '930 = 3(300) + 30', '1 230 = 4(300) + 30'], ['General formula: 300<i>n</i> + 30; <i>n</i> = 1, 2, 3, 4, …'], 15),
  stack(k4('(b)(i)', ['Operating hours are 15 hours a day, <i>n</i> = 15.'], ['Substitute <i>n</i> with 15 into the formula in (a).'], ['300(15) + 30 = 4 530'], ['The factory produces 4 530 toy cars a day.'], 14),
  k4('(b)(ii)', ['At least 25 000 toy cars are needed in 5 days.', 'The factory produces 4 530 a day.'], ['Multiply 4 530 by 5; compare with 25 000.'],
     ['4 530 × 5 = 22 650 (&lt; 25 000)'], ['The factory cannot deliver the toy cars ordered.', 'Suggestion: operate 17 hours a day: 300(17) + 30 = 5 130.', 'Check: 5 130 × 5 = 25 650 (≥ 25 000)'], 14)))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'logik', 'slides_en.js')
HEAD = '/* Chapter 3 Form 4 notes (English DLP), following the Form 4 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
