"""Bab 9 T4 Kebarangkalian Peristiwa Bergabung: nota ikut buku teks (ayat buku, nombor dan nama ditukar).
Nombor CONTOH 1–13 ikut buku. Subtopik folder peristiwa dikekalkan (9.1–9.4)."""
import os, sys
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "9.1", "name": "Combined Events", "col": "#38BDF8"}, {"no": "9.2", "name": "Dependent and Independent", "col": "#FB923C"},
        {"no": "9.3", "name": "Mutually Exclusive Events", "col": "#A78BFA"}, {"no": "9.4", "name": "Applications of Combined Events", "col": "#34D399"}]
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


def Ff(q):
    q = Fr(q)
    return str(q.numerator) if q.denominator == 1 else F(q.numerator, q.denominator)


def P(s):
    return f'{i("P")}({s})'


U, N_ = '∪', '∩'


def SVh(inner, aria, h, y0=0):
    return f'<svg class="sl-svg" viewBox="0 {y0} 500 {h:.0f}" role="img" aria-label="{aria}">{inner}</svg>'


def sf(x, y, q, col=AM, fs=15):
    """pecahan bertindan dalam SVG."""
    q = Fr(q)
    if q.denominator == 1:
        return GF.T(x, y, str(q.numerator), col, fs)
    w = max(len(str(q.numerator)), len(str(q.denominator))) * fs * 0.62 + 6
    return GF.T(x, y - fs * 0.62, str(q.numerator), col, fs) + GF.L((x - w / 2, y), (x + w / 2, y), col, 1.6) + GF.T(x, y + fs * 0.68, str(q.denominator), col, fs)


def tree(first, second, h1='First', h2='Second', y0=60, H=400, fs=15, outc=True, hl=()):
    """first: [(label, prob)], second: {label: [(label, prob)]}. Pulang svg dalam."""
    o = GF.T(70, 24, h1, MU, 14) + GF.T(250, 24, h2, MU, 14) + (GF.T(420, 24, 'Outcome', MU, 14) if outc else '')
    leaves = sum(len(second[a]) for a, _ in first)
    step = (H - y0) / leaves
    k = 0
    for a, pa in first:
        ys = [y0 + (k + j + 0.5) * step for j in range(len(second[a]))]
        ya = sum(ys) / len(ys)
        x0, y_0 = 20, (y0 + H) / 2
        o += GF.L((x0, y_0), (128, ya), MU3, 2.2) + sf(70, (y_0 + ya) / 2 - (14 if ya < y_0 else -14) - (4 if ya < y_0 else -10), pa, AM, fs)
        o += f'<circle cx="146" cy="{ya:.1f}" r="16" fill="#0E1626" stroke="{TR}" stroke-width="2.5"/>' + GF.T(146, ya, a, TX, 15)
        for (b, pb), yb in zip(second[a], ys):
            on = (a, b) in hl
            o += GF.L((164, ya), (300, yb), GR if on else MU3, 2.2) + sf(262, ya + 0.72 * (yb - ya) - 13, pb, AM, fs - 1)
            o += f'<circle cx="318" cy="{yb:.1f}" r="16" fill="#0E1626" stroke="{GR if on else TR}" stroke-width="2.5"/>' + GF.T(318, yb, b, TX, 15)
            if outc:
                o += GF.T(420, yb, f'({a}, {b})', GR if on else TX, 15)
        k += len(second[a])
    return o


def vennbox(circles, elems, x0=20, y0=20, w=460, h=300, lab='ξ'):
    """circles: [(nama, cx, cy, r, warna)], elems: [(teks, x, y)]."""
    o = f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="10" fill="none" stroke="{MU3}" stroke-width="2"/>' + GF.T(x0 + 18, y0 + 20, lab, TX, 17)
    for nm_, cx, cy, r, col, lx, ly in circles:
        o += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{col}" fill-opacity="0.12" stroke="{col}" stroke-width="2.5"/>' + GF.T(lx, ly, nm_, col, 18)
    for t, x, y in elems:
        o += GF.T(x, y, t, TX, 16)
    return o


