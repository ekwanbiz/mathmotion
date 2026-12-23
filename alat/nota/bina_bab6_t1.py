"""Bab 6 T1 (KP2027) Garis dan Sudut: nota ikut buku teks (ayat dan susunan contoh ikut buku; nombor, nama dan konteks ditukar).
Semua rajah dilukis daripada koordinat yang dikira; pembinaan geometri disahkan dengan assert."""
import os, re, sys, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
from graf import TR, PA, PU, AM, PK, GR, RD, MU, MU3, TX, NAV, SURF, BD, mn
import rajah2d as RJ

SUBS = [{"no": "6.1", "name": "Garis dan Jenis Sudut", "col": "#FBBF24"},
        {"no": "6.2", "name": "Sudut yang Berkaitan dengan Garis Selari dan Garis Rentas Lintang", "col": "#38BDF8"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())
exec(open(os.path.join(HERE, 't1umum.py')).read())


# ---------- pembantu geometri (sudut dalam darjah, lawan arah jam; y skrin ke bawah) ----------
def D(V, d, r):
    return (V[0] + r * math.cos(math.radians(d)), V[1] - r * math.sin(math.radians(d)))


def jrk(A, B):
    return math.hypot(A[0] - B[0], A[1] - B[1])


def arah(V, A):
    return math.degrees(math.atan2(V[1] - A[1], A[0] - V[0])) % 360


def ukur(A, V, B):
    """saiz ∠AVB (0–180)"""
    d = abs(arah(V, A) - arah(V, B)) % 360
    return min(d, 360 - d)


def dkt(a, b):
    return abs(a - b) < 1e-6


def silang(c1, r1, c2, r2):
    """dua titik persilangan dua bulatan"""
    d = jrk(c1, c2); a = (r1 * r1 - r2 * r2 + d * d) / (2 * d); h = math.sqrt(r1 * r1 - a * a)
    ux, uy = (c2[0] - c1[0]) / d, (c2[1] - c1[1]) / d
    mx_, my_ = c1[0] + a * ux, c1[1] + a * uy
    return (mx_ - h * uy, my_ + h * ux), (mx_ + h * uy, my_ - h * ux)


def lk(C, r, d1, d2, col=TR, w=3.5, op=1):
    """lengkok jangka lukis berpusat C dari d1 ke d2 (lawan arah jam)"""
    a, b = D(C, d1, r), D(C, d2, r)
    return f'<path d="M{a[0]:.1f} {a[1]:.1f} A{r:.1f} {r:.1f} 0 {1 if (d2 - d1) > 180 else 0} 0 {b[0]:.1f} {b[1]:.1f}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" opacity="{op}"/>'


def lkt(C, X, r, k=11, op=1):
    """lengkok pendek berpusat C yang melalui titik X"""
    assert dkt(jrk(C, X), r)
    a = arah(C, X)
    return lk(C, r, a - k, a + k, op=op)


def sud(V, d1, d2, lb='', col=PK, r=30, size=16, lr=None, isi=False, w=2.6):
    """tanda sudut di V dari arah d1 ke d2 (lawan arah jam)"""
    a, b = D(V, d1, r), D(V, d2, r); big = 1 if d2 - d1 > 180 else 0
    o = ''
    if isi:
        o += f'<path d="M{V[0]:.1f} {V[1]:.1f} L{a[0]:.1f} {a[1]:.1f} A{r} {r} 0 {big} 0 {b[0]:.1f} {b[1]:.1f} Z" fill="{col}" fill-opacity=".35"/>'
    o += lk(V, r, d1, d2, col, w)
    if lb:
        q = D(V, (d1 + d2) / 2, lr or r + 17)
        o += T(q[0], q[1], lb, col, size)
    return o


def tgk(V, d, r=14, col=PK):
    """tanda sudut tegak di V, antara arah d dan d + 90"""
    a, b, m_ = D(V, d, r), D(V, d + 90, r), D(V, d + 45, r * math.sqrt(2))
    return f'<path d="M{a[0]:.1f} {a[1]:.1f} L{m_[0]:.1f} {m_[1]:.1f} L{b[0]:.1f} {b[1]:.1f}" fill="none" stroke="{col}" stroke-width="2.4"/>'


def tk(P_, h=7, col=TX):
    return L((P_[0], P_[1] - h), (P_[0], P_[1] + h), col, 2.5)


def ttk(P_, lb='', dx=0, dy=20, col=TX, size=18, r=4.5):
    return RJ.dot(P_, col, r) + (T(P_[0] + dx, P_[1] + dy, lb, col, size) if lb else '')


def apan(A, B, t=.5, col=TX, n=1, w=3):
    """anak panah tanda selari pada garis AB"""
    d = jrk(A, B); ux, uy = (B[0] - A[0]) / d, (B[1] - A[1]) / d
    return ''.join(GF.head(A, (A[0] + (B[0] - A[0]) * t + ux * (7 + 9 * k), A[1] + (B[1] - A[1]) * t + uy * (7 + 9 * k)), col, w, 11) for k in range(n))


def jangka(N, P_, kaki, sisi):
    """jangka lukis: N = jarum, P_ = mata pensel, kaki = panjang kaki, sisi = arah (darjah) engsel dari titik tengah"""
    d = jrk(N, P_); M_ = ((N[0] + P_[0]) / 2, (N[1] + P_[1]) / 2); h = math.sqrt(kaki ** 2 - d * d / 4)
    a = arah(N, P_); q = min((a + 90, a - 90), key=lambda z: abs((z - sisi + 180) % 360 - 180))
    E = D(M_, q, h); s_ = lambda A, B, t: (A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t)
    assert dkt(jrk(E, N), kaki) and dkt(jrk(E, P_), kaki)
    H = D(E, q, 20)
    return (L(E, H, RD, 9) + L(E, s_(E, N, .82), MU3, 6) + L(s_(E, N, .8), N, MU3, 2.5)
            + L(E, s_(E, P_, .42), MU3, 6) + L(s_(E, P_, .36), s_(E, P_, .84), AM, 9) + L(s_(E, P_, .84), P_, PA, 3)
            + L(s_(E, P_, .36), s_(E, P_, .44), MU, 12) + f'<circle cx="{E[0]:.1f}" cy="{E[1]:.1f}" r="8" fill="{NAV}" stroke="{RD}" stroke-width="5"/>')


def rajah(inner, aria, w=400, h=240, st='', y0=0):
    return f'<svg viewBox="0 {y0} {w} {h}" role="img" aria-label="{aria}" style="display:block;width:100%;height:auto;{st}">{inner}</svg>'


def grid(n, *xs, gap=14, mn_=250):
    return f'<div style="width:100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(max({mn_}px,calc(100%/{n} - {gap}px)),1fr));gap:{gap}px;align-items:stretch">' + ''.join(xs) + '</div>'


def kad(inner, col=BD, rv=False):
    return f'<div{" class=\"rv\"" if rv else ""} style="background:#131C2E;border:2px solid {col};border-radius:18px;padding:10px 14px 12px;font-size:17px;line-height:1.42;min-width:0">{inner}</div>'


def potong(svg_, y0, h):
    return re.sub(r'viewBox="0 0 400 \d+"', f'viewBox="0 {y0} 400 {h}"', svg_, count=1)


def bina(panels, c, y0=0, h=240, lb=86, n=None, sisi=False):
    """panel pembinaan: setiap panel = rajah + langkah bernombor; satu klik satu peringkat"""
    k = 0; out = []
    for svg_, langkah in panels:
        li = ''
        for t in langkah:
            k += 1
            li += (f'<div style="display:flex;gap:10px;margin-top:6px"><span style="flex:none;width:24px;height:24px;border-radius:13px;background:{c};color:#0B1220;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center">{k}</span><span>{t}</span></div>')
        if sisi:  # rajah di kiri, langkah di kanan (2 x 2)
            out.append(kad(f'<div style="display:flex;gap:14px;align-items:center"><div style="flex:0 0 {lb}%">{potong(svg_, y0, h).replace(f"0 {y0} 400", f"24 {y0} 332")}</div><div style="flex:1;min-width:0">{li}</div></div>', rv=True))
            continue
        out.append(kad(f'<div style="border-bottom:1px solid #22304A;padding-bottom:4px"><div style="width:{lb}%;margin:0 auto">{potong(svg_, y0, h)}</div></div>{li}', rv=True))
    return grid(n or len(panels), *out)


_S = S


def S(sub, kicker, title, body, fig='', full=''):
    """slaid penuh dibungkus supaya jarak antara bahagian kemas"""
    _S(sub, kicker, title, body, fig, f'<div style="width:100%;display:flex;flex-direction:column;gap:11px;margin-top:-22px">{full}</div>' if full else '')


tengah = lambda h, col=TX, fs=18: f'<div style="text-align:center;font-weight:700;font-size:{fs}px;color:{col}">{h}</div>'
sebab = lambda t: f' &nbsp;<small style="color:#F472B6">{t}</small>'
an = lambda x: f'∠{i(x)}'
NTS = lambda y, x=250: T(x, y, 'Rajah tidak mengikut skala', MU, 14, halo=False)
st_ = lambda n: f'<b style="color:{AM}">{n}</b>'

# =====================================================================
# 6.1 GARIS DAN JENIS SUDUT
# =====================================================================
s = '6.1'
c = COL[s]
v = (T(60, 36, 'Titik', c, 18, 'start') + ttk((150, 88), i('A'), 0, -22) + T(250, 80, 'atau', MU3, 17)
     + L((343, 81), (357, 95), TX, 3) + L((343, 95), (357, 81), TX, 3) + T(350, 66, i('A'), TX, 18)
     + L((30, 128), (470, 128), BD, 2)
     + T(60, 156, 'Garis', c, 18, 'start') + L((90, 212), (210, 212), TR, 3.5) + L((58, 212), (88, 212), TR, 3.5, '3 8') + L((214, 212), (244, 212), TR, 3.5, '3 8') + T(150, 248, 'Garis lurus', MU3, 16)
     + f'<path d="M300 190 C330 260 350 260 372 212 S420 170 436 214" fill="none" stroke="{TR}" stroke-width="3.5" stroke-linecap="round"/><path d="M288 164 L298 186 M438 220 L448 240" stroke="{TR}" stroke-width="3.5" stroke-dasharray="3 8" stroke-linecap="round"/>' + T(368, 276, 'Garis lengkung', MU3, 16)
     + L((30, 304), (470, 304), BD, 2)
     + T(60, 332, 'Tembereng garis', c, 18, 'start') + L((120, 390), (380, 390), TR, 3.5) + ttk((120, 390), i('A'), 0, -20) + ttk((380, 390), i('B'), 0, -20) + T(250, 426, 'Garis <i>AB</i> atau garis <i>BA</i>', MU3, 17))
S(s, 'DEFINISI', 'Titik, garis dan tembereng garis',
  de(s, '<b>Titik</b> digambarkan sebagai satu bintik kecil yang menunjukkan kedudukan sesuatu tempat dalam ruang. Titik tidak mempunyai saiz, panjang, lebar atau ketebalan.</p><p style="margin-top:7px"><b>Garis</b> ialah satu set titik yang bersambung secara berterusan. Garis mempunyai panjang tetapi tidak mempunyai lebar atau ketebalan. Garis memanjang tanpa had pada kedua-dua arah.</p><p style="margin-top:7px"><b>Tembereng garis</b> ialah bahagian suatu garis lurus yang menghubungkan dua titik hujung tertentu. Tembereng garis mempunyai panjang yang tetap.')
  + note('Labelkan titik dengan huruf abjad besar.'),
  svgh(v, 'Titik A, garis lurus dan garis lengkung, serta tembereng garis AB', 450))

V = (120, 270); A_, C_ = D(V, 38, 330), (430, 270)
v = (L(V, A_, TR, 3.5) + L(V, C_, TR, 3.5) + ttk(A_, i('A'), 0, -22) + ttk(C_, i('C'), 0, 24) + ttk(V, i('B'), -6, 26) + sud(V, 0, 38, i('x'), PK, 64, 21, 86, True)
     + T(58, 190, 'Bucu', AM, 18) + GF.arrow((66, 206), (112, 258), AM, 2.5) + T(300, 330, 'Sudut', PK, 18) + GF.arrow((282, 316), (188, 262), PK, 2.5))
S(s, 'DEFINISI', 'Sudut',
  de(s, '<b>Sudut</b> terbentuk apabila dua garis lurus bertemu pada satu titik pertemuan yang dikenali sebagai <b>bucu</b>.')
  + p('Simbol bagi sudut ialah "∠". Sudut di sebelah boleh dinamakan dengan menggunakan')
  + bul(s, [f'{an("ABC")} atau {an("CBA")}', an('B'), f'huruf {i("x")}'])
  + note(f'Huruf bagi bucu mesti ditulis di tengah. {an("ABC")} mempunyai bucu {i("B")}.'),
  svgh(v, 'Sudut ABC dengan bucu B', 370))

# ---- anggaran dan ukuran ----
u = 50; x0 = 40
klip = lambda x, y: ''.join(f'<rect x="{x + a}" y="{y + b}" width="{w_}" height="{h_}" rx="{h_ / 2}" fill="none" stroke="{MU3}" stroke-width="3"/>' for a, b, w_, h_ in ((2, 0, 3 * u - 4, 26), (22, 6, 3 * u - 42, 14)))
v = L((x0, 40), (x0 + 7 * u, 40), TR, 4) + ttk((x0, 40), i('P'), 0, -20) + ttk((x0 + 7 * u, 40), i('Q'), 0, -20)
v += ''.join(klip(x0 + 3 * u * k, 60) for k in range(3)) + ''.join(L((x0 + a * u, 46), (x0 + a * u, 112), PK, 1.6, '4 4') for a in (0, 3, 6, 7))
v += T(x0 + 1.5 * u, 104, '3 cm', PK, 15) + T(x0 + 4.5 * u, 104, '3 cm', PK, 15) + T(x0 + 6.5 * u, 104, '1 cm', PK, 15) + T(250, 132, 'Anggaran: 3 + 3 + 1 = 7 cm', AM, 16)
v += f'<rect x="{x0 - 14}" y="160" width="{8 * u + 28}" height="50" rx="6" fill="{TR}" fill-opacity=".18" stroke="{TR}" stroke-width="2"/>'
v += ''.join(L((x0 + k * u / 10, 160), (x0 + k * u / 10, 160 + (16 if k % 10 == 0 else 12 if k % 5 == 0 else 7)), TX, 1.3) for k in range(81)) + ''.join(T(x0 + k * u, 192, f'{k}', TX, 14, halo=False) for k in range(9)) + T(x0 + .42 * u, 192, 'cm', MU3, 12, halo=False)
v += L((x0, 152), (x0 + 7 * u, 152), TR, 4) + RJ.dot((x0, 152), TR) + RJ.dot((x0 + 7 * u, 152), TR)
O = (120, 404); a_ = 78
v += L(O, D(O, 0, 90), TX, 3) + L(O, D(O, a_, 150), TX, 3) + L(O, D(O, 90, 150), MU, 2.5, '6 6') + T(O[0] - 14, O[1] - 140, '90°', MU, 15, 'end') + sud(O, 0, a_, '?', PK, 30, 17) + T(120, 436, 'Anggaran: hampir 90°,', AM, 14) + T(120, 454, 'kira-kira 80°', AM, 14)
O = (358, 404); R_ = 112
v += f'<path d="M{O[0] - R_} {O[1]} A{R_} {R_} 0 0 1 {O[0] + R_} {O[1]} Z" fill="{TR}" fill-opacity=".16" stroke="{TR}" stroke-width="2"/>'
v += ''.join(L(D(O, k, R_), D(O, k, R_ - (13 if k % 10 == 0 else 7)), TX, 1.2) for k in range(0, 181, 2)) + ''.join(T(D(O, k, R_ - 23)[0], D(O, k, R_ - 23)[1] - (8 if k in (0, 180) else 0), k, TX, 10.5, halo=False) for k in range(0, 181, 20))
v += L(O, D(O, 0, 128), TX, 3) + L(O, D(O, a_, 150), TX, 3) + sud(O, 0, a_, '78°', PK, 30, 16, 52) + T(358, 436, 'Ukuran sebenar: 78°', AM, 14)
S(s, 'KONSEP', 'Anggaran dan ukuran',
  p('Panjang satu tembereng garis boleh dianggar menggunakan bahan yang diketahui panjangnya. Contohnya, diketahui panjang sebatang klip kertas ialah 3 cm, maka <b>anggaran</b> panjang garis <i>PQ</i> ialah kira-kira 7 cm.')
  + p('Panjang garis <i>PQ</i> diukur dengan tepat menggunakan <b>pembaris</b>, iaitu 7 cm.')
  + table(['Kuantiti', 'Anggaran', 'Ukuran sebenar'], [
      ['Panjang tembereng garis', 'Membandingkan panjang tembereng garis dengan garis lain yang diketahui panjangnya.', 'Diukur secara tepat dengan menggunakan <b>pembaris</b>.'],
      ['Saiz sudut', 'Membandingkan saiz sudut dengan sudut tegak 90°.', 'Diukur secara tepat dengan menggunakan <b>jangka sudut</b>.']], c, 17, False),
  svgh(v, 'Anggaran panjang garis PQ dengan klip kertas 3 cm, ukuran dengan pembaris 7 cm, anggaran sudut dan ukuran 78 darjah dengan jangka sudut', 470))

# ---- Contoh 1 ----
u = 27
def tg(A, d, cm, a, b, da, db, dl):
    B = D(A, d, cm * u); M_ = ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)
    assert dkt(jrk(A, B) / u, cm)
    return L(A, B, TR, 3.5) + ttk(A, i(a), *da) + ttk(B, i(b), *db) + T(M_[0] + dl[0], M_[1] + dl[1], f'{cm} cm', AM, 16)
