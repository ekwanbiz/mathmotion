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
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' '); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    kata = lambda: g.inner_text('#cakap'); ada = lambda a: ok(a in teks(), f'{s}: {a} tiada'); T = g.wait_for_timeout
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
    if s == 'aBetul': soal('dua ribu empat', 'dua puluh ribu empat'); T(500); v('empat belas ribu sembilan ratus enam')
    elif s == 'aPadan':
        k('.a[data-n="73863"]').click(); k('.b[data-n="15006"]').click(); salah('padanan')
        for n in (73863, 80309, 15006, 28050): k(f'.a[data-n="{n}"]').click(); k(f'.b[data-n="{n}"]').click()
    elif s == 'aTulis':
        [v(x) for x in '35160']; salah('35 160'); T(1100)
        for n in (35016, 40062, 100000): [v(x) for x in str(n)]; T(1700)
    elif s == 'aNilai': [k('.dg').nth(j).click() for j in range(5)]; [ada(x) for x in ('60 000', '2 000', 'puluh ribu')]
    elif s == 'aCerakin': v('6 ribu'); salah(); isi('6 puluh ribu', '3 ratus', '2 000', '300')
    elif s == 'aKod': k('.kd5').nth(0).click(); salah(); [k('.kd5').nth(j).click() for j in (1, 0, 3)]; ok(''.join(k('.kd5').all_inner_texts()) == '83090', 'kod')
    elif s == 'cNilai': soal('ratus', 'puluh ribu', '80', '5 000', '500', '95 304')
    elif s == 'bBanding':
        k('td button').nth(2).click(); salah('ratus dahulu'); k('td button[data-i="0"]').first.click(); v(69711); salah(); v(75141); ada('75 141 lebih daripada 69 711'); T(2100)
        k('td button[data-i="0"]').first.click(); k('td button[data-i="1"]').first.click(); v(13719); ada('13 719 kurang daripada 14 419')
    elif s == 'bSusun':
        k('.kad[data-n="24712"]').click(); salah()
        for n in sorted((24712, 1105, 75141, 69711)): k(f'.kad[data-n="{n}"]').click()
        T(2000)
        for n in sorted((15367, 13719, 15202, 14419), reverse=True): k(f'.kad[data-n="{n}"]').click()
        ok(k('.tangga div').all_inner_texts() == ['15 367', '15 202', '14 419', '13 719'], 'menurun')
    elif s == 'bK': v(52171); salah(); v(54001); v(58145)
    elif s == 'cBanding': soal('45 909', '42 093', 'lebih daripada', 'kurang daripada', '59 112', '70 065')
    elif s == 'bGenap': k('.gg').nth(1).click(); k('.gg').nth(0).click(); ok(k('.gg').nth(0).locator('.pil').count() == 7 and k('.gg').nth(1).locator('.pil').count() == 9, 'pasangan'); ada('baki 1: nombor ganjil')
    elif s == 'bAkhir': v(7); salah(); [v(n) for n in range(2, 21, 2)]
    elif s == 'bKelas': k('.kb').nth(1).click(); salah(); [k('.kb').nth(n % 2).click() for n in (50204, 16783, 76000, 84316, 64271, 90909)]
    elif s == 'cGenap': soal('genap', 'ganjil', '1 898', '2 053', '5')
    elif s == 'nBalang': soal('1 000', '5 500', '10 005', '20 ℓ')
    elif s == 'nBundar':
        v(13000); salah()
        for i, (n, j) in enumerate(((12295, 12000), (38704, 40000), (19500, 20000), (63988, 60000))): v(j); ada(fm(j)); T(2400 if i < 3 else 0)
    elif s == 'nBuku': v(58600); salah(); v(54200); v(48720)
    elif s == 'cBundar': soal('50 000', '40 000', '30 000', '100 000', 'RM85 000', '46 200')
    elif s == 'nPola':
        for i, x in enumerate(('28 034', '9 989', '60 730', '84 275')): k('.pl').nth(i).click(); [k('#lp').click() for _ in range(4)]; ada(x)
    elif s == 'nIkan': v(15717); salah(); isi(15807, 15907, 16007)
    elif s == 'cPola': v(14077); salah(); isi(14074, 14081, 20731, 20713, 62264, 64264)
    elif s == 'tAnggar': v(10000); salah(); isi(11000, 11000, 11000, 7000); ada('40 000'); ada('40 043')
    elif s == 'cTambah': kira((rv(41899), '41 899'), (rv(19203), '19 203'), (rv(21660), '21 660'), (rv(26902), '26 902'))
    elif s == 'oMana': k('.kr').nth(0).click(); salah(); k('.kr').nth(1).click(); ada('25 350')
    elif s == 'cTolak': kira((tolak(78175, 2155), '76 020'), (tolak(93000, 16000), '77 000'), (tolak(40000, 12315) + tolak(27685, 5932), '21 753'), (tolak(60000, 42310, 42310), '42 310'))
    elif s in ('dKuih', 'hTart'): k('.bt.u').click(); k('.bt.u').click(); ada({'dKuih': '12 × 10 = 100 + 20 = 120', 'hTart': '8 × 6 ÷ 4 = 12'}[s])
    elif s == 'dSifar':
        k('#sk').click(); salah()
        for i, n in enumerate((2, 3, 1)): [v(0) for _ in range(n)]; k('#sk').click(); T(1900 if i < 2 else 0)
        ada('68 750')
    elif s == 'dPetak': v(600); salah(); isi(6000, 1800, 480, 400, 120, 32); ada('6 400 + 1 920 + 512 = 8 832')
    elif s == 'dSilap': k('.bs').nth(0).click(); salah(); k('.bs').nth(1).click(); ada('1 428')
    elif s == 'cDarab': kira((rv(84574), '84 574'), (darab2(37, 94), '3 478'), (darab2(709, 65), '46 085'))
    elif s == 'gSifar':
        k('#sk').click(); salah()
        for i, (n, a) in enumerate(((1, '1 240'), (2, '593'), (3, '43'))): [v(0) for _ in range(n)]; k('#sk').click(); ada('= ' + a); T(2000 if i < 2 else 0)
    elif s == 'gCiku': [k('#lp').click() for _ in range(4)]; ada('100 ÷ 25 = 4')
    elif s == 'gBaki':
        for n in (10, 100, 1000): v(n); ada(f'{fm(62197 // n)} baki {62197 % n}')
    elif s == 'gTeka': [v(x) for x in '23697']; salah('bukan terbesar'); T(1900); [v(x) for x in '63297']; ada('632 baki 97')
    elif s == 'cBahagi': kira(*[(str(a // b), fm(a // b)) for a, b in ((75096, 7), (920, 23), (16470, 54))])
    elif s == 'hMana': k('.cr2').nth(1).click(); salah(); k('.cr2').nth(0).click(); ada('42 463')
    elif s == 'cGabung': kira((tolak(800, 129) + rv(1426), '1 426'), (rv(69506) + tolak(69506, 137), '69 369'))
    elif s == 'hRantai': v('910'); salah(); isi('9 100', '36 400', '3 640')
    elif s == 'cGabung2': kira(('4' + rv(28), '28'), (darab2(504, 11) + '693', '693'))
    elif s == 'cAnu': soal('m = 82 + 45', 'm = 82 − 45', 'f = 7', 'f = 7', 'f = 11', 'f = 7')
    elif s == 'cMasalah': soal('14 + 12', '14 × 12', '168', '42', '25', '65 703')
    else: return False
    return True
def awal(E, ok):
    ok(E("""(()=>{const bina=(L,r)=>{let d={};L.ev.filter(e=>e.j==='isi'&&(r===undefined||e.r===r)).forEach(e=>d[e.c]=e.v);return +Object.keys(d).sort((a,b)=>a-b).map(k=>d[k]).join('')};
      for(let i=0;i<1500;i++){const r=n=>Math.floor(Math.random()*n),a=r(90000)+10000,b=r(a),c=r(100000-a),m=2+r(8),k=1+r(Math.floor(99999/m)),h=[2+r(8),10+r(90),100,1000][r(4)],p=11+r(89),q=11+r(Math.floor(99999/p)-10);
        if(bina(Lazim('−',[a,b]))!==a-b||bina(Lazim('+',[a,c]))!==a+c||bina(Lazim('×',[k,m]))!==k*m||bina(Bahagi(a,h))!==Math.floor(a/h))return 'lazim';
        const D=DarabP(q,p);if(bina(D,4)!==q*p||bina(D,2)!==q*(p%10)||bina(D,3)!==q*Math.floor(p/10)*10)return 'darab '+q+' '+p;
        if(+Kekisi(q,p).digit.slice().reverse().join('')!==q*p)return 'kekisi'}return true})()""") is True, 'enjin kiraan')
    ok(E("Kekisi(2094,39).digit.join('')") == '666180', 'kekisi buku')
    ok(E("Lazim('−',[60000,7085]).ev.filter(e=>e.j==='tukar').map(e=>[e.dari,e.a,e.b])") == [[0, 5, 10], [1, 9, 10], [2, 9, 10], [3, 9, 10]], 'tukar 60 000')
    for a, b, c in ((98070, 65, [1508, 50]), (89930, 29, [3101, 1]), (14186, 32, [443, 10]), (30546, 6, [5091, 0])): ok(E(f'(L=>[L.hasil,L.baki])(Bahagi({a},{b}))') == c, f'{a}/{b}')
    for n, t in ((13701, 'tiga belas ribu tujuh ratus satu'), (100000, 'seratus ribu'), (20004, 'dua puluh ribu empat'), (40062, 'empat puluh ribu enam puluh dua')): ok(E(f'kataB({n})') == t, t)
uji('t4-nombor', jawab, awal)
