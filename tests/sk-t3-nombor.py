"""Ujian nota SK Tahun 3 Bab 1 (guru mengajar): buka setiap subtopik, dedah setiap langkah, siapkan setiap aktiviti.
Jalankan: python3 tests/sk-t3-nombor.py   (GAMBAR=<folder> untuk simpan gambar setiap slaid)"""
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
def jawab(g, s):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    isi = lambda *v: [k(f'button.kad[data-v="{x}"]').last.click() for x in v]
    def soal(*v):
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def susun(N):
        for v in N: k(f'.kad[data-n="{v}"]').click()
        g.wait_for_timeout(2000)
        for v in N[::-1]: k(f'.kad[data-n="{v}"]').click()
    if s in ('kenal', 'perkataan'): [k('.sebut').nth(j).click() for j in range(4)]
    elif s == 'padan':
        k('.b').first.click(); k('.a[data-n="8000"]').click(); k('.b[data-n="7031"]').click()
        for v in (8000, 6502, 9104, 7031): k(f'.a[data-n="{v}"]').click(); k(f'.b[data-n="{v}"]').click()
    elif s == 'angka':
        for v in ('1005', '1500', '8203', '4060', '3004'): [k(f'[data-d="{c}"]').click() for c in v]; g.wait_for_timeout(1400)
    elif s == 'ribu': [k('#tb').click() for _ in range(9)]; g.wait_for_timeout(900)
    elif s == 'bina':
        for t in ((2, 0, 5, 0), (1, 1, 0, 8), (4, 0, 0, 0)):
            for c, x in enumerate(t): [k(f'.pm [data-i="{c}"][data-a="1"]').click() for _ in range(x)]
            g.wait_for_timeout(1900)
    elif s == 'abakus':
        t = lambda i, v: k(f'g[data-i="{i}"][data-v="{v}"]').click()
        t(0, 'a'); t(0, 2); t(1, 'a'); t(1, 3); t(2, 1); t(3, 2); ok('tujuh ribu lapan ratus dua belas' in teks(), 'abakus 7 812'); g.wait_for_timeout(2300)
        t(0, 3); t(1, 4); t(2, 2); t(3, 3); ok('lapan ribu sembilan ratus dua puluh tiga' in teks(), 'abakus 8 923'); g.wait_for_timeout(2300)
        t(0, 4); t(1, 'a'); t(1, 1); t(2, 'a')
    elif s == 'nilai': [k('.dg').nth(j).click() for j in range(4)]
    elif s == 'cerakin': isi('3 sa', '3 puluh', '6 000', '30')
    elif s == 'c2917': soal('ratus', '2 000', 'sa', '10')
    elif s == 'banding': k('.sebut').nth(0).click(); k('.sebut').nth(1).click()
    elif s == 'kecil': k('td button[data-i="3"]').first.click(); k('td button[data-i="0"]').first.click(); k('td button[data-i="1"]').first.click(); k('.q').nth(1).click()
    elif s == 'cBanding': soal('3 296', '5 670', '1 249')
    elif s == 'susun': susun([2800, 2900, 3000, 3100])
    elif s == 'cSusun': susun([9018, 9026, 9034, 9042])
    elif s == 'lompat':
        for j, a in enumerate(('5 825', '5 861', '5 820', '5 850', '6 130', '3 930')):
            k('.pl').nth(j).click(); [k('#lp').click() for _ in range(4)]; ok(a in teks(), f'lompat {a}')
    elif s == 'cBilang': isi(3720, 4720, 6109, 5809)
    elif s == 'anggar': k('.kad').nth(0).click(); k('.kad').nth(1).click()
    elif s == 'reben': soal('lebih kurang 50 cm')
    elif s == 'puluh':
        for j, a in ((2, '1 362 → 1 360'), (5, '1 365 → 1 370'), (8, '1 368 → 1 370')):
            k(f'.no[data-i="{j}"]').click(); ok(a == g.inner_text('.hasil'), a); g.wait_for_timeout(1100)
    elif s == 'ratusribu':
        for v in (1400, 6000, 4000): k(f'.kad[data-v="{v}"]').click(); g.wait_for_timeout(2300)
    elif s == 'cBundar': soal('7 300', '7 300', '7 000', '8 520', '8 500', '9 000')
    elif s == 'naik': isi(1210, 1220)
    elif s == 'turun': isi(3064, 3052)
    elif s == 'cPola': isi(8400, 8300, 1738, 1744)
    elif s == 'chalet': isi(1308, 1310, 1312)
    else: return False
    return True
