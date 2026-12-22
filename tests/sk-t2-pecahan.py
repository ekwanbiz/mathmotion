from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def pilih(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kad[data-v="{x}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def banding(*v):
        k(f'.kb[data-i="{1 - v[0]}"]').click(); ok(not k('.kad.ok').count(), s + ': salah ditolak')
        for j, x in enumerate(v):
            k(f'.kb[data-i="{x}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2400)
    def tulis(*v):
        k(f'.pd10 [data-d="{v[0][0] + 1}"]').click(); ok(not k('.tls .ada').count(), s + ': pengangka salah ditolak')
        for j, (a, b) in enumerate(v):
            k(f'.pd10 [data-d="{a}"]').click(); k(f'.pd10 [data-d="{b}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def warna(*v):
        for j, n in enumerate(v):
            [k(f'.bh[data-i="{i}"]').click(force=True) for i in range(n)]
            if j < len(v) - 1: g.wait_for_timeout(2100)
    def semua(*v):
        for j, (salah, b) in enumerate(v):
            k(f'.kb[data-i="{salah}"]').click(); ok(not k('.kad.ok').count(), s + ': rajah salah ditolak')
            for i in b: k(f'.kb[data-i="{i}"]').click()
            if j < len(v) - 1: g.wait_for_timeout(2100)
    tk = lambda *v: [k(f'.tk[data-i="{i}"]').click(force=True) for i in v]
    if s == 'kSama': banding(0, 1)
    elif s == 'kSebut': [k('.sebut').nth(j).click() for j in range(4)]
    elif s == 'kCat': warna(7); ok('tiga persepuluh' in teks(), '3/10 putih')
    elif s == 'kCuba': pilih('2/3', '3/5', '4/7', '8/10')
    elif s == 'tDua': warna(3); ok('tiga perempat' in teks(), '3/4')
    elif s == 'tWarna': warna(2, 3, 3, 7)
    elif s == 'tTulis': tulis((1, 6), (3, 4), (2, 6), (3, 10))
    elif s == 'tPadan':
        k('.a').first.click(); k('.b[data-n="9-10"]').click(); ok(not k('.ok').count(), 'padanan salah ditolak')
        for n in ('1-5', '1-7', '6-9', '9-10'): k(f'.a[data-n="{n}"]').click(); k(f'.b[data-n="{n}"]').click()
    elif s == 'tKata': tulis((1, 5), (1, 10), (2, 8), (5, 9))
    elif s == 'bKecil': banding(1, 0)
    elif s == 'bTujuh': banding(0)
    elif s == 'bPapan': [k('[data-a="1"]').click() for _ in range(8)]
    elif s == 'bUbi': banding(1)
    elif s == 'bCuba': banding(1, 0, 1, 1)
    elif s == 'bMinda': banding(1)
    elif s == 'pGaris': tk(*range(1, 10)); ok('0.9' in teks(), '0.9')
    elif s == 'pTunjuk':
        tk(5); ok(not selesai() and 'Tunjuk 0.4' in teks(), 'tanda salah ditolak')
        for i in (4, 9, 2, 6): tk(i); g.wait_for_timeout(1800)
    elif s == 'pWarna': warna(4, 9)
    elif s == 'pSebut': pilih('0.9', '0.4', '0.5', '0.8')
    elif s == 'pMana': semua((0, (1, 2)), (1, (0, 2)), (0, (1,)))
    elif s == 'eDua': banding(0)
    elif s == 'eAntara': tk(5, 9); ok('Tekan 3' in teks(), '0.5 dan 0.9 ditolak'); tk(6, 7, 8)
    elif s == 'eCuba': pilih('lebih besar daripada', 'lebih kecil daripada', 'lebih kecil daripada')
    elif s == 'ePecah': banding(1, 1, 0)
    elif s == 'eSama': pilih('sama dengan', 'lebih daripada', 'kurang daripada', 'kurang daripada')
    elif s == 'sPiza': banding(1)
    elif s == 'sUngu': pilih('7/10', '0.7')
    elif s == 'sCuba': pilih('5/8', '0.5', '3/5')
    elif s == 'sBulan': k('.bh').nth(2).click(); ok('Habis' in teks(), 'bahagian tinggal ditolak'); b = k('.bh').nth(0).bounding_box(); k('.bh').nth(0).click(position={'x': b['width'] * .5, 'y': b['height'] * .5}); k('.bh').nth(1).click()
    elif s == 'sKad':
        for p in range(4): [k(f'.mk[data-p="{p}"]').nth(j).click() for j in range(2)]
    else: return False
    return True
def awal(E, ok):
    ok(E("[namaPc(1,3),namaPc(4,9),namaPc(9,10),namaPp(8)].join()") == 'satu pertiga,empat persembilan,sembilan persepuluh,sifar perpuluhan lapan', 'nama pecahan')
    # setiap rajah: bilangan bahagian betul dan semua bahagian sama luas (kecuali capbulat yang sengaja tidak sama)
    luas = """(j,n)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');document.body.append(s);const L=bhg(j,n).map(d=>{const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',d);s.append(p);const t=p.getTotalLength();let a=0,q=p.getPointAtLength(0);for(let i=1;i<=400;i++){const r=p.getPointAtLength(t*i/400);a+=q.x*r.y-r.x*q.y;q=r}return Math.abs(a/2)});s.remove();return [L.length,Math.max(...L)/Math.min(...L)]}"""
    for j, n in (('bulat', 6), ('poli', 3), ('poli', 9), ('lima10', 10), ('bunga', 8), ('bintang', 5), ('hati', 2), ('tiga4', 4), ('condong', 6), ('belah', 5), ('trap', 10), ('jam', 10), ('baris', 7), ('petak', 10)):
        b, r = E(f"({luas})('{j}',{n})"); ok(b == n and r < 1.03, f'{j} {n}: {b} bahagian, nisbah luas {r}')
    ok(E(f"({luas})('capbulat',10)")[1] > 1.1, 'capbulat tidak sama besar')
uji('t2-pecahan', jawab, awal)
