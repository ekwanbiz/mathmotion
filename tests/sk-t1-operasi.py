from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')"); kata = lambda: g.inner_text('#cakap')
    salah = lambda m: ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    ada = lambda *A: [ok(a in g.inner_text('#pentas').replace('\xa0', ' '), f'{s}: {a} tiada') for a in A]
    ulang = lambda q, n: [k(q).click() for _ in range(n)]
    bil = lambda q, n: ok(k(q).count() == n, f'{s}: {q} mesti {n}, dapat {k(q).count()}')
    pil = lambda v: k(f'button.kad[data-v="{v}"]').click()
    def soal(x0, *v):
        pil(x0); salah(x0)
        for j, x in enumerate(v): pil(x); g.wait_for_timeout(2000 if j < len(v) - 1 else 0)
    def kira(*S):
        for i, (d, a) in enumerate(S):
            if i == 0: w = next(x for x in '0123456789' if x != d[0]); k(f'.pdk [data-v="{w}"]').click(); salah('digit')
            for x in d: k(f'.pdk [data-v="{"tukar" if x == "T" else x}"]').click()
            ok(g.inner_text('.jw') == a, f'{s}: {a}, dapat {g.inner_text(".jw")}'); g.wait_for_timeout(1800 if i < len(S) - 1 else 0)
    if s == 'kKumbang': [k('.kbg').first.click() for _ in range(3)]; ada('2 dan 3 jadi 5')
    elif s == 'kIkatan': bil('.kb i', 6); soal(5, 6, 5, 5)
    elif s == 'kSimbol': bil('.ob', 6); pil(6); salah('6 dahulu'); [pil(x) for x in (4, '+', 2, '=', 6)]; ada('4 tambah 2 sama dengan 6')
    elif s == 'sKubus': bil('.kb i', 10); k('#ct').click(); bil('.kb i', 10); ada('5 + 5 = 10'); ok(g.inner_text('.lz').split()[-2:] == ['1', '0'] or '1' in g.inner_text('.lz'), '10')
    elif s == 'sLompat': ulang('#lp', 6); ada('1 + 6 = 7')
    elif s == 'cuba2': soal(8, 9, 9, 4, 10)
    elif s == 'tKumpul': bil('.bs1', 12); [k('.bs1').nth(j).click() for j in range(10)]; g.wait_for_timeout(1000); bil('.rd', 1); bil('.bs1', 2); k('#tp').click(); ada('7 + 5 = 12')
    elif s == 'cuba3': kira(('81', '18'), ('91', '19'), ('61', '16'), ('02', '20'))
    elif s == 'cuba4': kira(('42', '24'), ('72', '27'), ('52', '25'), ('82', '28'), ('92', '29'), ('03', '30'))
    elif s in ('mCongak', 'xCongak'): [k('.cgk').nth(j).click() for j in range(6)]; ada(*{'mCongak': ('= 9', '= 10', '= 16', '= 13', '= 15', '= 18'), 'xCongak': ('9 − 3 = 6', '= 5', '16 − 10 = 6', '12 − 3 = 9', '17 − 8 = 9', '18 − 9 = 9')}[s])
    elif s == 'mBingkai': bil('.pn', 6); [k('.sl').nth(j).click() for j in range(6, 10)]; bil('.pn', 10); ada('6 + 4 = 10')
    elif s == 'mAdam': soal(11, 12, 17, 24, 29); ada('17 + 12 = 29')
    elif s == 'nPokok': bil('.brg1', 4); bil('.ktk1', 4); k('.ktk1').first.click(); salah('katak dahulu'); k('.brg1').nth(2).click(); bil('.brg1', 3); k('.ktk1').nth(1).click(); bil('.ktk1', 3)
    elif s == 'nLawan': [k('.lwk').nth(j).click() for j in range(4)]; ada('3 + 1 = 4', '4 − 1 = 3', '1 + 3 = 4', '4 − 3 = 1')
    elif s == 'nCari': soal(9, 10, 4, 6)
    elif s == 'hTelur': bil('.tl', 7); k('.tl').nth(5).click(); k('.tl').nth(6).click(); bil('.tl.x2', 2); ada('7 − 2 = 5')
    elif s == 'hKiub': ulang('#cb', 5); bil('.kb:not(.hantu) i', 8); ada('8 − 5 = 3')
    elif s == 'hLompat': ulang('#lp', 4); ada('9 − 4 = 5')
    elif s == 'cuba6': soal(4, 3, 3, 1, 7)
    elif s == 'vKiub': bil('.kb i', 14); ulang('#cb', 3); ada('14 − 3 = 11')
    elif s == 'vBingkai': bil('.pn', 15); [k('.sl').nth(j).click() for j in range(7, 15)]; bil('.pn.x2', 8); ada('15 − 8 = 7')
    elif s == 'wBlok': bil('.rd', 2); bil('.bs1', 9); k('.rd').first.click(); salah('puluh'); [k('.bs1').nth(j).click() for j in range(3, 9)]; bil('.bs1.x2', 6); ada('29 − 6 = 23')
    elif s == 'wTukar': bil('.rd', 2); bil('.bs1', 2); k('.bs1').first.click(); salah('tanpa tukar'); k('#tk').click(); bil('.rd', 1); bil('.bs1', 12); [k('.bs1').nth(j).click() for j in range(7, 12)]; ada('22 − 5 = 17')
    elif s == 'cuba7': k('.pdk [data-v="1"]').click(); salah('1'); kira(('31', '13'), ('T6', '6'), ('T9', '9'), ('42', '24'), ('T71', '17'), ('T9', '9'))
    elif s == 'xTomato': bil('.pn', 16); [k('.sl').nth(j).click() for j in range(10, 16)]; ada('16 − 6 = 10')
    elif s == 'xDomino':
        k('.dk1').nth(1).click(); salah('14')
        for j in (7, 4, 1, 3, 8, 2, 9, 5, 6, 10, 11): k('.dk1').nth(j).click()
        bil('.dk1.ok', 12)
    elif s == 'xRumah': soal(13, 14, 10, 4, 9); ada('28 − 19 = 9')
    else:
        # penerangan: dedah semua, kemudian semak hasil dan bilangan objek
        mula = {'kHarimau': ('svg.ik1 g', 6), 'sBunga': ('.ob', 7), 'tKubus': ('.kb i', 14), 'uBlok': ('.bs1', 7), 'uKumpul': ('.bs1', 10), 'mBunga': ('.ob', 18), 'mGuli': ('.ob', 28), 'mCili': ('.ob', 14), 'nOren': ('.ob', 4), 'vTukar': ('.rd', 2), 'wDua': ('.rd', 3), 'xKambing': ('.ob', 23), 'xManik': ('.ob', 23)}
        akhir = {'kHarimau': '4 tambah 2 sama dengan 6', 'sBunga': '4 + 3 = 7', 'tKubus': '11 + 3 = 14', 'tBar': '12 + 4 = 16', 'uBlok': '10 + 17 = 27', 'uKumpul': '11 + 19 = 30', 'mBunga': '11 + 7 = 18', 'mGuli': '12 + 16 = 28', 'mCili': '14 + 16 = 30', 'nOren': '4 tolak 1 sama dengan 3', 'vTukar': '20 − 6 = 14', 'wDua': '30 − 17 = 13', 'xBar': '17 − 7 = 10', 'xKambing': '14 − 9 = 5', 'xManik': '23 − 15 = 8'}
        if s in mula: bil(*mula[s])
        for _ in range(12):
            if lagi(): break
            g.click('#trs')
        if s in akhir: ada(akhir[s])
        if s == 'uKumpul': bil('.rd', 3); bil('.bs1', 0)
        if s == 'uBlok': bil('.rd', 2); bil('.bs1', 7)
        if s == 'vTukar': bil('.rd', 1); bil('.bs1', 10); bil('.bs1.x2', 6)
        if s == 'wDua': bil('.rd', 2); bil('.rd.x2', 1); bil('.bs1.x2', 7)
        return False
    return True
