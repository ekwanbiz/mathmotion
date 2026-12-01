"""Bab 2 T5 Matriks: nota ikut buku teks Matematik T5 KSSM (ayat buku, nombor dan nama ditukar).
CONTOH 1–30 ikut buku. SUBS folder matriks dikekalkan (2.1.1, 2.2.1, 2.2.3, 2.2.5; digabung 2.1 dan 2.2 melalui BAB.gabung)."""
import os, sys
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "2.1.1", "name": "Matrices", "col": "#38BDF8"}, {"no": "2.2.1", "name": "Addition, Subtraction and Scalar Multiplication", "col": "#34D399"},
        {"no": "2.2.3", "name": "Multiplication of Two Matrices and Identity Matrix", "col": "#FB923C"}, {"no": "2.2.5", "name": "Inverse Matrix and Simultaneous Linear Equations", "col": "#A78BFA"}]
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


def fmt(v):
    if isinstance(v, str):
        return v
    v = Fr(v).limit_denominator(1000)
    if v.denominator == 1:
        return str(v.numerator).replace('-', '−')
    if v.denominator in (2, 4, 5, 10) and False:
        return str(float(v))
    return ('−' if v < 0 else '') + F(abs(v.numerator), v.denominator)


def dec(v):
    v = float(v)
    return (str(int(v)) if v == int(v) else str(v)).replace('-', '−')


def M(rows, f=fmt):
    """matriks HTML dengan kurungan siku."""
    br = 'border:2px solid currentColor;width:6px;align-self:stretch;'
    cells = ''.join(f'<span style="padding:1px 7px;text-align:center;line-height:1.35">{f(v)}</span>' for r in rows for v in r)
    grid = f'<span style="display:inline-grid;grid-template-columns:repeat({len(rows[0])},auto);align-items:center;margin:0 1px">{cells}</span>'
    return (f'<span style="display:inline-flex;align-items:stretch;vertical-align:middle;margin:3px 3px"><span style="{br}border-right:none"></span>'
            f'{grid}<span style="{br}border-left:none"></span></span>')


def mul(A, B):
    return [[sum(A[r][k] * B[k][c_] for k in range(len(B))) for c_ in range(len(B[0]))] for r in range(len(A))]


def add(A, B, s_=1):
    return [[a + s_ * b for a, b in zip(ra, rb)] for ra, rb in zip(A, B)]


def sc(k_, A):
    return [[k_ * a for a in r] for r in A]


def det(A):
    return A[0][0] * A[1][1] - A[0][1] * A[1][0]


def inv(A):
    d = Fr(det(A))
    return [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]]


I2 = [[1, 0], [0, 1]]


def ps4(a, b, c_, d, s, fs=15):
    return work([('Understanding the problem', a), ('Planning a strategy', b), ('Implementing the strategy', c_), ('Making a conclusion', d)], s, 2, fs)


# =====================================================================
# 2.1 MATRIKS
# =====================================================================
s = '2.1.1'
c = COL[s]
K = [[14, 20, 9], [6, 12, 5]]
S(s, 'DEFINITION', 'Representing information in the form of a matrix',
  p('Sinar Jaya Electrical Shop recorded the sales of three types of fans in the shop and online for the month of March. Data represented in the form of a table can also be represented in the form of a matrix.')
  + de(s, 'A matrix is a set of numbers arranged in rows and columns to form a rectangular or square array.')
  + note('A matrix is usually represented by a capital letter and written in brackets [ ] or ( ).', 'Info:'),
  stack(table(['Fan', 'Standing', 'Ceiling', 'Wall'], [['In the shop'] + [str(v) for v in K[0]], ['Online'] + [str(v) for v in K[1]]], c, 17),
        p(f'<b>Matrix form:</b> {M(K)}'), p('The numbers in a row are arranged horizontally, whereas the numbers in a column are arranged vertically.')))

S(s, 'EXAMPLE 1', 'Representing information in the form of a matrix',
  p('Represent the following information in the form of a matrix.')
  + p('(a) Daily calorie requirement (kcal) for females: children 1 600, teenagers 2 200, adults 2 000, senior citizens 1 700.')
  + p('(b) Medal tally for three events: Diving (gold 12, silver 4, bronze 3), Pencak Silat (gold 9, silver 2, bronze 5), Athletics (gold 6, silver 8, bronze 7).')
  + p('(c) In Test 1, Aiman obtained 78 marks for Bahasa Melayu, 85 marks for Mathematics and 70 marks for History. Daniel obtained 82, 90 and 74 marks.'),
  table(['', 'Matrix', 'Type'], [['(a)', M([[1600, 2200, 2000, 1700]]) + ' or ' + M([[1600], [2200], [2000], [1700]]), 'A row matrix has only one row. A column matrix has only one column.'],
                                   ['(b)', M([[12, 4, 3], [9, 2, 5], [6, 8, 7]]), 'A square matrix has the same number of rows and columns.'],
                                   ['(c)', M([[78, 85, 70], [82, 90, 74]]), 'A rectangular matrix has a different number of rows and columns.']], c, 15, False))

