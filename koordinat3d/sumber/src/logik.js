// Matematik tulen semua zon: satah, laluan, graf, jarak, petunjuk, diagnosis dan ganjaran. Tiada DOM.

export const HAD = 6;

const ARAH = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const kunci = (p) => `${p.x},${p.y}`;
const setTitik = (senarai) => new Set((senarai ?? []).map(kunci));

export function fmtNombor(n) {
  return n < 0 ? `\u2212${-n}` : `${n === 0 ? 0 : n}`;
}

export const fmt = (p) => `(${fmtNombor(p.x)}, ${fmtNombor(p.y)})`;

export const sama = (a, b) => a.x === b.x && a.y === b.y;

export const dalamHad = (p) => Math.abs(p.x) <= HAD && Math.abs(p.y) <= HAD;

export function kuadran(p) {
  if (p.x === 0 || p.y === 0) return null;
  if (p.y > 0) return p.x > 0 ? 'I' : 'II';
  return p.x < 0 ? 'III' : 'IV';
}

export function namaLokasi(p) {
  const k = kuadran(p);
  if (k) return `Kuadran ${k}`;
  if (p.x === 0 && p.y === 0) return 'Asalan';
  return p.y === 0 ? 'Pada paksi-x' : 'Pada paksi-y';
}

// Titik tengah (.5) dibundarkan menjauhi sifar supaya sisi negatif dan positif simetri.
function snapNombor(n) {
  const besar = Math.min(HAD, Math.round(Math.abs(n)));
  return n < 0 && besar > 0 ? -besar : besar;
}

export const snap = ({ x, y }) => ({ x: snapNombor(x), y: snapNombor(y) });

function jiran(p, sekatan) {
  return ARAH.map(([dx, dy]) => ({ x: p.x + dx, y: p.y + dy }))
    .filter((q) => dalamHad(q) && !sekatan.has(kunci(q)));
}

/** Laluan terpendek tanpa titik mula; null jika tiada. Mengutamakan x dahulu dan jalan lurus. */
export function laluan(dari, ke, halangan = []) {
  const sekatan = setTitik(halangan);
  if (!dalamHad(dari) || !dalamHad(ke) || sekatan.has(kunci(ke))) return null;

  // Jarak dikira dari destinasi, kemudian penjelajah menuruni jarak itu.
  const jarak = new Map([[kunci(ke), 0]]);
  const giliran = [ke];
  for (const p of giliran) {
    if (sama(p, dari)) break;
    for (const q of jiran(p, sekatan)) {
      if (jarak.has(kunci(q))) continue;
      jarak.set(kunci(q), jarak.get(kunci(p)) + 1);
      giliran.push(q);
    }
  }
  if (!jarak.has(kunci(dari))) return null;

  const hasil = [];
  let kini = dari;
  let hala = null;
  while (!sama(kini, ke)) {
    const baki = jarak.get(kunci(kini)) - 1;
    const pilihan = ARAH.filter(([dx, dy]) => jarak.get(`${kini.x + dx},${kini.y + dy}`) === baki);
    if (!pilihan.includes(hala)) hala = pilihan[0];
    kini = { x: kini.x + hala[0], y: kini.y + hala[1] };
    hasil.push(kini);
  }
  return hasil;
}

/** Benar jika `ke` boleh dicapai dengan satu garis lurus. Titik yang sama bukan satu perjalanan. */
export function garisLurusBersih(dari, ke, halangan = []) {
  if (sama(dari, ke) || !dalamHad(ke)) return false;
  if (dari.x !== ke.x && dari.y !== ke.y) return false;
  const dx = Math.sign(ke.x - dari.x);
  const dy = Math.sign(ke.y - dari.y);
  const sekatan = setTitik(halangan);
  for (let p = dari; !sama(p, ke);) {
    p = { x: p.x + dx, y: p.y + dy };
    if (sekatan.has(kunci(p))) return false;
  }
  return true;
}

// Jenis ini dinilai mengikut bilangan silap sahaja; langkah tidak dikira.
const TANPA_LANGKAH = new Set(['letak', 'graf', 'jarak', 'portal']);

