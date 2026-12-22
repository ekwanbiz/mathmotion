from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    if s == 'dKumpul':
        k('.wkr[data-k="h"]').click(); ok(not k('.wkr .gdl').count(), 'warna salah ditolak'); [k(f'.wkr[data-k="{c}"]').click() for c in 'pmbpmmhp']
    elif s == 'dGundal':
        for j, n in enumerate((5, 9, 12)):
            [k('[data-t="1"]').click() for _ in range(n)]
            if j < 2: g.wait_for_timeout(1900)
        ok(k('.gdl path').count() == 12, '12 gundal')
    elif s == 'dKelas': [k(f'.wb[data-k="{c}"]').click() for c in 'pmbh']; ok(k('.bl').all_inner_texts() == ['12', '9', '3', '6'], 'bilangan kereta')
    elif s == 'dJus': soal('8', '7', '6', '5', '4')
    elif s == 'cTekan': [k(f'.phn[data-i="{j}"]').click() for j in range(4)]
    elif s == 'cSoal': soal('9', '6', '3')
    elif s == 'cLahir': soal('10 orang', 'Ogos', '5 orang', 'Jun')
    elif s == 'cBina':
        k('.nm[data-v="30"]').click(); k('.phn[data-i="4"]').click(); ok(not k('.nb text').count(), 'bahagian salah ditolak')
        for v, j in ((30, 0), (20, 1), (25, 2), (15, 3), (10, 4)): k(f'.nm[data-v="{v}"]').click(); k(f'.phn[data-i="{j}"]').click()
    elif s == 'pSara':
        k('.pkn[data-i="0"]').click(); ok(not k('.nyala').count(), 'baris salah ditolak'); k('.pkn[data-i="1"]').click(); k('.pgn[data-i="1"]').click(); k('.phn[data-i="1"]').click()
    elif s == 'pSama': soal('Yi Min', '5', 'sama besar')
    elif s == 'pBina':
        for i, n in enumerate((7, 3, 2, 4, 4)): [k(f'.pmb [data-i="{i}"][data-a="1"]').click() for _ in range(n + (i == 1))]
        ok([e.get_attribute('data-v') for e in k('.plgn').all()] == ['7', '3', '2', '4', '4'], 'palang ikut piktograf')
    elif s == 'pBuah': soal('Epal', 'Kiwi', '1 biji')
    elif s == 'mSubjek': soal('25 orang', 'Bahasa Melayu')
    elif s == 'mDonat': soal('Coklat', 'Coklat', 'Coklat')
    elif s == 'mCuba': soal('Strawberi', 'Biru', 'Batu seremban')
    else: return False
    return True
def awal(E, ok):
    ok(E("['p','m','b','h'].map(k=>kira1(KR,k)).join()") == '12,9,3,6', 'data kereta'); ok(E("Object.keys(WJ).map(k=>kira1(JS,k)).join()") == '8,7,6,5,4', 'data jus')
    # carta ikut skala: sudut pai dan tinggi palang berkadar dengan data
    ok(E("(()=>{const d=document.createElement('div');d.innerHTML=pai(DK1);return [...d.querySelectorAll('.phn')].map(p=>+p.dataset.s).join()})()") == '36,108,72,144', 'sudut carta pai')
    ok(E("(()=>{const d=document.createElement('div');d.innerHTML=palang(BUKU,{s:20});return [...d.querySelectorAll('.plgn')].map(p=>+p.getAttribute('height')).join()})()") == '100,160,100,140', 'tinggi palang')
uji('t3-data', jawab, awal)
