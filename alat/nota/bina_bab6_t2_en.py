"""Bab 6 T2 Bentuk 3D (ENGLISH / DLP): terjemahan nota BM (bina_bab6_t2.py)."""
import os, math, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
import pepejal as G

SUBS = [{"no": "6.1", "name": "Geometric Properties of Three-Dimensional Shapes", "col": "#2DD4BF"},
        {"no": "6.2", "name": "Nets of Three-Dimensional Shapes", "col": "#A78BFA"},
        {"no": "6.3", "name": "Surface Area of Three-Dimensional Shapes", "col": "#FB923C"},
        {"no": "6.4", "name": "Volume of Three-Dimensional Shapes", "col": "#38BDF8"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()

# ---------- pembantu teks ----------
j, t, s_, p_, l_ = '<i>r</i>', '<i>h</i>', '<i>s</i>', '<i>l</i>', '<i>w</i>'
PI = 'π'


def fr(a, b):
    return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'


P7 = fr(22, 7); TIGA = fr(1, 3); SEP = fr(1, 2)


def sq(x):
    return f'√<span style="display:inline-block;border-top:2px solid currentColor;padding:2px 3px 0;line-height:1.15">{x}</span>'


def hd(x, c):
    return f'<div style="font-weight:800;font-size:20px;color:{c};margin:2px 0 -6px">{x}</div>'


def pen(sub, items, label=True):
    return (p('<b>Solution:</b>') if label else '') + steps(sub, items)


def work(blocks, sub, cols=1, fs=19):
    c = COL[sub]
    out = []
    for lb, lines in blocks:
        inner = ''.join(f'<div class="rv">{ln}</div>' for ln in lines)
        out.append(f'<div>{f"<b style=\"color:{c}\">{lb}</b> " if lb else ""}{inner}</div>')
    return ('<div style="width:100%;align-self:flex-start;background:#131C2E;border:1px solid #22304A;border-radius:22px;padding:18px 22px;'
            + ('display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;' if cols == 2 else 'display:flex;flex-direction:column;gap:10px;')
            + f'font-size:{fs}px;line-height:1.5">' + ''.join(out) + '</div>')


def formula(html, c):
    return f'<div style="display:inline-block;margin:6px 0;padding:10px 18px;border:2px solid {c};border-radius:14px;background:#131C2E;font-size:21px;font-weight:700">{html}</div>'


def stack(*xs):
    return '<div style="width:100%;display:flex;flex-direction:column;gap:12px">' + ''.join(xs) + '</div>'


def table(head, rows, c, fs=19):
    th = ''.join(f'<th style="padding:9px 12px;text-align:left;font-size:17px;color:{c};border-bottom:2px solid #22304A">{h}</th>' for h in head)
    tb = ''.join('<tr>' + ''.join(f'<td style="padding:8px 12px;font-size:{fs}px;font-weight:600;border-bottom:1px solid #22304A;vertical-align:top">{x}</td>' for x in r) + '</tr>' for r in rows)
    return f'<div class="sl-table" style="width:100%"><table style="width:100%;border-collapse:collapse;background:#131C2E"><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'


def num(x, d=2):
    v = round(x + 1e-9, d)
    t_ = f'{v:,.{d}f}'.rstrip('0').rstrip('.') if d else f'{v:,.0f}'
    return t_.replace(',', ' ')


# ---------- pembantu rajah ----------
_T0 = G.T


def _T(x, y, t_, *a, **k):
    return _T0(x, y, str(t_).replace('<i>', '<tspan font-style="italic">').replace('</i>', '</tspan>'), *a, **k)


G.T = _T


def cub_lab(S_, tp, tl, tt, col=TX, size=17):
    v = max(range(4), key=lambda i: S_.P[i][1])
    o = ''
    for n in ((v + 1) % 4, (v + 3) % 4):
        o += S_.lab(v, n, tp if {v, n} in ({0, 1}, {2, 3}) else tl, col, size)
    side = min(((v + 1) % 4, (v + 3) % 4), key=lambda i: S_.P[i][0])
    far = max(((v + 1) % 4, (v + 3) % 4), key=lambda i: S_.P[i][0])
    return o + S_.lab(far, far + 4, tt, col, size, 30)


T, LINE, POLY, PATH, CIRC, ELL, DOT, RECT = G.T, G.LINE, G.POLY, G.PATH, G.CIRC, G.ELL, G.DOT, G.RECT
TR, PA, PU, AM, PK, GR, MU3, TX = G.TR, G.PA, G.PU, G.AM, G.PK, G.GR, G.MU3, G.TX


def SV(inner, aria):
    return G.svg(inner, aria)


def rv(x):
    return f'<g class="rv">{x}</g>'


def mid(a, b):
    return ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)


def cen(pts):
    return (sum(x for x, _ in pts) / len(pts), sum(y for _, y in pts) / len(pts))


def arrow(a, b, col=MU3, w=3):
    return LINE(a, b, col, w) + G.PATH(_ah(a, b), 'none', col, w)


def _ah(a, b):
    ang = math.atan2(b[1] - a[1], b[0] - a[0]); L = 13
    p1 = (b[0] - L * math.cos(ang - .45), b[1] - L * math.sin(ang - .45)); p2 = (b[0] - L * math.cos(ang + .45), b[1] - L * math.sin(ang + .45))
    return f'M{p1[0]:.1f} {p1[1]:.1f} L{b[0]:.1f} {b[1]:.1f} L{p2[0]:.1f} {p2[1]:.1f}'


def sector(c, R, a0, a1, col, fillop='33', sw=3):
    """Sektor pusat c, sudut skrin a0→a1 (darjah, 90 = bawah)."""
    x0, y0 = c[0] + R * math.cos(math.radians(a0)), c[1] + R * math.sin(math.radians(a0))
    x1, y1 = c[0] + R * math.cos(math.radians(a1)), c[1] + R * math.sin(math.radians(a1))
    lg = 1 if (a1 - a0) % 360 > 180 else 0
    return f'<path d="M{c[0]:.1f} {c[1]:.1f} L{x0:.1f} {y0:.1f} A{R:.1f} {R:.1f} 0 {lg} 1 {x1:.1f} {y1:.1f} Z" fill="{col}{fillop}" stroke="{col}" stroke-width="{sw}" stroke-linejoin="round"/>'


def tri(a, b, c, col, op='33', sw=3):
    return POLY([a, b, c], f'{col}{op}', col, sw)


def rect(x, y, w, h, col, op='33', sw=3):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{col}{op}" stroke="{col}" stroke-width="{sw}"/>'


def solid(V, Fc, bx, yaw=-32, pitch=22):
    return G.Solid(V, Fc, G.Cam(yaw, pitch), box=bx)


def front_edge(S_, idx):
    """tepi tapak paling hadapan (skrin paling bawah) di antara bucu idx (kitaran)."""
    best = None
    for k in range(len(idx)):
        a, b = idx[k], idx[(k + 1) % len(idx)]
        m_ = mid(S_.P[a], S_.P[b])
        if best is None or m_[1] > best[0][1]:
            best = (m_, a, b)
    return best


def lab_dim(S_, i, k, text, col=TX, size=18, off=24):
    return S_.lab(i, k, text, col, size, off)


def cyl_lab(c, r, h, tj, tt, col=TX):
    top = (c[0], c[1] - h)
    return (LINE(top, (c[0] + r, top[1]), PK, 3) + DOT(top, PK, 5) + T(c[0] + r / 2, top[1] - 16, tj, col, 18)
            + G.DIMLINE((c[0] + r, top[1]), (c[0] + r, c[1]), tt, MU3, 24, 18, -1))


def cone_lab(c, r, h, tj='', tt='', ts='', col=TX):
    A = (c[0], c[1] - h); o = ''
    if tt:
        o += LINE(A, c, PK, 2.5, '7 6') + G.right_angle(c, (-1, 0), (0, -1), MU3, 12) + T(c[0] - 18, c[1] - h / 2, tt, col, 18, 'end')
    if tj:
        o += LINE(c, (c[0] + r, c[1]), PK, 3) + DOT(c, PK, 5) + T(c[0] + r / 2, c[1] + 22, tj, col, 18)
    if ts:
        m_ = mid(A, (c[0] + r, c[1]))
        o += T(m_[0] + 30, m_[1] - 4, ts, col, 18, 'start')
    return o


def sph_lab(c, r, tj, col=TX):
    return LINE(c, (c[0] + r, c[1]), PK, 3) + DOT(c, PK, 5) + T(c[0] + r / 2, c[1] - 16, tj, col, 18)


# =====================================================================
# 6.1 SIFAT GEOMETRI BENTUK TIGA DIMENSI
# =====================================================================
s = '6.1'
c = COL[s]
# rajah: 2D vs 3D
fig = RECT(14, 14, 230, 442) + RECT(256, 14, 230, 442)
fig += T(129, 52, 'Two dimensions', c, 20) + T(371, 52, 'Three dimensions', c, 20)
fig += rect(74, 160, 130, 110, TR, '33', 4) + T(139, 296, 'length', MU3, 17) + T(66, 221, 'width', MU3, 17, 'end')
fig += T(139, 221, 'flat', TX, 16)
V, Fc = G.cuboid(1.5, 1.1, 1.2); cb = solid(V, Fc, (300, 160, 430, 290))
fig += cb.draw(fill=TR, edge=AM) + cub_lab(cb, 'length', 'depth', 'width', MU3, 15)
fig += T(129, 400, 'length, width', TX, 17) + T(371, 400, 'length, width, depth', TX, 16)
S(s, 'CONCEPT', 'Two-dimensional and three-dimensional shapes',
  p('Two-dimensional geometrical shapes like triangles, rectangles and polygons have length and width. Two-dimensional geometrical shapes also have flat surfaces. Three-dimensional shapes have length, width and depth. These shapes have either flat or curved surfaces.')
  + de(s, 'Three-dimensional shapes are formed out of two-dimensional shapes.')
  + note('<b>Two-dimensional shapes</b> do not have volume. <b>Three-dimensional shapes</b> have three basic measurements, that is length, width and height. Three-dimensional shapes have volume.', 'Tips:'),
  SV(fig, 'Two-dimensional rectangle and three-dimensional cuboid'))

# rajah: prisma & piramid
fig = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214)
V, Fc = G.prism_x([(0, 0), (0, 2), (1.75, 1)], 3.2); pr = solid(V, Fc, (70, 52, 340, 212), -38, 20)
fig += pr.draw(fill=TR, edge=AM, hl=[0, 1], hlcol=PA)
for fi in (0, 1):
    if pr.vis[fi]:
        q = cen([pr.P[k] for k in Fc[fi]]); fig += T(q[0], q[1], 'base', TX, 15)