/** Bilangan langkah paling sedikit: semua sasaran dalam susunan terbaik, kemudian destinasi. Infinity jika mustahil. */
export function langkahMinimum(misi) {
  if (TANPA_LANGKAH.has(misi.jenis)) return 0;
  const jarak = (a, b) => laluan(a, b, misi.halangan)?.length ?? Infinity;
  const cuba = (dari, baki) => {
    if (baki.length === 0) return misi.destinasi ? jarak(dari, misi.destinasi) : 0;
    return Math.min(...baki.map((s) => jarak(dari, s) + cuba(s, baki.filter((t) => t !== s))));
  };
  return cuba(misi.mula, misi.sasaran);
}

// Dinding = kelompok sekurang-kurangnya 3 halangan yang bersentuh (termasuk pepenjuru).
// Dinding yang mencecah tepi satah tidak boleh dikelilingi, jadi tidak dikira.
function dindingPulau(halangan) {
  const baki = new Map(halangan.map((h) => [kunci(h), h]));
  const dinding = [];
  while (baki.size) {
    const [mula] = baki.values();
    baki.delete(kunci(mula));
    const kelompok = [mula];
    for (const p of kelompok) {
      for (const [k, q] of baki) {
        if (Math.max(Math.abs(p.x - q.x), Math.abs(p.y - q.y)) > 1) continue;
        baki.delete(k);
        kelompok.push(q);
      }
    }
    const diTepi = kelompok.some((p) => Math.abs(p.x) === HAD || Math.abs(p.y) === HAD);
    if (kelompok.length >= 3 && !diTepi) dinding.push(kelompok);
  }
  return dinding;
}

/**
 * Laluan yang benar-benar berbeza dari mula ke destinasi (melalui semua sasaran), tidak melebihi hadPanjang.
 * Dua laluan berbeza jika melalui sisi dinding yang lain dan berkongsi tidak lebih separuh langkahnya.
 * Langkah pada garis sama tetapi arah bertentangan tidak dikira sebagai dikongsi.
 * Setiap dinding diberi satu sinar tegak ke atas; bilangan kali sinar dilintasi membezakan sisi laluan.
 */
export function laluanBerbeza(misi, hadPanjang = misi.hadLangkah ?? Math.ceil(1.5 * langkahMinimum(misi))) {
  const sekatan = setTitik(misi.halangan);
  const sinar = dindingPulau(misi.halangan).map((d) => d.reduce((a, b) => (b.y > a.y ? b : a)));
  const penuh = (1 << misi.sasaran.length) - 1;
  const kutip = (p, topeng) => misi.sasaran.reduce((t, s, i) => (sama(s, p) ? t | (1 << i) : t), topeng);

  const mula = { p: misi.mula, topeng: kutip(misi.mula, 0), sisi: sinar.map(() => 0), panjang: 0, induk: null };
  const dilawati = new Set();
  const giliran = [mula];
  const calon = [];
  for (const n of giliran) {
    if (sama(n.p, misi.destinasi)) {
      if (n.topeng === penuh) calon.push(n);
      continue; // gerbang ialah penghujung, bukan jalan pintas
    }
    if (n.panjang === hadPanjang) continue;
    for (const q of jiran(n.p, sekatan)) {
      const sisi = q.y === n.p.y
        ? n.sisi.map((s, i) => (q.y > sinar[i].y && Math.min(q.x, n.p.x) === sinar[i].x ? s + q.x - n.p.x : s))
        : n.sisi;
      if (sisi.some((s) => Math.abs(s) > 1)) continue;
      const topeng = kutip(q, n.topeng);
      const k = `${kunci(q)}|${topeng}|${sisi}`;
      if (dilawati.has(k)) continue;
      dilawati.add(k);
      giliran.push({ p: q, topeng, sisi, panjang: n.panjang + 1, induk: n });
    }
  }

  const terpilih = [];
  for (const c of calon) { // sudah tersusun daripada yang terpendek
    const titik = [];
    const langkah = new Set();
    for (let n = c; n.induk; n = n.induk) {
      titik.unshift(n.p);
      langkah.add(`${kunci(n.induk.p)}>${kunci(n.p)}`);
    }
    const baharu = terpilih.every((lain) => {
      const dikongsi = [...langkah].filter((l) => lain.langkah.has(l)).length;
      return dikongsi <= Math.min(langkah.size, lain.langkah.size) / 2;
    });
    if (baharu) terpilih.push({ titik, langkah });
  }
  return terpilih.map((t) => t.titik);
}

