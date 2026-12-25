// Pelan Mystery Jungle: semua koordinat, bentuk muka bumi dan penempatan objek.
// x ke timur, z ke selatan (utara = -z), y ke atas, unit meter. Tiada Three.js di sini.
import { smooth, noise2, clamp, rng } from '../../core/util.js';

export const SIZE = 164;              // grid 164 x 164 m, sel 1 m, berpusat di (0,0)
export const BOUND = 74;              // jejari maksimum pemain
export const WATER_Y = -0.9;
export const SPAWN = { x: 0, z: 55, yaw: Math.PI }; // yaw = arah hadap: (sin yaw, cos yaw); PI = utara

export const riverZ = (x) => 8 * Math.sin(x * 0.045) * Math.tanh(x / 8) + 2; // garis tengah sungai, melengkung ke selatan di kedua-dua hujung
export const RIVER = { x0: -82, x1: 45, core: 5, bank: 9, bed: -3.5 }; // tamat sebagai kolam di hadapan air terjun
export const gullyZ = (x) => -30 + 3 * Math.sin(x * 0.06);     // jurang laluan nombor
export const GULLY = { core: 6, bank: 8.5, floor: -6 };
export const PLATEAU_Y = 9;
export const cliffX = (z) => 54 - 8 * smooth(11, 14, z);       // muka tebing timur
export const CAVE = { x0: 53, x1: 66, z: 7.2, half: 2.6, chamber: { x: 65, z: 7.2, r: 4.2 }, floor: 0.4, roofY0: 5.2, roofY1: 9 };
export const WATERFALL = { x: 51.3, z: 7.2, width: 7, top: 9.2, bottom: WATER_Y };

// Kawasan rata supaya struktur duduk elok. {x,z,r,y}
export const PADS = [
  { x: 0, z: 52, r: 11, y: 0.35 }, { x: -34, z: 34, r: 6, y: 0.4 }, { x: 34, z: 38, r: 6, y: 0.4 },
  { x: -46, z: -10, r: 7, y: 0.4 }, { x: 0, z: -57, r: 16, y: 0.6 }, { x: 0, z: -17, r: 7, y: 0.3 }, { x: 0, z: 16, r: 6, y: 0.3 },
];
// Denai tanah: rantaian titik. Flora tidak tumbuh di sini, dan warna tanah berubah.
export const PATHS = [
  [[0, 52], [2, 40], [-2, 28], [0, 12]],
  [[0, 40], [-14, 38], [-34, 34]],
  [[2, 40], [18, 42], [34, 38]],
  [[0, -7], [0, -21]],
  [[0, -12], [-22, -8], [-46, -10]],
  [[0, -12], [24, -14], [51, -17]],
  [[51, -17], [51, 0], [52.3, 7]],
  [[0, -39], [0, -48]],
];
export function pathDist(x, z) {
  let best = 1e9;
  for (const p of PATHS) for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1], dx = bx - ax, dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1);
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
}
export function riverDist(x, z) { // jarak ke garis tengah sungai (hujung timur membulat)
  if (x <= RIVER.x1) return Math.abs(z - riverZ(x));
  return Math.hypot(x - RIVER.x1, (z - riverZ(RIVER.x1)));
}

function rawHeight(x, z) {
  const r = Math.hypot(x, z);
  let h = 0.45 + noise2(x * 0.055, z * 0.055) * 0.9 + noise2(x * 0.16 + 9, z * 0.16) * 0.25;
  h = Math.max(h, 0.05);
  for (const p of PADS) h += (p.y - h) * (1 - smooth(p.r, p.r + 5, Math.hypot(x - p.x, z - p.z)));
  h += (0.3 - h) * 0.75 * (1 - smooth(1.2, 4, pathDist(x, z)));
  h += 13 * smooth(70, 79, r) + 2.5 * smooth(70, 80, r) * noise2(x * 0.12, z * 0.12); // gunung sempadan
  // tebing timur
  const c = cliffX(z), pl = smooth(c - 1, c + 1.5, x);
  if (pl > 0) {
    const top = PLATEAU_Y + 9 * smooth(71, 79, r) + 5 * Math.max(smooth(-26, -29, z) * (1 - smooth(57.5, 60, x)), smooth(-37, -40, z)); // permatang di bibir utara: jurang nombor tidak boleh dipintas dengan terjun dari puncak
    let k = pl;
    const corridor = x > c - 2 ? 1 - smooth(CAVE.half, CAVE.half + 0.9, Math.abs(z - CAVE.z)) : 0;
    const end = 1 - smooth(CAVE.x1 - 1, CAVE.x1, x);
    const room = 1 - smooth(CAVE.chamber.r, CAVE.chamber.r + 0.9, Math.hypot(x - CAVE.chamber.x, z - CAVE.chamber.z));
    k *= 1 - Math.max(corridor * end, room);
    h += ((k > 0 ? CAVE.floor + (top - CAVE.floor) * k : CAVE.floor) - h) * smooth(c - 3, c - 1, x);
  }
  // sungai dan kolam
  if (x < 60) { const d = riverDist(x, z), w = 1 - (x > RIVER.x1 - 3 ? smooth(5.8, 6.7, d) : smooth(RIVER.core, RIVER.bank, d)); if (x < c - 1) h += (Math.min(h, RIVER.bed) - h) * w; }
  // jurang, berakhir di tebing timur
  if (x <= c) { const w = 1 - smooth(GULLY.core, GULLY.bank, Math.abs(z - gullyZ(x))); h += (Math.min(h, GULLY.floor) - h) * w; }
  return h;
}

