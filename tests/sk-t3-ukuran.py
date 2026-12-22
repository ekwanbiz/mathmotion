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
    t = lambda *v: [k(f'[data-t="{x}"]').click() for x in v]
    if s == 'uKura': [k('#jl').click() for _ in range(3)]; ok('3 m = 300 cm' in teks(), '3 m')
    elif s == 'uTali': [k('#pt').click() for _ in range(4)]; ok('400 cm = 4 m' in teks(), '400 cm')
    elif s == 'uPita': t(100, 10, 10, 10, 10); ok(not selesai(), 'belum cukup'); t(10); g.wait_for_timeout(1800); t(10, 10, 10, 10, 10, 10); g.wait_for_timeout(1800); t(*[10] * 9)
    elif s == 'uCuba': soal('700 cm', '6 000 cm', '2 m', '723 cm', '8 m 8 cm', '1 m 6 cm')
    elif s == 'pCuba': tulis('3614', '886')
    elif s == 'pCuba2': soal('2 m 68 cm', '4 000 cm', '2 441 cm', '17 m 25 cm')
    elif s == 'dCuba': tulis('20181291', '208')
    elif s == 'dCuba2': soal('9 000 cm', '1 m 8 cm', '6 m 20 cm', '50 cm')
    elif s == 'jTimbang':
        t(1000, 1000, 1000, 500, 1000); ok(not selesai() and '4 500 g' in teks(), 'terlebih belum betul'); t(0, 1000, 1000, 1000, 1000); g.wait_for_timeout(2300); t(1000, 1000, 500)
    elif s == 'jCuba': tulis('0341030341' + '3', '055')
    elif s == 'jPilih': soal('7 kg', '6 008 g', '5 kg 712 g', '130 g')
    elif s == 'kAgih': [k('.gn').click() for _ in range(3)]; ok(k('.bg5 b').all_inner_texts() == ['3 kg'] * 5, 'agih 15 kg')
    elif s == 'kCuba': tulis('47742', '370', '130')
    elif s == 'iBikar': [k('#tg').click() for _ in range(5)]; ok('1 ℓ = 1 000 mℓ' in teks(), '1 liter')
    elif s == 'iCuba': tulis('73115173161', '0292')
    elif s == 'iPilih': soal('3 000 mℓ', '7 050 mℓ', '3 ℓ 70 mℓ', '4 850 mℓ')
    elif s == 'vBaldi': [k('#tg').click() for _ in range(4)]; ok(k('.hrg').all_inner_texts() == ['0 ℓ', '8 ℓ', '8 ℓ', '8 ℓ'], 'agih 24 liter')
    elif s == 'vCuba': tulis('049270499', '1320')
    elif s == 'sReka':
        k('.kad[data-v="750 g"]').click(); ok(k('.kos').count() == 3, 'cerita salah ditolak')
        for v in ('3', '250 g', '750 g'): k(f'.kad[data-v="{v}"]').click()
        g.wait_for_timeout(1600)
        for v in ('1 ℓ 200 mℓ', '4', '300 mℓ'): k(f'.kad[data-v="{v}"]').click()
    elif s == 'sCuba': soal('5 kg 433 g', '3 kg 467 g', '315 mℓ', '5 m 40 cm')
    else: return False
    return True
def awal(E, ok):
    for x, a in (('tambah(MC,87,164,132)', 'mc(3,83)'), ('tolak(MC,mc(30,58),mc(23,77))', 'mc(6,81)'), ('darab(MC,mc(6,80),6)', 'mc(40,80)'), ('bahagi(MC,mc(17,40),3)', 'mc(5,80)'), ('tambah(KG,2450,1950,2780)', '7180'), ('tolak(KG,7090,5780)', '1310'), ('darab(KG,2300,9)', '20700'), ('bahagi(KG,8400,7)', '1200'), ('tolak(LM,9480,2760)', '6720'), ('darab(LM,2450,8)', '19600'), ('bahagi(LM,11000,8)', '1375'), ('bahagi(LM,17000,8)', '2125')): ok(E(f'{x}.hasil==={a}'), x)
    for x, a in (('tambah(MC,87,164,132)', '3812383'), ('tolak(MC,mc(30,58),mc(23,77))', '186'), ('tolak(KG,7090,5780)', '0131'), ('tolak(Ux,10000,4095)', '5095'), ('bahagi(MC,mc(17,40),3)', '580'), ('bahagi(KG,8400,7)', '1200'), ('bahagi(KG,30612,3)', '10204'), ('bahagi(LM,11000,8)', '1375'), ('bahagi(LM,17000,8)', '2125')): ok(E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).join('')") == a, 'digit ' + x)
uji('t3-ukuran', jawab, awal)