export const bilanganLaluan = (misi, hadPanjang) => laluanBerbeza(misi, hadPanjang).length;

const tanda = (n) => (n < 0 ? 'negatif' : 'positif');
const sisiX = (x) => `x ${tanda(x)} berada di sebelah ${x < 0 ? 'kiri' : 'kanan'} paksi-y`;
const sisiY = (y) => `y ${tanda(y)} berada di sebelah ${y < 0 ? 'bawah' : 'atas'} paksi-x`;

function teksPaksi(s) {
  if (s.x === 0 && s.y === 0) return `${fmt(s)} ialah asalan, tempat paksi-x dan paksi-y bersilang.`;
  return s.x === 0
    ? `Dalam ${fmt(s)}, x ialah 0, jadi titik itu terletak pada paksi-y.`
    : `Dalam ${fmt(s)}, y ialah 0, jadi titik itu terletak pada paksi-x.`;
}

function teksTertukar(s) {
  if (s.x === 0 || s.y === 0) return `Nilai x dan y tertukar. ${teksPaksi(s)}`;
  if (s.x === -s.y) return `Nilai x dan y tertukar. Dalam ${fmt(s)}, yang negatif ialah ${s.x < 0 ? 'x' : 'y'}.`;
  return 'Nilai x dan y tertukar. Nombor pertama ialah x, nombor kedua ialah y.';
}

function teksJauh(a, s) {
  const k = kuadran(s);
  if (!k) return teksPaksi(s);
  if (k === kuadran(a)) return 'Kuadran sudah betul. Kira semula dari asalan: nombor pertama ialah x, nombor kedua ialah y.';
  return `Lihat tanda dalam ${fmt(s)}: x ${tanda(s.x)} dan y ${tanda(s.y)}, jadi titik itu di Kuadran ${k}.`;
}

/**
 * Punca kesilapan antara titik jawapan dengan sasaran.
 * (3, −3) lawan (−3, 3) boleh dibaca sebagai tertukar atau dua tanda salah. Kita pilih
 * 'tertukar' kerana satu salah faham sudah menjelaskan semuanya; teksnya turut menyentuh tanda.
 */
export function diagnosis(jawapan, sasaran) {
  const a = jawapan;
  const s = sasaran;
  if (sama(a, s)) return { kod: 'betul', teks: `Tepat! x ialah ${fmtNombor(s.x)} dan y ialah ${fmtNombor(s.y)}.` };

  const hasil = (kod, teks) => ({ kod, teks: `Titik ini ialah ${fmt(a)}. ${teks}` });
  if (a.x === s.y && a.y === s.x) return hasil('tertukar', teksTertukar(s));

  const xSama = a.x === s.x;
  const ySama = a.y === s.y;
  const xLawan = !xSama && a.x === -s.x;
  const yLawan = !ySama && a.y === -s.y;
  if (xLawan && ySama) return hasil('tandaX', `Nilai y betul, tetapi tanda x terbalik. Nilai ${sisiX(s.x)}.`);
  if (xSama && yLawan) return hasil('tandaY', `Nilai x betul, tetapi tanda y terbalik. Nilai ${sisiY(s.y)}.`);
  if (xLawan && yLawan) {
    return hasil('tandaXY', 'Angkanya betul, tetapi kedua-dua tanda terbalik. Tanda x menentukan kiri atau kanan, tanda y menentukan atas atau bawah.');
  }
  if (xSama) return hasil('xBetul', `Nilai x sudah betul. ${s.y === 0 ? teksPaksi(s) : `Semak nilai y: kira jaraknya dari paksi-x. Nilai ${sisiY(s.y)}.`}`);
  if (ySama) return hasil('yBetul', `Nilai y sudah betul. ${s.x === 0 ? teksPaksi(s) : `Semak nilai x: kira jaraknya dari paksi-y. Nilai ${sisiX(s.x)}.`}`);
  return hasil('jauh', teksJauh(a, s));
}

