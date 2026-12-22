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
    def semua(q):
        for j in range(k(q).count()): k(q).nth(j).click()
    if s == 'jGelung':
        semua('.glg'); T = [x.replace('\n', ' ') for x in k('.glg').all_inner_texts()]; ok(T[0] == '0000 12:00 tgh. malam' and T[5] == '0500 5:00 a.m.' and T[23] == '1200 12:00 tgh. hari' and T[12] == '2300 11:00 p.m.', T)
    elif s == 'jSebut': semua('.sebut'); ok('Jam 0040' in teks() and 'jam sifar empat puluh' in teks() and 'jam tujuh belas tiga belas' in teks(), 'sebutan')
    elif s == 'jGaris':
        k('.kad[data-v="12:40 a.m."]').click(); ok(k('.gm rect[fill="#C9F2C2"]').count() == 0, 'waktu salah')
        for v in ('11:30 a.m.', 'Jam 1200', '12:40 p.m.'): k(f'.kad[data-v="{v}"]').click()
    elif s == 'jCuba': soal('Jam 2230', 'Jam 0010', '2:50 p.m.', '12:05 a.m.', '11:59 p.m.')
    elif s == 'tBola': [k('#ps').click() for _ in range(9)]; ok('10:50' in teks() and '45 minit' in teks(), 'tempoh 45 minit')
    elif s == 'tCuba': soal('Pertandingan lagu', '2 jam', '9 jam 30 minit', '5 jam 30 minit')
    elif s == 'aMelaka': soal('100 km', 'lebih kurang 1 jam')
    elif s == 'aCuba': soal('lebih kurang 2 jam 30 minit', 'hampir 35 jam', 'lebih kurang 50 minit', 'lebih kurang 30 minit')
    elif s == 'kUnit':
        [k('#tb').click() for _ in range(10)]; ok('10 dekad = 100 tahun = 1 abad' in teks() and not selesai(), 'abad'); g.wait_for_timeout(2300)
        [k('#tb').click() for _ in range(10)]; ok('10 abad = 1 000 tahun = 1 alaf' in teks(), 'alaf')
    elif s == 'kMinggu': [k('#tb').click() for _ in range(4)]; ok('4 minggu = 28 hari' in teks(), '28 hari')
    elif s == 'kPadan':
        k('.a').first.click(); k('.b[data-n="1"]').click(); ok(not k('.a.ok').count(), 'padanan salah')
        for n in range(5): k(f'.a[data-n="{n}"]').click(); k(f'.b[data-n="{n}"]').click()
        for x in ('4 hari 4 jam', '10 minggu 4 hari', '7 tahun 2 bulan', '6 dekad 7 tahun', '1 abad 42 tahun'): ok(x in teks(), x)
    elif s == 'aCuba2': tulis('5' + '2' + '7' + '1' + '8', '8' + '1' + '2' + '1' + '6' + '3' + '1', '8' + '0' + '1' + '1' + '1' + '1')
    elif s == 'bKad':
        pilih = lambda v: [k(f'.kdk[data-i="{i}"]').click() for i in v]
        pilih((0, 2, 3, 1)); ok(not k('.ada .hrg').count(), 'ayat salah ditolak'); [k(f'.slb[data-j="{j}"]').click() for j in range(4)]
        for v in ((1, 3, 2, 0), (1, 2, 3, 0), (1, 0, 2, 3)): pilih(v); g.wait_for_timeout(1300)
    elif s == 'bCuba': tulis('025', '52', '81')
    elif s == 'dAkal': soal('9', '7', '1 abad 89 tahun')
    elif s == 'dCuba': tulis('8121', '712', '4563')
    elif s == 'gSalah': k('.duel').nth(0).click(); ok(not selesai(), 'cara salah'); k('.duel').nth(1).click()
    elif s == 'gCuba': soal('5 hari 7 jam', '3 tahun 2 bulan', '1 hari 12 jam', '21')
    elif s == 'sKod':
        semua('.kkd'); ok(''.join(k('.hf').all_inner_texts()) == 'SAYANGIMALAYSIAKU', 'kata kunci'); [ok(x in teks(), x) for x in ('1 tahun 11 bulan', '2 jam 50 minit', '18 tahun', '9 tahun 10 bulan', '8 minggu 6 hari', '17 hari 16 jam', '5 abad 16 tahun', '3 jam 25 minit', '4 minggu 2 hari')]
    elif s == 'sPulau': soal('12:45 p.m.', '2:45 p.m.', '3 jam')
    elif s == 'sCuba': soal('1 minggu 5 hari', '170 jam', '11 bulan')
    else: return False
    return True