def awal(E, ok):
    ok(E("""(()=>{const bina=L=>{let d={};L.ev.filter(e=>e.j==='isi').forEach(e=>d[e.c]=e.v);return +Object.keys(d).sort((a,b)=>a-b).map(k=>d[k]).join('')};
      for(let a=0;a<=30;a++)for(let b=0;b<=30;b++){if(a+b<=30&&bina(Lazim('+',[a,b]))!==a+b)return false;if(b<=a&&bina(Lazim('−',[a,b]))!==a-b)return false}return true})()"""), 'bentuk lazim 0 hingga 30')
    ok(E("Lazim('−',[22,5]).ev.filter(e=>e.j==='tukar').map(e=>[e.a,e.b])") == [[1, 12]], 'tukar 22'); ok(E("Lazim('+',[11,19]).ev.map(e=>e.bawa)") == [1, 0], 'simpanan 11 + 19')
    # domino: setiap jawapan ada tepat satu kad, rantai habis di TAMAT
    ok(E("(()=>{let i=0,n=1;while(i!==11){const r=kira(...D53[i].slice(1)),j=D53.findIndex(d=>d[0]===r);if(j<0||D53.filter(d=>d[0]===r).length!==1)return 0;i=j;n++}return n})()") == 12, 'domino 12 kad')
uji('t1-operasi', jawab, awal)