/** Persamaan {a, b, c} bermaksud y = ax² + bx + c. */
export const grafY = ({ a, b, c }, x) => a * x * x + b * x + c || 0;

export function fmtPersamaan({ a, b, c }) {
  const sebutan = [[a, 'x²'], [b, 'x'], [c, '']].filter(([n]) => n !== 0);
  if (!sebutan.length) return 'y = 0';
  const teks = sebutan.map(([n, huruf], i) => {
    const besar = Math.abs(n) === 1 && huruf ? huruf : `${Math.abs(n)}${huruf}`;
    if (i === 0) return n < 0 ? `\u2212${besar}` : besar;
    return `${n < 0 ? '\u2212' : '+'} ${besar}`;
  });
  return `y = ${teks.join(' ')}`;
}

/**
 * Sampel dari kiri ke kanan bagi bahagian graf di dalam satah; hujungnya tepat pada sempadan.
 * Setiap x integer turut disampel supaya garis melalui titik jadual. Verteks lengkung mesti di dalam satah.
 */
export function contohGraf(persamaan) {
  const { a, b, c } = persamaan;
  const hujung = [{ x: -HAD, y: grafY(persamaan, -HAD) }, { x: HAD, y: grafY(persamaan, HAD) }].filter(dalamHad);
  for (const y of [-HAD, HAD]) {
    let punca = [];
    if (a !== 0) {
      const d = b * b - 4 * a * (c - y);
      if (d >= 0) punca = [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)];
    } else if (b !== 0) {
      punca = [(y - c) / b];
    }
    hujung.push(...punca.filter((x) => Math.abs(x) <= HAD).map((x) => ({ x: x || 0, y })));
  }
  if (!hujung.length) return [];
  hujung.sort((p, q) => p.x - q.x);
  const kiri = hujung[0];
  const kanan = hujung.at(-1);
  const sampel = [kiri];
  for (let i = Math.floor(kiri.x * 8) + 1; i / 8 < kanan.x; i += 1) {
    sampel.push({ x: i / 8, y: grafY(persamaan, i / 8) });
  }
  if (kanan.x > kiri.x) sampel.push(kanan);
  return sampel;
}

export const jarakKuasaDua = (a, b) => (b.x - a.x) ** 2 + (b.y - a.y) ** 2;

/** Jarak daripada kuasa duanya: "5" jika tepat, jika tidak "√13" tanpa dipermudahkan. */
export function fmtJarak(n2) {
  const punca = Math.round(Math.sqrt(n2));
  return punca * punca === n2 ? `${punca}` : `√${n2}`;
}

/** Kuasa dua bagi nilai yang ditaip, atau null jika belum ada angka. `nilai` ialah teks atau nombor. */
export function jawapanJarak({ akar, nilai }) {
  if (!/^\d+$/.test(String(nilai ?? ''))) return null;
  const n = Number(nilai);
  return akar ? n : n * n;
}

const PYTHAGORAS = 'Jarak condong ialah hipotenus: kuasa duakan kedua-dua perubahan, tambah, kemudian cari punca kuasa duanya.';

function teksTandaDiabai(a, b) {
  const paksi = [['x', 'y'], ['y', 'x']].filter(([k]) => a[k] * b[k] < 0);
  const pasangan = paksi.map(([k, lawan]) => `${k} = ${fmtNombor(a[k])} dan ${k} = ${fmtNombor(b[k])} berada di sebelah bertentangan paksi-${lawan}`);
  return `${pasangan.join(', manakala ')}. Tambah jarak setiap satu dari 0, jangan tolak.`;
}

