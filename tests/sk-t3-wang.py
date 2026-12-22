from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v, salah=True):
        if salah: # jawapan salah pertama mesti ditolak
            k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def tulis(*v): # digit dalam turutan mengisi; digit salah dicuba dahulu
        for j, x in enumerate(v):
            a = k('g.tutupL').count(); k(f'.kkn [data-d="{(int(x[0]) + 1) % 10}"]').click(); ok(k('g.tutupL').count() == a, s + ': digit salah ditolak')
            for d in x: k(f'.kkn [data-d="{d}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def bayar(*v):
        for j, x in enumerate(v):
            for n in x: k(f'.wn[data-n="{n}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(1800)
    if s == 'tBayar':
        k('.wn[data-n="100"]').click(click_count=5); ok('RM400' in teks(), 'wang tidak boleh terlebih'); bayar([50, 20, 10, 5, 1], [100] * 5 + [50, 10, 5])
    elif s == 'tCuba': tulis('9691', '599448')
    elif s == 'tCuba2': soal('RM5 799.20', 'RM4 702.25', 'RM2 241.50')
    elif s == 'lCuba': tulis('519622', '087962')
    elif s == 'lCabar': soal('2 × RM5', 'RM3')
    elif s == 'bPilih': soal('tolak', 'tambah', 'tambah', 'tolak')
    elif s == 'bAnggar': soal('RM7 900', 'RM300', 'RM8 900', 'RM1 300', 'Ya, wajar')
    elif s == 'bCuba': soal('RM1 659.25', 'RM2 311.60', 'RM1 206')
    elif s == 'dSifar': [k('.sf').nth(j).click() for j in range(k('.sf').count())]; ok('100 × RM76 = RM7 600' in teks() and '1 000 × RM9 = RM9 000' in teks(), 'darab sifar')
    elif s == 'dCuba': tulis('541', '0631', '063536')
    elif s == 'dJadual': soal('RM2 455', 'RM6 800', 'RM5 000')
    elif s == 'hAgih':
        [k('.ag').nth(j).click() for j in range(6)]; ok(k('.tg .n').all_inner_texts() == ['RM250', 'RM250'], 'agih sama banyak')
    elif s == 'hCuba': tulis('145', '1530', '5895')
    elif s == 'hCuba2': soal('RM1.25', 'RM0.05', 'RM10', 'RM102.45')
    elif s == 'mAsean': [k('.ng').nth(j).click() for j in range(10)]
    elif s == 'mPadan':
        k('.a').first.click(); k('.b[data-n="Laos"]').click(); ok(k('.a[data-n="Malaysia"]').is_enabled(), 'padanan salah ditolak')
        for n in ('Malaysia', 'Filipina', 'Myanmar', 'Kemboja', 'Laos'): k(f'.a[data-n="{n}"]').click(); k(f'.b[data-n="{n}"]').click()
    elif s in ('mLain', 'cBaik'): [k('.sebut').nth(j).click() for j in range(k('.sebut').count())]
    elif s == 'mCuba': soal('dong', 'Indonesia', 'Thailand', 'Yen', 'Brunei')
    elif s == 'mNilai': [k(f'.kd[data-i="{j}"]').click() for j in (0, 1, 3, 2)]; ok('3 551.59 rupiah' in teks(), 'kadar rupiah')
    elif s == 'mCuba2': soal('0.34', '8.22', '1 003.82', '2 083.18')
    elif s == 'cAsing':
        for j in range(7):
            x = k('.tg1 .kad').get_attribute('data-a')
            if not j: k(f'.bkl[data-i="{1 - int(x)}"]').click(); ok(not k('.bkl i').count(), 'asing salah ditolak')
            k(f'.bkl[data-i="{x}"]').click()
    elif s == 'cPilih': soal('simpan', 'derma', 'labur', 'derma')
    elif s == 'cTabung': [k('.tn').nth(j).click() for j in range(3)]; ok('RM450' in teks(), 'tabung')
    elif s == 'sReka':
        k('.kad[data-v="RM1 966.50"]').click(); ok(k('.kos').count() == 2, 'cerita salah ditolak')
        for v in ('9', 'RM1 966.50'): k(f'.kad[data-v="{v}"]').click()
        g.wait_for_timeout(1600)
        for v in ('RM6 152.40', '6', 'RM1 025.40'): k(f'.kad[data-v="{v}"]').click()
    elif s == 'sBaki':
        for _ in range(5): k('.wn[data-n="5"]').click()
        ok(not selesai(), 'mesti guna RM10 dan RM5'); [k('#bt0').click() for _ in range(3)]; k('.wn[data-n="10"]').click(); k('.wn[data-n="5"]').click()
    elif s == 'sCuba': soal('RM215.70', 'RM988.80', 'RM3 315')
    else: return False
    return True
def awal(E, ok):
    for x, a in (('tambah(RS,207305,94860,132975)', 435140), ('tolak(RS,29645,18760)', 10885), ('tolak(RS,346080,68090)', 277990), ('darab(RS,31780,9)', 286020), ('darab(RS,42999,3)', 128997), ('bahagi(RS,100840,8)', 12605), ('bahagi(RS,365000,1000)', 365), ('bahagi(RM,8268,6)', 1378)): ok(E(x + '.hasil') == a, x)
    # digit yang dilukis mesti sama dengan jawapan
    for x, a in (('tambah(RS,207305,94860,132975)', '435140'), ('tolak(RS,70000,63880)', '6120'), ('tolak(RS,6120,95)', '6025'), ('tolak(RM,4600,3800)', '800'), ('darab(RS,14825,10)', '148250')): ok(E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).reverse().join('')") == a, 'digit ' + x)
    ok(E("bahagi(RS,100840,8).S.map(s=>s.d).join('')") == '12605', 'digit bahagi')
uji('t3-wang', jawab, awal)
