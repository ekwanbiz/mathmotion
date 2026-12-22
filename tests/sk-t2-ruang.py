from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def pilih(*v, tunggu=2100):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(tunggu)
    def lipat(n, kata):
        for j in range(n):
            ok(not k('.tny .hasil').count(), f'{s} {j}: belum dilipat'); k('#lp').click(); g.wait_for_timeout(1900); ok(kata in k('.tny').inner_text(), f'{s} {j}: {kata}')
            if j < n - 1: ok(not selesai(), s + ': belum habis'); k('#lp').click()
    def semua(q, n):
        for j in range(n): ok(not selesai(), s + ': belum habis'); k(q).nth(j).click()
    if s == 'aBeza': pilih('besar permukaan')
    elif s == 'aLengkung': semua('.b3k', 2); ok(teks().count('1 permukaan melengkung') == 2 and '2 permukaan rata' in teks(), 'ciri silinder dan kon')
    elif s == 'aObjek': pilih('kubus', 'kuboid', 'silinder', 'kon', 'piramid')
    elif s == 'aCuba': pilih('kon', 'kuboid', 'silinder', 'piramid')
    elif s == 'bJadual': semua('.b3k', 5); ok(k('.b3k .bl').count() == 9, '9 baris bentuk asas')
    elif s == 'bKira': pilih(6, 4, 4, 2, 1)
    elif s == 'bCuba': pilih('kuboid', 'piramid', 'kubus', 'silinder', 'kon')
    elif s == 'cBuka': lipat(1, 'bentangan kubus')
    elif s == 'cKubus': lipat(3, 'kubus')
    elif s == 'cKuboid': lipat(2, 'kuboid')
    elif s == 'cPiramid': lipat(4, 'piramid')
    elif s == 'cKon': lipat(1, 'kon')
    elif s == 'cAdakah': pilih('Tidak', 'sisi melengkung')
    elif s in ('cSilinder', 'eRini'): lipat(1, 'silinder')
    elif s == 'cCuba': pilih('kubus', 'silinder', 'piramid', 'kon', 'kuboid', tunggu=3000); g.wait_for_timeout(1800)
    elif s == 'dJadual':
        k('.kad[data-v="bulatan"]').click(); ok('segi empat sama' not in k('.jr').inner_text(), 'salah ditolak')
        for v in ('segi empat sama', 4, 0, 'segi tiga', 0): k(f'.kad[data-v="{v}"]').click()
        ok(k('.jr td.kini').count() == 0, 'jadual lengkap')
    elif s == 'dCuba': pilih('segi tiga', 'bulatan', 'segi empat sama')
    elif s == 'dKira':
        for j in range(15):
            k('#tj').click()
            if j == 5: ok(k('.besar').inner_text() == '6' and not selesai(), '6 segi tiga')
        ok('6 segi tiga' in teks() and '9 segi empat' in teks(), '6 dan 9')
    elif s == 'dSurih': semua('.b3k', 3); ok('segi empat tepat' in teks(), 'tiga surihan')
    elif s == 'dTiga': pilih('piramid')
    elif s == 'dTitik':
        k('.ttk[data-v="C"]').click(); ok(k('.ttk circle[r="13"]').count() == 0, 'mesti ikut turutan')
        for j, (h, n) in enumerate((('ABC', 'segi tiga'), ('ABCD', 'segi empat tepat'), ('ABCD', 'segi empat sama'))):
            for x in h: k(f'.ttk[data-v="{x}"]').click()
            if not j: k('.kad[data-v="segi empat sama"]').click(); ok(not k('.tny .hasil').count(), 'nama salah ditolak')
            k(f'.kad[data-v="{n}"]').click()
            if j < 2: g.wait_for_timeout(2100)
    elif s == 'dPetak':
        tk = lambda *v: [k(f'.ttk[data-v="{x}"]').click() for x in v]
        tk('0,0', '4,0', '4,2', '0,2'); ok(not k('.tny .hasil').count(), 'segi empat tepat ditolak'); g.wait_for_timeout(1600)
        tk('1,1', '3,1', '3,3', '1,3'); ok('Segi empat sama' in k('.tny .hasil').inner_text(), 'segi empat sama diterima'); g.wait_for_timeout(2100)
        tk('0,0', '2,0', '2,2', '0,2'); ok(not k('.tny .hasil').count(), 'segi empat sama ditolak'); g.wait_for_timeout(1600)
        tk('0,0', '5,0', '5,2', '0,2'); g.wait_for_timeout(2100)
        tk('0,0', '2,2', '4,4'); ok(not k('.tny .hasil').count(), 'garis lurus ditolak'); g.wait_for_timeout(1600); tk('1,3', '3,0', '5,3')
    elif s == 'eSarjit': semua('.b3k', 2); ok('Tabung Sarjit bentuk kubus' in teks(), 'kubus')
    elif s == 'eLiza': semua('.b3k', 3); ok('Liza lukis bulatan' in teks(), 'bulatan')
    elif s == 'eCuba': pilih('kuboid', 'silinder')
    elif s == 'eTabung':
        k('#tb').click(); g.wait_for_timeout(1900); [k('#tb').click() for _ in range(6)]; ok('Tabung silinder siap' in teks(), 'tabung siap')
    else: return False
    return True
def awal(E, ok):
    for n, F, S, V in (('kubus', 6, 12, 8), ('kuboid', 6, 12, 8), ('piramid', 5, 8, 5)): ok(E(f'[BTK.{n}.F.length, sisi3(BTK.{n}).length, BTK.{n}.V.length]') == [F, S, V], n)
    # setiap bentangan betul-betul bertutup apabila dilipat
    ok(E('JR.kubus.map(N => bucuUnik(N))') == [8] * 3, 'bentangan kubus bertutup'); ok(E('JR.kuboid.map(N => bucuUnik(N))') == [8] * 3, 'bentangan kuboid bertutup')
    ok(E('JR.piramid.map(N => bucuUnik(N))') == [5] * 4, 'bentangan piramid bertutup'); ok(E('JR.silinder.map(N => bucuUnik(N))') == [72] * 2, 'silinder bertutup'); ok(E('bucuUnik(JR.kon[0])') == 37, 'kon bertutup')
    ok(E("[jenis4([[0,0],[2,0],[2,2],[0,2]]), jenis4([[0,0],[3,0],[3,2],[0,2]]), jenis4([[0,0],[3,0],[2,2],[0,2]])]") == ['sama', 'tepat', ''], 'jenis segi empat')
uji('t2-ruang', jawab, awal)