fig += T(420, 110, 'Prism', c, 20) + T(420, 140, 'base: triangle', MU3, 15) + T(420, 162, '(two bases)', MU3, 15)
V, Fc = G.pyramid([(0, 0), (2, 0), (2, 2), (0, 2)], 1.9); py = solid(V, Fc, (90, 282, 330, 436), -30, 18)
fig += py.draw(fill=TR, edge=AM) + G.DOT(py.P[4], PK, 7) + T(py.P[4][0], py.P[4][1] - 22, 'apex', PK, 17)
bq = cen([py.P[k] for k in range(4)]); fig += T(bq[0], bq[1] + 4, 'base', TX, 15)
fig += T(420, 340, 'Pyramid', c, 20) + T(420, 370, 'base: quadrilateral', MU3, 15) + T(420, 392, '(one base)', MU3, 15)
S(s, 'CONCEPT', 'Geometric properties of prisms and pyramids',
  hd('Prism', c)
  + bul(s, ['Two flat bases that are polygons which are congruent and parallel.', 'Flat surfaces with the other faces rectangular shaped.', 'Uniform cross section.'])
  + hd('Pyramid', c)
  + bul(s, ['One flat base that is polygon shaped.', 'The other sides are triangular shaped that meet at the apex.'])
  + note('Congruent means an object that has the same size and shape. The pyramid and prism are named according to the shape of their base.'),
  SV(fig, 'Triangular prism with two bases and square-based pyramid with an apex'))

# rajah: silinder, kon, sfera
fig = RECT(14, 14, 150, 442) + RECT(175, 14, 150, 442) + RECT(336, 14, 150, 442)
fig += T(89, 50, 'Cylinder', c, 20) + T(250, 50, 'Cone', c, 20) + T(411, 50, 'Sphere', c, 20)
fig += G.cylinder((89, 330), 52, 190, top_hl=PA) + T(89, 140, 'base', TX, 14) + T(89, 392, 'base', MU3, 15)
kn, A = G.cone((250, 330), 56, 210); fig += kn + G.DOT(A, PK, 7) + T(250, 98, 'apex', PK, 16) + T(250, 392, 'base', MU3, 15)
fig += G.sphere((411, 250), 62) + G.DOT((411, 250), PK, 6) + T(411, 345, 'centre of sphere', PK, 15)
fig += T(89, 425, '2 bases, 1 curved', MU3, 13) + T(250, 425, '1 base, 1 apex', MU3, 13) + T(411, 425, '1 curved', MU3, 13)
S(s, 'CONCEPT', 'Geometric properties of cylinders, cones and spheres',
  hd('Cylinder', c)
  + bul(s, ['Two circular bases which are congruent and parallel.', 'One curved surface that joins the two bases.'])
  + hd('Cone', c)
  + bul(s, ['One circular base.', 'One apex.', 'One curved surface that merges the base and the apex.'])
  + hd('Sphere', c)
  + bul(s, ['All points on the surface are equidistant from the centre of the sphere.', 'One curved surface.']),
  SV(fig, 'Cylinder, cone and sphere with bases, apex and centre of sphere'))

