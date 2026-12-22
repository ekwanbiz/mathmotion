from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')"); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' ')
    salah = lambda m: ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    ada = lambda a: ok(a in teks(), f'{s}: {a} tiada')
    pil = lambda *v: [k(f'button.kad[data-v="{x}"]').click() for x in v]
    def soal(x0, *v):
        pil(x0); salah(x0)
        for x in v: pil(x); g.wait_for_timeout(1400)
    def siri(x0, *R):
        pil(x0); salah(x0)
        for i, r in enumerate(R): pil(*r); g.wait_for_timeout(1800 if i < len(R) - 1 else 0)
    def susun(*R):
        k(f'.kad[data-n="{R[0][1]}"]').click(); salah('susunan')
        for i, r in enumerate(R): [k(f'.kad[data-n="{n}"]').click() for n in r]; g.wait_for_timeout(2100 if i < len(R) - 1 else 0)
    def bina(*N):
        for i, n in enumerate(N):
            for c, x in enumerate(n): [k(f'.pm [data-i="{c}"][data-a="1"]').click() for _ in range(int(x))]
            g.wait_for_timeout(1800 if i < len(N) - 1 else 0)
    if s == 'kenal': [k('.sebut').nth(j).click() for j in range(4)]; ada('lapan ratus tujuh'); ada('dua ratus sepuluh')
    elif s == 'betulkah': soal('sepuluh satu', 'seratus satu', 'enam ratus tiga', 'enam ratus tiga puluh', '213')
    elif s in ('padan', 'padanBlok'):
        N = {'padan': (420, 419, 703, 713), 'padanBlok': (125, 214, 362, 345)}[s]; k(f'.a[data-n="{N[0]}"]').click(); k(f'.b[data-n="{N[1]}"]').click(); salah('padanan')
        for v in N: k(f'.a[data-n="{v}"]').click(); k(f'.b[data-n="{v}"]').click()
    elif s == 'angka':
        for v in ('105', '115', '150', '416', '608'): [k(f'[data-d="{c}"]').click() for c in v]; v == '105' and salah('105'); g.wait_for_timeout(1400)
    elif s == 'perkataan':
        pil('enam ratus'); salah('enam ratus')
        for v in (('empat ratus', 'enam puluh', 'tiga'), ('lima ratus', 'sepuluh'), ('tujuh ratus', 'sembilan')): pil(*v); g.wait_for_timeout(1800)
    elif s == 'kuih': [k('.kh').nth(j).click() for j in range(9)]; ada('540')
    elif s == 'bina': bina('526', '435', '607')
    elif s == 'dekak': bina('426', '360', '623'); ok(k('ellipse').count() == 11, '6+2+3 manik')
    elif s == 'tukar': k('#tk').click(); k('#tk').click(); ada('112')
    elif s == 'abakus':
        t = lambda i, v: k(f'g[data-i="{i}"][data-v="{v}"]').click()
        for v in (((0, 'a'), (0, 3), (1, 3), (2, 1)), ((0, 'a'), (0, 2), (1, 3), (2, 'a'), (2, 4)), ((0, 'a'), (0, 4), (2, 'a'), (2, 3))): [t(*x) for x in v]; g.wait_for_timeout(2000)
        ada('sembilan ratus lapan')
    elif s == 'cNilai': soal('70', '170', '240', '238', '534')
    elif s in ('tempat', 'nilai'): [k('.dt').nth(j).click() for j in range(3)]; ada({'tempat': '4 puluh', 'nilai': '500 + 70 + 9'}[s])
    elif s == 'jadual': pil('sa'); salah('sa'); pil('ratus', 'puluh', 'sa'); pil('90'); salah('90'); pil('900', '0', '7')
    elif s == 'kad708': pil(0, 7, 8); salah('078'); ok('0 tidak boleh' in g.inner_text('#cakap'), 'sifar di depan'); g.wait_for_timeout(1400); pil(8, 7, 0); g.wait_for_timeout(2100); pil(7, 0, 8); ada('tujuh ratus lapan')
    elif s == 'kad704': pil(4, 7, 0); salah('470'); g.wait_for_timeout(1400); pil(7, 0, 4); ada('tujuh ratus empat')
    elif s == 'cerakin': siri('7 puluh', ('7 sa',), ('9 puluh', '7 sa'), ('600', '40'), ('10', '4'))
    elif s == 'banding': k('.bd').nth(0).click(); salah('256'); k('.bd').nth(1).click(); ada('356 lebih besar')
    elif s == 'kecil': k('.lj').nth(2).click(); salah('sa dahulu'); [k('.lj').nth(j).click() for j in range(3)]; k('.q').nth(0).click(); salah('418'); k('.q').nth(1).click(); ada('415 lebih kecil')
    elif s == 'digit97': pil('Betul'); salah('Betul'); pil('Salah'); ada('457 lebih besar daripada 97')
    elif s == 'cBanding': soal('846', '856', '505', '978', '623')
    elif s == 'susun': susun((160, 170, 206, 215), (215, 206, 170, 160))
    elif s == 'cSusun': susun((809, 816, 909, 920, 960))
    elif s == 'ratus': [k('#tb').click() for _ in range(8)]; ada('10 ratus = 1 000')
    elif s == 'lompat':
        for j, a in enumerate(('640', '120', '424', '153', '693', '118')): k('.pl').nth(j).click(); [k('#lp').click() for _ in range(4)]; ok(a in teks(), f'lompat {a}')
    elif s == 'arah': soal('menurun', 'menaik', 'menurun', 'menaik', 'menurun')
    elif s == 'hilang': siri(410, (412, 424), (162,), (740, 748))
    elif s == 'dinding': siri(939, (930, 931), (915,), (922, 932), (612, 512))
    elif s == 'cAnggar': soal('lebih kurang 50', 'lebih kurang 100', 'kurang daripada 100', 'lebih daripada 10')
    elif s == 'bukit':
        for i, a in ((2, '232 → 230'), (5, '235 → 240'), (7, '237 → 240')): k(f'.no[data-i="{i}"]').click(); ok(g.inner_text('.hasil') == a, a); g.wait_for_timeout(1100)
    elif s == 'garisBundar': soal(460); [(pil(v), g.wait_for_timeout(2300)) for v in (470, 700, 900)]
    elif s == 'jadi360': pil(354); salah('354'); pil(355, 356, 357, 358, 359)
    elif s == 'cBundar': soal('500', '400', '600', '700', '900')
    elif s == 'namaPola': soal('menaik satu-satu', 'menaik dua-dua', 'menaik seratus-seratus', 'menurun lima-lima', 'menaik sepuluh-sepuluh')
    elif s == 'lengkap': siri(191, (200, 210), (225, 228), (89,))
    elif s == 'petak':
        t = lambda *v: [k(f'.pt50 [data-v="{x}"]').click() for x in v]; t(209); salah('209'); t(210, 215, 220, 225); g.wait_for_timeout(1800); t(216, 224, 232, 240); g.wait_for_timeout(1800); t(240, 234, 228, 222)
    elif s == 'susunPola': susun((645, 650, 655, 660, 665, 670, 675))
    elif s == 'cPola': siri(111, (112, 118), (665, 565), (801, 813))
    elif s == 'nilam': [k('.nl').nth(j).click() for j in range(3)]; k('.nl').nth(0).click(); salah('248'); k('.nl').nth(1).click(); ada('Lim')
    elif s == 'kuiz': susun((780, 790, 800, 810))
    elif s == 'cMasalah': soal('enam puluh sembilan', 'enam ratus sembilan', '910', '525')
    else: return False
    return True
def awal(E, ok):
    for x, a in ((452, 'empat ratus lima puluh dua'), (101, 'seratus satu'), (115, 'seratus lima belas'), (419, 'empat ratus sembilan belas'), (1000, 'seribu')): ok(E(f'kataTeks({x})') == a, a)
uji('t2-nombor', jawab, awal)
