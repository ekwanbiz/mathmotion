from sk_rangka import uji
r = lambda n: str(n)[::-1] # digit dari kanan
def d2(v, k): return r(v * (k % 10)) + '0' + r(v * (k // 10)) + r(v * k)
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' ')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def tulis(*v): # digit dalam turutan mengisi
        for j, x in enumerate(v):
            a = k('g.tutupL').count(); k(f'.kkn [data-d="{(int(x[0]) + 1) % 10}"]').click(); ok(k('g.tutupL').count() == a, s + ': digit salah ditolak')
            for d in x: k(f'.kkn [data-d="{d}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def semua(q):
        for j in range(k(q).count()): k(q).nth(j).click()
    def isi(*v):
        k(f'.isr:not([data-v="{v[0]}"])').first.click(); ok(k('.kos.kini').count() == 1 and k('.kos').count() == len(v), s + ': salah ditolak')
        for x in v: k(f'.isr[data-v="{x}"]').click()
    def asing(v):
        k('.asb').nth(1 - int(v[0])).click(); ok(not k('.asb span').count(), s + ': kumpulan salah ditolak')
        for x in v: k('.asb').nth(int(x)).click()
    def lompat(*v):
        for n, x in v:
            for _ in range(n): k('#ttk').click()
            ok(teks().rstrip().endswith('= ' + x), x); g.wait_for_timeout(2700)
    if s == 'tAyah': semua('.bk'); ok('RM277 950.57' in teks() and 'RM112 730' in teks(), 'wang ayah')
    elif s == 'tCuba': tulis(r(828672), r(87176205), r(258714))
    elif s == 'lNiaga': semua('.blj'); ok('RM148 143.70' in teks(), 'baki')
    elif s == 'lSiapa': k('.duel').nth(0).click(); ok(not selesai(), 'cara salah ditolak'); k('.duel').nth(1).click()
    elif s == 'lCuba': tulis(r(17862), r(11274050))
    elif s == 'dTitik': lompat((1, 'RM389 216'), (2, 'RM624 070'), (3, 'RM284 150'))
    elif s == 'dMinda': isi('10', '100', '1 000')
    elif s == 'dJual': semua('.bk'); ok(k('.bk').all_inner_texts() == ['RM860 700', 'RM96 880', 'RM244 790'], 'jumlah harga')
    elif s == 'dCuba': tulis(r(993365), '0' + r(29564 * 3), d2(215790, 69)); ok('RM148 895.10' in teks(), 'darab')
    elif s == 'hTitik': lompat((1, 'RM31 765.90'), (2, 'RM6 483.21'), (3, 'RM550.20'))
    elif s == 'hMinda': isi('1 000', '10', '100')
    elif s == 'hCepat': semua('.sebut'); [ok(x in teks(), x) for x in ('RM3 428.70', 'RM76 510.90', 'RM519.60', 'RM842.30')]
    elif s == 'hCuba': tulis('75625', '15936')
    elif s == 'gPertama':
        k('.opr').nth(0).click(); ok(not k('.opr.ok').count(), 'operasi salah ditolak')
        for x in (1, 0, 0, 1, 0, 1): k('.opr').nth(x).click(); g.wait_for_timeout(1400)
    elif s == 'gCuba': soal('RM9 387.50', 'RM52 080', 'RM21 557', 'RM107 455.60')
    elif s == 'bAsing': asing('010101')
    elif s == 'bKeluar': k('.km').nth(0).click(); ok('RM45' in teks() and not selesai(), 'faedah RM2 500'); k('.km').nth(1).click(); k('.km').nth(1).click(); ok('RM27' in teks(), 'faedah RM1 500')
    elif s == 'bNaik':
        k('.nt2').nth(1).click(); ok(k('.nk i').count() == 2, 'salah ditolak')
        for x in (0, 0, 1, 0): k('.nt2').nth(x).click()
    elif s == 'bCuba': soal('simpanan', 'pelaburan', 'faedah kompaun', 'faedah mudah')
    elif s == 'kPadan':
        k('.pdk').nth(0).click(); k('.pdm[data-i="3"]').click(); ok(not k('.pdm[data-k]').count(), 'padanan salah ditolak')
        for i in range(6): k('.pdk').nth(i).click(); k(f'.pdm[data-i="{i}"]').click()
    elif s == 'kAsing': asing('01011010')
    elif s == 'kRiba': semua('.bk'); ok('RM3 072' in teks() and 'RM273' in teks(), 'komputer riba')
    elif s == 'kKata': isi('tunai', 'Hutang', 'kredit', 'kompaun')
    elif s == 'sCuba': soal('RM2 400', 'RM127 608.70', 'RM1 150', 'RM4 387.50')
    elif s == 'sCuba2': soal('RM31 536', 'RM10 036', 'RM9 000', 'Kurang RM800')
    elif s == 'sKod': semua('.kdq'); ok(''.join(k('.krs b').all_inner_texts()) == 'BERSEKUTUBERTAMBAHMUTU', 'kod rahsia')
    else: return False
    return True
def awal(E, ok):
    D = lambda x: E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).reverse().join('')")
    for x, a in (('tambah(RM,250000,100000)', 350000), ('tambah(RM,60000,60000)', 120000), ('tambah(RM,120000,150000)', 270000), ('tambah(RS,4302670,15013045,38706020)', 58021735), ('tolak(RM,610525,246750)', 363775), ('tolak(RM,108800,11500)', 97300), ('tolak(RS,25023000,3187950)', 21835050), ('tolak(RS,97500010,6968080)', 90531930), ('tolak(RS,90531930,5436500)', 85095430), ('tambah(RM,465318,110620)', 575938), ('darabPuluh(RM,42970,20)', 859400), ('darabPuluh(RS,149980,80)', 11998400), ('tolak(RS,11998400,149980)', 11848420), ('darab(RM,150,3)', 450), ('tolak(RS,3840,2700)', 1140), ('tambah(RS,75000,5680)', 80680), ('tambah(RM,260,1140)', 1400), ('tolak(RS,62500,8990)', 53510), ('tolak(RS,145080,129000)', 16080), ('darab(RS,23890,2)', 47780), ('tolak(RS,50000,47780)', 2220), ('tambah(RS,350,250)', 600), ('darabPuluh(RM,6,40)', 240), ('tambah(RM,5004,5500)', 10504)):
        ok(E(x + '.hasil') == a and int(D(x)) == a, x)
    for v, k, U in ((149980, 79, 'RS'), (160, 24, 'RS'), (80680, 15, 'RS'), (12090, 12, 'RS'), (120, 24, 'RM')): ok(E(f"darab2({U},{v},{k}).S.map(s=>s.d).join('')") == d2(v, k), f'{v} x {k}')
    for x, a in (('bahagi(RM,650000,4)', '162500'), ('bahagi(RS,57840420,30)', '1928014'), ('bahagi(RS,39681000,25)', '1587240'), ('bahagi(RM,3120,12)', '260'), ('bahagi(RM,2500,4)', '625'), ('bahagi(RM,2880,24)', '120'), ('bahagi(RM,10504,26)', '404')): ok(E(x + ".S.map(s=>s.d).join('')") == a, x)
uji('t5-wang', jawab, awal)
