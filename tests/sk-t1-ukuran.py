from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def pilih(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def tk(n):  # tekan di tengah objek dengan papan kekunci: sasaran SVG bertindih garis putus
        e = k(f'.tk[data-v="{n}"]'); e.focus(); g.keyboard.press('Enter')
    def tunjuk(salah, *v):
        tk(salah); ok(not k('.tk.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            tk(x); ok(k('.tk.ok').count() == 1, x)
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def tekan(q, *n, t=2300):
        for j, x in enumerate(n):
            for i in range(x): ok(not selesai(), s + ': belum siap'); k(q).click()
            if j < len(n) - 1: g.wait_for_timeout(t)
    if s == 'aKata': tunjuk('kon', 'tiang gol', 'kon', 'tali', 'baton')
    elif s == 'aKenal': [k('.nk').nth(i).click() for i in range(5)]; ok(all(x in teks() for x in ('depa', 'hasta', 'jengkal', 'tapak', 'langkah')), 'lima unit')
    elif s == 'aTitik': tk('C'); tk('B'); ok(not selesai(), 'mesti A dahulu'); tk('A'); tk('C'); ok(not selesai(), 'C ditolak'); tk('B')
    elif s == 'aNama': pilih('jengkal', 'depa', 'tapak', 'hasta', 'langkah')
    elif s == 'aJengkal': tekan('[data-i="0"]', 5); tekan('[data-i="1"]', 4); ok('5 jengkal' in teks() and '4 jengkal' in teks(), '5 dan 4')
    elif s == 'bKlip': tekan('.bt', 6, 4); ok('stapler: 4 klip' in teks(), '4 klip')
    elif s == 'bSama': pilih(1)
    elif s == 'bSesuai': pilih('pengasah'); ok(k('.sk .ob[data-n="pengasah"]').count() == 6, '6 pengasah')
    elif s == 'bBlok':
        ok(k('.ob[data-n="blok"]').count() == 16, '3 + 5 + 8 blok'); k('.kad[data-v="2"]').click(); ok('Tinggi bekas?' in teks(), 'salah ditolak')
        for v in (3, 5, 8): k(f'.kad[data-v="{v}"]').click()
    elif s == 'cTiga': ok(k('.ob[data-n="syiling"]').count() == 8, '8 syiling'); tunjuk('ubat gigi', 'putik kapas', 'ubat gigi', 'berus gigi', 'putik kapas')
    elif s == 'cSama': tekan('#tb', 3); ok(k('.ob[data-n="pemadam1"]').count() == 16, '8 dan 8')
    elif s == 'cSusun': tk('pensel'); ok(not k('.tk.ok').count(), 'urutan salah ditolak'); [tk(x) for x in ('klip', 'krayon', 'pensel')]
    elif s == 'cTinggi': pilih(2, 3, 'rendah', 'tinggi')
    elif s == 'cMisi': ok(k('.ob[data-n="penutup"]').count() == 14, '8 + 6 penutup'); pilih(6, 8, 2, 'panjang', 'pendek')
    elif s == 'dLompat': tekan('.bt', 1, 1, 3); ok('Dari 12 hingga 15: 3 cm' in teks(), '3 cm')
    elif s == 'dNilai': pilih('1 cm', '2 cm', '4 cm')
    elif s == 'dGunting': pilih('12 cm', '10 cm', '2 cm')
    elif s == 'dTulis':
        k('.a').first.click(); k('.b[data-n="b"]').click(); ok(not k('.ok').count(), 'padanan salah ditolak')
        for n in 'abcd': k(f'.a[data-n="{n}"]').click(); k(f'.b[data-n="{n}"]').click()
    elif s == 'eLetak': k('[data-a="1"]').click(); tekan('[data-a="-1"]', 4); ok('4 cm' in teks(), '4 cm')
    elif s == 'eHujung':
        sg = lambda i: (k(f'.sg[data-i="{i}"]').focus(), g.keyboard.press('Enter')); sg(0); sg(6); ok('hujung krayon' in teks(), 'salah ditolak')
        for n in (7, 13, 8): sg(n); ok(f'{n} cm' in teks(), str(n)); g.wait_for_timeout(2200)
    elif s == 'eBetul': pilih(1)
    elif s == 'eReben':
        for j, n in enumerate((6, 10, 13)):
            k('#smk').click(); ok(not selesai() and 'Panjang reben' not in teks(), '1 cm ditolak'); [k('[data-t="1"]').click() for _ in range(n)]; k('#smk').click(); ok('Panjang reben' not in teks(), 'terlebih ditolak'); k('[data-t="-1"]').click(); k('#smk').click(); ok(f'Panjang reben: {n} cm' in teks(), str(n))
            if j < 2: g.wait_for_timeout(2100)
    elif s == 'eCuba': pilih('5 cm', '6 cm', '7 cm')
    elif s == 'fPatah': tekan('.bt', 6); ok('pemadam: 6 cm' in teks(), '6 cm')
    elif s == 'fTali': tekan('.bt', 7, 3); ok('klip: 3 cm' in teks(), '3 cm')
    elif s == 'fTetap': [k(f'[data-m="{m}"]').click() for m in (0, 4, 7)]; ok(teks().count(': 6 cm') == 3, 'tetap 6')
    elif s == 'fCuba': pilih('5 cm', '8 cm', '4 cm')
    elif s == 'gKereta': pilih('18 cm', '22 cm', 'pendek')
    elif s == 'gTiga': tunjuk('krayon', 'pen', 'klip', 'krayon')
    elif s == 'gSama': pilih('sama panjang', 'tidak sama')
    elif s == 'hSama': pilih('sama tinggi', 'tidak sama')
    elif s == 'gTeroka':
        k('.kad[data-v="6"]').click(); ok(k('td.kini').count() == 1 and not k('td').filter(has_text='6').count(), 'salah ditolak')
        for v in (7, 14, 4, 8, 2, 4): k(f'.kad[data-v="{v}"]').click()
    elif s == 'hBeza': tekan('.bt', 2, 4, t=2600); ok('Kerusi 40 cm lebih daripada laci' in teks(), '40 cm')
    elif s == 'hSapu': pilih('100 cm', '90 cm', '40 cm', 'rendah', 'tinggi')
    elif s == 'hBeza2': pilih('50 cm', '60 cm')
    elif s == 'hSusun': tk('meja'); ok(not k('.tk.ok').count(), 'urutan salah ditolak'); [tk(x) for x in ('bangku', 'meja', 'rak buku')]
    else: return False
    return True
def awal(E, ok):
    # setiap objek memenuhi kotaknya tepat (dikira pada piksel), jadi panjang yang dilukis = panjang yang disebut
    b = E("""async () => { const r = []; for (const n in OB) { const [w, h, d] = OB[n], z = 1000 / Math.max(w, h), c = document.createElement('canvas'); c.width = w * z + 40; c.height = h * z + 40; const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${c.width}" height="${c.height}" viewBox="${-20 / z} ${-20 / z} ${c.width / z} ${c.height / z}">${d}</svg>`); await i.decode(); const x = c.getContext('2d'); x.drawImage(i, 0, 0); const p = x.getImageData(0, 0, c.width, c.height).data; let a = 9e9, b = -1, t = 9e9, u = -1; for (let y = 0; y < c.height; y++) for (let q = 0; q < c.width; q++) if (p[(y * c.width + q) * 4 + 3] > 100) { a = Math.min(a, q); b = Math.max(b, q + 1); t = Math.min(t, y); u = Math.max(u, y + 1); } r.push([n, a - 20, w * z + 20 - b, t - 20, h * z + 20 - u]); } return r; }""")
    TEGAK = {'bekas', 'cawan', 'botol', 'kamus', 'cerita', 'laci', 'meja', 'kerusi', 'bangku', 'meja2', 'rak', 'penyapu', 'penyodok', 'bakul', 'gol', 'kon'}
    for n, a, z, t, u in b: x = (t, u) if n in TEGAK else (a, z); ok(max(map(abs, x)) <= 8, f'{n}: hujung lari {a, z, t, u} per 1000')
    # hujung objek tepat pada senggatan; 0 pada 0
    ok(E("""[['krayon', 7, 0, 72], ['pemadam', 6, 4, 72], ['pen', 14, 0, 46], ['reben', 17, 0, 37], ['reben2', 22, 0, 37]].every(([n, L, m, s]) => { const d = document.createElement('div'); d.innerHTML = ukurB(n, L, { n: s === 37 ? 30 : 15, s, mula: m, h: 20 }); const b = d.querySelector('.ob'), t = i => +d.querySelector(`.sg[data-i="${i}"] path`).getAttribute('d').match(/M([\\d.]+)/)[1]; return Math.abs(+b.getAttribute('x') - t(m)) < .01 && Math.abs(+b.getAttribute('x') + +b.getAttribute('width') - t(m + L)) < .01; })"""), 'objek tamat pada senggatan')
    ok(E("""(() => { const d = document.createElement('div'); d.innerHTML = bilik(PRB); const o = [...d.querySelectorAll('.ob')]; return o.every((b, i) => Math.abs(+b.getAttribute('height') / PRB[i][2] - TG) < 1e-9); })()"""), 'tinggi ikut skala')
uji('t1-ukuran', jawab, awal)