P2, Q2 = [[4, -6, 8]], [[2], [7]]
R2 = [[1, 5, -2, 3], [0, 6, 4, -1], [7, 2, 9, 5], [-3, 8, 0, 6]]
D3 = [[-3, 5], [0, 1], [6, 9]]
S(s, 'CONCEPT', 'Order of a matrix and elements of a matrix',
  p(f'A matrix with {i("m")} rows and {i("n")} columns has the order {i("m")} × {i("n")} and is read as "{i("m")} by {i("n")} matrix".')
  + p(f'Each number in a matrix is known as an element of the matrix. The element in the {i("i")}th row and {i("j")}th column of matrix {i("A")} can be represented by {i("a")}<sub>{i("ij")}</sub>.')
  + work([('EXAMPLE 2', [f'Given {i("P")} = {M(P2)}, {i("Q")} = {M(Q2)} and {i("R")} = {M(R2)}. Determine (a) the order of each matrix, (b) the elements {i("p")}<sub>13</sub>, {i("q")}<sub>21</sub> and {i("r")}<sub>34</sub>.'])], s, 1, 16),
  stack(work([('Solution', ['(a) The order of matrix P is 1 × 3, Q is 2 × 1 and R is 4 × 4.', f'(b) {i("p")}<sub>13</sub> = 8, {i("q")}<sub>21</sub> = 7, {i("r")}<sub>34</sub> = 5'])], s, 1, 16),
        work([('EXAMPLE 3', [f'Given matrix {i("D")} = {M(D3)}, determine (a) the order of the matrix, (b) the elements {i("d")}<sub>11</sub>, {i("d")}<sub>21</sub> and {i("d")}<sub>32</sub>.']),
              ('Solution', ['(a) 3 × 2', f'(b) {i("d")}<sub>11</sub> = −3, {i("d")}<sub>21</sub> = 0, {i("d")}<sub>32</sub> = 9'])], s, 1, 16)))

S(s, 'EXAMPLE 4', 'Equal matrices',
  de(s, f'{i("M")} = {i("N")} if and only if both matrices have the same order and each of their corresponding elements is equal.')
  + p('Determine whether each of the following pairs of matrices is equal. Give your reasons.'),
  stack(table(['', 'Pair of matrices'], [['(a)', f'{M([[3, 8], [-1, 5]])} and {M([[3, 8], [-1, 5]])}'], ['(b)', f'{M([[4, 9]])} and {M([[4], [9]])}'], ['(c)', f'{M([[2, 0], [7, -3]])} and {M([[2, 0], [-7, -3]])}'],
                                   ['(d)', f'{M([["0.5", -2], [6, "0.4"]])} and {M([[F(1, 2), -2], [6, F(2, 5)]])}']], c, 14),
  work([('Solution', ['(a) Equal because the orders are the same and each of their corresponding elements is equal.', '(b) Not equal because the order of the first matrix is 1 × 2 whereas the second matrix is 2 × 1.',
                          '(c) Not equal because the corresponding elements are not equal (7 ≠ −7).', f'(d) Equal because 0.5 = {F(1, 2)} and 0.4 = {F(2, 5)}.'])], s, 1, 15)))

S(s, 'EXAMPLE 5', 'Determining the value of a variable in equal matrices',
  p(f'It is given that matrix {i("P")} = {M([[i("x"), 4], [f"8 − 3{i("z")}", 9]])} and matrix {i("Q")} = {M([[6, 4], [i("z"), f"{i("y")} + 2"]])}. Determine the values of {i("x")}, {i("y")} and {i("z")} if {i("P")} = {i("Q")}.'),
  work([('Solution', [f'{i("P")} = {i("Q")}, hence all the corresponding elements are equal.', f'{i("x")} = 6', f'{i("y")} + 2 = 9, hence {i("y")} = 7', f'8 − 3{i("z")} = {i("z")}', f'8 = 4{i("z")}, hence {i("z")} = 2'])], s, 1, 19))

