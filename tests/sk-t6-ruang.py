from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' ')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def isi(*v):
        k(f'.isr:not([data-v="{v[0]}"])').first.click(); ok(k('.kos.kini').count() == 1 and k('.kos').count() == len(v), s + ': salah ditolak')
        for x in v: k(f'.isr[data-v="{x}"]').click()
    def bucu(v):
        for i in v: k(f'.bcu[data-i="{i}"]').click()
    if s in ('a50', 'a90', 'a108'): return False
    if s == 'aSkala': soal('Skala dalam', 'Skala luar', '40°', '130°')
    elif s == 'aBina':
        k('#smk').click(); ok(not k('.hrg').count(), 'sudut salah ditolak'); d = 90
        for q in (40, 68, 115, 174):
            while d != q:
                v = 10 if q - d >= 10 else -10 if d - q >= 10 else 1 if q > d else -1; k(f'.gr[data-v="{v}"]').click(); d += v
            k('#smk').click(); g.wait_for_timeout(1300)
    elif s == 'aJenis':
        k('.asb').nth(1).click(); ok(not k('.asb span').count(), 'jenis salah ditolak')
        for x in '012020': k('.asb').nth(int(x)).click()
    elif s == 'pAlat':
        for j in range(4): k('.alt2').nth(j).click()
    elif s == 'pSama':
        k('.tg2[data-p="7,5"]').click(); ok(k('.lgi').count() == 1, 'titik salah ditolak')
        k('.tg2[data-p="7,6"]').click(); k('.tg2[data-p="2,6"]').click()
    elif s == 'pHeksa2':
        for _ in range(5): ok(not selesai(), 'belum enam'); k('#tmb1').click()
    elif s == 'pHepta': bucu([2, 5]); ok('0 sisi' in teks(), 'bucu bukan sebelah ditolak'); bucu([3, 4, 5, 6, 0, 1, 2]); ok('128.5°' in teks(), 'heptagon')
    elif s == 'kBaca': soal('90°', '108°', '120°', '135°')
    elif s == 'kLabel': bucu([1, 0, 2, 3, 5, 4])
    elif s == 'kTambah':
        for _ in range(5): k('#tmb1').click()
        ok('8 sisi, setiap sudut 135°' in teks(), 'oktagon')
    elif s == 'kJadual':
        for j in range(6): k('.bk').nth(j).click()
        ok(k('.bk').all_inner_texts() == ['60°', '90°', '108°', '120°', '128.5°', '135°'], 'jadual sudut')
    elif s == 'kTeka':
        k('.kad[data-n="7"]').click(); ok(not k('.kad.ok').count(), 'poligon salah ditolak')
        for n in (5, 3, 8, 4, 6): k(f'.kad[data-n="{n}"]').click(); g.wait_for_timeout(1300)
    elif s == 'kCerdas': isi('heksagon', 'oktagon')
    elif s == 'cJejari': bucu(range(6))
    elif s == 'cDua':
        for v in (1, 1, 0, 1, 1, 0, -1): 
            if v: k(f'.btg[data-d="{v}"]').click()
            else: g.wait_for_timeout(1600)
    elif s == 'cLabel': isi('pusat bulatan', 'diameter', 'jejari', 'lilitan bulatan')
    elif s == 'cMana': soal('jejari', 'bukan kedua-duanya', 'diameter', 'bukan kedua-duanya')
    elif s == 'cAyat': isi('titik', 'lengkung', 'Jejari', 'Diameter')
    elif s == 'cCuba': soal('7 cm', '5 cm', '4 cm', '9.4 cm')
    elif s == 'lPutar':
        for _ in range(6): ok(not selesai(), 'belum satu pusingan'); k('#grk').click()
    elif s == 'lPilih':
        k('#lks').click(); ok(not k('.hrg').count(), 'jejari salah ditolak')
        for n in (3, 5, 8):
            for _ in range(n - 1): k('.gr[data-v="1"]').click()
            k('#lks').click(); g.wait_for_timeout(1600)
    elif s == 'lSusun':
        k('.ssn[data-i="2"]').click(); ok(not k('.ssn.ok').count(), 'turutan salah ditolak')
        for i in range(4): k(f'.ssn[data-i="{i}"]').click()
    elif s == 'sCuba': soal('16 cm', 'Muat', '135°', '28 cm × 28 cm')
    else: return False
    return True
def awal(E, ok):
    for n, d in ((3, 60), (4, 90), (5, 108), (6, 120), (7, 128.6), (8, 135)): # setiap poligon yang dilukis memang sekata
        ok(E(f"(()=>{{const A=polA({n},200);return A.every((p,i)=>{{const q=A[(i+1)%{n}];return Math.abs(Math.hypot(p[0]-q[0],p[1]-q[1])-200)<.01&&Math.abs(darjah(A,i)-{d})<.05}})}})()"), f'poligon sekata {n}')
    ok({'6.1.1', '6.1.2', '6.2.1', '6.2.2', '6.3.1'} == set(E('Object.values(A).map(a=>a.sp)')), 'semua SP')
uji('t6-ruang', jawab, awal)
