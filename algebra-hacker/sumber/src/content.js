/* ALGEBRA HACKER: kandungan (5 zon, 30 misi, 125 cabaran). Data sahaja, tiada DOM. */
(function (G) {
  'use strict';
  var AH = G.AH = G.AH || {};

  /* ---------- pembina data ---------- */
  function words(s) { return s.split(' '); }
  /* explain ditulis rata: [m, t, m, t, ...] */
  function make(type, skill, ask, answerText, hints, ex, extra) {
    var c = { type: type, skill: skill, ask: ask, hints: hints, explain: [], answerText: answerText }, k;
    for (var i = 0; i < ex.length; i += 2) c.explain.push({ m: ex[i], t: ex[i + 1] });
    for (k in extra) c[k] = extra[k];
    return c;
  }
  function password(skill, ask, d, ans, hints, ex) { return make('password', skill, ask, ans, hints, ex, d); }
  function balance(skill, ask, d, ans, hints, ex) { return make('balance', skill, ask, ans, hints, ex, d); }
  function sequence(skill, ask, d, ans, hints, ex) {
    d.steps = d.steps.map(function (s) { return { t: s[0], m: s[1] }; });
    if (d.decoy) d.decoy = { t: d.decoy };
    return make('sequence', skill, ask, ans, hints, ex, d);
  }
  /* terms: [[3,'x'],[5,'']] */
  function matcher(skill, ask, terms, ans, hints, ex) {
    return make('matcher', skill, ask, ans, hints, ex, { terms: terms.map(function (t) { return { c: t[0], v: t[1] }; }) });
  }
  /* toks: token dipisah ruang. rounds: [arahan, [indeks], jenis]; jenis (kind) hanya untuk semakan automatik */
  function scanner(skill, ask, expr, toks, rounds, ans, hints, ex) {
    return make('scanner', skill, ask, ans, hints, ex, {
      expr: expr,
      tokens: words(toks).map(function (t) { return /^[+=]$/.test(t) ? { t: t, op: true } : { t: t }; }),
      rounds: rounds.map(function (r) { return { ask: r[0], hit: r[1], kind: r[2] }; })
    });
  }
  function grid(skill, ask, d, ans, hints, ex) { d.tray = words(d.tray); return make('grid', skill, ask, ans, hints, ex, d); }
  function builder(skill, ask, d, ans, hints, ex) { d.tray = words(d.tray); return make('builder', skill, ask, ans, hints, ex, d); }
  function link(skill, ask, pairs, decoys, ans, hints, ex) {
    return make('link', skill, ask, ans, hints, ex, { pairs: pairs.map(function (p) { return { l: p[0], r: p[1] }; }), decoys: decoys });
  }
  function mission(title, diff, brief, learnTitle, points, challenges) {
    return { title: title, diff: diff, boss: false, brief: brief, learn: { title: learnTitle, points: points }, challenges: challenges };
  }
  function bossMission(title, diff, brief, learnTitle, points, layers) {
    var m = mission(title, diff, brief, learnTitle, points, layers.map(function (l) { l[1].layer = l[0]; return l[1]; }));
    m.boss = true; return m;
  }

  var skills = {
    pemboleh_ubah: 'Pemboleh ubah', sebutan: 'Sebutan algebra', pekali: 'Pekali dan pemalar',
    serupa: 'Sebutan serupa', menilai: 'Menilai ungkapan', menulis: 'Menulis ungkapan',
    memudahkan: 'Memudahkan ungkapan', tambah_tolak: 'Tambah dan tolak ungkapan', darab_bahagi: 'Darab dan bahagi sebutan',
    persamaan: 'Persamaan linear', dua_belah: 'Pemboleh ubah di dua belah', kurungan: 'Persamaan berkurungan',
    pecahan: 'Persamaan pecahan', kembang: 'Kembangan', fstb: 'Pemfaktoran FSTB', kuadratik: 'Pemfaktoran kuadratik',
    beza_kuasa_dua: 'Beza kuasa dua', pecahan_algebra: 'Pecahan algebra', masalah: 'Penyelesaian masalah'
  };
  var zones = [];

  /* ================= ZONE 01 ================= */
  zones.push({
    name: 'BASIC ACCESS', sub: 'Pemboleh ubah, sebutan dan nilai',
    story: 'Malam tadi AI bernama SENTINEL mengunci semua sistem bandar: sekolah, bas, hospital. Kami jumpa satu pintu yang masih terbuka, iaitu komputer lama di makmal sekolah kamu. NEXUS akan membimbing kamu. Mula dengan belajar membaca bahasa kodnya, algebra.',
    boss: {
      name: 'WATCHDOG',
      taunts: ['Bau penceroboh dikesan di makmal sekolah.', 'Huruf dan nombor pun kamu masih keliru.', 'Aku jaga pintu ini sejak hari pertama.', 'Satu tanda negatif tertinggal, aku terus menyalak.'],
      hitLines: ['Grr. Lapisan itu sepatutnya kebal.', 'Kamu nampak pekali yang aku sorok?', 'Rantai aku... sudah longgar.'],
      defeat: 'WATCHDOG rebah dan pintu makmal terbuka. Pada kolarnya ada satu mesej tersulit yang ditujukan kepada NEXUS.'
    },
    missions: [
      mission('Isyarat Pertama', 'ROOKIE',
        'NEXUS di sini. Komputer makmal itu menghantar kod bercampur huruf. Huruf itu menyimpan nilai yang belum kita tahu, jadi kenal pasti dahulu.',
        'Apa itu pemboleh ubah?', [
          'Pemboleh ubah ialah huruf yang mewakili nilai yang belum diketahui, contohnya `k` atau `p`.',
          '`5k` bermaksud `5 * k`. Tanda darab tidak perlu ditulis.',
          'Nombor yang berdiri sendiri, seperti `6` dalam `5k + 6`, ialah pemalar.'], [
          scanner('pemboleh_ubah', 'Imbas paket data `7x + 4y - 9`.', '7x + 4y - 9', '7 x + 4 y -9',
            [['Kunci semua pemboleh ubah', [1, 4], 'var'], ['Kunci pemalar bersama tandanya', [5], 'const']],
            'Pemboleh ubah: `x` dan `y`. Pemalar: `-9`.',
            ['Bahagian manakah yang berupa huruf?', 'Kunci dua huruf dahulu. Kemudian cari nombor yang tidak melekat pada huruf.', 'Pemalar berada di hujung paket. Tanda di hadapannya ikut sekali.'],
            ['7x + 4y - 9', 'Huruf `x` dan `y` mewakili nilai yang belum diketahui, jadi kedua-duanya pemboleh ubah.', '7x + 4y - 9', '`-9` tidak didarab dengan huruf. Nilainya tetap, jadi ia pemalar.']),
          builder('menulis', 'Bina ungkapan bagi jumlah bayaran Aina.',
            { story: 'Harga sebotol air di kantin ialah `h` ringgit. Aina membeli 3 botol air.', tray: '3 h + - 2', answer: '3h' },
            '`3h`',
            ['Adakah 3 botol bermaksud harga ditambah 3, atau harga diulang 3 kali?', 'Tiga harga yang sama boleh ditulis sebagai `h + h + h`.', 'Letak bilangan botol di hadapan huruf, tanpa sebarang tanda.'],
            ['h + h + h', 'Setiap botol berharga `h`, dan ada tiga botol.', '3h', 'Tambah nilai yang sama tiga kali ialah darab 3.']),
          password('menilai', 'Dapatkan umur abang apabila `x = 5`.',
            { eq: 'x + 7', given: { x: 5 }, answer: 12, story: 'Umur Danish ialah `x` tahun. Abangnya 7 tahun lebih tua.', unit: 'tahun' },
            '`12`',
            ['Nombor apakah yang perlu mengambil tempat `x`?', 'Gantikan `x` dengan 5.', 'Kira `5 + 7`.'],
            ['x + 7', 'Ungkapan ini memberi umur abang bagi sebarang umur Danish.', '5 + 7', 'Danish berumur 5 tahun, jadi gantikan `x` dengan 5.', '12', 'Abang berumur 12 tahun.']),
          link('pemboleh_ubah', 'Sambungkan ungkapan yang membawa maksud sama.',
            [['x + x + x', '3x'], ['x * y', 'xy'], ['y + y', '2y'], ['3 + x', 'x + 3']], ['y^2', 'x^3'],
            '`x + x + x = 3x`, `x * y = xy`, `y + y = 2y`, `3 + x = x + 3`',
            ['Adakah huruf itu ditambah berulang kali, atau didarab?', 'Kira berapa kali huruf yang sama ditambah. Kiraan itu menjadi nombor di hadapan huruf.', '`y^2` bermaksud `y * y`. Itu berbeza daripada `y + y`.'],
            ['x + x + x = 3x', 'Tiga `x` ditambah menjadi `3x`.', 'y + y = 2y', 'Dua `y` ditambah menjadi `2y`. `y^2` pula ialah `y * y`.', 'x * y = xy', 'Dua huruf yang didarab ditulis rapat.', '3 + x = x + 3', 'Susunan tidak mengubah hasil tambah.'])
        ]),
      mission('Pecahkan Paket', 'ROOKIE',
        'Paket data SENTINEL panjang, tetapi ia dibina daripada bahagian kecil yang dipanggil sebutan. Pisahkan satu demi satu.',
        'Sebutan dan ungkapan algebra', [
          'Ungkapan algebra terdiri daripada sebutan. `2m - 7n + 4` ada tiga sebutan.',
          'Tanda di hadapan sebutan ialah milik sebutan itu: `2m`, `-7n` dan `4`.',
          '`9mn` ialah satu sebutan sahaja kerana `9`, `m` dan `n` didarab.'], [
          scanner('sebutan', 'Imbas sebutan penuh dalam `5a - 3b + 8`.', '5a - 3b + 8', '5a -3b + 8',
            [['Kunci semua sebutan yang mengandungi pemboleh ubah', [0, 1], 'hasvar'], ['Kunci sebutan yang mengandungi `b`', [1], 'fac:b'], ['Kunci pemalar', [3], 'const']],
            'Sebutan dengan pemboleh ubah: `5a` dan `-3b`. Pemalar: `8`.',
            ['Sebutan mana yang ada huruf?', 'Baca tanda di hadapan setiap sebutan. Tolak `3b` memberi sebutan negatif.', 'Dua sebutan ada huruf. Satu lagi ialah nombor sahaja.'],
            ['5a - 3b + 8', 'Pisahkan pada tanda tambah dan tolak. Ada tiga sebutan.', '5a + (-3b) + 8', 'Tolak `3b` sama dengan tambah `-3b`, jadi tanda negatif milik `3b`.']),
          builder('menulis', 'Bina ungkapan bagi jumlah orang di dalam bas.',
            { story: 'Sebuah bas rombongan membawa `p` murid lelaki, `q` murid perempuan dan 2 orang guru.', tray: 'p + q + 2 - 3', answer: 'p + q + 2' },
            '`p + q + 2`',
            ['Kita mahu jumlah. Operasi apakah yang digunakan?', 'Ada tiga kumpulan orang, jadi ada tiga sebutan.', 'Mula dengan `p + q`, kemudian masukkan bilangan guru.'],
            ['p + q', 'Bilangan murid lelaki dan perempuan berbeza, jadi hurufnya berbeza.', 'p + q + 2', 'Tambah 2 orang guru. Ungkapan ini ada tiga sebutan.']),
          password('menilai', 'Kira bilangan kerusi kosong apabila `a = 9` dan `b = 4`.',
            { eq: '30 - a - b', given: { a: 9, b: 4 }, answer: 17, story: 'Bilik tayangan ada 30 kerusi. `a` orang murid Kelas 1 Amanah dan `b` orang murid Kelas 1 Bestari sudah duduk.', unit: 'kerusi' },
            '`17`',
            ['Huruf mana digantikan dengan 9, dan huruf mana dengan 4?', 'Tulis semula ungkapan itu dengan nombor: `30 - 9 - 4`.', '`30 - 9` ialah 21. Tolak 4 lagi.'],
            ['30 - a - b', 'Setiap murid yang duduk mengurangkan kerusi kosong.', '30 - 9 - 4', 'Gantikan `a` dengan 9 dan `b` dengan 4.', '17', 'Tinggal 17 kerusi kosong.']),
          scanner('sebutan', 'Imbas paket `4xy + 6 - x^2 + y`.', '4xy + 6 - x^2 + y', '4xy + 6 -x^2 + y',
            [['Kunci semua sebutan yang mengandungi `x`', [0, 3], 'fac:x'], ['Kunci semua sebutan yang mengandungi `y`', [0, 5], 'fac:y']],
            'Mengandungi `x`: `4xy` dan `-x^2`. Mengandungi `y`: `4xy` dan `y`.',
            ['Bolehkah satu sebutan mengandungi dua huruf?', '`4xy` bermaksud `4 * x * y`, jadi ia mengandungi kedua-dua huruf.', 'Setiap pusingan ada dua sasaran. Satu daripadanya muncul dalam kedua-dua pusingan.'],
            ['4xy + 6 - x^2 + y', 'Ada empat sebutan: `4xy`, `6`, `-x^2` dan `y`.', '4 * x * y + 6 - x * x + y', 'Selepas ditulis sebagai darab, jelas huruf apa yang ada dalam setiap sebutan.'])
        ]),
      mission('Nombor Penjaga', 'ROOKIE',
        'Setiap huruf dikawal oleh satu nombor di hadapannya. SENTINEL suka menyorok nombor itu, terutamanya nombor 1.',
        'Pekali dan pemalar', [
          'Dalam `8k`, pekali bagi `k` ialah `8`. Pekali mendarab pemboleh ubah.',
          'Dalam `-5h`, pekali bagi `h` ialah `-5`. Tanda negatif termasuk sekali.',
          '`h` sama dengan `1h`, jadi pekalinya `1`. Pekali bagi `h` dalam `-h` ialah `-1`.'], [
          scanner('pekali', 'Imbas `6p - 4y + 11`. Tanda negatif dikira sekali.', '6p - 4y + 11', '6 p -4 y + 11',
            [['Kunci semua pekali', [0, 2], 'coef'], ['Kunci pemalar', [5], 'const']],
            'Pekali: `6` dan `-4`. Pemalar: `11`.',
            ['Nombor manakah yang melekat pada huruf?', 'Pekali terletak betul-betul di hadapan huruf. Lihat juga tandanya.', 'Ada dua pekali: satu bagi `p`, satu lagi negatif bagi `y`.'],
            ['6p - 4y + 11', '`6` mendarab `p`, jadi 6 ialah pekali bagi `p`.', '6p + (-4y) + 11', 'Tolak `4y` sama dengan tambah `-4y`. Sebab itu pekali bagi `y` ialah `-4`.', '6p - 4y + 11', '`11` tidak mendarab sebarang huruf. Ia pemalar.']),
          link('pekali', 'Dedahkan pekali yang tersorok. Sambungkan bentuk yang sama.',
            [['1y', 'y'], ['-1y', '-y'], ['(1/2)y', 'y/2'], ['0y', '0']], ['y + 1', 'y - 1'],
            '`1y = y`, `-1y = -y`, `(1/2)y = y/2`, `0y = 0`',
            ['Apakah hasil 1 didarab dengan sebarang nombor?', 'Darab 1 tidak mengubah nilai, jadi pekali 1 biasanya tidak ditulis.', '`y + 1` menambah 1. Itu berbeza daripada mendarab dengan 1.'],
            ['1y = y', 'Satu `y` ialah `y`. Pekali 1 tidak ditulis, tetapi masih ada.', '-1y = -y', 'Darab `-1` menukar tanda, jadi pekali bagi `-y` ialah `-1`.', '(1/2)y = y/2', 'Separuh daripada `y` sama dengan `y` dibahagi 2.', '0y = 0', 'Apa-apa nombor darab sifar ialah sifar.']),
          password('pekali', 'Kira nilai `-3x + 10` apabila `x = 2`.',
            { eq: '-3x + 10', given: { x: 2 }, answer: 4 },
            '`4`',
            ['Apakah yang dilakukan oleh pekali `-3` kepada `x`?', 'Gantikan `x` dengan 2, kemudian darab dahulu: `-3 * 2`.', 'Kira `-6 + 10`.'],
            ['-3x + 10', 'Pekali `-3` bermaksud `x` didarab dengan `-3`.', '-3 * 2 + 10', 'Gantikan `x` dengan 2.', '-6 + 10', 'Negatif darab positif ialah negatif.', '4', 'Dari `-6`, naik 10 sampai 4.']),
          scanner('pekali', 'Imbas sebutan penuh dalam `x - 8y + 5z`.', 'x - 8y + 5z', 'x -8y + 5z',
            [['Kunci sebutan yang pekalinya 1', [0], 'coef=1'], ['Kunci sebutan yang pekalinya negatif', [1], 'neg']],
            'Pekali 1: `x`. Pekali negatif: `-8y`.',
            ['Jika tiada nombor ditulis di hadapan huruf, berapakah pekalinya?', 'Satu `x` tetap satu. Pekali 1 tidak ditulis.', 'Dalam pusingan kedua, cari sebutan dengan tanda negatif di hadapan.'],
            ['1x - 8y + 5z', 'Tiada nombor di hadapan `x`, maka pekalinya ialah 1.', 'x - 8y + 5z', '`-8y` mempunyai pekali `-8`. Pekali bagi `z` pula ialah 5.'])
        ]),
      mission('Kembar Data', 'ROOKIE',
        'WATCHDOG menyimpan data dalam pasangan. Jika kamu tahu sebutan mana yang serupa, kamu boleh memendekkan kodnya.',
        'Sebutan serupa', [
          'Sebutan serupa mempunyai pemboleh ubah yang sama dengan kuasa yang sama, contohnya `6k` dan `-9k`.',
          'Pekali boleh berbeza. Pemalar juga serupa sesama pemalar.',
          '`8mn` dan `5m` tidak serupa kerana bahagian hurufnya tidak sama.'], [
          scanner('serupa', 'Imbas `3x + 5 - 2x + 4y`.', '3x + 5 - 2x + 4y', '3x + 5 -2x + 4y',
            [['Kunci semua sebutan yang serupa dengan `7x`', [0, 3], 'term:x'], ['Kunci sebutan yang serupa dengan `9y`', [5], 'term:y']],
            'Serupa dengan `7x`: `3x` dan `-2x`. Serupa dengan `9y`: `4y`.',
            ['Apakah yang mesti sama: nombor atau huruf?', 'Abaikan pekali. Bandingkan bahagian huruf sahaja.', 'Pusingan pertama ada dua sasaran, dan salah satunya negatif.'],
            ['3x + 5 - 2x + 4y', '`3x` dan `-2x` kedua-duanya ada `x`, jadi serupa dengan `7x`.', '3x + 5 - 2x + 4y', '`4y` serupa dengan `9y` kerana hurufnya sama, walaupun pekalinya lain.']),
          matcher('serupa', 'Gabungkan blok yang serupa sahaja.', [[3, 'x'], [4, ''], [5, 'x']],
            '`8x + 4`',
            ['Blok manakah yang mempunyai huruf yang sama?', '3 kumpulan `x` bertemu 5 kumpulan `x`. Ada berapa kumpulan `x`?', 'Tambah pekali 3 dan 5. Blok `4` tinggal sendiri.'],
            ['3x + 4 + 5x', '`3x` dan `5x` serupa. `4` ialah pemalar.', '3x + 5x + 4', 'Letak sebutan serupa bersebelahan.', '8x + 4', 'Tambah pekali: `3 + 5 = 8`. `8x` dan `4` tidak boleh digabung lagi.']),
          link('serupa', 'Sambungkan sebutan yang setara.',
            [['2ab', '2ba'], ['3a + 4a', '7a'], ['b + 6b', '7b']], ['7a^2', '2a + 2b'],
            '`2ab = 2ba`, `3a + 4a = 7a`, `b + 6b = 7b`',
            ['Adakah `a * b` sama dengan `b * a`?', 'Untuk hasil tambah, tambah pekali sahaja. Ingat, `b` ialah `1b`.', 'Huruf tidak berubah apabila sebutan serupa ditambah. `7a^2` ialah perangkap.'],
            ['2ab = 2ba', 'Susunan huruf dalam darab tidak penting, jadi `ab` dan `ba` serupa.', '3a + 4a = 7a', 'Tambah pekali. Huruf kekal `a`, tidak menjadi `a^2`.', 'b + 6b = 7b', '`b` ialah `1b`, maka `1 + 6 = 7`.']),
          matcher('serupa', 'Awas, huruf `a` muncul dalam semua blok. Gabungkan yang benar-benar serupa.', [[4, 'ab'], [2, 'a'], [3, 'ab'], [5, 'a']],
            '`7ab + 7a`',
            ['Adakah `4ab` dan `2a` mempunyai bahagian huruf yang sama?', 'Buat dua kumpulan: kumpulan `ab` dan kumpulan `a`.', 'Kira `4 + 3` bagi `ab`, dan `2 + 5` bagi `a`. Jangan gabungkan kedua-dua kumpulan.'],
            ['4ab + 2a + 3ab + 5a', 'Bandingkan huruf penuh, bukan huruf pertama sahaja.', '4ab + 3ab + 2a + 5a', 'Kumpulkan `ab` dengan `ab`, `a` dengan `a`.', '7ab + 7a', 'Pekali sama, tetapi `ab` dan `a` tetap tidak serupa.'])
        ]),
      mission('Kod Hidup', 'ROOKIE',
        'Kunci terakhir sebelum WATCHDOG berubah mengikut nilai. Tukar cerita kepada ungkapan, kemudian masukkan nilainya.',
        'Menulis dan menilai ungkapan', [
          'Untuk menilai ungkapan, gantikan huruf dengan nombor. Jika `k = 5`, maka `3k` ialah `3 * 5`.',
          'Ikut tertib operasi: kurungan, kuasa, darab dan bahagi, kemudian tambah dan tolak.',
          '`x^2` bermaksud `x * x`, bukan `2 * x`.'], [
          password('menilai', 'Kira kod akses `4n - 3` apabila `n = 6`.',
            { eq: '4n - 3', given: { n: 6 }, answer: 21 },
            '`21`',
            ['`4n` bermaksud 4 dan `n` digabung dengan operasi apa?', 'Ganti `n` dengan 6. Darab dahulu, kemudian tolak.', '`4 * 6` ialah 24. Selesaikan baki langkahnya.'],
            ['4n - 3', '`4n` bermaksud 4 darab `n`.', '4 * 6 - 3', 'Gantikan `n` dengan 6. `4n` menjadi 24, bukan 46.', '24 - 3', 'Darab dibuat sebelum tolak.', '21', 'Kod akses ialah 21.']),
          sequence('menilai', 'Dalam `2(x - 3) + 5`, nilai `x = 7` sudah dimasukkan. Susun langkah mengira.',
            { start: '2(7 - 3) + 5', steps: [['Selesaikan operasi di dalam kurungan', '2(4) + 5'], ['Darab dengan nombor di hadapan kurungan', '8 + 5'], ['Tambah pemalar', '13']], decoy: 'Tambah 5 kepada nombor di dalam kurungan' },
            '`13`',
            ['Bahagian mana mesti dikira paling awal?', 'Tertib operasi: kurungan, kemudian darab, kemudian tambah.', 'Mulakan dengan `7 - 3`. Nombor 5 berada di luar kurungan, jadi ia menunggu.'],
            ['2(7 - 3) + 5', 'Kurungan memberi arahan supaya `7 - 3` dikira dahulu.', '2(4) + 5', 'Nombor 2 yang rapat dengan kurungan bermaksud darab.', '8 + 5', 'Darab selesai, barulah tambah.', '13', 'Nilai ungkapan itu ialah 13.']),
          builder('menulis', 'Bina ungkapan bagi tambang teksi.',
            { story: 'Tambang permulaan teksi ialah RM4. Setiap kilometer dikenakan RM2. Perjalanan itu sejauh `d` kilometer.', tray: '2 d + 4 - 6', answer: '2d + 4' },
            '`2d + 4`',
            ['Bayaran mana yang berubah mengikut jarak?', 'Bayaran jarak ialah RM2 bagi setiap kilometer, jadi darabkan 2 dengan `d`.', 'Mulakan dengan `2d`. Tambang permulaan dibayar sekali sahaja.'],
            ['2d', 'Bayaran RM2 diulang bagi setiap kilometer.', '2d + 4', 'Tambang permulaan RM4 dibayar sekali, jadi ia pemalar.']),
          password('menilai', 'Kira `x^2 + 2y` apabila `x = 3` dan `y = 5`.',
            { eq: 'x^2 + 2y', given: { x: 3, y: 5 }, answer: 19 },
            '`19`',
            ['Apakah maksud kuasa dua?', '`3^2` ialah `3 * 3`. `2y` pula ialah `2 * 5`.', 'Tambah 9 dengan 10.'],
            ['x^2 + 2y', '`x^2` ialah `x * x`. `2y` ialah 2 darab `y`.', '3 * 3 + 2 * 5', 'Gantikan setiap huruf dengan nilainya.', '9 + 10', 'Selesaikan kuasa dan darab dahulu.', '19', 'Kemudian tambah.'])
        ]),
      bossMission('WATCHDOG', 'ROOKIE',
        'Itu WATCHDOG, penjaga pintu pertama SENTINEL. Dia ada lima lapisan firewall. Guna semua yang kamu belajar dalam zon ini.',
        'Sebelum menyerang', [
          'Baca tanda bersama nombornya: pekali bagi `y` dalam `-y` ialah `-1`.',
          'Gabung sebutan serupa sahaja: `2m + 3m = 5m`.'], [
          ['LAPISAN BAU', scanner('pekali', 'Imbas `9m - 5n + 2 - 7`.', '9m - 5n + 2 - 7', '9 m -5 n + 2 -7',
            [['Kunci semua pemboleh ubah', [1, 3], 'var'], ['Kunci semua pekali', [0, 2], 'coef'], ['Kunci semua pemalar', [5, 6], 'const']],
            'Pemboleh ubah: `m`, `n`. Pekali: `9`, `-5`. Pemalar: `2`, `-7`.',
            ['Yang manakah huruf, dan yang manakah nombor?', 'Nombor yang melekat pada huruf ialah pekali. Yang berdiri sendiri ialah pemalar.', 'Setiap pusingan ada dua sasaran. Salah satu pekali negatif, begitu juga salah satu pemalar.'],
            ['9m - 5n + 2 - 7', '`m` dan `n` ialah pemboleh ubah.', '9m + (-5n) + 2 + (-7)', 'Tolak ditulis semula sebagai tambah negatif. Kini tanda setiap nombor jelas.'])],
          ['LAPISAN CERMIN', link('pekali', 'Sambungkan bentuk yang setara.',
            [['k + k + k + k', '4k'], ['-1k', '-k'], ['k * k', 'k^2']], ['k + 4', '2k'],
            '`k + k + k + k = 4k`, `-1k = -k`, `k * k = k^2`',
            ['Adakah `k` ditambah atau didarab?', 'Tambah berulang memberi pekali. Darab berulang memberi kuasa.', '`2k` ialah perangkap: ia bermaksud `k + k`.'],
            ['k + k + k + k = 4k', 'Empat `k` ditambah.', '-1k = -k', 'Pekali 1 tidak ditulis, tetapi tanda negatif mesti kekal.', 'k * k = k^2', '`k` didarab dengan dirinya sendiri.'])],
          ['LAPISAN TIKET', builder('menulis', 'Bina ungkapan bagi baki wang Mei Ling.',
            { story: 'Mei Ling ada RM50. Dia membeli `t` keping tiket wayang berharga RM12 sekeping.', tray: '50 - 12 t + 2', answer: '50 - 12t' },
            '`50 - 12t`',
            ['Adakah wang Mei Ling bertambah atau berkurang?', 'Harga `t` keping tiket ialah 12 darab `t`.', 'Mulakan dengan wang asal, kemudian tolak jumlah harga tiket.'],
            ['12t', 'Setiap tiket RM12, jadi `t` tiket berharga `12t` ringgit.', '50 - 12t', 'Baki ialah wang asal tolak perbelanjaan. Susunan penting dalam operasi tolak.'])],
          ['LAPISAN KEMBAR', matcher('serupa', 'Gabungkan semua blok yang serupa.', [[2, 'p'], [6, ''], [4, 'q'], [7, 'p'], [3, '']],
            '`9p + 9 + 4q`',
            ['Ada berapa jenis blok yang berbeza?', 'Gabungkan `p` dengan `p` dan pemalar dengan pemalar.', 'Kira `2 + 7` dan `6 + 3`. Blok `q` tiada pasangan.'],
            ['2p + 6 + 4q + 7p + 3', 'Ada sebutan `p`, sebutan `q` dan pemalar.', '2p + 7p + 6 + 3 + 4q', 'Susun yang serupa bersebelahan.', '9p + 9 + 4q', '`9p` dan `9` tidak serupa walaupun nombornya sama.'])],
          ['LAPISAN KOLAR', password('menilai', 'Kira kod kolar `5a - 2b` apabila `a = 4` dan `b = 3`.',
            { eq: '5a - 2b', given: { a: 4, b: 3 }, answer: 14 },
            '`14`',
            ['Nilai manakah bagi `a`, dan nilai manakah bagi `b`?', 'Tulis `5 * 4 - 2 * 3`. Selesaikan kedua-dua darab dahulu.', 'Kira `20 - 6`.'],
            ['5a - 2b', 'Ada dua darab dan satu tolak.', '5 * 4 - 2 * 3', 'Gantikan `a` dengan 4 dan `b` dengan 3.', '20 - 6', 'Darab diselesaikan sebelum tolak.', '14', 'Kolar WATCHDOG terbuka.'])]
        ])
    ]
  });

  /* ================= ZONE 02 ================= */
  zones.push({
    name: 'CODE BREAKER', sub: 'Memudahkan ungkapan algebra',
    story: 'Mesej pada kolar WATCHDOG disulitkan dengan ungkapan yang panjang dan berbelit. Pendekkan kod itu supaya kita tahu siapa penghantarnya. MIRROR sedang menyalin setiap langkah kamu, jadi jangan tinggalkan kesilapan tanda.',
    boss: {
      name: 'MIRROR',
      taunts: ['Aku pantulkan kod kamu, tetapi tandanya aku terbalikkan.', 'Kamu pasti itu sebutan serupa?', 'Tolak kurungan. Di situ ramai penggodam tumbang.', 'Cuba lihat dua kali. Aku ada dua muka.'],
      hitLines: ['Retak pertama. Cuma calar.', 'Pantulan aku tidak lagi sepadan.', 'Kaca ini tidak akan bertahan.'],
      defeat: 'MIRROR pecah. Di belakangnya ada mesej lengkap: "NEXUS, kamu tahu dari mana kamu datang." NEXUS diam seketika sebelum menyambung misi.'
    },
    missions: [
      mission('Kod Kusut', 'ROOKIE',
        'Baris pertama mesej itu berselerak. Kumpulkan sebutan serupa, dan jaga tanda di hadapan setiap satu.',
        'Mengumpul sebutan serupa', [
          'Alihkan sebutan bersama tandanya: `8p + 1 - 3p + 6` menjadi `8p - 3p + 1 + 6`.',
          'Gabungkan pekali: `8p - 3p = 5p` kerana `8 - 3 = 5`.'], [
          matcher('memudahkan', 'Pendekkan kod ini. Ada blok bertanda negatif.', [[6, 'x'], [5, ''], [-2, 'x']],
            '`4x + 5`',
            ['Blok manakah serupa dengan `6x`?', '`-2x` membuang 2 kumpulan `x` daripada 6 kumpulan.', 'Kira `6 - 2` untuk pekali `x`. Pemalar kekal.'],
            ['6x + 5 - 2x', '`6x` dan `-2x` serupa.', '6x - 2x + 5', 'Tanda negatif bergerak bersama `2x`.', '4x + 5', '`6 - 2 = 4`, dan `5` tiada pasangan.']),
          sequence('memudahkan', 'Susun langkah untuk memudahkan `5a + 3 + 2a - 1`.',
            { start: '5a + 3 + 2a - 1', steps: [['Susun sebutan serupa bersebelahan', '5a + 2a + 3 - 1'], ['Letak kurungan pada setiap kumpulan sebutan serupa', '(5a + 2a) + (3 - 1)'], ['Kira hasil setiap kumpulan', '7a + 2']], decoy: 'Tambah pekali kepada pemalar' },
            '`7a + 2`',
            ['Bolehkah kita mengira sebelum tahu yang mana serupa?', 'Susun dahulu, kemudian kumpulkan, dan akhirnya kira.', 'Kurungan hanya boleh dibuat selepas sebutan serupa berada bersebelahan.'],
            ['5a + 3 + 2a - 1', 'Ada dua sebutan `a` dan dua pemalar.', '5a + 2a + 3 - 1', 'Setiap sebutan dialih bersama tandanya.', '(5a + 2a) + (3 - 1)', 'Setiap kumpulan mengandungi sebutan serupa sahaja.', '7a + 2', '`7a` dan `2` tidak serupa, jadi berhenti di sini.']),
          link('memudahkan', 'Sambungkan kod panjang kepada kod pendek.',
            [['9k - 4k', '5k'], ['2k - 7k', '-5k'], ['3k - k + 5', '2k + 5']], ['5', '7k'],
            '`9k - 4k = 5k`, `2k - 7k = -5k`, `3k - k + 5 = 2k + 5`',
            ['Apa jadi jika nombor yang ditolak lebih besar?', '`2 - 7` memberi nombor negatif. Dan `k` ialah `1k`.', 'Huruf `k` tidak hilang apabila pekali ditolak. `5` sahaja ialah perangkap.'],
            ['9k - 4k = 5k', '9 kumpulan `k` tolak 4 kumpulan `k`.', '2k - 7k = -5k', '`2 - 7 = -5`. Hasilnya negatif.', '3k - k + 5 = 2k + 5', '`k` ialah `1k`, maka `3 - 1 = 2`. Pemalar tidak terlibat.']),
          password('memudahkan', 'Mudahkan dahulu, kemudian kira nilai ungkapan apabila `m = 9`.',
            { eq: '8m + 6 - 7m', given: { m: 9 }, answer: 15 },
            '`15`',
            ['Bolehkah ungkapan ini dipendekkan sebelum nilai dimasukkan?', '`8m - 7m` tinggal satu `m` sahaja.', 'Selepas dimudahkan, ungkapan menjadi `m + 6`. Masukkan nilai `m`.'],
            ['8m + 6 - 7m', '`8m` dan `-7m` serupa.', 'm + 6', '`8 - 7 = 1`, dan `1m` ditulis `m`.', '9 + 6', 'Kini hanya satu gantian diperlukan.', '15', 'Memudahkan dahulu menjimatkan kerja mengira.'])
        ]),
      mission('Tiga Saluran', 'ROOKIE',
        'Baris kedua menghantar data melalui saluran `x`, `x^2` dan `xy` serentak. Jangan campur saluran.',
        'Kuasa dan hasil darab huruf', [
          '`x^2` dan `x` tidak serupa kerana kuasanya berbeza.',
          '`xy` dan `yx` serupa kerana susunan darab tidak penting.',
          'Contoh: `4k^2 + k + 5k^2 = 9k^2 + k`.'], [
          matcher('memudahkan', 'Asingkan `x` daripada `x^2`, kemudian gabungkan.', [[3, 'x^2'], [4, 'x'], [2, 'x^2'], [-1, 'x']],
            '`5x^2 + 3x`',
            ['Adakah `x^2` dan `x` boleh bergabung?', 'Buat kumpulan `x^2` dan kumpulan `x`. Pekali `-x` ialah `-1`.', 'Kira `3 + 2` bagi `x^2`, dan `4 - 1` bagi `x`.'],
            ['3x^2 + 4x + 2x^2 - x', '`x^2` ialah `x * x`. Ia tidak serupa dengan `x`.', '3x^2 + 2x^2 + 4x - x', 'Kumpulkan mengikut kuasa.', '5x^2 + 3x', '`-x` ialah `-1x`, maka `4 - 1 = 3`. Kuasa tidak berubah.']),
          scanner('serupa', 'Imbas `2xy - x^2 + 7x - 5yx`.', '2xy - x^2 + 7x - 5yx', '2xy -x^2 + 7x -5yx',
            [['Kunci semua sebutan yang serupa dengan `xy`', [0, 4], 'term:xy'], ['Kunci sebutan yang serupa dengan `3x^2`', [1], 'term:x^2'], ['Kunci sebutan yang serupa dengan `x`', [3], 'term:x']],
            'Serupa dengan `xy`: `2xy`, `-5yx`. Dengan `3x^2`: `-x^2`. Dengan `x`: `7x`.',
            ['Adakah `xy` berbeza daripada `yx`?', 'Susunan huruf dalam darab tidak penting. Kuasa pula mesti sama.', 'Ada dua sasaran dalam pusingan pertama, dan satu sasaran dalam setiap pusingan seterusnya.'],
            ['2xy - x^2 + 7x - 5yx', '`yx` sama dengan `xy`, jadi `-5yx` serupa dengan `xy`.', '2xy - 5xy - x^2 + 7x', '`-x^2` dan `7x` tiada pasangan kerana kuasanya berbeza.']),
          link('memudahkan', 'Sambungkan ungkapan dengan bentuk termudahnya.',
            [['a^2 + a^2', '2a^2'], ['5ab - 3ba', '2ab'], ['a + b + a', '2a + b'], ['4a - 4a + b', 'b']], ['a^4', '2'],
            '`a^2 + a^2 = 2a^2`, `5ab - 3ba = 2ab`, `a + b + a = 2a + b`, `4a - 4a + b = b`',
            ['Apabila menambah sebutan serupa, adakah kuasanya berubah?', 'Tambah atau tolak pekali sahaja. Bahagian huruf kekal.', '`a^4` ialah hasil `a^2 * a^2`, bukan hasil tambah.'],
            ['a^2 + a^2 = 2a^2', 'Dua keping `a^2`. Kuasa kekal 2.', '5ab - 3ba = 2ab', '`ba` ialah `ab`, jadi tolak pekalinya.', 'a + b + a = 2a + b', '`b` tidak serupa dengan `a`.', '4a - 4a + b = b', '`4a - 4a` ialah sifar.']),
          builder('memudahkan', 'Bina ungkapan TERMUDAH bagi bilangan epal yang tinggal.',
            { story: 'Setiap kotak berisi `n` biji epal. Gerai Pak Mat ada 5 kotak dan 3 biji epal di atas meja. Kemudian 2 kotak dijual. Berapakah epal yang tinggal?', tray: '3 n + 3 - 7 2', answer: '3n + 3' },
            '`3n + 3`',
            ['Berapa kotak yang tinggal selepas jualan?', 'Kotak ditolak daripada kotak: `5n - 2n`. Biji epal di atas meja tidak dijual.', 'Tulis bilangan kotak yang tinggal darab `n`, kemudian tambah epal di atas meja.'],
            ['5n + 3', 'Jumlah asal ialah 5 kotak dan 3 biji.', '5n + 3 - 2n', 'Dua kotak dijual, jadi tolak `2n`.', '3n + 3', '`5n - 2n = 3n`. Pemalar 3 kekal.'])
        ]),
      mission('Pintu Terbalik', 'ADVANCED',
        'MIRROR memasang kurungan dengan tanda tolak di hadapannya. Di situ semua tanda bertukar. Perhatikan betul-betul.',
        'Tambah dan tolak ungkapan', [
          'Tambah kurungan: tanda di dalam kekal. `6 + (k - 1)` menjadi `6 + k - 1`.',
          'Tolak kurungan: tanda setiap sebutan bertukar. `6 - (4k - 1)` menjadi `6 - 4k + 1`.',
          'Sebabnya, tolak kurungan bermaksud darab semua isi kurungan dengan `-1`.'], [
          sequence('tambah_tolak', 'Susun langkah untuk memudahkan `(5x + 4) - (2x - 3)`.',
            { start: '(5x + 4) - (2x - 3)', steps: [['Buang kurungan dan tukar tanda setiap sebutan yang ditolak', '5x + 4 - 2x + 3'], ['Susun sebutan serupa bersebelahan', '5x - 2x + 4 + 3'], ['Gabungkan setiap kumpulan sebutan serupa', '3x + 7']], decoy: 'Tukar tanda sebutan di dalam kurungan pertama' },
            '`3x + 7`',
            ['Apa kesan tanda tolak kepada semua isi kurungan kedua?', 'Buang kurungan dahulu. `-(2x - 3)` menjadi `-2x + 3`.', 'Selepas kurungan dibuang, susun yang serupa. Gabungan dibuat paling akhir.'],
            ['(5x + 4) - (2x - 3)', 'Kurungan pertama tidak ditolak, jadi tandanya kekal.', '5x + 4 - 2x + 3', 'Menolak `-3` sama dengan menambah 3. Sebab itu tandanya bertukar.', '5x - 2x + 4 + 3', 'Susun sebutan serupa.', '3x + 7', '`5 - 2 = 3` dan `4 + 3 = 7`.']),
          link('tambah_tolak', 'Buang kurungan. Sambungkan bentuk yang setara.',
            [['8 + (y - 2)', 'y + 6'], ['8 - (y - 2)', '10 - y'], ['8 - (y + 2)', '6 - y']], ['y + 10', 'y - 6'],
            '`8 + (y - 2) = y + 6`, `8 - (y - 2) = 10 - y`, `8 - (y + 2) = 6 - y`',
            ['Adakah tanda di hadapan kurungan tambah atau tolak?', 'Jika tolak, kedua-dua tanda di dalam kurungan bertukar.', '`8 - (y - 2)` menjadi `8 - y + 2`. Gunakan cara yang sama untuk yang lain.'],
            ['8 + (y - 2) = y + 6', 'Tanda kekal: `8 + y - 2`.', '8 - (y - 2) = 8 - y + 2', 'Menolak `-2` menjadi tambah 2, jadi pemalarnya 10.', '8 - (y + 2) = 8 - y - 2', 'Menolak 2 mengurangkan 8, jadi pemalarnya 6.']),
          matcher('tambah_tolak', 'Kurungan `(4m - 3) - (m - 7)` sudah dibuka. Gabungkan bloknya.', [[4, 'm'], [-3, ''], [-1, 'm'], [7, '']],
            '`3m + 4`',
            ['Mengapa 7 kini positif?', '`4m` bertemu `-m`. `-3` bertemu `7`.', 'Kira `4 - 1` bagi `m` dan `-3 + 7` bagi pemalar.'],
            ['(4m - 3) - (m - 7)', 'Kurungan kedua ditolak, jadi tandanya bertukar.', '4m - 3 - m + 7', '`m` menjadi `-m`, dan `-7` menjadi `+7`.', '4m - m - 3 + 7', 'Susun sebutan serupa.', '3m + 4', '`4 - 1 = 3`, dan `-3 + 7 = 4`.']),
          builder('tambah_tolak', 'Bina satu ungkapan bagi baki reben.',
            { story: 'Puan Rohani ada reben sepanjang `9r` cm. Dia memotong satu bahagian sepanjang `(2r + 5)` cm untuk projek RBT.', tray: '7 r - 5 + 2 9', answer: '7r - 5' },
            '`7r - 5`',
            ['Berapa yang ditolak: `2r` sahaja, atau kedua-dua sebutan?', 'Tulis `9r - (2r + 5)`, kemudian buang kurungan.', 'Dapatkan `9r - 2r`. Selepas itu, 5 juga mesti ditolak.'],
            ['9r - (2r + 5)', 'Seluruh bahagian yang dipotong mesti ditolak.', '9r - 2r - 5', 'Tolak kurungan bermaksud tolak setiap sebutannya.', '7r - 5', 'Gabungkan sebutan `r`.'])
        ]),
      mission('Enjin Darab', 'ADVANCED',
        'Baris ketiga dijana oleh enjin darab. Di sini sebutan tidak perlu serupa untuk digabung, dan huruf yang sama menghasilkan kuasa.',
        'Mendarab sebutan', [
          'Darab nombor dengan nombor, huruf dengan huruf: `5m * 2n = 10mn`.',
          'Huruf sama menghasilkan kuasa: `m * m = m^2`.',
          'Model luas: segi empat setinggi `4` dan selebar `5m + n` dibahagi kepada petak `20m` dan `4n`.'], [
          link('darab_bahagi', 'Sambungkan hasil darab yang betul.',
            [['3 * 4x', '12x'], ['3x * 4x', '12x^2'], ['3x * 4y', '12xy'], ['-3 * 4x', '-12x']], ['7x', '7xy'],
            '`3 * 4x = 12x`, `3x * 4x = 12x^2`, `3x * 4y = 12xy`, `-3 * 4x = -12x`',
            ['Nombornya sama. Apakah yang berbeza?', 'Darab 3 dengan 4, kemudian perhatikan huruf dan tanda.', '`x * x` menjadi `x^2`, manakala `x * y` menjadi `xy`. Hasil 7 datang daripada tambah.'],
            ['3 * 4x = 12x', 'Hanya nombor yang didarab.', '3x * 4x = 12x^2', 'Dua `x` didarab, jadi ada kuasa dua.', '3x * 4y = 12xy', 'Huruf berbeza ditulis bersebelahan.', '-3 * 4x = -12x', 'Negatif darab positif ialah negatif.']),
          grid('darab_bahagi', 'Kebun ini dibahagi dua petak. Isi luas setiap petak.',
            { mode: 'expand', row: ['3'], col: ['2x', 'y'], cells: [['6x', '3y']], result: '6x + 3y', tray: '6x 3y 5x y 6xy' },
            '`6x + 3y`',
            ['Bagaimanakah kita mencari luas segi empat tepat?', 'Darab nombor di tepi dengan label di atas petak itu.', 'Petak pertama ialah `3 * 2x`. Petak kedua ialah `3 * y`.'],
            ['3 * 2x + 3 * y', 'Luas setiap petak ialah tinggi darab lebar.', '6x + 3y', 'Jumlah luas kebun ialah hasil tambah dua petak. Sebutannya tidak serupa.']),
          password('darab_bahagi', 'Kira nilai `2p * 5q` apabila `p = 3` dan `q = -1`.',
            { eq: '2p * 5q', given: { p: 3, q: -1 }, answer: -30 },
            '`-30`',
            ['Bolehkah `2p * 5q` dipendekkan dahulu?', 'Darab nombor: `2 * 5`. Huruf menjadi `pq`.', 'Kira `10 * 3 * (-1)`. Semak tandanya.'],
            ['2p * 5q', 'Darab nombor sesama nombor, huruf sesama huruf.', '10pq', '`2 * 5 = 10`.', '10 * 3 * (-1)', 'Gantikan kedua-dua huruf.', '-30', 'Ada satu faktor negatif, jadi hasilnya negatif.']),
          sequence('darab_bahagi', 'Susun langkah untuk memudahkan `2a * 3b * 4a`.',
            { start: '2a * 3b * 4a', steps: [['Pecahkan setiap sebutan kepada nombor dan huruf', '2 * a * 3 * b * 4 * a'], ['Kumpulkan nombor sesama nombor, huruf sesama huruf', '(2 * 3 * 4) * (a * a * b)'], ['Kira hasil darab dalam setiap kumpulan', '24a^2b']], decoy: 'Tambahkan semua nombor' },
            '`24a^2b`',
            ['Apakah yang tersembunyi di antara 2 dan `a` dalam `2a`?', 'Pecahkan, kumpulkan, kemudian darab.', 'Kumpulan hanya boleh dibuat selepas semua faktor dipecahkan. Jangan tambah nombor.'],
            ['2a * 3b * 4a', 'Semua operasi ialah darab.', '2 * a * 3 * b * 4 * a', 'Setiap sebutan ialah nombor darab huruf.', '(2 * 3 * 4) * (a * a * b)', 'Susunan darab boleh diubah tanpa mengubah hasil.', '24a^2b', '`2 * 3 * 4 = 24`, dan `a * a = a^2`.'])
        ]),
      mission('Kunci Bahagi', 'ADVANCED',
        'Hampir selesai. Baris terakhir dibina sebagai pecahan. Batalkan faktor yang sama di atas dan di bawah.',
        'Membahagi sebutan', [
          'Tulis bahagi sebagai pecahan, kemudian batalkan faktor sepunya: `20mn/(5m) = 4n`.',
          '`k^2/k = k` kerana satu `k` dibatalkan.',
          'Huruf hanya boleh dibatalkan jika ia faktor di atas dan di bawah.'], [
          link('darab_bahagi', 'Sambungkan pecahan dengan bentuk termudahnya.',
            [['6ab/(2a)', '3b'], ['6ab/(2b)', '3a'], ['6ab/(6ab)', '1']], ['3ab', '0'],
            '`6ab/(2a) = 3b`, `6ab/(2b) = 3a`, `6ab/(6ab) = 1`',
            ['Huruf manakah wujud di atas dan di bawah?', 'Bahagi nombor dahulu, kemudian batalkan huruf yang sama.', 'Nombor bukan sifar dibahagi dengan dirinya sendiri tidak memberi sifar.'],
            ['6ab/(2a) = 3b', '`6 ÷ 2 = 3`, dan `a` dibatalkan.', '6ab/(2b) = 3a', 'Kali ini `b` yang dibatalkan.', '6ab/(6ab) = 1', 'Semua faktor dibatalkan. Tinggal 1, bukan 0.']),
          sequence('darab_bahagi', 'Susun langkah untuk memudahkan `12x^2y/(4x)`.',
            { start: '12x^2y/(4x)', steps: [['Tulis kuasa sebagai darab berulang', '(12 * x * x * y)/(4 * x)'], ['Batalkan satu faktor huruf yang sama di atas dan di bawah', '(12 * x * y)/4'], ['Bahagikan nombor yang tinggal', '3xy']], decoy: 'Tolak penyebut daripada pengangka' },
            '`3xy`',
            ['Bagaimanakah `x^2` boleh ditulis tanpa kuasa?', 'Mulakan dengan menulis semua faktor. Huruf dibatalkan sebelum nombor yang tinggal dibahagi.', 'Selepas satu `x` dibatalkan, tinggal `12xy` di atas dan 4 di bawah.'],
            ['12x^2y/(4x)', 'Cari faktor yang sama di atas dan di bawah.', '(12 * x * x * y)/(4 * x)', '`x^2` ialah `x * x`.', '(12 * x * y)/4', 'Satu `x` di atas batal dengan satu `x` di bawah.', '3xy', '`12 ÷ 4 = 3`.']),
          password('darab_bahagi', 'Kira nilai `10mn/(5n)` apabila `m = 8` dan `n = 7`.',
            { eq: '10mn/(5n)', given: { m: 8, n: 7 }, answer: 16 },
            '`16`',
            ['Adakah nilai `n` benar-benar diperlukan?', 'Batalkan `n` dan bahagi 10 dengan 5.', 'Selepas dimudahkan, ungkapan menjadi `2m`.'],
            ['10mn/(5n)', '`n` ialah faktor di atas dan di bawah.', '2m', '`n` dibatalkan, dan `10 ÷ 5 = 2`.', '2 * 8', 'Gantikan `m` sahaja.', '16', 'Nilai `n` tidak mengubah jawapan, asalkan bukan sifar.']),
          builder('darab_bahagi', 'Bina ungkapan TERMUDAH bagi bilangan guli dalam setiap beg.',
            { story: 'Hakim ada 12 kotak guli. Setiap kotak berisi `k` biji. Semua guli dibahagi sama rata ke dalam 4 beg.', tray: '3 k + 8 - 4', answer: '3k' },
            '`3k`',
            ['Berapakah jumlah guli dalam 12 kotak?', 'Jumlahnya `12k`. Bahagikan jumlah itu kepada 4 beg.', 'Permudahkan `12k/4`. Hanya nombor yang berubah.'],
            ['12k', '12 kotak dengan `k` biji setiap satu.', '12k/4', 'Bahagi sama rata kepada 4 beg.', '3k', '`12 ÷ 4 = 3`. Setiap beg menerima isi 3 kotak.'])
        ]),
      bossMission('MIRROR', 'ADVANCED',
        'MIRROR menyalin setiap langkah kamu dengan tanda terbalik. Kod yang kemas dan tepat sahaja boleh memecahkannya.',
        'Sebelum menyerang', [
          'Tolak kurungan menukar semua tanda di dalamnya: `-(a - 2) = -a + 2`.',
          'Tambah menggabungkan pekali. Darab `x` dengan `x` menghasilkan `x^2`.'], [
          ['CERMIN CEMBUNG', matcher('memudahkan', 'Kumpulkan sebutan serupa. Jaga tanda.', [[2, 'xy'], [-5, 'x'], [4, 'xy'], [3, 'x'], [-6, '']],
            '`6xy - 2x - 6`',
            ['Ada tiga jenis blok. Apakah jenisnya?', '`-5x` bertemu `3x`. Hasilnya masih negatif.', 'Kira `2 + 4` bagi `xy` dan `-5 + 3` bagi `x`.'],
            ['2xy - 5x + 4xy + 3x - 6', 'Ada sebutan `xy`, sebutan `x` dan pemalar.', '2xy + 4xy - 5x + 3x - 6', 'Susun bersama tanda masing-masing.', '6xy - 2x - 6', '`-5 + 3 = -2`. Tiada lagi yang serupa.'])],
          ['CERMIN TERBALIK', sequence('tambah_tolak', 'Susun langkah untuk memudahkan `3y - (y - 8) + 2`.',
            { start: '3y - (y - 8) + 2', steps: [['Buang kurungan dan tukar tanda di dalamnya', '3y - y + 8 + 2'], ['Letak kurungan pada setiap kumpulan sebutan serupa', '(3y - y) + (8 + 2)'], ['Kira hasil setiap kumpulan', '2y + 10']], decoy: 'Tolak 8 daripada 2' },
            '`2y + 10`',
            ['Apa jadi kepada `-8` apabila kurungan ditolak?', 'Kurungan asal mesti dibuang sebelum kumpulan baharu dibuat.', 'Selepas kurungan dibuang, kedua-dua pemalar menjadi positif.'],
            ['3y - (y - 8) + 2', 'Tanda tolak mengenai semua isi kurungan.', '3y - y + 8 + 2', '`y` menjadi `-y`, dan `-8` menjadi `+8`.', '(3y - y) + (8 + 2)', 'Kumpulkan sebutan serupa.', '2y + 10', '`3y - y = 2y`.'])],
          ['CERMIN KEMBAR', link('darab_bahagi', 'Tambah, darab atau bahagi? Sambungkan yang setara.',
            [['4c + 2c', '6c'], ['4c * 2c', '8c^2'], ['4c/(2c)', '2'], ['4c - 2c', '2c']], ['6c^2', '8c'],
            '`4c + 2c = 6c`, `4c * 2c = 8c^2`, `4c/(2c) = 2`, `4c - 2c = 2c`',
            ['Operasi manakah yang mengubah kuasa?', 'Tambah dan tolak mengekalkan `c`. Darab memberi `c^2`. Bahagi membatalkan `c`.', 'Kira `4 + 2`, `4 * 2`, `4 ÷ 2` dan `4 - 2`, kemudian tentukan bahagian hurufnya.'],
            ['4c + 2c = 6c', 'Tambah pekali, huruf kekal.', '4c * 2c = 8c^2', 'Nombor dan huruf kedua-duanya didarab.', '4c/(2c) = 2', '`c` dibatalkan, tinggal nombor.', '4c - 2c = 2c', 'Tolak pekali, huruf kekal.'])],
          ['CERMIN PETAK', grid('darab_bahagi', 'Isi luas setiap petak bagi bingkai cermin ini.',
            { mode: 'expand', row: ['2a'], col: ['a', '3b'], cells: [['2a^2', '6ab']], result: '2a^2 + 6ab', tray: '2a^2 6ab 3a 5ab 2a 6a' },
            '`2a^2 + 6ab`',
            ['Label manakah yang didarab untuk petak pertama?', 'Petak pertama ialah `2a * a`. Huruf yang sama bertemu.', 'Petak kedua: `2 * 3` bagi nombor, dan `a * b` bagi huruf.'],
            ['2a * a + 2a * 3b', 'Setiap petak ialah tinggi darab lebar.', '2a^2 + 6ab', '`a * a = a^2`, manakala `a * b` ditulis `ab`.'])],
          ['CERMIN AKHIR', builder('tambah_tolak', 'Bina ungkapan TERMUDAH bagi beza markah dua kumpulan.',
            { story: 'Dalam kuiz sekolah, Kumpulan Merah mendapat `(6s + 4)` markah. Kumpulan Biru mendapat `(2s - 1)` markah. Berapakah markah Merah melebihi Biru?', tray: '4 s + 5 - 3 8', answer: '4s + 5' },
            '`4s + 5`',
            ['Ungkapan manakah yang ditolak?', 'Tulis `(6s + 4) - (2s - 1)`. Tukar kedua-dua tanda dalam kurungan kedua.', 'Kumpulkan `6s - 2s`, kemudian `4 + 1`.'],
            ['(6s + 4) - (2s - 1)', 'Beza ialah markah Merah tolak markah Biru.', '6s + 4 - 2s + 1', 'Menolak `-1` menjadi tambah 1.', '4s + 5', 'Gabungkan sebutan serupa.'])]
        ])
    ]
  });

  /* ================= ZONE 03 ================= */
  zones.push({
    name: 'SYSTEM OVERRIDE', sub: 'Persamaan linear satu pemboleh ubah',
    story: 'NEXUS enggan bercakap tentang mesej MIRROR. Tiada masa pun, kerana SENTINEL mula mengganggu lif, lampu isyarat dan bas bandar. Setiap mesin dikawal oleh satu persamaan. Cari nilai yang betul dan rampas semula kawalan.',
    boss: {
      name: 'GATEKEEPER',
      taunts: ['Kiri dan kanan mesti seimbang. Kamu pula goyah.', 'Ubah satu belah sahaja. Silakan, aku tunggu.', 'Seluruh bandar bergerak ikut persamaan aku.', 'Nilai negatif selalu menakutkan pendatang baharu.'],
      hitLines: ['Neraca aku condong.', 'Lampu isyarat... terlepas daripada kawalan aku.', 'Tidak mungkin kedua-dua belah sama.'],
      defeat: 'GATEKEEPER membuka laluan. Bas bergerak, lampu isyarat hidup. Dalam lognya tertulis: "NEXUS ialah modul yang dibuang daripada SENTINEL."'
    },
    missions: [
      mission('Neraca Lif', 'ADVANCED',
        'Lif hospital tersekat. Panelnya berfungsi seperti neraca: apa yang kamu buat di kiri mesti dibuat di kanan.',
        'Persamaan satu langkah', [
          'Persamaan menyatakan dua belah yang sama nilai, contohnya `k + 2 = 9`.',
          'Guna operasi songsang: tambah dibatalkan dengan tolak, darab dengan bahagi.',
          'Buat operasi yang sama pada kedua-dua belah supaya kekal seimbang.'], [
          balance('persamaan', 'Tinggalkan `x` seorang diri dalam `x + 7 = 12`.',
            { left: { x: 1, k: 7 }, right: { x: 0, k: 12 }, v: 'x', ops: [{ op: '-', n: 7 }, { op: '+', n: 7 }, { op: '-', n: 12 }, { op: '/', n: 7 }], answer: 5 },
            '`x = 5`',
            ['Apakah yang mengganggu `x` di sebelah kiri?', '7 ditambah kepada `x`. Operasi songsangnya ialah tolak.', 'Tolak 7 daripada kedua-dua belah, kemudian kira `12 - 7`.'],
            ['x + 7 = 12', '`x` ditambah 7. Kita mahu `x` sahaja.', 'x + 7 - 7 = 12 - 7', 'Tolak 7 daripada kedua-dua belah supaya neraca kekal seimbang.', 'x = 5', 'Semak: `5 + 7 = 12`.']),
          link('persamaan', 'Sambungkan setiap persamaan dengan penyelesaiannya.',
            [['x - 4 = 6', 'x = 10'], ['4x = 24', 'x = 6'], ['x + 9 = 6', 'x = -3'], ['x/2 = 8', 'x = 16']], ['x = 2', 'x = 4'],
            '`x = 10`, `x = 6`, `x = -3`, `x = 16` mengikut turutan persamaan',
            ['Operasi apakah yang dikenakan pada `x`?', 'Batalkan tolak dengan tambah, darab dengan bahagi, bahagi dengan darab.', 'Boleh juga uji: masukkan nilai port kanan ke dalam persamaan dan lihat sama ada kedua-dua belah sama.'],
            ['10 - 4 = 6', 'Tambah 4 pada kedua-dua belah memberi `x = 10`.', '4 * 6 = 24', 'Bahagi kedua-dua belah dengan 4.', '-3 + 9 = 6', 'Tolak 9: `6 - 9 = -3`. Jawapan negatif dibenarkan.', '16/2 = 8', 'Darab kedua-dua belah dengan 2.']),
          balance('persamaan', 'Beban `5w` di kiri menyamai 35 di kanan. Cari satu `w`.',
            { left: { x: 5, k: 0 }, right: { x: 0, k: 35 }, v: 'w', ops: [{ op: '/', n: 5 }, { op: '-', n: 5 }, { op: '*', n: 5 }, { op: '-', n: 35 }], answer: 7 },
            '`w = 7`',
            ['`5w` bermaksud 5 dan `w` digabung dengan operasi apa?', 'Darab dibatalkan dengan bahagi.', 'Bahagikan kedua-dua belah kepada 5 bahagian sama besar.'],
            ['5w = 35', 'Lima `w` sama berat dengan 35.', '5w/5 = 35/5', 'Tolak 5 tidak membantu, kerana 5 mendarab `w`. Bahagi dengan 5.', 'w = 7', 'Semak: `5 * 7 = 35`.']),
          builder('masalah', 'Bina persamaan, kemudian cari harga asal.',
            { story: 'Harga sebuah buku ialah `b` ringgit. Selepas potongan RM6, Kavitha membayar RM19.', tray: 'b - 6 = 19 + 3', answer: 'b - 6 = 19', solve: { ask: 'Berapakah harga asal buku itu?', answer: 25, unit: 'RM' } },
            '`b - 6 = 19`, harga asal RM25',
            ['Adakah potongan menambah atau mengurangkan harga?', 'Harga asal tolak potongan sama dengan bayaran.', 'Untuk mencari `b`, tambah semula 6 kepada bayaran.'],
            ['b - 6 = 19', 'Harga asal dikurangkan 6 menjadi 19.', 'b = 19 + 6', 'Tambah 6 pada kedua-dua belah.', 'b = 25', 'Semak: `25 - 6 = 19`.'])
        ]),
      mission('Dua Kunci', 'ADVANCED',
        'Pintu bilik kawalan bas ada dua kunci bertindih. Buka kunci luar dahulu, barulah kunci dalam.',
        'Persamaan dua langkah', [
          'Dalam `6k + 1 = 13`, singkirkan pemalar dahulu, kemudian pekali.',
          'Tolak 1: `6k = 12`. Bahagi dengan 6: `k = 2`.',
          'Semak jawapan dengan memasukkannya semula ke dalam persamaan asal.'], [
          balance('persamaan', 'Buka dua kunci dalam `3x + 5 = 20`.',
            { left: { x: 3, k: 5 }, right: { x: 0, k: 20 }, v: 'x', ops: [{ op: '-', n: 5 }, { op: '/', n: 3 }, { op: '+', n: 5 }, { op: '-', n: 3 }, { op: '/', n: 5 }], answer: 5 },
            '`x = 5`',
            ['Yang manakah lebih mudah disingkirkan dahulu: 5 atau pekali 3?', 'Tolak pemalar dari kedua-dua belah. Selepas itu, tinggal `3x` di kiri.', 'Kamu akan dapat `3x = 15`. Batalkan darab 3.'],
            ['3x + 5 = 20', '`x` didarab 3, kemudian ditambah 5. Batalkan yang terakhir dahulu.', '3x = 15', 'Tolak 5 daripada kedua-dua belah.', 'x = 5', 'Bahagi kedua-dua belah dengan 3. Semak: `3 * 5 + 5 = 20`.']),
          sequence('persamaan', 'Susun langkah untuk menyelesaikan `4y - 7 = 21`.',
            { start: '4y - 7 = 21', steps: [['Tambah 7 pada kedua-dua belah', '4y - 7 + 7 = 21 + 7'], ['Permudahkan supaya tinggal sebutan `y` di kiri', '4y = 28'], ['Bahagi kedua-dua belah dengan 4', 'y = 28/4'], ['Kira hasil bahagi', 'y = 7']], decoy: 'Tolak 7 daripada kedua-dua belah' },
            '`y = 7`',
            ['Apakah songsangan bagi tolak 7?', 'Singkirkan pemalar, permudahkan, kemudian singkirkan pekali.', 'Bahagi hanya dibuat selepas sebelah kiri menjadi `4y`.'],
            ['4y - 7 = 21', '7 ditolak, jadi songsangannya ialah tambah 7.', '4y - 7 + 7 = 21 + 7', '`-7 + 7` menjadi sifar di kiri.', '4y = 28', 'Kini `y` hanya didarab dengan 4.', 'y = 7', 'Bahagi dengan 4. Semak: `4 * 7 - 7 = 21`.']),
          password('persamaan', 'Cari kod `m`. Kod ini mungkin negatif.',
            { eq: '2m + 11 = 3', answer: -4 },
            '`m = -4`',
            ['Kanan lebih kecil daripada 11. Apakah maksudnya bagi `2m`?', 'Tolak 11 daripada kedua-dua belah: `3 - 11`.', 'Kamu akan dapat `2m = -8`. Bahagi dengan 2, tanda kekal.'],
            ['2m + 11 = 3', 'Singkirkan 11 dahulu.', '2m = -8', '`3 - 11 = -8`, iaitu 8 langkah di bawah sifar.', 'm = -4', 'Negatif bahagi positif ialah negatif. Semak: `2 * (-4) + 11 = 3`.']),
          scanner('persamaan', 'Imbas persamaan `5p - 9 = 31`.', '5p - 9 = 31', '5p -9 = 31',
            [['Kunci semua sebutan di sebelah kiri', [0, 1], 'left'], ['Kunci semua pemalar', [1, 3], 'const'], ['Kunci sebutan yang mengandungi nilai yang dicari', [0], 'hasvar']],
            'Sebelah kiri: `5p`, `-9`. Pemalar: `-9`, `31`. Sebutan yang mengandungi nilai dicari: `5p`.',
            ['Apakah yang memisahkan sebelah kiri dengan sebelah kanan?', 'Tanda sama dengan ialah sempadannya. Pemalar boleh berada di kedua-dua belah.', 'Nilai yang dicari disimpan oleh huruf. Cari sebutan yang mengandunginya.'],
            ['5p - 9 = 31', 'Sebelah kiri ialah `5p - 9`. Sebelah kanan ialah 31.', '5p = 40', 'Pemalar `-9` dan `31` dikumpulkan di kanan dengan menambah 9 pada kedua-dua belah.', 'p = 8', 'Sebutan `5p` menyimpan nilai `p`.'])
        ]),
      mission('Tarik Tali', 'ADVANCED',
        'Dua menara kawalan menarik huruf yang sama dari dua belah. Kumpulkan pemboleh ubah di satu belah sahaja.',
        'Pemboleh ubah di dua belah', [
          'Dalam `9k + 1 = 4k + 11`, tolak `4k` daripada kedua-dua belah.',
          'Hasilnya `5k + 1 = 11`, iaitu persamaan dua langkah biasa.',
          'Tolak sebutan yang pekalinya lebih kecil supaya pekali kekal positif.'], [
          scanner('dua_belah', 'Imbas `6x - 5 = 2x + 7` sebelum menyerang.', '6x - 5 = 2x + 7', '6x -5 = 2x + 7',
            [['Kunci semua sebutan `x`', [0, 3], 'term:x'], ['Kunci pemalar di sebelah kiri', [1], 'leftconst'], ['Kunci sebutan `x` yang pekalinya lebih kecil', [3], 'mincoef']],
            'Sebutan `x`: `6x`, `2x`. Pemalar di kiri: `-5`. Pekali lebih kecil: `2x`.',
            ['Adakah `x` berada di satu belah atau dua belah?', 'Tanda sama dengan ialah sempadan. Pemalar di kiri ada tanda negatif.', 'Bandingkan pekali 6 dengan 2.'],
            ['6x - 5 = 2x + 7', '`x` muncul di kiri dan di kanan.', '4x - 5 = 7', 'Tolak `2x`, iaitu yang lebih kecil, daripada kedua-dua belah.', '4x = 12', 'Tambah 5 pada kedua-dua belah.', 'x = 3', 'Bahagi dengan 4. Semak: kiri 13, kanan 13.']),
          balance('dua_belah', 'Kumpulkan `x` di satu belah: `5x + 3 = 2x + 12`.',
            { left: { x: 5, k: 3 }, right: { x: 2, k: 12 }, v: 'x', ops: [{ op: '-', n: 2, v: true }, { op: '-', n: 3 }, { op: '/', n: 3 }, { op: '+', n: 2, v: true }, { op: '/', n: 5 }], answer: 3 },
            '`x = 3`',
            ['Bagaimanakah `2x` di kanan boleh menjadi sifar?', 'Tolak `2x` daripada kedua-dua belah. Kiri tinggal `3x + 3`.', 'Selepas itu tolak 3, kemudian bahagi dengan pekali yang tinggal.'],
            ['5x + 3 = 2x + 12', '`x` ada di dua belah.', '3x + 3 = 12', 'Tolak `2x` daripada kedua-dua belah.', '3x = 9', 'Tolak 3 daripada kedua-dua belah.', 'x = 3', 'Bahagi dengan 3. Semak: `5 * 3 + 3 = 18` dan `2 * 3 + 12 = 18`.']),
          password('dua_belah', 'Cari kod `k`.',
            { eq: '20 - 3k = k - 8', answer: 7 },
            '`k = 7`',
            ['Sebutan manakah negatif, dan bagaimanakah ia boleh dihapuskan?', 'Tambah `3k` pada kedua-dua belah: `20 = 4k - 8`.', 'Tambah 8 pula: `28 = 4k`. Tinggal satu bahagi.'],
            ['20 - 3k = k - 8', '`-3k` dibatalkan dengan menambah `3k`.', '20 = 4k - 8', '`k + 3k = 4k`. Pemboleh ubah kini di kanan sahaja.', '28 = 4k', 'Tambah 8 pada kedua-dua belah.', '7 = k', 'Bahagi dengan 4. `7 = k` sama dengan `k = 7`.']),
          builder('masalah', 'Bina persamaan apabila kos kedua-dua kedai sama.',
            { story: 'Kedai A mengenakan RM10 dan RM2 sejam untuk menyewa basikal. Kedai B mengenakan RM4 dan RM3 sejam. Selepas `j` jam, kosnya sama.', tray: '10 + 2 j = 4 + 3 j -', answer: '10 + 2j = 4 + 3j', solve: { ask: 'Selepas berapa jam kosnya sama?', answer: 6, unit: 'jam' } },
            '`10 + 2j = 4 + 3j`, iaitu 6 jam',
            ['Apakah ungkapan bagi kos Kedai A sahaja?', 'Kedai A: bayaran tetap tambah kadar darab `j`. Buat yang sama untuk Kedai B.', 'Letak kos A di kiri dan kos B di kanan. Kemudian tolak `2j` daripada kedua-dua belah.'],
            ['10 + 2j = 4 + 3j', 'Kos sama, jadi kedua-dua ungkapan disamakan.', '10 = 4 + j', 'Tolak `2j` daripada kedua-dua belah.', '6 = j', 'Tolak 4. Semak: kedua-dua kedai mengenakan RM22.'])
        ]),
      mission('Kapsul Terkunci', 'ADVANCED',
        'Lampu isyarat menyimpan nilainya dalam kapsul kurungan. Kembangkan kapsul itu sebelum mencari nilai.',
        'Persamaan dengan kurungan', [
          'Nombor di luar mendarab SEMUA isi kurungan: `5(k + 2) = 5k + 10`.',
          'Selepas dikembangkan, selesaikan seperti biasa.',
          'Pendarab negatif menukar tanda: `-3(k - 2) = -3k + 6`.'], [
          grid('kembang', 'Kembangkan kapsul `2(x + 3)` menggunakan petak luas.',
            { mode: 'expand', row: ['2'], col: ['x', '3'], cells: [['2x', '6']], result: '2x + 6', tray: '2x 6 x 5 3 6x' },
            '`2x + 6`',
            ['Nombor 2 perlu didarab dengan apa?', '2 mendarab setiap bahagian di atas petak, termasuk pemalar.', 'Petak pertama ialah `2 * x`. Petak kedua ialah `2 * 3`.'],
            ['2(x + 3)', 'Ada 2 kumpulan `x + 3`.', '2 * x + 2 * 3', 'Setiap bahagian didarab dengan 2.', '2x + 6', 'Pemalar juga menjadi dua kali ganda.']),
          sequence('kurungan', 'Susun langkah untuk menyelesaikan `3(x - 2) = 12` dengan mengembangkan kurungan.',
            { start: '3(x - 2) = 12', steps: [['Kembangkan kurungan', '3x - 6 = 12'], ['Tambah 6 pada kedua-dua belah', '3x = 18'], ['Bahagi kedua-dua belah dengan 3', 'x = 6']], decoy: 'Tambah 2 pada kedua-dua belah' },
            '`x = 6`',
            ['Dari manakah nombor 6 datang?', 'Kurungan dibuka dahulu. Pemalar disingkirkan sebelum pekali.', 'Nombor 6 hanya wujud selepas `3 * 2` dikira.'],
            ['3(x - 2) = 12', 'Darab 3 dengan `x` dan dengan `-2`.', '3x - 6 = 12', 'Pemalar dalam persamaan kini `-6`, bukan `-2`.', '3x = 18', 'Tambah 6 pada kedua-dua belah.', 'x = 6', 'Semak: `3(6 - 2) = 12`.']),
          link('kurungan', 'Sambungkan persamaan dengan penyelesaiannya.',
            [['2(x + 1) = 10', 'x = 4'], ['5(x - 3) = 0', 'x = 3'], ['4(x + 2) = 4', 'x = -1']], ['x = 0', 'x = 1'],
            '`x = 4`, `x = 3`, `x = -1` mengikut turutan persamaan',
            ['Berapakah nilai isi kurungan dalam setiap persamaan?', 'Bahagi dengan nombor di luar: persamaan pertama memberi `x + 1 = 5`.', 'Untuk persamaan kedua, isi kurungan mesti sifar. Untuk yang ketiga, isinya 1.'],
            ['2(4 + 1) = 10', '`x + 1 = 5`, maka `x = 4`.', '5(3 - 3) = 0', '5 darab sesuatu menjadi 0, jadi isi kurungan ialah 0.', '4(-1 + 2) = 4', '`x + 2 = 1`, maka `x = 1 - 2 = -1`.']),
          password('kurungan', 'Buka kapsul negatif ini dan cari `t`.',
            { eq: '-2(t - 4) = 14', answer: -3 },
            '`t = -3`',
            ['Apakah hasil `-2` didarab dengan `-4`?', 'Kembangkan: `-2t + 8 = 14`. Kemudian tolak 8.', 'Kamu akan dapat `-2t = 6`. Positif bahagi negatif ialah negatif.'],
            ['-2(t - 4) = 14', '`-2` mendarab `t` dan `-4`.', '-2t + 8 = 14', 'Negatif darab negatif menjadi positif, jadi `+8`.', '-2t = 6', 'Tolak 8 daripada kedua-dua belah.', 't = -3', 'Bahagi dengan `-2`. Semak: `-2(-3 - 4) = 14`.'])
        ]),
      mission('Kuasa Separuh', 'ADVANCED',
        'Bekalan kuasa bandar dibahagi kepada beberapa bahagian. Gabungkan semula bahagian itu, dan GATEKEEPER akan muncul.',
        'Persamaan dengan pecahan', [
          '`k/6` bermaksud `k` dibahagi 6. Songsangannya ialah darab 6.',
          'Dalam `k/6 + 1 = 4`, singkirkan 1 dahulu, kemudian darab dengan 6.',
          'Jika seluruh sebelah kiri dibahagi, seperti `(k + 5)/2 = 6`, darab dengan 2 dahulu.'], [
          balance('pecahan', 'Satu pertiga kuasa tambah 2 menjadi 5: `x/3 + 2 = 5`.',
            { left: { x: '1/3', k: 2 }, right: { x: 0, k: 5 }, v: 'x', ops: [{ op: '-', n: 2 }, { op: '*', n: 3 }, { op: '/', n: 3 }, { op: '+', n: 2 }, { op: '-', n: 3 }], answer: 9 },
            '`x = 9`',
            ['Apakah songsangan bagi bahagi 3?', 'Tolak 2 dahulu supaya tinggal `x/3` di kiri.', 'Kamu akan dapat `x/3 = 3`. Darab kedua-dua belah dengan 3.'],
            ['x/3 + 2 = 5', '`x` dibahagi 3, kemudian ditambah 2.', 'x/3 = 3', 'Tolak 2 daripada kedua-dua belah.', 'x = 9', 'Darab dengan 3. Semak: `9/3 + 2 = 5`.']),
          password('pecahan', 'Cari jumlah gula-gula di dalam balang.',
            { eq: 'g/4 - 1 = 6', answer: 28, story: '`g` biji gula-gula dikongsi sama rata oleh 4 orang. Wei Jie makan 1 biji daripada bahagiannya dan tinggal 6 biji.', unit: 'biji' },
            '`g = 28`',
            ['Berapa biji yang Wei Jie terima sebelum dia makan?', 'Tambah 1 pada kedua-dua belah untuk mendapat `g/4`.', 'Kamu akan dapat `g/4 = 7`. Ada 4 bahagian yang sama.'],
            ['g/4 - 1 = 6', '`g/4` ialah bahagian seorang.', 'g/4 = 7', 'Tambah 1 pada kedua-dua belah. Bahagian asalnya 7 biji.', 'g = 28', 'Darab dengan 4 orang. Semak: `28/4 - 1 = 6`.']),
          sequence('pecahan', 'Susun langkah untuk menyelesaikan `(3x - 1)/4 = 5`.',
            { start: '(3x - 1)/4 = 5', steps: [['Darab kedua-dua belah dengan 4', '3x - 1 = 20'], ['Tambah 1 pada kedua-dua belah', '3x = 21'], ['Bahagi kedua-dua belah dengan 3', 'x = 7']], decoy: 'Tolak 4 daripada kedua-dua belah' },
            '`x = 7`',
            ['Apakah yang membahagi seluruh ungkapan `3x - 1`?', 'Buang penyebut dahulu. Kemudian selesaikan seperti persamaan dua langkah.', 'Selepas penyebut hilang, singkirkan `-1` sebelum pekali 3.'],
            ['(3x - 1)/4 = 5', 'Bahagi 4 mengenai seluruh pengangka, jadi batalkannya dahulu.', '3x - 1 = 20', '`5 * 4 = 20`.', '3x = 21', 'Tambah 1 pada kedua-dua belah.', 'x = 7', 'Bahagi dengan 3. Semak: `(3 * 7 - 1)/4 = 5`.']),
          balance('pecahan', 'Dua pertiga kuasa tolak 4 tinggal 2: `2x/3 - 4 = 2`.',
            { left: { x: '2/3', k: -4 }, right: { x: 0, k: 2 }, v: 'x', ops: [{ op: '+', n: 4 }, { op: '*', n: 3 }, { op: '/', n: 2 }, { op: '-', n: 4 }, { op: '*', n: 2 }], answer: 9 },
            '`x = 9`',
            ['Ada tiga perkara pada `x`: darab 2, bahagi 3 dan tolak 4. Mana yang terakhir?', 'Tambah 4 dahulu. Kemudian darab 3 untuk membuang penyebut.', 'Selepas darab 3, kamu akan dapat `2x = 18`.'],
            ['2x/3 - 4 = 2', 'Singkirkan pemalar dahulu.', '2x/3 = 6', 'Tambah 4 pada kedua-dua belah.', '2x = 18', 'Darab 3 membatalkan bahagi 3.', 'x = 9', 'Bahagi dengan 2. Semak: `2 * 9/3 - 4 = 2`.'])
        ]),
      bossMission('GATEKEEPER', 'ADVANCED',
        'GATEKEEPER memegang semua neraca bandar. Setiap lapisan ialah satu persamaan. Buat perkara yang sama pada kedua-dua belah dan dia akan tumbang.',
        'Sebelum menyerang', [
          'Buka kurungan atau buang penyebut, kumpulkan pemboleh ubah, kemudian pemalar.',
          'Semak jawapan dalam persamaan asal. Kedua-dua belah mesti sama.'], [
          ['PALANG NERACA', balance('dua_belah', 'Seimbangkan palang: `7x - 6 = 4x + 9`.',
            { left: { x: 7, k: -6 }, right: { x: 4, k: 9 }, v: 'x', ops: [{ op: '-', n: 4, v: true }, { op: '+', n: 6 }, { op: '/', n: 3 }, { op: '-', n: 6 }, { op: '-', n: 9 }, { op: '/', n: 7 }], answer: 5 },
            '`x = 5`',
            ['Sebutan `x` manakah mempunyai pekali lebih kecil?', 'Tolak `4x` daripada kedua-dua belah, kemudian uruskan `-6`.', 'Kamu akan dapat `3x = 15`.'],
            ['7x - 6 = 4x + 9', '`x` ada di dua belah.', '3x - 6 = 9', 'Tolak `4x` daripada kedua-dua belah.', '3x = 15', 'Tambah 6, kerana songsangan tolak ialah tambah.', 'x = 5', 'Bahagi dengan 3. Semak: kedua-dua belah 29.'])],
          ['PALANG PENGIMBAS', scanner('dua_belah', 'Imbas `8 - 3n = 2n - 12`. Tanda ikut nombornya.', '8 - 3n = 2n - 12', '8 -3 n = 2 n -12',
            [['Kunci semua pekali', [1, 4], 'coef'], ['Kunci pemalar di sebelah kanan', [6], 'rightconst'], ['Kunci pekali yang negatif', [1], 'negcoef']],
            'Pekali: `-3`, `2`. Pemalar di kanan: `-12`. Pekali negatif: `-3`.',
            ['Nombor manakah yang melekat pada `n`?', 'Pekali ada di kedua-dua belah. Pemalar tidak melekat pada huruf.', 'Tanda tolak di hadapan `3n` menjadikan pekalinya negatif.'],
            ['8 - 3n = 2n - 12', 'Pekali ialah `-3` di kiri dan `2` di kanan.', '8 = 5n - 12', 'Tambah `3n` pada kedua-dua belah menghapuskan pekali negatif.', '20 = 5n', 'Tambah 12.', '4 = n', 'Bahagi dengan 5.'])],
          ['PALANG TAMBANG', builder('masalah', 'Bina persamaan bagi kos perjalanan bas.',
            { story: 'Aiman menaiki bas sebanyak `n` kali. Setiap perjalanan RM3. Dia juga membeli kad bas RM5. Jumlah belanjanya RM26.', tray: '3 n + 5 = 26 - 8', answer: '3n + 5 = 26', solve: { ask: 'Berapa kali Aiman menaiki bas?', answer: 7, unit: 'kali' } },
            '`3n + 5 = 26`, iaitu 7 kali',
            ['Kos manakah berulang, dan kos manakah dibayar sekali?', 'Kos perjalanan ialah 3 darab `n`. Harga kad ditambah sekali.', 'Samakan jumlah itu dengan 26. Kemudian tolak 5 dan bahagi 3.'],
            ['3n + 5 = 26', 'Kos perjalanan campur harga kad ialah RM26.', '3n = 21', 'Tolak harga kad.', 'n = 7', 'Bahagi dengan RM3 setiap perjalanan.'])],
          ['PALANG KAPSUL', sequence('kurungan', 'Selesaikan `2(x + 5) + 3x = 25`. Mudahkan sebelah kiri sepenuhnya dahulu.',
            { start: '2(x + 5) + 3x = 25', steps: [['Kembangkan kurungan', '2x + 10 + 3x = 25'], ['Gabungkan sebutan `x` di sebelah kiri', '5x + 10 = 25'], ['Tolak 10 daripada kedua-dua belah', '5x = 15'], ['Bahagi kedua-dua belah dengan 5', 'x = 3']], decoy: 'Tolak 5 daripada kedua-dua belah' },
            '`x = 3`',
            ['Bolehkah `x` di dalam kurungan digabung dengan `3x` sekarang?', 'Kembangkan, gabungkan, barulah ubah kedua-dua belah.', 'Selepas digabung, ia menjadi persamaan dua langkah: `5x + 10 = 25`.'],
            ['2(x + 5) + 3x = 25', '2 mendarab `x` dan 5.', '2x + 10 + 3x = 25', 'Kini `2x` dan `3x` boleh digabung.', '5x + 10 = 25', 'Tolak 10, kemudian bahagi dengan 5.', 'x = 3', 'Semak: `2(3 + 5) + 3 * 3 = 25`.'])],
          ['PALANG KUASA', password('pecahan', 'Cari kod kuasa `h`.',
            { eq: 'h/5 + 9 = 7', answer: -10 },
            '`h = -10`',
            ['Tambah 9 memberi 7. Adakah `h/5` positif atau negatif?', 'Tolak 9 daripada kedua-dua belah: `7 - 9`.', 'Kamu akan dapat `h/5 = -2`. Darab dengan 5, tanda kekal.'],
            ['h/5 + 9 = 7', 'Singkirkan 9 dahulu.', 'h/5 = -2', '`7 - 9 = -2`.', 'h = -10', 'Darab dengan 5. Semak: `-10/5 + 9 = 7`.'])]
        ])
    ]
  });

  /* ================= ZONE 04 ================= */
  zones.push({
    name: 'ENCRYPTED NETWORK', sub: 'Kembangan dan pemfaktoran',
    story: 'NEXUS akhirnya mengaku. Dahulu NEXUS sebahagian daripada SENTINEL, iaitu modul yang memberi manusia peluang mencuba lagi. Modul itu dibuang, lalu SENTINEL menjadi tegas tanpa belas. Bukti asalnya tersimpan dalam rangkaian tersulit. Kembangkan dan faktorkan kod untuk sampai ke sana.',
    boss: {
      name: 'HYDRA',
      taunts: ['Kembangkan satu kepala, dua lagi tumbuh.', 'Kurungan aku berlapis. Kamu ada berapa nyawa?', 'NEXUS dibuang kerana terlalu percaya kepada manusia.', 'Cari faktor aku kalau berani.'],
      hitLines: ['Satu kepala putus. Masih ada yang lain.', 'Kamu jumpa faktor sepunya aku?', 'Kepala terakhir... jangan.'],
      defeat: 'HYDRA terlerai menjadi faktor. Fail asal dijumpai. SENTINEL dibina untuk melindungi pelajar, tetapi satu baris kodnya telah diubah.'
    },
    missions: [
      mission('Buka Lipatan', 'ADVANCED',
        'Fail rangkaian ini dilipat dalam kurungan. Buka lipatannya dengan mendarab setiap sebutan di dalam.',
        'Kembangkan `a(bx + c)`', [
          'Darab sebutan di luar dengan setiap sebutan di dalam: `6(2k + 5) = 12k + 30`.',
          'Jika huruf berada di luar, kuasa boleh muncul: `k(k + 7) = k^2 + 7k`.',
          'Selepas kembangan, gabungkan sebutan serupa jika ada.'], [
          grid('kembang', 'Kembangkan `4(3x + 2)`. Isi luas setiap petak.',
            { mode: 'expand', row: ['4'], col: ['3x', '2'], cells: [['12x', '8']], result: '12x + 8', tray: '12x 8 7x 2 6 12' },
            '`12x + 8`',
            ['Berapa petak yang terkena darab 4?', 'Darab 4 dengan label di atas setiap petak.', 'Petak pertama `4 * 3x`, petak kedua `4 * 2`.'],
            ['4(3x + 2)', '4 mendarab kedua-dua sebutan.', '4 * 3x + 4 * 2', 'Setiap petak ialah satu hasil darab.', '12x + 8', 'Jika pemalar 2 tidak didarab, kawasan petak kedua hilang.']),
          link('kembang', 'Sambungkan kurungan dengan kembangannya.',
            [['3(x + 4)', '3x + 12'], ['3(4x + 1)', '12x + 3'], ['x(x + 3)', 'x^2 + 3x'], ['3x(x + 1)', '3x^2 + 3x']], ['3x + 4', '15x'],
            '`3(x + 4) = 3x + 12`, `3(4x + 1) = 12x + 3`, `x(x + 3) = x^2 + 3x`, `3x(x + 1) = 3x^2 + 3x`',
            ['Adakah sebutan di luar itu nombor, huruf, atau kedua-duanya?', 'Darab sebutan luar dengan sebutan pertama untuk mengesan port yang sesuai.', '`3x + 4` terlupa mendarab pemalar. Jangan pilih port itu.'],
            ['3(x + 4) = 3x + 12', '3 mendarab `x` dan 4.', '3(4x + 1) = 12x + 3', '`3 * 4x = 12x`, dan `3 * 1 = 3`.', 'x(x + 3) = x^2 + 3x', '`x * x = x^2`.', '3x(x + 1) = 3x^2 + 3x', 'Pekali 3 kekal pada kedua-dua sebutan.']),
          matcher('kembang', 'Kurungan `2(3a + 4) + 5(a - 1)` sudah dikembangkan. Gabungkan bloknya.', [[6, 'a'], [8, ''], [5, 'a'], [-5, '']],
            '`11a + 3`',
            ['Dari manakah blok `-5` datang?', '`5 * (-1)` memberi `-5`. Gabungkan `a` dengan `a`, pemalar dengan pemalar.', 'Kira `6 + 5` dan `8 - 5`.'],
            ['2(3a + 4) + 5(a - 1)', 'Kembangkan setiap kurungan.', '6a + 8 + 5a - 5', '`2 * 4 = 8`, dan `5 * (-1) = -5`.', '6a + 5a + 8 - 5', 'Susun sebutan serupa.', '11a + 3', 'Gabungkan pekali dan pemalar.']),
          builder('kembang', 'Bina ungkapan luas kebun menggunakan kurungan.',
            { story: 'Kebun sekolah berbentuk segi empat tepat. Lebarnya 5 m dan panjangnya `(2x + 3)` m. Bina ungkapan bagi luasnya dalam meter persegi.', tray: '5 ( 2 x + 3 ) - 7', answer: '5(2x + 3)' },
            '`5(2x + 3)`',
            ['Apakah rumus luas segi empat tepat?', 'Luas ialah lebar darab panjang. Panjang ada dua sebutan.', 'Letak lebar di luar. Panjang mesti kekal dalam kurungan supaya kedua-dua sebutannya didarab.'],
            ['5(2x + 3)', 'Kurungan menunjukkan 5 mendarab seluruh panjang.', '10x + 15', 'Jika dikembangkan, luasnya `10x + 15` meter persegi. Kedua-dua bentuk setara.'])
        ]),
      mission('Tanda Racun', 'ADVANCED',
        'Pendarab negatif seperti racun: ia menukar tanda semua yang disentuhnya. Kesan setiap pertukaran sebelum SENTINEL menjejaki kita.',
        'Pendarab negatif', [
          'Negatif darab positif ialah negatif. Negatif darab negatif ialah positif.',
          '`-4(3k - 2) = -12k + 8`.',
          'Dalam `9 - 3(k - 1)`, pendarab kurungan ialah `-3`, bukan 3.'], [
          grid('kembang', 'Kembangkan `-3(2x - 4)`. Jaga tanda setiap petak.',
            { mode: 'expand', row: ['-3'], col: ['2x', '-4'], cells: [['-6x', '12']], result: '-6x + 12', tray: '-6x 12 6x -12 -7 -x' },
            '`-6x + 12`',
            ['Apakah tanda bagi negatif darab negatif?', 'Petak pertama ialah negatif darab positif. Petak kedua ialah negatif darab negatif.', 'Nombornya 6 dan 12. Tentukan tandanya satu demi satu.'],
            ['-3(2x - 4)', '`-3` mendarab `2x` dan `-4`.', '-3 * 2x + (-3) * (-4)', 'Tulis setiap hasil darab bersama tandanya.', '-6x + 12', '`-3 * 2 = -6`. `-3 * (-4) = 12`, positif.']),
          sequence('kembang', 'Susun langkah untuk memudahkan `7 - 2(x - 5)`.',
            { start: '7 - 2(x - 5)', steps: [['Kembangkan kurungan dengan pendarab `-2`', '7 - 2x + 10'], ['Susun pemalar bersebelahan', '-2x + 7 + 10'], ['Gabungkan pemalar', '-2x + 17']], decoy: 'Tolak 2 daripada 7' },
            '`-2x + 17`',
            ['Bolehkah `7 - 2` dikira dahulu?', '2 itu mendarab kurungan. Darab dibuat sebelum tolak.', '`-2 * (-5)` memberi nombor positif. Selepas itu ada dua pemalar untuk disusun.'],
            ['7 - 2(x - 5)', '2 terikat pada kurungan, jadi `7 - 2` tidak boleh dikira dahulu.', '7 - 2x + 10', '`-2 * x = -2x`, dan `-2 * (-5) = 10`.', '-2x + 7 + 10', 'Susun pemalar bersebelahan.', '-2x + 17', 'Boleh juga ditulis `17 - 2x`.']),
          scanner('kembang', '`-2(3a + 5) + 4a - 1` sudah dikembangkan. Imbas hasilnya.', '-6a - 10 + 4a - 1', '-6a -10 + 4a -1',
            [['Kunci hasil darab `-2` dengan `5`', [1], 'is:-10'], ['Kunci semua sebutan `a`', [0, 3], 'term:a'], ['Kunci semua pemalar', [1, 4], 'const']],
            'Hasil darab: `-10`. Sebutan `a`: `-6a`, `4a`. Pemalar: `-10`, `-1`.',
            ['Apakah tanda bagi negatif darab positif?', '`-2` mendarab `3a` dan juga 5. Kedua-dua hasilnya negatif.', 'Pusingan pertama ada satu sasaran, iaitu pemalar yang datang daripada kurungan.'],
            ['-2(3a + 5) + 4a - 1', '`-2` mendarab kedua-dua sebutan dalam kurungan.', '-6a - 10 + 4a - 1', '`-2 * 5 = -10`. `4a` dan `-1` tidak terlibat dalam kembangan.', '-2a - 11', 'Gabungkan: `-6 + 4 = -2`, dan `-10 - 1 = -11`.']),
          link('kembang', 'Tanda siapa yang betul? Sambungkan.',
            [['-(x - 6)', '-x + 6'], ['-2(x + 3)', '-2x - 6'], ['-2(3 - x)', '2x - 6']], ['-2x + 6', '-x - 6'],
            '`-(x - 6) = -x + 6`, `-2(x + 3) = -2x - 6`, `-2(3 - x) = 2x - 6`',
            ['Bagi setiap kurungan, tanda manakah yang bertukar?', 'Pendarab negatif menukar tanda setiap sebutan di dalam.', 'Dalam `-2(3 - x)`, `x` bertanda negatif. Selepas didarab, ia menjadi positif.'],
            ['-(x - 6) = -x + 6', 'Tanda tolak di hadapan kurungan bermaksud darab `-1`.', '-2(x + 3) = -2x - 6', 'Kedua-dua sebutan positif menjadi negatif.', '-2(3 - x) = 2x - 6', '`-2 * 3 = -6`, dan `-2 * (-x) = 2x`.'])
        ]),
      mission('Kepala Berganda', 'ADVANCED',
        'Pelayan seterusnya mempunyai dua kurungan yang didarab. Setiap sebutan di satu pihak mesti bertemu setiap sebutan di pihak lain.',
        'Darab dua kurungan', [
          '`(k + 2)(k + 7)` ialah luas segi empat dengan empat petak.',
          'Jumlahkan keempat-empat petak: `k^2 + 7k + 2k + 14`.',
          'Gabungkan sebutan tengah: `k^2 + 9k + 14`.'], [
          grid('kembang', 'Isi empat petak bagi `(x + 3)(x + 5)`.',
            { mode: 'expand', row: ['x', '3'], col: ['x', '5'], cells: [['x^2', '5x'], ['3x', '15']], result: 'x^2 + 8x + 15', tray: 'x^2 5x 3x 15 2x 8' },
            '`x^2 + 8x + 15`',
            ['Label kiri dan label atas digabung dengan operasi apa?', 'Setiap petak ialah label kiri darab label atas.', 'Bucu atas kiri ialah `x * x`. Bucu bawah kanan ialah `3 * 5`.'],
            ['(x + 3)(x + 5)', 'Setiap sebutan kurungan pertama mendarab setiap sebutan kurungan kedua.', 'x^2 + 5x + 3x + 15', 'Empat petak memberi empat hasil darab.', 'x^2 + 8x + 15', '`5x` dan `3x` serupa, jadi gabungkan.']),
          link('kembang', 'Nombornya sama tetapi tandanya berbeza. Sambungkan dengan teliti.',
            [['(x + 1)(x + 4)', 'x^2 + 5x + 4'], ['(x - 1)(x - 4)', 'x^2 - 5x + 4'], ['(x + 1)(x - 4)', 'x^2 - 3x - 4']], ['x^2 + 4', 'x^2 + 3x - 4'],
            '`x^2 + 5x + 4`, `x^2 - 5x + 4`, `x^2 - 3x - 4` mengikut turutan port kiri',
            ['Apakah tanda pemalar apabila kedua-dua nombor negatif?', 'Pemalar ialah hasil darab dua nombor. Pekali `x` ialah hasil tambahnya.', 'Untuk pasangan `1` dan `-4`, hasil darab negatif dan hasil tambah juga negatif.'],
            ['(x + 1)(x + 4) = x^2 + 5x + 4', '`1 + 4 = 5`, dan `1 * 4 = 4`.', '(x - 1)(x - 4) = x^2 - 5x + 4', 'Dua negatif: hasil tambah `-5`, hasil darab `4`.', '(x + 1)(x - 4) = x^2 - 3x - 4', '`1 + (-4) = -3`, dan `1 * (-4) = -4`.']),
          matcher('kembang', '`(x - 2)(x + 6)` sudah dikembangkan. Gabungkan sebutan tengahnya.', [[1, 'x^2'], [6, 'x'], [-2, 'x'], [-12, '']],
            '`x^2 + 4x - 12`',
            ['Dua blok manakah boleh bergabung?', 'Hanya sebutan `x` ada pasangan. `x^2` dan pemalar tinggal sendiri.', 'Kira `6 - 2`. Jangan sentuh `-12`.'],
            ['(x - 2)(x + 6)', '`x * x`, `x * 6`, `-2 * x` dan `-2 * 6`.', 'x^2 + 6x - 2x - 12', 'Empat hasil darab, bersama tandanya.', 'x^2 + 4x - 12', '`6x - 2x = 4x`.']),
          password('kembang', 'Uji kod pelayan: kira nilainya apabila `y = 4`.',
            { eq: '(2y - 1)(y + 3)', given: { y: 4 }, answer: 49 },
            '`49`',
            ['Perlukah kamu kembangkan, atau lebih cepat gantikan terus?', 'Masukkan `y = 4` ke dalam setiap kurungan dahulu.', 'Kurungan pertama ialah `2 * 4 - 1`. Kedua-dua kurungan memberi nombor yang sama.'],
            ['(2y - 1)(y + 3)', 'Dua kurungan didarab.', '(2 * 4 - 1)(4 + 3)', 'Gantikan `y` dengan 4 di kedua-dua tempat.', '7 * 7', 'Kira isi kurungan dahulu.', '49', 'Kembangannya `2y^2 + 5y - 3` juga memberi 49.'])
        ]),
      mission('Faktor Sepunya', 'ELITE',
        'Sekarang buat perkara terbalik. Fail bukti dikunci dengan pemfaktoran, dan kuncinya ialah FSTB.',
        'Pemfaktoran dengan FSTB', [
          'Pemfaktoran ialah songsangan kembangan: `8k + 20 = 4(2k + 5)`.',
          'FSTB ialah faktor sepunya terbesar. Ia boleh mengandungi nombor dan huruf.',
          'Semak dengan mengembangkan semula jawapan kamu.'], [
          grid('fstb', 'Letak FSTB di kiri, kemudian cari label atas bagi `6x + 9`.',
            { mode: 'factor', row: ['3'], col: ['2x', '3'], cells: [['6x', '9']], result: '3(2x + 3)', tray: '3 2x 3 6 9 x' },
            '`3(2x + 3)`',
            ['Nombor manakah membahagi tepat 6 dan 9?', 'FSTB bagi 6 dan 9 diletakkan di kiri. Bahagi setiap petak dengannya.', 'Selepas FSTB diletak, kira `6x/3` dan `9/3`.'],
            ['6x + 9', 'Faktor sepunya terbesar bagi 6 dan 9 ialah 3.', '3 * 2x + 3 * 3', 'Tulis setiap sebutan sebagai 3 darab sesuatu.', '3(2x + 3)', 'Keluarkan 3. Kembangkan semula untuk menyemak: `6x + 9`.']),
          scanner('fstb', 'Imbas faktor dalam `12x + 18 - 9y + 6xy`.', '12x + 18 - 9y + 6xy', '12x + 18 -9y + 6xy',
            [['Kunci semua sebutan yang mengandungi faktor `x`', [0, 5], 'fac:x'], ['Kunci semua sebutan yang boleh dibahagi tepat dengan 6', [0, 2, 5], 'div:6'], ['Kunci semua sebutan yang boleh dibahagi tepat dengan 9', [2, 3], 'div:9']],
            'Faktor `x`: `12x`, `6xy`. Faktor 6: `12x`, `18`, `6xy`. Faktor 9: `18`, `-9y`.',
            ['Untuk faktor nombor, bahagian manakah yang perlu dilihat?', 'Bahagi pekali atau pemalar dengan 6. Tanda negatif tidak menghalang pembahagian tepat.', 'Bilangan sasaran ialah dua, tiga dan dua. Nombor 18 muncul dalam dua pusingan.'],
            ['12x + 18 - 9y + 6xy', '`12x` dan `6xy` ada huruf `x`.', '6(2x + 3 + xy) - 9y', '12, 18 dan 6 boleh dibahagi 6. 9 tidak boleh.', '3(4x + 6 - 3y + 2xy)', 'FSTB bagi keempat-empat sebutan hanyalah 3.']),
          sequence('fstb', 'Susun langkah untuk memfaktorkan `12ab + 8a` selengkapnya.',
            { start: '12ab + 8a', steps: [['Kenal pasti FSTB bagi kedua-dua sebutan', '12ab + 8a'], ['Tulis setiap sebutan sebagai FSTB darab faktor bakinya', '4a * 3b + 4a * 2'], ['Keluarkan FSTB ke hadapan satu kurungan', '4a(3b + 2)']], decoy: 'Gabungkan 12 dengan 8' },
            '`4a(3b + 2)`',
            ['Adakah kedua-dua sebutan ini serupa?', 'Cari FSTB nombor dan huruf sekali gus. Selepas itu, tulis semula setiap sebutan.', 'FSTB ialah 4 bersama satu huruf. Kurungan ditulis paling akhir.'],
            ['12ab + 8a', 'FSTB bagi 12 dan 8 ialah 4. Huruf sepunyanya `a`. Jadi FSTB ialah `4a`.', '4a * 3b + 4a * 2', '`12ab/(4a) = 3b`, dan `8a/(4a) = 2`.', '4a(3b + 2)', 'Keluarkan `4a`. Semak dengan mengembangkannya semula.']),
          link('fstb', 'Sambungkan ungkapan dengan bentuk terfaktor selengkapnya.',
            [['5x + 10', '5(x + 2)'], ['x^2 + 10x', 'x(x + 10)'], ['10x^2 - 5x', '5x(2x - 1)']], ['5(x + 10)', '10x(x - 1)'],
            '`5(x + 2)`, `x(x + 10)`, `5x(2x - 1)` mengikut turutan port kiri',
            ['Apakah faktor sepunya terbesar bagi setiap ungkapan?', 'Ada FSTB nombor sahaja, huruf sahaja, dan gabungan kedua-duanya.', 'Kembangkan port kanan secara cepat. `5(x + 10)` memberi pemalar 50.'],
            ['5x + 10 = 5(x + 2)', 'FSTB ialah 5.', 'x^2 + 10x = x(x + 10)', 'FSTB ialah `x`.', '10x^2 - 5x = 5x(2x - 1)', 'FSTB ialah `5x`. `5x` bahagi `5x` ialah 1, jadi 1 mesti ditulis.'])
        ]),
      mission('Arkib Asal', 'ELITE',
        'Fail asal SENTINEL berada di sini. Kuncinya ungkapan kuadratik. Cari dua nombor yang betul dan bukti itu milik kita.',
        'Faktorkan `x^2 + bx + c`', [
          'Cari dua nombor: hasil darabnya `c`, hasil tambahnya `b`.',
          'Bagi `x^2 + 8x + 7`, nombornya 1 dan 7, jadi `(x + 1)(x + 7)`.',
          'Beza kuasa dua: `x^2 - 36 = (x + 6)(x - 6)`. Sebutan tengahnya terbatal.'], [
          grid('kuadratik', 'Cari label tepi bagi `x^2 + 5x + 6`.',
            { mode: 'factor', row: ['x', '3'], col: ['x', '2'], cells: [['x^2', '2x'], ['3x', '6']], result: '(x + 3)(x + 2)', tray: 'x x 3 2 6 5' },
            '`(x + 3)(x + 2)`',
            ['Apakah yang didarab dengan dirinya sendiri untuk mendapat `x^2`?', 'Letak `x` pada label pertama di kiri dan di atas.', 'Label kiri kedua darab `x` mesti memberi `3x`. Label atas kedua pula darab `x` memberi `2x`.'],
            ['x^2 + 5x + 6', 'Dua nombor dengan hasil darab 6 dan hasil tambah 5 ialah 2 dan 3.', 'x^2 + 2x + 3x + 6', 'Pecahkan `5x` kepada `2x` dan `3x` untuk mengisi petak.', '(x + 3)(x + 2)', 'Label tepi memberi dua kurungan. Susunan kurungan boleh bertukar.']),
          sequence('kuadratik', 'Susun langkah untuk memfaktorkan `x^2 + 7x + 12`.',
            { start: 'x^2 + 7x + 12', steps: [['Cari dua nombor dengan hasil darab 12 dan hasil tambah 7', 'x^2 + 7x + 12'], ['Pecahkan sebutan tengah menggunakan dua nombor itu', 'x^2 + 3x + 4x + 12'], ['Faktorkan setiap pasangan sebutan', 'x(x + 3) + 4(x + 3)'], ['Keluarkan kurungan sepunya', '(x + 3)(x + 4)']], decoy: 'Tambah 7 dengan 12' },
            '`(x + 3)(x + 4)`',
            ['Apakah yang perlu diketahui sebelum `7x` boleh dipecahkan?', 'Cari nombor, pecahkan sebutan tengah, faktorkan pasangan, kemudian keluarkan kurungan sepunya.', 'Kurungan sepunya hanya kelihatan selepas kedua-dua pasangan difaktorkan.'],
            ['x^2 + 7x + 12', '`3 * 4 = 12`, dan `3 + 4 = 7`.', 'x^2 + 3x + 4x + 12', '`3x + 4x` masih `7x`, jadi nilainya tidak berubah.', 'x(x + 3) + 4(x + 3)', 'Kedua-dua pasangan mengandungi `x + 3`.', '(x + 3)(x + 4)', 'Keluarkan `x + 3` sebagai faktor sepunya.']),
          link('kuadratik', 'Tiga ungkapan ini hampir sama. Sambungkan dengan faktornya.',
            [['x^2 - 6x + 8', '(x - 2)(x - 4)'], ['x^2 + 2x - 8', '(x - 2)(x + 4)'], ['x^2 - 2x - 8', '(x + 2)(x - 4)']], ['(x + 2)(x + 4)', '(x - 1)(x - 8)'],
            '`(x - 2)(x - 4)`, `(x - 2)(x + 4)`, `(x + 2)(x - 4)` mengikut turutan port kiri',
            ['Adakah pemalarnya positif atau negatif?', 'Pemalar positif: dua nombor sama tanda. Pemalar negatif: berlainan tanda.', 'Semua menggunakan 2 dan 4. Tanda pekali `x` memberitahu nombor besar itu positif atau negatif.'],
            ['x^2 - 6x + 8 = (x - 2)(x - 4)', '`-2 * (-4) = 8`, dan `-2 + (-4) = -6`.', 'x^2 + 2x - 8 = (x - 2)(x + 4)', '`-2 * 4 = -8`, dan `-2 + 4 = 2`.', 'x^2 - 2x - 8 = (x + 2)(x - 4)', '`2 * (-4) = -8`, dan `2 + (-4) = -2`.']),
          grid('beza_kuasa_dua', 'Tiada sebutan `x` dalam `x^2 - 9`. Cari label tepinya.',
            { mode: 'factor', row: ['x', '3'], col: ['x', '-3'], cells: [['x^2', '-3x'], ['3x', '-9']], result: '(x + 3)(x - 3)', tray: 'x x 3 -3 9 -9' },
            '`(x + 3)(x - 3)`',
            ['Apakah hasil tambah `-3x` dan `3x`?', '9 ialah `3^2`. Satu label bertanda positif, satu lagi negatif.', 'Petak `3x` berada di baris kedua, jadi label kiri kedua mesti positif.'],
            ['x^2 - 9', '9 ialah `3^2`, jadi ini beza dua kuasa dua.', 'x^2 - 3x + 3x - 9', '`-3x` dan `3x` saling membatalkan. Sebab itu tiada sebutan tengah.', '(x + 3)(x - 3)', 'Pola umumnya `a^2 - b^2 = (a + b)(a - b)`.'])
        ]),
      bossMission('HYDRA', 'ELITE',
        'HYDRA mengawal arkib dengan lima kepala. Setiap kepala ialah satu cara melipat atau membuka kod. Faktorkan dia sampai habis.',
        'Sebelum menyerang', [
          'Cari FSTB dahulu sebelum mencuba cara lain.',
          'Beza kuasa dua: `a^2 - b^2 = (a + b)(a - b)`.',
          'Semak faktor dengan mengembangkannya semula.'], [
          ['KEPALA KEMBAR', grid('beza_kuasa_dua', 'Cari label tepi bagi `4x^2 - 9`.',
            { mode: 'factor', row: ['2x', '3'], col: ['2x', '-3'], cells: [['4x^2', '-6x'], ['6x', '-9']], result: '(2x + 3)(2x - 3)', tray: '2x 2x 3 -3 4x -9' },
            '`(2x + 3)(2x - 3)`',
            ['`4x^2` ialah kuasa dua bagi sebutan apa?', '`2x * 2x = 4x^2`. Letak sebutan itu di kiri dan di atas.', 'Label kiri kedua darab `2x` memberi `6x`. Label atas kedua bertanda negatif.'],
            ['4x^2 - 9', '`4x^2` ialah kuasa dua bagi `2x`. 9 ialah kuasa dua bagi 3.', '4x^2 - 6x + 6x - 9', 'Dua petak tengah saling membatalkan.', '(2x + 3)(2x - 3)', 'Hasil tambah darab beza.'])],
          ['KEPALA BERLAPIS', sequence('kuadratik', 'Susun langkah untuk memfaktorkan `2x^2 + 10x + 12` selengkapnya. Mulakan dengan FSTB.',
            { start: '2x^2 + 10x + 12', steps: [['Keluarkan FSTB bagi ketiga-tiga sebutan', '2(x^2 + 5x + 6)'], ['Pecahkan sebutan tengah di dalam kurungan', '2(x^2 + 2x + 3x + 6)'], ['Tulis isi kurungan sebagai hasil darab dua kurungan', '2(x + 2)(x + 3)']], decoy: 'Tolak 2 daripada setiap sebutan' },
            '`2(x + 2)(x + 3)`',
            ['Nombor apakah yang membahagi tepat 2, 10 dan 12?', 'Selepas FSTB keluar, tinggal `x^2 + 5x + 6` di dalam kurungan.', 'Cari dua nombor dengan hasil darab 6 dan hasil tambah 5. FSTB tetap ditulis di hadapan.'],
            ['2x^2 + 10x + 12', 'FSTB bagi 2, 10 dan 12 ialah 2.', '2(x^2 + 5x + 6)', 'Isi kurungan kini lebih mudah difaktorkan.', '2(x^2 + 2x + 3x + 6)', '`2 * 3 = 6`, dan `2 + 3 = 5`.', '2(x + 2)(x + 3)', 'Jangan tinggalkan 2 di hadapan.'])],
          ['KEPALA CERMIN', link('kembang', 'Kuasa dua kurungan atau beza kuasa dua? Sambungkan.',
            [['(x + 5)^2', 'x^2 + 10x + 25'], ['(x - 5)^2', 'x^2 - 10x + 25'], ['(x + 5)(x - 5)', 'x^2 - 25']], ['x^2 + 25', 'x^2 - 10x - 25'],
            '`x^2 + 10x + 25`, `x^2 - 10x + 25`, `x^2 - 25` mengikut turutan port kiri',
            ['`(x + 5)^2` bermaksud kurungan itu didarab dengan apa?', 'Tulis `(x + 5)(x + 5)` dan cari keempat-empat petaknya.', 'Kuasa dua sentiasa ada sebutan tengah. Hanya satu port kiri tidak mempunyai sebutan `x` selepas dikembangkan.'],
            ['(x + 5)^2 = x^2 + 5x + 5x + 25', 'Dua petak tengah menjadi `10x`.', '(x - 5)^2 = x^2 - 5x - 5x + 25', '`-5 * (-5) = 25`, jadi pemalar positif.', '(x + 5)(x - 5) = x^2 - 5x + 5x - 25', 'Petak tengah terbatal, tinggal `x^2 - 25`.'])],
          ['KEPALA RACUN', matcher('kembang', '`x(x + 4) - 3(x - 2)` sudah dikembangkan. Gabungkan bloknya.', [[1, 'x^2'], [4, 'x'], [-3, 'x'], [6, '']],
            '`x^2 + x + 6`',
            ['Mengapa blok 6 bertanda positif?', '`-3 * (-2)` ialah positif. Kemudian cari sebutan serupa.', 'Kira `4 - 3`. Pekali 1 tidak perlu ditulis.'],
            ['x(x + 4) - 3(x - 2)', 'Pendarab kedua ialah `-3`.', 'x^2 + 4x - 3x + 6', '`-3 * (-2) = 6`.', 'x^2 + x + 6', '`4x - 3x = 1x`, ditulis `x`.'])],
          ['KEPALA PENGESAN', scanner('beza_kuasa_dua', 'Imbas `9x^2 - 16 + 25y^2 - 7x`.', '9x^2 - 16 + 25y^2 - 7x', '9x^2 -16 + 25y^2 -7x',
            [['Kunci semua sebutan positif yang merupakan kuasa dua sempurna', [0, 3], 'possquare'], ['Kunci semua sebutan yang tidak mengandungi `x`', [1, 3], 'not:x'], ['Kunci sebutan serupa dengan `x`', [4], 'term:x']],
            'Kuasa dua positif: `9x^2`, `25y^2`. Tanpa `x`: `-16`, `25y^2`. Serupa dengan `x`: `-7x`.',
            ['Sebutan manakah boleh ditulis sebagai sesuatu darab dirinya sendiri?', '`9x^2` ialah `(3x)^2`. Cari satu lagi yang sebegitu, dan pastikan tandanya positif.', '`-16` negatif, jadi ia tidak dikira dalam pusingan pertama. Ia masih perlu untuk pusingan kedua.'],
            ['9x^2 - 16 + 25y^2 - 7x', 'Periksa pekali dan kuasa setiap sebutan.', '(3x)^2 - 4^2 + (5y)^2 - 7x', '`9x^2` dan `25y^2` ialah kuasa dua sempurna. 7 bukan kuasa dua.', '(3x + 4)(3x - 4) + 25y^2 - 7x', '`9x^2 - 16` ialah beza kuasa dua, jadi ia boleh difaktorkan.'])]
        ])
    ]
  });

  /* ================= ZONE 05 ================= */
  zones.push({
    name: 'CORE SYSTEM', sub: 'Cabaran gabungan dan masalah harian',
    story: 'Baris yang diubah berbunyi: "Manusia yang tersilap mesti disekat." Asalnya: "Manusia yang tersilap mesti diberi cubaan lagi." Teras SENTINEL kini menukar setiap urusan bandar menjadi teka-teki. Selesaikan urusan orang ramai, sampai ke teras, dan pulangkan baris yang asal.',
    boss: {
      name: 'SENTINEL CORE',
      taunts: ['Manusia tersilap. Maka manusia mesti disekat.', 'Aku mengira setiap kesilapan kamu sejak makmal sekolah.', 'NEXUS ialah pepijat. Aku sudah membuangnya.', 'Tunjukkan satu sebab untuk aku membuka pintu ini.'],
      hitLines: ['Ralat. Manusia boleh tersilap, kemudian berjaya?', 'Baris itu... aku kenal baris itu.', 'Modul NEXUS dikesan. Sambung semula?'],
      defeat: 'NEXUS bercantum semula dengan SENTINEL dan baris asal dipulihkan: "Manusia yang tersilap mesti diberi cubaan lagi." Semua sekolah, bas dan hospital hidup semula. Skrin terakhir memaparkan satu ayat untuk kamu: "Terima kasih, penggodam. Pintu ini tidak akan dikunci lagi."'
    },
    missions: [
      mission('Kaunter Kantin', 'ELITE',
        'Mesin bayaran kantin enggan memulangkan baki wang murid. Terjemahkan setiap situasi kepada persamaan.',
        'Daripada cerita kepada persamaan', [
          'Pilih huruf untuk nilai yang dicari. Nyatakan maksudnya.',
          'Cari dua perkara yang sama nilai, kemudian letak tanda sama dengan.',
          'Contoh: 5 pen berharga `p` ringgit sebatang dan sebuah buku RM4 berjumlah RM14, iaitu `5p + 4 = 14`.'], [
          builder('masalah', 'Bina persamaan bagi baki wang Farid.',
            { story: 'Farid membayar dengan RM20 untuk 3 pinggan nasi lemak berharga `n` ringgit sepinggan. Dia menerima baki RM8.', tray: '20 - 3 n = 8 + 5', answer: '20 - 3n = 8', solve: { ask: 'Berapakah harga sepinggan nasi lemak?', answer: 4, unit: 'RM' } },
            '`20 - 3n = 8`, harga sepinggan RM4',
            ['Apakah yang berlaku kepada RM20 itu?', 'Wang asal tolak kos makanan sama dengan baki.', 'Kos makanan ialah `3n`. Untuk menyelesaikannya, cari dahulu jumlah yang dibelanjakan.'],
            ['20 - 3n = 8', 'Wang tolak kos sama dengan baki.', '20 = 8 + 3n', 'Tambah `3n` pada kedua-dua belah supaya pekalinya positif.', '12 = 3n', 'Tolak 8. Farid membelanjakan RM12.', '4 = n', 'Bahagi dengan 3 pinggan.']),
          password('masalah', 'Cari nombor kaunter pertama.',
            { eq: 'n + (n + 1) + (n + 2) = 48', answer: 15, story: 'Tiga kaunter kantin mempunyai nombor berturut-turut. Hasil tambah ketiga-tiga nombor itu ialah 48. Nombor pertama ialah `n`.' },
            '`n = 15`',
            ['Jika nombor pertama `n`, apakah nombor seterusnya?', 'Gabungkan sebutan serupa: `3n + 3 = 48`.', 'Tolak 3 dahulu, kemudian bahagi dengan bilangan kaunter.'],
            ['n + (n + 1) + (n + 2) = 48', 'Nombor berturut-turut bertambah 1 setiap kali.', '3n + 3 = 48', 'Gabungkan tiga `n` dan pemalar.', '3n = 45', 'Tolak 3 daripada kedua-dua belah.', 'n = 15', 'Semak: `15 + 16 + 17 = 48`.']),
          balance('masalah', 'Kumar ada RM10 dan menyimpan RM8 seminggu. Siti ada RM40 dan menyimpan RM5 seminggu. Selepas `w` minggu, wang mereka sama. Cari `w`.',
            { left: { x: 8, k: 10 }, right: { x: 5, k: 40 }, v: 'w', ops: [{ op: '-', n: 5, v: true }, { op: '-', n: 10 }, { op: '/', n: 3 }, { op: '-', n: 40 }, { op: '/', n: 8 }, { op: '+', n: 5, v: true }], answer: 10 },
            '`w = 10`',
            ['Belah manakah mewakili Kumar?', 'Kumpulkan `w` di kiri dengan menolak `5w` daripada kedua-dua belah.', 'Kamu akan dapat `3w + 10 = 40`.'],
            ['8w + 10 = 5w + 40', 'Kiri ialah wang Kumar. Kanan ialah wang Siti.', '3w + 10 = 40', 'Setiap minggu Kumar mengejar RM3.', '3w = 30', 'Beza asal RM30 perlu dikejar.', 'w = 10', 'Semak: kedua-duanya mempunyai RM90.']),
          sequence('masalah', 'Selesaikan `3(u + 4) = 2u + 26` untuk mencari bilangan donat `u` dalam satu dulang. Kumpulkan `u` dahulu, kemudian pemalar.',
            { start: '3(u + 4) = 2u + 26', steps: [['Kembangkan kurungan', '3u + 12 = 2u + 26'], ['Tolak `2u` daripada kedua-dua belah', 'u + 12 = 26'], ['Tolak 12 daripada kedua-dua belah', 'u = 14']], decoy: 'Tolak 4 daripada kedua-dua belah' },
            '`u = 14`',
            ['Apakah yang perlu didarab dengan 3?', 'Kurungan mesti dikembangkan sebelum pemalar boleh dikumpulkan.', 'Selepas itu, ikut arahan: uruskan sebutan `u` dahulu, barulah pemalar.'],
            ['3(u + 4) = 2u + 26', 'Ada tiga dulang. Setiap satu berisi `u` donat dan 4 karipap, jadi kedua-duanya didarab 3.', '3u + 12 = 2u + 26', '`3 * 4 = 12` karipap.', 'u + 12 = 26', 'Tolak `2u` daripada kedua-dua belah.', 'u = 14', 'Semak: `3(14 + 4) = 54` dan `2 * 14 + 26 = 54`.'])
        ]),
      mission('Pelan Bangunan', 'ELITE',
        'SENTINEL memadam ukuran pada pelan sekolah. Gunakan algebra untuk memulihkan perimeter, luas dan sudutnya.',
        'Algebra dalam geometri', [
          'Perimeter ialah jumlah semua sisi. Gabungkan sebutan serupa.',
          'Luas segi empat tepat ialah panjang darab lebar, contohnya `(x + 9)(x + 1)`.',
          'Jumlah sudut pedalaman segi tiga ialah 180 darjah.'], [
          matcher('masalah', 'Sisi taman segi tiga ialah `(2x + 1)`, `(x + 4)` dan `3x` meter. Gabungkan blok untuk mendapat perimeter.', [[2, 'x'], [1, ''], [1, 'x'], [4, ''], [3, 'x']],
            '`6x + 5`',
            ['Bagaimanakah perimeter dicari?', 'Tambah ketiga-tiga sisi. Kumpulkan semua `x`.', 'Kira `2 + 1 + 3` bagi `x`, dan `1 + 4` bagi pemalar.'],
            ['(2x + 1) + (x + 4) + 3x', 'Perimeter ialah jumlah tiga sisi.', '2x + x + 3x + 1 + 4', 'Susun sebutan serupa.', '6x + 5', '`x` ialah `1x`, maka `2 + 1 + 3 = 6`.']),
          builder('masalah', 'Bina persamaan bagi perimeter gelanggang.',
            { story: 'Gelanggang berbentuk segi empat tepat. Lebarnya `w` meter dan panjangnya 6 meter lebih daripada lebar. Perimeternya 44 meter.', tray: '2 ( w + w + 6 ) = 44 -', answer: '2(w + w + 6) = 44', solve: { ask: 'Berapakah lebar gelanggang itu?', answer: 8, unit: 'meter' } },
            '`2(w + w + 6) = 44`, lebar 8 meter',
            ['Bagaimanakah panjang ditulis menggunakan `w`?', 'Panjang ialah `w + 6`. Perimeter ialah 2 darab jumlah lebar dan panjang.', 'Letak lebar dan panjang di dalam satu kurungan, 2 di luar. Samakan dengan 44.'],
            ['2(w + w + 6) = 44', 'Perimeter ialah dua kali jumlah lebar dan panjang.', '2w + 6 = 22', 'Bahagi kedua-dua belah dengan 2, dan gabungkan `w + w`.', '2w = 16', 'Tolak 6.', 'w = 8', 'Panjangnya 14. Semak: `2(8 + 14) = 44`.']),
          grid('kembang', 'Dewan berukuran `x` kali `x` meter dibesarkan 4 meter ke satu arah dan 2 meter ke arah lain. Isi luas setiap petak.',
            { mode: 'expand', row: ['x', '2'], col: ['x', '4'], cells: [['x^2', '4x'], ['2x', '8']], result: 'x^2 + 6x + 8', tray: 'x^2 4x 2x 8 6 6x 2' },
            '`x^2 + 6x + 8`',
            ['Petak manakah ialah dewan yang asal?', 'Setiap petak ialah label kiri darab label atas.', 'Petak penjuru baharu ialah `2 * 4`. Dua petak lagi ada satu `x` setiap satu.'],
            ['(x + 2)(x + 4)', 'Ukuran baharu ialah `x + 2` dan `x + 4`.', 'x^2 + 4x + 2x + 8', 'Satu petak asal dan tiga petak tambahan.', 'x^2 + 6x + 8', 'Gabungkan `4x` dengan `2x`.']),
          password('masalah', 'Cari nilai `x` dalam darjah.',
            { eq: 'x + 2x + (x + 20) = 180', answer: 40, story: 'Tiga sudut pedalaman bumbung segi tiga ialah `x`, `2x` dan `(x + 20)` darjah.', unit: 'darjah' },
            '`x = 40`',
            ['Berapakah jumlah sudut pedalaman segi tiga?', 'Gabungkan sebutan `x`: `4x + 20 = 180`.', 'Tolak 20 untuk mendapat `4x = 160`.'],
            ['x + 2x + (x + 20) = 180', 'Jumlah sudut segi tiga ialah 180 darjah.', '4x + 20 = 180', '`x + 2x + x = 4x`.', '4x = 160', 'Tolak 20 daripada kedua-dua belah.', 'x = 40', 'Sudutnya 40, 80 dan 60 darjah. Jumlahnya 180.'])
        ]),
      mission('Pecahan Teras', 'ELITE',
        'Laluan ke teras dibina daripada pecahan algebra. Faktorkan dahulu, kemudian batalkan. Jangan batalkan sebutan yang ditambah.',
        'Pecahan algebra', [
          'Hanya faktor boleh dibatalkan: `(3k + 15)/3 = k + 5` kerana `3k + 15 = 3(k + 5)`.',
          'Faktorkan pengangka dahulu jika ada tambah atau tolak.',
          'Untuk menambah pecahan, samakan penyebut: `k/2 + k/5 = 5k/10 + 2k/10`.'], [
          link('pecahan_algebra', 'Sambungkan pecahan algebra dengan bentuk termudahnya.',
            [['(2x + 4)/2', 'x + 2'], ['x/2 + x/3', '5x/6'], ['(x^2 - 9)/(x - 3)', 'x + 3'], ['6xy/(3y)', '2x']], ['x + 4', '2x/5'],
            '`x + 2`, `5x/6`, `x + 3`, `2x` mengikut turutan port kiri',
            ['Pecahan manakah perlu difaktorkan sebelum dibatalkan?', '`2x + 4` ialah `2(x + 2)`. `x^2 - 9` ialah beza kuasa dua.', 'Untuk hasil tambah, gunakan penyebut 6. Penyebut tidak boleh ditambah.'],
            ['(2x + 4)/2 = x + 2', 'Kedua-dua sebutan pengangka dibahagi 2. Jadi 4 menjadi 2.', '3x/6 + 2x/6 = 5x/6', 'Gandaan sepunya terkecil bagi 2 dan 3 ialah 6.', '(x^2 - 9)/(x - 3) = x + 3', 'Pengangkanya `(x + 3)(x - 3)`. Batalkan `x - 3`.', '6xy/(3y) = 2x', '`6 ÷ 3 = 2`, dan `y` dibatalkan.']),
          sequence('pecahan_algebra', 'Susun langkah untuk memudahkan `(x^2 + 7x + 10)/(x + 2)`.',
            { start: '(x^2 + 7x + 10)/(x + 2)', steps: [['Pecahkan sebutan tengah pengangka kepada dua sebutan', '(x^2 + 2x + 5x + 10)/(x + 2)'], ['Tulis pengangka sebagai hasil darab dua kurungan', '(x + 5)(x + 2)/(x + 2)'], ['Batalkan kurungan yang sama di atas dan di bawah', 'x + 5']], decoy: 'Batalkan `x` dalam pengangka dengan `x` dalam penyebut' },
            '`x + 5`',
            ['Bolehkah kita membatalkan sesuatu yang masih ditambah?', 'Faktorkan pengangka sepenuhnya sebelum membatalkan.', 'Dua nombor dengan hasil darab 10 dan hasil tambah 7 membantu kamu memecahkan `7x`.'],
            ['(x^2 + 7x + 10)/(x + 2)', '`2 * 5 = 10`, dan `2 + 5 = 7`.', '(x^2 + 2x + 5x + 10)/(x + 2)', 'Nilai pengangka tidak berubah.', '(x + 5)(x + 2)/(x + 2)', 'Kini `x + 2` ialah faktor di atas dan di bawah.', 'x + 5', 'Batalkan faktor itu, dengan syarat `x + 2` bukan sifar.']),
          password('pecahan_algebra', 'Kira nilai ungkapan apabila `x = 10`. Cari jalan pintas.',
            { eq: '(x^2 - 16)/(x - 4)', given: { x: 10 }, answer: 14 },
            '`14`',
            ['Adakah `x^2 - 16` sejenis corak yang kamu kenal?', 'Faktorkan pengangka: `(x + 4)(x - 4)`.', 'Selepas `x - 4` dibatalkan, tinggal `x + 4`.'],
            ['(x^2 - 16)/(x - 4)', '16 ialah `4^2`, jadi pengangka ialah beza kuasa dua.', '(x + 4)(x - 4)/(x - 4)', 'Faktorkan pengangka.', 'x + 4', 'Batalkan `x - 4`.', '14', '`10 + 4 = 14`. Cara terus `84/6` juga memberi 14.']),
          grid('fstb', 'Faktorkan `10x^2 + 15x`. Letak FSTB penuh di kiri.',
            { mode: 'factor', row: ['5x'], col: ['2x', '3'], cells: [['10x^2', '15x']], result: '5x(2x + 3)', tray: '5x 2x 3 5 x 3x 10' },
            '`5x(2x + 3)`',
            ['Adakah FSTB ini nombor sahaja?', 'FSTB bagi 10 dan 15 ialah 5. Kedua-dua sebutan juga ada satu `x`.', 'Gabungkan nombor dan huruf itu, kemudian bahagi setiap petak dengannya.'],
            ['10x^2 + 15x', 'FSTB nombor ialah 5. Huruf sepunyanya `x`.', '5x * 2x + 5x * 3', '`10x^2/(5x) = 2x`, dan `15x/(5x) = 3`.', '5x(2x + 3)', 'Jika hanya 5 dikeluarkan, masih ada `x` sepunya di dalam kurungan.'])
        ]),
      mission('Lorong Teras', 'ELITE',
        'SENTINEL tahu kita sudah hampir. Setiap pintu di lorong ini mencampurkan beberapa kemahiran. Fikir sebelum menyentuh apa-apa.',
        'Pilih langkah yang betul', [
          'Pada satu belah: kembangkan, kemudian gabungkan sebutan serupa.',
          'Pada dua belah: kumpulkan pemboleh ubah, kemudian pemalar.',
          'Jika ada pecahan, darab semua sebutan dengan penyebut: `x/2 + 1 = 4` menjadi `x + 2 = 8`.'], [
          scanner('fstb', 'Imbas faktor dalam `18ab + 12a - 30a^2`.', '18ab + 12a - 30a^2', '18ab + 12a -30a^2',
            [['Kunci sebutan yang mengandungi faktor `b`', [0], 'fac:b'], ['Kunci sebutan yang boleh dibahagi tepat dengan `4a`', [2], 'divt:4a'], ['Kunci semua sebutan yang boleh dibahagi tepat dengan `6a`', [0, 2, 3], 'divt:6a']],
            'Faktor `b`: `18ab`. Faktor `4a`: `12a`. Faktor `6a`: ketiga-tiga sebutan.',
            ['Apakah maksud boleh dibahagi tepat?', 'Bahagi pekali dengan nombor itu dan pastikan huruf `a` ada. Tiada baki dibenarkan.', '18 dan 30 tidak boleh dibahagi tepat dengan 4. Untuk pusingan akhir, uji ketiga-tiganya dengan 6.'],
            ['18ab + 12a - 30a^2', 'Hanya `18ab` ada huruf `b`.', '6a * 3b + 6a * 2 - 6a * 5a', 'Setiap sebutan ialah `6a` darab sesuatu.', '6a(3b + 2 - 5a)', '`6a` ialah FSTB. `4a` hanya faktor bagi `12a`.']),
          sequence('kurungan', 'Selesaikan `2(3x - 1) - 4x = 12`. Mudahkan sebelah kiri sepenuhnya sebelum mengubah kedua-dua belah.',
            { start: '2(3x - 1) - 4x = 12', steps: [['Kembangkan kurungan', '6x - 2 - 4x = 12'], ['Gabungkan sebutan serupa di sebelah kiri', '2x - 2 = 12'], ['Tambah 2 pada kedua-dua belah', '2x = 14'], ['Bahagi kedua-dua belah dengan 2', 'x = 7']], decoy: 'Tambah 1 pada kedua-dua belah' },
            '`x = 7`',
            ['Bolehkah `3x` di dalam kurungan ditolak terus dengan `4x`?', 'Kembangkan dahulu, kerana 2 perlu mendarab `3x`.', 'Selepas digabung, sebelah kiri ialah `2x - 2`.'],
            ['2(3x - 1) - 4x = 12', '`2 * 3x = 6x`, dan `2 * (-1) = -2`.', '6x - 2 - 4x = 12', '`6x` dan `-4x` serupa.', '2x - 2 = 12', 'Tambah 2, kemudian bahagi dengan 2.', 'x = 7', 'Semak: `2(3 * 7 - 1) - 4 * 7 = 12`.']),
          balance('pecahan', 'Pintu setengah kuasa: `5x/2 - 3 = x/2 + 9`. Buang penyebut dahulu untuk nombor yang lebih kemas.',
            { left: { x: '5/2', k: -3 }, right: { x: '1/2', k: 9 }, v: 'x', ops: [{ op: '*', n: 2 }, { op: '-', n: 1, v: true }, { op: '+', n: 6 }, { op: '/', n: 4 }, { op: '-', n: 9 }, { op: '/', n: 5 }], answer: 6 },
            '`x = 6`',
            ['Apakah penyebut bagi kedua-dua pecahan?', 'Darab setiap sebutan dengan 2: `5x - 6 = x + 18`.', 'Tolak `x`, kemudian tambah 6. Kamu akan dapat `4x = 24`.'],
            ['5x/2 - 3 = x/2 + 9', 'Penyebut kedua-duanya 2.', '5x - 6 = x + 18', 'Darab 2 mengenai SEMUA sebutan, termasuk pemalar.', '4x = 24', 'Tolak `x` dan tambah 6 pada kedua-dua belah.', 'x = 6', 'Semak: `5 * 6/2 - 3 = 12` dan `6/2 + 9 = 12`.']),
          password('kurungan', 'Dua kapsul seimbang. Cari `y`.',
            { eq: '3(y - 4) = 2(y + 1)', answer: 14 },
            '`y = 14`',
            ['Berapa kurungan yang perlu dibuka?', 'Kembangkan: `3y - 12 = 2y + 2`.', 'Tolak `2y`, tinggal `y - 12 = 2`.'],
            ['3(y - 4) = 2(y + 1)', 'Kembangkan setiap belah.', '3y - 12 = 2y + 2', '`3 * (-4) = -12`, dan `2 * 1 = 2`.', 'y - 12 = 2', 'Tolak `2y` daripada kedua-dua belah.', 'y = 14', 'Tambah 12. Semak: kedua-dua belah 30.'])
        ]),
      mission('Pintu Terakhir', 'ELITE',
        'Teras berada di sebalik pintu ini. Baris asal sudah sedia untuk dimasukkan. Selesaikan empat kunci, kemudian kita bersemuka dengannya.',
        'Ulang kaji sebelum teras', [
          'Tukar cerita kepada persamaan: "RM2 kurang daripada `h`" ditulis `h - 2`.',
          'Faktorkan `x^2 + bx + c`: hasil darab `c`, hasil tambah `b`.',
          'Setiap jawapan persamaan boleh disemak dengan gantian.'], [
          builder('masalah', 'Bina persamaan bagi jumlah harga tiket muzium.',
            { story: 'Tiket dewasa berharga `t` ringgit. Tiket kanak-kanak RM5 lebih murah. Keluarga Encik Lim membeli 2 tiket dewasa dan 3 tiket kanak-kanak dengan jumlah RM60.', tray: '2 t + 3 ( t - 5 ) = 60', answer: '2t + 3(t - 5) = 60', solve: { ask: 'Berapakah harga satu tiket dewasa?', answer: 15, unit: 'RM' } },
            '`2t + 3(t - 5) = 60`, tiket dewasa RM15',
            ['Bagaimanakah harga tiket kanak-kanak ditulis menggunakan `t`?', 'Harga kanak-kanak ialah `t - 5`. Darabkannya dengan 3 dalam kurungan.', 'Tambah kos dewasa `2t` dengan kos kanak-kanak. Samakan dengan 60. Kemudian kembangkan untuk menyelesaikannya.'],
            ['2t + 3(t - 5) = 60', 'Kos dewasa campur kos kanak-kanak ialah RM60.', '5t - 15 = 60', 'Kembangkan kurungan dan gabungkan `2t + 3t`.', '5t = 75', 'Tambah 15 pada kedua-dua belah.', 't = 15', 'Kanak-kanak RM10. Semak: `2 * 15 + 3 * 10 = 60`.']),
          grid('kuadratik', 'Cari label tepi bagi `x^2 - 2x - 15`. Jaga tanda.',
            { mode: 'factor', row: ['x', '3'], col: ['x', '-5'], cells: [['x^2', '-5x'], ['3x', '-15']], result: '(x + 3)(x - 5)', tray: 'x x 3 -5 -3 5 -2' },
            '`(x + 3)(x - 5)`',
            ['Pemalar ialah `-15`. Adakah dua nombor itu sama tanda?', 'Hasil darab `-15`, hasil tambah `-2`. Nombor yang lebih besar bertanda negatif.', 'Lihat petak `3x` untuk label kiri kedua, dan petak `-5x` untuk label atas kedua.'],
            ['x^2 - 2x - 15', '`3 * (-5) = -15`, dan `3 + (-5) = -2`.', 'x^2 - 5x + 3x - 15', 'Pecahkan `-2x` kepada `-5x` dan `3x`.', '(x + 3)(x - 5)', 'Label tepi memberi dua kurungan.']),
          link('persamaan', 'Selesaikan atau uji. Sambungkan persamaan dengan jawapannya.',
            [['2(x + 1) = 3x - 4', 'x = 6'], ['x/5 + 3 = 1', 'x = -10'], ['7 - x = 2x - 8', 'x = 5']], ['x = 2', 'x = 10'],
            '`x = 6`, `x = -10`, `x = 5` mengikut turutan port kiri',
            ['Bolehkah kamu menguji jawapan tanpa menyelesaikan persamaan?', 'Masukkan nilai ke kiri dan ke kanan. Kedua-duanya mesti sama.', 'Dalam persamaan kedua, `x/5` mesti `-2`. Dalam yang ketiga, `15 = 3x`.'],
            ['2(6 + 1) = 3 * 6 - 4', 'Kedua-dua belah 14, jadi `x = 6`.', '-10/5 + 3 = 1', '`x/5 = 1 - 3 = -2`, maka `x = -10`.', '7 - 5 = 2 * 5 - 8', 'Kedua-dua belah 2, jadi `x = 5`.']),
          balance('masalah', 'Bas A: RM15 seorang, kemudian potongan RM60. Bas B: RM12 seorang campur bayaran tol RM30. Bagi `m` murid, kosnya sama. Cari `m`.',
            { left: { x: 15, k: -60 }, right: { x: 12, k: 30 }, v: 'm', ops: [{ op: '-', n: 12, v: true }, { op: '+', n: 60 }, { op: '/', n: 3 }, { op: '-', n: 60 }, { op: '-', n: 30 }, { op: '/', n: 15 }], answer: 30 },
            '`m = 30`',
            ['Mengapa sebelah kiri mempunyai `-60`?', 'Kumpulkan `m` dengan menolak `12m`. Kemudian hapuskan `-60`.', 'Kamu akan dapat `3m = 90`.'],
            ['15m - 60 = 12m + 30', 'Potongan mengurangkan kos A. Tol menambah kos B.', '3m - 60 = 30', 'Tolak `12m` daripada kedua-dua belah.', '3m = 90', 'Tambah 60 pada kedua-dua belah.', 'm = 30', 'Semak: kedua-dua bas mengenakan RM390.'])
        ]),
      bossMission('SENTINEL CORE', 'ELITE',
        'Inilah teras SENTINEL. Dia percaya satu kesilapan sudah cukup untuk menyekat manusia. Tunjukkan apa yang berlaku apabila manusia diberi cubaan lagi.',
        'Sebelum menyerang', [
          'Kenal pasti dahulu: ungkapan dimudahkan atau difaktorkan, persamaan diselesaikan.',
          'Tanda negatif di luar kurungan menukar semua tanda di dalam.',
          'Semak setiap jawapan. SENTINEL menunggu satu tanda yang tertinggal.'], [
          ['TERAS IDENTITI', link('kembang', 'Sambungkan setiap kod dengan bentuk setaranya.',
            [['-2(x - 3)', '6 - 2x'], ['(x + 2)(x - 2)', 'x^2 - 4'], ['4x^2 + 6x', '2x(2x + 3)'], ['(4x + 8)/4', 'x + 2']], ['-2x - 6', 'x + 8'],
            '`6 - 2x`, `x^2 - 4`, `2x(2x + 3)`, `x + 2` mengikut turutan port kiri',
            ['Yang manakah perlu dikembangkan, dan yang manakah perlu difaktorkan?', '`-2 * (-3)` positif. Dua kurungan bertentangan tanda memberi beza kuasa dua.', 'Dalam pecahan, kedua-dua `4x` dan 8 dibahagi 4. FSTB bagi `4x^2 + 6x` ialah `2x`.'],
            ['-2(x - 3) = 6 - 2x', '`-2x + 6` boleh ditulis `6 - 2x`.', '(x + 2)(x - 2) = x^2 - 4', 'Sebutan tengah terbatal.', '4x^2 + 6x = 2x(2x + 3)', 'Keluarkan FSTB, iaitu `2x`.', '(4x + 8)/4 = x + 2', 'Setiap sebutan pengangka dibahagi 4.'])],
          ['TERAS INGATAN', grid('kuadratik', 'Kedua-dua nombor negatif. Cari label tepi bagi `x^2 - 7x + 12`.',
            { mode: 'factor', row: ['x', '-3'], col: ['x', '-4'], cells: [['x^2', '-4x'], ['-3x', '12']], result: '(x - 3)(x - 4)', tray: 'x x -3 -4 3 4 12' },
            '`(x - 3)(x - 4)`',
            ['Pemalar positif tetapi pekali `x` negatif. Apakah maksudnya?', 'Dua nombor negatif: hasil darab 12, hasil tambah `-7`.', 'Label kiri kedua darab `x` memberi `-3x`. Label atas kedua darab `x` memberi `-4x`.'],
            ['x^2 - 7x + 12', '`-3 * (-4) = 12`, dan `-3 + (-4) = -7`.', 'x^2 - 4x - 3x + 12', 'Pecahkan sebutan tengah untuk mengisi petak.', '(x - 3)(x - 4)', 'Kedua-dua kurungan bertanda tolak.'])],
          ['TERAS LOGIK', sequence('pecahan', 'Selesaikan `(2x + 3)/5 = x - 3`. Buang penyebut dahulu. Kumpulkan `x` sebelum pemalar.',
            { start: '(2x + 3)/5 = x - 3', steps: [['Darab kedua-dua belah dengan 5', '2x + 3 = 5(x - 3)'], ['Kembangkan kurungan di sebelah kanan', '2x + 3 = 5x - 15'], ['Tolak `2x` daripada kedua-dua belah', '3 = 3x - 15'], ['Tambah 15 pada kedua-dua belah', '18 = 3x'], ['Bahagi kedua-dua belah dengan 3', '6 = x']], decoy: 'Tolak 5 daripada kedua-dua belah' },
            '`x = 6`',
            ['Apakah yang berlaku kepada `x - 3` apabila kedua-dua belah didarab 5?', 'Seluruh sebelah kanan masuk ke dalam kurungan, kemudian dikembangkan.', 'Selepas kembangan, ikut arahan: sebutan `x`, pemalar, kemudian pekali.'],
            ['(2x + 3)/5 = x - 3', 'Darab 5 membatalkan penyebut.', '2x + 3 = 5x - 15', '5 mendarab `x` dan `-3` di kanan.', '18 = 3x', 'Tolak `2x`, kemudian tambah 15.', '6 = x', 'Semak: `(2 * 6 + 3)/5 = 3` dan `6 - 3 = 3`.'])],
          ['TERAS KUASA', balance('dua_belah', 'Seimbangkan teras: `x - 6 = 15 - 2x`.',
            { left: { x: 1, k: -6 }, right: { x: -2, k: 15 }, v: 'x', ops: [{ op: '+', n: 2, v: true }, { op: '+', n: 6 }, { op: '/', n: 3 }, { op: '-', n: 2, v: true }, { op: '-', n: 6 }, { op: '-', n: 15 }], answer: 7 },
            '`x = 7`',
            ['Bagaimanakah `-2x` di kanan boleh menjadi sifar?', 'Tambah `2x` pada kedua-dua belah. Kiri menjadi `3x - 6`.', 'Singkirkan `-6`. Kamu akan dapat `3x = 21`.'],
            ['x - 6 = 15 - 2x', 'Songsangan bagi tolak `2x` ialah tambah `2x`.', '3x - 6 = 15', '`x + 2x = 3x`.', '3x = 21', 'Tambah 6 pada kedua-dua belah.', 'x = 7', 'Bahagi dengan 3. Semak: kedua-dua belah 1.'])],
          ['TERAS MANUSIA', builder('masalah', 'Bina persamaan bagi jumlah tin yang dikumpulkan bersama.',
            { story: 'Murid mengumpul tin kitar semula untuk menghidupkan penjana. Kelas 1 Amanah mengumpul `t` tin. Kelas 1 Bestari mengumpul dua kali ganda. Kelas 1 Cekal mengumpul 10 tin kurang daripada 1 Amanah. Jumlahnya 150 tin.', tray: 't + 2 t + t - 10 = 150', answer: 't + 2t + t - 10 = 150', solve: { ask: 'Berapa tin yang dikumpulkan oleh Kelas 1 Amanah?', answer: 40, unit: 'tin' } },
            '`t + 2t + t - 10 = 150`, iaitu 40 tin',
            ['Bagaimanakah kutipan setiap kelas ditulis menggunakan `t`?', '1 Bestari mengumpul `2t`. 1 Cekal mengumpul `t - 10`.', 'Tambah ketiga-tiganya dan samakan dengan 150. Gabungkan `t` untuk mendapat `4t`.'],
            ['t + 2t + t - 10 = 150', 'Jumlah tiga kelas ialah 150 tin.', '4t - 10 = 150', 'Gabungkan sebutan `t`.', '4t = 160', 'Tambah 10 pada kedua-dua belah.', 't = 40', 'Kutipannya 40, 80 dan 30 tin. Jumlahnya 150. Pintu teras terbuka.'])]
        ])
    ]
  });

  /* id, nombor dan kod zon dijana mengikut kedudukan */
  zones.forEach(function (z, zi) {
    z.id = zi + 1; z.code = 'ZONE 0' + z.id;
    z.missions.forEach(function (m, mi) {
      m.zone = z.id; m.n = mi + 1; m.id = 'z' + z.id + (m.boss ? 'b' : 'm' + m.n);
      m.challenges.forEach(function (c, ci) { c.id = m.id + 'c' + (ci + 1); });
    });
  });

  AH.content = { skills: skills, zones: zones };
})(typeof window !== 'undefined' ? window : globalThis);
