import { diagnosis, sama } from '../logik.js';

// Apabila ada beberapa sasaran, pilih diagnosis yang paling memberi maklumat.
const KEUTAMAAN = ['betul', 'tertukar', 'tandaX', 'tandaY', 'tandaXY', 'xBetul', 'yBetul', 'jauh'];

export const titik = ({ x, y }) => ({ x, y });

export const jarakGrid = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

export const cariTitik = (senarai, p) => senarai.find((s) => sama(s, p));

/** Diagnosis p terhadap calon yang paling serupa dengannya. */
export function diagnosisTerbaik(p, calon) {
  return calon
    .map((s) => ({ ...diagnosis(p, s), jarak: jarakGrid(p, s) }))
    .sort((a, b) => KEUTAMAAN.indexOf(a.kod) - KEUTAMAAN.indexOf(b.kod) || a.jarak - b.jarak)[0];
}
