"""Bab 13 T2 Simple Probability (ENGLISH / DLP): terjemahan nota BM (bina_bab13_t2.py)."""
import os, math, sys
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
import statrajah as SR
from graf import Gr, TR, PA, PU, AM, PK, GR, MU3, TX, mn

SUBS = [{"no": "13.1", "name": "Experimental Probability", "col": "#818CF8"}, {"no": "13.2", "name": "Theoretical Probability", "col": "#34D399"},
        {"no": "13.3", "name": "Complement of an Event", "col": "#F472B6"}, {"no": "13.4", "name": "Simple Probability", "col": "#FBBF24"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()


def fr(a, b):
    return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'


def frq(q):
    q = Fr(q)
    return mn(q.numerator) if q.denominator == 1 else fr(q.numerator, q.denominator)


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


def table(head, rows, c, fs=18):
    th = ''.join(f'<th style="padding:7px 10px;text-align:center;font-size:{fs - 2}px;color:{c};border:1px solid #22304A;background:#0E1626">{h}</th>' for h in head)
    tb = ''.join('<tr>' + ''.join(f'<td style="padding:6px 10px;text-align:center;font-size:{fs}px;font-weight:600;border:1px solid #22304A">{x}</td>' for x in r) + '</tr>' for r in rows)
    return f'<div class="sl-table" style="width:100%"><table style="width:100%;border-collapse:collapse;background:#131C2E"><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'


def stack(*xs):
    return '<div style="width:100%;display:flex;flex-direction:column;gap:12px;align-self:flex-start">' + ''.join(xs) + '</div>'


def SV(inner, aria):
    return GF.svg(inner, aria)


def setv(xs):
    return '{' + ', '.join(str(x) for x in xs) + '}'


PA_ = '<i>P</i>(<i>A</i>)'
PAc = "<i>P</i>(<i>A</i>')"
nA, nS = '<i>n</i>(<i>A</i>)', '<i>n</i>(<i>S</i>)'
nAc = "<i>n</i>(<i>A'</i>)"

# =====================================================================
# 13.1 KEBARANGKALIAN EKSPERIMEN
# =====================================================================
s = '13.1'
c = COL[s]
o = GF.L((50, 220), (450, 220), MU3, 4)
for x, v, t1, t2, col in ((50, '0', 'Will not', 'happen', '#F87171'), (250, '0.5', 'May', 'happen', AM), (450, '1', 'Will certainly', 'happen', GR)):
    o += GF.L((x, 205), (x, 235), col, 4) + GF.T(x, 185, v, col, 22) + GF.T(x, 268, t1, TX, 16) + GF.T(x, 290, t2, TX, 16)
o += GF.T(250, 360, 'Probability has a value between 0 and 1', MU3, 17, halo=False)
S(s, 'DEFINITION', 'Probability',
  p('Situations such as tomorrow\'s weather being forecast as rain or the possibility of a black marble being taken from a box containing blue and red marbles show events that may happen, will certainly happen and are impossible. The measure of the possibility of an event happening, determined by a value between 0 and 1, is known as probability.')
  + de(s, 'Probability is the measurement of the possible occurrence of an event, expressed either as a fraction or a percentage.')
  + note('Probability can be written as a fraction, a percentage or a decimal.', 'Tips:'),
  SV(o, 'Probability scale from 0 to 1'))

# eksperimen syiling
lb = [25, 50, 100]; ang = [12, 27, 49]
g = Gr((80, 50, 450, 330), (0, 1200), (0, 1), 200, 0.25, xl='Number of tosses', yl='Probability', fs=11)
pts = [(10, .7), (40, .38), (80, .6), (150, .45), (250, .54), (350, .47), (500, .52), (650, .49), (800, .51), (1000, .495), (1200, .5)]
g.add(f'<polyline points="{" ".join(f"{g.X(a):.1f},{g.Y(b):.1f}" for a, b in pts)}" fill="none" stroke="{PK}" stroke-width="3"/>')
g.seg((0, .5), (1200, .5), AM, 2, '6 5').text(1190, .58, '0.5', AM, 15, 'end')
S(s, 'CONCEPT', 'Experimental probability',
  p('A coin is tossed 25, 50 and 100 times. The ratio of \'the frequency of getting heads to the number of tosses\' is the experimental probability of the event of getting \'heads\'.')
  + de(s, 'Experimental probability is interpreted as the probability that is obtained from an experiment.')
  + formula(f'The experimental probability of an event = {fr("Frequency of the event occurring", "Number of trials")}', c)
  + table(['Number of tosses', '25', '50', '100'], [['Frequency of heads', *ang], ['Ratio', *[f'{a / b:.2f}' for a, b in zip(ang, lb)]]], c, 15),
  SV(g.svg() + GF.T(260, 410, 'The experimental probability moves towards a certain', MU3, 15, halo=False)
     + GF.T(260, 434, 'value if the experiment is repeated with a large', MU3, 15, halo=False) + GF.T(260, 458, 'enough number of trials.', MU3, 15, halo=False), 'Graph of the experimental probability of getting heads moving towards 0.5'))

# =====================================================================
# 13.2 KEBARANGKALIAN TEORI
# =====================================================================
s = '13.2'
c = COL[s]
o = SR.tree(110, 220, '4', ['1', '6', '9'], 90, TR, 'Box A', 'Box B', w=130)
S(s, 'DEFINITION', 'Sample space',
  p('When a fair dice is thrown, the number shown can be 1, 2, 3, 4, 5 or 6. Thus, the list of outcomes for a thrown fair dice is the numbers 1, 2, 3, 4, 5 and 6. The sample space for the thrown fair dice is <i>S</i> = {1, 2, 3, 4, 5, 6}.')
  + de(s, 'A <b>sample space</b> is a set of all possible outcomes of an experiment.')
  + p('Box <i>A</i> contains a card labelled 4 and box <i>B</i> contains cards labelled 1, 6 and 9. When you take a card at random, you may get the pairs shown in the tree diagram. The sample space is <i>S</i> = {(4, 1), (4, 6), (4, 9)}.'),
  SV(o + GF.T(250, 400, 'A tree diagram helps to arrange', MU3, 15, halo=False) + GF.T(250, 424, 'all the possible outcomes.', MU3, 15, halo=False), 'Tree diagram from box A to box B'))

primes = [n for n in range(41, 60) if all(n % d for d in range(2, n))]
assert primes == [41, 43, 47, 53, 59]
S(s, 'EXAMPLE 1', 'Event',
  de(s, 'An <b>event</b> is a set of outcomes that fulfils certain conditions of a sample space and is a subset of the sample space.')
  + p('<b>EXAMPLE 1</b> A letter is chosen at random from the word PINTAR. List the possible outcomes and write the elements in the sample space for this experiment. State the number of elements in the sample space.')
  + work([('', ['The word PINTAR consists of six different letters. Thus, the possible outcomes are P, I, N, T, A, R.', 'Sample space, <i>S</i> = {P, I, N, T, A, R}. Number of elements in the sample space, <i>n</i>(<i>S</i>) = 6.'])], s, 1, 18),
  work([('EXAMPLE 2', ['A number is chosen at random from the prime numbers 40 to 60. List the possible outcomes and write the elements in the sample space for this experiment. State the number of elements in the sample space.']), ('Solution:', ['The prime numbers between 40 and 60 are 41, 43, 47, 53, 59.', 'Sample space, <i>S</i> = {41, 43, 47, 53, 59}. Number of elements in the sample space, <i>n</i>(<i>S</i>) = 5.'])], s, 1, 18))

o = SR.tree(90, 220, 'R', ['Rd', 'G', 'B', 'P'], 80, TR, 'Ruler', 'Eraser', w=130)
S(s, 'EXAMPLE 3', 'Sample space from a tree diagram',
  p('A school cooperative sells rulers of brand <i>R</i> while the erasers sold are red, green, blue and purple. Lina wants to buy a ruler and an eraser from the cooperative. With the help of a tree diagram, list the possible outcomes and write the elements in the sample space of the pairs of items that can be bought by Lina. State the number of pairs.')
  + work([('', ['Step 1: Draw the tree diagram.', 'Step 2: List the elements in the sample space, <i>S</i> = {(<i>R</i>, <i>Rd</i>), (<i>R</i>, <i>G</i>), (<i>R</i>, <i>B</i>), (<i>R</i>, <i>P</i>)}.', 'Thus, the number of elements in the sample space, <i>n</i>(<i>S</i>) = 4'])], s, 1, 18),
  SV(o, 'Tree diagram of ruler R and erasers of four colours'))

o4 = ''.join(f'<rect x="{30 + 56 * i}" y="170" width="48" height="66" rx="8" fill="#131C2E" stroke="{c}" stroke-width="2.5"/>' + GF.T(54 + 56 * i, 203, str(i + 1), TX, 24) for i in range(8))
o4 += GF.T(250, 290, 'Cards numbered 1 to 8', MU3, 17, halo=False)
S(s, 'EXAMPLE 4', 'May or may not happen',
  p('A card is chosen at random from a box containing cards numbered 1 to 8. Determine whether each of the following events may happen or may not happen. (i) A number less than 3. (ii) A number greater than 10. (iii) A multiple of 4.')
  + pen(s, ['Sample space, <i>S</i> = {1, 2, 3, 4, 5, 6, 7, 8}', '(i) May happen (ii) May not happen (iii) May happen']),
  SV(o4, 'Eight cards numbered 1 to 8'))

o = SR.tree(90, 220, 'E', ['E', 'M', 'A', 'S'], 80, TR, 'Jar A', 'Jar B', w=130)
S(s, 'EXAMPLE 5', 'Listing events',
  p('In a funfair event, participants need to take a card at random from the cards with the letters <i>B</i>, <i>U</i>, <i>K</i>, <i>I</i>, <i>T</i>. List the elements in the sample space for the event of choosing (a) a consonant. (b) a vowel.')
  + pen(s, ['Sample space, <i>S</i> = {<i>B</i>, <i>U</i>, <i>K</i>, <i>I</i>, <i>T</i>}', '(a) Consonants = {<i>B</i>, <i>K</i>, <i>T</i>}', '(b) Vowels = {<i>U</i>, <i>I</i>}']),
  SV(''.join(f'<rect x="{55 + 82 * i}" y="160" width="66" height="86" rx="10" fill="#131C2E" stroke="{c}" stroke-width="2.5"/>' + GF.T(88 + 82 * i, 203, L_, TX, 30) for i, L_ in enumerate('BUKIT')), 'Five letter cards B, U, K, I, T'))

S(s, 'EXAMPLE 6', 'Events from a tree diagram',
  p('Jar <i>A</i> contains a card labelled with the letter <i>E</i>. Jar <i>B</i> contains cards labelled with the letters <i>E</i>, <i>M</i>, <i>A</i> and <i>S</i>. A card from jar <i>A</i> and a card from jar <i>B</i> are taken at random. (a) List the elements in the sample space. (b) List the elements in the sample space that obtain (i) a pair of the same letters, <i>X</i>. (ii) at least one consonant, <i>Y</i>.')
  + pen(s, ['Step 1: Draw the tree diagram.', '(a) <i>S</i> = {(<i>E</i>, <i>E</i>), (<i>E</i>, <i>M</i>), (<i>E</i>, <i>A</i>), (<i>E</i>, <i>S</i>)}', '(b) (i) Event <i>X</i> = {(<i>E</i>, <i>E</i>)} (ii) Event <i>Y</i> = {(<i>E</i>, <i>M</i>), (<i>E</i>, <i>S</i>)}']),
  SV(o, 'Tree diagram of jar A and jar B'))

# kebarangkalian suatu peristiwa
o = ''
x0, y0, k = 80, 60, 56
o += f'<rect x="{x0}" y="{y0}" width="{k}" height="{k}" fill="#0E1626" stroke="#22304A"/>' + GF.T(x0 + k / 2, y0 + k / 2, '+', TX, 20)
for i in range(6):
    o += f'<rect x="{x0 + k * (i + 1)}" y="{y0}" width="{k}" height="{k}" fill="#0E1626" stroke="#22304A"/>' + GF.T(x0 + k * (i + 1.5), y0 + k / 2, str(i + 1), c, 19)
    o += f'<rect x="{x0}" y="{y0 + k * (i + 1)}" width="{k}" height="{k}" fill="#0E1626" stroke="#22304A"/>' + GF.T(x0 + k / 2, y0 + k * (i + 1.5), str(i + 1), c, 19)
    for j in range(6):
        sm = i + j + 2
        o += f'<rect x="{x0 + k * (j + 1)}" y="{y0 + k * (i + 1)}" width="{k}" height="{k}" fill="{PK + "55" if sm == 7 else "#131C2E"}" stroke="#22304A"/>' + GF.T(x0 + k * (j + 1.5), y0 + k * (i + 1.5), str(sm), TX, 18)
o += GF.T(x0 + k * 3.5, 40, 'Dice 1', MU3, 16) + GF.T(50, y0 + k * 3.5, 'Dice 2', MU3, 16)
assert sum(1 for i in range(1, 7) for j in range(1, 7) if i + j == 7) == 6
S(s, 'FORMULA', 'Probability of an event',
  p(f'Throwing a fair dice has six possible outcomes, that is the numbers 1, 2, 3, 4, 5 and 6. Getting the number 4 happens only once, that is {fr(1, 6)}. Getting an odd number happens three times, that is the numbers 1, 3 and 5, which is {fr(3, 6)} = {fr(1, 2)}.')
  + p(f'The number of outcomes of throwing a fair dice is represented by {nS} and the number of occurrences of an event is represented by {nA}. The probability of an event is represented by {PA_}.')
  + formula(f'Thus, the probability of an event <i>A</i> is represented by {PA_} = {fr(nA, nS)}', c),
  cards(card('Getting the number 4', fr(1, 6), 'one out of six outcomes', TR), card('Getting an odd number', f'{fr(3, 6)} = {fr(1, 2)}', '1, 3 and 5', PK)))

S(s, 'CONCEPT', 'Theoretical probability',
  p('The table on the side shows the sums of two fair dice in theory.')
  + p(f'From the table, the sum of two fair dice with a value of 7 appears 6 times. Thus, the probability of getting a sum of 7 is {fr(6, 36)} = {fr(1, 6)}. This probability is called the <b>theoretical probability</b>.')
  + note(f'If the experiment of throwing two fair dice is carried out with a large enough number of trials, the experimental probability will approach the theoretical probability.', 'Remember:'),
  SV(o, 'Table of sums of two dice with the sum of 7 marked'))

assert Fr(18, 48) == Fr(3, 8) and Fr(6, 21) == Fr(2, 7)
S(s, 'EXAMPLE 7', 'Determining probability',
  p('An apple is taken from a box containing 18 green apples and 30 red apples. Calculate the probability that a green apple is taken.')
  + work([('', ['Number of green apples = 18, total apples in the box = 48', 'Let <i>A</i> be the event of getting a green apple.',
                f'<i>P</i>(green apple) = {fr("number of green apples", "total apples")}', f'{PA_} = {fr(nA, nS)} = {fr(18, 48)} = {fr(3, 8)}'])], s, 1, 18)
  + note('Probability can be written as a fraction, a percentage or a decimal.', 'Tips:'),
  work([('EXAMPLE 8', ['Mei Mei gets pocket money of RM4 every Monday and Friday. Calculate the probability that she gets pocket money of RM4 in three weeks.']),
        ('Solution:', ['Let <i>A</i> be the event of getting pocket money.', 'Total number of Mondays and Fridays in 3 weeks, <i>n</i>(<i>A</i>) = 6 days', 'Total number of days in 3 weeks, <i>n</i>(<i>S</i>) = 21 days',
                           f'The probability of getting pocket money of RM4 in 3 weeks, {PA_} = {fr(nA, nS)} = {fr(6, 21)} = {fr(2, 7)}'])], s, 1, 18))

# =====================================================================
# 13.3 PERISTIWA PELENGKAP
# =====================================================================
s = '13.3'
c = COL[s]
U = [4 * k for k in range(1, 10)]; A3 = [n for n in U if n > 25]
assert A3 == [28, 32, 36] and Fr(len(A3), 9) == Fr(1, 3)
S(s, 'DEFINITION', 'Complement of an event',
  p('The universal set, ξ consists of the first nine multiples of 4. <i>A</i> is the event of choosing a number greater than 25. <i>A</i> is a subset of the universal set. <i>A\'</i> is the complement of set <i>A</i>.')
  + de(s, 'The complement of an event <i>A</i> in a sample space <i>S</i> consists of all the outcomes that are not outcomes of <i>A</i>.')
  ,
  SV(SR.venn((40, 60, 460, 400), U, A3, 'A'), 'Venn diagram of multiples of 4 with set A'))

S(s, 'FORMULA', 'Relationship between P(A) and P(A\')',
  p(f"In probability, the sample space, <i>S</i> is the universal set. If set <i>A</i> represents event <i>A</i>, then set <i>A'</i> is the complement of event <i>A</i>.")
  + p(f"The probability of choosing a number greater than 25, {PA_} = {fr(3, 9)}. The probability of choosing a number not greater than 25, {PAc} = {fr(6, 9)}.")
  + work([('', [f"{PA_} + {PAc} = {fr(3, 9)} + {fr(6, 9)} = {fr(9, 9)} = 1. It is found that {PA_} + {PAc} = 1."])], s, 1, 18)
  + formula(f"{PAc} = 1 − {PA_}, &nbsp; 0 ≤ {PA_} ≤ 1", c),
  cards(card('P(A) = 0', 'Certainly will not happen', 'event <i>A</i> certainly will not happen', '#F87171'), card('0 < P(A) < 1', 'May happen', '', AM),
        card('P(A) = 1', 'Certainly will happen', 'event <i>A</i> will certainly happen', GR)))

U9 = list(range(2, 25, 2)); A9 = [n for n in U9 if n % 6 == 0]
S(s, 'EXAMPLE 9', 'Describing the complement of an event',
  p('A worker at a flower shop arranges 12 bouquets of flowers according to the number of flowers in even counts from 2 to 24 in ascending order. <i>A</i> is the event of selling a bouquet that has a number of flowers that is a multiple of 6. Describe the complement of the event, <i>A\'</i> in (i) words. (ii) set notation.')
  + work([('', [f'Sample space, <i>S</i> = {setv(U9)}', f'Event <i>A</i> = {setv(A9)}', "(i) <i>A'</i> = the event of choosing a number that is not a multiple of 6.",
                f"(ii) <i>A'</i> = {setv([n for n in U9 if n not in A9])}"])], s, 1, 19),
  SV(SR.venn((40, 60, 460, 400), U9, A9, 'A'), 'Venn diagram for example 9'))

U10 = list(range(1, 21)); A10 = [n for n in U10 if n % 3 == 0]
assert Fr(len(A10), 20) == Fr(3, 10)
S(s, 'EXAMPLE 10', 'Probability of a complement',
  p('A number is chosen at random from the integers 1 to 20. <i>A</i> is the event of choosing a multiple of 3. Calculate the probability of the complement of event <i>A</i>.')
  + work([('', [f'Sample space, <i>S</i> = {{1, 2, 3, ..., 20}}, Event <i>A</i> = {setv(A10)}', f'Probability of event <i>A</i>, {PA_} = {fr(nA, nS)} = {fr(6, 20)} = {fr(3, 10)}'])], s, 1, 18)
  + work([('Method 1', [f'{PAc} = 1 − {PA_}', f'= 1 − {fr(3, 10)}', f'= {fr(7, 10)}']),
          ('Method 2', [f"Event <i>A'</i> = {setv([n for n in U10 if n % 3])}", f"{PAc} = {fr(14, 20)} = {fr(7, 10)}"])], s, 2, 17)
  + note(f'{PA_} + {PAc} = 1, {PAc} = 1 − {PA_}, {PA_} = 1 − {PAc}', 'Note:'))

U11 = list(range(60, 72)); A11 = [n for n in U11 if n not in (60, 61, 70, 71)]
assert len(U11) == 12 and len(A11) == 8
S(s, 'EXAMPLE 11', 'Complement from a Venn diagram',
  p("The Venn diagram on the side shows the elements in the universal set. Calculate the probability of choosing the complement of event <i>A'</i>.")
  + pen(s, ["Number of elements of the complement of the event, <i>n</i>(<i>A'</i>) = 4", 'Number of elements of the universal set = 12',
            f"Probability of the complement of the event, {PAc} = {fr(nAc, nS)} = {fr(4, 12)} = {fr(1, 3)}"], False),
  SV(SR.venn((40, 60, 460, 400), U11, A11, 'A'), 'Venn diagram with 12 elements and set A'))

# =====================================================================
# 13.4 KEBARANGKALIAN MUDAH
# =====================================================================
s = '13.4'
c = COL[s]
assert Fr(80, 100) == Fr(4, 5) and Fr(4, 5) * 100 * 2 == 160 and 160 / 20 * 150 == 1200 and Fr(1, 5) * 100 == 20
S(s, 'EXAMPLE 12', 'Problem solving',
  p('A tudung entrepreneur can produce 100 tudung in a month. She manages to sell 20 tudung in a week. The profit from selling 20 tudung is RM150. Calculate')
  + p('(a) the probability of the tudung sold in a month. (b) the profit in two months. (c) the probability of the tudung not sold in a month.')
  + work([('Understanding the problem', ['(a) The probability of the tudung sold in that time. (b) The profit obtained in two months. (c) The probability of the total tudung not sold in a month.']),
          ('Planning the strategy', ['Sample space, <i>S</i> = Number of tudung produced, <i>n</i>(<i>S</i>) = 100', 'Event <i>A</i> = Total tudung sold in a month, <i>n</i>(<i>A</i>) = 80'])], s, 1, 16))

S(s, 'EXAMPLE 12 (continued)', 'Solution',
  work([('Implementing the strategy', [f'(a) {PA_} = {fr(nA, nS)} = {fr(80, 100)} = {fr(4, 5)}', f'(b) Total tudung sold in two months = {fr(4, 5)} × 100 × 2 = 160 pieces',
                                   f'Total profit = {fr(160, 20)} × RM150 = RM1 200', f'(c) {PAc} = 1 − {PA_} = 1 − {fr(4, 5)} = {fr(1, 5)}', f'Total tudung not sold = {fr(1, 5)} × 100 = 20 pieces'])], s, 1, 19),
  work([('Conclusion', [f'(a) Thus, the probability of the tudung sold in a month is {fr(4, 5)}.', '(b) The total profit is RM1 200.', '(c) The total number of tudung not sold in a month is 20 pieces.'])], s, 1, 19))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'probalyt', 'slides_en.js')
HEAD = '/* Nota Bab 13 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
