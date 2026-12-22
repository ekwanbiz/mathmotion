from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def tulis(*v):
        for j, x in enumerate(v):
            a = k('g.tutupL').count(); k(f'.kkn [data-d="{(int(x[0]) + 1) % 10}"]').click(); ok(k('g.tutupL').count() == a, s + ': digit salah ditolak')
            for d in x: k(f'.kkn [data-d="{d}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    if s == 'mKm': [k('#jl').click() for _ in range(10)]; ok('1 000 m = 1 km' in teks(), '1 km')
    elif s == 'mPilih':
        for j in range(7):
            x = k('.tg1 .kad').get_attribute('data-a')
            if not j: k(f'.bkl[data-i="{1 - int(x)}"]').click(); ok(not k('.bkl i').count(), 'unit salah ditolak')
            k(f'.bkl[data-i="{x}"]').click()
    elif s == 'mUkur':
        k('#smk').click(); ok(not selesai(), 'ukuran salah ditolak'); t = lambda n, x: [k(f'[data-t="{x}"]').click() for _ in range(n)]
        t(5, 10); k('#smk').click(); g.wait_for_timeout(2100); t(1, 10); t(7, 1); ok('17 mm' in teks(), '17 mm'); k('#smk').click(); g.wait_for_timeout(2100); t(7, 10); k('#smk').click()
    elif s == 'mCuba': soal('10 mm', '50 mm', '51 km', '48 mm')
    elif s == 'tKm': [k('#jl').click() for _ in range(4)]; ok('1 000 m = 1 km' in teks(), '4 pusingan')
    elif s == 'tPadan':
        k('.a').first.click(); k('.b[data-n="1"]').click(); ok(not k('.a.ok').count(), 'padanan salah')
        for n in range(5): k(f'.a[data-n="{n}"]').click(); k(f'.b[data-n="{n}"]').click()
        for x in ('12 cm', '34 mm', '49 cm 5 mm', '4 016 m', '9 km 83 m'): ok(x in teks(), x)
    elif s == 'tCuba': soal('lebih kurang 7 km', '26 000 m', '50 cm 4 mm')
    elif s == 'aCuba': tulis('99932', '0575', '611')
    elif s == 'bBentuk': soal('28 cm 8 mm', '12 cm 2 mm', '15 cm 1 mm')
    elif s == 'dCuba': tulis('0881' + '4' + '088' + '5', '24' + '42' + '2' + '82', '1820')
    elif s == 'jSiapa' or s == 'cSalah': k('.duel').nth(0).click(); ok(not selesai(), 'cara salah'); k('.duel').nth(1).click()
    elif s == 'jCuba': soal('34 060 g', '21 kg 636 g', '1 197 g', '12 kg 840 g')
    elif s == 'cJus': [k('#tg').click() for _ in range(8)]; ok('Setiap gelas 375' in teks(), '375')
    elif s == 'cCuba': soal('5 290 mℓ', '3 318 mℓ', '18 ℓ 725 mℓ', '4 500 mℓ')
    elif s == 'sHerba':
        for j in (0, 1, 3): k('.tg3').nth(j).click()
        ok('1 440 mℓ' in teks() and not selesai(), 'cubaan pertama'); k('.tg3').nth(0).click(); k('.tg3').nth(2).click(); ok('1 430 mℓ' in teks(), 'cubaan kedua')
    elif s == 'sPeta': soal('15 km 97 m', '16 km 645 m', '17 km 437 m', '32 km 534 m')
    elif s == 'sCuba': soal('1 303 mm', '22 km 820 m', '6 kg 400 g', '552 g')
    elif s == 'sCuba2': soal('475 km', '78 kg 650 g', '1 ℓ 745 mℓ')
    else: return False
    return True
def awal(E, ok):
    for x, U, a in (('tambah(CM,cm(66,5),cm(36,8))', 'CM', '103 cm 3 mm'), ('tambah(CM,cm(14,9),cm(57),cm(16,8))', 'CM', '88 cm 7 mm'), ('tambah(KM,rb(29,800),rb(19,600))', 'KM', '49 km 400 m'), ('tolak(KM,rb(24),rb(13,500))', 'KM', '10 km 500 m'), ('tolak(CM,cm(71,2),cm(47,6))', 'CM', '23 cm 6 mm'), ('tolak(CM,cm(23,6),95)', 'CM', '14 cm 1 mm'), ('darab(CM,cm(14,9),7)', 'CM', '104 cm 3 mm'), ('darab(KM,rb(2,480),9)', 'KM', '22 km 320 m'), ('darab(KM,rb(86,900),7)', 'KM', '608 km 300 m'), ('bahagi(CM,cm(120,8),4)', 'CM', '30 cm 2 mm'), ('bahagi(CM,cm(60,2),7)', 'CM', '8 cm 6 mm'),
                    ('tambah(KG,rb(12,740),rb(5,950))', 'KG', '18 kg 690 g'), ('tolak(KG,rb(8,20),630)', 'KG', '7 kg 390 g'), ('tambah(LM,rb(8,320),rb(4,905))', 'LM', '13 ℓ 225 mℓ'), ('tolak(LM,rb(13,225),rb(11,700))', 'LM', '1 ℓ 525 mℓ'), ('tolak(KM,rb(54,290),rb(36,775))', 'KM', '17 km 515 m'), ('tambah(CM,cm(28,7),cm(29,8),cm(32,6))', 'CM', '91 cm 1 mm')):
        ok(E(f'n1({x}.hasil,{U})') == a, x); d = E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).join('')"); n = [w for w in a.split() if w.isdigit()]
        ok(d == ''.join(n) if x.startswith('bahagi') else d.endswith(n[1][::-1] + n[0][::-1]), f'digit {x} {d}')
    for x, a in (("tolak(un('g'),18690,3885)", 14805), ("tolak(un('mm'),241,37)", 204), ("tolak(un('mℓ'),10005,9006)", 999), ("bahagi(un('g'),20000,8)", 2500), ("bahagi(un('mℓ'),18000,4)", 4500), ("darab(un('mℓ'),4500,7)", 31500)): ok(E(x + '.hasil') == a, x)
    ok(E('new Date(2020,3,4).getDay()') == 6, '4 April 2020 hari Sabtu')
uji('t4-ukuran', jawab, awal)