with sync_playwright() as p:
    b = p.chromium.launch()
    for nama, w, h in (('komputer', 1280, 720), ('melintang', 844, 390), ('telefon', 375, 812)):
        c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', reduced_motion='reduce'); g = c.new_page(); ralat = []
        g.on('pageerror', lambda e: ralat.append(str(e)))
        g.goto(f'http://127.0.0.1:{srv.server_port}/sk/t3-nombor/'); E = g.evaluate
        for x, a in ((3589, 'tiga ribu lima ratus lapan puluh sembilan'), (1013, 'seribu tiga belas'), (3006, 'tiga ribu enam'), (8016, 'lapan ribu enam belas'), (1011, 'seribu sebelas'), (10000, 'sepuluh ribu')): ok(E(f'kataTeks({x})') == a, a)
        SUB = E('SUB.map(s=>s.s)'); ok(sorted(sum(SUB, [])) == sorted(E('Object.keys(A)')), 'setiap slaid ada dalam satu subtopik')
        def semak(m):
            ok(E('document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight'), m + ': halaman tidak boleh skrol')
            ok(E("(()=>{const k=document.querySelector('.app').getBoundingClientRect(),z=k.height/720,p=document.querySelector('#pentas').getBoundingClientRect();return [...document.querySelectorAll('#pentas>*,#pentas>*>*,footer>*')].every(e=>{const b=e.getBoundingClientRect();return !b.width||(b.left>=k.left-1&&b.right<=k.right+1&&b.bottom<=k.bottom+1&&(e.closest('footer')||(b.top>=p.top-6*z&&b.bottom<=p.bottom+14*z)))})})()"), m + ': isi terkeluar dari slaid')
        if G: g.screenshot(path=f'{G}/{nama}-00.png')
        semak('menu')
        for a, S in enumerate(SUB):
            g.locator('.sb').nth(a).click()
            for i, s in enumerate(S):
                m = f'{nama} {a+1}-{i+1} {s}'; ok(g.url.endswith(f'#s{a+1}-{i+1}'), m); semak(m)
                if G and s not in ('baca', 'sifar'): g.screenshot(path=f'{G}/{nama}-{a+1}{i+1}a.png')
                if jawab(g, s): pass
                else:
                    for _ in range(12):
                        if E("document.querySelector('#trs').classList.contains('lagi')"): break
                        g.click('#trs')
                ok(g.url.endswith(f'#s{a+1}-{i+1}') and E("document.querySelector('#trs').classList.contains('lagi')"), m + ': tidak selesai'); semak(m + ' siap')
                if G: g.screenshot(path=f'{G}/{nama}-{a+1}{i+1}b.png')
                g.click('#trs')
            ok(g.locator('.sb').count() == 8, f'{nama} subtopik {a+1}: tamat kembali ke senarai')
        g.locator('.sb').nth(1).click(); g.click('#trs'); g.click('#trs'); g.click('#ulang'); ok(g.url.endswith('#s2-2'), 'ulang'); g.click('#blk'); ok(g.url.endswith('#s2-1'), 'balik'); g.click('#rumah'); ok(g.url.endswith('#menu'), 'senarai')
        ok(not ralat, ralat); c.close()
    b.close()
print(f'Ujian: {n} lulus, 0 gagal')
