from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def pilih(*v, r=()):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(r): ok(r[j] in teks(), f'{s}: {r[j]}')
            if j < len(v) - 1: ok(not selesai(), s + ': belum habis'); g.wait_for_timeout(2100)
    def padan(n):
        v = [k('.a').nth(j).get_attribute('data-n') for j in range(n)]; ok(len(set(v)) == n, s + ': kunci unik')
        k('.a').nth(0).click(); k(f'.b[data-n="{v[1]}"]').click(); ok(not k('.a.ok').count(), s + ': padanan salah ditolak')
        for x in v: ok(not selesai(), s); k(f'.a[data-n="{x}"]').click(); k(f'.b[data-n="{x}"]').click()
    def asing(n):
        b = k('.itm').first; x = b.get_attribute('data-k'); b.click(); k(f'.bk:not([data-k="{x}"])').first.click(); ok(k('.itm').count() == n, s + ': kotak salah ditolak')
        for _ in range(n): b = k('.itm').first; x = b.get_attribute('data-k'); b.click(); k(f'.bk[data-k="{x}"]').click()
    def bayar(*v, ayat=(), tunggu=2700):
        for j, x in enumerate(v):
            for n in x: k(f'.wn[data-n="{n}"]').click()
            if j < len(ayat): ok(ayat[j] in teks(), f'{s}: {ayat[j]} | {teks()}')
            if j < len(v) - 1: ok(not selesai(), s + ': belum habis'); g.wait_for_timeout(tunggu)
    def lebih(n): [k(f'.wn[data-n="{n}"]').click() for _ in range(2)]
    R1, R5, R10 = 100, 500, 1000; T, S, L = 'kurang daripada', 'sama dengan', 'lebih daripada'
    if s == 'kWarna': pilih('RM5', 'RM10', 'RM1', r=('RM5 warna hijau', 'RM10 warna merah', 'RM1 warna biru'))
    elif s == 'kPadan': padan(3)
    elif s == 'kCuba': [k('.sebut').nth(j).click() for j in range(3)]; ok('sepuluh ringgit' in teks() and 'warna hijau' in teks(), 'ciri')
    elif s == 'sAsing': asing(8); ok(k('.bk[data-k="perak"] .nt').count() == 4 and k('.bk[data-k="emas"] .nt').count() == 4, '4 perak, 4 emas')
    elif s == 'sPadan': padan(4)
    elif s == 'sBeza': [k('.sebut').nth(j).click() for j in range(3)]
    elif s == 'sTeka': pilih(10, 50, R5, R10, r=('10 sen', '50 sen', 'RM5', 'RM10'))
    elif s == 'nPilih': pilih('20 sen', 'RM7', '85 sen', r=('dua puluh sen', 'tujuh ringgit', 'lapan puluh lima sen'))
    elif s == 'nSusun':
        k(f'.wn[data-n="{R10}"]').click(); ok(not k('.hrg').count(), 'susunan salah ditolak'); [k(f'.wn[data-n="{n}"]').click() for n in (R1, R5, R10)]; g.wait_for_timeout(2300); [k(f'.wn[data-n="{n}"]').click() for n in (5, 10, 20, 50)]
    elif s == 'nKecil': pilih(10, 10, 20, r=('10 sen lebih kecil daripada RM1', '10 sen lebih kecil daripada RM10', '20 sen lebih kecil daripada RM5'))
    elif s == 'bCukup':
        [k('.wn').click() for _ in range(4)]; ok(k('.jm').inner_text() == '80 sen' and not selesai(), '80 sen'); k('#bt0').click(); ok(k('.jm').inner_text() == '60 sen', 'ambil balik'); bayar((20, 20), (10,) * 10, (50, 20, 20, 5, 5), ayat=('5 keping 20 sen = RM1', '10 keping 10 sen = RM1', '1 keping 50 sen, 2 keping 20 sen dan 2 keping 5 sen = RM1'))
    elif s == 'bEnam':
        lebih(R5); ok(k('.jm').inner_text() == 'RM5', 'terlebih ditolak'); bayar((R1,), ayat=('1 keping RM5 dan 1 keping RM1 ialah RM6',)); g.wait_for_timeout(2700)
        bayar((R1, R5)); ok(not k('.tny .hasil').count(), 'cara sama ditolak'); g.wait_for_timeout(1500); bayar((R1,) * 6, (R5, R5), ayat=('6 keping RM1 ialah RM6', '2 keping RM5 ialah RM10'))
    elif s == 'bLima': lebih(20); ok(k('.jm').inner_text() == '20 sen', 'terlebih ditolak'); bayar((10, 5), (10, 10, 10, 5), (5,) * 7, ayat=('1 keping 20 sen, 1 keping 10 sen dan 1 keping 5 sen ialah 35 sen',))
    elif s == 'bCuba':
        d = lambda *v: [k(f'.kkn [data-d="{x}"]').click() for x in v]
        d(5); ok('?' in teks(), 'RM5 ditolak'); d(4); ok('4 keping RM1 ialah RM4' in teks(), 'RM4'); g.wait_for_timeout(2700); d(2); ok(teks().count('?') == 2, '2 keping RM5 ditolak'); d(1, 4); g.wait_for_timeout(2700); d(1, 3); ok('?' in teks(), '80 sen ditolak'); d(2); ok(not selesai(), 'belum'); g.wait_for_timeout(2700); d(3, 5); ok('3 keping 20 sen dan 5 keping 5 sen ialah 85 sen' in teks(), 'cara lain diterima')
    elif s == 'tMesin': bayar((R1,) * 5, (R5, R5), (R5,) + (R1,) * 5, (20, 20, 10), ayat=('1 keping RM5 sama dengan 5 keping RM1', '1 keping RM10 sama dengan 2 keping RM5', '1 keping RM10 sama dengan 1 keping RM5 dan 5 keping RM1', '1 keping 50 sen sama dengan 2 keping 20 sen dan 1 keping 10 sen'))
    elif s == 'tCuba': bayar((5,) * 10, (10, 10), (5,) * 4, ayat=('10 keping 5 sen', '2 keping 10 sen', '4 keping 5 sen'))
    elif s == 'tPadan': padan(4)
    elif s == 'dKertas2': banding(g, k, teks, selesai, ok, s, (L, 'RM10 lebih daripada RM7'), (T, 'RM4 kurang daripada RM5'), (S, 'RM10 sama dengan RM10'))
    elif s == 'dSyiling': banding(g, k, teks, selesai, ok, s, (T, '20 sen kurang daripada 40 sen'), (L, '60 sen lebih daripada 30 sen'), (S, '90 sen sama dengan 90 sen'))
    elif s == 'dCuba': pilih(L, T, r=('80 sen lebih daripada 30 sen', 'RM6 kurang daripada RM9'))
    elif s == 'cKaripap': bayar((50, 20), (20, 20, 20, 10), ayat=('1 keping 50 sen dan 1 keping 20 sen ialah 70 sen',))
    elif s == 'cLim': pilih('Lim', r=('60 sen lebih daripada 40 sen',))
    elif s == 'cPerlu': asing(6)
    elif s == 'cSimpan': k('.wn').nth(2).click(); ok('Simpan RM1, tinggal RM4' in teks() and k('.wn').count() == 4, 'RM5 - RM1')
    else: return False
    return True
