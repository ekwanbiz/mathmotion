// 36 misi dalam empat zon dan penjana Misi Rawak.
import {
  HAD, bilanganLaluan, dalamHad, fmt, fmtPersamaan, grafY, kuadran, laluan, langkahMinimum,
  petunjukBenar, sama,
} from './logik.js';

export const ZON = [
  { id: 'grid', nama: 'Grid Island', modul: ['HUNTER', 'NAVIGATOR'], jenis: ['cari', 'letak', 'navigasi'], ringkas: 'Cari titik dan rancang laluan di atas satah.' },
  { id: 'graf', nama: 'Graph Builder', modul: ['GRAPH'], jenis: ['graf'], ringkas: 'Plot titik, bina bentuk dan graf fungsi.' },
  { id: 'jarak', nama: 'Distance Mission', modul: ['DISTANCE'], jenis: ['jarak'], ringkas: 'Kira jarak antara dua titik.' },
  { id: 'portal', nama: 'Portal Coordinates', modul: ['PORTAL'], jenis: ['portal'], ringkas: 'Guna petunjuk untuk mencari portal yang tepat.' },
];

// Peta dibaca seperti satah sebenar: baris pertama y = 6, lajur pertama x = −6.
// # halangan, M mula, G gerbang, * artifak
export function bacaPeta(baris) {
  const peta = { mula: null, destinasi: null, sasaran: [], halangan: [] };
  baris.forEach((teks, i) => {
    teks.split(' ').forEach((tanda, j) => {
      const p = { x: j - HAD, y: HAD - i };
      if (tanda === '#') peta.halangan.push(p);
      else if (tanda === '*') peta.sasaran.push(p);
      else if (tanda === 'M') peta.mula = p;
      else if (tanda === 'G') peta.destinasi = p;
    });
  });
  return peta;
}

const senarai = (titik) => titik.map(fmt).join(', ').replace(/\), (?=[^)]*\)$)/, ') dan ');

const cari = (tajuk, mula, sasaran, petua) => ({
  modul: 'HUNTER', jenis: 'cari', tajuk, mula, sasaran, destinasi: null, halangan: [], hadLangkah: null,
  arahan: `Cari artifak di ${senarai(sasaran)}. ${petua}`,
});

const letak = (tajuk, sasaran, petua) => ({
  modul: 'HUNTER', jenis: 'letak', tajuk, mula: { x: 0, y: 0 }, sasaran, destinasi: null, halangan: [], hadLangkah: null,
  arahan: `Letakkan ${sasaran.length} suar pada koordinatnya. ${petua}`,
});

function navigasi(tajuk, peta, hadLangkah, petua = '') {
  const ambil = peta.sasaran.length ? `Kutip artifak di ${senarai(peta.sasaran)}, kemudian pergi` : 'Pergi';
  const had = hadLangkah ? ` dalam ${hadLangkah} langkah` : '';
  return {
    modul: 'NAVIGATOR', jenis: 'navigasi', tajuk, ...peta, hadLangkah,
    arahan: `${ambil} ke gerbang di ${fmt(peta.destinasi)}${had}. ${petua}`.trim(),
  };
}

const asas = (modul, jenis, tajuk, arahan) => ({
  modul, jenis, tajuk, mula: { x: 0, y: 0 }, sasaran: [], destinasi: null, halangan: [], hadLangkah: null, arahan,
});

// Verteks A, B, C ... mengikut susunan sambungan. `sembunyi` ialah label verteks yang perlu dicari.
function grafBentuk(tajuk, nama, verteks, { sembunyi = null, petua = '' } = {}) {
  const titik = verteks.map((p, i) => {
    const label = String.fromCharCode(65 + i);
    return { label, ...p, sembunyi: label === sembunyi ? 'xy' : null };
  });
  const label = titik.map((t) => t.label);
  const arahan = sembunyi
    ? `${label.join('')} ialah ${nama.toLowerCase()}. Cari koordinat ${sembunyi}, plot semua titik, kemudian sambungkan mengikut urutan abjad.`
    : `Plot titik ${label[0]} hingga ${label.at(-1)}, kemudian sambungkan mengikut urutan abjad.`;
  return {
    ...asas('GRAPH', 'graf', tajuk, `${arahan} ${petua}`.trim()),
    graf: { bentuk: 'bentuk', nama: `${nama} ${label.join('')}`, tutup: true, titik, persamaan: null },
  };
}