def sdt(V, d1, d2, r1, r2, n, off, ref=False):
    A, B = D(V, d1, r1), D(V, d2, r2); saiz = d2 - d1
    return L(V, A, TR, 3.5) + L(V, B, TR, 3.5) + ''.join(ttk(q, i(t), *o) for q, t, o in zip((A, V, B), n, off)) + sud(V, d1, d2, f'{saiz}°', PK, 20 if ref else 26, 16, 44 if ref else 48)
v = (tg((40, 60), -8, 7, 'A', 'B', (-2, -20), (4, -20), (0, -16)) + tg((300, 52), 0, 4, 'C', 'D', (0, -20), (0, -20), (0, 20))
     + tg((452, 60), -90, 4, 'E', 'F', (18, 0), (18, 0), (-28, 0)) + tg((60, 262), 40, 7, 'G', 'H', (0, 20), (0, -20), (26, 18))
     + sdt((270, 236), 5, 55, 100, 100, 'JKL', ((14, 8), (-6, 22), (6, -18))) + sdt((330, 330), -32, 18, 100, 100, 'MNP', ((14, 10), (-18, 0), (16, -4)))
     + sdt((95, 372), 150, 365, 75, 85, 'QRS', ((-6, -20), (8, -20), (14, -14)), True) + sdt((290, 400), 165, 380, 80, 60, 'TUV', ((-6, 20), (0, -20), (16, -2)), True))
