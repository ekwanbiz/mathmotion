// Rupa pulau bagi setiap zon: warna batu, bibir, hiasan tepi, menara pulau jauh dan struktur latar.
// Semua dalam keluarga biru, ungu dan sian. Geometri dijana apabila zon dipilih dan dibuang apabila ditukar.
import {
  BoxGeometry, CatmullRomCurve3, ConeGeometry, CylinderGeometry, OctahedronGeometry, SphereGeometry, TorusGeometry, TubeGeometry, Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { cantum } from './objek.js';

export const BIL_HIASAN = 28;
const kotak = (w, h, d) => new BoxGeometry(w, h, d).translate(0, h / 2, 0);
const tiub = (titik, tebal, n = 28) => new TubeGeometry(new CatmullRomCurve3(titik.map((p) => new Vector3(...p))), n, tebal, 5);
const berturut = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));

// Hiasan sejajar dengan garis grid genap: tujuh pada setiap sisi.
function sejajar(tepi, tinggi) {
  return (i) => {
    const sisi = Math.floor(i / 7), n = (i % 7) * 2 - 6, h = tinggi(n, sisi);
    return { x: [n, n, -tepi, tepi][sisi], z: [tepi, -tepi, n, n][sisi], pusing: [0, 0, 0], skala: [1, h, 1] };
  };
}
function bersepah(had) {
  return (i, r) => {
    const s = i % 4, sx = s % 2 ? 1 : -1, sz = s < 2 ? 1 : -1, sepanjang = 3.6 + r() * 2.9, tepi = had + 0.82 + r() * 0.2;
    const [x, z] = i % 8 < 4 ? [sx * sepanjang, sz * tepi] : [sx * tepi, sz * sepanjang], k = 0.4 + r() * 0.75;
    return { x, z, pusing: [(r() - 0.5) * 0.7, r() * 6, (r() - 0.5) * 0.7], skala: [k, k * (0.8 + r() * 0.7), k] };
  };
}