# Contoh: nyatakan bentuk
fig = RECT(14, 14, 150, 442) + RECT(175, 14, 150, 442) + RECT(336, 14, 150, 442)
fig += T(89, 50, '(a)', c, 20) + T(250, 50, '(b)', c, 20) + T(411, 50, '(c)', c, 20)
kn, A = G.cone((89, 320), 55, 200)
V, Fc = G.pyramid([(0, 0), (2, 0), (2, 2), (0, 2)], 2.2); py = solid(V, Fc, (190, 130, 310, 330), -30, 18)
fig += rv(kn + G.DOT(A, PK, 7) + T(89, 400, 'Cone', TX, 22))
fig += rv(py.draw(fill=TR, edge=AM) + G.DOT(py.P[4], PK, 7) + T(250, 400, 'Pyramid', TX, 22))
fig += rv(G.sphere((411, 240), 60) + G.DOT((411, 240), PK, 6) + T(411, 400, 'Sphere', TX, 22))
S(s, 'EXAMPLE 1', 'Identifying three-dimensional shapes',
  p('List the three-dimensional shape that has the geometrical characteristics as stated below.')
  + bul(s, ['(a) One vertex with one curved surface.', '(b) One vertex with polygonal base.', '(c) Every point on the surface has the same length from the centre of the object.'])
  + p('<b>Solution:</b> (a) Cone (b) Pyramid (c) Sphere'),
  SV(fig, 'Cone, pyramid and sphere'))

# =====================================================================
# 6.2 BENTANGAN
# =====================================================================
s = '6.2'
c = COL[s]
CROSSNET = [(1, 0), (0, 1), (1, 1), (2, 1), (3, 1), (1, 2)]
assert G.cube_net_ok(CROSSNET)
V, Fc = G.cuboid(1, 1, 1); cb = solid(V, Fc, (30, 150, 160, 290), -30, 24)
fig = cb.draw(fill=PU, edge=PU) + T(95, 120, 'Cube', TX, 20)
fig += PATH('M170 220 C 190 200, 210 200, 228 220', 'none', MU3, 3) + PATH('M220 210 L230 222 L216 226', 'none', MU3, 3) + T(200, 186, 'open', MU3, 17)
k = 56; x0, y0 = 252, 148
fig += G.NET(CROSSNET, x0, y0, k, PU, base=(1, 1)) + T(x0 + 1.5 * k, y0 + 1.5 * k, 'base', TX, 16)
fig += T(250, 68, 'Net of a cube', MU3, 19, halo=False)
fig += T(250, 400, 'Two dimensions', PU, 19, halo=False)
S(s, 'DEFINITION', 'Net',
  de(s, 'Net of a three-dimensional shape is obtained by opening and laying out each surface of a three-dimensional object to become two-dimensional.')
  + p('The nets of three-dimensional objects can vary.')
  + note('A cube has various nets. A sphere has no net because its surface cannot be laid out flat.', 'Note:'),
  SV(fig, 'A cube opened into a net of six squares'))


def cyl_net(cx, y, w, h, r, col=PU):
    o = CIRC((cx, y + r), r, f'{col}33', col, 3) + rect(cx - w / 2, y + 2 * r, w, h, col) + CIRC((cx, y + 3 * r + h), r, f'{col}33', col, 3)
    return o


def cone_net(cx, cy, R, ang, r, col=PU):
    """sektor menghala ke bawah (sudut ang darjah) + bulatan tapak di bawahnya."""
    return sector((cx, cy), R, 90 - ang / 2, 90 + ang / 2, col) + CIRC((cx, cy + R + r), r, f'{col}33', col, 3)


# silinder & kon
fig = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214)
fig += G.cylinder((110, 205), 48, 112) + cyl_lab((110, 205), 48, 112, j, t) + T(40, 40, 'Cylinder', c, 19, 'start')
fig += arrow((190, 120), (240, 120))
fig += cyl_net(360, 26, 190, 92, 30) + T(360, 104 + 0, f'circumference = 2{PI}{j}', TX, 16) + T(463, 132, t, TX, 18)
fig += T(360, 42, j, TX, 16)
kn, A = G.cone((110, 420), 52, 140); fig += kn + cone_lab((110, 420), 52, 140, ts=f'{s_}') + T(110, 268, 'Cone', c, 19)
fig += arrow((190, 350), (240, 350))
fig += cone_net(360, 262, 118, 116, 34) + T(330, 330, s_, TX, 18) + T(360, 414, j, TX, 16)
S(s, 'CONCEPT', 'Nets of cylinders and cones',
  p('The table shows three-dimensional geometrical shapes and their nets.')
  + table(['Geometrical shape', 'Net'], [['Cylinder', '2 circles and 1 rectangle'], ['Cone', '1 circle and 1 sector']], c)
  + note(f'{s_} is the slant height of the cone. The length of the rectangle in the net of a cylinder is the circumference of the circle.', 'Tips:')
  + note('A cone is produced by rotating a right-angled triangle.', 'Do you know:'),
  SV(fig, 'Cylinder and cone with their nets'))


def sqpyr_net(cx, cy, a, hs, col=PU):
    h = a / 2
    o = rect(cx - h, cy - h, a, a, PA, '55')
    o += tri((cx - h, cy - h), (cx + h, cy - h), (cx, cy - h - hs), col) + tri((cx - h, cy + h), (cx + h, cy + h), (cx, cy + h + hs), col)
    o += tri((cx - h, cy - h), (cx - h, cy + h), (cx - h - hs, cy), col) + tri((cx + h, cy - h), (cx + h, cy + h), (cx + h + hs, cy), col)
    return o


def triprism_net(x0, y0, a, L, col=PU):
    o = rect(x0, y0, a, L, col) + rect(x0 + a, y0, a, L, col) + rect(x0 + 2 * a, y0, a, L, col)
    hh = a * math.sqrt(3) / 2
    o += tri((x0 + a, y0), (x0 + 2 * a, y0), (x0 + 1.5 * a, y0 - hh), PA, '55') + tri((x0 + a, y0 + L), (x0 + 2 * a, y0 + L), (x0 + 1.5 * a, y0 + L + hh), PA, '55')
    return o