S(s, 'CONTOH 1', 'Kekongruenan tembereng garis dan sudut',
  bul(s, ['Tembereng garis yang <b>kongruen</b> mempunyai panjang yang sama.', 'Sudut yang <b>kongruen</b> mempunyai nilai sudut yang sama.', 'Simbol "≅" digunakan untuk menyatakan bahawa dua tembereng garis atau dua sudut adalah kongruen.'])
  + p('<b>CONTOH 1</b> Kenal pasti pasangan tembereng garis dan pasangan sudut yang kongruen dengan menggunakan simbol "≅". Berikan sebab untuk jawapan anda.')
  + work([('', [f'{i("AB")} ≅ {i("GH")} kerana {i("AB")} sama panjang dengan {i("GH")}.', f'{i("CD")} ≅ {i("EF")} kerana {i("CD")} sama panjang dengan {i("EF")}.',
                f'{an("JKL")} ≅ {an("MNP")} kerana {an("JKL")} sama nilai dengan {an("MNP")}.', f'{an("QRS")} ≅ {an("TUV")} kerana {an("QRS")} sama nilai dengan {an("TUV")}.'])], s, 1, 19),
  svgh(v, 'Empat tembereng garis 7 cm, 4 cm, 4 cm, 7 cm dan empat sudut 50, 50, 215, 215 darjah', 470))

# ---- pembinaan 1: tembereng garis ----
u = 60; y = 150; A, B = (80, y), (320, y)
assert dkt(jrk(A, B) / u, 4)
gl = L((40, y), (375, y), TX, 3)
pmb = (f'<path d="M66 {y} H372 l-6 12 l8 12 l-8 12 l6 14 H66 Z" fill="{TR}" fill-opacity=".18" stroke="{TR}" stroke-width="2"/>'
       + ''.join(L((80 + k * u / 10, y), (80 + k * u / 10, y + (16 if k % 10 == 0 else 12 if k % 5 == 0 else 7)), TX, 1.3) for k in range(48)) + ''.join(T(80 + k * u, y + 33, k, TX, 16, halo=False) for k in range(5)) + T(110, y + 33, 'cm', MU3, 13, halo=False))
P1 = [(rajah(gl + tk(A) + T(80, y + 24, i('P'), TX, 19), 'Garis lurus dengan titik P'), ['Lukis satu garis lurus menggunakan pembaris.', f'Tandakan satu titik pada garis itu dan labelkannya sebagai {i("P")}.']),
      (rajah(pmb + jangka(A, B, 150, 90), 'Jangka lukis dibuka 4 cm pada pembaris'), ['Ukur jarak 4 cm pada bukaan jangka lukis.']),
      (rajah(gl + tk(A) + T(80, y + 24, i('P'), TX, 19) + T(336, y + 24, i('Q'), TX, 19) + T(200, y + 24, '4 cm', AM, 18) + lkt(A, B, 240, 8) + jangka(A, B, 150, 90), 'Lengkok berpusat P berjejari 4 cm memotong garis di Q'),
       [f'Berpusat di titik {i("P")}, bina satu lengkok pada garis itu.', f'Labelkan titik persilangan lengkok dengan garis sebagai {i("Q")}.', f'{i("PQ")} ialah tembereng garis dengan panjang 4 cm.'])]
S(s, 'PEMBINAAN', 'Membina tembereng garis dengan panjang yang diberi', '', '',
  p('Bina tembereng garis <i>PQ</i> dengan panjang 4 cm. Gunakan jangka lukis dan pembaris sahaja.') + bina(P1, c, 24, 170)
  + note('Pensel pada jangka lukis mestilah sentiasa tajam supaya pembinaan geometri dapat dilakukan dengan lebih tepat.', 'Tip:'))

# ---- pembinaan 2: pembahagi dua sama serenjang ----
A, B = (100, 125), (300, 125); r = 130
X2, X1 = sorted(silang(A, r, B, r), key=lambda q: -q[1])
M_ = (200, 125)
assert dkt(X1[0], 200) and dkt(X2[0], 200) and dkt(jrk(A, M_), jrk(M_, B)) and dkt(ukur(X1, M_, B), 90) and r > jrk(A, B) / 2
gl = L((62, 125), (338, 125), TX, 3) + tk(A) + tk(B) + T(100, 149, i('A'), TX, 19) + T(300, 149, i('B'), TX, 19)
la = lambda op=1: lkt(A, X1, r, 12, op) + lkt(A, X2, r, 12, op)
lb = lambda op=1: lkt(B, X1, r, 12, op) + lkt(B, X2, r, 12, op)
P1 = [(rajah(gl + la() + jangka(A, D(A, arah(A, X1) + 12, r), 88, 150), 'Dua lengkok berpusat A'), [f'Tetapkan bukaan jangka lukis lebih daripada separuh panjang tembereng garis {i("AB")}.', f'Berpusat di titik {i("A")}, bina dua lengkok dengan bukaan yang sama: satu di atas garis {i("AB")} dan satu di bawah garis {i("AB")}.']),
      (rajah(gl + la(.6) + lb() + jangka(B, D(B, arah(B, X1) - 12, r), 88, 30), 'Dua lengkok berpusat B bersilang dengan lengkok dari A'), ['Kekalkan bukaan jangka lukis.', f'Berpusat di titik {i("B")}, bina dua lengkok supaya bersilang dengan lengkok-lengkok daripada titik {i("A")}.']),
      (rajah(gl + la(.6) + lb(.6) + L((200, 16), (200, 234), GR, 4) + tgk(M_, 0) + RJ.tick(A, M_, 2, PK) + RJ.tick(M_, B, 2, PK), 'Garis melalui dua titik persilangan'), ['Lukis satu garis lurus yang menyambungkan kedua-dua titik persilangan lengkok menggunakan pembaris.', f'Garis itu ialah pembahagi dua sama serenjang bagi tembereng garis {i("AB")}.'])]
S(s, 'PEMBINAAN', 'Membina pembahagi dua sama serenjang bagi satu tembereng garis', '', '',
  p('<b>Pembahagi dua sama serenjang</b> ialah garis lurus yang serenjang dengan sesuatu tembereng garis dan membahagikan tembereng garis itu kepada dua bahagian yang sama.') + bina(P1, c, 8, 230, 84))

# ---- pembinaan 3: serenjang melalui titik pada garis ----
y = 200; A, B, Pp = (60, y), (345, y), (180, y); r1, r2 = 72, 112
E1, E2 = (Pp[0] - r1, y), (Pp[0] + r1, y)
X = min(silang(E1, r2, E2, r2), key=lambda q: q[1])
assert dkt(X[0], Pp[0]) and dkt(ukur(X, Pp, B), 90) and r2 > r1
gl = L((36, y), (370, y), TX, 3) + tk(A) + tk(B) + ttk(Pp) + ''.join(T(q[0], y + 25, i(t), TX, 19) for q, t in ((A, 'A'), (B, 'B'), (Pp, 'P')))
l1 = lambda op=1: lkt(Pp, E1, r1, 10, op) + lkt(Pp, E2, r1, 10, op)
l2 = lambda op=1: lkt(E1, X, r2, 12, op) + lkt(E2, X, r2, 12, op)
P1 = [(rajah(gl + l1() + jangka(Pp, E2, 100, 90), 'Dua lengkok berpusat P memotong garis AB'), [f'Berpusat di titik {i("P")}, dengan bukaan jangka lukis yang sama, bina dua lengkok supaya bersilang dengan garis {i("AB")} pada dua titik berlainan.']),
      (rajah(gl + l1(.6) + l2() + jangka(E2, D(E2, arah(E2, X) - 12, r2), 92, 20), 'Dua lengkok bersilang di atas P'), ['Besarkan sedikit bukaan jangka lukis.', f'Berpusat di dua titik persilangan yang dibina dalam {st_(1)}, dengan bukaan jangka lukis yang sama, bina satu lengkok dari setiap titik sehingga kedua-duanya bersilang.']),
      (rajah(gl + l1(.6) + l2(.6) + L((180, 50), Pp, GR, 4) + tgk(Pp, 0) + ttk(Pp), 'Garis serenjang melalui P'), [f'Lukis satu garis lurus yang menyambungkan titik persilangan kedua-dua lengkok itu dengan titik {i("P")} menggunakan pembaris.', f'Garis itu ialah garis serenjang kepada garis {i("AB")} dan melalui titik {i("P")}.'])]
S(s, 'PEMBINAAN', 'Membina garis serenjang melalui titik pada garis', '', '',
  p('<b>Garis serenjang</b> kepada satu garis lurus ialah satu garis lurus yang membentuk sudut tegak 90° dengan garis itu.<br>(i) Bina garis serenjang kepada garis <i>AB</i> dan melalui titik <i>P</i>.') + bina(P1, c, 38, 196, 90))

