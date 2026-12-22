from sk_rangka import uji
r = lambda n: str(n)[::-1] # digit dari kanan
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
    def buka(*v): semua('.bk'); ok(k('.bk').all_inner_texts() == list(v), f'{s}: {k(".bk").all_inner_texts()}')
    def isi(*v):
        k(f'.isr:not([data-v="{v[0]}"])').first.click(); ok(k('.kos.kini').count() == 1 and k('.kos').count() == len(v), s + ': salah ditolak')
        for x in v: k(f'.isr[data-v="{x}"]').click()
    def asing(v):
        k('.asb').nth(1 - int(v[0])).click(); ok(not k('.asb span').count(), s + ': kumpulan salah ditolak')
        for x in v: k('.asb').nth(int(x)).click()
    def padan(n):
        k('.pdk').nth(0).click(); k('.pdm[data-i="2"]').click(); ok(not k('.pdm[data-k]').count(), 'padanan salah ditolak')
        for i in range(n): k('.pdk').nth(i).click(); k(f'.pdm[data-i="{i}"]').click()
    if s == 'uUbah': k('.uh').nth(1).click(); ok('Untung 20 sen' in teks() and not selesai(), 'untung'); k('.uh').nth(0).click(); ok('Harga jual = harga kos' in teks(), 'sama'); k('.uh').nth(0).click(); ok('Rugi 20 sen' in teks(), 'rugi')
    elif s == 'uJadual': isi('Untung RM100', 'RM1 600', 'RM76')
    elif s == 'uAsing': asing('010101'); [ok(x in teks(), x) for x in ('= RM2', '= RM335', '= RM2 118.30', '= RM2 826.50', '= RM145', '= RM5.50')]
    elif s == 'uCuba': tulis(r(6440), r(4449), r(2611050))
    elif s == 'dMesin': semua('.ms'); ok('Diskaun RM40' in teks() and 'Bayar RM40' in teks(), '50%')
    elif s == 'dKedai': soal('RM20', 'RM16', 'Kedai A')
    elif s == 'dIstilah': asing('010111')
    elif s == 'dJadual': buka('RM14', 'RM28', 'RM900')
    elif s == 'dCuba': tulis(r(3670), r(29810))
    elif s == 'rKenderaan': buka('RM9.43', 'RM84.87', 'RM12.56', 'RM113.04')
    elif s == 'rPotong': k('.pt').nth(0).click(); k('.pt').nth(1).click(); ok(not selesai(), 'belum 75%'); k('.pt').nth(2).click(); ok('= RM15' in teks(), 'bayar RM15')
    elif s == 'bBaucar': semua('.bcb')
    elif s == 'bGuna': soal('RM18', 'Tidak boleh', 'RM57')
    elif s == 'rCuba': soal('RM500', 'RM36', 'RM4 079', 'RM392 000')
    elif s == 'iBil': buka('20.00', '18.00', '13.00', '4.50', '4.50', '60.00')
    elif s in ('iPadan', 'nPadan'): padan(4)
    elif s == 'iSusun':
        k('.ssn[data-i="2"]').click(); ok(not k('.ssn.ok').count(), 'turutan salah ditolak')
        for i in range(4): k(f'.ssn[data-i="{i}"]').click()
    elif s == 'iLengkap': buka('RM480', 'RM240', 'RM720', 'RM72', 'RM648')
    elif s == 'iCepat': semua('.sebut'); [ok(x in teks(), x) for x in ('RM0.60', 'RM19.20', 'RM0.30')]
    elif s == 'iCuba': soal('RM500', 'RM30', 'RM530', 'RM50')
    elif s == 'fMesin': k('.mf').nth(1).click(); ok('RM60' in teks() and not selesai(), '2% x 3000'); k('.mf').nth(3).click(); ok('RM90' in teks(), '3% x 3000')
    elif s == 'fKad': semua('.fk'); [ok(x in teks(), x) for x in ('Faedah RM160', 'Faedah RM750', 'Dividen RM350', 'Dividen RM1 600')]
    elif s == 'fLaluan':
        k('.nd[data-n="B"]').click(); ok(not k('.nd[data-k]').count(), 'laluan salah ditolak')
        for x in 'AFEDH': k(f'.nd[data-n="{x}"]').click()
        ok(k('.nd[data-k] text').all_text_contents() == ['RM40', 'RM60', 'RM80', 'RM100', 'RM120'] or sorted(k('.nd[data-k] text').all_text_contents()) == sorted(['RM40', 'RM60', 'RM80', 'RM100', 'RM120']), 'nilai laluan')
    elif s == 'fCuba': soal('RM950', 'RM120', 'RM3 570')
    elif s == 'aAsing': asing('01001011')
    elif s == 'aCuba': soal('RM165 000', 'RM26 500', 'RM8 500')
    elif s == 'nAsing': asing('011010')
    elif s == 'nGuna': semua('.gna')
    elif s == 'nKata': isi('aset', 'rawatan', 'pampasan', 'tuntutan')
    elif s == 'sSayur':
        def tukar(i, a, b):
            for _ in range(abs(b - a)): k(f'.sy[data-i="{i}"][data-v="{1 if b > a else -1}"]').click()
        tukar(0, 4, 10); tukar(1, 4, 6); ok('RM60 + RM60 = RM120' in teks() and not selesai(), 'cara 1'); tukar(0, 10, 5); tukar(1, 6, 9); ok('RM30 + RM90 = RM120' in teks(), 'cara 2')
    elif s == 'sJersi': buka('RM1 500', 'RM980', 'RM2 480', 'RM248', 'RM2 232')
    elif s == 'sCuba': soal('RM574', 'RM700', 'RM3 400', 'RM860')
    elif s == 'sCuba2': soal('RM462.90', 'RM30', 'RM5 100', 'Kurang 50 sen')
    else: return False
    return True
def awal(E, ok):
    D = lambda x: E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).reverse().join('')")
    for x, a in (('tolak(RS,95050,24000)', 71050), ('tolak(RS,128680,110050)', 18630), ('tolak(RM,10800,9000)', 1800), ('tolak(RM,13800,12000)', 1800), ('tolak(RS,5150,515)', 4635), ('tambah(RM,128000,20000,2500)', 150500), ('tambah(RM,16000,7460,40000)', 63460), ('tolak(RM,125108,37264)', 87844), ('tolak(RM,209400,121901)', 87499), ('tolak(RM,285000,230000)', 55000), ('tambah(RM,230000,55000)', 285000), ('tambah(RM,1150,1978)', 3128), ('tolak(RM,3128,150)', 2978), ('darab(RS,80,9)', 720), ('tolak(RS,2800,720)', 2080)): ok(E(x + '.hasil') == a and int(D(x)) == a, x)
    SP = E('Object.values(A).map(a=>a.sp)'); ok({'3.1.1', '3.1.2', '3.2.1', '3.2.2', '3.3.1'} == set(SP), 'semua SP')
uji('t6-wang', jawab, awal)
