from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    A4, T4, T3, B = 'segi empat sama', 'segi empat tepat', 'segi tiga', 'bulatan'; KN = ['sama', 'tepat', 'tiga', 'bulat']
    def pilih(*v, r=()):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(r): ok(r[j] in teks(), f'{s}: {r[j]}')
            if j < len(v) - 1: ok(not selesai(), s + ': belum habis'); g.wait_for_timeout(2100)
    def asing(n, tiap):
        b = k('.itm').first; x = b.get_attribute('data-k'); b.click(); k(f'.bk:not([data-k="{x}"])').first.click(); ok(k('.itm').count() == n, s + ': kotak salah ditolak')
        for _ in range(n): b = k('.itm').first; x = b.get_attribute('data-k'); b.click(); k(f'.bk[data-k="{x}"]').click()
        for j in range(k('.bk').count()): ok(k('.bk').nth(j).locator('svg').count() == tiap, f'{s}: {tiap} setiap kotak')
    def isiP(*v):
        k(f'.kad:not([data-v="{v[0][0]}"])').first.click(); ok(not k('.isi').count(), s + ': bentuk salah ditolak')
        for j, x in enumerate(v):
            for i in x: k(f'.kad[data-v="{i}"]').click()
            ok(not k('.kos').count(), s + ': penuh')
            if j < len(v) - 1: ok(not selesai(), s); g.wait_for_timeout(2100)
    if s == 'kSuluh': [k('.gl').nth(j).click() for j in range(4)]; ok(all(x in teks() for x in (A4, T4, T3, B)), 'empat nama')
    elif s == 'oBenda': pilih(B, T4, T3, A4, T4, B, r=('Jam: bulatan', 'Pintu: segi empat tepat', 'Bendera: segi tiga', 'Jubin: segi empat sama', 'Sampul surat: segi empat tepat', 'Pinggan: bulatan'))
    elif s == 'oCari':
        k('.itm[data-k="sama"]').first.click(); ok(not k('.itm.ok').count(), 'bentuk salah ditolak'); [k('.itm[data-k="tiga"]').nth(j).click() for j in range(5)]; ok('Ada 5 segi tiga' in teks(), '5 segi tiga'); g.wait_for_timeout(2100); [k('.itm[data-k="sama"]').nth(j).click() for j in range(3)]; ok('Ada 3 segi empat sama' in teks(), '3 segi empat sama')
    elif s == 'oJadual':
        k('.kkn [data-d="3"]').click(); ok(not k('.jd .isi').count(), 'salah ditolak'); [k(f'.kkn [data-d="{d}"]').click() for d in (4, 4, 3, 1, 4, 4, 3, 0)]; ok('Tiada' in teks() and '1 melengkung' in teks(), 'jadual')
    elif s == 'oCuba': pilih('tiga', 'sama', 'bulat', r=('Saya segi tiga', 'Saya segi empat sama', 'Saya bulatan'))
    elif s == 'lSaiz': asing(8, 4)
    elif s in ('lWarna', 'lCuba'): asing(8, 2)
    elif s == 'lKumpulan': pilih('A', 'B')
    elif s == 'sSambung': isiP((0,), (1,), (1, 2))
    elif s == 'sHilang': isiP((1,), (1,), (0, 2))
    elif s == 'sCuba': isiP((0, 0, 1), (2, 0, 1), (0, 2, 2))
    elif s == 'sBina':
        ok(k('#ulg').is_disabled(), 'perlu sekurang-kurangnya dua'); k('.kad[data-v="0"]').click(); k('.kad[data-v="0"]').click(); ok(k('#ulg').is_disabled(), 'dua yang sama bukan pola'); k('#bt0').click(); [k(f'.kad[data-v="{x}"]').click() for x in (0, 3, 2)]; k('#ulg').click(); ok(k('.pola svg').count() == 9, '3 bentuk x 3')
    elif s == 'aRumah':
        k('.hit[data-k="bulat"]').click(); ok(k('.jd td[data-r="0"]').inner_text() == '?', 'bentuk salah ditolak')
        for j, x in enumerate(KN):
            for i in [k(f'.hit[data-k="{x}"]').nth(z).get_attribute('data-i') for z in range(k(f'.hit[data-k="{x}"]').count())]: k(f'.hit[data-i="{i}"] :is(path,circle)').first.click(position=None if x != 'tepat' else g.evaluate("i=>{const e=document.querySelector(`.hit[data-i='${i}'] path`).getBoundingClientRect();return {x:Math.max(2,Math.min(8,e.width*.2)),y:e.height*.5}}", i))
        ok([k(f'.jd td[data-r="{j}"]').inner_text() for j in range(4)] == ['4', '4', '5', '1'], 'rumah 4, 4, 5, 1')
    elif s == 'aGerabak': pilih(A4, B, T3, T4)
    elif s == 'aRoket': k('.kkn [data-d="3"]').click(); ok(not k('.jd .isi').count(), 'salah ditolak'); [k(f'.kkn [data-d="{d}"]').click() for d in (5, 0, 3, 8)]
    elif s == 'aIkan': k('.kad[data-v="tiga"]').click(); ok(not k('.kad.ok').count(), 'segi tiga ada pada ikan'); k('.kad[data-v="tepat"]').click(); ok(not selesai(), 'dua jawapan'); k('.kad[data-v="sama"]').click()
    elif s == 'aCantum':
        for j, x in enumerate(('sama', 'tepat', 'tiga', 'bulat')):
            k('#ctm').click()
            if not j: k('.kad[data-v="bulat"]').click(); ok(not k('.kad.ok').count(), 'salah ditolak')
            k(f'.kad[data-v="{x}"]').click()
            if j < 3: ok(not selesai(), s); g.wait_for_timeout(2100)
    elif s == 'aGambar':
        k('.kad[data-v="bulat"]').click()
        for x in g.evaluate('GB.istana.b.map(b => b.k)'): ok(not selesai(), s); k(f'.kad[data-v="{x}"]').click()
        ok('siap' in teks(), 'istana siap')
    else: return False
    return True
