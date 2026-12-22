from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    bil = lambda: [x.inner_text().strip() for x in k('.bl').all()]
    simbol = lambda: g.evaluate("[...document.querySelectorAll('#pentas td[data-b]')].map(t => t.querySelectorAll('.sbl').length)")
    def pilih(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def bina(*v):
        k('#smk').click(); ok(not selesai() and k('.jd tr.kini').count() == 1, 'kosong ditolak')
        for j, n in enumerate(v):
            [k('[data-t="1"]').click() for _ in range(n)]
            if j == 0: k('[data-t="-1"]').click(); k('#smk').click(); ok(k('#smk').count() == 1, 'kurang ditolak'); k('[data-t="1"]').click()
            k('#smk').click()
        ok(simbol() == list(v), 'bilangan simbol')
    if s == 'aKira':
        for i in range(15): ok(not selesai(), 'belum habis'); k('.tk').nth(i).focus(); g.keyboard.press('Enter'); g.keyboard.press('Enter')
        ok(bil() == ['3', '5', '7'], 'alat 3, 5, 7')
    elif s == 'aBina':
        for j, n in enumerate((4, 6, 9)):
            k('#smk').click(); ok(not selesai(), 'kosong ditolak'); [k('[data-t="1"]').click() for _ in range(n + 1)]; k('#smk').click(); ok(k('#smk').count() == 1, 'terlebih ditolak'); k('[data-t="-1"]').click(); k('#smk').click()
            if j < 2: g.wait_for_timeout(1900)
    elif s == 'aBaca': pilih(5, 3, 8, 10)
    elif s == 'aAsing':
        k('.rk[data-k="pemadam"]').click(); ok(not k('.rk span svg').count(), 'bekas salah ditolak')
        for x in 'pensel pengasah pensel pemadam pensel pengasah pensel pemadam pensel pengasah pensel pemadam pengasah pensel pengasah pensel'.split(): k(f'.rk[data-k="{x}"]').click()
        ok(bil() == ['8', '5', '3'], 'pensel 8, pengasah 5, pemadam 3')
    elif s == 'aBaju': [k(f'.wb[data-k="{w}"]').click() for w in ('Merah', 'Biru', 'Hijau', 'Kuning')]; ok(bil() == ['8', '5', '7', '5'], 'baju 8, 5, 7, 5')
    elif s == 'aJantina': [k('.wb').nth(i).click() for i in (0, 1)]; ok(bil() == ['9', '16'], '9 lelaki, 16 perempuan')
    elif s == 'aRumah':
        [k(f'.wb[data-k="{w}"]').click() for w in ('Merah', 'Biru', 'Biru')]; k('#pd').click(); ok(bil() == ['1', '1', '', ''], 'padam satu')
        [k('.wb[data-k="Hijau"]').click() for _ in range(7)]; ok(not selesai(), 'baru 9'); k('.wb[data-k="Kuning"]').click(); ok('10 murid' in teks(), '10 murid')
    elif s == 'bBina': bina(3, 5, 7)
    elif s == 'bSatu': [k('#tb').click() for _ in range(5)]; ok('5 simbol: 5 biji' in teks(), '5')
    elif s == 'bBuah': ok(simbol() == [4, 8, 2, 6], 'simbol buah'); pilih(1, 4, 6, 8)
    elif s == 'cPek': [k('#tb').click() for _ in range(3)]; ok('3 simbol: 30 biji' in teks(), '30')
    elif s == 'cBina': bina(3, 3, 1, 2)
    elif s == 'cBeza': pilih(3, 30, 4, 50)
    elif s == 'cBuku': ok(simbol() == [1, 2, 4], 'simbol buku'); pilih(10, 20, 40)
    elif s == 'dKereta': ok(simbol() == [3, 5, 4, 2], 'simbol kereta'); pilih(4, 3, 'Kelabu', 4)
    elif s == 'dTekan':
        t = lambda n: k(f'td[data-b="{n}"]').click(); t('Biru'); ok(not k('td.kini').count(), 'salah ditolak')
        for j, n in enumerate(('Hitam', 'Merah', 'Biru')):
            t(n); ok(k('td.kini').count() == 1, n)
            if j < 2: g.wait_for_timeout(2100)
    elif s == 'dMakan': ok(simbol() == [5, 2, 1, 2], 'simbol makanan'); pilih('Nasi lemak', 50, 'Sandwic', 100)
    elif s == 'dBetul': pilih('Betul', 'Salah', 'Betul')
    elif s == 'dBunga': ok(simbol() == [6, 8, 4], 'simbol bunga'); pilih(1, 3, 8, 'Matahari')
    elif s == 'dWang': ok(simbol() == [2, 3, 5], 'simbol wang'); pilih('RM20', 'Sarah', 'RM20')
    elif s == 'eKira':
        ok(k('.bs').count() == 17, '8 + 9'); 
        for i in range(17): ok(not selesai(), 'belum habis'); k('.bs').nth(i).click(); k('.bs').nth(i).click()
        ok('17 markah' in teks(), '17')
    elif s == 'eBumi': ok(simbol() == [3, 2, 2, 3], 'simbol kelas'); pilih('sama banyak', 10, 40)
    elif s == 'eCara': ok(simbol() == [9, 4, 7, 5], 'simbol cara'); pilih(4, 20)
    elif s == 'eWarna': ok(simbol() == [2, 3, 1, 4], 'simbol warna'); pilih(50, 10)
    elif s == 'eKelas':
        k('.wb').nth(1).click(); k('#pd').click(); ok(simbol() == [0, 0, 0, 0], 'padam satu')
        for i in (0, 0, 0, 0, 1, 1, 2, 2, 2, 3): ok(not selesai(), 'belum 10'); k('.wb').nth(i).click()
        ok(simbol() == [4, 2, 3, 1], 'undian')
    else: return False
    return True
def awal(E, ok):
    ok(E("KLS25.length") == 25, '25 murid'); ok(E("['M','B','H','K'].map(w => KLS25.filter(m => m[1] === w).length)") == [8, 5, 7, 5], 'warna baju')
    ok(E("['gelung','bola','kon'].map(a => AS.filter(x => x[0] === a).length)") == [3, 5, 7], 'alatan')
    ok(E("Array.from({length: 26}, (_, n) => (gundal(n).match(/<path/g) || []).length)") == list(range(26)), 'gundal = bilangan')
    ok(E("[nl('makan','Nasi lemak'), DT.makan.D.reduce((a, d) => a + d[1] * 10, 0), nl('wang','Sarah') - nl('wang','Alex'), nl('markah','Kumpulan B') + nl('markah','Kumpulan C'), nl('markah','Kumpulan A') + nl('markah','Kumpulan D'), nl('cara','Kereta') - nl('cara','Berjalan kaki'), nl('cara','Kereta') + nl('cara','Basikal') + nl('cara','Bas sekolah'), nl('warna','Hijau') + nl('warna','Kuning'), nl('warna','Merah') - nl('warna','Biru'), nl('kelas','Zuhal') - nl('kelas','Neptun')]") == [50, 100, 20, 11, 17, 4, 20, 50, 10, 10], 'jawapan dikira')
uji('t1-data', jawab, awal)