fig = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214)
V, Fc = G.pyramid([(0, 0), (2, 0), (2, 2), (0, 2)], 1.8); py = solid(V, Fc, (40, 70, 180, 200), -30, 18)
fm, a_, b_ = front_edge(py, [0, 1, 2, 3])
fig += py.draw(fill=PU, edge=PU) + LINE(py.P[4], fm, PK, 2.5, '6 5') + T(fm[0] + 6, fm[1] + 22, f'{s_}', TX, 16) + T(110, 46, 'Square-based pyramid', c, 17)
fig += arrow((200, 120), (250, 120))
fig += sqpyr_net(370, 121, 64, 44)
V, Fc = G.prism_x([(0, 0), (0, 2), (1.73, 1)], 3); pr = solid(V, Fc, (30, 300, 190, 420), -38, 20)
fig += pr.draw(fill=PU, edge=PU, hl=[0, 1], hlcol=PA) + T(110, 268, 'Triangular prism', c, 17)
fig += arrow((200, 350), (250, 350))
fig += triprism_net(282, 296, 52, 108)
S(s, 'CONCEPT', 'Nets of pyramids and prisms',
  table(['Geometrical shape', 'Net'], [['Square-based pyramid', '1 square and 4 triangles'], ['Triangular prism', '3 rectangles and 2 triangles']], c)
  + note(f'{s_} is the slant height of the pyramid, that is the height of the triangular face.', 'Tips:')
  + note('The net is folded along the edges to rebuild the three-dimensional shape.', 'Reminder:'),
  SV(fig, 'Square-based pyramid and triangular prism with their nets'))

# Contoh 1: lakarkan bentangan
fig = RECT(14, 14, 150, 442) + RECT(175, 14, 150, 442) + RECT(336, 14, 150, 442)
fig += T(89, 44, '(a)', c, 20) + T(250, 44, '(b)', c, 20) + T(411, 44, '(c)', c, 20)
kn, A = G.cone((89, 200), 44, 130); fig += kn
tv = [(0, 0), (2, 0), (1, 1.73)]
V, Fc = G.pyramid(tv, 1.7); tp = solid(V, Fc, (195, 70, 305, 210), -20, 18); fig += tp.draw(fill=PU, edge=PU)
V, Fc = G.prism([(0, 0), (1.6, 0), (0.8, 1.39)], 2.2); pr = solid(V, Fc, (370, 70, 452, 215), -25, 22); fig += pr.draw(fill=PU, edge=PU)
fig += T(250, 245, 'Solution', MU3, 16)
fig += rv(cone_net(89, 268, 70, 150, 26))
a = 46; bx, by = 204, 420
fig += rv(tri((bx, by - 2 * a * .866 * 0) , (bx + 2 * a, by), (bx + a, by - 2 * a * .866), PU) + tri((bx + a / 2, by - a * .866), (bx + 1.5 * a, by - a * .866), (bx + a, by), PU) )
a = 34; L = 66; x0_ = 360; y0_ = 300
fig += rv(rect(x0_, y0_, a, L, PU) + rect(x0_ + a, y0_, a, L, PU) + rect(x0_ + 2 * a, y0_, a, L, PU)
          + tri((x0_ + a, y0_), (x0_ + 2 * a, y0_), (x0_ + 1.5 * a, y0_ - a * .866), PU) + tri((x0_ + a, y0_ + L), (x0_ + 2 * a, y0_ + L), (x0_ + 1.5 * a, y0_ + L + a * .866), PU))
S(s, 'EXAMPLE 2', 'Sketching nets',
  p('Draw the net for the three-dimensional shapes below.')
  + bul(s, ['(a) Kon', '(b) Triangular-based pyramid', '(c) Triangular prism'])
  + pen(s, ['(a) 1 sector and 1 circle', '(b) 4 triangles', '(c) 3 rectangles and 2 triangles']),
  SV(fig, 'Cone, triangular-based pyramid and triangular prism with their nets'))

# =====================================================================
# 6.3 LUAS PERMUKAAN
# =====================================================================
s = '6.3'
c = COL[s]
S(s, 'CONCEPT', 'Surface area',
  de(s, 'The surface area of three-dimensional geometrical shapes can be calculated by adding all the areas of the surfaces of the geometrical shape.')
  + p('The formula for the surface area of each shape is obtained from its net.')
  + note('A cube is also known as a hexahedron because a cube has six surfaces.', 'Do you know:'),
  table(['Shape', 'Surface area'], [
      ['Cube', '6 × area of square'],
      ['Cuboid', '4 × area of rectangle + 2 × area of square'],
      ['Pyramid', '1 × area of square + 4 × area of triangle'],
      ['Prism', '2 × area of triangle + 3 × area of rectangle'],
      ['Cylinder', '2 × area of circle + 1 × area of rectangle'],
      ['Cone', '1 × area of circle + 1 × area of curved surface']], c, 18))

# silinder
fig = G.cylinder((90, 310), 52, 150) + T(90, 120, 'Cylinder', c, 19)
fig += arrow((165, 235), (215, 235))
fig += CIRC((340, 85), 38, f'{PU}33', PU, 3) + LINE((340, 85), (378, 85), PK, 3) + T(359, 72, j, TX, 18)
fig += rect(240, 123, 200, 130, PU) + CIRC((340, 291), 38, f'{PU}33', PU, 3)
fig += G.DIMLINE((240, 253), (440, 253), f'2{PI}{j}', MU3, 70, 18)
fig += T(465, 188, t, TX, 20)
fig += T(250, 420, f'length = circumference of circle = 2{PI}{j}', MU3, 17, halo=False) + T(250, 448, 'width = height of cylinder', MU3, 17, halo=False)
S(s, 'FORMULA', 'Surface area of a cylinder',
  p('The surface area of a closed cylinder is calculated from the net of the cylinder.')
  + p('From the net of a cylinder, the length of the rectangle is the circumference of circle and the width of the rectangle is the height of the cylinder.')
  + steps(s, ['Surface area of a cylinder = (2 × area of circle) + area of rectangle', f'= (2 × {PI}{j}²) + (2{PI}{j} × {t})', f'= 2{PI}{j}² + 2{PI}{j}{t}'])
  + note(f'Area of circle = {PI}{j}². Circumference of circle = 2{PI}{j}.', 'Flashback:'),
  SV(fig, 'Net of a cylinder: two circles and a rectangle'))

# kon
fig = sector((95, 60), 120, 25, 155, PU) + CIRC((95, 222), 42, f'{PU}33', PU, 3) + T(55, 120, s_, TX, 18) + T(95, 228, j, TX, 18)
fig += T(250, 52, 'Cut into 88 sectors', MU3, 16, halo=False)
z = ''
x0, y0, w_, h_ = 200, 120, 280, 110
n = 22
for i in range(n):
    xa = x0 + w_ * i / n; xb = x0 + w_ * (i + .5) / n; xc = x0 + w_ * (i + 1) / n
    z += POLY([(xa, y0 + h_), (xb, y0), (xc, y0 + h_)], f'{PU}33', PU, 1.5)
    if i < n - 1:
        z += POLY([(xb, y0), (xc, y0 + h_), (x0 + w_ * (i + 1.5) / n, y0)], f'{AM}26', AM, 1.5)
