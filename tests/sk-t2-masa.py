from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def pilih(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def padan(*v):
        k('.a').first.click(); k(f'.b[data-n="{v[1]}"]').click(); ok(not k('.ok').count(), 'padanan salah ditolak')
        for n in v: k(f'.a[data-n="{n}"]').click(); k(f'.b[data-n="{n}"]').click()
    t = lambda n, x: [k(f'[data-t="{x}"]').click() for _ in range(n)]
    def putar(*v): # (bilangan jam, bilangan 5 minit)
        k('#smk').click(); ok(not k('.tny .hasil').count(), s + ': waktu salah ditolak')
        for j, (h, m) in enumerate(v):
            t(abs(h), 60 if h > 0 else -60); t(abs(m), 5 if m > 0 else -5); k('#smk').click(); ok(k('.tny .hasil').count() == 1, f'{s} {h} {m}')
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def tulis(*v):
        k(f'.pdj [data-d="{v[0][0] % 12 + 1}"]').click(); ok('?:??' in teks(), s + ': jam salah ditolak')
        for j, (h, m) in enumerate(v):
            k(f'.pdj [data-d="{h}"]').click(); k(f'.pdj [data-d="{m}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2200)
    gk = lambda n: [k('#gk').click() for _ in range(n)]
    if s == 'mSenggat': gk(5); ok('5 minit' in teks(), '5 minit')
    elif s == 'mLima':
        k('.nbj[data-i="3"]').click(); ok('0 minit' in teks(), 'mesti ikut turutan'); [k(f'.nbj[data-i="{i}"]').click() for i in range(1, 13)]; ok('60 minit' in teks(), '60 minit')
    elif s == 'mPutar':
        k('#smk').click(); ok(not k('.tny .hasil').count(), 'salah ditolak'); t(2, 5); k('#smk').click(); g.wait_for_timeout(2100)
        b = k('.jmt').bounding_box(); x, y, r = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2, b['height'] * .3
        g.mouse.move(x, y - r); g.mouse.down(); g.mouse.move(x + r * .5, y + r * .866); g.mouse.up(); ok('25 minit' in k('.dg1').inner_text(), 'tarik ke 25 minit'); k('#smk').click(); g.wait_for_timeout(2100)
        t(8, 5); k('#smk').click(); g.wait_for_timeout(2100); t(11, 5); k('#smk').click()
    elif s == 'mCuba': pilih('20 minit', '45 minit', '50 minit', '35 minit', '55 minit')
    elif s == 'mCabar': pilih('Tidak', '30 minit')
    elif s == 'sTiga': [k('.sebut').nth(j).click() for j in range(3)]
    elif s == 'sPutar': putar((5, 3), (2, 6), (4, 8), (7, 11))
    elif s == 'sSebut': pilih('7:30', '5:20', '9:25')
    elif s == 'sPadan': padan('12-5', '4-40', '7-55', '2-30')
    elif s == 'sAngka': tulis((11, 20), (2, 15), (12, 5), (6, 30))
    elif s == 'sKata': pilih('pukul lapan lima puluh lima', 'pukul dua belas tiga puluh', 'pukul sebelas lima minit')
    elif s == 'sBeza': pilih('Tidak', '9:15')
    elif s == 'rSuka':
        k('.pl4[data-v="Makan"]').click(); ok(k('.ksg').count() == 4, 'isian salah ditolak'); [k(f'.pl4[data-v="{v}"]').click() for v in ('8:30 pagi', 'Makan', 'Main congkak', '5:20 petang')]
    elif s == 'rKanak': tulis((8, 15), (9, 30), (10, 10), (11, 25), (12, 30))
    elif s == 'rKeluarga': pilih('9:00', 'Lari ikat kaki', 'Bersenam')
    elif s == 'pJam': gk(12); ok('4:00' in teks(), '4:00')
    elif s == 'pHari': gk(8); ok('24 jam = 1 hari' in teks(), '24 jam')
    elif s == 'pSelepas': putar((1, 0), (1, 0), (1, 0))
    elif s == 'pPadan': padan('a', 'b', 'c', 'd')
    elif s == 'xAlex': putar((0, 4)); ok('7:20' in teks(), '7:20')
    elif s == 'xNaveena': gk(5); ok('8:25' in teks(), '8:25')
    elif s == 'xCerita': gk(4); ok('3:00' in teks(), '3:00')
    elif s == 'xCuba': pilih('pukul sembilan setengah', '4:40', '60 minit', '3:15')
    elif s == 'xRoda':
        k('#jw').click(); ok('2:05' in teks() and 'pukul dua lima minit' in teks(), '2:05')
        for _ in range(2): k('#pt').click(); k('#jw').click()
    else: return False
    return True
def awal(E, ok):
    for h, m, a in ((8, 5, 'pukul lapan lima minit'), (10, 0, 'pukul sepuluh'), (7, 55, 'pukul tujuh lima puluh lima'), (12, 30, 'pukul dua belas tiga puluh')): ok(E(f'sebutJ({h},{m})') == a, a)
    ok(E('[jt(0),jt(720),jt(485)].join("|")') == '12,0|12,0|8,5', 'minit kepada jam')
uji('t2-masa', jawab, awal)
