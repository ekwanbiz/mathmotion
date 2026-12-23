'use strict';
/* =================== PIAWAI · SOALAN BAB 2 BENTUK PIAWAI (Tingkatan 3) =================== */
// GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "pw" / "PW".
// Nombor diwakili sebagai { m, e } = m × 10^e (m integer positif) supaya semua kiraan TEPAT (tiada ralat titik terapung).
// Satu kemahiran = satu ayat arahan. Masalah harian ditulis penuh satu per satu (lihat alat/nota/PANDUAN-AYAT-SOALAN.md).

/* =================== rawak =================== */
const pwRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };   // Latihan Kelas
const pwRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };          // Lembaran Kerja (berbenih)
const pwShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pwDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);

/* =================== nombor tepat { m, e } =================== */
const PWNB = ' ';
const pwLen = m => String(m).length;
const pwV = (m, e) => ({ m, e });
const pwNorm = v => { let { m, e } = v; while (m && m % 10 === 0) { m /= 10; e++; } return { m, e }; };
// teks biasa m × 10^e (sifar dalam m dikekalkan)
function pwRaw(m, e) {
  const s = String(m);
  if (e >= 0) return s + '0'.repeat(e);
  const k = -e;
  if (s.length > k) return s.slice(0, s.length - k) + '.' + s.slice(s.length - k);
  return '0.' + '0'.repeat(k - s.length) + s;
}
// kumpulan digit cara KSSM: 47 826 · 0.000 305
function pwGrp(s) {
  let [a, b] = s.split('.');
  if (a.length >= 4) { const r = []; while (a.length > 3) { r.unshift(a.slice(-3)); a = a.slice(0, -3); } r.unshift(a); a = r.join(PWNB); }
  if (b !== undefined && b.length >= 5) b = b.match(/.{1,3}/g).join(PWNB);
  return b === undefined ? a : a + '.' + b;
}
const pwN = v => pwGrp(pwRaw(v.m, v.e));                  // paparan nombor (kekal sifar dalam m)
const pwNx = v => pwN(pwNorm(v));                          // paparan nilai tepat (tanpa sifar berlebihan)
const pwSup = n => `10<sup>${fmt(n)}</sup>`;
const pwE = (A, n) => `<span style="white-space:nowrap">${A} × ${pwSup(n)}</span>`;
// bentuk piawai { A, n, s }; keep = kekalkan sifar bererti dalam m (nilai yang dibundarkan)
function pwSF(v, keep) {
  const w = keep ? v : pwNorm(v), s = String(w.m), n = w.e + s.length - 1;
  const A = s.length > 1 ? s[0] + '.' + s.slice(1) : s;
  return { A, n, s: pwE(A, n) };
}
const pwS = (v, keep) => pwSF(v, keep).s;
// bundarkan kepada n angka bererti (separuh ke atas); m hasil mempunyai tepat n digit
function pwRound(v, n) {
  let { m, e } = v; const L = pwLen(m);
  if (L <= n) return { m: m * 10 ** (n - L), e: e - (n - L) };
  const d = L - n, p = 10 ** d; let q = Math.floor(m / p); const r = m - q * p;
  if (r * 2 >= p) q++;
  e += d;
  if (pwLen(q) > n) { q /= 10; e++; }
  return { m: q, e };
}
// pangkas (kesilapan biasa: tidak membundar)
function pwTrunc(v, n) { const L = pwLen(v.m); if (L <= n) return v; const d = L - n; return { m: Math.floor(v.m / 10 ** d), e: v.e + d }; }
const pwDropNZ = (v, n) => { const L = pwLen(v.m); return L > n && v.m % 10 ** (L - n) !== 0; };
const pwMul = (a, b) => ({ m: a.m * b.m, e: a.e + b.e });
function pwAlign(a, b) { const e = Math.min(a.e, b.e); return [a.m * 10 ** (a.e - e), b.m * 10 ** (b.e - e), e]; }
const pwAdd = (a, b) => { const [x, y, e] = pwAlign(a, b); return { m: x + y, e }; };
const pwSubV = (a, b) => { const [x, y, e] = pwAlign(a, b); return { m: x - y, e }; };
const pwCmp = (a, b) => { const [x, y] = pwAlign(a, b); return x - y; };
const pwSfn = v => pwSF(v).n;
// digit rawak: panjang L, digit pertama & terakhir bukan sifar
function pwDig(r, L, zeroMid) {
  let s = String(r.i(1, 9));
  for (let i = 1; i < L - 1; i++) s += String(zeroMid ? r.i(0, 9) : r.i(1, 9));
  if (L > 1) s += String(r.i(1, 9));
  return s;
}

/* =================== angka bererti =================== */
// topeng setiap digit: 's' bererti, 'n' tidak bererti, 'q' bergantung (sifar hujung nombor bulat tanpa maklumat)
function pwMask(str, place) {
  const s = str.replace(/[\s ]/g, ''), dig = s.replace('.', '').split(''), dec = s.includes('.');
  const first = dig.findIndex(c => c !== '0'); let last = -1;
  dig.forEach((c, i) => { if (c !== '0') last = i; });
  return dig.map((c, i) => {
    if (i < first) return 'n';
    if (dec || i <= last) return 's';
    if (place == null) return 'q';
    return i < dig.length - place ? 's' : 'n';
  });
}
const pwCount = (str, place) => pwMask(str, place).filter(x => x === 's').length;
const pwSigDig = (str, place) => { const d = str.replace(/[\s .]/g, '').split(''), m = pwMask(str, place); return d.filter((c, i) => m[i] === 's'); };
const PWPLACE = { 1: 'puluh', 2: 'ratus', 3: 'ribu', 4: 'puluh ribu', 5: 'ratus ribu' };

/* =================== rajah =================== */
const pwT = (x, y, t, c = 'tx', sz = 17, a = 'middle', w = 700) => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" font-family="Space Grotesk, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
// jubin digit; cols(i) → nama warna atau null (biasa)
function pwTileParts(str, cols) {
  const TW = 40, TG = 6, PT = 16, SP = 14, TH = 52;
  let w = 0; for (const ch of str) w += ch === '.' ? PT : ch === PWNB || ch === ' ' ? SP : TW + TG;
  w -= TG;
  const VW = Math.max(320, Math.ceil(w + 40)), y = 30;
  let x = (VW - w) / 2, base = '', over = '', i = 0;
  for (const ch of str) {
    if (ch === '.') { base += `<circle cx="${+(x + PT / 2 - TG / 2).toFixed(1)}" cy="${y + TH - 7}" r="5" style="fill:var(--am)"/>`; x += PT; continue; }
    if (ch === PWNB || ch === ' ') { x += SP; continue; }
    base += `<rect x="${+x.toFixed(1)}" y="${y}" width="${TW}" height="${TH}" rx="9" style="fill:var(--surf);stroke:var(--bd)" stroke-width="2"/>` + pwT(x + TW / 2, y + TH / 2 + 1, ch, 'tx', 27);
    const c = cols ? cols(i) : null;
    if (c) over += `<rect x="${+x.toFixed(1)}" y="${y}" width="${TW}" height="${TH}" rx="9" style="fill:var(--${c});fill-opacity:.2;stroke:var(--${c})" stroke-width="3"/>` + pwT(x + TW / 2, y + TH / 2 + 1, ch, c, 27);
    x += TW + TG; i++;
  }
  return { VW, base, over };
}
const pwSvgWrap = (VW, H, inner, label) => `<svg viewBox="0 0 ${VW} ${H}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${inner}</svg>`;
function pwTiles(str, cols, label) { const t = pwTileParts(str, cols); return pwSvgWrap(t.VW, 112, t.base + t.over, label || 'Jubin digit'); }
const PWMC = { s: 'gr', n: 'mu', q: 'am' };
const pwSigTiles = (str, place) => { const m = pwMask(str, place); return pwTiles(str, i => PWMC[m[i]], 'Digit bererti diwarnakan hijau'); };
/* =================== jalan kerja bersama =================== */
const pwExp = (a, op, b) => `${fmt(a)} ${op} ${par(b)}`;
const pwAdj = (v, n0) => { const x = pwSF(v); return x.n === n0 ? [] : [`= ${x.s}`]; };
// darab dua nilai dalam bentuk piawai
function pwMulWork(a, b) {
  const A = pwSF(a), Bf = pwSF(b), p = pwMul(a, b), k = A.n + Bf.n;
  const prodA = pwNx({ m: pwNorm(a).m * pwNorm(b).m, e: -(pwLen(pwNorm(a).m) - 1) - (pwLen(pwNorm(b).m) - 1) });
  return [`(${A.s}) × (${Bf.s})`, `= (${A.A} × ${Bf.A}) × 10<sup>${pwExp(A.n, '+', Bf.n)}</sup>`, `= ${prodA} × ${pwSup(k)}`].concat(pwAdj(p, k));
}
// bahagi (hasil mesti tepat)
function pwDivWork(a, b, q) {
  const A = pwSF(a), Bf = pwSF(b), k = A.n - Bf.n, qn = pwNorm(q);
  const quoA = pwNx({ m: qn.m, e: qn.e - k });
  return [`(${A.s}) ÷ (${Bf.s})`, `= (${A.A} ÷ ${Bf.A}) × 10<sup>${pwExp(A.n, '−', Bf.n)}</sup>`, `= ${quoA} × ${pwSup(k)}`].concat(pwAdj(q, k));
}
// tambah/tolak: a mempunyai indeks lebih besar atau sama
function pwAddWork(a, b, op) {
  const A = pwSF(a), Bf = pwSF(b), n = A.n, res = op === '+' ? pwAdd(a, b) : pwSubV(a, b);
  const toN = v => pwNx({ m: pwNorm(v).m, e: pwNorm(v).e - n });
  const w = [];
  if (Bf.n !== n) w.push(`Samakan indeks: ${Bf.s} = ${pwE(toN(b), n)}`);
  w.push(`${A.s} ${op} ${Bf.s} = (${A.A} ${op} ${toN(b)}) × ${pwSup(n)}`);
  w.push(`= ${pwE(toN(res), n)}`);
  return { res, work: w.concat(pwAdj(res, n)) };
}

// a ÷ b dibundarkan kepada n angka bererti (tepat, guna BigInt)
function pwBagi(a, b, n) {
  const k = n + 3 + Math.max(0, pwLen(b.m) - pwLen(a.m)), A = BigInt(a.m) * 10n ** BigInt(k), B = BigInt(b.m), q = A / B, s = String(q), g = s.length - n;
  let h = BigInt(s.slice(0, n)); if (+s[n] >= 5) h++;
  let e = a.e - b.e - k + g; if (String(h).length > n) { h /= 10n; e++; } return { m: Number(h), e };
}
const pwR = v => { let e = 0; const s = String(v); const i = s.indexOf('.'); if (i >= 0) { e = -(s.length - i - 1); } return { m: +s.replace('.', ''), e }; };   // 2.57 → { 257, −2 }

