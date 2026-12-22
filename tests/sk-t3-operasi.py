from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas'); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    kata = lambda: g.inner_text('#cakap'); ada = lambda a: ok(a in teks().replace('\xa0', ' '), f'{s}: {a} tiada')
    def soal(*v):
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1400)
    def kira(*S):
        # S: (digit dari kanan / kiri, jawapan akhir). 'T' = Tukar
        for i, (d, a) in enumerate(S):
            if i == 0: # digit salah mesti ditolak
                w = next(x for x in '0123456789' if x != d[0]); k(f'.pdk [data-v="{w}"]').click(); ok('alamak' in g.get_attribute('#tapir', 'class'), s + ': digit salah ditolak'); ok(g.inner_text('.jw') == '?', s + ': belum siap')
            for x in d: k(f'.pdk [data-v="{"tukar" if x == "T" else x}"]').click()
            ok(g.inner_text('.jw') == a, f'{s}: {a}, dapat {g.inner_text(".jw")}'); g.wait_for_timeout(1800 if i < len(S) - 1 else 0)
    def isi(*v):
        for x in v: k(f'button.kad[data-v="{x}"]').click()
    if s == 'tBilang': [k('#lp').click() for _ in range(6)]; ada('1 382 + 6 = 1 388')
    elif s in ('tKumpul', 'eKumpul'): [k('#tk').click() for _ in range(3)]; ada({'tKumpul': '2 148 + 4 = 2 152', 'eKumpul': '15 × 3 = 45'}[s])
    elif s == 'cTambah': kira(('1915', '5 191'), ('7868', '8 687'), ('9794', '4 979'), ('64', '46'), ('763', '367'))
    elif s == 'oSilang':
        for i, n in ((1, 8), (3, 5)):
            for j in range(n): k(f'.bk[data-i="{i}"]').nth(j).click()
            if i == 1: k('.bk[data-i="1"]').nth(8).click(); ok('Cukup' in kata(), 'silang berlebihan')
        ada('4 122')
    elif s == 'oTukar': k('#a1').click(); ok('tidak boleh' in kata() and not lagi(), 'tolak sebelum tukar'); k('#a2').click(); k('#a1').click(); ada('1 238')
    elif s == 'cTolak':
        k('.pdk [data-v="9"]').click(); ok('Tekan Tukar' in kata(), 'perlu tukar'); kira(('T9215', '5 129'), ('2T529', '9 252'), ('TTT2793', '3 972'), ('5178' + '2118', '8 112'), ('1266', '6 621'))
    elif s == 'bTopi': [k('.tp').nth(j).click() for j in (0, 5, 20)]; ada('15 + 20 − 3 = 32')
    elif s == 'bCara': k('.cr2').nth(1).click(); ok(not lagi(), 'cara 2 salah'); k('.cr2').nth(0).click(); ada('9 432')
    elif s == 'bSimbol':
        k('.sm').nth(0).click(); k('.sm').nth(1).click(); k('#sk').click(); ok('4 288' in kata(), 'simbol salah'); k('.sm').nth(0).click(); k('#sk').click(); g.wait_for_timeout(1600)
        k('.sm').nth(0).click(); k('.sm').nth(1).click(); k('.sm').nth(1).click(); k('#sk').click()
    elif s == 'cGabung': kira(('86' + '14', '41'), ('25T75' + '3385', '5 833'), ('7576' + 'T8T636', '6 368'))
    elif s == 'dLompat': [k('#lp').click() for _ in range(3)]; ada('3 × 12 = 36')
    elif s == 'dSifar':
        k('#sk').click(); ok('sifar' in kata() and not lagi(), 'tanpa sifar ditolak')
        for n in (1, 2, 3): [k('.kad[data-v="0"]').click() for _ in range(n)]; k('#sk').click(); g.wait_for_timeout(1800)
        ada('10 000')
    elif s == 'cSifar': k('.kad[data-v="29"]').click(); ok('alamak' in g.get_attribute('#tapir', 'class'), 'salah ditolak'); soal('290', '1 700', '8 000', '1 000', '10')
    elif s == 'cDarab': kira(('501', '105'), ('023', '320'), ('6003', '3 006'))
    elif s == 'eNilai': k('button.kad[data-v="400"]').click(); isi('4 000', '560', '48'); ada('4 608')
    elif s == 'eSemak': k('.kr').nth(0).click(); ok(not lagi(), 'Asin salah'); k('.kr').nth(1).click(); ada('5 160')
    elif s == 'cDarab2': kira(('204', '402'), ('726', '627'), ('0608', '8 060'), ('2799', '9 972'))
    elif s == 'gAgih': [k('#lp').click() for _ in range(12)]; ada('24 ÷ 2 = 12')
    elif s == 'gSifar':
        k('#sk').click(); ok(not lagi(), 'belum potong')
        for n, a in ((1, '690 ÷ 10 = 69'), (2, '8 600 ÷ 100 = 86'), (3, '7 000 ÷ 1 000 = 7')): [k('.kad[data-v="0"]').click() for _ in range(n)]; k('#sk').click(); ada(a); g.wait_for_timeout(2000)
    elif s == 'gBaki': [k('#lp').click() for _ in range(10)]; ada('29 ÷ 3 = 9 baki 2')
    elif s == 'gBaki10':
        for v, a in ((10, '976 baki 8'), (100, '97 baki 68'), (1000, '9 baki 768')): k(f'.kad[data-v="{v}"]').click(); ada(a)
    elif s == 'cBahagi': kira(('168', '168'), ('1009', '1 009'), ('22', '22 baki 1'), ('62', '62 baki 4'), ('87', '87 baki 6'))
    elif s == 'hPadan':
        k('.a[data-n="0"]').click(); k('.b[data-n="1"]').click(); ok(k('.ok').count() == 0, 'padanan salah')
        for i in range(4): k(f'.a[data-n="{i}"]').click(); k(f'.b[data-n="{i}"]').click()
    elif s == 'hBina':
        t = lambda x: [k(f'.kad[data-v="{c}"]').click() for c in x]
        t(['□', '÷', '20', '=', '40']); ok('Baca semula' in kata(), 'ayat salah'); g.wait_for_timeout(1300)
        t(['□', '×', '20', '=', '40']); g.wait_for_timeout(1900); t(['□', '÷', '6', '=', '30']); g.wait_for_timeout(1900); t(['400', '÷', '□', '=', '80'])
    elif s == 'mReka': [k('.sebut').nth(j).click() for j in range(4)]
    elif s == 'mCerita': k('button.kad[data-v="1 440"]').click(); ok('alamak' in g.get_attribute('#tapir', 'class'), 'susunan salah'); isi('6 240', '4 800', '1 440'); g.wait_for_timeout(1900); isi('1 050', '148', '59', '961')
    elif s == 'cMasalah': soal('1 420 + 968', '2 388', '6 × 18', '108', '2 008 ÷ 100', '8')
    else: return False
    return True
