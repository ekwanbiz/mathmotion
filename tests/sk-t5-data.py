from sk_rangka import uji
import math, re, statistics as S
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' '); T = g.wait_for_timeout
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    salah = lambda m='': ok('alamak' in g.get_attribute('#tapir', 'class') and not selesai(), f'{s}: {m} mesti ditolak')
    ada = lambda a: ok(''.join(a.split()) in ''.join(teks().split()), f'{s}: {a} tiada')
    v = lambda x: k(f'.kad[data-v="{x}"]').click()
    def soal(*J):
        k(f'.kad:not([data-v="{J[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in J: v(x); T(1500)
    if s == 'pBaca':
        for i in range(4): k(f'.pai path[data-i="{i}"]').focus(); g.keyboard.press('Enter')
        ada('Kereta: 12%')
    elif s == 'pCuba': soal('5%', '40 orang', '20 orang', '25%', 'ya')
    elif s == 'mBina': [v(13) for _ in range(3)]; salah('mod 13'); T(1800); [v(12) for _ in range(3)]; ada('Mod 12. Julat: 15 − 10 = 5')
    elif s == 'mKuiz': soal('8', '4', '75 minit', '30 minit', '1 mata')
    elif s == 'dSusun':
        k('.dk').nth(0).click(); salah('26 dahulu'); D = [26, 23, 25, 25, 26, 28, 26, 29, 26]
        for i in sorted(range(9), key=lambda i: D[i]): k(f'.dk[data-i="{i}"]').click()
        [k('#pk').click() for _ in range(4)]; ok(k('.dt .m').all_inner_texts() == ['26'], 'tengah'); ada('Median ialah 26 minit')
    elif s in ('dGenap', 'dBeza'): [k('#pk').click() for _ in range(4)]; ok(k('.dt .m').all_inner_texts() == {'dGenap': ['5', '5'], 'dBeza': ['12', '14']}[s], 'dua tengah')
    elif s == 'dCuba': soal('750 mℓ', '1.5', 'RM4', 'RM17.50')
    elif s == 'nSaku':
        for i in range(4): k(f'.tgi g[data-i="{i}"]').focus(); g.keyboard.press('Enter')
        ada('= 5.5, iaitu RM5.50')
    elif s == 'nCuba': soal('20', '2', '4 orang', '3', 'julat 3, mod 4')
    elif s == 'sDadu':
        [k('#lp').click() for _ in range(10)]; v(6); salah('julat')
        for i, x in enumerate(('5', '3', '3', '3.2')): v(x); T(1300 if i < 3 else 0)
    elif s == 'sCuba': soal('RM1.05', 'ya', '63.4', '5.6 jam', '3 : 10')
    else: return False
    return True
def awal(E, ok):
    # sudut setiap sektor diukur semula daripada laluan SVG dan dibanding dengan nilai data
    for nm in ('CB', 'ML', 'JB', 'SU', 'WN', 'KS', 'GG', 'PJ', 'JM'):
        D = E(nm); J = sum(d[1] for d in D); P = re.findall(r'data-v="([\d.]+)" d="M190 190L([\d.]+) ([\d.]+)A150 150 0 (\d) 1 ([\d.]+) ([\d.]+)z"', E(f'pai({nm})')); ok(len(P) == len(D), nm + ' bilangan sektor')
        for v, x1, y1, bs, x2, y2 in P:
            a = lambda x, y: math.degrees(math.atan2(float(x) - 190, 190 - float(y))) % 360; b = (a(x2, y2) - a(x1, y1)) % 360; ok(abs(b - float(v) / J * 360) < .05 and int(bs) == (b > 180), f'{nm} sektor {v}: {b}')
        ok(nm in ('JB', 'WN', 'PJ') or J == 100, nm + ' 100%')
    for nm, K in E('DS').items():
        L = [v for v, n in K for _ in range(n)]; r = E(f'stat(DS.{nm})'); ok(abs(r['min'] - S.mean(L)) < 6e-4 and abs(r['median'] - S.median(L)) < 1e-9 and r['mod'] == S.multimode(L) and abs(r['julat'] - (max(L) - min(L))) < 1e-9, nm)
    B = {'larian': (26, 26), 'saku': (5, 5.5), 'kitar': (13, 12.8), 'kuiz': (92.5, 91), 'botol': (750, 650), 'derma2': (4, 4.6), 'simpan': (17.5, 18), 'panah': (1.5, 2), 'gasing': (3, 3), 'alam': (62, 63.4), 'jam': (6, 5.6), 'dadu': (3, 3.2), 'tabung': (1, 1.05), 'tinggi': (1.25, 1.255)}
    for nm, (md, mn) in B.items(): r = E(f'stat(DS.{nm})'); ok((r['median'], r['min']) == (md, mn), f'{nm} {r}')
uji('t5-data', jawab, awal)
