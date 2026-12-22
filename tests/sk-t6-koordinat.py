from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' ')
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')"); J = lambda h, v: f'{h} km mengufuk, {v} km mencancang'
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def isi(*v):
        k(f'.isr:not([data-v="{v[0]}"])').first.click(); ok(k('.kos.kini').count() == 1 and k('.kos').count() == len(v), s + ': salah ditolak')
        for x in v: k(f'.isr[data-v="{x}"]').click()
    def tempat(*v):
        k(f'.tmp:not([data-i="{v[0]}"])').first.click(); ok(not k('.hrg').filter(has_text='Pulau').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.tmp[data-i="{x}"]').click(); g.wait_for_timeout(1800)
    if s == 'jFarid': soal('2 km', J(5, 2), J(6, 4), J(2, 1))
    elif s == 'jGerak':
        for d in ('-1,0', *['0,-1'] * 5): k(f'.gk[data-d="{d}"]').click()
        ok('1 km mengufuk\n5 km mencancang' in teks(), 'teksi ke MRT'); g.wait_for_timeout(2300)
        for d in (*['1,0'] * 3, *['0,1'] * 4): k(f'.gk[data-d="{d}"]').click()
        ok('3 km mengufuk\n4 km mencancang' in teks(), 'MRT ke lapangan terbang')
    elif s == 'jPulau': tempat(2, 0, 1)
    elif s == 'jCuba': soal(J(4, 3), J(3, 2), J(5, 4), '7 cm')
    elif s == 'nKumpul':
        k('.km[data-k="4"]').click(); ok('ada baki 2' in teks() and not selesai(), 'kumpulan 4'); k('.km[data-k="6"]').click(); ok('12 : 18 = 2 : 3' in teks(), 'kumpulan 6')
    elif s == 'nSiapa': k('.duel').nth(0).click(); ok(not selesai(), 'Adam salah'); k('.duel').nth(1).click()
    elif s == 'nUnit':
        for j in range(4): k('.sknb').nth(j).click()
        ok([x.split('\n')[-1] for x in k('.jz').all_inner_texts()] == ['1 : 5', '3 : 4', '1 : 3', '2 : 3'], 'nisbah ukuran')
    elif s == 'nCuba': soal('3 : 2', '8 : 9', '1 : 5', '2 : 3')
    elif s == 'kJadual':
        for j in range(2): k('.bk').nth(j).click()
        ok(k('.bk').all_inner_texts() == ['2 kg', '6 kg'], 'durian')
    elif s == 'kUnit': isi('8', '4', '28')
    elif s == 'kWang': isi('RM66', 'RM6', 'RM18', 'RM48')
    elif s == 'kBina':
        for _ in range(4): ok(not selesai(), 'belum 10 g'); k('#ts').click()
        ok('10 g : 15 g' in teks(), 'lada hitam')
    elif s == 'kCuba': soal('96', '48', '4', '35 cm')
    elif s == 'sSiapa': tempat(4, 3, 5)
    elif s == 'sCuba': soal('3 : 1', '140 cm', '35', '5 : 3')
    elif s == 'sCuba2': soal('RM36', '40 orang', J(2, 6), 'Kampung C')
    elif s == 'sKod':
        for j in range(10): k('.kdq').nth(j).click()
        ok(''.join(k('.krs b').all_inner_texts()) == 'SEHATISEJIWA', 'kod rahsia')
    else: return False
    return True
def awal(E, ok):
    from math import gcd # setiap rantai nisbah pada slaid: operasi betul dan berakhir dalam bentuk termudah jika dibahagi
    for L in ([[6, 4], '÷', 2, [3, 2]], [[12, 18], '÷', 2, [6, 9], '÷', 3, [2, 3]], [[12, 18], '÷', 6, [2, 3]], [[3, 9], '÷', 3, [1, 3]], [[2, 6], '÷', 2, [1, 3]], [[60, 24], '÷', 12, [5, 2]], [[14, 16], '÷', 2, [7, 8]], [[1, 2], '×', 3, [3, 6]], [[1, 4], '×', 2, [2, 8]], [[3, 4], '×', 2, [6, 8]]):
        for i in range(0, len(L) - 1, 3): a, o, n, b = L[i:i + 4]; ok(all((x == y * n) if o == '÷' else (x * n == y) for x, y in zip(a, b)), L)
        if L[1] == '÷': ok(gcd(*L[-1]) == 1, L)
    src = E("fetch('bab.js').then(r=>r.text())"); ok('[60, 24], [\'÷\', 12], [5, 2]' in src and "[14, 16], ['÷', 2], [7, 8]" in src, 'rantai sama dengan slaid')
    ok({'7.1.1', '7.2.1', '7.3.1', '7.4.1'} == set(E('Object.values(A).map(a=>a.sp)')), 'semua SP')
uji('t6-koordinat', jawab, awal)