# ---- pembinaan 4: serenjang melalui titik di luar garis ----
y = 130; A, B, Q = (50, y), (350, y), (200, 36); r1, r2 = 128, 104
dx = math.sqrt(r1 ** 2 - (y - Q[1]) ** 2); E1, E2 = (Q[0] - dx, y), (Q[0] + dx, y)
X = max(silang(E1, r2, E2, r2), key=lambda q: q[1])
assert dkt(X[0], Q[0]) and dkt(ukur(Q, (Q[0], y), B), 90) and dkt(jrk(Q, E1), r1)
gl = L((26, y), (374, y), TX, 3) + tk(A) + tk(B) + ttk(Q, i('Q'), 20, -4) + T(50, y + 25, i('A'), TX, 19) + T(350, y + 25, i('B'), TX, 19)
l1 = lambda op=1: lkt(Q, E1, r1, 9, op) + lkt(Q, E2, r1, 9, op)
l2 = lambda op=1: lkt(E1, X, r2, 12, op) + lkt(E2, X, r2, 12, op)
P1 = [(rajah(gl + l1() + jangka(Q, E1, 84, 140), 'Dua lengkok berpusat Q memotong garis AB'), [f'Berpusat di titik {i("Q")}, dengan bukaan jangka lukis yang sama, bina dua lengkok supaya bersilang dengan garis {i("AB")} pada dua titik berlainan.']),
      (rajah(gl + l1(.6) + l2() + jangka(E2, D(E2, arah(E2, X) + 12, r2), 80, -30), 'Dua lengkok bersilang di bawah garis AB'), [f'Berpusat di dua titik persilangan yang dibina dalam {st_(1)}, dengan bukaan jangka lukis yang sama, bina satu lengkok dari setiap titik sehingga kedua-duanya bersilang.']),
      (rajah(gl + l1(.6) + l2(.6) + L(Q, (200, 232), GR, 4) + tgk((200, y), 0) + ttk(Q), 'Garis serenjang melalui Q'), [f'Lukis satu garis lurus yang menyambungkan titik persilangan kedua-dua lengkok itu dengan titik {i("Q")} menggunakan pembaris.', f'Garis itu ialah garis serenjang kepada garis {i("AB")} dan melalui titik {i("Q")}.'])]
S(s, 'PEMBINAAN', 'Membina garis serenjang melalui titik di luar garis', '', '',
  p('(ii) Bina garis serenjang kepada garis <i>AB</i> dan melalui titik <i>Q</i>.') + bina(P1, c, 14, 222, 82)
  + note('Bukaan jangka lukis dalam langkah 1 mesti lebih besar daripada jarak <i>Q</i> ke garis <i>AB</i>.'))

# ---- pembinaan 5: sudut 60 ----
B, Cc = (110, 200), (330, 200); r = 150; E = (B[0] + r, 200)
A = min(silang(B, r, E, r), key=lambda q: q[1])
assert dkt(ukur(A, B, Cc), 60) and dkt(jrk(A, B), jrk(A, E)) and dkt(jrk(A, B), jrk(B, E))
gl = L((76, 200), (364, 200), TX, 3) + tk(B) + tk(Cc) + T(106, 225, i('B'), TX, 19) + T(330, 225, i('C'), TX, 19)
pj = lambda op=1: lk(B, r, -6, 80, op=op)
P1 = [(rajah(gl + pj() + jangka(B, D(B, 80, r), 92, 180), 'Lengkok panjang berpusat B'), [f'Berpusat di titik {i("B")}, bina satu lengkok panjang supaya bersilang dengan garis {i("BC")}.']),
      (rajah(gl + pj(.6) + lkt(E, A, r, 10) + T(A[0] - 6, A[1] - 24, i('A'), TX, 19) + jangka(E, D(E, 110, r), 96, 20), 'Lengkok pendek memotong lengkok panjang di A'), ['Kekalkan bukaan jangka lukis.', f'Berpusat di titik persilangan yang dibina dalam {st_(1)}, bina satu lengkok pendek supaya bersilang dengan lengkok panjang.', f'Labelkan titik persilangan sebagai {i("A")}.']),
      (rajah(gl + pj(.6) + lkt(E, A, r, 10, .6) + L(B, D(B, 60, 196), GR, 4) + T(A[0] - 27, A[1] + 14, i('A'), TX, 19) + sud(B, 0, 60, '60°', PK, 32, 18, 56), 'Sudut ABC 60 darjah'), [f'Lukis satu garis lurus yang menyambungkan titik {i("A")} dengan titik {i("B")} menggunakan pembaris.', f'{an("ABC")} ialah 60°.'])]
S(s, 'PEMBINAAN', 'Membina sudut 60°', '', '',
  p(f'Sudut 60° boleh dibina berdasarkan konsep sudut pedalaman satu segi tiga sama sisi. Bina {an("ABC")} = 60° pada garis <i>BC</i>.') + bina(P1, c, 24, 210, 82)
  + note(f'{i("A")}, {i("B")} dan titik persilangan dalam langkah 1 ialah bucu segi tiga sama sisi kerana bukaan jangka lukis tidak berubah.'))

# ---- pembinaan 6: pembahagi dua sama sudut ----
B = (80, 205); Aa, Cc = D(B, 60, 205), (340, 205); r1, r2 = 92, 92
E1, E2 = D(B, 0, r1), D(B, 60, r1)
X = max(silang(E1, r2, E2, r2), key=lambda q: jrk(q, B))
assert dkt(arah(B, X), 30) and dkt(ukur(Aa, B, X), 30) and dkt(ukur(X, B, Cc), 30)
gl = L(B, Aa, TX, 3) + L(B, Cc, TX, 3) + T(Aa[0] - 18, Aa[1] + 4, i('A'), TX, 19) + T(340, 228, i('C'), TX, 19) + T(76, 228, i('B'), TX, 19)
l1 = lambda op=1: lk(B, r1, -8, 70, op=op)
l2 = lambda op=1: lkt(E1, X, r2, 12, op) + lkt(E2, X, r2, 12, op)
P1 = [(rajah(gl + l1() + jangka(B, D(B, 70, r1), 66, 160), 'Lengkok berpusat B memotong AB dan BC'), [f'Berpusat di titik {i("B")}, bina satu lengkok supaya bersilang dengan garis {i("AB")} dan garis {i("BC")}.']),
      (rajah(gl + l1(.6) + l2() + jangka(E2, D(E2, arah(E2, X) + 12, r2), 62, 90), 'Dua lengkok bersilang di antara AB dan BC'), [f'Berpusat di dua titik persilangan yang dibina dalam {st_(1)}, dengan bukaan jangka lukis yang sama, bina satu lengkok dari setiap titik sehingga kedua-duanya bersilang.']),
      (rajah(gl + l1(.6) + l2(.6) + L(B, D(B, 30, 238), GR, 4) + T(*D(B, 30, 256), i('D'), TX, 19) + sud(B, 0, 30, '30°', PK, 44, 15, 66) + sud(B, 30, 60, '30°', PK, 38, 15, 62), 'Garis BD membahagi sudut ABC kepada dua sudut 30 darjah'), [f'Lukis satu garis lurus yang menyambungkan titik persilangan kedua-dua lengkok itu dengan titik {i("B")} menggunakan pembaris.', f'Garis itu ialah pembahagi dua sama sudut bagi {an("ABC")} dan {an("DBC")} = {an("ABD")} = 30°.'])]
S(s, 'PEMBINAAN', 'Membina sudut 30° dengan konsep pembahagi dua sama sudut', '', '',
  p(f'<b>Pembahagi dua sama sudut</b> ialah satu garis lurus yang membahagi satu sudut kepada dua sudut yang sama saiz.<br>Bina sudut 30° dengan membina pembahagi dua sama sudut bagi {an("ABC")} yang bernilai 60°.') + bina(P1, c, 12, 226, 78))

# ---- Contoh 2: sudut 45 ----
K = (150, 205); ra, rb, rc, rd = 60, 88, 104, 96
F1, F2 = (K[0] - ra, 205), (K[0] + ra, 205); Y1 = min(silang(F1, rb, F2, rb), key=lambda q: q[1])
G1, G2 = D(K, 0, rc), D(K, 90, rc); X = max(silang(G1, rd, G2, rd), key=lambda q: jrk(q, K))
assert dkt(Y1[0], K[0]) and dkt(arah(K, X), 45)
gl = L((30, 205), (370, 205), TX, 3) + tk(K) + T(150, 229, i('K'), TX, 19)
sr = lambda op: lkt(K, F1, ra, 10, op) + lkt(K, F2, ra, 10, op) + lkt(F1, Y1, rb, 12, op) + lkt(F2, Y1, rb, 12, op) + L((150, 22), K, MU3, 3, '7 7') + tgk(K, 90)
P1 = [(rajah(gl + sr(1), 'Garis serenjang melalui K'), [f'Bina garis serenjang yang melalui titik {i("K")}.']),
      (rajah(gl + sr(.5) + lk(K, rc, -8, 98), 'Lengkok berpusat K memotong kedua-dua garis'), [f'Berpusat di titik {i("K")}, bina satu lengkok supaya bersilang dengan garis serenjang dan garis lurus itu.']),
      (rajah(gl + sr(.5) + lk(K, rc, -8, 98, op=.6) + lkt(G1, X, rd, 12) + lkt(G2, X, rd, 12) + L(K, D(K, 45, 240), GR, 4) + sud(K, 0, 45, '45°', PK, 40, 18, 66), 'Pembahagi dua sama sudut membentuk 45 darjah'), ['Bina pembahagi dua sama sudut bagi sudut 90° itu. Sudut yang terbentuk ialah 45°.'])]
Kk = (26, 122)
pd = f'<polygon points="{Kk[0]},{Kk[1]} {Kk[0] + 100},{Kk[1]} {Kk[0] + 100},{Kk[1] - 100}" fill="{PA}" fill-opacity=".45" stroke="{PA}" stroke-width="4" stroke-linejoin="round"/>' + sud(Kk, 0, 45, '45°', TX, 26, 15, 46) + T(20, 138, i('K'), TX, 17)
S(s, 'CONTOH 2', 'Membina sudut 45°', '', '',
  '<div style="display:flex;gap:26px;align-items:center;width:100%"><div style="flex:1;min-width:0">' + p('Gambar rajah di sebelah menunjukkan sebuah baji kayu. Dengan menggunakan jangka lukis dan pembaris sahaja, bina sudut 45° pada titik <i>K</i>.') + p('<b>Penyelesaian:</b> Bina garis serenjang, kemudian bina pembahagi dua sama sudut.')
  + f'</div><div style="flex:none;width:118px">{rajah(pd, "Baji kayu dengan sudut 45 darjah di K", 150, 150)}</div></div>' + bina(P1, c, 14, 222, 76)
  + note('Sudut 60° dan pembahagi dua sama sudut menjadi asas pembinaan sudut lain. Contoh: 60° ÷ 2 = 30°, 90° ÷ 2 = 45°, 60° + 60° = 120°.'))

