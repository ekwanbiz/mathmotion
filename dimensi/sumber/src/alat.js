/* =================== ALAT UI =================== */
import * as G from './geometri.js';
export const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
export const kocok = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const ambil = a => a[Math.floor(Math.random() * a.length)];
export function svgB(B, o = {}) { // bentangan sebagai lukisan 2D
  if (!B.svgL) { const L = G.garisLuar(B), h = G.had(L.map(x => x.P)), m = .16; B.svgL = { L, vb: [h[0] - m, h[1] - m, h[2] - h[0] + 2 * m, h[3] - h[1] + 2 * m] }; } const { L, vb } = B.svgL, sw = Math.max(vb[2], vb[3]) / 62;
  return `<svg viewBox="${vb.map(v => v.toFixed(3)).join(' ')}" aria-hidden="true">${L.map(x => `<polygon points="${x.P.map(p => p.map(v => v.toFixed(3)).join()).join(' ')}" stroke-width="${sw.toFixed(3)}"/>`).join('')}</svg>`;
}
export const IK = { balik: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', kiri: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', kanan: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>', bunyi: '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', senyap: '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>', tambah: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', tolak: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>', ok: '<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>', x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', kunci: '<svg viewBox="0 0 24 24"><path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/></svg>', atas: '<svg viewBox="0 0 24 24"><path d="M12 4l8 4.500v7L12 20l-8-4.500v-7zM4 8.500l8 4.500 8-4.500M12 13v7"/></svg>', set: '<svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 1 1 2.200 5.100M5 18v-4.500h4.500"/></svg>' };
/* tanda jenama: bentangan kubus berbentuk salib */
export const SALIB = '<svg class="salib" viewBox="0 0 3 4" aria-hidden="true">' + [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]].map(([x, y]) => `<rect x="${x + .06}" y="${y + .06}" width=".88" height=".88"/>`).join('') + '</svg>';
/* sebab bentangan palsu gagal, dikira daripada muka yang bertindih dan yang hilang */
export function sebabPalsu(B, huruf) {
  if (B.ralat) return B.ralat; const s = G.semak(B), S = B.S, n = i => (huruf ? `<b>${huruf[i]}</b>` : 'satu muka'); if (!s.ganda.length) return 'Ada muka yang tidak bertemu.';
  const g = s.ganda[0]; let t = huruf ? `Muka ${g.slice(0, -1).map(n).join(', ')} dan ${n(g[g.length - 1])} bertindih di tempat yang sama.` : 'Dua muka bertindih di tempat yang sama.'; if (s.hilang.length) { const n = S.F[s.hilang[0]].nama; t += /\d/.test(n) ? ' Jadi ada satu bahagian yang terbuka.' : ` Jadi ${n} tidak bertutup.`; } return t;
}
