"""Bab 5 T4 Rangkaian dalam Teori Graf: nota ikut buku teks (ayat buku, nombor, nama dan graf ditukar).
Subtopik folder teorigraf dikekalkan (5.1.1 Graf & Darjah, 5.1.2 Terarah & Pemberat, 5.1.3 Subgraf & Pokok, 5.1.4 Rangkaian & Masalah)."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import graf as GF
from graf import TR, PA, PU, AM, PK, GR, MU, MU3, TX

SUBS = [{"no": "5.1.1", "name": "Graphs & Degrees", "col": "#38BDF8"}, {"no": "5.1.2", "name": "Directed & Weighted", "col": "#FB923C"},
        {"no": "5.1.3", "name": "Subgraphs & Trees", "col": "#34D399"}, {"no": "5.1.4", "name": "Networks & Problems", "col": "#A78BFA"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())


def pen(s, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(s, items)


def note(html, lb='Reminder:'):
    return f'<div class="sl-note"><b>{lb}</b> {html}</div>'
F = fr
GID = [0]


def i(s):
    return f'<i>{s}</i>'


def gdraw(V, E, col=TR, r=17, fs=17, ecol=None, wfs=15, vcol=None, hide=(), z=1):
    """V: {nama: (x, y)}; E: senarai dict(a, b, k=lengkung, w=pemberat/label, d=terarah, loop=sudut, c=warna, rv=bool).
    Pulang svg dalam."""
    GID[0] += 1
    r, fs, wfs = r * z, fs * z, wfs * z
    sw = 3 * z
    mk = f'gar{GID[0]}'
    ec = ecol or MU3
    o = f'<defs><marker id="{mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{AM}"/></marker></defs>'
    for e in E:
        a, b = e['a'], e.get('b', e['a'])
        cc = e.get('c', ec)
        seg = ''
        lx = ly = None
        if a == b:  # gelung
            x, y = V[a]
            ang = math.radians(e.get('loop', -90))
            cx, cy = x + (r + 16 * z) * math.cos(ang), y + (r + 16 * z) * math.sin(ang)
            seg = f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{18 * z}" fill="none" stroke="{cc}" stroke-width="{sw}"/>'
            lx, ly = x + (r + 44 * z) * math.cos(ang), y + (r + 44 * z) * math.sin(ang)
        else:
            (x1, y1), (x2, y2) = V[a], V[b]
            dx, dy = x2 - x1, y2 - y1
            dd = math.hypot(dx, dy)
            ux, uy = dx / dd, dy / dd
            k = e.get('k', 0)
            mx, my = (x1 + x2) / 2 - uy * k, (y1 + y2) / 2 + ux * k
            if k:
                # titik permulaan/akhir di tepi bulatan, menghala ke titik kawalan
                def edge(px, py, qx, qy):
                    vx, vy = qx - px, qy - py
                    l = math.hypot(vx, vy)
                    return px + vx / l * r, py + vy / l * r
                sx, sy = edge(x1, y1, mx, my)
                tx, ty = edge(x2, y2, mx, my)
                seg = f'<path d="M{sx:.1f} {sy:.1f} Q{2 * mx - (sx + tx) / 2:.1f} {2 * my - (sy + ty) / 2:.1f} {tx:.1f} {ty:.1f}" fill="none" stroke="{cc}" stroke-width="{sw}"' + (f' marker-end="url(#{mk})"' if e.get('d') else '') + '/>'
                sg = 1 if k > 0 else -1
                lx, ly = mx - uy * 14 * z * sg, my + ux * 14 * z * sg
            else:
                sx, sy, tx, ty = x1 + ux * r, y1 + uy * r, x2 - ux * (r + (2 if e.get('d') else 0)), y2 - uy * (r + (2 if e.get('d') else 0))
                seg = f'<line x1="{sx:.1f}" y1="{sy:.1f}" x2="{tx:.1f}" y2="{ty:.1f}" stroke="{cc}" stroke-width="{sw}"' + (f' marker-end="url(#{mk})"' if e.get('d') else '') + '/>'
                off = e.get('off', 15) * z
                lx, ly = mx - uy * off, my + ux * off
        if e.get('w') is not None:
            seg += GF.T(lx, ly, str(e['w']), e.get('wc', AM), wfs)
        o += GF.rv(seg) if e.get('rv') else seg
    for nm, (x, y) in V.items():
        if nm in hide:
            continue
        c = (vcol or {}).get(nm, col)
        o += f'<circle cx="{x}" cy="{y}" r="{r}" fill="#0E1626" stroke="{c}" stroke-width="{sw}"/>' + GF.T(x, y, nm, TX, fs)
    return o


def gz(*a, **k):
    k.setdefault('z', 2.2)
    return gdraw(*a, **k)


def ed(spec, **kw):
    """'AB' atau 'A-B' → dict tepi."""
    a, b = spec.split('-') if '-' in spec else (spec[0], spec[1])
    d = dict(a=a, b=b)
    d.update(kw)
    return d


def SVh(inner, aria, h, y0=0):
    return f'<svg class="sl-svg" viewBox="0 {y0} 500 {h:.0f}" role="img" aria-label="{aria}">{inner}</svg>'


def panel(items, w=500, h=230, cols=2, scale=0.46, cap_fs=16, ih=470):
    """grid graf kecil: items = [(caption, inner_svg)] dilukis dalam 500x470 lalu dikecilkan."""
    o = ''
    cw = w / cols
    rows = (len(items) + cols - 1) // cols
    for k, (cap, inner) in enumerate(items):
        r_, q = divmod(k, cols)
        x0 = q * cw + (cw - 500 * scale) / 2
        y0 = r_ * h
        o += f'<g transform="translate({x0:.1f},{y0 + 6:.1f}) scale({scale})">{inner}</g>' + (GF.T(q * cw + cw / 2, y0 + ih * scale + 18, cap, TX, cap_fs) if cap else '')
    return o, rows * h - (h - ih * scale - 30)


# =====================================================================
# 5.1.1 GRAF DAN DARJAH
# =====================================================================
s = '5.1.1'
c = COL[s]
Vd = {'A': (110, 110), 'B': (330, 90), 'C': (420, 260), 'D': (240, 300), 'E': (90, 330)}
o = gdraw(Vd, [ed('AB'), ed('BC'), ed('CD'), ed('DA'), ed('DE'), ed('AE')])
o += GF.rv(GF.L((150, 60), (128, 96), AM, 2) + GF.T(160, 48, 'Vertex', AM, 17) + GF.L((280, 140), (240, 125), AM, 2) + GF.T(300, 150, 'Edge', AM, 17))
S(s, 'CONCEPT', 'Networks as graphs',
  p('The relationship between a group of computers and related devices, that is a computer network, enables information to be searched, used and shared easily.')
  + de(s, 'In graph theory, a graph is interpreted as a series of dots which are either related or not related to one another through lines. The dots are known as <b>vertices</b> and the line that relates two vertices is an <b>edge</b>.')
  + p('Graphs are also often used to represent a network. A network is a part of a graph in which the vertices and edges have their own characteristics.'),
  stack(SVh(o, 'Graph with vertices and edges', 300, 40), table(['Network', 'Vertex', 'Edge'], [['Land transportation', 'Areas, towns, cities or buildings', 'Roads, highways or railway tracks'], ['Social', 'Individuals, groups or organisations', 'Types of relationships such as friends or family']], c, 15)))

S(s, 'DEFINITION', 'Graph notation, degree and simple graphs',
  de(s, f'The graph notation is a set of ordered pairs, {i("G")} = ({i("V")}, {i("E")}), where {i("V")} is the set of vertices and {i("E")} is the set of edges that connect a pair of vertices.')
  + bul(s, [f'{i("V")} = {{{i("v")}₁, {i("v")}₂, {i("v")}₃, …, {i("v")}<sub>{i("n")}</sub>}}', f'{i("E")} = {{({i("a")}₁, {i("b")}₁), ({i("a")}₂, {i("b")}₂), …}}; {i("a")} and {i("b")} are a pair of vertices.',
            f'The degree, {i("d")}, is the number of edges that connect a vertex to other vertices.'])
  + formula(f'Σ{i("d")}({i("v")}) = 2{i("E")}', c)
  + p('The sum of degrees of a graph is twice the number of edges.'),
  stack(work([('Simple graph', ['A simple graph is a graph that does not contain any loops or multiple edges.'])], s, 1, 19),
        table(['Symbol', 'Meaning'], [[i('G'), 'Graph'], [i('v'), 'Vertex'], [i('e'), 'Edge'], [i('d'), 'Degree'], ['Σ', 'Sum']], c, 18)))

V1 = {'1': (80, 90), '2': (80, 290), '3': (230, 190), '4': (380, 190), '5': (450, 70), '6': (450, 310)}
E1 = ['12', '13', '23', '34', '45', '46', '56']
deg1 = {v: sum(e.count(v) for e in E1) for v in V1}
assert sum(deg1.values()) == 2 * len(E1) == 14
S(s, 'EXAMPLE 1', 'Set of vertices, set of edges and sum of degrees',
  p(f'Based on the simple graph on the side, determine (a) {i("V")} and {i("n")}({i("V")}) (b) {i("E")} and {i("n")}({i("E")}) (c) the sum of degrees.')
  + work([('(a)', [f'{i("V")} = {{1, 2, 3, 4, 5, 6}}, {i("n")}({i("V")}) = 6']),
          ('(b)', [f'{i("E")} = {{' + ', '.join(f'({e[0]}, {e[1]})' for e in E1) + '}', f'{i("n")}({i("E")}) = 7']),
          ('(c)', [f'Σ{i("d")}({i("v")}) = 2(7) = 14', ', '.join(f'{i("d")}({v}) = {d}' for v, d in deg1.items())])], s, 1, 18)
  + note('The edge for the pair of vertices (1, 2) is the same as the pair of vertices (2, 1).', 'Info:'),
  SVh(gdraw(V1, [ed(e) for e in E1]), 'Simple graph with 6 vertices and 7 edges', 380, 20))

Va = {'1': (60, 80), '2': (200, 60), '3': (200, 220), '4': (60, 240), '5': (130, 380)}
Ea = ['12', '23', '34', '41', '13', '35']
Vb = {'A': (60, 70), 'B': (190, 70), 'C': (190, 230), 'D': (60, 230), 'E': (60, 390), 'F': (190, 390)}
Eb = ['AB', 'BC', 'CD', 'DA', 'AC', 'DE', 'EF', 'CF']
o = f'<g transform="translate(10,0)">{gdraw(Va, [ed(e) for e in Ea])}</g><g transform="translate(250,0)">{gdraw(Vb, [ed(e) for e in Eb])}</g>' + GF.T(140, 440, '(a)', TX, 18) + GF.T(375, 440, '(b)', TX, 18)
S(s, 'EXAMPLE 2', 'Number of vertices, edges and degrees',
  p('State the number of vertices, edges and the sum of degrees of the simple graphs on the side.')
  + work([('(a)', ['Vertices = 5', 'Edges = 6', 'Sum of degrees = 2 × edges = 2 × 6 = 12']), ('(b)', ['Vertices = 6', 'Edges = 8', 'Sum of degrees = 2 × edges = 2 × 8 = 16'])], s, 2, 19),
  SVh(o, 'Two simple graphs', 460))

Vm = {'A': (90, 120), 'B': (300, 90), 'C': (400, 280), 'D': (130, 320)}
Em = [ed('AB', k=24, w='e₁'), ed('AB', k=-24, w='e₂'), ed('BC', k=22, w='e₃'), ed('BC', k=-22, w='e₄'), ed('CD', w='e₅'), ed('BD', w='e₆'), ed('AD', w='e₇'), dict(a='D', loop=135, w='e₈')]
S(s, 'CONCEPT', 'Multiple edges and loops',
  table(['Multiple edges', 'Loop'], [['Involves two vertices.', 'Involves one vertex.'], ['The relationship between two vertices is shown by more than one edge.', 'An edge in the form of a curve or circle that returns to the original vertex.'],
                                       ['The sum of degrees is twice the number of edges.', 'The degree of each loop is two.']], c, 17, False)
  + p(f'The graph on the side is written in the form of a set of ordered pairs, {i("G")}({i("V")}, {i("E")}):')
  + bul(s, [f'{i("V")} = {{A, B, C, D}}', f'{i("E")} = {{(A, B), (A, B), (B, C), (B, C), (C, D), (B, D), (A, D), (D, D)}}'])
  + note('The pair of vertices of a loop is in the form (a, a). The pairs of vertices of multiple edges are in the form (a, b) and (a, b).', 'Tips:'),
  SVh(gdraw(Vm, Em), 'Graph with multiple edges and loops', 400, 20))

V3 = {'P': (90, 100), 'Q': (330, 80), 'R': (430, 260), 'S': (250, 360), 'T': (80, 300)}
E3 = [ed('PQ', k=22), ed('PQ', k=-22), ed('QR'), ed('RS'), dict(a='S', loop=90), ed('ST'), ed('TP'), ed('QT')]
deg3 = {'P': 3, 'Q': 4, 'R': 2, 'S': 4, 'T': 3}
assert sum(deg3.values()) == 16
S(s, 'EXAMPLE 3', 'Graphs with loops and multiple edges',
  p(f'The diagram on the side shows a graph that has loops and multiple edges. State (a) {i("V")} and {i("n")}({i("V")}) (b) {i("E")} and {i("n")}({i("E")}) (c) the sum of degrees.')
  + work([('(a)', [f'{i("V")} = {{P, Q, R, S, T}}, {i("n")}({i("V")}) = 5']),
          ('(b)', [f'{i("E")} = {{(P, Q), (P, Q), (Q, R), (R, S), (S, S), (S, T), (T, P), (Q, T)}}', f'{i("n")}({i("E")}) = 8']),
          ('(c)', ['Vertex P = 3, Q = 4, R = 2, S = 4, T = 3', 'Sum of degrees = 16'])], s, 1, 18),
  stack(SVh(gdraw(V3, E3), 'Graph P Q R S T with a loop at S and multiple edges PQ', 430, 20), note('The degree of each loop is two, that is a clockwise and an anticlockwise turn.', 'Tips:')))

V4 = {'1': (50, 70), '2': (200, 70), '3': (50, 250), '4': (130, 370), '5': (225, 270)}
E4 = ['12', '13', '24', '34', '45', '25']
V5 = {'P': (70, 100), 'Q': (210, 100), 'R': (210, 300), 'S': (70, 300)}
E5 = [dict(a='P', loop=-135), ed('PQ'), ed('QR', k=20), ed('QR', k=-20), ed('RS'), ed('SP'), dict(a='S', loop=135)]
o = f'<g transform="translate(10,0)">{gdraw(V4, [ed(e) for e in E4])}</g><g transform="translate(240,0)">{GF.rv(gdraw(V5, E5))}</g>' + GF.T(140, 445, 'Example 4', TX, 17) + GF.T(380, 445, 'Example 5', TX, 17)
S(s, 'EXAMPLE 4 – 5', 'Drawing graphs based on set V and set E',
  p('<b>EXAMPLE 4</b> Draw a simple graph according to the given information.')
  + bul(s, [f'{i("V")} = {{1, 2, 3, 4, 5}}', f'{i("E")} = {{(1, 2), (1, 3), (2, 4), (3, 4), (4, 5), (2, 5)}}'])
  + p('<b>EXAMPLE 5</b> Draw a graph with multiple edges and loops according to the given information.')
  + bul(s, [f'{i("V")} = {{P, Q, R, S}}', f'{i("E")} = {{(P, P), (P, Q), (Q, R), (Q, R), (R, S), (S, P), (S, S)}}'])
  + note('Draw all the vertices first, then connect each pair of vertices in set E.', 'Tips:'),
  SVh(o, 'Graph drawn from set V and set E', 460))

assert sum([3, 3, 2, 1, 2]) == 11 and sum([2, 3, 1, 2, 3, 1]) == 12
S(s, 'EXAMPLE 6', 'Can the graph be drawn?',
  p('The sum of degrees of a graph is twice the number of edges. Hence, the sum of degrees must be an even number.')
  + p('<b>EXAMPLE 6</b> Determine whether a graph can be drawn for the given degrees. (a) 3, 3, 2, 1, 2 (b) 2, 3, 1, 2, 3, 1')
  + work([('(a)', ['Sum of degrees = 3 + 3 + 2 + 1 + 2 = 11', 'The graph cannot be drawn because the sum of degrees is odd.']),
          ('(b)', ['Sum of degrees = 2 + 3 + 1 + 2 + 3 + 1 = 12', 'The graph can be drawn because the sum of degrees is even.'])], s, 1, 19),
  SVh(GF.rv(gdraw({'A': (80, 90), 'B': (240, 60), 'C': (400, 110), 'D': (90, 290), 'E': (250, 320), 'F': (410, 290)},
                  [ed('AB'), ed('BC'), ed('BE'), ed('CF'), ed('EF'), ed('DE')])) + GF.T(250, 390, 'An example of a graph for (b): degrees 1, 3, 2, 1, 3, 2', TX, 15), 'Example graph for degrees 2, 3, 1, 2, 3, 1', 410, 20))

# =====================================================================
# 5.1.2 GRAF TERARAH DAN BERPEMBERAT
# =====================================================================
s = '5.1.2'
c = COL[s]
Vt = {'A': (90, 110), 'B': (330, 90), 'C': (380, 300), 'D': (110, 320)}
Et = [ed('AB', d=1), ed('CB', d=1), ed('CD', d=1), ed('AD', d=1), ed('AC', d=1)]
S(s, 'DEFINITION', 'Directed graph and undirected graph',
  de(s, 'A directed graph is a graph in which the edges that connect two vertices are marked with the direction of the relationship.')
  + bul(s, ['Edge AB: vertex A is the initial vertex, vertex B is the terminal vertex.', 'Edge CB: vertex C is the initial vertex, vertex B is the terminal vertex.'])
  + p('An undirected graph is a simple graph or a graph with loops and multiple edges that is drawn without marking the direction on the edges.')
  ,
  stack(SVh(gdraw(Vt, Et), 'Directed graph A B C D', 300, 70), note(f'{i("d")}<sub>in</sub>(A): the number of edges coming into vertex A; {i("d")}<sub>out</sub>(A): the number of edges going out of vertex A.', 'Info:'),
        table(['Vertex', 'A', 'B', 'C', 'D'], [[f'{i("d")}<sub>in</sub>', '0', '2', '1', '2'], [f'{i("d")}<sub>out</sub>', '3', '0', '2', '0']], c, 18)))

Vu = {'A': (60, 60), 'B': (200, 60), 'C': (200, 200), 'D': (60, 200)}
S(s, 'CONCEPT', 'Differences between undirected graphs and directed graphs',
  table(['', 'Undirected graph', 'Directed graph'],
        [['Set', f'{i("V")} = {{A, B, C, D}}<br>{i("E")} = {{(A, B), (A, C), (B, C), (C, D)}}', f'{i("V")} = {{A, B, C, D}}<br>{i("E")} = {{(B, A), (C, A), (B, C), (D, C)}}'],
         ['Writing', 'The position of the pair of vertices is free. (A, B) or (B, A) can represent edge AB.', 'The position of the pair of vertices follows the direction on the edge. (B, A) and (A, B) represent different edges.'],
         ['Degree', f'{i("d")}(A) = 2, {i("d")}(B) = 2, {i("d")}(C) = 3, {i("d")}(D) = 1; Σ{i("d")} = 8', f'{i("d")}<sub>in</sub>(A) = 2, {i("d")}<sub>out</sub>(A) = 0; … Σ{i("d")} = 8']], c, 15, False),
  SVh(f'<g transform="translate(10,0)">{gdraw(Vu, [ed("AB"), ed("AC"), ed("BC"), ed("CD")])}</g><g transform="translate(250,0)">{gdraw(Vu, [ed("BA", d=1), ed("CA", d=1), ed("BC", d=1), ed("DC", d=1)])}</g>'
      + GF.T(140, 260, 'Undirected graph', TX, 16) + GF.T(380, 260, 'Directed graph', TX, 16), 'Undirected graph and directed graph', 280, 20))

S(s, 'CONCEPT', 'Weighted graphs and unweighted graphs',
  table(['', 'Weighted graph', 'Unweighted graph'],
        [['Type of graph', 'Directed graph and undirected graph', 'Directed graph and undirected graph'], ['Edge', 'Given values or weights', 'No values or weights stated'],
         ['Example', 'The distance between two cities, the time taken for a movement, the value of current in an electric circuit, cost', 'The hierarchy of positions in an organisation chart, flow maps, tree maps, bubble maps']], c, 16, False)
  + note('A weight is the value given to each edge, for example distance, time or cost.', 'Reminder:'),
  SVh(gdraw({'Ipoh': (90, 90), 'Taiping': (400, 90), 'Kuala Kangsar': (250, 300)}, [ed('Ipoh-Taiping', w='88 km'), ed('Ipoh-Kuala Kangsar', w='50 km'), ed('Kuala Kangsar-Taiping', w='38 km')], r=0, fs=16).replace('r="0"', 'r="0"')
      + ''.join(f'<rect x="{x - 62}" y="{y - 18}" width="124" height="36" rx="12" fill="#0E1626" stroke="{TR}" stroke-width="2.5"/>' + GF.T(x, y, n, TX, 15) for n, (x, y) in {'Ipoh': (90, 90), 'Taiping': (400, 90), 'Kuala Kangsar': (250, 300)}.items()),
      'Weighted graph of distances between three towns', 360, 20))

V7 = {'P': (80, 110), 'Q': (260, 70), 'R': (420, 170), 'S': (240, 260), 'T': (400, 360), 'U': (80, 340)}
E7 = [ed('PQ', d=1), ed('QR', d=1), ed('PS', d=1), ed('SR', d=1), ed('ST', d=1), ed('TR', d=1)]
S(s, 'EXAMPLE 7', 'Drawing directed graphs',
  p(f'Draw a directed graph according to the given information. {i("V")} = {{P, Q, R, S, T, U}}, {i("E")} = {{(P, Q), (Q, R), (P, S), (S, R), (S, T), (T, R)}}')
  + table(['Pair of vertices', '(P, Q)', '(Q, R)', '(P, S)', '(S, R)', '(S, T)', '(T, R)'], [['Direction', 'P to Q', 'Q to R', 'P to S', 'S to R', 'S to T', 'T to R']], c, 15)
  + note('Vertex U exists in set V but not in set E. This means that vertex U is not related to the other vertices and is known as an <b>isolated vertex</b>.', 'Info:'),
  stack(SVh(GF.rv(gdraw(V7, E7)), 'Directed graph P Q R S T with isolated vertex U', 360, 50),
        table(['Vertex', 'P', 'Q', 'R', 'S', 'T', 'U'], [[f'{i("d")}<sub>in</sub>', '0', '1', '3', '1', '1', '0'], [f'{i("d")}<sub>out</sub>', '2', '1', '0', '2', '1', '0']], c, 16)))

V8 = {'v₁': (60, 220), 'v₂': (200, 80), 'v₃': (220, 340), 'v₄': (360, 250), 'v₅': (450, 90)}
E8 = [ed('v₁-v₂', d=1, w='600 m'), ed('v₁-v₃', d=1, w='800 m', off=-15), ed('v₂-v₃', d=1, w='500 m'), ed('v₂-v₅', d=1, w='700 m'), ed('v₃-v₄', d=1, w='600 m', off=-15), ed('v₂-v₄', d=1, w='900 m'), ed('v₄-v₅', d=1, w='400 m', off=-15)]
paths = {'v₁ → v₂ → v₅': 600 + 700, 'v₁ → v₂ → v₃ → v₄ → v₅': 600 + 500 + 600 + 400, 'v₁ → v₃ → v₄ → v₅': 800 + 600 + 400, 'v₁ → v₂ → v₄ → v₅': 600 + 900 + 400}
assert min(paths.values()) == 1300 and max(paths.values()) == 2100
S(s, 'EXAMPLE 8', 'Directed and weighted graphs',
  p('The diagram on the side shows Hana\'s choices of one-way routes for her running training. Vertex v₁ is the starting point and vertex v₅ is the end point. Determine')
  + bul(s, ['(a) the shortest one-way route distance, from v₁ to v₅.', '(b) the longest one-way route distance, from v₁ to v₅.', '(c) the vertices that need to be passed if the running distance is between 1.5 km and 2.0 km.'])
  + work([('Solution', ['(a) v₁ → v₂ → v₅ = (600 + 700) m = 1 300 m = 1.3 km', '(b) v₁ → v₂ → v₃ → v₄ → v₅ = (600 + 500 + 600 + 400) m = 2 100 m = 2.1 km',
                            '(c) v₁, v₃, v₄, v₅ (1.8 km) and v₁, v₂, v₄, v₅ (1.9 km)'])], s, 1, 17),
  SVh(gdraw(V8, E8, fs=15, wfs=14), 'Directed weighted graph of running routes', 400, 20))

# =====================================================================
# 5.1.3 SUBGRAF DAN POKOK
# =====================================================================
s = '5.1.3'
c = COL[s]
VG = {'P': (110, 110), 'Q': (370, 110), 'R': (370, 330), 'S': (110, 330)}
EG = [ed('PQ', w='e₁'), dict(a='Q', loop=-45, w='e₂'), ed('PS', w='e₃', off=-15), ed('QR', w='e₄'), ed('RS', w='e₅')]
r1 = gz({'P': VG['P'], 'S': VG['S']}, [ed('PS', w='e₃', off=-15)])
r2 = gz({'P': VG['P'], 'Q': VG['Q']}, [dict(a='P', loop=-135, w='e₂'), ed('PQ', w='e₁')])
r3 = gz({'Q': VG['Q'], 'R': VG['R'], 'S': VG['S']}, [ed('QR', w='e₄'), ed('RS', w='e₃')])
o, h = panel([('Graph G', gz(VG, EG)), ('Diagram 1', r1), ('Diagram 2', r2), ('Diagram 3', r3)], h=210, ih=400)
S(s, 'DEFINITION', 'Subgraph',
  de(s, 'A subgraph is a part or the whole of a graph that is redrawn without changing the original positions of the vertices and edges.')
  + p(f'A graph {i("H")} is said to be a subgraph of graph {i("G")} if')
  + bul(s, [f'the vertices and edges of graph {i("H")} are subsets of the vertices and edges of graph {i("G")}, and', f'the pair of vertices of each edge of graph {i("H")} is the same as the edge of graph {i("G")}.'])
  + note('Every graph is a subgraph of itself.', 'Info:'),
  SVh(gdraw(VG, EG) + GF.T(240, 400, 'Graph G', TX, 18), 'Graph G', 420, 20))

S(s, 'EXAMPLE 9', 'Identifying subgraphs',
  p(f'Determine whether Diagram 1, Diagram 2 and Diagram 3 are subgraphs of graph {i("G")}.')
  + work([('Solution', ['Diagram 1: Yes, because the pair of vertices for edge e₃ is the same.', 'Diagram 2: No, because the position of loop e₂ is not at vertex P.', 'Diagram 3: No, because the edge that connects vertex R and vertex S is e₅, not e₃.'])], s, 1, 18),
  SVh(o, 'Graph G and three diagrams', h))

S(s, 'DEFINITION', 'Tree',
  de(s, 'A tree of a graph is a subgraph of the graph with the following characteristics:')
  + steps(s, ['A simple graph, that is without loops or multiple edges.', 'All the vertices must be connected and each pair of vertices is connected by one edge only.', 'Number of edges = number of vertices − 1'])
  + note('A family tree chart is an example of a tree.', 'Info:'),
  stack(SVh(f'<g transform="translate(10,0)">{gdraw({"A": (60, 60), "B": (200, 60), "C": (130, 180), "D": (60, 300), "E": (200, 300)}, [ed("AC"), ed("BC"), ed("CD"), ed("CE")])}</g>'
            f'<g transform="translate(250,0)">{gdraw({"A": (60, 60), "B": (200, 60), "C": (130, 180), "D": (60, 300), "E": (200, 300)}, [ed("AC"), ed("BC"), ed("CD"), ed("DE"), ed("BE", k=-40)])}</g>'
            + GF.T(140, 350, 'Diagram 1: tree', GR, 16) + GF.T(380, 350, 'Diagram 2: not a tree', PK, 16), 'Tree and not a tree', 370),
        p('Diagram 1: vertices = 5, edges = 4. Diagram 2: vertices = 5, edges = 5; vertex B and vertex E can be connected in two ways.')))

pos6 = {'P': (60, 60), 'Q': (220, 60), 'R': (380, 60), 'S': (380, 300), 'T': (220, 300), 'U': (60, 300)}
ga = gz(pos6, [ed('PQ'), ed('QR'), ed('RS'), ed('ST'), ed('TU'), ed('UP'), ed('QT')])
gb = gz(pos6, [ed('PQ'), ed('QR'), ed('QT'), ed('TS'), ed('TU')])
gc = gz(pos6, [ed('PU'), ed('UT'), ed('TS'), ed('SR'), ed('RQ')])
gd = gz(pos6, [ed('PQ'), ed('QU'), ed('US')])
o, h = panel([('(a)', ga), ('(b)', gb), ('(c)', gc), ('(d)', gd)], h=190, ih=360)
S(s, 'EXAMPLE 10', 'Identifying trees',
  p('Identify whether the diagrams on the side are trees or not trees. Give your justification.')
  + work([('Solution', ['(a) Not a tree. Vertices = 6, edges = 7. Each pair of vertices can be connected in various ways.', '(b) Tree. Vertices = 6, edges = 5. Each pair of vertices is connected by one edge only.',
                            '(c) Tree. Vertices = 6, edges = 5. Each pair of vertices is connected by one edge only.', '(d) Not a tree. Vertices = 6, edges = 3. Vertex R and vertex T are not connected to other vertices.'])], s, 1, 18),
  SVh(o, 'Four diagrams to identify', h))

G12 = {'A': (70, 80), 'B': (250, 60), 'C': (420, 120), 'D': (330, 320), 'E': (110, 300)}
E12 = ['AB', 'BC', 'CD', 'DE', 'EA', 'BE', 'BD']
t1 = [ed('AB'), ed('BC'), ed('BD'), ed('BE')]
t2 = [ed('EA'), ed('AB'), ed('BC'), ed('CD')]
o, h = panel([('Graph: vertices = 5, edges = 7', gz(G12, [ed(e) for e in E12])), ('Tree (i)', gz(G12, t1)), ('Tree (ii)', gz(G12, t2))], h=200, ih=360)
S(s, 'EXAMPLE 11 – 12', 'Drawing trees',
  p('<b>EXAMPLE 11</b> Draw a tree with the given information: (a) vertices = 6 (b) edges = 4.')
  + work([('', ['(a) Vertices = 6, so edges = 6 − 1 = 5', '(b) Edges = 4, so vertices = 4 + 1 = 5'])], s, 1, 19)
  + p('<b>EXAMPLE 12</b> Draw two trees based on the given graph.')
  + work([('Solution', ['Vertices = 5, edges = 7', 'A tree must have 5 − 1 = 4 edges, so 3 edges need to be removed without disconnecting any vertex.'])], s, 1, 19)
  ,
  SVh(o, 'Graph and two trees', h))

W13 = {'P': (70, 200), 'Q': (220, 60), 'R': (420, 90), 'S': (400, 330), 'T': (200, 330)}
E13 = [('PQ', 18), ('PT', 24), ('QR', 9), ('QT', 13), ('RS', 11), ('RT', 16), ('ST', 20)]
keep = {'QR', 'RS', 'QT', 'PQ'}
assert sum(w for e, w in E13 if e in keep) == 51
o, h = panel([('Weighted graph', gz(W13, [ed(e, w=w, off=-15 if e == 'QT' else 15) for e, w in E13])), ('Minimum weight tree', gz(W13, [ed(e, w=w, off=-15 if e == 'QT' else 15) for e, w in E13 if e in keep]))], h=230, scale=0.48, ih=380)
S(s, 'EXAMPLE 13', 'Tree with the minimum total weight',
  p('The diagram on the side shows an undirected and weighted graph. Draw a tree with the minimum total weight.')
  + work([('Step 1', ['Vertices = 5, edges = 7. A tree needs 4 edges, so 3 edges need to be removed.']),
          ('Step 2', ['Remove the edges with the highest weights without disconnecting any vertex: PT (24), ST (20) and RT (16).', 'Edge RT is removed because Q, R and T are already connected by QR and QT.']),
          ('Step 3', ['The resulting graph is a tree.', 'Minimum total weight = 9 + 11 + 13 + 18 = 51'])], s, 1, 17),
  SVh(o, 'Weighted graph and minimum weight tree', h))

# =====================================================================
# 5.1.4 RANGKAIAN DAN PENYELESAIAN MASALAH
# =====================================================================
s = '5.1.4'
c = COL[s]
S(s, 'EXAMPLE 14', 'Representing information in the form of networks',
  p('A network is a unique form of graph and can be used to represent information that overlaps or intersects. A network drawn in graphic form enables the relationships in the information to be understood easily.')
  + bul(s, ['<b>Transportation network</b>: the weights can represent distance, travel time or travel cost. An example of a navigation system is GPS.',
            '<b>Social network</b>: used for job opportunities, business, socialising, education and social media.'])
  + note('Use social networks carefully and in moderation so that you are not distracted, deceived or cheated.', 'Smart Mind:'),
  work([('EXAMPLE 14', ['Three routes from Seremban to Port Dickson: route P (32 km, 45 minutes), route Q (35 km, 35 minutes) and route R (38 km, 40 minutes). Why does route P take the longest time even though its distance is the shortest?']),
        ('Solution', ['Route P may pass through congested town areas with more traffic lights and road users compared to the other routes.'])], s, 1, 18))

minat = [('Edmund', 'Badminton', 'Chess'), ('Azwan', 'Football', 'Sepak takraw'), ('Rajan', 'Chess', 'Football'), ('Aina', 'Chess', 'Netball'), ('Maria', 'Badminton', 'Netball'), ('Jenny', 'Netball', 'Volleyball')]
VS = {'Chess': (250, 70), 'Football': (420, 170), 'Sepak takraw': (440, 360), 'Badminton': (80, 170), 'Netball': (150, 360), 'Volleyball': (300, 430)}
ES = [dict(a=a, b=b, w=n, wc=TX) for n, a, b in minat]
o = gdraw(VS, ES, r=0, wfs=14)
o += ''.join(f'<rect x="{x - 58}" y="{y - 17}" width="116" height="34" rx="12" fill="#0E1626" stroke="{PU}" stroke-width="2.5"/>' + GF.T(x, y, n, TX, 14) for n, (x, y) in VS.items())
S(s, 'EXAMPLE 15', 'Converting tables into networks',
  p('The table shows the data of six pupils and the two types of games they are interested in. Convert the given information into the form of a network.')
  + table(['Pupil\'s name', 'Game'], [[n, f'{a}, {b}'] for n, a, b in minat], c, 16)
  + note('Let the vertices be the types of games and the edges represent the names of the pupils. Choose the information that does not intersect as edges.', 'Tips:'),
  SVh(GF.rv(o), 'Network of games and pupils', 460, 10))

tix = [('Bus', '9 hours', 'RM60 – RM70', 'Adults only: ticket price per person'), ('Train (sleeper)', '16 hours', 'Children RM30 – RM36, adults RM48 – RM54', ''), ('Train (without sleeper)', '16 hours', 'Children RM25, adults RM42', ''), ('Car', '8 hours', 'RM130 (per car)', '')]
assert 2 * 48 + 2 * 30 > 130 and 2 * 42 + 2 * 25 > 130 and 48 - 42 == 6
S(s, 'EXAMPLE 16', 'Solving problems involving networks',
  p('The table on the side shows the public transport options, estimated travel time and estimated cost from Kuala Lumpur to Kota Bharu. Determine the type of transport that should be chosen in the following situations. Give your justification.')
  + bul(s, ['(a) A journey involving one adult without time constraints.', '(b) A journey involving one adult with time constraints.', '(c) A journey involving two adults and two children.'])
  , stack(table(['Transport', 'Time', 'Estimated cost'], [[a, b, cc] for a, b, cc, _ in tix], c, 15), work([('Solution', ['(a) The train with sleeper facilities because its cost differs by only RM6 compared to without a sleeper, and it is cheaper than driving a car.',
                            '(b) The bus because it saves more time than the train and passengers can rest throughout the journey.',
                            '(c) The car, because RM130 is cheaper than the train fare for four people (at least 2 × RM42 + 2 × RM25 = RM134).'])], s, 1, 15)))

VF = {'Kuala Lumpur': (90, 170), 'Kuching': (300, 330), 'Miri': (360, 170), 'Labuan': (390, 60), 'Kota Kinabalu': (460, 120) }
VF = {'KL': (80, 220), 'KCH': (250, 380), 'MYY': (290, 270), 'LBU': (320, 70), 'BKI': (420, 170)}
EF = [ed('KL-KCH'), ed('KL-MYY'), ed('KL-BKI'), ed('KL-LBU'), ed('LBU-BKI'), ed('KCH-MYY'), ed('MYY-BKI')]
lab = {'KL': 'Kuala Lumpur', 'KCH': 'Kuching', 'MYY': 'Miri', 'LBU': 'Labuan', 'BKI': 'Kota Kinabalu'}
o = gdraw(VF, EF, r=0) + ''.join(f'<rect x="{x - 56}" y="{y - 17}" width="112" height="34" rx="12" fill="#0E1626" stroke="{PU}" stroke-width="2.5"/>' + GF.T(x, y, lab[n], TX, 13) for n, (x, y) in VF.items())
S(s, 'EXAMPLE 17', 'Flight network',
  p('The diagram on the side shows the domestic flight routes of a private airline in Malaysia.')
  + bul(s, ['(a) Encik Joshua works in Kuala Lumpur. He wants to visit his family in Kota Kinabalu. State the best flight route that can be chosen.', '(b) What are the advantages and disadvantages of the flight options in answer (a)?'])
  + work([('Solution', ['(a) A direct flight from Kuala Lumpur to Kota Kinabalu, or from Kuala Lumpur to Labuan and then to Kota Kinabalu.',
                            '(b) A direct flight can save travel time and cost. A flight through Labuan takes a longer time and the cost may also be higher.'])], s, 1, 17),
  SVh(o, 'Domestic flight network', 400, 20))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'teorigraf', 'slides_en.js')
HEAD = '/* Nota Bab 5 ikut buku teks Matematik T4 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