/* =================== susun atur soalan =================== */
const PWNM = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey', 'Suhana', 'Danial'];
const PWK = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam'];
const pwI = v => `<i>${v}</i>`;
const pwJ = (cerita, ...b) => `<span class="qj">${cerita}${b.map((x, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${x}</span>`).join('')}</span>`;
const pwA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const pwTbl = (h, b) => `<table class="jd"><thead><tr>${h.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${b.map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const QV = { pw: [d => ({ q: d.q })] };
const pwQ = (q, ans, work, fig, figAns) => GEN_LQ('pw', { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}));
const pwPilih = (senarai, r, i) => senarai[i == null ? r.i(0, senarai.length - 1) : i % senarai.length];
const pwCari = (buat, ok) => { let o, z = 0; do { o = buat(); z++; } while (z < 4000 && !ok(o)); return o; };
const pwSB = (v, n) => pwSF(pwRound(v, n), true).s;     // bentuk piawai betul kepada n angka bererti
const pwNB = (v, n) => pwN(pwRound(v, n));              // nombor tunggal betul kepada n angka bererti
const pwAB = n => `(${n} a.b.)`;
// jalan kerja membundarkan
function pwBdKerja(v, n) {
  const s = String(v.m), X = s[n - 1], Y = +s[n], R = pwRound(v, n), bulat = -v.e < s.length - n;   // digit selepas digit ke-n terletak sebelum titik perpuluhan
  if (s.length <= n) return s.length === n ? [] : ['Tambah digit sifar di bahagian akhir perpuluhan supaya bilangan angka bererti mencukupi.', `Maka, ${pwN(v)} = ${pwN(R)} ${pwAB(n)}`];
  return [`Digit yang ingin dibundarkan ialah ${X}. Digit selepasnya ialah ${Y}.`, Y > 5 ? `${Y} &gt; 5, maka tambah 1 kepada ${X}.` : Y === 5 ? `5 = 5, maka tambah 1 kepada ${X}.` : `${Y} &lt; 5, maka digit ${X} tidak berubah.`,
    v.e >= 0 ? 'Gantikan digit-digit selepasnya dengan sifar.' : bulat ? 'Gantikan digit sebelum titik perpuluhan dengan sifar dan gugurkan digit selepas titik perpuluhan.' : 'Digit-digit selepasnya digugurkan.', `Maka, ${pwN(v)} = ${pwN(R)} ${pwAB(n)}`];
}

/* =================== rajah =================== */
const pwSegiFig = (p, l, w = 200, h = 120) => pwSvgWrap(380, h + 80, `<rect x="60" y="28" width="${w}" height="${h}" rx="3" style="fill:var(--tr);fill-opacity:.16;stroke:var(--tr)" stroke-width="3"/>` + pwT(60 + w / 2, h + 52, p, 'tx', 18) + pwT(72 + w, 28 + h / 2, l, 'tx', 18, 'start'), 'Segi empat tepat');
const pwPiS = (A, n) => `${A} × 10<tspan dy="-7" font-size="12">${fmt(n)}</tspan>`;
const pwPiT = (x, y, A, n, u, a = 'middle') => pwT(x, y, `${pwPiS(A, n)}<tspan dy="7"> ${u}</tspan>`, 'tx', 17, a);
function pwTigaFig(a, b, c, n) {   // PR = a (tapak), PQ dicari, QR = c; segi tiga bersudut tegak di P ikut nisbah sebenar
  const k = 190 / Math.max(a, b), w = a * k, h = b * k, x = 60, y = 30 + h;
  return pwSvgWrap(380, h + 86, `<path d="M${x} ${y}V${y - h}L${x + w} ${y}Z" style="fill:var(--gr);fill-opacity:.15;stroke:var(--gr)" stroke-width="3" stroke-linejoin="round"/><path d="M${x} ${y - 14}h14v14" fill="none" stroke="var(--tx)" stroke-width="2"/>` + pwT(x - 14, y + 6, 'P', 'tx', 18) + pwT(x - 14, y - h, 'Q', 'tx', 18) + pwT(x + w + 14, y + 6, 'R', 'tx', 18) + pwPiT(x + w / 2, y + 30, a, n, 'm') + pwPiT(x + w / 2 + 14, y - h / 2 - 10, c, n, 'm', 'start'), 'Segi tiga bersudut tegak PQR');
}
function pwJarakFig(nama, js) {   // jarak setiap planet dari Matahari (bukan ikut skala)
  const X = [150, 230, 320]; let s = `<circle cx="44" cy="70" r="30" style="fill:var(--am);fill-opacity:.5;stroke:var(--am)" stroke-width="2"/>` + pwT(44, 118, 'Matahari', 'tx', 15);
  X.forEach((x, i) => { s += `<circle cx="${x}" cy="70" r="${[12, 15, 22][i]}" style="fill:var(--tr);fill-opacity:.3;stroke:var(--tr)" stroke-width="2"/>` + pwT(x, 118, nama[i], 'tx', 15) + `<path d="M44 ${142 + i * 44}v10H${x}v-10" fill="none" stroke="var(--mu)" stroke-width="2"/>` + pwPiT((44 + x) / 2 + (i ? 0 : 6), 168 + i * 44, js[i].A, js[i].n, 'km'); });
  return pwSvgWrap(370, 290, s, 'Jarak planet dari Matahari');
}
const pwSferaFig = (A, n) => pwSvgWrap(300, 236, `<circle cx="150" cy="100" r="80" style="fill:var(--pa);fill-opacity:.25;stroke:var(--pa)" stroke-width="3"/><path d="M70 100V206M230 100V206" stroke="var(--mu)" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M74 194H226M82 188l-8 6 8 6M218 188l8 6-8 6" fill="none" stroke="var(--tx)" stroke-width="2"/>` + pwPiT(150, 218, A, n, 'km'), 'Planet berbentuk sfera');

const PW = {};
/* =================== 2.1 Angka Bererti =================== */
// a semua bukan sifar · b sifar di antara · c sifar sebelum digit bukan sifar pertama · d sifar di akhir perpuluhan · e integer bersifar di akhir
function pwABNum(r, kind) {
  const titik = (s, p) => (p >= s.length ? s : s.slice(0, p) + '.' + s.slice(p));
  let raw, place = null;
  if (kind === 'a') { const L = r.i(3, 5); raw = titik(pwDig(r, L, false), r.i(1, L)); }
  else if (kind === 'b') { let s; do { s = pwDig(r, r.i(4, 6), true); } while (!s.slice(1, -1).includes('0')); raw = titik(s, r.i(1, s.length)); }
  else if (kind === 'c') raw = '0.' + '0'.repeat(r.i(0, 3)) + pwDig(r, r.i(2, 4), true);
  else if (kind === 'd') { const c = pwDig(r, r.i(1, 3), true), z = '0'.repeat(r.i(1, 2)); if (r.f() < .35) raw = '0.0' + c + z; else { const p = r.i(1, c.length); raw = c.slice(0, p) + '.' + c.slice(p) + z; } }
  else { const z = r.i(2, 4); place = r.i(1, z); raw = pwDig(r, r.i(2, 3), true) + '0'.repeat(z); }
  return { raw, str: pwGrp(raw), place, k: pwCount(raw, place), kind, total: raw.replace('.', '').length };
}
const PWRULE = { a: 'Semua digit bukan sifar ialah angka bererti.', b: 'Digit sifar antara digit bukan sifar ialah angka bererti.', c: 'Digit sifar sebelum digit bukan sifar yang pertama bukan angka bererti.', d: 'Digit sifar di bahagian akhir perpuluhan ialah angka bererti.' };
PW.kira = (r, i) => {
  const d = pwABNum(r, pwPilih(['b', 'c', 'd', 'e', 'a'], r, i)), { str, place, k, kind } = d;
  const W = [kind === 'e' ? `Digit sifar selepas nilai tempat ${PWPLACE[place]} bukan angka bererti.` : PWRULE[kind]]; if (kind === 'd' && d.raw[0] === '0') W.push(PWRULE.c); if (kind === 'c' && d.raw.replace(/^0\.0*/, '').includes('0')) W.push(PWRULE.b);
  return pwQ(`Nyatakan bilangan angka bererti bagi ${str}${place ? ` jika tahap kejituan ialah ${PWPLACE[place]} terhampir` : ''}.`, `${k} angka bererti`, W.concat(`Angka bererti: ${pwSigDig(d.raw, place).join(', ')}`), '', pwSigTiles(str, place));
};
PW.pilih = r => {
  const o = pwCari(() => { const L = pwShuf(r, ['a', 'b', 'c', 'd']).map(k => pwABNum(r, k)); return { L, k: r.p(L).k }; }, o => o.L.filter(x => x.k === o.k).length === 1 && new Set(o.L.map(x => x.str)).size === 4);
  return pwQ(`Antara nombor berikut, yang manakah mempunyai ${o.k} angka bererti?<br>${o.L.map(x => x.str).join(', ')}`, o.L.find(x => x.k === o.k).str, o.L.map(x => `${x.str}: ${x.k} angka bererti`));
};
const pwBdOk = (v, n) => pwDropNZ(v, n) && pwLen(v.m) > n;
PW.bundarInt = r => { const o = pwCari(() => { const L = r.i(4, 6); return { v: pwV(+pwDig(r, L, true), 0), n: r.i(1, Math.min(3, L - 1)) }; }, o => pwBdOk(o.v, o.n)); return pwQ(`Bundarkan ${pwN(o.v)} kepada ${o.n} angka bererti.`, pwNB(o.v, o.n), pwBdKerja(o.v, o.n)); };
PW.bundarPer = (r, i) => {
  const j = pwPilih(['campur', 'kecil', 'campur', 'tambah', 'kecil'], r, i);
  if (j === 'tambah') { const [m, e, n] = r.p([[5, 0, 3], [59, -1, 3], [7, 0, 2], [24, -1, 4], [8, -1, 2], [36, 0, 4], [402, -2, 4], [6, -2, 3]]), v = pwV(m, e); return pwQ(`Nyatakan ${pwN(v)} betul kepada ${n} angka bererti.`, pwNB(v, n), pwBdKerja(v, n)); }
  const o = pwCari(() => { const L = r.i(3, 5); return { v: pwV(+pwDig(r, L, true), j === 'kecil' ? -(L + r.i(0, 2)) : -r.i(1, L - 1)), n: r.i(1, 3) }; }, o => pwBdOk(o.v, o.n)); return pwQ(`Bundarkan ${pwN(o.v)} kepada ${o.n} angka bererti.`, pwNB(o.v, o.n), pwBdKerja(o.v, o.n));
};
PW.jadualBundar = r => {
  const N = [pwCari(() => pwV(+pwDig(r, 5, true), 0), v => pwBdOk(v, 3)), pwCari(() => pwV(+pwDig(r, 5, true), -2), v => pwBdOk(v, 3)), pwCari(() => pwV(+pwDig(r, 4, true), -r.i(4, 5)), v => pwBdOk(v, 3))], k = ['Nombor', '3 angka bererti', '2 angka bererti', '1 angka bererti'];
  return pwQ('Lengkapkan jadual dengan membundarkan setiap nombor kepada bilangan angka bererti yang diberi.', N.map(v => `${pwN(v)}: ${[3, 2, 1].map(n => pwNB(v, n)).join('; ')}`).join('<br>'), N.map(v => `${pwN(v)}: digit ke-4 ialah ${String(v.m)[3]}, digit ke-3 ialah ${String(v.m)[2]} dan digit ke-2 ialah ${String(v.m)[1]}.`).concat('Bandingkan digit selepas digit yang ingin dibundarkan dengan 5.'), pwTbl(k, N.map(v => [pwN(v), '', '', ''])), pwTbl(k, N.map(v => [pwN(v), ...[3, 2, 1].map(n => pwNB(v, n))])));
};
PW.benar = (r, i) => {
  const j = pwPilih(['depan', 'antara', 'akhir', 'semua', 'pemegang'], r, i); let s, ok, sb;
  if (j === 'depan') { const d = pwABNum(r, 'c'); s = `${d.str} mempunyai ${d.total} angka bererti.`; ok = false; sb = `${PWRULE.c} ${d.str} mempunyai ${d.k} angka bererti.`; }
  else if (j === 'antara') { const d = pwABNum(r, 'b'); s = `${d.str} mempunyai ${d.k} angka bererti.`; ok = true; sb = PWRULE.b; }
  else if (j === 'akhir') { let d; do d = pwABNum(r, 'd'); while (d.raw[0] === '0'); const z = d.raw.length - d.raw.replace(/0+$/, '').length; s = `${d.str} mempunyai ${d.k - z} angka bererti.`; ok = false; sb = `${PWRULE.d} ${d.str} mempunyai ${d.k} angka bererti.`; }
  else if (j === 'semua') { const d = pwABNum(r, 'a'), e = pwGrp(d.raw.includes('.') ? d.raw + '0' : d.raw + '.0'); s = `${d.str} dan ${e} mempunyai bilangan angka bererti yang sama.`; ok = false; sb = `${d.str} mempunyai ${d.k} angka bererti manakala ${e} mempunyai ${pwCount(e.replace(/\u00a0/g, ''))} angka bererti.`; }
  else { const n = r.i(1, 2), v = pwCari(() => pwV(+pwDig(r, 4, true), 0), v => pwBdOk(v, n) && pwRound(v, n).e === 4 - n), R = pwRound(v, n); s = `${pwN(v)} dibundarkan kepada ${n} angka bererti ialah ${R.m}.`; ok = false; sb = `Digit sebelum titik perpuluhan mesti digantikan dengan sifar. Jawapan yang betul ialah ${pwN(R)}.`; }
  return pwQ(`Tentukan sama ada pernyataan berikut benar atau palsu. Berikan sebab untuk jawapan anda.<br>${s}`, `${ok ? 'Benar' : 'Palsu'}. ${sb}`, [sb]);
};
/* ---------- sederhana ---------- */
PW.operasi = (r, i) => {
  const j = pwPilih(['×+', '÷−', '−×', '+÷', '×÷'], r, i), d = (L, t) => pwV(+pwDig(r, L, true), -t);
  const o = pwCari(() => {
    const a = d(3, r.i(1, 2)), b = d(2, 1), c = d(r.i(2, 3), r.i(1, 2)), n = r.i(2, 4), S = pwN; let E, W, A, B, Z = v => pwNorm(v);
    if (j === '×+') { const p = Z(pwMul(a, b)); A = pwAdd(p, c); E = `${S(a)} × ${S(b)} + ${S(c)}`; W = [`${S(a)} × ${S(b)} = ${S(p)}`, `${S(p)} + ${S(c)} = ${S(Z(A))}`]; }
    else if (j === '−×') { const p = Z(pwMul(b, c)); A = pwSubV(a, p); E = `${S(a)} − ${S(b)} × ${S(c)}`; W = [`${S(b)} × ${S(c)} = ${S(p)}`, `${S(a)} − ${S(p)} = ${A.m > 0 ? S(Z(A)) : ''}`]; }
    else {
      if (j === '×÷') { const p = Z(pwMul(a, b)); A = p; B = c; E = `${S(a)} × ${S(b)} ÷ ${S(c)}`; W = [`${S(a)} × ${S(b)} = ${S(p)}`]; }
      else { const [x, y, z, t] = j === '÷−' ? [a, b, c, -1] : [c, b, a, 1], P = pwMul(z, y); A = t > 0 ? pwAdd(x, P) : pwSubV(x, P); B = y; E = t > 0 ? `${S(z)} + ${S(x)} ÷ ${S(y)}` : `${S(x)} ÷ ${S(y)} − ${S(z)}`; W = [`${S(x)} ÷ ${S(y)} = ${A.m > 0 ? S(Z(pwBagi(x, y, 7))) : ''}…`]; }
      if (A.m <= 0) return null; const t = pwBagi(A, B, 7); if (j !== '×÷') W.push(`${E} = ${S(Z(t))}…`); else W.push(`${S(A)} ÷ ${S(B)} = ${S(Z(t))}…`); return { E, W, n, h: pwBagi(A, B, n), t, tepat: pwLen(Z(t).m) < 7 || pwNorm(t).m !== t.m };
    }
    if (A.m <= 0) return null; A = Z(A); return pwBdOk(A, n) ? { E, W, n, h: pwRound(A, n), t: A } : null;
  }, o => o && !o.tepat && pwSfn(o.h) >= 0 && pwSfn(o.h) <= 2 && (pwLen(o.t.m) < 7 || !/^(9999|0000|5000|4999)/.test(String(o.t.m).slice(o.n))) && !/0\.0/.test(o.E));
  const pj = x => x.replace(/(\d\.)([\d\u00a0]+)…/g, (m, a, b) => a + b.replace(/\u00a0/g, '').slice(0, 4) + '…');
  return pwQ(`Hitung nilai bagi ${o.E}. Berikan jawapan betul kepada ${o.n} angka bererti.`, pwN(o.h), o.W.map(pj).concat(`Maka, ${o.E} = ${pwN(o.h)} ${pwAB(o.n)}`));
};
PW.silap = (r, i) => {
  const N = r.p(PWNM), j = pwPilih(['sifar', 'tambah', 'depan', 'betul', 'akhir'], r, i); let v, n, W, sb, ok = false;
  if (j === 'sifar') { n = r.i(1, 2); v = pwCari(() => pwV(+pwDig(r, r.i(4, 5), true), 0), v => pwBdOk(v, n) && pwRound(v, n).e === pwLen(v.m) - n); W = '' + pwRound(v, n).m; sb = 'Digit-digit selepas digit yang dibundarkan terletak sebelum titik perpuluhan dan mesti digantikan dengan sifar.'; }
  else if (j === 'tambah') { n = r.i(2, 3); v = pwCari(() => pwV(+pwDig(r, 5, true), -r.i(1, 3)), v => pwBdOk(v, n) && +String(v.m)[n] >= 5 && String(v.m)[n - 1] !== '0'); W = pwN(pwTrunc(v, n)); sb = `Digit selepas ${String(v.m)[n - 1]} ialah ${String(v.m)[n]}, maka 1 mesti ditambah kepada ${String(v.m)[n - 1]}.`; }
  else if (j === 'depan') { n = 2; v = pwCari(() => pwV(+pwDig(r, 3, true), -4), v => pwBdOk(v, 2) && pwRound(v, 1).m < 10); W = pwN(pwRound(v, 1)); sb = `${PWRULE.c} ${W} hanya mempunyai 1 angka bererti.`; }
  else if (j === 'akhir') { n = r.i(2, 3); v = pwCari(() => pwV(+pwDig(r, n + 1, true), -n), v => pwRound(v, n).m % 10 === 0 && pwRound(v, n).e < 0 && pwBdOk(v, n)); W = pwNx(pwRound(v, n)); sb = `Digit sifar di bahagian akhir perpuluhan mesti ditulis supaya nombor itu mempunyai ${n} angka bererti.`; }
  else { n = 2; ok = true; v = pwCari(() => pwV(+pwDig(r, 4, true), -r.i(4, 6)), v => pwBdOk(v, 2)); W = pwNB(v, 2); const Y = +String(v.m)[2]; sb = `Digit selepas ${String(v.m)[1]} ialah ${Y}, maka ${Y >= 5 ? `1 ditambah kepada ${String(v.m)[1]}` : `digit ${String(v.m)[1]} tidak berubah`}.`; }
  const J = pwNB(v, n); return pwQ(`${N} membundarkan ${pwN(v)} kepada ${n} angka bererti dan mendapat ${W}.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, ok ? `Betul. ${sb}` : `Tidak betul. ${sb}<br>Jawapan yang betul ialah ${J}.`, pwBdKerja(v, n));
};
PW.kelas = r => {
  const o = pwCari(() => [['a', 'b', 'c', 'd', 'c', 'd']].map(k => pwShuf(r, k).map(x => pwABNum(r, x)))[0], L => [2, 3, 4].every(k => L.filter(x => x.k === k).length === 2) && new Set(L.map(x => x.str)).size === 6), h = [2, 3, 4].map(k => `${k} angka bererti`), g = [2, 3, 4].map(k => o.filter(x => x.k === k).map(x => x.str));
  return pwQ(`Kelaskan nombor berikut mengikut bilangan angka bererti.<br>${o.map(x => x.str).join(', ')}`, h.map((k, i) => `${k}: ${pwDan(g[i])}`).join('<br>'), [PWRULE.c, PWRULE.b, PWRULE.d], pwTbl(h, [['&nbsp;', '', ''], ['&nbsp;', '', '']]), pwTbl(h, [0, 1].map(i => g.map(x => x[i]))));
};
PW.kejituan = r => {
  const [s, u, V] = r.p([['Bilangan penonton yang menyaksikan satu perlawanan bola sepak', 'orang', [24000, 35000, 41000, 62000]], ['Bilangan pengunjung Zoo Negara dalam satu bulan', 'orang', [48000, 53000, 67000]], ['Jumlah jarak yang dilalui oleh sebuah teksi dalam setahun', 'km', [52000, 64000, 71000]], ['Bilangan naskhah buku yang dicetak oleh sebuah syarikat', 'naskhah', [18000, 26000, 75000]]]), v = r.p(V), N = pwGrp('' + v), t = pwShuf(r, [1, 2, 3]).slice(0, 2);
  return pwQ(pwJ(`${s} ialah ${N} ${u}. Nyatakan bilangan angka bererti bagi ${N} jika tahap kejituan ialah`, `${PWPLACE[t[0]]} terhampir,`, `${PWPLACE[t[1]]} terhampir.`), pwA(...t.map(k => `${5 - k} angka bererti`)), t.map(k => `Tahap kejituan ${PWPLACE[k]} terhampir: angka bererti ialah ${pwSigDig('' + v, k).join(', ')}.`));
};
PW.luas = (r, i) => {
  const [nm, u, P, L] = pwPilih([['sekeping jubin', 'cm', [30, 60], [20, 30]], ['sebuah bilik', 'm', [4, 9], [3, 5]], ['sekeping kad jemputan', 'cm', [14, 21], [9, 13]], ['sebidang tanah', 'm', [28, 60], [15, 27]]], r, i);
  const o = pwCari(() => { const p = pwV(r.i(P[0] * 10, P[1] * 10), -1), l = pwV(r.i(L[0] * 10, L[1] * 10), -1), A = pwNorm(pwMul(p, l)); return { p, l, A, n: r.i(2, 3) }; }, o => o.p.m % 10 && o.l.m % 10 && o.p.m > o.l.m * 1.2 && o.p.m < o.l.m * 2.4 && pwBdOk(o.A, o.n)), k = 200 / o.p.m;
  return pwQ(`Gambar rajah menunjukkan ${nm} yang berbentuk segi empat tepat. Hitung luas, dalam ${u}², ${nm.replace(/^(sekeping|sebuah|sebidang) /, '')} itu. Berikan jawapan betul kepada ${o.n} angka bererti.`, `${pwNB(o.A, o.n)} ${u}²`, [`Luas = ${pwN(o.p)} × ${pwN(o.l)}`, `= ${pwN(o.A)} ${u}²`, `= ${pwNB(o.A, o.n)} ${u}² ${pwAB(o.n)}`], pwSegiFig(`${pwN(o.p)} ${u}`, `${pwN(o.l)} ${u}`, 200, Math.round(o.l.m * k)));
};
/* ---------- sukar ---------- */
PW.digit = r => {
  const o = pwCari(() => { const s = pwDig(r, r.i(4, 5), true), t = r.p([0, 0, 2]), n = r.i(1, 2), v = pwV(+s, -t); return { s, t, n, v }; }, o => pwBdOk(o.v, o.n) && !/[09]/.test(o.s[o.n - 1]) && !(o.n === 1 && o.s[0] === '1')), R = pwRound(o.v, o.n), k = pwI('k');
  const tulis = d => { const x = o.s.slice(0, o.n) + d + o.s.slice(o.n + 1); return pwN(pwV(+x, -o.t)); }, L = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => pwN(pwRound(pwR(tulis(d).replace(/\u00a0/g, '')), o.n)) === pwN(R)), pos = tulis(0), ds = o.n; let z = -1, c = 0; for (z = 0; z < pos.length; z++) if (/\d/.test(pos[z])) { if (c === ds) break; c++; }
  const E = pos.slice(0, z) + k + pos.slice(z + 1), naik = +o.s[o.n] >= 5;
  return pwQ(`Apabila ${E} dibundarkan kepada ${o.n} angka bererti, jawapannya ialah ${pwN(R)}. ${k} ialah satu digit.<br>Senaraikan semua nilai ${k} yang mungkin.`, pwDan(L), [`Digit yang dibundarkan ialah ${o.s[o.n - 1]} dan digit selepasnya ialah ${k}.`, naik ? `Digit ${o.s[o.n - 1]} menjadi ${+o.s[o.n - 1] + 1}, maka ${k} ialah 5 atau lebih.` : `Digit ${o.s[o.n - 1]} tidak berubah, maka ${k} kurang daripada 5.`, `Maka, nilai ${k} yang mungkin ialah ${pwDan(L)}.`]);
};
PW.bina = r => {
  const n = 2, L = r.i(4, 5), q = pwCari(() => +pwDig(r, 2, false), q => q > 10), e = r.p([-4, -3, -2, -1, 1]), R = pwV(q, e), p = 10 ** (L - n), lo = q * p - p / 2, hi = q * p + p / 2 - 1, F = m => pwN(pwV(m, e - (L - n))), a = lo + (lo % 10 ? 0 : 1), b = hi;
  return pwQ(`Tulis dua nombor yang mempunyai ${L} angka bererti dan menjadi ${pwN(R)} apabila dibundarkan kepada 2 angka bererti.`, `Contoh jawapan: ${F(a)} dan ${F(b)}<br>Terima mana-mana nombor dengan ${L} angka bererti dari ${F(lo)} hingga ${F(hi)}.`, [`Nombor itu boleh dibundarkan ke bawah atau ke atas untuk mendapat ${pwN(R)}.`, `Nombor terkecil dengan ${L} angka bererti ialah ${F(lo)}.`, `Nombor terbesar dengan ${L} angka bererti ialah ${F(hi)}.`, `Pilih dua nombor dari ${F(lo)} hingga ${F(hi)}.`]);
};
const pwRM = v => { const [a, b] = pwRaw(v.m, v.e).split('.'); return 'RM' + pwGrp(a) + (b ? '.' + (b + '00').slice(0, 2) : ''); };
const PWK1 = [
  r => { const [s, u, V, n] = r.p([['Bilangan penonton di sebuah stadium', 'orang', 18500, 3], ['Bilangan peserta larian amal di Putrajaya', 'orang', 4700, 2], ['Bilangan pelawat ke sebuah muzium pada tahun lalu', 'orang', 236000, 3], ['Bilangan pokok durian di sebuah ladang', 'batang', 1300, 2]]), p = 10 ** (pwLen(V) - n), a = V - p / 2, b = V + p / 2 - 1, G = x => pwGrp('' + x); return [pwJ(`${s} ialah ${G(V)} ${u} apabila dibundarkan kepada ${n} angka bererti.`, `Hitung bilangan minimum yang mungkin.`, `Hitung bilangan maksimum yang mungkin.`), pwA(`${G(a)} ${u}`, `${G(b)} ${u}`), [`Bilangan itu dibundarkan kepada ${PWPLACE[Math.log10(p)]} terhampir.`, `(a) ${G(a)} ialah integer terkecil yang menjadi ${G(V)} apabila dibundarkan.`, `(b) ${G(b + 1)} dibundarkan menjadi ${G(V + p)}. Maka, integer terbesar ialah ${G(b)}.`]]; },
  r => { const [N, k, h, b] = r.p([['Puan Tan', 30, 7.85, 'langsir'], ['Puan Zaiton', 40, 5.9, 'sarung kusyen'], ['Puan Letchumi', 20, 8.75, 'baju koir'], ['Encik Rosli', 50, 6.8, 'bendera']]), H = pwV(Math.round(h * 100), -2), R = pwRound(H, 1), j = pwNorm(pwMul(R, pwV(k, 0))), t = pwMul(H, pwV(k, 0)); return [pwJ(`${N} ingin membeli ${k} m kain yang berharga ${pwRM(H)} semeter untuk menjahit ${b}.`, `Anggarkan jumlah harga kain itu dengan membundarkan harga semeter kepada 1 angka bererti.`, `${N} membawa ${pwRM(j)}. Adakah wang itu mencukupi? Berikan sebab untuk jawapan anda.`), pwA(pwRM(j), `Ya. Harga sebenar ialah ${pwRM(t)}, iaitu kurang daripada ${pwRM(j)}.`), [`(a) ${pwRM(H)} ≈ ${pwRM(R)} ${pwAB(1)}`, `Anggaran jumlah harga = ${k} × ${pwRM(R)} = ${pwRM(j)}`, `(b) Harga semeter telah dibundarkan ke atas. Maka, anggaran itu lebih daripada harga sebenar.`, `Harga sebenar = ${k} × ${pwRM(H)} = ${pwRM(t)}`]]; },
  r => { const [N, a, b, c, L] = r.p([['Encik Hisham', 'Ipoh', 'Kuala Lumpur', 'Tapah', [[205, 2, 24], [58, 0, 45], [147, 1, 50]]], ['Puan Mages', 'Seremban', 'Johor Bahru', 'Yong Peng', [[268, 2, 50], [176, 1, 48], [92, 1, 10]]], ['Encik Goh', 'Alor Setar', 'Taiping', 'Sungai Petani', [[172, 1, 55], [66, 0, 50], [106, 1, 20]]]]), v = L.map(([d, j, m]) => pwBagi(pwV(d * 60, 0), pwV(j * 60 + m, 0), 3)), g = [[a, b], [a, c], [c, b]], M = ([, j, m]) => `${j ? `${j} jam ` : ''}${m} minit`, S = v.map(pwN), mx = v.map(x => x.m * 10 ** x.e); return [pwJ(`${N} memandu kereta dari ${a} ke ${b} tanpa berhenti. Pada hari yang lain, dia memandu melalui laluan yang sama tetapi berhenti di ${c}. Jadual menunjukkan jarak dan masa perjalanannya.`, `Hitung laju purata, dalam km/j, bagi setiap perjalanan. Berikan jawapan betul kepada tiga angka bererti.`, `Perjalanan yang manakah mempunyai laju purata paling tinggi?`), pwA(g.map((x, i) => `${x[0]} ke ${x[1]}: ${S[i]} km/j`).join('<br>'), g[mx.indexOf(Math.max(...mx))].join(' ke ')), ['Laju purata = jarak ÷ masa'].concat(L.map((x, i) => `${g[i].join(' ke ')}: ${x[0]} ÷ ${fr(x[1] * 60 + x[2], 60)} = ${S[i]} km/j ${pwAB(3)}`)), pwTbl(['Perjalanan', 'Jarak (km)', 'Masa'], L.map((x, i) => [g[i].join(' ke '), x[0], M(x)]))]; },
  r => { const [N, M, s, w] = r.p([['Mei Xin', 'Hakim', '14.5', '14.50'], ['Aina', 'Suresh', '8.2', '8.20'], ['Wei Jie', 'Nurin', '12.6', '12.60'], ['Kavitha', 'Danial', '9.4', '9.40']]); return [pwJ(`${N} dan ${M} mengukur panjang sebatang pensel yang sama. Ukuran ${N} ialah ${s} cm manakala ukuran ${M} ialah ${w} cm.`, 'Nyatakan bilangan angka bererti bagi setiap ukuran.', 'Ukuran siapakah lebih jitu? Berikan sebab untuk jawapan anda.'), pwA(`${s} cm: ${pwCount(s)} angka bererti<br>${w} cm: ${pwCount(w)} angka bererti`, `Ukuran ${M}. Ukuran itu mempunyai lebih banyak angka bererti.`), [PWRULE.d, `${s} betul kepada persepuluh terhampir manakala ${w} betul kepada perseratus terhampir.`, 'Lebih banyak angka bererti menunjukkan tahap kejituan yang lebih tinggi.']]; },
  r => { const [N, L] = r.p([['Pak Mat', [2.35, 1.86, 2.74, 3.18]], ['Mak Timah', [1.94, 2.67, 2.38, 1.79]], ['Uncle Lim', [3.26, 2.85, 1.97, 2.49]], ['Encik Muniandy', [2.16, 3.42, 2.58, 1.93]]]), J = L.reduce((s, x) => s + Math.round(x * 100), 0), h = r.p([28, 32, 35]), T = pwV(J, -2), A = pwNorm(pwV(J * 25, -4)), b = pwNorm(pwMul(T, pwV(h, 0))); return [pwJ(`${N} menjual empat biji durian yang jisimnya ${pwDan(L.map(x => `${x.toFixed(2)} kg`))}.`, 'Hitung min jisim sebiji durian. Berikan jawapan betul kepada dua angka bererti.', `Jika harga sekilogram durian ialah RM${h}, hitung jumlah harga keempat-empat biji durian itu. Berikan jawapan betul kepada RM yang terdekat.`), pwA(`${pwNB(A, 2)} kg`, `RM${pwGrp('' + Math.floor(J * h / 100 + .5))}`), [`(a) Jumlah jisim = ${L.map(x => x.toFixed(2)).join(' + ')} = ${pwN(T)} kg`, `Min = ${pwN(T)} ÷ 4 = ${pwN(A)} kg`, `= ${pwNB(A, 2)} kg ${pwAB(2)}`, `(b) ${pwN(T)} × RM${h} = ${pwRM(b)}`, `= RM${pwGrp('' + Math.floor(J * h / 100 + .5))} (RM terdekat)`]]; },
  r => { const [N, d, l, h] = r.p([['Cikgu Farah', 463, 36.8, 2.05], ['Encik Azlan', 528, 41.7, 2.05], ['Puan Chew', 387, 29.4, 2.05], ['Encik Raj', 612, 47.5, 2.05]]), P = pwV(Math.round(l * 10), -1), k = pwBagi(pwV(d, 0), P, 3), c = pwMul(P, pwV(205, -2)), C = pwBagi(pwMul(c, pwV(100, 0)), pwV(d, 0), 3); return [pwJ(`Kereta ${N} menggunakan ${pwN(P)} liter petrol untuk perjalanan sejauh ${d} km. Harga seliter petrol ialah RM2.05.`, 'Hitung jarak, dalam km, yang dilalui oleh kereta itu bagi setiap liter petrol. Berikan jawapan betul kepada tiga angka bererti.', 'Hitung kos petrol, dalam sen, bagi setiap kilometer. Berikan jawapan betul kepada tiga angka bererti.'), pwA(`${pwN(k)} km`, `${pwN(C)} sen`), [`(a) ${d} ÷ ${pwN(P)} = ${pwN(k)} ${pwAB(3)}`, `(b) Jumlah kos petrol = ${pwN(P)} × 205 sen = ${pwN(pwNorm(pwMul(c, pwV(100, 0))))} sen`, `Kos sekilometer = ${pwN(pwNorm(pwMul(c, pwV(100, 0))))} ÷ ${d} = ${pwN(C)} sen ${pwAB(3)}`]]; }
];
PW.k21 = (r, i) => pwQ(...pwPilih(PWK1, r, i)(r));

/* =================== 2.2 Bentuk Piawai =================== */
const pwBesar = r => pwCari(() => pwV(+pwDig(r, r.i(1, 4), true), r.i(-2, 6)), v => pwSfn(v) >= 1 && pwSfn(v) <= 8 && !(v.e < 0 && pwLen(v.m) + v.e < 2));
const pwKecil = r => { const L = r.i(1, 4); return pwV(+pwDig(r, L, true), -r.i(1, 5) - (L - 1)); };
const pwAn = (r, L, n) => pwV(+pwDig(r, L, true), n - (L - 1));   // A × 10^n dengan A berdigit L
/* ---------- mudah ---------- */
const pwTukar = v => { const F = pwSF(v); return F.n >= 0 ? [`${pwN(v)} = ${F.A} × ${pwGrp('' + 10 ** F.n)}`, `= ${F.s}`] : [`${pwN(v)} = ${F.A} × ${fr(1, pwGrp('' + 10 ** -F.n))}`, `= ${F.s}`]; };
PW.tulis = (r, i) => { const v = (i == null ? r.i(0, 1) : i % 2) ? pwKecil(r) : pwBesar(r); return pwQ(`Tulis ${pwN(v)} dalam bentuk piawai.`, pwS(v), pwTukar(v)); };
PW.tunggal = (r, i) => { const n = (i == null ? r.i(0, 1) : i % 2) ? -r.i(1, 5) : r.i(1, 6), v = pwAn(r, r.i(2, 4), n), F = pwSF(v); return pwQ(`Tulis ${F.s} sebagai nombor tunggal.`, pwN(v), [`${F.s} = ${F.A} × ${n > 0 ? pwGrp('' + 10 ** n) : fr(1, pwGrp('' + 10 ** -n))}`, `= ${pwN(v)}`]); };
const PWUNIT = [['terabait', 'bait', 12], ['gigabait', 'bait', 9], ['megabait', 'bait', 6], ['megawatt', 'watt', 6], ['kilometer', 'meter', 3], ['kilogram', 'gram', 3], ['gigaliter', 'liter', 9], ['milimeter', 'meter', -3], ['mikrometer', 'meter', -6], ['nanometer', 'meter', -9], ['mikrogram', 'gram', -6], ['milisaat', 'saat', -3], ['pikometer', 'meter', -12]];
PW.unit = (r, i) => {
  const [a, b, n] = r.p(PWUNIT.filter(x => (i == null ? true : i % 2 ? x[2] < 0 : x[2] > 0))), v = pwCari(() => pwV(+pwDig(r, r.i(2, 3), true), r.p([-3, -2, 0, 0, 1])), v => pwSfn(v) !== 0 && pwSfn(v) + n !== 0), F = pwSF(v), J = pwS(pwMul(v, pwV(1, n)));
  return pwQ(`Tukarkan ${pwN(v)} ${a} kepada ${b}. Nyatakan jawapan dalam bentuk piawai.`, `${J} ${b}`, [`${pwN(v)} ${a} = ${pwN(v)} × ${pwSup(n)} ${b}`, `= (${F.s}) × ${pwSup(n)} ${b}`, `= ${F.A} × 10<sup>${pwExp(F.n, '+', n)}</sup> ${b}`, `= ${J} ${b}`]);
};
PW.kenal = r => {
  const n = () => r.p([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]), A = () => pwN(pwV(+pwDig(r, 2, false), -1)), p = pwE(A(), n()), L = pwShuf(r, [[p, 1], [pwE(r.i(11, 98), n()), 0, 'lebih daripada 10'], [pwE('0.' + r.i(12, 98), n()), 0, 'kurang daripada 1'], [`${A()} × ${r.i(2, 9)}<sup>${r.i(2, 6)}</sup>`, 0, 'asas']]);
  return pwQ(`Antara berikut, yang manakah ditulis dalam bentuk piawai? Berikan sebab untuk jawapan anda.<br>${L.map((x, i) => `${'PQRS'[i]}: ${x[0]}`).join('<br>')}`, `${'PQRS'[L.findIndex(x => x[1])]}, iaitu ${p}. Nombor ini ditulis dalam bentuk ${pwI('A')} × 10<sup>${pwI('n')}</sup> dengan 1 ≤ ${pwI('A')} &lt; 10 dan ${pwI('n')} ialah integer.`, L.map((x, i) => `${'PQRS'[i]}: ${x[1] ? 'bentuk piawai' : x[2] === 'asas' ? 'bukan bentuk piawai kerana asasnya bukan 10' : `bukan bentuk piawai kerana nilai ${pwI('A')} ${x[2]}`}`));
};
PW.laras = r => { const n = r.p([-7, -6, -5, -4, -3, 3, 4, 5, 6, 7]), k = r.p([1, 2, -1, -2]), v = pwV(+pwDig(r, r.i(2, 3), false), 0), F = pwSF(v), B = pwN(pwV(v.m, -(pwLen(v.m) - 1) + k)), E = pwE(B, n); return pwQ(`Tulis ${E} dalam bentuk piawai.`, pwE(F.A, n + k), [`${B} = ${pwE(F.A, k)}`, `${E} = ${F.A} × 10<sup>${pwExp(k, '+', n)}</sup>`, `= ${pwE(F.A, n + k)}`]); };
// dua nombor untuk operasi tambah dan tolak; z = beza indeks
function pwDua(r, z, op) { return pwCari(() => { const n = r.p([-6, -5, -4, -3, 3, 4, 5, 6, 7]), a = pwAn(r, r.i(2, 3), n), b = pwAn(r, r.i(2, 3), n - z), o = pwAddWork(a, b, op); return Object.assign(o, { a, b, E: `${pwS(a)} ${op} ${pwS(b)}` }); }, o => o.res.m > 0 && pwLen(pwNorm(o.res).m) >= 2); }
const pwNil = (o, i) => pwQ(`Hitung nilai bagi ${o.E}.<br>Nyatakan jawapan dalam bentuk piawai.`, pwS(o.res), o.work);
PW.indeksSama = (r, i) => pwNil(pwDua(r, 0, pwPilih(['+', '−', '+'], r, i)));
const pwDarab = (r, L = 2) => pwCari(() => { const a = pwAn(r, r.i(1, L), r.p([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6])), b = pwAn(r, r.i(1, 2), r.p([-6, -5, -4, -3, 3, 4, 5, 6])); return { E: `(${pwS(a)}) × (${pwS(b)})`, res: pwMul(a, b), work: pwMulWork(a, b).slice(1), a, b }; }, o => o.a.m > 1 && o.b.m > 1);
const pwBahagi = (r, kecil) => pwCari(() => { const b = pwAn(r, r.i(1, 2), r.p([-6, -5, -4, -3, 2, 3, 4, 5])), q = pwAn(r, r.i(1, 2), r.p([-5, -4, -3, 2, 3, 4, 5])), a = pwMul(b, q); return { a, b, E: `(${pwS(a)}) ÷ (${pwS(b)})`, res: q, work: pwDivWork(a, b, q).slice(1) }; }, o => o.b.m > 1 && pwLen(pwNorm(o.a).m) <= 3 && (pwNorm(o.a).m / 10 ** pwLen(pwNorm(o.a).m) < pwNorm(o.b).m / 10 ** pwLen(pwNorm(o.b).m)) === !!kecil);
PW.darab = r => pwNil(pwCari(() => pwDarab(r), o => pwNorm(o.a).m * pwNorm(o.b).m < 10 ** (pwLen(pwNorm(o.a).m) + pwLen(pwNorm(o.b).m) - 1)));
PW.bahagi = r => pwNil(pwBahagi(r, 0));
/* ---------- sederhana ---------- */
PW.indeksBeza = (r, i) => pwNil(pwDua(r, r.i(1, 2), pwPilih(['+', '−'], r, i)));
PW.darabBahagi = (r, i) => pwNil((i == null ? r.i(0, 1) : i % 2) ? pwBahagi(r, 1) : pwCari(() => pwDarab(r, 3), o => pwNorm(o.a).m * pwNorm(o.b).m >= 10 ** (pwLen(pwNorm(o.a).m) + pwLen(pwNorm(o.b).m) - 1)));
PW.langkah = (r, i) => {
  const op = pwPilih(['+', '−'], r, i), z = r.i(1, 3), o = pwDua(r, z, op), A = pwSF(o.a), B = pwSF(o.b), n = A.n, t = pwNx(pwV(pwNorm(o.b).m, pwNorm(o.b).e - n)), R = pwNx(pwV(pwNorm(o.res).m, pwNorm(o.res).e - n)), [p, q, s] = ['p', 'q', 'r'].map(pwI);
  if (pwSfn(o.res) !== n) return PW.langkah(r, i);
  return pwQ(`Berikut ialah langkah penyelesaian bagi ${o.E}. Cari nilai ${p}, ${q} dan ${s}.<br>= ${A.s} ${op} ${B.A} × 10<sup>${p}</sup> × ${pwSup(n)}<br>= (${A.A} ${op} ${q}) × ${pwSup(n)}<br>= ${s} × ${pwSup(n)}`, `${p} = ${fmt(-z)}, ${q} = ${t}, ${s} = ${R}`, [`${pwSup(B.n)} = ${pwSup(-z)} × ${pwSup(n)}, maka ${p} = ${fmt(-z)}`, `${pwE(B.A, -z)} = ${t}, maka ${q} = ${t}`, `${A.A} ${op} ${t} = ${R}, maka ${s} = ${R}`]);
};
PW.abPiawai = (r, i) => { const n = r.i(2, 3), L = n + r.i(1, 2), v = pwCari(() => pwV(+pwDig(r, L, true), (i == null ? r.i(0, 1) : i % 2) ? -(L + r.i(1, 4)) : r.i(0, 3)), v => pwBdOk(v, n)); return pwQ(`Tulis ${pwN(v)} dalam bentuk piawai, betul kepada ${n} angka bererti.`, pwSB(v, n), [`${pwN(v)} = ${pwNB(v, n)} ${pwAB(n)}`, `= ${pwSB(v, n)}`]); };
PW.mn = (r, i) => {
  const j = pwPilih(['darab', 'tambah', 'bahagi', 'kuasa'], r, i), m = pwI('m'), n = pwI('n');
  const o = pwCari(() => { const x = r.i(3, 5), a = pwAn(r, 2, x), b = pwAn(r, j === 'kuasa' ? 2 : 3, x + 1), k = r.i(2, 5); let E, W, h, t;
    if (j === 'darab') { t = pwMul(pwMul(a, b), pwV(k, 0)); E = `${k}${m}${n}`; W = [`${E} = ${k} × (${pwS(a)}) × (${pwS(b)})`]; }
    else if (j === 'tambah') { t = pwAdd(a, b); E = `${m} + ${n}`; W = [`${E} = ${pwS(a)} + ${pwS(b)}`, `= ${pwE(pwNx(pwV(a.m, a.e - x - 1)), x + 1)} + ${pwS(b)}`]; }
    else if (j === 'kuasa') { t = pwAdd(pwMul(a, a), pwMul(b, b)); E = `${m}² + ${n}²`; W = [`${E} = (${pwS(a)})² + (${pwS(b)})²`, `= ${pwS(pwMul(a, a))} + ${pwS(pwMul(b, b))}`]; }
    else { h = pwBagi(pwMul(a, pwV(k, 0)), pwMul(b, pwV(2, 0)), 3); E = fr(k + m, '2' + n); W = [`${E} = ${fr(`${k} × ${pwS(a)}`, `2 × ${pwS(b)}`)}`, `= ${fr(pwS(pwMul(a, pwV(k, 0))), pwS(pwMul(b, pwV(2, 0))))}`]; if (k % 2 === 0) return null; }
    if (t) { t = pwNorm(t); if (!pwBdOk(t, 3)) return null; h = pwRound(t, 3); if (pwLen(t.m) <= 5) W.push(`= ${pwS(t)}`); } return { a, b, E, W, h }; }, o => o);
  return pwQ(`Diberi ${m} = ${pwS(o.a)} dan ${n} = ${pwS(o.b)}. Hitung nilai bagi ${o.E}.<br>Nyatakan jawapan dalam bentuk piawai, betul kepada tiga angka bererti.`, pwSF(o.h, true).s, o.W.concat(`= ${pwSF(o.h, true).s} ${pwAB(3)}`));
};
PW.unit2 = r => {
  const N = { tera: 12, giga: 9, mega: 6, kilo: 3, mili: -3, mikro: -6, nano: -9 }, [u, a, b] = r.p([['meter', 'mili', 'mikro'], ['meter', 'kilo', 'mili'], ['meter', 'mikro', 'nano'], ['gram', 'kilo', 'mikro'], ['bait', 'tera', 'mega'], ['bait', 'giga', 'kilo'], ['watt', 'giga', 'kilo'], ['gram', 'mili', 'mikro'], ['meter', 'mili', 'nano']]), k = r.i(2, 9), z = N[a] - N[b];
  return pwQ(`Diberi 1 ${a}${u} = ${pwSup(N[a])} ${u} dan 1 ${b}${u} = ${pwSup(N[b])} ${u}.<br>Hitung nilai ${k} ${a}${u} dalam unit ${b}${u}. Nyatakan jawapan dalam bentuk piawai.`, `${pwE(k, z)} ${b}${u}`, [`${k} ${a}${u} = ${pwE(k, N[a])} ${u}`, `= ${fr(pwE(k, N[a]), pwSup(N[b]))} ${b}${u}`, `= ${k} × 10<sup>${pwExp(N[a], '−', N[b])}</sup> ${b}${u}`, `= ${pwE(k, z)} ${b}${u}`]);
};
PW.susun = r => {
  const n = r.p([-5, -4, 3, 4, 5]), L = pwCari(() => [pwAn(r, 2, n), pwAn(r, 2, n + 1), pwAn(r, 3, n), pwAn(r, 2, n - 1)], L => L.every((a, i) => L.every((b, j) => i === j || pwCmp(a, b) !== 0)) && L[0].m % 10 && L[1].m < 60), S = pwShuf(r, L), T = S.slice().sort(pwCmp);
  return pwQ(`Susun nombor berikut mengikut tertib menaik.<br>${S.map(v => pwS(v)).join(', ')}`, T.map(v => pwS(v)).join(', '), S.map(v => `${pwS(v)} = ${pwN(v)}`).concat(`Tertib menaik: ${T.map(pwN).join(', ')}`));
};
PW.silapPiawai = (r, i) => {
  const N = r.p(PWNM), j = pwPilih(['tanda', 'indeks', 'laras', 'betul'], r, i); let E, W, J, sb, wk;
  if (j === 'tanda') { const v = pwKecil(r), F = pwSF(v); E = pwN(v); W = pwE(F.A, -F.n); J = F.s; sb = `${E} kurang daripada 1, maka indeksnya mesti negatif.`; wk = pwTukar(v); }
  else if (j === 'indeks') { const o = pwCari(() => pwDua(r, 1, '+'), o => pwSF(o.a).n > 0 && pwSF(o.res).n === pwSF(o.a).n && pwCmp(pwAdd(pwR(pwSF(o.a).A), pwR(pwSF(o.b).A)), pwV(1, 1)) < 0), A = pwSF(o.a), B = pwSF(o.b); E = o.E; W = pwE(pwNx(pwAdd(pwR(A.A), pwR(B.A))), A.n + B.n); J = pwS(o.res); sb = 'Indeks bagi kedua-dua nombor mesti disamakan sebelum ditambah.'; wk = o.work; }
  else if (j === 'laras') { const o = pwCari(() => pwDarab(r), o => pwSfn(o.res) === pwSfn(o.a) + pwSfn(o.b) + 1), k = pwSfn(o.res) - 1, F = pwSF(o.res); E = o.E; W = pwE(pwNx(pwV(pwNorm(o.res).m, pwNorm(o.res).e - k)), k); J = F.s; sb = `Jawapan itu bukan dalam bentuk piawai kerana nilai ${pwI('A')} lebih daripada 10.`; wk = o.work; }
  else { const o = pwBahagi(r, 0); E = o.E; W = J = pwS(o.res); sb = `Indeks ditolak: ${pwExp(pwSfn(o.a), '−', pwSfn(o.b))} = ${fmt(pwSfn(o.res))}.`; wk = o.work; }
  return pwQ(`${N} menulis ${E} = ${W} dalam bentuk piawai.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, W === J ? `Betul. ${sb}` : `Tidak betul. ${sb}<br>Jawapan yang betul ialah ${J}.`, wk);
};
/* ---------- sukar ---------- */
PW.cari = (r, i) => {
  const j = pwPilih(['darab', 'tambah', 'indeks'], r, i), k = pwI('k');
  if (j === 'darab') { const o = pwBahagi(r, 1); return pwQ(`Diberi (${pwS(o.b)}) × ${k} = ${pwS(o.a)}. Hitung nilai ${k}.<br>Nyatakan jawapan dalam bentuk piawai.`, `${k} = ${pwS(o.res)}`, [`${k} = ${o.E}`].concat(o.work)); }
  if (j === 'tambah') { const n = r.p([-5, -4, -3, 4, 5, 6]), a = pwAn(r, 2, n), b = pwAn(r, 2, n - 1), s = pwAdd(a, b), F = pwSF(b), G = pwSF(s), A = pwSF(a); return pwQ(`Diberi ${A.s} + ${k} × ${pwSup(n - 1)} = ${G.s}. Hitung nilai ${k}.`, `${k} = ${F.A}`, [`${k} × ${pwSup(n - 1)} = ${G.s} − ${A.s}`, `= ${pwE(pwNx(pwV(b.m, b.e - n)), n)}`, `= ${F.s}`, `${k} = ${F.A}`]); }
  const v = pwCari(() => pwDarab(r), o => pwSfn(o.res) === pwSfn(o.a) + pwSfn(o.b) + 1), A = pwSF(v.a), B = pwSF(v.b), R = pwSF(v.res), P = pwNx(pwMul(pwR(A.A), pwR(B.A))); return pwQ(`Diberi (${A.s}) × (${B.A} × 10<sup>${k}</sup>) = ${R.s}. Hitung nilai ${k}.`, `${k} = ${fmt(B.n)}`, [`${A.A} × ${B.A} = ${P} = ${pwE(R.A, 1)}`, `1 + ${par(A.n)} + ${k} = ${fmt(R.n)}`, `${k} = ${fmt(B.n)}`]);
};
PW.kuasa = (r, i) => {
  const j = pwPilih(['punca', 'kuasa2', 'kuasa3'], r, i);
  if (j === 'punca') { const a = r.p([4, 5, 6, 7, 8, 9, 12, 15, 16, 25]), n = r.p([-4, -3, -2, 2, 3, 4]), v = pwV(a * a, 2 * n), F = pwSF(v), q = pwV(a, n); return pwQ(`Hitung nilai bagi ${rt(F.s, '')} tanpa menggunakan kalkulator.<br>Nyatakan jawapan dalam bentuk piawai.`, pwS(q), F.n % 2 ? [`${F.s} = ${pwE(pwNx(pwV(a * a, 2 * n - (F.n - 1))), F.n - 1)}`, `${rt(F.s, '')} = ${rt(pwNx(pwV(a * a, 2 * n - (F.n - 1))), '')} × ${rt(pwSup(F.n - 1), '')}`, `= ${pwE(pwNx(pwV(a, n - (F.n - 1) / 2)), (F.n - 1) / 2)}`].concat(pwAdj(q, (F.n - 1) / 2)) : [`${rt(F.s, '')} = ${rt(F.A, '')} × ${rt(pwSup(F.n), '')}`, `= ${pwS(q)}`]); }
  const p = j === 'kuasa2' ? 2 : 3, a = p === 2 ? pwAn(r, 2, r.p([-5, -4, -3, 3, 4, 5])) : pwV(r.i(2, 6), r.p([-4, -3, -2, 2, 3, 4])), F = pwSF(a), A = pwR(F.A), P = p === 2 ? pwMul(A, A) : pwMul(pwMul(A, A), A), v = p === 2 ? pwMul(a, a) : pwMul(pwMul(a, a), a); return pwQ(`Hitung nilai bagi (${F.s})<sup>${p}</sup>.<br>Nyatakan jawapan dalam bentuk piawai.`, pwS(v), [`(${F.s})<sup>${p}</sup> = ${F.A.length > 1 ? `(${F.A})` : F.A}<sup>${p}</sup> × 10<sup>${fmt(F.n)}(${p})</sup>`, `= ${pwE(pwNx(P), F.n * p)}`].concat(pwAdj(v, F.n * p)));
};
const PWK2 = [
  r => { const [t, k, n] = r.p([[9.5, 500, 6], [1.02, 500, 8], [8.8, 500, 5], [1.05, 500, 4]]), T = pwV(...(t < 2 ? [Math.round(t * 100), -4] : [Math.round(t * 10), -4])), R = pwMul(T, pwV(k, 0)), J = pwMul(R, pwV(n, 0)), x = pwI('n'); return [pwJ(`Satu rim kertas mengandungi ${k} helai kertas. Tebal sehelai kertas ialah ${pwS(T)} cm.`, 'Hitung tebal, dalam cm, satu rim kertas itu.', `Tebal ${x} rim kertas yang sama ialah ${pwNx(J)} cm. Hitung nilai ${x}.`), pwA(`${pwNx(R)} cm`, `${x} = ${n}`), [`(a) Tebal satu rim = ${k} × ${pwS(T)}`, `= ${pwNx(R)} cm`, `(b) ${x} = ${pwNx(J)} ÷ ${pwNx(R)}`, `= ${n}`]]; },
  r => { const [a, b, c, h] = r.p([[1.5, 2, 2.5, 60], [2.7, 3.6, 4.5, 25], [1.2, 1.6, 2, 80], [2.4, 1.8, 3, 45], [1, 2.4, 2.6, 50]]), L = pwNorm(pwMul(pwMul(pwR(a), pwR(b)), pwV(5, 3))), K = pwMul(L, pwV(h, 0)), sq = x => pwS(pwMul(pwV(Math.round(x * 10), 1), pwV(Math.round(x * 10), 1))); return [pwJ(`Gambar rajah menunjukkan sebidang tanah berbentuk segi tiga bersudut tegak ${pwI('PQR')} yang dibeli oleh sebuah syarikat.`, `Hitung panjang ${pwI('PQ')}, dalam m. Nyatakan jawapan dalam bentuk piawai.`, `Harga semeter persegi tanah itu ialah RM${h}. Hitung jumlah harga, dalam RM, tanah tersebut. Nyatakan jawapan dalam bentuk piawai.`), pwA(`${pwE(b, 2)} m`, `RM${pwS(K)}`), [`(a) ${pwI('PQ')}² = (${pwE(c, 2)})² − (${pwE(a, 2)})²`, `= ${sq(c)} − ${sq(a)}`, `= ${sq(b)}`, `${pwI('PQ')} = ${rt(sq(b), '')} = ${pwE(b, 2)} m`, `(b) Luas = ${fr(1, 2)} × (${pwE(a, 2)}) × (${pwE(b, 2)}) = ${pwS(L)} m²`, `Jumlah harga = ${pwS(L)} × RM${h} = RM${pwS(K)}`], pwTigaFig(a, b, c, 2)]; },
  r => { const [N, d] = r.p([['Marikh', pwV(678, 1)], ['Zuhrah', pwV(121, 2)], ['Uranus', pwV(507, 2)], ['Zuhal', pwV(116, 3)]]), F = pwSF(d), j = pwNorm(pwMul(d, pwV(5, -1))), L = pwMul(pwMul(pwMul(j, j), pwV(4, 0)), pwV(3142, -3)); return [`<span class="qj">Gambar rajah menunjukkan planet ${N} yang berbentuk sfera dengan diameter ${F.s} km. Hitung luas permukaan, dalam km², planet itu. Nyatakan jawapan dalam bentuk piawai, betul kepada tiga angka bererti.<br>[Luas permukaan sfera = 4π${pwI('j')}² dan π = 3.142]</span>`, `${pwSB(L, 3)} km²`, [`Jejari = ${F.s} ÷ 2 = ${pwS(j)} km`, `Luas permukaan = 4 × 3.142 × (${pwS(j)})²`, `= ${pwSB(L, 3)} km² ${pwAB(3)}`], pwSferaFig(F.A, F.n)]; },
  r => { const P = { Utarid: [5.791, 7], Zuhrah: [1.082, 8], Bumi: [1.496, 8], Marikh: [2.279, 8], Musytari: [7.785, 8], Zuhal: [1.434, 9] }, t = r.p([['Zuhrah', 'Marikh', 'Zuhal'], ['Utarid', 'Marikh', 'Musytari'], ['Zuhrah', 'Bumi', 'Musytari'], ['Bumi', 'Marikh', 'Zuhal']]), v = t.map(k => pwV(Math.round(P[k][0] * 1000), P[k][1] - 3)), g = [[0, 1], [1, 2]], b = g.map(([x, y]) => pwSubV(v[y], v[x])); return [pwJ(`Gambar rajah menunjukkan anggaran jarak tiga buah planet dari Matahari. Gambar rajah itu tidak mengikut skala. Hitung beza jarak, dalam km, antara`, `${t[0]} dengan ${t[1]},`, `${t[1]} dengan ${t[2]}.`) + '<span class="qj">Nyatakan jawapan dalam bentuk piawai, betul kepada tiga angka bererti.</span>', pwA(...b.map(x => `${pwSB(x, 3)} km`)), g.map(([x, y], i) => `(${'ab'[i]}) ${pwS(v[y])} − ${pwS(v[x])} = ${pwLen(pwNorm(b[i]).m) > 3 ? `${pwS(b[i])} = ${pwSB(b[i], 3)} km ${pwAB(3)}` : `${pwSB(b[i], 3)} km`}`), pwJarakFig(t, t.map(k => ({ A: P[k][0], n: P[k][1] })))]; },
  r => { const [s, V, b, h] = r.p([['sebuah taman perumahan', 5480, 'Jun', 30], ['sebuah kawasan perindustrian', 8650, 'Mac', 31], ['sebuah pekan kecil', 7260, 'Oktober', 31], ['sebuah kampus universiti', 3890, 'April', 30]]), v = pwNorm(pwV(V * h, 0)); return [pwJ(`Purata penggunaan air sehari di ${s} ialah ${pwGrp('' + V)} m³.`, `Hitung jumlah penggunaan air, dalam m³, pada bulan ${b}. Nyatakan jawapan dalam bentuk piawai, betul kepada tiga angka bererti.`, `Tukarkan jawapan di (a) kepada liter. Nyatakan jawapan dalam bentuk piawai. [1 m³ = 1${PWNB}000 liter]`), pwA(`${pwSB(v, 3)} m³`, `${pwSB(pwMul(v, pwV(1, 3)), 3)} liter`), [`(a) Bulan ${b} mempunyai ${h} hari.`, `${pwGrp('' + V)} × ${h} = ${pwN(v)} m³`, `= ${pwSB(v, 3)} m³ ${pwAB(3)}`, `(b) ${pwSB(v, 3)} × ${pwSup(3)} = ${pwSB(pwMul(v, pwV(1, 3)), 3)} liter`]]; },
  r => { const [s, u, R, d, j, k] = r.p([['kerepek ubi', 'paket', 90, 6, 15, 35], ['mi segera', 'bungkus', 126, 6, 14, 24], ['air kotak', 'kotak', 108, 5, 16, 18], ['topeng muka', 'keping', 150, 6, 20, 12]]), H = pwNorm(pwV(R * 1000 / d, 0)), S = R * 1000 / d / j * k; return [pwJ(`Sebuah kilang mengeluarkan ${R} ribu ${u} ${s} setiap minggu. Kilang itu beroperasi ${d} hari seminggu dan ${j} jam sehari.`, `Hitung bilangan ${u} ${s} yang dikeluarkan setiap hari. Nyatakan jawapan dalam bentuk piawai.`, `Untung bersih bagi ${u === 'paket' ? 'sepaket' : u === 'bungkus' ? 'sebungkus' : u === 'kotak' ? 'sekotak' : 'sekeping'} ${s} ialah ${k} sen. Hitung purata keuntungan sejam. Berikan jawapan betul kepada RM yang terdekat.`), pwA(`${pwS(H)} ${u}`, `RM${pwGrp('' + Math.floor(S / 100 + .5))}`), [`(a) ${R} ribu = ${pwS(pwV(R, 3))}`, `(${pwS(pwV(R, 3))}) ÷ ${d} = ${pwS(H)}`, `(b) Keuntungan sehari = ${pwS(H)} × ${k} sen = RM${pwN(pwNorm(pwMul(H, pwV(k, -2))))}`, `Keuntungan sejam = RM${pwN(pwNorm(pwMul(H, pwV(k, -2))))} ÷ ${j}`, `= RM${pwGrp('' + Math.floor(S / 100 + .5))} (RM terdekat)`]]; },
  r => { const [N, P, A] = r.p([['Selangor', 7.2, 7951], ['Johor', 4.1, 19166], ['Pahang', 1.6, 35965], ['Kelantan', 1.8, 15040], ['Sarawak', 2.5, 124450]]), p = pwV(Math.round(P * 10), 5), a = pwNorm(pwV(A, 0)), q = Math.floor(P * 1e6 / A + .5); return [pwJ(`Anggaran jumlah penduduk negeri ${N} ialah ${P} juta orang. Keluasan negeri itu ialah ${pwGrp('' + A)} km².`, 'Tulis jumlah penduduk dan keluasan negeri itu dalam bentuk piawai. Berikan keluasan betul kepada tiga angka bererti.', 'Hitung kepadatan penduduk bagi setiap kilometer persegi. Berikan jawapan betul kepada integer terdekat.'), pwA(`${pwS(p)} orang dan ${pwSB(a, 3)} km²`, `${pwGrp('' + q)} orang`), [`(a) ${P} juta = ${pwS(p)}`, `${pwGrp('' + A)} = ${pwSB(a, 3)} ${pwAB(3)}`, `(b) ${pwN(p)} ÷ ${pwGrp('' + A)} = ${pwGrp('' + q)} (integer terdekat)`]]; },
  r => { const [s, k, u, h] = r.p([['Sebuah dewan serbaguna', 5240, 30, 1.85], ['Sebuah surau', 1675, 40, 4.6], ['Sebuah balai raya', 2360, 30, 2.15], ['Sebuah pusat sukan', 3485, 60, 12.5]]), L = pwNorm(pwV(k * u * u, -4)), H = pwV(Math.round(h * 100), -2), J = pwNorm(pwMul(pwV(k, 0), H)); return [pwJ(`${s} yang baharu dibina memerlukan ${pwGrp('' + k)} keping jubin berukuran ${u} cm × ${u} cm untuk lantainya.`, 'Hitung luas lantai, dalam m². Nyatakan jawapan dalam bentuk piawai, betul kepada tiga angka bererti.', `Harga sekeping jubin ialah ${pwRM(H)}. Hitung jumlah harga jubin. Berikan jawapan betul kepada RM yang terdekat.`), pwA(`${pwSB(L, 3)} m²`, `RM${pwGrp('' + Math.floor(k * Math.round(h * 100) / 100 + .5))}`), [`(a) Luas sekeping jubin = 0.${u / 10} × 0.${u / 10} = ${pwN(pwNorm(pwV(u * u, -4)))} m²`, `Luas lantai = ${pwGrp('' + k)} × ${pwN(pwNorm(pwV(u * u, -4)))} = ${pwN(L)} m²`, `= ${pwSB(L, 3)} m² ${pwAB(3)}`, `(b) ${pwGrp('' + k)} × ${pwRM(H)} = ${pwRM(J)}`, ...(J.e >= 0 ? [] : [`= RM${pwGrp('' + Math.floor(k * Math.round(h * 100) / 100 + .5))} (RM terdekat)`])]]; },
  r => { const [N, a, b, c, f] = r.p([['Encik Hanafi', 260, 175, 64, 20], ['Puan Chong', 305, 200, 75, 25], ['Encik Selvam', 280, 185, 58, 16], ['Puan Aishah', 240, 150, 52, 15]]), V = pwNorm(pwV(a * b * c, -3)), M = pwBagi(V, pwV(f, 0), 3); return [pwJ(`${N} membeli sebuah kolam renang mudah alih berbentuk kuboid yang berukuran ${a} cm × ${b} cm × ${c} cm.`, `Hitung isi padu maksimum air, dalam liter, yang boleh diisi ke dalam kolam itu. Nyatakan jawapan dalam bentuk piawai, betul kepada tiga angka bererti. [1 liter = 1${PWNB}000 cm³]`, `Air diisi pada kadar ${f} liter seminit. Hitung masa, dalam minit, untuk memenuhkan kolam itu. Berikan jawapan betul kepada tiga angka bererti.`), pwA(`${pwSB(V, 3)} liter`, `${pwN(M)} minit`), [`(a) Isi padu = ${a} × ${b} × ${c} = ${pwGrp('' + a * b * c)} cm³`, `= ${pwN(V)} liter`, `= ${pwSB(V, 3)} liter ${pwAB(3)}`, `(b) Masa = ${pwN(V)} ÷ ${f} = ${pwN(M)} minit ${pwAB(3)}`]]; },
  r => { const [N, T, g] = r.p([['Syafiqah', 2, 64], ['Jun Wei', 1, 64], ['Dinesh', 3, 128], ['Farid', 1.5, 32]]), a = pwMul(pwR(T), pwV(1, 12)), b = pwV(g, 9), q = T * 1000 / g, c = Math.ceil(q); return [pwJ(`${N} ingin memindahkan data sebanyak ${T} terabait ke dalam beberapa pemacu pena. Kapasiti setiap pemacu pena ialah ${g} gigabait.<br>[1 terabait = ${pwSup(12)} bait, 1 gigabait = ${pwSup(9)} bait]`, `Tulis kapasiti sebuah pemacu pena, dalam bait, dalam bentuk piawai.`, 'Hitung bilangan minimum pemacu pena yang diperlukan.'), pwA(`${pwS(b)} bait`, `${c} buah`), [`(a) ${g} × ${pwSup(9)} = ${pwS(b)} bait`, `(b) (${pwS(a)}) ÷ (${pwS(b)}) = ${pwNx(pwR(String(q)))}`, `Maka, bilangan minimum pemacu pena ialah ${c} buah.`]]; },
  r => { const [a, b, g] = r.p([[210, 297, [70, 80]], [297, 420, [80, 100]], [148, 210, [80, 120]], [210, 297, [100, 160]]]), n = { 210: 'A4', 297: 'A3', 148: 'A5' }[a], L = pwNorm(pwV(a * b, -6)), J = g.map(x => pwNorm(pwMul(L, pwV(x, 0)))); return [pwJ(`Kertas ${n} berukuran ${a} mm × ${b} mm. Jisim kertas dinyatakan dalam unit GSM, iaitu gram per meter persegi. Hitung jisim, dalam g, sehelai kertas ${n} bagi`, `${g[0]} GSM,`, `${g[1]} GSM.`) + '<span class="qj">Nyatakan jawapan dalam bentuk piawai, betul kepada tiga angka bererti.</span>', pwA(...J.map(x => `${pwSB(x, 3)} g`)), [`Luas = (${pwS(pwV(a, -3))}) × (${pwS(pwV(b, -3))})`, `= ${pwS(L)} m²`].concat(g.map((x, i) => `(${'ab'[i]}) ${x} × ${pwS(L)} = ${pwSB(J[i], 3)} g ${pwAB(3)}`))]; },
  r => { const [N, d] = r.p([['Bumi', pwV(150, 6)], ['Marikh', pwV(228, 6)], ['Zuhrah', pwV(108, 6)], ['Musytari', pwV(780, 6)]]), s = d.m * 10 / 3; return [pwJ(`Cahaya bergerak dengan laju ${pwE(3, 5)} km sesaat. Jarak planet ${N} dari Matahari ialah kira-kira ${pwS(d)} km.`, `Hitung masa, dalam saat, yang diambil oleh cahaya Matahari untuk sampai ke planet ${N}. Nyatakan jawapan dalam bentuk piawai.`, 'Tukarkan jawapan di (a) kepada minit dan saat.'), pwA(`${pwS(pwV(s, 0))} saat`, `${Math.floor(s / 60)} minit ${s % 60} saat`), [`(a) Masa = (${pwS(d)}) ÷ (${pwE(3, 5)})`, `= ${pwE(pwNx(pwV(s, -3)), 3)}`].concat(pwAdj(pwV(s, 0), 3), [`(b) ${pwGrp('' + s)} ÷ 60 = ${Math.floor(s / 60)}${s % 60 ? ` baki ${s % 60}` : ''}`])]; }
];
PW.k22 = (r, i) => pwQ(...pwPilih(PWK2, r, i)(r));

/* =================== GEN / WG / WSPLAN =================== */
const pwGen = (...k) => k.map(n => () => PW[n](pwRG));
const GEN = {
  '2.1': { m: pwGen('kira', 'pilih', 'bundarInt', 'bundarPer', 'jadualBundar', 'benar'), s: pwGen('operasi', 'silap', 'kelas', 'kejituan', 'luas'), k: pwGen('k21', 'k21', 'digit', 'bina') },
  '2.2': { m: pwGen('tulis', 'tunggal', 'unit', 'kenal', 'laras', 'indeksSama', 'darab', 'bahagi'), s: pwGen('indeksBeza', 'darabBahagi', 'langkah', 'abPiawai', 'mn', 'unit2', 'susun', 'silapPiawai'), k: pwGen('k22', 'k22', 'k22', 'cari', 'kuasa') }
};
const WG = {};
Object.keys(PW).forEach(n => { WG[n] = i => PW[n](pwRW, i); });
const WSPLAN = {
  '2.1': [['m', 'kira', 5], ['m', 'pilih', 2], ['m', 'bundarInt', 4], ['m', 'bundarPer', 5], ['m', 'jadualBundar', 1], ['m', 'benar', 5], ['s', 'operasi', 5], ['s', 'silap', 4], ['s', 'kelas', 1], ['s', 'kejituan', 2], ['s', 'luas', 2], ['k', 'k21', 6], ['k', 'digit', 2], ['k', 'bina', 1]],
  '2.2': [['m', 'tulis', 5], ['m', 'tunggal', 4], ['m', 'unit', 4], ['m', 'kenal', 2], ['m', 'laras', 3], ['m', 'indeksSama', 3], ['m', 'darab', 2], ['m', 'bahagi', 2], ['s', 'indeksBeza', 4], ['s', 'darabBahagi', 4], ['s', 'langkah', 2], ['s', 'abPiawai', 2], ['s', 'mn', 3], ['s', 'unit2', 2], ['s', 'susun', 1], ['s', 'silapPiawai', 3], ['k', 'cari', 2], ['k', 'kuasa', 2], ['k', 'k22', 12]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// w: kesilapan lazim, lebih(k): pilihan tambahan hanya jika kurang daripada tiga
function pwMcq(q, ans, w, lebih, fig, reveal) {
  const seen = new Set([ans]), o = [];
  for (const c of shuffle(w)) { if (c == null || seen.has(c)) continue; seen.add(c); o.push(c); if (o.length === 3) break; }
  for (let k = 1; o.length < 3 && k < 60; k++) { const c = lebih(k); if (c != null && !seen.has(c)) { seen.add(c); o.push(c); } }
  const opts = shuffle([ans, ...o]); return Object.assign({ type: 'mcq', q, fig: fig || '', opts, c: opts.indexOf(ans) }, reveal ? { reveal } : {});
}
const pwDek = k => (k % 2 ? 1 : -1) * Math.ceil(k / 2);
const pwLainE = (A, n) => k => pwE(A, n + pwDek(k));
const pwLainN = R => k => (R.m + pwDek(k) > 0 ? pwN(pwV(R.m + pwDek(k), R.e)) : null);
const CQGEN = {
  angka: L => {
    if (L === 2) { const o = pwCari(() => { const x = shuffle(['a', 'b', 'c', 'd']).map(k => pwABNum(pwRG, k)); return { x, k: pick(x).k }; }, o => o.x.filter(z => z.k === o.k).length === 1 && new Set(o.x.map(z => z.str)).size === 4), s = o.x.map(z => z.str); return { type: 'mcq', q: `Antara berikut, yang manakah mempunyai ${o.k} angka bererti?`, fig: '', opts: s, c: o.x.findIndex(z => z.k === o.k) }; }
    const d = pwABNum(pwRG, L ? pick(['c', 'd', 'e']) : pick(['a', 'b'])), t = pwTileParts(d.str, i => PWMC[pwMask(d.raw, d.place)[i]]);
    return pwMcq(`Bilangan angka bererti bagi ${d.str}${d.place ? `, betul kepada ${PWPLACE[d.place]} terhampir,` : ''} ialah`, '' + d.k, ['' + d.total, '' + (d.k + 1), d.k > 1 ? '' + (d.k - 1) : null, '' + d.raw.replace(/[0.]/g, '').length], k => (d.k + pwDek(k) > 0 ? '' + (d.k + pwDek(k)) : null), pwSvgWrap(t.VW, 112, t.base, `Nombor ${d.str}`), t.over);
  },
  bundar: L => {
    const o = pwCari(() => { const g = L === 0 ? ri(3, 5) : ri(4, 5); return { v: pwV(+pwDig(pwRG, g, true), L === 0 ? 0 : L === 1 ? -ri(1, g - 1) : -(g + ri(0, 2))), n: L === 0 ? ri(1, 2) : ri(2, 3) }; }, o => pwBdOk(o.v, o.n) && (L < 2 || pwRound(o.v, o.n).m % 10 === 0 || Math.random() < .4)), { v, n } = o, R = pwRound(v, n);
    return pwMcq(`${pwN(v)} dibundarkan kepada ${n} angka bererti ialah`, pwN(R), [pwN(pwTrunc(v, n)), pwN(pwRound(v, n + 1)), n > 1 ? pwN(pwRound(v, n - 1)) : null, L === 0 ? '' + R.m : null, L === 2 ? pwNx(R) : null], pwLainN(R));
  },
  piawai: L => {
    if (L === 1 && ri(0, 1)) { const n = pick([-4, -3, -2, 2, 3, 4, 5]), v = pwAn(pwRG, ri(2, 3), n), F = pwSF(v); return pwMcq(`${F.s} =`, pwN(v), [pwN(pwV(v.m, v.e + 1)), pwN(pwV(v.m, v.e - 1)), pwN(pwV(v.m, -n - pwLen(v.m) + 1))], k => pwN(pwV(v.m, v.e + pwDek(k)))); }
    if (L === 2) { const [a, b, u] = pick(PWUNIT), v = pwCari(() => pwV(+pwDig(pwRG, 2, true), pick([-2, 0, 1])), v => pwSfn(v) !== 0), J = pwSF(pwMul(v, pwV(1, u))); return pwMcq(`${pwN(v)} ${a} dalam ${b} ialah`, J.s, [pwE(J.A, u), pwE(J.A, J.n + 1), pwE(J.A, J.n - 1), pwE(J.A, -J.n)], pwLainE(J.A, J.n)); }
    const v = L === 0 ? pwCari(() => pwBesar(pwRG), v => v.e >= 0) : pwKecil(pwRG), F = pwSF(v); return pwMcq(`${pwN(v)} dalam bentuk piawai ialah`, F.s, [pwE(F.A, F.n + 1), pwE(F.A, F.n - 1), pwE(F.A, -F.n)], pwLainE(F.A, F.n));
  },
  operasi: L => {
    const o = L === 0 ? pwDua(pwRG, 0, pick(['+', '−'])) : L === 1 ? pwCari(() => (ri(0, 1) ? pwDarab(pwRG) : pwBahagi(pwRG, 0)), o => pwLen(pwNorm(o.res).m) <= 3) : pwDua(pwRG, 1, pick(['+', '−'])), F = pwSF(o.res), a = pwSF(o.a), b = pwSF(o.b); let w = [pwE(F.A, F.n + 1), pwE(F.A, F.n - 1)];
    if (L === 0) w.push(pwE(F.A, a.n + b.n)); if (L === 1) w.push(pwE(F.A, a.n * b.n), pwE(F.A, /÷/.test(o.E) ? a.n + b.n : a.n - b.n));
    if (L === 2) { const t = /\+/.test(o.E) ? pwAdd(pwR(a.A), pwR(b.A)) : pwR(a.A).m && pwCmp(pwR(a.A), pwR(b.A)) > 0 ? pwSubV(pwR(a.A), pwR(b.A)) : null; if (t && pwSfn(pwNorm(t)) === 0) w = [w[0], pwE(pwNx(t), a.n), pwE(pwNx(t), b.n)]; }
    return pwMcq(`${o.E} =`, F.s, w, pwLainE(F.A, F.n));
  }
};
const CQT = { angka: 'Angka bererti', bundar: 'Membundarkan', piawai: 'Bentuk piawai', operasi: 'Operasi bentuk piawai' };
const pwAras = l => Math.max(0, Math.min(2, l | 0));
function gq(level) { return CQGEN[pick(Object.keys(CQT))](pwAras(level)); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](pwAras(level)); }
