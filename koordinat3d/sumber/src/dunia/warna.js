// Warna bersama dunia. Shader tersuai menulis nilai sRGB terus, jadi ia guna vek().
import { Vector3 } from 'three';

export const WARNA = {
  x: 0x35e6ff, y: 0xb58cff, matlamat: 0xffc857, silap: 0xff6b7a, teks: 0xeaf0ff,
};

// Barlow melukis kurungan: ( ) Chakra Petch kelihatan seperti kurungan siku.
export const FON = '"Chakra Petch", "Barlow", system-ui, sans-serif';

export const vek = (hex) => new Vector3((hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255);
export const css = (hex) => '#' + hex.toString(16).padStart(6, '0');

// Penjana rawak berbenih supaya pulau sentiasa kelihatan sama.
export function rawakBenih(benih) {
  let s = benih >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
