// Distance Mission: kira jarak antara dua titik dan taip jawapannya.
import { diagnosisJarak, fmtJarak, jarakKuasaDua, sama, snap } from '../logik.js';
import { titik } from './kongsi.js';

const DIGIT_MAKS = 3;

export function createJarak(inti) {
  const { dunia, bunyi, misi: { soalan } } = inti;
  let i = 0;
  let teks = '';
  let akar = false;
  let bantuan = false;
  let betul = false;
  let dihadkan = false; // pernah membuka titik yang tersembunyi
  let tumpu = null; // titik yang disentuh untuk membaca koordinat

  const kini = () => soalan[i];
  const segitiga = ({ a, b }) => a.x !== b.x && a.y !== b.y;
  const pin = ({ a, b }) => [{ ...titik(a), label: 'A' }, { ...titik(b), label: 'B' }];

  function pasangSoalan() {
    const s = kini();
    teks = '';
    akar = false;
    bantuan = false;
    betul = false;
    tumpu = null;
    dunia.sorot(null);
    dunia.garisJarak(null);
    dunia.lokasi(s.nampak ? pin(s) : []);
  }

  function togolBantuan() {
    if (betul) return;
    const s = kini();
    bantuan = !bantuan;
    bunyi.main('klik');
    if (!s.nampak) dunia.lokasi(bantuan ? pin(s) : []);
    dunia.garisJarak(...(bantuan ? [titik(s.a), titik(s.b), { segitiga: segitiga(s), teks: null }] : [null]));
    if (bantuan && !s.nampak && !dihadkan) {
      dihadkan = true;
      inti.mesej('info', 'Titik A dan B kini kelihatan. Misi ini boleh memberi 2 bintang sahaja.');
    }
    inti.papar();
  }

  function taip(kekunci) {
    if (betul) return;
    if (kekunci === 'akar') akar = !akar;
    else if (kekunci === 'padam') {
      if (teks) teks = teks.slice(0, -1);
      else akar = false;
    } else if (/^\d$/.test(kekunci)) {
      if (teks === '0') teks = '';
      if (teks.length === DIGIT_MAKS) return;
      teks += kekunci;
    } else return;
    bunyi.main('klik');
    inti.papar();
  }

  // Penjelajah mula di A supaya jarak itu benar-benar dilalui.
  async function lalui(s) {
    for (const p of [s.a, s.b]) {
      if (sama(p, inti.posisi())) continue;
      inti.pindah(p);
      inti.papar();
      await inti.animasi(() => dunia.luncurPenjelajah(p.x, p.y));
      if (!inti.hidup()) return;
    }
    await inti.animasi(() => dunia.imbas(s.b.x, s.b.y, true));
  }

  function hantarJawapan() {
    if (betul) return;
    if (!teks) {
      inti.mesej('info', 'Taip jawapan dahulu.');
      return;
    }
    const s = kini();
    const d = diagnosisJarak({ akar, nilai: Number(teks) }, s);
    if (d.kod !== 'betul') {
      inti.salah(d.teks);
      return;
    }
    betul = true;
    tumpu = null;
    dunia.sorot(null);
    dunia.lokasi(pin(s));
    dunia.garisJarak(titik(s.a), titik(s.b), {
      segitiga: segitiga(s), teks: `${fmtJarak(jarakKuasaDua(s.a, s.b))} unit`,
    });
    inti.mesej('betul', d.teks);
    if (i === soalan.length - 1) {
      inti.menang(titik(s.b), () => lalui(s));
      return;
    }
    bunyi.main('betul');
    inti.sibukkan(async () => {
      await lalui(s);
      if (!inti.hidup()) return;
      i += 1;
      pasangSoalan();
    });
  }

  return {
    mula: pasangSoalan,
    keadaan: () => ({
      jarak: {
        nombor: i + 1, jumlah: soalan.length, a: titik(kini().a), b: titik(kini().b), nampak: kini().nampak,
        bantuan, akar, teks, betul,
      },
    }),
    posisiPapar: () => tumpu,
    bintangMaks: () => (dihadkan ? 2 : 3),
    taip, hantarJawapan, togolBantuan,

    // Menyentuh satah hanya untuk membaca koordinat.
    sentuh(k) {
      if (betul) return;
      tumpu = k && snap(k);
      dunia.sorot(tumpu, 'pilih');
      inti.papar();
    },
    arah() {},
    pergi() {},
    batal() { tumpu = null; },
  };
}
