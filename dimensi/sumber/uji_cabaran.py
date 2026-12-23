"""Ujian lima cabaran MATH DIMENSION melalui sentuhan sebenar.
Guna: python3 uji_cabaran.py [port=8793] [bilangan soalan jana=60]
Hidangkan dahulu fail binaan di http://localhost:PORT/ ."""
import json, subprocess, sys, time
from playwright.sync_api import sync_playwright
PORT = sys.argv[1] if len(sys.argv) > 1 else '8793'
JANA = int(sys.argv[2]) if len(sys.argv) > 2 else 60
AKAR = __file__.rsplit('/', 1)[0] if '/' in __file__ else '.'
gagal = []
def s(n, ok, i=''):
    print('LULUS' if ok else 'GAGAL', n, i if (i != '' and (not ok or len(str(i)) < 160)) else '', flush=True)
    if not ok: gagal.append(n)

# jadual kebenaran petunjuk, terus daripada data.js
PT = json.loads(subprocess.run(['node', '--input-type=module', '-e', "import('%s/src/data.js').then(({PETUNJUK:P})=>{const o={};for(const a in P)for(const [t,f] of P[a])o[t]=Object.keys(P).filter(f);console.log(JSON.stringify(o))})" % AKAR], capture_output=True, text=True).stdout)

