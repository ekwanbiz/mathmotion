from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')"); kata = lambda: g.inner_text('#cakap')
    salah = lambda m: ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    ada = lambda a: ok(a in g.inner_text('#pentas').replace('\xa0', ' '), f'{s}: {a} tiada')
    pil = lambda *v: [k(f'button.kad[data-v="{x}"]').click() for x in v]
    ulang = lambda q, n: [k(q).click() for _ in range(n)]
    def soal(x0, *v):
        pil(x0); salah(x0)
        for x in v: pil(x); g.wait_for_timeout(1400)
    def kira(*S):
        for i, (d, a) in enumerate(S):
            if i == 0: w = next(x for x in '0123456789' if x != d[0]); k(f'.pdk [data-v="{w}"]').click(); salah('digit')
            for x in d: k(f'.pdk [data-v="{"tukar" if x == "T" else x}"]').click()
            ok(g.inner_text('.jw') == a, f'{s}: {a}, dapat {g.inner_text(".jw")}'); g.wait_for_timeout(1800 if i < len(S) - 1 else 0)
    def lompat(*C):
        for j, (n, a) in enumerate(C): k('.pl').nth(j).click(); ulang('#lp', n); ok(a in kata(), f'{s}: {a}, dapat {kata()}')
    if s == 'tLompat': lompat((6, '= 126'), (5, '= 170'), (1, '= 220'))
    elif s == 'oLompat': lompat((4, '= 110'), (2, '= 100'))
    elif s == 'tDekak': ulang('.tb[data-i="1"]', 6); k('.tb[data-i="1"]').click(); salah('7 puluh'); ulang('.tb[data-i="2"]', 2); ada('193')
    elif s == 'tSusun': k('.kr').nth(0).click(); salah('727'); k('.kr').nth(1).click(); ada('= 169')
    elif s == 'cTambah': kira(('985', '589'), ('657', '756'), ('849', '948'), ('231', '132'), ('22', '22'))
    elif s == 'uKumpul': ulang('#tk', 3); ada('139 + 8 = 147')
    elif s == 'cTambah2': kira(('013', '310'), ('106', '601'), ('346', '643'), ('783', '387'), ('927', '729'))
    elif s == 'oSilang':
        [k('.bk[data-i="1"]').nth(j).click() for j in range(4)]; salah('4 puluh'); [k('.bk[data-i="2"]').nth(j).click() for j in range(2)]; ada('285 − 32 = 253')
    elif s == 'cTolak': kira(('133', '331'), ('025', '520'), ('266', '662'), ('633', '336'))
    elif s == 'pTukar': k('#a1').click(); salah('tanpa tukar'); k('#a2').click(); k('#a1').click(); k('#a1').click(); ada('173 − 39 = 134')
    elif s == 'cTolak2': k('.pdk [data-v="6"]').click(); ok('Tukar' in kata(), 'perlu tukar'); kira(('T623', '326'), ('TT477', '774'), ('T6T15', '516'), ('143113', '311'))
    elif s == 'dKumpul': ulang('#lp', 3); ada('2 + 2 + 2 = 6'); ada('3 × 2 = 6')
    elif s == 'dPusing': ulang('#lp', 2); ada('2 × 4 = 4 × 2')
    elif s == 'dSifir':
        for n in (2, 7, 9): k(f'.pl[data-v="{n}"]').click(); ulang('#lp', 8); ada(f'9 × {n} = {9 * n}'); ada(f'6 × {n} = {6 * n}')
    elif s in ('dKhas', 'bKhas'): [k('.tr').nth(j).click() for j in range(3)]; ada({'dKhas': '3 × 10 = 30', 'bKhas': '30 ÷ 10 = 3'}[s])
    elif s == 'dCari': pil('4 × 9'); salah('36'); pil('6 × 4', '8 + 8 + 8', '4 × 6', '3 × 8'); g.wait_for_timeout(1700); pil('4 × 9', '6 × 6', '9 × 4', '9 + 9 + 9 + 9')
    elif s == 'cSifir': soal('5 + 2 = 7', '5 × 2 = 10', '24', '35', '7', '8', '90', '0')
    elif s == 'bKumpul': ulang('#lp', 5); ada('10 ÷ 2 = 5')
    elif s == 'bKongsi': ulang('#lp', 2); ada('6 ÷ 3 = 2')
    elif s == 'bTolak': ulang('#lp', 2); ada('8 ÷ 4 = 2')
    elif s == 'bSifir':
        for n, q in ((2, 8), (6, 9), (7, 7), (9, 3)): k(f'.pl[data-v="{n}"]').click(); k(f'.tt[data-k="{q}"]').click(); ada(f'{n * q} ÷ {n} = {q}')
    elif s == 'cBahagi': soal('5', '4', '2', '3', '8', '8', '5')
    elif s == 'rKad': ulang('#lp', 3); ada('7 ÷ 2 = 3 baki 1')
    elif s == 'rMangga': ulang('#lp', 3); ada('20 ÷ 6 = 3 baki 2')
    elif s == 'rBetul': k('.kr').nth(0).click(); salah('baki 8'); k('.kr').nth(1).click()
    elif s == 'rRoda': soal('6 baki 1', '5 baki 1', '3 baki 1', '8 baki 2')
    elif s == 'rPuluh': kira(('5', '5 baki 6'), ('8', '8 baki 4'), ('9', '9 baki 9'))
    elif s == 'cBahagi2': kira(('7', '7 baki 1'), ('4', '4 baki 4'), ('5', '5 baki 2'), ('8', '8 baki 8'))
    elif s == 'mCerita':
        pil('107'); salah('susunan')
        for v in (('295', '188', '107'), ('4', '3', '12'), ('83', '8', '3')): pil(*v); g.wait_for_timeout(1900)
    elif s == 'mReka': [k('.sebut').nth(j).click() for j in range(4)]
    elif s == 'cMasalah': soal('176 − 122', '122 + 176', '298', '48 ÷ 6', '8', '15', '6')
    else: return False
    return True
def awal(E, ok):
    ok(E("""(()=>{const bina=L=>{let d={};L.ev.filter(e=>e.j==='isi').forEach(e=>d[e.c]=e.v);return +Object.keys(d).sort((a,b)=>a-b).map(k=>d[k]).join('')};
      for(let i=0;i<1500;i++){const r=n=>Math.floor(Math.random()*n),a=r(900)+100,b=r(a),c=r(1000-a);if(bina(Lazim('−',[a,b]))!==a-b)return false;if(bina(Lazim('+',[a,c]))!==a+c)return false;}
      for(let b=2;b<=10;b++)for(let a=b;a<10*b;a++){const L=Bahagi(a,b);if(bina(L)!==Math.floor(a/b)||L.baki!==a%b)return false}return true})()"""), 'enjin lazim')
    T = lambda N: E(f"Lazim('−',{N}).ev.filter(e=>e.j==='tukar').map(e=>[e.dari,e.a,e.b])")
    ok(T([200, 153]) == [[0, 1, 10], [1, 9, 10]], 'tukar 200'); ok(T([173, 39]) == [[1, 6, 13]], 'tukar 173'); ok(T([374, 96]) == [[1, 6, 14], [0, 2, 16]], 'tukar 374')
    ok(E("Lazim('+',[267,358]).ev.map(e=>e.bawa)") == [1, 1, 0], 'simpanan 267')
uji('t2-operasi', jawab, awal)
