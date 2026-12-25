// Pintu masuk arena. Setiap arena ada fail sendiri; alat bersama di arena-asas.js.
import { latihan } from './arena-latihan.js';
import { neon } from './arena-neon.js';
import { kilang } from './arena-kilang.js';
import { kubu } from './arena-kubu.js';
import { titan } from './arena-titan.js';
import { Bina } from './arena-asas.js';

const SEMUA = { latihan, neon, kilang, kubu, titan };
export function binaArena(id, { scene, kualiti = 'tinggi' }) {
  const f = SEMUA[id] || latihan;
  return f(new Bina(scene, kualiti), scene);
}
