"""Rangka ujian nota SK: buka setiap subtopik, dedah setiap langkah, siapkan setiap aktiviti, semak isi tidak terkeluar.
Setiap bab: tests/sk-<folder>.py memberi jawab(g, s, ok) yang menyiapkan slaid s, atau pulangkan False jika slaid itu penerangan (belajar/ingat).
GAMBAR=<folder> menyimpan gambar setiap slaid (a = awal, b = siap). CEPAT=1 menguji saiz komputer sahaja."""
import http.server, threading, functools, os
from playwright.sync_api import sync_playwright
AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=AKAR))
threading.Thread(target=srv.serve_forever, daemon=True).start()
def uji(folder, jawab, awal=None):
    G = os.environ.get('GAMBAR'); n = 0
    skrin = (('komputer', 1280, 720),) if os.environ.get('CEPAT') else (('komputer', 1280, 720), ('melintang', 844, 390), ('telefon', 375, 812))
    def ok(x, m):
        nonlocal n
        assert x, m
        n += 1
    with sync_playwright() as p:
        b = p.chromium.launch()
        for nama, w, h in skrin:
            c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', reduced_motion='reduce'); g = c.new_page(); ralat = []
            g.on('pageerror', lambda e: ralat.append(str(e)))
            g.goto(f'http://127.0.0.1:{srv.server_port}/sk/{folder}/'); E = g.evaluate
            if awal: awal(E, ok)
            SUB = E('SUB.map(s=>s.s)'); ok(sorted(sum(SUB, [])) == sorted(E('Object.keys(A)')), 'setiap slaid ada dalam satu subtopik')
            def semak(m):
                ok(E('document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight'), m + ': halaman tidak boleh skrol')
                ok(E("(()=>{const k=document.querySelector('.app').getBoundingClientRect(),z=k.height/720,p=document.querySelector('#pentas').getBoundingClientRect();return [...document.querySelectorAll('#pentas>*,#pentas>*>*,footer>*')].every(e=>{const b=e.getBoundingClientRect();return !b.width||(b.left>=k.left-1&&b.right<=k.right+1&&b.bottom<=k.bottom+1&&(e.closest('footer')||(b.top>=p.top-6*z&&b.bottom<=p.bottom+14*z)))})})()"), m + ': isi terkeluar dari slaid')
            if G: g.screenshot(path=f'{G}/{nama}-00.png')
            semak('menu')
            ok(g.locator('.bhg button').all_inner_texts() == ['Nota', 'Latihan', 'Game'], 'tiga bahagian SK')
            for i, x in ((1, 'Latihan'), (2, 'Game')): g.locator('.bhg button').nth(i).click(); ok(f'{x} akan datang' in g.inner_text('#pentas') and not g.locator('.sb').count(), x); semak(x)
            g.locator('.bhg button').first.click(); ok(g.locator('.sb').count() == len(SUB), 'kembali ke Nota')
            for a, S in enumerate(SUB):
                g.locator('.sb').nth(a).click()
                for i, s in enumerate(S):
                    m = f'{nama} {a+1}-{i+1} {s}'; ok(g.url.endswith(f'#s{a+1}-{i+1}'), m); semak(m)
                    if G: g.screenshot(path=f'{G}/{nama}-{a+1}{i+1}a.png')
                    if jawab(g, s, ok): pass
                    else:
                        for _ in range(12):
                            if E("document.querySelector('#trs').classList.contains('lagi')"): break
                            g.click('#trs')
                    ok(g.url.endswith(f'#s{a+1}-{i+1}') and E("document.querySelector('#trs').classList.contains('lagi')"), m + ': tidak selesai'); semak(m + ' siap')
                    if G: g.screenshot(path=f'{G}/{nama}-{a+1}{i+1}b.png')
                    g.click('#trs')
                ok(g.locator('.sb').count() == len(SUB), f'{nama} subtopik {a+1}: tamat kembali ke senarai')
            E('pergi(1,1)'); g.click('#ulang'); ok(g.url.endswith('#s2-2'), 'ulang'); g.click('#blk'); ok(g.url.endswith('#s2-1'), 'balik'); g.click('#rumah'); ok(g.url.endswith('#menu'), 'senarai')
            ok(not ralat, ralat); c.close()
        b.close()
    print(f'{folder}: {n} lulus, 0 gagal')