fig += z + T(x0 - 10, y0 - 6, 'A', TX, 18) + T(x0 + w_ + 12, y0 - 6, 'B', TX, 18) + T(x0 + w_ + 12, y0 + h_ + 8, 'C', TX, 18) + T(x0 - 10, y0 + h_ + 8, 'D', TX, 18)
fig += T(x0 + w_ + 26, y0 + h_ / 2, s_, TX, 18)
fig += T(340, 262, f'AB + CD = circumference of base = 2{PI}{j}', MU3, 16, halo=False)
fig += rv(rect(200, 300, 280, 110, PU, '33', 3) + T(340, 355, f'{PI}{j} × {s_} = {PI}{j}{s_}', TX, 20) + G.DIMLINE((200, 410), (480, 410), f'{PI}{j}', MU3, 22, 17) + T(490, 355, s_, TX, 18, 'start'))
fig += rv(T(95, 360, 'Rectangle', MU3, 16) + T(95, 382, 'ABCD', MU3, 16))
S(s, 'FORMULA', 'Surface area of a cone',
  p('Cut the curved surface into 88 equal sectors, then arrange them. A rectangle <i>ABCD</i> is formed. The sum of the lengths <i>AB</i> and <i>CD</i> is the circumference of the base of the cone.')
  + steps(s, [f'Therefore, length <i>AB</i> = length <i>CD</i> = {SEP} × 2{PI}{j} = {PI}{j}',
              f'Curved surface area = area of rectangle <i>ABCD</i> = <i>AB</i> × <i>BC</i> = {PI}{j} × {s_} = {PI}{j}{s_}',
              f'Surface area of a cone = area of base + curved surface area = {PI}{j}² + {PI}{j}{s_}'])
  + note(f'The smaller the parts of the curved surface that are cut, the more the arrangement resembles a rectangle.', 'Tips:'),
  SV(fig, 'The curved surface of a cone cut and arranged into a rectangle ABCD'))

# Contoh 3 (a)(b)
fig = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214) + T(40, 46, '(a)', c, 19, 'start') + T(40, 274, '(b)', c, 19, 'start')
V, Fc = G.cuboid(1, 1, 1); cb = solid(V, Fc, (150, 46, 340, 206)); fig += cb.draw(fill=TR, edge=AM) + cub_lab(cb, '5 cm', '5 cm', '5 cm')
V, Fc = G.cuboid(9, 5, 5); kb = solid(V, Fc, (90, 290, 400, 420), -18, 20); fig += kb.draw(fill=TR, edge=AM) + cub_lab(kb, '9 cm', '5 cm', '5 cm')
assert 6 * 5 * 5 == 150 and 4 * 5 * 9 + 2 * 5 * 5 == 230
S(s, 'EXAMPLE 3', 'Surface area of cubes and cuboids',
  p('Calculate the surface area of the geometrical shapes below.')
  + work([('(a) Surface area of a cube', ['= 6 × area of square', '= 6 × (5 cm × 5 cm)', '= 6 × 25 cm²', '= 150 cm²']),
          ('(b) Surface area of a cuboid', ['= (4 × area of rectangle) + (2 × area of square)', '= (4 × 5 cm × 9 cm) + (2 × 5 cm × 5 cm)', '= (4 × 45 cm²) + (2 × 25 cm²)', '= 230 cm²'])], s, 2, 18),
  SV(fig, 'Cube with sides of 5 cm and cuboid 9 cm × 5 cm × 5 cm'))

# Contoh 3 (c)(d)
fig = RECT(14, 14, 472, 214) + RECT(14, 242, 472, 214) + T(40, 46, '(c)', c, 19, 'start') + T(40, 274, '(d)', c, 19, 'start')
V, Fc = G.pyramid([(0, 0), (10, 0), (10, 10), (0, 10)], 4.9); py = solid(V, Fc, (130, 40, 370, 212), -30, 20)
fm, a_, b_ = front_edge(py, [0, 1, 2, 3])
fig += py.draw(fill=TR, edge=AM) + LINE(py.P[4], fm, PK, 2.5, '6 5') + T((py.P[4][0] + fm[0]) / 2 + 12, (py.P[4][1] + fm[1]) / 2, '7 cm', PK, 17, 'start')
fig += py.lab(a_, b_, '10 cm', TX, 17)
fig += py.lab(b_, [k for k in ((b_ + 1) % 4, (b_ + 3) % 4) if k != a_][0], '10 cm', TX, 17)
V, Fc = G.prism_x([(0, 0), (0, 3), (4, 0)], 8)
pr = solid(V, Fc, (70, 270, 430, 436), -35, 18)
fig += pr.draw(fill=TR, edge=AM) + pr.lab(3, 4, '3 cm', TX, 17) + pr.lab(3, 5, '4 cm', TX, 17) + pr.lab(1, 4, '8 cm', TX, 17) + pr.lab(4, 5, '5 cm', TX, 17, 40)
assert 4 * (10 * 7 / 2) + 100 == 240 and (3 * 8 + 4 * 8 + 5 * 8) + 2 * (3 * 4 / 2) == 108 and 3 ** 2 + 4 ** 2 == 5 ** 2
S(s, 'EXAMPLE 3 (continued)', 'Surface area of pyramids and prisms',
  p('Calculate the surface area of the geometrical shapes below.')
  + work([('(c) Surface area of a pyramid', ['= (4 × area of triangle) + (area of square)', f'= 4({SEP} × 10 cm × 7 cm) + (10 cm × 10 cm)', '= 140 cm² + 100 cm²', '= 240 cm²']),
          ('(d) Surface area of a prism', ['= (3 × base area of rectangle) + (2 × area of triangle)', f'= [(3 × 8) + (4 × 8) + (5 × 8)] cm² + 2({SEP} × 3 × 4) cm²', '= 96 cm² + 12 cm²', '= 108 cm²'])], s, 2, 18),
  SV(fig, 'Pyramid with a 10 cm square base and a slant height of 7 cm and a right-angled triangular prism'))

# Contoh 4 silinder
fig = G.cylinder((220, 380), 95, 250) + cyl_lab((220, 380), 95, 250, '7 cm', '10 cm')
assert round(2 * 22 / 7 * 49) == 308 and round(2 * 22 / 7 * 70) == 440
S(s, 'EXAMPLE 4', 'Surface area of a cylinder',
  p(f'Calculate the surface area of the cylinder on the right. The radius of the circle is 7 cm. (Use {PI} = {P7})')
  + pen(s, [f'Surface area of a cylinder = 2{PI}{j}² + 2{PI}{j}{t}', f'= (2 × {P7} × 7²) + (2 × {P7} × 7 × 10)', '= 308 cm² + 440 cm²', '= 748 cm²'], False)
  + ans('748 cm²'),
  SV(fig, 'Cylinder with a radius of 7 cm and a height of 10 cm'))

