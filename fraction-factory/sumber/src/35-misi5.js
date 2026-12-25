/* ---------- MISI 5: FORMULA PENGELUARAN ----------
   Setiap operasi ialah modul mesin tersendiri. Pemain mengendalikan modul, membaca hasilnya,
   menetapkan plat acuan dengan roda gelendong, kemudian menarik tuil. */
Misi.daftar((() => {
  const D = '#17293B', SIMBOL = { '+': '+', '-': '−', 'x': '×', ':': '÷' }, NAMA_OP = { '+': 'Tambah', '-': 'Tolak', 'x': 'Darab', ':': 'Bahagi' };
  const BADAN = { '+': '#FF7A1A', '-': '#7CC4F5', 'x': '#FFC21A', ':': '#8697A5' };
  const DAIL = { 1: [2, 3, 4, 6, 8], 2: [2, 3, 4, 5, 6, 8, 10, 12], 3: [2, 3, 4, 5, 6, 8, 10, 12] };
  const kira = { '+': F.tambah, '-': F.tolak, 'x': F.darab, ':': F.bahagi };

  /* ---- produk ---- */
  const svgP = isi => `<svg viewBox="0 0 46 50" aria-hidden="true" stroke="${D}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${isi}</svg>`;
  const LUKIS = {
    tin: w => svgP(`<path d="M8 14C8 0 38 0 38 14" fill="none"/><path d="M6 14h34v30a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="#C3CFD8"/><path d="M6 22h34v16H6z" fill="${w}"/><path d="M4 11h38v6H4z" fill="#fff"/><path d="M12 17v9a3 3 0 0 0 6 0v-9z" fill="${w}"/>`),
    wangi: w => svgP(`<path d="M17 3h12v9H17z" fill="#FFC21A"/><path d="M19 12h8v5h-8z" fill="#fff"/><path d="M12 17h22l6 8v19a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V25z" fill="#fff"/><path d="M6 30h34v14a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" fill="${w}"/><path d="M13 35v6" stroke="#fff"/>`),
    jeli: w => svgP(`<path d="M9 24c0-16 28-16 28 0l3 18H6z" fill="${w}"/><path d="M15 21c1-5 4-6 7-6" fill="none" stroke="#fff"/><path d="M3 42h40l-5 5H8z" fill="#fff"/>`),
    botol: w => svgP(`<path d="M17 3h12v7H17z" fill="#FF7A1A"/><path d="M17 10h12l8 10v24a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V20z" fill="${w}"/><path d="M9 25h28v13H9z" fill="#fff"/><path d="M23 35c-6-1-6-6 0-7 6 1 6 6 0 7z" fill="${w}"/>`),
    baja: w => svgP(`<path d="M8 6h30l-3 7 5 31a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3l5-31z" fill="${w}"/><path d="M11 13h24" /><path d="M23 40V27M23 31c-7 0-8-5-8-7 6 0 8 3 8 7zM23 29c6 0 8-4 8-6-6 0-8 3-8 6z" fill="#fff"/>`),
    keping: w => svgP(`<path d="M5 14L31 5l11 27-26 10z" fill="#fff"/><path d="M5 20L31 11l11 27-26 10z" fill="${w}"/><path d="M14 25l12-4" stroke="#fff"/>`),
    jubin: w => svgP(`<path d="M4 8h38v38H4z" fill="#fff"/><path d="M4 8h19v19H4zM23 27h19v19H23z" fill="${w}"/><path d="M23 8v38M4 27h38"/>`),
    kain: w => svgP(`<path d="M10 6h27v34H10z" fill="${w}"/><path d="M17 6v34M28 6v34" stroke="#fff"/><path d="M10 6v34" /><ellipse cx="23.500" cy="41" rx="15" ry="6" fill="#fff"/><path d="M18 41c1-3 10-3 10 0" fill="none"/>`),
    gula: w => svgP(`<path d="M8 8l4 4 4-4 4 4 4-4 4 4 4-4 4 4 3-4v34l-3 5-4-4-4 4-4-4-4 4-4-4-4 4-4-4z" fill="${w}"/><circle cx="23" cy="27" r="8" fill="#fff"/><path d="M19 27a4 4 0 1 1 4 4" fill="none"/>`),
  };
  /** teks: a,b ialah HTML pecahan */
  const PRODUK = {
    '+': [
      { p: 'Cat hijau', l: 'tin', w: ['#1F7AE0', '#FFC21A', '#2FA66A'], t: (a, b) => `Cat hijau: campurkan ${a} tong biru dengan ${b} tong kuning.` },
      { p: 'Cat jingga', l: 'tin', w: ['#E0452F', '#FFC21A', '#FF7A1A'], t: (a, b) => `Cat jingga: campurkan ${a} tong merah dengan ${b} tong kuning.` },
      { p: 'Minyak wangi', l: 'wangi', w: ['#F2A7BE', '#7CC4F5', '#B79BE0'], t: (a, b) => `Minyak wangi: campurkan ${a} liter mawar dengan ${b} liter laut.` },
      { p: 'Jeli dua lapis', l: 'jeli', w: ['#E0452F', '#FFC21A', '#F0683A'], t: (a, b) => `Jeli buah: campurkan ${a} liter strawberi dengan ${b} liter mangga.` },
    ],
    '-': [
      { p: 'Minyak wangi pekat', l: 'wangi', w: ['#B79BE0', '', '#B79BE0'], t: (a, b) => `Minyak wangi pekat: tangki berisi ${a} liter. Keluarkan ${b} liter.` },
      { p: 'Sabun cecair', l: 'botol', w: ['#2FA66A', '', '#2FA66A'], t: (a, b) => `Sabun cecair: tangki berisi ${a} liter. Keluarkan ${b} liter.` },
      { p: 'Baja cecair', l: 'baja', w: ['#A9713F', '', '#A9713F'], t: (a, b) => `Baja cecair: tangki berisi ${a} liter. Keluarkan ${b} liter.` },
      { p: 'Cat merah', l: 'tin', w: ['#E0452F', '', '#E0452F'], t: (a, b) => `Cat merah: tangki berisi ${a} tong. Keluarkan ${b} tong.` },
    ],
    'x': [
      { p: 'Keping plastik', l: 'keping', w: ['', '', '#2FA66A'], t: (a, b) => `Keping plastik: potong ${a} daripada ${b} keping.` },
      { p: 'Jubin', l: 'jubin', w: ['', '', '#2FA66A'], t: (a, b) => `Jubin dapur: potong ${a} daripada ${b} papak.` },
      { p: 'Kain langsir', l: 'kain', w: ['', '', '#2FA66A'], t: (a, b) => `Kain langsir: potong ${a} daripada ${b} helai.` },
    ],
    ':': [
      { p: 'Gula-gula', l: 'gula', w: ['', '', '#E0452F'], t: (a, b) => `Gula-gula: isi ${a} kg ke dalam bungkusan ${b} kg.` },
      { p: 'Baja pokok', l: 'baja', w: ['', '', '#C98B4E'], t: (a, b) => `Baja pokok: isi ${a} kg ke dalam bungkusan ${b} kg.` },
      { p: 'Jeli', l: 'jeli', w: ['', '', '#F0683A'], t: (a, b) => `Jeli: isi ${a} liter ke dalam acuan ${b} liter.` },
    ],
    dua: [
      { p: 'Sabun premium', l: 'botol', w: ['#1F7AE0', '#7CC4F5', '#2C9AC4'], t: () => 'Sabun premium: formula dua langkah. Siapkan operasi dalam kurungan dahulu.' },
      { p: 'Minyak wangi istana', l: 'wangi', w: ['#B79BE0', '#F2A7BE', '#B26BC0'], t: () => 'Minyak wangi istana: formula dua langkah. Siapkan operasi dalam kurungan dahulu.' },
      { p: 'Baja super', l: 'baja', w: ['#A9713F', '#FFC21A', '#C98B4E'], t: () => 'Baja super: formula dua langkah. Siapkan operasi dalam kurungan dahulu.' },
    ],
  };

  /* ---- penjana pesanan (tulen) ---- */
  const ringkasDgn = ds => ds.flatMap(d => Array.from({ length: d - 1 }, (_, i) => F.f(i + 1, d)).filter(p => F.fpb(p.n, p.d) === 1));
  const silang = (A, B) => A.flatMap(a => B.map(b => [a, b]));
  const SATU = F.f(1), KOSONG = F.f(0);
  const sahTT = (op, a, b) => {
    const h = kira[op](a, b), L = F.gstk(a.d, b.d);
    return L <= 12 && DAIL[2].includes(L) && h.n > 0 && F.banding(h, SATU) <= 0;
  };
  const sahDarab = (a, b, maks) => a.d * b.d <= maks;
  /** penuh: hasil bilangan bulat sahaja; jika tidak, separuh bungkusan juga dibenarkan */
  const sahBahagi = (a, b, separuh) => {
    const h = F.bahagi(a, b), L = F.gstk(a.d, b.d), U = Math.ceil(a.n / a.d);
    return L <= 12 && U <= 2 && U * L <= 24 && F.banding(h, F.f(8)) <= 0 && F.banding(h, SATU) > 0 && (separuh ? h.d === 2 && F.banding(h, F.f(5)) < 0 : h.d === 1);
  };
  const buat = (op, a, b) => ({ op, a, b, hasil: kira[op](a, b) });
  const kunciL = l => l.map(({ op, a, b }) => { const k = [a, b].map(p => p.n + '/' + p.d); if (op === '+' || op === 'x') k.sort(); return op + k; }).join('|');
  let kolamSimpan;
  const kolam = () => {
    if (kolamSimpan) return kolamSimpan;
    const K = {}, tt = (op, ps) => ps.filter(([a, b]) => sahTT(op, a, b)).map(([a, b]) => [buat(op, a, b)]);
    const semua = ds => ds.flatMap(d => { const x = Array.from({ length: d - 1 }, (_, i) => F.f(i + 1, d)); return silang(x, x); });
    const beza = ds => silang(ringkasDgn(ds), ringkasDgn(ds)).filter(([a, b]) => a.d !== b.d);
    const kait = [...beza([2, 4]), ...beza([3, 6])];
    const lain = beza([2, 3, 4, 5, 6]).filter(([a, b]) => a.d % b.d && b.d % a.d);
    for (const op of ['+', '-']) { K['sama' + op] = tt(op, semua([3, 4, 6])); K['kait' + op] = tt(op, kait); K['lain' + op] = tt(op, lain); }
    const kali = (ds, maks) => silang(ringkasDgn(ds), ringkasDgn(ds)).filter(([a, b]) => sahDarab(a, b, maks)).map(([a, b]) => [buat('x', a, b)]);
    K.darab2 = kali([2, 3, 4], 12); K.darab3 = kali([2, 3, 4, 5], 20).filter(([l]) => l.a.d * l.b.d >= 8);
    const A = [F.f(1), F.f(2), F.f(3, 2), F.f(4, 3), ...ringkasDgn([2, 3, 4, 6, 8])], B = ringkasDgn([2, 3, 4, 6, 8]);
    for (const s of [0, 1]) K['bahagi' + s] = silang(A, B).filter(([a, b]) => sahBahagi(a, b, s)).map(([a, b]) => [buat(':', a, b)]);
    const R = ringkasDgn([2, 3, 4, 6]), k = ringkasDgn([2, 3, 4]);
    const sah = (op, a, b) => op === 'x' ? sahDarab(a, b, 20) : op === ':' ? sahBahagi(a, b, 0) || sahBahagi(a, b, 1) : sahTT(op, a, b) && a.d !== b.d;
    for (const [o1, o2] of ['x+', 'x-', '+x', '-x', '+:', '-:'].map(s => [...s])) K['dua' + o1 + o2] = silang(o1 === 'x' ? k : R, o1 === 'x' ? k : R).filter(([a, b]) => sah(o1, a, b)).flatMap(([a, b]) => {
      const l1 = buat(o1, a, b), r = l1.hasil; if (r.d > 6 || r.d === 1) return [];
      return R.filter(c => sah(o2, r, c)).map(c => [l1, buat(o2, r, c)]);
    });
    return kolamSimpan = K;
  };
  function janaPesanan(tahap, rng) {
    const K = kolam(), pm = () => Acak.pilih(rng, ['+', '-']);
    let slot;
    if (tahap === 1) { const [x, y] = Acak.kocok(rng, ['+', '-']); slot = ['sama' + x, 'kait' + y, 'kait' + pm()]; }
    else if (tahap === 2) slot = Acak.kocok(rng, ['lain+', 'lain-', 'darab2', Acak.pilih(rng, ['kait+', 'kait-', 'darab2'])]);
    else slot = [...Acak.kocok(rng, ['darab3', 'bahagi0', 'bahagi1']), 'dua' + Acak.pilih(rng, ['x+', 'x-', '+x', '-x', '+:', '-:'])];
    const guna = new Set(), produk = new Set();
    return slot.map(s => {
      const langkah = Acak.pilih(rng, K[s].filter(l => !guna.has(kunciL(l)))); guna.add(kunciL(langkah));
      const jenis = langkah.length > 1 ? 'dua' : langkah[0].op, pil = PRODUK[jenis].filter(p => !produk.has(p)), pr = Acak.pilih(rng, pil.length ? pil : PRODUK[jenis]); produk.add(pr);
      return { langkah, hasil: langkah[langkah.length - 1].hasil, jenis, produk: PRODUK[jenis].indexOf(pr) };
    });
  }

  /* ---- diagnosis kesilapan (tulen) ----
     m: { dail:null|d, keluar:F, lebar:F, tinggi:F, saiz:F }, acuan: {n,d} seperti yang ditetapkan pemain. null jika betul. */
  function diagnos({ op, a, b, hasil }, m, acuan) {
    const H = F.html, A = H(a), B = H(b), C = H(acuan, { takWajar: acuan.d !== 1 }), S = SIMBOL[op], soal = `${A} ${S} ${B}`, w = { a: 'var(--oren)', b: 'var(--kuning)', c: 'var(--merah)' };
    const sm = (n, d) => d > 0 && F.sama(acuan, F.f(n, d)), L = F.gstk(a.d, b.d);
    const muat = d => d && a.d && (d % a.d === 0) && (d % b.d === 0), dailOk = m.dail ? muat(m.dail) : a.d === b.d;
    const vis = (...x) => Vis.banding(x.map(([label, nilai, warna]) => ({ label, nilai, warna })));
    const R = (kod, tajuk, html) => ({ kod, tajuk, html });
    // 1. modul belum dikendalikan ikut formula
    if (op === '-' && !F.sama(m.keluar, b)) {
      const lebih = F.banding(m.keluar, b) > 0, u = m.dail || a.d;
      return R('keluar', lebih ? 'Terlalu banyak dikeluarkan' : 'Belum cukup dikeluarkan', `<p>Formula meminta ${B} dikeluarkan, tetapi pam sudah mengeluarkan ${H(m.keluar)}.</p>${vis([B, b, w.b], [H(m.keluar), m.keluar, w.c])}<p>${u % b.d ? `Senggatan ${H(F.f(1, u))} tidak kena tepat pada garis ${B}. Putar dail kepada senggatan yang kena pada kedua-dua paras.` : lebih ? 'Pam balik sehingga paras kena pada garis putus-putus.' : 'Teruskan mengepam sehingga paras kena pada garis putus-putus.'}</p>`);
    }
    if (op === 'x' && !(F.sama(m.lebar, b) && F.sama(m.tinggi, a))) {
      const t = !F.sama(m.lebar, b), k = t ? m.lebar : m.tinggi, s = t ? b : a;
      return R('pengapit', `Pengapit ${t ? 'atas' : 'sisi'} belum tepat`, `<p>Pengapit ${t ? 'atas' : 'sisi'} menanda ${H(k, { takWajar: true })} keping, tetapi formula meminta ${H(s)}.</p>${vis([H(s), s, w.b], [H(k, { takWajar: true }), k, w.c])}<p>Kira ruang pada pembaris itu, kemudian gerakkan pengapit.</p>`);
    }
    if (op === ':' && !F.sama(m.saiz, b)) return R('saiz', 'Saiz bungkusan tidak tepat', `<p>Rahang mengukur ${H(m.saiz, { takWajar: true })} setiap bungkusan, tetapi pelanggan mahu ${B}.</p>${vis([B, b, w.b], [H(m.saiz, { takWajar: true }), m.saiz, w.c])}<p>Tekan butang buat asal, kemudian laraskan rahang supaya sama panjang dengan ${B}.</p>`);
    if (F.sama(acuan, hasil)) return null;
    // 2. acuan salah
    if (acuan.n === 0) return R('kosong', 'Acuan masih kosong', '<p>Acuan sifar tidak menghasilkan apa-apa. Pusingkan roda ikut kuantiti yang anda baca pada modul.</p>');
    const besar = F.banding(acuan, hasil) > 0, saiz = besar ? 'terlalu besar' : 'terlalu kecil';
    const tiga = vis([A, a, w.a], [B, b, w.b], [C, acuan, w.c]);
    if (op === '+') {
      if (sm(a.n + b.n, a.d + b.d)) return R('tambah-penyebut', 'Penyebut tidak ditambah', `<p>${soal} tidak menjadi ${H(F.f(a.n + b.n, a.d + b.d))}. Penyebut memberitahu saiz senggatan, bukan bilangannya.</p>${tiga}<p>${F.banding(acuan, a) <= 0 || F.banding(acuan, b) <= 0 ? 'Lihat bar merah: acuan tidak lebih besar daripada salah satu bahan, walaupun kedua-duanya sudah dicampur. ' : ''}Samakan senggatan, kemudian tambah pengangka sahaja.</p>`);
      if (!dailOk || (a.d !== b.d && (sm(a.n + b.n, L) || sm(a.n + b.n, a.d) || sm(a.n + b.n, b.d)))) return R('senggatan', 'Senggatan tidak sama besar', `<p>Satu bahagian ${H(F.f(1, a.d))} tidak sama besar dengan ${H(F.f(1, b.d))}, jadi bilangannya tidak boleh terus dikira bersama.</p>${tiga}<p>Putar dail sehingga paras kedua-dua tangki kena tepat pada senggatan, kemudian kira semula.</p>`);
      return R('kira', `Acuan ${saiz}`, `<p>Acuan anda ${C}, tetapi campuran ${soal} ${besar ? 'kurang' : 'lebih'} daripada itu.</p>${tiga}<p>Kira senggatan berisi dalam tangki campuran, kemudian kira semua senggatan dalam tangki penuh.</p>`);
    }
    if (op === '-') {
      if (F.sama(acuan, b)) return R('baca-keluar', 'Itu bahan yang dikeluarkan', `<p>${C} ialah jumlah dalam takungan. Produk dibuat daripada baki dalam tangki.</p>${vis([A, a, w.a], [C, acuan, w.c])}<p>Baca paras tangki di sebelah kiri.</p>`);
      if (F.banding(acuan, a) >= 0) return R('tolak-besar', 'Baki tidak boleh bertambah', `<p>Tangki bermula dengan ${A} dan sebahagiannya dikeluarkan. Baki mesti kurang daripada ${A}.</p>${vis([A, a, w.a], [C, acuan, w.c])}<p>Baca semula paras tangki di sebelah kiri.</p>`);
      const n = Math.abs(a.n - b.n);
      if (!dailOk || (a.d !== b.d && (sm(n, Math.abs(a.d - b.d)) || sm(n, L) || sm(n, a.d) || sm(n, b.d)))) return R('senggatan', 'Senggatan tidak sama besar', `<p>Bahagian ${H(F.f(1, a.d))} dan ${H(F.f(1, b.d))} tidak sama besar, jadi pengangka tidak boleh terus ditolak.</p>${tiga}<p>Putar dail sehingga kedua-dua paras kena tepat pada senggatan, kemudian baca baki.</p>`);
      return R('kira', `Acuan ${saiz}`, `<p>Acuan anda ${C}, tetapi baki ${soal} ${besar ? 'kurang' : 'lebih'} daripada itu.</p>${tiga}<p>Kira senggatan yang masih berisi, kemudian semua senggatan dalam tangki.</p>`);
    }
    if (op === 'x') {
      if (sm(a.n + b.n, a.d + b.d) || F.sama(acuan, F.tambah(a, b))) return R('darab-tambah', 'Itu cara menambah', `<p>${soal} bermaksud ${A} daripada ${B}, bukan ${A} dicampur ${B}.</p>${vis([B, b, w.b], [C, acuan, w.c])}<p>Kira petak hijau sahaja, kemudian semua petak pada keping penuh.</p>`);
      if (F.banding(acuan, a) >= 0 || F.banding(acuan, b) >= 0) return R('darab-besar', 'Darab tidak semestinya membesarkan', `<p>${soal} mengambil sebahagian daripada ${B} sahaja. Hasilnya mesti lebih kecil daripada ${A} dan juga ${B}.</p>${tiga}<p>Kira petak hijau, kemudian semua petak pada keping penuh.</p>`);
      if (acuan.n === a.n * b.n) return R('petak', 'Kira semua petak', `<p>${acuan.n} petak bertindih itu betul, tetapi keping penuh tidak dipotong kepada ${acuan.d} petak.</p>${Vis.bar(acuan, { warna: w.c })}<p>Penyebut ialah semua petak pada keping, termasuk petak putih.</p>`);
      return R('kira', `Acuan ${saiz}`, `<p>Acuan anda ${C}, tetapi kawasan bertindih ${besar ? 'kurang' : 'lebih'} daripada itu.</p>${tiga}<p>Pengangka ialah bilangan petak hijau. Penyebut ialah semua petak pada keping.</p>`);
    }
    const penuh = Math.floor(hasil.n / hasil.d), lebih = F.tolak(a, F.darab(F.f(penuh), b));
    if (F.sama(acuan, F.bahagi(b, a))) return R('terbalik', 'Bahagi terbalik', `<p>${C} ialah hasil ${B} ÷ ${A}. Pesanan ini ${soal}: berapa bungkusan ${B} boleh diisi daripada ${A}?</p>${vis([A, a, w.a], [B, b, w.b])}<p>Bahan lebih banyak daripada satu bungkusan, jadi hasilnya lebih daripada 1. Kira bungkusan di rak.</p>`);
    if (F.sama(acuan, F.darab(a, b))) return R('bahagi-darab', 'Itu hasil darab', `<p>${C} ialah hasil ${A} × ${B}. Bahagi bermaksud mengira berapa kali ${B} muat dalam ${A}.</p>${vis([A, a, w.a], [B, b, w.b])}<p>Kira bungkusan di rak.</p>`);
    if (lebih.n && F.sama(acuan, F.tambah(F.f(penuh), lebih))) return R('lebihan', 'Lebihan bukan bilangan bungkusan', `<p>Baki bahan memang ${H(lebih)} unit, tetapi satu bungkusan penuh ialah ${B} unit.</p>${vis([B, b, w.b], [H(lebih), lebih, w.c])}<p>Tanya: baki itu berapa bahagian daripada satu bungkusan?</p>`);
    if (lebih.n && acuan.n === penuh * acuan.d) return R('tertinggal', 'Bungkusan terakhir belum dikira', `<p>${penuh} bungkusan penuh itu betul, tetapi ada satu bungkusan yang tidak penuh di rak.</p>${vis([B, b, w.b], [H(lebih), lebih, w.a])}<p>Tetapkan roda pecahan ikut bahagian bungkusan itu yang berisi.</p>`);
    if (F.banding(acuan, SATU) < 0) return R('bahagi-kecil', 'Bahagi tidak semestinya mengecilkan', `<p>${B} lebih kecil daripada ${A}, jadi sekurang-kurangnya satu bungkusan boleh diisi.</p>${vis([A, a, w.a], [B, b, w.b])}<p>Kira bungkusan di rak.</p>`);
    return R('kira', besar ? 'Bungkusan terlebih kira' : 'Bungkusan terkurang kira', `<p>Acuan menetapkan ${H(acuan)} bungkusan. Itu tidak sama dengan bungkusan di rak.</p>${vis([A, a, w.a], [B, b, w.b])}<p>Kira satu demi satu: setiap bungkusan mengandungi ${B}.</p>`);
  }

  /* ---- alat antara muka ---- */
  const letak = (x, y, w, h) => `left:calc(var(--m5u)*${x});top:calc(var(--m5u)*${y});width:calc(var(--m5u)*${w});height:calc(var(--m5u)*${h})`;
  /** Pengawal gelongsor/dail: kira(e) -> nilai integer daripada titik sentuhan. */
  const kawal = (elm, { min = 0, maks, kira, ambil, set }) => {
    elm.tabIndex = 0; elm.setAttribute('role', 'slider'); elm.setAttribute('aria-valuemin', min); elm.setAttribute('aria-valuemax', maks);
    let id = null; const had = v => Math.max(min, Math.min(maks, v)), guna = v => { v = had(v); if (v !== ambil()) { set(v); Bunyi.klik(); } };
    elm.addEventListener('pointerdown', e => { if (e.button || id !== null) return; id = e.pointerId; try { elm.setPointerCapture(id); } catch (x) { /* abaikan */ } elm.classList.add('pegang'); guna(kira(e)); });
    elm.addEventListener('pointermove', e => { if (e.pointerId === id) guna(kira(e)); });
    const lepas = e => { if (e.pointerId === id) { id = null; elm.classList.remove('pegang'); } };
    elm.addEventListener('pointerup', lepas); elm.addEventListener('pointercancel', lepas);
    elm.addEventListener('keydown', e => { const g = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (g) { e.preventDefault(); guna(ambil() + g); } });
  };
  const bolt = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#DCE6ED" stroke="${D}" stroke-width="2"/>`).join('');
  const rangka = (op, isi) => `<svg class="m5-latar" viewBox="0 0 340 288" aria-hidden="true" stroke="${D}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><rect x="2" y="2" width="336" height="284" rx="12" fill="${BADAN[op]}"/>${isi}</svg>`;
  const konsol = `<rect x="8" y="215" width="324" height="66" rx="8" fill="#33485B"/>${bolt([[16, 223], [324, 223], [16, 273], [324, 273]])}`;
  const T0 = 36, TH = 136;                      // kaca tangki: y atas, tinggi satu unit
  const senggat = (d, x, w) => { let h = ''; for (let i = 1; d && i < d; i++) { const y = T0 + TH * (1 - i / d); h += `<path d="M${x} ${y}h${w}" stroke-width="2"/>`; } return h; };
  const cecair = (kelas, x, w, warna) => `<g class="${kelas} m5-cecair" style="transform:scaleY(0)"><rect x="${x}" y="${T0}" width="${w}" height="${TH}" fill="${warna}" stroke="none"/></g>`;
  const paras = (g, dari, tinggi) => { if (g) g.style.transform = `translateY(${-TH * dari}px) scaleY(${tinggi})`; };

  /* ---- MODUL TAMBAH & TOLAK berkongsi dail senggatan ---- */
  const htmlDail = `<button type="button" class="m5-kecil" data-g="-1" aria-label="Senggatan sebelumnya" style="${letak(24, 226, 44, 44)}">${ikon('balik')}</button>
    <div class="m5-dail" aria-label="Dail senggatan" style="${letak(73, 217, 62, 62)}"></div>
    <button type="button" class="m5-kecil kanan" data-g="1" aria-label="Senggatan seterusnya" style="${letak(140, 226, 44, 44)}">${ikon('balik')}</button>
    <div class="m5-baca" aria-live="polite" style="${letak(192, 224, 124, 48)}"></div>`;
  function pasangDail(k, l, pilihan, ubah) {
    const m = l.m, N = pilihan.length, dl = $('.m5-dail', k), sudut = i => -135 + 270 * i / (N - 1);
    dl.innerHTML = `<svg viewBox="0 0 62 62" aria-hidden="true" stroke="${D}" stroke-width="3" stroke-linecap="round">${pilihan.map((_, i) => `<path d="M31 3v5" stroke="#fff" transform="rotate(${sudut(i)} 31 31)"/>`).join('')}<circle cx="31" cy="31" r="21" fill="#FFC21A"/><g class="m5-jarum"><circle cx="31" cy="31" r="14" fill="#fff"/><path d="M31 29V14" stroke-width="5"/></g></svg>`;
    const papar = () => {
      const i = pilihan.indexOf(m.dail), d = m.dail || (l.a.d === l.b.d ? l.a.d : 0);
      $('.m5-jarum', dl).style.transform = `rotate(${sudut(i)}deg)`; dl.dataset.nilai = m.dail || 0; dl.setAttribute('aria-valuenow', i); dl.setAttribute('aria-valuetext', d ? `Setiap senggatan 1 per ${d}` : 'Senggatan asal, berlainan');
      $('.m5-baca', k).innerHTML = d ? `<span>Satu senggatan</span>${F.html(F.f(1, d))}` : '<span>Senggatan tangki berlainan</span>';
      ubah();
    };
    const set = i => { m.dail = pilihan[i]; papar(); };
    kawal(dl, { maks: N - 1, ambil: () => pilihan.indexOf(m.dail), set, kira: e => { const r = dl.getBoundingClientRect(); const s = Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI; return Math.round((Math.max(-135, Math.min(135, s)) + 135) / 270 * (N - 1)); } });
    $$('.m5-kecil[data-g]', k).forEach(b => b.onclick = () => { const i = Math.max(0, Math.min(N - 1, pilihan.indexOf(m.dail) + +b.dataset.g)); Bunyi.klik(); if (pilihan[i] !== m.dail) set(i); });
    papar();
  }
  const lampu = (g, ok) => { g.innerHTML = ok ? '<circle r="8" fill="#2FA66A"/><path d="M-4 0l3 3 5-6" fill="none" stroke="#fff"/>' : '<circle r="8" fill="#fff"/><path d="M-4 0h8" fill="none"/>'; };

  const MODUL = {
    '+': (k, l, o) => {
      const m = l.m, kart = (n, p, w, x) => `<button type="button" class="m5-kartrij" data-t="${n}" aria-label="Tangki ${F.sebut(p)}. Seret ke tangki campuran" style="${letak(x, 6, 72, 204)}"><svg viewBox="0 6 72 204" aria-hidden="true" stroke="${D}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <path d="M22 28V13h28v15" fill="none" stroke-width="10"/><path d="M22 28V13h28v15" fill="none" stroke="#FFC21A" stroke-width="4.500"/><rect x="4" y="${T0}" width="64" height="${TH}" fill="#fff"/>${cecair('isi', 4, 64, w)}<g class="sg"></g><rect x="4" y="${T0}" width="64" height="${TH}" fill="none"/><path d="M11 46v30" stroke="#fff" stroke-width="4" opacity=".8"/>
        <path d="M2 28h68v9H2z" fill="#C3CFD8"/><path d="M2 172h68v36H2z" fill="#fff"/><g class="lampu" transform="translate(60 24)"></g></svg><span>${F.html(p)}</span></button>`;
      k.innerHTML = rangka('+', `${konsol}<rect x="8" y="8" width="164" height="204" rx="6" fill="#DCE6ED"/><path d="M172 58h26V20h66v12" fill="none" stroke-width="15"/><path d="M172 58h26V20h66v12" fill="none" stroke="#C3CFD8" stroke-width="9"/><path d="M186 49v18" stroke-width="5"/>
        <rect x="212" y="${T0}" width="116" height="${TH}" fill="#fff"/>${cecair('c0', 212, 116, o.w[0])}${cecair('c1', 212, 116, o.w[1])}<g class="arus" opacity="0"><rect x="257" y="38" width="14" height="130" fill="${o.w[0]}" stroke="none"/></g><g class="sgc"></g><rect x="212" y="${T0}" width="116" height="${TH}" fill="none"/><path d="M221 48v34" stroke="#fff" stroke-width="5" opacity=".8"/>
        <path d="M208 28h124v9H208z" fill="#C3CFD8"/><path d="M208 172h124v36H208z" fill="#C3CFD8"/>`) + kart('A', l.a, o.w[0], 14) + kart('B', l.b, o.w[1], 94) + `<div class="m5-corong" aria-label="Tangki campuran" style="${letak(204, 24, 132, 186)}"><span>Tangki campuran</span></div>` + htmlDail;
      const lukis = () => {
        for (const [n, p] of [['A', l.a], ['B', l.b]]) {
          const e = $(`[data-t=${n}]`, k), d = m.dail || p.d, kosong = m.urut.includes(n);
          $('.sg', e).innerHTML = senggat(d, 4, 64); paras($('.isi', e), 0, kosong ? 0 : F.nombor(p)); lampu($('.lampu', e), (m.dail || l.a.d === l.b.d) && d % p.d === 0); e.classList.toggle('kosong', kosong); e.dataset.tuang = kosong ? 1 : 0;
        }
        const d = m.dail || (l.a.d === l.b.d ? l.a.d : 0); $('.sgc', k).innerHTML = senggat(d, 212, 116);
        const [t0, t1] = m.urut, v = t => F.nombor(t === 'A' ? l.a : l.b);
        [['c0', t0, 0], ['c1', t1, t0 ? v(t0) : 0]].forEach(([c, t, dari]) => { const g = $('.' + c, k); if (t) $('rect', g).setAttribute('fill', o.w[t === 'A' ? 0 : 1]); paras(g, dari, t ? v(t) : 0); });
      };
      $$('.m5-kartrij', k).forEach(e => Seret.sumber(e, { data: () => m.urut.includes(e.dataset.t) ? null : { m5: e.dataset.t } }));
      Seret.sasaran($('.m5-corong', k), { terima: d => !!d.m5, letak: d => { if (m.urut.includes(d.m5)) return; m.urut.push(d.m5); const a = $('.arus', k); $('rect', a).setAttribute('fill', o.w[d.m5 === 'A' ? 0 : 1]); a.animate([{ opacity: 1 }, { opacity: 1, offset: .8 }, { opacity: 0 }], 650); Bunyi.tuang(); lukis(); } });
      pasangDail(k, l, [null, ...DAIL[o.tahap]], lukis);
      return { belum: () => m.urut.length < 2 ? 'Tuang kedua-dua tangki ke tangki campuran dahulu.' : null, asal: () => { m.urut = []; lukis(); } };
    },

    '-': (k, l, o) => {
      const m = l.m, w = o.w[0], yb = T0 + TH * (1 - F.nombor(l.b));
      const tangki = (x, kelas) => `<rect x="${x}" y="${T0}" width="100" height="${TH}" fill="#fff"/>${cecair(kelas, x, 100, w)}<g class="s${kelas}"></g><rect x="${x}" y="${T0}" width="100" height="${TH}" fill="none"/><path d="M${x + 9} 48v34" stroke="#fff" stroke-width="5" opacity=".8"/><path d="M${x - 4} 28h108v9H${x - 4}z" fill="#C3CFD8"/><path d="M${x - 4} 172h108v36H${x - 4}z" fill="#fff"/>`;
      k.innerHTML = rangka('-', `${konsol}<path d="M114 162h22V18h140v12" fill="none" stroke-width="15"/><path d="M114 162h22V18h140v12" fill="none" stroke="#C3CFD8" stroke-width="9"/>${tangki(14, 'baki')}${tangki(226, 'buang')}
        <g class="arus" opacity="0"><rect x="270" y="38" width="12" height="130" fill="${w}" stroke="none"/></g><path d="M220 ${yb}h112" stroke="#fff" stroke-width="7"/><path d="M220 ${yb}h112" stroke="#C22E1A" stroke-width="4" stroke-dasharray="9 7"/><path d="M212 ${yb - 7}l10 7-10 7z" fill="#C22E1A" stroke-width="2"/><g class="lampu l0" transform="translate(104 24)"></g><g class="lampu l1" transform="translate(316 24)"></g>`)
        + `<div class="m5-tag" style="${letak(10, 173, 108, 35)}"><span>Tangki</span>${F.html(l.a)}</div><div class="m5-tag" style="${letak(222, 173, 108, 35)}"><span>Keluarkan</span>${F.html(l.b)}</div>
        <button type="button" class="m5-pam" aria-label="Pam keluar satu senggatan" style="${letak(138, 38, 66, 72)}"><svg viewBox="0 0 66 72" aria-hidden="true" stroke="${D}" stroke-width="3" stroke-linejoin="round"><g class="omboh"><path d="M29 14h8v30h-8z" fill="#C3CFD8"/><rect x="12" y="4" width="42" height="13" rx="6" fill="#FF7A1A"/></g><path d="M16 36h34v32H16z" fill="#fff"/><path d="M26 52h13M35 46l6 6-6 6" fill="none" stroke-linecap="round"/></svg></button><span class="m5-label" style="${letak(136, 111, 74, 17)}">Pam keluar</span>
        <button type="button" class="m5-kecil m5-pulang" aria-label="Pam balik satu senggatan" style="${letak(150, 130, 44, 44)}">${ikon('balik')}</button><span class="m5-label" style="${letak(120, 176, 100, 17)}">Pam balik</span>` + htmlDail;
      const unit = () => m.dail || l.a.d;
      const lukis = () => {
        const sisa = F.tolak(l.a, m.keluar), u = unit(), ub = m.dail || l.b.d;
        paras($('.baki', k), 0, F.nombor(sisa)); paras($('.buang', k), 0, F.nombor(m.keluar)); $('.sbaki', k).innerHTML = senggat(u, 14, 100); $('.sbuang', k).innerHTML = senggat(ub, 226, 100);
        const sm = m.dail || l.a.d === l.b.d; lampu($('.l0', k), sm && u % sisa.d === 0); lampu($('.l1', k), sm && ub % l.b.d === 0); k.dataset.keluar = m.keluar.n + '/' + m.keluar.d;
      };
      $('.m5-pam', k).onclick = () => {
        const s = F.f(1, unit()), sisa = F.tolak(l.a, m.keluar);
        $('.omboh', k).animate([{ transform: 'none' }, { transform: 'translateY(16px)' }, { transform: 'none' }], 320);
        if (F.banding(sisa, s) < 0) { UI.toast(sisa.n ? 'Baki kurang daripada satu senggatan' : 'Tangki sudah kosong', 'info'); return; }
        m.keluar = F.tambah(m.keluar, s); $('.arus', k).animate([{ opacity: 1 }, { opacity: 1, offset: .7 }, { opacity: 0 }], 450); Bunyi.tuang(); lukis();
      };
      $('.m5-pulang', k).onclick = () => { if (!m.keluar.n) return; const s = F.f(1, unit()); m.keluar = F.banding(m.keluar, s) < 0 ? KOSONG : F.tolak(m.keluar, s); Bunyi.letak(); lukis(); };
      pasangDail(k, l, [null, ...DAIL[o.tahap]], lukis);
      return { belum: () => m.keluar.n ? null : 'Pam keluar bahan mengikut formula dahulu.', asal: () => { m.keluar = KOSONG; lukis(); } };
    },

    'x': (k, l, o) => {
      const m = l.m, X = 58, Y = 50, S = 200, bx = l.b.d, by = l.a.d, garis = (n, f) => Array.from({ length: n - 1 }, (_, i) => f(S * (i + 1) / n)).join('');
      const pengapit = (t) => `<svg viewBox="0 0 44 44" aria-hidden="true" stroke="${D}" stroke-width="3" stroke-linejoin="round" ${t ? '' : 'style="transform:rotate(-90deg)"'}><path d="M9 4h26v22L22 42 9 26z" fill="${t ? '#7CC4F5' : '#FFC21A'}"/><path d="M17 11v10M22 11v10M27 11v10" stroke-width="2.500"/></svg>`;
      k.innerHTML = rangka('x', `<rect x="52" y="44" width="212" height="212" rx="4" fill="#5F7181"/><path d="M${X} 34H${X + S}M${X - 16} ${Y}V${Y + S}" stroke-width="10"/><path d="M${X} 34H${X + S}M${X - 16} ${Y}V${Y + S}" stroke="#C3CFD8" stroke-width="4.500"/>
        <rect x="${X}" y="${Y}" width="${S}" height="${S}" fill="#fff"/><g class="lebar m5-x" style="transform:scaleX(0)"><rect x="${X}" y="${Y}" width="${S}" height="${S}" fill="#A8D8F8" stroke="none"/></g><g class="tinggi m5-y" style="transform:scaleY(0)"><rect x="${X}" y="${Y}" width="${S}" height="${S}" fill="#FFDF80" stroke="none"/></g>
        <g class="m5-y tindih" style="transform:scaleY(0)"><g class="m5-x tindihx" style="transform:scaleX(0)"><rect x="${X}" y="${Y}" width="${S}" height="${S}" fill="#2FA66A" stroke="none"/></g></g>
        <g stroke-width="2">${garis(bx, v => `<path d="M${X + v} ${Y}v${S}"/>`)}${garis(by, v => `<path d="M${X} ${Y + v}h${S}"/>`)}</g><rect x="${X}" y="${Y}" width="${S}" height="${S}" fill="none"/>
        <path class="gl gx" d="M${X} ${Y - 4}v${S + 8}" stroke="#1F7AE0" stroke-width="6"/><path class="gl gy" d="M${X - 4} ${Y + S}h${S + 8}" stroke="#B34700" stroke-width="6"/>
        <rect x="270" y="8" width="62" height="248" rx="8" fill="#33485B"/>${bolt([[301, 17], [301, 247]])}<circle cx="24" cy="24" r="13" fill="#fff"/><path d="M24 24l6-7M24 15v1M15 24h1M33 24h-1" stroke-width="2.500"/>`)
        + `<div class="m5-rel" data-r="lebar" aria-label="Pengapit atas" style="${letak(X, 0, S, 46)}"><i class="m5-apit">${pengapit(1)}</i></div><div class="m5-rel tegak" data-r="tinggi" aria-label="Pengapit sisi" style="${letak(4, Y, 46, S)}"><i class="m5-apit">${pengapit(0)}</i></div>
        <div class="m5-ukur" style="${letak(272, 28, 58, 100)}"><span>Atas</span><b class="u-lebar"></b></div><div class="m5-ukur kuning" style="${letak(272, 136, 58, 100)}"><span>Sisi</span><b class="u-tinggi"></b></div><div class="m5-kapsyen" style="${letak(66, 259, 264, 24)}"><i></i>Petak bertindih ialah hasil potongan</div>`;
      const lukis = () => {
        const v = m.lebar.n / bx, h = m.tinggi.n / by;
        $('.lebar', k).style.transform = $('.tindihx', k).style.transform = `scaleX(${v})`; $('.tinggi', k).style.transform = $('.tindih', k).style.transform = `scaleY(${h})`;
        $('.gx', k).style.transform = `translateX(${S * v}px)`; $('.gy', k).style.transform = `translateY(${-S * h}px)`;
        for (const [r, p, pos] of [['lebar', m.lebar, v], ['tinggi', m.tinggi, 1 - h]]) { const e = $(`[data-r=${r}]`, k); $('.m5-apit', e).style[r === 'lebar' ? 'left' : 'top'] = pos * 100 + '%'; e.dataset.nilai = p.n; e.setAttribute('aria-valuenow', p.n); e.setAttribute('aria-valuetext', F.sebut(p)); $('.u-' + r, k).innerHTML = F.html(p, { takWajar: true }); }
      };
      for (const [r, d] of [['lebar', bx], ['tinggi', by]]) { const e = $(`[data-r=${r}]`, k); kawal(e, { maks: d, ambil: () => m[r].n, set: v => { m[r] = F.f(v, d); lukis(); }, kira: ev => { const b = e.getBoundingClientRect(); return Math.round((r === 'lebar' ? (ev.clientX - b.left) / b.width : (b.bottom - ev.clientY) / b.height) * d); } }); }
      lukis();
      return { belum: () => m.lebar.n && m.tinggi.n ? null : 'Gerakkan kedua-dua pengapit dahulu.', asal: () => { m.lebar = F.f(0, bx); m.tinggi = F.f(0, by); lukis(); } };
    },

    ':': (k, l, o) => {
      const m = l.m, L = F.gstk(l.a.d, l.b.d), U = Math.ceil(l.a.n / l.a.d), G = U * L, isi = l.a.n * L / l.a.d, X = 26, W = 288, g = W / G, wr = o.w[2];
      k.innerHTML = rangka(':', `<rect x="10" y="8" width="320" height="88" rx="8" fill="#DCE6ED"/><rect x="${X}" y="40" width="${W}" height="46" fill="#fff"/><rect x="${X}" y="40" width="${isi * g}" height="46" fill="${wr}" stroke="none"/><g class="diambil"></g>
        <g>${Array.from({ length: G - 1 }, (_, i) => (i + 1) % L ? `<path d="M${X + g * (i + 1)} 40v46" stroke-width="1.500"/>` : `<path d="M${X + g * (i + 1)} 32v58" stroke-width="5"/>`).join('')}</g><rect x="${X}" y="40" width="${W}" height="46" fill="none"/><g class="rahang"></g>
        <rect x="10" y="100" width="320" height="42" rx="8" fill="#33485B"/><path d="M${X} 112h${W}" stroke="#C3CFD8" stroke-width="7"/>${Array.from({ length: G + 1 }, (_, i) => `<path d="M${X + g * i} 118v${i % L ? 6 : 12}" stroke="#fff" stroke-width="2"/>`).join('')}
        <path d="M150 192h40l10 14h-60z" fill="#5F7181"/><rect x="10" y="206" width="320" height="75" rx="6" fill="#DCE6ED"/><path d="M10 271h320" stroke-width="8"/><g class="rak"></g>`)
        + `<div class="m5-bhn" style="${letak(X, 10, W, 24)}">Bahan ${F.html(l.a)} unit</div><div class="m5-rel" data-r="saiz" aria-label="Rahang saiz bungkusan" style="${letak(X, 98, W, 46)}"><i class="m5-apit"><svg viewBox="0 0 44 44" aria-hidden="true" stroke="${D}" stroke-width="3" stroke-linejoin="round"><path d="M22 2l12 14v24H10V16z" fill="#FFC21A"/><path d="M17 23v10M22 23v10M27 23v10" stroke-width="2.500"/></svg></i></div>
        <div class="m5-saiz" style="${letak(12, 146, 122, 48)}"></div><button type="button" class="btn m5-bungkus" style="${letak(140, 146, 186, 44)}">Bungkus satu</button>`;
      const bungkusan = (i, n, f, lebar) => { const x = 16 + i * lebar, p = Math.min(34, lebar - 3), sel = 44 / n; return `<g data-b="${i}"><path d="M${x + 4} 217h${p - 8}l3 6H${x + 1}z" fill="#C3CFD8" stroke-width="2.500"/><rect x="${x}" y="223" width="${p}" height="44" fill="#fff" stroke-width="2.500" ${f < n ? 'stroke-dasharray="5 4"' : ''}/><rect x="${x}" y="${267 - sel * f}" width="${p}" height="${sel * f}" fill="${wr}" stroke-width="2.500"/>${Array.from({ length: n - 1 }, (_, j) => `<path d="M${x} ${267 - sel * (j + 1)}h${p}" stroke-width="1.500"/>`).join('')}</g>`; };
      const guna = () => m.bungkus.reduce((a, b) => a + b, 0);
      const lukis = baru => {
        const s = m.saiz.n, u = guna(), e = $('[data-r=saiz]', k); let x = 0;
        $('.diambil', k).innerHTML = m.bungkus.map(b => { const h = `<rect x="${X + x * g}" y="40" width="${b * g}" height="46" fill="#EEF3F6" stroke-width="3"/>`; x += b; return h; }).join('');
        $('.rahang', k).innerHTML = s && u < isi ? `<path d="M${X + u * g} 36v-4h${s * g}v4M${X + u * g} 90v4h${s * g}v-4" fill="none" stroke="#1F7AE0" stroke-width="6" />` : '';
        const n = m.bungkus.length, lb = 308 / Math.max(8, n); $('.rak', k).innerHTML = m.bungkus.map((b, i) => bungkusan(i, s, b, lb)).join('');
        if (baru) { const q = $(`[data-b="${n - 1}"]`, k); q && q.animate([{ transform: 'translateY(-60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.4,0,.8,1)' }); }
        $('.m5-apit', e).style.left = s / G * 100 + '%'; e.dataset.nilai = s; e.dataset.l = L; e.setAttribute('aria-valuenow', s); e.setAttribute('aria-valuetext', F.sebut(m.saiz));
        $('.m5-saiz', k).innerHTML = `<span>Saiz bungkusan</span>${F.html(m.saiz, { takWajar: true })}`; k.dataset.sisa = isi - u;
      };
      const rel = $('[data-r=saiz]', k); let amaran = 0;
      kawal(rel, { maks: G, ambil: () => m.saiz.n, set: v => { if (m.bungkus.length) { if (Date.now() - amaran > 1500) { amaran = Date.now(); UI.toast('Buat asal dahulu untuk menukar saiz', 'info'); } return; } m.saiz = F.f(v, L); lukis(); }, kira: e => { const b = rel.getBoundingClientRect(); return Math.round((e.clientX - b.left) / b.width * G); } });
      $('.m5-bungkus', k).onclick = () => {
        const s = m.saiz.n, sisa = isi - guna();
        if (!s) return UI.toast('Laraskan rahang ikut saiz bungkusan dahulu', 'info');
        if (!sisa) return UI.toast('Semua bahan sudah dibungkus', 'info');
        if (m.bungkus.length >= 12) return UI.toast('Rak penuh. Semak saiz bungkusan', 'info');
        m.bungkus.push(Math.min(s, sisa)); Bunyi.letak(); lukis(true);
      };
      lukis();
      return { belum: () => m.bungkus.length >= 12 && guna() < isi && !F.sama(m.saiz, l.b) ? null : guna() < isi ? 'Bungkus semua bahan dahulu.' : null, asal: () => { m.bungkus = []; lukis(); } };
    },
  };
  const keadaanBaru = l => ({ dail: null, urut: [], keluar: KOSONG, lebar: F.f(0, l.b.d), tinggi: F.f(0, l.a.d), saiz: F.f(0, F.gstk(l.a.d, l.b.d)), bungkus: [] });

  /* ---- antara muka syif ---- */
  function mula(ctx) {
    ctx.el.innerHTML = `<div class="m5-kilang">
      <div class="m5-formula"><span class="m5-op"></span><div class="m5-f"></div><button type="button" class="m5-asal" aria-label="Buat asal modul ini">${ikon('ulang')}</button></div>
      <section class="m5-pentas"><div class="m5-modul"></div></section>
      <section class="m5-acuan" aria-label="Plat acuan produk">
        <div class="m5-tekan" aria-hidden="true"><div class="rasuk"></div><div class="omboh">${'<i></i>'.repeat(ctx.aras + 1)}</div><div class="kepala"><b>Plat acuan</b></div></div>
        <div class="m5-plat"></div>
        <div class="m5-kawal"><div class="m5-roda"></div><button type="button" class="m5-tuil"><svg viewBox="0 0 84 84" aria-hidden="true" stroke="${D}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M14 58h56v22H14z" fill="#5F7181"/><g class="lengan"><path d="M42 62V22" stroke-width="13"/><path d="M42 62V22" stroke="#C3CFD8" stroke-width="7"/><circle cx="42" cy="17" r="13" fill="#FF7A1A"/><path d="M36 14c1-3 3-4 5-4" stroke="#fff" fill="none"/></g><path d="M26 58a16 13 0 0 1 32 0z" fill="#FFC21A"/></svg><span></span></button></div>
      </section>
      <div class="m5-tukar"><button type="button" class="btn m5-ke" data-ke="acuan">Ke plat acuan</button><button type="button" class="btn m5-ke" data-ke="modul">${ikon('balik')}Kembali ke modul</button></div></div>`;
    const akar = $('.m5-kilang', ctx.el), modul = $('.m5-modul', ctx.el), skrin = ctx.el.closest('.skrin');
    let P = null, iL = 0, langkah = null, inst = null, roda = {}, pusing = null;
    const skala = () => { const u = modul.clientWidth / 340; if (u) skrin.style.setProperty('--m5u', u + 'px'); };
    const ro = new ResizeObserver(skala); ro.observe(modul);
    const fasa = f => { akar.dataset.fasa = f; };
    $$('.m5-ke', akar).forEach(b => b.onclick = () => {
      if (b.dataset.ke === 'acuan') { const s = inst.belum(); if (s) return UI.toast(s, 'info'); }
      Bunyi.mesin(); akar.classList.add('alih'); fasa(b.dataset.ke);
    });
    $('.m5-asal', akar).onclick = () => { Bunyi.letak(); inst.asal(); fasa('modul'); };

    const acuan = () => langkah.op === ':' ? F.f(roda.w * roda.d + roda.n, roda.d) : F.f(roda.n, roda.d);
    const lukisPlat = () => {
      const { w, n, d } = roda, warna = P.pr.w[2], pl = $('.m5-plat', akar); let h = '';
      if (langkah.op === ':') {
        const sel = f => `<i class="bks"><u style="height:${f * 100}%;background:${warna}"></u></i>`, tambahan = Math.ceil(n / d);
        for (let i = 0; i < w; i++) h += sel(1); for (let i = 0; i < Math.min(3, tambahan); i++) h += sel(Math.min(1, n / d - i));
      } else { const u = Math.max(1, Math.min(3, Math.ceil(n / d))); for (let i = 0; i < u; i++) h += `<div class="unit">${Array.from({ length: d }, (_, j) => `<i style="${i * d + j < n ? 'background:' + warna : ''}"></i>`).join('')}</div>`; }
      pl.innerHTML = h || '<span>Belum ada bungkusan</span>'; pl.setAttribute('role', 'img'); pl.setAttribute('aria-label', 'Acuan ' + F.sebut(acuan()));
    };
    const HAD = { w: [0, 12], n: [0, 20], d: [1, 20] }, NAMA = { w: 'bungkusan penuh', n: 'pengangka', d: 'penyebut' };
    const gerak = (r, g) => { const v = Math.max(HAD[r][0], Math.min(HAD[r][1], roda[r] + g)); if (v === roda[r]) return false; const naik = v > roda[r]; roda[r] = v; const t = $(`.gelendong[data-r=${r}]`, akar); t.dataset.nilai = v; t.setAttribute('aria-valuenow', v); $('b', t).textContent = v; $('b', t).animate([{ transform: `translateY(${naik ? 60 : -60}%)` }, { transform: 'none' }], 110); Bunyi.klik(); lukisPlat(); return true; };
    const hentiPusing = () => { clearTimeout(pusing); pusing = null; };
    const pasangRoda = () => {
      const bahagi = langkah.op === ':'; roda = bahagi ? { w: 0, n: 0, d: 2 } : { w: 0, n: 0, d: langkah.op === 'x' ? 6 : 2 };
      const satu = r => `<div class="baris b-${r}"><button type="button" class="m5-kecil" data-rr="${r}" data-g="-1" aria-label="Kurangkan ${NAMA[r]}">−</button><div class="gelendong" data-r="${r}" data-nilai="${roda[r]}" aria-label="${NAMA[r]}"><b>${roda[r]}</b></div><button type="button" class="m5-kecil" data-rr="${r}" data-g="1" aria-label="Tambah ${NAMA[r]}">+</button></div>`;
      const k = $('.m5-roda', akar); k.classList.toggle('bhg', bahagi); $('.kepala b', akar).textContent = bahagi ? 'Plat acuan: bilangan bungkusan' : 'Plat acuan';
      k.innerHTML = `${bahagi ? `<div class="penuh">${satu('w')}</div>` : ''}<div class="pec">${satu('n')}<hr>${satu('d')}</div>`;
      $$('[data-rr]', k).forEach(b => {
        const r = b.dataset.rr, g = +b.dataset.g; let lama = false;
        const ulang = ms => { pusing = setTimeout(() => { lama = true; if (ctx.hidup() && b.isConnected && gerak(r, g)) ulang(90); }, ms); };
        b.addEventListener('pointerdown', () => { lama = false; hentiPusing(); ulang(420); });
        for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, hentiPusing);
        b.addEventListener('contextmenu', e => e.preventDefault());
        b.onclick = () => { if (lama) { lama = false; return; } gerak(r, g); };
      });
      $$('.gelendong', k).forEach(t => { const r = t.dataset.r; let y0, v0; t.addEventListener('pointerdown', e => { y0 = e.clientY; v0 = roda[r]; }, true); kawal(t, { min: HAD[r][0], maks: HAD[r][1], ambil: () => roda[r], set: v => gerak(r, v - roda[r]), kira: e => v0 + Math.round((y0 - e.clientY) / 16) }); t.setAttribute('aria-valuenow', roda[r]); });
      lukisPlat();
    };
    const formula = () => {
      const l = P.langkah, s = (x, a) => `${a || F.html(x.a)}<i>${SIMBOL[x.op]}</i>${F.html(x.b)}`;
      let h = s(l[iL]);
      if (l.length > 1 && iL === 0) h = `<em>( ${s(l[0])} )</em><i>${SIMBOL[l[1].op]}</i>${F.html(l[1].b)}`;
      $('.m5-f', akar).innerHTML = `${h}<i>=</i><span class="tanya">?</span>`;
      $('.m5-op', akar).innerHTML = `${NAMA_OP[l[iL].op]}${l.length > 1 ? `<small>Langkah ${iL + 1}/2</small>` : ''}`;
    };
    const mulaLangkah = () => {
      langkah = { ...P.langkah[iL] }; langkah.m = keadaanBaru(langkah); akar.dataset.op = langkah.op;
      Object.assign(akar.dataset, { an: langkah.a.n, ad: langkah.a.d, bn: langkah.b.n, bd: langkah.b.d, langkah: iL });
      const w = P.pr.w.map(x => x || P.pr.w[2]), baru = el('<div class="m5-badan"></div>'); modul.replaceChildren(baru);
      inst = MODUL[langkah.op](baru, langkah, { w, tahap: ctx.tahap }); skala(); formula(); pasangRoda();
      $('.m5-tuil span', akar).textContent = iL < P.langkah.length - 1 ? 'Salurkan' : 'Hasilkan'; fasa('modul'); akar.classList.remove('tekan', 'tarik', 'alih'); akar.inert = false;
    };
    const jalan = async () => {
      if (akar.inert) return;
      const s = inst.belum(); if (s) { UI.toast(s, 'info'); fasa('modul'); return; }
      hentiPusing(); akar.inert = true; akar.classList.add('tarik'); Bunyi.mesin();
      const ac = acuan(), l = langkah, silap = diagnos(l, l.m, ac);
      await tunggu(280); if (!ctx.hidup()) return;
      if (silap) {
        akar.classList.add('sangkut'); await tunggu(350); if (!ctx.hidup()) return;
        await ctx.salah(silap); if (!ctx.hidup()) return;
        akar.classList.remove('tarik', 'sangkut'); akar.inert = false; if (['keluar', 'pengapit', 'saiz', 'senggatan'].includes(silap.kod)) fasa('modul'); return;
      }
      akar.classList.add('tekan'); await tunggu(520); if (!ctx.hidup()) return;
      const r = F.ringkas(ac), sebenar = F.html(ac, { takWajar: true }), asli = ac.d !== r.d;
      ctx.betul(asli ? `Tepat! ${sebenar} = ${F.html(r)} dalam bentuk teringkas` : `Tepat! ${F.html(l.a)} ${SIMBOL[l.op]} ${F.html(l.b)} = ${F.html(r)}`);
      $('.m5-f .tanya', akar).innerHTML = P.langkah.length > 1 && iL === 0 ? '…' : F.html(r);
      await tunggu(P.langkah.length > 1 && iL === 0 ? 1100 : 750); if (!ctx.hidup()) return;
      if (iL < P.langkah.length - 1) { iL++; mulaLangkah(); } else ctx.siap(LUKIS[P.pr.l](P.pr.w[2]));
    };
    const tuil = $('.m5-tuil', akar); let ty = null, baruTarik = 0;
    tuil.addEventListener('pointerdown', e => { ty = e.clientY; try { tuil.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } });
    tuil.addEventListener('pointerup', e => { if (ty !== null && e.clientY - ty > 24) { baruTarik = performance.now(); jalan(); } ty = null; });
    tuil.addEventListener('pointercancel', () => ty = null);
    tuil.onclick = () => { if (performance.now() - baruTarik > 400 || !baruTarik) jalan(); };
    return {
      pesanan(p) {
        P = { ...p, pr: PRODUK[p.jenis][p.produk] }; iL = 0; const l = p.langkah[0];
        ctx.tiket({ teks: P.pr.t(F.html(l.a), F.html(l.b)), sasaran: `<span class="m5tiket" role="img" aria-label="${P.pr.p}">${LUKIS[P.pr.l](P.pr.w[2])}</span>` });
        mulaLangkah();
      },
      musnah() { hentiPusing(); ro.disconnect(); },
    };
  }

  const panduan = t => {
    const f = F.f, acu = `<li><b>Tetapkan plat acuan.</b> Pusing roda ikut hasil yang anda baca, kemudian tarik tuil. Pecahan setara juga diterima.${t === 3 ? '' : Vis.bar(f(3, 4), { warna: 'var(--hijau)', tinggi: 24 })}</li>`;
    const mini = (n, d, w) => Vis.bar(f(n, d), { warna: w, tinggi: 22 });
    return `<ol class="m5panduan">${t === 1 ? `<li><b>Samakan senggatan.</b> Putar dail sehingga kedua-dua tangki dipotong sama besar.${mini(1, 2, 'var(--biru)')}${mini(2, 4, 'var(--biru)')}</li><li><b>Kendalikan tangki.</b> Tambah: seret kedua-dua tangki ke tangki campuran. Tolak: pam keluar jumlah dalam formula.</li>`
      : t === 2 ? `<li><b>Tambah dan tolak.</b> Cari senggatan yang kena pada kedua-dua paras, kemudian campur atau pam keluar.${mini(1, 3, 'var(--biru)')}${mini(2, 6, 'var(--biru)')}</li><li><b>Darab.</b> Gerakkan dua pengapit. Petak bertindih ialah hasil, dan semua petak ialah satu keping.</li>`
      : `<li><b>Darab.</b> Gerakkan dua pengapit, kemudian kira petak bertindih daripada semua petak.</li><li><b>Bahagi.</b> Laraskan rahang ikut saiz bungkusan, bungkus sampai habis, kemudian kira. Bungkusan separuh penuh dikira ${F.html(f(1, 2))}.${mini(3, 4, 'var(--oren)')}</li>`}${acu}</ol>`;
  };
  return {
    id: 5, nama: 'Formula Pengeluaran', zon: 'Pusat formula', warna: '#5FA8F0', ringkas: 'Kendalikan modul tambah, tolak, darab dan bahagi untuk menghasilkan produk akhir.',
    tahap: [{ masa: 150, info: 'Tambah dan tolak' }, { masa: 240, info: 'Penyebut berlainan dan darab' }, { masa: 300, info: 'Darab, bahagi, dua langkah' }],
    janaPesanan, panduan, mula, diagnos,
  };
})());
