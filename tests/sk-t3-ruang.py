from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    salah = lambda m: ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    ada = lambda a: ok(a in g.inner_text('#pentas').replace('\xa0', ' '), f'{s}: {a} tiada')
    titik = lambda i: g.evaluate("i=>document.querySelectorAll('#pentas .tk')[i].onclick()", i)
    def soal(x0, *v):
        k(f'.kad[data-v="{x0}"]').click(); salah(x0)
        for x in v: k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1500)
    if s in ('pKenal', 'pBukan', 'gKenal'): [k('.kb3').nth(j).click() for j in range(k('.kb3').count())]
    elif s == 'pKira':
        ok(k('.tk').count() == 6, '6 bucu'); [titik(i) for i in range(6)]; g.wait_for_timeout(1400); ok(k('.tk').count() == 9, '9 tepi'); [titik(i) for i in range(9)]
        k('.kad[data-v="6"]').click(); salah('6 permukaan'); k('.kad[data-v="5"]').click(); ada('5 permukaan rata')
    elif s == 'pCiri': k('.kad[data-v="8"]').click(); salah('8'); [k(f'.kad[data-v="{v}"]').click() for v in (12, 5, 6)]
    elif s == 'pAsing': k('.ktk').nth(1).click(); salah('kuboid'); [k('.ktk').nth(b).click() for b in (0, 1, 0, 1, 1, 0, 1)]
    elif s == 'cPrisma': soal('prisma segi empat sama', 'prisma segi tiga', 'prisma segi empat sama', 'prisma segi empat tepat')
    elif s == 'gKira': [titik(i) for i in range(7)]; g.wait_for_timeout(1700); [titik(i) for i in range(8)]; ada('heptagon: 7 bucu, 7 sisi lurus'); ada('oktagon: 8 bucu, 8 sisi lurus')
    elif s == 'gSekata':
        for i in (0, 2, 3): k('.rk').nth(i).click(); salah(i)
        k('.rk').nth(1).click(); k('.rk').nth(4).click(); g.wait_for_timeout(700)
    elif s == 'gCorak': [k('.pn').first.click() for _ in range(5)]; ada('6 pentagon')
    elif s == 'gReka':
        for i in range(7): k('.wn').nth(i % 6).click(); titik((12, 13, 22, 24, 33, 34, 23)[i])
    elif s == 'cPoligon': soal('oktagon', 'heksagon', 'oktagon', 'heptagon', 'heksagon')
    elif s == 'xLipat': k('#lp').click(); ok(not lagi(), 'perlu buka'); k('#lp').click(); ada('paksi simetri')
    elif s == 'xBenar':
        k('.kad[data-v="Bukan"]').click(); salah('rumah tegak')
        for v in ('Ya', 'Bukan', 'Ya', 'Bukan'): k(f'.kad[data-v="{v}"]').click(); g.wait_for_timeout(2200)
    elif s == 'xPenta': [titik(i) for i in range(5)]; ada('5 paksi simetri')
    elif s == 'xCari':
        [titik(i) for i in range(4)]; ok(g.inner_text('#nb') == '4', 'segi empat sama 4'); g.wait_for_timeout(2500)
        titik(0); salah('pepenjuru'); titik(1); titik(3); titik(5); ok(g.inner_text('#nb') == '2', 'segi empat tepat 2')
    elif s == 'cPaksi': soal('3', '6', '7', '8')
    elif s == 'yPrisma': k('.kad[data-v="1"]').click(); salah('kon'); [k(f'.kad[data-v="{v}"]').click() for v in (0, 0, 0, 1, 1, 1, 0, 0, 0)]; ada('Kuboid ialah prisma')
    elif s == 'yKad': [k('.kg').nth(j).click() for j in range(3)]; k('.kg').nth(0).click(); salah('papan tanda'); k('.kg').nth(1).click(); g.wait_for_timeout(700)
    elif s == 'cMasalah':
        k('.im').nth(0).click(); salah('bulatan'); k('.im').nth(1).click(); g.wait_for_timeout(1900); soal('warnanya hijau', '5 sisi lurus sama panjang')
    else: return False
    return True
def awal(E, ok):
    for n, a in (('kubus', [6, 8, 12]), ('kuboid', [6, 8, 12]), ('prisma3', [5, 6, 9]), ('baring3', [5, 6, 9]), ('piramid', [5, 5, 8])): ok(E(f"[BTK.{n}.F.length,BTK.{n}.V.length,tepi3(BTK.{n}).length]") == a, f'{n} {a}')
    for n in (3, 4, 5, 6, 7, 8): ok(E(f"(()=>{{let j=0;for(let i=0;i<{n};i++)if(simetri(sekata({n},90),Math.PI/2+i*Math.PI/{n}))j++;return j}})()") == n, f'{n} paksi')
uji('t3-ruang', jawab, awal)