def awal(E, ok):
    H = 'HJ WH TB DT AT JM'.split()
    for x, a in (('tambah(HJ,v2(HJ,3,4),v2(HJ,2,9),v2(HJ,1,12))', '7 hari 1 jam'), ('tambah(WH,v2(WH,4,5),6,v2(WH,2,4))', '8 minggu 1 hari'), ('tambah(TB,v2(TB,1,9),v2(TB,3,4))', '5 tahun 1 bulan'), ('tambah(DT,v2(DT,5,4),v2(DT,2,9),42)', '12 dekad 5 tahun'), ('tambah(AT,126,92,110)', '3 abad 28 tahun'),
                 ('tolak(HJ,v2(HJ,6),v2(HJ,3,4))', '2 hari 20 jam'), ('tolak(WH,v2(WH,5,2),6)', '4 minggu 3 hari'), ('tolak(TB,v2(TB,10,7),v2(TB,1,9))', '8 tahun 10 bulan'), ('tolak(AT,v2(AT,3,20),v2(AT,1,36))', '1 abad 84 tahun'), ('tolak(JM,jm(17,0),jm(7,30))', '9 jam 30 minit'), ('tolak(JM,jm(13,10),jm(10,35))', '2 jam 35 minit'), ('tolak(WH,v2(WH,21,4),v2(WH,18,6))', '2 minggu 5 hari'),
                 ('darab(DT,v2(DT,3,7),10)', '37 dekad'), ('darab(HJ,v2(HJ,2,8),3)', '7 hari'), ('bahagi(HJ,v2(HJ,12,9),3)', '4 hari 3 jam'), ('bahagi(WH,v2(WH,10),7)', '1 minggu 3 hari'), ('bahagi(TB,v2(TB,9,4),7)', '1 tahun 4 bulan'), ('bahagi(AT,v2(AT,21,12),6)', '3 abad 52 tahun'), ('bahagi(TB,v2(TB,47,1),5)', '9 tahun 5 bulan')):
        U = x[x.index('(') + 1:].split(',')[0]; ok(E(f'S1({x}.hasil,{U})') == a, x)
        # digit yang dilukis pada baris jawapan mesti sama dengan jawapan
        d = E(x + ".S.filter(s=>s.d!==undefined).map(s=>s.d).join('')"); n = [w for w in a.split() if w.isdigit()]
        if len(n) == 1: n.append('0')
        if x.startswith('tolak'): ok(int(d[::-1]) == int(n[0] + n[1].zfill(2 if U == 'JM' else 1)), f'digit {x} {d}')
        elif x.startswith('bahagi'): ok(d == ''.join(n), f'digit {x} {d}')
        else: ok(d.endswith(n[1][::-1] + n[0][::-1]), f'digit {x} {d}')
    ok(E("tukarB(172,12,'tahun','bulan').hasil>14") and E("tukarB(180,24,'hari','jam').svg.match(/>hari<.text>/g).length===1&&tukarB(180,24,'hari','jam').svg.match(/>jam<.text>/g).length===2"), 'unit hasil bahagi')
    for t, a in (('12:40 a.m.', (0, 40)), ('12:10 p.m.', (12, 10)), ('11:59 p.m.', (23, 59)), ('6:05 p.m.', (18, 5))): ok(E(f'k12({a[0]},{a[1]})') == t, t)
    ok(E('new Date(2020,2,1).getDay()') == 0, '1 Mac 2020 hari Ahad')
uji('t4-masa', jawab, awal)
