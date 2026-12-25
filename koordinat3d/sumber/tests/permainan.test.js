import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createPermainan } from '../src/permainan.js';
import { createSimpanan } from '../src/simpanan.js';
import { MISI, ZON } from '../src/misi.js';
import {
  HAD, diagnosis, diagnosisJarak, diagnosisPortal, fmt, fmtJarak, garisLurusBersih, jarakKuasaDua, laluan,
  langkahMinimum, levelDaripadaXp, sama,
} from '../src/logik.js';

const SKALA = 20;
const px = (p) => [p.x * SKALA, -p.y * SKALA];
const tenang = () => new Promise((r) => setImmediate(r));

// Dunia palsu. `manual`: animasi menunggu lepas(), seperti bingkai sebenar.
function duniaPalsu(manual) {
  const log = [];
  const menunggu = [];
  const segera = ['pasangMisi', 'sorot', 'kutip', 'bukaGerbang', 'suarLetak', 'suarBuangSemua', 'geser', 'zum',
    'setPandangan', 'pusatkan', 'ikut', 'setMod', 'setTema', 'titikPlot', 'garisPlot', 'garisSementara', 'lokasi',
    'garisJarak', 'portalSet', 'portalTanda', 'letakPenjelajah'];
  const lambat = ['gerakPenjelajah', 'langgar', 'imbas', 'dedahObjek', 'raikan', 'isiBentuk', 'lukisGraf',
    'luncurPenjelajah', 'masukPortal'];
  const d = {
    log,
    menunggu,
    bilang: (nama) => log.filter((l) => l[0] === nama).length,
    akhir: (nama) => log.findLast((l) => l[0] === nama)?.slice(1),
    async lepas() {
      menunggu.splice(0).forEach((r) => r());
      await tenang();
    },
    skrinKeKoordinat: (x, y) => (Math.abs(x) > 1000 ? null : { x: x / SKALA, y: -y / SKALA }),
    koordinatKeSkrin: (x, y) => ({ px: x * SKALA, py: -y * SKALA }),
  };
  for (const n of segera) d[n] = (...a) => { log.push([n, ...a]); };
  for (const n of lambat) {
    d[n] = (...a) => {
      log.push([n, ...a]);
      return manual ? new Promise((r) => { menunggu.push(r); }) : Promise.resolve();
    };
  }
  return d;
}

function storanPalsu(data) {
  const peta = new Map(data ? [['coordinateWorld', JSON.stringify(data)]] : []);
  return {
    getItem: (k) => peta.get(k) ?? null,
    setItem: (k, v) => peta.set(k, v),
    removeItem: (k) => peta.delete(k),
    baca: () => JSON.parse(peta.get('coordinateWorld')),
  };
}

const semuaSelesai = (bintang = 1) => ({
  versi: 1, xp: 1000, misi: Object.fromEntries(MISI.map((m) => [m.id, { bintang }])), bunyi: true, tutorial: true,
});

function sedia({ manual = false, data = semuaSelesai(), rng } = {}) {
  const dunia = duniaPalsu(manual);
  const mesej = [];
  const bunyiMain = [];
  const kiraan = { papar: 0, tutorial: 0 };
  const storan = storanPalsu(data);
  const permainan = createPermainan({
    dunia,
    ui: {
      papar: (k) => { kiraan.papar += 1; kiraan.akhir = k; },
      mesej: (m) => mesej.push(m),
      tunjukTutorial: () => { kiraan.tutorial += 1; },
    },
    simpanan: createSimpanan(storan),
    bunyi: { main: (n) => bunyiMain.push(n), setHidup: (v) => bunyiMain.push(v) },
    rng,
  });
  return { dunia, mesej, bunyiMain, kiraan, storan, aksi: permainan.aksi, k: permainan.keadaan };
}

const misiJenis = (jenis, syarat = () => true) => MISI.find((m) => m.jenis === jenis && syarat(m));
const CARI = misiJenis('cari', (m) => m.sasaran.length > 1);
const LETAK = misiJenis('letak');
const NAVI = misiJenis('navigasi', (m) => !m.sasaran.length && !m.hadLangkah);
const TERHAD = misiJenis('navigasi', (m) => !m.sasaran.length && m.hadLangkah);
const KUTIP = misiJenis('navigasi', (m) => m.sasaran.length > 0);

function gantiMisiPertama(t, m) {
  const asal = MISI[0];
  MISI[0] = { ...m, id: 'g1', nombor: 1 };
  t.after(() => { MISI[0] = asal; });
}

const susunan = (arr) => (arr.length < 2 ? [arr] : arr.flatMap((s) => susunan(arr.filter((t) => t !== s)).map((r) => [s, ...r])));

function laluanTerbaik(m) {
  const calon = susunan(m.sasaran).map((urutan) => {
    const jalan = [];
    let dari = m.mula;
    for (const ke of m.destinasi ? [...urutan, m.destinasi] : urutan) {
      jalan.push(...laluan(dari, ke, m.halangan));
      dari = ke;
    }
    return jalan;
  });
  return calon.sort((a, b) => a.length - b.length)[0];
}

async function jalan(g, titik) {
  for (const p of titik) {
    const { posisi } = g.k();
    g.aksi.arah(p.x - posisi.x, p.y - posisi.y);
    await tenang();
  }
}

const sentuh = (g, p) => g.aksi.pilih(...px(p));

function plotSemua(g) {
  for (const t of g.k().graf.titik) {
    sentuh(g, t);
    sentuh(g, t);
  }
}

// Satu seretan melalui semua titik yang diberi, dengan hanya satu acara gerak bagi setiap titik.
function tarikMelalui(g, titik, peringkat = 'tamat') {
  const [mula, ...lain] = titik;
  const ditangkap = g.aksi.tarik('mula', ...px(mula));
  lain.forEach((p) => g.aksi.tarik('gerak', ...px(p)));
  g.aksi.tarik(peringkat, ...px(titik.at(-1)));
  return ditangkap;
}

const kitaran = ({ titik, tutup }) => (tutup ? [...titik, titik[0]] : titik);

function taip(g, teks) {
  for (const c of teks) g.aksi.taip(c === '√' ? 'akar' : c);
}

async function main3Bintang(g, m) {
  if (m.jenis === 'graf') {
    plotSemua(g);
    tarikMelalui(g, kitaran(g.k().graf));
  } else if (m.jenis === 'jarak') {
    for (const { a, b } of m.soalan) {
      taip(g, fmtJarak(jarakKuasaDua(a, b)));
      g.aksi.hantarJawapan();
      await tenang();
    }
  } else if (m.jenis === 'portal') {
    for (const { jawapan } of m.pusingan) {
      sentuh(g, jawapan);
      g.aksi.pergi();
      await tenang();
    }
  } else if (m.jenis === 'letak') {
    for (const s of g.k().suar) {
      g.aksi.seret(s.id, 'mula', ...px({ x: 0, y: -9 }));
      g.aksi.seret(s.id, 'gerak', ...px(s));
      g.aksi.seret(s.id, 'tamat', ...px(s));
    }
  } else {
    for (const p of laluanTerbaik(m)) {
      await jalan(g, [p]);
      if (m.jenis === 'cari' && m.sasaran.some((s) => sama(s, p)) && !g.k().sasaran.find((s) => sama(s, p)).selesai) {
        g.aksi.imbas();
        await tenang();
      }
    }
  }
  await tenang();
}