/**
 * Punca kesilapan jawapan jarak. `jawapan` ialah {akar, nilai} atau hasil jawapanJarak.
 * Satu jawapan boleh datang daripada dua kesilapan, contohnya 4 bagi (−3, 1) dan (3, 5): perubahan y
 * sahaja, atau tanda diabaikan. Kita pilih kesilapan kaedah dahulu, dan teksnya turut menyentuh tanda.
 */
export function diagnosisJarak(jawapan, { a, b }) {
  const v = typeof jawapan === 'number' ? jawapan : jawapanJarak(jawapan);
  if (v === null) return { kod: 'salah', teks: 'Taip jawapan dahulu.' };

  const dx = Math.abs(b.x - a.x);
  const dy = Math.abs(b.y - a.y);
  const n2 = jarakKuasaDua(a, b);
  const lurus = dx === 0 || dy === 0;
  const [paksi, arah] = dy === 0 ? ['x', 'mengufuk'] : ['y', 'mencancang'];
  const ditaip = fmtJarak(v);

  if (v === n2) {
    if (lurus) return { kod: 'betul', teks: `Tepat! Dari ${paksi} = ${fmtNombor(a[paksi])} ke ${paksi} = ${fmtNombor(b[paksi])} ialah ${ditaip} unit.` };
    const kira = `√(${dx}² + ${dy}²) = √${n2}`;
    return { kod: 'betul', teks: `Tepat! ${kira}${ditaip === `√${n2}` ? '' : ` = ${ditaip}`} unit.` };
  }

  const tanpaTanda = (Math.abs(a.x) - Math.abs(b.x)) ** 2 + (Math.abs(a.y) - Math.abs(b.y)) ** 2;
  const tandaDiabai = v === tanpaTanda; // berbeza daripada n2 hanya jika titik merentas paksi

  if (!lurus) {
    if (v === (dx + dy) ** 2) {
      return { kod: 'tambahKaki', teks: `${ditaip} ialah ${dx} + ${dy}, iaitu jarak jika berjalan mengikut grid. ${PYTHAGORAS}` };
    }
    if (v === dx * dx || v === dy * dy) {
      const satu = dx === dy ? 'satu perubahan' : `perubahan ${v === dx * dx ? 'x' : 'y'}`;
      return { kod: 'satuKaki', teks: `${ditaip} ialah ${satu} sahaja. ${tandaDiabai ? teksTandaDiabai(a, b) : PYTHAGORAS}` };
    }
  }
  if (tandaDiabai) return { kod: 'tandaDiabai', teks: `Semak tanda negatif. ${teksTandaDiabai(a, b)}` };
  if (v === n2 * n2) {
    return {
      kod: 'belumPunca',
      teks: lurus
        ? `${ditaip} ialah kuasa dua bagi jarak itu. Jarak ${arah} ialah beza antara dua nilai ${paksi} sahaja.`
        : `${ditaip} ialah ${dx}² + ${dy}², iaitu kuasa dua bagi jarak. Tinggal satu langkah: cari punca kuasa duanya.`,
    };
  }
  const d = Math.sqrt(n2);
  if (v === (d + 1) ** 2 || v === (d - 1) ** 2) {
    if (!lurus) return { kod: 'lebihSatu', teks: 'Jawapan tersasar satu unit. Semak semula kuasa dua, hasil tambah dan punca kuasa dua.' };
    return {
      kod: 'lebihSatu',
      teks: v > n2
        ? 'Terlebih satu unit. Kira ruang antara titik, bukan bilangan titik.'
        : 'Terkurang satu unit. Kira setiap ruang hingga sampai ke titik kedua, bukan titik di tengah sahaja.',
    };
  }
  if (!lurus && v === (dx + 1) ** 2 + (dy + 1) ** 2) {
    return { kod: 'lebihSatu', teks: 'Setiap perubahan terlebih satu unit. Kira ruang antara titik, bukan bilangan titik.' };
  }
  return {
    kod: 'salah',
    teks: lurus
      ? `Belum tepat. Jarak ${arah} ialah beza antara ${paksi} = ${fmtNombor(a[paksi])} dan ${paksi} = ${fmtNombor(b[paksi])}.`
      : `Belum tepat. Cari perubahan x dan perubahan y dahulu. ${PYTHAGORAS}`,
  };
}

