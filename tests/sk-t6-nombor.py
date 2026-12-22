from fractions import Fraction as F
from sk_rangka import uji
fm = lambda n: f'{n:,}'.replace(',', ' ')
rv = lambda n: str(n)[::-1]
prima = lambda n: n > 1 and all(n % i for i in range(2, n))
J = 1000000
def tolak(a, b):
    """urutan butang pinjam dan digit, dikira berasingan daripada enjin JS. T = Tukar"""
    k = [int(x) for x in str(a)]; B = [int(x) for x in str(b).zfill(len(k))]; R = str(a - b).rjust(len(k)); s = ''
    for c in range(len(k) - 1, -1, -1):
        if R[c] == ' ': break
        while k[c] < B[c]:
            i = c - 1
            while not k[i]: i -= 1
            k[i] -= 1; k[i + 1] += 10; s += 'T'
        s += R[c]
    return s
# kunci jawapan dikira semula dengan pecahan tepat, bukan disalin
KIRA = {
    'cGabung': [(F('0.8') - F('0.44') + F(7, 5), '1.76 juta'), (F('6.3') / 9 * 7, '4 9/10 juta'), (F('1.05') + 8 * F(9, 10), '8.25 juta'), (4 * (F('1.36') - F(1, 4)), '4.44 juta'), (F('3.7') + F(3, 2) / 6, '3.95 juta')],
    'cAnu': [(F(3, 2) + F(25, 4), '7 3/4 juta'), (F('0.027') / 9 * J, '3 000'), (F('0.01') / 5 * 2 * J, '4 000'), (F(31, 4) - F('1.2') * 4, '2.95 juta'), (F(408000, 24) - 13000, '4 000')],
    'cMasalah': [(F(6008351 + 6 * 1000), '6 014 351'), (F('0.063') / 90 * 4 * J, '2 800'), (F(5, 4) - 3 * F('0.003'), '1.241 juta'), (F(31, 8) / 5 * 7, '5.425 juta'), ((F('0.06') + F(1, 8)) * 15, '2.775 juta')],
}
def nilai(t):
    t = t.replace(' juta', '')
    if '/' in t: a = t.split(); return sum(F(x) for x in a)
    return F(t.replace(' ', ''))