def banding(g, k, teks, selesai, ok, s, *Q):
    k(f'.kad:not([data-v="{Q[0][0]}"])').first.click(); ok(k('.nl0').first.inner_text() == '?', s + ': salah ditolak')
    for j, (v, r) in enumerate(Q):
        k(f'.kad[data-v="{v}"]').click(); ok(r in teks(), f'{s}: {r} | {teks()}')
        if j < len(Q) - 1: ok(not selesai(), s); g.wait_for_timeout(2600)
def awal(E, ok):
    ok(E("[sb(100), sb(1000), sb(85, 1), sb(100, 1), tl(600), tl(70, 1)]") == ['satu ringgit', 'sepuluh ringgit', 'lapan puluh lima sen', 'seratus sen', 'RM6', '70 sen'], 'sebut dan tulis')
    ok(E("keping([500,100,100,100])") == '1 keping RM5 dan 3 keping RM1' and E("keping([50,10,5])") == '1 keping 50 sen, 1 keping 10 sen dan 1 keping 5 sen', 'ayat keping')
    ok(E("[bz([100,100],[500,500]), bz([10,10],[20]), bz([80],[30])]") == ['kurang daripada', 'sama dengan', 'lebih daripada'], 'banding')
    ok(E("Object.values(A).every(a => a.tj.replace('Ingat!','').split(' ').length <= 4 && a.c.split(' ').length <= 5)"), 'tajuk dan arahan pendek')
uji('t1-wang', jawab, awal)
