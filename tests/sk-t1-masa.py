from sk_rangka import uji
def jawab(g, s, ok):
    k = lambda q: g.locator('#pentas ' + q); ada = lambda *A: [ok(a in g.inner_text('#pentas').replace('\xa0', ' '), f'{s}: {a} tiada') for a in A]
    lagi = lambda: g.evaluate("document.querySelector('#trs').classList.contains('lagi')")
    salah = lambda m: ok('alamak' in g.get_attribute('#tapir', 'class') and not lagi(), f'{s}: {m} mesti ditolak')
    bil = lambda q, n: ok(k(q).count() == n, f'{s}: {q} mesti {n}, dapat {k(q).count()}')
    def nb(i): # titik tengah nombor, supaya jarum tidak menghalang
        k(f'.nbj[data-i="{i}"] circle').click()
    def pilih(x0, *v):
        k(f'.kad[data-v="{x0}"]').click(); salah(x0)
        for j, x in enumerate(v): k(f'.kad[data-v="{x}"]').click(); g.wait_for_timeout(1900 if j < len(v) - 1 else 0)
    def padan(*v):
        k('.a').first.click(); k(f'.b[data-n="{v[1]}"]').click(); salah('padanan')
        for n in v: k(f'.a[data-n="{n}"]').click(); k(f'.b[data-n="{n}"]').click()
        bil('.a.ok', len(v))
    def urut(n):
        k('.ur .kad[data-n="1"]').click(); salah('urutan')
        for i in range(n): k(f'.ur .kad[data-n="{i}"]').click()
        bil('.bil', n)
    if s == 'jSusun': nb(5); salah('5 dahulu'); [nb(i) for i in range(1, 12)]; bil('.nbj text', 12)
    elif s == 'jArah': [k('#gk').click() for _ in range(4)]; ada('Arah pergerakan jam')
    elif s == 'jSenggat': nb(3); salah('3 dahulu'); [nb(i) for i in (12, 1, 2, 3)]; ada('Sama banyak!'); ok(g.evaluate("document.querySelectorAll('.mj path[stroke-width=\"5\"]').length") == 16, 'senggatan sama banyak: 4 x 4')
    elif s == 'jNama': pilih('jarum minit', 'jarum jam', 'jarum minit', 'jarum saat')
    elif s == 'pGerak':
        k('[data-d="1"]').click(); ada('Selepas pukul 10 ialah pukul 11'); ok(not lagi(), 'perlu kedua-duanya'); k('[data-d="-1"]').click(); ada('Sebelum pukul 11 ialah pukul 10'); k('[data-d="-1"]').click(); ada('Sebelum pukul 10 ialah pukul 9')
        for _ in range(4): k('[data-d="1"]').click()
        ada('Selepas pukul 12 ialah pukul 1'); k('[data-d="-1"]').click(); ada('Sebelum pukul 1 ialah pukul 12')
    elif s == 'pLukis':
        nb(12); salah('12')
        for j, h in enumerate((3, 6, 12)): nb(h); nb(12); g.wait_for_timeout(1900 if j < 2 else 0)
    elif s == 'pCuba': pilih('Pukul 12', 'Pukul 5', 'Pukul 9', 'Pukul 2', 'Pukul 11'); ada('Pukul sebelas')
    elif s == 'pPadan': padan(4, 8, 1, 6)
    elif s == 'pSebelum': pilih('Pukul 12', 'Pukul 2', 'Pukul 1', 'Pukul 8', 'Pukul 9')
    elif s == 'hAzad': [k('.az .kad').nth(j).click() for j in range(6)]; ada('7 pagi', '8 pagi', '11 pagi', '1 tengah hari', '3 petang', '7 malam')
    elif s == 'hJadual': k('.pl4[data-v="Pulang"]').click(); salah('Pulang'); [k(f'.pl4[data-v="{v}"]').click() for v in ('7 pagi', 'Sarapan', '1 tengah hari', '3 petang', 'Pulang')]; bil('.ksg', 0)
    elif s == 'hBila': pilih('7 malam', '7 pagi', '7 malam', '6 pagi', '10 malam')
    elif s == 'hUrut': urut(6); ok([x.split() for x in k('.wk2').all_inner_texts()] == [['2', 'petang'], ['7', 'pagi'], ['10', 'malam'], ['6', 'pagi'], ['8', 'malam'], ['3', 'petang']], 'masa Mei Lin')
    elif s == 'hHujung': padan('siram', 'makan', 'basikal', 'catur')
    elif s == 'kCari':
        bil('.th', 31); k('.th[data-t="8"]').click(); salah('8')
        for t, a in ((1, 'Hari Ahad'), (31, 'Hari Kebangsaan'), (12, 'Hari Khamis'), (28, 'Hari Sabtu')): k(f'.th[data-t="{t}"]').click(); ada(a); g.wait_for_timeout(2100 if t != 28 else 0)
    elif s == 'kSoal': bil('.th', 31); bil('.mh', 5); pilih('Julai', 'Ogos', '2027', '31', '5')
    elif s == 'kHari': urut(7); ada('Seminggu ada 7 hari')
    elif s == 'kBulan': urut(12); ada('Setahun ada 12 bulan')
    elif s == 'kSelepas': pilih('Rabu', 'Selasa', 'Jumaat', 'Mac', 'Ogos')
    elif s == 'kLahir': [k('.lh .kad').nth(j).click() for j in (4, 4, 10)]; bil('.kk', 2)
    else: return False
    return True
def awal(E, ok):
    ok(E("[1,7,8,12,14,28,29,31].map(hariT).join()") == 'Ahad,Sabtu,Ahad,Khamis,Sabtu,Sabtu,Ahad,Selasa', 'hari bagi tarikh Ogos 2027'); ok(E('bilHari') == 31, '31 hari')
    ok(E("[1,7,10,12].map(pkt).join()") == 'Pukul satu,Pukul tujuh,Pukul sepuluh,Pukul dua belas', 'perkataan')
uji('t1-masa', jawab, awal)