const N = SIZE + 1, HALF = SIZE / 2;
export const GRID = new Float32Array(N * N); // GRID[j*N+i] ialah tinggi pada x=i-HALF, z=j-HALF
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) GRID[j * N + i] = rawHeight(i - HALF, j - HALF);

// Sama tepat dengan mesh: setiap sel dipecah dua pada pepenjuru (i,j+1)-(i+1,j), iaitu susunan PlaneGeometry.
export function heightAt(x, z) {
  const fx = clamp(x + HALF, 0, SIZE - 1e-4), fz = clamp(z + HALF, 0, SIZE - 1e-4);
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j;
  const a = GRID[j * N + i], b = GRID[(j + 1) * N + i], d = GRID[j * N + i + 1];
  if (u + v <= 1) return a + (d - a) * u + (b - a) * v;
  const c = GRID[(j + 1) * N + i + 1];
  return c + (b - c) * (1 - u) + (d - c) * (1 - v);
}
export function slopeAt(x, z) { // tan sudut cerun
  const e = 0.5; return Math.hypot(heightAt(x + e, z) - heightAt(x - e, z), heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
}

// ---------- Objek permainan ----------
export const CAMP = { x: 0, z: 52, tent: { x: -5.5, z: 54, yaw: 0.7 }, fire: { x: -2.8, z: 48.6 }, crates: { x: 5.5, z: 54 } };
export const JOURNAL = { x: 3.4, z: 48.5 };                                   // jurnal pengembara di atas tunggul
export const BRIDGE = { x: 0, z0: 11, z1: -7, width: 3, deckY: 0.4, slots: [9.5, 6.5, 3.5, 0.5, -2.5, -5.5], slotLen: 3, missing: [2, 3, 4] };
export const PLANKS = [{ x: -9, z: 21 }, { x: 11, z: 25 }, { x: -20, z: 41 }, { x: 25, z: 20 }, { x: 27, z: 46 }]; // 3 betul + 2 umpan
export const TILES = { rows: [-24.8, -27.4, -30, -32.6, -35.2], cols: [-5.2, -2.6, 0, 2.6, 5.2], half: 0.98, y: 0.35, signX: 7.4, signZ: -19.3 };
export const TOWER = { x: -34, z: 34, half: 2.4, h: 5, climbSide: 'z+' };     // menara runtuh, panjat dari selatan
export const STUMP = { x: 34, z: 38, r: 2.6, h: 4.6, steps: [{ x: 29.2, z: 40.2, r: 1.1, h: 1.2 }, { x: 30.6, z: 43.4, r: 1.1, h: 2.35 }, { x: 34.2, z: 43.9, r: 1.1, h: 3.5 }] }; // cendawan gergasi untuk dilompat
export const FRAGMENTS = [
  { id: 'f1', x: -34, z: 33.2, y: 5.4 }, { id: 'f2', x: 34, z: 38, y: 5.0 }, { id: 'f3', x: 60, z: -24, y: 9 },
];
export const CHEST = { x: -46, z: -11.5, yaw: 0 };                            // tertanam sehingga peta lengkap
export const TEMPLE = { x0: -9, x1: 9, z0: -66, z1: -48, wallH: 6.5, wallT: 1.2, doorX: 0, doorW: 3.4, doorH: 4.4 }; // pintu menghadap selatan di z1
export const ARTIFACT = { x: 0, z: -60, y: 1.8 };                             // di atas tapak, tinggi mutlak
export const LOOKOUT = { x: 60, z: -20 };
// Kawasan boleh dipanjat. base/top = kedudukan kaki; (nx,nz) = arah dinding menghadap (ke arah pemain).
export const CLIMBS = [
  { id: 'tower', base: [-34, 0.4, 36.85], top: [-34, 5.4, 35.2], nx: 0, nz: 1, half: 1.1 },
  { id: 'cliff', base: [52.6, 0.4, -17], top: [56, 9, -17], nx: -1, nz: 0, half: 1.6 },
];
export const CRYSTALS = [ // y diukur dari permukaan tempat berpijak
  { id: 'k1', x: -58, z: 38 }, { id: 'k2', x: 34, z: 36.6, y: 5.0 }, { id: 'k3', x: -62, z: -20 }, { id: 'k4', x: 62, z: -34, y: 9 }, { id: 'k5', x: 65, z: 7.2, y: 0.4 },
];
export const AREAS = [ // kawasan untuk dijumpai dan dilabel pada peta mini
  { id: 'camp', name: 'Kem Pengembara', x: 0, z: 52, r: 11 },
  { id: 'tower', name: 'Menara Runtuh', x: -34, z: 34, r: 8 },
  { id: 'stump', name: 'Cendawan Gergasi', x: 34, z: 40, r: 9 },
  { id: 'bridge', name: 'Jambatan Kayu', x: 0, z: 8, r: 8 },
  { id: 'gully', name: 'Jurang Nombor', x: 0, z: -20, r: 7 },
  { id: 'grove', name: 'Lembah Batu Bulat', x: -46, z: -10, r: 9 },
  { id: 'lookout', name: 'Puncak Tebing', x: 60, z: -20, r: 8, minY: 7 },
  { id: 'cave', name: 'Gua Air Terjun', x: 61, z: 7.2, r: 7, maxY: 4, secret: true },
  { id: 'temple', name: 'Runtuhan Rimba', x: 0, z: -46, r: 7 },
  { id: 'sanctum', name: 'Kamar Artifak', x: 0, z: -58, r: 7 },
];

// Syiling: jejak yang memimpin pemain ke tempat menarik. y ialah permukaan tempat berpijak jika bukan tanah.
const line = (ax, az, bx, bz, n, y) => Array.from({ length: n }, (_, i) => ({ x: ax + (bx - ax) * i / (n - 1 || 1), z: az + (bz - az) * i / (n - 1 || 1), y }));
export const COINS = [
  ...line(1.5, 42, -1.5, 27, 5), ...line(-12, 38, -28, 35, 5), ...line(14, 41.5, 26, 40.5, 4),
  { x: 29.2, z: 40.2, y: 1.6 }, { x: 30.6, z: 43.4, y: 2.75 }, { x: 34.2, z: 43.9, y: 3.9 },
  ...line(0, 6.5, 0, -2.5, 4, 0.4), ...line(-10, -11, -38, -9.5, 6), ...line(12, -13, 44, -16.2, 6),
  { x: 58, z: -15, y: 9 }, { x: 60, z: -14, y: 9 }, { x: 62, z: -15, y: 9 },
  ...line(51, -12, 51.5, 0, 4), ...line(56, 7.2, 61, 7.2, 3, 0.4),
  ...line(-52, 44, -57, 36, 3), ...line(0, -41, 0, -46, 3), { x: -5, z: -62, y: 0.6 }, { x: 5, z: -62, y: 0.6 },
].map((c, i) => ({ id: 'c' + i, ...c }));

// Benar jika flora/batu hiasan boleh diletak di sini tanpa menghalang permainan.
export function isFree(x, z, margin = 1) {
  if (Math.hypot(x, z) > 80) return false;
  if (pathDist(x, z) < 2 + margin) return false;
  if (riverDist(x, z) < RIVER.bank + margin * 0.5) return false;
  if (Math.abs(z - gullyZ(x)) < GULLY.bank + margin * 0.6 && x < cliffX(z)) return false;
  if (x > cliffX(z) - 3 && x < cliffX(z) + 2 + margin) return false;
  if (x > 50 && Math.abs(z - CAVE.z) < 7 + margin) return false;
  for (const p of PADS) if (Math.hypot(x - p.x, z - p.z) < p.r + margin) return false;
  for (const p of [...PLANKS, ...CRYSTALS, ...FRAGMENTS, ...STUMP.steps, LOOKOUT]) if (Math.hypot(x - p.x, z - p.z) < 2 + margin) return false;
  for (const p of COINS) if (Math.hypot(x - p.x, z - p.z) < 1 + margin) return false;
  return true;
}
