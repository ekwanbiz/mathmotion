from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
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
    if s == 'tAnggar': soal('RM7 000', 'RM49 000', 'RM11 000', 'RM67 000')
    elif s == 'tTiga':
        for j in (0, 1, 2): k('.tg3').nth(j).click()
        ok(not selesai() and 'RM25 370' in teks(), 'tiga destinasi salah'); k('.tg3').nth(0).click(); k('.tg3').nth(3).click(); ok('RM16 870' in teks(), 'tiga destinasi')
    elif s == 'tCuba': tulis('95861', '0115856')
    elif s == 'lHuruf':
        semua('.hrf'); [ok(x in teks(), 'huruf ' + x) for x in ('RM10 000', 'RM21 077.10', 'RM63 768.15', 'RM29 294.55', 'RM78 483.75')]
        k('.hrf[data-h="T"]').click(); ok(k('.kos').count() == 5, 'susunan salah ditolak')
        for h in 'JIMAT': k(f'.hrf[data-h="{h}"]').click()
    elif s == 'lCuba': tulis('01741', '5710515')
    elif s == 'lCuba2': soal('RM48 097.45', 'RM46 076.85', 'RM7 382.95')
    elif s in ('dTitik', 'hTitik'):
        for x in (('RM50 953', 'RM65 786') if s == 'dTitik' else ('RM1 090.75', 'RM1 392.65', 'RM8 423.50')): k('#ttk').click(); ok(teks().rstrip().endswith('= ' + x), x); g.wait_for_timeout(2700)
    elif s == 'dCuba': tulis('5653782', '0078' + '00085' + '00766')
    elif s == 'hSifir': semua('.sf'); ok(k('.sf').all_inner_texts() == [str(52 * n) for n in range(1, 10)], 'sifir 52')
    elif s == 'hCuba': tulis('2116', '585', '432150')
    elif s == 'gKad':
        for i in (0, 2, 5, 3, 4, 6, 1): k(f'.kdk[data-i="{i}"]').click() # 4865 + 9553 - 2312 = 7000: salah
        ok(not selesai(), 'ayat salah ditolak')
        for j in (0, 1, 2, 3, 4): k(f'.slb[data-j="{j}"]').click()
        for i in (5, 3, 0, 2, 4): k(f'.kdk[data-i="{i}"]').click()
    elif s == 'gSiapa': k('.duel').nth(1).click(); ok(not selesai(), 'cara salah ditolak'); k('.duel').nth(0).click()
    elif s == 'gCuba': soal('RM73 488.75', 'RM73 488.75', 'RM18 000', 'RM8 750')
    elif s == 'uBajet': semua('.bk'); ok(k('.bk').all_inner_texts() == ['RM3.80', 'RM2.80', 'RM2.50', 'RM3.50', 'RM1.50', 'RM14.10'], 'bajet harian')
    elif s == 'uBulan': semua('.bk'); ok('RM50.60' in teks() and k('.bk').all_inner_texts()[1] == 'RM179.95', 'bajet bulanan')
    elif s == 'uKarl': soal('RM50', 'RM21', 'RM29', 'Boleh')
    elif s == 'kKesan': [k('.kp').first.click() if not j else k('.kp').nth(j).click() for j in range(5)]; ok('RM138' in teks(), 'wang Zura')
    elif s == 'kLee':
        k('.sn .kad:not([data-v="RM65"])').first.click(); ok('RM65' not in k('table').inner_text(), 'baki salah ditolak')
        for x in (65, 59, 76, 73, 81, 101): k(f'.sn .kad[data-v="RM{x}"]').click()
    elif s in ('uPenting', 'iCuba'): semua('.sebut')
    elif s == 'mNegara': semua('.ng')
    elif s == 'mNilai': semua('.kd'); ok('0.356 dolar' in teks(), 'kadar')
    elif s == 'mCuba': soal('paun sterling', 'won', '1.705 renminbi', '25.823 yen', '0.356 dolar')
    elif s == 'iAlat': semua('.al')
    elif s == 'iTeka': soal('tunai', 'kad kredit', 'kad debit', 'e-dompet', 'wang pos')
    elif s == 'sCuba': soal('RM27 854.92', 'RM58 562.82', 'RM7 139.65')
    elif s == 'sCuba2': soal('RM20 250', 'RM31 200', 'RM19 600')
    else: return False
    return True
def awal(E, ok):
    # jawapan buku, dan digit yang dilukis mesti sama dengan jawapan
    D = lambda x: E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).reverse().join('')")
    for x, a in (('tambah(RM,7800,7800,5460)', 21060), ('tambah(RS,2315675,485700)', 2801375), ('tambah(RS,693286,4890000,1097342)', 6680628), ('tolak(RS,6739280,2348650)', 4390630), ('tolak(RM,77200,56600)', 20600), ('tolak(RS,4950000,3028795)', 1921205), ('tolak(RS,6847600,2393630)', 4453970), ('tambah(RS,4339140,2047819)', 6386959), ('tolak(RS,6877630,6084970)', 792660), ('tolak(RS,6111350,1857045)', 4254305), ('tambah(RS,1242520,1989900,2817000)', 6049420), ('tambah(RS,5860040,3356500)', 9216540), ('darab(RM,2750,8)', 22000), ('darabPuluh(RS,86470,20)', 1729400), ('tolak(RS,1729400,86470)', 1642930)):
        ok(E(x + '.hasil') == a and int(D(x)) == a, x)
    for x, a in (('darab2(RM,2800,34)', '0028211'), ('darab2(RS,86470,19)', None), ('darab2(RM,900,15)', None), ('darab2(RM,3500,12)', None)):
        v, k = map(int, x[:-1].split(',')[1:]); d = E(x + ".S.map(s=>s.d).join('')"); r = lambda n: str(n)[::-1]
        ok(d == r(v * (k % 10)) + r(v * (k // 10) * 10) + r(v * k), 'darab dua digit ' + x)
    for x, a in (('bahagi(RM,19192,8)', '2399'), ('bahagi(RM,38000,40)', '950'), ('bahagi(RS,2906300,5)', '581260'), ('bahagi(RS,7021300,52)', '135025'), ('bahagi(RM,7020,2)', '3510'), ('bahagi(RM,42000,7)', '6000')): ok(E(x + ".S.map(s=>s.d).join('')") == a, x)
uji('t4-wang', jawab, awal)
