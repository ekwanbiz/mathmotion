import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  HAD, fmtNombor, fmt, sama, dalamHad, kuadran, namaLokasi, snap, laluan, garisLurusBersih,
  langkahMinimum, laluanBerbeza, bilanganLaluan, diagnosis, bintang, xpMisi, levelDaripadaXp,
  grafY, fmtPersamaan, contohGraf, jarakKuasaDua, fmtJarak, jawapanJarak, diagnosisJarak,
  petunjukBenar, petunjukTeks, diagnosisPortal,
} from '../src/logik.js';
import { MISI, ZON, bacaPeta, misiRawak } from '../src/misi.js';
import { createSimpanan, migrate } from '../src/simpanan.js';

const P = (x, y) => ({ x, y });
const misiZon = (zon) => MISI.filter((m) => m.zon === zon);
const GRID = misiZon('grid');
const TEKS_ROSAK = /undefined|null|NaN|-\d|\u2014/;
const semuaTitik = [];
for (let x = -HAD; x <= HAD; x += 1) for (let y = -HAD; y <= HAD; y += 1) semuaTitik.push(P(x, y));

function rngBenih(benih) { // mulberry32
  let a = benih;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Semakan bebas daripada logik.js: kembangkan set titik yang boleh dicapai selangkah demi selangkah.
function jarakBebas(dari, ke, halangan) {
  const tutup = (p) => halangan.some((h) => h.x === p.x && h.y === p.y);
  const pernah = new Set([`${dari.x}/${dari.y}`]);
  let hadapan = [dari];
  for (let n = 0; hadapan.length; n += 1) {
    if (hadapan.some((p) => p.x === ke.x && p.y === ke.y)) return n;
    hadapan = hadapan.flatMap((p) => [P(p.x + 1, p.y), P(p.x - 1, p.y), P(p.x, p.y + 1), P(p.x, p.y - 1)])
      .filter((p) => Math.max(Math.abs(p.x), Math.abs(p.y)) <= 6 && !tutup(p)
        && !pernah.has(`${p.x}/${p.y}`) && pernah.add(`${p.x}/${p.y}`));
  }
  return Infinity;
}

function susunan(arr) {
  return arr.length ? arr.flatMap((v, i) => susunan(arr.filter((_, j) => j !== i)).map((s) => [v, ...s])) : [[]];
}

function minBebas(m, halangan = m.halangan) {
  return Math.min(...susunan(m.sasaran).map((s) => {
    const henti = [m.mula, ...s, ...(m.destinasi ? [m.destinasi] : [])];
    return henti.slice(1).reduce((j, p, i) => j + jarakBebas(henti[i], p, halangan), 0);
  }));
}

function semakLangkah(dari, jalan, halangan = []) {
  let kini = dari;
  for (const p of jalan) {
    assert.equal(Math.abs(p.x - kini.x) + Math.abs(p.y - kini.y), 1, 'satu langkah grid sahaja');
    assert.ok(dalamHad(p) && !halangan.some((h) => sama(h, p)));
    kini = p;
  }
  return kini;
}

function semakMisi(m) {
  const titik = [m.mula, ...m.sasaran, ...(m.destinasi ? [m.destinasi] : []), ...m.halangan];
  assert.ok(titik.every((p) => dalamHad(p) && Number.isInteger(p.x) && Number.isInteger(p.y)));
  assert.ok(titik.every((p) => !Object.is(p.x, -0) && !Object.is(p.y, -0)));
  assert.equal(new Set(titik.map(fmt)).size, titik.length, `titik bertindih dalam ${m.id}`);
  assert.equal(m.modul, m.jenis === 'navigasi' ? 'NAVIGATOR' : 'HUNTER');
  assert.equal(m.destinasi !== null, m.jenis === 'navigasi');
  assert.ok(m.tajuk && m.arahan);
  assert.doesNotMatch(m.arahan, /undefined|null|NaN|-\d|\u2014/);
  if (m.jenis === 'letak') return;
  const min = langkahMinimum(m);
  assert.ok(Number.isFinite(min) && min > 0);
  assert.equal(min, minBebas(m));
  for (const p of [...m.sasaran, ...(m.destinasi ? [m.destinasi] : [])]) assert.ok(m.arahan.includes(fmt(p)));
  if (m.hadLangkah !== null) {
    assert.ok(m.hadLangkah >= min + 4);
    assert.ok(m.arahan.includes(`dalam ${m.hadLangkah} langkah`));
  }
}

// Setiap laluan sah, sampai dalam had, dan dua yang pertama berkongsi tidak lebih separuh langkah.
function semakPilihanLaluan(m) {
  const had = m.hadLangkah ?? Math.ceil(1.5 * langkahMinimum(m));
  const semua = laluanBerbeza(m);
  assert.ok(semua.length >= 2, `${m.id} hanya ada ${semua.length} laluan`);
  assert.equal(bilanganLaluan(m), semua.length);
  for (const jalan of semua) {
    assert.ok(jalan.length <= had);
    assert.ok(sama(semakLangkah(m.mula, jalan, m.halangan), m.destinasi));
    assert.ok(m.sasaran.every((s) => jalan.some((p) => sama(p, s))));
    assert.equal(jalan.findIndex((p) => sama(p, m.destinasi)), jalan.length - 1);
  }
  const [a, b] = semua;
  const langkah = (jalan) => new Set(jalan.map((p, i) => fmt(i ? jalan[i - 1] : m.mula) + fmt(p)));
  const dikongsi = [...langkah(b)].filter((l) => langkah(a).has(l)).length;
  assert.ok(dikongsi <= Math.min(a.length, b.length) / 2, `${m.id} berkongsi ${dikongsi} langkah`);
}

test('nombor dan koordinat menggunakan tanda tolak sebenar, tanpa sifar negatif', () => {
  assert.equal(fmtNombor(-3), '\u22123');
  assert.equal(fmtNombor(-0), '0');
  assert.equal(fmtNombor(6), '6');
  assert.equal(fmt(P(-3, 4)), '(\u22123, 4)');
  assert.equal(fmt(P(-0, -0)), '(0, 0)');
  assert.ok(sama(P(-0, 2), P(0, 2)));
});

test('kuadran dan sempadannya', () => {
  assert.deepEqual([P(1, 1), P(-1, 1), P(-1, -1), P(1, -1)].map(kuadran), ['I', 'II', 'III', 'IV']);
  for (const p of semuaTitik.filter((q) => q.x === 0 || q.y === 0)) assert.equal(kuadran(p), null);
  assert.equal(kuadran(P(-0, 3)), null);
  assert.equal(namaLokasi(P(-1, 1)), 'Kuadran II');
  assert.equal(namaLokasi(P(-6, 0)), 'Pada paksi-x');
  assert.equal(namaLokasi(P(0, 1)), 'Pada paksi-y');
  assert.equal(namaLokasi(P(0, -0)), 'Asalan');
});

test('snap ke titik terdekat, simetri pada .5 dan tidak keluar dari satah', () => {
  assert.deepEqual(snap(P(2.49, -2.49)), P(2, -2));
  assert.deepEqual(snap(P(2.5, -2.5)), P(3, -3));
  assert.deepEqual(snap(P(0.5, -0.5)), P(1, -1));
  assert.deepEqual(snap(P(6.49, -6.49)), P(6, -6));
  assert.deepEqual(snap(P(99, -99)), P(6, -6));
  for (const n of [-0, -0.2, -0.499]) {
    assert.ok(Object.is(snap(P(n, n)).x, 0));
    assert.ok(Object.is(snap(P(n, n)).y, 0));
  }
  for (const p of semuaTitik) assert.deepEqual(snap(P(p.x + 0.4, p.y - 0.4)), P(p.x || 0, p.y || 0));
});

test('laluan: x dahulu, terpendek, tidak menembusi halangan', () => {
  assert.deepEqual(laluan(P(0, 0), P(-2, 2)), [P(-1, 0), P(-2, 0), P(-2, 1), P(-2, 2)]);
  assert.deepEqual(laluan(P(1, 1), P(1, 1)), []);
  assert.equal(laluan(P(0, 0), P(7, 0)), null);
  assert.equal(laluan(P(0, 0), P(1, 0), [P(1, 0)]), null);
  assert.equal(laluan(P(6, 6), P(0, 0), [P(5, 6), P(6, 5)]), null);
  for (const p of semuaTitik) {
    const jalan = laluan(P(-3, 2), p);
    assert.equal(jalan.length, Math.abs(p.x + 3) + Math.abs(p.y - 2));
    semakLangkah(P(-3, 2), jalan);
  }
  const { halangan, mula } = MISI[10];
  for (const p of semuaTitik) {
    const jalan = laluan(mula, p, halangan);
    assert.equal(jalan?.length ?? Infinity, jarakBebas(mula, p, halangan));
    if (jalan) semakLangkah(mula, jalan, halangan);
  }
});

test('garis lurus bersih', () => {
  assert.equal(garisLurusBersih(P(-2, 1), P(4, 1), []), true);
  assert.equal(garisLurusBersih(P(3, 4), P(3, -4), [P(3, 0)]), false);
  assert.equal(garisLurusBersih(P(3, 4), P(3, 1), [P(3, 0)]), true);
  assert.equal(garisLurusBersih(P(3, 4), P(3, 0), [P(3, 0)]), false);
  assert.equal(garisLurusBersih(P(0, 0), P(1, 1), []), false);
  assert.equal(garisLurusBersih(P(1, 1), P(1, 1), []), false);
  assert.equal(garisLurusBersih(P(1, 1), P(7, 1), []), false);
});

test('bilangan laluan tidak tertipu oleh sebiji batu atau dinding yang rapat ke tepi', () => {
  const m = (halangan) => ({ jenis: 'navigasi', mula: P(-5, 0), destinasi: P(5, 0), sasaran: [], halangan, hadLangkah: null });
  const tegak = (dari, hingga) => Array.from({ length: hingga - dari + 1 }, (_, i) => P(0, dari + i));
  assert.equal(bilanganLaluan(m([])), 1);
  assert.equal(bilanganLaluan(m([P(0, 0)])), 1);
  assert.equal(bilanganLaluan(m(tegak(-6, 3))), 1);
  assert.equal(bilanganLaluan(m(tegak(-3, 3)), 18), 2);
  assert.equal(bilanganLaluan(m(tegak(-6, 6))), 0);
});

test('diagnosis mengenal pasti setiap punca', () => {
  const kes = [
    [P(3, 4), P(3, 4), 'betul'],
    [P(4, -3), P(-3, 4), 'tertukar'],
    [P(3, -3), P(-3, 3), 'tertukar'],
    [P(4, 0), P(0, 4), 'tertukar'],
    [P(3, 4), P(-3, 4), 'tandaX'],
    [P(-3, -4), P(-3, 4), 'tandaY'],
    [P(0, -4), P(0, 4), 'tandaY'],
    [P(3, 3), P(-3, 3), 'tandaX'],
    [P(3, -4), P(-3, 4), 'tandaXY'],
    [P(-3, -3), P(3, 3), 'tandaXY'],
    [P(-3, 1), P(-3, 4), 'xBetul'],
    [P(2, 4), P(-3, 4), 'yBetul'],
    [P(5, 5), P(-3, 4), 'jauh'],
    [P(0, 0), P(3, 4), 'jauh'],
  ];
  for (const [a, s, kod] of kes) assert.equal(diagnosis(a, s).kod, kod, `${fmt(a)} lawan ${fmt(s)}`);
});

test('teks diagnosis menyebut perkara yang benar', () => {
  assert.equal(diagnosis(P(4, -3), P(-3, 4)).teks,
    'Titik ini ialah (4, \u22123). Nilai x dan y tertukar. Nombor pertama ialah x, nombor kedua ialah y.');
  assert.match(diagnosis(P(3, -3), P(-3, 3)).teks, /tertukar.*yang negatif ialah x\./);
  assert.match(diagnosis(P(-3, 3), P(3, -3)).teks, /tertukar.*yang negatif ialah y\./);
  assert.match(diagnosis(P(4, 0), P(0, 4)).teks, /x ialah 0, jadi titik itu terletak pada paksi-y/);
  assert.match(diagnosis(P(3, 4), P(-3, 4)).teks, /x negatif berada di sebelah kiri/);
  assert.match(diagnosis(P(-3, 4), P(-3, -4)).teks, /y negatif berada di sebelah bawah/);
  assert.match(diagnosis(P(-3, 1), P(-3, 0)).teks, /y ialah 0, jadi titik itu terletak pada paksi-x/);
  assert.match(diagnosis(P(5, 5), P(-3, 4)).teks, /Kuadran II\./);
  assert.match(diagnosis(P(2, 1), P(3, 4)).teks, /Kuadran sudah betul/);

  for (const a of semuaTitik) {
    for (const s of semuaTitik) {
      const { kod, teks } = diagnosis(a, s);
      assert.equal(kod === 'betul', sama(a, s));
      assert.doesNotMatch(teks, /undefined|null|NaN|-\d|\u2014/);
      assert.ok(teks.length <= 170, teks);
      if (kod !== 'betul') assert.ok(teks.startsWith(`Titik ini ialah ${fmt(a)}.`));
      if (/tanda x terbalik/.test(teks)) assert.ok(a.x === -s.x && a.x !== 0);
      if (/tanda y terbalik/.test(teks)) assert.ok(a.y === -s.y && a.y !== 0);
      const disebut = teks.match(/di Kuadran (I|II|III|IV)\./);
      if (disebut) assert.equal(disebut[1], kuadran(s));
    }
  }
});

test('bintang tepat pada sempadan', () => {
  const m = { jenis: 'cari', mula: P(0, 0), sasaran: [P(4, 3)], destinasi: null, halangan: [] }; // min 7, had dua bintang 11
  const b = (langkah, silap) => bintang(m, { langkah, silap });
  assert.deepEqual([b(7, 0), b(8, 0), b(11, 0), b(12, 0), b(7, 1), b(11, 1), b(12, 1), b(7, 2)], [3, 2, 2, 1, 2, 2, 1, 1]);
  const l = (silap) => bintang(MISI[5], { langkah: 0, silap });
  assert.deepEqual([0, 1, 2, 3].map(l), [3, 2, 2, 1]);
});

test('XP misi dan level tepat pada ambang', () => {
  const m = MISI[0];
  assert.equal(xpMisi(m, 3, 0), 175);
  assert.equal(xpMisi(m, 1, undefined), 125);
  assert.equal(xpMisi(m, 3, 1), 70);
  assert.equal(xpMisi(m, 1, 3), 20);
  let ambang = 0;
  for (let n = 1; n <= 30; n += 1) {
    const perlu = 150 + 50 * (n - 1);
    const { gelaran, ...rekod } = levelDaripadaXp(ambang);
    assert.deepEqual(rekod, { level: n, xpDalamLevel: 0, xpPerluLevel: perlu });
    assert.ok(gelaran);
    ambang += perlu;
    assert.equal(levelDaripadaXp(ambang - 1).level, n);
    assert.equal(levelDaripadaXp(ambang - 1).xpDalamLevel, perlu - 1);
  }
});

test('12 misi Grid Island sah dan mengikut susunan', () => {
  assert.deepEqual(GRID.map((m) => m.id), Array.from({ length: 12 }, (_, i) => `g${i + 1}`));
  assert.deepEqual(GRID.map((m) => m.nombor), Array.from({ length: 12 }, (_, i) => i + 1));
  assert.deepEqual(GRID.map((m) => m.jenis),
    [...Array(5).fill('cari'), ...Array(2).fill('letak'), ...Array(5).fill('navigasi')]);
  GRID.forEach(semakMisi);
  ['I', 'II', 'III', 'IV', null].forEach((k, i) => assert.ok(GRID[i].sasaran.every((p) => kuadran(p) === k)));
  assert.ok(GRID[4].sasaran.some((p) => p.x === 0) && GRID[4].sasaran.some((p) => p.y === 0));
  assert.ok(GRID[6].sasaran.some((p) => GRID[6].sasaran.some((q) => p.x === q.y && p.y === q.x && !sama(p, q))));
  assert.deepEqual(GRID.slice(7).map((m) => m.hadLangkah !== null), [false, false, true, true, true]);
  assert.deepEqual(GRID.slice(7).map((m) => m.sasaran.length), [0, 0, 0, 1, 3]);
  assert.equal(new Set(GRID[11].sasaran.map(kuadran)).size, 3);
});

test('navigasi: dua laluan berbeza, dinding memaksa pusingan, gerbang tidak menghalang artifak', () => {
  for (const m of GRID.slice(7)) {
    semakPilihanLaluan(m);
    assert.ok(langkahMinimum(m) > minBebas(m, []), `${m.id}: dinding tidak memberi kesan`);
    const tanpaGerbang = { ...m, destinasi: null };
    const terbaik = Math.min(...laluanBerbeza(m).map((j) => j.length));
    assert.equal(terbaik, langkahMinimum(m));
    assert.equal(minBebas(tanpaGerbang), minBebas(tanpaGerbang, [...m.halangan, m.destinasi]));
  }
});

test('peta dibaca dengan x ke kanan dan y ke atas', () => {
  const kosong = '. . . . . . . . . . . . .';
  const peta = bacaPeta(['M . . . . . . . . . . . #', ...Array(11).fill(kosong), '* . . . . . . . . . . . G']);
  assert.deepEqual(peta, { mula: P(-6, 6), halangan: [P(6, 6)], sasaran: [P(-6, -6)], destinasi: P(6, -6) });
});

for (const jenis of ['cari', 'letak', 'navigasi']) {
  test(`500 misi rawak jenis ${jenis}`, () => {
    for (let benih = 0; benih < 500; benih += 1) {
      const m = misiRawak(rngBenih(benih), jenis);
      assert.equal(m.jenis, jenis);
      assert.match(m.id, /^r\d+$/);
      semakMisi(m);
      if (jenis === 'navigasi') semakPilihanLaluan(m);
    }
  });
}

test('misi rawak tanpa jenis menghasilkan semua jenis dan berulang dengan benih yang sama', () => {
  const rng = rngBenih(7);
  assert.equal(new Set(Array.from({ length: 80 }, () => misiRawak(rng).jenis)).size, 6);
  assert.deepEqual(misiRawak(rngBenih(3)), misiRawak(rngBenih(3)));
});

// ---------- Zon Graph Builder, Distance Mission dan Portal Coordinates ----------

const rawakBanyak = (jenis, n = 300) => Array.from({ length: n }, (_, benih) => misiRawak(rngBenih(benih), jenis));

function semakAsas(m) {
  const zon = ZON.find((z) => z.id === m.zon);
  assert.ok(zon.modul.includes(m.modul) && zon.jenis.includes(m.jenis));
  assert.ok(m.tajuk && m.arahan);
  assert.doesNotMatch(m.arahan, TEKS_ROSAK);
  assert.deepEqual([m.mula, m.sasaran, m.destinasi, m.halangan, m.hadLangkah], [P(0, 0), [], null, [], null]);
  assert.equal(langkahMinimum(m), 0);
  assert.deepEqual([0, 1, 2, 3].map((silap) => bintang(m, { langkah: 99, silap })), [3, 2, 2, 1]);
}

function semakTitik(titik) {
  for (const p of titik) {
    assert.ok(Number.isInteger(p.x) && Number.isInteger(p.y) && dalamHad(p), fmt(p));
    assert.ok(!Object.is(p.x, -0) && !Object.is(p.y, -0));
  }
  assert.equal(new Set(titik.map(fmt)).size, titik.length, 'titik bertindih');
}

test('zon: susunan, 36 misi, id, nombor dan jenis', () => {
  assert.deepEqual(ZON.map((z) => z.id), ['grid', 'graf', 'jarak', 'portal']);
  assert.ok(ZON.every((z) => z.nama && z.ringkas));
  assert.equal(MISI.length, 36);
  assert.equal(new Set(MISI.map((m) => m.id)).size, 36);
  for (const [zon, awalan, bil] of [['grid', 'g', 12], ['graf', 'b', 8], ['jarak', 'd', 8], ['portal', 'p', 8]]) {
    const senarai = misiZon(zon);
    assert.deepEqual(senarai.map((m) => m.id), Array.from({ length: bil }, (_, i) => `${awalan}${i + 1}`));
    assert.deepEqual(senarai.map((m) => m.nombor), Array.from({ length: bil }, (_, i) => i + 1));
    if (zon !== 'grid') senarai.forEach(semakAsas);
  }
  assert.deepEqual(MISI, [...MISI].sort((a, b) => ZON.findIndex((z) => z.id === a.zon) - ZON.findIndex((z) => z.id === b.zon)));
});

test('persamaan ditulis dengan betul', () => {
  const kes = [
    [0, 1, 2, 'y = x + 2'], [0, -2, 1, 'y = \u22122x + 1'], [0, 2, -1, 'y = 2x \u2212 1'], [0, -1, 0, 'y = \u2212x'],
    [1, 0, -4, 'y = x² \u2212 4'], [-1, 2, 0, 'y = \u2212x² + 2x'], [2, -1, 1, 'y = 2x² \u2212 x + 1'],
    [0, 0, -1, 'y = \u22121'], [0, 0, 1, 'y = 1'], [0, 0, 0, 'y = 0'],
  ];
  for (const [a, b, c, teks] of kes) assert.equal(fmtPersamaan({ a, b, c }), teks);
  assert.equal(grafY({ a: 2, b: -3, c: 1 }, -2), 15);
  assert.ok(Object.is(grafY({ a: 0, b: -2, c: 0 }, 0), 0));
});

// Nilaikan teks yang dilihat murid, bukan pekali dalam data.
function nilaiTeks(nama, x) {
  let y = 0;
  const sebutan = nama.replace('y = ', '').replaceAll('\u2212', '-').replaceAll(' ', '').match(/[+-]?[^+-]+/g);
  for (const s of sebutan) {
    const [, n, huruf] = s.match(/^([+-]?\d*)(x²|x)?$/);
    const pekali = n === '' || n === '+' ? 1 : n === '-' ? -1 : Number(n);
    y += pekali * (huruf === 'x²' ? x * x : huruf === 'x' ? x : 1);
  }
  return y;
}

function semakContoh(persamaan) {
  const s = contohGraf(persamaan);
  const y = (x) => persamaan.a * x * x + persamaan.b * x + persamaan.c;
  assert.ok(s.length >= 2);
  s.forEach((p, i) => {
    assert.ok(dalamHad(p), 'sampel keluar dari satah');
    assert.ok(Math.abs(p.y - y(p.x)) < 1e-9);
    if (i) assert.ok(p.x > s[i - 1].x && p.x - s[i - 1].x <= 0.125);
  });
  for (const [hujung, arah] of [[s[0], -1], [s.at(-1), 1]]) {
    assert.ok(Math.abs(hujung.x) === HAD || Math.abs(hujung.y) === HAD, 'hujung mesti pada sempadan');
    assert.ok(!dalamHad(P(hujung.x + arah * 1e-6, y(hujung.x + arah * 1e-6))), 'graf terpotong terlalu awal');
  }
  for (let x = -HAD; x <= HAD; x += 1) {
    if (dalamHad(P(x, y(x)))) assert.ok(s.some((p) => p.x === x && p.y === y(x)), `x = ${x} tiada dalam sampel`);
  }
}

const vektor = (p, q) => [q.x - p.x, q.y - p.y];
const silang = ([a, b], [c, d]) => a * d - b * c;
const titikDarab = ([a, b], [c, d]) => a * c + b * d;
const panjang2 = ([a, b]) => a * a + b * b;

function selari(t) {
  const [a, b, c, d] = t;
  const [ab, dc] = [vektor(a, b), vektor(d, c)];
  return ab[0] === dc[0] && ab[1] === dc[1] && silang(ab, vektor(b, c)) !== 0;
}
const semuaSisi = (t) => t.map((p, i) => vektor(p, t[(i + 1) % t.length]));

const SIFAT = { // nama bentuk mesti benar mengikut vektor sisi
  'Segi tiga sama kaki': (t) => new Set(semuaSisi(t).map(panjang2)).size === 2,
  'Segi tiga bersudut tegak': (t) => semuaSisi(t).some((u, i, s) => titikDarab(u, s[(i + 1) % 3]) === 0),
  'Segi empat selari': (t) => selari(t) && titikDarab(...semuaSisi(t)) !== 0,
  'Segi empat tepat': (t) => selari(t) && titikDarab(...semuaSisi(t)) === 0 && new Set(semuaSisi(t).map(panjang2)).size === 2,
  'Segi empat sama': (t) => selari(t) && titikDarab(...semuaSisi(t)) === 0 && new Set(semuaSisi(t).map(panjang2)).size === 1,
  'Anak panah': (t) => t.length === 7 && t.every((p) => t.some((q) => q.x === p.x && q.y === -p.y)),
};
const syaratUmum = { // syarat bagi bucu yang hilang: apa yang dijanjikan oleh namanya sahaja
  'Segi empat selari': selari,
  'Segi empat tepat': (t) => selari(t) && titikDarab(...semuaSisi(t)) === 0,
  'Segi empat sama': SIFAT['Segi empat sama'],
};

function bersilang([a, b], [c, d]) {
  const s = (p, q, r) => Math.sign(silang(vektor(p, q), vektor(p, r)));
  const pada = (p, q, r) => s(p, q, r) === 0 && titikDarab(vektor(r, p), vektor(r, q)) <= 0;
  return (s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0)
    || pada(a, b, c) || pada(a, b, d) || pada(c, d, a) || pada(c, d, b);
}

function semakGraf(m) {
  semakAsas(m);
  const g = m.graf;
  semakTitik(g.titik);
  if (g.persamaan) {
    assert.equal(g.tutup, false);
    assert.equal(g.bentuk, g.persamaan.a === 0 ? 'garis' : 'lengkung');
    assert.equal(g.nama, fmtPersamaan(g.persamaan));
    assert.ok(m.arahan.includes(g.nama));
    assert.ok(g.titik.length >= 4 && g.titik.length <= 7);
    g.titik.forEach((p, i) => {
      assert.equal(p.y, nilaiTeks(g.nama, p.x), `${g.nama} pada x = ${p.x}`);
      assert.equal(p.sembunyi, 'y');
      assert.equal(p.label, null);
      if (i) assert.equal(p.x, g.titik[i - 1].x + 1);
    });
    semakContoh(g.persamaan);
    return;
  }
  assert.deepEqual([g.bentuk, g.tutup], ['bentuk', true]);
  assert.equal(g.titik.map((t) => t.label).join(''), 'ABCDEFG'.slice(0, g.titik.length));
  const nama = g.nama.replace(/ [A-Z]+$/, '');
  assert.equal(g.nama, `${nama} ${g.titik.map((t) => t.label).join('')}`);
  assert.ok(SIFAT[nama](g.titik), `${m.id}: bukan ${nama}`);

  const sisi = g.titik.map((p, i) => [p, g.titik[(i + 1) % g.titik.length]]);
  sisi.forEach((s, i) => sisi.forEach((t, j) => {
    const berjiran = Math.abs(i - j) === 1 || Math.abs(i - j) === sisi.length - 1;
    if (j > i && !berjiran) assert.ok(!bersilang(s, t), 'sisi bersilang');
    if (j === (i + 1) % sisi.length) assert.notEqual(silang(vektor(...s), vektor(...t)), 0, 'bucu leper');
  }));

  const hilang = g.titik.filter((t) => t.sembunyi);
  assert.ok(hilang.length <= 1);
  for (const t of hilang) {
    assert.equal(t.sembunyi, 'xy');
    assert.equal(t.label, 'D');
    assert.ok(m.arahan.startsWith(`ABCD ialah ${nama.toLowerCase()}. Cari koordinat D`));
    assert.ok(!m.arahan.includes(fmt(t)), 'arahan membocorkan jawapan');
    const mungkin = semuaTitik.filter((d) => syaratUmum[nama]([...g.titik.slice(0, 3), d]));
    assert.deepEqual(mungkin.map(fmt), [fmt(t)]);
  }
}

test('contohGraf dipotong tepat pada sempadan satah', () => {
  for (let b = -4; b <= 4; b += 1) for (let c = -5; c <= 5; c += 1) semakContoh({ a: 0, b, c });
  for (const a of [1, -1, 2]) for (let c = -5; c <= 5; c += 1) semakContoh({ a, b: 0, c });
  assert.deepEqual(contohGraf({ a: 0, b: 0, c: 9 }), []);
  assert.deepEqual([contohGraf({ a: 0, b: -2, c: 1 })[0], contohGraf({ a: 0, b: -2, c: 1 }).at(-1)], [P(-2.5, 6), P(3.5, -6)]);
  assert.deepEqual([contohGraf({ a: 0, b: 1, c: 0 })[0], contohGraf({ a: 0, b: 1, c: 0 }).at(-1)], [P(-6, -6), P(6, 6)]);
});

test('misi graf: persamaan, sifat bentuk dan bucu yang hilang', () => {
  const graf = misiZon('graf');
  graf.forEach(semakGraf);
  assert.deepEqual(graf.map((m) => m.graf.bentuk), [...Array(5).fill('bentuk'), 'garis', 'garis', 'lengkung']);
  assert.deepEqual(graf.map((m) => m.graf.titik.some((t) => t.sembunyi === 'xy')), [false, false, false, false, true, false, false, false]);
  assert.equal(new Set(graf[1].graf.titik.map(kuadran)).size, 4);
  assert.deepEqual(['I', 'II', 'III', 'IV'].filter((k) => !graf[3].graf.titik.some((p) => kuadran(p) === k)), []);
  assert.deepEqual(graf.slice(5).map((m) => m.graf.nama), ['y = x + 2', 'y = \u22122x + 1', 'y = x² \u2212 4']);
  const contoh = graf[5].arahan.match(/apabila x = (\d+), y = \d+ \+ 2 = (\d+)/);
  assert.equal(nilaiTeks(graf[5].graf.nama, Number(contoh[1])), Number(contoh[2]));
  assert.ok(!graf[5].graf.titik.some((t) => t.x === Number(contoh[1])));
});

test('jarak ditulis dan dibaca dengan tepat', () => {
  assert.deepEqual([0, 1, 25, 169, 288, 13, 20].map(fmtJarak), ['0', '1', '5', '13', '√288', '√13', '√20']);
  assert.equal(jawapanJarak({ akar: false, nilai: '5' }), 25);
  assert.equal(jawapanJarak({ akar: true, nilai: '13' }), 13);
  assert.equal(jawapanJarak({ akar: true, nilai: 25 }), 25);
  assert.equal(jawapanJarak({ akar: false, nilai: '0' }), 0);
  for (const nilai of ['', null, undefined, '-5', '1.5', 'a']) assert.equal(jawapanJarak({ akar: false, nilai }), null);
});

test('diagnosis jarak: setiap punca dan pertindihannya', () => {
  const nombor = (n) => ({ akar: false, nilai: String(n) });
  const punca = (n) => ({ akar: true, nilai: String(n) });
  const condong = [P(1, 1), P(4, 5)]; // 3, 4, 5
  const silangPaksi = [P(-3, 1), P(3, 5)]; // 6 dan 4; tanpa tanda 0 dan 4
  const kes = [
    [nombor(5), condong, 'betul'], [punca(25), condong, 'betul'],
    [nombor(7), condong, 'tambahKaki'], [nombor(3), condong, 'satuKaki'],
    [nombor(4), condong, 'satuKaki'], // juga 5 − 1
    [nombor(6), condong, 'lebihSatu'], [nombor(25), condong, 'belumPunca'], [nombor(9), condong, 'salah'],
    [punca(41), condong, 'lebihSatu'], // (3 + 1)² + (4 + 1)²
    [punca(52), silangPaksi, 'betul'], [nombor(52), silangPaksi, 'belumPunca'],
    [nombor(4), silangPaksi, 'satuKaki'], // juga tanda diabaikan
    [nombor(6), silangPaksi, 'satuKaki'],
    [punca(13), [P(-1, -2), P(3, 5)], 'tandaDiabai'], // beza tanpa tanda 2 dan 3
    [nombor(0), [P(-3, -4), P(3, 4)], 'tandaDiabai'],
    [nombor(2), [P(0, 0), P(1, 1)], 'tambahKaki'], // juga 1² + 1²
    [nombor(1), [P(0, 0), P(1, 1)], 'satuKaki'],
    [nombor(5), [P(0, 0), P(2, 3)], 'tambahKaki'], // juga setiap perubahan + 1
    [nombor(7), [P(-3, 2), P(4, 2)], 'betul'], [nombor(1), [P(-3, 2), P(4, 2)], 'tandaDiabai'],
    [nombor(8), [P(-3, 2), P(4, 2)], 'lebihSatu'], [nombor(6), [P(-3, 2), P(4, 2)], 'lebihSatu'],
    [nombor(49), [P(-3, 2), P(4, 2)], 'belumPunca'], [punca(7), [P(-3, 2), P(4, 2)], 'salah'],
    [nombor(0), [P(-4, 1), P(4, 1)], 'tandaDiabai'],
    [nombor(''), condong, 'salah'],
  ];
  for (const [j, [a, b], kod] of kes) {
    const label = `${j.akar ? '√' : ''}${j.nilai} bagi ${fmt(a)} ${fmt(b)}`;
    assert.equal(diagnosisJarak(j, { a, b }).kod, kod, label);
    assert.equal(diagnosisJarak(j, { a: b, b: a }).kod, kod, `${label}, terbalik`);
    if (j.nilai) assert.deepEqual(diagnosisJarak(jawapanJarak(j), { a, b }), diagnosisJarak(j, { a, b }));
  }
  assert.equal(diagnosisJarak(nombor(5), { a: P(1, 1), b: P(4, 5) }).teks, 'Tepat! √(3² + 4²) = √25 = 5 unit.');
  assert.equal(diagnosisJarak(punca(13), { a: P(1, 2), b: P(3, 5) }).teks, 'Tepat! √(2² + 3²) = √13 unit.');
  assert.equal(diagnosisJarak(nombor(7), { a: P(-3, 2), b: P(4, 2) }).teks, 'Tepat! Dari x = \u22123 ke x = 4 ialah 7 unit.');
  assert.match(diagnosisJarak(nombor(4), { a: P(-3, 1), b: P(3, 5) }).teks, /^4 ialah perubahan y sahaja\. x = \u22123 dan x = 3 berada di sebelah bertentangan paksi-y/);
  assert.match(diagnosisJarak(nombor(1), { a: P(2, -3), b: P(2, 4) }).teks, /y = \u22123 dan y = 4 berada di sebelah bertentangan paksi-x/);
});

test('diagnosis jarak: kod dan teks benar bagi semua pasangan titik dan jawapan', () => {
  const jawapan = [];
  for (let n = 0; n <= 30; n += 1) jawapan.push({ akar: false, nilai: n }, { akar: true, nilai: n });
  for (const a of semuaTitik.filter((_, i) => i % 3 === 0)) {
    for (const b of semuaTitik.filter((q) => !sama(q, a))) {
      const [dx, dy] = [Math.abs(a.x - b.x), Math.abs(a.y - b.y)];
      const d = Math.hypot(dx, dy);
      const tanpaTanda = Math.hypot(Math.abs(a.x) - Math.abs(b.x), Math.abs(a.y) - Math.abs(b.y));
      const hampir = (p, q) => Math.abs(p - q) < 1e-9;
      assert.ok(hampir(jarakKuasaDua(a, b), dx * dx + dy * dy));
      for (const j of [...jawapan, { akar: false, nilai: jarakKuasaDua(a, b) }]) {
        const n = j.akar ? Math.sqrt(j.nilai) : j.nilai;
        const { kod, teks } = diagnosisJarak(j, { a, b });
        const ringkas = `${kod} ${j.akar ? '√' : ''}${j.nilai} ${fmt(a)} ${fmt(b)}: ${teks}`;
        assert.equal(kod === 'betul', hampir(n, d), ringkas);
        if (kod === 'tambahKaki') assert.ok(dx && dy && hampir(n, dx + dy), ringkas);
        if (kod === 'satuKaki') assert.ok(dx && dy && (hampir(n, dx) || hampir(n, dy)), ringkas);
        if (kod === 'tandaDiabai') assert.ok(hampir(n, tanpaTanda), ringkas);
        if (kod === 'belumPunca') assert.ok(hampir(n, d * d), ringkas);
        if (kod === 'lebihSatu') assert.ok(hampir(Math.abs(n - d), 1) || hampir(n, Math.hypot(dx + 1, dy + 1)), ringkas);
        if (/perubahan x sahaja/.test(teks)) assert.ok(hampir(n, dx), ringkas);
        if (/perubahan y sahaja/.test(teks)) assert.ok(hampir(n, dy), ringkas);
        if (/bertentangan paksi-y/.test(teks)) assert.ok(a.x * b.x < 0, ringkas);
        if (/bertentangan paksi-x/.test(teks)) assert.ok(a.y * b.y < 0, ringkas);
        if (kod === 'salah') {
          for (const punca of [tanpaTanda, d * d, d + 1, d - 1]) assert.ok(!hampir(n, punca), ringkas);
        }
        assert.ok(!TEKS_ROSAK.test(teks) && teks.length <= 220, ringkas);
      }
    }
  }
});

function semakJarak(m) {
  semakAsas(m);
  assert.equal(m.soalan.length, 3);
  for (const { a, b, nampak } of m.soalan) {
    semakTitik([a, b]);
    assert.equal(typeof nampak, 'boolean');
    const n2 = jarakKuasaDua(a, b);
    const teks = fmtJarak(n2);
    const jawapan = { akar: teks.startsWith('√'), nilai: teks.replace('√', '') };
    assert.ok(jawapan.nilai.length <= 3);
    assert.equal(diagnosisJarak(jawapan, { a, b }).kod, 'betul');
  }
}

test('misi jarak mengikut jenis yang dijanjikan', () => {
  const jarak = misiZon('jarak');
  jarak.forEach(semakJarak);
  const kaki = (i) => jarak[i].soalan.map(({ a, b }) => [Math.abs(a.x - b.x), Math.abs(a.y - b.y)]);
  const merentas = ({ a, b }) => a.x * b.x < 0 || a.y * b.y < 0;
  assert.ok(kaki(0).every(([, dy]) => dy === 0) && kaki(1).every(([dx]) => dx === 0));
  assert.ok(![...jarak[0].soalan, ...jarak[1].soalan].some((s) => s.a.x * s.b.x < 0 || s.a.y * s.b.y < 0));
  for (const i of [2, 3]) {
    assert.ok(kaki(i).every(([dx, dy]) => (dx === 0) !== (dy === 0)));
    assert.ok(jarak[i].soalan.every(merentas));
  }
  const tripel = (i) => kaki(i).map((k) => [...k].sort((p, q) => p - q).join());
  assert.deepEqual(tripel(4), ['3,4', '3,4', '6,8']);
  assert.deepEqual(tripel(5), ['6,8', '5,12', '6,8']);
  assert.ok(kaki(6).some(([dx]) => dx === 0) && kaki(6).some(([, dy]) => dy === 0) && kaki(6).some(([dx, dy]) => dx && dy));
  assert.ok(jarak[7].soalan.every(({ a, b }) => fmtJarak(jarakKuasaDua(a, b)).startsWith('√')));
  assert.deepEqual(jarak.map((m) => m.soalan.map((s) => s.nampak).join()),
    [...Array(3).fill('true,true,true'), 'false,false,false', 'true,true,true', ...Array(2).fill('false,false,false'), 'true,false,false']);
});

// Tafsir semula ayat petunjuk yang dibaca murid, tanpa melihat datanya.
const nom = (s) => Number(s.replace('\u2212', '-'));
const N = '(\u2212?\\d+)';
const BACA = [
  ['Terletak dalam Kuadran (I|II|III|IV)\\.', ([k], p) => ({ I: p.x > 0 && p.y > 0, II: p.x < 0 && p.y > 0, III: p.x < 0 && p.y < 0, IV: p.x > 0 && p.y < 0 })[k]],
  [`Nilai (x|y) ialah ${N}\\.`, ([k, n], p) => p[k] === nom(n)],
  ['Nilai (x|y) ialah nombor (positif|negatif)\\.', ([k, t], p) => (t === 'positif' ? p[k] > 0 : p[k] < 0)],
  ['Terletak pada paksi-(x|y)\\.', ([k], p) => (k === 'x' ? p.y === 0 : p.x === 0)],
  ['Jaraknya (\\d+) unit dari paksi-(x|y)\\.', ([n, k], p) => Math.abs(k === 'x' ? p.y : p.x) === Number(n)],
  ['Nilai (x|y) lebih (\\d+) daripada nilai (x|y)\\.', ([k, n, l], p) => k !== l && p[k] === p[l] + Number(n)],
  ['Nilai x sama dengan nilai y\\.', (_, p) => p.x === p.y],
  [`x \\+ y = ${N}\\.`, ([n], p) => p.x + p.y === nom(n)],
  [`Imej bagi \\(${N}, ${N}\\) di bawah pantulan pada paksi-(x|y)\\.`, ([x, y, k], p) => (k === 'x'
    ? p.x === nom(x) && p.y === 0 - nom(y) : p.x === 0 - nom(x) && p.y === nom(y))],
  [`Dari \\(${N}, ${N}\\), gerak (\\d+) unit ke (kiri|kanan), kemudian (\\d+) unit ke (atas|bawah)\\.`,
    ([x, y, dx, h, dy, v], p) => p.x === nom(x) + (h === 'kanan' ? 1 : -1) * dx && p.y === nom(y) + (v === 'atas' ? 1 : -1) * dy],
].map(([corak, uji]) => [new RegExp(`^${corak}$`), uji]);

function bacaPetunjuk(teks, p) {
  const padan = BACA.filter(([corak]) => corak.test(teks));
  assert.equal(padan.length, 1, `ayat tidak difahami: ${teks}`);
  return padan[0][1](teks.match(padan[0][0]).slice(1), p);
}

function semakPortal(m) {
  semakAsas(m);
  assert.equal(m.pusingan.length, 3);
  let berdiri = m.mula;
  for (const pusingan of m.pusingan) {
    const { portal, petunjuk, jawapan } = pusingan;
    semakTitik(portal);
    assert.ok(portal.length >= 5 && portal.length <= 7);
    assert.ok(!portal.some((p) => sama(p, berdiri)), 'portal di bawah kaki penjelajah');
    const teks = petunjuk.map(petunjukTeks);
    teks.forEach((t) => assert.doesNotMatch(t, TEKS_ROSAK));
    for (const p of semuaTitik) petunjuk.forEach((c, i) => assert.equal(petunjukBenar(c, p), bacaPetunjuk(teks[i], p), `${teks[i]} ${fmt(p)}`));

    const lulus = (senarai) => portal.filter((p) => senarai.every((t) => bacaPetunjuk(t, p)));
    assert.deepEqual(lulus(teks), [jawapan]);
    teks.forEach((t, i) => {
      assert.ok(lulus([t]).length < portal.length);
      assert.ok(lulus(teks.filter((_, j) => j !== i)).length > 1, `petunjuk berlebihan: ${t}`);
    });
    // Sekurang-kurangnya satu umpan ialah kesilapan biasa: tertukar, salah tanda, atau tersalah arah gerakan.
    const { x, y } = jawapan;
    const g = petunjuk.find((c) => c.jenis === 'gerakan');
    const salahGerak = g ? [P(g.dari.x - g.dx, y), P(x, g.dari.y - g.dy), P(g.dari.x + g.dy, g.dari.y + g.dx), P(g.dari.x, y), P(x, g.dari.y)] : [];
    assert.ok(portal.some((p) => !sama(p, jawapan)
      && (salahGerak.some((q) => sama(p, q)) || [`${Math.abs(x)},${Math.abs(y)}`, `${Math.abs(y)},${Math.abs(x)}`].includes(`${Math.abs(p.x)},${Math.abs(p.y)}`))));

    for (const p of portal) {
      const d = diagnosisPortal(p, pusingan);
      const pertama = teks.findIndex((t) => !bacaPetunjuk(t, p));
      assert.deepEqual([d.kod, d.indeks], pertama < 0 ? ['betul', null] : ['salah', pertama]);
      assert.doesNotMatch(d.teks, TEKS_ROSAK);
      if (pertama >= 0) {
        assert.ok(d.teks.startsWith(`${fmt(p)} tidak memenuhi petunjuk ${pertama + 1}. `) && d.teks.length <= 190, d.teks);
        assert.ok(!d.teks.includes(fmt(jawapan)), 'diagnosis membocorkan jawapan');
      }
    }
    berdiri = jawapan;
  }
}

test('misi portal: tepat satu jawapan, setiap petunjuk perlu, ayat sepadan dengan data', () => {
  const portal = misiZon('portal');
  portal.forEach(semakPortal);
  const jenis = new Set(portal.flatMap((m) => m.pusingan.flatMap((r) => r.petunjuk.map((c) => c.jenis))));
  assert.equal(jenis.size, 13);
});

test('diagnosis portal menerangkan sebab yang benar', () => {
  const sebab = (petunjuk, p) => diagnosisPortal(p, { petunjuk: [petunjuk] }).teks.replace(/^.*?petunjuk 1\. /, '');
  const { teks, kod } = diagnosisPortal(P(2, 3), { petunjuk: [{ jenis: 'nilaiX', n: 2 }] });
  assert.deepEqual([teks, kod], ['Tepat! (2, 3) memenuhi semua petunjuk.', 'betul']);
  assert.match(sebab({ jenis: 'nilaiX', n: 3 }, P(2, 3)), /^3 ialah nilai y portal ini, bukan nilai x\./);
  assert.equal(sebab({ jenis: 'nilaiY', n: -3 }, P(2, 3)), 'Nilai y portal ini ialah 3, bukan \u22123.');
  assert.match(sebab({ jenis: 'kuadran', kuadran: 'I' }, P(0, 3)), /tidak berada dalam mana-mana kuadran/);
  assert.match(sebab({ jenis: 'tandaX', tanda: 1 }, P(0, 3)), /bukan positif dan bukan negatif/);
  assert.match(sebab({ jenis: 'padaPaksi', paksi: 'x' }, P(0, 3)), /nilai y mesti 0\. Nilai y portal ini ialah 3/);
  assert.match(sebab({ jenis: 'jarakPaksiX', n: 2 }, P(2, -3)), /nilai y\. Portal ini 3 unit dari paksi-x/);
  assert.equal(sebab({ jenis: 'beza', n: 3 }, P(5, 2)), 'Bagi portal ini, nilai x lebih 3 daripada nilai y.');
  assert.equal(sebab({ jenis: 'beza', n: 3 }, P(2, 2)), 'Bagi portal ini, nilai x sama dengan nilai y.');
  assert.equal(sebab({ jenis: 'hasilTambah', n: 1 }, P(-3, -4)), 'Bagi portal ini, x + y = \u22123 + (\u22124) = \u22127.');
  assert.match(sebab({ jenis: 'pantulanX', titik: P(3, 2) }, P(3, 2)), /^Ini titik asal, bukan imejnya\. .*mengekalkan nilai x dan menukar tanda nilai y/);
  const gerak = { jenis: 'gerakan', dari: P(1, -2), dx: -3, dy: 4 };
  assert.equal(sebab(gerak, P(4, 2)), 'Gerak 3 unit ke kiri bermaksud nilai x berkurang 3.');
  assert.equal(sebab(gerak, P(-2, -6)), 'Gerak 4 unit ke atas bermaksud nilai y bertambah 4.');
});

test('300 misi rawak bagi setiap jenis baharu', () => {
  for (const [jenis, semak] of [['graf', semakGraf], ['jarak', semakJarak], ['portal', semakPortal]]) {
    const semua = rawakBanyak(jenis);
    for (const m of semua) {
      assert.equal(m.jenis, jenis);
      assert.match(m.id, /^r\d+$/);
      assert.equal(m.nombor, null);
      semak(m);
    }
    assert.deepEqual(misiRawak(rngBenih(5), jenis), semua[5]);
  }
  const graf = rawakBanyak('graf');
  assert.deepEqual(new Set(graf.map((m) => m.graf.bentuk)), new Set(['bentuk', 'garis', 'lengkung']));
  assert.ok(graf.some((m) => m.graf.titik.some((t) => t.sembunyi === 'xy')));
  const petunjuk = rawakBanyak('portal').flatMap((m) => m.pusingan.flatMap((r) => r.petunjuk.map((c) => c.jenis)));
  assert.equal(new Set(petunjuk).size, 13);
});

const LALAI = { versi: 1, xp: 0, misi: {}, bunyi: true, tutorial: false };

function storanPalsu(isi) {
  const peta = new Map(isi === undefined ? [] : [['coordinateWorld', isi]]);
  return {
    getItem: (k) => peta.get(k) ?? null,
    setItem: (k, v) => { peta.set(k, v); },
    removeItem: (k) => { peta.delete(k); },
  };
}

test('simpanan: simpan, muat, padam', () => {
  const s = createSimpanan(storanPalsu());
  assert.deepEqual(s.muat(), LALAI);
  const data = { versi: 1, xp: 300, misi: { g1: { bintang: 3 } }, bunyi: false, tutorial: true };
  assert.equal(s.simpan(data), true);
  assert.deepEqual(s.muat(), data);
  s.padam();
  assert.deepEqual(s.muat(), LALAI);
});

test('simpanan: data rosak dibaiki', () => {
  for (const isi of ['', '{', 'null', '[]', '42', '"x"', '{"misi":[],"xp":"9"}', '{"misi":null,"xp":-5}']) {
    assert.deepEqual(createSimpanan(storanPalsu(isi)).muat(), LALAI, isi);
  }
  assert.deepEqual(
    migrate({
      versi: 9, xp: 'rosak', bunyi: 'ya', tutorial: 1,
      misi: { g1: { bintang: 3 }, g2: { bintang: 7 }, g3: { bintang: 0 }, g4: { bintang: 1.5 }, g5: null, '../': { bintang: 2 } },
    }),
    { ...LALAI, xp: 350, misi: { g1: { bintang: 3 }, g2: { bintang: 3 } } },
  );
  assert.deepEqual(migrate(JSON.parse('{"misi":{"__proto__":{"bintang":3}}}')), LALAI);
  assert.equal(migrate({ xp: 12.9 }).xp, 12);
  assert.equal(migrate({ xp: Infinity }).xp, 0);
});

test('simpanan: storan disekat atau penuh tidak menghilangkan kemajuan sesi', () => {
  const baling = () => { throw new Error('SecurityError'); };
  const penuh = { ...storanPalsu('{"xp":10}'), setItem: baling, removeItem: baling };
  for (const storan of [null, { getItem: baling, setItem: baling, removeItem: baling }, penuh]) {
    const s = createSimpanan(storan);
    assert.equal(s.simpan({ ...LALAI, xp: 175 }), false);
    assert.equal(s.muat().xp, 175);
    s.padam();
    assert.deepEqual(s.muat(), LALAI);
  }
});