# ---- jenis sudut + Contoh 3 ----
def jns(V, d1, d2, col, r=26, w=150, h=100, tegak=False, l1=62, l2=62, aria=''):
    return rajah(L(V, D(V, d1, l1), TX, 3) + (L(V, D(V, d2, l2), TX, 3) if (d2 - d1) % 360 else '') + (tgk(V, d1, 16, col) if tegak else (f'<circle cx="{V[0]}" cy="{V[1]}" r="{r}" fill="{col}" fill-opacity=".35" stroke="{col}" stroke-width="2.6"/>' + RJ.dot(V, TX, 3.5) if d2 - d1 == 360 else sud(V, d1, d2, '', col, r, isi=True))), aria, w, h)
JS = [('Sudut tirus', 'kurang daripada 90°', jns((40, 80), 0, 45, TR, 28, l1=80, l2=80, aria='Sudut tirus 45 darjah'), TR), ('Sudut tegak', '90°', jns((50, 82), 0, 90, GR, tegak=True, l1=70, l2=70, aria='Sudut tegak'), GR),
      ('Sudut cakah', f'90° &lt; {i("x")} &lt; 180°', jns((75, 80), 0, 135, AM, l2=80, aria='Sudut cakah 135 darjah'), AM), ('Sudut pada garis lurus', '180°', jns((75, 70), 0, 180, PA, aria='Sudut pada garis lurus'), PA),
      ('Sudut refleks', f'180° &lt; {i("x")} &lt; 360°', jns((62, 48), 0, 325, PK, 22, l1=75, l2=75, aria='Sudut refleks 325 darjah'), PK), ('Sudut putaran lengkap', '360°', jns((65, 50), 0, 360, PU, 32, l1=70, aria='Sudut putaran lengkap'), PU)]
c3 = lambda t, V, d1, d2, j: f'<div style="display:flex;align-items:center;gap:10px;min-width:0"><b>{t}</b><div style="flex:none;width:165px">{jns(V, d1, d2, PK, 24, 165, 105, l1=85, l2=85, aria="Sudut " + t)}</div><span class="rv" style="font-weight:700;font-size:20px;color:{AM}">{j}</span></div>'
for d, j in ((55, 'tirus'), (150, 'cakah'), (240, 'refleks')):
    assert j == ('tirus' if d < 90 else 'cakah' if d < 180 else 'refleks')
S(s, 'JENIS SUDUT', 'Pelbagai jenis sudut', '', '',
  p('Kita dapat mengelaskan sudut berdasarkan nilai sudut seperti yang berikut.')
  + grid(6, *[kad(tengah(n, cl, 17) + g + tengah(r_, TX, 16), cl) for n, r_, g, cl in JS], gap=10, mn_=150)
  + p('<b>CONTOH 3</b> Nyatakan jenis sudut yang ditandakan dalam setiap gambar rajah yang berikut.')
  + kad(grid(3, c3('(a)', (30, 90), 0, 55, 'Sudut tirus'), c3('(b)', (90, 82), 0, 150, 'Sudut cakah'), c3('(c)', (75, 32), 0, 240, 'Sudut refleks'), mn_=240)))

# ---- pasangan sudut ----
def seb(V, d0, d1, d2, w=220, l=85, h=120, tg_=False, lr=(56, 46), r=(28, 22)):
    a, b = d1 - d0, d2 - d1
    return rajah(''.join(L(V, D(V, d, l), TX, 3) for d in {d0, d1, d2 % 360}) + sud(V, d0, d1, f'{a}°', PK, r[0], 15, lr[0]) + sud(V, d1, d2, f'{b}°', AM, r[1], 15, lr[1]) + (tgk(V, 0, 11, MU) if tg_ else ''), f'Sudut bersebelahan {a} dan {b} darjah', w, h), a + b
def asg(V1, a, b1, V2, b, b2, h=120, w=220, l=75):
    f_ = lambda V, x, d, col: L(V, D(V, d, l), TX, 3) + L(V, D(V, d + x, l), TX, 3) + sud(V, d, d + x, f'{x}°', col, 18 if x > 180 else 22, 15, 38 if x > 180 else 62 if x < 40 else 40)
    return rajah(f_(V1, a, b1, PK) + f_(V2, b, b2, AM), f'Dua sudut terpisah {a} dan {b} darjah', w, h), a + b
PS = []
for nm, tot, col, x1, x2, kt in (('Sudut pelengkap', 90, TR, seb((66, 106), 0, 35, 90, tg_=False, l=92), asg((22, 106), 25, 0, (132, 106), 65, 0), 'satu sudut tegak'),
                             ('Sudut penggenap', 180, GR, seb((110, 100), 0, 50, 180), asg((60, 100), 110, 0, (150, 100), 70, 0, l=62), 'satu garis lurus'),
                             ('Sudut konjugat', 360, PK, seb((110, 62), 0, 150, 360, l=80, lr=(42, 40), r=(24, 19)), asg((14, 96), 60, 0, (164, 66), 300, 0, l=54), 'satu putaran lengkap')):
    assert x1[1] == x2[1] == tot
    PS.append(kad(f'<div><b style="color:{col}">{nm}</b> ialah pasangan sudut yang jumlah ukuran sudutnya ialah <b>{tot}°</b>.</div><div style="max-width:205px;margin:4px auto 0">{x1[0]}</div><div style="font-size:15px">Kedua-dua sudut terletak bersebelahan dan membentuk {kt}.</div><div style="max-width:205px;margin:6px auto 0;border-top:1px solid #22304A;padding-top:4px">{x2[0]}</div><div style="font-size:15px">Kedua-dua sudut terpisah tetapi hasil tambah dua sudut itu tetap {tot}°.</div>', col, rv=True))
S(s, 'PASANGAN SUDUT', 'Sudut pelengkap, sudut penggenap dan sudut konjugat', '', '', p('Pasangan sudut boleh bersebelahan atau tidak bersebelahan.') + grid(3, *PS))

for a, b, t in ((64, 26, 90), (47, 133, 180), (75, 285, 360)):
    assert a + b == t
ob = lambda t, n: f'Oleh sebab hasil tambah dua sudut ialah {t}°, maka pasangan sudut itu ialah {n}.'
S(s, 'CONTOH 4 DAN 5', 'Menentukan pasangan sudut',
  p('<b>CONTOH 4</b> Tentukan sama ada setiap pasangan sudut yang berikut ialah sudut pelengkap, sudut penggenap atau sudut konjugat. Berikan sebab untuk jawapan anda.<br>(a) 64° dan 26° &nbsp; (b) 47° dan 133° &nbsp; (c) 75° dan 285°')
  + work([('', ['<b style="color:#FBBF24">(a)</b> 64° + 26° = 90°', ob(90, 'sudut pelengkap')]), ('', ['<b style="color:#FBBF24">(b)</b> 47° + 133° = 180°', ob(180, 'sudut penggenap')]), ('', ['<b style="color:#FBBF24">(c)</b> 75° + 285° = 360°', ob(360, 'sudut konjugat')])], s, 1, 18),
  stack(p(f'<b>CONTOH 5</b> Diberi bahawa sudut konjugat bagi {i("p")} ialah 135°. Cari nilai {i("p")}.'),
        work([('', [f'{i("p")} + 135° = 360°', f'{i("p")} = 360° − 135°', f'{i("p")} = 225°'])], s, 1, 21),
        note('Hasil tambah: pelengkap 90°, penggenap 180°, konjugat 360°.')))
assert 360 - 135 == 225

O = (240, 245); r_, s_ = 90 - 62, 180 - 28
assert (r_, s_) == (28, 152) and 80 - 62 == 18 and 108 + s_ == 260
v = ''.join(L(O, D(O, d, 190), TR, 3.5) for d in (18, 80, 108, 260)) + sud(O, 18, 80, '62°', AM, 44, 19, 70) + sud(O, 80, 108, i('r'), PK, 58, 21, 76) + sud(O, 108, 260, i('s'), GR, 36, 21, 56)
S(s, 'CONTOH 6', 'Mencari nilai sudut pelengkap dan sudut penggenap',
  p(f'Dalam gambar rajah di sebelah, {i("r")} dan 62° ialah sudut pelengkap, serta {i("r")} dan {i("s")} ialah sudut penggenap. Cari nilai {i("r")} dan nilai {i("s")}.')
  + work([('', [f'{i("r")} + 62° = 90°' + sebab(f'{i("r")} dan 62° ialah sudut pelengkap.'), f'{i("r")} = 90° − 62°', f'{i("r")} = 28°']),
          ('', [f'{i("r")} + {i("s")} = 180°' + sebab(f'{i("r")} dan {i("s")} ialah sudut penggenap.'), f'28° + {i("s")} = 180°', f'{i("s")} = 180° − 28°', f'{i("s")} = 152°'])], s, 1, 21),
  svgh(v, 'Sudut 62 darjah, r dan s pada satu titik', 470))

# ---- garis bersilang ----
O1, O2 = (250, 118), (250, 348)
v = (''.join(L(D(O1, d, 175), D(O1, d + 180, 175), TR, 3.5) for d in (28, 152)) + sud(O1, -28, 28, i('a'), PK, 42, 21, 62) + sud(O1, 152, 208, i('a'), PK, 42, 21, 62) + sud(O1, 28, 152, i('b'), AM, 30, 21, 48) + sud(O1, 208, 332, i('b'), AM, 30, 21, 48)
     + L((30, 226), (470, 226), BD, 2) + ''.join(L(D(O2, d, 105), D(O2, d + 180, 105), TR, 3.5) for d in (45, 135)) + ''.join(tgk(O2, d, 19) for d in (45, 135, 225, 315)))