# =====================================================================
# 9.1 PERISTIWA BERGABUNG
# =====================================================================
s = '9.1'
c = COL[s]
S(s, 'DEFINITION', 'Combined events',
  p('In our daily lives we need to make many decisions based on uncertainty. Probability is used to evaluate the uncertainty involved in the decision-making process.')
  + de(s, 'A combined event is a combination of two or more events in one outcome.')
  + p('For example, the possible outcomes for two pupils playing "Scissors-Paper-Stone" are (Scissors, Stone), (Scissors, Paper), (Scissors, Scissors), (Stone, Scissors), (Stone, Paper), (Stone, Stone), (Paper, Scissors), (Paper, Stone) and (Paper, Paper).')
  + p('A combined event can result from one or more experiments.'),
  stack(formula(f'{i("n")}({i("S")}) = {i("n")}({i("A")}) × {i("n")}({i("B")})', c),
        p(f'{i("n")}({i("S")}) is the total number of possible outcomes, {i("n")}({i("A")}) and {i("n")}({i("B")}) represent the number of outcomes of event {i("A")} and event {i("B")} respectively.'),
        note('A sample space is a set that contains all the possible outcomes of an experiment. The outcomes of a combined event can be represented by ordered pairs.', 'Reminder:')))

K1 = 'SUKA'
ss = [f'({a}, {b})' for x, a in enumerate(K1) for y, b in enumerate(K1) if x != y]
assert len(ss) == 12
S(s, 'EXAMPLE 1', 'Sample space of combined events',
  p('Write the sample space for the combined events below.')
  + p('(a) Four cards labelled with the letters "S, U, K, A" are put in a box. Two cards are taken out of the box randomly one by one without replacement.')
  + p('(b) A coin is tossed and a four-sided dice labelled "1, 2, 3, 4" is rolled (A and G represent the number side and the picture side respectively).'),
  work([('Solution', ['(a) {' + ', '.join(ss[:6]) + ',', ', '.join(ss[6:]) + '}', f'{i("n")}({i("S")}) = 4 × 3 = 12',
                          '(b) {(A, 1), (A, 2), (A, 3), (A, 4), (G, 1), (G, 2), (G, 3), (G, 4)}', f'{i("n")}({i("S")}) = 2 × 4 = 8'])], s, 1, 18))

# =====================================================================
# 9.2 BERSANDAR DAN TAK BERSANDAR
# =====================================================================
s = '9.2'
c = COL[s]
S(s, 'DEFINITION', 'Dependent events and independent events',
  p('Combined events can be categorised into dependent events and independent events.')
  + de(s, f'Two events {i("A")} and {i("B")} are independent events if event {i("A")} does not affect the occurrence of event {i("B")} and vice versa. Events {i("A")} and {i("B")} are dependent events if event {i("A")} affects the occurrence of event {i("B")}.')
  + p('Box P contains five cards labelled with the letters "M, E, J, A, R". Two cards are chosen randomly one by one.'),
  table(['Case', 'Selection', 'Conclusion'],
        [['I', 'Without replacement. The decrease in the cards with consonants for the first card affects the probability of choosing a card with a consonant for the second card.', 'Dependent events'],
         ['II', 'With replacement. The probability of choosing the second card with a consonant is the same as the probability of choosing the first card with a consonant.', 'Independent events']], c, 16, False))

Q2 = ['(a) Getting a picture twice when a fair coin is tossed twice.', '(b) Getting a picture in the toss of a fair coin and the number 5 in the roll of a fair dice.',
      '(c) Getting two pencils of the same colour when two pencils are taken out one by one from a container that contains four black pencils and three blue pencils without replacement.',
      '(d) Getting two cards with the same letter when two cards are chosen randomly from the cards labelled with the letters "D, U, I, T" one by one with replacement.']