for (const zon of ZON) {
  test(`${zon.nama}: semua misi boleh ditamatkan dengan 3 bintang melalui aksi sahaja, mengikut turutan`, async () => {
    const g = sedia({ data: null });
    const senarai = MISI.filter((m) => m.zon === zon.id);
    g.aksi.keMenu();
    g.aksi.pilihZon(zon.id);
    for (const [i, m] of senarai.entries()) {
      assert.equal(g.k().misiSeterusnya, m.id);
      assert.deepEqual(
        g.k().senaraiMisi.filter((s) => s.zon === zon.id).map((s) => s.terkunci),
        senarai.map((_, j) => j > i),
      );
      if (i === 0) g.aksi.mulaMisi(m.id);
      else g.aksi.seterusnya();
      assert.equal(g.k().misi.id, m.id);
      await main3Bintang(g, m);
      const k = g.k();
      assert.equal(k.skrin, 'tamat', m.id);
      assert.deepEqual(
        [k.keputusan.berjaya, k.keputusan.bintang, k.keputusan.xpDapat, k.keputusan.silap],
        [true, 3, 175, 0], m.id,
      );
      if (zon.id === 'grid') assert.equal(k.keputusan.langkah, langkahMinimum(m));
      assert.equal(k.keputusan.seterusnya, senarai[i + 1]?.id ?? null);
      assert.equal(k.profil.xp, 175 * (i + 1));
      assert.equal(g.storan.baca().misi[m.id].bintang, 3);
      assert.equal(k.sibuk, false);
    }
    const k = g.k();
    assert.equal(k.misiSeterusnya, null);
    assert.deepEqual([k.profil.bintangJumlah, k.profil.bintangMaks], [senarai.length * 3, 108]);
    assert.equal(g.dunia.bilang('raikan'), senarai.length);
    assert.equal(k.profil.level, levelDaripadaXp(175 * senarai.length).level);
  });
}

test('misi berkunci tidak boleh dimulakan', () => {
  const g = sedia({ data: null });
  g.aksi.mulaMisi('g3');
  assert.equal(g.k().skrin, 'menu');
  assert.match(g.mesej[0].teks, /Misi 2/);
});

test('semasa animasi, hanya arahan terakhir menunggu', async () => {
  const g = sedia({ manual: true });
  g.aksi.mulaMisi(CARI.id);
  g.aksi.arah(1, 0);
  g.aksi.arah(1, 0);
  g.aksi.arah(1, 0);
  g.aksi.arah(0, 1);
  assert.equal(g.k().langkah, 1);
  assert.equal(g.k().sibuk, true);
  await g.dunia.lepas();
  await g.dunia.lepas();
  await g.dunia.lepas();
  assert.equal(g.k().langkah, 2);
  assert.deepEqual(g.k().posisi, { x: CARI.mula.x + 1, y: CARI.mula.y + 1 });
  assert.equal(g.k().sibuk, false);
});

test('langgar sempadan dan halangan tidak mengira langkah', async () => {
  const g = sedia();
  g.aksi.mulaMisi(CARI.id);
  await jalan(g, laluan(CARI.mula, { x: HAD, y: CARI.mula.y }));
  const { langkah } = g.k();
  g.aksi.arah(1, 0);
  await tenang();
  assert.equal(g.k().langkah, langkah);
  assert.equal(g.k().posisi.x, HAD);
  assert.deepEqual(g.dunia.akhir('langgar'), [1, 0]);

  const h = NAVI.halangan.find((p) => laluan(NAVI.mula, { x: p.x - 1, y: p.y }, NAVI.halangan));
  g.aksi.mulaMisi(NAVI.id);
  await jalan(g, laluan(NAVI.mula, { x: h.x - 1, y: h.y }, NAVI.halangan));
  g.aksi.arah(1, 0);
  await tenang();
  assert.deepEqual(g.k().posisi, { x: h.x - 1, y: h.y });
  assert.equal(g.dunia.bilang('langgar'), 2);
});

for (const [nama, keluar] of [['ulang', 'ulang'], ['ke menu', 'keMenu']]) {
  test(`${nama} semasa animasi: kerja lama diabaikan`, async () => {
    const g = sedia({ manual: true });
    g.aksi.mulaMisi(CARI.id);
    g.aksi.arah(1, 0);
    g.aksi.arah(1, 0);
    g.aksi[keluar]();
    const selepas = g.k();
    await g.dunia.lepas();
    await g.dunia.lepas();
    assert.deepEqual(g.k(), selepas);
    assert.equal(selepas.sibuk, false);
    if (keluar === 'ulang') {
      assert.deepEqual([selepas.langkah, selepas.posisi], [0, CARI.mula]);
      g.aksi.arah(0, 1);
      await g.dunia.lepas();
      assert.equal(g.k().langkah, 1);
    } else {
      assert.deepEqual([selepas.skrin, selepas.misi], ['menu', null]);
    }
  });
}

test('mula semula semasa animasi: arahan baharu tidak dilepaskan oleh animasi lama', async () => {
  const g = sedia({ manual: true });
  g.aksi.mulaMisi(CARI.id);
  g.aksi.arah(1, 0);
  const lama = g.dunia.menunggu.splice(0);
  g.aksi.ulang();
  g.aksi.arah(0, 1);
  lama.forEach((r) => r());
  await tenang();
  assert.equal(g.k().sibuk, true);
  g.aksi.arah(0, 1);
  assert.equal(g.k().langkah, 1);
  await g.dunia.lepas();
  await g.dunia.lepas();
  assert.equal(g.k().langkah, 2);
});

test('keluar semasa raikan: ganjaran kekal, sekali sahaja, dan keputusan lama tidak muncul', async () => {
  const g = sedia({ manual: true, data: { ...semuaSelesai(), misi: {}, xp: 0 } });
  const m = MISI[0];
  g.aksi.mulaMisi(m.id);
  const lepasSemua = async () => { while (g.dunia.menunggu.length) await g.dunia.lepas(); };
  for (const p of laluanTerbaik(m)) {
    const { posisi } = g.k();
    g.aksi.arah(p.x - posisi.x, p.y - posisi.y);
    await g.dunia.lepas();
  }
  g.aksi.imbas();
  while (!g.dunia.bilang('raikan')) await g.dunia.lepas();
  assert.equal(g.k().skrin, 'main');
  assert.equal(g.k().keputusan, null);
  g.aksi.arah(1, 0);
  g.aksi.imbas();
  g.aksi.pergi();
  g.aksi.keMenu();
  await lepasSemua();
  assert.equal(g.k().skrin, 'menu');
  assert.equal(g.k().keputusan, null);
  assert.equal(g.storan.baca().xp, 175);
  assert.equal(g.k().misiSeterusnya, 'g2');
});

test('had langkah: tiba di gerbang tepat pada langkah terakhir ialah menang', async (t) => {
  gantiMisiPertama(t, { ...TERHAD, hadLangkah: langkahMinimum(TERHAD) });
  const g = sedia();
  g.aksi.mulaMisi('g1');
  await jalan(g, laluanTerbaik(TERHAD));
  const { langkah, misi, keputusan } = g.k();
  assert.equal(langkah, misi.hadLangkah);
  assert.equal(keputusan.berjaya, true);
});

test('had langkah habis: gagal tanpa XP, ulang memulihkan misi', async () => {
  const g = sedia();
  g.aksi.mulaMisi(TERHAD.id);
  const [a] = laluanTerbaik(TERHAD);
  while (g.k().skrin === 'main') await jalan(g, [a, TERHAD.mula].filter((p) => !sama(p, g.k().posisi)).slice(0, 1));
  const k = g.k();
  assert.deepEqual([k.langkah, k.keputusan.berjaya, k.keputusan.seterusnya], [TERHAD.hadLangkah, false, null]);
  assert.equal(k.profil.xp, 1000);
  assert.equal(k.sibuk, false);
  g.aksi.arah(1, 0);
  g.aksi.seterusnya();
  assert.equal(g.k().skrin, 'tamat');
  g.aksi.ulang();
  assert.deepEqual([g.k().skrin, g.k().langkah, g.k().keputusan], ['main', 0, null]);
});

