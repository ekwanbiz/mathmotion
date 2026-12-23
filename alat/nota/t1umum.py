# Pembantu dikongsi penjana nota Tingkatan 1 (KP2027). Guna: exec(open(os.path.join(HERE, "t1umum.py")).read()) selepas umum.py.
import math
P = pw
i = lambda v: f'<i>{v}</i>'
T, L = GF.T, GF.L
mx = lambda a, b, d: f'{a}{fr(b, d)}'
kr = lambda x: f'({x})'
FRC = lambda a, b: f'({fr(a, b)})'


def rvs(x):
    return f'<g class="rv">{x}</g>'


def sfr(x, y, a, b, col=TX, size=16, neg=False, whole=''):
    """pecahan bertindan dalam SVG, berpusat di x"""
    w = max(len(str(a)), len(str(b))) * size * .62 + 6
    pre = ('−' if neg else '') + str(whole)
    s = T(x, y - size * .62, a, col, size) + L((x - w / 2, y), (x + w / 2, y), col, 2) + T(x, y + size * .68, b, col, size)
    return (T(x - w / 2 - 4, y, pre, col, size + 1, 'end') if pre else '') + s


def srt(x, y, r, col=TX, size=16, n=''):
    w = len(str(r)) * size * .62 + 4
    x0 = x - (w + size * .6) / 2
    return (T(x0, y - size * .35, n, col, size * .62) if n else '') + f'<path d="M{x0:.1f} {y + 1:.1f} l{size * .18:.1f} {size * .42:.1f} l{size * .32:.1f} {-size * 1.12:.1f} h{w:.1f}" fill="none" stroke="{col}" stroke-width="2" stroke-linejoin="round"/>' + T(x0 + size * .55 + w / 2, y + 1, r, col, size)


def garis(y, lo, hi, step=1, x0=34, x1=466, fs=15, labels=True, tick=None):
    """garis nombor mendatar; pulang (svg, X)"""
    X = lambda v: x0 + (float(v) - lo) / (hi - lo) * (x1 - x0)
    s = L((x0 - 16, y), (x1 + 16, y), MU3, 2.5) + GF.head((x0, y), (x1 + 18, y), MU3, 2.5) + GF.head((x1, y), (x0 - 18, y), MU3, 2.5)
    k = 0
    while lo + k * step <= hi + 1e-9:
        v = round(lo + k * step, 4)
        s += L((X(v), y - 6), (X(v), y + 6), MU3, 2) + (T(X(v), y + 22, mn(v), MU, fs, 'middle', 600) if labels else '')
        k += 1
    return s, X


def lompat(y, X, a, b, col, lab=''):
    """lengkung pergerakan dari a ke b di atas garis nombor"""
    xa, xb = X(a), X(b); h = min(58, abs(xb - xa) * .5)
    return (f'<path d="M{xa:.1f} {y - 9} Q{(xa + xb) / 2:.1f} {y - 9 - 2 * h:.1f} {xb:.1f} {y - 9}" fill="none" stroke="{col}" stroke-width="3.5" stroke-linecap="round"/>'
            + GF.head(((xa + xb) / 2 + (xb - xa) * .28, y - 9 - h * .9), (xb, y - 9), col, 3.5) + (T((xa + xb) / 2, y - h + 24, lab, col, 14) if lab else ''))


def bulat(y, X, v, col):
    return f'<circle cx="{X(v):.1f}" cy="{y + 22}" r="15" fill="none" stroke="{col}" stroke-width="2.5"/>'


def titik(y, X, v, col):
    return f'<circle cx="{X(v):.1f}" cy="{y}" r="6" fill="{col}" stroke="{NAV}" stroke-width="2"/>'


def svgh(inner, aria, h=470):
    return f'<svg class="sl-svg" viewBox="0 0 500 {h}" role="img" aria-label="{aria}">{inner}</svg>'


def kubus(cx, cy, u, col, n=1):
    """kubus isometri n x n x n; (cx, cy) = bucu bawah hadapan, u = panjang satu unit"""
    ax, ay = u * math.cos(math.radians(30)), u * .5
    pt = lambda a, b, z: (cx + (a - b) * ax, cy - (a + b) * ay - z * u)
    pol = lambda q, f: f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in q)}" fill="{f}" fill-opacity=".9" stroke="{NAV}" stroke-width="2" stroke-linejoin="round"/>'
    s = ''
    for a in range(n):
        for z in range(n):
            s += pol([pt(a, 0, z), pt(a + 1, 0, z), pt(a + 1, 0, z + 1), pt(a, 0, z + 1)], col[0]) + pol([pt(0, a, z), pt(0, a + 1, z), pt(0, a + 1, z + 1), pt(0, a, z + 1)], col[1])
        for b in range(n):
            s += pol([pt(a, b, n), pt(a + 1, b, n), pt(a + 1, b + 1, n), pt(a, b + 1, n)], col[2])
    return s, pt