A2 = ['(a) Independent events because the probability of getting a picture in the first coin toss does not affect the probability of getting a picture in the second coin toss.',
      '(b) Independent events because the probability of getting a picture in the toss of a fair coin does not affect the probability of getting the number 5 in the roll of a fair dice.',
      '(c) Dependent events because the probability of getting the first black pencil will affect the probability of getting the second black pencil.',
      '(d) Independent events because the probability of the first card chosen does not affect the probability of the second card chosen.']
for k, (kk, tt) in enumerate([('EXAMPLE 2', 'Identifying dependent and independent events'), ('EXAMPLE 2 (continued)', 'Identifying dependent and independent events')]):
    S(s, kk, tt,
      p('Identify whether the combined events below are dependent events or independent events and give your justification.') + bul(s, Q2[2 * k:2 * k + 2]),
      work([('Solution', A2[2 * k:2 * k + 2])], s, 1, 18))

pK, pG = Fr(1, 6), Fr(2, 5)
assert pK * pG == Fr(2, 30) == Fr(1, 15)
S(s, 'EXAMPLE 3', 'Multiplication Rule of Probability',
  p('The probability of the intersection of two independent events A and B is equal to the product of the probability of A and the probability of B.')
  + formula(f'{P(f"{i("A")} and {i("B")}")} = {P(f"{i("A")} {N_} {i("B")}")} = {P(i("A"))} × {P(i("B"))}', c)
  + p('<b>EXAMPLE 3</b> Box F contains six cards labelled with the letters "K, E, R, U, S, I" and box G contains five cards labelled with the numbers "3, 6, 7, 9, 10". A card is chosen randomly from box F and box G respectively. Verify the conjecture of the probability formula for getting the letter K and an even number by listing all the possible outcomes.'),
  work([('(a) Multiplication rule', [f'P(getting the letter K) = {F(1, 6)}', f'P(getting an even number) = {F(2, 5)}', f'P(getting the letter K and an even number) = {F(1, 6)} × {F(2, 5)} = {F(2, 30)} = {F(1, 15)}']),
        ('(b) Listing all the possible outcomes', ['Possible outcomes = {(K, 6), (K, 10)}', f'{i("n")}({i("S")}) = 6 × 5 = 30', f'P(getting the letter K and an even number) = {F(2, 30)} = {F(1, 15)}']),
        ('', ['Thus it is proven that both methods produce the same answer.'])], s, 1, 17))

assert Fr(3, 4) * Fr(1, 3) == Fr(3, 12) == Fr(1, 4)
S(s, 'EXAMPLE 4', 'Probability of independent events',
  p('Box A and box B contain cards labelled with the numbers "1, 3, 5, 7" and cards labelled with the letters "P, Q, R" respectively. A card is chosen randomly from box A and box B respectively.')
  + p('Calculate the probability of getting a factor of 15 and the letter R.'),
  work([('Solution', [f'Factors of 15 = 1, 3, 5', f'P(factor of 15) = {F(3, 4)}', f'P(letter "R") = {F(1, 3)}', f'P(factor of 15 and letter "R") = {F(3, 4)} × {F(1, 3)} = {F(1, 4)}']),
        ('Alternative method', ['Factor of 15 and letter "R" = {(1, R), (3, R), (5, R)}', f'{i("n")}({i("S")}) = 4 × 3 = 12', f'P(factor of 15 and letter "R") = {F(3, 12)} = {F(1, 4)}'])], s, 1, 18))

