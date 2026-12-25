// Simpanan kemajuan. Data rosak dibaiki, dan permainan tetap berjalan jika storan disekat.

const KUNCI = 'coordinateWorld';
const VERSI = 1;

const objek = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

/** Menukar apa-apa data mentah kepada bentuk versi semasa. Medan yang tidak sah dibuang. */
export function migrate(mentah) {
  const asal = objek(mentah) ? mentah : {};
  const misi = {};
  for (const [id, rekod] of Object.entries(objek(asal.misi) ? asal.misi : {})) {
    const bintang = objek(rekod) ? rekod.bintang : null;
    if (/^[a-z]\w*$/i.test(id) && Number.isInteger(bintang) && bintang >= 1) {
      misi[id] = { bintang: Math.min(3, bintang) };
    }
  }
  // Jika XP hilang atau rosak, kira semula daripada misi yang sudah selesai.
  const xpMisiSelesai = Object.values(misi).reduce((j, m) => j + 100 + 25 * m.bintang, 0);
  const xpSah = Number.isFinite(asal.xp) && asal.xp >= 0 && asal.xp <= Number.MAX_SAFE_INTEGER;
  return {
    versi: VERSI,
    xp: xpSah ? Math.floor(asal.xp) : xpMisiSelesai,
    misi,
    bunyi: typeof asal.bunyi === 'boolean' ? asal.bunyi : true,
    tutorial: asal.tutorial === true,
  };
}

/** `storage` ialah localStorage atau null. */
export function createSimpanan(storage) {
  let ingatan = null; // salinan sesi ini, digunakan apabila storan gagal

  return {
    muat() {
      let teks = ingatan;
      if (teks === null) {
        try {
          teks = storage.getItem(KUNCI);
        } catch {
          teks = null;
        }
      }
      try {
        return migrate(JSON.parse(teks));
      } catch {
        return migrate(null);
      }
    },

    /** Mengembalikan false jika data hanya dapat disimpan untuk sesi ini. */
    simpan(data) {
      const teks = JSON.stringify(migrate(data));
      try {
        storage.setItem(KUNCI, teks);
        ingatan = null;
        return true;
      } catch {
        ingatan = teks;
        return false;
      }
    },

    padam() {
      ingatan = null;
      try {
        storage.removeItem(KUNCI);
      } catch {
        ingatan = 'null'; // storan tidak dapat dipadam, jadi abaikan isinya sepanjang sesi ini
      }
    },
  };
}