function grafFungsi(tajuk, persamaan, dariX, hinggaX, petua) {
  const nama = fmtPersamaan(persamaan);
  const titik = Array.from({ length: hinggaX - dariX + 1 }, (_, i) => {
    const x = dariX + i;
    return { label: null, x, y: grafY(persamaan, x), sembunyi: 'y' };
  });
  return {
    ...asas('GRAPH', 'graf', tajuk, `Lengkapkan jadual nilai bagi ${nama}. Plot setiap titik, kemudian sambungkan mengikut turutan x. ${petua}`),
    graf: { bentuk: persamaan.a === 0 ? 'garis' : 'lengkung', nama, tutup: false, titik, persamaan },
  };
}

const jarak = (tajuk, soalan, petua) => ({
  ...asas('DISTANCE', 'jarak', tajuk, petua),
  soalan: soalan.map(([ax, ay, bx, by, nampak]) => ({ a: { x: ax, y: ay }, b: { x: bx, y: by }, nampak })),
});

// Portal disusun mengikut kedudukan supaya susunannya tidak membocorkan jawapan.
function pusingan(petunjuk, titik) {
  const portal = [...titik].sort((p, q) => p.x - q.x || p.y - q.y);
  return { portal, petunjuk, jawapan: portal.find((p) => petunjuk.every((c) => petunjukBenar(c, p))) };
}

const portal = (tajuk, senaraiPusingan, petua) => ({ ...asas('PORTAL', 'portal', tajuk, petua), pusingan: senaraiPusingan });

const titikDaripada = (pasangan) => pasangan.map(([x, y]) => ({ x, y }));

const PETA = {
  // Poket besar menghadap pemain: jalan terus ialah jalan mati.
  poket: bacaPeta([
    '. . . . . . . . . . . . .',
    '. . . . . . . . . . . . .',
    '. . . # # # # # # . . . .',
    '. . . . . . . . # . . . .',
    '. . . . . . . . # . . G .',
    '. . . . . . . . # . . . .',
    '. . . . . . . . # . . . .',
    '. M . . . . . . # . . . .',
    '. . . # # # # # # . . . .',
    '. . . . . . . . . . . . .',
    '. . . . . . . . . . . . .',
    '. . . . . . . . . . . . .',
    '. . . . . . . . . . . . .',
  ]),
  // Dua bilik tengah yang terpisah, setiap satu dengan pintu masuk dan keluar sendiri.
  bilik: bacaPeta([
    '. . . . # . . . . . . . .',
    '. . . . # . . . # . . . .',
    '. . . . # . . . # . G . .',
    '. . . . . . . . # . . . .',
    '. . . . # . . . # . . . .',
    '. . . . # # # # # . . . .',
    '. . . . # . . . # . . . .',
    '. . . . # . . . . . . . .',
    '. M . . # . . . # . . . .',
    '. . . . # . . . # . . . .',
    '. . . . # . . . # . . . .',
    '. . . . . . . . # . . . .',
    '. . . . # . . . # . . . .',
  ]),
  // Tiga pintu ke bawah. Pintu tengah paling dekat dengan gerbang, tetapi buntu.
  tingkat: bacaPeta([
    '. . . . . . . . . . . . .',
    '. . M . . . . . . . . . .',
    '. . . . . . . . . . . . .',
    '# # # # # . # # . # # . #',
    '. . . . . . . # . # . . .',
    '. . . . . . . # . # . . .',
    '. . . . . . . # . # . . .',
    '. . . . . . . # . # . . .',
    '# # . # # # # # # # . # #',
    '. . . . . . . . . . . . .',
    '. . . . . # . . . # . . .',
    '. . . . . # . G . # . . .',
    '. . . . . # . . . # . . .',
  ]),
  // Dua cincin: artifak di hujung koridor buntu, gerbang di teras.
  cincin: bacaPeta([
    '. . . . . . . . . . . . .',
    '. . . . . . . . . . . . .',
    '. . # # # # # # # # # . .',
    '. . # . . . . . * # # . .',
    '. . . . # # . # # . # . .',
    '. . # . # . . G # . # . .',
    '. . # . # . . . # . # . .',
    '. . # . # . . . . . # . .',
    '. . # . # # # # # . # . .',
    '. . # . . . # . . . # . .',
    '. . # # # # # # . # # . .',
    '. . . . . . . . . . . . .',
    'M . . . . . . . . . . . .',
  ]),
  // Kincir: empat lengan berpusing mengelilingi asalan.
  kincir: bacaPeta([
    '. . . . . . . . . . . . .',
    '. . . . . . . . . . . . .',
    '. . * # . . . . # # . . .',
    '. . . # . . . . # . . . .',
    '. . . # # # # . # . G . .',
    '. . . . . . . . # . . . .',
    '. . . . # . M . # . . . .',
    '. . . . # . . . . . . . .',
    '. . . . # . # # # # # . .',
    '. . . . # . . . . # . . .',
    '. # # # # . . . . # . * .',
    '. . . * . . . . . . . . .',
    '. . . . . . . . . . . . .',
  ]),
};