H, M = 'H', 'M'
t5 = {H: [(H, Fr(5, 7)), (M, Fr(2, 7))], M: [(H, Fr(6, 7)), (M, Fr(1, 7))]}
p_i = Fr(6, 8) * Fr(2, 7) + Fr(2, 8) * Fr(1, 7)
p_ii = Fr(6, 8) * Fr(5, 7)
assert p_i == Fr(1, 4) and p_ii == Fr(15, 28)
S(s, 'EXAMPLE 5', 'Tree diagrams for dependent events',
  p('A bag contains six green marbles and two red marbles. Two marbles are chosen randomly from the bag one by one without replacement. The colours of the marbles are recorded.')
  + p('(a) Represent the situation above with a tree diagram. (b) Calculate the probability of (i) getting a red second marble, (ii) getting two green marbles.')
  + note('A tree diagram displays all the possible outcomes of an event. Each branch represents one possible outcome.', 'Reminder:'),
  stack(SVh(tree([(H, Fr(6, 8)), (M, Fr(2, 8))], t5, 'First marble', 'Second marble', H=290), 'Tree diagram of marbles (H = green, M = red)', 300, 0),
        work([('Solution', [f'(b)(i) P(second marble is red) = P(H, M) + P(M, M) = ({F(6, 8)} × {F(2, 7)}) + ({F(2, 8)} × {F(1, 7)}) = {F(14, 56)} = {F(1, 4)}',
                                f'(ii) P(both marbles are green) = {F(6, 8)} × {F(5, 7)} = {F(15, 28)}'])], s, 1, 15)))

# =====================================================================
# 9.3 PERISTIWA SALING EKSKLUSIF
# =====================================================================
s = '9.3'
c = COL[s]
v = vennbox([('T', 150, 170, 105, TR, 70, 80), ('U', 300, 170, 80, PA, 320, 80), ('V', 400, 210, 60, PU, 455, 140)],
            [('2', 105, 130), ('6', 95, 200), ('8', 150, 240), ('4', 230, 170), ('1', 340, 220), ('9', 355, 175), ('3', 420, 230), ('5', 60, 290), ('7', 250, 290)])
v = vennbox([('T', 140, 170, 100, TR, 60, 80), ('U', 270, 170, 80, PA, 270, 75), ('V', 360, 190, 70, PU, 440, 120)],
            [('2', 95, 130), ('6', 85, 200), ('8', 140, 240), ('4', 215, 170), ('1', 315, 200), ('9', 320, 150), ('3', 395, 230), ('5', 60, 300), ('7', 450, 300)])
S(s, 'DEFINITION', 'Mutually exclusive events',
  p('Ping pong balls labelled from 1 to 9 are put into an empty basket. A pupil chooses a ping pong ball randomly. Let T be the event of getting an even number, U be the event of getting a perfect square and V be the event of getting a factor of 9.')
  + bul(s, ['Events T and V cannot occur at the same time. Thus, events T and V are said to be mutually exclusive events.', 'Events T and U are not mutually exclusive events because 4 is a common outcome of T and U.'])
  + de(s, f'The combined events {i("A")} and {i("B")} are known as mutually exclusive events if there is no intersection between event {i("A")} and event {i("B")}, {i("A")} {N_} {i("B")} = ∅.'),
  SVh(v, 'Venn diagram of events T, U and V', 310, 15))

S(s, 'EXAMPLE 6', 'Identifying mutually exclusive events',
  p('A worker in a factory is chosen randomly. Given')
  + bul(s, ['A = The worker earns less than RM2 000.', 'B = The worker needs to pay income tax.', 'C = The worker goes to work by riding a motorcycle.'])
  + p('Determine whether the following pairs of events are mutually exclusive events or not mutually exclusive events. (a) A and B (b) A and C (c) B and C')
  + note('Workers with low salaries do not need to pay income tax.', 'Info:'),
  work([('Solution', ['(a) Events A and B cannot occur together, so A and B are mutually exclusive events.', '(b) Events A and C can occur together, so A and C are not mutually exclusive events.',
                          '(c) Events B and C can occur together, so B and C are not mutually exclusive events.'])], s, 1, 18))

