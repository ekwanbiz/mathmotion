// Fizik ringkas: badan = silinder tegak, dunia = kotak/silinder tanpa putaran. Tiada DOM, tiada Three.
const LANGKAH = 0.35;      // beza tinggi yang boleh dipijak naik terus
const LEKAT = 0.35;        // turun anak tangga tanpa dikira jatuh
const TAPAK = 0.5;         // bahagian jejari yang mesti berada atas pelantar untuk berdiri
const KELUAR = 4;          // m/s, kelajuan keluar dari tindihan lama supaya tidak melompat
const EPS = 1e-4;
const KOSONG = [];

let semasa = null;                       // arena terakhir, untuk kamera
const arenaBadan = new WeakMap();        // badan -> arena, untuk pisah()
export const arenaSemasa = () => semasa;

const bawah = c => c.y0 ?? 0;
const atas = c => c.y1 ?? 99;
const jepit = (v, a, b) => v < a ? a : v > b ? b : v;

// Kedalaman tindihan bulatan dengan collider; normal keluar disimpan dalam nx, nz.
let nx = 0, nz = 0;
function tindih(c, x, z, r) {
  const qx = x - c.x, qz = z - c.z;
  if (c.jenis === 'silinder') {
    const d = Math.hypot(qx, qz);
    if (d > EPS) { nx = qx / d; nz = qz / d; } else { nx = 1; nz = 0; }
    return r + c.r - d;
  }
  const hx = c.sx / 2, hz = c.sz / 2;
  const dx = qx - jepit(qx, -hx, hx), dz = qz - jepit(qz, -hz, hz);
  if (dx || dz) {
    const d = Math.hypot(dx, dz);
    nx = dx / d; nz = dz / d;
    return r - d;
  }
  const px = hx - Math.abs(qx), pz = hz - Math.abs(qz);     // pusat di dalam kotak: keluar ikut sisi terdekat
  if (px < pz) { nx = qx < 0 ? -1 : 1; nz = 0; return r + px; }
  nx = 0; nz = qz < 0 ? -1 : 1; return r + pz;
}

function menghadang(c, cs, b) {
  const y = b.pos.y, y1 = atas(c);
  if (y >= y1 - EPS || y + b.tinggi <= bawah(c) + EPS) return false;
  if (y < y1 - LANGKAH) return true;
  // Boleh dipijak, kecuali kepala akan terhantuk selepas naik.
  for (const o of cs) if (o !== c && bawah(o) < y1 + b.tinggi - EPS && atas(o) > y1 + LANGKAH && bawah(o) >= y + b.tinggi - EPS
    && tindih(o, b.pos.x, b.pos.z, b.jejari) > EPS) return true;
  return false;
}

function buangHalaju(v) {
  const n = v.x * nx + v.z * nz;
  if (n < 0) { v.x -= n * nx; v.z -= n * nz; }
}

function selesaiMendatar(b, A, had) {
  const cs = A?.colliders || KOSONG, p = b.pos;
  for (let k = 0; k < 5; k++) {
    // Selesaikan tindihan paling dalam dahulu supaya sambungan antara kotak tidak menyekat.
    let dalam = EPS, ax = 0, az = 0;
    for (const c of cs) {
      if (!menghadang(c, cs, b)) continue;
      const d = tindih(c, p.x, p.z, b.jejari);
      if (d > dalam) { dalam = d; ax = nx; az = nz; }
    }
    if (dalam > EPS) {
      const d = Math.min(dalam, had);
      p.x += ax * d; p.z += az * d;
      nx = ax; nz = az; buangHalaju(b.vel);
    }
    if (!dalamBatas(b, A?.batas) && dalam <= EPS) return;
  }
}

function dalamBatas(b, B) {
  if (!B) return false;
  const p = b.pos;
  if (B.jenis === 'kotak') {
    const hx = Math.max(0, B.x - b.jejari), hz = Math.max(0, B.z - b.jejari);
    let kena = false;
    if (Math.abs(p.x) > hx) { nx = p.x > 0 ? -1 : 1; nz = 0; p.x = -nx * hx; buangHalaju(b.vel); kena = true; }
    if (Math.abs(p.z) > hz) { nx = 0; nz = p.z > 0 ? -1 : 1; p.z = -nz * hz; buangHalaju(b.vel); kena = true; }
    return kena;
  }
  const h = Math.max(0, B.r - b.jejari), d = Math.hypot(p.x, p.z);
  if (d <= h + 1e-9) return false;
  nx = -p.x / d; nz = -p.z / d;
  p.x = -nx * h; p.z = -nz * h; buangHalaju(b.vel);
  return true;
}