BANTU = r"""
window.U = (() => {
  const G = MD.G, PJ = G.PEPEJAL, q = (s, e = document) => [...e.querySelectorAll(s)], kun = L => L.map(x => x.P.map(p => p.map(v => v.toFixed(3)).join()).join(' ')).join('|');
  const semuaNet = () => Object.values(PJ).flatMap(S => [...G.senaraiSah(S), ...G.senaraiPalsu(S)].filter(B => B.svgL).map(B => [kun(B.svgL.L), B]));
  const namaId = n => Object.keys(PJ).find(k => PJ[k].nama.toLowerCase() === n.trim().toLowerCase());
  const betulNet = (B, id) => B.S.id === id && !B.ralat && G.semak(B).sah && G.senaraiSah(PJ[id]).map(G.kunci).includes(G.kunci(B));
  const net = () => { const P = new Map(semuaNet()); return q('[data-p] svg:not(i svg)').map(v => P.get(q('polygon', v).map(p => p.getAttribute('points')).join('|'))); };
  return {
    A() { const id = MD.P.J.id; return net().map(B => B ? betulNet(B, id) : null); },
    D() { const id = MD.P.J.id; return net().map(B => B ? betulNet(B, id) : null); },
    C() { return { pt: q('.pt li').map(e => e.textContent), L: q('[data-p] span').map(e => namaId(e.textContent)) }; },
    E(t) { const J = MD.P.J; if (t < 3) return q('[data-p] span').map(e => namaId(e.textContent) === J.id);
      const M = G.pose(J.B, 0), n = J.B.N.map((x, i) => G.arah(M[i], J.S.F[x.f].n)), h = document.querySelector('h2').textContent.match(/muka ([A-H])\?/)[1], a = J.K.findIndex(k => k.h === h);
      return q('[data-p]').map(e => { const b = J.K.findIndex(k => k.h === e.textContent.trim()); return b !== a && G.titik(n[J.K[a].nod[0]], n[J.K[b].nod[0]]) < -.99; }); },
    guna: new Set(),
    B(baharu) { // semua jawapan sah pada papan 5x5 yang mengandungi petak terkunci
      const tt = q('.grid .tt').map(b => b.dataset.c), out = [], ada = new Set();
      G.senaraiSah(PJ.kubus).forEach(B => { const k = G.kunci(B); if (baharu && U.guna.has(k)) return; let c = G.rata(B).map(P => [0, 1].map(j => Math.round(P.reduce((s, p) => s + p[j], 0) / 8)));
        for (let r = 0; r < 8; r++) { c = c.map(([x, y]) => r === 4 ? [-x, y] : [-y, x]); const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])), w = Math.max(...c.map(p => p[0])) - mx, h = Math.max(...c.map(p => p[1])) - my;
          for (let x = 0; x + w < 5; x++) for (let y = 0; y + h < 5; y++) { const S = c.map(p => [p[0] - mx + x, p[1] - my + y].join()), id = S.slice().sort().join(';'); if (!ada.has(id) && tt.every(t => S.includes(t))) { ada.add(id); out.push({ sel: S, k }); } } } });
      return { tt, out }; },
    salahB() { // tambah petak supaya bersambung tetapi tidak sah
      const { tt } = U.B(), sah = G.senaraiSah(PJ.kubus).map(G.kunci), rek = S => { if (S.length === 6) { const X = G.petakKubus(S.map(t => t.split(',').map(Number))); return X.sambung && !sah.includes(G.kunci(X)) ? S : null; } const calon = [...new Set(S.flatMap(t => { const [x, y] = t.split(',').map(Number); return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]; }).filter(([x, y]) => x >= 0 && y >= 0 && x < 5 && y < 5).map(String))].filter(t => !S.includes(t)); for (const t of calon) { const r = rek([...S, t]); if (r) return r; } return null; }; return rek(tt); },
    isi: () => q('.grid .is,.grid .tt').map(b => b.dataset.c).sort()
  }; })();
"""
class Uji:
    def __init__(u, pw_b, tenang):
        u.c = pw_b.new_context(viewport={'width': 390, 'height': 780}, has_touch=True, is_mobile=True, reduced_motion='reduce' if tenang else 'no-preference')
        u.g = u.c.new_page(); u.er = []; u.g.on('pageerror', lambda e: u.er.append(str(e))); u.g.on('console', lambda m: u.er.append(m.text) if m.type == 'error' and 'Failed to load' not in m.text else None)
        u.g.set_default_timeout(20000); u.d = u.c.new_cdp_session(u.g); u.muat('http://localhost:%s/' % PORT)
    def muat(u, url=None):
        u.g.goto(url) if url else u.g.reload()
        u.g.wait_for_function('window.MD', timeout=60000); u.g.evaluate('MD.SP.data().senyap=true'); u.g.evaluate(BANTU)
    def e(u, j, *a): return u.g.evaluate(j, *a)
    def buka(u, k, t): u.e("a=>{U.guna.clear();if(document.querySelector('.hero'))MD.papar('misi');MD.papar('cabaran',a)}", f'{k}:{t}'); u.sedia()
    def sedia(u): u.g.wait_for_timeout(380)  # permainan mengabaikan ketikan <350 ms selepas skrin bertukar
    def tik(u, sel): u.g.locator(sel).first.tap()
    def opsyen(u, i): u.g.locator('[data-p]').nth(i).tap()
    def mk(u, butang=True):
        u.g.wait_for_selector('.mk [data-lagi]' if butang else '.mk'); return u.g.inner_text('.mk .info')
    def lagi(u): u.sedia(); u.tik('[data-lagi]'); u.sedia()
    def xp(u): return u.e('MD.SP.data().xp')
    def pusat(u, sel):
        l = u.g.locator(sel).first; l.scroll_into_view_if_needed(); b = l.bounding_box(); return (b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
    def sentuh(u, jenis, *t, masa=None): u.d.send('Input.dispatchTouchEvent', {**({'timestamp': masa} if masa else {}), 'type': jenis, 'touchPoints': [{'x': a[0], 'y': a[1], 'id': i} for i, a in enumerate(t)]})
    def seret(u, a, b, akhir='touchEnd'):
        u.sentuh('touchStart', a)
        for i in range(1, 6): u.sentuh('touchMove', (a[0] + (b[0] - a[0]) * i / 5, a[1] + (b[1] - a[1]) * i / 5)); time.sleep(.02)
        u.sentuh(akhir); u.g.wait_for_timeout(60)
    def pantas(u, sel, n=2):
        p = u.pusat(sel)
        m = time.time()  # jarak 90 ms antara ketikan walaupun mesin ujian perlahan
        for i in range(n): u.sentuh('touchStart', p, masa=m + i * .09); u.sentuh('touchEnd', masa=m + i * .09 + .04)
    def petak(u, c): return f'[data-c="{c}"]'
    def isiB(u, sel):
        for c in sel:
            if c not in u.e('U.isi()'): u.tik(u.petak(c))
    def bilJaw(u, k, t):
        """indeks jawapan betul; mesti tepat satu (D: senarai benar/palsu)"""
        if k == 'C':
            r = u.e('U.C()'); return [i for i, x in enumerate(r['L']) if all(x in PT[p] for p in r['pt'])]
        L = u.e(f'U.{k}({t})'); assert None not in L, 'bentangan tidak dikenali'; return [i for i, x in enumerate(L) if x]
    def jawab(u, k, t, betul):
        """jawab satu soalan melalui sentuhan; pulangkan teks maklum balas"""
        g = u.g
        if k == 'B':
            if betul:
                r = u.e(f'U.B({"true" if t == 3 else "false"})')['out'][0]; u.isiB(r['sel']); u.e('k=>{U.guna.add(k)}', r['k']); u.tik('[data-f]')
            else:
                u.isiB(u.e('U.salahB()'))
                for i in range(3):
                    u.tik('[data-f]')
                    if i < 2: g.wait_for_selector('[data-f]:not([disabled])'); u.sedia(); s('B salah: sebab diterangkan', 'bertindih' in g.inner_text('.mk')) if i == 0 else None
        elif k == 'D':
            i = g.locator('[data-p]:not([disabled])').first; n = int(i.get_attribute('data-p')); i.tap(); sah = n in u.bilJaw(k, t); u.tik(f'[data-j="{int(sah == betul)}"]')
        elif k == 'C':
            while g.locator('[data-t]').is_visible(): u.tik('[data-t]')
            j = u.bilJaw(k, t); assert len(j) == 1, j; u.opsyen(j[0] if betul else (j[0] + 1) % g.locator('[data-p]').count())
        else:
            j = u.bilJaw(k, t); assert len(j) == 1, j; u.opsyen(j[0] if betul else (j[0] + 1) % g.locator('[data-p]').count())
        return u.mk()

def bersihTeks(t): return not any(x in t for x in ('undefined', 'NaN', 'null', '[object')) and '. p' not in t and ' sisi ' not in t.replace('muka sisi', '')

with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    u = Uji(b, True); g = u.g
    # 1. jana soalan: tepat satu jawapan
    for k in 'ABCDE':
        for t in (1, 2, 3):
            rosak = []; u.e('localStorage.clear()')
            for n in range(JANA):
                u.buka(k, t)
                if k == 'B':
                    r = u.e('U.B()'); ok = len(r['tt']) == [0, 4, 3, 1][t] and len(r['out']) >= 1
                elif k == 'D': j = u.bilJaw(k, t); ok = len(j) == 5 and g.locator('[data-p]').count() == 8
                elif k == 'C':
                    r = u.e('U.C()'); L = r['L']; ok = len(L) == len(set(L)) == (6 if t == 3 else 4)
                    while g.locator('[data-t]').is_visible(): u.e("document.querySelector('[data-t]').click()")
                    ok = ok and len(u.bilJaw(k, t)) == 1
                else: j = u.bilJaw(k, t); ok = len(j) == 1 and g.locator('[data-p]').count() == 4
                if not ok: rosak.append(n)
            s(f'{k}{t}: {JANA} soalan dijana, jawapan tepat', not rosak, rosak)
    # 2. pusingan penuh melalui sentuhan: semua betul, kemudian campur
    u.e('localStorage.clear()'); u.e('MD.SP.padam()'); g.wait_for_timeout(200); u.muat(); teks = set()
    for k in 'ABCDE':
        u.e("MD.papar('misi')"); s(f'{k}: tahap 2 dan 3 terkunci pada mulanya', g.locator(f'[data-ke="cabaran:{k}.2"]').is_disabled() and g.locator(f'[data-ke="cabaran:{k}.3"]').is_disabled())
        for t in (1, 2, 3):
            u.e("MD.papar('misi')"); u.e('U.guna.clear()'); u.tik(f'[data-ke="cabaran:{k}.{t}"]'); u.sedia(); x0 = u.xp(); jum = 8 if k == 'D' else 5; id0 = None; ulang = False
            for n in range(jum):
                if k in 'AE' and t < 3 or k == 'A': idk = u.e('MD.P.J.id'); ulang |= idk == id0; id0 = idk
                teks.add(u.jawab(k, t, True))
                if n == 0: s(f'{k}{t}: soalan betul dikira', g.locator('.kemaj .y').count() == 1 and g.locator('.mk.y').count() == 1)
                u.lagi()
            h = g.inner_text('.tamat'); s(f'{k}{t}: pusingan penuh betul', f'{jum} daripada {jum} betul' in h and u.e(f"MD.SP.data().cabaran.{k}[{t}]") == 5, h.replace('\n', ' | ')); s(f'{k}{t}: XP keputusan = XP sebenar', f'Dapat {u.xp() - x0} XP' in h, (u.xp() - x0, h[:90])); s(f'{k}{t}: bentuk tidak berulang berturut-turut', not ulang)
        for t in (1, 3):
            u.buka(k, t); r0 = u.e(f'MD.SP.data().cabaran.{k}[{t}]'); jum = 8 if k == 'D' else 5
            for n in range(jum):
                m = u.jawab(k, t, False); teks.add(m); s(f'{k}{t}: salah dikira', g.locator('.kemaj .n').count() == 1 and g.locator('.mk.n').count() == 1, m.replace('\n', ' | ')) if n == 0 else None; u.lagi()
            s(f'{k}{t}: semua salah, rekod lama kekal', f'0 daripada {jum}' in g.inner_text('.tamat') and u.e(f'MD.SP.data().cabaran.{k}[{t}]') == r0)
    buruk = [m for m in teks if not bersihTeks(m)]; s('teks maklum balas bersih', not buruk, buruk); print('--- maklum balas unik'); [print('   ', m.replace('\n', ' | ')) for m in sorted(teks)]
    pc = set(u.e('MD.SP.data().pencapaian')); xpA = u.xp(); s('pencapaian cabaran dibuka', {'turut5', 'semua5', 'sempurna', 'sukar', 'betul50', 'kubus5'} <= pc, pc); s('level sepadan dengan XP', (lambda n: 40 * n * (n - 1) <= xpA < 40 * n * (n + 1))(int(g.inner_text('.xp b').split()[-1])), (xpA, g.inner_text('.xp b')))
    # 5b. D: pemetaan markah
    for nb, jangka in ((4, 2), (5, 3), (7, 4)):
        u.e('MD.SP.padam()'); u.buka('D', 1)
        for n in range(8): u.jawab('D', 1, n < nb); u.lagi()
        s(f'D: {nb}/8 menjadi {jangka}/5', u.e('MD.SP.data().cabaran.D[1]') == jangka and u.e("MD.SP.terbuka('D',2)") == (jangka >= 3), u.e('MD.SP.data().cabaran.D[1]'))
    s('D: koleksi bentangan kubus disimpan', u.e('MD.SP.data().bentang.kubus.length') == 5, u.e('MD.SP.data().bentang.kubus.length'))
    # 3. B: seret, papan kekunci, had
    u.buka('B', 1); r = u.e('U.B()'); sel = r['out'][0]['sel']; bh = [c for c in sel if c not in r['tt']]; kosong = [f'{x},{y}' for x in range(5) for y in range(5) if f'{x},{y}' not in sel]; isi = lambda: u.e('U.isi()')
    u.tik(u.petak(r['tt'][0])); s('B: petak terkunci tidak boleh dibuang', isi() == sorted(r['tt']))
    u.tik(u.petak(bh[0])); s('B: ketik meletak', bh[0] in isi()); u.tik(u.petak(bh[0])); s('B: ketik lagi membuang', bh[0] not in isi())
    u.seret(u.pusat('.dulang i'), u.pusat(u.petak(bh[0]))); s('B: seret dari dulang', bh[0] in isi())
    u.seret(u.pusat(u.petak(bh[0])), u.pusat(u.petak(kosong[0]))); s('B: seret pindah', kosong[0] in isi() and bh[0] not in isi())
    u.seret(u.pusat(u.petak(kosong[0])), u.pusat(u.petak(r['tt'][0]))); s('B: lepas atas petak berisi, kembali ke asal', kosong[0] in isi() and len(isi()) == 5)
    a = u.pusat(u.petak(kosong[0])); u.seret(a, (a[0] + 60, a[1] - 40), 'touchCancel'); s('B: sentuhan dibatalkan, kepingan tidak hilang', kosong[0] in isi() and g.locator('.hantu').count() == 0, isi())
    a = u.pusat(u.petak(kosong[0])); q = u.pusat(u.petak(kosong[1])); u.sentuh('touchStart', a); u.sentuh('touchMove', (a[0] + 25, a[1])); u.sentuh('touchStart', (a[0] + 25, a[1]), q); u.sentuh('touchMove', (a[0] + 30, a[1]), q); u.sentuh('touchEnd'); g.wait_for_timeout(80); s('B: jari kedua tidak menghilangkan kepingan', len(isi()) == 5 and g.locator('.hantu').count() == 0, isi())
    u.tik('[data-k]'); s('B: Kosongkan', isi() == sorted(r['tt'])); u.tik(u.petak(kosong[0])); u.seret(u.pusat(u.petak(kosong[0])), (195, 120)); s('B: lepas di luar papan membuang', isi() == sorted(r['tt']))
    s('B: FOLD terkunci bila belum cukup', g.locator('[data-f]').is_disabled()); u.isiB(sel); u.tik(u.petak(kosong[0])); s('B: papan penuh menolak kepingan ke-7', len(isi()) == 6 and kosong[0] not in isi() and g.locator('.dulang.goyang').count() == 1)
    u.tik('[data-k]'); jauh = next((c for c in kosong if all(abs(int(c[0]) - int(d[0])) + abs(int(c[2]) - int(d[2])) > 1 for d in r['tt'] + [bh[0]])), None)
    if jauh: u.tik(u.petak(bh[0])); u.tik(u.petak(jauh)); s('B: kepingan terpisah tidak boleh dilipat', g.locator('[data-f]').is_disabled() and 'bersambung' in g.inner_text('.dulang')); u.tik('[data-k]')
    g.focus(u.petak(bh[0])); g.keyboard.press('Enter'); s('B: Enter meletak', bh[0] in isi()); g.keyboard.press('Space'); s('B: Space membuang', bh[0] not in isi()); g.keyboard.press('Enter'); g.focus(u.petak(bh[1])); g.keyboard.press('Space'); g.focus(u.petak(r['tt'][0])); g.keyboard.press('Enter'); s('B: papan kekunci hormati petak terkunci', len(isi()) == 6)
    g.focus('[data-f]'); g.keyboard.press('Enter'); g.focus(u.petak(bh[0])); g.keyboard.press('Enter'); s('B: papan beku semasa melipat', len(isi()) == 6, isi()); s('B: siap dengan papan kekunci', 'Kubus terbentuk' in u.mk())
    # betul selepas satu cubaan salah
    u.buka('B', 1); x0 = u.xp(); u.isiB(u.e('U.salahB()')); u.tik('[data-f]'); g.wait_for_selector('[data-f]:not([disabled])'); u.sedia(); u.tik('[data-k]'); u.isiB(u.e('U.B()')['out'][0]['sel']); u.tik('[data-f]'); m = u.mk(); s('B: berjaya pada cubaan kedua dipaparkan sebagai kejayaan', g.locator('.mk.y').count() == 1, m.replace('\n', ' | '))
    # Sukar: bentangan berulang ditolak
    u.buka('B', 3); r1 = u.e('U.B(true)')['out'][0]; u.isiB(r1['sel']); u.tik('[data-f]'); u.mk(); u.lagi(); r2 = [o for o in u.e('U.B()')['out'] if o['k'] == r1['k']]; s('B3: bentangan sama masih muat', bool(r2)); u.isiB(r2[0]['sel']); u.tik('[data-f]'); g.wait_for_selector('.mk'); s('B3: bentangan berulang ditolak dengan sebab', 'sudah digunakan' in g.inner_text('.mk'), g.inner_text('.mk').replace('\n', ' | '))
    # 4. C: masih sepadan tidak salah, ketikan berganda tidak menghabiskan petunjuk, penalti XP
    diuji = penalti = False
    for _ in range(60):
        u.buka('C', 2); j = u.bilJaw('C', 2)
        if len(j) < 2: continue
        n0 = len(u.e('U.C()')['pt']); idx = None
        kunci_ = u.e('U.C()')  # jawapan sebenar: buka semua petunjuk pada soalan lain tidak boleh, jadi cuba satu pilihan
        u.pantas(f'[data-p="{j[0]}"]'); g.wait_for_timeout(120)
        if g.locator('[data-lagi]').count(): continue
        s('C: masih sepadan tidak dikira salah, ketik dua kali guna satu petunjuk', len(u.e('U.C()')['pt']) == n0 + 1 and g.locator('.kemaj .n').count() == 0 and 'masih sepadan' in g.inner_text('.mk'), g.inner_text('.mk').replace('\n', ' | ')); diuji = True; break
    s('C: kes masih sepadan ditemui', diuji)
    for t, awal in ((1, 2), (2, 1), (3, 1)):
        u.e('MD.SP.data().turut=0'); u.buka('C', t); x0 = u.xp(); n0 = len(u.e('U.C()')['pt'])
        while g.locator('[data-t]').is_visible(): u.tik('[data-t]')
        n1 = len(u.e('U.C()')['pt']); u.e('MD.SP.data().turut=0'); u.opsyen(u.bilJaw('C', t)[0]); u.mk(); s(f'C{t}: penalti XP hanya untuk petunjuk tambahan', u.xp() - x0 == max(2, 8 * t - 2 * (n1 - n0)), (n0, n1, u.xp() - x0))
    # 7. kekal selepas muat semula; pencapaian; ketik berganda
    g.wait_for_timeout(300); d0 = u.e('JSON.stringify(MD.SP.data())'); u.muat(); s('progres kekal selepas muat semula', u.e('JSON.stringify(MD.SP.data())') == d0)
    u.e("MD.papar('misi')"); s('skrin misi menunjukkan rekod', g.locator('.pc .y').count() == len(u.e('MD.SP.data().pencapaian')))
    for k in 'ABCDE':
        u.buka(k, 1); u.e('MD.SP.data().turut=0'); b0 = u.e('MD.SP.data().betul')
        if k == 'B': u.isiB(u.e('U.B()')['out'][0]['sel']); sl = '[data-f]'
        elif k == 'D': g.locator('[data-p]').first.tap(); sl = f'[data-j="{int(0 in u.bilJaw(k, 1))}"]'
        else:
            if k == 'C':
                while g.locator('[data-t]').is_visible(): u.tik('[data-t]')
            sl = f'[data-p="{u.bilJaw(k, 1)[0]}"]'
        u.sedia(); u.pantas(sl, 4); u.mk(); g.wait_for_timeout(200); s(f'{k}: ketikan pantas, markah sekali sahaja', u.e('MD.SP.data().betul') == b0 + 1, u.e('MD.SP.data().betul') - b0)
        u.sedia(); u.pantas('[data-lagi]', 3); g.wait_for_timeout(250); kls = [e.get_attribute('class') for e in g.locator('.kemaj i').all()]; s(f'{k}: ketik Seterusnya pantas tidak menjawab atau melangkau soalan', kls[1] == 'k' and kls[2] == '', kls)
    s('tiada ralat (gerakan dikurangkan)', not u.er, u.er[:3]); u.c.close()
    # animasi penuh: Kembali di tengah, Seterusnya di tengah
    u = Uji(b, False); g = u.g
    for k, t in (('A', 1), ('A', 3), ('B', 1), ('C', 1), ('D', 1), ('E', 1), ('E', 3)):
        for ms in (100, 900, 1500):
            u.buka(k, t); b0 = u.e('MD.SP.data().betul+"/"+MD.SP.data().turut')
            if k == 'B': u.isiB(u.e('U.B()')['out'][0]['sel']); u.tik('[data-f]')
            elif k == 'D': g.locator('[data-p]').first.tap(); u.tik('[data-j="1"]')
            else: u.opsyen(0)
            g.wait_for_timeout(ms); u.tik('[data-balik]'); g.wait_for_selector('.misi')
        g.wait_for_timeout(1500); s(f'{k}{t}: Kembali di tengah animasi', g.locator('.misi').count() == 1 and g.locator('.mk,.percik,.hantu').count() == 0 and u.e('MD.P.J===null') and u.e('MD.D.pentas.children.length') == 0 and not u.er, u.er[:3])
    u.buka('B', 1); u.isiB(u.e('U.salahB()'))
    for i in range(3): u.tik('[data-f]'); g.wait_for_selector('[data-f]:not([disabled])', timeout=60000) if i < 2 else None; u.sedia()
    g.wait_for_selector('[data-lagi]', timeout=60000); u.lagi(); s('B: maju ke soalan 2 semasa tayangan', g.locator('.kemaj i').nth(1).get_attribute('class') == 'k'); g.wait_for_timeout(3500); s('B: Seterusnya sebelum tayangan jawapan tamat tidak mengganggu soalan baharu', u.e('MD.P.J.t') == 1 and u.e('MD.P.J.K.length') == len(u.e('U.isi()')), (u.e('MD.P.J.t'), u.e('MD.P.J.K.length'), len(u.e('U.isi()'))))
    m0 = u.e('MD.D.R.info.memory.geometries') if u.e('!!(MD.D.R&&MD.D.R.info)') else None
    if m0 is not None:
        for i in range(12): u.buka('AE'[i % 2], 1); u.opsyen(0); g.wait_for_timeout(200)
        u.e("MD.papar('misi')"); g.wait_for_timeout(500); m1 = u.e('MD.D.R.info.memory.geometries'); s('tiada kebocoran geometri', m1 <= m0 + 2, (m0, m1))
    s('tiada ralat (animasi penuh)', not u.er, u.er[:3]); b.close()
print('GAGAL %d: %s' % (len(gagal), gagal) if gagal else 'SEMUA LULUS'); sys.exit(bool(gagal))
