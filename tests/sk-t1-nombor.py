from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')"); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' ')
    salah = lambda m: ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    ada = lambda *a: [ok(x in teks(), f'{s}: {x} tiada') for x in a]
    bil = lambda q, n: ok(k(q).count() == n, f'{s}: {q} sepatutnya {n}, dapat {k(q).count()}')
    pil = lambda *v: [k(f'button.kad[data-v="{x}"]').first.click() for x in v]
    def soal(x0, *v):
        pil(x0); salah(x0)
        for i, x in enumerate(v): pil(x); g.wait_for_timeout(1400 if i < len(v) - 1 else 0)
    def siri(x0, *R, t=1900):
        pil(x0); salah(x0)
        for i, r in enumerate(R): pil(*r); g.wait_for_timeout(t if i < len(R) - 1 else 0)
    def susun(N):
        u = sorted(N); k(f'.kad[data-n="{u[-1]}"]').click(); salah('menaik'); [k(f'.kad[data-n="{n}"]').click() for n in u]; ada(', '.join(map(str, u))); g.wait_for_timeout(2300)
        k(f'.kad[data-n="{u[0]}"]').click(); salah('menurun'); [k(f'.kad[data-n="{n}"]').click() for n in u[::-1]]; ada(', '.join(map(str, u[::-1])))
    def bina(*N):
        for i, n in enumerate(N):
            [k(f'.pm [data-i="0"][data-a="1"]').click() for _ in range(n // 10)]; [k(f'.pm [data-i="1"][data-a="1"]').click() for _ in range(n % 10)]
            bil('svg[aria-label="1 puluh"]', n // 10); bil('svg[aria-label="1 sa"]', n % 10); g.wait_for_timeout(1800 if i < len(N) - 1 else 0)
    def suku(x0, *R):
        k(f'.suk[data-v="{x0}"]').click(); salah(x0)
        for i, r in enumerate(R): [k(f'.suk[data-v="{x}"]:not([disabled])').first.click() for x in r]; g.wait_for_timeout(1800 if i < len(R) - 1 else 0)
    if s == 'cari':
        for i, (h, n) in enumerate((('obor', 8), ('sotong', 5), ('kuda', 6), ('siput', 7), ('tapak', 9))): bil(f'use[href="#h-{h}"]', n); k('.kum').nth(i).click(); ok(g.inner_text('#cakap') == f'Ada {n} ekor.' or i == 4, f'{h} {n}')
    elif s in ('kenal', 'belasan'):
        N = range(1, 10) if s == 'kenal' else range(11, 21)
        for n in N:
            k(f'.jln [data-n="{n}"]').click(); bil(f'svg[aria-label^="Bingkai"] circle[r="16"]', n); bil('svg[aria-label="1 sa"]', n % 10); bil('svg[aria-label="1 puluh"]', n // 10); ada(g.evaluate(f'kataTeks({n})'))
            if s == 'kenal': bil('use[href^="#h-"]', n)
    elif s in ('tulisA', 'tulisB', 'tulis0', 'tulis11'):
        for n in {'tulisA': (1, 2, 3, 4, 5), 'tulisB': (6, 7, 8, 9), 'tulis0': (0, 10), 'tulis11': (12, 14, 16, 18, 20)}[s]: k(f'.jln [data-n="{n}"]').click()
        b = k('.pandu').bounding_box(); x, y = b['x'], b['y']; w, h = b['width'], b['height']; g.mouse.move(x + w * .3, y + h * .2); g.mouse.down(); g.mouse.move(x + w * .6, y + h * .8); g.mouse.up()
        ok(len(k('.jejak').get_attribute('points').split()) > 1, 'jejak jari'); k('#pd').click(); ok(k('.jejak').get_attribute('points') == '', 'padam'); k('#tj').click(); bil('.pandu', 1)
    elif s == 'bingkai':
        k('.ptk').nth(5).click(); salah('petak ke-6')
        for n in (4, 7, 9): [k('.ptk').nth(i).click() for i in range(n)]; bil('.ptk circle', n); g.wait_for_timeout(1600 if n < 9 else 0)
    elif s == 'cuba1': soal('5', '6', '9', 'lapan', 'lima')
    elif s == 'suku': suku('ti', ('sa', 'tu'), ('ti', 'ga'), ('du', 'a'), ('em', 'pat'), ('tu', 'juh'))
    elif s == 'suku20': suku('ti', ('du', 'a', 'be', 'las'), ('li', 'ma', 'be', 'las'), ('du', 'a', 'pu', 'luh'), ('sem', 'bi', 'lan', 'be', 'las'))
    elif s == 'sifar': k('.kt2').click(); k('.kt1').click(); ada('0 sifar'); bil('.kt0 .bola1', 0)
    elif s == 'sepuluh': bil('use[href="#h-udang"]', 10); [k('.ud').nth(i).click() for i in range(10)]; ada('10 sa', '1 puluh', 'sepuluh'); bil('svg[aria-label="1 sa"]', 10); bil('svg[aria-label="1 puluh"]', 1)
    elif s == 'mana': bil('[data-v="5"] use', 5); pil(5); salah('5'); pil(0); g.wait_for_timeout(1400); bil('[data-v="10"] use', 10); bil('[data-v="8"] use', 8); pil(8); salah('8'); pil(10); g.wait_for_timeout(1400); pil(0)
    elif s == 'bina20': bina(14, 17, 20)
    elif s == 'bina100': bina(36, 79, 50)
    elif s == 'cuba3': soal('12', '20', '10 dan 6', '15', '1 puluh 9 sa')
    elif s == 'ikat': bil('svg', 10); [k('#tb').click() for _ in range(5)]; bil('svg', 5); ada('50')
    elif s == 'ratus': [k('#tb').click() for _ in range(9)]; bil('svg[aria-label="1 puluh"]', 10); k('#tb').click(); ada('10 puluh sama dengan 1 ratus')
    elif s == 'bilang':
        k('.lr').nth(3).click(); salah('langkau')
        for n, m in ((23, 5), (82, 10)): bil('.lr', m); [k('.lr').nth(i).click() for i in range(m)]; ada(f'{n // 10} puluh {n % 10} sa', f'{n // 10 * 10} dan {n % 10}'); g.wait_for_timeout(2300 if n == 23 else 0)
    elif s == 'undur':
        for i in (0, 1): k('.pl').nth(i).click(); [k('#lp').click() for _ in range(10)]; bil('#lg path', 10); ok(lagi() == bool(i), 'dua garis')
    elif s == 'cuba4': bil('ellipse', 60); pil('6'); salah('6'); pil('60'); g.wait_for_timeout(1400); bil('svg circle', 70); soal('7', '70', '9 puluh 9 sa', '100', '68')
    elif s == 'garis54': siri(55, (57, 55))
    elif s == 'sama':
        for a, n, b, m, t in (('kucing', 3, 'ikan', 3, '3 sama banyak dengan 3'), ('arnab', 6, 'lobak', 4, '6 lebih daripada 4')): bil(f'use[href="#h-{a}"]', n); bil(f'use[href="#h-{b}"]', m); [k('.pd').nth(i).click() for i in range(n)]; ada(t); g.wait_for_timeout(2400 if n == 3 else 0)
    elif s == 'puluhLain': k('.bd').nth(0).click(); salah('32'); k('.bd').nth(1).click(); ada('52 lebih daripada 32', '32 kurang daripada 52')
    elif s == 'lebihKurang': K, L = 'kurang daripada', 'lebih daripada'; soal(L, K, L, K, K)
    elif s in ('tiga', 'cuba5'):
        a, b, c = (25, 68, 94) if s == 'tiga' else (37, 39, 52); pil(a, b, c); pil(b); salah('bukan paling besar'); pil(c); pil(b); salah('bukan paling kecil'); pil(a)
        if s == 'tiga': ada('94 paling besar. 25 paling kecil.')
        else: g.wait_for_timeout(1600); soal('kurang daripada', 'lebih daripada', 'kurang daripada')
    elif s == 'menara': susun((6, 5, 4, 7))
    elif s == 'susun5': susun((73, 71, 78, 77, 74))
    elif s == 'cubaA': susun((19, 17, 20, 18, 21))
    elif s == 'cubaB': susun((35, 25, 15, 45, 5))
    elif s == 'petak': t = lambda *v: [k(f'.g100 [data-v="{x}"]').click() for x in v]; bil('.g100 button', 100); t(71); salah('71'); t(61, 62, 63, 64, 65); g.wait_for_timeout(1600); t(50, 40, 30, 20, 10)
    elif s == 'garisL': siri(65, (50, 70, 90), (61, 60, 57)); ada('62, 61, 60, 59, 58, 57')
    elif s == 'siriL': siri(39, (36, 38), (70, 50), (28, 27), (60, 70, 80))
    elif s == 'baris': bil('.org', 10); k('.org').nth(3).click(); salah('langkau'); [k('.org').nth(i).click() for i in range(10)]; ada('pertama', 'kelima', 'kesembilan', 'kesepuluh')
    elif s == 'siapa': k('.org').nth(4).click(); salah('kelima'); [k('.org').nth(i).click() for i in (0, 3, 6, 8, 9)]
    elif s == 'urutan': pil('kelima'); salah('kelima'); pil('ketiga', 'kelima', 'kelapan', 'kesepuluh')
    elif s == 'lumba': soal('kedua', 'ketiga', 'Lim', 'keempat', 'Hadi', 'kelima', 'Devi')
    elif s == 'ikat5': [(k('.pt5').nth(i).click(), ada(f'{i} dan {5 - i} ialah 5')) for i in (2, 1, 0)]
    elif s == 'pasang7': pil(3, 5); salah('3 dan 5'); pil(4, 0, 7, 1, 6, 2, 5); ada('Semua ialah 7')
    elif s == 'pasang10': pil(3, 5); salah('3 dan 5'); pil(7, 1, 9, 2, 8, 4, 6); [k('button.kad[data-v="5"]').nth(i).click() for i in (0, 1)]; ada('5 dan 5', 'Semua ialah 10')
    elif s == 'congak': [k('.sebut').nth(j).click() for j in range(6)]; ada('ialah 6', 'ialah 7', 'ialah 9', 'ialah 4', 'ialah 11', 'ialah 18')
    elif s == 'cuba8': soal('4', '5', '5', '8', '7', '7')
    else: return False
    return True
def awal(E, ok):
    for x, a in ((0, 'sifar'), (10, 'sepuluh'), (11, 'sebelas'), (19, 'sembilan belas'), (20, 'dua puluh'), (100, 'seratus')): ok(E(f'kataTeks({x})') == a, a)
    for n in range(21): ok(E(f"kata1({n}).map(k=>k.join('')).join(' ')===kataTeks({n})"), f'suku kata {n}')
    ok(E("Object.entries(BRS).every(([n,r])=>r.reduce((a,b)=>a+b)==n)") and E("Object.entries(PIP).every(([n,p])=>p.length==n)"), 'bilangan haiwan dan titik domino')
uji('t1-nombor', jawab, awal)