# =====================================================================
# 2.2.1 TAMBAH, TOLAK, PENDARABAN SKALAR
# =====================================================================
s = '2.2.1'
c = COL[s]
Pm, Qm, Rm = K, [[18, 15, 8], [7, 11, 6]], [[16, 22, 10], [9, 14, 4]]
S(s, 'CONCEPT', 'Adding and subtracting matrices',
  p(f'The sales of fans in March, April and May can be represented by matrices {i("P")} = {M(Pm)}, {i("Q")} = {M(Qm)} and {i("R")} = {M(Rm)} respectively.')
  + de(s, 'Addition and subtraction of matrices can only be performed on matrices of the same order. The corresponding elements are added or subtracted to obtain a single matrix of the same order.'),
  work([('Total sales in March and April', [f'{i("P")} + {i("Q")} = {M(Pm)} + {M(Qm)}', f'= {M(add(Pm, Qm))}']),
        ('Difference in sales between May and April', [f'{i("R")} − {i("Q")} = {M(Rm)} − {M(Qm)}', f'= {M(add(Rm, Qm, -1))}'])], s, 1, 17))

S(s, 'EXAMPLE 6', 'Can the matrices be added or subtracted?',
  p('Addition and subtraction of matrices can only be performed on matrices of the same order.'),
  work([('EXAMPLE 6', ['Determine whether addition and subtraction can be performed on the following pairs of matrices. Give your reasons.', f'(a) {M([[5, 2], [7, 1]])} and {M([[3], [4]])}',
                      f'(b) {M([[1, -6, 10]])} and {M([[0, 3, -4]])}']), ('Solution', ['(a) Cannot, because the orders of the matrices are not the same (2 × 2 and 2 × 1).', '(b) Can, because both matrices have the same order, that is 1 × 3.'])], s, 1, 16))

C7, D7 = [[9, -7], [5, -10]], [[12, -3], [-4, 6]]
P7, Q7 = [[3], [6.5], [-12]], [[-2], [2.4], [-5]]
assert add(C7, D7) == [[21, -10], [1, -4]]
S(s, 'EXAMPLE 7', 'Adding and subtracting matrices',
  p(f'<b>EXAMPLE 7</b> Given matrices {i("C")} = {M(C7)}, {i("D")} = {M(D7)}, {i("P")} = {M(P7, dec)} and {i("Q")} = {M(Q7, dec)}. Calculate (a) {i("C")} + {i("D")} (b) {i("P")} − {i("Q")}')
  + work([('Solution', [f'(a) {M([["9 + 12", "−7 + (−3)"], ["5 + (−4)", "−10 + 6"]])} = {M(add(C7, D7))}', f'(b) {M([["3 − (−2)"], ["6.5 − 2.4"], ["−12 − (−5)"]])} = {M([[5], [4.1], [-7]], dec)}'])], s, 1, 17),
  stack(work([('EXAMPLE 8', [f'Given {M([[f"2{i("x")} − 1", -3], [5, f"{i("y")} + 1"]])} + {M([[i("x"), 2], [-4, i("y")]])} = {M([[8, -1], [1, 9]])}, calculate the value of {i("x")} and of {i("y")}.']),
              ('Solution', [f'Compare the corresponding elements:', f'3{i("x")} − 1 = 8, hence {i("x")} = 3', f'2{i("y")} + 1 = 9, hence {i("y")} = 4'])], s, 1, 16),
        work([('EXAMPLE 9', [f'Given {i("F")} + {M([[-2], [7]])} = {M([[5], [3]])}, calculate matrix {i("F")}.']), ('Solution', [f'{i("F")} = {M([[5], [3]])} − {M([[-2], [7]])} = {M([[7], [-4]])}'])], s, 1, 16)))
assert 3 * 3 - 1 == 8 and 2 * 4 + 1 == 9

aw, br_, hl = [310, 340, 90], [50, 45, 12], [28, 30, 8]
ak = [a + b - c_ for a, b, c_ in zip(aw, br_, hl)]
assert ak == [332, 355, 94]
S(s, 'EXAMPLE 10', 'Problems involving addition and subtraction of matrices',
  p('The table shows the stock record of Form 4 textbooks for Science, Mathematics and Economics at SMK Taman Suria. Calculate the final stock of each type of textbook.')
  + work([('Solution', ['Final stock = Initial stock + New books received − Lost and damaged books', f'= {M([aw])} + {M([br_])} − {M([hl])}', f'= {M([ak])}',
                            'Hence, the final stocks of Science, Mathematics and Economics textbooks are 332, 355 and 94 respectively.'])], s, 1, 17)
  ,
  table(['', 'Science', 'Mathematics', 'Economics'], [['Initial stock'] + [str(v) for v in aw], ['New books received'] + [str(v) for v in br_], ['Lost and damaged books'] + [str(v) for v in hl]], c, 16))

