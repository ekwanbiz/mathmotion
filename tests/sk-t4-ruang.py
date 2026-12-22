from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def ulang(q, n): [k(q).click() for _ in range(n)]
    def semua(q):
        for j in range(k(q).count()): k(q).nth(j).click()
    if s == 'sTegak':
        for j in range(8): k('.bc').nth(j).focus(); g.keyboard.press('Enter')
        ok('4 bucu dan 4 sudut tegak' in teks(), 'sudut tegak')
    elif s == 'sPutar':
        k('#smk').click(); ok(not selesai(), 'sudut salah ditolak'); ulang('[data-t="-15"]', 6); ok('sudut tirus' in teks(), 'tirus'); k('#smk').click(); g.wait_for_timeout(1600)
        ulang('[data-t="15"]', 2); ok(k('.besar').inner_text() == 'sudut tegak', 'tegak'); k('#smk').click(); g.wait_for_timeout(1600); ulang('[data-t="15"]', 1); k('#smk').click()
    elif s == 'sPeta': semua('.kbt'); ok('3 sisi sama panjang' in teks() and '1 sudut cakah' in teks(), 'carta')
    elif s == 'sCuba': soal('sudut tirus', 'sudut tegak', 'sudut cakah', '6', 'sudut cakah')
    elif s == 'gPilih':
        for j in range(6):
            x = k('.tg1 [data-a]').get_attribute('data-a')
            if not j: k(f'.bkl[data-i="{(int(x) + 1) % 3}"]').click(); ok(not k('.bkl i').count(), 'jenis garis salah ditolak')
            k(f'.bkl[data-i="{x}"]').click()
    elif s == 'gTitik':
        t = lambda p: k(f'.tk[data-p="{p}"]').click()
        t('9,5'); ok(not selesai() and k('.gm path[stroke="#1F7A3A"]').count() == 0, 'bukan selari ditolak'); t('9,2'); ok(k('.gm path[stroke="#1F7A3A"]').count() == 1, 'selari'); g.wait_for_timeout(1800); t('5,6'); g.wait_for_timeout(1800); t('5,5')
    elif s == 'gPeta': soal('Jalan Nuri', 'Jalan Helang', 'Jalan Enggang')
    elif s == 'pKad': ulang('#tb', 4); ok('Perimeter = 16 unit' in teks(), '16 unit')
    elif s == 'pHeks':
        b = k('svg').first.bounding_box(); z = b['width'] / 520 # titik tengah setiap sisi heksagon
        for x, y in g.evaluate('sekata(6,260,180,140).map((p,i,A)=>[(p[0]+A[(i+1)%6][0])/2,(p[1]+A[(i+1)%6][1])/2])'): g.mouse.click(b['x'] + x * z, b['y'] + y * z)
        ok('6 × 2 unit = 12 unit' in teks(), '12 unit')
    elif s == 'pAkal': k('.kbt').nth(1).click(); ok(not k('.kbt.ok').count() and '16 cm' in teks(), 'bukan 15 cm'); k('.kbt').nth(0).click(); ok(not selesai(), 'dua jawapan'); k('.kbt').nth(2).click()
    elif s == 'pCuba': soal('20 cm', '28 cm', '18 m', '40 cm')
    elif s == 'lPetak': semua('.pt'); ok('Luas = 12 unit²' in teks(), 'luas 12')
    elif s == 'lBina':
        t = lambda x, d, n: ulang(f'[data-x="{x}"][data-d="{d}"]', n)
        k('#smk').click(); ok(not selesai(), 'luas salah ditolak'); t('p', 1, 2); t('b', 1, 1); k('#smk').click(); g.wait_for_timeout(1600); t('p', 1, 1); t('b', 1, 2); ok('5 × 5 = 25' in teks(), '25'); k('#smk').click(); g.wait_for_timeout(1600); t('p', 1, 1); t('b', -1, 1); k('#smk').click()
    elif s == 'lCuba': soal('18 unit²', '18 cm²', '169 cm²', '2 cm')
    elif s == 'tTinggi': semua('.kbt')
    elif s == 'tKaki': k('.duel').nth(1).click(); ok(not selesai(), 'kad salah'); k('.duel').nth(0).click()
    elif s == 'tCuba': soal('5 unit²', '108 m²', '8 cm²', '48 m²')
    elif s == 'iSatu': ulang('#tb', 6); ok('6 unit³' in teks(), '6 unit padu')
    elif s == 'iLapis': ulang('#tb', 3); ok('27 unit³' in teks() and k('.gm svg > g').count() == 27, '27 kubus')
    elif s == 'iBina': soal('8 unit³', '12 unit³', '24 unit³')
    elif s == 'iCuba': soal('27 cm³', '96 cm³', '315 cm³', '60 cm³')
    elif s == 'mSemak': ulang('#tb', 2); ok('24 kiub' in teks() and k('.gm svg > g').count() == 24, '24 kiub')
    elif s == 'mCuba': soal('60 cm', '3 600 cm²', '320 m²', '1 296 cm³')
    else: return False
    return True
def awal(E, ok):
    ok(E("[90,60,120].map(nama).join()") == 'sudut tegak,sudut tirus,sudut cakah', 'nama sudut')
    ok(E("Object.values(PSG).map(jenis).join()") == '1,2,2,0,0,1', 'jenis pasangan garis')
    # rajah tepat: panjang sisi yang dilabel sama nisbah dengan lukisan
    J = 'const L=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])'
    ok(E(f"(()=>{{{J};const A=tiga(0,0,24,16,12);return Math.abs(L(A[0],A[1])-20)+Math.abs(L(A[1],A[2])-20)}})()") < 1e-9, 'PQR 20-20-24')
    ok(E(f"(()=>{{{J};const A=tiga(0,0,18,12,9);return L(A[0],A[1])}})()") == 15 and E(f"(()=>{{{J};const A=tiga(0,0,16,6,8);return L(A[0],A[1])}})()") == 10, 'segi tiga sama kaki 15 dan 10')
    ok(E("[3,4,5,6,7,8].every(n=>sekata(n,0,0,50).every((p,i,A)=>Math.abs(Math.hypot(p[0]-A[(i+1)%n][0],p[1]-A[(i+1)%n][1])-50)<1e-6))"), 'poligon sekata')
    ok(E("kubus(4,3,2,10).n") == 24 and E("darab2(un(''),16,12).hasil") == 192 and E("bahagi(un(''),1536,64).hasil") == 24 and E("darab2(un(''),16,16).hasil") == 256, 'kiub')
uji('t4-ruang', jawab, awal)