test('imbas: salah memberi diagnosis, sasaran yang sudah ditemui bukan kesilapan, dua kali pantas dikira sekali', async () => {
  const g = sedia({ manual: true });
  g.aksi.mulaMisi(CARI.id);
  g.aksi.imbas();
  g.aksi.imbas();
  await g.dunia.lepas();
  await g.dunia.lepas();
  assert.equal(g.k().silap, 1);
  assert.equal(g.dunia.bilang('imbas'), 1);
  assert.deepEqual(g.dunia.akhir('imbas'), [CARI.mula.x, CARI.mula.y, false]);
  assert.equal(g.mesej.at(-1).jenis, 'salah');
  assert.ok(CARI.sasaran.some((s) => diagnosis(CARI.mula, s).teks === g.mesej.at(-1).teks));

  for (const p of laluan(CARI.mula, CARI.sasaran[0])) {
    const { posisi } = g.k();
    g.aksi.arah(p.x - posisi.x, p.y - posisi.y);
    await g.dunia.lepas();
  }
  g.aksi.imbas();
  g.aksi.imbas();
  await g.dunia.lepas();
  await g.dunia.lepas();
  assert.equal(g.k().silap, 1);
  assert.equal(g.dunia.bilang('dedahObjek'), 1);
  g.aksi.imbas();
  await tenang();
  assert.equal(g.k().silap, 1);
  assert.equal(g.mesej.at(-1).jenis, 'info');
  assert.equal(g.k().sibuk, false);
  assert.equal(g.k().skrin, 'main');
});

test('imbas pada titik tertukar memilih diagnosis tertukar walaupun sasaran lain lebih dekat', async () => {
  const m = MISI[1]; // (−3, 5) dan (−5, 1)
  const [s] = m.sasaran;
  const g = sedia();
  g.aksi.mulaMisi(m.id);
  await jalan(g, laluan(m.mula, { x: s.y, y: s.x }));
  g.aksi.imbas();
  await tenang();
  assert.equal(g.mesej.at(-1).teks, diagnosis({ x: s.y, y: s.x }, s).teks);
});

test('Pergi dalam cari berjalan ke titik dan mengira langkah; tekan dua kali tidak mengubah apa-apa', async () => {
  const g = sedia({ manual: true });
  g.aksi.mulaMisi(CARI.id);
  const ke = CARI.sasaran[0];
  g.aksi.pilih(...px(ke));
  assert.deepEqual(g.k().pilihan, { ...ke, boleh: true, tindakan: 'pergi' });
  g.aksi.pergi();
  g.aksi.pergi();
  g.aksi.imbas(); // menunggu sehingga tiba
  while (g.dunia.menunggu.length) await g.dunia.lepas();
  assert.deepEqual(g.k().posisi, ke);
  assert.equal(g.k().langkah, laluan(CARI.mula, ke).length);
  assert.equal(g.k().pilihan, null);
  assert.equal(g.k().silap, 0);
  assert.equal(g.k().sasaran[0].selesai, true);
});

test('Pergi dihentikan oleh D-pad, sentuhan atau batal', async () => {
  for (const [ganggu, tambahan] of [
    [(a) => a.arah(0, 1), 1],
    [(a) => a.pilih(...px({ x: -6, y: -6 })), 0],
    [(a) => a.batal(), 0],
  ]) {
    const g = sedia({ manual: true });
    g.aksi.mulaMisi(MISI[0].id);
    g.aksi.pilih(...px({ x: 6, y: 0 }));
    g.aksi.pergi();
    await g.dunia.lepas();
    assert.equal(g.k().langkah, 2);
    g.aksi.imbas(); // turut dibatalkan supaya tidak mengimbas di tempat yang tidak dirancang
    ganggu(g.aksi);
    while (g.dunia.menunggu.length) await g.dunia.lepas();
    assert.equal(g.k().langkah, 2 + tambahan);
    assert.equal(g.k().posisi.x, 2);
    assert.deepEqual([g.k().silap, g.k().sibuk], [0, false]);
  }
});

test('pilih titik baharu semasa berjalan, kemudian Pergi terus ke titik itu', async () => {
  const g = sedia({ manual: true });
  g.aksi.mulaMisi(MISI[0].id);
  g.aksi.pilih(...px({ x: 6, y: 0 }));
  g.aksi.pergi();
  g.aksi.pilih(...px({ x: 1, y: -2 }));
  g.aksi.pergi();
  while (g.dunia.menunggu.length) await g.dunia.lepas();
  assert.deepEqual([g.k().posisi, g.k().langkah], [{ x: 1, y: -2 }, 3]);
});

test('navigasi: Pergi hanya pada garis lurus yang bersih', async () => {
  const g = sedia();
  g.aksi.mulaMisi(NAVI.id);
  for (let x = -HAD; x <= HAD; x += 1) {
    for (let y = -HAD; y <= HAD; y += 1) {
      g.aksi.pilih(...px({ x, y }));
      assert.equal(g.k().pilihan.boleh, garisLurusBersih(NAVI.mula, { x, y }, NAVI.halangan));
    }
  }
  g.aksi.pilih(...px(NAVI.destinasi));
  g.aksi.pergi();
  await tenang();
  assert.equal(g.k().langkah, 0);
  assert.equal(g.mesej.at(-1).jenis, 'info');
});

test('gerbang tertutup memberitahu pemain, dan terbuka selepas kutipan terakhir', async () => {
  const g = sedia();
  g.aksi.mulaMisi(KUTIP.id);
  assert.equal(g.k().gerbangBuka, false);
  assert.deepEqual(g.dunia.akhir('pasangMisi')[0].sasaranNampak, KUTIP.sasaran);
  const tanpaKutip = laluan(KUTIP.mula, KUTIP.destinasi, [...KUTIP.halangan, ...KUTIP.sasaran]);
  await jalan(g, tanpaKutip);
  assert.equal(g.k().skrin, 'main');
  assert.match(g.mesej.at(-1).teks, /Gerbang masih tertutup/);
  g.aksi.ulang();
  await main3Bintang(g, KUTIP);
  assert.equal(g.k().keputusan.bintang, 3);
  assert.deepEqual(g.dunia.akhir('bukaGerbang'), [true]);
  assert.equal(g.dunia.bilang('kutip'), KUTIP.sasaran.length);
});

test('kutipan terakhir tepat di gerbang terus menang', async (t) => {
  gantiMisiPertama(t, {
    zon: 'grid', modul: 'NAVIGATOR', jenis: 'navigasi', tajuk: 'u', arahan: 'u', mula: { x: 0, y: 0 },
    sasaran: [{ x: 2, y: 0 }], destinasi: { x: 2, y: 0 }, halangan: [], hadLangkah: 2,
  });
  const g = sedia();
  g.aksi.mulaMisi('g1');
  await jalan(g, [{ x: 1, y: 0 }, { x: 2, y: 0 }]);
  assert.equal(g.k().skrin, 'tamat');
  assert.deepEqual([g.k().keputusan.berjaya, g.dunia.bilang('raikan')], [true, 1]);
});