const dalamKurungan = (n) => (n < 0 ? `(${fmtNombor(n)})` : fmtNombor(n));

function teksBeza(n) {
  if (n === 0) return 'nilai x sama dengan nilai y';
  return n > 0 ? `nilai y lebih ${n} daripada nilai x` : `nilai x lebih ${-n} daripada nilai y`;
}

const petunjukNilai = (k, lain) => ({
  benar: (c, p) => p[k] === c.n,
  teks: (c) => `Nilai ${k} ialah ${fmtNombor(c.n)}.`,
  sebab: (c, p) => (p[lain] === c.n
    ? `${fmtNombor(c.n)} ialah nilai ${lain} portal ini, bukan nilai ${k}. Nombor pertama ialah x, nombor kedua ialah y.`
    : `Nilai ${k} portal ini ialah ${fmtNombor(p[k])}, bukan ${fmtNombor(c.n)}.`),
});

const petunjukTanda = (k) => ({
  benar: (c, p) => p[k] * c.tanda > 0,
  teks: (c) => `Nilai ${k} ialah nombor ${tanda(c.tanda)}.`,
  sebab: (c, p) => (p[k] === 0
    ? `Nilai ${k} portal ini ialah 0, bukan positif dan bukan negatif.`
    : `Nilai ${k} portal ini ialah ${fmtNombor(p[k])}, iaitu ${tanda(p[k])}.`),
});

// Jarak dari paksi-x dibaca pada y, dan sebaliknya.
const petunjukJarakPaksi = (paksi, k) => ({
  benar: (c, p) => Math.abs(p[k]) === c.n,
  teks: (c) => `Jaraknya ${c.n} unit dari paksi-${paksi}.`,
  sebab: (c, p) => `Jarak dari paksi-${paksi} dilihat pada nilai ${k}. Portal ini ${Math.abs(p[k])} unit dari paksi-${paksi}.`,
});

const petunjukPantulan = (paksi, kekal, tukar) => ({
  benar: (c, p) => p[kekal] === c.titik[kekal] && p[tukar] === -c.titik[tukar],
  teks: (c) => `Imej bagi ${fmt(c.titik)} di bawah pantulan pada paksi-${paksi}.`,
  sebab: (c, p) => `${sama(p, c.titik) ? 'Ini titik asal, bukan imejnya. ' : ''}Pantulan pada paksi-${paksi} mengekalkan nilai ${kekal} dan menukar tanda nilai ${tukar}.`,
});

const HALA = {
  dx: (n) => `${Math.abs(n)} unit ke ${n < 0 ? 'kiri' : 'kanan'}`,
  dy: (n) => `${Math.abs(n)} unit ke ${n < 0 ? 'bawah' : 'atas'}`,
};