def awal(E, ok):
    K = ['sama', 'tepat', 'tiga', 'bulat']; ok(E('KN') == K, 'jenis')
    # bilangan bentuk ikut buku: robot dan rumah hlm 82, roket dan ikan hlm 83
    for n, v in (('robot', [2, 8, 1, 8]), ('rumah', [4, 4, 5, 1]), ('roket', [0, 3, 5, 8]), ('ikan', [0, 0, 4, 5]), ('gerabak', [3, 3, 1, 2])): ok(E(f"KN.map(k => kiraG('{n}', k))") == v, f'{n} {v}')
    ok(E("KN.map(k => blg(k))") == [[4, 4], [4, 4], [3, 3], [1, 0]], 'sisi dan bucu')
    ok(E("['tiga','siku','condong'].every(k => V[k].length === 3) && (([a,b,c,d]) => { const L = (p,q) => Math.hypot(p[0]-q[0],p[1]-q[1]); return L(a,b) === L(b,c) && L(b,c) === L(c,d); })(V.sama)"), 'segi empat sama betul-betul sama sisi')
    ok(E("PAPAN.length") == 12 and E("KN.every(k => PAPAN.filter(x => jns(x[0]) === k).length === 3) && Object.keys(WL).every(w => PAPAN.filter(x => x[1] === w).length === 3)"), 'papan: 3 setiap bentuk, 3 setiap warna')
    ok(E("PAPAN.filter(x => x[2]).length") == 4, '4 besar')
    ok(E("Object.values(A).every(a => a.tj.split(' ').length <= 3 && a.c.split(' ').length <= 5)"), 'tajuk dan arahan pendek')
uji('t1-ruang', jawab, awal)