test('letak: salah kembali ke dulang dengan diagnosis, luar satah ialah batal', () => {
  const g = sedia();
  g.aksi.mulaMisi(LETAK.id);
  const [s] = g.k().suar;
  g.aksi.seret(s.id, 'mula', 0, 0);
  g.aksi.seret(s.id, 'gerak', ...px({ x: s.y + 0.3, y: s.x - 0.3 }));
  assert.deepEqual(g.k().posisiPapar, { x: s.y, y: s.x });
  assert.deepEqual(g.dunia.akhir('sorot'), [{ x: s.y, y: s.x }, 'seret']);
  g.aksi.seret(s.id, 'tamat', ...px({ x: s.y, y: s.x }));
  assert.deepEqual([g.k().silap, g.k().suar[0].selesai], [1, false]);
  assert.equal(g.mesej.at(-1).teks, diagnosis({ x: s.y, y: s.x }, s).teks);
  assert.deepEqual(g.dunia.akhir('imbas'), [s.y, s.x, false]);

  for (const luar of [px({ x: HAD + 0.8, y: 0 }), [5000, 0]]) {
    g.aksi.seret(s.id, 'mula', 0, 0);
    g.aksi.seret(s.id, 'tamat', ...luar);
    assert.deepEqual([g.k().silap, g.k().suarDipilih], [1, null]);
  }
  g.aksi.seret(s.id, 'mula', 0, 0);
  g.aksi.seret(s.id, 'gerak', ...px(s));
  g.aksi.seret(s.id, 'batal', ...px(s));
  assert.deepEqual([g.k().silap, g.k().suar[0].selesai, g.k().posisiPapar], [1, false, g.k().posisi]);
  g.aksi.seret(s.id, 'tamat', ...px(s)); // acara lewat selepas batal
  assert.equal(g.k().suar[0].selesai, false);
});

test('letak: jari lain semasa menyeret tidak mengganggu', () => {
  const g = sedia();
  g.aksi.mulaMisi(LETAK.id);
  const [a, b] = g.k().suar;
  g.aksi.seret(a.id, 'mula', 0, 0);
  g.aksi.seret(a.id, 'gerak', ...px(a));
  const kamera = g.dunia.bilang('geser') + g.dunia.bilang('zum');
  g.aksi.pilih(...px(b));
  g.aksi.geser(30, 0);
  g.aksi.zum(2, 0, 0);
  g.aksi.arah(1, 0);
  g.aksi.pergi();
  g.aksi.pilihSuar(b.id);
  g.aksi.seret(b.id, 'mula', 0, 0);
  g.aksi.seret(b.id, 'tamat', ...px(a));
  assert.equal(g.dunia.bilang('geser') + g.dunia.bilang('zum'), kamera);
  assert.deepEqual([g.k().suarDipilih, g.k().pilihan, g.k().silap, g.k().posisiPapar], [a.id, null, 0, { x: a.x, y: a.y }]);
  g.aksi.seret(a.id, 'tamat', ...px(a));
  assert.deepEqual(g.k().suar.map((s) => s.selesai), LETAK.sasaran.map((_, i) => i === 0));
  g.aksi.seret(a.id, 'mula', 0, 0); // suar yang sudah terkunci
  assert.equal(g.k().suarDipilih, null);
});

test('letak tanpa seret: sentuh suar, sentuh titik atau guna anak panah, kemudian letak', async () => {
  const g = sedia();
  g.aksi.mulaMisi(LETAK.id);
  const senarai = g.k().suar;
  g.aksi.pilih(...px(senarai[0]));
  assert.equal(g.k().pilihan.boleh, false);
  g.aksi.pergi();
  assert.equal(g.k().silap, 0);
  g.aksi.pilihSuar(senarai[0].id);
  assert.deepEqual([g.k().pilihan.boleh, g.k().pilihan.tindakan], [true, 'letak']);
  g.aksi.pergi();
  g.aksi.pergi();
  assert.deepEqual([g.k().suar[0].selesai, g.k().silap], [true, 0]);

  g.aksi.pilihSuar(senarai[1].id);
  for (const p of laluan(LETAK.mula, senarai[1])) {
    const dari = g.k().pilihan ?? g.k().posisi;
    g.aksi.arah(p.x - dari.x, p.y - dari.y);
  }
  assert.deepEqual(g.k().posisiPapar, { x: senarai[1].x, y: senarai[1].y });
  g.aksi.pergi();
  assert.deepEqual([g.k().suar[1].selesai, g.k().langkah], [true, 0]);
});

test('letak: suar terakhir diletakkan dua kali pantas hanya menang sekali', async () => {
  const g = sedia({ manual: true });
  g.aksi.mulaMisi(LETAK.id);
  const { suar, profil } = g.k();
  for (const s of suar) {
    g.aksi.pilihSuar(s.id);
    g.aksi.pilih(...px(s));
    g.aksi.pergi();
    g.aksi.pergi();
  }
  g.aksi.seret(suar.at(-1).id, 'tamat', ...px(suar.at(-1)));
  assert.equal(g.dunia.bilang('raikan'), 1);
  await g.dunia.lepas();
  assert.equal(g.k().skrin, 'tamat');
  assert.equal(g.k().profil.xp, profil.xp + 20 + 50);
});

test('ulang misi selesai: XP kecil dan bintang terbaik kekal', async () => {
  const g = sedia({ data: semuaSelesai(3) });
  const m = MISI[0];
  g.aksi.mulaMisi(m.id);
  g.aksi.imbas();
  await tenang();
  await main3Bintang(g, m);
  const { keputusan, senaraiMisi, profil } = g.k();
  assert.deepEqual([keputusan.bintang, keputusan.xpDapat, senaraiMisi[0].bintang, profil.xp], [2, 20, 3, 1020]);
});

test('misi rawak: tidak disimpan sebagai misi, dan mengulanginya tidak memberi XP penuh lagi', async () => {
  let n = 0;
  const g = sedia({ rng: () => { n = (n * 7 + 3) % 101; return n / 101; } });
  g.aksi.misiRawak();
  const rawak = g.dunia.akhir('pasangMisi')[0];
  assert.equal(g.k().misi.rawak, true);
  const m = {
    ...rawak, sasaran: [...g.k().sasaran, ...g.k().suar].map(({ x, y }) => ({ x, y })),
  };
  await main3Bintang(g, m);
  assert.deepEqual([g.k().keputusan.bintang, g.k().keputusan.xpDapat, g.k().keputusan.seterusnya], [3, 175, null]);
  g.aksi.ulang();
  assert.deepEqual([g.k().skrin, g.k().misi.rawak], ['main', true]);
  await main3Bintang(g, m);
  assert.equal(g.k().keputusan.xpDapat, 20);
  assert.deepEqual(Object.keys(g.storan.baca().misi).sort(), MISI.map((x) => x.id).sort());
  g.aksi.seterusnya();
  assert.deepEqual([g.k().skrin, g.k().misi.rawak], ['main', true]);
});

test('naik level dilaporkan sekali', async () => {
  const g = sedia({ data: null });
  g.aksi.mulaMisi('g1');
  await main3Bintang(g, MISI[0]);
  assert.equal(g.k().keputusan.levelNaik, 2);
  assert.equal(g.bunyiMain.filter((b) => b === 'level').length, 1);
});

test('tutorial muncul sekali; tetapan semula kemajuan mengekalkan bunyi', () => {
  const g = sedia({ data: null });
  g.aksi.keMenu();
  assert.equal(g.kiraan.tutorial, 0);
  g.aksi.mulaMisi('g1');
  g.aksi.ulang();
  assert.equal(g.kiraan.tutorial, 1);
  g.aksi.tutorialSelesai();
  assert.equal(g.storan.baca().tutorial, true);
  g.aksi.togolBunyi();
  assert.equal(g.k().bunyi, false);

  g.aksi.resetKemajuan();
  const k = g.k();
  assert.deepEqual([k.skrin, k.profil.xp, k.profil.bintangJumlah, k.misiSeterusnya, k.bunyi], ['menu', 0, 0, 'g1', false]);
  assert.deepEqual(g.storan.baca(), { versi: 1, xp: 0, misi: {}, bunyi: false, tutorial: false });
});