m1 = vennbox([('A', 90, 110, 55, TR, 90, 110), ('B', 220, 110, 55, PA, 220, 110)], [], 20, 30, 260, 160, '') + GF.T(150, 220, 'mutually exclusive', TX, 15)
m2 = vennbox([('A', 330, 110, 60, TR, 310, 110), ('B', 410, 110, 60, PA, 430, 110)], [], 290, 30, 190, 160, '')
m2 = f'<g transform="translate(0,0)">{vennbox([("A", 340, 110, 55, TR, 320, 110), ("B", 415, 110, 55, PA, 435, 110)], [], 290, 30, 190, 160, "")}</g>' + GF.T(385, 220, 'not mutually exclusive', TX, 15)
m1 = vennbox([('A', 80, 110, 50, TR, 80, 110), ('B', 200, 110, 50, PA, 200, 110)], [], 20, 30, 240, 160, '') + GF.T(140, 220, 'mutually exclusive', TX, 15)
S(s, 'FORMULA', 'Addition Rule of Probability',
  p(f'{P(f"{i("A")} and {i("B")}")}, {P(f"{i("A")} and {i("C")}")} and {P(f"{i("B")} and {i("C")}")} are identified first so that we can determine whether the combined events are mutually exclusive or not mutually exclusive.')
  + formula(f'{P(f"{i("A")} {U} {i("B")}")} = {P(i("A"))} + {P(i("B"))}', c)
  + p(f'for mutually exclusive events, because {P(f"{i("A")} {N_} {i("B")}")} = 0.')
  + formula(f'{P(f"{i("A")} {U} {i("B")}")} = {P(i("A"))} + {P(i("B"))} − {P(f"{i("A")} {N_} {i("B")}")}', c)
  + p(f'for events that are not mutually exclusive, because {P(f"{i("A")} {N_} {i("B")}")} ≠ 0.'),
  stack(SVh(m1 + m2, 'Mutually exclusive and not mutually exclusive events', 240, 20),
        note(f'{P(f"{i("A")} and {i("B")}")} = {P(f"{i("A")} {N_} {i("B")}")}; {P(f"{i("A")} or {i("B")}")} = {P(f"{i("A")} {U} {i("B")}")}', 'Reminder:')))

A7, B7, C7 = {2, 4, 6, 8, 10}, {7}, {2, 3, 5, 7}
assert Fr(len(A7 | B7), 10) == Fr(5, 10) + Fr(1, 10) and Fr(len(A7 | C7), 10) == Fr(5, 10) + Fr(4, 10) - Fr(1, 10)
v7 = vennbox([('A', 150, 170, 105, TR, 70, 70), ('C', 300, 170, 95, PA, 330, 70), ('B', 330, 210, 34, PU, 365, 182)],
             [('4', 100, 120), ('6', 90, 200), ('8', 150, 240), ('10', 130, 160), ('2', 225, 170), ('3', 300, 120), ('5', 270, 230), ('7', 330, 215), ('1', 440, 300), ('9', 60, 300)])
S(s, 'EXAMPLE 7', 'Verifying the addition rule of probability',
  p('The Venn diagram on the side shows the relationship between the universal set, ξ, A, B and C. A number is chosen randomly from the universal set, ξ. Verify the addition rule of probability for each of the following combined events: (a) Getting an even number or a multiple of 7. (b) Getting an even number or a prime number.')
  + work([('(a)', [f'{P(f"A {U} B")} = {F(f"{i("n")}(A {U} B)", f"{i("n")}({i("S")})")} = {F(6, 10)}', f'{P("A")} + {P("B")} = {F(5, 10)} + {F(1, 10)} = {F(6, 10)}', f'Thus, it is proven that {P(f"A {U} B")} = {P("A")} + {P("B")}.']),
          ('(b)', [f'{P(f"A {U} C")} = {F(f"{i("n")}(A {U} C)", f"{i("n")}({i("S")})")} = {F(8, 10)}', f'{P("A")} + {P("C")} − {P(f"A {N_} C")} = {F(5, 10)} + {F(4, 10)} − {F(1, 10)} = {F(8, 10)}',
                   f'Thus, it is proven that {P(f"A {U} C")} = {P("A")} + {P("C")} − {P(f"A {N_} C")}.'])], s, 2, 15),
  SVh(v7, 'Venn diagram of A, B, C', 340))