# Contoh 5 kon
kn, A = G.cone((220, 400), 120, 300)
fig = kn + cone_lab((220, 400), 120, 300, '6 cm', '8 cm', '10 cm')
v1, v2 = 22 / 7 * 36, 22 / 7 * 60
assert num(v1) == '113.14' and num(v2) == '188.57' and num(v1 + v2) == '301.71' and 6 ** 2 + 8 ** 2 == 10 ** 2
S(s, 'EXAMPLE 5', 'Surface area of a cone',
  p(f'The diagram shows a right cone. The radius of the circle is 6 cm. Calculate the surface area of the cone. (Use {PI} = {P7})')
  + pen(s, [f'Surface area of a cone = {PI}{j}² + {PI}{j}{s_}', f'= ({P7} × 6²) + ({P7} × 6 × 10)', '= 113.14 cm² + 188.57 cm²', '= 301.71 cm²'], False)
  + ans('301.71 cm²'),
  SV(fig, 'Right cone with a radius of 6 cm, a height of 8 cm and a slant height of 10 cm'))

# sfera
fig = G.sphere((250, 235), 165) + sph_lab((250, 235), 165, '<tspan font-style="italic">j</tspan> = 7 cm')
assert round(4 * 22 / 7 * 49) == 616
S(s, 'FORMULA', 'Surface area of a sphere',
  p(f'The surface area of a sphere with radius {j} can be determined by using the following formula.')
  + formula(f'Surface area of a sphere = 4{PI}{j}²', c)
  + p(f'<b style="color:{c}">EXAMPLE 6</b> The diagram shows a sphere. Calculate the surface area of the sphere. The radius is 7 cm. (Use {PI} = {P7})')
  + pen(s, [f'Surface area = 4{PI}{j}²', f'= 4 × {P7} × 7²', '= 616 cm²'], False),
  SV(fig, 'Sphere with a radius of 7 cm'))

# Contoh 7 penyelesaian masalah
V = [(0, 0, 0), (6, 0, 0), (6, 0, 6), (0, 0, 6), (0, 6, 0), (6, 6, 0), (6, 6, 6), (0, 6, 6), (3, 10, 3)]
Fc = [[0, 1, 2, 3], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 8], [5, 6, 8], [6, 7, 8], [7, 4, 8]]
bk = solid(V, Fc, (150, 20, 330, 230), -30, 16)
fig = bk.draw(fill=GR, edge=AM) + bk.lab(0, 1, '6 cm', TX, 26, 30)
small = f'<svg viewBox="140 10 200 235" style="width:120px;height:120px;display:block;margin:0 auto">{fig}</svg>'
assert 5 * 36 + 4 * (6 * 5 / 2) == 240 and 3 ** 2 + 4 ** 2 == 25


S(s, 'EXAMPLE 7', 'Solving problems',
  p('The diagram shows an object made up of a pyramid and a cube. The height of the object is 10 cm. Calculate the surface area of the combined three-dimensional shape. State the answer in m².')
  + small
  + work([('Understanding the problem', ['Calculating the surface area of a combined three-dimensional shape.']),
          ('Planning the strategy', ['(i) Identifying the shapes involved. (ii) Identifying the surface area formula for each shape involved.'])], s, 1, 17),
  work([('Implementing the strategy', ['The shapes are a cube and a pyramid. Vertical height of the pyramid = 10 − 6 = 4 cm',
                                   f'Slant height of the pyramid, {s_} = {sq("4² + 3²")} = 5 cm',
                                   'Total surface area = 5 × (area of square) + 4 × (area of triangle)', f'= 5(6 × 6) + 4({SEP} × 6 × 5) = 180 + 60 = 240 cm²']),
        ('Conclusion', ['1 m² = 10 000 cm²', f'{fr("240 cm²", "10 000 cm²")} × 1 m² = 0.024 m²', 'The surface area of the combined shape is 0.024 m².'])], s, 1, 18))

# =====================================================================
# 6.4 ISI PADU
# =====================================================================
s = '6.4'
c = COL[s]
# rajah: keratan rentas & tapak
fig = RECT(14, 14, 150, 442) + RECT(175, 14, 150, 442) + RECT(336, 14, 150, 442)
V, Fc = G.cuboid(1.2, 1, 2); V = V + [(0, 1, 0), (1.2, 1, 0), (1.2, 1, 1), (0, 1, 1)]
k1 = solid(V, Fc, (36, 90, 142, 330)); fig += k1.draw(fill=TR, edge=AM, hidden=True) + POLY([k1.P[i] for i in (8, 9, 10, 11)], f'{PK}55', PK, 2.5, '6 5')
tb = [(1.6, 0), (2.8, 1.6), (0.6, 1.8)]
V, Fc = G.prism(tb, 2); V = V + [(x, 1, z) for x, z in tb]
k2 = solid(V, Fc, (192, 90, 308, 330)); fig += k2.draw(fill=TR, edge=AM) + POLY([k2.P[i] for i in (6, 7, 8)], f'{PK}55', PK, 2.5, '6 5')
fig += G.cylinder((411, 320), 52, 220) + ELL((411, 210), 52, 16.6, f'{PK}55', PK, 2.5, '6 5')
fig += T(250, 380, 'cross section', PK, 18) + T(250, 408, 'same shape and size as the base', MU3, 15)
fig += T(89, 50, 'Cuboid', c, 18) + T(250, 50, 'Prism', c, 18) + T(411, 50, 'Cylinder', c, 18)
S(s, 'DEFINITION', 'Volume',
  de(s, 'The volume of a three-dimensional shape is the measure of the amount of space it occupies.')
  + p('The shape is measured in cubic units such as cubic millimetre (mm³), cubic centimetre (cm³) or cubic metre (m³).')
  + note('The SI unit of area is cm² (square centimetre). The SI unit of volume is cm³ (cubic centimetre).', 'Flashback:'),
  SV(fig, 'Cuboid, prism and cylinder with cross sections the same as the base'))

