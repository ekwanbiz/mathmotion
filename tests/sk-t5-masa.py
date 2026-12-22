from datetime import date
from fractions import Fraction as F
from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' ')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def semua(q):
        for j in range(k(q).count()): k(q).nth(j).click()
    def isi(*v):
        k(f'.isr:not([data-v="{v[0]}"])').first.click(); ok(k('.kos.kini').count() == 1 and k('.kos').count() == len(v), s + ': salah ditolak')
        for x in v: k(f'.isr[data-v="{x}"]').click()
    if s == 'tKal': semua('.klb'); ok('29 hari + 8 hari = 37 hari' in teks() and k('.kal .on').count() == 37, 'kalendar')
    elif s == 'tBulan':
        k('.bl').nth(0).click(); ok(not k('.bl[data-k]').count(), 'bulan salah ditolak')
        for i in (3, 5, 8, 10): k('.bl').nth(i).click()
        k('.bl').nth(0).click(); ok(not selesai(), 'bulan paling pendek'); k('.bl').nth(1).click(); ok(teks().count('31 hari') == 7, 'tujuh bulan 31 hari')
    elif s == 'tLompat':
        k('.asb').nth(1).click(); ok(not k('.asb span').count(), 'tahun lompat')
        for x in (0, 1, 0, 1, 0, 1): k('.asb').nth(x).click()
    elif s == 'tCuba': soal('1 hari 2 jam', '12 hari', f'{(date(2020,4,6)-date(2020,2,14)).days+1} hari', f'{(date(2021,12,9)-date(2021,10,17)).days+1} hari', 'Julai dan Ogos')
    elif s == 'pMuka':
        for n, t in ((3, '15 minit'), (6, '30 minit'), (9, '45 minit'), (1, '5 minit'), (12, '60 minit')): k(f'.nmr[data-n="{n}"]').click(); ok(t in teks(), t)
    elif s == 'pSiapa': k('.duel').nth(0).click(); ok(not selesai(), 'cara salah ditolak'); k('.duel').nth(1).click()
    elif s == 'pCuba': soal('50 minit', '60 jam', '21 bulan', '82 dekad', '625 tahun')
    elif s == 'dSatu': semua('.bhg'); ok('= 42 jam' in teks(), '1.75 hari')
    elif s == 'dTitik':
        for n, x in ((1, '= 13 tahun'), (1, '= 51 dekad'), (2, '= 67 tahun'), (2, '= 101 tahun')):
            for _ in range(n): k('#ttk').click()
            ok(teks().rstrip().endswith(x), x); g.wait_for_timeout(2700)
    elif s == 'dRantai': isi('1', '10', '120')
    elif s == 'dCuba': soal('72 minit', '174 jam', '15 bulan', '246 tahun', '1 270 tahun', 'Benar')
    elif s == 'aCuba': soal('3/5 jam', '11.25 hari', '76 minit', '5 hari 11 jam', '3 tahun 7 bulan')
    elif s == 'bCuba': soal('1 dekad 9 tahun', '61.37 abad', '64 tahun', '40 dekad', '2 abad 56 tahun')
    elif s == 'cCuba': soal('0.125 hari', '3.25 tahun', '37 minit', '1 hari 7 jam', '43 minit')
    elif s == 'eSilap': soal('10 + 8 = 18', '11 dekad 9 tahun', '1 abad = 100 tahun', '3 abad 97 tahun')
    elif s == 'eCuba': soal('1.41 abad', '5 dekad 4 tahun', '74 tahun', '12 dekad', '39 dekad')
    elif s == 'sCubaJaya':
        for _ in range(4): k('.cbj').click()
        ok('tahun 2024' in teks(), 'cuba jaya')
    elif s == 'sCuba': soal('2 jam 30 minit', '33 hari', '0.22 abad', '1 jam 55 minit', '10 tahun 6 bulan')
    elif s == 'sTiga': isi('0.7', '12', '90')
    else: return False
    return True
def awal(E, ok):
    for x, a in (("tambah(hari(),3,30,5)", 38), ("tambah(hari(),31,366,19)", (date(2021,1,19)-date(2019,12,1)).days+1), ("tambah(hari(),23,366,31,8)", (date(2021,2,8)-date(2019,12,9)).days+1), ("tambah(dp(2,'jam'),150,75)", 225), ("tambah(dp(1,'dekad'),24,8)", 32), ("tolak(dp(2,'hari'),225,150)", 75), ("tolak(dp(2,'abad'),23,6)", 17), ("tolak(un('tahun'),130,125)", 5), ("tolak(un('tahun'),318,115)", 203), ('darabPuluh(dp(1),45,60)', 2700), ('darab2(dp(1),295,12)', 3540)):
        ok(E(x + '.hasil') == a, x)
    for x, a in (("tambah(dp(2,'jam'),150,75)", '225'), ("tolak(dp(2,'hari'),225,150)", '075'), ("tolak(dp(2,'abad'),23,6)", '017')): ok(E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).reverse().join('')") == a, 'digit ' + x)
    # jawapan dua unit, dibanding dengan pecahan tepat
    for x, r, v in (('tambah(HJ,v2(HJ,1,5),v2(HJ,1,4))', 24, F(29, 24) + F(7, 6)), ('tambah(HJ,v2(HJ,4,18),v2(HJ,9,18))', 24, F('4.75') + 9 + F(18, 24)), ('tambah(TB,v2(TB,1,3),10)', 12, F('1.25') + F(5, 6)), ('tambah(AD,28,87)', 10, F(14, 5) + F('8.7')), ('tambah(AT,790,642)', 100, F('7.9') + F('6.42')), ('tolak(JM,110,12)', 60, F(11, 6) - F(12, 60)), ('tolak(JM,207,100)', 60, F('3.45') - F(5, 3)), ('tolak(HJ,v2(HJ,9,18),21)', 24, 9 + F(18, 24) - F(7, 8)), ('tolak(TB,v2(TB,14,6),v2(TB,7,9))', 12, F('14.5') - F(31, 4)), ('tolak(DT,90,63)', 10, 9 - F(63, 10)), ('tolak(AD,76,48)', 10, F(38, 5) - F('4.8')), ('tambah(TB,v2(TB,10,9),9)', 12, F('10.75') + F(9, 12)), ('tambah(JM,45,40)', 60, F(3, 4) + F(40, 60))): ok(E(x + '.hasil') == v * r, x)
    for x, a in (('tukarP(1,3,4,JM)', '= 105 minit'), ("tukarP(5,3,5,DT,'belah')", '= 56 tahun'), ('tukarP(0,1,3,HJ)', '= 8 jam'), ('tukarP(5,1,2,TB)', '= 66 bulan'), ("tukarP(2,4,5,AD,'campur')", '= 2 abad 8 dekad'), ("tukarD(3.45,JM,'campur')", '= 3 jam 27 minit'), ("tukarD(7.9,AT,'campur')", '= 7 abad 90 tahun')): ok(E(x + '.at(-1)') == a, x)
uji('t5-masa', jawab, awal)