const MISI_ZON = {
  grid: [
    cari('Langkah Pertama', { x: 0, y: 0 }, [{ x: 4, y: 2 }],
      'Nombor pertama ialah x (kiri atau kanan), nombor kedua ialah y (atas atau bawah).'),
    cari('Ke Kiri, Ke Atas', { x: 0, y: 0 }, [{ x: -3, y: 5 }, { x: -5, y: 1 }],
      'x negatif berada di sebelah kiri paksi-y.'),
    cari('Dua Tanda Negatif', { x: 0, y: 0 }, [{ x: -2, y: -4 }, { x: -6, y: -3 }],
      'y negatif berada di sebelah bawah paksi-x.'),
    cari('Menyeberang Paksi', { x: -3, y: 2 }, [{ x: 2, y: -5 }, { x: 5, y: -1 }],
      'Kira kedudukan dari asalan, bukan dari tempat kamu berdiri.'),
    cari('Pada Garis Paksi', { x: 2, y: 2 }, [{ x: 0, y: 5 }, { x: -4, y: 0 }, { x: 0, y: -3 }],
      'Jika satu nilai ialah 0, titik itu terletak pada paksi.'),
    letak('Empat Suar', [{ x: 2, y: 4 }, { x: -4, y: 3 }, { x: -3, y: -5 }, { x: 5, y: -2 }],
      'Semak tanda x dan y sebelum melepaskannya.'),
    letak('Jangan Tertukar', [{ x: 3, y: -5 }, { x: -5, y: 3 }, { x: 0, y: -2 }, { x: -2, y: 0 }, { x: 4, y: 1 }],
      'Angka yang sama dalam tertib berbeza ialah titik berbeza.'),
    navigasi('Poket Kristal', PETA.poket, null, 'Jalan terus belum tentu sampai.'),
    navigasi('Dua Bilik', PETA.bilik, null, 'Ada lebih daripada satu pintu.'),
    navigasi('Langkah Terhad', PETA.tingkat, 26, 'Rancang laluan dahulu.'),
    navigasi('Cincin Berganda', PETA.cincin, 32),
    navigasi('Kincir Kuadran', PETA.kincir, 50, 'Pilih susunan yang paling jimat.'),
  ],

  graf: [
    grafBentuk('Tiga Bucu', 'Segi tiga sama kaki', titikDaripada([[-4, -2], [4, -2], [0, 5]]),
      { petua: 'Akhiri di titik permulaan supaya bentuknya tertutup.' }),
    grafBentuk('Empat Kuadran', 'Segi empat tepat', titikDaripada([[-5, 3], [4, 3], [4, -2], [-5, -2]]),
      { petua: 'Perhatikan titik yang berkongsi nilai x atau y.' }),
    grafBentuk('Sisi Selari', 'Segi empat selari', titikDaripada([[-4, -3], [2, -3], [5, 3], [-1, 3]]),
      { petua: 'Cari dua pasang sisi yang selari.' }),
    grafBentuk('Penunjuk Arah', 'Anak panah', titikDaripada([[-5, 1], [1, 1], [1, 4], [5, 0], [1, -4], [1, -1], [-5, -1]]),
      { petua: 'Bahagian atas dan bawah bersimetri pada paksi-x.' }),
    grafBentuk('Bucu Yang Hilang', 'Segi empat selari', titikDaripada([[-5, 1], [1, 3], [4, -2], [-2, -4]]),
      { sembunyi: 'D', petua: 'Sisi DC selari dan sama panjang dengan AB.' }),
    grafFungsi('Garis Pertama', { a: 0, b: 1, c: 2 }, -3, 2, 'Contohnya, apabila x = 4, y = 4 + 2 = 6.'),
    grafFungsi('Garis Menurun', { a: 0, b: -2, c: 1 }, -2, 3, 'Ingat, \u22122 didarab dengan x negatif menghasilkan nilai positif.'),
    grafFungsi('Lengkung Parabola', { a: 1, b: 0, c: -4 }, -3, 3, 'Kuasa dua bagi nombor negatif ialah positif.'),
  ],

  jarak: [
    jarak('Jarak Mengufuk', [[1, 3, 5, 3, true], [-1, -2, -6, -2, true], [2, -4, 5, -4, true]],
      'Nilai y kedua-dua titik sama, jadi jaraknya ialah beza antara nilai x. Kira ruang, bukan titik.'),
    jarak('Jarak Mencancang', [[3, 1, 3, 6, true], [-4, -2, -4, -6, true], [-2, 5, -2, 2, true]],
      'Nilai x kedua-dua titik sama, jadi jaraknya ialah beza antara nilai y.'),
    jarak('Merentas Paksi', [[-3, 2, 4, 2, true], [5, 2, 5, -4, true], [-6, -3, 2, -3, true]],
      'Jika dua titik berada di sebelah bertentangan paksi, tambah jarak setiap satu dari paksi itu.'),
    jarak('Tanpa Gambaran', [[-5, 1, 4, 1, false], [-2, 5, -2, -6, false], [6, -4, -4, -4, false]],
      'Titik tidak ditunjukkan. Lihat dahulu nilai yang sama, kemudian cari jaraknya.'),
    jarak('Hipotenus', [[1, 1, 5, 4, true], [-2, 3, 1, -1, true], [-3, -4, 5, 2, true]],
      'Jarak condong ialah hipotenus sebuah segi tiga bersudut tegak. Guna Teorem Pythagoras.'),
    jarak('Lompatan Jauh', [[-2, -3, 4, 5, false], [-6, 3, 6, -2, false], [5, -2, -3, 4, false]],
      'Cari perubahan x dan perubahan y dahulu, kemudian guna Teorem Pythagoras.'),
    jarak('Semua Arah', [[-5, -3, 6, -3, false], [-1, 6, 4, -6, false], [4, 5, 4, -2, false]],
      'Tentukan dahulu sama ada garisnya mengufuk, mencancang atau condong.'),
    jarak('Punca Kuasa Dua', [[1, 2, 3, 5, true], [3, -1, -2, 1, false], [-4, -3, 2, 4, false]],
      'Jaraknya bukan nombor bulat. Biarkan jawapan dalam bentuk punca kuasa dua, contohnya √10.'),
  ],

  portal: [
    portal('Pintu Kuadran', [
      pusingan([{ jenis: 'kuadran', kuadran: 'II' }, { jenis: 'nilaiX', n: -3 }],
        titikDaripada([[-3, 4], [3, 4], [-3, -4], [4, -3], [-5, 2], [3, -4]])),
      pusingan([{ jenis: 'kuadran', kuadran: 'IV' }, { jenis: 'nilaiY', n: -2 }],
        titikDaripada([[5, -2], [-5, -2], [-2, 5], [5, 2], [2, -5]])),
      pusingan([{ jenis: 'kuadran', kuadran: 'III' }, { jenis: 'nilaiX', n: -1 }],
        titikDaripada([[-1, -6], [-6, -1], [1, 6], [-1, 6], [1, -6]])),
    ], 'Hanya satu portal memenuhi semua petunjuk. Pergi ke situ dan masuk.'),
    portal('Tanda dan Nilai', [
      pusingan([{ jenis: 'nilaiX', n: 2 }, { jenis: 'nilaiY', n: -4 }],
        titikDaripada([[2, -4], [-4, 2], [2, 4], [-2, -4], [-2, 4], [4, -2]])),
      pusingan([{ jenis: 'tandaX', tanda: -1 }, { jenis: 'nilaiY', n: 3 }],
        titikDaripada([[-5, 3], [5, 3], [3, -5], [-5, -3], [-3, 5]])),
      pusingan([{ jenis: 'tandaY', tanda: -1 }, { jenis: 'nilaiX', n: 4 }],
        titikDaripada([[4, -1], [4, 1], [-1, 4], [-4, -1], [1, -4]])),
    ], 'Semak tanda dan nilai bagi x dan y secara berasingan.'),
    portal('Portal pada Paksi', [
      pusingan([{ jenis: 'padaPaksi', paksi: 'y' }, { jenis: 'tandaY', tanda: 1 }],
        titikDaripada([[0, 4], [4, 0], [0, -4], [-4, 0], [4, 4]])),
      pusingan([{ jenis: 'padaPaksi', paksi: 'y' }, { jenis: 'nilaiY', n: -5 }],
        titikDaripada([[0, -5], [-5, 0], [0, 5], [5, -5], [5, 0], [-5, -5]])),
      pusingan([{ jenis: 'padaPaksi', paksi: 'x' }, { jenis: 'jarakPaksiY', n: 3 }, { jenis: 'tandaX', tanda: -1 }],
        titikDaripada([[-3, 0], [3, 0], [0, -3], [0, 3], [-5, 0], [-3, -3]])),
    ], 'Pada paksi-x, nilai y ialah 0. Pada paksi-y, nilai x ialah 0.'),
    portal('Berapa Unit dari Paksi', [
      pusingan([{ jenis: 'jarakPaksiX', n: 2 }, { jenis: 'kuadran', kuadran: 'II' }],
        titikDaripada([[-5, 2], [-2, 5], [5, 2], [-5, -2], [2, -5], [2, 5]])),
      pusingan([{ jenis: 'jarakPaksiY', n: 4 }, { jenis: 'jarakPaksiX', n: 1 }, { jenis: 'kuadran', kuadran: 'IV' }],
        titikDaripada([[4, -1], [1, -4], [-4, -1], [4, 1], [4, -3], [2, -1]])),
      pusingan([{ jenis: 'jarakPaksiX', n: 6 }, { jenis: 'tandaX', tanda: -1 }, { jenis: 'tandaY', tanda: -1 }],
        titikDaripada([[-3, -6], [-6, -3], [3, -6], [-3, 6], [6, -3], [6, 3]])),
    ], 'Jarak dari paksi-x dilihat pada nilai y. Jarak dari paksi-y dilihat pada nilai x.'),
    portal('Ikut Arah', [
      pusingan([{ jenis: 'gerakan', dari: { x: 1, y: -2 }, dx: -3, dy: 4 }],
        titikDaripada([[-2, 2], [4, 2], [-2, -6], [4, -6], [-3, 1], [2, -2]])),
      pusingan([{ jenis: 'gerakan', dari: { x: -4, y: 3 }, dx: 5, dy: -6 }],
        titikDaripada([[1, -3], [-3, 1], [2, -2], [5, -6], [1, 3], [-4, -3]])),
      pusingan([{ jenis: 'gerakan', dari: { x: 2, y: 5 }, dx: -6, dy: -2 }],
        titikDaripada([[-4, 3], [3, -4], [0, -1], [-4, 5], [2, 3], [-6, -2]])),
    ], 'Mula dari titik yang diberi, bukan dari asalan.'),
    portal('Cermin Paksi', [
      pusingan([{ jenis: 'pantulanX', titik: { x: 3, y: 2 } }],
        titikDaripada([[3, -2], [-3, 2], [2, 3], [-3, -2], [3, 2], [-2, 3]])),
      pusingan([{ jenis: 'pantulanY', titik: { x: -5, y: -1 } }],
        titikDaripada([[5, -1], [-5, 1], [-1, -5], [5, 1], [-5, -1], [-1, 5]])),
      pusingan([{ jenis: 'pantulanX', titik: { x: -4, y: -6 } }],
        titikDaripada([[-4, 6], [4, -6], [4, 6], [-6, -4], [6, -4], [-4, -6]])),
    ], 'Titik dan imejnya sama jauh dari paksi pantulan.'),
    portal('Hubungan x dan y', [
      pusingan([{ jenis: 'beza', n: 3 }, { jenis: 'tandaX', tanda: 1 }],
        titikDaripada([[2, 5], [5, 2], [-4, -1], [-2, 1], [1, -2], [2, -5]])),
      pusingan([{ jenis: 'hasilTambah', n: 1 }, { jenis: 'kuadran', kuadran: 'II' }],
        titikDaripada([[-3, 4], [4, -3], [3, -4], [-4, 3], [-3, -4], [6, -5], [3, 4]])),
      pusingan([{ jenis: 'hasilTambah', n: -2 }, { jenis: 'beza', n: -4 }],
        titikDaripada([[1, -3], [-3, 1], [3, -1], [-1, 3], [-5, 3], [5, 1]])),
    ], 'Uji nilai x dan y setiap portal dalam petunjuk.'),
    portal('Portal Terakhir', [
      pusingan([{ jenis: 'jarakPaksiX', n: 3 }, { jenis: 'hasilTambah', n: 2 }, { jenis: 'tandaY', tanda: -1 }],
        titikDaripada([[5, -3], [-1, 3], [3, -1], [-5, -3], [-3, 5], [5, 3]])),
      pusingan([{ jenis: 'jarakPaksiY', n: 4 }, { jenis: 'beza', n: 2 }, { jenis: 'kuadran', kuadran: 'III' }],
        titikDaripada([[-4, -2], [4, 6], [-3, -1], [-4, -6], [-2, -4], [-4, 2]])),
      pusingan([{ jenis: 'hasilTambah', n: -1 }, { jenis: 'jarakPaksiY', n: 5 }, { jenis: 'tandaX', tanda: 1 }],
        titikDaripada([[5, -6], [-5, 4], [3, -4], [5, 6], [-6, 5], [6, -5], [-5, -6]])),
    ], 'Gabungkan semua petunjuk. Singkirkan portal satu demi satu.'),
  ],
};