test('tetapan semula semasa animasi tidak memulangkan kemajuan lama', async () => {
  const g = sedia({ manual: true });
  g.aksi.mulaMisi(LETAK.id);
  for (const s of g.k().suar) {
    g.aksi.seret(s.id, 'mula', 0, 0);
    g.aksi.seret(s.id, 'tamat', ...px(s));
  }
  g.aksi.resetKemajuan();
  await g.dunia.lepas();
  assert.deepEqual([g.k().skrin, g.storan.baca().xp], ['menu', 0]);
});

test('animasi yang gagal tidak membekukan permainan', async (t) => {
  t.mock.method(console, 'error', () => {});
  const g = sedia();
  g.dunia.gerakPenjelajah = () => Promise.reject(new Error('uji'));
  g.dunia.raikan = () => { throw new Error('uji'); };
  g.aksi.mulaMisi(MISI[0].id);
  await main3Bintang(g, MISI[0]);
  assert.equal(g.k().skrin, 'tamat');
});

test('zum tanpa titik berlabuh pada penjelajah; pandangan bertukar', () => {
  const g = sedia();
  g.aksi.mulaMisi(MISI[3].id);
  g.aksi.zum(1.2);
  assert.deepEqual(g.dunia.akhir('zum'), [1.2, ...px(MISI[3].mula)]);
  g.aksi.togolPandangan();
  assert.deepEqual([g.k().pandangan, g.dunia.akhir('setPandangan')], ['atas', ['atas']]);
});