for L in KIRA.values():
    for a, t in L: assert a == nilai(t), (a, t)
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' '); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    ada = lambda a: ok(a in teks(), f'{s}: {a} tiada'); T = g.wait_for_timeout
    salah = lambda m='': ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    v = lambda x: k(f'button[data-v="{x}"]').click()
    pil = lambda: g.evaluate("[...document.querySelectorAll('#pentas .baris .kad')].map(b=>{const c=b.cloneNode(true);c.querySelectorAll('.pc').forEach(p=>p.replaceWith(p.children[0].textContent+'/'+p.children[1].textContent));return c.textContent.replace(/\\s+/g,' ').trim()})")
    def soal(*W):
        """W: teks jawapan betul; pilihan salah pertama diuji dahulu"""
        for i, x in enumerate(W):
            P = pil(); ok(P.count(x) == 1, f'{s}: {x} dalam {P}')
            if i == 0: k('.baris .kad').nth(next(j for j, p in enumerate(P) if p != x)).click(); salah(); T(100)
            k('.baris .kad').nth(P.index(x)).click(); T(1400)
    def isi(*W):
        for x in W: k(f'button.kad[data-v="{x}"]:visible').first.click()
    def kira(*S):
        for i, (d, a) in enumerate(S):
            if i == 0: v(next(x for x in '0123456789' if x != d[0])); salah('digit'); ok(g.inner_text('.jw') == '?', s)
            for x in d: k(f'.pdk [data-v="{"tukar" if x == "T" else x}"]').click()
            ok(g.inner_text('.jw') == a, f'{s}: {a}, dapat {g.inner_text(".jw")}'); T(1800 if i < len(S) - 1 else 0)
    langkah = lambda n: [k('.bt.u').first.click() for _ in range(n)]
    def pasang(n):
        k('[data-b]').first.click(); salah('tiada kad kiri')
        for i in range(n):
            k(f'[data-a="{i}"]').click()
            if i == 0: k('[data-b="1"]').click(); salah('pasangan')
            k(f'[data-b="{i}"]').click()
    if s == 'aBetul': v('empat juta empat puluh lima ribu tujuh ratus sembilan puluh dua'); salah(); v('empat juta empat ratus lima ribu tujuh ratus sembilan puluh dua'); T(1900); v('tujuh juta dua ratus sembilan puluh ribu lima')
    elif s == 'aJuta': langkah(9); ada('9 000 000'); langkah(1); ada('10 000 000'); ada('sepuluh juta')
    elif s == 'aPeranti': [k('.pt').nth(i).click() for i in range(4)]; ada('dua juta lapan ratus ribu lapan ratus enam')
    elif s == 'aTulis':
        [v(x) for x in '3504130']; salah('3 504 130'); T(1100)
        for n in (3504013, 8000080, 3000006, 5015078): [v(x) for x in str(n)]; T(1700)
    elif s == 'aAbakus':
        k('#sk').click(); salah()
        for i, n in enumerate((2030104, 1200013)): [k(f'[data-i="{j}"][data-d="1"]').click() for j, d in enumerate(str(n)) for _ in range(int(d))]; k('#sk').click(); T(2400 if not i else 0)
        ada('satu juta dua ratus ribu tiga belas')
    elif s == 'aBina':
        for i, n in enumerate(('5391647', '3541697', '3647915', '3647915', '3791465', '3915764')):
            [v(x) for x in n]
            if i in (0, 1, 3): salah(n)
            T(1400)
    elif s == 'cNombor': soal('6 003 907', '4 000 302', 'lima juta tujuh ratus ribu seratus enam', 'ratus ribu', '10 000 000')
    elif s == 'bLompat':
        for i, (a, b) in enumerate(((2390795, 800), (6890740, -J), (7657850, -400))): k('.pl').nth(i).click(); [k('#lp').click() for _ in range(4)]; ada(fm(a + 4 * b))
    elif s == 'bDua': langkah(4); v(4); salah(); v(8)
    elif s == 'bRajah': langkah(4); ada('7 × 7 = ?'); v(42); salah(); v(49); ada('7 × 7 = 49')
    elif s == 'bMancis': langkah(4); ada('Rajah 5: 18')
    elif s == 'cPola':
        v(4365116); salah(); isi(4164116 + 200000, 4164116 + 400000, 7208185 - 3 * 102900, 12800 * 8, 12800 * 64)
    elif s in ('dSuku', 'dPadan'): pasang(4)
    elif s == 'dPerpuluhan':
        k('.dt').nth(1).click(); salah()
        for i, x in enumerate(('0.75', '1.2', '1.023')): [k('.dt').nth(j).click() for j in range(len(x) + 1)]; T(2000 if i < 2 else 0)
        ada('satu perpuluhan sifar dua tiga juta')
    elif s == 'dTulis':
        v(5); salah()
        for x in ('35', '7401', '638', '4026'): [v(d) for d in x]; T(2000)
    elif s == 'dMana': k('.mk2').nth(0).click(); salah(); k('.mk2').nth(2).click()
    elif s == 'cPecahan': soal('1/8 juta', '5 7/10 juta', 'satu perpuluhan sifar tiga empat juta', 'satu tiga suku juta', '7.6 juta')
    elif s in ('eGerak', 'eKiri'):
        k('#sk').click(); salah()
        for i, a in enumerate(('5.78 juta = 5 780 000', '0.674 juta = 674 000', '8.91 juta = 8 910 000') if s == 'eGerak' else ('700 000 = 0.7 juta', '5 230 000 = 5.23 juta', '3 725 000 = 3.725 juta')): [v('g') for _ in range(6)]; k('#sk').click(); ada(a); T(2200 if i < 2 else 0)
    elif s == 'eCarta': [k('.cj').nth(i).click() for i in range(5)]; [ada(fm(J // n)) for n in (2, 4, 5, 8, 10)]
    elif s == 'eJalur': [k('.pl5').nth(i).click() for i in range(3)]; ada('3 600 000')
    elif s == 'eGaris': v('2 250 000'); salah(); v(fm(int(F(19, 8) * J))); v(fm(int(F(23, 8) * J)))
    elif s == 'cTukar':
        v('60 000'); salah()
        for x in ('600 000', '3/5 juta', '750 000', '0.75 juta', '2 800 000', '2 4/5 juta', '3.5 juta', '3 1/2 juta', '9 625 000', '9.625 juta'): v(x)
    elif s == 'fMana': k('.mk2').nth(0).click(); salah(); k('.mk2').nth(1).click()
    elif s == 'cAsas': kira((rv(4420000), '4 420 000'), (tolak(6732189, 5401207), '1 330 982'), (rv(168), '1.68 juta'), ('3075', '3.075 juta'))
    elif s in ('gKontena', 'gPil'): langkah(3); ada({'gKontena': '175 000', 'gPil': '460 180'}[s])
    elif s == 'gMana': k('.mk2').nth(0).click(); salah(); k('.mk2').nth(1).click()
    elif s == 'gDulu':
        k('.op').nth(1).click(); salah()
        for i, (j, a) in enumerate(((0, '3.3 juta'), (0, '7.5 juta'), (1, '9.4 juta'), (0, '0.06 juta'), (1, '0.07 juta'))): k('.op').nth(j).click(); ada(a); T(2400 if i < 4 else 0)
    elif s in KIRA: soal(*[t for _, t in KIRA[s]])
    elif s == 'uMesin':
        v('× 3'); salah(); v('÷ 3'); T(1000); v('× 2'); ada('500 000'); T(2700); v('− 0.04 juta'); T(1000); v('+ 0.1 juta'); ada('100 200')
    elif s == 'pKenal': [k('.pk').nth(i).click() for i in (0, 1)]
    elif s == 'pUji':
        k('.ub').nth(1).click(); salah()
        for i, n in enumerate((51, 53)):
            [k(f'.ub[data-v="{d}"]').click() for d in range(1, n + 1) if n % d == 0]
            if not i: v('perdana'); salah()
            v('perdana' if prima(n) else 'gubahan'); T(1700 if not i else 0)
    elif s == 'pKelas':
        k('.kbk').nth(1).click(); salah()
        for n in (11, 8, 24, 29, 1, 35, 41, 67, 0, 80): k('.kbk').nth(2 if n < 2 else 0 if prima(n) else 1).click()
    elif s == 'sPola': [k('[data-r="0"]').click() for _ in range(4)]; k('[data-r="0"]').click(); salah(); [k('[data-r="1"]').click() for _ in range(2)]; ada('4 095 204: nombor kelima')
    elif s == 'sRoda':
        w = lambda n: k(f'g[data-v="{n}"]').click()
        w(77); w(53); salah('24'); w(87); w(73); ada('87 gubahan')
    else: return False
    return True
def awal(E, ok):
    ok(E("""(()=>{const bina=(L,r)=>{let d={};L.ev.filter(e=>e.j==='isi'&&(r===undefined||e.r===r)).forEach(e=>d[e.c]=e.v);return +Object.keys(d).sort((a,b)=>a-b).map(k=>d[k]).join('')};
      const r=n=>Math.floor(Math.random()*n);for(let i=0;i<1500;i++){const k=10**r(4),t=v=>(v/k).toFixed(Math.log10(k)|0||(k>1?1:0)),a=r(9000000)+1000000,b=r(a),m=2+r(8),h=[2+r(8),10+r(90)][r(2)],p=11+r(89),q=11+r(90000);
        if(bina(Lazim('−',[a,b]))!==a-b||bina(Lazim('+',[a,b]))!==a+b||bina(Lazim('×',[q,m]))!==q*m||bina(Bahagi(a,h))!==Math.floor(a/h))return 'lazim '+[a,b,m,h];
        const D=DarabP(q,p);if(bina(D,4)!==q*p||bina(D,2)!==q*(p%10)||bina(D,3)!==q*Math.floor(p/10)*10)return 'darab '+q+' '+p}return true})()""") is True, 'enjin kiraan')
    for x, a in (("Lazim('+',['4.052','3.375'],{jt:1})", '7.427 juta'), ("Lazim('−',['0.4','0.372'],{jt:1})", '0.028 juta'), ("Lazim('×',['0.75',9],{jt:1})", '6.75 juta'), ("Bahagi('8.25',3,{jt:1})", '2.75 juta'), ("Bahagi('27.000',8)", '3.375'), ("Bahagi(2460000,80)", '30 750'), ("DarabP(102000,29)", '2 958 000'), ("DarabP('0.086',13)", '1.118')): ok(E(f'jwp({x})') == a, x)
    for n, t in ((1237483, 'satu juta dua ratus tiga puluh tujuh ribu empat ratus lapan puluh tiga'), (3000006, 'tiga juta enam'), (5015078, 'lima juta lima belas ribu tujuh puluh lapan'), (10000000, 'sepuluh juta'), (4001000, 'empat juta seribu')): ok(E(f'kataJ({n})') == t, t)
    ok(E('Array.from({length:101},(_,i)=>i).filter(PERDANA)') == [n for n in range(101) if prima(n)], 'perdana')
    ok(E("[...new Set(Object.values(A).map(s=>s.sp))].sort().join()") == '1.1.1,1.1.2,1.1.3,1.1.4,1.1.5,1.2.1,1.3.1,1.4.1', 'semua SP')
if __name__ == '__main__': uji('t6-nombor', jawab, awal)
