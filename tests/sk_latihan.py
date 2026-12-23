"""Ujian tab Latihan SK: python3 tests/sk_latihan.py t3-nombor [t3-operasi ...]
Semak setiap templat 200 kali (data), papar setiap templat di pelayar, jawab melalui skrin, semak muat dalam slaid, dan main satu set penuh.
GAMBAR=<folder> menyimpan gambar (a = soalan, b = jawapan). CEPAT=1 saiz komputer sahaja. TEKS=<fail> menulis contoh setiap soalan untuk disemak."""
import http.server, threading, functools, os, sys
from playwright.sync_api import sync_playwright
AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=AKAR))
threading.Thread(target=srv.serve_forever, daemon=True).start()
MUAT = "(()=>{const k=document.querySelector('.app').getBoundingClientRect(),z=k.height/document.querySelector('.app').offsetHeight,H=document.body.classList.contains('hp'),p=document.querySelector('#pentas').getBoundingClientRect();return [...document.querySelectorAll('.lt,.lt-g>*,.lt-q,.lt-j>*,.lt-j button,.lt-lk>*,footer>*')].filter(e=>{const b=e.getBoundingClientRect(),g=e.closest('.lt-g'),q=g&&g!==e?g.getBoundingClientRect():null;return b.width&&!(b.left>=k.left-1&&b.right<=k.right+1&&(b.bottom<=k.bottom+1||H&&!e.closest('footer'))&&(e.closest('footer')||H||(b.top>=p.top-6*z&&b.bottom<=p.bottom+14*z))&&(!q||(b.left>=q.left-1&&b.right<=q.right+1&&b.bottom<=q.bottom+1)))}).map(e=>e.className||e.tagName).join()})()"
def jawab(g):
    x = g.evaluate('latihanJawab()'); j = x['j']
    if j == 'pilih' or j == 'banyak':
        for b in g.locator('.lt-j button[data-ok="1"]').all() if j == 'banyak' else [g.locator('.lt-j button[data-ok="1"]').first]: b.click()
    elif j == 'isi':
        for i, a in enumerate(x['a']):
            g.locator(f'.lt-kt[data-i="{i}"]').first.click()
            for c in a: g.click(f'.lt-kk [data-k="{c}"]')
        g.click('.lt-kk .sm')
    elif j == 'padan':
        for i in range(x['n']): g.click(f'.lt-ps .a[data-n="{i}"]'); g.click(f'.lt-ps .b[data-n="{i}"]')
    else:
        for i in range(x['n']): g.click(f'.lt-j button[data-n="{i}"]')
def uji(folder, b):
    G = os.environ.get('GAMBAR'); n = 0
    def ok(x, m):
        nonlocal n
        assert x, f'{folder} {m}'
        n += 1
    for nama, w, h in (('telefon', 375, 667), ('sempit', 320, 640)) if os.environ.get('HP') else (('komputer', 1280, 720),) if os.environ.get('CEPAT') else (('komputer', 1280, 720), ('melintang', 844, 390), ('telefon', 375, 812)):
        c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', reduced_motion='reduce'); g = c.new_page(); ralat = []
        g.on('pageerror', lambda e: ralat.append(str(e))); g.goto(f'http://127.0.0.1:{srv.server_port}/sk/{folder}/#latihan'); E = g.evaluate
        ok(not ralat, ralat); D = E('latihanSemak(200)'); ok(not D['er'], '\n' + '\n'.join(D['er']))
        if os.environ.get('TEKS') and nama == 'komputer': open(os.environ['TEKS'], 'w').write('\n'.join(D['ct']))
        S = E('SUB.length'); ok(g.locator('.mk-kad').count() == S and '10 soalan' in g.locator('.mk-kad').first.inner_text(), 'kad latihan')
        lemah = []
        for i, B in enumerate(E('latihanBil()')):
            for a in 'msk':
                for k in range(B[a]):
                    m = f'{nama} {i+1}{a}{k+1}'; E(f"latihanPapar({i},'{a}',{k})"); r = E(MUAT); ok(not r, f'{m} terkeluar: {r}'); z = float(E("document.querySelector('.lt').dataset.z"))
                    if G: g.screenshot(path=f'{G}/{nama}-{i+1}{"msk".index(a)+1}{k+1}{a}-a.png')
                    jawab(g); ok(E("document.querySelector('#trs').classList.contains('lagi')&&document.querySelector('#blk').disabled"), m + ' tidak selesai'); r = E(MUAT); ok(not r, f'{m} selesai, terkeluar: {r}'); z = min(z, float(E("document.querySelector('.lt').dataset.z")))
                    if z < .8: lemah.append(f'{m} mengecil {z}')
                    if G: g.screenshot(path=f'{G}/{nama}-{i+1}{"msk".index(a)+1}{k+1}{a}-b.png')
        ok(not lemah, 'isi terlalu padat: ' + '; '.join(lemah))
        E("menu('latihan')"); g.locator('.mk-kad').first.click()
        for q in range(10):
            ok(f'Soalan {q+1}/10' in g.inner_text('#sp'), f'soalan {q+1}')
            if q == 0: g.click('#blk'); ok(g.locator('#blk').is_disabled(), 'butang Jawapan')
            else: jawab(g)
            g.click('#trs')
        ok(g.locator('.lt-kp span').count() == 10 and g.locator('.lt-kp .ya').count() == 9, 'rumusan set'); 
        if G: g.screenshot(path=f'{G}/{nama}-99z.png')
        g.click('#lt-lagi'); ok('Soalan 1/10' in g.inner_text('#sp'), 'set baharu'); g.click('#rumah'); ok(g.locator('.mk-tab [aria-current]').inner_text() == 'LATIHAN', 'kembali ke tab Latihan')
        g.locator('.mk-tab button').first.click(); g.locator('.mk-kad').first.click(); ok(g.url.endswith('#s1-1') and g.inner_text('#blk') == 'Balik', 'nota masih berfungsi'); ok(not ralat, ralat); c.close()
    print(f'{folder} latihan: {n} lulus, 0 gagal')
if __name__ == '__main__':
    with sync_playwright() as p:
        b = p.chromium.launch(); gagal = 0
        for x in sys.argv[1:]:
            try: uji(x.strip('/').split('/')[-1], b)
            except AssertionError as e: gagal = 1; print('GAGAL', e)
        b.close(); sys.exit(gagal)
