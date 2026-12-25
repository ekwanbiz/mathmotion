// Animasi berasaskan promise, digerakkan oleh jam gelung lukisan.
// Pemasa sandaran menamatkan animasi jika gelung berhenti atau tab tersembunyi.
const LEWAT_SANDARAN = 350;

export const linear = (t) => t;
export const lembut = (t) => t * t * (3 - 2 * t);
export const keluar = (t) => 1 - (1 - t) ** 3;
export const lantun = (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;

export function createAnimasi() {
  const senarai = new Set();

  function main(ms, langkah, lengkung = lembut) {
    let selesai;
    const janji = new Promise((r) => { selesai = r; });
    const a = {
      t: 0, ms, langkah, lengkung, janji,
      tutup(akhir) {
        if (!senarai.delete(a)) return;
        clearTimeout(a.pemasa);
        if (akhir) langkah(1);
        selesai();
      },
    };
    a.pemasa = setTimeout(() => a.tutup(true), ms + LEWAT_SANDARAN);
    senarai.add(a);
    langkah(lengkung(0));
    return a;
  }

  return {
    main,
    maju(dt) {
      for (const a of [...senarai]) {
        a.t += dt * 1000;
        if (a.t >= a.ms) a.tutup(true);
        else a.langkah(a.lengkung(a.t / a.ms));
      }
    },
    batalSemua() { for (const a of [...senarai]) a.tutup(false); },
    get aktif() { return senarai.size > 0; },
  };
}
