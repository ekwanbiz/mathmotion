from fractions import Fraction as F
from sk_rangka import uji
r = lambda n: str(n)[::-1]
def d2(v, k): return r(v * (k % 10)) + '0' + r(v * (k // 10)) + r(v * k)
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' ')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def isi(*v):
        k(f'.isr:not([data-v="{v[0]}"])').first.click(); ok(k('.kos.kini').count() == 1 and k('.kos').count() == len(v), s + ': salah ditolak')
        for x in v: k(f'.isr[data-v="{x}"]').click()
    def lompat(*v):
        for n, x in v:
            for _ in range(n): k('#ttk').click()
            ok(teks().rstrip().endswith('= ' + x), x + ' | ' + teks()[-40:]); g.wait_for_timeout(2700)
    def tekan(d, n):
        for _ in range(n): k(f'.btg[data-d="{d}"]').click()
    if s == 'uBaris':
        tekan(10, 2); tekan(1, 7); ok('47 mm = 4.7 cm' in teks(), '47 mm'); g.wait_for_timeout(1600); tekan(10, 4); tekan(1, 5); g.wait_for_timeout(1600); ok(not selesai(), 'belum siap'); tekan(-10, 3); tekan(1, 3)
    elif s == 'uTangga': isi('× 1 000', '× 100', '× 10')
    elif s == 'uTitik': lompat((2, '137 cm'), (3, '42 195 m'), (2, '0.39 m'), (3, '10.3 km'))
    elif s == 'uCuba': soal('8.4 cm', '1 075 cm', '24.06 m', '6.005 km', '2 1/2 cm', '5/8 km')
    elif s == 'pCuba': soal('406 mm', '3.34 m', '40.2 cm', '649 mm', '845 cm')
    elif s == 'dAiman': lompat((1, '27.35 km'), (3, '27 350 m'), (2, '4 850 m'), (3, '19 800 cm'))
    elif s == 'dCuba': soal('35.12 cm', '585 mm', '20 000 m', '354 cm', '483 m')
    elif s == 'jJadual':
        for j in range(k('.bk').count()): k('.bk').nth(j).click()
        ok('2 750 g' in teks() and '4.2 kg' in teks(), 'jadual jisim')
    elif s == 'jCuba': soal('8.4 kg', '1 360 g', '4.56 kg', '60 g', '3 008 g')
    elif s == 'kKucing': lompat((2, '120 kg'), (3, '850 kg'), (3, '480 kg'))
    elif s == 'kCuba': soal('9.63 kg', '74 400 g', '3 000 g', '1.7 kg', '155 g')
    elif s == 'lBikar':
        tekan(100, 3); g.wait_for_timeout(1600); tekan(100, 2); ok('500 mℓ = 0.5 ℓ' in teks(), 'setengah liter'); g.wait_for_timeout(1600); ok(not selesai(), 'belum siap'); tekan(100, 3)
    elif s == 'lCuba': soal('26.04 ℓ', '6 125 mℓ', '13.004 ℓ', '13.204 ℓ', '6 396 mℓ')
    elif s == 'mMadu': lompat((2, '25 mℓ'), (3, '0.048 ℓ'), (2, '40 ℓ'), (2, '0.439 ℓ'))
    elif s == 'mCuba': soal('6.24 ℓ', '108 000 mℓ', '0.3 ℓ', '505 mℓ', '31.8 mℓ')
    elif s == 'sBotol':
        b = k('.btl')
        for i in (0, 1, 0, 2): b.nth(i).click()
        ok(not selesai(), 'satu jawapan belum siap')
        for i in (1, 3): b.nth(i).click()
    elif s == 'sDawai': soal('12.5 cm', '2.5 cm', '12 cm', '3 cm')
    elif s == 'sCuba': soal('2 225 cm', '78 800 m', 'Palsu', '1/4 ℓ', '1.25 kg')
    else: return False
    return True
def awal(E, ok):
    D = lambda x: E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).reverse().join('')")
    for x, a in (("tambah(dp(1,'cm'),263,184)", 447), ("tambah(dp(2,'m'),74,108,275)", 457), ("tambah(un('m'),8600,3020,2900)", 14520), ("tolak(dp(1,'cm'),627,549)", 78), ("tolak(dp(3,'km'),13500,638)", 12862), ("tolak(dp(2,'m'),207,16)", 191), ("tolak(dp(2,'m'),191,80)", 111), ("darab(dp(1,'cm'),28,6)", 168), ("tambah(dp(3,'kg'),3505,480)", 3985), ("tambah(dp(2,'kg'),673,108,490)", 1271), ("tolak(dp(3,'kg'),6042,1070)", 4972), ("tolak(dp(3,'kg'),4972,980)", 3992), ("darab(dp(2,'kg'),25,7)", 175), ("tambah(dp(3,'ℓ'),1875,5500)", 7375), ("tambah(dp(2,'ℓ'),927,1350,1040)", 3317), ("tolak(dp(2,'ℓ'),1025,250)", 775), ("darab(dp(2,'ℓ'),8,5)", 40), ("tambah(un('cm'),12,20,16)", 48)):
        ok(E(x + '.hasil') == a and int(D(x)) == a, x)
    for v, k in ((23, 48), (4670, 12)): ok(E(f"darab2(un('g'),{v},{k}).S.map(s=>s.d).join('')") == d2(v, k), f'{v} x {k}')
    for x, a in (("bahagi(dp(1,'mm'),120,8)", '15'), ("bahagi(dp(2,'cm'),4518,9)", '502'), ("bahagi(dp(2,'kg'),35,7)", '5'), ("bahagi(dp(3,'kg'),12330,18)", '685'), ("bahagi(dp(3,'ℓ'),2500,4)", '625'), ("bahagi(dp(3,'ℓ'),6930,15)", '462'), ("bahagi(un('m'),8250,3)", '2750')): ok(E(x + ".S.map(s=>s.d).join('')") == a, x)
    ok(E("tolak(LM,20035,948).hasil") == 19087 and E("tolak(LM,19087,16125).hasil") == 2962 and F('20.035') - F('0.948') - F(129, 8) == F('2.962'), 'liter dan mililiter')
    for x, a in (('tukarP(36,1,2,CM)', '= 365 mm'), ("tukarP(7,3,8,KM,'belah')", '= 7 375 m'), ('tukarP(8,3,5,KM)', '= 8 600 m'), ('tukarP(2,3,4,KG)', '= 2 750 g'), ('tukarP(8,1,4,KM)', '= 8 250 m'), ('tukarK(638,KM)', '= 0.638 km'), ('tukarK(1080,KG)', '= 1.08 kg'), ('tukarD(2.9,KM)', '= 2 900 m')): ok(E(x + '.at(-1)') == a, x)
uji('t5-ukuran', jawab, awal)
