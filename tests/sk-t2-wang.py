from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def pilih(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def tulis(*v):
        for j, x in enumerate(v):
            a = k('g.tutupL').count(); k(f'.kkn [data-d="{(int(x[0]) + 1) % 10}"]').click(); ok(k('g.tutupL').count() == a, s + ': digit salah ditolak')
            for d in x: k(f'.kkn [data-d="{d}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def bayar(*v):
        for j, x in enumerate(v):
            for n in x: k(f'.wn[data-n="{n}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2300)
    semua = lambda q: [k(q).nth(j).click() for j in range(k(q).count())]
    if s in ('kKertas', 'kSyiling'): semua('.wq')
    elif s in ('kSama', 'cBank'): semua('.sebut')
    elif s == 'kWarna': pilih('RM100', 'RM20', 'RM10', 'RM5', 'RM1')
    elif s == 'kSusun': k('.wn[data-n="5000"]').click(); ok(not k('.hrg').count(), 'susunan salah ditolak'); [k(f'.wn[data-n="{n}"]').click() for n in (1000, 2000, 5000, 10000)]
    elif s == 'nSen': pilih('RM0.80', 'RM0.05', 'RM1')
    elif s == 'nAbakus':
        t = lambda *v: [k(f'.mnk[data-i="{i}"][data-v="{x}"]').click(force=True) for i, x in v]
        t((0, 2), (2, 'a')); ok('RM20.50' in teks() and not selesai(), 'abakus RM20.50'); t((2, 4)); g.wait_for_timeout(2300); t((0, 3), (1, 'a'), (1, 2), (2, 'a')); g.wait_for_timeout(2300); t((0, 'a'), (0, 1), (1, 'a'), (2, 1))
    elif s == 'nSama': [k('.wn').click() for _ in range(2)]; g.wait_for_timeout(2400); [k('.wn').click() for _ in range(10)]; ok('10 × RM10 = RM100' in teks(), '10 keping')
    elif s == 'nSebut': pilih('RM65', 'RM80.35', 'RM72.70')
    elif s == 'nGabung': k('.wn[data-n="2000"]').click(); ok('RM0' in teks(), 'terlebih ditolak'); bayar((1000, 500), (5000, 2000, 500, 50), (5000, 2000, 2000, 100, 20, 10, 5))
    elif s == 'aCuba': tulis('09', '5596', '0306')
    elif s == 'aBuah': pilih('RM37.60', 'RM58.65')
    elif s == 'lCoret': k('.crt[data-v="5000"]').click(); ok(not k('.keluar').count(), 'wang salah ditolak'); k('.crt[data-v="2000"]').click(); k('.crt[data-v="50"]').click()
    elif s == 'lCuba': tulis('0511', '0304', '5855')
    elif s == 'lKedai': pilih('RM15.90', 'RM11.60')
    elif s in ('dNangka', 'dNaga'): semua('.pkt')
    elif s == 'dJip': [k('#lp').click() for _ in range(4)]; ok('RM20' in teks(), 'RM20')
    elif s == 'sCuci': [k('#lp').click() for _ in range(5)]; ok('RM45' in teks(), 'RM45')
    elif s == 'dCuba': tulis('21', '42', '04')
    elif s == 'dKek': pilih('RM28', 'RM16', 'RM90')
    elif s == 'bAgih': semua('.wn'); ok(k('.dpt svg').count() == 3, 'agih 3 orang')
    elif s == 'bSepuluh': pilih('6', 'RM6')
    elif s == 'bCuba': tulis('6', '4', '8', '9')
    elif s == 'bPilih':
        k('.a[data-n="45"]').click(); k('.b[data-n="80"]').click(); ok(not k('.ok').count(), 'padanan salah'); [(k(f'.a[data-n="{n}"]').click(), k(f'.b[data-n="{n}"]').click()) for n in (45, 80, 30, 24)]
    elif s == 'cRaya':
        t = lambda i, a, n=1: [k(f'[data-i="{i}"][data-a="{a}"]').click() for _ in range(n)]
        t(1, 50, 3); t(0, 50); ok(not selesai(), 'belanja terlebih ditolak'); t(1, -10, 11); t(0, 50, 2); t(2, 10); ok('RM150 + RM40 + RM10 = RM200' in teks(), 'rancangan')
    elif s == 'cBijak': pilih('Bijak', 'Tidak bijak', 'Bijak', 'Tidak bijak')
    elif s == 'sCuba': pilih('RM80.70', 'RM12.10', 'RM24', 'RM4', 'RM8')
    elif s == 'sZami': bayar((5000, 100, 100, 100), (2000, 2000, 1000, 100, 100, 100))
    elif s == 'sFalisa': pilih('RM35', 'RM60', 'Tidak')
    else: return False
    return True
def awal(E, ok):
    for x, a in (('tambah(RS,3000,4190,1855)', 9045), ('tambah(RS,2480,5670)', 8150), ('tolak(RS,10000,1990)', 8010), ('tolak(RS,8010,5750)', 2260), ('tolak(RS,3700,1255)', 2445), ('tolak(RS,3540,2700)', 840), ('bahagi(RM,63,7)', 9), ('tambah(RS,5460,2700,840)', 9000)): ok(E(x + '.hasil') == a, x)
    for x, a in (('tambah(RS,3000,4190,1855)', '9045'), ('tolak(RS,3000,2570)', '430'), ('tolak(RS,10000,1990)', '8010'), ('tolak(RS,3700,1255)', '2445'), ('tolak(RS,8010,5750)', '2260'), ('darab(RM,9,10)', '90')): ok(E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).reverse().join('')") == a, 'digit ' + x)
    ok(E('sebutW(2090)') == 'dua puluh ringgit sembilan puluh sen' and E('sebutW(3750)') == 'tiga puluh tujuh ringgit lima puluh sen', 'sebutan wang')
uji('t2-wang', jawab, awal)