D11 = [[-4, 6], [2, 8]]
assert sc(3, D11) == [[-12, 18], [6, 24]] and sc(Fr(-1, 2), D11) == [[2, -3], [-1, -4]]
S(s, 'CONCEPT', 'Scalar multiplication',
  p(f'Multiplying a matrix by a number is a process of repeated addition. If matrix {i("A")} is multiplied by a number {i("n")}, then {i("nA")} = {i("A")} + {i("A")} + … + {i("A")} ({i("n")} times).')
  + p('To multiply a matrix by a number, multiply each element in the matrix by the number.')
  + formula(f'{i("n")}{M([[i("a"), i("b")], [i("c"), i("d")]])} = {M([[i("na"), i("nb")], [i("nc"), i("nd")]])}', c)
  + note(f'When a matrix is multiplied by a real number, the real number is called a scalar. This multiplication is known as scalar multiplication.', 'Info:'),
  work([('EXAMPLE 11', [f'Given {i("D")} = {M(D11)}, calculate (a) 3{i("D")} (b) −{F(1, 2)}{i("D")}']),
        ('Solution', [f'(a) 3{i("D")} = {M([["3(−4)", "3(6)"], ["3(2)", "3(8)"]])} = {M(sc(3, D11))}', f'(b) −{F(1, 2)}{i("D")} = {M(sc(Fr(-1, 2), D11))}'])], s, 1, 17))

P12, Q12 = [[7, 9], [-3, 8], [6, 12]], [[2, -3], [1, 5], [0, 4]]
assert sc(3, add(P12, Q12, -1)) == add(sc(3, P12), sc(3, Q12), -1) == [[15, 36], [-12, 9], [18, 24]]
A13, B13 = [[-10, 6], [5, 15]], [[2, -2], [-3, 7]]
R13 = sc(Fr(1, 4), add(A13, B13, -1))
assert R13 == [[-3, 2], [2, 2]]
S(s, 'EXAMPLE 12', 'Combined operations on matrices',
  p(f'<b>EXAMPLE 12</b> Given {i("P")} = {M(P12)} and {i("Q")} = {M(Q12)}, calculate 3({i("P")} − {i("Q")}).')
  + work([('Solution', [f'3({i("P")} − {i("Q")}) = 3{M(add(P12, Q12, -1))} = {M(sc(3, add(P12, Q12, -1)))}'])], s, 1, 17)
  + note(f'Show that 3{i("P")} − 3{i("Q")} = 3({i("P")} − {i("Q")}).', 'Mind challenge:'),
  work([('EXAMPLE 13', [f'Given 4{i("R")} + {M(B13)} = {M(A13)}, calculate matrix {i("R")}.']),
        ('Solution', [f'4{i("R")} = {M(A13)} − {M(B13)} = {M(add(A13, B13, -1))}', f'{i("R")} = {F(1, 4)}{M(add(A13, B13, -1))} = {M(R13)}'])], s, 1, 17))

X14, Y14 = [[40, 18], [22, 10]], [[24, 6], [12, 4]]
T14 = add(sc(5, X14), sc(2, Y14))
assert T14 == [[248, 102], [134, 58]]
S(s, 'EXAMPLE 14', 'Problems involving scalar multiplication',
  p('The average number of vehicles in a parking area each day for 5 working days is represented by Table X. Table Y represents the average number of vehicles at the weekend. Calculate the number of vehicles parked in the area in a week.')
  + table(['Table X', 'Car', 'Motorcycle'], [['Covered', '40', '18'], ['Uncovered', '22', '10']], c, 16)
  + table(['Table Y', 'Car', 'Motorcycle'], [['Covered', '24', '6'], ['Uncovered', '12', '4']], c, 16),
  work([('Solution', ['5 working days + 2 days at the weekend', f'5{i("X")} + 2{i("Y")} = 5{M(X14)} + 2{M(Y14)}', f'= {M(sc(5, X14))} + {M(sc(2, Y14))}', f'= {M(T14)}'])], s, 1, 18))

