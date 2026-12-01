"""Bab 9 T2 Laju dan Pecutan (ENGLISH / DLP): terjemahan nota BM (bina_bab9_t2.py)."""
import os, math, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import Gr, mn, TR, PA, PU, AM, PK, GR, MU3, TX

SUBS = [{"no": "9.1", "name": "Speed", "col": "#F87171"}, {"no": "9.2", "name": "Acceleration", "col": "#FBBF24"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()


def fr(a, b):
    return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'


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
    th = ''.join(f'<th style="padding:8px 12px;text-align:left;font-size:16px;color:{c};border-bottom:2px solid #22304A">{h}</th>' for h in head)
    tb = ''.join('<tr>' + ''.join(f'<td style="padding:7px 12px;font-size:{fs}px;font-weight:600;border-bottom:1px solid #22304A">{x}</td>' for x in r) + '</tr>' for r in rows)
    return f'<div class="sl-table" style="width:100%"><table style="width:100%;border-collapse:collapse;background:#131C2E"><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'


def stack(*xs):
    return '<div style="width:100%;display:flex;flex-direction:column;gap:12px;align-self:flex-start">' + ''.join(xs) + '</div>'


def SV(inner, aria):
    return GF.svg(inner, aria)


def r2(v):
    return f'{round(v + 1e-12, 2):.2f}'


# =====================================================================
# 9.1 LAJU
# =====================================================================
s = '9.1'
c = COL[s]
o = f'<polygon points="250,60 400,320 100,320" fill="{c}22" stroke="{c}" stroke-width="4" stroke-linejoin="round"/>'
o += GF.L((165, 205), (335, 205), c, 3) + GF.L((250, 205), (250, 320), c, 3)
o += GF.T(250, 160, 'J', TX, 34) + GF.T(195, 268, 'L', TX, 34) + GF.T(305, 268, 'M', TX, 34)
o += GF.T(250, 370, 'D : Distance    S : Speed    T : Time', MU3, 18, halo=False)
o += GF.T(250, 410, 'L = J ÷ M     M = J ÷ L     J = L × M', TX, 19, halo=False)
S(s, 'DEFINITION', 'Speed as a rate',
  p('The first student has completed the run in the shortest possible time and the last student recorded the longest time.')
  + de(s, 'The three students ran an equal distance, so the speed of each student is the ratio of the distance over their running time.')
  + formula(f'Speed = {fr("Distance", "Time")}', c)
  + note('If I walk 10 kilometres in one hour, then my speed is 10 km/h. If a particle moves 1 metre in one second, then the speed of the particle is 1 m/s.', 'Tips:'),
  SV(o, 'Triangle D, S, T for distance, speed and time'))

assert r2(100 / 10.24) == '9.77' and r2(100 / 10.40) == '9.62' and 150 / 6 == 25
S(s, 'EXAMPLE 1', 'Calculating speed',
  p('Mei Ling walks to a shop over a distance of 150 metres in 6 minutes. Calculate her speed.')
  + pen(s, [f'Speed = {fr("Distance", "Time")} = {fr("150 m", "6 min")}', '= 25 m/min', 'Therefore, Mei Ling walks 25 m every minute.'], False)
  + p('<b>EXAMPLE 2</b> Faiz and Hakim are young national sprinters. During a 100 m training event, Faiz finished in 10.24 seconds while Hakim finished in 10.40 seconds. Calculate their running speeds respectively.'),
  work([("Faiz's speed", [f'= {fr("Distance", "Time")}', f'= {fr("100 m", "10.24 s")}', '= 9.77 m/s']),
        ("Hakim's speed", [f'= {fr("Distance", "Time")}', f'= {fr("100 m", "10.40 s")}', '= 9.62 m/s'])], s))

# laju seragam / tak seragam
o = GF.box(14, 14, 230, 442) + GF.box(256, 14, 230, 442)
o += GF.T(129, 40, 'Marble A', c, 18) + GF.T(371, 40, 'Marble B', c, 18)
A_ = [(0, 0), (1, 2), (2, 4), (3, 6), (4, 8)]
B_ = [(0, 0), (1, 1), (2, 2.5), (3, 5), (4, 8)]
for gx0, pts in ((40, A_), (282, B_)):
    g = Gr((gx0 + 30, 90, gx0 + 190, 370), (0, 4), (0, 8), 1, 2, fs=11, xl='Time (s)', yl='Distance (cm)')
    g.add(f'<polyline points="{" ".join(f"{g.X(a):.1f},{g.Y(b):.1f}" for a, b in pts)}" fill="none" stroke="{PK}" stroke-width="3.5"/>')
    for a, b in pts:
        g.pt(a, b, '', PK, r=5)
    o += g.svg()
o += GF.T(129, 430, 'equal distance every second', MU3, 14, halo=False) + GF.T(371, 430, 'different distance every second', MU3, 14, halo=False)
S(s, 'CONCEPT', 'Uniform speed and non-uniform speed',
  p('Observe the movement of marble <i>A</i> and marble <i>B</i> within 4 seconds.')
  + bul(s, ['Marble <i>A</i> moves at equal distance in equal intervals of time. Thus, marble <i>A</i> moves at a uniform speed.', 'Marble <i>B</i> moves at unequal distance in equal intervals of time. Thus, marble <i>B</i> moves at a non-uniform speed.'])
  + de(s, 'Therefore, <b>uniform speed</b> is the speed that covers equal distance in equal intervals of time.')
  + de(s, 'Therefore, <b>non-uniform speed</b> is the speed that covers unequal distance in equal intervals of time.'),
  SV(o, 'Distance-time graph of marble A, a straight line, and marble B, a curve'))

assert 150 / 2 == 75 and 200 / 4 == 50 and 45 / 3 == 75 / 5 == 60 / 4 == 15
S(s, 'EXAMPLE 3', 'Uniform or non-uniform speed?',
  p('Lim drove a lorry for 150 kilometres within the first 2 hours and 200 kilometres within the next 4 hours. Did Lim drive the lorry at a uniform speed? Explain your answer.')
  + work([('', [f'Speed for the first 2 hours = {fr("150 km", "2 h")} = 75 km/h', f'Speed for the next 4 hours = {fr("200 km", "4 h")} = 50 km/h', 'Therefore, the speed of the lorry is non-uniform.'])], s, 1, 18)
  + note(f'km/h can also be written as {fr("km", "h")} or kmh<sup>−1</sup>.', 'Tips:'),
  work([('EXAMPLE 4', ['Encik Ravi hit the golf ball from pole <i>P</i> to pole <i>S</i> passing through pole <i>Q</i> and pole <i>R</i>. <i>PQ</i> = 45 m in 3 s, <i>QR</i> = 75 m in 5 s and <i>RS</i> = 60 m in 4 s. Did the golf ball have a uniform speed? Explain your answer.']),
        ('Solution:', [f'Speed of the ball from <i>P</i> to <i>Q</i> = {fr("45 m", "3 s")} = 15 m/s', f'Speed of the ball from <i>Q</i> to <i>R</i> = {fr("75 m", "5 s")} = 15 m/s',
                           f'Speed of the ball from <i>R</i> to <i>S</i> = {fr("60 m", "4 s")} = 15 m/s', 'Therefore, the speed of the golf ball is uniform.'])], s, 1, 18))

# laju purata
g = Gr((90, 60, 440, 380), (0, 6), (0, 60), 1, 10, xl='Time (s)', yl='Distance (m)', fs=12)
g.seg((0, 0), (6, 60), PK, 3.5).seg((2, 20), (4, 20), AM, 2.5, '6 5').seg((4, 20), (4, 40), AM, 2.5, '6 5')
g.text(3, 15, 'change in <i>x</i> = 2 s', AM, 14).text(4.15, 30, 'change in <i>y</i> = 20 m', AM, 14, 'start')
o = g.svg() + GF.T(250, 440, f'Gradient = 20 m ÷ 2 s = 10 m/s = speed', MU3, 17, halo=False)
S(s, 'FORMULA', 'Average speed',
  p('Consider the journey of the Electric Train Service (ETS) from Kuala Lumpur to Butterworth. The train moves at a non-uniform speed. In this situation, the average speed is used to give an idea of the speed of the train.')
  + formula(f'Average speed = {fr("Total distance", "Total time")}', c)
  + note('Gradient of a distance-time graph = speed. Gradient = change in <i>y</i> ÷ change in <i>x</i>.', 'Tips:'),
  SV(o, 'Distance-time graph with the gradient as speed'))

assert 42 / 3.5 == 12 and r2(360 / 6.33) == '56.87'
S(s, 'EXAMPLE 5', 'Calculating average speed',
  p('Zul started cycling from his house to town <i>B</i> at 8:00 a.m. Along the way, he stopped at a restaurant to rest and eat before he resumed his journey to town <i>B</i>. He arrived in town <i>B</i> at 11:30 a.m. The distance from his house to the restaurant is 12 km and from the restaurant to town <i>B</i> is 30 km. Calculate the average speed of the journey in km/h.')
  + work([('', ['Total distance = 12 km + 30 km = 42 km', 'Total time taken = 11:30 − 8:00 = 3 h 30 min', f'3 h 30 min = 3 h + ({fr(30, 60)}) h = 3.5 h', f'Average speed = {fr("42 km", "3.5 h")} = 12 km/h'])], s, 1, 18),
  work([('EXAMPLE 6', ['A bus departs from Kuantan at 0915 and arrives in Kota Bharu at 1535. If the total distance travelled is 360 kilometres, calculate the average speed of the bus in km/h.']),
        ('Solution:', ['Distance = 360 km', 'Time = 1535 − 0915 = 6 hours 20 min', f'6 h + ({fr(20, 60)}) h = 6 h + 0.33 h = 6.33 h', f'Average speed = {fr("Total distance", "Total time")} = {fr("360 km", "6.33 h")}', '= 56.87 km/h'])], s, 1, 18))

# penukaran unit
assert 72 * 1000 / 3600 == 20 and 72 / 60 == 1.2 and 150 * 60 / 1000 == 9
S(s, 'EXAMPLE 7', 'Conversion of units of speed',
  p('The speed limit on a federal road is 72 km/h. Convert this speed limit to (a) m/s (b) km/min')
  + work([('(a)', [f'72 km/h = {fr("72 km", "1 h")}', f'= {fr("72 × 1 000 m", "1 × 3 600 s")}', f'= {fr("72 000 m", "3 600 s")}', '= 20 m/s']),
          ('(b)', [f'72 km/h = {fr("72 km", "1 h")}', f'= {fr("72 km", "1 × 60 min")}', f'= {fr("72 km", "60 min")}', '= 1.2 km/min'])], s, 2, 18)
  + note('1 km = 1 000 m, 1 m = 100 cm, 1 hour = 60 minutes, 1 minute = 60 seconds', 'Flashback:'),
  work([('EXAMPLE 8', ['Convert 150 m/s to km/min.']),
        ('Solution:', [f'150 m/s = {fr("150 m", "1 s")}', f'= {fr("150 ÷ 1 000 km", "1 ÷ 60 min")}', f'= {fr("0.15 km", "1 min")} × 60', '= 9 km/min'])], s, 1, 19))

assert 15 + 2 + 25 == 42 and 42 / 2.1 == 20
S(s, 'EXAMPLE 9', 'Average speed with conversion of units',
  p("Nurul won the gold medal in the women's triathlon. She started the event by running 15 kilometres, followed by swimming 2 000 metres and finished with 25 kilometres of cycling. With a time of 2 hours 6 minutes for the whole competition, calculate the average speed in km/h for the whole event.")
  + pen(s, [f'Average speed = {fr("Total distance", "Total time")} = {fr("15 km + 2 000 m + 25 km", "2 h 6 min")}',
            f'= {fr("15 km + 2 km + 25 km", "2.1 h")} = {fr("42 km", "2.1 h")} = 20 km/h'], False),
  work([('Conversion of units', [f'{fr("2 000", "1 000")} km = 2 km', f'2 h + ({fr(6, 60)}) h = 2 h + 0.1 h = 2.1 h'])], s))

# CONTOH 10 graf
g = Gr((90, 60, 440, 390), (0, 6), (0, 240), 1, 40, xl='Time (h)', yl='Distance (km)', fs=12, skipy=(40, 80, 120, 160, 200))
g.add(f'<polyline points="{g.X(0):.1f},{g.Y(0):.1f} {g.X(2):.1f},{g.Y(100):.1f} {g.X(3):.1f},{g.Y(100):.1f} {g.X(5):.1f},{g.Y(220):.1f}" fill="none" stroke="{PK}" stroke-width="3.5"/>')
for (a, b) in ((2, 100), (3, 100), (5, 220)):
    g.add(GF.L(g.P(a, b), (g.X(a), g.Y(0)), MU3, 1.8, '5 5'))
g.add(GF.L(g.P(0, 100), g.P(2, 100), MU3, 1.8, '5 5') + GF.L(g.P(0, 220), g.P(5, 220), MU3, 1.8, '5 5'))
g.text(-0.1, 100, '100', TX, 13, 'end').text(-0.1, 220, '220', TX, 13, 'end').text(2.5, 115, '<i>B</i>', TX, 17).text(5.15, 225, '<i>C</i>', TX, 17, 'start').text(2.5, 135, 'Rest time', AM, 14)
S(s, 'EXAMPLE 10', 'Average speed from a graph',
  p('Siti joined a school trip to Kuala Lumpur. The school bus they boarded left the school (<i>O</i>) at 7:00 a.m. Along the way, they stopped at a rest area (<i>B</i>) to have breakfast and rest. After that, they continued the journey to Kuala Lumpur (<i>C</i>). The graph shows the movement of the bus from the school to Kuala Lumpur. Calculate the average speed, in km/h, of the whole journey.')
  + pen(s, [f'Average speed = {fr("Total distance", "Total time")}', f'= {fr("220 km", "5 h")}', '= 44 km/h'], False),
  SV(g.svg(), 'Distance-time graph of the bus journey with a rest time'))

# CONTOH 11 penyelesaian masalah
assert 42 / (50.4 / 60) == 50 and 42 / 0.8 == 52.5
S(s, 'EXAMPLE 11', 'Solving problems',
  p('Haziq took 50 minutes 24 seconds to finish the 42-kilometre race in the State Level Cycling Championship. Calculate')
  + bul(s, ['(a) the speed, in km/h, of the bicycle ridden by Haziq.', '(b) the time difference between him and the second place winner, whose speed is 0.8 km/min.'])
  + work([('Understanding the problem', ["Distance = 42 km, time = 50 min 24 s. Find the speed of Haziq's bicycle and the time difference."])], s, 1, 18),
  work([('Planning the strategy', [f"(a) Time = {fr('Distance', 'Speed')} (b) Time difference = Second place winner − Haziq's time"]), ('Implementing the strategy', [f"(a) Speed = {fr('Distance', 'Time')} = {fr('42 km', f'50 min + ({fr(24, 60)}) min')}", f'= {fr("42 km", "50.4 min")} = {fr("42 km", f"({fr(50.4, 60)}) hour")}', f'= {fr("42 km", "0.84 hour")} = 50 km/h',
                                   f'(b) Second place time = {fr("Distance", "Speed")} = {fr("42 km", "0.8 km/min")}', '= 52.5 min = 52 min 30 s', 'Time difference = 52 min 30 s − 50 min 24 s = 2 min 6 s']),
        ('Conclusion', ["(a) The speed of Haziq's bicycle is 50 km/h.", '(b) The time difference is 2 minutes 6 seconds.'])], s, 1, 17))

# CONTOH 12
assert 90 * (3 + 20 / 60) == 300 and r2(300 / (23 / 6)) == '78.26'
S(s, 'EXAMPLE 12', 'Solving problems',
  p(f'Encik Lee drove a car at an average speed of 90 km/h from Kuala Lumpur to Johor Bahru. The journey took 3 hours 20 minutes. Encik Lee took {fr(1, 2)} hour longer on the return journey from Johor Bahru to Kuala Lumpur. Calculate the average speed in km/h of the return journey of Encik Lee.')
  + work([('Understanding the problem', ['Average speed = 90 km/h. Time of the outward journey = 3 hours 20 minutes.', f'Time of the return journey = {fr(1, 2)} hour longer than the outward journey. Calculate the average speed of the return journey of Encik Lee.']),
          ('Planning the strategy', [f'Distance = Speed × Time, Average speed = {fr("Total distance", "Total time")}'])], s, 1, 18),
  work([('Implementing the strategy', ['Distance from Kuala Lumpur to Johor Bahru', f'= 90 km/h × (3 + {fr(20, 60)}) h = 90 km/h × {fr(10, 3)} h = 300 km', 'Average speed of the return journey of Encik Lee',
                                   f'= {fr("300 km", f"3 h + ({fr("20 + 30", 60)}) h")} = {fr("300 km", f"{fr(23, 6)} h")}', '= 78.26 km/h']),
        ('Conclusion', ['The average speed of the return journey of Encik Lee is 78.26 km/h.'])], s, 1, 18))

# =====================================================================
# 9.2 PECUTAN
# =====================================================================
s = '9.2'
c = COL[s]
g = Gr((90, 60, 440, 380), (0, 8), (0, 12), 1, 2, xl='Time (s)', yl='Speed (m/s)', fs=12)
g.seg((0, 0), (3, 10), GR, 4).seg((3, 10), (5, 10), AM, 4).seg((5, 10), (8, 0), RD := '#F87171', 4)
g.text(1.2, 7, 'acceleration', GR, 16, 'end').text(4, 10.8, 'uniform speed', AM, 15).text(6.9, 7, 'deceleration', '#F87171', 16, 'start')
S(s, 'DEFINITION', 'Acceleration and deceleration',
  p('Sprinters start from the starting line and leave the starting blocks as soon as the sound of the pistol shot is heard. Their running speed increases as they accelerate towards the finishing line.')
  + de(s, 'The increase in speed over time is called <b>acceleration</b>. The decrease in speed over time is called <b>deceleration</b>.')
  + p('The change of speed can be calculated by finding the difference between the final speed and the initial speed. Therefore, acceleration and deceleration is a rate involving speed and time.')
  + formula(f'Acceleration = {fr("Final speed − Initial speed", "Time")}', c),
  SV(g.svg(), 'Speed-time graph showing acceleration, uniform speed and deceleration'))

assert r2(90 / 3600 / 5) == '0.01' and 90 / 3600 == 0.025 and 18 / 6 == 3
S(s, 'EXAMPLE 13', 'Calculating acceleration',
  p('A racing car accelerates from a stationary state and reaches a speed of 90 km/h in 5 seconds. Calculate its acceleration.')
  + work([('', ['Change in speed = 90 km/h − 0 km/h = 90 km/h', f'{fr("90 km", "1 h")} = {fr("90 km", "60 × 60 s")} = 0.025 km/s', f'Acceleration = {fr("0.025 km/s", "5 s")}', '= 0.005 km/s per second or km/s²'])], s, 1, 18)
  + note('The stationary state is the fixed state of an object. Therefore, the speed of the object is zero.', 'Attention:'),
  stack(work([('EXAMPLE 14', ['A motorcycle moves from a stationary state and accelerates uniformly until it reaches a speed of 18 m/s in 6 seconds. What is the acceleration of the motorcycle?']),
        ('Solution:', [f'Acceleration = {fr("(18 − 0) m/s", "6 s")}', f'= {fr("18 m/s", "6 s")}', '= 3 m/s²'])], s, 1, 19)
  , note('Uniform acceleration means the speed changes by the same amount every second. If an object moves at a uniform speed, the acceleration is zero.', 'Tips:')))

g = Gr((90, 60, 440, 330), (0, 6), (0, 24), 1, 4, xl='Time (s)', yl='Speed (m/s)', fs=12)
g.seg((0, 24), (6, 0), '#F87171', 4)
for k in range(7):
    g.pt(k, 24 - 4 * k, '', '#F87171', r=4.5)
S(s, 'EXAMPLE 14 (continued)', 'Calculating deceleration',
  p('After the brake is applied, the motorcycle moves slower at a uniform rate from 24 m/s until it stops within 6 seconds. What is the acceleration of the motorcycle?')
  + pen(s, [f'Acceleration = {fr("(0 − 24) m/s", "6 s")} = {fr("−24 m/s", "6 s")} = −4 m/s²', 'Therefore, the deceleration of the motorcycle is 4 m/s².'], False)
  + note('Acceleration = −4 m/s² or Deceleration = 4 m/s² (written without the negative sign).', 'Attention:')
  + table(['Unit of speed', 'Unit of time', 'Unit of acceleration'], [['km/h', 'hour', 'km/h² or kmh<sup>−2</sup> or km/h per hour'], ['m/s', 'second', 'm/s² or ms<sup>−2</sup> or m/s per second']], c, 14),
  SV(g.svg(), 'Speed-time graph of uniform deceleration'))

# penukaran unit pecutan
assert 360 / 1000 == 0.36 and abs(30 / (1 / 3) - 90) < 1e-9 and 30 / 1200 == 0.025 and 15 / 0.5 == 30 and abs(0.5 * 0.8 - 0.4) < 1e-9
S(s, 'EXAMPLE 15', 'Conversion of units of acceleration',
  p('Convert 360 m/min per min to km/min per minute.')
  + pen(s, [f'{fr("360 m/min", "min")} = {fr("360 m", "min")} ÷ min = {fr("360 × 1 m", "min")} ÷ min',
            f'= {fr(f"360 × {fr(1, "1 000")} km", "min")} ÷ min = {fr("0.36 km", "min")} × {fr(1, "min")}', '= 0.36 km/min²'], False)
  + note('The unit km/h² can be written as kmh<sup>−2</sup>.', 'Tips:'),
  stack(work([('EXAMPLE 16', [f'Rani cycled for {fr(1, 2)} hour from her house to the Cultural Festival in town with a change in speed of 15 km/h. The outward journey took 20% less time than the return journey with the same change in speed. Calculate the difference in acceleration.']),
        ('Solution:', [f'Acceleration on the way there = {fr("15 km/h", f"{fr(1, 2)} h")} = 30 km/h²', f'Time reduced = ({fr(20, 100)}) × {fr(1, 2)} h = 0.1 hour', 'Return time = 0.5 h − 0.1 h = 0.4 h',
                           f'Acceleration on the way back = {fr("15 km/h", "0.4 h")} = 37.5 km/h²', 'Difference in acceleration = 37.5 km/h² − 30 km/h² = 7.5 km/h²'])], s, 1, 17)
  , note('This calculation assumes the return time is 20% less than the outward time.', 'Note:')))

S(s, 'EXAMPLE 17', 'Acceleration in different units',
  p('Kumar drives at a speed of 60 km/h. He increases the speed of his car to 90 km/h in 20 minutes. Calculate the acceleration in (a) km/h per hour (b) km/h per second')
  + pen(s, ['(a) Change in speed = 90 km/h − 60 km/h = 30 km/h', f'20 minutes = {fr(1, 3)} hour, Acceleration = {fr("30 km/h", f"({fr(1, 3)}) h")} = 90 km/h per hour',
            '(b) Time = 20 minutes = 20 × 60 s = 1 200 s', f'Acceleration = {fr("30 km/h", "1 200 s")} = 0.025 km/h per second'], False),
  work([('Reminder', ['1 hour = 60 minutes', '1 minute = 60 seconds', f'20 minutes = {fr(20, 60)} hour = {fr(1, 3)} hour'])], s))

# CONTOH 18 & 19
assert 3 * 6 + 80 == 98 and 50 * 0.7 == 35 and (35 - 50) / 25 == -0.6
S(s, 'EXAMPLE 18', 'Solving problems',
  p('Mira accelerates her car at 3 km/h per second while overtaking a car. If she starts driving at a speed of 80 km/h, calculate her speed after 6 seconds.')
  + work([('Understanding the problem', ['Acceleration = 3 km/h per second, starts driving at 80 km/h, time = 6 seconds. Calculate her speed after 6 seconds.']),
          ('Planning the strategy', ['Acceleration is the increase in speed over time.']),
          ('Implementing the strategy', [f'{fr("3 km/h", "s")} = {fr("Speed after 6 seconds − 80 km/h", "6 s")}', f'{fr("3 km/h", "s")} × 6 s = Speed after 6 seconds − 80 km/h', '18 km/h + 80 km/h = Speed after 6 seconds = 98 km/h']),
          ('Conclusion', ['The speed after 6 seconds is 98 km/h.'])], s, 1, 16),
  work([('EXAMPLE 19', ['A motorcycle moving at a speed of 50 km/h reduces its speed by 30% of its initial speed in 25 seconds. Calculate its acceleration.']),
        ('Understanding the problem', ['Moving at 50 km/h, a 30% reduction in speed, after 25 seconds. Calculate its acceleration.']),
        ('Planning the strategy', ['The decrease in speed over time is deceleration.']),
        ('Implementing the strategy', [f'Speed after 25 s = {fr(70, 100)} × 50 km/h = 35 km/h (100% − 30% = 70%)', f'Acceleration = {fr("(35 − 50) km/h", "25 s")} = −0.6 km/h per second', 'Deceleration = 0.6 km/h per second']),
        ('Conclusion', ['The acceleration of the motorcycle is −0.6 km/h per second, that is the motorcycle experiences a decrease in speed.'])], s, 1, 16))

# CONTOH 20
g = Gr((90, 60, 440, 380), (0, 32), (0, 28), 5, 4, xl='Time (seconds)', yl='Speed (m/s)', fs=12, skipy=(24,), skipx=(30,))
g.seg((0, 24), (30, 0), PK, 4).text(-0.6, 24, '<i>v</i>', TX, 17, 'end').text(30, -2.2, '30', TX, 14)
assert abs(0.8 * 30 - 24) < 1e-9 and abs(24 * 2.5 - 60) < 1e-9
S(s, 'EXAMPLE 20', 'Solving problems',
  p('The diagram on the right shows the speed-time graph of the movement of a toy lorry in 30 seconds. The deceleration of the toy lorry is 0.8 m/s².')
  + bul(s, ['(a) Calculate the speed, <i>v</i>, in m/second.', '(b) Calculate the distance travelled by the toy lorry after 2.5 seconds.']),
  SV(g.svg(), 'Speed-time graph of the toy lorry from v to 0 in 30 seconds'))

S(s, 'EXAMPLE 20 (continued)', 'Solution',
  work([('Understanding the problem', ['Acceleration = −0.8 m/s², time = 30 s. Find <i>v</i> and the distance after 2.5 s.']),
          ('Planning the strategy', ['Distance = Speed × Time, Change in speed = Acceleration × Time']),
          ('Implementing the strategy', [f'(a) −0.8 m/s² = {fr("0 − <i>v</i>", "30 s")}', '−0.8 m/s² × 30 s = 0 − <i>v</i>', '<i>v</i> = 24 m/s', '(b) Distance = Speed × Time = 24 m/s × 2.5 s = 60 m']),
          ('Conclusion', ['(a) The speed of the toy lorry is 24 m/s. (b) The distance travelled by the toy lorry is 60 m.'])], s, 1, 16)
  + note('60 m is an estimate: Distance = Speed × Time is exact only for uniform speed.', 'Note:'),
  SV(g.svg(), 'Speed-time graph of the toy lorry'))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'pecut', 'slides_en.js')
HEAD = '/* Nota Bab 9 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
