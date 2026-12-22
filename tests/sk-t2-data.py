from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def pilih(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def isi(*v):
        t0 = k('.tny').inner_text(); k(f'.isi1 .kad:not([data-v="{v[0]}"])').first.click(); ok(k('.tny').inner_text() == t0 and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.isi1 .kad[data-v="{x}"]').click()
    bil = lambda: [x.inner_text().strip() for x in k('.bl').all()]
    if s == 'aAngkat':
        for j in range(3): ok(not selesai(), 'belum habis'); k('.wb').nth(j).click()
        ok(bil() == ['4', '5', '3'], 'susu 4, 5, 3')
    elif s == 'aBunga': [k('.wb').nth(j).click() for j in range(3)]; ok(bil() == ['12', '7', '9'], 'bunga 12, 7, 9')
    elif s == 'aGundal':
        k('#smk').click(); ok(k('.besar').inner_text() == '0' and not selesai(), 'kosong ditolak')
        for j, n in enumerate((5, 7, 9)):
            [k('[data-t="1"]').click() for _ in range(n)]; k('#smk').click()
            if j < 2: g.wait_for_timeout(1800)
    elif s == 'aPetak':
        t = lambda n: [k('[data-t="1"]').click() for _ in range(n)]
        t(6); k('#smk').click(); ok(k('#smk').count() == 1 and not selesai(), '6 petak biru ditolak'); t(1); k('#smk').click(); t(10); k('#smk').click(); ok(not selesai(), '10 petak kuning ditolak'); k('[data-t="-1"]').click(); k('#smk').click(); ok('Merah paling banyak' in teks(), 'merah')
    elif s == 'aCorak': isi(3, 4, 4, 4)
    elif s == 'aRumah':
        [k(f'.wb[data-k="{w}"]').click() for w in ('Merah', 'Biru', 'Biru')]; k('#pd').click(); ok(bil() == ['1', '1', '0', '0'], 'padam satu')
        [k('.wb[data-k="Hijau"]').click() for _ in range(7)]; ok(not selesai(), 'baru 9'); k('.wb[data-k="Kuning"]').click(); ok('10 murid' in teks(), '10 murid')
    elif s == 'bBaca': [k('.plt').nth(j).click() for j in range(3)]; ok('Robot: 6' in teks() and 'Anak patung: 4' in teks() and 'Kereta mainan: 8' in teks(), 'baca palang')
    elif s == 'bMainan': pilih(4, 8, 'Kereta mainan')
    elif s == 'bJus': pilih(5, 7, 10, 'Tembikai')
    elif s == 'bSarapan': pilih(4, 8, 10, 2, 'Nasi lemak', 'Mi goreng')
    elif s == 'bGasing':
        [k('[data-t="1"]').click() for _ in range(4)]; k('#smk').click(); ok(not selesai(), '4 ditolak'); [k('[data-t="1"]').click() for _ in range(2)]; k('#smk').click(); ok(not selesai(), '6 ditolak'); k('[data-t="-1"]').click(); k('#smk').click()
    elif s == 'cTv': isi(18, 12, 3, 7, 'Kartun')
    elif s == 'cBuku': pilih(6, 'Ramesh dan Zain', 5, 'Vinod')
    elif s == 'cKasut': isi(5, 6, 4, 10, 3, 2, 31)
    elif s == 'cCita': pilih(6, 'Doktor')
    elif s == 'cSekolah':
        t = lambda x: k(f'.crs [data-k="{x}"]').click(); t('Basikal'); ok(k('.crs .ad').count() == 6, 'tempat salah ditolak')
        for x in ('Bas sekolah', 'Kereta', 'Basikal', 'Bas sekolah'): t(x)
        ok(k('.crs .ad').count() == 10, '10 kad nama'); isi(5, 0, 'Bas sekolah')
    else: return False
    return True
def awal(E, ok):
    # panjang palang ikut skala: setiap unit sama panjang
    ok(E("""Object.keys(CT).every(n => { const d = document.createElement('div'); d.innerHTML = C(n); const u = CT[n][1].ufuk ? 'width' : 'height', r = [...d.querySelectorAll('.plg')].filter(p => +p.dataset.v).map(p => p.getAttribute(u) / p.dataset.v); return r.length && r.every(x => Math.abs(x - r[0]) < 1e-6); })"""), 'palang ikut skala')
    ok(E("Object.keys(WC).map(k => kira1(CK.map(c => c[0]), k))") == [3, 4, 4, 4], 'bilangan bentuk dalam corak'); ok(E("['Merah','Biru','Kuning'].map(k => kira1(TB, k))") == [12, 7, 9], 'bilangan bunga')
uji('t2-data', jawab, awal)