K8 = list(range(5, 13))
A8, B8, C8 = {10, 11, 12}, {5, 7, 11}, {6, 8, 10, 12}
assert len(A8 | B8) == 5 and len(A8 | C8) == 5 and len(B8 | C8) == 7 and not (B8 & C8)


def st(x):
    return '{' + ', '.join(map(str, sorted(x))) + '}' if x else '{ }'


S(s, 'EXAMPLE 8', 'Verifying the rule by listing the outcomes',
  p('Eight cards labelled with the numbers "5, 6, 7, 8, 9, 10, 11, 12" are put into a box. A card is chosen randomly from the box. A is the event of getting a number greater than 9. B is the event of getting a prime number. C is the event of getting an even number.')
  + p('Verify the addition rule of probability for each of the following combined events by listing all the possible outcomes. (a) P(A or B) (b) P(A or C) (c) P(B or C)'),
  work([('(a)', [f'A = {st(A8)}, B = {st(B8)}, A {N_} B = {st(A8 & B8)}', f'A {U} B = {st(A8 | B8)}, {P(f"A {U} B")} = {F(5, 8)}', f'{P("A")} + {P("B")} − {P(f"A {N_} B")} = {F(3, 8)} + {F(3, 8)} − {F(1, 8)} = {F(5, 8)}']),
        ('(b)', [f'C = {st(C8)}, A {N_} C = {st(A8 & C8)}', f'A {U} C = {st(A8 | C8)}, {P(f"A {U} C")} = {F(5, 8)}', f'{P("A")} + {P("C")} − {P(f"A {N_} C")} = {F(3, 8)} + {F(4, 8)} − {F(2, 8)} = {F(5, 8)}']),
        ('(c)', [f'B {N_} C = {{ }}, B {U} C = {st(B8 | C8)}', f'{P(f"B {U} C")} = {F(7, 8)}', f'{P("B")} + {P("C")} = {F(3, 8)} + {F(4, 8)} = {F(7, 8)}', 'Thus, it is proven for (a), (b) and (c).'])], s, 1, 15))

assert Fr(3, 5) + Fr(1, 5) == Fr(4, 5)
pa, pm = Fr(4, 7), Fr(2, 3)
both, oa, om = pa * pm, pa - pa * pm, pm - pa * pm
assert both == Fr(8, 21) and oa == Fr(4, 21) and om == Fr(6, 21) and pa + pm - both == Fr(6, 7) == oa + om + both
v10 = vennbox([('A', 180, 160, 95, TR, 120, 80), ('M', 300, 160, 95, PA, 360, 80)], []) + sf(140, 165, oa, TX, 16) + sf(240, 165, both, TX, 16) + sf(345, 165, om, TX, 16) + sf(430, 285, 1 - pa - pm + both, TX, 16)
S(s, 'EXAMPLE 9', 'Probability of mutually exclusive events',
  p('Five cards labelled with the letters "B, U, L, A, N" are put into a box. A card is chosen randomly. Calculate the probability that the card is labelled with a consonant or "U".')
  + note(f'For two mutually exclusive events, {P(f"{i('A')} {U} {i('B')}")} = {P(i('A'))} + {P(i('B'))}', 'Tips:'),
  work([('Solution', ['Cards labelled with a consonant = {B, L, N}', 'Card labelled with the letter "U" = {U}', 'Both events cannot occur together.', f'P(card labelled with a consonant or "U") = {F(3, 5)} + {F(1, 5)} = {F(4, 5)}'])], s, 1, 19))

