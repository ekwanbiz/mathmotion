"""Bab 7 T4 Graf Gerakan: nota ikut buku teks (ayat buku, nombor dan nama ditukar).
Subtopik folder grafgerakan dikekalkan (7.1 Graf Jarak-Masa, 7.2 Graf Laju-Masa)."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "7.1", "name": "Distance-Time Graphs", "col": "#38BDF8"}, {"no": "7.2", "name": "Speed-Time Graphs", "col": "#FB923C"}]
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


KJ = 'km h<sup>−1</sup>'
MS = 'm s<sup>−1</sup>'
MS2 = 'm s<sup>−2</sup>'


def SVh(inner, aria, h, y0=0):
    return f'<svg class="sl-svg" viewBox="0 {y0} 500 {h:.0f}" role="img" aria-label="{aria}">{inner}</svg>'


def gm(bx, xr, yr, xs, ys, path, xl, yl, col=TR, lab=(), fill=None, fs=12, dots=True, extra=(), dash=()):
    """graf gerakan: path = senarai titik (x, y) disambung; lab = (x, y, teks, dx, dy); fill = poligon dilorek (luas)."""
    g = GF.Gr(bx, xr, yr, xs, ys, xl=xl, yl=yl, fs=fs if fs > 1 else 13, labels=fs > 1)
    if fill:
        for poly, fc in fill:
            d = ' '.join(f'{g.X(x):.1f},{g.Y(y):.1f}' for x, y in poly)
            g.add(f'<polygon points="{d}" fill="{fc}" fill-opacity="0.3" stroke="none"/>', True)
    for a, b in dash:
        g.seg(a, b, MU3, 2, '6 6')
    for k in range(len(path) - 1):
        g.seg(path[k], path[k + 1], col, 4)
    if dots:
        for x, y in path:
            g.pt(x, y, '', col, r=4.5)
    for x, y, t, dx, dy in lab:
        g.add(GF.T(g.X(x) + dx, g.Y(y) + dy, t, TX, 15))
    for e in extra:
        g.add(e(g))
    return g.svg()


def ps4(a, b, c_, d, s, fs=15):
    return work([('Understanding the problem', a), ('Planning a strategy', b), ('Implementing the strategy', c_), ('Conclusion', d)], s, 2, fs)


# =====================================================================
# 7.1 GRAF JARAK-MASA
# =====================================================================
s = '7.1'
c = COL[s]
g = gm((70, 40, 450, 360), (0, 5), (0, 5), 1, 1, [(0, 0), (4, 4)], 'Time', 'Distance', lab=[(2.6, 2.6, 'gradient = speed', -70, -20)], fs=1)
S(s, 'CONCEPT', 'Distance-time graph',
  p('Speed is a rate that involves distance and time. The relationship between speed and time can be represented by drawing a distance-time graph. A distance-time graph enables the motion of an object to be described in a graphical form that is easy to understand.')
  + p('On a distance-time graph:')
  + bul(s, ['the vertical axis represents the distance travelled.', 'the horizontal axis represents the time taken.', 'the gradient of the graph represents the rate of change of distance with respect to time, that is speed.'])
  + formula(f'Speed = {F("Distance", "Time")}', c),
  stack(SVh(g, 'Distance-time graph', 400, 20), p('A distance-time graph can be drawn from (a) a distance-time table or (b) an equation that represents the relationship between distance and time.')))

T1 = [0, 20, 40, 60, 80]
D1 = [0, 8, 16, 24, 32]
assert all(d == 0.4 * t for t, d in zip(T1, D1))
g = gm((80, 40, 450, 370), (0, 90), (0, 36), 20, 8, list(zip(T1, D1)), 'Time (minutes)', 'Distance (km)')
S(s, 'EXAMPLE 1', 'Drawing distance-time graphs from tables',
  p('Aiman goes through cycling training every day. The table below shows the distance travelled and the time taken by Aiman during the training. Draw a distance-time graph based on the table.')
  + table(['Time (minutes)'] + [str(t) for t in T1], [['Distance (km)'] + [str(d) for d in D1]], c, 17)
  + steps(s, ['Choose a suitable scale to represent the given distance and time.', 'Plot the points that represent the pairs of values of distance and time on graph paper.', 'Join the plotted points using a ruler.']),
  SVh(g, 'Distance-time graph of the cycling training', 420, 10))

ga = gm((60, 40, 230, 250), (0, 3.5), (0, 240), 1, 70, [(0, 0), (3, 210)], 'Time, t (hours)', 'Distance (km)', fs=11)
gb = gm((310, 40, 480, 250), (0, 35), (0, 7), 10, 2, [(0, 6), (30, 0)], 'Time, t (minutes)', 'Distance (km)', fs=11)
S(s, 'EXAMPLE 2', 'Drawing distance-time graphs from equations',
  p(f'Encik Rahim drives for 3 hours over a distance of 210 km. The distance, {i("s")} km travelled in time {i("t")} hours is represented by the equation {i("s")} = 70{i("t")}. Draw a distance-time graph that represents Encik Rahim\'s journey.')
  + steps(s, [f'Construct a distance-time table using the equation {i("s")} = 70{i("t")}.', 'Draw the distance-time graph by plotting the points based on the table constructed.'])
  + note('A straight line graph can be drawn by plotting at least two related points.', 'Tips:'),
  stack(table([f'Time, {i("t")} (hours)', '0', '1', '2', '3'], [[f'Distance, {i("s")} (km)', '0', '70', '140', '210']], c, 17),
        SVh(gm((90, 40, 450, 330), (0, 3.5), (0, 240), 1, 70, [(0, 0), (1, 70), (2, 140), (3, 210)], 'Time, t (hours)', 'Distance (km)'), 'Graph of s = 70t', 380, 0)))

S(s, 'EXAMPLE 3', 'Distance-time graphs with a negative gradient',
  p(f'Ravi takes part in a 6 km cross-country event. The relationship between the distance from the finishing line and the running time is {i("s")} = 6 − {F(1, 5)}{i("t")}, where {i("s")} is the distance in km and {i("t")} is the time in minutes. Draw the distance-time graph.')
  + work([('Solution', [f'When {i("t")} = 0, {i("s")} = 6 − {F(1, 5)}(0) = 6', f'When {i("t")} = 30, {i("s")} = 6 − {F(1, 5)}(30) = 0'])], s, 1, 18)
  + note('Two points that satisfy the equation are sufficient to draw a straight line.', 'Tips:'),
  stack(table([f'Time, {i("t")} (minutes)', '0', '30'], [[f'Distance, {i("s")} (km)', '6', '0']], c, 17),
        SVh(gm((90, 40, 450, 330), (0, 35), (0, 7), 10, 1, [(0, 6), (30, 0)], 'Time, t (minutes)', 'Distance (km)'), 'Graph of s = 6 − t/5', 380, 0)))

r1 = gm((50, 40, 230, 230), (0, 5), (0, 5), 1, 1, [(0, 0), (2, 3), (3, 3), (4.5, 4.5)], 'Time', 'Distance', lab=[(2, 3, 'A', -4, -14), (3, 3, 'B', 4, -14), (4.5, 4.5, 'C', 12, 0)], fs=1)
r2 = gm((300, 40, 480, 230), (0, 5), (0, 5), 1, 1, [(0, 0), (1.8, 3.5), (3, 3.5), (4.6, 0)], 'Time', 'Distance', lab=[(1.8, 3.5, 'P', -4, -14), (3, 3.5, 'Q', 4, -14), (4.6, 0, 'R', 10, -14)], fs=1)
S(s, 'CONCEPT', 'Interpreting distance-time graphs',
  table(['Part of the graph', 'Gradient', 'Meaning'], [['OA, BC, OP', 'Positive', 'Moving at a uniform speed; the gradient represents the speed.'], ['AB, PQ', 'Zero', 'No change in distance: the motion stops (stationary).'],
                                                ['QR', 'Negative', 'The object moves back to the original place or in the opposite direction.']], c, 16, False)
  + bul(s, ['Diagram 1: motion from O to C.', 'Diagram 2: motion from O to R through P and Q (to and fro); total distance = 2 times the distance OP.'])
  + note(f'Gradient = {F("vertical distance", "horizontal distance")}. Positive and negative gradients show the direction of motion.', 'Reminder:'),
  SVh(r1 + r2 + GF.T(140, 290, 'Diagram 1', TX, 16) + GF.T(390, 290, 'Diagram 2', TX, 16), 'Two distance-time graphs', 310, 20))

assert 180 / 2 == 90 and 180 / 3 == 60
g = GF.Gr((80, 40, 450, 360), (0, 3.5), (0, 200), 1, 20, xl='Time (hours)', yl='Distance (km)', fs=12, skipy=(20, 40, 80, 100, 140, 160, 200))
g.seg((0, 0), (2, 180), TR, 4).seg((0, 180), (3, 0), PK, 4).text(1.15, 125, 'Car', TR, 16).text(2.3, 80, 'Bus', PK, 16)
S(s, 'EXAMPLE 4', 'Difference in speed of two vehicles',
  p('The distance-time graph on the side shows the motion of a car and an express bus. The car moves from Ipoh to Kuala Lumpur and the express bus moves from Kuala Lumpur to Ipoh. Determine the difference in speed, in km h<sup>−1</sup>, of the two vehicles.')
  + work([('Solution', [f'Speed of the car = {F("difference in distance travelled", "difference in corresponding time")} = {F("(180 − 0) km", "(2 − 0) h")} = 90 {KJ}',
                            f'Speed of the express bus = {F("(0 − 180) km", "(3 − 0) h")} = −60 {KJ} = 60 {KJ}', f'Difference in speed = (90 − 60) {KJ} = 30 {KJ}'])], s, 1, 18)
  + note('The negative sign means the direction of motion of the express bus is opposite to the direction of motion of the car.', 'Tips:'),
  SVh(g.svg(), 'Graph of the car and the bus', 410, 0))

assert 160 / 2 == 80 and (280 - 160) / 1.5 == 80
g = gm((80, 40, 450, 360), (0, 5), (0, 300), 1, 40, [(0, 0), (2, 160), (3, 160), (4.5, 280)], 'Time (hours)', 'Distance (km)', dash=[((0, 160), (2, 160)), ((0, 280), (4.5, 280)), ((4.5, 0), (4.5, 280))], fs=12)
S(s, 'EXAMPLE 5', 'Interpreting distance-time graphs',
  p('The distance-time graph on the side shows the motion of a car for a period of 4.5 hours. (a) Determine (i) the duration of time the car is stationary, (ii) the speed of the car in the first hour. (b) Describe the motion of the car for the last 90 minutes.')
  + work([('Solution', ['(a)(i) Duration of being stationary = (3 − 2) hours = 1 hour', f'(ii) Speed in the first hour = speed in the first 2 hours = {F("(160 − 0) km", "(2 − 0) h")} = 80 {KJ}',
                            f'(b) Speed = {F("(280 − 160) km", "(4.5 − 3) h")} = 80 {KJ}', f'The car moves a distance of 120 km at a speed of 80 {KJ} for the last 90 minutes.'])], s, 1, 17)
  + note('The value of the gradient on a straight line is the same.', 'Tips:'),
  SVh(g, 'Graph of the motion of the car for 4.5 hours', 410, 0))

assert 3 / 12 * 60 == 15 and -3 / 0.5 == -6
g = GF.Gr((80, 40, 450, 340), (0, 80), (0, 4), 10, 1, xl='Time', yl='Distance (km)', fs=12, labels=True, skipx=tuple(range(0, 81, 10)))
pp = [(0, 0), (15, 3), (40, 3), (70, 0)]
for k in range(3):
    g.seg(pp[k], pp[k + 1], TR, 4)
for x, t in [(0, '0800'), (15, '<tspan font-style="italic">t</tspan>'), (40, '0840'), (70, '0910')]:
    g.add(GF.T(g.X(x), g.Y(0) + 18, t, MU, 13))
g.seg((15, 0), (15, 3), MU3, 2, '6 6')
S(s, 'EXAMPLE 6', 'To and fro journeys',
  p(f'Sofia cycles from her house to the post office and back again. (a) Determine (i) the total distance of the whole journey, (ii) the value of {i("t")}, if Sofia cycles at a speed of 12 {KJ} to the post office. (b) Describe Sofia\'s journey from the post office to her house.')
  + work([('Solution', ['(a)(i) Total distance = 3 km + 3 km = 6 km', f'(ii) Time = {F("Distance", "Speed")} = {F("3 km", f"12 {KJ}")} = 0.25 hour = 15 minutes; {i("t")} = 0800 + 0015 = 0815',
                            f'(b) Rate of change of distance = {F("(0 − 3) km", F(30, 60) + " h")} = −6 {KJ}', f'Sofia cycles a distance of 3 km in 30 minutes at a speed of 6 {KJ}.'])], s, 1, 17),
  SVh(g.svg(), 'Graph of Sofia\'s journey', 380, 20))

assert 90 / 1.5 == 60 and 50 * 1 == 50
g = gm((80, 40, 450, 270), (0, 1.75), (0, 100), 0.5, 20, [(0, 0), (1, 50), (1.5, 90)], 'Time (hours)', 'Distance (km)', lab=[(0, 0, 'Seremban', 12, 18), (1, 50, 'Rembau', -60, -6), (1.5, 90, 'Tampin', 10, -14)], dash=[((0, 50), (1, 50)), ((0, 90), (1.5, 90))], fs=12)
S(s, 'EXAMPLE 7', 'Average speed',
  p('The speed of a motion usually varies throughout a journey. In this situation, the average speed is used.')
  + formula(f'Average speed = {F("Total distance travelled", "Total time taken")}', c)
  + p(f'The graph shows Puan Nora\'s journey from Seremban to Tampin through Rembau. (a) Calculate the average speed. (b) If the rate of change of distance from Seremban to Rembau is 50 {KJ}, calculate the distance between Rembau and Tampin.')
  ,
  stack(SVh(g, 'Graph of the journey from Seremban to Tampin', 320, 0), work([('Solution', [f'(a) Average speed = {F("90 km", "1.5 h")} = 60 {KJ}', f'(b) Distance Seremban–Rembau = 50 {KJ} × 1 h = 50 km', 'Distance Rembau–Tampin = (90 − 50) km = 40 km'])], s, 1, 16)))

d8a = 70 * 1.5
d8b = 265 - d8a
assert d8a == 105 and d8b == 160 and d8b / 80 == 2
g = gm((80, 40, 450, 330), (0, 4.5), (0, 280), 1, 50, [(0, 0), (1.5, 105), (2, 105), (4, 265)], 'Time (hours)', 'Distance (km)', lab=[(1.75, 105, 'Tapah', 0, -18), (4, 265, 'Kuala Lumpur', -30, -16)], dash=[((0, 105), (1.5, 105)), ((0, 265), (4, 265))], fs=11)
S(s, 'EXAMPLE 8', 'Solving problems on distance-time graphs',
  p(f'The distance-time graph shows Encik Lee\'s journey from Ipoh to Kuala Lumpur. Encik Lee stops at Tapah for lunch before continuing his journey. (a) If the average speed from Ipoh to Tapah is 70 {KJ} for 1.5 hours, calculate the distance between Ipoh and Tapah. (b) Given the distance from Ipoh to Kuala Lumpur is 265 km and Encik Lee drives at an average speed of 80 {KJ} from Tapah, complete the distance-time graph.'),
  SVh(g, 'Distance-time graph from Ipoh to Kuala Lumpur', 370, 0))

S(s, 'EXAMPLE 8 (continued)', 'Solution of Example 8',
  ps4(['(a) Calculating the distance from Ipoh to Tapah.', '(b) Completing the graph from Tapah to Kuala Lumpur.'], [f'(a) Distance = speed × time', f'(b) Determine the distance from Tapah to Kuala Lumpur; time = {F("distance", "speed")}'],
      [f'(a) Distance = 70 {KJ} × 1.5 h = 105 km', '(b) Distance = 265 km − 105 km = 160 km', f'Time = {F("160 km", f"80 {KJ}")} = 2 hours (from the 2nd hour to the 4th hour)'],
      ['(a) The distance from Ipoh to Tapah is 105 km.', '(b) The distance from Tapah to Kuala Lumpur is 160 km and the time taken is 2 hours.'], s, 15),
  SVh(g, 'Distance-time graph from Ipoh to Kuala Lumpur', 370, 0))

kOA = 60 / 48
t9 = 73 + (150 - 60) / kOA
m9 = 150 / 80 * 60
assert t9 == 145 and m9 == 112.5 and t9 - m9 == 32.5
g = gm((80, 40, 450, 330), (0, 160), (0, 170), 20, 30, [(0, 0), (48, 60), (73, 60), (145, 150)], 'Time (minutes)', 'Distance (km)', lab=[(48, 60, 'A', -8, -16), (73, 60, 'B', 8, 16), (145, 150, 'C', 12, -10), (0, 150, 'P', -14, -12), (112.5, 0, 'Q', 0, -14), (145, 0, 't', 0, 18)],
       dash=[((0, 150), (145, 150)), ((145, 0), (145, 150))], fs=11, extra=[lambda g: GF.L(g.P(0, 150), g.P(112.5, 0), PK, 4)])
S(s, 'EXAMPLE 9', 'Journeys of two cars',
  p(f'The distance-time graph shows the journeys of two cars between Kuala Lipis and Cameron Highlands, which are 150 km apart. Graph PQ represents Encik Azlan\'s journey from Cameron Highlands to Kuala Lipis. Graph OABC represents Encik Ravi\'s family journey from Kuala Lipis to Cameron Highlands. (a) Given the rates of change of distance for OA and BC are the same, calculate the value of {i("t")}. (b) The average speed of Encik Azlan is 80 {KJ}. Calculate the difference in time, in minutes, for both journeys to reach their respective destinations.'),
  SVh(g, 'Graph of the journeys of two cars', 370, 0))

S(s, 'EXAMPLE 9 (continued)', 'Solution of Example 9',
  ps4([f'(a) Calculate {i("t")}, that is the time in minutes.', '(b) The difference in the journey times of both cars.'], ['(a) Gradient of OA = gradient of BC', f'(b) Encik Ravi\'s time = {i("t")}; Encik Azlan\'s time = {F("distance", "speed")}'],
      [f'(a) {F("60 − 0", "48 − 0")} = {F("150 − 60", f"{i(chr(116))} − 73")} → {i("t")} − 73 = 72 → {i("t")} = 145', f'(b) Encik Azlan\'s time = {F("150 km", f"80 {KJ}")} = 1.875 hours × 60 = 112.5 minutes', 'Difference in time = 145 − 112.5 = 32.5 minutes'],
      [f'(a) {i("t")} = 145', '(b) The difference in time is 32.5 minutes.'], s, 15),
  SVh(g, 'Graph of the journeys of two cars', 370, 0))

# =====================================================================
# 7.2 GRAF LAJU-MASA
# =====================================================================
s = '7.2'
c = COL[s]
g = gm((70, 40, 450, 360), (0, 5), (0, 5), 1, 1, [(0, 0), (1.5, 3), (3.5, 3), (4.5, 0)], 'Time', 'Speed', lab=[(0.75, 1.5, 'acceleration', -70, 0), (2.5, 3, 'uniform speed', 0, -16), (4, 1.5, 'deceleration', 62, 0)], fs=1)
S(s, 'CONCEPT', 'Speed-time graph',
  p('The needle on a vehicle\'s speedometer shows the value 0 when the vehicle is stationary. An increasing value means the speed of the vehicle is increasing. The rate of change of speed of a motion can be described by drawing a speed-time graph.')
  + p('On a speed-time graph:')
  + bul(s, ['the vertical axis represents the speed of a motion.', 'the horizontal axis represents the time taken.', 'the gradient of the graph represents the rate of change of speed with respect to time, that is acceleration.'])
  + formula(f'Acceleration = {F("Change in speed", "Time")}', c),
  SVh(g, 'Speed-time graph', 410, 0))

T9 = [0, 1, 2, 3, 4, 5]
V9 = [10, 14, 18, 22, 26, 30]
ga = gm((60, 40, 230, 250), (0, 5.5), (0, 32), 1, 8, list(zip(T9, V9)), 'Time (s)', f'Speed (m s⁻¹)', fs=11)
gb = gm((310, 40, 480, 250), (0, 0.55), (0, 700), 0.1, 100, [(0, 600), (0.5, 0)], 'Time, t (hours)', 'Speed (km h⁻¹)', fs=10)
assert 600 - 1200 * 0.5 == 0
S(s, 'EXAMPLE 10 – 11', 'Drawing speed-time graphs',
  p('<b>EXAMPLE 10</b> The table shows the change in speed of Encik Hakim\'s car for a period of 5 seconds. Draw the speed-time graph.')
  + table(['Time (s)'] + [str(t) for t in T9], [[f'Speed ({MS})'] + [str(v) for v in V9]], c, 16)
  + p(f'<b>EXAMPLE 11</b> The speed of an aeroplane that is landing is given by {i("v")} = 600 − 1 200{i("t")}, where {i("v")} is in {KJ} and {i("t")} is in hours. Draw the speed-time graph for 0 ≤ {i("t")} ≤ 0.5.')
  + work([('Solution', [f'{i("t")} = 0: {i("v")} = 600', f'{i("t")} = 0.5: {i("v")} = 600 − 1 200(0.5) = 0'])], s, 2, 18),
  SVh(ga + gb + GF.T(145, 318, 'Example 10', TX, 16) + GF.T(395, 318, 'Example 11', TX, 16), 'Graphs of example 10 and example 11', 335, 0))

assert 20 * 10 == 200 and (10 + 25) / 2 * 6 == 105
ga = gm((60, 40, 230, 250), (0, 12), (0, 25), 2, 5, [(0, 20), (10, 20)], 'Time (s)', 'Speed (m s⁻¹)', fill=[([(0, 0), (10, 0), (10, 20), (0, 20)], PA)], fs=10, dash=[((10, 0), (10, 20))])
gb = gm((310, 40, 480, 250), (0, 7), (0, 30), 1, 5, [(0, 10), (6, 25)], 'Time (s)', 'Speed (m s⁻¹)', fill=[([(0, 0), (6, 0), (6, 25), (0, 10)], PA)], fs=10, dash=[((6, 0), (6, 25))])
S(s, 'EXAMPLE 12', 'Area under a speed-time graph',
  p('From the gradient of a distance-time graph, we can determine the speed. The distance of a motion can be determined from a speed-time graph.')
  + formula('Area under the graph = Distance travelled', c)
  + p('The value of the area under a speed-time graph is equal to the total distance travelled for the same period of time.')
  + work([('EXAMPLE 12', ['Calculate the distance travelled for each motion.', f'(a) Distance = area of rectangle = 10 × 20 = 200 m', f'(b) Distance = area of trapezium = {F(1, 2)} × (10 + 25) × 6 = 105 m'])], s, 1, 18),
  SVh(ga + gb + GF.T(145, 318, '(a)', TX, 17) + GF.T(395, 318, '(b)', TX, 17), 'Area under a speed-time graph', 335, 0))

d1, d2, d3 = 0.5 * 6 / 60 * 72, 18 / 60 * 72, 0.5 * 12 / 60 * 72
assert round(d1 + d2 + d3, 6) == 32.4 and round(32.4 / 0.6, 6) == 54
g = gm((80, 40, 450, 360), (0, 40), (0, 80), 6, 8, [(0, 0), (6, 72), (24, 72), (36, 0)], 'Time (minutes)', 'Speed (km h⁻¹)', fill=[([(0, 0), (6, 72), (24, 72), (36, 0)], PA)], fs=11, dash=[((0, 72), (6, 72))], extra=[lambda g: ''])
S(s, 'EXAMPLE 13', 'Distance and average speed from speed-time graphs',
  p('The speed-time graph on the side shows the speed of Puan Lim\'s car for a period of 36 minutes. Calculate (a) the total distance, in km, (b) the average speed, in km h<sup>−1</sup>.')
  + work([('Solution', [f'(a) Total distance = {F(1, 2)} × {F(6, 60)} × 72 + {F(18, 60)} × 72 + {F(1, 2)} × {F(12, 60)} × 72', '= 3.6 + 21.6 + 7.2 = 32.4 km',
                            f'(b) Average speed = {F("32.4 km", F(36, 60) + " h")} = 54 {KJ}'])], s, 1, 18)
  + note('Change the time in minutes to hours because the speed is in km h<sup>−1</sup>.', 'Tips:'),
  SVh(g, 'Speed-time graph of a car for 36 minutes', 410, 0))

g = gm((70, 40, 450, 360), (0, 5), (0, 5), 1, 1, [(0, 1), (1.5, 3.5), (3.5, 3.5), (4.6, 0)], 'Time (seconds)', 'Speed', lab=[(0, 1, 'P', -14, 0), (1.5, 3.5, 'Q', 0, -16), (3.5, 3.5, 'R', 0, -16), (4.6, 0, 'S', 10, -14), (0.75, 1, 'A', 0, 0), (2.5, 1.7, 'B', 0, 0), (3.85, 1, 'C', 0, 0)],
       fill=[([(0, 0), (1.5, 0), (1.5, 3.5), (0, 1)], PA), ([(1.5, 0), (3.5, 0), (3.5, 3.5), (1.5, 3.5)], GR), ([(3.5, 0), (4.6, 0), (3.5, 3.5)], PK)], fs=1)
S(s, 'CONCEPT', 'Interpreting speed-time graphs',
  table(['Part', 'Motion', 'Gradient'], [['PQ', 'The speed increases. The area of trapezium A represents the distance travelled.', 'Positive (acceleration)'], ['QR', 'Uniform speed. The area of rectangle B represents the distance travelled.', 'Zero'],
                                               ['RS', 'The speed decreases. The area of triangle C represents the distance travelled.', 'Negative (deceleration)']], c, 16, False)
  + note('A negative rate of change of speed is called deceleration. Example: acceleration −5 m s<sup>−2</sup> = deceleration 5 m s<sup>−2</sup>.', 'Reminder:'),
  SVh(g, 'Interpretation of speed-time graphs', 410, 0))

assert (30 - 10) / 4 == 5 and 0.5 * 4 * 40 + 6 * 30 + 0.5 * 4 * 80 == 420
g = gm((80, 40, 450, 330), (0, 15), (0, 55), 2, 10, [(0, 10), (4, 30), (10, 30), (14, 50)], 'Time (s)', 'Speed (m s⁻¹)', dash=[((0, 30), (4, 30)), ((0, 50), (14, 50)), ((4, 0), (4, 30)), ((10, 0), (10, 30))], fs=11)
S(s, 'EXAMPLE 14', 'Interpreting speed-time graphs',
  p('The speed-time graph shows the motion of Puan Salmah\'s car for a period of 14 seconds. (a) Calculate the rate of change of speed, in m s<sup>−2</sup>, for the first 4 seconds. (b) Describe the motion of the car from the 4th second to the 10th second. (c) Calculate the total distance, in metres, travelled in the 14 seconds.')
  + work([('Solution', [f'(a) Rate of change of speed = {F("(30 − 10) m s<sup>−1</sup>", "(4 − 0) s")} = 5 {MS2}', f'(b) The car moves at a uniform speed of 30 {MS} for a period of 6 seconds.',
                            f'(c) Total distance = area under the graph = {F(1, 2)} × 4 × (10 + 30) + (10 − 4) × 30 + {F(1, 2)} × 4 × (30 + 50)', '= 80 + 180 + 160 = 420 m'])], s, 1, 17),
  SVh(g, 'Speed-time graph of Puan Salmah\'s car', 370, 0))

assert 20 / 8 == 2.5 and (0 - 20) / 4 == -5 and 0.5 * 4 * 20 == 40
g = gm((80, 40, 450, 360), (0, 24), (0, 24), 2, 4, [(0, 0), (8, 20), (18, 20), (22, 0)], 'Time (s)', 'Speed (m s⁻¹)', dash=[((0, 20), (8, 20))], fs=11)
S(s, 'EXAMPLE 15', 'Acceleration and deceleration',
  p('The speed-time graph on the side shows the motion of Encik Daniel\'s car. (a) Calculate the rate of change of speed for the first 8 seconds. (b) Describe the motion of the car from the 8th second to the 18th second. (c) Calculate the rate of change of speed for the last 4 seconds. (d) Calculate the distance travelled during the deceleration.')
  + work([('Solution', [f'(a) {F("(20 − 0) m s<sup>−1</sup>", "(8 − 0) s")} = 2.5 {MS2}; the car experiences an acceleration of 2.5 {MS2}.', f'(b) The car moves at a uniform speed of 20 {MS}.',
                            f'(c) {F("(0 − 20) m s<sup>−1</sup>", "(22 − 18) s")} = −5 {MS2}, that is a deceleration of 5 {MS2}', f'(d) Distance = {F(1, 2)} × 4 × 20 = 40 m'])], s, 1, 17),
  SVh(g, 'Speed-time graph of Encik Daniel\'s car', 410, 0))

assert 0.5 * (5 + 10) * 4 == 30 and 30 == 0.5 * (10 - 4) * 10 and 10 + 3.5 * 2 == 17
g = gm((80, 40, 450, 360), (0, 13), (0, 20), 2, 2, [(0, 5), (4, 10), (10, 10), (12, 17)], 'Time (s)', 'Speed (m s⁻¹)', lab=[(10, 10, 't', 0, 32), (12, 17, 'v', 14, 0)], dash=[((0, 10), (4, 10)), ((10, 0), (10, 10)), ((0, 17), (12, 17))], fs=11)
S(s, 'EXAMPLE 16', 'Solving problems on speed-time graphs',
  p(f'The speed-time graph shows the motion of a car for a period of 12 seconds. Calculate (a) the average speed for the first 6 seconds, (b) the value of {i("t")}, if the distance in the first 4 seconds is half of the distance during the uniform speed, (c) the value of {i("v")}, if the acceleration for the last 2 seconds is 3.5 {MS2}.'),
  SVh(g, 'Speed-time graph of a car for 12 seconds', 410, 0))

S(s, 'EXAMPLE 16 (continued)', 'Solution of Example 16',
  ps4(['(a) The average speed for the first 6 seconds.', f'(b) The value of {i("t")}, the time the uniform speed ends.', f'(c) The value of {i("v")}, the final speed.'], [f'(a) Average speed = {F("total distance", "total time")}', f'(b) Distance in the first 4 s = {F(1, 2)} × distance at uniform speed', f'(c) Acceleration = {F("change in speed", "change in time")}'],
      [f'(a) Distance in the first 6 s = {F(1, 2)}(5 + 10)(4) + (6 − 4)(10) = 50 m; average speed = {F(50, 6)} = 8{F(1, 3)} {MS}',
                            f'(b) {F(1, 2)}(5 + 10)(4) = {F(1, 2)} × ({i("t")} − 4) × 10 → 30 = 5({i("t")} − 4) → {i("t")} = 10',
                            f'(c) {F(f"{i("v")} − 10", "12 − 10")} = 3.5 → {i("v")} = 17'], [f'(a) {F(25, 3)} {MS}', f'(b) {i("t")} = 10', f'(c) {i("v")} = 17'], s, 14),
  SVh(g, 'Speed-time graph of a car for 12 seconds', 410, 0))

v17 = (130 + 170) / 10
assert v17 == 30 and 0.5 * 6 * 20 + 14 * 20 - 0.5 * 14 * 30 == 130
g = gm((80, 40, 450, 330), (0, 22), (0, 35), 2, 5, [(0, 0), (6, 20), (20, 20)], 'Time (s)', 'Speed (m s⁻¹)', lab=[(6, 20, 'A', 0, -16), (20, 20, 'B', 10, -14), (6, 0, 'C', 0, 18), (20, 30, 'D', 10, -12), (0, 30, 'v', -18, 0), (0, 20, 'v − 10', -34, 0)],
       dash=[((0, 30), (20, 30)), ((20, 0), (20, 30))], fs=11, extra=[lambda g: GF.L(g.P(6, 0), g.P(20, 30), PK, 4)])
S(s, 'EXAMPLE 17', 'Motion of two vehicles',
  p(f'The speed-time graph shows the motion of two vehicles. Graph OAB represents the motion of Encik Zaki\'s car and graph CD represents the motion of Encik Wong\'s taxi. Given the difference in distance between the car and the taxi for a period of 20 seconds is 130 m. Calculate the value of {i("v")}.'),
  SVh(g, 'Speed-time graph of two vehicles', 370, 0))

S(s, 'EXAMPLE 17 (continued)', 'Solution of Example 17',
  ps4([f'The value of {i("v")}, that is the final speed of the taxi for a period of 14 seconds.'], ['Distance of the car − distance of the taxi = 130 m'],
      [f'[{F(1, 2)} × 6 × ({i("v")} − 10) + 14({i("v")} − 10)] − {F(1, 2)} × 14 × {i("v")} = 130', f'17{i("v")} − 170 − 7{i("v")} = 130 → 10{i("v")} = 300 → {i("v")} = 30', 'Check: car 340 m, taxi 210 m, difference 130 m'],
      [f'The value of {i("v")} = 30'], s, 15),
  SVh(g, 'Speed-time graph of two vehicles', 370, 0))

t18 = 12 + 30 / 5
assert (30 - 10) / 4 == 5 and t18 == 18 and 0.5 * 4 * 40 + 8 * 30 == 320
g = gm((80, 40, 450, 330), (0, 20), (0, 35), 2, 5, [(0, 10), (4, 30), (12, 30), (18, 0)], 'Time (s)', 'Speed (m s⁻¹)', lab=[(18, 0, 't', 0, 18)], dash=[((0, 30), (4, 30)), ((4, 0), (4, 30)), ((12, 0), (12, 30))], fs=11)
S(s, 'EXAMPLE 18', 'Acceleration and distance of a van',
  p(f'The speed-time graph shows the motion of a van for a period of {i("t")} seconds. Calculate (a) the rate of change of speed, in m s<sup>−2</sup>, for the first 4 seconds, (b) the distance travelled, in metres, for the first 12 seconds, (c) the value of {i("t")} if the magnitude of the rate of change of speed after the 12th second is equal to the magnitude of the rate of change of speed in the first 4 seconds.')
  + work([('Solution', [f'(a) {F("(30 − 10) m s<sup>−1</sup>", "(4 − 0) s")} = 5 {MS2}', f'(b) Distance = {F(1, 2)} × 4 × (10 + 30) + (12 − 4) × 30 = 80 + 240 = 320 m',
                            f'(c) {F("0 − 30", f"{i(chr(116))} − 12")} = −5 → {i("t")} − 12 = 6 → {i("t")} = 18'])], s, 1, 17),
  SVh(g, 'Speed-time graph of a van', 370, 0))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'grafgerakan', 'slides_en.js')
HEAD = '/* Nota Bab 7 ikut buku teks Matematik T4 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
