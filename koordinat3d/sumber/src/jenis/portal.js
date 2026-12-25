// Portal Coordinates: cari satu-satunya portal yang memenuhi semua petunjuk.
// Pergerakan dikendalikan oleh permainan.js; modul ini hanya tahu tentang portal.
import { diagnosisPortal, fmt, petunjukTeks, sama } from '../logik.js';
import { cariTitik, titik } from './kongsi.js';

export function createPortal(inti) {
  const { dunia, bunyi, misi: { pusingan } } = inti;
  let i = 0;
  let portal = [];
  let mencuba = false; // animasi masuk sedang berjalan

  function pasangPusingan() {
    portal = pusingan[i].portal.map((p) => ({ ...titik(p), salah: false }));
    mencuba = false;
    dunia.portalSet(portal.map(titik));
  }

  const portalHidup = (p) => {
    const ada = cariTitik(portal, p);
    return ada && !ada.salah ? ada : null;
  };

  async function masuk() {
    const p = portalHidup(inti.posisi());
    if (!p) return;
    const tempat = titik(p);
    mencuba = true;
    inti.tandaPilihan(null);
    if (!sama(p, pusingan[i].jawapan)) {
      p.salah = true;
      dunia.portalTanda(p.x, p.y, 'salah');
      inti.salah(diagnosisPortal(tempat, pusingan[i]).teks);
      await inti.animasi(() => dunia.imbas(p.x, p.y, false));
      mencuba = false;
      return;
    }
    dunia.portalTanda(p.x, p.y, 'betul');
    const persembahan = () => dunia.masukPortal(tempat.x, tempat.y);
    if (i === pusingan.length - 1) {
      inti.mesej('betul', `Tepat! ${fmt(tempat)} memenuhi semua petunjuk.`);
      await inti.menang(tempat, persembahan);
      return;
    }
    inti.mesej('betul', `Tepat! ${fmt(tempat)} memenuhi semua petunjuk. Bersedia untuk portal seterusnya.`);
    bunyi.main('portal');
    await inti.animasi(persembahan);
    if (!inti.hidup()) return;
    i += 1;
    // Arahan yang ditekan semasa animasi ditujukan kepada pusingan lama.
    inti.lupakanGiliran();
    inti.tandaPilihan(null);
    pasangPusingan();
    inti.papar();
  }

  return {
    mula: pasangPusingan,
    keadaan: () => ({
      portal: {
        nombor: i + 1, jumlah: pusingan.length,
        petunjuk: pusingan[i].petunjuk.map(petunjukTeks),
        portal: portal.map((p) => ({ ...p })),
        diPortal: portalHidup(inti.posisi()) !== null,
      },
    }),
    tindakan: (p) => (portalHidup(p) ? { boleh: true, tindakan: 'masuk' } : null),
    masuk,

    /** Butang ditekan tanpa titik lain dipilih: cuba portal di bawah kaki. */
    pergiDiTempat() {
      const p = inti.posisi();
      if (mencuba) return;
      if (portalHidup(p)) inti.hantar({ jenis: 'masuk' });
      else if (cariTitik(portal, p)) inti.mesej('info', 'Portal ini sudah padam. Cuba portal yang lain.');
      else inti.mesej('info', 'Pilih satu portal, atau berjalan ke atasnya dahulu.');
    },
  };
}
