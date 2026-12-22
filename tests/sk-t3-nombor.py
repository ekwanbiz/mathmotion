"""Ujian nota SK Tahun 3 Tajuk 1: jawab setiap slaid sampai dapat bintang. Jalankan: python3 tests/sk-t3-nombor.py"""
import http.server, threading, functools, os
from playwright.sync_api import sync_playwright
AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=AKAR))
threading.Thread(target=srv.serve_forever, daemon=True).start()
G = os.environ.get('GAMBAR'); n = 0
def ok(x, m):
    global n
    assert x, m
    n += 1
def jawab(g, i):
    k = lambda q: g.locator('#pentas ' + q)
    isi = lambda *v: [g.locator(f'#pentas button.kad[data-v="{x}"]').last.click() for x in v]
    if i == 1: [k('.sebut').nth(j).click() for j in range(4)]
    if i == 2:
        k('.b').first.click(); k('.a[data-n="8000"]').click(); k('.b[data-n="7031"]').click()
        for v in (8000, 6502, 9104, 7031): k(f'.a[data-n="{v}"]').click(); k(f'.b[data-n="{v}"]').click()
    if i == 3: [k('#tb').click() for _ in range(9)]; g.wait_for_timeout(900)
    if i == 4:
        for t in ((2, 0, 5, 0), (1, 1, 0, 8), (4, 0, 0, 0)):
            for c, x in enumerate(t):
                for _ in range(x): k(f'.pm [data-i="{c}"][data-a="1"]').click()
            g.wait_for_timeout(1900)
    if i == 5: [k('.dg').nth(j).click() for j in range(4)]
    if i == 6: isi('3 sa', '3 puluh', '6 000', '30')
    if i == 7: k('.sebut').nth(0).click(); k('.sebut').nth(1).click()
    if i == 8: k('td button[data-i="3"]').first.click(); k('td button[data-i="0"]').first.click(); k('td button[data-i="1"]').first.click(); k('.q').nth(1).click()
    if i == 9:
        for v in (2800, 2900, 3000, 3100): k(f'.kad[data-n="{v}"]').click()
        g.wait_for_timeout(2000)
        for v in (3100, 3000, 2900, 2800): k(f'.kad[data-n="{v}"]').click()
    if i == 10:
        for j, a in enumerate(('5 825', '5 861', '5 820', '5 850', '6 130', '3 930')):
            k('.pl').nth(j).click(); [k('#lp').click() for _ in range(4)]; ok(a in g.inner_text('#pentas'), f'lompat {a}')
    if i == 11: k('.kad').nth(0).click(); k('.kad').nth(1).click()
    if i == 12:
        for j, a in ((2, '1 362 → 1 360'), (5, '1 365 → 1 370'), (8, '1 368 → 1 370')):
            k(f'.no[data-i="{j}"]').click(); ok(a == g.inner_text('.hasil'), a); g.wait_for_timeout(1100)
    if i == 13:
        for v in (1400, 6000, 4000): k(f'.kad[data-v="{v}"]').click(); g.wait_for_timeout(2300)
    if i == 14: isi(1210, 1220)
    if i == 15: isi(3064, 3052)
    if i == 16: isi(1308, 1310, 1312)
with sync_playwright() as p:
    b = p.chromium.launch()
    for nama, w, h in (('komputer', 1280, 720), ('telefon', 375, 812)):
        c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', reduced_motion='reduce'); g = c.new_page(); ralat = []
        g.on('pageerror', lambda e: ralat.append(str(e)))
        g.goto(f'http://127.0.0.1:{srv.server_port}/sk/t3-nombor/')
        E = lambda x: g.evaluate(x)
        for x, a in ((3589, 'tiga ribu lima ratus lapan puluh sembilan'), (1013, 'seribu tiga belas'), (9027, 'sembilan ribu dua puluh tujuh'), (8016, 'lapan ribu enam belas'), (1108, 'seribu seratus lapan'), (1011, 'seribu sebelas'), (10000, 'sepuluh ribu')):
            ok(E(f'kataTeks({x})') == a, a)
        for i in range(1, 17):
            if G: g.wait_for_timeout(500); g.screenshot(path=f'{G}/{nama}-{i:02}.png')
            jawab(g, i); ok(g.inner_text('#bil') == str(i), f'{nama} slaid {i}: bintang')
            ok(E('document.documentElement.scrollWidth<=innerWidth'), f'{nama} slaid {i}: terkeluar ke tepi')
            if nama == 'komputer': ok(E('document.documentElement.scrollHeight<=innerHeight+1'), f'slaid {i}: perlu skrol ' + str(E('document.documentElement.scrollHeight')))
            if G: g.wait_for_timeout(450); g.screenshot(path=f'{G}/{nama}-{i:02}s.png')
            g.click('#trs')
        ok('16 / 16' in g.inner_text('#pentas'), 'tamat'); ok(not ralat, ralat)
        if G: g.wait_for_timeout(2500); g.screenshot(path=f'{G}/{nama}-17.png')
    b.close()
print(f'Ujian: {n} lulus, 0 gagal')