def awal(E, ok):
    # enjin bentuk lazim diuji terhadap kiraan sebenar
    ok(E("""(()=>{const bina=(L,o)=>{let d={};L.ev.filter(e=>e.j==='isi').forEach(e=>d[e.c]=e.v);return +Object.keys(d).sort((a,b)=>a-b).map(k=>d[k]).join('')};
      for(let i=0;i<1500;i++){const r=n=>Math.floor(Math.random()*n),a=r(9000)+1000,b=r(a),c=r(10000-a),m=2+r(8),k=1+r(Math.floor(9999/m));
        if(bina(Lazim('−',[a,b]))!==a-b)return false;if(bina(Lazim('+',[a,c]))!==a+c)return false;if(bina(Lazim('×',[k,m]))!==k*m)return false;const h=[2+r(8),10,100,1000][r(4)];if(a>=h&&bina(Bahagi(a,h))!==Math.floor(a/h))return false;}return true})()"""), 'enjin lazim')
    T = lambda op, N: E(f"Lazim('{op}',{N}).ev.filter(e=>e.j==='tukar').map(e=>[e.dari,e.a,e.b])")
    ok(T('−', [8000, 1203]) == [[0, 7, 10], [1, 9, 10], [2, 9, 10]], 'tukar 8 000'); ok(T('−', [1283, 790]) == [[1, 1, 18], [0, 0, 11]], 'tukar 1 283'); ok(T('−', [4910, 1362]) == [[2, 0, 10], [1, 8, 10]], 'tukar 4 910')
    ok(E("Lazim('+',[3215,1997]).ev.map(e=>e.bawa)") == [1, 1, 1, 0], 'simpanan'); ok(E("Bahagi(5045,5).ev.filter(e=>e.j==='turun').map(e=>e.s)") == ['00', '04', '45', '0'], 'bahagi 5 045')
uji('t3-operasi', jawab, awal)