# prisma
V, Fc = G.cuboid(2.4, 1.4, 1.6); kb = solid(V, Fc, (60, 70, 440, 330))
fig = kb.draw(fill=TR, edge=AM) + POLY([kb.P[i] for i in (1, 3, 7, 5)], f'{PA}55', PA, 3)
fig += cub_lab(kb, 'length', 'width', 'height', MU3)
fig += T(250, 400, 'A cuboid cut into two triangular prisms', MU3, 17, halo=False)
S(s, 'FORMULA', 'Volume of a prism',
  p('Volume of a cuboid = length × width × height = base area × height')
  + p('The cuboid is cut into two equal parts along its diagonal. Two triangular prisms are formed. The relationship between the volume of the cuboid and the volume of a triangular prism is')
  + steps(s, [f'Volume of triangular prism = {SEP} × volume of cuboid = {SEP} × base area × height', f'= ({SEP} × length × width) × height = area of triangle × height'])
  + formula('Volume of a prism = area of cross section × height', c),
  SV(fig, 'A cuboid cut along a diagonal into two triangular prisms'))

# silinder
fig = G.cylinder((90, 260), 60, 14) + T(90, 160, 'A coin', MU3, 16, halo=False)
fig += arrow((170, 240), (230, 240))
for kk in range(10):
    fig += G.cylinder((360, 330 - kk * 15), 70, 15, sw=3)
fig += G.DIMLINE((430, 180), (430, 330), t, MU3, 26, 20, -1)
fig += T(360, 150, f'base area = {PI}{j}²', TX, 17) + T(360, 400, '10 coins', MU3, 16, halo=False)
S(s, 'FORMULA', 'Volume of a cylinder',
  p('The diagram shows a circular coin. If 10 coins are stacked vertically, a cylinder is formed.')
  + steps(s, ['Therefore, volume of cylinder = area of base × height', f'= {PI}{j}² × {t}'])
  + formula(f'Volume of cylinder = {PI}{j}²{t}', c),
  SV(fig, 'Coins stacked vertically to form a cylinder'))

# piramid
V, Fc = G.cuboid(2, 2, 2); cbq = solid(V + [(1, 2, 1)], Fc, (90, 40, 410, 360))
fig = cbq.draw(fill=TR, edge=AM, fillop='14')
apx = cbq.P[8]
for i in range(4):
    vis = i in (0, 1)
    fig += LINE(apx, cbq.P[i], PK, 3 if vis else 2.5, None if vis else '6 5')
fig += POLY([cbq.P[i] for i in range(4)], f'{GR}40', GR, 2) + G.DOT(apx, PK, 6)
fig += cub_lab(cbq, p_, l_, t, TX, 20)
fig += T(250, 420, 'Six identical pyramids fill a cube', MU3, 16, halo=False)
S(s, 'FORMULA', 'Volume of a pyramid',
  p(f'Observe a cube with length ({p_}), width ({l_}) and height ({t}). Six identical pyramids can fit into the cube, with the base area of each pyramid equal to the base area of the cube and the height of the pyramid equal to half the height of the cube.')
  + work([('', [f'Base area of pyramid = {p_} × {l_}, height of pyramid = {fr(t, 2)}, so {t} = 2 × height of pyramid',
                f'Volume of pyramid = {fr("Volume of cube", 6)} = {fr(f"{p_} × {l_} × {t}", 6)} = {fr(f"{p_} × {l_} × (2 × height of pyramid)", 6)} = {fr("Base area of pyramid × height of pyramid", 3)}'])], s, 1, 17)
  + formula(f'Volume of a pyramid = {TIGA} × base area × height', c),
  SV(fig, 'A pyramid in a cube with the same base and half the height'))

# kon & sfera
fig = RECT(14, 14, 230, 442) + RECT(256, 14, 230, 442)
kn, A = G.cone((80, 300), 44, 150); fig += kn + T(80, 350, '3 ×', TX, 22)
fig += G.cylinder((180, 300), 44, 150) + T(180, 350, '1 ×', TX, 22) + T(129, 395, 'same height and base', MU3, 15)
fig += T(129, 52, 'Cone', c, 19) + T(371, 52, 'Sphere', c, 19)
fig += G.sphere((371, 240), 92) + sph_lab((371, 240), 92, j)
S(s, 'FORMULA', 'Volume of cones and spheres',
  p('It is found that you need 3 cones of fine sago to fill 1 cylinder. Therefore, 3 × volume of cone = 1 × volume of cylinder')
  + formula(f'Volume of a cone = {TIGA}{PI}{j}²{t}', c)
  + p('A sphere is a three-dimensional geometrical shape that has a fixed point known as the centre of the sphere. All points on its surface are equidistant from the centre of the sphere. The volume of a sphere with radius ' + j + ' is')
  + formula(f'Volume of a sphere = {fr(4, 3)}{PI}{j}³', c),
  SV(fig, 'Three cones fill one cylinder and a sphere with radius r'))

# Contoh 8 prisma
tb = [(0, 0), (6, 0), (3, 4)]
V, Fc = G.prism_x([(0, 0), (0, 6), (4, 3)], 10); pr = solid(V, Fc, (50, 80, 450, 360), -32, 20)
fig = pr.draw(fill=TR, edge=AM) + pr.lab(3, 4, '6 cm', TX, 17) + pr.lab(4, 5, '5 cm', TX, 17, 40) + pr.lab(1, 4, '10 cm', TX, 17)
fig += rv(T(250, 410, 'height of triangle = 4 cm', MU3, 17, halo=False))
assert 6 * 4 / 2 * 10 == 120 and 5 ** 2 - 3 ** 2 == 16
S(s, 'EXAMPLE 8', 'Volume of a prism',
  p('Calculate the volume of the right prism on the right.')
  + pen(s, ['Volume of a prism = area of cross section × height', '= area of triangle × height', f'= ({SEP} × 6 cm × 4 cm) × 10 cm', '= 120 cm³'], False)
  + note(f'Using Pythagoras theorem: height of triangle = {sq("5² − 3²")} = 4 cm', 'Tips:'),
  SV(fig, 'Right prism with an isosceles triangle cross section 6 cm, 5 cm and a length of 10 cm'))

# Contoh 9 & 10
fig = RECT(14, 14, 230, 442) + RECT(256, 14, 230, 442) + T(40, 46, '(a)', c, 19, 'start') + T(282, 46, '(b)', c, 19, 'start')
fig += G.cylinder((129, 360), 80, 230)
top = (129, 130); fig += LINE((49, 130), (209, 130), PK, 3) + T(129, 112, '14 cm', TX, 17) + G.DIMLINE((209, 130), (209, 360), '10 cm', MU3, 22, 17, -1)
kn, A = G.cone((371, 380), 80, 260); fig += kn + cone_lab((371, 380), 80, 260, '7 cm', '9 cm')
assert round(22 / 7 * 49 * 10) == 1540 and round(22 / 7 * 49 * 9 / 3) == 462
S(s, 'EXAMPLE 9', 'Volume of cylinders and cones',
  p(f'(a) Calculate the volume of the right cylinder below. (b) Calculate the volume of the right cone below. (Use {PI} = {P7})')
  + work([('(a)', ['Volume of a cylinder = area of cross section × height', f'= {PI}{j}²{t}', f'= ({P7} × 7 cm × 7 cm) × 10 cm', '= 1 540 cm³']),
          ('(b)', [f'Volume of a cone = {TIGA} × base area × height', f'= {TIGA}{PI}{j}²{t}', f'= {TIGA} × ({P7} × 7 cm × 7 cm) × 9 cm', '= 462 cm³'])], s, 2, 18),
  SV(fig, 'Cylinder with a diameter of 14 cm and a height of 10 cm and cone with a radius of 7 cm and a height of 9 cm'))