# =====================================================================
# 2.2.3 PENDARABAN DUA MATRIKS DAN MATRIKS IDENTITI
# =====================================================================
s = '2.2.3'
c = COL[s]
Kc = [[25], [30], [20]]
assert mul(K, Kc) == [[1130], [610]]
S(s, 'CONCEPT', 'Multiplication of two matrices',
  p(f'If the sales commission for each unit of standing, ceiling and wall fan is RM25, RM30 and RM20, the total commission can be calculated in the form of matrices:')
  + p(f'{M(K)}{M(Kc)} = {M([["14(25) + 20(30) + 9(20)"], ["6(25) + 12(30) + 5(20)"]])} = {M(mul(K, Kc))}')
  + de(s, f'To multiply two matrices, {i("A")} and {i("B")}, the number of columns of matrix {i("A")} must be equal to the number of rows of matrix {i("B")}. The number of rows of matrix {i("A")} and the number of columns of matrix {i("B")} become the order of the product {i("AB")}.'),
  stack(formula(f'{i("A")}<sub>{i("m")} × {i("n")}</sub> × {i("B")}<sub>{i("n")} × {i("p")}</sub> = {i("AB")}<sub>{i("m")} × {i("p")}</sub>', c),
        p(f'If matrix {i("A")} has the order {i("m")} × {i("n")} and matrix {i("B")} has the order {i("n")} × {i("p")}, then the multiplication {i("AB")} can be performed and the order of {i("AB")} is {i("m")} × {i("p")}.'),
        note('Always check the order of the resulting matrix before multiplying.', 'Tips:')))

C15, D15 = [[2], [3]], [[-2, 5], [4, 1]]
A16, B16 = [[2, 3], [1, 5]], [[6, -7], [-2, 1]]
assert mul(A16, B16) == [[6, -11], [-4, -2]]
S(s, 'EXAMPLE 15', 'Determining whether multiplication can be performed',
  p(f'<b>EXAMPLE 15</b> Given matrix {i("C")} = {M(C15)} and matrix {i("D")} = {M(D15)}. Determine whether the multiplications {i("CD")} and {i("DC")} can be performed. If so, state the order of the product of the matrices.')
  + work([('Solution', [f'Order of matrix {i("C")} = 2 × 1, order of matrix {i("D")} = 2 × 2.', f'{i("CD")}: 2 × 1 and 2 × 2. The multiplication {i("CD")} cannot be performed because the number of columns of matrix {i("C")} is not equal to the number of rows of matrix {i("D")}.',
                            f'{i("DC")}: 2 × 2 and 2 × 1. The multiplication {i("DC")} can be performed and the order of {i("DC")} is 2 × 1.'])], s, 1, 17),
  work([('EXAMPLE 16', [f'Calculate {M(A16)}{M(B16)}.']),
        ('Solution', [f'= {M([["(2)(6) + (3)(−2)", "(2)(−7) + (3)(1)"], ["(1)(6) + (5)(−2)", "(1)(−7) + (5)(1)"]])}', f'= {M(mul(A16, B16))}']),
        ('Method', ['Element in row 1 column 1 = row 1 of the first matrix × column 1 of the second matrix, and so on.'])], s, 1, 16))

E17, F17, G17 = [[-4, 8], [-1, 7]], [[-2], [7]], [[4, 3]]
assert mul(G17, E17) == [[-19, 53]] and mul(F17, G17) == [[-8, -6], [28, 21]] and mul(G17, F17) == [[13]]
L18, K18 = [[-4, 2], [0, 1]], [[-1, -2]]
L2 = mul(L18, L18)
assert L2 == [[16, -6], [0, 1]] and mul(K18, L2) == [[-16, 4]] and mul(L2, L18) == [[-64, 26], [0, 1]]
S(s, 'EXAMPLE 17', 'Multiplying two matrices',
  p(f'<b>EXAMPLE 17</b> Given matrices {i("E")} = {M(E17)}, {i("F")} = {M(F17)} and {i("G")} = {M(G17)}. Calculate (a) {i("GE")} (b) {i("FG")} (c) {i("GF")}')
  + work([('Solution', [f'(a) {i("GE")} = {M(G17)}{M(E17)} = {M([["(4)(−4) + (3)(−1)", "(4)(8) + (3)(7)"]])} = {M(mul(G17, E17))}', f'(b) {i("FG")} = {M(F17)}{M(G17)} = {M(mul(F17, G17))}',
                            f'(c) {i("GF")} = {M(G17)}{M(F17)} = {M(mul(G17, F17))}', 'The product of matrices in (c) is a matrix of order 1 × 1.'])], s, 1, 16),
  work([('EXAMPLE 18', [f'Given matrices {i("K")} = {M(K18)} and {i("L")} = {M(L18)}. Calculate (a) {i("L")}² (b) {i("KL")}² (c) {i("L")}³']),
        ('Solution', [f'(a) {i("L")}² = {i("LL")} = {M(L18)}{M(L18)} = {M(L2)}', f'(b) {i("KL")}² = {M(K18)}{M(L2)} = {M(mul(K18, L2))}', f'(c) {i("L")}³ = {i("L")}²{i("L")} = {M(L2)}{M(L18)} = {M(mul(L2, L18))}']),
        ('Remember', [f'{i("L")}² = {i("LL")} and {i("L")}³ = {i("L")}²{i("L")} = {i("LL")}². {i("L")}² ≠ the square of each element.'])], s, 1, 15))

