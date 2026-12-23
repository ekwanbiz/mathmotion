"""Bab 8 T1 (KP2027) Pengendalian Data: nota ikut buku teks (ayat dan susunan contoh ikut buku; nombor, nama dan konteks ditukar).
Semua carta dilukis daripada data oleh kelas Carta, pai(), titik_plot() dan batang_daun()."""
import os, sys, math
from collections import Counter
from fractions import Fraction as Fr
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
exec(open(os.path.join(HERE, 'helpers.py')).read())
from graf import TR, PA, PU, AM, PK, GR, RD, MU, MU3, TX, NAV, mn

SUBS = [{"no": "8.1", "name": "Pengendalian dan Analisis Data", "col": "#38BDF8"}]
COL = {x['no']: x['col'] for x in SUBS}
OUT.clear()
exec(open(os.path.join(HERE, 'umum.py')).read())
exec(open(os.path.join(HERE, 't1umum.py')).read())
s = '8.1'
c = COL[s]
GRD, DIM, SRF = '#1E2A40', '#334155', '#131C2E'
rb = lambda v: mn(v) if isinstance(v, str) else f'{v:,}'.replace(',', ' ').replace('-', '−')


# ---------- pelukis carta ----------
def tegak(x, y, t, col=MU3, size=15):
    return f'<g transform="rotate(-90 {x:.1f} {y:.1f})">{T(x, y, t, col, size)}</g>'


def pangkah(x, y, col, r=6):
    return f'<path d="M{x - r:.1f} {y - r:.1f} L{x + r:.1f} {y + r:.1f} M{x - r:.1f} {y + r:.1f} L{x + r:.1f} {y - r:.1f}" fill="none" stroke="{col}" stroke-width="3" stroke-linecap="round"/>'


def petak(x, y, w, h, col):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{col}" fill-opacity=".85" stroke="{NAV}" stroke-width="1.5"/>'


def petunjuk(items, y, cx=250, fs=15):
    ws = [len(t) * fs * .56 + 46 for t, _ in items]
    x = cx - sum(ws) / 2
    o = ''
    for (t, col), w in zip(items, ws):
        o += petak(x, y - 8, 16, 16, col) + T(x + 23, y, t, MU3, fs, 'start', 600)
        x += w
    return o


class Carta:
    """Paksi mencancang berskala y0..y1. bx = (kiri, atas, kanan, bawah) dalam unit viewBox."""

    def __init__(q, bx, y1, ys, y0=0, tajuk='', yl='', xl='', dp=0, fs=15, kecil=2, W=500, dx=44, yx=18):
        q.l, q.t, q.r, q.b = bx
        q.y0, q.y1, q.fs = y0, y1, fs
        q.o = ''
        n = round((y1 - y0) / ys)
        for k in range(n * kecil + 1):
            Y = q.Y(y0 + ys * k / kecil)
            q.o += L((q.l, Y), (q.r, Y), DIM if k % kecil == 0 else GRD, 1.3 if k % kecil == 0 else 1)
        for k in range(n + 1):
            v = y0 + ys * k
            q.o += L((q.l - 5, q.Y(v)), (q.l, q.Y(v)), MU, 2) + T(q.l - 9, q.Y(v), f'{v:.{dp}f}' if dp else rb(round(v)), MU, fs - 1, 'end', 600)
        q.paksi = L((q.l, q.b), (q.r + 8, q.b), MU, 2.5) + GF.head((q.l, q.b), (q.r + 10, q.b), MU, 2.5, 9) + L((q.l, q.b), (q.l, q.t - 10), MU, 2.5) + GF.head((q.l, q.b), (q.l, q.t - 12), MU, 2.5, 9)
        for k, t in enumerate([tajuk] if isinstance(tajuk, str) else tajuk):
            q.o += T(W / 2, 24 + 22 * k, t, TX, 17) if t else ''
        q.o += tegak(yx, (q.t + q.b) / 2, yl, MU3, fs) if yl else ''
        q.o += T((q.l + q.r) / 2, q.b + dx, xl, MU3, fs) if xl else ''

    def Y(q, v):
        return q.b - (float(v) - q.y0) / (q.y1 - q.y0) * (q.b - q.t)

    def lab(q, x, t, fs=None):
        q.o += T(x, q.b + 18, t, MU3, fs or q.fs - 1, 'middle', 600)

    def kelompok(q, kat, sets, cols, siap=99, lf=None):
        w = (q.r - q.l) / len(kat); bw = w * .66 / len(sets)
        for k, nm in enumerate(kat):
            x = q.l + w * k + w * .17
            g = ''.join(petak(x + bw * j, q.Y(d[k]), bw, q.b - q.Y(d[k]), cols[j]) for j, d in enumerate(sets))
            q.o += g if k < siap else rvs(g)
            q.lab(q.l + w * (k + .5), nm, lf)
        return q

    def tindan(q, kat, sets, cols, lf=None):
        w = (q.r - q.l) / len(kat)
        for k, nm in enumerate(kat):
            z = 0
            for j, d in enumerate(sets):
                q.o += petak(q.l + w * k + w * .24, q.Y(z + d[k]), w * .52, q.Y(z) - q.Y(z + d[k]), cols[j]); z += d[k]
            q.lab(q.l + w * (k + .5), nm, lf)
        return q

    def garis(q, kat, d, col, siap=99, lf=None, r=6):
        w = (q.r - q.l) / len(kat); X = lambda k: q.l + w * (k + .5)
        for k, nm in enumerate(kat):
            g = (L((X(k - 1), q.Y(d[k - 1])), (X(k), q.Y(d[k])), col, 2.5) if k else '') + pangkah(X(k), q.Y(d[k]), col, r)
            q.o += L((X(k), q.b), (X(k), q.b + 5), MU, 2) + (g if k < siap else rvs(g))
            q.lab(X(k), nm, lf)
        q.X = X
        return q

    def histo(q, kelas, d, cols, siap=99, lf=None):
        saiz = {b - a + 1 for a, b in kelas}
        assert len(saiz) == 1 and all(kelas[k][1] + 1 == kelas[k + 1][0] for k in range(len(kelas) - 1))  # selang sama saiz, tiada jurang
        w = (q.r - q.l) / (len(kelas) + .8)
        for k, (a, b) in enumerate(kelas):
            x = q.l + w * (k + .4)
            g = petak(x, q.Y(d[k]), w, q.b - q.Y(d[k]), cols[k % len(cols)])
            q.o += g if k < siap else rvs(g)
            q.lab(x + w / 2, f'{a}–{b}' if len(kelas) > 5 or lf == 12 else f'{a} – {b}', lf)
        return q

    def sebar(q, pts, x0, x1, xs, col, siap=99, kecil=1, r=6, mula=None):
        X = lambda v: q.l + (v - x0) / (x1 - x0) * (q.r - q.l)
        n = round((x1 - x0) / xs)
        for k in range(n * kecil + 1):
            q.o += L((X(x0 + xs * k / kecil), q.t), (X(x0 + xs * k / kecil), q.b), DIM if k % kecil == 0 else GRD, 1)
        for k in range(n + 1):
            if k or mula:
                q.lab(X(x0 + xs * k), rb(x0 + xs * k))
        for k, (a, b) in enumerate(pts):
            g = pangkah(X(a), q.Y(b), col, r)
            q.o += g if k < siap else rvs(g)
        q.X = X
        return q

    def __str__(q):
        return q.o + q.paksi