S(s, 'KONSEP', 'Sudut pada garis bersilang',
  p('Berikut merupakan sudut-sudut pada dua garis yang bersilang.')
  + bul(s, ['Dua <b>sudut bertentang bucu</b> pada garis bersilang adalah <b>sama</b>.', f'Hasil tambah dua <b>sudut bersebelahan</b> pada garis bersilang ialah 180° ({i("a")} + {i("b")} = 180°).', 'Jika dua garis bersilang adalah <b>berserenjang</b> antara satu sama lain, maka semua sudut pada garis bersilang ialah 90°.'])
  + note(f'Jika {i("a")} = 56°, maka {i("b")} = 180° − 56° = 124°. Empat sudut itu ialah 56°, 124°, 56° dan 124°.', 'Contoh:'),
  svgh(v, 'Dua garis bersilang dengan sudut a dan b; dua garis bersilang yang berserenjang', 470))

O = (165, 170); g = -14; Bb = D(O, g, 185); e = g + 35
P_, R_, T_, S_ = D(O, g + 180, 130), D(O, g, 300), D(O, e, 135), D(O, e + 180, 135); W_, U_ = D(Bb, g + 90, 120), D(Bb, g - 90, 120)
assert dkt(ukur(P_, O, S_), 35) and dkt(ukur(P_, O, T_), 145) and dkt(ukur(O, Bb, U_), 90) and dkt(ukur(T_, O, R_), 35)
v = (L(P_, R_, TR, 3.5) + L(S_, T_, TR, 3.5) + L(W_, U_, TR, 3.5) + ''.join(T(*q, i(t), TX, 19) for q, t in ((D(O, g + 180, 146), 'A'), (D(O, g, 316), 'C'), (D(O, e, 152), 'E'), (D(O, e + 180, 152), 'D'), (D(Bb, g + 90, 138), 'G'), (D(Bb, g - 90, 138), 'F'), ((O[0] + 4, O[1] + 34), 'O'), ((Bb[0] + 22, Bb[1] - 22), 'B')))
     + sud(O, g, e, '35°', AM, 44, 17, 68) + sud(O, g + 180, e + 180, i('x'), PK, 44, 20, 60) + sud(O, e, g + 180, i('y'), GR, 28, 20, 46) + sud(Bb, g + 180, g + 270, i('z'), PK, 28, 20, 46) + tgk(Bb, g - 90, 17, AM))
S(s, 'CONTOH 7', 'Menentukan nilai sudut berkaitan garis bersilang',
  p(f'Dalam gambar rajah di sebelah, {i("AOBC")}, {i("DOE")} dan {i("FBG")} ialah garis lurus. Cari nilai {i("x")}, {i("y")} dan {i("z")}.')
  + work([('', [f'{i("x")} = 35°' + sebab(f'{i("x")} dan 35° ialah sudut bertentang bucu pada garis bersilang.')]),
          ('', [f'{i("y")} + 35° = 180°' + sebab(f'{i("y")} dan 35° ialah sudut bersebelahan pada garis bersilang.'), f'{i("y")} = 180° − 35°', f'{i("y")} = 145°']),
          ('', [f'{i("z")} = 90°' + sebab('Sudut pada dua garis bersilang yang berserenjang antara satu sama lain ialah 90°.')])], s, 1, 20),
  svgh(v, 'Garis AOBC bersilang dengan DOE di O dan dengan FBG di B secara serenjang', 390))

B = (350, 90); H = D(B, 234, 200); Dd = (350, 380); Ff, Gg, Ee = D(H, 234, 125), D(H, 198, 135), D(H, 18, 92)
xx = 180 / 5
assert xx == 36 and dkt(ukur(Gg, H, Ff), 36) and dkt(ukur(Gg, H, B), 4 * 36) and dkt(ukur(B, H, Ee), 36) and dkt(ukur(H, B, Dd), 36) and dkt(ukur((40, 90), B, H), 54) and 90 + 36 + 54 == 180
v = (L((50, 90), (450, 90), TR, 3.5) + L(B, Dd, TR, 3.5) + L(B, Ff, TR, 3.5) + L(Gg, Ee, TR, 3.5)
     + ''.join(T(*q, i(t), TX, 19) for q, t in (((44, 68), 'A'), ((350, 66), 'B'), ((456, 68), 'C'), ((350, 402), 'D'), (D(H, 234, 143), 'F'), (D(H, 198, 152), 'G'), ((Ee[0] + 12, Ee[1] - 12), 'E'), ((H[0] + 12, H[1] + 24), 'H')))
     + tgk(B, 270, 18, AM) + sud(B, 234, 270, i('y'), GR, 62, 20, 82) + sud(B, 180, 234, i('z'), PU, 40, 20, 60) + sud(H, 198, 234, i('x'), PK, 48, 20, 66) + sud(H, 54, 198, f'4{i("x")}', AM, 28, 20, 50) + sud(H, 18, 54, i('y'), GR, 48, 20, 66))
S(s, 'CONTOH 8', 'Menyelesaikan masalah yang melibatkan pelbagai sudut',
  p(f'Encik Rajan membina sebuah pintu pagar kayu. Gambar rajah di sebelah menunjukkan sebahagian daripada rangka pintu pagar tersebut. {i("ABC")}, {i("GHE")} dan {i("FHB")} ialah garis lurus. Cari nilai {i("x")}, {i("y")} dan {i("z")}.')
  + work([('', [f'{i("x")} + 4{i("x")} = 180°' + sebab('sudut bersebelahan pada garis bersilang'), f'5{i("x")} = 180°', f'{i("x")} = {fr("180°", 5)} = 36°']),
          ('', [f'{i("y")} = {i("x")} = 36°' + sebab('sudut bertentang bucu')]),
          ('', [f'90° + {i("y")} + {i("z")} = 180°' + sebab('sudut pada garis lurus'), f'90° + 36° + {i("z")} = 180°', f'{i("z")} = 180° − 90° − 36°', f'{i("z")} = 54°'])], s, 1, 19),
  svgh(v, 'Rangka pintu pagar: ABC mendatar, BD serenjang, FHB dan GHE bersilang di H', 430))

# =====================================================================
# 6.2 GARIS SELARI DAN GARIS RENTAS LINTANG
# =====================================================================
s = '6.2'
c = COL[s]
r1, r2 = ((70, 60), (330, 60)), ((50, 170), (310, 170))
q1, q2 = ((60, 290), (330, 330)), ((50, 420), (330, 410))
v = (L(*r1, TR, 3.5) + L(*r2, TR, 3.5) + apan(*r1, .35, TR, w=3.5) + apan(*r2, .35, TR, w=3.5) + L((250, 22), (150, 208), PA, 3.5)
     + T(345, 60, 'garis selari', TR, 16, 'start') + T(325, 170, 'garis selari', TR, 16, 'start') + T(222, 116, 'garis rentas lintang', PA, 16, 'start')
     + L((30, 240), (470, 240), BD, 2) + L(*q1, PU, 3.5) + L(*q2, PU, 3.5) + L((240, 262), (150, 450), PA, 3.5) + T(214, 380, 'garis rentas lintang', PA, 16, 'start') + T(345, 330, 'bukan garis', PU, 16, 'start') + T(345, 350, 'selari', PU, 16, 'start'))
S(s, 'DEFINISI', 'Garis selari dan garis rentas lintang',
  de(s, '<b>Garis selari</b> ialah garis lurus yang berada pada satah yang sama dan tidak bersilang antara satu sama lain.')
  + p('Jarak serenjang antara garis-garis selari sentiasa sama. Garis selari ditandakan dengan anak panah "<b>→</b>".')
  + f'<div class="sl-def" style="--c:{PA}"><p><b>Garis rentas lintang</b> ialah garis lurus yang bersilang dengan dua atau lebih garis, sama ada garis selari atau bukan garis selari.</p></div>'
  + note('Rel landasan kereta api ialah contoh garis selari: jaraknya sentiasa sama dan tidak akan bertemu.', 'Info:'),
  svgh(v, 'Garis rentas lintang memotong dua garis selari dan dua garis yang bukan selari', 470))