assert 12 * 1 - 5 == 7 and 18 * 1 - 20 == -2
sh = [[4000, 3000], [2500, 6000]]
pr = [[Fr(3, 2)], [Fr(4, 5)]]
tot = mul(sh, pr)
assert tot == [[8400], [8550]]
S(s, 'EXAMPLE 19', 'Multiplication of matrices with variables',
  p(f'<b>EXAMPLE 19</b> Given [6{i("x")} −5]{M([[2, 3], [1, 4]])} = [7 &nbsp;1 − {i("y")}], calculate the value of {i("x")} and of {i("y")}.')
  + work([('Solution', [f'[(6{i("x")})(2) + (−5)(1) &nbsp; (6{i("x")})(3) + (−5)(4)] = [7 &nbsp;1 − {i("y")}]', f'[12{i("x")} − 5 &nbsp; 18{i("x")} − 20] = [7 &nbsp;1 − {i("y")}]', f'12{i("x")} − 5 = 7, hence {i("x")} = 1',
                            f'18(1) − 20 = 1 − {i("y")}, hence {i("y")} = 3'])], s, 1, 17),
  stack(p('<b>EXAMPLE 20</b> The table shows the units of shares bought by Khairil and Mahmud. Given the price of a unit of share A and a unit of share B is RM1.50 and RM0.80. Calculate the total investment of Khairil and the total investment of Mahmud.'),
        table(['', 'Share A (units)', 'Share B (units)'], [['Khairil', '4 000', '3 000'], ['Mahmud', '2 500', '6 000']], c, 16),
        work([('Solution', [f'{M(sh)}{M([[1.5], [0.8]], dec)} = {M([["6 000 + 2 400"], ["3 750 + 4 800"]])} = {M([["8 400"], ["8 550"]])}', 'The total investments of Khairil and Mahmud are RM8 400 and RM8 550 respectively.'])], s, 1, 16)))

S(s, 'DEFINITION', 'Identity matrix',
  p(f'When 1 is multiplied by any number, {i("a")}, the product is {i("a")}. When a matrix is multiplied by matrix {i("A")}, the product is matrix {i("A")}. This matrix is the identity matrix, {i("I")}.')
  + bul(s, [f'{i("AI")} = {i("IA")} = {i("A")}', 'An identity matrix is a square matrix.', 'Its elements consist of 0 and 1 only, where the element 1 lies along the diagonal from the top left corner to the bottom right corner and the other elements are zero.'])
  + note('An identity matrix is a diagonal matrix.', 'Info:'),
  work([('EXAMPLE 21', ['Write the identity matrix based on the following orders. (a) 1 × 1 (b) 2 × 2 (c) 3 × 3 (d) 4 × 4']),
        ('Solution', [f'(a) [1] &nbsp; (b) {M(I2)} &nbsp; (c) {M([[1, 0, 0], [0, 1, 0], [0, 0, 1]])}', f'(d) {M([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]])}'])], s, 1, 17))

# =====================================================================
# 2.2.5 MATRIKS SONGSANG DAN PERSAMAAN LINEAR SERENTAK
# =====================================================================
s = '2.2.5'
c = COL[s]
A22 = [[3, 1], [5, 2]]
Xa, Xb = [[2, 1], [-5, 3]], [[2, -1], [-5, 3]]
assert mul(A22, Xa) != I2 and mul(A22, Xb) == I2 == mul(Xb, A22)
S(s, 'DEFINITION', 'Inverse matrix',
  p(f'If the multiplication of matrix {i("A")} and matrix {i("B")} produces the identity matrix, {i("I")}, then matrix {i("B")} is the inverse of matrix {i("A")} and vice versa.')
  + formula(f'{i("AA")}<sup>−1</sup> = {i("A")}<sup>−1</sup>{i("A")} = {i("I")}', c)
  + note(f'{i("A")}<sup>−1</sup> is read as the inverse matrix of {i("A")}. {i("A")}<sup>−1</sup> ≠ {F(1, i("A"))}', 'Info:'),
  work([('EXAMPLE 22', [f'Determine whether the following matrices are the inverse matrix of {M(A22)}. Explain your answer. (a) {M(Xa)} (b) {M(Xb)}']),
        ('Solution', [f'(a) {M(A22)}{M(Xa)} = {M(mul(A22, Xa))}. The product is not an identity matrix, hence it is not the inverse matrix.',
                          f'(b) {M(A22)}{M(Xb)} = {M(I2)} and {M(Xb)}{M(A22)} = {M(I2)}. Hence, {M(Xb)} is the inverse matrix of {M(A22)}.'])], s, 1, 16))