def pai(cx, cy, r, items, fs=15):
    """items = [(baris label, sudut, warna, muncul kemudian)]; mula dari atas, ikut arah jam."""
    assert sum(d for _, d, _, _ in items) == 360
    o = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{SRF}" stroke="{MU3}" stroke-width="2.5"/>'
    a = -90
    pt = lambda t, k=1: (cx + r * k * math.cos(math.radians(t)), cy + r * k * math.sin(math.radians(t)))
    for lb, d, col, nanti in items:
        (x1, y1), (x2, y2), (mx_, my) = pt(a), pt(a + d), pt(a + d / 2, .62)
        g = f'<path d="M{cx} {cy} L{x1:.1f} {y1:.1f} A{r} {r} 0 {1 if d > 180 else 0} 1 {x2:.1f} {y2:.1f} Z" fill="{col}" fill-opacity=".7" stroke="{NAV}" stroke-width="2.5"/>'
        g += ''.join(T(mx_, my + (k - (len(lb) - 1) / 2) * (fs + 4), t, TX, fs) for k, t in enumerate(lb))
        o += rvs(g) if nanti else g
        a += d
    return o


def titik_plot(x0, y, gap, vals, data, col, beri=None, xl='', dy=23, r=6.5, fs=14, dp=0, grid=True, xo=46):
    """Plot titik. beri = Counter titik yang sudah diberi; selebihnya muncul satu nilai demi satu nilai."""
    n = Counter(data); m = max(n.values()); o = ''
    x1 = x0 + gap * (len(vals) - 1)
    if grid:
        for k in range(1, m + 2):
            o += L((x0 - gap * .6, y - k * dy), (x1 + gap * .6, y - k * dy), GRD, 1.2)
        for k in range(len(vals)):
            o += L((x0 + gap * k, y), (x0 + gap * k, y - (m + 1) * dy), GRD, 1.2)
    o += L((x0 - gap * .7, y), (x1 + gap * .7, y), MU, 2.5) + GF.head((x0, y), (x1 + gap * .8, y), MU, 2.5, 9) + GF.head((x1, y), (x0 - gap * .8, y), MU, 2.5, 9)
    tot = 0
    for k, v in enumerate(vals):
        X = x0 + gap * k
        o += L((X, y - 5), (X, y + 5), MU, 2) + T(X, y + 20, f'{v:.{dp}f}' if dp else v, MU3, fs, 'middle', 600)
        ds = [f'<circle cx="{X:.1f}" cy="{y - (j + 1) * dy:.1f}" r="{r}" fill="{col}"/>' for j in range(n[v])]
        tot += len(ds)
        b = len(ds) if beri is None else beri[v]
        o += ''.join(ds[:b]) + (rvs(''.join(ds[b:])) if ds[b:] else '')
    assert tot == len(data)
    return o + (T((x0 + x1) / 2, y + xo, xl, MU3, fs + 1) if xl else '')


