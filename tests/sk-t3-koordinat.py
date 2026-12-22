from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    ptk = lambda v: k(f'.ptk[data-k="{v}"]').click()
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def tekan(*v):
        ptk('E4' if s == 'tLetak' else 'A1' if v[0] != 'A1' else 'B1'); ok(k('.jws').inner_text() == '', s + ': petak salah ditolak')
        for j, x in enumerate(v):
            ptk(x)
            if j < len(v) - 1: g.wait_for_timeout(1800)
    def tulis(*v):
        k('.kk5 [data-x="1"]').click(); ok(k('.kd').inner_text().replace('\n', '') == '__', s + ': nombor dahulu ditolak')
        k(f'.kk5 [data-x="{"A" if v[0][0] != "A" else "B"}"]').click(); ok(k('.kd').inner_text().replace('\n', '') == '__', s + ': lajur salah ditolak')
        for j, x in enumerate(v):
            for c in x: k(f'.kk5 [data-x="{c}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(1700)
    if s == 'kArah': [k('.arh').nth(j).click() for j in range(4)]
    elif s == 'kJalan':
        a = lambda n, v: [k('.arr .' + n).click() for _ in range(v)]
        a('Barat', 1); ok('0 ke timur\n0 ke utara' in teks(), 'tidak boleh keluar'); a('Timur', 4); ok(not selesai(), 'belum sampai'); a('Utara', 2); ok('4 ke timur\n2 ke utara' in teks(), 'Uda'); g.wait_for_timeout(2300); a('Timur', 2); a('Utara', 3)
    elif s == 'kMurid': tekan('D4', 'C5', 'A2', 'B1', 'E3'); ok('Ramzi' in k('.jws').inner_text(), 'E3 Ramzi')
    elif s == 'kPesta': tekan('C2', 'D4', 'C3', 'B1')
    elif s == 'kBendera': soal('4 petak ke atas', 'A', '2', 'Sarawak', 'Sabah')
    elif s == 'tStesen': tulis('E5', 'B2', 'A1', 'D1')
    elif s == 'tDekat': tekan('C3')
    elif s == 'tLetak': tekan('B3', 'D4', 'E3', 'C5', 'A5'); ok(k('.isi svg').count() == 5, '5 barang diletak')
    elif s == 'tZoo': tulis('C3', 'D1', 'E2', 'B1', 'A2', 'B4')
    elif s == 'tRabun': tulis('C2')
    elif s == 'sBaju': tekan('C3')
    elif s == 'sBas': tulis('D1', 'C2', 'B4', 'A4')
    else: return False
    return True
def awal(E, ok):
    for k, n in (('A3', 'Jas'), ('D4', 'Tan'), ('C5', 'Kenneth'), ('A2', 'Amri'), ('B1', 'Jane'), ('E3', 'Ramzi')): ok(E(f'MURID.{k}[1]') == n, k)
    ok(E("Object.keys(BEND).length") == 14, '14 bendera ikut buku')
uji('t3-koordinat', jawab, awal)