S(s, 'EXAMPLE 10', 'Probability of events that are not mutually exclusive',
  p(f'At a party, the probabilities that Aina (A) and Mei Ling (M) eat rojak are {F(4, 7)} and {F(2, 3)} respectively. (a) Represent the probabilities with a Venn diagram. (b) Calculate the probability that Aina or Mei Ling eats rojak at the party.')
  + work([('(a)', [f'P(both Aina and Mei Ling eat rojak) = {F(4, 7)} × {F(2, 3)} = {F(8, 21)}', f'P(only Aina eats rojak) = {F(4, 7)} − {F(8, 21)} = {F(4, 21)}', f'P(only Mei Ling eats rojak) = {F(2, 3)} − {F(8, 21)} = {F(6, 21)}'])], s, 1, 16),
  stack(SVh(v10, 'Venn diagram of Aina and Mei Ling', 300, 30),
        work([('(b)', [f'{P("A")} + {P("M")} − {P(f"A {N_} M")} = {F(4, 7)} + {F(2, 3)} − {F(8, 21)} = {F(6, 7)}', f'Alternative method: {F(4, 21)} + {F(8, 21)} + {F(6, 21)} = {F(18, 21)} = {F(6, 7)}'])], s, 1, 16)))

pd = Fr(2, 11)
t11 = {'M': [('M', pd), ("M'", 1 - pd)], "M'": [('M', pd), ("M'", 1 - pd)]}
ans11 = pd * pd + pd * (1 - pd) + (1 - pd) * pd
assert ans11 == Fr(40, 121) == 1 - (1 - pd) ** 2
S(s, 'EXAMPLE 11', 'Tree diagrams and "at least"',
  p(f'The probability that a smartphone produced by Kilang Maju has a display problem is {F(2, 11)}. Two smartphones are chosen randomly. Sketch a tree diagram to show all the possible outcomes. Hence, calculate the probability that at least one of the smartphones chosen has a display problem.')
  + p("M = Display problem, M' = No display problem")
  + work([('Solution', ["P(at least one smartphone has a display problem) = P(M, M) + P(M, M') + P(M', M)",
                            f'= ({F(2, 11)} × {F(2, 11)}) + ({F(2, 11)} × {F(9, 11)}) + ({F(9, 11)} × {F(2, 11)}) = {F(40, 121)}'])], s, 1, 17),
  SVh(tree([('M', pd), ("M'", 1 - pd)], t11, 'Smartphone 1', 'Smartphone 2', hl={('M', 'M'), ('M', "M'"), ("M'", 'M')}), 'Tree diagram of smartphones', 420, 0))

# =====================================================================
# 9.4 APLIKASI
# =====================================================================
s = '9.4'
c = COL[s]
p6 = Fr(1, 6)
ans12 = p6 * p6 + p6 * (1 - p6) + (1 - p6) * p6
assert ans12 == Fr(11, 36) and ans12 * 720 == 220 and (1 - (1 - p6) ** 2) * 720 == 220
t12 = {'E': [('E', p6), ("E'", 1 - p6)], "E'": [('E', p6), ("E'", 1 - p6)]}
S(s, 'EXAMPLE 12', 'Solving problems on the probability of combined events',
  p('A fair dice is rolled twice in a row. If this experiment is carried out 720 times, how many times will at least one number 6 be obtained?')
  + p("E = getting the number 6, E' = not the number 6")
  + work([('Understanding the problem', ['Independent combined events.', f'P(number 6) = {F(1, 6)}', "At least one number 6 = (E, E), (E, E') or (E', E)"]),
          ('Planning a strategy', ['Draw a tree diagram.', "Calculate P[(E, E) ∪ (E, E') ∪ (E', E)] × 720 times"]),
          ], s, 2, 15),
  stack(SVh(tree([('E', p6), ("E'", 1 - p6)], t12, 'First roll', 'Second roll', H=250, hl={('E', 'E'), ('E', "E'"), ("E'", 'E')}), 'Tree diagram of the dice rolls', 260, 0),
        work([('Implementing the strategy', [f"P[(E, E) ∪ (E, E') ∪ (E', E)] = ({F(1, 6)} × {F(1, 6)}) + ({F(1, 6)} × {F(5, 6)}) + ({F(5, 6)} × {F(1, 6)}) = {F(11, 36)}", f'{F(11, 36)} × 720 = 220 times',
                                     f'Check the answer: [1 − ({F(5, 6)} × {F(5, 6)})] × 720 = 220']),
          ('Making a conclusion', ['At least one number 6 is obtained 220 times.'])], s, 1, 14)))

