from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); teks = lambda: g.inner_text('#pentas').replace('\xa0', ' '); T = g.wait_for_timeout
    selesai = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    salah = lambda m='': ok('alamak' in g.get_attribute('#tapir', 'class') and not selesai(), f'{s}: {m} mesti ditolak')
    ada = lambda a: ok(''.join(a.split()) in ''.join(teks().split()), f'{s}: {a} tiada')
    def soal(*v):
        k(f'.kad:not([data-v="{v[0]}"])').first.click(); ok(not k('.kad.ok').count() and not selesai(), s + ': salah ditolak')
        for x in v: k(f'.kad[data-v="{x}"]').click(); T(1400)
    titik = lambda *p: [k(f'.ttk[data-p="{x}"]').click() for x in p]
    J = lambda a, b: f'{abs(a[0]-b[0])} unit mengufuk, {abs(a[1]-b[1])} unit mencancang'
    O = (0, 0)
    if s == 'aTekan': titik('5,3'); salah('singa'); titik('1,4', '5,2', '5,3', '0,5'); ada('jeti (0, 5)'); ok(k('.snr .hasil').count() == 4, 'empat tempat')
    elif s == 'aBaca':
        n = lambda v: k(f'.kkn .bt[data-v="{v}"]').click(); n(2); salah('tertukar')
        for x, y in ((4, 2), (2, 5), (6, 4), (0, 3)): n(x); n(y); ada(f'{x} unit mengufuk {y} unit mencancang'); T(1600)
    elif s == 'aCuba': soal(J(O, (0, 3)), J(O, (3, 5)), J(O, (5, 0)))
    elif s == 'bGerak':
        d = lambda x, n=1: [k(f'.nav4 [data-d="{x}"]').click() for _ in range(n)]
        d('0,1', 3); ok(not selesai(), 'belum sampai'); d('1,0'); T(2300); d('1,0', 4); T(2300)
        d('-1,0', 3); d('0,-1', 2); ada('3 unit mengufuk 2 unit mencancang')
    elif s == 'bHuruf': titik('5,3'); salah('j'); titik('1,2'); T(1800); titik('1,4'); T(1800); titik('4,3'); ok(not selesai(), 'dua jawapan'); titik('2,3'); ada('Dari e ke i dan k')
    elif s == 'bCuba': soal(J((2, 1), (6, 0)), J((2, 4), (2, 1)), J((2, 1), (5, 6)), J((3, 6), (4, 9)), J((6, 2), (2, 3)))
    elif s == 'nDodol':
        p = lambda v: k(f'.pil3 .kad[data-v="{v}"]').click(); p(10); salah('terbalik')
        for a, b in ((11, 10), (10, 11), (13, 2)): p(a); p(b); ada(f'{a} : {b}'); T(2000 if a != 13 else 0)
    elif s == 'nUnit': k('.kd3').nth(0).click(); salah(); k('.kd3').nth(1).click()
    elif s == 'nCuba': soal('3 : 2', '3 : 5', '2 : 3', '4 : 9', '11 : 45')
    elif s == 'dBarli': [k('#lp').click() for _ in range(4)]; ada('4 × RM7.30 = RM29.20'); k('.kad[data-v="tidak cukup"]').click(); salah(); k('.kad[data-v="cukup"]').click(); ada('RM0.80')
    elif s == 'dAgar':
        k('#sk').click(); salah('1 adunan')
        for i, (n, a) in enumerate(((2, '800 mℓ'), (4, '1 200 mℓ'), (1, '15 g'))): [k('.stp [data-d="1"]').click() for _ in range(n)]; ada(a); k('#sk').click(); T(2400 if i < 2 else 0)
    elif s == 'dCuba': soal('RM5.70', '3 kg', 'RM29', '1 620 kad', '3 kg gula')
    elif s == 'mCuba': soal(J((3, 1), (3, 5)), '5 : 2', '6 cawan', '2 : 3', '1 : 4')
    else: return False
    return True
def awal(E, ok):
    ok(E("(()=>{const G=satah(6,6,56);return [0,1,2,3,4,5,6].every(i=>G.X(i)-G.X(0)===56*i&&G.Y(0)-G.Y(i)===56*i)})()"), 'jarak grid sama')
    # bilangan lompatan mesti sama dengan jarak
    for a, b in (([0, 0], [5, 3]), ([4, 0], [6, 5]), ([2, 5], [0, 1]), ([1, 0], [5, 3]), ([5, 5], [1, 2])): ok(E(f"(lompat(satah(6,6,56),{a},{b}).match(/Q/g)||[]).length") == abs(a[0]-b[0]) + abs(a[1]-b[1]), f'lompatan {a} {b}')
    ok(300 / 200 * 600 == 900 and round(8.5 * 2.4, 2) == 20.4 and 36 / 3 * 40 == 480 and 80 / 400 * 700 == 140 and round(7.3 * 4, 2) == 29.2, 'kadaran')
uji('t5-koordinat', jawab, awal)
