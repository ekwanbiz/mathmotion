from sk_rangka import uji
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
    def buka(*v):
        for j in range(k('.bk').count()): k('.bk').nth(j).click()
        ok(k('.bk').all_inner_texts() == list(v), f'{s}: {k(".bk").all_inner_texts()}')
    def isi(*v):
        k(f'.isr:not([data-v="{v[0]}"])').first.click(); ok(k('.kos.kini').count() == 1 and k('.kos').count() == len(v), s + ': salah ditolak')
        for x in v: k(f'.isr[data-v="{x}"]:not([disabled])').first.click()
    def asing(v):
        k('.asb').nth(1 - int(v[0])).click(); ok(not k('.asb span').count(), s + ': kumpulan salah ditolak')
        for x in v: k('.asb').nth(int(x)).click()
    if s == 'zBumi':
        ok('Kuala Lumpur\nmalam' in teks(), 'KL malam dahulu')
        for _ in range(3): ok(not selesai(), 'belum siang'); k('#ptr').click()
        ok('Kuala Lumpur\nsiang' in teks(), 'KL siang')
    elif s == 'zGerak':
        ok(all(x in k('.jlr').text_content() for x in ('8:12 p.m.', '2:12 a.m.', '10:12 a.m.', '11:12 a.m.')), 'waktu hlm 143')
        for i in (1, 1, 0, 1): k('.tt').nth(i).click()
        ok(all(x in k('.jlr').text_content() for x in ('10:12 p.m.', '4:12 a.m.', '12:12 p.m.', '1:12 p.m.')), 'tambah 2 jam')
    elif s == 'zLetak':
        k('.zk[data-z="-8"]').click(); ok('Kuala Lumpur' in k('.hasil').inner_text(), 'zon salah ditolak')
        for z in (8, 3, -3, -6, 9): k(f'.zk[data-z="{z}"]').click()
    elif s == 'zAwal': asing('10101')
    elif s == 'zNegara':
        for j in range(4): k('.nga').nth(j).click()
    elif s == 'zKata': isi('zon', 'lewat', 'Greenwich', 'jam')
    elif s == 'bLangkah':
        for n in (1, 3, 6):
            for _ in range(n): k('#lpt').click()
            g.wait_for_timeout(1900)
        ok(all(x in teks() for x in ('Tokyo: 1 jam', 'Mekah: 3 jam', 'Greenwich: 6 jam', '14 jam')), 'lompatan')
    elif s == 'bUji': isi('3 jam', '7 jam', '2 jam', '3 jam', '7 jam')
    elif s == 'bCuba': soal('4 jam', '1 jam', '6 jam', '15 jam')
    elif s == 'bTulis': tulis('005', '033')
    elif s == 'wAsing': asing('101001')
    elif s == 'wJam':
        k('#smk').click(); ok(not k('.hrg').count(), 'waktu salah ditolak')
        for n in (1, -5, 2, -7):
            for _ in range(abs(n)): k('.pj').nth(1 if n > 0 else 0).click()
            k('#smk').click(); g.wait_for_timeout(1600)
        ok(all(x in teks() for x in ('Osaka Jam 1000', 'Riyadh Jam 0400', 'Brisbane Jam 1100', 'London (Jun) Jam 0200')), 'jam dunia')
    elif s == 'wPQ': buka('Jam 1210', 'Jam 1710', '5 jam')
    elif s == 'wCuba': soal('10:50 a.m.', 'Jam 0850', '7:30 a.m.', 'Jam 2300')
    elif s == 'mJohari':
        for i in range(7): ok(not selesai(), 'belum'); k('#lpt').click()
        ok('6:15 a.m., 11 Jun' in teks(), 'Putrajaya')
    elif s == 'mBola': buka('Jam 2045', 'Jam 1945', 'Jam 2145', 'Jam 1915')
    elif s == 'mCuba': soal('10:30 a.m., 5 Jun', 'Jam 2100', 'Jam 1835', 'Jam 1200')
    else: return False
    return True
def awal(E, ok):
    for a, o, b, h in ((1707, '-', 1607, 100), (1707, '-', 1507, 200), (1135, '-', 435, 700), (1523, '-', 1023, 500), (1415, '-', 1045, 330), (2200, '-', 500, 1700), (924, '-', 130, 754), (1545, '-', 1045, 500), (2045, '-', 130, 1915), (930, '-', 700, 230), (230, '+', 40, 310), (1000, '-', 130, 830), (2005, '-', 130, 1835)):
        m = lambda x: x // 100 * 60 + x % 100
        x = f"kJam({m(a)},'{'−' if o == '-' else '+'}',{m(b)},1)"
        ok(E(x + '.hasil') == m(h) and E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).reverse().join('')") == f'{h:04d}', f'{a} {o} {b}')
    ok({'4.1.1', '4.1.2', '4.2.1'} == set(E('Object.values(A).map(a=>a.sp)')), 'semua SP')
uji('t6-masa', jawab, awal)