for (const zon of ZON) test(`${zon.nama}: input rawak yang panjang tidak pernah membuat permainan tersekat atau XP melonjak`, async () => {
  let n = 12345;
  const rng = () => { // mulberry32
    n = (n + 0x6D2B79F5) | 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pilih = (a) => a[Math.floor(rng() * a.length)];
  const g = sedia({ manual: true, rng, data: null });
  g.aksi.keMenu();
  g.aksi.pilihZon(zon.id);
  const misiZon = MISI.filter((m) => m.zon === zon.id);
  const taipan = ['akar', 'padam', ...'0123456789'];
  let menang = 0;
  for (let i = 0; i < 30000; i += 1) {
    const k = g.k();
    const p = () => px({ x: rng() * 14 - 7, y: rng() * 14 - 7 });
    const sebelum = k.profil.xp;
    const sasar = pilih([...k.sasaran, ...k.suar, ...(k.graf?.titik ?? []), ...(k.portal?.portal ?? []), { x: 0, y: 0 }]);
    const { jarak } = k;
    const suar = pilih([...k.suar.map((s) => s.id), 'tiada']);
    const umum = [
      () => g.aksi.arah(...pilih([[1, 0], [-1, 0], [0, 1], [0, -1]])), () => g.aksi.imbas(),
      () => g.aksi.pilih(...p()), () => g.aksi.pilih(...px(sasar)), () => g.aksi.pergi(),
      () => { g.aksi.pilih(...px(sasar)); g.aksi.pergi(); },
      () => rng() < 0.1 && g.aksi.batal(), () => rng() < 0.01 && g.aksi.ulang(), () => rng() < 0.005 && g.aksi.keMenu(),
      () => k.skrin !== 'main' && pilih([
        g.aksi.seterusnya, () => g.aksi.misiRawak(zon.id), () => g.aksi.mulaMisi(pilih(misiZon).id), () => g.aksi.pilihZon(zon.id),
      ])(),
    ];
    const seret = [
      () => g.aksi.pilihSuar(suar), () => g.aksi.seret(suar, pilih(['mula', 'gerak', 'tamat', 'batal']), ...p()),
      () => g.aksi.seret(suar, 'tamat', ...px(sasar)),
    ];
    const garis = [
      () => g.aksi.tarik('mula', ...px(sasar)), () => g.aksi.tarik('gerak', ...px(sasar)), () => g.aksi.tarik('tamat', ...px(sasar)),
      () => g.aksi.tarik(pilih(['mula', 'gerak', 'tamat', 'batal']), ...p()),
    ];
    const jawab = [
      () => g.aksi.taip(pilih(taipan)), () => g.aksi.hantarJawapan(), () => rng() < 0.1 && g.aksi.togolBantuan(),
      () => {
        if (!jarak || jarak.betul) return;
        for (let j = 0; j < 4; j += 1) g.aksi.taip('padam');
        taip(g, fmtJarak(jarakKuasaDua(jarak.a, jarak.b)));
        if (rng() < 0.5) g.aksi.hantarJawapan();
      },
    ];
    // Kebanyakannya input yang sesuai dengan misi, kadangkala input milik jenis lain.
    const sesuai = { letak: seret, graf: garis, jarak: jawab }[k.misi?.jenis] ?? [];
    pilih(rng() < 0.1 ? [...seret, ...garis, ...jawab] : [...umum, ...sesuai, ...sesuai])();
    await (rng() < 0.7 ? g.dunia.lepas() : tenang());
    for (let j = rng() < 0.05 ? 15 : 0; j > 0; j -= 1) await g.dunia.lepas(); // sesekali pemain sekadar menunggu
    assert.ok(!g.k().sibuk || g.dunia.menunggu.length > 0, 'sibuk tanpa animasi');
    const naik = g.k().profil.xp - sebelum;
    if (naik) menang += 1;
    assert.ok(naik === 0 || (naik >= 20 && naik <= 175));
  }
  assert.ok(menang > 5, `${zon.id} hanya ${menang} kemenangan`);
  assert.equal(g.dunia.bilang('raikan'), menang);
  while (g.dunia.menunggu.length) await g.dunia.lepas();
  g.aksi.batal();
  while (g.dunia.menunggu.length) await g.dunia.lepas();
  assert.equal(g.k().sibuk, false);
});

// ---------- Zon ----------

test('misi pertama setiap zon terbuka; kunci dan misi seterusnya kekal di dalam zon', async () => {
  const g = sedia({ data: null });
  g.aksi.keMenu();
  assert.equal(g.k().zonDipilih, 'grid');
  for (const [zon, p] of [['graf', 'b'], ['jarak', 'd'], ['portal', 'p']]) {
    g.aksi.pilihZon(zon);
    assert.deepEqual([g.k().zonDipilih, g.k().misiSeterusnya, g.dunia.akhir('setTema')], [zon, `${p}1`, [zon]]);
    g.aksi.mulaMisi(`${p}2`);
    assert.equal(g.k().skrin, 'menu');
    assert.match(g.mesej.at(-1).teks, /Misi 1 /);
    g.aksi.mulaMisi(`${p}1`);
    assert.deepEqual([g.k().skrin, g.k().misi.zon, g.k().misi.nombor], ['main', zon, 1]);
    g.aksi.keMenu();
  }
  assert.equal(g.kiraan.tutorial, 0); // tutorial hanya untuk Grid Island
  g.aksi.pilihZon('tiada');
  assert.equal(g.k().zonDipilih, 'portal');
  g.aksi.mulaMisi('g1');
  g.aksi.pilihZon('graf'); // hanya di menu
  g.aksi.keMenu();
  assert.deepEqual([g.k().zonDipilih, g.dunia.akhir('setTema')], ['grid', ['grid']]);
});

test('kembali ke menu membersihkan objek misi dari pulau', async () => {
  const g = sedia();
  g.aksi.mulaMisi('p1');
  sentuh(g, MISI.find((m) => m.id === 'p1').pusingan[0].jawapan);
  g.aksi.pergi();
  await tenang();
  g.aksi.keMenu();
  const [pentas] = g.dunia.akhir('pasangMisi');
  assert.deepEqual([pentas.mula, pentas.halangan, pentas.destinasi], [{ x: 0, y: 0 }, [], null]);
  assert.deepEqual([g.k().portal, g.k().posisi], [null, { x: 0, y: 0 }]);
});

test('misi rawak mengikut zon dan seterusnya kekal dalam zon itu', async () => {
  let n = 5;
  const g = sedia({ rng: () => { n = (n * 16807) % 2147483647; return n / 2147483647; } });
  g.aksi.keMenu();
  for (const zon of ['graf', 'jarak', 'portal']) {
    g.aksi.misiRawak(zon);
    for (let i = 0; i < 15; i += 1) {
      assert.deepEqual([g.k().misi.zon, g.k().misi.jenis, g.k().misi.rawak], [zon, zon, true]);
      if (zon === 'graf') await main3Bintang(g, { jenis: 'graf' });
      while (zon === 'jarak' && g.k().skrin === 'main') await main3Bintang(g, { jenis: 'jarak', soalan: [g.k().jarak] });
      while (zon === 'portal' && g.k().skrin === 'main') {
        await main3Bintang(g, { jenis: 'portal', pusingan: [{ jawapan: g.k().portal.portal.find((p) => !p.salah) }] });
      }
      assert.deepEqual([g.k().skrin, g.k().keputusan.seterusnya], ['tamat', null]);
      if (zon !== 'portal') assert.equal(g.k().keputusan.bintang, 3);
      g.aksi.seterusnya();
    }
    g.aksi.keMenu();
  }
});

const mulaSelepasAnimasi = [
  ['graf', (g, m) => { plotSemua(g); tarikMelalui(g, kitaran(m.graf)); }],
  ['jarak', (g, m) => { taip(g, fmtJarak(jarakKuasaDua(m.soalan[0].a, m.soalan[0].b))); g.aksi.hantarJawapan(); }],
  ['portal', (g, m) => { sentuh(g, m.pusingan[0].jawapan); g.aksi.pergi(); }],
];
for (const [zon, buat] of mulaSelepasAnimasi) {
  for (const keluar of ['ulang', 'keMenu']) {
    test(`${zon}: ${keluar} pada setiap saat animasi tidak meninggalkan kerja lama`, async () => {
      const m = MISI.find((x) => x.zon === zon);
      let habis = false;
      for (let bingkai = 0; !habis; bingkai += 1) {
        const g = sedia({ manual: true });
        g.aksi.mulaMisi(m.id);
        buat(g, m);
        for (let i = 0; i < bingkai; i += 1) await g.dunia.lepas();
        habis = g.dunia.menunggu.length === 0;
        const lama = g.dunia.menunggu.splice(0);
        g.aksi[keluar]();
        const selepas = g.k();
        lama.forEach((r) => r());
        await tenang();
        while (g.dunia.menunggu.length) await g.dunia.lepas();
        assert.deepEqual(g.k(), selepas);
        assert.deepEqual([selepas.sibuk, selepas.silap, selepas.langkah], [false, 0, 0]);
        assert.ok(bingkai < 50);
      }
    });
  }
}

// ---------- Graph Builder ----------

const SEGI = MISI.find((m) => m.zon === 'graf' && m.graf.tutup && m.graf.titik.length === 4 && m.graf.titik.every((t) => !t.sembunyi));
const GARIS = MISI.find((m) => m.graf?.bentuk === 'garis');
const mulaGraf = (m, pilihan) => {
  const g = sedia(pilihan);
  g.aksi.mulaMisi(m.id);
  return g;
};
const mulaSambung = (m, pilihan) => {
  const g = mulaGraf(m, pilihan);
  plotSemua(g);
  assert.equal(g.k().graf.fasa, 'sambung');
  return g;
};
const kosong = (titik) => {
  for (let x = -HAD; x <= HAD; x += 1) {
    for (let y = -HAD; y <= HAD; y += 1) if (titik.every((t) => Math.hypot(t.x - x, t.y - y) >= 2)) return { x, y };
  }
  throw new Error('tiada ruang');
};

test('graf: sentuh kemudian Plot, titik yang sudah diplot bukan kesilapan', () => {
  const g = mulaGraf(SEGI);
  const [, b] = SEGI.graf.titik;
  sentuh(g, b);
  assert.deepEqual(g.k().pilihan, { x: b.x, y: b.y, boleh: true, tindakan: 'plot' });
  assert.deepEqual(g.k().posisiPapar, { x: b.x, y: b.y });
  g.aksi.pergi();
  g.aksi.pergi();
  assert.deepEqual(g.k().graf.titik.map((t) => t.selesai), [false, true, false, false]);
  assert.deepEqual(g.dunia.akhir('titikPlot'), ['t1', b.x, b.y, b.label]);
  sentuh(g, b);
  sentuh(g, b);
  assert.deepEqual([g.k().silap, g.mesej.at(-1).jenis, g.dunia.bilang('titikPlot')], [0, 'info', 1]);
  assert.equal(g.aksi.tarik('mula', ...px(b)), false); // fasa plot: seretan ialah pan
});

test('graf: plot salah memberi diagnosis, sentuhan di luar satah membatalkan pilihan', () => {
  const g = mulaGraf(SEGI);
  const salah = kosong(SEGI.graf.titik);
  sentuh(g, salah);
  g.aksi.pilih(5000, 0);
  assert.equal(g.k().pilihan, null);
  sentuh(g, salah);
  sentuh(g, salah);
  assert.deepEqual([g.k().silap, g.mesej.at(-1).jenis, g.k().pilihan], [1, 'salah', null]);
  assert.ok(SEGI.graf.titik.some((t) => diagnosis(salah, t).teks === g.mesej.at(-1).teks));
});

test('graf: diagnosis tidak membocorkan nilai yang tersembunyi', () => {
  for (const m of MISI.filter((x) => x.graf?.titik.some((t) => t.sembunyi))) {
    for (const t of m.graf.titik.filter((x) => x.sembunyi)) {
      const g = mulaGraf(m);
      for (const lain of m.graf.titik) if (!lain.sembunyi) { sentuh(g, lain); sentuh(g, lain); }
      for (let y = -HAD; y <= HAD; y += 1) {
        for (const x of t.sembunyi === 'y' ? [t.x] : [-6, -1, t.x, 5]) {
          if (m.graf.titik.some((q) => sama(q, { x, y }))) continue;
          sentuh(g, { x, y });
          sentuh(g, { x, y });
          const { teks, jenis } = g.mesej.at(-1);
          assert.equal(jenis, 'salah');
          assert.ok(!teks.includes(fmt(t)), teks);
          if (t.sembunyi === 'y') assert.match(teks, /Gantikan x = /);
          else assert.match(teks, new RegExp(`Titik ${t.label} `));
        }
      }
    }
  }
  const g = mulaGraf(GARIS);
  const [t] = GARIS.graf.titik;
  const xLain = [-6, 6, 5, -5].find((x) => GARIS.graf.titik.every((q) => q.x !== x));
  sentuh(g, { x: xLain, y: 0 });
  g.aksi.pergi();
  assert.match(g.mesej.at(-1).teks, /tiada dalam jadual/);
  sentuh(g, t);
  g.aksi.pergi();
  sentuh(g, { x: t.x, y: t.y === 0 ? 1 : 0 });
  g.aksi.pergi();
  assert.match(g.mesej.at(-1).teks, /sudah diplot/);
});

test('graf: sambung dari mana-mana titik, ke mana-mana arah, dengan seret atau sentuh', async () => {
  for (const m of [SEGI, GARIS]) {
    const t = m.graf.titik;
    const n = t.length;
    const urutan = m.graf.tutup
      ? [0, 1, 2, 3].flatMap((i) => [1, -1].map((d) => Array.from({ length: n + 1 }, (_, j) => t[(i + d * j + 2 * n * n) % n])))
      : [t, [...t].reverse()];
    for (const u of urutan) {
      for (const cara of ['seret', 'berasingan', 'sentuh']) {
        const g = mulaSambung(m);
        if (cara === 'seret') assert.equal(tarikMelalui(g, u), true);
        else if (cara === 'sentuh') u.forEach((p) => sentuh(g, p));
        else u.slice(1).forEach((p, i) => tarikMelalui(g, [u[i], p]));
        await tenang();
        assert.deepEqual([g.k().skrin, g.k().silap, g.k().graf.fasa], ['tamat', 0, 'siap'], cara);
        assert.equal(g.dunia.bilang('garisPlot'), g.k().graf.jumlahGaris);
        assert.equal(g.dunia.bilang(m.graf.bentuk === 'bentuk' ? 'isiBentuk' : 'lukisGraf'), 1);
        assert.deepEqual(g.dunia.akhir('garisSementara') ?? [null, null], [null, null]);
      }
    }
  }
});

test('graf: satu acara gerak yang pantas merentasi semua titik garis lurus', async () => {
  const g = mulaSambung(GARIS);
  tarikMelalui(g, [GARIS.graf.titik[0], GARIS.graf.titik.at(-1)]);
  await tenang();
  assert.deepEqual([g.k().skrin, g.k().silap], ['tamat', 0]);
});

test('graf: sambungan yang melangkau titik ialah kesilapan; garis berulang dan ruang kosong bukan', () => {
  const [a, b, c] = SEGI.graf.titik;
  const g = mulaSambung(SEGI);
  sentuh(g, a);
  assert.equal(g.k().graf.dari, 0);
  sentuh(g, c);
  assert.deepEqual([g.k().silap, g.k().graf.dari, g.k().graf.disambung, g.mesej.at(-1).jenis], [1, 0, 0, 'salah']);
  sentuh(g, a); // sentuh sekali lagi untuk melepaskan
  assert.equal(g.k().graf.dari, null);

  const ruang = kosong(SEGI.graf.titik);
  tarikMelalui(g, [a, { x: a.x + 0.1, y: a.y + 0.1 }]);
  g.aksi.tarik('mula', ...px(a));
  g.aksi.tarik('tamat', 5000, 0);
  assert.equal(g.aksi.tarik('mula', ...px(ruang)), false);
  tarikMelalui(g, [a, b]);
  tarikMelalui(g, [b, a]);
  assert.deepEqual([g.k().silap, g.k().graf.disambung, g.k().graf.dari, g.dunia.bilang('garisPlot')], [1, 1, 0, 1]);
  sentuh(g, ruang);
  assert.equal(g.k().graf.dari, 0);
});

test('graf: seretan dilepaskan di ruang kosong tidak dikira salah', () => {
  const titik = SEGI.graf.titik;
  const ruang = kosong(titik);
  const g = mulaSambung(SEGI);
  g.aksi.tarik('mula', ...px(titik[0]));
  g.aksi.tarik('gerak', ...px({ x: titik[0].x + 0.6, y: titik[0].y }));
  assert.equal(g.dunia.akhir('garisSementara')[1].x, titik[0].x + 0.6);
  g.aksi.tarik('tamat', ...px(ruang));
  assert.equal(g.k().silap, 0);
  assert.deepEqual(g.dunia.akhir('garisSementara'), [null, null]);
});

test('graf: input lain semasa menarik diabaikan, batal melepaskan garis dan kamera', () => {
  const [a, b, c] = SEGI.graf.titik;
  const g = mulaSambung(SEGI);
  g.aksi.tarik('mula', ...px(a));
  g.aksi.geser(10, 0);
  g.aksi.zum(2, 0, 0);
  g.aksi.arah(1, 0);
  g.aksi.pergi();
  sentuh(g, c);
  assert.deepEqual([g.dunia.bilang('geser'), g.dunia.bilang('zum'), g.k().silap], [0, 0, 0]);
  g.aksi.tarik('batal');
  g.aksi.geser(10, 0);
  assert.equal(g.dunia.bilang('geser'), 1);
  g.aksi.tarik('gerak', ...px(b)); // acara lewat
  g.aksi.tarik('tamat', ...px(b));
  assert.equal(g.k().graf.disambung, 0);
  g.aksi.tarik('mula', ...px(a));
  g.aksi.ulang();
  g.aksi.tarik('tamat', ...px(b));
  assert.deepEqual([g.k().graf.fasa, g.k().graf.disambung], ['plot', 0]);
});

test('graf: seluruh misi boleh dibuat dengan papan kekunci', async () => {
  const g = mulaGraf(SEGI);
  const ke = (t) => {
    for (const p of laluan(g.k().posisiPapar, t)) {
      const dari = g.k().posisiPapar;
      g.aksi.arah(p.x - dari.x, p.y - dari.y);
    }
    g.aksi.pergi();
  };
  SEGI.graf.titik.forEach(ke);
  assert.deepEqual([g.k().graf.fasa, g.k().pilihan], ['sambung', null]);
  kitaran(SEGI.graf).forEach(ke);
  await tenang();
  assert.deepEqual([g.k().skrin, g.k().silap], ['tamat', 0]);
});

// ---------- Distance Mission ----------

const JARAK = MISI.filter((m) => m.zon === 'jarak');
const TERSEMBUNYI = JARAK.find((m) => m.soalan.every((s) => !s.nampak));
const PUNCA5 = JARAK.find((m) => m.soalan.some((s) => jarakKuasaDua(s.a, s.b) === 25 && s.nampak));

test('jarak: jawapan kosong bukan kesilapan, pad nombor terhad', () => {
  const g = sedia();
  g.aksi.mulaMisi('d1');
  g.aksi.hantarJawapan();
  g.aksi.taip('akar');
  g.aksi.hantarJawapan();
  assert.deepEqual([g.k().silap, g.mesej.at(-1).jenis, g.k().jarak.akar], [0, 'info', true]);
  g.aksi.taip('padam');
  assert.equal(g.k().jarak.akar, false);
  taip(g, '01234');
  assert.equal(g.k().jarak.teks, '123');
  g.aksi.taip('padam');
  g.aksi.taip('x');
  assert.equal(g.k().jarak.teks, '12');
});

test('jarak: salah memberi diagnosis dan mengekalkan soalan', () => {
  const g = sedia();
  g.aksi.mulaMisi('d1');
  const [s] = JARAK[0].soalan;
  const salah = Math.sqrt(jarakKuasaDua(s.a, s.b)) + 1;
  taip(g, String(salah));
  g.aksi.hantarJawapan();
  assert.deepEqual([g.k().silap, g.k().jarak.nombor, g.k().sibuk], [1, 1, false]);
  assert.equal(g.mesej.at(-1).teks, diagnosisJarak({ akar: false, nilai: salah }, s).teks);
});

test('jarak: √25 diterima sebagai 5', async () => {
  const g = sedia();
  g.aksi.mulaMisi(PUNCA5.id);
  for (const { a, b } of PUNCA5.soalan) {
    taip(g, `√${jarakKuasaDua(a, b)}`);
    g.aksi.hantarJawapan();
    await tenang();
  }
  assert.deepEqual([g.k().skrin, g.k().keputusan.bintang], ['tamat', 3]);
});

test('jarak: input semasa jawapan betul dimainkan diabaikan, penjelajah melalui A ke B', async () => {
  const g = sedia({ manual: true });
  g.aksi.mulaMisi('d1');
  const [s] = JARAK[0].soalan;
  const n = fmtJarak(jarakKuasaDua(s.a, s.b));
  taip(g, n);
  g.aksi.hantarJawapan();
  g.aksi.hantarJawapan();
  taip(g, '9');
  g.aksi.togolBantuan();
  g.aksi.arah(1, 0);
  sentuh(g, { x: 0, y: 0 });
  assert.deepEqual([g.k().jarak.betul, g.k().jarak.teks, g.k().jarak.bantuan, g.k().sibuk], [true, n, false, true]);
  assert.equal(g.dunia.akhir('garisJarak')[2].teks, `${n} unit`);
  while (g.dunia.menunggu.length) await g.dunia.lepas();
  assert.deepEqual(g.dunia.log.filter((l) => l[0] === 'luncurPenjelajah').map(([, x, y]) => ({ x, y })), [s.a, s.b]
    .filter((p) => !sama(p, JARAK[0].mula) || p === s.b));
  const k = g.k();
  assert.deepEqual([k.jarak.nombor, k.jarak.teks, k.jarak.betul, k.sibuk, k.silap], [2, '', false, false, 0]);
  assert.deepEqual(k.posisi, s.b);
});

test('jarak: Bantuan percuma apabila titik nampak, mengehadkan kepada 2 bintang apabila tersembunyi', async () => {
  const g = sedia();
  g.aksi.mulaMisi('d1');
  g.aksi.togolBantuan();
  assert.equal(g.k().jarak.bantuan, true);
  await main3Bintang(g, JARAK[0]);
  assert.equal(g.k().keputusan.bintang, 3);

  g.aksi.mulaMisi(TERSEMBUNYI.id);
  assert.deepEqual(g.dunia.akhir('lokasi'), [[]]);
  const mesej = g.mesej.length;
  g.aksi.togolBantuan();
  assert.equal(g.dunia.akhir('lokasi')[0].length, 2);
  g.aksi.togolBantuan();
  assert.deepEqual([g.dunia.akhir('lokasi'), g.dunia.akhir('garisJarak')], [[[]], [null]]);
  g.aksi.togolBantuan();
  assert.equal(g.mesej.length, mesej + 1); // diberitahu sekali sahaja
  await main3Bintang(g, TERSEMBUNYI);
  assert.deepEqual([g.k().keputusan.bintang, g.k().keputusan.silap], [2, 0]);
  g.aksi.ulang();
  await main3Bintang(g, TERSEMBUNYI);
  assert.equal(g.k().keputusan.bintang, 3);
});

// ---------- Portal Coordinates ----------

const PORTAL = MISI.find((m) => m.zon === 'portal');
const [PUSINGAN] = PORTAL.pusingan;
const SALAH = PUSINGAN.portal.find((p) => !sama(p, PUSINGAN.jawapan));
const mulaPortal = (pilihan) => {
  const g = sedia(pilihan);
  g.aksi.mulaMisi(PORTAL.id);
  return g;
};
const jalanKe = (g, p) => {
  const sekat = g.k().portal.portal.filter((q) => !sama(q, p) && !sama(q, g.k().posisi));
  return jalan(g, laluan(g.k().posisi, p, sekat) ?? laluan(g.k().posisi, p));
};

test('portal: tekan Masuk berjalan dahulu; portal salah padam dan tidak boleh dimasuki lagi', async () => {
  const g = mulaPortal();
  sentuh(g, SALAH);
  assert.deepEqual(g.k().pilihan, { ...SALAH, boleh: true, tindakan: 'masuk' });
  g.aksi.pergi();
  await tenang();
  assert.deepEqual([g.k().posisi, g.k().silap, g.k().portal.diPortal, g.k().sibuk], [SALAH, 1, false, false]);
  assert.equal(g.mesej.at(-1).teks, diagnosisPortal(SALAH, PUSINGAN).teks);
  assert.deepEqual(g.dunia.akhir('portalTanda'), [SALAH.x, SALAH.y, 'salah']);
  g.aksi.pergi();
  sentuh(g, SALAH);
  assert.notEqual(g.k().pilihan.tindakan, 'masuk');
  g.aksi.pergi();
  await tenang();
  assert.deepEqual([g.k().silap, g.mesej.at(-1).jenis], [1, 'info']);
});

test('portal: berjalan ke atas portal tidak memasukinya sehingga butang ditekan', async () => {
  const g = mulaPortal();
  await jalanKe(g, SALAH);
  assert.deepEqual([g.k().silap, g.k().portal.diPortal, g.k().portal.nombor], [0, true, 1]);
  await jalanKe(g, PUSINGAN.jawapan);
  assert.deepEqual([g.k().portal.diPortal, g.k().portal.nombor, g.k().pilihan], [true, 1, null]);
  g.aksi.pergi();
  await tenang();
  const k = g.k();
  assert.deepEqual([k.portal.nombor, k.silap, k.posisi, k.sibuk], [2, 0, PUSINGAN.jawapan, false]);
  assert.deepEqual(g.dunia.akhir('portalSet'), [PORTAL.pusingan[1].portal.map(({ x, y }) => ({ x, y }))]);
});

test('portal: titik biasa dituju tanpa cubaan masuk', async () => {
  const g = mulaPortal();
  const p = kosong([...PUSINGAN.portal, PORTAL.mula]);
  sentuh(g, p);
  assert.equal(g.k().pilihan.tindakan, 'pergi');
  g.aksi.pergi();
  await tenang();
  g.aksi.pergi();
  await tenang();
  assert.deepEqual([g.k().posisi, g.k().silap, g.dunia.bilang('portalTanda')], [p, 0, 0]);
});

test('portal: D-pad semasa berjalan membatalkan masuk', async () => {
  const g = mulaPortal({ manual: true });
  sentuh(g, SALAH);
  g.aksi.pergi();
  await g.dunia.lepas();
  g.aksi.arah(SALAH.x > 0 ? -1 : 1, 0);
  while (g.dunia.menunggu.length) await g.dunia.lepas();
  assert.deepEqual([g.k().silap, g.dunia.bilang('portalTanda'), g.k().sibuk], [0, 0, false]);
});

test('portal: tekanan berganda dikira sekali, dan arahan lama tidak terbawa ke pusingan baharu', async () => {
  const g = mulaPortal({ manual: true });
  sentuh(g, SALAH);
  g.aksi.pergi();
  g.aksi.pergi();
  while (!g.k().silap) await g.dunia.lepas();
  g.aksi.pergi();
  assert.equal(g.mesej.at(-1).jenis, 'salah'); // diagnosis tidak digantikan
  while (g.dunia.menunggu.length) await g.dunia.lepas();
  assert.equal(g.k().silap, 1);

  sentuh(g, PUSINGAN.jawapan);
  g.aksi.pergi();
  while (!g.dunia.bilang('masukPortal')) await g.dunia.lepas();
  g.aksi.arah(1, 0);
  sentuh(g, SALAH);
  g.aksi.pergi();
  while (g.dunia.menunggu.length) await g.dunia.lepas();
  const k = g.k();
  assert.deepEqual([k.portal.nombor, k.posisi, k.pilihan, k.silap, k.sibuk], [2, PUSINGAN.jawapan, null, 1, false]);
});
