from sk_rangka import uji
fm = lambda n: f'{n:,}'.replace(',', ' ')
rv = lambda n: str(n)[::-1]
# urutan butang dikira di sini, berasingan daripada enjin JS. T = Tukar
def tolak(a, b, jwp=None):
    k = [int(x) for x in str(a)]; B = [int(x) for x in str(b).zfill(len(k))]; J = str(jwp if jwp is not None else a - b).rjust(len(k)); s = ''
    for c in range(len(k) - 1, -1, -1):
        if J[c] == ' ': break
        while k[c] < B[c]:
            i = c - 1
            while not k[i]: i -= 1
            k[i] -= 1; k[i + 1] += 10; s += 'T'
        s += J[c]
    return s
def darab2(a, b): return rv(a * (b % 10)).ljust(len(str(a)), '0') + '0' + rv(a * (b // 10)) + rv(a * b)
prima = lambda n: n > 1 and all(n % i for i in range(2, n))
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' '); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    ada = lambda a: ok(a in teks(), f'{s}: {a} tiada'); T = g.wait_for_timeout
    salah = lambda m='': ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    v = lambda x: k(f'button[data-v="{x}"]').click()
    def soal(x0, *J):
        v(x0); salah(x0)
        for x in J: v(x); T(1400)
    def isi(*J):
        for x in J: k(f'button.kad[data-v="{x}"]:visible').first.click()
    def kira(*S):
        for i, (d, a) in enumerate(S):
            if i == 0: v(next(x for x in '0123456789' if x != d[0])); salah('digit'); ok(g.inner_text('.jw') == '?', s)
            for x in d: k(f'.pdk [data-v="{"tukar" if x == "T" else x}"]').click()
            ok(g.inner_text('.jw') == a, f'{s}: {a}, dapat {g.inner_text(".jw")}'); T(1800 if i < len(S) - 1 else 0)
    langkah = lambda n: [k('.bt.u').click() for _ in range(n)]
    if s == 'aBetul': soal('dua ratus tiga tiga sembilan', 'dua ratus ribu tiga ratus tiga puluh sembilan'); T(500); v('seratus dua puluh lima ribu tujuh'); salah(); v('seratus dua puluh lima ribu tujuh puluh')
    elif s == 'aJuta': langkah(9); ada('900 000'); langkah(1); ada('1 000 000'); ada('satu juta')
    elif s == 'aTulis':
        [v(x) for x in '230150']; salah('230 150'); T(1100)
        for n in (230015, 580007, 900036, 206081): [v(x) for x in str(n)]; T(1700)
    elif s == 'aNilai': [k('.dg').nth(j).click() for j in range(6)]; [ada(x) for x in ('700 000', '80 000', 'ratus ribu')]
    elif s == 'aCerakin': v('3 ribu'); salah(); isi('3 puluh ribu', '0 ratus', '1 000', '80')
    elif s == 'aBina':
        for i, n in enumerate(('412350', '503241', '503142', '503142', '520314', '531024')):
            [v(x) for x in n]
            if i in (0, 1, 3): salah(n)
            T(1400)
    elif s == 'cNilai': soal('ratus', 'ribu', '100 000', '50 000', '900', '610 437')
    elif s == 'bBanding':
        k('td button').nth(2).click(); salah('ratus ribu dahulu'); [k(f'td button[data-i="{i}"]').first.click() for i in (0, 1)]; v(118200); salah(); v(120290); ada('120 290 lebih daripada 118 200'); T(2100)
        [k(f'td button[data-i="{i}"]').first.click() for i in (0, 1, 2)]; v(536500); ada('536 500 kurang daripada 538 900')
    elif s == 'bSusun':
        k('.kad[data-n="118200"]').click(); salah()
        for n in sorted((118200, 320915, 120290, 98050)): k(f'.kad[data-n="{n}"]').click()
        T(2000)
        for n in sorted((540500, 538900, 536500, 541250), reverse=True): k(f'.kad[data-n="{n}"]').click()
        ok(k('.tangga div').all_inner_texts() == ['541 250', '540 500', '538 900', '536 500'], 'menurun')
    elif s == 'bT': v(600130); salah(); v(600132); v(600133)
    elif s == 'cBanding': soal('395 642', '396 542', 'kurang daripada', 'lebih daripada', '709 417', '860 000')
    elif s == 'bKereta': [k('.gr2').nth(i).click() for i in range(5)]; ada('6 ÷ 3 = 2'); ok(k('.gr2').nth(4).inner_text().count('÷') == 4 and k('.gr2').nth(3).inner_text().count('÷') == 2, 'pembahagi')
    elif s == 'bUji':
        k('.ub').nth(1).click(); salah()
        for i, n in enumerate((7, 8, 9)):
            [k(f'.ub[data-v="{d}"]').click() for d in range(1, n + 1) if n % d == 0]
            if n == 9: v('ya'); salah('9')
            v('ya' if prima(n) else 'bukan'); T(1600 if i < 2 else 0)
    elif s == 'bPerdana': v(1); salah(); v(39); salah(); [v(n) for n in range(1, 41) if prima(n)]
    elif s == 'cPerdana': v(57); salah(); [v(n) for n in (13, 31, 47, 61, 89, 97)]
    elif s == 'nPola':
        for i, x in enumerate(('360 242', '903 405', '219 968', '123 450')): k('.pl').nth(i).click(); [k('#lp').click() for _ in range(4)]; ada(x)
    elif s == 'nLengkap': v(139049); salah(); isi(130049, 132049, 848163, 838163)
    elif s == 'cPola': v(505130); salah(); isi(505132, 505136, 198680, 198380, 503409, 703409)
    elif s == 'nAnggar': soal('370 kg', '740 kg', '60 000', '30 000 g')
    elif s == 'nBundar':
        v(250000); salah()
        for i, (n, j) in enumerate(((241494, 240000), (264405, 300000), (109380, 110000))): v(j); ada(f'{fm(n)} menjadi {fm(j)}'); T(2400 if i < 2 else 0)
    elif s == 'nBukit': v(739998); salah(); v(897285); salah(); v(760528); v(845712)
    elif s == 'cBundar': soal('130 000', '129 000', '610 000', '1 000 000', 'RM300 000', '648 900')
    elif s == 'tAnggar': v(800); salah(); isi(700, 1900, 35300, 895600); ada('933 500'); ada('933 521')
    elif s == 'cTambah': kira((rv(474797), '474 797'), (rv(709068), '709 068'), (rv(209231), '209 231'))
    elif s == 'cTolak': kira((tolak(893075, 2013), '891 062'), (tolak(794105, 75342), '718 763'), (tolak(300000, 392) + tolak(299608, 4157), '295 451'))
    elif s == 'dSifar':
        k('#sk').click(); salah()
        for i, n in enumerate((1, 2, 3)): [v(0) for _ in range(n)]; k('#sk').click(); T(1900 if i < 2 else 0)
        ada('764 000')
    elif s == 'dUlang': langkah(4); ada('4 × 25 000 = 100 000')
    elif s == 'dPetak': v(30000); salah(); isi(300000, 60000, 15000, 60, 80000, 16000, 4000, 16); ada('380 000 + 76 000 + 19 000 + 76 = 475 076')
    elif s == 'dSilap': k('.sl2').nth(0).click(); salah(); k('.sl2').nth(5).click(); ada('583 452')
    elif s == 'cDarab': kira((rv(125784), '125 784'), (darab2(10408, 17), '176 936'), (darab2(7815, 21), '164 115'))
    elif s == 'gSifar':
        k('#sk').click(); salah()
        for i, (n, a) in enumerate(((1, '16 509'), (2, '7 340'), (3, '802'))): [v(0) for _ in range(n)]; k('#sk').click(); ada('= ' + a); T(2000 if i < 2 else 0)
    elif s == 'gMana': k('.kr').nth(0).click(); salah(); k('.kr').nth(1).click(); ada('124 baki 10')
    elif s == 'gBulat': v(710); salah(); isi(710000, 71000, 7100, 710)
    elif s == 'cBahagi': kira(*[(str(a // b), fm(a // b) + (f' baki {a % b}' if a % b else '')) for a, b in ((413427, 7), (138322, 23), (319072, 18))])
    elif s in ('hKereta', 'hKek', 'hIkan', 'hYana'): langkah(2); ada({'hKereta': '4 + 3 × 5 = 19', 'hKek': '48 − 2 × 4 = 40', 'hIkan': '2 + 12 ÷ 3 = 6', 'hYana': 'RM100 ÷ 4 − RM5 = RM20'}[s])
    elif s == 'hMana':
        k('.hm').nth(0).click(); salah()
        for i, j in enumerate((1, 0, 1, 0, 1)): k('.hm').nth(j).click(); T(1600 if i < 4 else 0)
        ada('43 × 3 = 129')
    elif s == 'cGabung': kira((rv(860) + tolak(900, 860), '40'), (rv(654) + rv(738), '738'), (tolak(620, 96) + '131', '131'), (rv(408) + '51', '51'))
    elif s == 'cAnu': soal('m = 12', 'm = 35', 'k = 36 ÷ 12', 'h = 400', 'w = 7 000', 'w = 15')
    elif s == 'cMasalah': soal('120 768', '120 772', '609 280', '(54 − 18) ÷ 6', '1 680', 'RM4 580')
    else: return False
    return True
def awal(E, ok):
    ok(E("""(()=>{const bina=(L,r)=>{let d={};L.ev.filter(e=>e.j==='isi'&&(r===undefined||e.r===r)).forEach(e=>d[e.c]=e.v);return +Object.keys(d).sort((a,b)=>a-b).map(k=>d[k]).join('')};
      for(let i=0;i<1500;i++){const r=n=>Math.floor(Math.random()*n),a=r(900000)+100000,b=r(a),c=r(999999-a),m=2+r(8),k=1+r(Math.floor(999999/m)),h=[2+r(8),10+r(90),100,1000][r(4)],p=11+r(89),q=11+r(Math.floor(999999/p)-10);
        if(bina(Lazim('−',[a,b]))!==a-b||bina(Lazim('+',[a,c]))!==a+c||bina(Lazim('×',[k,m]))!==k*m||bina(Bahagi(a,h))!==Math.floor(a/h))return 'lazim';
        const D=DarabP(q,p);if(bina(D,4)!==q*p||bina(D,2)!==q*(p%10)||bina(D,3)!==q*Math.floor(p/10)*10)return 'darab '+q+' '+p;
        if(+Kekisi(q,p).digit.slice().reverse().join('')!==q*p)return 'kekisi'}return true})()""") is True, 'enjin kiraan')
    for a, b, c in ((205184, 4, [51296, 0]), (871976, 56, [15571, 0]), (459613, 38, [12095, 3]), (124010, 1000, [124, 10])): ok(E(f'(L=>[L.hasil,L.baki])(Bahagi({a},{b}))') == c, f'{a}/{b}')
    ok(E('Array.from({length:100},(_,i)=>i+1).filter(PERDANA)') == [n for n in range(101) if prima(n)] and sum(prima(n) for n in range(101)) == 25, 'perdana')
    for n, t in ((602337, 'enam ratus dua ribu tiga ratus tiga puluh tujuh'), (900036, 'sembilan ratus ribu tiga puluh enam'), (206081, 'dua ratus enam ribu lapan puluh satu'), (1000000, 'satu juta')): ok(E(f'kataJ({n})') == t, t)
uji('t5-nombor', jawab, awal)