# ---- pembinaan garis selari ----
Pq, Qq, Rr = (90, 195), (280, 195), (135, 85); rp, rq = jrk(Pq, Rr), jrk(Pq, Qq)
X = min(silang(Qq, rp, Rr, rq), key=lambda q: q[1])
assert dkt(X[1], Rr[1]) and dkt(X[0] - Rr[0], Qq[0] - Pq[0])
gl = L((64, 195), (306, 195), TX, 3) + tk(Pq) + tk(Qq) + T(90, 220, i('P'), TX, 20) + T(280, 220, i('Q'), TX, 20) + ttk(Rr)
RL = T(135, 62, i('R'), TX, 20)
l1 = lambda op=1: lkt(Pq, Rr, rp, 14, op); l2 = lambda op=1: lkt(Qq, X, rp, 14, op); l3 = lambda op=1: lkt(Rr, X, rq, 9, op)
sl = lambda d: D(Pq, d, 0)
t1, t2 = (252, 40), (150, 236)
P1 = [(rajah(gl + RL + l1() + jangka(Pq, D(Pq, arah(Pq, Rr) + 14, rp), 74, 170), 'Lengkok berpusat P melalui R', 400, 250), [f'Tetapkan bukaan jangka lukis sama dengan jarak {i("PR")}.', f'Berpusat di titik {i("P")}, bina satu lengkok yang melalui titik {i("R")}.']),
      (rajah(gl + RL + l1(.6) + l2() + jangka(Qq, D(Qq, arah(Qq, X) + 14, rp), 74, 170), 'Lengkok berpusat Q di atas garis PQ', 400, 250), ['Kekalkan bukaan jangka lukis.', f'Berpusat di titik {i("Q")}, bina satu lengkok di atas garis {i("PQ")}.']),
      (rajah(gl + T(118, 64, i('R'), TX, 20) + l1(.6) + l2(.6) + l3() + jangka(Rr, X, 110, 90), 'Lengkok berpusat R memotong lengkok dari Q', 400, 250), [f'Tetapkan bukaan jangka lukis sama dengan jarak {i("PQ")}.', f'Berpusat di titik {i("R")}, bina satu lengkok supaya bersilang dengan lengkok yang dibina dalam {st_(4)}.']),
      (rajah(L((64, 195), (306, 195), TX, 3) + gl + RL + l1(.6) + l2(.6) + l3(.6) + L(Rr, D(X, 0, 26), GR, 4) + apan(Rr, X, .3, GR, w=4) + apan(Pq, Qq, .3, TX) + rvs(L(t1, t2, PA, 3.5)), 'Garis melalui R selari dengan PQ dan satu garis rentas lintang', 400, 250),
       [f'Lukis satu garis lurus yang menyambungkan titik persilangan kedua-dua lengkok itu dengan titik {i("R")} menggunakan pembaris.', f'Garis itu ialah garis yang selari dengan garis {i("PQ")} dan melalui titik {i("R")}.'])]
S(s, 'PEMBINAAN', 'Membina garis selari dan garis rentas lintang', '', '',
  p(f'Bina satu garis yang selari dengan garis {i("PQ")} dan melalui titik {i("R")}.') + bina(P1, c, 16, 220, 35, 2, True)
  + note(f'Lukis satu garis lurus yang bersilang dengan kedua-dua garis selari itu. Garis tersebut ialah <b style="color:{PA}">garis rentas lintang</b>.', 'Seterusnya:'))


# ---- tiga jenis sudut ----
def rl(w=400, h=230, d=62, A=(235, 64), jr=100, x1=40, x2=365, col=TR):
    """dua garis selari mendatar + garis rentas lintang pada d darjah; pulang (svg, titik atas, titik bawah)"""
    B = (A[0] - jr / math.tan(math.radians(d)), A[1] + jr)
    o = L((x1, A[1]), (x2, A[1]), col, 3.5) + L((x1, B[1]), (x2, B[1]), col, 3.5) + apan((x1, A[1]), (x2, A[1]), .86, col, w=3.5) + apan((x1, B[1]), (x2, B[1]), .86, col, w=3.5) + L(D(A, d, 62), D(B, d + 180, 62), PA, 3.5)
    assert dkt(arah(B, A), d)
    return o, A, B


o, A, B = rl()
g1 = o + sud(A, 0, 62, '62°', PK, 34, 18, 58, True) + sud(B, 0, 62, '62°', PK, 34, 18, 58, True)
g2 = o + sud(A, 180, 242, '62°', AM, 34, 18, 58, True) + sud(B, 0, 62, '62°', AM, 34, 18, 58, True)
g3 = o + sud(A, 242, 360, '118°', GR, 26, 18, 50, True) + sud(B, 0, 62, '62°', PU, 34, 18, 58, True)
assert 118 + 62 == 180
S(s, 'KONSEP', 'Sudut sepadan, sudut selang-seli dan sudut pedalaman', '', '',
  p('Apabila garis rentas lintang memotong garis selari, beberapa sudut akan terbentuk seperti yang berikut.')
  + grid(3, *[kad(tengah(n, cl, 20) + f'<div style="width:80%;margin:0 auto">{rajah(g, n, 400, 214, y0=6)}</div>' + f'<div>{t}</div><div style="margin-top:8px;font-weight:700;font-size:18px;color:{cl}">{h}</div>', cl, True) for n, g, t, h, cl in (
      ('Sudut sepadan', g1, 'Pasangan sudut pada kedudukan yang sama di setiap persilangan garis rentas lintang dengan garis selari.', 'Pasangan sudut sepadan adalah sama nilai.', PK),
      ('Sudut selang-seli', g2, 'Pasangan sudut yang terletak di antara kedua-dua garis selari pada sebelah garis rentas lintang yang bertentangan.', 'Pasangan sudut selang-seli adalah sama nilai.', AM),
      ('Sudut pedalaman', g3, 'Pasangan sudut yang terletak di antara kedua-dua garis selari pada sebelah garis rentas lintang yang sama.', 'Pasangan sudut pedalaman ialah sudut penggenap.', GR))])
  + note('Cari bentuk huruf F bagi sudut sepadan, Z bagi sudut selang-seli dan C bagi sudut pedalaman.', 'Tip:'))

o, A, B = rl(d=52, jr=104, A=(248, 72))
SD = {'a': (A, 52, 180), 'b': (A, 0, 52), 'c': (A, 180, 232), 'd': (A, 232, 360), 'e': (B, 52, 180), 'f': (B, 0, 52), 'g': (B, 180, 232), 'h': (B, 232, 360)}
val = {k: q[2] - q[1] for k, q in SD.items()}
assert all(val[a] == val[b] for a, b in ('ae', 'bf', 'cg', 'dh', 'cf', 'de')) and val['c'] + val['e'] == 180 == val['d'] + val['f']
def lapan(w):
    return o + ''.join(sud(q[0], q[1], q[2], i(k), w.get(k, MU3), 30 if q[2] - q[1] < 90 else 24, 19, 48 if q[2] - q[1] < 90 else 42, k in w, 2.6 if k in w else 1.6) for k, q in SD.items())
S(s, 'RUMUSAN', 'Perkaitan antara lapan sudut', '', '',
  p('Perkaitan antara sudut-sudut yang dihasilkan oleh persilangan antara dua garis selari dengan garis rentas lintang boleh diringkaskan seperti yang berikut.')
  + grid(3, *[kad(tengah(n, cl, 20) + f'<div style="width:88%;margin:0 auto">{rajah(lapan(w), n, 400, 236, y0=8)}</div>' + tengah(h, TX, 20), cl, True) for n, w, h, cl in (
      ('Sudut sepadan', dict(a=GR, e=GR, b=PK, f=PK, c=TR, g=TR, d=AM, h=AM), f'∠{i("a")} = ∠{i("e")} &nbsp;&nbsp; ∠{i("b")} = ∠{i("f")}<br>∠{i("c")} = ∠{i("g")} &nbsp;&nbsp; ∠{i("d")} = ∠{i("h")}', PK),
      ('Sudut selang-seli', dict(c=TR, f=TR, d=AM, e=AM), f'∠{i("c")} = ∠{i("f")}<br>∠{i("d")} = ∠{i("e")}', AM),
      ('Sudut pedalaman', dict(c=TR, e=TR, d=AM, f=AM), f'∠{i("c")} + ∠{i("e")} = 180°<br>∠{i("d")} + ∠{i("f")} = 180°', GR))])
  + note('Setiap pasangan sudut ditunjukkan dengan warna yang sama.', 'Info:'))


# ---- menentukan garis selari ----
def uji(d1, d2, t1, t2):
    """AB condong 0, CD condong ikut nilai; garis rentas lintang 65 darjah"""
    A, B = (225, 78), D((225, 78), 245, 118)
    o = L(D(A, d1, 150), D(A, d1 + 180, 150), TR, 3.5) + L(D(B, d2, 170), D(B, d2 + 180, 120), TR, 3.5) + L(D(A, 65, 58), D(B, 245, 50), PA, 3.5)
    o += ''.join(T(*q, i(t), TX, 19) for q, t in ((D(A, d1 + 180, 166), 'A'), (D(A, d1, 166), 'B'), (D(B, d2 + 180, 136), 'C'), (D(B, d2, 186), 'D')))
    return o + t1(A) + t2(B)
k1 = uji(0, 0, lambda V: sud(V, 65, 180, '115°', PK, 26, 17, 50), lambda V: sud(V, 65, 180, '115°', PK, 26, 17, 50))
k2 = uji(0, 0, lambda V: sud(V, 180, 245, '65°', PK, 30, 17, 54), lambda V: sud(V, 0, 65, '65°', PK, 30, 17, 54))
k3 = uji(0, 0, lambda V: sud(V, 245, 360, '115°', PK, 26, 17, 50), lambda V: sud(V, 0, 65, '65°', PK, 30, 17, 54))
k4 = uji(0, -8, lambda V: sud(V, 245, 360, '115°', PK, 26, 17, 50), lambda V: sud(V, -8, 65, '73°', PK, 30, 17, 54))
assert 115 + 65 == 180 and 115 + 73 == 188 != 180
ya, tak = (f'<b style="color:{GR}">{i("AB")} selari dengan {i("CD")}.</b>', f'<b style="color:{RD}">{i("AB")} tidak selari dengan {i("CD")}.</b>')
S(s, 'KONSEP', 'Menentukan sama ada dua garis adalah selari', '', '',
  p('Dua garis lurus yang dipotong oleh garis rentas lintang adalah selari jika sudut sepadannya sama, <b>atau</b> sudut selang-selinya sama, <b>atau</b> hasil tambah sudut pedalamannya ialah 180°.')
  + p(f'Tentukan sama ada {i("AB")} selari dengan {i("CD")} dalam setiap gambar rajah yang berikut. Berikan sebab.')
  + grid(4, *[kad(f'<b>{l_}</b>' + rajah(g, l_, 400, 250) + f'<div class="rv" style="margin-top:6px">{t}<br>{r_}</div>') for l_, g, t, r_ in (
      ('(a)', k1, 'Mempunyai sudut sepadan yang sama, iaitu 115°.', ya), ('(b)', k2, 'Mempunyai sudut selang-seli yang sama, iaitu 65°.', ya),
      ('(c)', k3, 'Hasil tambah sudut pedalaman = 115° + 65° = 180°.', ya), ('(d)', k4, 'Hasil tambah sudut pedalaman = 115° + 73° = 188°, bukan 180°.', tak))], mn_=230))