const PETUNJUK = {
  kuadran: {
    benar: (c, p) => kuadran(p) === c.kuadran,
    teks: (c) => `Terletak dalam Kuadran ${c.kuadran}.`,
    sebab: (c, p) => (kuadran(p)
      ? `Portal ini dalam Kuadran ${kuadran(p)}.`
      : 'Titik pada paksi tidak berada dalam mana-mana kuadran.'),
  },
  nilaiX: petunjukNilai('x', 'y'),
  nilaiY: petunjukNilai('y', 'x'),
  tandaX: petunjukTanda('x'),
  tandaY: petunjukTanda('y'),
  padaPaksi: {
    benar: (c, p) => p[c.paksi === 'x' ? 'y' : 'x'] === 0,
    teks: (c) => `Terletak pada paksi-${c.paksi}.`,
    sebab: (c, p) => {
      const k = c.paksi === 'x' ? 'y' : 'x';
      return `Pada paksi-${c.paksi}, nilai ${k} mesti 0. Nilai ${k} portal ini ialah ${fmtNombor(p[k])}.`;
    },
  },
  jarakPaksiX: petunjukJarakPaksi('x', 'y'),
  jarakPaksiY: petunjukJarakPaksi('y', 'x'),
  beza: {
    benar: (c, p) => p.y - p.x === c.n,
    teks: (c) => `N${teksBeza(c.n).slice(1)}.`,
    sebab: (c, p) => `Bagi portal ini, ${teksBeza(p.y - p.x)}.`,
  },
  hasilTambah: {
    benar: (c, p) => p.x + p.y === c.n,
    teks: (c) => `x + y = ${fmtNombor(c.n)}.`,
    sebab: (c, p) => `Bagi portal ini, x + y = ${fmtNombor(p.x)} + ${dalamKurungan(p.y)} = ${fmtNombor(p.x + p.y)}.`,
  },
  pantulanX: petunjukPantulan('x', 'x', 'y'),
  pantulanY: petunjukPantulan('y', 'y', 'x'),
  gerakan: {
    benar: (c, p) => p.x === c.dari.x + c.dx && p.y === c.dari.y + c.dy,
    teks: (c) => `Dari ${fmt(c.dari)}, gerak ${HALA.dx(c.dx)}, kemudian ${HALA.dy(c.dy)}.`,
    sebab: (c, p) => [['x', 'dx'], ['y', 'dy']]
      .filter(([k, d]) => p[k] !== c.dari[k] + c[d])
      .map(([k, d]) => `Gerak ${HALA[d](c[d])} bermaksud nilai ${k} ${c[d] < 0 ? 'berkurang' : 'bertambah'} ${Math.abs(c[d])}.`)
      .join(' '),
  },
};

/**
 * Petunjuk portal: kuadran {kuadran}, nilaiX/nilaiY/jarakPaksiX/jarakPaksiY {n}, tandaX/tandaY {tanda: 1|-1},
 * padaPaksi {paksi: 'x'|'y'}, beza {n} (y − x = n), hasilTambah {n}, pantulanX/pantulanY {titik}, gerakan {dari, dx, dy}.
 */
export const petunjukBenar = (c, p) => PETUNJUK[c.jenis].benar(c, p);

export const petunjukTeks = (c) => PETUNJUK[c.jenis].teks(c);

/** Petunjuk pertama yang tidak dipenuhi oleh portal p. `indeks` bermula dari 0, atau null jika betul. */
export function diagnosisPortal(p, { petunjuk }) {
  const indeks = petunjuk.findIndex((c) => !petunjukBenar(c, p));
  if (indeks < 0) return { kod: 'betul', indeks: null, teks: `Tepat! ${fmt(p)} memenuhi semua petunjuk.` };
  const c = petunjuk[indeks];
  return { kod: 'salah', indeks, teks: `${fmt(p)} tidak memenuhi petunjuk ${indeks + 1}. ${PETUNJUK[c.jenis].sebab(c, p)}` };
}

export function bintang(misi, { langkah, silap }) {
  if (TANPA_LANGKAH.has(misi.jenis)) {
    if (silap === 0) return 3;
    return silap <= 2 ? 2 : 1;
  }
  const min = langkahMinimum(misi);
  if (silap === 0 && langkah <= min) return 3;
  return silap <= 1 && langkah <= Math.ceil(1.5 * min) ? 2 : 1;
}

/** `bintangLama` 0 atau tiada bermaksud misi belum pernah selesai. */
export function xpMisi(misi, bintangBaharu, bintangLama) {
  if (!bintangLama) return 100 + 25 * bintangBaharu;
  return 20 + 25 * Math.max(0, bintangBaharu - bintangLama);
}

const GELARAN = [
  'Kadet Grid',
  'Peneroka Muda',
  'Penjejak Koordinat',
  'Pengembara Kuadran',
  'Jurupandu Grid',
  'Navigator Bintang',
  'Kapten Kuadran',
  'Laksamana Cartes',
];

export function levelDaripadaXp(xp) {
  let level = 1;
  let xpDalamLevel = xp;
  let xpPerluLevel = 150;
  while (xpDalamLevel >= xpPerluLevel) {
    xpDalamLevel -= xpPerluLevel;
    level += 1;
    xpPerluLevel += 50;
  }
  return { level, gelaran: GELARAN[Math.min(level, GELARAN.length) - 1], xpDalamLevel, xpPerluLevel };
}
