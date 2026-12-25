// Keadaan permainan. Tiada DOM dan tiada three di sini supaya boleh diuji dalam Node.
//
// Dua peraturan menjaga mesin keadaan ini:
// 1. Keadaan logik (kedudukan, langkah, ganjaran) dikemas kini serta-merta; animasi hanya menyusul.
// 2. `larian` bertambah setiap kali misi bermula atau ditinggalkan. Kerja async yang memegang
//    nombor lama mesti berhenti tanpa menyentuh apa-apa.
//
// Peraturan graf, jarak dan portal berada di jenis/.
import {
  HAD, fmt, sama, dalamHad, snap, laluan, garisLurusBersih,
  langkahMinimum, bintang as kiraBintang, xpMisi, levelDaripadaXp,
} from './logik.js';
import { MISI, ZON, misiRawak as janaMisiRawak } from './misi.js';
import { cariTitik, diagnosisTerbaik, titik } from './jenis/kongsi.js';
import { createGraf } from './jenis/graf.js';
import { createJarak } from './jenis/jarak.js';
import { createPortal } from './jenis/portal.js';

const TOLERANSI_LUAR = 0.75;
// Jenis baharu menyimpan keadaan dan peraturannya sendiri. Satu contoh dibina bagi setiap permulaan misi,
// jadi tiada keadaan lama yang boleh terbawa. Kaedah yang tiada bermaksud tingkah laku biasa di bawah digunakan.
const JENIS = { graf: createGraf, jarak: createJarak, portal: createPortal };