export const TEMA = {
  grid: (had) => ({
    batu: [1, 1, 1], bibir: [0x9e6bff, 0x4da8ff], terjun: 0xffffff, halo: [0x5c33d9, 0x336bff], langit: [1, 1, 1],
    hiasan: { geo: new ConeGeometry(0.13, 0.62, 5).translate(0, 0.27, 0), warna: 0x8a78ff, nyala: 0x3a2ba8, susun: bersepah(had) },
    menara: { geo: new OctahedronGeometry(1).scale(0.2, 0.75, 0.2), warna: 0x8fb0ff, nyala: 0x4f7dff },
    struktur: null,
  }),

  // Lengkung parabola neon dan tiang carta
  graf: (had) => {
    const parabola = (cx, z, a, l, y0) => berturut(13, (i) => { const x = (i / 6 - 1) * l; return [cx + x, y0 + a * x * x, z]; });
    return {
      batu: [0.3, 1.5, 1.12], bibir: [0x35e6ff, 0x4d8cff], terjun: 0x8ff4ff, halo: [0x1c49c9, 0x1f9be0], langit: [0.66, 1.12, 1.06],
      hiasan: { geo: kotak(0.26, 0.5, 0.26), warna: 0x4fc9f2, nyala: 0x0d5aa0, susun: sejajar(had + 0.9, (n, s) => 0.7 + 0.75 * (1 + Math.sin(n * 0.8 + s * 1.7))) },
      menara: { geo: mergeGeometries([kotak(0.34, 0.8, 0.34).translate(-0.4, 0, 0), kotak(0.34, 1.5, 0.34), kotak(0.34, 2.3, 0.34).translate(0.4, 0, 0)]).scale(0.62, 0.62, 0.62), warna: 0x6fd6ff, nyala: 0x1466b8 },
      struktur: cantum([
        [tiub(parabola(-4.4, -9.2, 0.38, 2.5, -0.3), 0.07), [0x2f7dff, 0x35e6ff]],
        [tiub(parabola(4.6, -9.4, -0.32, 2.7, 1.9), 0.07), [0x7f6bff, 0xb58cff]],
        ...[-2.5, -1.25, 0, 1.25, 2.5].map((x) => [new SphereGeometry(0.17, 10, 8).translate(-4.4 + x, -0.3 + 0.38 * x * x, -9.2), 0xe4fbff]),
        ...[-2.4, -1.2, 0, 1.2, 2.4].map((x) => [new SphereGeometry(0.17, 10, 8).translate(4.6 + x, 1.9 - 0.32 * x * x, -9.4), 0xf0e8ff]),
      ]),
    };
  },

  // Menara pengukur dihubungkan pancaran bertanda unit
  jarak: (had) => {
    const menara = (x, z, t) => [
      [new CylinderGeometry(0.1, 0.34, t, 6).translate(x, t / 2 - 1, z), [0x24369c, 0x86a6ff]],
      [new TorusGeometry(0.42, 0.05, 6, 24).rotateX(Math.PI / 2).translate(x, t - 1.5, z), 0x7fb4ff],
      [new TorusGeometry(0.3, 0.04, 6, 20).rotateX(Math.PI / 2).translate(x, t - 1.95, z), 0x5f86ff],
      [new SphereGeometry(0.24, 12, 10).translate(x, t - 0.9, z), 0xe6f1ff],
    ];
    const T = 3.1, Z = -9.2;
    return {
      batu: [0.72, 1.12, 1.2], bibir: [0x5f8cff, 0x7fc4ff], terjun: 0xa9c4ff, halo: [0x1a2aa0, 0x2a5fe0], langit: [0.62, 0.95, 1.02],
      hiasan: { geo: cantumTerbuka([kotak(0.09, 0.62, 0.09), new OctahedronGeometry(0.13).translate(0, 0.74, 0)]), warna: 0x8fb6ff, nyala: 0x2a4fd0, susun: sejajar(had + 0.9, (n) => (n % 4 ? 0.62 : 1.15)) },
      menara: { geo: cantumTerbuka([new ConeGeometry(0.16, 2, 5).translate(0, 1, 0), new TorusGeometry(0.34, 0.05, 5, 16).rotateX(Math.PI / 2).translate(0, 1.2, 0), new SphereGeometry(0.16, 8, 6).translate(0, 2.05, 0)]), warna: 0x9dbcff, nyala: 0x2f58e0 },
      struktur: cantum([
        ...menara(-5.6, Z, T), ...menara(5.6, Z, T),
        [new BoxGeometry(11.2, 0.055, 0.055).translate(0, T - 0.9, Z), 0x5fa8ff],
        ...berturut(11, (i) => [new BoxGeometry(0.07, i % 5 ? 0.34 : 0.62, 0.07).translate(i - 5, T - 0.9, Z), 0xcfe2ff]),
      ]),
    };
  },

  // Gelang portal berdiri dan serpihan batu ungu
  portal: (had) => {
    const gelang = (x, y, z, j, condong) => [
      [new TorusGeometry(j, 0.1, 6, 40).rotateY(condong).translate(x, y, z), [0x4a2fb0, 0xc7a6ff]],
      [new TorusGeometry(j * 0.84, 0.045, 5, 40).rotateY(condong).translate(x, y, z), 0x8fe9ff],
    ];
    return {
      batu: [1.12, 0.72, 1.16], bibir: [0xb58cff, 0x7f6bff], terjun: 0xd9b8ff, halo: [0x6a1fd0, 0x5a3cff], langit: [1.18, 0.8, 1.16],
      hiasan: { geo: new OctahedronGeometry(0.3).scale(0.62, 1.25, 0.32).translate(0, 0.28, 0), warna: 0xb48cff, nyala: 0x5a22b8, susun: bersepah(had) },
      menara: { geo: cantumTerbuka([new TorusGeometry(0.5, 0.1, 6, 24).translate(0, 0.6, 0), new TorusGeometry(0.39, 0.04, 5, 24).translate(0, 0.6, 0)]), warna: 0xc2a0ff, nyala: 0x6a34e0 },
      struktur: cantum([
        ...gelang(-4.7, 0.9, -9.3, 1.25, 0.35), ...gelang(4.9, 1, -9.7, 1.45, -0.35),
        ...berturut(9, (i) => [new OctahedronGeometry(0.13 + (i % 3) * 0.07).scale(0.8, 1.5, 0.8).translate((i - 4) * 1.7, 0.4 + ((i * 7) % 5) * 0.42, -8.9 - (i % 2) * 1.4), [0x5a3cc8, 0xc7a6ff]]),
      ]),
    };
  },
};

function cantumTerbuka(senarai) {
  return mergeGeometries(senarai.map((g) => (g.index ? g.toNonIndexed() : g)));
}