const AWALAN = { grid: 'g', graf: 'b', jarak: 'd', portal: 'p' };

/** Semua misi mengikut susunan zon. `nombor` bermula semula dari 1 dalam setiap zon. */
export const MISI = ZON.flatMap(({ id: zon }) => MISI_ZON[zon]
  .map((m, i) => ({ id: `${AWALAN[zon]}${i + 1}`, zon, nombor: i + 1, ...m })));

const JENIS = ZON.flatMap((z) => z.jenis);
const zonBagi = (jenis) => ZON.find((z) => z.jenis.includes(jenis)).id;
const JARAK_MIN = 10;

const jarakGrid = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

/** `rng` memberi nombor dalam [0, 1). Jenis dipilih secara rawak jika tidak dinyatakan. */
export function misiRawak(rng, jenis) {
  const bulat = (n) => Math.floor(rng() * n);
  const pilih = (arr) => arr[bulat(arr.length)];
  const titik = () => ({ x: bulat(2 * HAD + 1) - HAD, y: bulat(2 * HAD + 1) - HAD });
  const titikBaharu = (guna, sah = () => true) => {
    let p;
    do p = titik(); while (guna.some((g) => sama(g, p)) || !sah(p));
    return p;
  };
  const antara = (a, b) => a + bulat(b - a + 1);
  const kocok = (arr) => {
    const hasil = [...arr];
    for (let i = hasil.length - 1; i > 0; i -= 1) {
      const j = bulat(i + 1);
      [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
    }
    return hasil;
  };
  const alat = { bulat, pilih, titik, antara, kocok };

  const bina = {
    cari() {
      const mula = titik();
      const sasaran = [titikBaharu([mula], (p) => jarakGrid(p, mula) >= 5)];
      const bilangan = 1 + bulat(3);
      while (sasaran.length < bilangan) sasaran.push(titikBaharu([mula, ...sasaran]));
      return cari('Isyarat Rawak', mula, sasaran, 'Imbas apabila kamu yakin.');
    },

    letak() {
      const asalan = { x: 0, y: 0 };
      const a = titikBaharu([asalan], (p) => p.x !== p.y);
      const sasaran = [a, { x: a.y, y: a.x }]; // sepasang yang mudah tertukar
      const bilangan = 3 + bulat(3);
      while (sasaran.length < bilangan) sasaran.push(titikBaharu([asalan, ...sasaran]));
      return letak('Suar Rawak', kocok(sasaran), 'Awas koordinat yang mudah tertukar.');
    },

    // Dinding misi sebenar dicerminkan atau diputar, dengan titik mula dan gerbang baharu.
    navigasi() {
      const asal = pilih(Object.values(PETA));
      const [tukar, sx, sy] = [rng() < 0.5, rng() < 0.5 ? 1 : -1, rng() < 0.5 ? 1 : -1];
      const ubah = ({ x, y }) => ({ x: (tukar ? y : x) * sx || 0, y: (tukar ? x : y) * sy || 0 });
      const halangan = asal.halangan.map(ubah);
      const adaArtifak = rng() < 0.4;

      let peta = { mula: ubah(asal.mula), destinasi: ubah(asal.destinasi), sasaran: asal.sasaran.map(ubah), halangan };
      for (let cuba = 0; cuba < 12; cuba += 1) {
        const mula = titikBaharu(halangan);
        const destinasi = titikBaharu([mula, ...halangan]);
        const sasaran = adaArtifak ? [titikBaharu([mula, destinasi, ...halangan])] : [];
        const calon = { mula, destinasi, sasaran, halangan };
        if (rekaBentukBaik(calon)) {
          peta = calon;
          break;
        }
      }
      const min = langkahMinimum(peta);
      return navigasi('Laluan Rawak', peta, rng() < 0.5 ? min + 6 : null, 'Cari jalan yang paling jimat.');
    },

    graf: () => grafRawak(alat),
    jarak: () => jarakRawak(alat),
    portal: () => portalRawak(alat),
  };

  const m = bina[jenis ?? pilih(JENIS)]();
  return { id: `r${bulat(1e9)}`, zon: zonBagi(m.jenis), nombor: null, ...m };
}

// Cukup jauh, tidak boleh jalan terus tanpa mengelak dinding, gerbang tidak menghalang artifak, dan ada pilihan laluan.
function rekaBentukBaik(m) {
  const terus = laluan(m.mula, m.destinasi, m.halangan);
  if (!terus || terus.length < JARAK_MIN || terus.length === jarakGrid(m.mula, m.destinasi)) return false;
  const min = langkahMinimum(m);
  if (!Number.isFinite(min)) return false;
  return bilanganLaluan(m, min + 6) >= 2;
}

const PUTARAN = [[1, 0, 0, 1], [0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, -1, 0]];

function grafRawak({ pilih, antara, bulat }) {
  if (bulat(2)) {
    const lengkung = bulat(2) === 1;
    let persamaan;
    if (lengkung) { // a(x − p)² + q, dengan p −1, 0 atau 1 dan verteks di dalam satah
      const a = pilih([1, -1]);
      const p = antara(-1, 1);
      const q = -a * antara(-2, 6);
      persamaan = { a, b: -2 * a * p || 0, c: a * p * p + q || 0 };
    } else {
      persamaan = { a: 0, b: pilih([-3, -2, -1, 1, 2, 3]), c: antara(-4, 4) };
    }
    const semuaX = Array.from({ length: 2 * HAD + 1 }, (_, i) => i - HAD).filter((x) => dalamHad({ x, y: grafY(persamaan, x) }));
    // Lengkung memerlukan kedua-dua sisi verteks; garis lurus memadai dengan enam titik.
    const bilangan = lengkung ? semuaX.length : Math.min(6, semuaX.length);
    const mula = semuaX[bulat(semuaX.length - bilangan + 1)];
    return grafFungsi(lengkung ? 'Lengkung Rawak' : 'Garis Rawak', persamaan, mula, mula + bilangan - 1,
      'Gantikan setiap nilai x ke dalam persamaan.');
  }

  // Bentuk dibina dari asalan, diputar, kemudian dianjak ke tempat rawak di dalam satah.
  const nama = pilih(['Segi tiga bersudut tegak', 'Segi empat tepat', 'Segi empat sama', 'Segi empat selari']);
  const lebar = antara(3, 6);
  let tinggi = antara(3, 6);
  if (nama === 'Segi empat sama') tinggi = lebar;
  else if (nama === 'Segi empat tepat' && tinggi === lebar) tinggi = lebar === 6 ? 4 : lebar + 1;
  const condong = nama === 'Segi empat selari' ? pilih([-3, -2, -1, 1, 2, 3]) : 0;
  const [p, q, r, s] = pilih(PUTARAN);
  const dasar = titikDaripada([[0, 0], [lebar, 0], [lebar + condong, tinggi], [condong, tinggi]])
    .slice(0, nama.startsWith('Segi tiga') ? 3 : 4)
    .map(({ x, y }) => ({ x: p * x + q * y, y: r * x + s * y }));
  const anjak = (k) => {
    const nilai = dasar.map((t) => t[k]);
    return antara(-HAD - Math.min(...nilai), HAD - Math.max(...nilai));
  };
  const [ax, ay] = [anjak('x'), anjak('y')];
  const verteks = dasar.map((t) => ({ x: t.x + ax, y: t.y + ay }));
  const sembunyi = verteks.length === 4 && bulat(2) ? 'D' : null;
  return grafBentuk('Bentuk Rawak', nama, verteks,
    { sembunyi, petua: sembunyi ? 'Sisi DC selari dan sama panjang dengan AB.' : '' });
}

const TRIPEL = [[3, 4], [6, 8], [5, 12]];

function jarakRawak({ pilih, antara, bulat, kocok }) {
  const beza = {
    lurus: () => kocok([0, antara(3, 11)]),
    condong: () => kocok(pilih(TRIPEL)),
    punca: () => {
      let d;
      do d = [antara(1, 7), antara(1, 7)]; while (Number.isInteger(Math.hypot(...d)));
      return d;
    },
  };
  const soalan = kocok(['lurus', 'condong', 'punca']).map((jenis) => {
    const [dx, dy] = beza[jenis]();
    const [ax, ay] = [antara(-HAD, HAD - dx), antara(-HAD, HAD - dy)];
    const [y1, y2] = kocok([ay, ay + dy]);
    return [...kocok([[ax, y1], [ax + dx, y2]]).flat(), bulat(2) === 1];
  });
  return jarak('Jarak Rawak', soalan, 'Kira jarak setiap pasangan titik. Jika bukan nombor bulat, guna √.');
}

const RESIPI = [
  ['kuadran', 'nilaiX'], ['kuadran', 'nilaiY'], ['nilaiX', 'nilaiY'], ['tandaX', 'nilaiY'], ['tandaY', 'nilaiX'],
  ['padaPaksi', 'jarakPaksiY', 'tandaX'], ['padaPaksi', 'jarakPaksiX', 'tandaY'], ['jarakPaksiX', 'jarakPaksiY', 'kuadran'], ['jarakPaksiX', 'tandaX', 'tandaY'],
  ['gerakan'], ['pantulanX'], ['pantulanY'], ['beza', 'tandaX'], ['hasilTambah', 'kuadran'], ['hasilTambah', 'beza'],
  ['jarakPaksiX', 'hasilTambah', 'tandaY'], ['jarakPaksiY', 'beza', 'tandaX'],
];

function petunjukUntuk(jenis, p, { titik }) {
  switch (jenis) {
    case 'kuadran': return { jenis, kuadran: kuadran(p) };
    case 'nilaiX': case 'jarakPaksiY': return { jenis, n: jenis === 'nilaiX' ? p.x : Math.abs(p.x) };
    case 'nilaiY': case 'jarakPaksiX': return { jenis, n: jenis === 'nilaiY' ? p.y : Math.abs(p.y) };
    case 'tandaX': return { jenis, tanda: Math.sign(p.x) };
    case 'tandaY': return { jenis, tanda: Math.sign(p.y) };
    case 'padaPaksi': return { jenis, paksi: p.y === 0 ? 'x' : 'y' };
    case 'beza': return { jenis, n: p.y - p.x };
    case 'hasilTambah': return { jenis, n: p.x + p.y };
    case 'pantulanX': return { jenis, titik: { x: p.x, y: -p.y } };
    case 'pantulanY': return { jenis, titik: { x: -p.x, y: p.y } };
    default: { // gerakan
      let dari;
      do dari = titik(); while (dari.x === p.x || dari.y === p.y);
      return { jenis, dari, dx: p.x - dari.x, dy: p.y - dari.y };
    }
  }
}

// Kesilapan biasa: tertukar, tanda terbalik, dan bagi gerakan arah terbalik atau x dan y tertukar.
function umpanBiasa({ x, y }, petunjuk) {
  const umpan = [[y, x], [-x, y], [x, -y], [-x, -y], [-y, x], [y, -x], [-y, -x]];
  const g = petunjuk.find((c) => c.jenis === 'gerakan');
  if (g) {
    const { dari, dx, dy } = g;
    umpan.unshift([dari.x - dx, y], [x, dari.y - dy], [dari.x + dy, dari.y + dx], [dari.x, y], [x, dari.y]);
  }
  return umpan.map(([ux, uy]) => ({ x: ux || 0, y: uy || 0 })).filter(dalamHad);
}

const SEMUA_TITIK = Array.from({ length: (2 * HAD + 1) ** 2 }, (_, i) => ({
  x: (i % (2 * HAD + 1)) - HAD, y: Math.floor(i / (2 * HAD + 1)) - HAD,
}));

/** `dilarang` ialah tempat penjelajah berdiri semasa pusingan bermula. */
function pusinganRawak(resipi, dilarang, alat) {
  const { pilih, antara, kocok } = alat;
  const paksiX = resipi.includes('padaPaksi') && resipi.includes('jarakPaksiY');
  const paksiY = resipi.includes('padaPaksi') && !paksiX;
  const bolehGuna = SEMUA_TITIK.filter((p) => !sama(p, dilarang));
  const calonJawapan = bolehGuna.filter((p) => (p.x === 0) === paksiY && (p.y === 0) === paksiX);

  for (;;) {
    const jawapan = pilih(calonJawapan);
    const petunjuk = resipi.map((jenis) => petunjukUntuk(jenis, jawapan, alat));
    const umpan = kocok(umpanBiasa(jawapan, petunjuk).filter((p) => !sama(p, dilarang)));
    const titik = [jawapan];
    const tambah = (p) => {
      if (!titik.some((t) => sama(t, p))) titik.push(p);
    };
    const gagal = (p) => petunjuk.filter((c) => !petunjukBenar(c, p));

    // Setiap petunjuk perlu: ada umpan yang hanya dapat disingkirkan olehnya.
    const perlu = petunjuk.map((c) => {
      const hanyaIni = (p) => gagal(p).length === 1 && gagal(p)[0] === c;
      return umpan.find(hanyaIni) ?? pilih(bolehGuna.filter(hanyaIni));
    });
    if (perlu.includes(undefined)) continue;
    perlu.forEach(tambah);

    const bilangan = antara(5, 7);
    const lain = [...umpan, ...kocok(bolehGuna)].filter((p) => gagal(p).length > 0);
    for (const p of lain) if (titik.length < bilangan) tambah(p);
    return pusingan(petunjuk, titik);
  }
}

function portalRawak(alat) {
  let berdiri = { x: 0, y: 0 };
  const senaraiPusingan = alat.kocok(RESIPI).slice(0, 3).map((resipi) => {
    const hasil = pusinganRawak(resipi, berdiri, alat);
    berdiri = hasil.jawapan;
    return hasil;
  });
  return portal('Portal Rawak', senaraiPusingan, 'Hanya satu portal memenuhi semua petunjuk. Singkirkan yang lain.');
}
