from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    salah = lambda m: ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    rapat = lambda t: ''.join(t.split())
    ada = lambda a: ok(rapat(a) in rapat(g.inner_text('#pentas')), f'{s}: {a} tiada')
    def soal(x0, *v):
        k(f'.kad[data-v="{x0}"]').click(); salah(x0)
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1600)
    def kira(*S):
        for i, (d, a) in enumerate(S):
            if i == 0: w = next(x for x in '0123456789' if x != d[0]); k(f'.pdk [data-v="{w}"]').click(); salah('digit')
            for x in d: k(f'.pdk [data-v="{"tukar" if x == "T" else x}"]').click()
            ok(g.inner_text('.jw') == a, f'{s}: {a}, dapat {g.inner_text(".jw")}'); g.wait_for_timeout(1800 if i < len(S) - 1 else 0)
    def pecahan(x0, *S):
        k(f'.kad[data-v="{x0}"]').click(); salah(x0)
        for i, (v, a) in enumerate(S):
            for x in v: k(f'.kad[data-v="{x}"]').click()
            ok(rapat(g.inner_text('.hasil')).endswith('=' + a), f'{s}: {a}, dapat {g.inner_text(".hasil")!r}'); g.wait_for_timeout(2100 if i < len(S) - 1 else 0)
    def warna(*N):
        k('#sk').click(); salah('kosong')
        for i, n in enumerate(N):
            [k('.kad[data-v="10"]').click() for _ in range(n // 10)]; [k('.kad[data-v="1"]').click() for _ in range(n % 10)]; k('#sk').click(); ok(k('.p100 i[style]').count() == n, f'{s}: {n} petak'); g.wait_for_timeout(2100 if i < len(N) - 1 else 0)
    def padan(r, n):
        k('.kd[data-r="0"][data-n="0"]').click(); [k(f'.kd[data-r="{i}"][data-n="1"]').click() for i in range(1, r)]; salah('padanan')
        for j in range(n): [k(f'.kd[data-r="{i}"][data-n="{j}"]').click() for i in range(r)]
    if s == 'wBelon': soal('4/10', '1/10', '2/10', '3/10', '4/10')
    elif s == 'sCarta': k('.crt[data-v="3/5"]').click(); salah('3/5'); [k(f'.crt[data-v="{x}"]').click() for x in ('2/4', '3/6', '4/8', '5/10')]
    elif s == 'mMudah':
        k('.kad[data-v="3"]').click(); salah('÷3')
        for i, v in enumerate(((2,), (3,), (2, 2), (2,))): [k(f'.kad[data-v="{x}"]').click() for x in v]; g.wait_for_timeout(2300 if i < 3 else 0)
        ada('Bentuk termudah 8 10 ialah 4 5')
    elif s == 'cSetara': soal('1/6', '4/6', '8/10', '6/8', '2/3')
    elif s == 'tHeks': [k('#lp').click() for _ in range(11)]; ada('11 6 ialah pecahan tak wajar')
    elif s == 'tAsing': k('.kb').nth(0).click(); salah('kotak'); [k('.kb').nth(b).click() for b in (1, 0, 1, 0, 1, 0, 0, 0)]
    elif s == 'cCampur': soal('2 3/8', '2 5/8', '21/8', '1 4/9', '13/9')
    elif s == 'aSama': k('.kt').nth(1).click(); k('.kt').nth(2).click(); ada('= 3 5')
    elif s == 'aBetul': k('.kr').nth(0).click(); salah('kiri'); k('.kr').nth(1).click(); ada('2 5 = 4 10')
    elif s == 'cTambahP': pecahan(7, ((6,), '67'), ((3, 8), '89'), ((4, 7), '78'), ((2, 9), '910'), ((5, 8, 2), '45'))
    elif s == 'cTolakP': pecahan(12, ((2, 2), '14'), ((3, 4), '49'), ((2, 1), '18'), ((5, 2, 2), '15'), ((2, 3), '310'))
    elif s == 'cAnuP': soal('3/8', '4/8', '6/10', '3/5', '4/5')
    elif s == 'kPiza': [k('[role=button]').nth(j).click(force=True) for j in (1, 3, 5)]; ada('= 1 2')
    elif s == 'kGaris': [k('#lp').click() for _ in range(4)]; ada('= 2 7')
    elif s == 'pWarna': warna(8, 23, 65)
    elif s == 'rWarna': warna(9, 71, 40)
    elif s == 'pPadan': padan(2, 4)
    elif s == 'rPadan': padan(3, 4)
    elif s == 'pBanding': k('.bd').nth(1).click(); salah('0.2'); k('.bd').nth(0).click(); ada('0.45 lebih besar daripada 0.2')
    elif s == 'cPerpuluhan': soal('1.0', '0.10', 'sifar perpuluhan enam sifar', '0.11', '0.52', '0.8')
    elif s == 'cTambahT': kira(('980', '0.89'), ('090', '0.90'), ('230', '0.32'))
    elif s == 'cTolakT': kira(('110', '0.11'), ('T630', '0.36'), ('T910', '0.19'))
    elif s == 'rSebut': [k('.sebut').nth(j).click() for j in range(4)]; ada('seratus peratus'); ada('dua puluh tujuh peratus')
    elif s == 'cPeratus': soal('2.5', '0.25', '0.03', '42%', '7%', '0.4')
    elif s == 'qCerita':
        isi = lambda *v: [k(f'button.kad[data-v="{x}"]').click() for x in v]
        isi('5/8'); salah('susunan'); isi('1/2', '1/8', '5/8'); g.wait_for_timeout(1900); isi('0.6', '0.25', '0.35')
    elif s == 'qReka': [k('.sebut').nth(j).click() for j in range(4)]
    elif s == 'cMasalah': soal('3/8 − 1/4', '1/4 + 3/8', '5/8', '0.17 − 0.08', '0.09', '0.30')
    else: return False
    return True
def awal(E, ok):
    ok(E("""(()=>{const bina=L=>L.ev.filter(e=>e.j==='isi').map(e=>e.v).reverse().reduce((a,v)=>a*10+v,0);
      for(let i=0;i<1500;i++){const r=n=>Math.floor(Math.random()*n),a=r(99)+1,b=r(a),c=r(100-a),t=x=>(x/100).toFixed(2);if(bina(Lazim('−',[t(a),t(b)]))!==a-b)return false;if(bina(Lazim('+',[t(a),t(c)]))!==a+c)return false}return true})()"""), 'enjin perpuluhan')
    for op, N, a in (('+', ['0.25', '0.4'], '0.65'), ('+', ['0.3', '0.5'], '0.8'), ('−', ['0.6', '0.13'], '0.47'), ('−', ['0.9', '0.55'], '0.35')): ok(E(f"Lazim('{op}',{N}).teks") == a, a)
    ok(E("Lazim('−',['0.6','0.13']).ev.filter(e=>e.j==='tukar').map(e=>[e.dari,e.a,e.b])") == [[1, 5, 10]], 'tukar 0.60')
    for a, b, t in ((3, 4, 'tiga perempat'), (1, 2, 'satu perdua'), (16, 100, 'enam belas perseratus'), (2, 9, 'dua persembilan')): ok(E(f'namaPc({a},{b})') == t, t)
uji('t3-pecahan', jawab, awal)
