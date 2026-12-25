// Simpanan kemajuan dalam localStorage. Data dari luar tidak dipercayai: setiap medan disemak dan dihadkan.
import { ARENA, NAIK_TARAF, TAHAP_MAKS } from './config.js';

const KUNCI = 'mathrobot-v1';
const nombor = (n, min, maks) => typeof n === 'number' && !Number.isNaN(n) ? Math.floor(Math.min(maks, Math.max(min, n))) : min;
const objek = o => o && typeof o === 'object' ? o : {};

export function migrasi(d) {
  d = objek(d);
  const taraf = objek(d.taraf), bin = Array.isArray(d.bintang) ? d.bintang : [], buka = nombor(d.buka, 1, ARENA.length);
  return {
    v: 1,
    coins: nombor(d.coins, 0, 999999),
    taraf: Object.fromEntries(Object.keys(NAIK_TARAF).map(k => [k, nombor(taraf[k], 0, TAHAP_MAKS)])),
    buka,
    bintang: ARENA.map((_, i) => i < buka ? nombor(bin[i], 0, 3) : 0),
    rekod: nombor(d.rekod, 0, 99999999),
    bunyi: d.bunyi !== false,
    kualiti: ['tinggi', 'rendah'].includes(d.kualiti) ? d.kualiti : 'auto',
    sudahTutorial: d.sudahTutorial === true,
  };
}

export function muat() {
  try { return migrasi(JSON.parse(localStorage.getItem(KUNCI))); } catch { return migrasi(null); }
}

export function simpan(d) {
  try { localStorage.setItem(KUNCI, JSON.stringify(migrasi(d))); return true; } catch { return false; }
}

// Kos tahap seterusnya, atau null jika sudah penuh atau kunci tidak wujud.
export function kosSeterusnya(d, kunci) {
  if (!Object.keys(NAIK_TARAF).includes(kunci)) return null;
  const t = d.taraf[kunci];
  return t < TAHAP_MAKS ? NAIK_TARAF[kunci].kos[t] : null;
}

// Semak dahulu, kemudian tolak syiling dan naikkan tahap bersama-sama.
export function beli(d, kunci) {
  const kos = kosSeterusnya(d, kunci);
  if (kos === null || !(d.coins >= kos)) return false;
  d.coins -= kos; d.taraf[kunci]++;
  return true;
}