# ---- Contoh 9 ----
G = (215, 95); E = D(G, 265, 105); t = 3
A, Cc, Bb, Ff, Dd = D(G, 180 + t, 150), D(G, t, 160), D(G, 85, 72), D(E, 180 + t, 140), D(E, t, 170)
assert dkt(ukur(A, G, Bb), 98) and dkt(ukur(Cc, G, E), 98) and dkt(ukur(Dd, E, G), 82) and 180 - 98 == 82
va = (L(A, Cc, TR, 3.5) + L(Ff, Dd, TR, 3.5) + apan(A, Cc, .8, TR, w=3.5) + apan(Ff, Dd, .8, TR, w=3.5) + L(Bb, E, PA, 3.5) + sud(G, 85, 183, '98°', AM, 26, 17, 48) + sud(E, 3, 85, i('x'), PK, 28, 20, 46)
      + ''.join(T(*q, i(n), TX, 18) for q, n in ((D(G, 180 + t, 166), 'A'), (D(G, t, 176), 'C'), (D(G, 85, 86), 'B'), (D(E, 180 + t, 156), 'F'), (D(E, t, 186), 'D'), ((G[0] - 16, G[1] + 20), 'G'), ((E[0], E[1] + 22), 'E'))))
F_ = (160, 118); Cc = D(F_, 25, 165); A, Bb, Ee, Dd = D(F_, 205, 75), D(F_, 109, 78), D(F_, 289, 118), D(Cc, 289, 130)
assert dkt(ukur(Bb, F_, Cc), 84) and dkt(ukur(F_, Cc, Dd), 84) and 360 - 84 == 276
vb = (L(A, Cc, PA, 3.5) + L(Bb, Ee, TR, 3.5) + L(Cc, Dd, TR, 3.5) + apan(Bb, Ee, .8, TR, w=3.5) + apan(Cc, Dd, .6, TR, w=3.5) + sud(F_, 25, 109, '84°', AM, 26, 17, 46) + sud(Cc, 289, 565, i('x'), PK, 20, 20, 38)
      + ''.join(T(*q, i(n), TX, 18) for q, n in ((D(F_, 205, 92), 'A'), (D(F_, 109, 94), 'B'), (D(F_, 289, 134), 'E'), (D(Cc, 289, 146), 'D'), ((F_[0] + 6, F_[1] + 26), 'F'), ((Cc[0] - 4, Cc[1] + 26), 'C'))))
S(s, 'CONTOH 9', 'Menentukan nilai sudut pada garis selari', '', '',
  p(f'Berdasarkan setiap gambar rajah yang diberi, tentukan nilai {i("x")}.')
  + grid(2, kad(f'<div style="font-size:19px">(a) {i("BGE")} ialah garis lurus. {i("AGC")} dan {i("FED")} ialah dua garis lurus yang selari.</div><div style="max-width:315px;margin:0 auto">{rajah(va, "Garis selari AGC dan FED dipotong oleh BGE", 420, 245)}</div>'
                + work([('', [f'{an("CGE")} = {an("AGB")} = 98°' + sebab('sudut bertentang bucu'), f'{an("DEG")} + {an("CGE")} = 180°' + sebab('sudut pedalaman'), f'{i("x")} + 98° = 180°', f'{i("x")} = 180° − 98° = 82°'])], s, 1, 18)),
         kad(f'<div style="font-size:19px">(b) {i("AFC")} ialah garis lurus. {i("BFE")} dan {i("CD")} ialah dua garis lurus yang selari.</div><div style="max-width:315px;margin:0 auto">{rajah(vb, "Garis selari BFE dan CD dipotong oleh AFC", 420, 255)}</div>'
             + work([('', [f'{an("DCF")} = {an("BFC")} = 84°' + sebab('sudut selang-seli'), f'{i("x")} + 84° = 360°' + sebab('sudut putaran lengkap'), f'{i("x")} = 360° − 84°', f'{i("x")} = 276°'])], s, 1, 18)), mn_=420))

# ---- Contoh 10 ----
E = (225, 70); al, be = 25, 130
F_, G, I_ = D(E, 180 + al, 100), D(E, 180 + al, 190), D(E, 180 + al + be, 90)
J, Cc = (I_[0] + 58, I_[1]), (I_[0] + 165, I_[1]); Dd = D(J, al, 95); H = (F_[0], F_[1] + 110); Bb = (F_[0], F_[1] + 215); A = D(H, 180 + al, 90); Kk = D(I_, al, 105)
xv, yv = 180 - (90 + al), be + al
assert (xv, yv) == (65, 155) and dkt(ukur(E, F_, H), 115) and dkt(ukur(A, H, Bb), 65) and dkt(ukur(F_, E, I_), 130) and dkt(ukur(E, I_, J), 155) and dkt(ukur(Dd, J, Cc), 25) and dkt(ukur(E, I_, Kk), 130)
def bgn(penuh=True):
    o = L(G, E, TR, 3.5) + L(E, I_, TX, 3.5) + L(I_, Cc, TX, 3.5) + L(J, Dd, TR, 3.5) + apan(G, F_, .5, TR, w=3.5) + apan(J, Dd, .75, TR, w=3.5)
    o += sud(E, 205, 335, '130°', AM, 24, 16, 42) + sud(J, 0, 25, '25°', AM, 46, 15, 68) + sud(I_, 0, 155, i('y'), GR, 20, 20, 36)
    lb_ = [(D(E, 90, 18), 'E'), (D(G, 205, 16), 'G'), ((I_[0], I_[1] + 22), 'I'), ((J[0], J[1] + 22), 'J'), ((Cc[0] + 8, Cc[1] + 20), 'C'), (D(J, al, 110), 'D')]
    if penuh:
        o += L(F_, Bb, TX, 3.5) + L(A, H, TR, 3.5) + apan(A, H, .5, TR, w=3.5) + sud(F_, 270, 385, '115°', AM, 24, 16, 48) + sud(H, 205, 270, i('x'), PK, 28, 20, 44)
        lb_ += [((F_[0] - 8, F_[1] - 18), 'F'), ((H[0] + 18, H[1]), 'H'), ((Bb[0], Bb[1] + 18), 'B'), (D(H, 205, 106), 'A')]
    return o + ''.join(T(*q, i(n), TX, 18) for q, n in lb_)
KL_ = L(I_, Kk, PK, 3, '7 6') + T(*D(I_, al, 120), i('K'), PK, 18)
S(s, 'CONTOH 10', 'Penyelesaian masalah: garis selari dan garis rentas lintang',
  p(f'Gambar rajah di sebelah menunjukkan lukisan rangka bumbung sebuah dewan. Diberi {i("FHB")} dan {i("IJC")} ialah garis lurus manakala {i("GFE")}, {i("AH")} dan {i("JD")} ialah garis selari. Cari nilai {i("x")} dan nilai {i("y")}.')
  + work([('Memahami masalah', [f'{i("FHB")} dan {i("IJC")} ialah garis lurus. {i("GFE")}, {i("AH")} dan {i("JD")} ialah garis selari.', f'Cari nilai {i("x")} dan nilai {i("y")}.']),
          ('Merancang strategi', [f'Cari nilai {i("x")}: Gunakan sudut pada garis lurus dan sudut sepadan pada garis selari.', f'Cari nilai {i("y")}: Lukis garis {i("IK")} yang selari dengan {i("GFE")} dan {i("JD")}. Gunakan sudut selang-seli dan sudut sepadan pada garis selari.'])], s, 1, 19),
  svgh(bgn(), 'Rangka bumbung: garis selari GFE, AH dan JD; sudut 115, 130 dan 25 darjah', 372))
S(s, 'CONTOH 10', 'Penyelesaian masalah (sambungan)',
  work([(f'Melaksanakan strategi: nilai {i("x")}', [f'{an("GFH")} + {an("EFH")} = 180°' + sebab('sudut pada garis lurus'), f'{an("GFH")} + 115° = 180°', f'{an("GFH")} = 180° − 115° = 65°', f'{an("AHB")} = {an("GFH")}' + sebab('sudut sepadan'), f'{i("x")} = 65°']),
        ('Menyemak jawapan', [f'Semak {i("x")} = 65°: 65° + 115° = 180°', f'Semak {i("y")} = 155°: 155° − 25° = 130°']),
        ('Jawapan akhir', [f'{i("x")} = 65° dan {i("y")} = 155°'])], s, 1, 20),
  stack(f'<svg class="sl-svg" viewBox="0 0 500 175" role="img" aria-label="Garis bantu IK selari dengan GFE dan JD">{bgn(False)}{rvs(KL_)}</svg>',
        work([(f'Melaksanakan strategi: nilai {i("y")}', [f'{an("EIK")} = {an("FEI")} = 130°' + sebab('sudut selang-seli'), f'{an("JIK")} = {an("CJD")} = 25°' + sebab('sudut sepadan'), f'{i("y")} = {an("EIK")} + {an("JIK")}', f'{i("y")} = 130° + 25°', f'{i("y")} = 155°'])], s, 1, 20)))

URUT = {'6.2/8': 'b:5,f,b'}
OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'garissudut', 'slides.js')
HEAD = '/* Nota Bab 6 ikut buku teks Matematik T1 KP2027. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