A23, B23 = [[2, 3], [4, 6]], [[4, 7], [1, 2]]
C24 = [[3, -4], [1, -2]]
assert det(A23) == 0 and det(B23) == 1 and inv(B23) == [[2, -7], [-1, 4]] and det(C24) == -2 and inv(C24) == [[1, -2], [Fr(1, 2), Fr(-3, 2)]]
S(s, 'FORMULA', 'Inverse matrix of a 2 × 2 matrix',
  formula(f'{i("A")} = {M([[i("a"), i("b")], [i("c"), i("d")]])}, &nbsp; {i("A")}<sup>−1</sup> = {F(1, f"{i("ad")} − {i("bc")}")}{M([[i("d"), f"−{i("b")}"], [f"−{i("c")}", i("a")]])}', c)
  + p(f'where {i("ad")} − {i("bc")} ≠ 0. The positions of {i("a")} and {i("d")} are interchanged whereas {i("b")} and {i("c")} are multiplied by −1.')
  + p(f'The determinant of matrix {i("A")}, |{i("A")}| is {i("ad")} − {i("bc")}. The inverse matrix does not exist when {i("ad")} − {i("bc")} = 0.')
  ,
  work([('EXAMPLE 23', [f'Determine whether the inverse matrix exists. If it exists, calculate the inverse matrix. (a) {i("A")} = {M(A23)} (b) {i("B")} = {M(B23)}']),
          ('Solution', ['(a) ' + i('ad') + ' − ' + i('bc') + ' = 2(6) − 3(4) = 0. Hence, ' + i('A') + '<sup>−1</sup> does not exist.', f'(b) {i("ad")} − {i("bc")} = 4(2) − 7(1) = 1 ≠ 0. Hence, {i("B")}<sup>−1</sup> exists.',
                            f'{i("B")}<sup>−1</sup> = {F(1, 1)}{M([[2, -7], [-1, 4]])} = {M(inv(B23))}'])], s, 1, 17))

S(s, 'EXAMPLE 24', 'Calculating the inverse matrix',
  p(f'Given matrix {i("C")} = {M(C24)}, calculate the inverse matrix of {i("C")}.') + note('Interchange the positions of the elements in the main diagonal and multiply the elements of the other diagonal by −1.', 'Tips:'),
  work([('Solution', [f'{i("C")}<sup>−1</sup> = {F(1, "3(−2) − (−4)(1)")}{M([[-2, 4], [-1, 3]])}', f'= −{F(1, 2)}{M([[-2, 4], [-1, 3]])}', f'= {M(inv(C24))}']),
        ('Check the answer', [f'{i("CC")}<sup>−1</sup> = {i("I")}'])], s, 1, 16))

D25 = [[4, 2], [5, 3]]
assert inv(D25) == [[Fr(3, 2), -1], [Fr(-5, 2), 2]]
A26 = [[2, 3], [1, 4]]
assert inv(A26) == [[Fr(4, 5), Fr(-3, 5)], [Fr(-1, 5), Fr(2, 5)]]
S(s, 'EXAMPLE 25', 'Determining unknown elements',
  p(f'<b>EXAMPLE 25</b> Given matrix {i("D")} = {M([[4, 2], [i("m"), 3]])} and {i("D")}<sup>−1</sup> = {M([[1.5, -1], [-2.5, 2]], dec)}. Calculate the value of {i("m")}.')
  + work([('Solution', [f'{i("D")}<sup>−1</sup> = {F(1, f"4(3) − 2{i("m")}")}{M([[3, -2], [f"−{i("m")}", 4]])}', 'Corresponding element in row 1 column 1:', f'{F(3, f"12 − 2{i("m")}")} = 1.5', f'12 − 2{i("m")} = 2, hence {i("m")} = 5'])], s, 1, 17),
  work([('EXAMPLE 26', [f'Given {M(A26)}{i("A")} = {M(I2)} and matrix {i("A")} is of order 2 × 2. Calculate matrix {i("A")}.']),
        ('Solution', [f'The product is an identity matrix, hence {i("A")} is the inverse matrix of {M(A26)}.', f'{i("A")} = {F(1, "(2)(4) − (3)(1)")}{M([[4, -3], [-1, 2]])} = {F(1, 5)}{M([[4, -3], [-1, 2]])}', f'= {M(inv(A26))}'])], s, 1, 17))

