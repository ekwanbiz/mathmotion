// Graph Builder: plot titik, kemudian sambungkannya.
//
// Garis disimpan sebagai set sisi, bukan satu rantaian. Jadi pemain boleh bermula di mana-mana titik,
// ke mana-mana arah, dan menyambung semula selepas berhenti; hanya pasangan yang bukan sisi dikira salah.
import { contohGraf, dalamHad, fmt, fmtNombor, fmtPersamaan, sama, snap } from '../logik.js';
import { diagnosisTerbaik, titik } from './kongsi.js';

const JEJARI_PEGANG = 0.8; // unit satah: jari dekat dengan titik sudah memadai untuk memegang atau tiba
const JEJARI_LALU = 0.5; // lebih ketat apabila jari sekadar lalu, atau untuk mengira kesilapan
const SELA_LALUAN = 0.2; // seretan pantas melangkau titik jika hanya kedudukan acara diperiksa

export function createGraf(inti) {
  const { dunia, bunyi, misi: { graf } } = inti;
  const senarai = graf.titik.map((t) => ({
    label: t.label, x: t.x, y: t.y, sembunyi: t.sembunyi, selesai: false,
  }));
  const jumlahGaris = graf.tutup ? senarai.length : senarai.length - 1;
  const garis = new Set(); // garis i menghubungkan titik i dengan titik selepasnya
  let fasa = 'plot'; // plot | sambung | siap
  let dari = null;
  let tumpu = null; // titik papan kekunci semasa menyambung
  let tarikan = null; // {k, titik} kedudukan jari terakhir

  const nama = (t) => t.label ?? fmt(t);
  const namaDalamAyat = graf.nama[0].toLowerCase() + graf.nama.slice(1);

  // ---------- Plot ----------

  function terangkanSalah(p) {
    const baki = senarai.filter((t) => !t.selesai);
    if (graf.persamaan) {
      const x = `x = ${fmtNombor(p.x)}`;
      const padan = senarai.find((t) => t.x === p.x);
      if (!padan) return `Titik ini ialah ${fmt(p)}, tetapi ${x} tiada dalam jadual. Pilih satu nilai x daripada jadual.`;
      if (padan.selesai) return `Titik untuk ${x} sudah diplot. Pilih nilai x yang lain.`;
      return `Titik ini ialah ${fmt(p)}. Gantikan ${x} ke dalam ${fmtPersamaan(graf.persamaan)}, kemudian kira semula y.`;
    }
    // Koordinat bucu yang tersembunyi tidak boleh terbocor melalui diagnosis.
    const nampak = baki.filter((t) => !t.sembunyi);
    const tersembunyi = baki.find((t) => t.sembunyi);
    const d = nampak.length ? diagnosisTerbaik(p, nampak) : null;
    if (!tersembunyi || (d && d.kod !== 'jauh')) return d.teks;
    return `Titik ini ialah ${fmt(p)}. Titik ${nama(tersembunyi)} mesti melengkapkan ${namaDalamAyat}. Banding arah dan panjang sisi yang bertentangan.`;
  }

  function plot(p) {
    const i = senarai.findIndex((t) => sama(t, p));
    inti.tandaPilihan(null);
    if (i >= 0 && senarai[i].selesai) {
      inti.mesej('info', `Titik di ${fmt(p)} sudah diplot. Pilih titik yang lain.`);
      return;
    }
    if (i < 0) {
      inti.salah(terangkanSalah(p));
      inti.animasi(() => dunia.imbas(p.x, p.y, false));
      return;
    }
    const t = senarai[i];
    t.selesai = true;
    dunia.titikPlot(`t${i}`, t.x, t.y, t.label);
    if (senarai.every((s) => s.selesai)) {
      fasa = 'sambung';
      bunyi.main('betul');
      inti.mesej('betul', 'Semua titik sudah diplot. Seret dari titik ke titik untuk menyambungkannya.');
    } else {
      bunyi.main('plot');
      inti.mesej('betul', `Tepat! ${t.label ? `Titik ${t.label}` : 'Titik'} diplot di ${fmt(t)}.`);
    }
    inti.papar();
  }

  // ---------- Sambung ----------

  function titikDekat(k, jejari) {
    let terdekat = null;
    let had = jejari;
    senarai.forEach((t, i) => {
      const d = Math.hypot(t.x - k.x, t.y - k.y);
      if (d <= had) [terdekat, had] = [i, d];
    });
    return terdekat;
  }

  function garisAntara(i, j) {
    const selepas = (a) => (a + 1 < senarai.length ? a + 1 : graf.tutup ? 0 : null);
    if (selepas(i) === j) return i;
    return selepas(j) === i ? j : null;
  }

  const adaBaki = (i) => senarai.some((_, j) => {
    const g = garisAntara(i, j);
    return g !== null && !garis.has(g);
  });

  /** Benar jika i dan j memang bersebelahan. Melalui garis yang sudah siap hanya mengalih titik mula. */
  function sambungKe(j) {
    const g = garisAntara(dari, j);
    if (g === null) return false;
    if (!garis.has(g)) {
      garis.add(g);
      dunia.garisPlot(`g${g}`, titik(senarai[dari]), titik(senarai[j]));
      bunyi.main('garis');
    }
    dari = j;
    if (garis.size === jumlahGaris) siap();
    return true;
  }

  function salahSambung(j) {
    const [a, b] = [nama(senarai[dari]), nama(senarai[j])];
    inti.salah(graf.bentuk === 'bentuk'
      ? `${a} dan ${b} bukan titik bersebelahan. Sambung ikut tertib: ${senarai.map(nama).join(', ')}.`
      : `Ada titik yang dilangkau antara ${a} dan ${b}. Sambung titik mengikut tertib nilai x.`);
  }

  function siap() {
    const akhir = titik(senarai[dari]);
    fasa = 'siap';
    dari = null;
    tumpu = null;
    lepaskan();
    inti.mesej('betul', graf.bentuk === 'bentuk' ? `Siap! Kamu telah membina ${namaDalamAyat}.` : `Siap! Inilah graf ${graf.nama}.`);
    inti.menang(akhir, () => (graf.bentuk === 'bentuk'
      ? dunia.isiBentuk(senarai.map(titik))
      : dunia.lukisGraf(contohGraf(graf.persamaan))));
  }

  function pilihTitik(j) {
    const bersebelahan = dari !== null && garisAntara(dari, j) !== null;
    if (bersebelahan) sambungKe(j);
    else if (dari !== null && dari !== j && adaBaki(dari)) salahSambung(j);
    else {
      dari = dari === j ? null : j;
      bunyi.main('klik');
    }
    if (fasa === 'sambung') segarkan();
  }

  function segarkan() {
    dunia.sorot(tumpu ?? (dari === null ? null : titik(senarai[dari])), 'pilih');
    inti.papar();
  }

  function lepaskan() {
    if (!tarikan) return;
    tarikan = null;
    dunia.garisSementara(null, null);
  }

  // Semua titik antara kedudukan lama dan baharu diperiksa, supaya satu seretan boleh melalui beberapa titik.
  function lalui(k) {
    const { k: lama } = tarikan;
    const bahagian = Math.max(1, Math.ceil(Math.hypot(k.x - lama.x, k.y - lama.y) / SELA_LALUAN));
    for (let i = 1; i <= bahagian && fasa === 'sambung'; i += 1) {
      const t = i / bahagian;
      const j = titikDekat({ x: lama.x + (k.x - lama.x) * t, y: lama.y + (k.y - lama.y) * t }, JEJARI_LALU);
      if (j !== null && j !== dari) sambungKe(j);
    }
    if (tarikan) tarikan.k = k;
  }

  function tarik(peringkat, k) {
    if (peringkat === 'mula') {
      if (fasa !== 'sambung' || tarikan || !k) return false;
      const i = titikDekat(k, JEJARI_PEGANG);
      if (i === null) return false;
      dari = i;
      tumpu = null;
      tarikan = { k, titik: titik(senarai[i]) };
      segarkan();
      return true;
    }
    if (!tarikan) return false;
    if (peringkat === 'batal') {
      lepaskan();
      segarkan();
      return false;
    }
    if (k) {
      const dahulu = dari;
      const papar = tarikan.titik;
      lalui(k);
      if (fasa === 'siap') return true;
      tarikan.titik = snap(k);
      if (peringkat === 'gerak') {
        dunia.garisSementara(titik(senarai[dari]), k);
        if (dari !== dahulu) segarkan();
        else if (!sama(papar, tarikan.titik)) inti.papar();
        return true;
      }
    }
    if (peringkat === 'gerak') return true;
    lepaskan();
    const j = k ? titikDekat(k, JEJARI_PEGANG) : null;
    if (j !== null && j !== dari && !sambungKe(j) && titikDekat(k, JEJARI_LALU) === j) salahSambung(j);
    if (fasa === 'sambung') segarkan();
    return true;
  }

  // ---------- Input ----------

  return {
    keadaan: () => ({
      graf: {
        fasa, bentuk: graf.bentuk, nama: graf.nama, tutup: graf.tutup,
        titik: senarai.map((t) => ({ ...t })),
        disambung: garis.size, jumlahGaris, dari,
      },
    }),
    tindakan: () => ({ boleh: true, tindakan: 'plot' }),
    posisiPapar: () => tarikan?.titik ?? inti.pilihan() ?? tumpu ?? (dari === null ? null : titik(senarai[dari])),
    menarik: () => tarikan !== null,
    tarik,

    sentuh(k) {
      if (fasa === 'plot') {
        const p = k && snap(k);
        const lama = inti.pilihan();
        if (p && lama && sama(p, lama)) {
          plot(p);
          return;
        }
        if (p) bunyi.main('klik');
        inti.tandaPilihan(p);
        return;
      }
      const j = k ? titikDekat(k, JEJARI_PEGANG) : null;
      tumpu = null;
      if (j === null) segarkan();
      else pilihTitik(j);
    },

    arah(dx, dy) {
      const asal = inti.pilihan() ?? tumpu ?? (dari === null ? inti.posisi() : senarai[dari]);
      const ke = { x: asal.x + dx, y: asal.y + dy };
      if (!dalamHad(ke)) return;
      if (fasa === 'plot') {
        inti.tandaPilihan(ke);
        return;
      }
      tumpu = ke;
      segarkan();
    },

    pergi() {
      if (fasa === 'plot') {
        if (inti.pilihan()) plot(inti.pilihan());
        return;
      }
      if (!tumpu) return;
      const j = senarai.findIndex((t) => sama(t, tumpu));
      if (j >= 0) pilihTitik(j);
      else inti.mesej('info', `Tiada titik di ${fmt(tumpu)}.`);
    },

    batal() {
      lepaskan();
      dari = null;
      tumpu = null;
    },
  };
}