R, Kn, B = 'M', 'K', 'B'
t13 = {R: [(R, Fr(5, 11)), (Kn, Fr(4, 11)), (B, Fr(2, 11))], Kn: [(R, Fr(6, 11)), (Kn, Fr(3, 11)), (B, Fr(2, 11))], B: [(R, Fr(6, 12)), (Kn, Fr(4, 12)), (B, Fr(2, 12))]}
first13 = [(R, Fr(6, 12)), (Kn, Fr(4, 12)), (B, Fr(2, 12))]
pr = dict(first13)
diff = sum(pr[a] * q for a, _ in first13 for b, q in t13[a] if a != b)
same = sum(pr[a] * q for a, _ in first13 for b, q in t13[a] if a == b)
assert diff + same == 1
assert diff == Fr(6, 12) * Fr(4, 11) + Fr(6, 12) * Fr(2, 11) + Fr(4, 12) * Fr(6, 11) + Fr(4, 12) * Fr(2, 11) + Fr(2, 12) * Fr(6, 12) + Fr(2, 12) * Fr(4, 12)
DN, DD = diff.numerator, diff.denominator
hl13 = {(a, b) for a in 'MKB' for b in 'MKB' if a != b}
S(s, 'EXAMPLE 13', 'Dependent combined events',
  p('A box contains six red marbles, four yellow marbles and two blue marbles. Two marbles are chosen randomly from the box one by one. If the first marble is blue, the blue marble is returned to the box before the second marble is chosen. If the first marble is not blue, the marble is not returned to the box and the second marble is chosen.')
  + p('Calculate the probability of getting two marbles of different colours.')
  + work([('Understanding the problem', ['Dependent combined events.', 'Total marbles = 12 (M = red, K = yellow, B = blue)', 'Both marbles of different colours = {(M, K), (M, B), (K, M), (K, B), (B, M), (B, K)}']),
          ('Planning a strategy', ['Draw a tree diagram.', 'Calculate P[(M, K) ∪ (M, B) ∪ (K, M) ∪ (K, B) ∪ (B, M) ∪ (B, K)]'])], s, 2, 15),
  SVh(tree(first13, t13, 'First marble', 'Second marble', hl=hl13, fs=13, H=470, y0=50), 'Tree diagram of marbles of three colours', 480, 0))

S(s, 'EXAMPLE 13 (continued)', 'Implementing the strategy and conclusion',
  work([('Implementing the strategy', ['P(marbles of different colours) = P(M, K) + P(M, B) + P(K, M) + P(K, B) + P(B, M) + P(B, K)',
                                   f'= ({F(6, 12)} × {F(4, 11)}) + ({F(6, 12)} × {F(2, 11)}) + ({F(4, 12)} × {F(6, 11)}) + ({F(4, 12)} × {F(2, 11)}) + ({F(2, 12)} × {F(6, 12)}) + ({F(2, 12)} × {F(4, 12)})', f'= {F(DN, DD)}']),
        ('Making a conclusion', [f'The probability of getting two marbles of different colours is {F(DN, DD)}.'])], s, 1, 17),
  work([('Check the answer (complement method)', ['P(two marbles of different colours) = 1 − [P(M, M) + P(K, K) + P(B, B)]',
                                             f'= 1 − [({F(6, 12)} × {F(5, 11)}) + ({F(4, 12)} × {F(3, 11)}) + ({F(2, 12)} × {F(2, 12)})]', f'= {F(DN, DD)}'])], s, 1, 17))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'peristiwa', 'slides_en.js')
HEAD = '/* Nota Bab 9 ikut buku teks Matematik T4 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