export function createPermainan({ dunia, ui, simpanan, bunyi, rng = Math.random }) {
  let data = simpanan.muat();
  let larian = 0;
  let fasa = 'menu'; // menu | main | raikan | tamat
  let misi = null;
  let modul = null; // peraturan misi semasa untuk graf, jarak dan portal
  let zonDipilih = ZON[0].id;
  let tema = null;
  let bintangRawak = 0; // bintang terbaik misi rawak semasa, supaya ulangan tidak memberi XP penuh lagi
  let sasaran = [];
  let suar = [];
  let suarDipilih = null;
  let seretan = null; // {id, titik|null}
  let posisi = { x: 0, y: 0 };
  let langkah = 0;
  let silap = 0;
  let pilihan = null;
  let gerbangBuka = false;
  let sibuk = false;
  let giliran = null; // paling banyak satu arahan menunggu
  let perjalanan = null; // {henti} semasa "Pergi" berjalan
  let mengimbas = false;
  let pandangan = '3d';
  let keputusan = null;
  let tutorialDitunjuk = false;

  bunyi.setHidup(data.bunyi);

  // ---------- Snapshot ----------

  const bintangMisi = (id) => data.misi[id]?.bintang ?? 0;
  const sebelum = (i) => (i > 0 && MISI[i - 1].zon === MISI[i].zon ? MISI[i - 1] : null);
  const terkunci = (i) => sebelum(i) !== null && bintangMisi(sebelum(i).id) === 0;
  const adaRawak = () => misi !== null && !MISI.includes(misi);

  function bolehTuju(p) {
    if (misi.jenis === 'letak') return suarDipilih !== null;
    if (sama(p, posisi)) return false;
    return misi.jenis === 'navigasi'
      ? garisLurusBersih(posisi, p, misi.halangan)
      : laluan(posisi, p, misi.halangan) !== null;
  }

  const tindakanPilihan = (p) => modul?.tindakan?.(p)
    ?? { boleh: bolehTuju(p), tindakan: misi.jenis === 'letak' ? 'letak' : 'pergi' };

  function keadaan() {
    const senaraiMisi = MISI.map((m, i) => ({
      id: m.id, zon: m.zon, nombor: m.nombor, modul: m.modul, jenis: m.jenis, tajuk: m.tajuk,
      terkunci: terkunci(i), bintang: bintangMisi(m.id), selesai: bintangMisi(m.id) > 0,
    }));
    const papar = (misi?.jenis === 'letak' ? seretan?.titik ?? pilihan : modul?.posisiPapar?.()) ?? posisi;
    return {
      skrin: fasa === 'raikan' ? 'main' : fasa,
      profil: {
        xp: data.xp,
        ...levelDaripadaXp(data.xp),
        bintangJumlah: senaraiMisi.reduce((n, m) => n + m.bintang, 0),
        bintangMaks: MISI.length * 3,
      },
      senaraiMisi,
      zonDipilih,
      misiSeterusnya: senaraiMisi.find((m) => m.zon === zonDipilih && !m.selesai)?.id ?? null,
      misi: misi && {
        id: misi.id, zon: misi.zon, nombor: misi.nombor, modul: misi.modul, jenis: misi.jenis, tajuk: misi.tajuk,
        arahan: misi.arahan, destinasi: misi.destinasi && titik(misi.destinasi),
        hadLangkah: misi.hadLangkah, rawak: adaRawak(),
      },
      sasaran: sasaran.map((s) => ({ ...s })),
      suar: suar.map((s) => ({ ...s })),
      suarDipilih,
      posisi: titik(posisi),
      posisiPapar: titik(papar),
      langkah,
      silap,
      pilihan: pilihan && { ...pilihan, ...tindakanPilihan(pilihan) },
      gerbangBuka,
      sibuk,
      pandangan,
      bunyi: data.bunyi,
      keputusan,
      graf: null,
      jarak: null,
      portal: null,
      ...modul?.keadaan(),
    };
  }

  const papar = () => ui.papar(keadaan());

  // Animasi yang gagal tidak boleh membekukan permainan.
  async function animasi(mula) {
    try {
      await mula();
    } catch (ralat) {
      console.error(ralat);
    }
  }

  // ---------- Mula dan tinggal ----------

  function kosongkan() {
    larian += 1;
    modul = null;
    sasaran = [];
    suar = [];
    suarDipilih = null;
    seretan = null;
    pilihan = null;
    langkah = 0;
    silap = 0;
    gerbangBuka = false;
    sibuk = false;
    giliran = null;
    perjalanan = null;
    mengimbas = false;
    keputusan = null;
    dunia.sorot(null);
    dunia.suarBuangSemua();
  }

  function gunaTema(zon) {
    zonDipilih = zon;
    if (zon === tema) return;
    tema = zon;
    dunia.setTema(zon);
  }

  function pilihZon(id) {
    if (fasa !== 'menu' || !ZON.some((z) => z.id === id)) return;
    gunaTema(id);
    bunyi.main('klik');
    papar();
  }

  // Apa yang modul jenis boleh lihat dan ubah.
  function binaInti() {
    const token = larian;
    return {
      dunia,
      bunyi,
      misi,
      hidup: () => token === larian,
      posisi: () => posisi,
      pindah: (p) => { posisi = titik(p); },
      pilihan: () => pilihan,
      mesej: (jenis, teks) => ui.mesej({ jenis, teks }),
      salah: tandaSalah,
      lupakanGiliran: () => { giliran = null; },
      async sibukkan(kerjaModul) {
        sibuk = true;
        papar();
        await kerjaModul();
        if (token !== larian) return;
        sibuk = false;
        papar();
      },
      papar, animasi, tandaPilihan, hantar, menang,
    };
  }

  function mulakan(m) {
    kosongkan();
    misi = m;
    gunaTema(m.zon);
    fasa = 'main';
    posisi = titik(m.mula);
    const senarai = m.sasaran.map((s) => ({ ...titik(s), selesai: false }));
    if (m.jenis === 'letak') suar = senarai.map((s, i) => ({ id: `s${i + 1}`, ...s }));
    else sasaran = senarai;
    gerbangBuka = m.jenis === 'navigasi' && sasaran.length === 0;

    dunia.setMod('main');
    dunia.pasangMisi({
      jenis: m.jenis,
      mula: titik(m.mula),
      halangan: m.halangan.map(titik),
      destinasi: m.destinasi && titik(m.destinasi),
      sasaranNampak: m.jenis === 'navigasi' ? sasaran.map(titik) : [],
    });
    if (m.jenis === 'navigasi') dunia.bukaGerbang(gerbangBuka);
    modul = JENIS[m.jenis]?.(binaInti()) ?? null;
    modul?.mula?.();
    papar();
    if (m.zon === ZON[0].id && !data.tutorial && !tutorialDitunjuk) {
      tutorialDitunjuk = true;
      ui.tunjukTutorial();
    }
  }

  function mulaMisi(id) {
    const i = MISI.findIndex((m) => m.id === id);
    if (i < 0) return;
    if (terkunci(i)) {
      ui.mesej({ jenis: 'info', teks: `Selesaikan Misi ${sebelum(i).nombor} dahulu.` });
      return;
    }
    mulakan(MISI[i]);
  }

  function misiRawak(zon = zonDipilih) {
    const jenis = [...new Set(MISI.filter((m) => m.zon === zon).map((m) => m.jenis))];
    if (!jenis.length) return;
    bintangRawak = 0;
    mulakan(janaMisiRawak(rng, jenis[Math.floor(rng() * jenis.length)]));
  }

  function seterusnya() {
    if (fasa !== 'tamat') return;
    if (adaRawak()) misiRawak(misi.zon);
    else if (keputusan.seterusnya) mulaMisi(keputusan.seterusnya);
  }

  function ulang() {
    if (misi) mulakan(misi);
  }

  function keMenu() {
    kosongkan();
    misi = null;
    fasa = 'menu';
    posisi = { x: 0, y: 0 };
    gunaTema(zonDipilih);
    dunia.setMod('menu');
    // Pulau di belakang menu berkongsi pentas dengan misi, jadi objek misi lama dibersihkan.
    dunia.pasangMisi({ jenis: null, mula: posisi, halangan: [], destinasi: null, sasaranNampak: [] });
    papar();
  }

  // ---------- Tamat ----------

  // Ganjaran disimpan sebelum raikan, jadi keluar semasa raikan tidak menghilangkannya
  // dan tiada laluan yang boleh memberikannya dua kali.
  // `persembahan` ialah animasi khas jenis misi, dimainkan sebelum raikan.
  async function menang(p, persembahan) {
    const token = larian;
    fasa = 'raikan';
    sibuk = true;
    giliran = null;
    pilihan = null;
    suarDipilih = null;
    dunia.sorot(null);

    const rawak = adaRawak();
    const lama = rawak ? bintangRawak : bintangMisi(misi.id);
    const dapat = Math.min(kiraBintang(misi, { langkah, silap }), modul?.bintangMaks?.() ?? 3);
    const xpDapat = xpMisi(misi, dapat, lama);
    const levelLama = levelDaripadaXp(data.xp).level;
    const terbaik = Math.max(lama, dapat);
    data = {
      ...data,
      xp: data.xp + xpDapat,
      misi: rawak ? data.misi : { ...data.misi, [misi.id]: { bintang: terbaik } },
    };
    if (rawak) bintangRawak = terbaik;
    simpanan.simpan(data);

    const levelBaharu = levelDaripadaXp(data.xp).level;
    const hasil = {
      berjaya: true,
      bintang: dapat,
      xpDapat,
      levelNaik: levelBaharu > levelLama ? levelBaharu : null,
      langkah,
      langkahMin: langkahMinimum(misi),
      silap,
      seterusnya: rawak ? null : misiSelepas(misi),
    };

    papar();
    if (persembahan) {
      bunyi.main('betul');
      await animasi(persembahan);
      if (token !== larian) return;
    }
    bunyi.main('siap');
    await animasi(() => dunia.raikan(p.x, p.y));
    if (token !== larian) return;
    tamatkan(hasil);
    if (hasil.levelNaik) bunyi.main('level');
  }

  function misiSelepas(m) {
    const n = MISI[MISI.indexOf(m) + 1];
    return n?.zon === m.zon ? n.id : null;
  }

  function kehabisanLangkah() {
    pilihan = null;
    giliran = null;
    dunia.sorot(null);
    bunyi.main('salah');
    tamatkan({
      berjaya: false, bintang: 0, xpDapat: 0, levelNaik: null,
      langkah, langkahMin: langkahMinimum(misi), silap, seterusnya: null,
    });
  }

  function tamatkan(hasil) {
    fasa = 'tamat';
    sibuk = false;
    keputusan = Object.freeze(hasil); // rujukan yang sama sehingga misi berikutnya
    papar();
  }

  // ---------- Arahan berturutan: arah, pergi, imbas ----------

  const kerja = {
    async arah({ dx, dy }) {
      const ke = { x: posisi.x + dx, y: posisi.y + dy };
      if (!dalamHad(ke) || misi.halangan.some((h) => sama(h, ke))) {
        bunyi.main('langgar');
        await animasi(() => dunia.langgar(dx, dy));
        return;
      }
      await melangkah(ke);
    },

    async pergi() {
      if (!pilihan || !bolehTuju(pilihan)) return;
      const token = larian;
      const ke = titik(pilihan);
      const jalan = { henti: false };
      perjalanan = jalan;
      for (const p of laluan(posisi, ke, misi.halangan)) {
        await melangkah(p);
        if (token !== larian) return;
        if (jalan.henti || fasa !== 'main') break;
      }
      perjalanan = null;
      if (!jalan.henti && sama(posisi, ke)) await modul?.masuk?.();
    },

    masuk: () => modul.masuk(),

    async imbas() {
      const token = larian;
      const p = titik(posisi);
      const kena = cariTitik(sasaran, p);
      if (kena?.selesai) {
        ui.mesej({ jenis: 'info', teks: `Artifak di ${fmt(p)} sudah ditemui. Cari koordinat yang lain.` });
        return;
      }
      mengimbas = true;
      if (kena) {
        kena.selesai = true;
        const baki = sasaran.filter((s) => !s.selesai).length;
        bunyi.main('betul');
        ui.mesej({ jenis: 'betul', teks: `Tepat! Artifak ditemui di ${fmt(p)}.${baki ? ` Tinggal ${baki} lagi.` : ''}` });
        papar();
        await animasi(() => dunia.imbas(p.x, p.y, true));
        if (token !== larian) return;
        await animasi(() => dunia.dedahObjek(p.x, p.y));
        if (token !== larian) return;
        mengimbas = false;
        if (baki === 0) await menang(p);
        return;
      }
      jawapanSalah(p, sasaran.filter((s) => !s.selesai));
      await animasi(() => dunia.imbas(p.x, p.y, false));
      if (token === larian) mengimbas = false;
    },
  };

  function hantar(perintah) {
    if (sibuk) giliran = perintah;
    else jalankan(perintah);
  }

  async function jalankan(perintah) {
    const token = larian;
    sibuk = true;
    for (let p = perintah; p; ) {
      await kerja[p.jenis](p);
      if (token !== larian || fasa !== 'main') return;
      p = giliran;
      giliran = null;
    }
    sibuk = false;
    papar();
  }

  async function melangkah(ke) {
    const token = larian;
    posisi = titik(ke);
    langkah += 1;
    if (pilihan && sama(pilihan, posisi)) {
      pilihan = null;
      dunia.sorot(null);
    }
    bunyi.main('langkah');
    papar();
    dunia.ikut(ke.x, ke.y);
    await animasi(() => dunia.gerakPenjelajah(ke.x, ke.y));
    if (token === larian && misi.jenis === 'navigasi') await tibaNavigasi();
  }

  async function tibaNavigasi() {
    const kutipan = sasaran.find((s) => !s.selesai && sama(s, posisi));
    const diGerbang = sama(posisi, misi.destinasi);
    if (kutipan) {
      kutipan.selesai = true;
      gerbangBuka = sasaran.every((s) => s.selesai);
      dunia.kutip(posisi.x, posisi.y);
      bunyi.main('betul');
      if (gerbangBuka) dunia.bukaGerbang(true);
      if (!diGerbang) {
        ui.mesej({
          jenis: 'betul',
          teks: gerbangBuka
            ? `Semua artifak dikutip. Gerbang di ${fmt(misi.destinasi)} sudah terbuka.`
            : `Artifak di ${fmt(posisi)} dikutip.`,
        });
      }
      papar();
    }
    // Menang disemak dahulu: tiba tepat pada had langkah masih dikira berjaya.
    if (diGerbang && gerbangBuka) {
      await menang(titik(posisi));
      return;
    }
    if (misi.hadLangkah !== null && langkah >= misi.hadLangkah) {
      kehabisanLangkah();
      return;
    }
    if (diGerbang) {
      const baki = sasaran.filter((s) => !s.selesai).length;
      ui.mesej({ jenis: 'info', teks: `Gerbang masih tertutup. Kutip ${baki} artifak lagi dahulu.` });
    }
  }

  function tandaSalah(teks) {
    silap += 1;
    bunyi.main('salah');
    ui.mesej({ jenis: 'salah', teks });
    papar();
  }

  const jawapanSalah = (p, calon) => tandaSalah(diagnosisTerbaik(p, calon).teks);

  // ---------- Suar ----------

  function letakSuar(s, p) {
    pilihan = null;
    dunia.sorot(null);
    if (!sama(s, p)) {
      suarDipilih = null; // kembali ke dulang, jadi ketikan berikutnya memilihnya semula
      jawapanSalah(p, [s]);
      animasi(() => dunia.imbas(p.x, p.y, false));
      return;
    }
    s.selesai = true;
    suarDipilih = null;
    dunia.suarLetak(s.id, p.x, p.y);
    if (suar.every((b) => b.selesai)) {
      menang(p);
      return;
    }
    bunyi.main('betul');
    ui.mesej({ jenis: 'betul', teks: `Tepat! Suar dipasang di ${fmt(p)}.` });
    papar();
  }

  // Koordinat tepat di bawah piksel, atau null jika jelas di luar satah.
  function satahDiSkrin(px, py) {
    const k = dunia.skrinKeKoordinat(px, py);
    return k && Math.max(Math.abs(k.x), Math.abs(k.y)) <= HAD + TOLERANSI_LUAR ? k : null;
  }

  function titikDiSkrin(px, py) {
    const k = satahDiSkrin(px, py);
    return k && snap(k);
  }

  function gerakSeretan(px, py) {
    const p = titikDiSkrin(px, py);
    const lama = seretan.titik;
    if (p === lama || (p && lama && sama(p, lama))) return;
    seretan.titik = p;
    dunia.sorot(p, 'seret');
    papar();
  }

  function seret(id, peringkat, px, py) {
    if (fasa !== 'main') return;
    if (peringkat === 'mula') {
      const s = suar.find((b) => b.id === id);
      // Jari kedua tidak boleh merampas seretan yang sedang berjalan.
      if (!s || s.selesai || (seretan && seretan.id !== id)) return;
      seretan = { id, titik: null };
      suarDipilih = id;
      pilihan = null;
      dunia.sorot(null);
      bunyi.main('klik');
      papar();
      return;
    }
    if (seretan?.id !== id) return;
    if (peringkat === 'gerak') {
      gerakSeretan(px, py);
      return;
    }
    const p = peringkat === 'tamat' ? titikDiSkrin(px, py) : null;
    seretan = null;
    suarDipilih = null;
    if (p) {
      letakSuar(suar.find((b) => b.id === id), p);
    } else {
      dunia.sorot(null);
      papar();
    }
  }

  function pilihSuar(id) {
    if (fasa !== 'main' || seretan) return;
    const s = suar.find((b) => b.id === id);
    if (!s || s.selesai) return;
    suarDipilih = suarDipilih === id ? null : id;
    bunyi.main('klik');
    papar();
  }

  // ---------- Input pemain ----------

  function tandaPilihan(p) {
    pilihan = p;
    dunia.sorot(p, 'pilih');
    papar();
  }

  const menyeret = () => seretan !== null || Boolean(modul?.menarik?.());

  function hentikanPerjalanan() {
    if (!perjalanan) return;
    perjalanan.henti = true;
    giliran = null;
  }

  function arah(dx, dy) {
    if (fasa !== 'main' || menyeret() || Math.abs(dx) + Math.abs(dy) !== 1) return;
    if (misi.jenis === 'letak') {
      // Penjelajah tidak berperanan dalam misi letak, jadi anak panah menggerakkan titik pilihan.
      const dari = pilihan ?? posisi;
      const ke = { x: dari.x + dx, y: dari.y + dy };
      if (dalamHad(ke)) tandaPilihan(ke);
      return;
    }
    if (modul?.arah) {
      modul.arah(dx, dy);
      return;
    }
    hentikanPerjalanan();
    hantar({ jenis: 'arah', dx, dy });
  }

  function imbas() {
    // Semasa "Pergi", imbasan menunggu sehingga penjelajah tiba.
    if (fasa !== 'main' || misi.jenis !== 'cari' || mengimbas) return;
    hantar({ jenis: 'imbas' });
  }

  function pilih(px, py) {
    if (fasa !== 'main' || menyeret()) return;
    if (modul?.sentuh) {
      modul.sentuh(satahDiSkrin(px, py));
      return;
    }
    hentikanPerjalanan();
    const p = titikDiSkrin(px, py);
    if (p) bunyi.main('klik');
    tandaPilihan(p);
  }

  function pergi() {
    if (fasa !== 'main' || menyeret()) return;
    if (modul?.pergi) {
      modul.pergi();
      return;
    }
    if (modul?.pergiDiTempat && (!pilihan || sama(pilihan, posisi))) {
      modul.pergiDiTempat();
      return;
    }
    if (!pilihan) return;
    if (misi.jenis === 'letak') {
      const s = suar.find((b) => b.id === suarDipilih);
      if (s) letakSuar(s, pilihan);
      else ui.mesej({ jenis: 'info', teks: 'Pilih suar dahulu.' });
      return;
    }
    if (perjalanan && !perjalanan.henti) return;
    if (!bolehTuju(pilihan)) {
      let teks = 'Titik ini tidak boleh dituju.';
      if (sama(pilihan, posisi)) teks = `Kamu sudah berada di ${fmt(posisi)}.`;
      else if (misi.jenis === 'navigasi') teks = 'Pilih titik pada garis lurus yang tiada halangan.';
      ui.mesej({ jenis: 'info', teks });
      return;
    }
    hantar({ jenis: 'pergi' });
  }

  function batal() {
    if (fasa !== 'main') return;
    hentikanPerjalanan();
    giliran = null;
    seretan = null;
    suarDipilih = null;
    modul?.batal?.();
    tandaPilihan(null);
  }

  // Seretan garis pada satah. 'mula' memulangkan true jika seretan itu milik modul, bukan pan.
  function tarik(peringkat, px, py) {
    if (fasa !== 'main' || !modul?.tarik) return false;
    return modul.tarik(peringkat, peringkat === 'batal' ? null : satahDiSkrin(px, py));
  }

  // Kekunci nombor dan butang jawapan Distance Mission.
  const jawab = (nama) => (...hujah) => {
    if (fasa === 'main') modul?.[nama]?.(...hujah);
  };

  // Kamera dikunci semasa menyeret supaya titik di bawah suar tidak beralih.
  const kameraBebas = () => fasa === 'main' && !menyeret();

  // (px, py) ialah kedudukan jari sekarang; dunia memerlukannya untuk pan yang tepat dalam perspektif.
  function geser(dx, dy, px, py) {
    if (kameraBebas()) dunia.geser(dx, dy, px, py);
  }

  function zum(faktor, px, py) {
    if (!kameraBebas()) return;
    if (px === undefined) {
      const fokus = pilihan ?? posisi;
      ({ px, py } = dunia.koordinatKeSkrin(fokus.x, fokus.y));
    }
    dunia.zum(faktor, px, py);
  }

  function togolPandangan() {
    if (!kameraBebas()) return;
    pandangan = pandangan === '3d' ? 'atas' : '3d';
    dunia.setPandangan(pandangan);
    papar();
  }

  function pusatkan() {
    if (kameraBebas()) dunia.pusatkan();
  }

  // ---------- Tetapan ----------

  function togolBunyi() {
    data = { ...data, bunyi: !data.bunyi };
    simpanan.simpan(data);
    bunyi.setHidup(data.bunyi);
    bunyi.main('klik');
    papar();
  }

  function resetKemajuan() {
    simpanan.padam();
    data = { ...data, xp: 0, misi: {}, tutorial: false };
    simpanan.simpan(data);
    tutorialDitunjuk = false;
    keMenu();
  }

  function tutorialSelesai() {
    if (data.tutorial) return;
    data = { ...data, tutorial: true };
    simpanan.simpan(data);
  }

  return {
    keadaan,
    aksi: {
      mulaMisi, misiRawak, seterusnya, ulang, keMenu,
      pilihZon, arah, imbas, pilih, pergi, batal, pilihSuar, seret, tarik,
      taip: jawab('taip'), hantarJawapan: jawab('hantarJawapan'), togolBantuan: jawab('togolBantuan'),
      geser, zum, togolPandangan, pusatkan,
      togolBunyi, resetKemajuan, tutorialSelesai,
    },
  };
}