/** Gerakkan b={pos,vel,jejari,tinggi,diTanah} selama dt. Graviti sudah dicampur ke vel oleh pemanggil. */
export function gerakBadan(b, dt, A) {
  semasa = A; arenaBadan.set(b, A);
  const { pos: p, vel: v } = b, cs = A?.colliders || KOSONG;
  const jarak = Math.hypot(v.x, v.z) * dt;
  const n = jepit(Math.ceil(Math.max(jarak / (b.jejari * 0.45), Math.abs(v.y) * dt / 0.4)), 1, 64), h = dt / n;
  let diTanah = !!b.diTanah && v.y <= 0;
  for (let i = 0; i < n; i++) {
    const gx = v.x * h, gz = v.z * h;
    p.x += gx; p.z += gz;
    selesaiMendatar(b, A, Math.hypot(gx, gz) + KELUAR * h);

    const lama = p.y;
    p.y += v.y * h;
    if (v.y > 0) {
      diTanah = false;
      let siling = Infinity;
      for (const c of cs) {
        const y0 = bawah(c);
        if (y0 >= lama + b.tinggi - EPS && y0 < siling && tindih(c, p.x, p.z, b.jejari * 0.95) > EPS) siling = y0;
      }
      if (p.y + b.tinggi > siling) { p.y = siling - b.tinggi; v.y = 0; }
      continue;
    }
    let lantai = 0;
    for (const c of cs) {
      const y1 = atas(c);
      if (y1 > lantai && y1 <= lama + LANGKAH + EPS && !menghadang(c, cs, b) && tindih(c, p.x, p.z, b.jejari * TAPAK) > EPS) lantai = y1;
    }
    if (p.y <= lantai || (diTanah && p.y - lantai <= LEKAT)) { p.y = lantai; v.y = 0; diTanah = true; }
    else diTanah = false;
  }
  b.diTanah = diTanah;
}

const TOLAK_MAKS = 0.3;     // meter sepasang setiap bingkai
/** Jarakkan badan hidup yang bertindih. Yang besar bergerak kurang. Tidak menolak menembusi dinding. */
export function pisah(badan) {
  for (let i = 0; i < badan.length; i++) for (let j = i + 1; j < badan.length; j++) {
    const a = badan[i], b = badan[j];
    if (a.mati || b.mati || a.pos.y >= b.pos.y + b.tinggi || b.pos.y >= a.pos.y + a.tinggi) continue;
    let dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz);
    const lebih = Math.min(TOLAK_MAKS, a.jejari + b.jejari - d);
    if (lebih <= EPS) continue;
    if (d > EPS) { dx /= d; dz /= d; } else { const s = (i * 7 + j) * 2.4; dx = Math.sin(s); dz = Math.cos(s); }
    const ma = a.jejari ** 2, mb = b.jejari ** 2;
    geser(a, -dx, -dz, lebih * mb / (ma + mb));
    geser(b, dx, dz, lebih * ma / (ma + mb));
  }
}
function geser(b, x, z, d) {
  b.pos.x += x * d; b.pos.z += z * d;
  const A = arenaBadan.get(b);
  if (A) selesaiMendatar(b, A, d + 0.02);
}

// Selang [t0,t1] garis a + t*d di dalam collider yang dikembangkan; false jika tidak bersilang.
let t0 = 0, t1 = 0;
function paksi(o, d, a, b) {
  if (Math.abs(d) < 1e-9) return o > a && o < b;
  let m = (a - o) / d, k = (b - o) / d;
  if (m > k) { const s = m; m = k; k = s; }
  if (m > t0) t0 = m;
  if (k < t1) t1 = k;
  return t0 < t1;
}
function silang(c, a, dx, dy, dz, r, ry) {
  t0 = -Infinity; t1 = Infinity;
  if (!paksi(a.y, dy, bawah(c) - ry, atas(c) + ry)) return false;
  if (c.jenis !== 'silinder') {
    const hx = c.sx / 2 + r, hz = c.sz / 2 + r;
    return paksi(a.x, dx, c.x - hx, c.x + hx) && paksi(a.z, dz, c.z - hz, c.z + hz) && t1 > 0 && t0 < 1;
  }
  const qx = a.x - c.x, qz = a.z - c.z, R = c.r + r;
  const A = dx * dx + dz * dz, B = qx * dx + qz * dz, C = qx * qx + qz * qz - R * R;
  if (A < 1e-12) return C < 0 && t1 > 0 && t0 < 1;
  const D = B * B - A * C;
  if (D <= 0) return false;
  const s = Math.sqrt(D);
  t0 = Math.max(t0, (-B - s) / A); t1 = Math.min(t1, (-B + s) / A);
  return t0 < t1 && t1 > 0 && t0 < 1;
}

/** true jika garis lurus a -> b dihalang mana-mana collider. */
export function terhalang(a, b, colliders) {
  for (const c of colliders || KOSONG) if (silang(c, a, b.x - a.x, b.y - a.y, b.z - a.z, 0, 0)) return true;
  return false;
}

/** Pecahan 0..1 sebelum garis a -> b (tebal r, ry menegak) terkena collider. Collider yang mengandungi a diabaikan. */
export function jarakBebas(a, b, colliders, r = 0, ry = r) {
  let t = 1;
  for (const c of colliders || KOSONG) if (silang(c, a, b.x - a.x, b.y - a.y, b.z - a.z, r, ry) && t0 >= 0 && t0 < t) t = t0;
  return t;
}

/** Pecahan 0..1 sebelum garis a -> b keluar dari batas arena (dikecilkan r). */
export function jarakBatas(a, b, B, r = 0) {
  if (!B) return 1;
  const dx = b.x - a.x, dz = b.z - a.z;
  if (B.jenis === 'kotak') {
    let t = 1;
    if (dx) t = Math.min(t, (Math.sign(dx) * (B.x - r) - a.x) / dx);
    if (dz) t = Math.min(t, (Math.sign(dz) * (B.z - r) - a.z) / dz);
    return Math.max(0, t);
  }
  const R = B.r - r, A = dx * dx + dz * dz, H = a.x * dx + a.z * dz, C = a.x * a.x + a.z * a.z - R * R;
  if (A < 1e-12) return 1;
  if (C >= 0) return H < 0 ? 1 : 0;
  return Math.min(1, (-H + Math.sqrt(H * H - A * C)) / A);
}
