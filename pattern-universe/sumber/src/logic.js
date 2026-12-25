// Logik matematik PATTERN UNIVERSE. Modul ES tulen: tiada DOM, tiada Math.random.

export const COLORS = [
  { id: 0, nama: 'ungu', hex: '#a855f7' },
  { id: 1, nama: 'hijau', hex: '#10b981' },
  { id: 2, nama: 'biru muda', hex: '#67e8f9' },
  { id: 3, nama: 'emas', hex: '#fbbf24' },
];
export const SHAPES = [
  { id: 0, nama: 'sfera' },
  { id: 1, nama: 'kubus' },
  { id: 2, nama: 'piramid' },
  { id: 3, nama: 'prisma heksagon' },
  { id: 4, nama: 'bintang' },
];
export const TYPES = ['kristal', 'bunga', 'arca'];

// ---------- alat rawak dan nombor ----------
export function makeRng(seed) {
  let a = seed >>> 0; // mulberry32
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rint = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
const pick = (r, list) => list[rint(r, 0, list.length - 1)];
const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
function shuffle(r, list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rint(r, 0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const pickBlanks = (r, lo, hi, k) => shuffle(r, range(lo, hi)).slice(0, k).sort((a, b) => a - b);
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const lcm = (a, b) => (a * b) / gcd(a, b);
const mod360 = (x) => ((x % 360) + 360) % 360;
const dan = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} dan ${list.at(-1)}`);

// Ulang cubaan sehingga teka-teki memenuhi syarat keunikan.
function until(make, ok) {
  for (let i = 0; i < 5000; i++) {
    const x = make();
    if (ok(x)) return x;
  }
  throw new Error('Penjana gagal mencari teka-teki yang unik');
}

export function generate(type, level, rng) {
  const make = { kristal: genKristal, bunga: genBunga, arca: genArca }[type];
  if (!make || ![1, 2, 3].includes(level)) throw new Error(`Teka-teki tidak dikenali: ${type} tahap ${level}`);
  return make(level, rng);
}

// ---------- 1. Laluan Kristal ----------
const ATTRS = ['color', 'shape', 'size'];
const UNITS = { 1: ['0'], 2: ['01'], 3: ['012', '001', '011'], 4: ['0011', '0012', '0102', '0112', '0123'] };
// [tempoh warna, tempoh bentuk, tempoh saiz]; yang diulang dalam senarai lebih kerap muncul
const T2_PERIODS = [[2, 3, 1], [3, 2, 1], [2, 3, 1], [3, 2, 1], [2, 4, 1], [4, 2, 1], [3, 4, 1], [4, 3, 1]];
const T3_PERIODS = [[2, 3, 2], [3, 2, 2], [2, 2, 3], [3, 3, 2], [2, 3, 3], [3, 2, 3], [4, 2, 2], [2, 4, 2], [4, 2, 3], [2, 4, 3]];

const VALUES = { color: [0, 1, 2, 3], shape: [0, 1, 2, 3, 4], size: [0, 1] };
const sameCrystal = (a, b) => ATTRS.every((k) => a[k] === b[k]);
const NAMA_SAIZ = ['kecil', 'besar'];
const namaNilai = (attr, v) => (attr === 'color' ? COLORS[v].nama : attr === 'shape' ? SHAPES[v].nama : NAMA_SAIZ[v]);
const namaKristal = (c) => `${SHAPES[c.shape].nama} ${COLORS[c.color].nama}`;
const NAMA_ATTR = { color: 'Warna', shape: 'Bentuk', size: 'Saiz' };

// Semua tempoh q <= n/2 yang serasi dengan nilai kelihatan mesti memberi nilai sebenar di setiap kosong.
function attrForced(vals, blanks) {
  const n = vals.length;
  for (let q = 1; q <= n >> 1; q++) {
    const unit = Array(q).fill(null);
    let fits = true;
    vals.forEach((v, i) => {
      if (blanks.includes(i)) return;
      if (unit[i % q] === null) unit[i % q] = v;
      else if (unit[i % q] !== v) fits = false;
    });
    if (fits && blanks.some((b) => unit[b % q] !== vals[b])) return false;
  }
  return true;
}

function genKristal(level, r) {
  const { seq, blanks, periods } = until(() => {
    let per, units;
    if (level === 1) {
      // satu unit: warna dan bentuk bergerak bersama
      const u = pick(r, ['01', '012', '001', '011']);
      per = [u.length, u.length, 1];
      units = [u, u, '0'];
    } else {
      per = pick(r, level === 2 ? T2_PERIODS : T3_PERIODS);
      units = per.map((p, i) => pick(r, i === 2 ? UNITS[p].filter((u) => !u.includes('2')) : UNITS[p]));
    }
    const n = rint(r, Math.max(8, 2 * Math.max(...per)), 12);
    const vals = ATTRS.map((k, i) => {
      const v = k === 'size' && per[i] === 1 ? [1] : shuffle(r, VALUES[k]);
      return range(0, n - 1).map((j) => v[+units[i][j % per[i]]]);
    });
    const k = level === 1 ? rint(r, 1, 2) : level;
    return {
      seq: range(0, n - 1).map((j) => ({ shape: vals[1][j], color: vals[0][j], size: vals[2][j] })),
      blanks: pickBlanks(r, Math.max(...per), n - 1, k), // ulangan pertama sentiasa kelihatan
      periods: { shape: per[1], color: per[0], size: per[2] },
    };
  }, (p) => ATTRS.every((k) => attrForced(p.seq.map((c) => c[k]), p.blanks)
    // sekurang-kurangnya dua kristal selepas unit pertama mesti kelihatan sebagai bukti ulangan
    && p.seq.filter((_, i) => i >= p.periods[k] && !p.blanks.includes(i)).length >= 2));

  const period = ATTRS.reduce((m, k) => lcm(m, periods[k]), 1);
  const p = { type: 'kristal', level, seq, blanks, tray: buatDulang(level, seq, blanks, r), period, periods };
  return Object.assign(p, teksKristal(p));
}

// Jawapan + pengganggu yang berbeza satu ciri sahaja daripada suatu jawapan (nilai diambil daripada pola itu).
function buatDulang(level, seq, blanks, r) {
  const answers = blanks.map((b) => seq[b]);
  const used = (k) => [...new Set(seq.map((c) => c[k]))];
  const near = [];
  for (const a of answers) for (const k of ATTRS) for (const v of used(k)) near.push({ ...a, [k]: v });
  const tray = [...answers];
  for (const c of [...shuffle(r, near), ...shuffle(r, seq)]) {
    if (tray.length >= level + 3) break;
    if (!tray.some((t) => sameCrystal(t, c))) tray.push(c);
  }
  return shuffle(r, tray).map((c) => ({ ...c }));
}

function teksKristal({ level, seq, blanks, period, periods }) {
  const pos = blanks.at(-1) + 1;
  const baki = (q) => pos % q;
  const tempat = (q) => baki(q) || q;
  if (level === 1) {
    const unit = seq.slice(0, period).map(namaKristal);
    const sama = baki(period)
      ? `Bakinya ${baki(period)}, jadi kristal ini sama dengan kristal ke-${baki(period)} dalam unit`
      : `Bakinya 0, jadi kristal ini sama dengan kristal terakhir dalam unit`;
    return {
      hints: [
        'Ikut nombor 1, 2, 3 di sepanjang laluan. Cari kumpulan kristal yang muncul semula dalam susunan yang sama.',
        `Unit berulang ada ${period} kristal. Unit kedua bermula di kedudukan ${period + 1}.`,
      ],
      explain: {
        tajuk: `Unit berulang: ${period} kristal`,
        teks: `Unit yang berulang ialah ${dan(unit)}. Panjang unit ini ${period} kristal. Untuk mencari kristal di kedudukan ${pos}, bahagikan ${pos} dengan ${period}. ${sama}, iaitu ${namaKristal(seq[pos - 1])}.`,
        rumus: `${pos} = ${period} × ${Math.floor(pos / period)} + ${baki(period)}`,
      },
    };
  }
  const aktif = ATTRS.filter((k) => periods[k] > 1);
  const nama = aktif.map((k) => NAMA_ATTR[k].toLowerCase());
  const tempoh = aktif.map((k) => `${NAMA_ATTR[k]} berulang setiap ${periods[k]} kristal.`);
  const unit = aktif.map((k) => `${NAMA_ATTR[k]} berulang setiap ${periods[k]} kristal: ${seq.slice(0, periods[k]).map((c) => namaNilai(k, c[k])).join(', ')}.`);
  const kira = aktif.map((k) => `${NAMA_ATTR[k]}: ${pos} ÷ ${periods[k]} berbaki ${baki(periods[k])}, jadi ambil yang ke-${tempat(periods[k])}, iaitu ${namaNilai(k, seq[pos - 1][k])}.`);
  const nota0 = aktif.some((k) => !baki(periods[k])) ? ' Baki 0 bermaksud kristal terakhir dalam unit.' : '';
  const qs = aktif.map((k) => periods[k]);
  return {
    hints: [
      `Jangan lihat semuanya serentak. Ikut ${nama[0]} sahaja di sepanjang laluan, kemudian ${dan(nama.slice(1))}.`,
      `${tempoh.join(' ')} Cari setiap ciri secara berasingan, kemudian gabungkan.`,
    ],
    explain: {
      tajuk: level === 2 ? 'Dua pola dalam satu laluan' : 'Tiga pola dalam satu laluan',
      teks: `${unit.join(' ')} Untuk kedudukan ${pos}, kira setiap ciri. ${kira.join(' ')}${nota0} Gandaan sepunya terkecil (GSTK) bagi ${dan(qs)} ialah ${period}, jadi gabungan ${dan(nama)} berulang setiap ${period} kristal.`,
      rumus: `GSTK(${qs.join(', ')}) = ${period}`,
    },
  };
}

export function checkKristal(p, idx, crystal) {
  return !!crystal && p.blanks.includes(idx) && sameCrystal(p.seq[idx], crystal);
}

// ---------- 2. Bunga Berkembang ----------
const [KANAN, ATAS, KIRI, BAWAH] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const SERONG = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
const blok = (w, h) => range(0, h - 1).flatMap((y) => range(0, w - 1).map((x) => [x, y]));
const linear = (k, c) => `${k}n${c ? (c > 0 ? ` + ${c}` : ` − ${-c}`) : ''}`.replace(/^1n/, 'n');

// Petak asal + hujung yang memanjang 1 petak setiap peringkat: b + k(n − 1)
function lengan(nama, base, tips) {
  const [b, k] = [base.length, tips.length];
  const asal = b === 1 ? '1 petak asal' : `${b} petak asal`;
  return {
    nama,
    cells: (n) => [...base, ...tips.flatMap(([[x, y], [dx, dy]]) => range(1, 3).slice(0, n - 1).map((i) => [x + dx * i, y + dy * i]))],
    nth: (n) => b + k * (n - 1),
    tambah: k === 1 ? 'Setiap peringkat menambah 1 petak pada hujung yang sama.' : `Ada ${k} lengan. Setiap peringkat menambah 1 petak di hujung setiap lengan.`,
    sebab: `Mulakan dengan ${asal}. Pada peringkat n, ${k === 1 ? 'hujungnya' : `setiap satu daripada ${k} lengan`} sudah bertambah n − 1 petak.`,
    rumus: `${b} + ${k === 1 ? '' : k}(n − 1) = ${linear(k, b - k)}`,
  };
}
const pusat = (nama, dirs) => lengan(nama, [[0, 0]], dirs.map((d) => [[0, 0], d]));
const jalur = (k) => ({
  nama: `Jalur ${k} petak`,
  cells: (n) => blok(n, k),
  nth: (n) => k * n,
  tambah: `Setiap peringkat menambah satu jalur yang ada ${k} petak.`,
  sebab: `Peringkat n ada n jalur, dan setiap jalur ada ${k} petak.`,
  rumus: `${k} × n = ${k}n`,
});

const BUNGA = {
  1: [
    pusat('Garis lurus', [KANAN, KIRI]),
    pusat('Bentuk L', [KANAN, ATAS]),
    pusat('Bentuk V', [SERONG[0], SERONG[1]]),
    lengan('Garis memanjang', blok(3, 1), [[[2, 0], KANAN]]),
    lengan('Bentuk L besar', [[0, 0], [1, 0], [0, 1]], [[[1, 0], KANAN], [[0, 1], ATAS]]),
    lengan('Bentuk U', blok(3, 1), [[[0, 0], ATAS], [[2, 0], ATAS]]),
    jalur(2),
    {
      nama: 'Tangga',
      cells: (n) => range(0, 3).slice(0, n).flatMap((i) => (i ? [[i, i - 1], [i, i]] : [[0, 0]])),
      nth: (n) => 2 * n - 1,
      tambah: 'Setiap peringkat menambah satu anak tangga yang ada 2 petak.',
      sebab: 'Mulakan dengan 1 petak asal. Pada peringkat n, sudah ada n − 1 anak tangga, setiap satu 2 petak.',
      rumus: '1 + 2(n − 1) = 2n − 1',
    },
  ],
  2: [
    pusat('Salib', [KANAN, ATAS, KIRI, BAWAH]),
    pusat('Pangkah', SERONG),
    pusat('Bentuk T', [KANAN, KIRI, BAWAH]),
    pusat('Bentuk Y', [SERONG[0], SERONG[1], BAWAH]),
    pusat('Kipas', [KANAN, KIRI, ATAS, SERONG[0], SERONG[1]]),
    pusat('Bintang lapan lengan', [KANAN, ATAS, KIRI, BAWAH, ...SERONG]),
    lengan('Bentuk H', blok(3, 1), [[[0, 0], ATAS], [[0, 0], BAWAH], [[2, 0], ATAS], [[2, 0], BAWAH]]),
    jalur(3),
    jalur(4),
    {
      nama: 'Sikat',
      cells: (n) => range(0, 3).slice(0, n).flatMap((i) => [...(i ? [[2 * i - 1, 0]] : []), [2 * i, 0], [2 * i, 1], [2 * i, 2]]),
      nth: (n) => 4 * n - 1,
      tambah: 'Setiap peringkat menambah 1 petak penyambung dan satu gigi sikat yang ada 3 petak.',
      sebab: 'Mulakan dengan satu gigi, iaitu 3 petak. Pada peringkat n, sudah ditambah n − 1 kumpulan, setiap satu 4 petak.',
      rumus: '3 + 4(n − 1) = 4n − 1',
    },
  ],
  3: [
    {
      nama: 'Segi empat sama', cells: (n) => blok(n, n), nth: (n) => n * n,
      tambah: 'Setiap bentuk ialah segi empat sama. Satu lajur dan satu baris baharu membalut dua sisinya.',
      sebab: 'Peringkat n ada n baris, dan setiap baris ada n petak.',
      rumus: 'n × n = n²', kira: (n) => `${n} × ${n}`,
    },
    {
      nama: 'Segi empat sama besar', cells: (n) => blok(n + 1, n + 1), nth: (n) => (n + 1) ** 2,
      tambah: 'Setiap bentuk ialah segi empat sama. Panjang sisinya 1 lebih daripada nombor peringkat.',
      sebab: 'Peringkat n ada n + 1 baris, dan setiap baris ada n + 1 petak.',
      rumus: '(n + 1) × (n + 1) = (n + 1)²', kira: (n) => `${n + 1} × ${n + 1}`,
    },
    {
      nama: 'Segi tiga', cells: (n) => blok(n, n).filter(([x, y]) => x + y < n), nth: (n) => (n * (n + 1)) / 2,
      tambah: 'Setiap peringkat menambah satu barisan serong. Barisan baharu ada 1 petak lebih daripada barisan sebelumnya.',
      sebab: 'Peringkat n ada barisan serong 1, 2, 3 hingga n petak. Dua segi tiga yang sama boleh dicantum menjadi segi empat tepat n × (n + 1), jadi bahagikan dengan 2.',
      rumus: '1 + 2 + ... + n = n(n + 1)/2', kira: (n) => `${n} × ${n + 1} ÷ 2`,
    },
    {
      nama: 'Segi empat tepat', cells: (n) => blok(n + 1, n), nth: (n) => n * (n + 1),
      tambah: 'Setiap bentuk ialah segi empat tepat. Sisi panjangnya 1 petak lebih daripada sisi pendek.',
      sebab: 'Pada peringkat n, sisi pendek ada n petak dan sisi panjang ada n + 1 petak.',
      rumus: 'n × (n + 1) = n(n + 1)', kira: (n) => `${n} × ${n + 1}`,
    },
    {
      nama: 'Segi empat tepat panjang', cells: (n) => blok(n + 2, n), nth: (n) => n * (n + 2),
      tambah: 'Setiap bentuk ialah segi empat tepat. Sisi panjangnya 2 petak lebih daripada sisi pendek.',
      sebab: 'Pada peringkat n, sisi pendek ada n petak dan sisi panjang ada n + 2 petak.',
      rumus: 'n × (n + 2) = n(n + 2)', kira: (n) => `${n} × ${n + 2}`,
    },
    {
      nama: 'Piramid nombor ganjil', cells: (n) => range(0, n - 1).flatMap((i) => range(-i, i).map((x) => [x, -i])), nth: (n) => n * n,
      tambah: 'Setiap peringkat menambah satu barisan. Barisan baharu ada 2 petak lebih daripada barisan sebelumnya.',
      sebab: 'Barisan piramid ada 1, 3, 5 dan seterusnya. Jumlah n nombor ganjil yang pertama ialah n².',
      rumus: '1 + 3 + ... + (2n − 1) = n²', kira: (n) => `${n} × ${n}`,
    },
    {
      nama: 'Berlian', cells: (n) => blok(7, 7).map(([x, y]) => [x - 3, y - 3]).filter(([x, y]) => Math.abs(x) + Math.abs(y) < n), nth: (n) => n * n + (n - 1) ** 2,
      tambah: 'Setiap peringkat menambah satu lapisan yang mengelilingi seluruh berlian.',
      sebab: 'Warnakan petak berlian berselang-seli seperti papan catur. Satu warna ada n² petak dan satu lagi ada (n − 1)² petak.',
      rumus: 'n² + (n − 1)² = 2n² − 2n + 1', kira: (n) => `${n * n} + ${(n - 1) ** 2}`,
    },
    {
      nama: 'Tangga bertingkat', cells: (n) => blok(5, 4).filter(([x, y]) => y < n && x < y + 2), nth: (n) => (n * (n + 3)) / 2,
      tambah: 'Setiap peringkat menambah satu barisan. Barisan baharu ada 1 petak lebih daripada barisan sebelumnya.',
      sebab: 'Barisan pada peringkat n ada 2, 3 hingga n + 1 petak. Dua bentuk yang sama boleh dicantum menjadi segi empat tepat n × (n + 3), jadi bahagikan dengan 2.',
      rumus: '2 + 3 + ... + (n + 1) = n(n + 3)/2', kira: (n) => `${n} × ${n + 3} ÷ 2`,
    },
  ],
};

function genBunga(level, r) {
  const f = pick(r, BUNGA[level]);
  const t = rint(r, 0, 7); // pusingan dan pantulan
  const putar = ([x, y]) => {
    if (t & 1) x = -x;
    if (t & 2) y = -y;
    return t & 4 ? [y, x] : [x, y];
  };
  const raw = range(1, 4).map((n) => f.cells(n).map(putar));
  // grid lebih besar daripada bentuk apabila muat, supaya grid tidak mendedahkan jawapan
  const [gx, gy] = [0, 1].map((i) => {
    const v = raw[3].map((c) => c[i]);
    const min = Math.min(...v), len = Math.max(...v) - min + 1;
    const size = rint(r, Math.min(7, Math.max(4, len + 1)), Math.min(7, Math.max(5, len + 2)));
    return { size, geser: rint(r, 0, size - len) - min };
  });
  const [s1, s2, s3, s4] = raw.map((cs) => cs.map(([x, y]) => [x + gx.geser, y + gy.geser]));
  const counts = range(1, 4).map(f.nth);
  const beza = [1, 2, 3].map((i) => counts[i] - counts[i - 1]);
  const m = level === 3 ? rint(r, 6, 12) : null;
  const tetap = level < 3;
  return {
    type: 'bunga', level,
    stages: [s1, s2, s3],
    target: { n: 4, cells: s4 },
    grid: { w: gx.size, h: gy.size },
    given: s3.map((c) => [...c]),
    counts,
    nth: f.nth,
    predict: m && { n: m, answer: f.nth(m) },
    hints: [
      `Bilangan petak ialah ${dan(counts.slice(0, 3))}. Bandingkan setiap peringkat dengan peringkat sebelumnya. Di mana petak baharu muncul?`,
      `${f.tambah} ${tetap ? `Bezanya sentiasa ${beza[0]} petak.` : `Bezanya ${beza[0]}, kemudian ${beza[1]}, jadi beza itu turut membesar.`}`,
    ],
    explain: {
      tajuk: tetap ? `${f.nama}: tambah ${beza[0]} setiap peringkat` : `${f.nama}: beza yang membesar`,
      teks: `Jujukan bilangan petak ialah ${counts.join(', ')}. ${tetap ? `Beza sepunya ialah ${beza[0]}.` : `Bezanya ${dan(beza)}. Beza ini tidak tetap.`} ${f.sebab}${m ? ` Pada peringkat ${m}, bilangan petak ialah ${f.kira(m)} = ${f.nth(m)}.` : ' Rumus ini memberi sebutan ke-n.'}`,
      rumus: f.rumus,
    },
  };
}

export function checkBunga(p, cells) {
  const key = (c) => `${c[0]},${c[1]}`;
  const want = new Set(p.target.cells.map(key));
  const have = new Map(cells.map((c) => [key(c), c]));
  const missing = p.target.cells.filter((c) => !have.has(key(c)));
  const extra = [...have].filter(([k]) => !want.has(k)).map(([, c]) => c);
  return { ok: !missing.length && !extra.length, missing, extra };
}
export function checkPredict(p, number) {
  return !!p.predict && Number(number) === p.predict.answer;
}

// ---------- 3. Arca Berputar ----------
// Peraturan gelang: pusingan pertama s, kemudian setiap pusingan bertambah d (d = 0 bermaksud pusingan tetap).
const sudut = ({ a, s, d }, i) => mod360(a + s * i + (d * i * (i - 1)) / 2);

// Tepat satu (s, d) dalam gandaan snap (modulo 360) serasi dengan arca kelihatan.
function ruleUnique(vals, blanks, snap) {
  const lihat = range(0, vals.length - 1).filter((i) => !blanks.includes(i));
  let jumpa = 0;
  for (let s = 0; s < 360; s += snap)
    for (let d = 0; d < 360; d += snap)
      if (lihat.every((i) => sudut({ a: vals[0], s, d }, i) === vals[i])) jumpa++;
  // pola gandaan (s, 2s, 4s...) juga munasabah bagi murid, jadi ia tidak boleh memberi jawapan lain
  for (let s = snap; s < 360; s += snap) for (const t of [s, -s]) {
    const g = vals.map((_, i) => (((vals[0] + t * (2 ** i - 1)) % 360) + 360) % 360);
    if (lihat.every((i) => g[i] === vals[i]) && blanks.some((b) => g[b] !== vals[b])) return false;
  }
  return jumpa === 1;
}

function genArca(level, r) {
  const p = until(() => {
    let snap = 45, n = rint(r, 5, 7);
    const arah = () => pick(r, [1, -1]);
    const mula = () => snap * rint(r, 0, 360 / snap - 1);
    const rings = [];
    if (level === 1) rings.push({ a: mula(), s: pick(r, [45, 90]), d: 0 });
    else if (level === 3 && r() < 0.45) {
      // pusingan membesar; pusingan terbesar tidak melebihi 180°
      const [s, d, maks] = pick(r, [[30, 30, 7], [60, 30, 6], [45, 45, 5]]);
      snap = s === 45 ? 45 : 30;
      n = rint(r, 5, maks);
      const t = arah();
      rings.push({ a: mula(), s: s * t, d: d * t });
    } else {
      snap = pick(r, [30, 45]);
      const besar = shuffle(r, snap === 30 ? [30, 60, 120, 150] : [45, 90, 135]);
      for (let i = 0; i < level - 1; i++) rings.push({ a: mula(), s: besar[i] * arah(), d: 0 });
    }
    // arca pertama sentiasa kelihatan
    return { snap, n, rings, blanks: pickBlanks(r, 1, n - 1, level === 1 ? 1 : 2) };
  }, (x) => x.rings.every((g) => (!g.d || range(3, x.n - 1).some((i) => !x.blanks.includes(i))) && ruleUnique(range(0, x.n - 1).map((i) => sudut(g, i)), x.blanks, x.snap)));

  const { snap, n, rings, blanks } = p;
  // satu orientasi awal yang salah bagi semua arca kosong, pada setiap gelang
  const mulaSalah = (g) => pick(r, range(0, 360 / snap - 1).map((k) => k * snap).filter((x) => blanks.every((b) => sudut(g, b) !== x)));
  const [luar, dalam] = rings;
  return {
    type: 'arca', level,
    items: range(0, n - 1).map((i) => ({ outer: sudut(luar, i), inner: dalam ? sudut(dalam, i) : null })),
    blanks, snap,
    start: { outer: mulaSalah(luar), inner: dalam ? mulaSalah(dalam) : null },
    rule: { outer: namaPeraturan(luar), inner: dalam ? namaPeraturan(dalam) : null },
    ...teksArca(rings, blanks, n),
  };
}

const tanda = (x) => `${x < 0 ? '−' : '+'}${Math.abs(x)}°`;
const arahTeks = (x) => (x < 0 ? 'lawan arah jam' : 'ikut arah jam');
const langkah = ({ s, d }, k) => range(0, k - 1).map((i) => s + d * i);
const namaPeraturan = (g) => (g.d ? `${langkah(g, 3).map(tanda).join(', ')}, ...` : tanda(g.s));

// "45° + 3 × 90° = 315°", dengan pelarasan 360° jika perlu
function kiraSudut(g, i) {
  const op = g.s < 0 ? '−' : '+';
  const tambah = g.d ? langkah(g, i).map((x) => `${op} ${Math.abs(x)}°`).join(' ') : `${op} ${i} × ${Math.abs(g.s)}°`;
  const total = g.a + g.s * i + (g.d * i * (i - 1)) / 2;
  const teks = (x) => `${x < 0 ? '−' : ''}${Math.abs(x)}°`;
  const akhir = mod360(total);
  const k = Math.abs(total - akhir) / 360;
  const laras = k ? `, ${teks(total)} ${total < 0 ? '+' : '−'} ${k > 1 ? `${k} × ` : ''}360° = ${akhir}°` : '';
  return `${g.a}° ${tambah} = ${teks(total)}${laras}`;
}

function teksArca(rings, blanks, n) {
  const [g, dalam] = rings;
  const b = blanks.at(-1);
  const i = range(0, n - 2).find((k) => !blanks.includes(k) && !blanks.includes(k + 1));
  const pasangan = `arca ke-${i + 1} dan arca ke-${i + 2}`;
  const pusing = (x) => `${Math.abs(x.s)}° ${arahTeks(x.s)}`;
  const rumus = dalam ? `Luar: ${kiraSudut(g, b)}; Dalam: ${kiraSudut(dalam, b)}` : kiraSudut(g, b);
  const nota = rumus.includes('360°') ? ' Satu pusingan lengkap ialah 360°, jadi menambah atau menolak 360° tidak mengubah arah penunjuk.' : '';
  if (dalam) return {
    hints: [
      `Gelang luar dan gelang dalam ada peraturan sendiri. Lihat gelang luar dahulu pada ${pasangan}. Kemudian lihat gelang dalam.`,
      `Dari satu arca ke arca seterusnya, gelang luar berpusing ${pusing(g)}. Gelang dalam berpusing ${pusing(dalam)}.`,
    ],
    explain: {
      tajuk: 'Dua gelang, dua peraturan',
      teks: `Gelang luar bermula pada ${g.a}° dan berpusing ${pusing(g)} setiap kali. Gelang dalam bermula pada ${dalam.a}° dan berpusing ${pusing(dalam)} setiap kali. Untuk arca ke-${b + 1}, setiap gelang sudah berpusing ${b} kali.${nota}`,
      rumus,
    },
  };
  if (g.d) return {
    hints: [
      'Ukur pusingan antara arca yang bersebelahan. Adakah saiz pusingan itu sama setiap kali?',
      `Semua pusingan ${arahTeks(g.s)}. Pusingan pertama ${Math.abs(g.s)}°, dan setiap pusingan berikutnya ${Math.abs(g.d)}° lebih besar daripada yang sebelumnya.`,
    ],
    explain: {
      tajuk: `Pusingan bertambah ${Math.abs(g.d)}° setiap kali`,
      teks: `Arca pertama menunjuk ke ${g.a}°. Pusingan berikutnya ialah ${dan(langkah(g, n - 1).map((x) => `${Math.abs(x)}°`))}, semuanya ${arahTeks(g.s)}. Sudut arca membentuk pola yang bezanya berubah. Untuk arca ke-${b + 1}, kira semua ${b} pusingan sebelum arca itu.${nota}`,
      rumus,
    },
  };
  return {
    hints: [
      `Lihat arah penunjuk pada ${pasangan}. Berapa darjah ia berpusing, dan ke arah mana?`,
      `Setiap arca berpusing ${pusing(g)} daripada arca sebelumnya. Mulakan dari arca yang paling dekat dengan arca kosong.`,
    ],
    explain: {
      tajuk: `Pusingan tetap ${Math.abs(g.s)}°`,
      teks: `Arca pertama menunjuk ke ${g.a}°. Setiap arca seterusnya berpusing ${pusing(g)}. Untuk sampai ke arca ke-${b + 1}, pusingan ini berlaku ${b} kali.${nota}`,
      rumus,
    },
  };
}

export function checkArca(p, idx, { outer, inner } = {}) {
  if (!p.blanks.includes(idx)) return false;
  const it = p.items[idx];
  const sama = (a, b) => typeof a === 'number' && mod360(a) === b;
  return sama(outer, it.outer) && (it.inner === null || sama(inner, it.inner));
}

// ---------- Skor ----------
const bil = (x) => (Number.isFinite(x) && x > 0 ? Math.floor(x) : 0);

export function xpFor(level, mistakes, hintsUsed) {
  const penuh = [20, 35, 50][level - 1] ?? 20;
  return Math.max(penuh * 0.4, penuh - 4 * bil(mistakes) - 5 * bil(hintsUsed));
}
export function starsFor(mistakes, hintsUsed) {
  const x = bil(mistakes) + bil(hintsUsed);
  return x === 0 ? 3 : x <= 2 ? 2 : 1;
}
const RANKS = [
  ['Benih Rimba', 0], ['Tunas Hijau', 60], ['Anak Pokok', 150], ['Penjejak Rimba', 300],
  ['Penjaga Kristal', 500], ['Pemeta Hutan', 800], ['Pohon Agung', 1200],
];
export function rankFor(xp) {
  const i = RANKS.findLastIndex(([, min]) => bil(xp) >= min);
  return { lv: i + 1, nama: RANKS[i][0], min: RANKS[i][1], next: RANKS[i + 1]?.[1] ?? null };
}

// ---------- Simpanan ----------
export const newSave = () => ({
  v: 1, xp: 0, best: { kristal: [0, 0, 0], bunga: [0, 0, 0], arca: [0, 0, 0] }, plays: 0, lencana: [], sound: true,
});
const siap = (type) => (s) => s.best[type].every((x) => x > 0);
export const LENCANA = [
  { id: 'kristal', nama: 'Penjejak Kristal', syarat: 'Siapkan ketiga-tiga tahap Laluan Kristal.', uji: siap('kristal') },
  { id: 'bunga', nama: 'Tukang Kebun', syarat: 'Siapkan ketiga-tiga tahap Bunga Berkembang.', uji: siap('bunga') },
  { id: 'arca', nama: 'Pemutar Arca', syarat: 'Siapkan ketiga-tiga tahap Arca Berputar.', uji: siap('arca') },
  { id: 'cemerlang3', nama: 'Mata Tajam', syarat: 'Dapatkan 3 bintang pada mana-mana Tahap 3.', uji: (s) => TYPES.some((t) => s.best[t][2] === 3) },
  { id: 'taman', nama: 'Penjaga Taman', syarat: 'Siapkan semua 9 tahap dalam Pattern Garden.', uji: (s) => TYPES.every((t) => siap(t)(s)) },
  { id: 'sempurna', nama: 'Taman Bercahaya', syarat: 'Dapatkan 3 bintang pada semua 9 tahap.', uji: (s) => TYPES.every((t) => s.best[t].every((x) => x === 3)) },
];

export function migrate(any) {
  const s = newSave();
  if (!any || typeof any !== 'object') return s;
  s.xp = bil(any.xp);
  s.plays = bil(any.plays);
  if (typeof any.sound === 'boolean') s.sound = any.sound;
  for (const t of TYPES) s.best[t] = s.best[t].map((_, i) => Math.min(3, bil(any.best?.[t]?.[i])));
  if (Array.isArray(any.lencana)) s.lencana = LENCANA.map((l) => l.id).filter((id) => any.lencana.includes(id));
  return s;
}

export function record(save, type, level, { stars, xp }) {
  const s = migrate(save); // salinan baharu
  s.xp += bil(xp);
  s.plays += 1;
  if (TYPES.includes(type) && [1, 2, 3].includes(level)) s.best[type][level - 1] = Math.max(s.best[type][level - 1], Math.min(3, bil(stars)));
  for (const l of LENCANA) if (!s.lencana.includes(l.id) && l.uji(s)) s.lencana.push(l.id);
  return s;
}
