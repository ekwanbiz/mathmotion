// Formula permainan tulen (tiada DOM, tiada Three).
import { PEMAIN, SERANGAN, TAHAP_MAKS } from './config.js';

const had = (n, a, b) => Math.min(b, Math.max(a, n));
const tahap = n => had(Math.floor(Number(n)) || 0, 0, TAHAP_MAKS);
const bulat = n => Math.max(1, Math.round(n) || 1);

export function statistik(taraf) {
  const t = taraf || {};
  return {
    hpMaks: PEMAIN.hp,
    energyMaks: PEMAIN.energy + 20 * tahap(t.tenaga),
    laser: SERANGAN.kuat.rosak + 5 * tahap(t.laser),
    armor: 0.08 * tahap(t.armor),
    laju: 1 + 0.06 * tahap(t.laju),
  };
}

// Laser matematik: +5% setiap combo selepas yang pertama, paling banyak +50%.
export function rosakKuat(stat, combo, energyCukup) {
  const bonus = 1 + Math.min(0.5, 0.05 * Math.max(0, combo - 1));
  return bulat(stat.laser * bonus * (energyCukup ? 1 : SERANGAN.lemah));
}
export const rosakBiasa = stat => bulat(SERANGAN.biasa.rosak * stat.laser / SERANGAN.kuat.rosak);
export const rosakDiterima = (n, stat) => bulat(n * (1 - stat.armor));

// Skor: x1, kemudian x2 dari combo 3, x3 dari combo 6.
export const pengganda = combo => had(1 + Math.floor(combo / 3), 1, 3);
export const mataJawapan = combo => 50 * pengganda(combo);

export function bintang({ hp, hpMaks, betul, salah }) {
  const jumlah = betul + salah, tepat = jumlah ? betul / jumlah : 0, baki = hp / hpMaks;
  if (tepat >= 0.9 && baki >= 0.5) return 3;
  if (tepat >= 0.7 && baki >= 0.2) return 2;
  return 1;
}
