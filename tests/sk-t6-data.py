from sk_rangka import uji
# setiap carta pai: jumlah sudut 360, lengkok yang dilukis sama dengan sudut, dan nilai berkadar dengan sudut
PAI = """()=>[...document.querySelectorAll('#pentas .pai')].map(p=>{const S=[...p.querySelectorAll('path[data-s]')],r=S.map(e=>parseFloat(e.dataset.n)/e.dataset.s).filter(x=>!isNaN(x));
return [S.reduce((a,e)=>a+ +e.dataset.s,0)===360,S.every(e=>{const m=e.getAttribute('d').match(/L([-\\d.]+),([-\\d.]+)A.* ([-\\d.]+),([-\\d.]+)z/).slice(1).map(Number),a=(x,y)=>Math.atan2(x-180,180-y)*180/Math.PI,d=((a(m[2],m[3])-a(m[0],m[1]))%360+360)%360;return Math.abs(d-e.dataset.s)<.1}),r.every(x=>Math.abs(x-r[0])<1e-9)]})"""
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' ')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def pai():
        for i, x in enumerate(g.evaluate(PAI)): ok(all(x[:2]) and (x[2] or (s == 'pSiapa' and i == 1)), f'{s}: carta pai tepat {i}')
    pai()
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400); pai()
    def buka(*v):
        for j in range(len(v)): k('.bk').nth(j).click()
        ok(k('.bk').all_inner_texts() == list(v), s)
    def isi(*v):
        k(f'.isr:not([data-v="{v[0]}"])').first.click(); ok(k('.kos.kini').count() == 1 and k('.kos').count() == len(v), s + ': salah ditolak')
        for x in v: k(f'.isr[data-v="{x}"]').click()
    def asing(v):
        k('.asb').nth(1 - int(v[0]) if v[0] in '01' else 0).click(); ok(not k('.asb span').count(), s + ': kumpulan salah ditolak')
        for x in v: k('.asb').nth(int(x)).click()
    sektor = lambda i: k(f'.pai [data-i="{i}"]').dispatch_event('click'); aras = lambda: k('.sk5>.on').inner_text()
    KC, SM, BS = 'kecil kemungkinan', 'sama kemungkinan', 'besar kemungkinan'
    if s == 'pBahagi':
        for t in ('360° ÷ 2 = 180°', '360° ÷ 4 = 90°', '360° ÷ 8 = 45°'): k('#bhg').click(); ok(t in teks(), t); pai()
    elif s == 'pHaiwan':
        sektor(1); ok('Di manakah burung?' in teks(), 'sektor salah ditolak')
        for i in (0, 2, 1, 3): sektor(i)
        ok('48 haiwan' in teks(), 'jumlah haiwan'); pai()
    elif s == 'pSukan': isi('180°', '90°')
    elif s == 'pSiapa': k('.duel').nth(1).click(); ok(not selesai(), 'Aliza salah'); k('.duel').nth(0).click()
    elif s == 'pBina':
        sektor(0); sektor(2); k('#smk').click(); ok('nasi lemak: 2 petak' in teks(), 'bilangan petak salah ditolak'); sektor(4); sektor(6); k('#smk').click(); ok('nasi lemak: 4 petak' in teks(), 'petak terpisah ditolak'); [sektor(i) for i in (4, 6, 1, 3)]
        for L in ((), (4,), (5, 6), (7,)): [sektor(i) for i in L]; k('#smk').click()
        ok('Jumlah 64 orang' in teks(), 'carta siap'); pai()
    elif s == 'tGuli': soal('90°', 'satu per dua', 'satu per lapan', 'merah')
    elif s == 'tDonat': isi('vanila', 'coklat', 'strawberi', '6')
    elif s == 'tSekolah': buka('3', '6', '12', '9')
    elif s == 'tBuah':
        k('.bs[data-v="1"]').click(); ok('Oren' in k('.ayt').inner_text(), 'salah ditolak')
        for v in '00101': k(f'.bs[data-v="{v}"]').click()
    elif s == 'mCampur':
        k('.ct').nth(1).click(); k('.ct').nth(0).click(); ok(not selesai() and '\nHijau\n' in '\n' + teks() + '\n', 'biru sama kuning'); k('.ct').nth(0).click(); ok('Hijau tua' in teks(), 'biru melebihi kuning')
    elif s == 'mAsing': asing('010101')
    elif s == 'mSebab':
        k('.pdk').nth(0).click(); k('.pdm[data-i="2"]').click(); ok(not k('.pdm[data-k]').count(), 'padanan salah ditolak')
        for i in range(4): k('.pdk').nth(i).click(); k(f'.pdm[data-i="{i}"]').click()
    elif s == 'mCuba': soal('tidak mungkin berlaku', 'mungkin berlaku', 'tidak mungkin berlaku', 'mungkin berlaku')
    elif s == 'hBalang': # mula biru 1, merah 5
        t = lambda c, d: k(f'.bl[data-c="{c}"][data-v="{d}"]').click(); ok(aras() == KC, KC)
        t('b', -1); ok(aras() == 'mustahil', 'mustahil'); [t('b', 1) for _ in range(5)]; ok(aras() == SM, SM); t('m', -1); ok(aras() == BS, BS); [t('m', -1) for _ in range(4)]; ok(aras() == 'pasti', 'pasti')
    elif s == 'hPasti': asing('010101')
    elif s == 'hRoda':
        for j in range(1, 7):
            k('#ptn').click(); g.wait_for_timeout(1300); x = int(k('#rda').get_attribute('data-x')); d = g.evaluate("+document.querySelector('#rda').style.transform.match(/[\\d.]+/)[0]")
            ok(int(k('.t0').inner_text()) + int(k('.t1').inner_text()) == j and (d + (x - 1) * 30) % 360 == 0, 'jarum menunjuk nombor yang dikira')
    elif s == 'hAlicia': buka(KC, BS, 'mustahil')
    elif s == 'hSusun': asing('432031')
    elif s == 'hCuba': soal(SM, KC, BS, KC)
    elif s == 'sSyafiq':
        for _ in range(5): k('#amb').click()
        ok(k('.cb svg').count() == 5, 'lima cubaan')
    elif s == 'sBuah': buka('15 kg', '45°', '15 kg', '45°', '60 kg', '180°'); pai()
    elif s == 'sKuiz': soal('40 orang', '20 orang', '80 orang', '60 orang')
    elif s == 'sButang':
        ok(aras() == KC, KC); [k('.bg[data-c="b"]').click() for _ in range(5)]; ok(aras() == KC and not selesai(), 'belum sama'); k('.bg[data-c="b"]').click(); ok(aras() == SM and 'Masukkan 6 butang biru' in teks(), SM)
    elif s == 'sCuba': soal('12 biji', '6 biji', KC, BS)
    else: return False
    return True
def awal(E, ok):
    ok(E('[[0,6],[1,6],[3,6],[5,6],[6,6],[3,6],[5,6],[2,10],[8,10],[1,8]].map(x=>aras(...x)).join()') == '0,1,2,3,4,2,3,1,3,1', 'aras kebolehjadian')
    ok({'8.1.1', '8.2.1', '8.2.2', '8.3.1'} == set(E('Object.values(A).map(a=>a.sp)')), 'semua SP')
uji('t6-data', jawab, awal)
