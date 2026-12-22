from sk_rangka import uji
BLN = 'Januari Februari Mac April Mei Jun Julai Ogos September Oktober November Disember'.split()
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
    if s == 'wJadual': [k('.ak').nth(j).click() for j in range(6)]
    elif s == 'wPutar':
        t = lambda n, x: [k(f'[data-t="{x}"]').click() for _ in range(n)]
        k('#smk').click(); ok(not selesai(), 'waktu salah ditolak')
        t(2, 60); ok('8:00' in teks(), 'jam 8:00'); k('#smk').click(); g.wait_for_timeout(1600)
        b = k('.jmt').bounding_box(); x, y = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2; r = b['height'] * .3
        g.mouse.move(x, y - r); g.mouse.down(); g.mouse.move(x + r, y); g.mouse.move(x, y + r); g.mouse.up(); ok('8:30' in teks(), 'tarik jarum ke 8:30'); k('#smk').click(); g.wait_for_timeout(1600)
        t(5, -60); t(3, -5); ok('3:15' in teks(), 'jam 3:15'); k('#smk').click()
    elif s == 'wAtur': soal('8:50 pagi', 'Ucapan tetamu kehormat', 'Jamuan', '11:00 pagi')
    elif s == 'wKelas': soal('7:45 pagi', '10:15 pagi')
    elif s == 'kBulan':
        k('.kad[data-b="Mac"]').click(); ok(not k('.kad.ok').count(), 'bulan salah ditolak'); [k(f'.kad[data-b="{b}"]').click() for b in BLN]
    elif s == 'kMinggu':
        k('.kal [data-t="9"]').click(); ok(not k('.kal .on').count(), 'tarikh salah ditolak'); [k(f'.kal [data-t="{t}"]').click() for t in range(7, 14)]; ok('7 April Ahad' in teks().replace('\n', ' ') and '13 April Sabtu' in teks().replace('\n', ' '), 'hari April 2019')
    elif s == 'kBaca': soal('31 hari', 'Rabu', 'Isnin')
    elif s == 'kCari':
        k('.kal [data-t="27"]').click(); ok(not k('.kal .on').count(), 'tarikh salah'); k('.kal [data-t="28"]').click(); g.wait_for_timeout(2000); k('.kal [data-t="31"]').click(); ok('Selasa' in teks(), '31 Disember 2019 Selasa')
    elif s == 'pSaat': [k('#ps').click() for _ in range(12)]; ok('8:01' in teks() and '60 saat = 1 minit' in teks(), '60 saat')
    elif s == 'pBina': [k('#tb').click() for _ in range(6)]; ok('360 saat = 6 minit' in teks(), '360 saat')
    elif s == 'pCuba': soal('30 saat', '180 minit', '4 minit', '3 600 saat')
    elif s == 'aCuba': tulis('05', '546', '075016')
    elif s == 'tCuba': tulis('75', '512')
    elif s == 'gCuba': soal('59 minit', '49 saat', '39 minit 23 saat', '7 jam 18 minit')
    elif s == 'dCuba': tulis('481', '8461', '0482')
    elif s == 'bCuba': tulis('29', '819', '21')
    elif s == 'bPilih': soal('18 jam', '30 minit', '19 jam 27 minit')
    elif s == 'sReka':
        k('.kad[data-v="3"]').click(); ok(k('.kos').count() == 2, 'cerita salah ditolak')
        for v in ('9 jam 45 minit', '3'): k(f'.kad[data-v="{v}"]').click()
        g.wait_for_timeout(1600)
        for v in ('10 jam 50 minit', '5', '2 jam 10 minit'): k(f'.kad[data-v="{v}"]').click()
    elif s == 'sCuba': soal('15 minit', '6 jam 5 minit', '120 minit', '3 helai')
    else: return False
    return True
def awal(E, ok):
    for x, a in (('tambah(MT,jm(12,35),jm(20,25),jm(21,19)).hasil', 'jm(54,19)'), ('tolak(MT,jm(14,50),jm(12,30)).hasil', 'jm(2,20)'), ('tolak(JM,jm(7,5),jm(1,30)).hasil', 'jm(5,35)'), ('darab(MT,jm(9,12),3).hasil', 'jm(27,36)'), ('bahagi(MT,jm(56,32),4).hasil', 'jm(14,8)'), ('bahagi(JM,jm(7,56),7).hasil', 'jm(1,8)')): ok(E(f'{x}==={a}'), x)
    for x, a in (('tambah(MT,jm(12,35),jm(20,25),jm(21,19))', '97359145'), ('tolak(MT,jm(15,0),10)', '0541'), ('tolak(JM,jm(7,5),jm(1,30))', '535'), ('bahagi(MT,jm(56,32),4)', '148'), ('bahagi(JM,jm(5,45),5)', '19')): ok(E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).join('')") == a, 'digit ' + x)
    ok(E("[hariApa(1,4),hariApa(30,8),hariApa(31,11),adaHari(1)].join()") == 'Rabu,Isnin,Selasa,28', 'kalendar 2019')
uji('t3-masa', jawab, awal)
