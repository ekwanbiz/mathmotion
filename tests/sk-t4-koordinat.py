from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    titik = lambda *p: [k(f'.ttk[data-p="{x}"]').click() for x in p]
    if s == 'kFeri':
        titik('5,4'); ok(not k('.snr .hasil').count(), 'feri salah ditolak'); titik('2,6', '4,0', '3,3', '5,4', '0,3'); ok('Feri S (0, 3)' in teks(), 'lima feri')
    elif s == 'kTulis':
        n = lambda v: k(f'.kkn .bt[data-v="{v}"]').click()
        n(4); ok(k('.ktk').count() == 2, 'x dan y tertukar ditolak')
        for x, y in ((5, 4), (2, 3), (0, 6), (6, 0)): n(x); n(y); ok(f'({x}, {y})' in teks(), f'koordinat {x},{y}'); g.wait_for_timeout(1400)
    elif s == 'kCuba': soal('paksi-x', '(0, 2)', '(4, 2)', 'gambar', 'bunga')
    elif s == 'tTekan': titik('5,0'); ok(not k('.snr .hasil').count(), 'terbalik ditolak'); titik('0,5', '3,0', '1,3', '4,4'); ok('U (4, 4)' in teks(), 'empat titik')
    elif s == 'tSegi':
        titik('1,5'); ok(not k('.tt circle').count(), 'titik salah ditolak'); titik('1,1', '5,1', '3,6'); ok('segi tiga sama kaki' in teks() and k('.tt polygon').count() == 1, 'segi tiga')
    elif s == 'tPeta': soal('(1, 4)', '(4, 3)', '(2, 0)', 'lapangan terbang', 'bukit')
    elif s == 'nBuku':
        for j in range(3): k('button.brb').nth(j).click()
        ok(k('.nj').all_inner_texts() == ['1 : 4', '1 : 6', '1 : 5'], 'nisbah buku')
    elif s == 'nBetik': k('.kad[data-v="Betul"]').click(); ok(not selesai(), 'jawapan salah ditolak'); k('.kad[data-v="Tidak betul"]').click(); ok('1 : 1' in teks().split('\n')[-1], 'dibetulkan')
    elif s == 'nCuba': soal('1 : 8', '1 : 4', '1 : 10', '1 : 100', '1 : 1 000')
    elif s == 'dCuba': soal('RM10.50', 'RM1 190', '2 380 mℓ', '256 cm', '10 kotak')
    elif s == 'mElektrik':
        b = lambda *i: [k(f'.brs[data-i="{x}"]').click() for x in i]
        b(1, 3); ok('RM1 970' in teks() and not selesai(), 'RM1 970 ditolak'); g.wait_for_timeout(1900); b(3, 4); ok('RM2 020' in teks() and '(4, 2)' in teks() and '(5, 4)' in teks(), 'peti sejuk dan pemanas air')
    elif s == 'mTeksi': k('.brs[data-i="0"]').click(); k('.brs[data-i="1"]').click(); ok('(6, 2)' in teks() and '(5, 6)' in teks(), 'restoran dan muzium')
    elif s == 'mKedai': titik('2,0'); ok(not k('.on').count(), 'bola ditolak'); titik('0,2', '3,5', '2,3'); ok('RM50.30' in teks(), 'RM50.30')
    elif s == 'mCuba': soal('1 : 3', '400 km', '242 biji', '6 kg', '1 : 4')
    else: return False
    return True
def awal(E, ok):
    J = "o=>o.S.map(s=>s.d).reverse().join('')"
    ok(E("[bahagi(RS,1400,10).hasil,bahagi(RS,840,6).hasil,bahagi(RS,540,6).hasil,bahagi(RS,480,4).hasil,bahagi(RS,260,2).hasil,bahagi(RS,330,3).hasil].join()") == '140,140,90,120,130,110', 'harga seunit')
    ok(E("bahagi(RS,540,6).S.map(s=>s.d).join('')") == '090', 'RM0.90 bermula dengan 0')
    ok(E("bahagi(RS,1400,10).S.map(s=>s.d).join('')") == '140' and E("bahagi(un(''),360,5).S.map(s=>s.d).join('')") == '72', 'digit hasil bahagi')
    ok(E("[darab(RS,90,9).hasil,darab(un(''),35,5).hasil,darab(un(''),72,3).hasil,darab2(RS,120,12).hasil,darab2(RS,130,12).hasil,darab2(RS,110,12).hasil,tambah(RS,2400,1780,850).hasil].join()") == '810,175,216,1440,1560,1320,5030', 'darab dan tambah')
    ok(E("(()=>{const G=satah(6,6,56);return [0,1,2,3,4,5,6].every(i=>G.X(i)-G.X(0)===56*i&&G.Y(0)-G.Y(i)===56*i)})()"), 'jarak grid sama')
    ok(E("Object.values(FERI).join('|')") == '2,6|5,4|3,3|0,3|4,0', 'kedudukan feri')
uji('t4-koordinat', jawab, awal)
