"""Ujian halaman utama: butang Sekolah Rendah | Sekolah Menengah. Jalankan: python3 tests/halaman-utama.py"""
import http.server, threading, functools, os
from playwright.sync_api import sync_playwright
AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=AKAR))
threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{srv.server_port}/'
KAD = {1: 7, 2: 8, 3: 9, 4: 8, 5: 8, 6: 8}
n = 0
def ok(x, m):
    global n
    assert x, m
    n += 1
with sync_playwright() as p:
    b = p.chromium.launch()
    for nama, w, h in (('telefon', 375, 812), ('sempit', 320, 640), ('komputer', 1280, 800)):
        c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block')
        c.route(lambda u: '127.0.0.1' not in u, lambda r: r.abort())
        g = c.new_page(); ralat = []
        g.on('pageerror', lambda e: ralat.append(str(e)))
        g.add_init_script("if(!localStorage.getItem('terokamath-peranan')){localStorage.setItem('terokamath-peranan','guru');localStorage.setItem('mathmotion-mode','cerah')}")
        g.goto(U)
        ok(g.locator('.tabs button').count() == 5, 'lalai mesti Sekolah Menengah')
        ok(g.locator('a.card').count() == 13, 'bab T2 mesti kekal')
        g.click('.lvl [data-l=sk]')
        for t, k in KAD.items():
            g.click(f'.tabs [data-t="{t}"]')
            ok(g.locator('.card').count() == k, f'Tahun {t}')
            ok(all(os.path.exists(AKAR + x.get_attribute('src')) for x in g.locator('.card .lgimg').all()) and g.locator('.card .lgimg').count() == k, f'ikon Tahun {t}')
        g.click('.tabs [data-t="4"]'); g.reload()
        ok(g.locator('.tabs [aria-selected=true]').get_attribute('data-t') == '4', 'pilihan SK mesti diingat')
        for y, bil in (('1', 7), ('2', 8), ('3', 9), ('4', 8), ('5', 8)):
            g.click(f'.tabs [data-t="{y}"]'); h = [a.get_attribute('href') for a in g.locator('a.card').all()]
            ok(len(h) == bil and all(f'/t{y}-' in x and os.path.exists(AKAR + x + 'bab.js') for x in h), f'pautan {bil} bab Tahun {y}')
        g.click('.tabs [data-t="6"]')
        g.locator('.card').first.click()
        ok('Bab 1 akan datang' in g.inner_text('#toast'), 'mesej akan datang')
        ok(g.evaluate('document.documentElement.scrollWidth<=innerWidth'), 'skrin tidak boleh terkeluar ke tepi')
        if os.environ.get('GAMBAR'): g.wait_for_timeout(2200); g.screenshot(path=f"{os.environ['GAMBAR']}/{nama}.png")
        g.click('.lvl [data-l=smk]')
        ok(g.locator('.tabs [aria-selected=true]').get_attribute('data-t') == '2', 'pilihan tingkatan tidak terusik')
        g.click('.lvl [data-l=sk]'); g.click('#langBtn'); g.wait_for_load_state()
        g.wait_for_timeout(400); t = g.inner_text('#app')
        ok('Primary School' in t and 'YEAR' in t and 'CHAPTER 1' in t and 'Whole Numbers & Basic Operations' in t, 'English: ' + t[:300])
        ok(not ralat, ralat)
    b.close()
print(f'Ujian: {n} lulus, 0 gagal')
