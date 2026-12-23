'use strict';
/* =================== KETAKSAMAAN · SOALAN BAB 6 KETAKSAMAAN LINEAR DALAM DUA PEMBOLEH UBAH (Tingkatan 4) =================== */
// Semua nama global berawalan "kt" / "KT". Gaya ayat: ikut cara buku teks bertanya (satu arahan, satu ayat).
// Masalah harian ditulis penuh satu per satu dalam KTB1 / KTS1 / KTK1 / KTB2 / KTK2 bersama set nombor yang disemak.
// Ketaksamaan disimpan sebagai separuh satah h = { A, B, C, op, f } yang bermaksud Ax + By op C.
// f = bentuk paparan: 'y' (y op mx + c), 'k' (By op ax + c), 's' (Ax + By op C). ax = sempadan ialah paksi.

/* =================== pembantu asas =================== */
const KTOP = { '<': '&lt;', '>': '&gt;', '<=': '≤', '>=': '≥', '=': '=' };
const KTFLIP = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };          // arah terbalik (didarab dengan nombor negatif)
const KTSTRICT = { '<': '<=', '<=': '<', '>': '>=', '>=': '>' };        // jenis garis ditukar
const KTOPS = ['<', '>', '<=', '>='];
const ktBesar = op => op[0] === '>';
const ktSempang = op => op.length === 1;
const ktCmp = (v, op, c) => (op === '<' ? v < c - 1e-9 : op === '>' ? v > c + 1e-9 : op === '<=' ? v <= c + 1e-9 : v >= c - 1e-9);
const ktNilai = (h, x, y) => h.A * x + h.B * y;
const ktHolds = (h, x, y) => ktCmp(ktNilai(h, x, y), h.op, h.C);
const ktOn = (h, x, y) => Math.abs(ktNilai(h, x, y) - h.C) < 1e-9;
const ktGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const ktRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const ktRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const ktNz = (r, a, b) => { let v; do v = r.i(a, b); while (v === 0); return v; };
const ktShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ktDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const ktNum = v => { const w = Math.round(v * 1e4) / 1e4, s = String(Math.abs(w)).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); return (w < 0 ? '−' : '') + s.join('.'); };
const ktRM = v => 'RM' + (Number.isInteger(v) ? ktNum(v) : v.toFixed(2));
const ktPt = (x, y) => `(${ktNum(x)},\u00a0${ktNum(y)})`;
const KTNAMA = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey', 'Suria', 'Daniel'];
const KTX = '<i>x</i>', KTY = '<i>y</i>';
const KTNEG0 = `${KTX} ≥ 0 dan ${KTY} ≥ 0`;
const ktJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcde'[i]})</b> ${b}</span>`).join('')}</span>`;
const ktA = (...a) => a.map((x, i) => `(${'abcde'[i]}) ${x}`).join('<br>');
const ktI = (...a) => a.map((x, i) => `(${['i', 'ii', 'iii', 'iv'][i]}) ${x}`).join('<br>');
const ktTbl = (kepala, baris) => `<table class="jd"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

/* ---------- pembina ketaksamaan ---------- */
const ktS = (A, B, C, op, f) => ({ A, B, C, op, f: f || 's' });
const ktY = (n, d, c, op) => ({ A: -n, B: d, C: c * d, op, f: 'y' });      // y op (n/d)x + c
const ktXa = (a, op) => ({ A: 1, B: 0, C: a, op, f: 's' });
const ktYa = (a, op) => ({ A: 0, B: 1, C: a, op, f: 'y' });
const KTX0 = op => Object.assign(ktXa(0, op), { ax: 1 }), KTY0 = op => Object.assign(ktYa(0, op), { ax: 1 });
const ktDgn = (h, o) => Object.assign({}, h, o);

/* ---------- teks: ktT(h) = ketaksamaan, ktE(h) = persamaan garis; svg = true untuk label rajah ---------- */
const KTPEC = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾' };
function ktTm(n, d, v, first, svg) {
  if (!n) return '';
  const g = ktGcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; }
  const a = Math.abs(n), it = svg ? `<tspan font-style="italic">${v}</tspan>` : `<i>${v}</i>`;
  const k = d === 1 ? (a === 1 ? '' : ktNum(a)) : svg ? (KTPEC[a + '/' + d] || `${a}/${d} `) : fr(a, d);
  return (first ? (n < 0 ? '−' : '') : n < 0 ? ' − ' : ' + ') + k + it;
}
const ktTb = (c, first) => (first ? ktNum(c) : c ? (c < 0 ? ' − ' : ' + ') + ktNum(Math.abs(c)) : '');
function ktBel(h, svg) {
  const { A, B, C } = h;
  if (!B) return [ktTm(A, 1, 'x', 1, svg), ktNum(C)];
  if (!A) return [ktTm(B, 1, 'y', 1, svg), ktNum(C)];
  if (h.f === 'y') return [ktTm(1, 1, 'y', 1, svg), ktTm(-A, B, 'x', 1, svg) + ktTb(C / B)];
  if (h.f === 'k') return [ktTm(B, 1, 'y', 1, svg), ktTm(-A, 1, 'x', 1, svg) + ktTb(C)];
  return [ktTm(A, 1, 'x', 1, svg) + ktTm(B, 1, 'y', 0, svg), ktNum(C)];
}
const ktRapat = s => s.replace(/<[^>]*>| /g, m => (m === ' ' ? '\u00a0' : m));   // ketaksamaan tidak terputus di hujung baris
const ktT = h => { const b = ktBel(h); return ktRapat(`${b[0]} ${KTOP[h.op]} ${b[1]}`); };
const ktE = (h, svg) => (svg ? ktBel(h, svg).join(' = ') : ktRapat(ktBel(h).join(' = ')));
const ktSisi = h => (!h.B ? (ktBesar(h.op) !== (h.A < 0) ? 'kanan' : 'kiri') : ktBesar(h.op) !== (h.B < 0) ? 'atas' : 'bawah');
const ktGaris = op => (ktSempang(op) ? 'garis sempang' : 'garis padu');
const ktNamaG = h => (h.ax ? (h.B ? `paksi-${KTX}` : `paksi-${KTY}`) : `garis lurus ${ktE(h)}`);
const ktRantau = h => (h.ax && !h.B ? `rantau ${ktSisi(h)} paksi-${KTY}` : `rantau ${ktSisi(h)} ${ktNamaG(h)}`);
// penggantian titik ke dalam ketaksamaan
const ktKur = v => (v < 0 ? `(${ktNum(v)})` : `(${ktNum(v)})`);
function ktTg(n, d, v, first) { if (!n) return ''; const g = ktGcd(n, d); n /= g; d /= g; const a = Math.abs(n); return (first ? (n < 0 ? '−' : '') : n < 0 ? ' − ' : ' + ') + (d > 1 ? fr(a, d) + ktKur(v) : a === 1 ? (v < 0 && !(first && n > 0) ? ktKur(v) : ktNum(v)) : a + ktKur(v)); }
// [nilai kiri, nilai kanan, teks kanan/kiri yang dikira]
function ktGanti(h, x, y) {
  const { A, B, C } = h;
  if (!B) return { L: A * x, R: C, t: '' };
  if (!A) return { L: B * y, R: C, t: '' };
  if (h.f === 'y') { const R = (C - A * x) / B; return { L: y, R, t: `${ktTg(-A, B, x, 1)}${ktTb(C / B)} = ${ktNum(R)}` }; }
  if (h.f === 'k') { const R = C - A * x; return { L: B * y, R, t: `${ktTg(B, 1, y, 1)} = ${ktNum(B * y)} dan ${ktTg(-A, 1, x, 1)}${ktTb(C)} = ${ktNum(R)}` }; }
  return { L: A * x + B * y, R: C, t: `${ktTg(A, 1, x, 1)}${ktTg(B, 1, y, 0)} = ${ktNum(A * x + B * y)}` };
}
const ktBanding = g => `${ktNum(g.L)} ${Math.abs(g.L - g.R) < 1e-9 ? '=' : g.L > g.R ? '&gt;' : '&lt;'} ${ktNum(g.R)}`;
const ktUji = (h, x, y) => { const g = ktGanti(h, x, y), ok = ktHolds(h, x, y); return `${ktT(h)}: ${g.t ? g.t + '; ' : ''}${ktNum(g.L)} ${KTOP[h.op]} ${ktNum(g.R)} ${ok ? 'benar' : 'palsu'}`; };

/* =================== rajah satah Cartes =================== */
function ktClip(poly, h) {
  const s = ktBesar(h.op) ? -1 : 1, f = p => (h.A * p[0] + h.B * p[1] - h.C) * s, out = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], fp = f(p), fq = f(q);
    if (fp <= 1e-9) out.push(p);
    if ((fp < -1e-9 && fq > 1e-9) || (fp > 1e-9 && fq < -1e-9)) { const t = fp / (fp - fq); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
  }
  return out;
}
const ktLuas = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const ktSek = b => [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]];
const ktPoli = (hs, b) => hs.reduce((p, h) => (p.length ? ktClip(p, h) : p), ktSek(b));
function ktSeg(h, b) {
  const p = [], ada = (x, y) => { if (x >= b.x0 - 1e-9 && x <= b.x1 + 1e-9 && y >= b.y0 - 1e-9 && y <= b.y1 + 1e-9 && !p.some(q => Math.hypot(q[0] - x, q[1] - y) < 1e-6)) p.push([x, y]); };
  if (h.B) { ada(b.x0, (h.C - h.A * b.x0) / h.B); ada(b.x1, (h.C - h.A * b.x1) / h.B); }
  if (h.A) { ada((h.C - h.B * b.y0) / h.A, b.y0); ada((h.C - h.B * b.y1) / h.A, b.y1); }
  return p.length > 1 ? p.slice(0, 2) : null;
}
const KTWG = ['am', 'tr', 'gr', 'pu'];
const ktKotak = (x0, x1, y0, y1, g, t) => ({ x0, x1, y0, y1, g: g || 1, t: t || 1 });
const KTB5 = ktKotak(-5, 5, -5, 5), KTB8 = ktKotak(-2, 8, -2, 8, 1, 2);
/* o = { b: kotak, hs: ketaksamaan, garis: false (kosong), lorek: false, lab: false (tanpa persamaan), pts: [{x, y, t}], huruf: [{x, y, t}] } */
function ktFig(o) {
  const b = o.b || KTB5, W0 = 400, nx = b.x1 - b.x0, ny = b.y1 - b.y0, u = W0 / Math.max(nx, ny), P = 34, W = nx * u + 2 * P, H = ny * u + 2 * P;
  const n1 = v => +v.toFixed(1), X = x => n1(P + (x - b.x0) * u), Y = y => n1(P + (b.y1 - y) * u), hs = o.hs || [], ax = Math.max(b.y0, 0), ay = Math.max(b.x0, 0);
  let s = '';
  for (let x = Math.ceil(b.x0 / b.g) * b.g; x <= b.x1 + 1e-9; x += b.g) s += `<line x1="${X(x)}" y1="${Y(b.y0)}" x2="${X(x)}" y2="${Y(b.y1)}" style="stroke:var(--grid)" stroke-width="1.5"/>`;
  for (let y = Math.ceil(b.y0 / b.g) * b.g; y <= b.y1 + 1e-9; y += b.g) s += `<line x1="${X(b.x0)}" y1="${Y(y)}" x2="${X(b.x1)}" y2="${Y(y)}" style="stroke:var(--grid)" stroke-width="1.5"/>`;
  if (o.lorek !== false && hs.length) { const p = ktPoli(hs, b); if (p.length > 2) s += `<polygon points="${p.map(q => X(q[0]) + ',' + Y(q[1])).join(' ')}" style="fill:var(--pk);fill-opacity:.34"/>`; }
  s += `<path d="M${X(b.x0)} ${Y(ax)}H${X(b.x1) + 12}M${X(ay)} ${Y(b.y0)}V${Y(b.y1) - 12}" style="stroke:var(--tx)" stroke-width="2.2" fill="none"/><path d="M${X(b.x1) + 20} ${Y(ax)}l-11 -5v10zM${X(ay)} ${Y(b.y1) - 20}l-5 11h10z" style="fill:var(--tx)"/>`;
  s += `<text x="${X(b.x1) + 14}" y="${Y(ax) - 11}" style="fill:var(--tx)" font-size="18" font-style="italic" font-weight="700" text-anchor="middle">x</text><text x="${X(ay) + 16}" y="${Y(b.y1) - 13}" style="fill:var(--tx)" font-size="18" font-style="italic" font-weight="700" text-anchor="middle">y</text>`;
  const kot = [[X(ay) + 6, Y(b.y1) - 32, X(ay) + 26, Y(b.y1) - 4], [X(b.x1) + 2, Y(ax) - 28, X(b.x1) + 26, Y(ax) + 6], [X(ay) - 6, Y(b.y1) - 24, X(ay) + 6, Y(b.y1)], [X(ay) - 20, Y(ax) + 3, X(ay) - 5, Y(ax) + 20]];   // kotak yang sudah diisi teks: [x0, y0, x1, y1]
  for (let x = Math.ceil(b.x0 / b.t) * b.t; x <= b.x1 + 1e-9; x += b.t) if (x !== 0) { s += `<text x="${X(x)}" y="${Y(ax) + 18}" style="fill:var(--mu)" font-size="14" font-weight="600" text-anchor="middle">${ktNum(x)}</text>`; kot.push([X(x) - 10, Y(ax) + 4, X(x) + 10, Y(ax) + 21]); }
  for (let y = Math.ceil(b.y0 / b.t) * b.t; y <= b.y1 + 1e-9; y += b.t) if (y !== 0) { s += `<text x="${X(ay) - 7}" y="${Y(y) + 5}" style="fill:var(--mu)" font-size="14" font-weight="600" text-anchor="end">${ktNum(y)}</text>`; kot.push([X(ay) - 30, Y(y) - 8, X(ay) - 4, Y(y) + 8]); }
  s += `<text x="${X(ay) - 7}" y="${Y(ax) + 18}" style="fill:var(--mu)" font-size="15" font-weight="600" font-style="italic" text-anchor="end">O</text>`;
  const seg = [];
  if (o.garis !== false) hs.forEach((h, i) => {
    if (h.ax) return; const g = ktSeg(h, b); if (!g) return; h = ktDgn(h, {});
    seg.push({ h, c: KTWG[i % 4], p: [X(g[0][0]), Y(g[0][1]), X(g[1][0]), Y(g[1][1])] });
    s += `<line x1="${X(g[0][0])}" y1="${Y(g[0][1])}" x2="${X(g[1][0])}" y2="${Y(g[1][1])}" style="stroke:var(--${KTWG[i % 4]})" stroke-width="3.6"${ktSempang(h.op) ? ' stroke-dasharray="11 8"' : ''}/>`;
  });
  const teks = (x, y, t, c, sz, anc) => `<text x="${n1(x)}" y="${n1(y)}" style="fill:var(--${c});paint-order:stroke;stroke:var(--diag, var(--nav));stroke-width:5px;stroke-linejoin:round" font-size="${sz}" font-weight="700" text-anchor="${anc || 'middle'}">${t}</text>`;
  (o.pts || []).forEach(p => kot.push([X(p.x) - 9, Y(p.y) - 9, X(p.x) + 9, Y(p.y) + 9]));
  (o.huruf || []).forEach(p => { s += teks(X(p.x), Y(p.y) + 8, `<tspan font-style="italic">${p.t}</tspan>`, 'tx', 23); kot.push([X(p.x) - 13, Y(p.y) - 14, X(p.x) + 13, Y(p.y) + 14]); });
  const silang = (L, k) => { let a = 0, z = 1; const dx = L[2] - L[0], dy = L[3] - L[1]; for (const [d, q, lo, hi] of [[dx, L[0], k[0], k[2]], [dy, L[1], k[1], k[3]]]) { if (Math.abs(d) < 1e-6) { if (q < lo || q > hi) return false; } else { let p = (lo - q) / d, r = (hi - q) / d; if (p > r) [p, r] = [r, p]; a = Math.max(a, p); z = Math.min(z, r); } } return a < z; };
  const tindih = (p, q) => Math.max(0, Math.min(p[2], q[2]) - Math.max(p[0], q[0])) * Math.max(0, Math.min(p[3], q[3]) - Math.max(p[1], q[1]));
  const paksi = [[X(b.x0), Y(ax), X(b.x1), Y(ax)], [X(ay), Y(b.y0), X(ay), Y(b.y1)]];
  // letak satu label di tempat paling lapang: calon = [x tengah, y tengah]
  const letak = (cal, w, tinggi) => { let best = null, bs = 1e9; cal.forEach(([cx, cy, pen]) => { const k = [cx - w / 2, cy - tinggi / 2, cx + w / 2, cy + tinggi / 2]; if (k[0] < 2 || k[1] < 2 || k[2] > W - 2 || k[3] > H - 2) return; let sc = pen || 0; seg.forEach(g => { if (silang(g.p, k)) sc += 60; }); paksi.forEach(g => { if (silang(g, k)) sc += 16; }); kot.forEach(q => { sc += tindih(k, q) * .5; }); if (sc < bs) { bs = sc; best = k; } }); if (best) kot.push(best); return best; };
  (o.pts || []).forEach(p => {
    const x = X(p.x), y = Y(p.y), t = String(p.t || ''), w = t.replace(/<[^>]*>/g, '').length * 9 + 8;
    s += `<circle cx="${x}" cy="${y}" r="5.5" style="fill:var(--${p.c || 'tx'});stroke:var(--nav)" stroke-width="1.5"/>`; if (!t) return;
    const cal = []; [[0, -19], [0, 20], [w / 2 + 10, -2], [-w / 2 - 10, -2], [w / 2 + 6, -16], [-w / 2 - 6, -16], [w / 2 + 6, 17], [-w / 2 - 6, 17]].forEach((d, i) => cal.push([x + d[0], y + d[1], i * .5]));
    const k = letak(cal, w, 19); if (k) s += teks((k[0] + k[2]) / 2, k[3] - 4, t, p.c || 'tx', 17);
  });
  if (o.lab !== false) seg.forEach(g => {
    const t = ktE(g.h, true), w = t.replace(/<[^>]*>/g, '').length * 9.2 + 6, cal = [], [x1, y1, x2, y2] = g.p, L = Math.hypot(x2 - x1, y2 - y1), nxv = -(y2 - y1) / L, nyv = (x2 - x1) / L;
    for (let q = .04; q < .98; q += .035) for (const d of [1, -1]) { const jr = Math.abs(nxv) * w / 2 + Math.abs(nyv) * 11 + 7; cal.push([x1 + (x2 - x1) * q + nxv * jr * d, y1 + (y2 - y1) * q + nyv * jr * d, 8 * Math.min(q, 1 - q)]); }
    const k = letak(cal, w, 21); if (k) s += teks((k[0] + k[2]) / 2, k[3] - 5, t, g.c, 17);
  });
  return `<svg viewBox="0 0 ${n1(W)} ${n1(H)}" role="img" aria-label="${o.garis === false ? 'Satah Cartes kosong' : 'Graf ketaksamaan linear'}" font-family="Inter, sans-serif">${s}</svg>`;
}
const ktGrid = b => ktFig({ b, garis: false });
// dua titik berkoordinat integer pada garis (untuk melukis garis)
function ktDua(h, b) {
  b = b || KTB5; const c = [];
  for (let x = b.x0; x <= b.x1; x++) for (let y = b.y0; y <= b.y1; y++) if (ktOn(h, x, y)) c.push([x, y]);
  c.sort((p, q) => ((p[0] && p[1]) ? 1 : 0) - ((q[0] && q[1]) ? 1 : 0) || Math.hypot(...p) - Math.hypot(...q));
  return c.slice(0, 2).sort((p, q) => p[0] - q[0]);
}

/* =================== QV =================== */
const QV = { n: [d => ({ q: d.q })] };
const ktQ = (q, ans, work, fig, figAns, kind) => Object.assign(GEN_LQ('n', { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {})), kind ? { kind } : {});
const KT = {};
const ktPilih = (r, i, a) => (i == null ? r.p(a) : a[i % a.length]);

/* =================== data garis yang elok pada grid 10 × 10 =================== */
const KTM = [[1, 1], [-1, 1], [2, 1], [-2, 1], [1, 2], [-1, 2], [3, 1], [-3, 1]];
const ktGarisY = (r, op) => { const [n, d] = r.p(KTM); return ktY(n, d, r.i(-3, 3), op || r.p(KTOPS)); };
// bentuk am: [A, B, C, bentuk]
const KTAM = [[1, 1, -3, 's'], [1, 1, 4, 's'], [1, -1, 2, 's'], [1, -1, -3, 's'], [-1, 2, 4, 'k'], [1, 2, 2, 's'], [2, 1, 4, 's'], [2, -1, 2, 's'], [1, -2, 4, 's'], [-2, 3, 6, 'k'], [2, 3, 6, 's'], [3, 2, 6, 's'], [1, 3, 3, 's'], [2, 1, -4, 's'], [-1, 3, 3, 'k'], [3, -2, 6, 's'], [1, 1, 2, 's'], [2, -1, -4, 's'], [3, 4, 12, 's'], [1, 2, -4, 's']];
const ktGarisAm = (r, i) => { const [A, B, C, f] = i == null ? r.p(KTAM) : KTAM[[1, 4, 3, 12, 10, 8][i % 6]]; return ktS(A, B, C, r.p(KTOPS), f); };
const ktLukisG = (h, b) => { const p = ktDua(h, b); return !h.B || !h.A ? `Lukis ${ktNamaG(h)} dengan ${ktGaris(h.op)}.` : `Lukis garis lurus ${ktE(h)} melalui ${p.map(q => ktPt(...q)).join(' dan ')} dengan ${ktGaris(h.op)}.`; };
const ktTukarY = h => { // jalan kerja menjadikan y perkara rumus
  const { A, B, C, op } = h; if (!A || !B || h.f === 'y') return [];
  const g = Math.abs(B), L = []; if (h.f === 's') L.push(`${ktTm(B, 1, 'y', 1)} ${KTOP[op]} ${ktTm(-A, 1, 'x', 1)}${ktTb(C)}`);
  if (B !== 1) { const o2 = B < 0 ? KTFLIP[op] : op; L.push(`${ktTm(1, 1, 'y', 1)} ${KTOP[o2]} ${ktTm(-A, B, 'x', 1)}${C ? (C % g ? (C / B < 0 ? ' − ' : ' + ') + ktFr(Math.abs(C), g) : ktTb(C / B)) : ''}${B < 0 ? ' (tanda ketaksamaan berubah)' : ''}`); }
  return L;
};
function ktFr(n, d) { const g = ktGcd(n, d); return d / g === 1 ? ktNum(n / g) : fr(n / g, d / g); }

/* =================== 6.1 · mudah =================== */
// situasi satu ketaksamaan: [cerita(p, q, n), [p, q, n] …, tanda, unit n]
const KTB1 = [
  [(p, q, n) => `Puan Rohani ingin membeli ${KTX} kg ikan kembung dan ${KTY} kg udang untuk kenduri. Harga sekilogram ikan kembung ialah RM${p} dan harga sekilogram udang ialah RM${q}. Puan Rohani boleh membelanjakan selebih-lebihnya RM${n}.`, [[16, 40, 200], [18, 42, 240], [15, 45, 300]], '<='],
  [(p, q, n) => `Sebuah lori membawa ${KTX} guni beras dan ${KTY} guni gula. Jisim seguni beras ialah ${p} kg dan jisim seguni gula ialah ${q} kg. Jumlah jisim yang dibawa tidak boleh melebihi ${ktNum(n)} kg.`, [[25, 50, 1000], [10, 25, 800], [20, 50, 1500]], '<='],
  [(p, q, n) => `Kelab Teater menjual ${KTX} keping tiket dewasa dan ${KTY} keping tiket murid. Harga sekeping tiket dewasa ialah RM${p} dan harga sekeping tiket murid ialah RM${q}. Jumlah jualan tiket mesti sekurang-kurangnya RM${n}.`, [[12, 5, 600], [15, 8, 900], [10, 6, 750]], '>='],
  [(p, q, n) => `Encik Suresh menjual ${KTX} bungkus nasi lemak dan ${KTY} bungkus mi goreng setiap hari. Harga sebungkus nasi lemak ialah RM${p} dan harga sebungkus mi goreng ialah RM${q}. Jumlah jualannya mesti melebihi RM${n} sehari.`, [[3, 5, 250], [4, 5, 300], [3, 6, 280]], '>'],
  [(p, q, n) => `Farid menjawab ${KTX} soalan objektif dan ${KTY} soalan struktur dalam satu latihan. Dia mengambil masa ${p} minit bagi setiap soalan objektif dan ${q} minit bagi setiap soalan struktur. Masa yang digunakan mesti kurang daripada ${n} minit.`, [[2, 8, 90], [1, 6, 60], [2, 10, 120]], '<'],
  [(p, q, n) => `Sebuah pasukan bola keranjang menjaringkan ${KTX} jaringan ${p} mata dan ${KTY} jaringan ${q} mata. Pasukan itu memerlukan sekurang-kurangnya ${n} mata untuk layak ke pusingan akhir.`, [[2, 3, 60], [2, 3, 75], [2, 3, 48]], '>='],
  [(p, q, n) => `Seorang penternak membeli ${KTX} ekor anak ayam dan ${KTY} ekor anak itik. Harga seekor anak ayam ialah RM${p} dan harga seekor anak itik ialah RM${q}. Modal maksimum penternak itu ialah RM${n}.`, [[3, 4, 600], [4, 5, 800], [3, 5, 450]], '<='],
  [(p, q, n) => `Sebuah bakul rotan memerlukan ${p} m rotan dan sebuah tudung saji memerlukan ${q} m rotan. Mak Senah ingin membuat ${KTX} buah bakul dan ${KTY} buah tudung saji. Dia mempunyai ${n} m rotan sahaja.`, [[6, 9, 120], [5, 8, 100], [4, 7, 90]], '<=']
];
const KTSEB = { '<=': 'kurang daripada atau sama dengan', '>=': 'lebih besar daripada atau sama dengan', '<': 'kurang daripada', '>': 'lebih besar daripada' };
const ktRingkas = h => { const g = ktGcd(ktGcd(h.A, h.B), h.C); return g > 1 ? ktDgn(h, { A: h.A / g, B: h.B / g, C: h.C / g }) : null; };
const ktAtau = h => { const g = ktRingkas(h); return ktT(h) + (g ? ` atau ${ktT(g)}` : ''); };
KT.bentuk = (r, i) => { const [c, S, op] = ktPilih(r, i, KTB1), [p, q, n] = r.p(S), h = ktS(p, q, n, op); return ktQ(`<span class="qj">${c(p, q, n)}<br>Wakilkan situasi ini dalam bentuk ketaksamaan linear.</span>`, ktAtau(h), [`Jumlah = ${ktBel(h)[0]}`, `Jumlah itu ${KTSEB[op]} ${ktNum(n)}, maka tandanya ialah ${KTOP[op]}.`, `Maka, ${ktT(h)}.`]); };
KT.tanda = (r, i) => {
  const [a, op, c] = ktPilih(r, i, [
    ['Jisim sebuah kotak <i>P</i> ialah 4 kg dan jisim sebuah kotak <i>Q</i> ialah 7 kg. Jumlah jisim bagi <i>x</i> buah kotak <i>P</i> dan <i>y</i> buah kotak <i>Q</i> tidak melebihi {n} kg.', '<=', [4, 7, [80, 95, 120]]],
    ['Sebuah kelas mempunyai <i>x</i> orang murid lelaki dan <i>y</i> orang murid perempuan. Jumlah murid di dalam kelas itu kurang daripada {n} orang.', '<', [1, 1, [30, 35, 40]]],
    ['Setiap murid Tingkatan 4 menderma RM2 dan setiap guru menderma RM10. Jumlah derma daripada <i>x</i> orang murid dan <i>y</i> orang guru melebihi RM{n}.', '>', [2, 10, [500, 650, 700]]],
    ['Seutas gelang memerlukan 15 biji manik dan seutas rantai memerlukan 40 biji manik. Sekurang-kurangnya {n} biji manik digunakan untuk membuat <i>x</i> utas gelang dan <i>y</i> utas rantai.', '>=', [15, 40, [300, 450, 600]]],
    ['Sebuah van membuat <i>x</i> perjalanan sejauh 12 km dan <i>y</i> perjalanan sejauh 20 km. Jumlah jarak yang dilalui selebih-lebihnya {n} km.', '<=', [12, 20, [240, 300, 360]]],
    ['Puan Lim menyimpan <i>x</i> keping wang kertas RM5 dan <i>y</i> keping wang kertas RM10. Jumlah simpanannya tidak kurang daripada RM{n}.', '>=', [5, 10, [100, 150, 200]]]
  ]), n = r.p(c[2]), h = ktS(c[0], c[1], n, op);
  return ktQ(`${a.replace('{n}', ktNum(n))}<br>Lengkapkan ketaksamaan linear yang berikut dengan tanda yang betul.<br>${ktBel(h)[0]} ___ ${ktNum(n)}`, ktT(h), [`Jumlah ${KTSEB[op]} ${ktNum(n)}.`, `Maka, tanda yang betul ialah ${KTOP[op]}.`]);
};
// tiga titik: atas, bawah dan pada garis (susunan rawak)
function ktTiga(r, h, b) {
  const d = h.B, o = []; const x = ktShuf(r, [-3, -2, -1, 0, 1, 2, 3, 4].filter(v => v % d === 0)), jenis = ktShuf(r, ['=', '>', '<']);
  jenis.forEach((j, i) => { const X = x[i % x.length], g = (h.C - h.A * X) / h.B; o.push([X, j === '=' ? g : j === '>' ? g + r.i(1, 4) : g - r.i(1, 4)]); }); return o;
}
KT.kedudukan = r => {
  const h = ktY(r.p([-4, -3, -2, -1, 2, 3, 4, 5]), 1, r.i(-6, 7), '='), P = ktTiga(r, h), R = ktBel(h)[1], s = ([x, y]) => { const g = ktGanti(h, x, y); return Math.abs(g.L - g.R) < 1e-9 ? '=' : g.L > g.R ? '>' : '<'; };
  return ktQ(ktJ(`Diberi persamaan linear ${ktE(h)}. Tanpa melukis graf garis lurus, tentukan sama ada titik yang berikut memuaskan ${KTY} = ${R}, ${KTY} &gt; ${R} atau ${KTY} &lt; ${R}.`, ...P.map(p => ktPt(...p))), ktA(...P.map(p => `${KTY} ${KTOP[s(p)]} ${R}`)), P.map(p => { const g = ktGanti(h, ...p); return `${ktPt(...p)}: ${g.t}; ${ktBanding(g)}`; }));
};
KT.titikGraf = r => {
  let h, P, t = 0; do { h = ktGarisY(r, '='); P = []; const ada = new Set(); while (P.length < 5 && t < 9999) { t++; const x = r.i(-4, 4), y = P.length < 1 ? (h.C - h.A * x) / h.B : r.i(-4, 4); if (!Number.isInteger(y) || Math.abs(y) > 4 || !x || !y || ada.has(x + ',' + y)) continue; const dd = Math.abs(ktNilai(h, x, y) - h.C) / Math.hypot(h.A, h.B); if (P.length && dd < .85) continue; ada.add(x + ',' + y); P.push([x, y]); } } while (P.length < 5 || [1, -1].some(s => P.filter(p => Math.sign(ktNilai(h, ...p) - h.C) === s).length < 1));
  P = ktShuf(r, P); const H = ['P', 'Q', 'R', 'S', 'T'], R = ktBel(h)[1], k = s => ktDan(H.filter((_, i) => Math.sign(Math.round((ktNilai(h, ...P[i]) - h.C) * 1e6)) === s).map(x => `<i>${x}</i>`));
  return ktQ(ktJ(`Gambar rajah menunjukkan garis lurus ${ktE(h)} dan lima titik pada satah Cartes. Nyatakan titik yang memuaskan`, `${KTY} = ${R},`, `${KTY} &gt; ${R},`, `${KTY} &lt; ${R}.`), ktA(k(0), k(1), k(-1)), ['Titik pada garis lurus memuaskan persamaan.', `Titik di rantau atas memuaskan ${KTY} &gt; ${R}.`, `Titik di rantau bawah memuaskan ${KTY} &lt; ${R}.`], ktFig({ hs: [ktDgn(h, { op: '<=' })], lorek: false, pts: P.map((p, i) => ({ x: p[0], y: p[1], t: `<tspan font-style="italic">${H[i]}</tspan>` })) }));
};
const ktSatu = (r, i) => { const j = i == null ? r.p([0, 0, 0, 1, 2]) : [0, 1, 0, 2, 0][i % 5], op = i == null ? r.p(KTOPS) : KTOPS[(i * 3 + 1) % 4]; return j === 1 ? ktXa(ktNz(r, -4, 4), op) : j === 2 ? ktYa(ktNz(r, -4, 4), op) : ktGarisY(r, op); };
KT.jenis = (r, i) => { const h = ktSatu(r, i); return ktQ(ktJ(`Rantau yang mewakili ketaksamaan ${ktT(h)} akan dilorek pada satah Cartes.`, `Nyatakan jenis garis bagi garis lurus ${ktE(h)}.`, 'Rantau yang manakah perlu dilorek?'), ktA(vcap(ktGaris(h.op)), vcap(ktRantau(h))), [`Tanda ${KTOP[h.op]}: titik pada garis lurus ${ktSempang(h.op) ? 'tidak termasuk' : 'termasuk'} dalam rantau, maka guna ${ktGaris(h.op)}.`, `${h.B ? KTY : KTX} ${ktBesar(h.op) ? 'lebih besar daripada' : 'kurang daripada'} nilai pada garis lurus, maka lorek rantau ${ktSisi(h)}.`], '', ktFig({ hs: [h] })); };
KT.baca = (r, i) => { const h = ktSatu(r, i); return ktQ('Tulis ketaksamaan linear yang mewakili rantau berlorek dalam gambar rajah.', ktT(h), [`Garis lurus ${ktE(h)} dilukis dengan ${ktGaris(h.op)}, maka tandanya ialah ${ktSempang(h.op) ? '&lt; atau &gt;' : '≤ atau ≥'}.`, `Rantau ${ktSisi(h)} garis lurus itu dilorek.`, `Maka, ${ktT(h)}.`], ktFig({ hs: [h] })); };
KT.lorek = (r, i) => { const h = ktSatu(r, i == null ? null : i + 2); return ktQ(`Lorek rantau yang mewakili ketaksamaan ${ktT(h)}.`, `${vcap(ktRantau(h))} dilorek.`, [`Tanda ${KTOP[h.op]}: garis lurus ${ktE(h)} ialah ${ktGaris(h.op)}.`, `Lorek rantau ${ktSisi(h)} garis lurus itu.`], ktFig({ hs: [h], lorek: false }), ktFig({ hs: [h] }), 'lukis'); };
KT.cek = r => {
  let h, x, y; do { h = r.f() < .6 ? ktS(r.i(1, 5), ktNz(r, -4, 4), r.i(-6, 12), r.p(KTOPS)) : ktGarisY(r); x = r.i(-4, 5); y = r.i(-5, 5); } while (!x || !y || (h.f === 'y' && x % h.B) || Math.abs(ktNilai(h, x, y) - h.C) > 9 || (h.f === 's' && ktGcd(ktGcd(h.A, h.B), h.C) > 1));
  const g = ktGanti(h, x, y), ok = ktHolds(h, x, y);
  return ktQ(`Tentukan sama ada titik ${ktPt(x, y)} memuaskan ketaksamaan ${ktT(h)} atau tidak. Tunjukkan pengiraan anda.`, ok ? 'Memuaskan' : 'Tidak memuaskan', [`Gantikan ${KTX} = ${ktNum(x)} dan ${KTY} = ${ktNum(y)}.`, `${g.t}`, `${ktNum(g.L)} ${KTOP[h.op]} ${ktNum(g.R)} adalah ${ok ? 'benar' : 'palsu'}.`, `Maka, titik ${ktPt(x, y)} ${ok ? '' : 'tidak '}memuaskan ${ktT(h)}.`]);
};

/* =================== 6.1 · sederhana =================== */
const KTS1 = [
  [`Kos membuat sebiji karipap ialah 40 sen dan kos membuat sebiji kuih lapis ialah 50 sen. Puan Letchumi memperuntukkan RM60 untuk membuat dua jenis kuih itu.`, [.4, .5, 60, '<='], 10, ['karipap', 'kuih lapis']],
  [`Harga sebotol air mineral ialah RM1.50 dan harga sekotak susu ialah RM2.50. Guru kelas ingin membeli dua jenis minuman itu dengan perbelanjaan tidak melebihi RM90.`, [1.5, 2.5, 90, '<='], 2, ['botol air mineral', 'kotak susu']],
  [`Harga sekeping poster kecil ialah RM8.50 dan harga sekeping poster besar ialah RM14.50. Peruntukan maksimum untuk membeli dua jenis poster itu ialah RM170.`, [8.5, 14.5, 170, '<='], 2, ['poster kecil', 'poster besar']],
  [`Sebuah gerai menjual cendol dengan harga RM3.50 semangkuk dan air tebu dengan harga RM2.00 segelas. Jumlah jualan harian perlu melebihi RM210 untuk mendapat keuntungan.`, [3.5, 2, 210, '>'], 2, ['mangkuk cendol', 'gelas air tebu']],
  [`Seekor kambing dewasa memerlukan 2.5 kg rumput sehari dan seekor anak kambing memerlukan 1 kg rumput sehari. Encik Yusof hanya dapat menyediakan 75 kg rumput sehari.`, [2.5, 1, 75, '<='], 2, ['kambing dewasa', 'anak kambing']],
  [`Sebuah kedai dobi mengenakan bayaran RM4.50 bagi sehelai baju kot dan RM1.50 bagi sehelai kemeja. Pemilik kedai itu ingin mengutip sekurang-kurangnya RM180 sehari.`, [4.5, 1.5, 180, '>='], 2, ['baju kot', 'kemeja']]
];
KT.situasi = (r, i) => { const [c, [p, q, n, op], k, [a, b]] = ktPilih(r, i, KTS1), h = ktS(p * k, q * k, n * k, op), g = ktRingkas(h) || h, d = v => (Number.isInteger(v) ? String(v) : v.toFixed(2)); return ktQ(`<span class="qj">${c}<br>Wakilkan situasi ini dalam bentuk ketaksamaan linear dengan menggunakan pemboleh ubah yang sesuai. Tulis jawapan tanpa nombor perpuluhan.</span>`, `Katakan ${KTX} = bilangan ${a} dan ${KTY} = bilangan ${b}.<br>${ktT(g)}`, [`${p === 1 ? '' : d(p)}${KTX} + ${q === 1 ? '' : d(q)}${KTY} ${KTOP[op]} ${n}`, `Darabkan kedua-dua belah dengan ${k}: ${ktT(h)}`].concat(g !== h ? [`Permudahkan: ${ktT(g)}`] : [])); };
KT.plot = (r, i) => {
  let h, P, t; do { const [n, d] = ktPilih(r, i, [[-1, 2], [2, 1], [1, 2], [-1, 1], [-2, 1], [1, 1]]); h = ktY(n, d, r.p([-2, -1, 1, 2]), '='); P = []; t = 0; while (P.length < 5 && t++ < 900) { const x = r.i(-4, 4), y = P.length < 1 ? (h.C - h.A * x) / h.B : r.i(-4, 4); if (Number.isInteger(y) && Math.abs(y) < 5 && !P.some(p => Math.hypot(p[0] - x, p[1] - y) < 2.1) && (P.length < 1 || !ktOn(h, x, y))) P.push([x, y]); } } while (P.length < 5 || [1, -1].some(s => P.filter(p => Math.sign(ktNilai(h, ...p) - h.C) === s).length < 2));
  P = ktShuf(r, P); const R = ktBel(h)[1], k = s => ktDan(P.filter(p => Math.sign(ktNilai(h, ...p) - h.C) === s).map(p => ktPt(...p))), x0 = -2, x1 = 2, d2 = ktGanti(h, x0, 0).R, d3 = ktGanti(h, x1, 0).R;
  return ktQ(ktJ('', `Lukis garis lurus ${ktE(h)} pada satah Cartes yang diberi.`, `Plot titik ${ktDan(P.map(p => ktPt(...p)))}.`, `Tentukan titik yang memuaskan ${KTY} = ${R}, ${KTY} &gt; ${R} dan ${KTY} &lt; ${R}.`), `(c) ${KTY} = ${R}: ${k(0)}<br>${KTY} &gt; ${R}: ${k(1)}<br>${KTY} &lt; ${R}: ${k(-1)}`, [`Apabila ${KTX} = ${ktNum(x0)}, ${KTY} = ${ktNum(d2)}. Apabila ${KTX} = ${x1}, ${KTY} = ${ktNum(d3)}.`, `Titik di rantau atas memuaskan ${KTY} &gt; ${R}.`, `Titik di rantau bawah memuaskan ${KTY} &lt; ${R}.`], ktGrid(KTB5), ktFig({ hs: [ktDgn(h, { op: '<=' })], lorek: false, pts: P.map(p => ({ x: p[0], y: p[1], t: ktPt(...p) })) }), 'lukis');
};
KT.lukis = (r, i) => { const h = ktGarisAm(r, i); return ktQ(`Lukis graf dan lorek rantau yang mewakili ketaksamaan ${ktT(h)}.`, `${vcap(ktRantau(h))} dilorek (${ktGaris(h.op)}).`, [ktLukisG(h), ...ktTukarY(h), `Lorek rantau ${ktSisi(h)} garis lurus itu.`], ktGrid(KTB5), ktFig({ hs: [h] }), 'lukis'); };
KT.tukar = r => {
  let A, B, c, op, h; do { B = r.p([-1, -2, -3, -4, 2, 3, -1, -2]); A = ktNz(r, -6, 6); c = ktNz(r, -5, 5); op = r.p(KTOPS); h = ktS(A, B, c * B, op); } while (A < 0 && B < 0 || Math.abs(A) === 1 && Math.abs(B) === 1 && r.f() < .7);
  const o = B < 0 ? KTFLIP[op] : op, y = `${KTY} ${KTOP[o]} ${ktTm(-A, B, 'x', 1)}${ktTb(c)}`;
  return ktQ(ktJ(`Diberi ketaksamaan ${ktT(h)}.`, `Ungkapkan ketaksamaan itu dengan ${KTY} sebagai perkara rumus.`, 'Tentukan sama ada rantau atas atau rantau bawah garis lurus yang mewakili ketaksamaan itu.'), ktA(y, `Rantau ${ktSisi(h)}`), [ktT(h), ...ktTukarY(h), `Tanda ${KTOP[o]}, maka rantau ${ktSisi(h)}.`]);
};
// lakaran rantau tanpa paksi
function ktLakar(m, op) { // m: 1 cerun positif, −1 cerun negatif, 0 mengufuk, 9 mencancang
  const W = 240, q = 56, at = op[0] === '>', ds = ktSempang(op) ? ' stroke-dasharray="10 7"' : ''; let L, P;
  if (m === 9) { L = [120, 30, 120, 210]; const e = at ? 185 : 55; P = [[120, 30], [120, 210], [e, 210], [e, 30]]; }
  else { const y1 = m === 0 ? 120 : m > 0 ? 180 : 60, y2 = 240 - y1; L = [40, y1, 200, y2]; const n = m === 0 ? [0, -1] : m > 0 ? [-.6, -.8] : [.6, -.8], s = at ? 1 : -1; P = [[40, y1], [200, y2], [200 + n[0] * q * s, y2 + n[1] * q * s], [40 + n[0] * q * s, y1 + n[1] * q * s]]; }
  return `<svg viewBox="0 0 ${W} 240" role="img" aria-label="Lakaran rantau" style="max-width:240px"><rect x="2" y="2" width="236" height="236" rx="6" style="fill:none;stroke:var(--mu)" stroke-width="1.5"/><polygon points="${P.map(p => p.map(v => +v.toFixed(1)).join(',')).join(' ')}" style="fill:var(--pk);fill-opacity:.34"/><line x1="${L[0]}" y1="${L[1]}" x2="${L[2]}" y2="${L[3]}" style="stroke:var(--am)" stroke-width="4"${ds}/></svg>`;
}
const ktCerun = h => (!h.B ? 9 : !h.A ? 0 : -h.A / h.B > 0 ? 1 : -1);
const KTLK = [[1, '>'], [1, '<'], [1, '>='], [1, '<='], [-1, '>'], [-1, '<'], [-1, '>='], [-1, '<='], [9, '>='], [9, '<'], [0, '>='], [0, '<']];
KT.padan = (r, i) => {
  const [m, op] = i == null ? r.p(KTLK) : KTLK[(i * 5 + 1) % 12], bina = (m, o) => { const c = ktNz(r, -6, 6); if (m === 9) return ktXa(c, o); if (m === 0) return ktYa(c, o); const k = r.p([[1, 1], [2, 1], [1, 2], [3, 1]]), t = r.i(0, 2); const n = m * k[0], d = k[1]; if (t === 0) return ktY(n, d, c, o); if (t === 1) return m > 0 ? ktS(n, -d, -c * d, KTFLIP[o]) : ktS(-n, d, c * d, o); return d > 1 ? ktS(-n, d, c * d, o, 'k') : m > 0 ? ktS(-n, d, c * d, o) : ktS(-n, d, c * d, o); };
  const sama = h => { const o = h.B < 0 ? KTFLIP[h.op] : h.op; return ktCerun(h) === m && o === op; };
  let S; do { const g = [bina(m, op), bina(m, op)], q = [[m === 9 ? 9 : m === 0 ? 0 : m, KTFLIP[op]], [m, KTSTRICT[op]], [m === 9 ? 0 : m === 0 ? 9 : -m, op], [m === 9 ? 1 : m === 0 ? -1 : -m, KTFLIP[op]]].map(([a, o]) => bina(a, o)); S = ktShuf(r, g.concat(q)); } while (new Set(S.map(ktT)).size < 6 || S.filter(sama).length !== 2);
  const J = S.filter(sama);
  return ktQ(`Gambar rajah menunjukkan lakaran satu rantau. Pilih dua ketaksamaan linear yang sepadan dengan lakaran itu.<br>${S.map(h => `<span style="white-space:nowrap">${ktT(h)}</span>`).join(' &emsp; ')}`, J.map(ktT).join(' dan '), [`Garis ${ktSempang(op) ? 'sempang' : 'padu'}: tanda ${ktSempang(op) ? '&lt; atau &gt;' : '≤ atau ≥'}.`, m === 9 ? 'Garis mencancang: ketaksamaan dalam bentuk <i>x</i> sahaja.' : m === 0 ? 'Garis mengufuk: ketaksamaan dalam bentuk <i>y</i> sahaja.' : `Kecerunan garis itu ${m > 0 ? 'positif' : 'negatif'}.`, `Rantau ${ktSisi(J[0])} garis itu dilorek.`].concat(J.filter(h => h.f !== 'y' && h.A && h.B && (h.B !== 1 || h.f === 's')).map(h => [ktT(h)].concat(ktTukarY(h)).join(' → '))), ktLakar(m, op));
};
KT.silap = (r, i) => {
  const N = r.p(KTNAMA), j = i == null ? r.i(0, 3) : i % 4;
  if (j === 0) { const a = r.i(1, 4), c = r.p([2, 3, 4, 5]), B = r.p([-1, -2]), op = r.p(KTOPS), h = ktS(a * -B, B, c * -B, op); return ktQ(`${N} menukar ketaksamaan ${ktT(h)} kepada ${KTY} ${KTOP[op]} ${ktTm(a, 1, 'x', 1)} − ${c}.<br>Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, `Tidak betul. Tanda ketaksamaan mesti berubah apabila kedua-dua belah ${B === -1 ? 'didarab' : 'dibahagi'} dengan nombor negatif.<br>${KTY} ${KTOP[KTFLIP[op]]} ${ktTm(a, 1, 'x', 1)} − ${c}`, [ktT(h), ...ktTukarY(h)]); }
  if (j === 1) { const h = ktGarisY(r), s = ktDgn(h, { op: KTSTRICT[h.op] }); return ktQ(`${N} melorek rantau bagi ketaksamaan ${ktT(h)} seperti dalam gambar rajah.<br>Kenal pasti kesilapan ${N} dan nyatakan pembetulannya.`, `Jenis garis tidak betul. Garis lurus ${ktE(h)} mesti dilukis dengan ${ktGaris(h.op)}.`, [`Tanda ${KTOP[h.op]}: titik pada garis lurus ${ktSempang(h.op) ? 'tidak termasuk' : 'termasuk'} dalam rantau.`, `Rantau ${ktSisi(h)} yang dilorek adalah betul.`], ktFig({ hs: [s] }), ktFig({ hs: [h] })); }
  if (j === 2) { const h = ktS(...r.p([[1, -1, 2], [2, -1, 2], [1, -2, 4], [1, -1, -3], [3, -2, 6]]), r.p(KTOPS)), s = ktDgn(h, { op: KTFLIP[h.op] }); return ktQ(`${N} melorek rantau bagi ketaksamaan ${ktT(h)} seperti dalam gambar rajah.<br>Kenal pasti kesilapan ${N} dan nyatakan pembetulannya.`, `Rantau yang dilorek tidak betul. ${vcap(ktRantau(h))} mesti dilorek.`, [ktT(h), ...ktTukarY(h), `Maka, lorek rantau ${ktSisi(h)}.`], ktFig({ hs: [s] }), ktFig({ hs: [h] })); }
  let h, x; do { h = ktGarisY(r, r.p(['<', '>'])); x = r.p([-2, 2, 4]); } while (x % h.B || Math.abs(ktGanti(h, x, 0).R) > 8); const y = ktGanti(h, x, 0).R;
  return ktQ(`${N} menyatakan bahawa titik ${ktPt(x, y)} memuaskan ketaksamaan ${ktT(h)} kerana titik itu terletak pada garis lurus ${ktE(h)}.<br>Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, `Tidak betul. Tanda ${KTOP[h.op]} tidak termasuk titik pada garis lurus.`, [ktGanti(h, x, y).t, `${ktNum(y)} ${KTOP[h.op]} ${ktNum(y)} adalah palsu.`]);
};
// garis tanpa persamaan: dua titik bertanda
KT.bacaTitik = r => {
  let h, p; do { const [n, d] = r.p([[1, 1], [-1, 1], [2, 1], [-2, 1], [1, 2], [-1, 2], [3, 2], [-3, 2], [2, 3], [-2, 3]]); h = ktY(n, d, ktNz(r, -4, 4), r.p(KTOPS)); p = ktDua(h); } while (p.length < 2 || p.some(q => Math.abs(q[0]) > 4 || Math.abs(q[1]) > 4) || !p.some(q => q[0] === 0));
  const [a, b] = p, n = b[1] - a[1], d = b[0] - a[0];
  return ktQ('Gambar rajah menunjukkan satu rantau berlorek. Tulis ketaksamaan linear yang mewakili rantau itu.', ktT(h), [`Kecerunan = ${fr(`${ktNum(b[1])} − ${a[1] < 0 ? ktKur(a[1]) : a[1]}`, `${ktNum(b[0])} − ${a[0] < 0 ? ktKur(a[0]) : a[0]}`)} = ${n / d < 0 ? '−' : ''}${ktFr(Math.abs(n), Math.abs(d))}`, `Pintasan-${KTY} = ${ktNum(h.C / h.B)}`, `Persamaan garis lurus ialah ${ktE(h)}.`, `${vcap(ktGaris(h.op))} dan rantau ${ktSisi(h)}, maka ${ktT(h)}.`], ktFig({ hs: [h], lab: false, pts: p.map(q => ({ x: q[0], y: q[1], t: ktPt(...q) })) }));
};
KT.cariK = r => {
  let h, x; do { h = ktY(ktNz(r, -4, 4), 1, r.i(-6, 6), r.p(KTOPS)); x = ktNz(r, -4, 5); } while (Math.abs(h.A) === 1 && r.f() < .7); const v = ktGanti(h, x, 0).R, b = ktBesar(h.op), k = ktSempang(h.op) ? (b ? v + 1 : v - 1) : v;
  return ktQ(`Titik (${ktNum(x)}, <i>k</i>) memuaskan ketaksamaan ${ktT(h)}, dengan keadaan <i>k</i> ialah integer.<br>Cari nilai <i>k</i> yang ${b ? 'terkecil' : 'terbesar'}.`, `<i>k</i> = ${ktNum(k)}`, [`Gantikan ${KTX} = ${ktNum(x)} dan ${KTY} = <i>k</i>.`, `<i>k</i> ${KTOP[h.op]} ${ktGanti(h, x, 0).t.split(' = ')[0]}`, `<i>k</i> ${KTOP[h.op]} ${ktNum(v)}`, `Maka, nilai <i>k</i> yang ${b ? 'terkecil' : 'terbesar'} ialah ${ktNum(k)}.`]);
};

/* =================== 6.1 · sukar =================== */
const ktBahagi = (a, b) => (a % b ? `${ktNum(Math.round(a / b * 100) / 100)}${a * 100 % b ? '…' : ''}` : ktNum(a / b));
const KTK1 = [
  r => { const [p, q, n, x] = r.p([[6, 4, 100, 9], [8, 3, 120, 10], [7, 5, 150, 12], [9, 4, 130, 7]]), h = ktS(p, q, n, '<='), s = n - p * x, y = Math.floor(s / q), a = Math.floor(n / p) - 2, b = Math.floor((n - p * a) / q) + 2; return { q: ktJ(`${r.p(['Puan Salina', 'Encik Gopal', 'Puan Chua'])} menyediakan hadiah untuk Hari Sukan. Harga sebuah botol air ialah RM${p} dan harga sehelai tuala kecil ialah RM${q}. Dia membeli ${KTX} buah botol air dan ${KTY} helai tuala kecil dengan perbelanjaan tidak melebihi RM${n}.`, 'Tulis satu ketaksamaan linear yang mewakili situasi ini.', `Jika ${x} buah botol air dibeli, berapakah bilangan maksimum tuala kecil yang boleh dibeli?`, `Adakah wang itu mencukupi untuk membeli ${a} buah botol air dan ${b} helai tuala kecil? Berikan sebab untuk jawapan anda.`), ans: ktA(ktT(h), `${y} helai`, `Tidak, kerana jumlah harganya ialah ${ktRM(p * a + q * b)}.`), work: [ktT(h), `${p}(${x}) + ${q}${KTY} ≤ ${n}`, `${q}${KTY} ≤ ${s}`, `${KTY} ≤ ${ktBahagi(s, q)}, maka bilangan maksimum ialah ${y}.`, `${p}(${a}) + ${q}(${b}) = ${p * a + q * b}; ${p * a + q * b} &gt; ${n}`] }; },
  r => { const [p, q, n, x, t] = r.p([[3, 2, 80, 14, 60], [4, 1, 75, 12, 40], [5, 2, 100, 11, 60], [3, 1, 60, 13, 40]]), h = ktS(p, q, n, '>='), s = n - p * x, y = Math.ceil(s / q); return { q: ktJ(`Dalam satu pertandingan kuiz, ${p} markah diberi bagi setiap soalan aras tinggi dan ${q} markah diberi bagi setiap soalan aras rendah yang dijawab dengan betul. Pasukan Bestari menjawab ${KTX} soalan aras tinggi dan ${KTY} soalan aras rendah dengan betul. Pasukan itu memerlukan sekurang-kurangnya ${n} markah untuk mara ke peringkat akhir.`, 'Tulis satu ketaksamaan linear yang mewakili situasi ini.', `Pasukan itu menjawab ${x} soalan aras tinggi dengan betul. Cari bilangan minimum soalan aras rendah yang mesti dijawab dengan betul.`), ans: ktA(ktT(h), `${y} soalan`), work: [ktT(h), `${p}(${x}) + ${ktTm(q, 1, 'y', 1)} ≥ ${n}`, `${ktTm(q, 1, 'y', 1)} ≥ ${s}`, q > 1 ? `${KTY} ≥ ${ktBahagi(s, q)}, maka bilangan minimum ialah ${y}.` : `Maka, bilangan minimum ialah ${y}.`] }; },
  r => { const [a, b, n] = r.p([[12, 8, 48], [10, 15, 60], [6, 9, 36], [20, 12, 120]]), p = n / a, q = n / b, m = Math.max(a, b), g = m > 12 ? 2 : 1, h = ktS(p, q, n, '<='); return { q: ktJ(`Gambar rajah menunjukkan rantau berlorek yang mewakili pembelian ${KTX} buah buku nota dan ${KTY} batang pen dengan perbelanjaan tidak melebihi RM${n}.`, 'Cari harga sebuah buku nota dan harga sebatang pen.', 'Seterusnya, tulis ketaksamaan linear yang mewakili pembelian itu.'), ans: ktA(`Buku nota: ${ktRM(p)}, pen: ${ktRM(q)}`, ktT(h)), work: [`Jika hanya buku nota dibeli, bilangan maksimum ialah ${a} buah.`, `Harga sebuah buku nota = RM${n} ÷ ${a} = RM${p}`, `Jika hanya pen dibeli, bilangan maksimum ialah ${b} batang.`, `Harga sebatang pen = RM${n} ÷ ${b} = RM${q}`, ktT(h)], fig: ktFig({ b: ktKotak(0, m + 2 * g, 0, m + 2 * g, g, 2 * g), hs: [h, KTX0('>='), KTY0('>=')], lab: false, pts: [{ x: a, y: 0 }, { x: 0, y: b }] }) }; },
  r => { const [p, q, n] = r.p([[2, 3, 12], [3, 2, 12], [2, 5, 16], [3, 4, 18], [2, 1, 8]]), h = ktS(p, q, n, '<'), P = []; for (let x = 1; x < n; x++) for (let y = 1; y < n; y++) if (ktHolds(h, x, y)) P.push([x, y]); return { q: ktJ(`Diberi ketaksamaan ${ktT(h)}, dengan keadaan ${KTX} dan ${KTY} ialah integer positif.<br>Senaraikan semua titik (${KTX}, ${KTY}) yang memuaskan ketaksamaan itu.`), ans: P.map(p => ktPt(...p)).join(', '), work: [...new Set(P.map(p => p[0]))].map(x => { const s = n - p * x; return `${KTX} = ${x}: ${ktTm(q, 1, 'y', 1)} &lt; ${s}, maka ${KTY} = ${P.filter(p => p[0] === x).map(p => p[1]).join(', ')}`; }).concat([`Apabila ${KTX} = ${Math.max(...P.map(p => p[0])) + 1}, tiada integer positif ${KTY} yang memuaskan ketaksamaan itu.`]) }; },
  r => { const [a, b, x, y] = r.p([[4, 6, 1, 4], [6, 3, 2, 1], [3, 6, 2, 3], [5, 5, 3, 1], [4, 8, 3, 1]]), g = ktGcd(a, b), h = ktS(b / g, a / g, a * b / g, '<'), ok = ktHolds(h, x, y); return { q: ktJ(`Garis lurus <i>L</i> melalui titik (${a}, 0) dan (0, ${b}). Rantau <i>R</i> terletak di sebelah garis lurus <i>L</i> yang mengandungi asalan. Titik pada garis lurus <i>L</i> tidak termasuk dalam rantau <i>R</i>.`, 'Tulis ketaksamaan linear yang mewakili rantau <i>R</i>.', `Adakah titik ${ktPt(x, y)} terletak dalam rantau <i>R</i>? Tunjukkan pengiraan anda.`), ans: ktA(`${ktT(h)} atau ${ktT(ktY(-b / g, a / g, b, '<'))}`, ok ? 'Ya' : 'Tidak'), work: [`Kecerunan = −${ktFr(b, a)}, pintasan-${KTY} = ${b}`, `Persamaan <i>L</i>: ${ktE(ktY(-b / g, a / g, b, '<'))}, iaitu ${ktE(h)}`, `Titik (0, 0) di rantau bawah dan titik pada garis tidak termasuk, maka tandanya &lt;.`, ktUji(h, x, y)], figAns: ktFig({ b: ktKotak(-1, 9, -1, 9), hs: [h], pts: [{ x, y, t: ktPt(x, y) }] }) }; },
  r => { const [p, q, n, x, y] = r.p([[3, 5, 60, 5, 6], [2, 7, 70, 7, 6], [4, 6, 90, 6, 8], [5, 8, 120, 8, 7]]), h = ktS(p, q, n, '<='); return { q: ktJ(`Diberi ketaksamaan linear ${ktT(h)}.`, 'Tulis satu situasi harian yang boleh diwakili oleh ketaksamaan itu.', `Nyatakan satu pasangan nilai ${KTX} dan ${KTY} yang sesuai dengan situasi anda.`), ans: `Contoh jawapan:<br>${ktA(`Harga sebiji donat ialah RM${p} dan harga sebiji kek cawan ialah RM${q}. Sofia membeli ${KTX} biji donat dan ${KTY} biji kek cawan dengan wang selebih-lebihnya RM${n}.`, `${KTX} = ${x} dan ${KTY} = ${y}`)}`, work: [`Tanda ≤ bermaksud jumlahnya tidak melebihi ${n}.`, `${KTX} dan ${KTY} mewakili bilangan, maka nilainya ialah nombor bulat bukan negatif.`, ktUji(h, x, y)] }; },
  r => { const [p, q, w, m, x] = r.p([[60, 25, 70, 700, 6], [65, 30, 75, 800, 5], [70, 20, 80, 750, 7]]), h = ktS(p, q, m - w, '<='), y = Math.floor((m - w - p * x) / q); return { q: ktJ(`Sebuah lif barang boleh membawa muatan selebih-lebihnya ${m} kg. Seorang pekerja yang berjisim ${w} kg menaiki lif itu bersama ${KTX} buah kotak besar dan ${KTY} buah kotak kecil. Jisim sebuah kotak besar ialah ${p} kg dan jisim sebuah kotak kecil ialah ${q} kg.`, `Tulis satu ketaksamaan linear dalam ${KTX} dan ${KTY} yang mewakili situasi ini.`, `Jika pekerja itu membawa ${x} buah kotak besar, berapakah bilangan maksimum kotak kecil yang boleh dibawa bersama?`), ans: ktA(ktAtau(h), `${y} buah`), work: [`${p}${KTX} + ${q}${KTY} + ${w} ≤ ${m}`, ktT(h), `${p}(${x}) + ${q}${KTY} ≤ ${m - w}`, `${q}${KTY} ≤ ${m - w - p * x}`, `${KTY} ≤ ${ktBahagi(m - w - p * x, q)}, maka bilangan maksimum ialah ${y}.`] }; }
];
const ktKes = (A, r, i) => { const o = ktPilih(r, i, A)(r); return ktQ(o.q, o.ans, o.work, o.fig, o.figAns, o.kind); };
KT.k61 = (r, i) => ktKes(KTK1, r, i);
KT.k61a = r => ktKes(KTK1.slice(0, 3), r); KT.k61b = r => ktKes(KTK1.slice(3, 5), r); KT.k61c = r => ktKes(KTK1.slice(5), r);

/* =================== 6.2 · sistem rawak =================== */
// bentuk paparan yang lebih pelbagai: x + y = 4, 2y = x + 2
const ktHias = (r, h) => { if (h.f !== 'y' || !h.A || r.f() < .45) return h; return h.A > 0 ? ktDgn(h, { f: 's' }) : h.B > 1 ? ktDgn(h, { f: 'k' }) : h; };
const ktTepi = (h, P) => { const q = P.filter(p => ktOn(h, ...p)); let m = 0; q.forEach(a => q.forEach(b => { m = Math.max(m, Math.hypot(a[0] - b[0], a[1] - b[1])); })); return m; };
function ktSys(r, n, o) {
  o = o || {}; const b = o.b || KTB5;
  for (let t = 0; t < 6000; t++) {
    const hs = [ktGarisY(r)], paksi = n > 2 && !o.tp && r.f() < .55;
    while (hs.length < n) {
      const k = r.f(), op = r.p(KTOPS); let h;
      if (paksi && hs.length === n - 1) h = r.f() < .5 ? KTX0(r.p(['>=', '<='])) : KTY0(r.p(['>=', '<=']));
      else h = k < .5 ? ktGarisY(r) : k < .75 ? ktXa(ktNz(r, -4, 4), op) : ktYa(ktNz(r, -4, 4), op);
      hs.push(h);
    }
    if (hs.some((h, i) => hs.some((g, j) => j > i && h.A * g.B === h.B * g.A))) continue;
    const P = ktPoli(hs, b), L = P.length > 2 ? ktLuas(P) : 0; if (L < (o.min || 4) || L > (o.maks || (n > 2 ? 28 : 60))) continue;
    if (hs.some(h => ktTepi(h, P) < (n > 2 ? 1.8 : 3) || (!h.ax && (() => { const g = ktSeg(h, b); return Math.hypot(g[0][0] - g[1][0], g[0][1] - g[1][1]) < 5; })()))) continue;
    if (n > 2 && !o.buka && P.some(p => p[0] <= b.x0 + .01 || p[0] >= b.x1 - .01 || p[1] <= b.y0 + .01 || p[1] >= b.y1 - .01)) continue;
    // semua titik persilangan jelas (tidak terlalu rapat)
    if (P.some((p, i) => P.some((q, j) => j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.2))) continue;
    if (hs.some(h => !h.ax && h.A && h.B && ktDua(h, b).length < 2)) continue;
    return hs.map(h => ktHias(r, h));
  }
  return [ktY(1, 1, 2, '<='), ktXa(3, '<'), KTY0('>=')].slice(0, n);
}
const ktSen = hs => ktDan(hs.map(ktT));
const ktHuraiG = h => `${vcap(ktNamaG(h))}${h.ax ? '' : ` (${ktGaris(h.op)})`}: ${h.ax && !h.B ? `rantau ${ktSisi(h)} paksi-${KTY}` : 'rantau ' + ktSisi(h)}, maka ${ktT(h)}.`;
const KTBIL = ['', 'satu', 'dua', 'tiga', 'empat', 'lima'];

/* =================== 6.2 · mudah =================== */
const ktFrasa = (r, j) => { const k = r.p([2, 3, 4]), n = r.p([10, 15, 20, 30, 50]), K = { 2: 'dua', 3: 'tiga', 4: 'empat' }[k]; return [
  [`${KTY} lebih besar daripada ${KTX}`, ktY(1, 1, 0, '>')], [`${KTY} kurang daripada ${KTX}`, ktY(1, 1, 0, '<')], [`${KTY} tidak kurang daripada ${KTX}`, ktY(1, 1, 0, '>=')], [`${KTY} tidak lebih daripada ${KTX}`, ktY(1, 1, 0, '<=')],
  [`${KTY} sekurang-kurangnya ${K} kali ${KTX}`, ktY(k, 1, 0, '>=')], [`${KTY} selebih-lebihnya ${K} kali ${KTX}`, ktY(k, 1, 0, '<=')], [`Nilai maksimum ${KTY} ialah ${n}`, ktYa(n, '<=')], [`Nilai minimum ${KTX} ialah ${n}`, ktXa(n, '>=')],
  [`Hasil tambah ${KTX} dan ${KTY} lebih besar daripada ${n}`, ktS(1, 1, n, '>')], [`Hasil tambah ${KTX} dan ${KTY} tidak melebihi ${n}`, ktS(1, 1, n, '<=')], [`${KTY} melebihi ${KTX} sekurang-kurangnya ${n}`, ktS(-1, 1, n, '>=')], [`${KTX} melebihi ${KTY} selebih-lebihnya ${n}`, ktS(1, -1, n, '<=')], [`Beza ${KTY} dan ${KTX} kurang daripada ${n}`, ktS(-1, 1, n, '<')]
][j]; };
const ktXd = h => ktDgn(h, { xd: 1 });   // x ditulis dahulu: x ≥ 2y
const ktTF = h => (h.xd ? ktRapat(`${KTX} ${KTOP[KTFLIP[h.op]]} ${ktTm(h.B, 1, 'y', 1)}`) : h.A === -1 && h.B === 1 && h.f === 's' ? ktRapat(`${KTY} − ${KTX} ${KTOP[h.op]} ${ktNum(h.C)}`) : ktT(h));
KT.frasa = r => { const S = ktShuf(r, [[0, 1, 2, 3], [4, 5], [6, 7], [8, 9], [10, 11, 12]]).slice(0, 3).map(g => ktFrasa(r, r.p(g))); return ktQ(ktJ('Tulis ketaksamaan linear yang mewakili setiap pernyataan yang berikut.', ...S.map(s => s[0] + '.')), ktA(...S.map(s => ktTF(s[1]))), S.map(([t, h]) => { const m = t.match(/tidak kurang|sekurang-kurangnya|minimum|tidak lebih |tidak melebihi|selebih-lebihnya|maksimum|lebih besar|kurang daripada/)[0].trim(); return `"${m}" diwakili oleh tanda ${KTOP[h.op]}: ${ktTF(h)}`; })); };
// situasi dengan beberapa syarat: r => [cerita, [syarat, h] …]
const ktSy = (n, h, x) => [n, h, x];
const KTB2 = [
  r => { const [n, m] = r.p([[60, 15], [45, 12], [80, 20]]); return [`Persatuan Sejarah mengadakan lawatan ke Melaka. Seramai ${KTX} orang murid Tingkatan 4 dan ${KTY} orang murid Tingkatan 5 akan menyertai lawatan itu.`, [`Jumlah peserta selebih-lebihnya ${n} orang.`, ktS(1, 1, n, '<=')], [`Bilangan murid Tingkatan 4 tidak kurang daripada bilangan murid Tingkatan 5.`, ktXd(ktY(1, 1, 0, '<='))], [`Sekurang-kurangnya ${m} orang murid Tingkatan 5 menyertai lawatan itu.`, ktYa(m, '>=')]]; },
  r => { const [a, b, n, w] = r.p([[15, 25, 40, 800], [18, 30, 50, 1200], [20, 35, 60, 1500]]); return [`Encik Chong membeli ${KTX} helai baju-T dan ${KTY} helai seluar sukan untuk dijual di kedainya. Harga sehelai baju-T ialah RM${a} dan harga sehelai seluar sukan ialah RM${b}.`, [`Jumlah pakaian yang dibeli tidak melebihi ${n} helai.`, ktS(1, 1, n, '<=')], ['Bilangan baju-T sekurang-kurangnya dua kali bilangan seluar sukan.', ktXd(ktY(1, 2, 0, '<='))], [`Jumlah harga tidak melebihi ${ktRM(w)}.`, ktS(a, b, w, '<=')]]; },
  r => { const [n, k, K, m] = r.p([[300, 3, 'tiga', 50], [400, 4, 'empat', 60], [240, 2, 'dua', 40]]); return [`Sebuah kilang menghasilkan ${KTX} biji bola sepak dan ${KTY} biji bola tampar dalam seminggu.`, [`Pengeluaran maksimum bola ialah ${n} biji.`, ktS(1, 1, n, '<=')], [`Bilangan bola sepak selebih-lebihnya ${K} kali bilangan bola tampar.`, ktXd(ktY(1, k, 0, '>='))], [`Pengeluaran minimum bola tampar ialah ${m} biji.`, ktYa(m, '>=')]]; },
  r => { const [n, m] = r.p([[200, 80], [150, 60], [320, 120]]); return [`Pak Samad menanam ${KTX} batang pokok tembikai dan ${KTY} batang pokok jagung di kebunnya.`, [`Jumlah pokok yang ditanam tidak melebihi ${n} batang.`, ktS(1, 1, n, '<=')], ['Bilangan pokok jagung sekurang-kurangnya tiga kali bilangan pokok tembikai.', ktY(3, 1, 0, '>=')], [`Bilangan minimum pokok jagung ialah ${m} batang.`, ktYa(m, '>=')]]; },
  r => { const [p, a, b, v] = r.p([[240, 40, 12, 10], [360, 40, 15, 12], [300, 44, 14, 10]]); return [`Seramai ${p} orang peserta kem akan dibawa menaiki ${KTX} buah bas dan ${KTY} buah van. Sebuah bas boleh membawa ${a} orang dan sebuah van boleh membawa ${b} orang.`, ['Semua peserta mesti mendapat tempat duduk.', ktS(a, b, p, '>=')], [`Bilangan van yang ada ialah ${v} buah sahaja.`, ktYa(v, '<=')], ['Bilangan van tidak kurang daripada bilangan bas.', ktY(1, 1, 0, '>=')]]; },
  r => { const [a, b, j, m] = r.p([[2, 3, 48, 6], [1, 3, 45, 5], [2, 5, 60, 4]]); return [`Seorang tukang kayu membuat ${KTX} buah kerusi dan ${KTY} buah meja. Dia mengambil masa ${a} jam untuk membuat sebuah kerusi dan ${b} jam untuk membuat sebuah meja.`, [`Jumlah masa yang digunakan tidak melebihi ${j} jam.`, ktS(a, b, j, '<=')], ['Bilangan kerusi sekurang-kurangnya empat kali bilangan meja.', ktXd(ktY(1, 4, 0, '<='))], [`Bilangan kerusi melebihi bilangan meja sekurang-kurangnya ${m} buah.`, ktS(1, -1, m, '>=')]]; },
  r => { const [n, d, k] = r.p([[90, 20, 'dua'], [120, 30, 'tiga'], [70, 15, 'dua']]); return [`Puan Meena mengisi balang kuih raya dengan ${KTX} biji tart nanas dan ${KTY} biji biskut coklat.`, [`Jumlah kuih mesti kurang daripada ${n} biji.`, ktS(1, 1, n, '<')], [`Bilangan tart nanas melebihi ${d} biji.`, ktXa(d, '>')], [`Bilangan biskut coklat selebih-lebihnya ${k} kali bilangan tart nanas.`, ktY(k === 'dua' ? 2 : 3, 1, 0, '<=')]]; },
  r => { const [a, b, w, n] = r.p([[5, 8, 640, 100], [6, 10, 900, 120], [4, 7, 420, 80]]); return [`Sebuah dewan menjual ${KTX} keping tiket kanak-kanak dan ${KTY} keping tiket dewasa untuk satu persembahan boneka. Harga sekeping tiket kanak-kanak ialah RM${a} dan harga sekeping tiket dewasa ialah RM${b}.`, [`Dewan itu mempunyai ${n} buah tempat duduk sahaja.`, ktS(1, 1, n, '<=')], [`Jumlah jualan tiket mesti melebihi ${ktRM(w)}.`, ktS(a, b, w, '>')], ['Bilangan penonton dewasa tidak melebihi separuh daripada bilangan penonton kanak-kanak.', ktY(1, 2, 0, '<=')]]; }
];
KT.syarat = (r, i) => { const [c, ...S] = ktPilih(r, i, KTB2)(r); return ktQ(ktJ(c + ' Syarat-syaratnya adalah seperti yang berikut.', ...S.map(s => s[0])) + `<span class="qj"><br>Selain ${KTNEG0}, tulis semua ketaksamaan linear yang memenuhi syarat itu.</span>`, ktA(...S.map(s => ktAtau2(s[1]))), S.map((s, j) => `(${'abc'[j]}) ${ktHurai(s[0])} ${ktTF(s[1])}`)); };
const ktAtau2 = h => { const g = ktRingkas(h); return ktTF(h) + (g ? ` atau ${ktT(g)}` : ''); };
const ktHurai = t => { const m = t.match(/sekurang-kurangnya|selebih-lebihnya|tidak melebihi|tidak kurang daripada|minimum|maksimum|kurang daripada|melebihi|sahaja|mendapat tempat duduk/i); return { 'sahaja': '"sahaja" bermaksud tidak melebihi:', 'mendapat tempat duduk': 'Jumlah tempat duduk mesti mencukupi:' }[m[0].toLowerCase()] || `"${m[0].toLowerCase()}":`; };
// rantau berhuruf: bahagikan satah kepada semua gabungan tanda
function ktSel(hs, b) { const o = []; for (let m = 0; m < 1 << hs.length; m++) { const g = hs.map((h, i) => (m >> i & 1 ? ktDgn(h, { op: KTFLIP[h.op] }) : h)), P = ktPoli(g, b); if (P.length > 2 && ktLuas(P) > .3) { let a = 0, cx = 0, cy = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length], k = p[0] * q[1] - q[0] * p[1]; a += k; cx += (p[0] + q[0]) * k; cy += (p[1] + q[1]) * k; }); o.push({ m, hs: g, L: ktLuas(P), x: cx / (3 * a), y: cy / (3 * a), P }); } } return o; }
function ktHurufS(r, n) {
  for (let t = 0; t < 4000; t++) {
    const hs = [ktGarisY(r)]; while (hs.length < n) { const k = r.f(), op = r.p(KTOPS); hs.push(k < .55 ? ktGarisY(r) : k < .75 ? ktXa(ktNz(r, -3, 3), op) : ktYa(ktNz(r, -3, 3), op)); }
    if (hs.some((h, i) => hs.some((g, j) => j > i && h.A * g.B === h.B * g.A))) continue;
    const S = ktSel(hs, KTB5); if (S.length !== (n === 2 ? 4 : 7) || S.some(s => s.L < (n === 2 ? 9 : 4.5))) continue;
    // huruf mesti berada dalam rantau, jauh daripada garis
    if (S.some(s => s.hs.some(h => Math.abs(ktNilai(h, s.x, s.y) - h.C) / Math.hypot(h.A, h.B) < .55))) continue;
    S.forEach(s => { let m = -1; for (let x = -4.5; x <= 4.5; x += .25) for (let y = -4.5; y <= 4.5; y += .25) { if (!s.hs.every(h => ktHolds(h, x, y))) continue; const d = Math.min(1.1, .9 * Math.abs(x), .9 * Math.abs(y), ...s.hs.map(h => Math.abs(ktNilai(h, x, y) - h.C) / Math.hypot(h.A, h.B))) - .02 * Math.hypot(x - s.x, y - s.y); if (d > m) { m = d; s.px = x; s.py = y; } } s.x = s.px; s.y = s.py; });
    S.sort((p, q) => q.y - p.y || p.x - q.x); S.forEach((s, i) => { s.t = 'ABCDEFG'[i]; }); return { hs: hs.map(h => ktHias(r, h)), S };
  }
}
const ktSelT = (s, hs) => s.hs.map((h, i) => ktDgn(h, { f: hs[i].f }));
function ktTitikDalam(hs) { const o = []; for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) { const d = Math.min(...hs.map(h => (ktHolds(h, x, y) ? 1 : -1) * Math.abs(ktNilai(h, x, y) - h.C) / Math.hypot(h.A, h.B))); o.push([d, x, y]); } o.sort((p, q) => q[0] - p[0]); return o[0].slice(1); }
KT.huruf2 = r => {
  const { hs, S } = ktHurufS(r, 2), T = ktShuf(r, S).slice(0, 2).map(s => ({ t: s.t, hs: ktSelT(s, hs) }));
  return ktQ(ktJ('Berdasarkan gambar rajah, tentukan rantau yang memuaskan sistem ketaksamaan yang berikut.', ...T.map(t => `${ktSen(t.hs)}`)), ktA(...T.map(t => `Rantau <i>${t.t}</i>`)), T.map(t => { const p = ktTitikDalam(t.hs); return `Rantau <i>${t.t}</i>, titik ${ktPt(...p)}: ${t.hs.map(h => ktUji(h, ...p)).join(' dan ')}`; }), ktFig({ hs: hs.map(h => ktDgn(h, { op: '<=' })), lorek: false, huruf: S }));
};
KT.jadualT = r => {
  let hs, P; do { hs = ktSys(r, 2); P = []; let t = 0; while (P.length < 4 && t++ < 800) { const p = [r.i(-4, 4), r.i(-4, 4)], k = hs.map(h => ktHolds(h, ...p)).join(); if (P.some(q => q.k === k) || hs.some(h => h.B > 1 && h.f === 'y' && p[0] % h.B)) continue; P.push({ p, k }); } } while (P.length < 4);
  P = ktShuf(r, P).slice(0, 3); if (!P.some(q => q.k === 'true,true')) P[r.i(0, 2)] = (() => { let p; do p = [r.i(-4, 4), r.i(-4, 4)]; while (!hs.every(h => ktHolds(h, ...p)) || hs.some(h => h.B > 1 && h.f === 'y' && p[0] % h.B)); return { p, k: 'true,true' }; })();
  const J = P.filter(q => q.k === 'true,true'), B = v => (v ? 'Benar' : 'Palsu');
  return ktQ('Lengkapkan jadual dengan "Benar" atau "Palsu". Seterusnya, nyatakan titik yang memuaskan kedua-dua ketaksamaan linear itu.', `${P.map(q => `${ktPt(...q.p)}: ${hs.map(h => B(ktHolds(h, ...q.p))).join(', ')}`).join('<br>')}<br>Titik ${ktPt(...J[0].p)} memuaskan kedua-dua ketaksamaan.`, P.map(q => `${ktPt(...q.p)}: ${hs.map(h => ktUji(h, ...q.p)).join(' dan ')}`), ktTbl(['Titik', ...hs.map(ktT)], P.map(q => [ktPt(...q.p), '', ''])));
};
KT.titikS = r => {
  let hs, x, y, t = 0; const mahu = r.f() < .5; do { if (t++ % 60 === 0) hs = ktSys(r, 3); x = r.i(-4, 4); y = r.i(-4, 4); } while (hs.every(h => ktHolds(h, x, y)) !== mahu || (!mahu && hs.filter(h => ktHolds(h, x, y)).length < 1) || hs.some(h => h.B > 1 && h.f === 'y' && x % h.B));
  const G = hs.filter(h => !ktHolds(h, x, y));
  return ktQ(`Tentukan sama ada titik ${ktPt(x, y)} memuaskan sistem ketaksamaan linear ${ktSen(hs)} atau tidak. Berikan sebab untuk jawapan anda.`, mahu ? 'Ya. Titik itu memuaskan ketiga-tiga ketaksamaan.' : `Tidak. Titik itu tidak memuaskan ${ktSen(G)}.`, hs.map(h => ktUji(h, x, y)));
};
KT.lorek2 = r => { const hs = ktSys(r, 2); return ktQ(`Lorek rantau yang memuaskan sistem ketaksamaan linear ${ktSen(hs)}.`, `Rantau sepunya bagi ${ktSen(hs)} dilorek.`, hs.map(h => `${ktT(h)}: ${ktRantau(h)}`).concat(['Lorek rantau sepunya sahaja.']), ktFig({ hs, lorek: false }), ktFig({ hs }), 'lukis'); };
KT.baca2 = r => { const hs = ktSys(r, 2); return ktQ('Tulis dua ketaksamaan linear yang memuaskan rantau berlorek dalam gambar rajah.', ktSen(hs), hs.map(ktHuraiG), ktFig({ hs })); };

/* =================== 6.2 · sederhana =================== */
KT.huruf3 = r => { const { hs, S } = ktHurufS(r, 3), T = ktShuf(r, S).slice(0, 2).map(s => ({ t: s.t, hs: ktSelT(s, hs) })); return ktQ(ktJ('Berdasarkan gambar rajah, tentukan rantau yang memuaskan sistem ketaksamaan yang berikut.', ...T.map(t => ktSen(t.hs))), ktA(...T.map(t => `Rantau <i>${t.t}</i>`)), T.map(t => `Rantau <i>${t.t}</i>: ${t.hs.map(ktRantau).join(', ')}`), ktFig({ hs: hs.map(h => ktDgn(h, { op: '<=' })), lorek: false, huruf: S })); };
KT.lorek3 = r => { const hs = ktSys(r, 3); return ktQ(`Lorek rantau sepunya bagi sistem ketaksamaan linear ${ktSen(hs)}.`, `Rantau sepunya bagi ${ktSen(hs)} dilorek.`, hs.map(h => `${ktT(h)}: ${ktRantau(h)}`).concat(['Lorek rantau yang memuaskan ketiga-tiga ketaksamaan.']), ktFig({ hs, lorek: false }), ktFig({ hs }), 'lukis'); };
KT.lukis3 = r => { const hs = ktSys(r, 3); return ktQ(`Lukis dan lorek rantau yang memuaskan sistem ketaksamaan linear ${ktSen(hs)}.`, `Rantau sepunya bagi ${ktSen(hs)} dilorek.`, hs.filter(h => !h.ax).map(h => ktLukisG(h)).concat(hs.map(h => `${ktT(h)}: ${ktRantau(h)}`), ['Lorek rantau sepunya.']), ktGrid(KTB5), ktFig({ hs }), 'lukis'); };
KT.baca3 = r => { const hs = ktSys(r, 3); return ktQ('Nyatakan tiga ketaksamaan linear yang mentakrifkan rantau berlorek dalam gambar rajah.', ktSen(hs), hs.map(ktHuraiG), ktFig({ hs })); };
// ketaksamaan daripada satu sisi poligon
function ktDariSisi(p, q, dlm, sempang) {
  let h; if (p[0] === q[0]) h = p[0] === 0 ? KTX0('<=') : ktXa(p[0], '<='); else if (p[1] === q[1]) h = p[1] === 0 ? KTY0('<=') : ktYa(p[1], '<=');
  else { let n = q[1] - p[1], d = q[0] - p[0]; const g = ktGcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } const c = p[1] - n * p[0] / d; h = Number.isInteger(c) ? ktY(n, d, c, '<=') : n > 0 ? ktS(-n, d, Math.round(c * d), '<=', 'k') : ktS(-n, d, Math.round(c * d), '<='); }
  if (!ktHolds(h, ...dlm)) h.op = '>='; if (sempang && !h.ax) h.op = KTSTRICT[h.op]; return h;
}
const ktPoliH = (r, P) => { const c = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length]; return P.map((p, i) => ktDariSisi(p, P[(i + 1) % P.length], c, r.f() < .45)); };
const KTTRI = [[[-4, 0], [0, 4], [0, 0]], [[0, 4], [4, 0], [0, -2]], [[0, 4], [4, 4], [0, 0]], [[-3, 0], [0, 3], [3, 0]], [[0, 2], [4, 0], [0, -4]], [[-4, 2], [-4, 0], [0, 0]], [[-2, 0], [0, 4], [4, 0]], [[0, -3], [3, 0], [0, 0]], [[0, 0], [2, 4], [4, 0]], [[-4, -2], [0, 2], [0, -2]], [[-4, 0], [0, -2], [0, 4]], [[0, 3], [3, 0], [3, 3]], [[-2, 0], [0, -4], [2, 0]], [[-4, 4], [0, 0], [0, 4]]];
KT.tanpaE = r => { const P = r.p(KTTRI), hs = ktPoliH(r, P), G = hs.filter(h => !h.ax); return ktQ('Tulis tiga ketaksamaan linear yang memuaskan rantau berlorek dalam gambar rajah.', ktSen(hs), G.map(h => (h.A && h.B ? `Garis lurus melalui ${ktDua(h).map(p => ktPt(...p)).join(' dan ')}: kecerunan = ${h.A * h.B > 0 ? '−' : ''}${ktFr(Math.abs(h.A), h.B)}, pintasan-${KTY} = ${ktNum(h.C / h.B)}, maka ${ktE(h)}.` : `Garis ${h.B ? 'mengufuk' : 'mencancang'}: ${ktE(h)}.`)).concat(hs.map(ktHuraiG)), ktFig({ hs, lab: false, pts: P.map(p => ({ x: p[0], y: p[1] })) })); };
KT.silap2 = (r, i) => {
  const N = r.p(KTNAMA), j = i == null ? r.i(0, 2) : i % 3;
  if (j === 0) { const hs = ktSys(r, 3, {}); let s, k, t = 0; do { k = r.i(0, 2); s = hs.map((h, q) => (q === k ? ktDgn(h, { op: KTFLIP[h.op] }) : h)); } while (ktLuas(ktPoli(s, KTB5)) < 3 && t++ < 60); s = s.map((h, q) => (q === k ? h : h)); return ktQ(`${N} melorek rantau bagi sistem ketaksamaan linear ${ktSen(hs)} seperti dalam gambar rajah.<br>Ketaksamaan yang manakah tidak dipenuhi oleh rantau berlorek itu? Berikan sebab untuk jawapan anda.`, `${ktT(hs[k])}, kerana rantau ${ktSisi(s[k])} ${ktNamaG(hs[k])} telah dilorek. ${N} sepatutnya melorek rantau ${ktSisi(hs[k])}.`, hs.map((h, q) => `${ktT(h)}: rantau ${ktSisi(h)} ${q === k ? 'tidak dipenuhi' : 'dipenuhi'}`), ktFig({ hs: s }), ktFig({ hs })); }
  if (j === 1) { let hs, p; do { hs = ktSys(r, 2); p = null; for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) if (hs.filter(h => ktOn(h, x, y) && ktSempang(h.op)).length === 1 && hs.every(h => ktOn(h, x, y) || ktHolds(h, x, y)) && !p) p = [x, y]; } while (!p); const h = hs.find(h => ktOn(h, ...p)); return ktQ(`Gambar rajah menunjukkan rantau yang memuaskan ${ktSen(hs)}. ${N} menyatakan bahawa titik ${ktPt(...p)} terletak dalam rantau berlorek itu.<br>Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, `Tidak betul. Titik ${ktPt(...p)} terletak pada garis sempang ${ktE(h)}, maka titik itu tidak termasuk dalam rantau berlorek.`, [ktUji(h, ...p)], ktFig({ hs, pts: [{ x: p[0], y: p[1], t: ktPt(...p) }] })); }
  const [K, k] = r.p([['dua', 2], ['tiga', 3], ['empat', 4]]), [a, b, S] = r.p([['ayam', 'itik', 'ekor'], ['meja', 'kerusi', 'buah'], ['pen', 'pensel', 'batang']]), bs = r.f() < .5;
  return ktQ(`Bilangan ${b} ialah ${KTY} ${S} dan bilangan ${a} ialah ${KTX} ${S}. Bilangan ${b} ${bs ? 'sekurang-kurangnya' : 'selebih-lebihnya'} ${K} kali bilangan ${a}.<br>${N} menulis ketaksamaan ${k}${KTY} ${bs ? '≥' : '≤'} ${KTX}. Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, `Tidak betul. Bilangan ${a} mesti didarab dengan ${k}, bukan bilangan ${b}.<br>${KTY} ${bs ? '≥' : '≤'} ${k}${KTX}`, [`${vcap(K)} kali bilangan ${a} = ${k}${KTX}`, `Maka, ${KTY} ${bs ? '≥' : '≤'} ${k}${KTX}.`, `Contohnya, jika ${KTX} = 5, ${KTY} ${bs ? 'sekurang-kurangnya' : 'selebih-lebihnya'} ${5 * k}.`]);
};
// nilai minimum dan maksimum daripada graf (integer, rantau padu)
const ktJul = (hs, v, k) => { const o = []; for (let t = 0; t <= 1500; t++) if (hs.every(h => (v === 'x' ? ktHolds(h, k, t) : ktHolds(h, t, k)))) o.push(t); return [o[0], o[o.length - 1]]; };
const KTJL = [[[ktS(1, 1, 10, '<='), ktY(1, 2, 0, '>='), KTX0('>=')], [2, 4]], [[ktS(1, 1, 12, '<='), ktY(1, 1, 0, '<='), KTY0('>=')], [4, 9]], [[ktY(2, 1, 0, '<='), ktS(1, 1, 9, '<='), ktYa(1, '>=')], [2, 3, 5, 6]], [[ktS(1, 2, 12, '<='), ktY(1, 1, 0, '<='), ktYa(1, '>=')], [2, 3, 6, 8]], [[ktS(1, 1, 5, '>='), ktYa(8, '<='), ktXa(6, '<=')], [1, 3, 4]], [[ktY(-1, 1, 10, '<='), ktY(-2, 1, 10, '>='), KTY0('>=')], [2, 3, 4]]];
KT.julat = (r, i) => { const [H, X] = ktPilih(r, i, KTJL), hs = H.map(h => ktDgn(h, {})), v = X.map(x => [x, ktJul(hs, 'x', x)]), [x, [a, z]] = r.p(v), M = Math.max(...ktPoli(hs, ktKotak(-1, 20, -1, 20)).map(p => Math.max(...p))), b = ktKotak(-1, M + 1, -1, M + 1, 1, 2); return ktQ(`Gambar rajah menunjukkan rantau berlorek yang memuaskan ${ktSen(hs)}.<br>Daripada graf, tentukan nilai minimum dan nilai maksimum ${KTY} apabila ${KTX} = ${x}.`, `Minimum: ${KTY} = ${a}<br>Maksimum: ${KTY} = ${z}`, [`Lukis garis mencancang ${KTX} = ${x}.`, `Garis itu memasuki rantau berlorek di ${ktPt(x, a)} dan keluar di ${ktPt(x, z)}.`], ktFig({ b, hs }), ktFig({ b, hs, pts: [{ x, y: a, t: ktPt(x, a) }, { x, y: z, t: ktPt(x, z) }] })); };

/* =================== 6.2 · sukar =================== */
const ktPantul = (h, px) => { if (!h.B) return px ? h : ktDgn(h, { C: -h.C, op: KTFLIP[h.op] }); if (!h.A) return px ? ktDgn(h, { C: -h.C, op: KTFLIP[h.op] }) : h; return px ? ktDgn(h, { A: -h.A, C: -h.C, op: KTFLIP[h.op], f: 'y' }) : ktDgn(h, { A: -h.A, f: 'y' }); };
KT.pantul = (r, i) => { const px = i == null ? r.f() < .5 : i % 2 === 0; let P; do P = r.p(KTTRI); while (P.every(p => P.some(q => (px ? q[0] === p[0] && q[1] === -p[1] : q[1] === p[1] && q[0] === -p[0])))); const hs = ktPoliH(r, P), im = hs.map(h => ktPantul(h, px)); return ktQ(ktJ(`Gambar rajah menunjukkan satu rantau berlorek. Rantau itu dipantulkan pada paksi-${px ? KTX : KTY}.`, 'Lukis dan lorek imej rantau itu.', 'Tulis tiga ketaksamaan linear yang memuaskan imej rantau itu.'), `(b) ${ktSen(im)}`, [`Pantulan pada paksi-${px ? KTX : KTY}: (<i>x</i>, <i>y</i>) → (${px ? '<i>x</i>, −<i>y</i>' : '−<i>x</i>, <i>y</i>'})`, `Bucu imej: ${P.map(p => ktPt(...(px ? [p[0], -p[1] || 0] : [-p[0] || 0, p[1]]))).join(', ')}`, ...im.map(ktHuraiG)], ktFig({ hs, lab: false, pts: P.map(p => ({ x: p[0], y: p[1] })) }), ktFig({ hs: im })); };
const KTPOL = [[[-4, 0], [0, 4], [4, 0], [0, -2]], [[-3, -2], [-3, 3], [1, 3], [4, 0], [0, -2]], [[-4, 2], [0, 4], [4, 0], [0, -2]], [[-2, -4], [-4, 0], [0, 4], [4, 0]], [[-3, -3], [-1, 3], [3, 3], [3, -3]], [[0, -3], [-4, 1], [-1, 4], [4, 4], [4, 1]], [[-4, -2], [-2, 2], [2, 4], [4, 0]], [[-3, 0], [0, 3], [4, 3], [0, -3]]];
KT.poligon = r => { const P = r.p(KTPOL.filter(P => ktPoliH({ f: () => 1 }, P).every(h => ktDua(h, KTB5).length > 1 || !h.A || !h.B))), hs = ktPoliH(r, P); return ktQ(`Gambar rajah menunjukkan sebuah poligon pada satah Cartes. Tulis ${KTBIL[P.length]} ketaksamaan linear yang mentakrifkan kawasan berlorek itu.`, hs.map(h => `<span style="white-space:nowrap">${ktT(h)}</span>`).join(', '), hs.map((h, i) => `Sisi dari ${ktPt(...P[i])} ke ${ktPt(...P[(i + 1) % P.length])}: ${h.A && h.B ? `kecerunan = ${h.A * h.B > 0 ? '−' : ''}${ktFr(Math.abs(h.A), Math.abs(h.B))}, ` : ''}${ktGaris(h.op)}, rantau ${ktSisi(h)}, maka ${ktT(h)}`), ktFig({ hs, lab: false, pts: P.map(p => ({ x: p[0], y: p[1] })) })); };
const KTU2 = [
  r => { const [n, L] = r.p([[6, 8], [8, 18], [7, 8], [9, 18], [5, 8]]), s = Math.sqrt(2 * L), k = n - s, hs = [ktS(1, 1, n, '<='), KTY0('>='), ktXa(k, '>=')]; return { q: ktJ(`Rantau sepunya bagi sistem ketaksamaan linear ${KTX} + ${KTY} ≤ ${n}, ${KTY} ≥ 0 dan ${KTX} ≥ <i>k</i> ialah sebuah segi tiga dengan luas ${L} unit². Diberi <i>k</i> ialah pemalar.<br>Cari nilai <i>k</i>.`), ans: `<i>k</i> = ${ktNum(k)}`, work: [`Bucu segi tiga: (<i>k</i>, 0), (${n}, 0) dan (<i>k</i>, ${n} − <i>k</i>)`, `${fr(1, 2)} × (${n} − <i>k</i>) × (${n} − <i>k</i>) = ${L}`, `(${n} − <i>k</i>)² = ${2 * L}`, `<i>k</i> berada di sebelah kiri ${n}, maka ${n} − <i>k</i> = ${s}.`, `<i>k</i> = ${ktNum(k)}`], figAns: ktFig({ b: ktKotak(-2, n + 1, -2, n + 1), hs }) }; },
  r => { const [m, a, c] = r.p([[1, 3, -1], [2, 2, -2], [-1, 4, 1], [1, 2, -2]]), h1 = ktY(m, 1, a, '>'), h2 = ktY(m, 1, c, '<'); return { q: ktJ(`Diberi sistem ketaksamaan linear ${ktSen([h1, h2])}.`, 'Lukis kedua-dua garis lurus yang terlibat pada satah Cartes yang diberi.', 'Adakah wujud titik yang memuaskan kedua-dua ketaksamaan itu? Berikan sebab untuk jawapan anda.'), ans: `(b) Tidak. Rantau atas ${ktE(h1)} dan rantau bawah ${ktE(h2)} tidak bertindih.`, work: [`Kedua-dua garis lurus mempunyai kecerunan ${ktNum(m)}, maka garis itu selari.`, `Garis lurus ${ktE(h1)} berada di atas garis lurus ${ktE(h2)}.`, 'Maka, tiada rantau sepunya.'], fig: ktGrid(KTB5), figAns: ktFig({ hs: [h1, h2], lorek: false }) }; },
  r => { const [d, l, hs] = r.p([[[2, 3], [5, 1], [ktY(1, 1, 0, '>='), ktS(1, 1, 7, '<=')]], [[-2, 1], [3, 4], [ktXa(0, '<='), KTY0('>=')]], [[1, 4], [4, 4], [ktXa(3, '<'), ktYa(2, '>')]], [[3, -2], [-1, 2], [ktY(-1, 1, 2, '<='), ktXa(1, '>=')]]]); return { q: ktJ(`Tulis satu sistem yang terdiri daripada dua ketaksamaan linear supaya titik ${ktPt(...d)} terletak dalam rantau sepunya tetapi titik ${ktPt(...l)} berada di luar rantau itu. Tunjukkan bahawa jawapan anda betul.`), ans: `Contoh jawapan: ${ktSen(hs)}`, work: [`Titik ${ktPt(...d)}: ${hs.map(h => ktUji(h, ...d)).join(' dan ')}`, `Titik ${ktPt(...l)}: ${hs.map(h => ktUji(h, ...l)).join(' dan ')}`, `Hanya titik ${ktPt(...d)} memuaskan kedua-dua ketaksamaan.`], figAns: ktFig({ hs, pts: [{ x: d[0], y: d[1], t: ktPt(...d) }, { x: l[0], y: l[1], t: ktPt(...l) }] }) }; }
];
KT.unik = (r, i) => ktKes(KTU2, r, i);

/* ---------- masalah harian: graf dalam sukuan pertama ---------- */
const KTP2 = [KTX0('>='), KTY0('>=')];
const ktMaks = (hs, v) => { let m = -1; for (let x = 0; x <= 400; x++) for (let y = 0; y <= 400; y++) if (hs.every(h => ktHolds(h, x, y))) m = Math.max(m, v === 'x' ? x : y); return m; };
const ktFigS = (hs, b, pts) => ktFig({ b, hs: hs.concat(KTP2), pts });
const ktTulis2 = n => `Tulis ${KTBIL[n]} ketaksamaan linear, selain ${KTNEG0}, yang mewakili situasi ini.`;
const KTLL = 'Lukis dan lorek rantau yang memuaskan sistem ketaksamaan linear itu.';
const ktLG = (hs, X, Y) => hs.map(h => { const c = [[0, h.C / h.B], [h.C / h.A, 0]]; return h.A && h.B ? (h.C ? `${ktE(h)}: melalui ${ktPt(...c[0])} dan ${ktPt(...c[1])}, lorek rantau ${ktSisi(h)}` : `${ktE(h)}: melalui (0, 0) dan ${ktPt(X, -h.A * X / h.B)}, lorek rantau ${ktSisi(h)}`) : `${ktE(h)}: lorek rantau ${ktSisi(h)}`; });
const KTK2 = [
  r => { const [n, y0, y1] = r.p([[30, 8, 12], [36, 10, 15], [24, 6, 9]]), hs = [ktS(1, 1, n, '<='), ktY(1, 2, 0, '<=')], j = ktJul(hs.concat(KTP2), 'y', y0), m = ktMaks(hs, 'y'), b = ktKotak(0, n + 6, 0, n + 6, n > 24 ? 3 : 2, n > 24 ? 6 : 4); return { q: ktJ(`Kelab Kebudayaan memilih ${KTX} orang penari perempuan dan ${KTY} orang penari lelaki untuk satu persembahan. Jumlah penari selebih-lebihnya ${n} orang. Bilangan penari perempuan sekurang-kurangnya dua kali bilangan penari lelaki.`, ktTulis2(2), KTLL, `Daripada graf, tentukan bilangan minimum dan bilangan maksimum penari perempuan jika terdapat ${y0} orang penari lelaki.`, `Adakah syarat pemilihan dipatuhi jika ${y1} orang penari lelaki dipilih? Berikan sebab untuk jawapan anda.`), ans: ktA(`${ktT(hs[0])}, ${ktTF(ktXd(hs[1]))} atau ${ktT(hs[1])}`, 'Rujuk gambar rajah jawapan.', `Minimum ${j[0]} orang, maksimum ${j[1]} orang`, `Tidak, kerana ${KTY} = ${y1} berada di luar rantau berlorek. Bilangan maksimum penari lelaki ialah ${m} orang.`), work: [...ktLG(hs, n), `Pada garis ${KTY} = ${y0}: 2(${y0}) = ${j[0]} dan ${n} − ${y0} = ${j[1]}`, `Titik tertinggi rantau ialah ${ktPt(n - m, m)}.`], fig: ktGrid(b), figAns: ktFigS(hs, b) }; },
  r => { const [n, a, c, x0, x1, h1, h2] = r.p([[40, 25, 5, 10, 15, 60, 90], [50, 30, 10, 20, 25, 55, 80], [30, 20, 5, 10, 15, 70, 100]]), hs = [ktS(1, 1, n, '<='), ktXa(a, '<='), ktYa(c, '>=')], j = ktJul(hs, 'x', x0), k = ktJul(hs, 'x', x1), b = ktKotak(0, n + 5, 0, n + 5, 5, 10); return { q: ktJ(`Puan Zaiton menjahit ${KTX} helai baju Melayu dan ${KTY} helai baju kurung sempena Hari Raya. Jumlah baju yang dijahit selebih-lebihnya ${n} helai. Bilangan maksimum baju Melayu ialah ${a} helai dan bilangan minimum baju kurung ialah ${c} helai.`, ktTulis2(3), KTLL, `Daripada graf, tentukan bilangan minimum dan bilangan maksimum baju kurung yang boleh dijahit jika bilangan baju Melayu ialah ${x0} helai.`, `Upah menjahit sehelai baju Melayu ialah RM${h1} dan upah menjahit sehelai baju kurung ialah RM${h2}. Hitung pendapatan maksimum Puan Zaiton jika dia menjahit ${x1} helai baju Melayu.`), ans: ktA(ktSen(hs), 'Rujuk gambar rajah jawapan.', `Minimum ${j[0]} helai, maksimum ${j[1]} helai`, ktRM(h1 * x1 + h2 * k[1])), work: [...ktLG(hs, n), `${KTX} = ${x0}: ${KTY} minimum = ${c}, ${KTY} maksimum = ${n} − ${x0} = ${j[1]}`, `${KTX} = ${x1}: ${KTY} maksimum = ${n} − ${x1} = ${k[1]}`, `Pendapatan maksimum = ${x1}(RM${h1}) + ${k[1]}(RM${h2}) = ${ktRM(h1 * x1 + h2 * k[1])}`], fig: ktGrid(b), figAns: ktFigS(hs, b) }; },
  r => { const [n, x0, px, py] = r.p([[80, 30, 70, 20], [120, 60, 100, 40], [160, 60, 130, 40]]), hs = [ktS(1, 1, n, '<='), ktY(1, 3, 0, '>=')], mx = n * 3 / 4, j = ktJul(hs, 'x', x0), b = ktKotak(0, n + n / 8, 0, n + n / 8, n / 8, n / 4); return { q: ktJ(`Encik Karim membeli ${KTX} m wayar merah dan ${KTY} m wayar hitam untuk pendawaian sebuah surau. Jumlah panjang wayar tidak melebihi ${n} m. Panjang wayar hitam sekurang-kurangnya satu pertiga daripada panjang wayar merah.`, ktTulis2(2), KTLL, 'Daripada graf, tentukan panjang maksimum, dalam m, wayar merah yang boleh dibeli.', `Encik Karim bercadang membeli ${px} m wayar merah dan ${py} m wayar hitam. Adakah pembelian itu memenuhi semua syarat? Berikan sebab untuk jawapan anda.`), ans: ktA(ktSen(hs), 'Rujuk gambar rajah jawapan.', `${mx} m`, `Tidak, kerana titik ${ktPt(px, py)} berada di luar rantau berlorek.`), work: [...ktLG(hs, mx), `Garis ${KTY} = ${fr(1, 3)}${KTX} dan ${KTX} + ${KTY} = ${n} bersilang di ${ktPt(mx, mx / 3)}.`, ...hs.map(h => ktUji3(h, px, py))], fig: ktGrid(b), figAns: ktFigS(hs, b, [{ x: px, y: py, t: ktPt(px, py) }]) }; },
  r => { const [a, b, p, n] = r.p([[40, 10, 160, 10], [40, 20, 240, 10], [45, 15, 270, 12]]), hs = [ktRingkas(ktS(a, b, p, '>=')), ktS(1, 1, n, '<='), ktY(1, 1, 0, '>=')], B = ktKotak(0, n + 6, 0, n + 6, 1, 2), L = []; for (let x = 0; x <= n; x++) for (let y = 0; y <= n; y++) if (hs.every(h => ktHolds(h, x, y))) L.push([x, y]); const m = Math.min(...L.map(q => q[0])), c = L.filter(q => q[0] === m); return { q: ktJ(`Sekurang-kurangnya ${p} orang murid akan dibawa ke stadium dengan menaiki ${KTX} buah bas dan ${KTY} buah van. Sebuah bas boleh membawa ${a} orang murid dan sebuah van boleh membawa ${b} orang murid. Jumlah kenderaan selebih-lebihnya ${n} buah. Bilangan van tidak kurang daripada bilangan bas.`, ktTulis2(3), KTLL, 'Daripada graf, tentukan bilangan minimum bas yang diperlukan.'), ans: ktA(`${ktT(ktS(a, b, p, '>='))} atau ${ktT(hs[0])}, ${ktSen(hs.slice(1))}`, 'Rujuk gambar rajah jawapan.', `${m} buah bas`), work: [...ktLG(hs, n / 2), `Cari titik berkoordinat integer yang paling kiri dalam rantau berlorek.`, `Titik itu ialah ${ktDan(c.map(q => ktPt(...q)))}, maka bilangan minimum bas ialah ${m} buah.`], fig: ktGrid(B), figAns: ktFigS(hs, B, c.map(q => ({ x: q[0], y: q[1], t: ktPt(...q) }))) }; },
  r => { const [a, b, j, x0] = r.p([[2, 3, 24, 3], [1, 2, 14, 4], [2, 4, 32, 4]]), hs = [ktRingkas(ktS(a, b, j, '<=')) || ktS(a, b, j, '<='), ktY(1, 1, 0, '>='), ktXa(1, '>=')], z = ktJul(hs, 'x', x0), m = ktMaks(hs, 'x'), M = Math.max(j / a, j / b), B = ktKotak(0, M + 1, 0, M + 1, 1, 2); return { q: ktJ(`Sebuah bengkel membaiki ${KTX} buah basikal gunung dan ${KTY} buah basikal lipat dalam sehari. Masa yang diperlukan untuk membaiki sebuah basikal gunung ialah ${a} jam dan sebuah basikal lipat ialah ${b} jam. Jumlah masa bekerja semua mekanik tidak melebihi ${j} jam sehari. Bilangan basikal lipat tidak kurang daripada bilangan basikal gunung. Sekurang-kurangnya sebuah basikal gunung dibaiki setiap hari.`, ktTulis2(3), KTLL, `Daripada graf, tentukan bilangan maksimum basikal lipat yang boleh dibaiki jika ${x0} buah basikal gunung dibaiki.`), ans: ktA(ktSen(hs), 'Rujuk gambar rajah jawapan.', `${z[1]} buah`), work: [...ktLG(hs, m), `${KTX} = ${x0}: ${ktBel(hs[0])[0].replace(KTX, hs[0].A === 1 ? x0 : `(${x0})`)} ≤ ${hs[0].C}, maka ${KTY} ≤ ${ktBahagi(hs[0].C - hs[0].A * x0, hs[0].B)}.`, `Bilangan maksimum basikal lipat ialah ${z[1]} buah.`], fig: ktGrid(B), figAns: ktFigS(hs, B) }; },
  r => { const [n, k, K, c, x0] = r.p([[60, 2, 'dua', 10, 15], [80, 3, 'tiga', 20, 10], [40, 3, 'tiga', 10, 5]]), hs = [ktS(1, 1, n, '<='), ktY(k, 1, 0, '<='), ktYa(c, '>=')], z = ktJul(hs, 'x', x0), mx = n - c, g = n > 40 ? 10 : 5, b = ktKotak(0, n + g, 0, n + g, g / (n > 40 ? 2 : 1), 2 * g); return { q: ktJ(`Gambar rajah menunjukkan rantau berlorek yang mewakili tiga syarat penanaman ${KTX} batang pokok cili dan ${KTY} batang pokok terung di kebun sekolah.`, 'Tulis tiga ketaksamaan linear yang mentakrifkan rantau berlorek itu.', 'Nyatakan syarat yang diwakili oleh setiap ketaksamaan linear itu dengan perkataan anda sendiri.', `Tentukan julat bilangan pokok terung jika ${x0} batang pokok cili ditanam.`, 'Berapakah bilangan maksimum pokok cili yang boleh ditanam?'), ans: ktA(ktSen(hs), `Jumlah pokok tidak melebihi ${n} batang. Bilangan pokok terung selebih-lebihnya ${K} kali bilangan pokok cili. Sekurang-kurangnya ${c} batang pokok terung ditanam.`, `${z[0]} hingga ${z[1]} batang`, `${mx} batang`), work: [...hs.map(ktHuraiG), `${KTX} = ${x0}: ${KTY} minimum = ${c}, ${KTY} maksimum = ${z[1]}`, `Titik paling kanan rantau ialah ${ktPt(mx, c)}.`], fig: ktFigS(hs, b) }; },
  r => { const [p, q, w, n, x0] = r.p([[5, 10, 300, 50, 20], [4, 8, 240, 50, 20], [6, 12, 480, 60, 20]]), hs = [ktS(1, 1, n, '<='), ktRingkas(ktS(p, q, w, '>=')), ktXa(10, '>=')], z = ktJul(hs, 'x', x0), b = ktKotak(0, w / p + 10, 0, w / p + 10, w / p > 60 ? 10 : 5, w / p > 60 ? 20 : 10), hi = p * x0 + q * z[1]; return { q: ktJ(`Koperasi sekolah menjual ${KTX} keping tiket murid dan ${KTY} keping tiket ibu bapa untuk tayangan filem amal. Harga sekeping tiket murid ialah RM${p} dan harga sekeping tiket ibu bapa ialah RM${q}. Bilik tayangan boleh memuatkan selebih-lebihnya ${n} orang. Jumlah jualan mesti sekurang-kurangnya RM${w} dan sekurang-kurangnya 10 keping tiket murid mesti dijual.`, ktTulis2(3), KTLL, `Jika ${x0} keping tiket murid dijual, tentukan bilangan minimum dan bilangan maksimum tiket ibu bapa.`, `Seterusnya, hitung jumlah jualan maksimum apabila ${x0} keping tiket murid dijual.`), ans: ktA(`${ktT(hs[0])}, ${ktT(ktS(p, q, w, '>='))} atau ${ktT(hs[1])}, ${ktT(hs[2])}`, 'Rujuk gambar rajah jawapan.', `Minimum ${z[0]} keping, maksimum ${z[1]} keping`, ktRM(hi)), work: [...ktLG(hs, n), `${KTX} = ${x0}: ${x0} + 2${KTY} ≥ ${hs[1].C}, maka ${KTY} ≥ ${z[0]}`, `${x0} + ${KTY} ≤ ${n}, maka ${KTY} ≤ ${z[1]}`, `Jumlah jualan maksimum = ${x0}(RM${p}) + ${z[1]}(RM${q}) = ${ktRM(hi)}`], fig: ktGrid(b), figAns: ktFigS(hs, b) }; }
];
const ktUji3 = (h, x, y) => (h.B === 3 ? `${fr(1, 3)} × ${x} = ${ktNum(Math.round(x / 3 * 10) / 10)}${x % 3 ? '…' : ''}; ${y} ≥ ${ktNum(Math.round(x / 3 * 10) / 10)}${x % 3 ? '…' : ''} palsu` : ktUji(h, x, y));
KT.k62 = (r, i) => ktKes(KTK2, r, i);
KT.k62a = r => ktKes(KTK2.slice(0, 4), r); KT.k62b = r => ktKes(KTK2.slice(4), r);

/* =================== GEN: Latihan Kelas =================== */
const ktG = (...n) => n.map(k => () => KT[k](ktRG));
const GEN = {
  '6.1': { m: ktG('bentuk', 'tanda', 'kedudukan', 'titikGraf', 'jenis', 'baca', 'lorek', 'cek'), s: ktG('situasi', 'plot', 'lukis', 'tukar', 'padan', 'silap', 'bacaTitik', 'cariK'), k: ktG('k61a', 'k61b', 'k61c') },
  '6.2': { m: ktG('frasa', 'syarat', 'huruf2', 'jadualT', 'titikS', 'lorek2', 'baca2'), s: ktG('huruf3', 'lorek3', 'lukis3', 'baca3', 'tanpaE', 'silap2', 'julat'), k: ktG('pantul', 'poligon', 'unik', 'k62a', 'k62b') }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
Object.keys(KT).forEach(k => { WG[k] = i => KT[k](ktRW, i); });
const WSPLAN = {
  '6.1': [['m', 'bentuk', 6], ['m', 'tanda', 3], ['m', 'cek', 3], ['m', 'kedudukan', 3], ['m', 'titikGraf', 3], ['m', 'jenis', 4], ['m', 'baca', 5], ['m', 'lorek', 4], ['s', 'situasi', 3], ['s', 'plot', 2], ['s', 'lukis', 4], ['s', 'tukar', 3], ['s', 'padan', 3], ['s', 'bacaTitik', 3], ['s', 'cariK', 2], ['s', 'silap', 4], ['k', 'k61', 9]],
  '6.2': [['m', 'frasa', 4], ['m', 'syarat', 8], ['m', 'jadualT', 3], ['m', 'titikS', 3], ['m', 'huruf2', 3], ['m', 'lorek2', 4], ['m', 'baca2', 4], ['s', 'huruf3', 3], ['s', 'lorek3', 3], ['s', 'lukis3', 4], ['s', 'baca3', 4], ['s', 'tanpaE', 4], ['s', 'julat', 3], ['s', 'silap2', 3], ['k', 'pantul', 2], ['k', 'poligon', 2], ['k', 'unik', 3], ['k', 'k62', 7]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
const ktMcq = (q, fig, ans, salahS) => { const w = shuffle(salahS.filter((c, i, a) => c !== ans && a.indexOf(c) === i)).slice(0, 3), opts = shuffle([ans, ...w]); return { type: 'mcq', q, fig: fig || '', opts, c: opts.indexOf(ans) }; };
const ktGarisP = () => { const h = ktGarisY(ktRG); return h; };
function ktEmpat(ok, lo = -4, hi = 4) { for (;;) { const S = [], B = []; let t = 0; while ((S.length < 1 || B.length < 3) && t++ < 1500) { const p = [ri(lo, hi), ri(lo, hi)], s = ktPt(...p), a = ok(...p) ? S : B; if (a.length < (a === S ? 1 : 3) && !a.includes(s)) a.push(s); } if (S.length && B.length === 3) return [S[0], B]; return null; } }
const CQGEN = {
  simbol: L => {
    if (L === 0) { const x = Math.random() < .35, h = x ? ktXa(nz(-5, 5), pick(KTOPS)) : ktY(nz(-3, 3), 1, ri(-5, 5), pick(KTOPS)), s = x ? ['kanan', 'kiri'] : ['atas', 'bawah'], T = (g, v) => `${vcap(g)}, rantau ${v}`; return ktMcq(`Bagaimanakah rantau bagi <b>${ktT(h)}</b> dilukis?`, '', T(ktGaris(h.op), ktSisi(h)), ['garis padu', 'garis sempang'].flatMap(g => s.map(v => T(g, v)))); }
    if (L === 1) { const h = ktGarisP(), b = ktBel(h); return ktMcq(`Pilih tanda yang betul bagi rantau berlorek.<br><b>${b[0]} ___ ${b[1]}</b>`, ktFig({ hs: [h] }), KTOP[h.op], KTOPS.map(o => KTOP[o])); }
    const B = pick([-1, -2, -3]), m = nz(-3, 3), c = nz(-5, 5), op = pick(KTOPS), h = ktS(-m * B, B, c * B, op), y = (o, mm, cc) => ktT(ktY(mm, 1, cc, o)); return ktMcq(`Ketaksamaan yang manakah sama dengan <b>${ktT(h)}</b>?`, '', y(KTFLIP[op], m, c), [y(op, m, c), y(KTFLIP[op], -m, c), y(op, m, -c), y(KTFLIP[op], m, -c)].slice(0, 3));
  },
  titik: L => {
    for (;;) {
      if (L === 0) { const h = ktY(pick([1, -1, 2]), 1, ri(-3, 3), pick(KTOPS)), e = ktEmpat((x, y) => ktHolds(h, x, y)); if (e) return ktMcq(`Titik yang manakah memuaskan <b>${ktT(h)}</b>?`, ktFig({ hs: [h], lorek: false }), e[0], e[1]); continue; }
      if (L === 1) { const h = ktS(ri(1, 4), nz(-4, 4), ri(3, 12), pick(KTOPS)); if (ktGcd(ktGcd(h.A, h.B), h.C) > 1) continue; const e = ktEmpat((x, y) => !ktHolds(h, x, y), -3, 5); if (e) return ktMcq(`Titik yang manakah <b>tidak</b> memuaskan <b>${ktT(h)}</b>?`, '', e[0], e[1]); continue; }
      const h = ktY(nz(-4, 4), 1, ri(-5, 5), pick(['<', '>'])), x = nz(-3, 4), v = ktGanti(h, x, 0).R, b = ktBesar(h.op), k = b ? v + 1 : v - 1; return ktMcq(`Titik (${ktNum(x)}, <i>k</i>) memuaskan <b>${ktT(h)}</b>. Apakah nilai integer <i>k</i> yang ${b ? 'terkecil' : 'terbesar'}?`, '', ktNum(k), [ktNum(v), ktNum(b ? v - 1 : v + 1), ktNum(b ? v + 2 : v - 2)]);
    }
  },
  graf: L => {
    if (L === 0) { const h = Math.random() < .5 ? ktXa(nz(-4, 4), pick(KTOPS)) : ktYa(nz(-4, 4), pick(KTOPS)); return ktMcq('Ketaksamaan yang manakah mewakili rantau berlorek?', ktFig({ hs: [h] }), ktT(h), KTOPS.map(o => ktT(ktDgn(h, { op: o })))); }
    if (L === 1) { const h = ktGarisP(); return ktMcq('Ketaksamaan yang manakah mewakili rantau berlorek?', ktFig({ hs: [h] }), ktT(h), KTOPS.map(o => ktT(ktDgn(h, { op: o })))); }
    let h; do { const [n, d] = pick(KTM); h = ktY(n, d, nz(-4, 4), pick(KTOPS)); } while (ktDua(h).length < 2); return ktMcq('Ketaksamaan yang manakah mewakili rantau berlorek?', ktFig({ hs: [h], lab: false, pts: ktDua(h).map(p => ({ x: p[0], y: p[1] })) }), ktT(h), [ktT(ktDgn(h, { A: -h.A })), ktT(ktDgn(h, { op: KTFLIP[h.op] })), ktT(ktDgn(h, { op: KTSTRICT[h.op] })), ktT(ktDgn(h, { C: -h.C }))]);
  },
  sistem: L => {
    if (L === 0) { const { hs, S } = ktHurufS(ktRG, 2), s = pick(S); return ktMcq(`Rantau yang manakah memuaskan <b>${ktSen(ktSelT(s, hs))}</b>?`, ktFig({ hs: hs.map(h => ktDgn(h, { op: '<=' })), lorek: false, huruf: S }), s.t, S.map(q => q.t)); }
    if (L === 1) { const hs = ktSys(ktRG, 2), f = (a, b) => ktSen([a ? ktDgn(hs[0], { op: KTFLIP[hs[0].op] }) : hs[0], b ? ktDgn(hs[1], { op: KTFLIP[hs[1].op] }) : hs[1]]); return ktMcq('Pilih sistem ketaksamaan yang memuaskan rantau berlorek.', ktFig({ hs }), ktSen(hs), [f(1, 0), f(0, 1), f(1, 1)]); }
    const n = pick([20, 30, 40, 50, 60]), k = pick([2, 3, 4]), K = { 2: 'dua', 3: 'tiga', 4: 'empat' }[k], a = pick([['tidak melebihi', '<='], ['sekurang-kurangnya', '>=']]), b = pick([['sekurang-kurangnya', '>='], ['selebih-lebihnya', '<=']]), s = o => ktT(ktS(1, 1, n, o)), t = o => ktT(ktY(k, 1, 0, o)), u = o => `${k}${KTY} ${KTOP[o]} ${KTX}`;
    return ktMcq(`Jumlah ${KTX} dan ${KTY} ${a[0]} ${n}. Nilai ${KTY} ${b[0]} ${K} kali ${KTX}. Pilih sistem ketaksamaan yang betul.`, '', `${s(a[1])} dan ${t(b[1])}`, [`${s(a[1])} dan ${u(b[1])}`, `${s(KTFLIP[a[1]])} dan ${t(b[1])}`, `${s(a[1])} dan ${t(KTFLIP[b[1]])}`]);
  }
};
const CQT = { simbol: 'Garis & rantau', titik: 'Titik memuaskan', graf: 'Baca graf', sistem: 'Rantau sepunya' };
const ktAras = L => { L = Math.max(0, Math.min(2, L | 0)); return L === 0 || Math.random() < .75 ? L : L - 1; };
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](ktAras(level)); }
function gq(level) { return cq(level); }