# Contoh 10 piramid
V, Fc = G.pyramid([(0, 0), (6, 0), (6, 6), (0, 6)], 5); py = solid(V, Fc, (80, 50, 420, 380), -30, 18)
fig = py.draw(fill=TR, edge=AM)
fig += py.lab(0, 1, '6 cm', TX, 17) + py.lab(1, 2, '6 cm', TX, 17)
bc = cen([py.P[k] for k in range(4)]); fig += LINE(py.P[4], bc, PK, 2.5, '6 5') + T(bc[0] + 10, (bc[1] + py.P[4][1]) / 2, '5 cm', PK, 17, 'start')
nm = ['A', 'B', 'C', 'D']
for i in range(4):
    q = py.P[i]; dx, dy = q[0] - bc[0], q[1] - bc[1]; L = math.hypot(dx, dy)
    fig += T(q[0] + dx / L * 20, q[1] + dy / L * 20, nm[i], TX, 18)
fig += T(py.P[4][0], py.P[4][1] - 20, 'V', TX, 18)
assert 36 * 5 / 3 == 60
S(s, 'EXAMPLE 10', 'Volume of a pyramid',
  p('Calculate the volume of the right pyramid on the right.')
  + pen(s, [f'Volume of a pyramid = {TIGA} × base area × height', f'= {TIGA} × (6 cm × 6 cm) × 5 cm', '= 60 cm³'], False)
  + ans('60 cm³'),
  SV(fig, 'Right pyramid VABCD with a 6 cm square base and a height of 5 cm'))

# Contoh 11 sfera & hemisfera
fig = RECT(14, 14, 230, 442) + RECT(256, 14, 230, 442) + T(40, 46, '(a)', c, 19, 'start') + T(282, 46, '(b)', c, 19, 'start')
fig += G.sphere((129, 240), 90) + sph_lab((129, 240), 90, '3 cm')
hc = (371, 290); r_ = 92
fig += f'<path d="M{hc[0] - r_} {hc[1]} A{r_} {r_} 0 0 1 {hc[0] + r_} {hc[1]} Z" fill="{TR}26"/>' + G.ARC(hc, r_, r_, 180, 360, AM, 4.5)
fig += ELL(hc, r_, r_ * .3, f'{TR}33', AM, 4.5) + sph_lab(hc, r_, '7 cm')
v11, v12 = 4 / 3 * 22 / 7 * 27, 2 / 3 * 22 / 7 * 343
assert num(v11) == '113.14' and num(v12) == '718.67'
S(s, 'EXAMPLE 11', 'Volume of spheres and hemispheres',
  p(f'(a) Calculate the volume of a sphere with a radius of 3 cm. (b) Calculate the volume of a hemisphere with a radius of 7 cm. Give the answers to two decimal places. (Use {PI} = {P7})')
  + work([('(a)', [f'Volume of a sphere = {fr(4, 3)}{PI}{j}³', f'= {fr(4, 3)} × {P7} × 3 cm × 3 cm × 3 cm', '= 113.14 cm³']),
          ('(b)', [f'Volume of a hemisphere = {SEP} × volume of sphere', f'= {SEP} × {fr(4, 3)}{PI}{j}³ = {fr(2, 3)}{PI}{j}³', f'= {fr(2, 3)} × {P7} × 7 cm × 7 cm × 7 cm', '= 718.67 cm³'])], s, 2, 18),
  SV(fig, 'Sphere with a radius of 3 cm and hemisphere with a radius of 7 cm'))

# Contoh 12 penyelesaian masalah
cc = (250, 400)
kn, A = G.cone((250, 250), 80, 150); fig += kn
fig = G.cylinder(cc, 80, 150) + kn
fig += G.DIMLINE((330, 250), (330, 400), '5 cm', MU3, 30, 17, -1) + G.DIMLINE((250, 100), (250, 250), '4 cm', MU3, 110, 17, -1)
fig += LINE((170, 438), (330, 438), MU3, 2, '5 5') + T(250, 456, '6 cm', MU3, 17)
vs, vk = 22 / 7 * 9 * 5, 22 / 7 * 9 * 4 / 3
assert num(vs) == '141.43' and num(vk) == '37.71' and num(141.43 + 37.71) == '179.14'
S(s, 'EXAMPLE 12', 'Solving problems',
  p(f'Salim runs a small ice cream business. He sells his ice cream in containers as shown in the diagram on the right. If he sets a target of selling 10 000 containers a month, how many litres of ice cream are needed in a month? Round off the answer to the nearest litre. (Use {PI} = {P7})')
  + note('The container consists of a cone and a cylinder with a diameter of 6 cm.', 'Note:') + note('1 litre = 1 000 cm³', 'Reminder:'),
  SV(fig, 'Ice cream container: a cone of height 4 cm on top of a cylinder of height 5 cm, diameter 6 cm'))

S(s, 'EXAMPLE 12 (continued)', 'Solving problems',
  work([('Understanding the problem', ['Calculating the volume needed to make 10 000 ice cream containers to the nearest litre.']),
        ('Planning the strategy', ['(i) Determining the volume of one container.', '(ii) Determining the total volume of 10 000 containers.']),
        ('Conclusion', ['1 litre = 1 000 cm³', f'1 791 400 cm³ = {fr("1 791 400 cm³", "1 000 cm³")} × 1 litre = 1 791.4 litres', 'Hence, 1 791 litres of ice cream are needed.'])], s),
  work([('Implementing the strategy', [f'Volume of cylinder = {PI}{j}²{t}', f'= {P7} × 3 cm × 3 cm × 5 cm = 141.43 cm³',
                                   f'Volume of cone = {TIGA} × {PI}{j}²{t}', f'= {TIGA} × {P7} × 3 cm × 3 cm × 4 cm = 37.71 cm³',
                                   'Hence, volume of container = 141.43 cm³ + 37.71 cm³ = 179.14 cm³',
                                   'Total volume of 10 000 containers = 10 000 × 179.14 cm³ = 1 791 400 cm³'])], s))

OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'bentuk3d', 'slides_en.js')
HEAD = '/* Nota Bab 6 ikut buku teks Matematik T2 KSSM. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