def batang_daun(data, x, y, tajuk, kunci, beri=None, dy=34, dx=27, fs=19, warna=None, tengah=None, nota=''):
    """data = integer (batang = puluh, daun = sa). beri = set indeks (dalam data tersusun) yang sudah diberi.
    warna, tengah dan nota (median) muncul sebagai satu langkah di atas daun."""
    d = sorted(data); o = atas = ''
    bs = range(d[0] // 10, d[-1] // 10 + 1)
    w = max(Counter(v // 10 for v in d).values()) * dx
    o += T(x + (w - 70) / 2, y - 34, tajuk, TX, fs - 1) if tajuk else ''
    o += T(x - 14, y, 'Batang', MU3, fs - 2, 'end') + T(x + max(w / 2, 40), y, 'Daun', MU3, fs - 2)
    o += L((x - 80, y + 17), (x + w + 16, y + 17), MU, 2) + L((x, y - 12), (x, y + 24 + dy * len(bs)), MU, 2)
    k = 0
    for j, b in enumerate(bs):
        Y = y + 17 + dy * (j + .6)
        o += T(x - 26, Y, b, AM, fs)
        g0 = g1 = ''; e = 0
        while k < len(d) and d[k] // 10 == b:
            g = T(x + 22 + dx * e, Y, d[k] % 10, TX, fs)
            atas += T(x + 22 + dx * e, Y, d[k] % 10, warna(k), fs) if warna else ''
            if tengah == k:
                atas += (f'<circle cx="{x + 22 + dx * e:.1f}" cy="{Y - 1:.1f}" r="14" fill="none" stroke="{PK}" stroke-width="3"/>')
            if beri is None or k in beri:
                g0 += g
            else:
                g1 += g
            k += 1; e += 1
        o += g0 + (rvs(g1) if g1 else '')
    assert k == len(d)
    Yk = y + 17 + dy * len(bs) + 34
    return o + (rvs(atas + nota) if atas else '') + T(x + (w - 70) / 2, Yk, f'Kekunci: {kunci}', MU3, fs - 3)


def gundal(n, h=24):
    """gundalan: empat batang, batang kelima ialah garis melintang"""
    o, x = '', 4
    for g in range((n + 4) // 5):
        r = min(5, n - 5 * g)
        for k in range(min(r, 4)):
            o += f'<line x1="{x + 7 * k}" y1="3" x2="{x + 7 * k}" y2="21"/>'
        if r == 5:
            o += f'<line x1="{x - 4}" y1="19" x2="{x + 25}" y2="5"/>'
        x += 37
    return f'<svg viewBox="0 0 {x} 24" style="height:{h}px;vertical-align:middle" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" role="img" aria-label="gundalan {n}">{o}</svg>'


mini = lambda inner, w=230, h=160, st='width:230px;flex:none': f'<svg viewBox="0 0 {w} {h}" style="{st}" role="img" aria-label="contoh perwakilan data">{inner}</svg>'
def jwb(items, fs=18):
    """jawapan (a), (b), … dengan label di kiri, baris muncul satu demi satu"""
    return (f'<div style="width:100%;background:#131C2E;border:1px solid #22304A;border-radius:20px;padding:12px 18px;display:flex;flex-direction:column;gap:7px;font-size:{fs}px;line-height:1.45">'
            + ''.join(f'<div style="display:flex;gap:10px"><b style="color:{c}">{lb}</b><div style="min-width:0">' + ''.join(f'<div class="rv">{x}</div>' for x in ln) + '</div></div>' for lb, ln in items) + '</div>')


rs = lambda t: f'<span class="rv">{t}</span>'
penuh = lambda *x: '<div style="display:flex;flex-direction:column;gap:12px;width:100%">' + ''.join(x) + '</div>'

# =====================================================================
# MENGUMPUL DATA
# =====================================================================
NODE = [(250, 48, ['Menjana soalan statistik dan', 'merancang pengumpulan data'], TR, 268), (392, 172, ['Mengumpul dan', 'mengurus data'], PK, 180), (366, 372, ['Menganalisis', 'data'], AM, 170), (134, 372, ['Membuat tafsiran', 'dan kesimpulan'], GR, 170), (108, 172, ['Membentangkan', 'hasil dapatan'], PU, 180)]
AR = [((338, 86), (376, 130)), ((390, 212), (372, 330)), ((276, 372), (224, 372)), ((128, 330), (110, 212)), ((124, 130), (162, 86))]
v = T(250, 262, 'Inkuiri', TX, 22) + T(250, 290, 'statistik', TX, 22)
for k, (x, y, t, col, w) in enumerate(NODE):
    g = f'<rect x="{x - w / 2}" y="{y - 34}" width="{w}" height="68" rx="16" fill="{SRF}" stroke="{col}" stroke-width="2.5"/>' + T(x + 8, y - 11, t[0], TX, 15) + T(x + 8, y + 11, t[1], TX, 15)
    g += f'<circle cx="{x - w / 2 + 4}" cy="{y - 26}" r="15" fill="{col}"/>' + T(x - w / 2 + 4, y - 25, k + 1, NAV, 16, halo=False)
    v += rvs((GF.arrow(*AR[k - 1], MU3) if k else '') + g + (GF.arrow(*AR[4], MU3) if k == 4 else ''))
S(s, 'KONSEP', 'Inkuiri statistik',
  p('Statistik adalah bahagian penting dalam mengumpul, mengurus, mempersembahkan, menganalisis dan mentafsir data berangka.')
  + de(s, '<b>Inkuiri statistik</b> merupakan satu proses penyiasatan secara sistematik dalam menyelesaikan masalah berdasarkan lima langkah.')
  + p('Contoh kajian tentang masa tidur murid:')
  + bul(s, ['Langkah 1: Berapakah masa tidur murid Tingkatan 1 pada hari persekolahan?', 'Langkah 2: Edarkan borang soal selidik dan bina jadual kekerapan.', 'Langkah 3 dan 4: Wakilkan data, kemudian tafsirkannya.', 'Langkah 5: Bentangkan hasil dapatan kepada kelas.']),
  svgh(v, 'Kitaran lima langkah inkuiri statistik', 420))

ya, tk = f'<b style="color:{GR}">Soalan statistik.</b>', f'<b style="color:{PK}">Bukan soalan statistik.</b>'
S(s, 'DEFINISI', 'Soalan statistik', '', '', penuh(
  de(s, '<b>Soalan statistik</b> ialah soalan yang boleh dijawab dengan mengumpulkan, menganalisis dan mentafsir data. Soalan statistik dijana untuk mendapatkan maklumat melalui pengumpulan data.'),
  p('Perhatikan perbezaan tiga soalan berikut.'),
  table(['Soalan', 'Penerangan'], [
      ['Berapakah masa tidur Hakim pada malam Ahad?', f'{tk}<br>Data hanya terbatas kepada masa tidur Hakim pada malam Ahad. Tiada kepelbagaian nilai dalam data.'],
      ['Berapakah masa tidur bagi murid dalam Kelas 1 Bestari pada malam Ahad?', f'{ya}<br>Terdapat pelbagai nilai masa tidur murid dalam Kelas 1 Bestari. Contohnya, 7&nbsp;jam, 7.5&nbsp;jam, 8&nbsp;jam dan sebagainya.'],
      ['Bagaimanakah murid dalam Kelas 1 Bestari menghabiskan masa pada malam Ahad?', f'{ya}<br>Terdapat perbezaan dalam cara menghabiskan masa. Contohnya, membaca, menonton televisyen, bermain permainan papan dan sebagainya.']], c, 19, False, rvrows=(0, 1, 2))))

S(s, 'KONSEP', 'Kaedah mengumpul data', '', '', penuh(
  p('Pelbagai kaedah boleh digunakan untuk mengumpul data berdasarkan saiz dan sifat data.'),
  table(['Kaedah', 'Penerangan', 'Contoh'], [
      ['<b>Temu bual</b>', 'Maklumat diperoleh melalui interaksi lisan secara langsung.', 'Menemu bual setiap keluarga tentang bilangan ahli.'],
      ['<b>Tinjauan</b>', 'Soalan yang dijawab sendiri oleh responden.', 'Makanan kegemaran murid.'],
      ['<b>Eksperimen</b>', 'Memanipulasi pemboleh ubah untuk menentukan kesannya.', f'Mengkaji keberkesanan Baja {i("X")} terhadap pertumbuhan pokok cili.'],
      ['<b>Pemerhatian</b>', 'Mengumpul maklumat dengan memerhati individu, objek atau peristiwa.', 'Jenis kenderaan yang melalui pintu masuk sekolah pada waktu pagi.']], c, 21, False, rvrows=range(4)),
  note('Perisian seperti borang dalam talian dan hamparan elektronik boleh membantu kita mengumpul dan mengurus data secara sistematik.', 'Info:')))

S(s, 'CONTOH 1', 'Mengenal pasti soalan statistik',
  p('Satu kajian tentang tabiat membaca dalam kalangan murid di SMK Seri Murni akan dijalankan. Tentukan sama ada soalan yang berikut merupakan soalan statistik atau bukan. Berikan sebab untuk jawapan anda.')
  + p('(a) Berapakah jumlah jam yang digunakan untuk membaca buku pada setiap minggu?<br>(b) Apakah jenis buku yang dibaca?<br>(c) Apakah judul buku yang digemari Kavitha?')
  + note('Adakah soalan itu menghasilkan jawapan yang pelbagai? Jika ya, soalan itu ialah soalan statistik.', 'Tip:'),
  work([('(a)', ['<b>Soalan statistik.</b>', 'Terdapat kepelbagaian jumlah jam yang digunakan untuk membaca buku setiap minggu.']),
        ('(b)', ['<b>Soalan statistik.</b>', 'Terdapat perbezaan jenis buku yang dibaca oleh murid.']),
        ('(c)', ['<b>Bukan soalan statistik.</b>', 'Jawapan hanya terbatas kepada Kavitha sahaja.'])], s, 1, 20))

# =====================================================================
# MENGELAS DATA DAN JADUAL KEKERAPAN
# =====================================================================
dbox = lambda col, t, items: f'<div class="sl-def" style="--c:{col}"><p><b style="color:{col}">{t}</b></p><ul class="sl-bul" style="--c:{col}">' + ''.join(f'<li><span>{x}</span></li>' for x in items) + '</ul></div>'
S(s, 'DEFINISI', 'Data numerik dan data kategori',
  p('Data boleh dikelaskan sebagai data numerik (diskret atau selanjar) atau data kategori.')
  + dbox(TR, 'Data numerik', ['Data yang mempunyai nilai berangka.', 'Data boleh digunakan dalam pengiraan yang melibatkan tambah, tolak, darab atau bahagi.'])
  + dbox(PK, 'Data kategori', ['Data yang digunakan untuk mengelaskan sesuatu kepada kumpulan atau jenis tertentu tanpa melibatkan nilai kuantitatif.', 'Contohnya, warna kegemaran, tahap kepuasan pelanggan seperti rendah, sederhana dan tinggi.']),
  stack(p('Data numerik terdiri daripada:'),
        dbox(PA, 'Data diskret', ['Melibatkan nombor bulat.', 'Contohnya, bilangan buku di dalam beg ialah 0, 1, 2, ….']),
        dbox(GR, 'Data selanjar', ['Mengambil sebarang nilai berangka dalam suatu julat.', 'Contohnya, suhu di puncak sebuah gunung ialah −3.4°C, 0.6°C, 5.2°C, ….'])))

S(s, 'CONTOH 2', 'Mengelas data', '', '', penuh(
  p('Kelaskan setiap data yang berikut kepada data numerik atau data kategori.<br>(a) Jenis alat muzik yang dimainkan oleh ahli pancaragam.<br>(b) Bilangan basikal di tempat letak basikal sekolah.<br>(c) Jarak lompatan peserta dalam acara lompat jauh.'),
  p('<b>Penyelesaian:</b>'),
  table(['', 'Jenis data', 'Sebab'], [
      ['(a)', f'<b style="color:{PK}">Data kategori</b>', 'Trompet, klarinet, dram atau seruling.'],
      ['(b)', f'<b style="color:{TR}">Data numerik</b>', 'Bilangan basikal boleh dihitung (data diskret).'],
      ['(c)', f'<b style="color:{TR}">Data numerik</b>', 'Jarak lompatan boleh diukur secara berterusan (data selanjar).']], c, 22, False, rvrows=range(3)),
  note('Nombor telefon dan nombor jersi ditulis dengan angka, tetapi tidak digunakan dalam pengiraan. Kedua-duanya hanya mengenal pasti sesuatu, maka bukan data numerik.')))

D3 = [23, 21, 24, 23, 22, 25, 23, 22, 26, 23, 21, 23, 24, 22, 25, 23, 24, 22, 23, 21, 25, 23, 22, 24, 26, 23, 22, 21, 24, 23]
K3 = Counter(D3)
assert len(D3) == 30 == sum(K3.values()) and [K3[k] for k in range(21, 27)] == [4, 6, 10, 5, 3, 2]
S(s, 'CONTOH 3', 'Membina jadual kekerapan',
  p('Data berikut menunjukkan bilangan buku yang dipinjam dari sebuah perpustakaan setiap hari dalam tempoh 30 hari.')
  + table([], [[mn(x) for x in D3[k:k + 10]] for k in (0, 10, 20)], c, 19).replace('<thead><tr></tr></thead>', '')
  + p('Bina jadual kekerapan daripada data tersebut.')
  + work([('', ['1. Bina jadual yang mengandungi bilangan buku, gundalan dan kekerapan.', '2. Senaraikan bilangan buku berdasarkan data.', '3. Tandakan gundalan bagi setiap data.', '4. Tulis jumlah gundalan (kekerapan) dan jumlah keseluruhan.'])], s, 1, 18),
  stack(table(['Bilangan buku', 'Gundalan', 'Kekerapan'], [[k, rs(gundal(K3[k])), rs(K3[k])] for k in range(21, 27)] + [['', '<b>Jumlah</b>', rs('<b>30</b>')]], c, 20),
        note(f'Gundalan kelima ditulis melintang: {gundal(5, 20)} = 5', 'Ingat:')))

# =====================================================================
# MELENGKAPKAN PERWAKILAN DATA
# =====================================================================
D4 = [('Catur', 22, TR), ('Robotik', 20, AM), ('Koir', 12, GR), ('Kadet', 18, PK)]
J4 = sum(n for _, n, _ in D4)
SD = {n: Fr(k, J4) * 360 for n, k, _ in D4}
assert J4 == 72 and SD == {'Catur': 110, 'Robotik': 100, 'Koir': 60, 'Kadet': 90}
v = T(250, 26, 'Bilangan Murid Mengikut Aktiviti', TX, 17) + pai(250, 206, 158, [([n, f'{int(SD[n])}°'], int(SD[n]), col, n in ('Robotik', 'Koir')) for n, _, col in D4], 17)
S(s, 'CONTOH 4', 'Melengkapkan carta pai',
  de(s, '<b>Carta pai</b> ialah perwakilan data grafik menggunakan sektor bulatan yang nilai-nilainya diwakili mengikut sudut sektor.')
  + p('Jadual di bawah menunjukkan bilangan murid yang menyertai empat aktiviti. Lengkapkan carta pai yang berikut.')
  + table(['Aktiviti', 'Bilangan murid', 'Sudut sektor'], [[n, k, (f'{fr(k, 72)} × 360° = {int(SD[n])}°' if n in ('Catur', 'Kadet') else rs(f'{fr(k, 72)} × 360° = {int(SD[n])}°'))] for n, k, _ in D4] + [['<b>Jumlah</b>', '<b>72</b>', rs('<b>360°</b>')]], c, 16),
  stack(svgh(v, 'Carta pai: Catur 110 darjah, Robotik 100 darjah, Koir 60 darjah, Kadet 90 darjah', 380), note(f'Sudut sektor = {fr("Bilangan murid", "Jumlah murid")} × 360°', 'Info:')))

B5 = ['Jan.', 'Feb.', 'Mac', 'Apr.']; P5 = [600, 900, 800, 500]; Q5 = [200, 400, 500, 700]
q = Carta((74, 58, 470, 340), 1000, 200, tajuk='Pengeluaran Kek P dan Kek Q', yl='Bilangan unit', xl='Bulan').kelompok(B5, [P5, Q5], [AM, PK], 2)
v = str(q) + petunjuk([('Kek P', AM), ('Kek Q', PK)], 412)
S(s, 'CONTOH 5', 'Carta palang berkelompok',
  de(s, '<b>Carta palang berkelompok</b> ialah perwakilan data grafik yang memaparkan dua atau lebih set data untuk membuat perbandingan antara set data itu. Set palang dilukis secara bersebelahan, masing-masing mewakili set data yang berbeza bagi setiap kategori.')
  + p(f'Jadual di bawah menunjukkan pengeluaran Kek {i("P")} dan Kek {i("Q")} di kedai roti Puan Mei Ling. Lengkapkan carta palang berkelompok yang berikut.')
  + table(['Bulan', 'Januari', 'Februari', 'Mac', 'April'], [[f'Bilangan unit Kek {i("P")}'] + P5, [f'Bilangan unit Kek {i("Q")}'] + Q5], c, 17),
  stack(svgh(v, 'Carta palang berkelompok pengeluaran Kek P dan Kek Q dari Januari hingga April', 432),
        note(f'Carta ini sesuai digunakan untuk membandingkan pengeluaran Kek {i("P")} dan Kek {i("Q")} bagi setiap bulan.', 'Info:')))

A6 = ['Silat', 'Renang', 'Boling', 'Catur']; L6 = [25, 15, 30, 20]; R6 = [15, 20, 20, 25]
assert [a + b for a, b in zip(L6, R6)] == [40, 35, 50, 45]
x0, x1, y0, y1 = 84, 474, 56, 330
XX = lambda n: x0 + n / 60 * (x1 - x0)
v = T(250, 24, 'Murid Berlatih dalam Pelbagai Acara Sukan', TX, 17)
for k in range(13):
    v += L((XX(5 * k), y0), (XX(5 * k), y1), DIM if k % 2 == 0 else GRD, 1.2)
    v += L((XX(5 * k), y1), (XX(5 * k), y1 + 5), MU, 2) + T(XX(5 * k), y1 + 20, 5 * k, MU, 14, 'middle', 600) if k % 2 == 0 else ''
for k, nm in enumerate(A6[::-1]):
    a, b = L6[3 - k], R6[3 - k]; h = (y1 - y0) / 4; y = y0 + h * k + h * .24
    g = petak(XX(0), y, XX(a) - XX(0), h * .52, AM) + petak(XX(a), y, XX(a + b) - XX(a), h * .52, PK)
    v += T(x0 - 10, y0 + h * (k + .5), nm, MU3, 15, 'end', 600) + (rvs(g) if nm in ('Renang', 'Boling') else g)
v += L((x0, y1), (x1 + 8, y1), MU, 2.5) + GF.head((x0, y1), (x1 + 12, y1), MU, 2.5, 9) + L((x0, y1), (x0, y0 - 6), MU, 2.5) + GF.head((x0, y1), (x0, y0 - 10), MU, 2.5, 9)
v += T((x0 + x1) / 2, y1 + 46, 'Bilangan murid', MU3, 15) + petunjuk([('Murid lelaki', AM), ('Murid perempuan', PK)], y1 + 74)
S(s, 'CONTOH 6', 'Carta palang bertindan',
  de(s, '<b>Carta palang bertindan</b> ialah perwakilan data grafik yang memaparkan dua atau lebih set data bagi setiap kategori. Setiap palang disusun secara bertindan untuk memaparkan jumlah keseluruhan dan pecahan setiap bahagian dalam jumlah tersebut.')
  + p('Jadual di bawah menunjukkan bilangan murid yang sedang berlatih bagi empat acara sukan. Lengkapkan carta palang bertindan yang berikut.')
  + table(['Acara'] + A6, [['Bilangan murid lelaki'] + L6, ['Bilangan murid perempuan'] + R6], c, 17),
  stack(svgh(v, 'Carta palang bertindan mengufuk bilangan murid lelaki dan perempuan bagi empat acara', 422),
        note('Renang: palang lelaki dari 0 hingga 15, kemudian palang perempuan dari 15 hingga 15 + 20 = 35.', 'Tip:')))

B7 = ['Jan.', 'Feb.', 'Mac', 'Apr.', 'Mei', 'Jun', 'Jul.', 'Ogo.', 'Sept.']
D7 = [94.2, 94.2, 94.3, 94.5, 94.5, 94.6, 94.6, 94.7, 94.8]
q = Carta((82, 58, 480, 356), 95.0, .2, 94.0, tajuk='Peratus Kehadiran Murid Tingkatan 1', yl='Peratus kehadiran (%)', xl='Bulan', dp=1).garis(B7, D7, PK, 4, 13)
S(s, 'CONTOH 7', 'Melengkapkan graf garis',
  de(s, '<b>Graf garis</b> ialah perwakilan data grafik yang memaparkan perubahan data dalam satu tempoh masa tertentu. Setiap data diwakili oleh titik-titik yang disambungkan dengan garis lurus. Pada graf garis, paksi mengufuk biasanya mewakili tempoh masa, manakala paksi mencancang mewakili nilai data.')
  + p('Jadual di bawah menunjukkan peratus kehadiran murid Tingkatan 1 di sebuah sekolah. Lengkapkan graf garis yang berikut.')
  + table(['Bulan'] + B7, [['%'] + [f'{x:.1f}' for x in D7]], c, 15),
  stack(svgh(q, 'Graf garis peratus kehadiran dari Januari hingga September', 418),
        note('Skala mencancang bermula pada 94.0, bukan 0. Skala ini mesti dilabel dengan jelas.', 'Info:')))

D8 = [34, 36, 28, 41, 34, 37, 33, 36, 40, 34, 33, 36, 41, 34, 32]
S8 = sorted(D8)
assert len(D8) == 15 and sum(32 <= x <= 37 for x in D8) == 11 and Counter(D8)[34] == 4
v = T(250, 26, 'Masa Menyiapkan Teka-teki', TX, 17) + titik_plot(48, 210, 31, list(range(28, 42)), D8, PK, Counter({28: 1, 34: 2, 36: 1, 41: 1}), 'Masa (minit)', dy=28)
tD8 = table([], [D8[k:k + 5] for k in (0, 5, 10)], c, 19).replace('<thead><tr></tr></thead>', '')
S(s, 'CONTOH 8(a)', 'Melengkapkan plot titik',
  de(s, '<b>Plot titik</b> ialah perwakilan data grafik yang memaparkan taburan data di atas garis nombor. Plot titik digunakan untuk mengesan pengelompokan data pada nilai tertentu dan melihat corak taburan data.')
  + p('Data di bawah menunjukkan masa, dalam minit, yang diambil oleh sekumpulan murid untuk menyiapkan sebuah teka-teki. Berdasarkan data itu, lengkapkan plot titik.') + tD8,
  stack(svgh(v, 'Plot titik masa menyiapkan teka-teki dari 28 hingga 41 minit', 272),
        f'<div class="sl-ans rv">Plot titik dapat memaparkan kebanyakan masa yang diambil oleh murid adalah dari 32 hingga 37 minit.</div>',
        note('Tandakan satu titik bagi setiap data. Bilangan titik mesti sama dengan bilangan data, iaitu 15.', 'Tip:')))

v = batang_daun(D8, 130, 74, 'Masa Menyiapkan Teka-teki', '3 | 2 bermaksud 32 minit', {1, 4, 5, 8, 12})
assert [S8[k] for k in (1, 4, 5, 8, 12)] == [32, 34, 34, 36, 40]
S(s, 'CONTOH 8(b)', 'Melengkapkan plot batang-dan-daun',
  de(s, '<b>Plot batang-dan-daun</b> ialah perwakilan data grafik yang mengasingkan nilai data kepada batang dan daun mengikut nilai tempat. Data disusun daripada nilai terkecil kepada nilai terbesar. Kelebihan plot batang-dan-daun ialah dapat memaparkan nilai data asal.')
  + p('Berdasarkan data masa menyiapkan teka-teki di bawah, lengkapkan plot batang-dan-daun.') + tD8
  + p('Susun data: ' + ', '.join(map(str, S8))).replace('class="sl-p"', 'class="sl-p sm rv"'),
  stack(svgh(v, 'Plot batang-dan-daun: 2 daun 8; 3 daun 2 3 3 4 4 4 4 6 6 6 7; 4 daun 0 1 1', 264),
        f'<div class="sl-ans rv">Plot batang-dan-daun dapat menunjukkan masa setiap murid dan taburan data.</div>',
        note('Batang dan daun bergantung pada kekunci. Jika kekunci ialah 3 | 2 bermaksud 3.2 kg, maka batang mewakili kilogram dan daun mewakili persepuluh.')))

K9 = [(11, 15), (16, 20), (21, 25), (26, 30)]; D9 = [6, 11, 9, 4]
q = Carta((66, 58, 474, 338), 12, 2, tajuk='Tinggi Anak Pokok Cili', yl='Bilangan anak pokok', xl='Tinggi (cm)').histo(K9, D9, [PU, GR, AM, TR], 2, 15)
S(s, 'CONTOH 9', 'Melengkapkan histogram',
  de(s, '<b>Histogram</b> ialah perwakilan data grafik yang memaparkan taburan kekerapan data terkumpul dengan menggunakan palang yang bersebelahan. Ketinggian palang mewakili kekerapan data, manakala lebar palang mewakili saiz selang kelas.')
  + p('Jadual di bawah menunjukkan tinggi anak pokok cili di sebuah kebun sekolah. Lengkapkan histogram yang berikut.')
  + table(['Tinggi (cm)', 'Bilangan anak pokok'], [[f'{a} – {b}', n] for (a, b), n in zip(K9, D9)], c, 17),
  stack(svgh(q, 'Histogram tinggi anak pokok cili dengan empat selang kelas', 400),
        note('Lebar setiap palang histogram mestilah sepadan dengan saiz selang kelas dan tiada ruang antara dua palang.', 'Info:')))

D10 = [(2, 25), (3, 30), (4, 40), (5, 45), (6, 40), (6, 55), (7, 50), (8, 60), (9, 70), (10, 65)]
q = Carta((72, 58, 474, 366), 80, 10, 20, tajuk='Masa Latihan dan Bilangan Jaringan', yl='Bilangan jaringan', xl='Masa latihan (jam)').sebar(D10, 0, 11, 1, AM, 5)
S(s, 'CONTOH 10', 'Melengkapkan graf sebar',
  de(s, '<b>Graf sebar</b> ialah perwakilan data grafik yang mewakili data dengan memplot data berangka sebagai pasangan tertib untuk menunjukkan perkaitan antara dua pemboleh ubah.')
  + p('Jadual di bawah menunjukkan masa latihan dan bilangan jaringan bagi sepuluh orang pemain bola jaring. Berdasarkan data tersebut, lengkapkan graf sebar yang berikut.')
  + table(['Masa (jam)'] + [str(a) for a, _ in D10], [['Jaringan'] + [b for _, b in D10]], c, 17)
  + note('Titik-titik yang diplotkan mewakili setiap data sebagai pasangan tertib dan mengikut turutan (paksi mengufuk, paksi mencancang). Contohnya, (2, 25) bermaksud 2 jam latihan dengan 25 jaringan.', 'Info:'),
  svgh(q, 'Graf sebar masa latihan melawan bilangan jaringan bagi sepuluh pemain', 430))

# ---------- kesesuaian ----------
def kad(t, svgx, items, col):
    return (f'<div class="rv" style="display:flex;gap:16px;align-items:center;padding:10px 16px;border-radius:18px;background:#131C2E;border:1px solid #22304A">{svgx}'
            f'<div style="min-width:0"><p style="margin:0 0 6px;font-size:20px;font-weight:800;color:{col}">{t}</p><ul class="sl-bul" style="--c:{col};font-size:16px;gap:5px">' + ''.join(f'<li><span>{x}</span></li>' for x in items) + '</ul></div></div>')


g4 = lambda *k: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%">' + ''.join(k) + '</div>'
MB = (46, 14, 220, 114)
m1 = pai(115, 80, 74, [(['P', '30%'], 108, TR, 0), (['Q', '40%'], 144, GR, 0), (['R', '20%'], 72, AM, 0), (['S', '10%'], 36, PK, 0)], 12)
m2 = str(Carta(MB, 30, 10, fs=13, kecil=1).kelompok(['Kelas A', 'Kelas B'], [[15, 25], [20, 10]], [TR, PK])) + petunjuk([('Lelaki', TR), ('Perempuan', PK)], 153, 125, 12)
m3 = str(Carta(MB, 60, 20, fs=13, kecil=1).tindan(['Isn.', 'Sel.', 'Rabu'], [[40, 30, 20], [20, 20, 30]], [AM, GR])) + petunjuk([('Kopi', AM), ('Teh', GR)], 153, 125, 12)
m4 = str(Carta(MB, 32, 1, 29, fs=13, kecil=1).garis(['1', '2', '3', '4', '5', '6'], [30, 29.5, 30.5, 31, 30.5, 31.5], PK, r=4)) + T(133, 153, 'Waktu (p.m.)', MU3, 12)
m5 = titik_plot(24, 116, 26, list(range(8)), [0, 0, 1, 1, 1, 1, 2, 2, 3, 4, 4, 5, 7], PK, dy=21, r=5, fs=13, grid=False) + T(115, 153, 'Bilangan buku', MU3, 12)
m6 = batang_daun([43, 49, 52, 62, 64, 65, 67, 70, 73, 78], 92, 17, '', '5 | 2 bermaksud 52 kg', dy=20, dx=20, fs=15)
m7 = str(Carta(MB, 20, 10, fs=13, kecil=1).histo([(40, 49), (50, 59), (60, 69)], [8, 18, 12], [PU], lf=12)) + T(133, 153, 'Markah', MU3, 12)
q = Carta(MB, 170, 10, 140, fs=13, kecil=1).sebar([(142, 144), (146, 152), (150, 149), (155, 158), (160, 161), (166, 168)], 140, 170, 10, AM, r=4, mula=True)
m8 = str(q) + T(133, 153, 'Tinggi (cm)', MU3, 12)
S(s, 'RUMUSAN', 'Kesesuaian pelbagai perwakilan data', '', '', g4(
    kad('Carta pai', mini(m1), ['Menunjukkan pecahan setiap kategori daripada keseluruhan data.', 'Sesuai digunakan apabila data melibatkan peratusan atau pecahan daripada jumlah keseluruhan.'], TR),
    kad('Carta palang berkelompok', mini(m2), ['Membandingkan antara dua atau lebih set data bagi kategori yang sama secara bersebelahan.', 'Sesuai untuk menunjukkan perubahan data setiap kategori dan antara kategori yang berbeza.'], PK),
    kad('Carta palang bertindan', mini(m3), ['Menunjukkan jumlah keseluruhan dan pecahan bahagian dalam setiap kategori.', 'Sesuai apabila data mempunyai beberapa komposisi bahagian yang membentuk jumlah keseluruhan dalam setiap kategori.'], AM),
    kad('Graf garis', mini(m4), ['Menunjukkan perubahan data dalam satu tempoh masa.', 'Sesuai digunakan apabila data dikumpulkan mengikut masa seperti hari, minggu, bulan atau tahun.'], GR)))
S(s, 'RUMUSAN', 'Kesesuaian pelbagai perwakilan data (sambungan)', '', '', g4(
    kad('Plot titik', mini(m5), ['Menunjukkan taburan data dengan menggunakan titik.', 'Sesuai digunakan bagi set data yang kecil.'], PK),
    kad('Plot batang-dan-daun', mini(m6), ['Menyusun data berangka secara teratur dengan mengekalkan nilai asal data.', 'Sesuai digunakan apabila kita ingin melihat taburan data.'], AM),
    kad('Histogram', mini(m7), ['Menunjukkan taburan kekerapan data terkumpul dalam beberapa selang kelas.', 'Sesuai digunakan bagi data berterusan seperti tinggi, jisim, masa atau suhu.'], PU),
    kad('Graf sebar', mini(m8), ['Menunjukkan perkaitan antara dua pemboleh ubah berangka.', 'Contohnya, tinggi dan panjang depa.'], TR)))

# =====================================================================
# MENTAFSIR PERWAKILAN DATA
# =====================================================================
assert 100 - (35 + 30 + 15) == 20 and Fr(20, 100) * 1650 == 330 and 30 == 2 * 15
v = T(250, 24, 'Jualan bagi Empat Jenis Minuman', TX, 17) + T(250, 46, 'dalam Peratus', TX, 17) + pai(250, 218, 152, [(['Air coklat', '35%'], 126, PA, 0), (['Kopi ais'], 72, AM, 0), (['Teh ais', '30%'], 108, GR, 0), (['Air sirap', '15%'], 54, PK, 0)], 16)
S(s, 'CONTOH 11', 'Mentafsir carta pai',
  p('Berdasarkan perwakilan data, kita dapat mentafsir data untuk membuat kesimpulan serta meramal keadaan pada masa akan datang.')
  + p('Carta pai di sebelah menunjukkan peratusan jualan bagi empat jenis minuman di sebuah gerai pada satu hari.')
  + p('(a) Jenis minuman yang manakah paling laris?<br>(b) Jualan _____ adalah dua kali jualan air sirap.<br>(c) Jumlah hasil jualan keempat-empat jenis minuman itu ialah RM1&nbsp;650. Berapakah hasil jualan kopi ais pada hari itu?')
  + jwb([('(a)', ['Air coklat, kerana peratusannya adalah terbesar iaitu 35%.']), ('(b)', ['Jualan <b><u>teh ais</u></b> adalah dua kali jualan air sirap. (2 × 15% = 30%)'])]),
  stack(svgh(v, 'Carta pai: air coklat 35 peratus, teh ais 30 peratus, air sirap 15 peratus, kopi ais tidak diberi', 385),
        jwb([('(c)', ['Kopi ais = 100% − (35% + 30% + 15%) = 20%', f'Hasil jualan kopi ais = {fr(20, 100)} × RM1&nbsp;650 = RM330'])])))

C12, E12 = [50, 30, 40, 70], [20, 70, 60, 80]
assert sum(C12) == 190 and sum(E12) == 230 and max(E12) == E12[3] and min(E12) == E12[0]
q = Carta((66, 50, 478, 210), 80, 20, tajuk='Jenis Buku yang Dipinjam oleh Pelanggan', yl='Bilangan pelanggan', xl='Cawangan', dx=40).kelompok(['A', 'B', 'C', 'D'], [C12, E12], [PK, TR])
v = str(q) + petunjuk([('Buku cetak', PK), ('e-buku', TR)], 274)
S(s, 'CONTOH 12', 'Mentafsir carta palang berkelompok',
  p('Carta palang berkelompok di sebelah menunjukkan jenis buku yang dipinjam oleh pelanggan di beberapa buah cawangan perpustakaan dalam sehari. Setiap pelanggan hanya meminjam satu jenis buku, iaitu buku cetak atau e-buku.')
  + p('(a) Cari jumlah bilangan pelanggan di keempat-empat buah cawangan itu yang meminjam (i) buku cetak, (ii) e-buku. Seterusnya, tentukan jenis buku yang lebih digemari.')
  + p(f'(b) Cawangan yang manakah mempunyai paling ramai peminjam e-buku?')
  + p(f'(c) Pada pendapat anda, apakah kemungkinan yang menyebabkan pinjaman e-buku di Cawangan {i("A")} sangat rendah?'),
  stack(svgh(v, 'Carta palang berkelompok buku cetak dan e-buku di cawangan A, B, C dan D', 292),
        jwb([('(a)', ['(i) Buku cetak = 50 + 30 + 40 + 70 = 190 orang', '(ii) e-buku = 20 + 70 + 60 + 80 = 230 orang', 'Oleh itu, e-buku lebih digemari.']), ('(b)', [f'Cawangan {i("D")}']), ('(c)', [f'Cawangan {i("A")} mungkin terletak di luar bandar dan kurang akses pada Internet.'])], 17)))

B13 = ['Mac', 'Apr.', 'Mei', 'Jun', 'Jul.', 'Ogo.']; D13 = [51, 53, 53, 58, 59, 56]
N13 = [b - a for a, b in zip(D13, D13[1:])]
assert max(D13) - min(D13) == 8 and N13.index(max(N13)) == 2 and D13[1] == D13[2] and len(set(D13)) == 5
q = Carta((66, 58, 474, 372), 60, 2, 50, tajuk='Bilangan Ahli Berdaftar di Kelab Renang', yl='Bilangan ahli', xl='Bulan').garis(B13, D13, PK, lf=15)
v = str(q) + rvs(L((q.X(2), q.Y(53)), (q.X(3), q.Y(58)), AM, 5) + T(q.X(2) + 18, q.Y(56.3), '+5', AM, 18, 'end'))
S(s, 'CONTOH 13', 'Mentafsir graf garis',
  p('Graf garis di sebelah menunjukkan bilangan ahli berdaftar di sebuah kelab renang dalam tempoh enam bulan.')
  + p('(a) Pada bulan yang manakah mencatatkan bilangan ahli berdaftar yang sama?<br>(b) Hitung beza antara bilangan ahli berdaftar yang tertinggi dengan terendah.<br>(c) Antara dua bulan yang manakah mencatatkan kenaikan terbesar? Jelaskan jawapan anda.')
  + jwb([('(a)', ['Bilangan ahli berdaftar yang sama pada bulan April dan Mei.']), ('(b)', ['Beza bilangan ahli berdaftar = 59 − 51 = 8']), ('(c)', ['Antara bulan Mei dan Jun mencatatkan kenaikan terbesar kerana garis lurus antara dua bulan itu lebih curam berbanding garis lurus yang lain.'])]),
  svgh(v, 'Graf garis bilangan ahli: Mac 51, April 53, Mei 53, Jun 58, Julai 59, Ogos 56', 440))

K14 = [(a, a + 49) for a in range(100, 400, 50)]; D14 = [2, 4, 8, 6, 3, 1]
assert sum(D14) == 24 and sum(D14[3:]) == 10 and Fr(10, 24) == Fr(5, 12) and sum(D14[2:4]) == 14 > 12
q = Carta((54, 54, 486, 226), 10, 2, tajuk='Jumlah Hujan Bulanan di Beberapa Kawasan', yl='Kekerapan', xl='Jumlah hujan (mm)', yx=16, dx=42).histo(K14, D14, [PU, GR, AM, TR, PK, PA], lf=13)
S(s, 'CONTOH 14', 'Mentafsir histogram',
  p('Histogram di sebelah menunjukkan jumlah hujan bulanan (dalam mm) yang direkodkan di beberapa kawasan di sebuah negeri.')
  + p('(a) Nyatakan selang jumlah hujan yang mempunyai kekerapan paling tinggi.')
  + p('(b) Tentukan nisbah bilangan kawasan yang menerima jumlah hujan lebih daripada 249 mm kepada jumlah kawasan dalam data itu.')
  + p('(c) Apakah kesimpulan yang dapat dibuat tentang taburan jumlah hujan berdasarkan histogram tersebut?'),
  stack(svgh(q, 'Histogram jumlah hujan bulanan dengan enam selang kelas', 284),
        jwb([('(a)', ['200 mm hingga 249 mm']), ('(b)', ['Lebih daripada 249 mm = 6 + 3 + 1 = 10 kawasan', 'Jumlah kawasan = 2 + 4 + 8 + 6 + 3 + 1 = 24', f'Nisbah = 10 : 24 = {fr(10, 2)} : {fr(24, 2)} = 5 : 12']), ('(c)', ['Kebanyakan kawasan menerima jumlah hujan daripada 200 mm hingga 299 mm.'])], 17)))

D15 = [48, 50, 53, 61, 64, 64, 67, 72, 75, 76, 76, 76, 78, 80, 83, 85, 91, 94, 97]
assert len(D15) == 19 and D15 == sorted(D15) and D15[9] == 76 and Counter(D15).most_common(1)[0] == (76, 3)
v = batang_daun(D15, 170, 78, 'Skor Kuiz Keselamatan Jalan Raya', '4 | 8 bermaksud 4.8 mata', warna=lambda k: TR if k < 9 else PK if k == 9 else GR, tengah=9, dy=38, dx=30, fs=20,
                nota=T(250, 386, '9 data', TR, 15, 'end') + T(262, 386, 'median', PK, 15, 'start') + T(328, 386, '9 data', GR, 15, 'start'))
S(s, 'CONTOH 15', 'Mentafsir plot batang-dan-daun',
  p('Plot batang-dan-daun di sebelah menunjukkan skor kuiz kesedaran keselamatan jalan raya yang diperoleh sekumpulan murid.')
  + p('(a) Cari bilangan murid yang mengambil kuiz itu.<br>(b) Tentukan median bagi data itu.<br>(c) Apakah yang dapat anda perhatikan daripada data itu?')
  + jwb([('(a)', ['1 + 2 + 4 + 6 + 3 + 3 = 19 orang murid mengambil kuiz itu.']), ('(b)', ['Data ke-10 berada di tengah-tengah data.', 'Maka, median ialah 7.6 mata.']), ('(c)', ['Murid-murid memperoleh skor daripada 4.8 mata hingga 9.7 mata dan skor dengan kekerapan tertinggi ialah 7.6 mata.'])]),
  stack(svgh(v, 'Plot batang-dan-daun skor kuiz bagi 19 orang murid, median 7.6 mata', 408), note('Median ialah data yang berada di tengah-tengah set data yang disusun secara menaik atau menurun.', 'Ingat semula:')))

H16 = ['Isnin', 'Selasa', 'Rabu', 'Khamis']; Y16, N16 = [30, 35, 35, 45], [20, 15, 10, 5]
J16 = [a + b for a, b in zip(Y16, N16)]
assert J16 == [50, 50, 45, 50] and Fr(45, 50) * 100 == 90 and N16 == sorted(N16, reverse=True)
q = Carta((66, 54, 474, 226), 60, 10, tajuk='Pemakaian Topi Keledar Penunggang Basikal', yl='Bilangan penunggang', xl='Hari').tindan(H16, [Y16, N16], [GR, PK], 15)
v = str(q) + petunjuk([('Memakai', GR), ('Tidak memakai', PK)], 296)
S(s, 'TAFSIRAN DATA', 'Mentafsir carta palang bertindan',
  p('Carta palang bertindan di sebelah menunjukkan bilangan penunggang basikal yang memakai dan tidak memakai topi keledar semasa minggu kempen keselamatan jalan raya di sebuah sekolah.')
  + p('(a) Hitung jumlah penunggang pada hari Rabu.<br>(b) Pada hari yang manakah paling ramai penunggang tidak memakai topi keledar?<br>(c) Hitung peratusan penunggang yang memakai topi keledar pada hari Khamis.<br>(d) Apakah kesimpulan yang dapat dibuat?')
  + note('Memakai topi keledar dapat mengurangkan risiko kecederaan kepala semasa berbasikal.', 'Keselamatan jalan raya:'),
  stack(svgh(v, 'Carta palang bertindan pemakaian topi keledar dari Isnin hingga Khamis', 314), jwb([('(a)', ['35 + 10 = 45 orang']), ('(b)', ['Hari Isnin, iaitu 50 − 30 = 20 orang.']), ('(c)', [f'{fr(45, 50)} × 100% = 90%']), ('(d)', ['Bilangan penunggang yang tidak memakai topi keledar semakin berkurang.'])], 17)))

D17 = [1.8] * 2 + [1.9] * 3 + [2.0] * 5 + [2.1] * 6 + [2.2] * 3 + [2.3]
assert len(D17) == 20 and sum(x >= 2.0 for x in D17) == 15 and Fr(15, 20) * 100 == 75
D18 = [(140, 140), (145, 150), (150, 145), (150, 155), (155, 155), (160, 165), (165, 160), (170, 170)]
v1 = T(250, 26, 'Isi Padu Air yang Diminum oleh Murid', TX, 17) + titik_plot(80, 226, 68, [1.8, 1.9, 2.0, 2.1, 2.2, 2.3], D17, PK, xl='Isi padu air (liter)', dp=1, dy=25)
q = Carta((72, 48, 474, 212), 170, 10, 130, tajuk='Tinggi dan Panjang Depa Murid', yl='Panjang depa (cm)', xl='Tinggi (cm)', dx=40).sebar(D18, 135, 175, 5, AM, mula=True)
S(s, 'TAFSIRAN DATA', 'Mentafsir plot titik dan graf sebar',
  svgh(v1, 'Plot titik isi padu air yang diminum oleh 20 orang murid', 286).replace('class="sl-svg"', 'class="sl-svg" style="max-height:270px"')
  + p('Murid disarankan minum sekurang-kurangnya 2 liter air sehari. Hitung peratusan murid yang mengikut saranan tersebut.')
  + work([('', ['Jumlah murid = 2 + 3 + 5 + 6 + 3 + 1 = 20', f'Sekurang-kurangnya 2 liter = 5 + 6 + 3 + 1 = 15, maka {fr(15, 20)} × 100% = 75%'])], s, 1, 17),
  stack(svgh(q, 'Graf sebar tinggi melawan panjang depa bagi lapan orang murid', 268), p('Berapakah panjang depa murid yang tingginya 160&nbsp;cm? Apakah perkaitan antara tinggi dengan panjang depa?'),
        work([('', ['Titik (160, 165): panjang depa ialah 165 cm.', 'Secara umumnya, semakin bertambah tinggi murid, semakin bertambah panjang depanya.'])], s, 1, 17)))

# =====================================================================
# ETIKA
# =====================================================================
def paksi(w, h):
    return L((14, h - 10), (w - 6, h - 10), MU, 2.5) + GF.head((14, h - 10), (w - 2, h - 10), MU, 2.5, 8) + L((14, h - 10), (14, 10), MU, 2.5) + GF.head((14, h - 10), (14, 5), MU, 2.5, 8)


def orang(x, y, k, col):
    return f'<g transform="translate({x} {y}) scale({k})" fill="{col}"><circle cx="0" cy="-22" r="5"/><rect x="-7" y="-16" width="14" height="13" rx="4"/><rect x="-5.5" y="-8" width="4.6" height="16" rx="2"/><rect x=".9" y="-8" width="4.6" height="16" rx="2"/></g>'


sel = lambda t, g: f'<div style="display:flex;gap:16px;align-items:center"><div style="flex:1;min-width:0">{t}</div>{g}</div>'
MS = lambda x, w=200, h=120: mini(x, w, h, f'width:{w * .92:.0f}px;flex:none')
bar = lambda ws, col: paksi(200, 120) + ''.join(petak(x, 110 - h, w, h, col) for (x, w), h in zip(ws, (36, 56, 88)))
ik = lambda sc, col, ys=(22, 60, 98): ''.join(T(12, y, f'<i>{n}</i>', MU3, 15) + ''.join(orang(40 + 27 * j, y + 7, k, col) for j in range(m_)) for (n, m_, y), k in zip((('R', 5, ys[0]), ('Q', 4, ys[1]), ('P', 3, ys[2])), sc))
kes = lambda t: f'<div style="margin-top:6px;color:{PK}"><b>Kesan:</b> {t}</div>'
S(s, 'KONSEP', 'Kepentingan mewakilkan data secara beretika', '', '', penuh(
  p('Graf yang mengelirukan boleh menyebabkan sesuatu maklumat disalah tafsir dan menghasilkan kesimpulan yang tidak benar. Oleh itu, adalah penting untuk kita mewakilkan data secara beretika dan tepat untuk mengelakkan kekeliruan.'),
  table(['Aspek', 'Perwakilan beretika', 'Perwakilan mengelirukan'], [
      ['<b>Saiz dan lebar palang</b>', sel('Semua palang mempunyai lebar yang sama supaya tumpuan hanya kepada nilai data.', MS(bar([(34, 26), (84, 26), (134, 26)], GR))), sel('Mengubah lebar atau luas palang bagi menarik perhatian tertentu.' + kes('Menganggap kategori tertentu lebih penting atau lebih besar nilainya.'), MS(bar([(30, 18), (66, 32), (118, 58)], PA)))],
      ['<b>Penggunaan ikon atau visual</b>', sel('Menggunakan ikon yang konsisten dan sepadan dengan data.', MS(ik((1, 1, 1), GR))), sel('Ikon dibesarkan secara berlebihan dan tidak sepadan dengan data.' + kes('Mudah dipengaruhi oleh kesan visual.'), MS(ik((.8, .6, 1.25), PA, (20, 50, 100))))]], c, 17, False, rvrows=(0, 1)),
  note('Bagi carta palang, mulakan skala pada 0. Graf garis dan graf sebar boleh bermula pada nilai lain jika skala dilabel dengan jelas.')))

TRD = [20, 38, 30, 44, 66, 46, 68, 86]
def trend(sorot):
    pt = [(30 + 21 * k, 110 - v_) for k, v_ in enumerate(TRD)]
    o = paksi(200, 120)
    for k in range(8):
        col = GR if not sorot else PA if k in (4, 5) else DIM
        o += (L(pt[k - 1], pt[k], GR if not sorot else PA if k == 5 else DIM, 2.5) if k else '') + pangkah(*pt[k], col, 4)
    return o + (f'<circle cx="{(pt[4][0] + pt[5][0]) / 2}" cy="{(pt[4][1] + pt[5][1]) / 2}" r="25" fill="none" stroke="{PK}" stroke-width="2.5" stroke-dasharray="6 5"/>' if sorot else '')


W5 = [('Makanan', 45, PA), ('Tambang', 25, TR), ('Buku', 20, GR), ('Simpanan', 10, AM)]
assert sum(x for _, x, _ in W5) == 100
e1 = pai(56, 60, 52, [([f'{x}%'], x * 36 // 10, col, 0) for _, x, col in W5], 12) + ''.join(petak(122, 14 + 26 * k, 12, 12, col) + T(140, 21 + 26 * k, n, MU3, 13, 'start', 600) for k, (n, _, col) in enumerate(W5))
q = Carta((40, 14, 252, 92), 50, 25, fs=12, kecil=1).garis([n for n, _, _ in W5], [x for _, x, _ in W5], PA, r=4, lf=11)
S(s, 'KONSEP', 'Perwakilan data yang beretika dan mengelirukan', '', '', penuh(
  table(['Aspek', 'Perwakilan beretika', 'Perwakilan mengelirukan'], [
      ['<b>Sumber data</b>', 'Menyatakan sumber data yang sahih.<br>Contoh: "Sumber: Jabatan Perangkaan Malaysia"', 'Tidak menyatakan sumber atau menggunakan sumber yang berat sebelah.' + kes('Kesahihan data diragui.')],
      ['<b>Konteks data</b>', sel('Menunjukkan trend data secara keseluruhan.', MS(trend(False))), sel('Hanya memilih data tertentu yang menyokong sesuatu pandangan.' + kes('Memberi gambaran yang tidak lengkap atau berat sebelah tentang situasi sebenar.'), MS(trend(True)))],
      ['<b>Pemilihan graf atau carta</b>', sel('Menggunakan graf atau carta yang bersesuaian dengan data.', MS(e1, 210, 120)), sel('Menggunakan graf atau carta yang tidak sesuai untuk mempengaruhi persepsi.' + kes('Data sukar difahami atau disalah tafsir.'), MS(str(q), 266, 120))]], c, 18, False, rvrows=(0, 1, 2)),
  note('Graf garis tidak sesuai bagi penggunaan wang saku kerana makanan, tambang, buku dan simpanan ialah kategori, bukan tempoh masa.', 'Info:')))

URUT = {'8.1/7': 'b:3,f:12,b:1,f:1', '8.1/8': 'b:1,f:1,b:1,f:1,b', '8.1/13': 'b,f', '8.1/18': 'b,f', '8.1/20': 'b:2,f:1,b', '8.1/22': 'b:2,f:1,b'}
OUTFILE = os.environ.get('NOTA_OUT') or os.path.join(HERE, '..', '..', 'pengendaliandata', 'slides.js')
HEAD = '/* Nota Bab 8 ikut buku teks Matematik T1 KP2027. Dijana skrip; jangan sunting dengan tangan. */'
exec(open(os.path.join(HERE, 'tail.py')).read())