A28 = [[1, -3], [2, -5]]
sol = mul(inv(A28), [[1], [4]])
assert det(A28) == 1 and sol == [[7], [2]]
S(s, 'CONCEPT', 'Matrix method to solve simultaneous linear equations',
  steps(s, [f'Write the simultaneous linear equations {i("ax")} + {i("by")} = {i("p")} and {i("cx")} + {i("dy")} = {i("q")} in the matrix form {i("AX")} = {i("B")}: {M([[i("a"), i("b")], [i("c"), i("d")]])}{M([[i("x")], [i("y")]])} = {M([[i("p")], [i("q")]])}',
            f'Multiply both sides by {i("A")}<sup>−1</sup>: {i("X")} = {i("A")}<sup>−1</sup>{i("B")}', f'{M([[i("x")], [i("y")]])} = {F(1, f"{i("ad")} − {i("bc")}")}{M([[i("d"), f"−{i("b")}"], [f"−{i("c")}", i("a")]])}{M([[i("p")], [i("q")]])}'])
  ,
  work([('EXAMPLE 27', [f'Write the simultaneous linear equations 2{i("x")} + 5{i("y")} = 7 and 3{i("x")} − {i("y")} = 2 in the form of matrices.', f'Solution: {M([[2, 5], [3, -1]])}{M([[i("x")], [i("y")]])} = {M([[7], [2]])}']), ('EXAMPLE 28', [f'Solve the simultaneous linear equations below using the matrix method.', f'{i("x")} − 3{i("y")} = 1', f'2{i("x")} − 5{i("y")} = 4']),
        ('Solution', [f'{M(A28)}{M([[i("x")], [i("y")]])} = {M([[1], [4]])}', f'{M([[i("x")], [i("y")]])} = {F(1, "(1)(−5) − (−3)(2)")}{M([[-5, 3], [-2, 1]])}{M([[1], [4]])}', f'= {M([["−5 + 12"], ["−2 + 4"]])} = {M(sol)}', f'Hence, {i("x")} = 7 and {i("y")} = 2.'])], s, 1, 16))

A29 = [[3, 1], [4, 3]]
s29 = mul(inv(A29), [[40], [80]])
assert s29 == [[8], [16]]
S(s, 'EXAMPLE 29', 'Solving problems involving matrices',
  p('Puan Mei bought 3 child tickets and an adult ticket for RM40. Encik Rizal bought 4 child tickets and 3 adult tickets for RM80. What is the price of a child ticket and an adult ticket?'),
  ps4([f'{i("x")} = price of a child ticket', f'{i("y")} = price of an adult ticket', 'The price of 3 child tickets and 1 adult ticket is RM40; 4 child tickets and 3 adult tickets is RM80.'],
      ['(a) Form two linear equations.', '(b) Express the equations in the form of matrices and solve them.'],
      [f'3{i("x")} + {i("y")} = 40, 4{i("x")} + 3{i("y")} = 80', f'{M(A29)}{M([[i("x")], [i("y")]])} = {M([[40], [80]])}', f'{M([[i("x")], [i("y")]])} = {F(1, "(3)(3) − (1)(4)")}{M([[3, -1], [-4, 3]])}{M([[40], [80]])} = {F(1, 5)}{M([[40], [80]])} = {M(s29)}'],
      ['The price of a child ticket is RM8 and an adult ticket is RM16.'], s, 15))

A30 = [[12, 8], [6, 9]]
s30 = mul(inv(A30), [[600], [480]])
assert det(A30) == 60 and s30 == [[26], [36]]
S(s, 'EXAMPLE 30', 'Matrix problem in production',
  p('Era Baru Communication Company produces two models of cameras, K and L. Each camera has to go through the Assembly Section and the Packaging Section. The Assembly Section operates for 10 hours a day and the Packaging Section for 8 hours a day. Calculate the number of K cameras and L cameras that can be produced in a day.')
  + table(['', 'Camera K', 'Camera L'], [['Assembly', '12 minutes', '8 minutes'], ['Packaging', '6 minutes', '9 minutes']], c, 16),
  ps4(['Total assembly time 10 hours = 600 minutes; packaging 8 hours = 480 minutes.', f'{i("x")} = number of K cameras, {i("y")} = number of L cameras'],
      ['(a) Form two linear equations.', '(b) Express them in the form of matrices and solve them.'],
      [f'12{i("x")} + 8{i("y")} = 600, 6{i("x")} + 9{i("y")} = 480', f'{M([[i("x")], [i("y")]])} = {F(1, "(12)(9) − (8)(6)")}{M([[9, -8], [-6, 12]])}{M([[600], [480]])}', f'= {F(1, 60)}{M([["1 560"], ["2 160"]])} = {M(s30)}'],
      ['The number of K cameras produced is 26 units and L cameras is 36 units.'], s, 15))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'matriks', 'slides_en.js')
HEAD = '/* Chapter 2 Form 5 notes (English DLP), following the Form 5 Mathematics DLP textbook. Generated by script; do not edit by hand. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
