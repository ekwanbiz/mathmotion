'use strict';
/* =================== ASAS NOMBOR · SOALAN BAB 2 (Tingkatan 4) =================== */
// Semua nama global berawalan "an" / "AN". Gaya ayat: ikut cara buku teks bertanya (satu arahan, satu ayat).
// Masalah harian ditulis penuh satu per satu dalam ANK1 … ANK4 bersama set nombor yang disemak.

/* =================== pembantu nombor =================== */
const anRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const anRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
const anShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r.i(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const anTo = (n, b) => n.toString(b);
const anFrom = (s, b) => parseInt(s, b);
const anV = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');            // nombor asas sepuluh, ribuan berjarak
const anN = (s, b) => `${s}<sub>${b}</sub>`;
const anB = (n, b) => anN(anTo(n, b), b);                                         // nilai n ditulis dalam asas b
const anNu = (s, b, k) => anN(`${s.slice(0, k)}<u>${s[k]}</u>${s.slice(k + 1)}`, b);
const anPw = (b, p) => `${b}<sup>${p}</sup>`;
const ANW = { 2: 'dua', 3: 'tiga', 4: 'empat', 5: 'lima', 6: 'enam', 7: 'tujuh', 8: 'lapan', 9: 'sembilan', 10: 'sepuluh' };
const anAs = b => `asas ${ANW[b]}`;
const anDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const anMax = s => Math.max(...s.split('').map(Number));
const anI = t => `<i>${t}</i>`;
const ANNAMA = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey', 'Suria', 'Daniel'];
const anRand = (r, b, n) => { let s = String(r.i(1, b - 1)); while (s.length < n) s += r.i(0, b - 1); return s; };
const anLen = (r, b) => (b === 2 ? r.i(5, 7) : b < 5 ? r.i(3, 4) : 3);
const anJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${b}</span>`).join('')}</span>`;
const anA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const anTbl = (kepala, baris) => `<table class="jd">${kepala ? `<thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead>` : ''}<tbody>${baris.map(b => `<tr>${b.map((c, i) => (!kepala && !i ? `<th>${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</tbody></table>`;

/* =================== jalan kerja (ikut kaedah dalam nota) =================== */
// nilai nombor: hasil tambah (digit × nilai tempat)
const anKe10 = (s, b) => { const n = s.length, t = s.split('').map((d, i) => [+d, n - 1 - i]); return [`${anN(s, b)} = ${t.map(([d, p]) => `(${d} × ${anPw(b, p)})`).join(' + ')}`, `= ${t.map(([d, p]) => anV(d * b ** p)).join(' + ')} = ${anV(anFrom(s, b))}<sub>10</sub>`]; };
// pembahagian dengan nilai asas; baki dibaca dari bawah ke atas
const anBahagi = (n, b) => { const L = []; let m = n; while (m) { L.push([b, anV(m), m % b]); m = Math.floor(m / b); } return [`<table class="ld"><tbody>${L.map(([x, y, z]) => `<tr><td>${x}</td><td>${y}</td><td style="border:0;color:var(--am)">– ${z}</td></tr>`).join('')}<tr><td style="border:0"></td><td style="border:0">0</td><td style="border:0"></td></tr></tbody></table>`, `Baca baki dari bawah ke atas: ${anV(n)}<sub>10</sub> = ${anB(n, b)}`]; };
const anKumpul3 = s => s.padStart(Math.ceil(s.length / 3) * 3, '0').match(/.{3}/g);
const anDuaLapan = s => { const g = anKumpul3(s); return ['Asingkan setiap tiga digit dari kanan ke kiri.', g.map((x, i) => `${i ? x : x.replace(/^0+(?=.)/, '')} → ${parseInt(x, 2)}`).join(', '), `Maka, ${anN(s, 2)} = ${anB(anFrom(s, 2), 8)}.`]; };
const anLapanDua = s => ['Tukarkan setiap digit kepada tiga digit dalam asas dua.', s.split('').map(d => `${d} → ${(+d).toString(2).padStart(3, '0')}`).join(', '), `Maka, ${anN(s, 8)} = ${anB(anFrom(s, 8), 2)}.`];
// tambah bentuk lazim: pulangkan hasil, bawaan dan ayat jalan kerja
function anAdd(a, c, b) {
  const s = anB(anFrom(a, b) + anFrom(c, b), b), n = Math.max(a.length, c.length), A = a.padStart(n, '0'), C = c.padStart(n, '0'), carry = [], w = [];
  let k = 0;
  for (let i = n - 1; i >= 0; i--) {
    const t = +A[i] + +C[i] + k, j = n - 1 - i, x = [k ? '1' : '', j < a.length ? A[i] : '', j < c.length ? C[i] : ''].filter(v => v !== '');
    const kira = x.length > 1 ? `${x.join(' + ')} = ` : '', akhir = i === 0;
    w.push(t >= b ? `${kira}${t}<sub>10</sub> = ${anB(t, b)}. ${akhir ? `Tulis ${anTo(t, b)}.` : `Tulis ${t - b}, bawa 1.`}` : kira ? `${kira}${t}. Tulis ${t}.` : `Turunkan ${t}.`);
    k = t >= b ? 1 : 0; carry.push(k);
  }
  return { s: anTo(anFrom(a, b) + anFrom(c, b), b), carry, w: w.concat([`Maka, ${anN(a, b)} + ${anN(c, b)} = ${s}.`]) };
}
// tolak bentuk lazim: 1 yang dipinjam bernilai b
function anSub(a, c, b) {
  const v = anFrom(a, b) - anFrom(c, b), C = c.padStart(a.length, '0'), w = [];
  let p = 0;
  for (let i = a.length - 1; i >= 0; i--) {
    if (i < a.length - c.length && !p) { const h = a.slice(0, i + 1); w.push(`Turunkan digit yang tinggal: ${h}.`); break; }
    const d = +a[i], t = d - p, k = +C[i], ad = i >= a.length - c.length;
    if (p && d === 0) { w.push(`0 menjadi ${b - 1} selepas pinjaman: ${b - 1} − ${k} = ${b - 1 - k}`); continue; }
    const mula = p ? `${d} menjadi ${t}: ` : '';
    if (t < k) { w.push(`${mula}${t} lebih kecil daripada ${k}, maka pinjam ${b}: (${b} + ${t}) − ${k} = ${b + t - k}`); p = 1; }
    else { if (ad) w.push(`${mula}${t} − ${k} = ${t - k}`); else if (t || i) w.push(`${p ? `${d} menjadi ${t}. ` : ''}Turunkan ${t}.`); p = 0; }
  }
  return { s: anTo(v, b), w: w.concat([`Maka, ${anN(a, b)} − ${anN(c, b)} = ${anB(v, b)}.`]) };
}
const anSemak = (a, c, b, op) => { const x = anFrom(a, b), y = anFrom(c, b), z = op === '+' ? x + y : x - y; return `Semak: ${anV(x)} ${op} ${anV(y)} = ${anV(z)} dan ${anB(z, b)} = ${anV(z)}`; };
const anCarry = (a, c, b) => { const n = Math.max(a.length, c.length), A = a.padStart(n, '0'), C = c.padStart(n, '0'); let s = ''; for (let i = 0; i < n; i++) s += (+A[i] + +C[i]) % b; return s.replace(/^0+(?=.)/, ''); };   // silap: tidak bawa 1

/* =================== rajah (SVG, warna tema) =================== */
const anR1 = v => Math.round(v * 10) / 10;
const anT = (x, y, t, c = 'tx', sz = 18, a = 'middle', w = 700) => `<text x="${anR1(x)}" y="${anR1(y)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const anS = (s, b, sz) => `${s}<tspan dy="${anR1(sz * .3)}" font-size="${anR1(sz * .62)}">${b}</tspan>`;
const anSi = t => `<tspan font-style="italic">${t}</tspan>`;
const anLn = (x1, y1, x2, y2, c = 'mu', w = 2) => `<line x1="${anR1(x1)}" y1="${anR1(y1)}" x2="${anR1(x2)}" y2="${anR1(y2)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"/>`;
const anSvg = (w, h, inner, label) => `<svg viewBox="0 0 ${anR1(w)} ${anR1(h)}" role="img" aria-label="${label}" font-family="Inter, sans-serif">${inner}</svg>`;
// bentuk lazim; '?' = petak kosong, huruf = pemboleh ubah
function anCol(a, c, res, b, op, carry) {
  const n = Math.max(a.length, c.length, res ? res.length : 0), cw = 36, x1 = 60, rh = 42, W = Math.max(300, x1 + n * cw + 50), dx = (W - x1 - n * cw - 40) / 2;
  let g = '';
  const row = (s, y, col) => { s = s.padStart(n, ' '); for (let i = 0; i < n; i++) { const x = x1 + i * cw + cw / 2; if (s[i] === '?') g += `<rect x="${x - 14}" y="${y - 16}" width="28" height="32" rx="6" fill="none" style="stroke:var(--mu)" stroke-width="1.5"/>`; else if (s[i] !== ' ') g += anT(x, y, /[a-z]/.test(s[i]) ? anSi(s[i]) : s[i], /[a-z]/.test(s[i]) ? 'pk' : col, 25, 'middle', 800); } g += anT(x1 + n * cw + 2, y + 9, String(b), col === 'gr' ? 'gr' : 'mu', 14, 'start'); };
  row(a, 58, 'tx'); row(c, 58 + rh, 'tx'); g += anT(34, 58 + rh, op, 'pa', 25, 'middle', 800);
  g += anLn(20, 58 + rh * 1.55, x1 + n * cw + 20, 58 + rh * 1.55, 'mu', 2.5);
  if (res) { row(res, 62 + rh * 2, 'gr'); g += anLn(20, 62 + rh * 2.55, x1 + n * cw + 20, 62 + rh * 2.55, 'mu', 2.5); }
  if (carry) carry.forEach((k, j) => { const i = n - 2 - j; if (k && i >= 0 && j < Math.max(a.length, c.length) - 1) g += anT(x1 + i * cw + cw / 2, 28, '1', 'am', 15); });
  return anSvg(W, res ? 190 : 150, `<g transform="translate(${anR1(dx)} 0)">${g}</g>`, op === '+' ? 'Penambahan dalam bentuk lazim' : 'Penolakan dalam bentuk lazim');
}
// guli dalam kumpulan b biji
function anGroup(g, s, b) {
  const cols = Math.ceil(b / 2), dw = 20, bw = cols * dw + 14, bh = 54, per = Math.floor(336 / (bw + 10));
  let out = '', x = 14, y = 14, k = 0;
  const biji = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="7.5" style="fill:var(--pa)"/>`;
  for (let i = 0; i < g; i++) { if (k === per) { k = 0; x = 14; y += bh + 12; } out += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" style="fill:var(--tr);fill-opacity:.12;stroke:var(--tr)" stroke-width="2"/>`; for (let j = 0; j < b; j++) out += biji(x + 17 + (j % cols) * dw, y + 17 + Math.floor(j / cols) * dw); x += bw + 10; k++; }
  y += bh + 18; for (let j = 0; j < s; j++) out += biji(28 + j * 22, y + 10);
  return anSvg(360, y + (s ? 32 : 0), out, 'Guli yang dikumpulkan');
}
function anLamps(bits) {
  const n = bits.length, W = Math.max(n * 52 + 16, 280), x0 = (W - n * 52) / 2 + 26; let g = '';
  for (let i = 0; i < n; i++) { const x = x0 + i * 52, on = bits[i] === '1'; g += `<circle cx="${x}" cy="34" r="18" style="fill:var(--${on ? 'am' : 'dim'});stroke:var(--${on ? 'am' : 'mu2'})" stroke-width="2.5"/>${on ? `<circle cx="${x}" cy="34" r="24" fill="none" style="stroke:var(--am)" stroke-width="1.5" stroke-dasharray="3 4"/>` : ''}${anT(x, 76, on ? 'nyala' : 'padam', on ? 'tx' : 'mu', 13, 'middle', 600)}`; }
  return anSvg(W, 94, g, `Barisan ${n} biji lampu`);
}
function anLilin(bits) {
  return anSvg(320, 170, `<rect x="24" y="104" width="272" height="54" rx="12" style="fill:var(--pk);fill-opacity:.18;stroke:var(--pk)" stroke-width="2.5"/>${bits.split('').map((c, i) => { const x = 64 + i * 48; return `<rect x="${x - 7}" y="48" width="14" height="56" rx="3" style="fill:var(--tr);fill-opacity:.35;stroke:var(--tr)" stroke-width="2"/>${anLn(x, 48, x, 39, 'mu', 2)}${c === '1' ? `<path d="M${x} 10C${x + 12} 24 ${x + 8} 38 ${x} 38C${x - 8} 38 ${x - 12} 24 ${x} 10Z" style="fill:var(--am)"/>` : ''}`; }).join('')}`, 'Lima batang lilin pada kek');
}
// tali yang dibahagikan kepada bahagian sama panjang
function anTali(lab) {
  const n = lab.length - 1, W = 440, x = i => 45 + i * (W - 90) / n;
  return anSvg(W, 110, `<path d="M${x(0)} 34H${x(n)}" style="stroke:var(--pa)" stroke-width="7" fill="none"/>${lab.map((t, i) => anLn(x(i), 16, x(i), 54, 'tr', 3.5) + anT(x(i), 82, t, 'tx', 21)).join('')}`, 'Seutas tali yang dibahagikan kepada bahagian yang sama panjang');
}
// segi empat tepat (pepenjuru = true: separuh berlorek)
function anSegi(atas, kanan, pepenjuru) {
  return anSvg(380, 230, `<rect x="40" y="46" width="250" height="150" style="fill:var(--tr);fill-opacity:${pepenjuru ? 0 : .12};stroke:var(--tr)" stroke-width="2.5"/>${pepenjuru ? '<path d="M40 196V46H290Z" style="fill:var(--pu);fill-opacity:.35;stroke:var(--tr)" stroke-width="2.5"/>' : ''}${anT(165, 24, atas, 'tx', 20)}${anT(302, 121, kanan, 'tx', 20, 'start')}`, 'Segi empat tepat');
}
function anTiga(l, k, t) {   // segi tiga: sisi kiri, kanan, tapak
  return anSvg(380, 240, `<path d="M50 190L150 40L330 190Z" style="fill:var(--gr);fill-opacity:.12;stroke:var(--gr)" stroke-width="2.5" stroke-linejoin="round"/>${anT(88, 104, l, 'tx', 20, 'end')}${anT(252, 100, k, 'tx', 20, 'start')}${anT(190, 215, t, 'tx', 20)}`, 'Segi tiga');
}

const AN1 = d => ({ q: d.q });
const QV = { an: [AN1] };
const anQ = (q, ans, work, fig, figAns) => GEN_LQ('an', { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}));
const AN = {};
const anKes = (S) => (r, i) => { const o = S[i == null ? r.i(0, S.length - 1) : i % S.length](r); return anQ(o.q, o.ans, o.work, o.fig, o.figAns); };

/* =================== 2.1.1 Nombor dalam pelbagai asas =================== */
AN.bukan = r => {
  const b = r.i(4, 8), g = new Set(), x = new Set();
  while (g.size < 4) g.add(anRand(r, b, 3));
  while (x.size < 2) { const s = anRand(r, b, 3).split(''); s[r.i(0, 2)] = String(r.i(b, 9)); x.add(s.join('')); }
  const L = anShuf(r, [...g, ...x]), J = L.filter(v => x.has(v));
  return anQ(`Antara nombor berikut, yang manakah <b>bukan</b> nombor dalam ${anAs(b)}? Berikan sebab untuk jawapan anda.<br>${L.join(', ')}`, `${anDan(J)}. Kedua-dua nombor itu mempunyai digit yang tidak kurang daripada ${b}.`, [`${anAs(b)[0].toUpperCase() + anAs(b).slice(1)} hanya menggunakan digit 0 hingga ${b - 1}.`, ...J.map(v => `${v} mengandungi digit ${v.split('').find(c => +c >= b)}.`)]);
};
AN.contoh = r => {
  const b = r.i(2, 9), n = b === 2 ? 5 : r.i(3, 4), P = { 3: 'tiga', 4: 'empat', 5: 'lima' }, s = new Set(); while (s.size < 3) s.add(anRand(r, b, n));
  return anQ(`Berikan tiga contoh nombor ${P[n]} digit dalam ${anAs(b)}.`, `Contoh jawapan: ${anDan([...s].map(v => anN(v, b)))}`, [`Digit yang boleh digunakan dalam ${anAs(b)} ialah ${b === 2 ? '0 dan 1' : `0 hingga ${b - 1}`}.`, 'Digit pertama tidak boleh 0.', 'Terima jawapan lain yang betul.']);
};
AN.tempat = r => {
  const b = r.i(2, 9), s = anRand(r, b, b === 2 ? r.i(5, 6) : r.i(3, 4)), k = r.i(0, s.length - 2), p = s.length - 1 - k;
  return anQ(`Nyatakan nilai tempat bagi digit yang bergaris dalam ${anNu(s, b, k)}.`, p > 1 ? `${anPw(b, p)} = ${anV(b ** p)}` : `${anPw(b, p)} = ${b}`, [`Nilai tempat dari kanan ke kiri: ${s.split('').map((_, i) => anPw(b, i)).join(', ')}`, `Digit yang bergaris berada pada nilai tempat ${anPw(b, p)}.`]);
};
AN.digit = r => {
  const b = r.i(2, 9); let s, k; do { s = anRand(r, b, b === 2 ? r.i(4, 6) : r.i(3, 4)); k = r.i(0, s.length - 2); } while (s[k] === '0');
  const p = s.length - 1 - k, d = +s[k];
  return anQ(`Nyatakan nilai digit yang bergaris dalam ${anNu(s, b, k)}.`, anV(d * b ** p), [`Nilai tempat bagi digit ${d} ialah ${anPw(b, p)}.`, `Nilai digit = ${d} × ${anPw(b, p)}${p > 1 ? ` = ${d} × ${anV(b ** p)}` : ''} = ${anV(d * b ** p)}`]);
};
AN.kumpul = r => {
  const b = r.i(3, 9), g = r.i(2, Math.min(b - 1, b > 6 ? 4 : 5)), u = r.i(0, b - 1), n = g * b + u;
  return anQ(`Gambar rajah menunjukkan sejumlah guli yang dikumpulkan dalam kumpulan ${ANW[b]}. Tulis bilangan guli itu sebagai nombor dalam ${anAs(b)}.`, anB(n, b), [`Terdapat ${g} kumpulan ${ANW[b]} dan ${u ? `${u} biji guli yang tinggal` : 'tiada guli yang tinggal'}.`, `Digit pada nilai tempat ${anPw(b, 1)} ialah ${g} dan digit pada nilai tempat ${anPw(b, 0)} ialah ${u}.`, `Maka, bilangan guli = ${anB(n, b)}.`], anGroup(g, u, b));
};
AN.jadual = r => {
  const b = r.i(3, 9), n = 4, s = anRand(r, b, n), ht = [r.i(0, 1), 2], hd = r.p([[0, 2], [1, 3], [0, 3], [1, 2]]);
  const nt = i => anPw(b, n - 1 - i), nd = i => anV(+s[i] * b ** (n - 1 - i)), T = buka => anTbl(null, [['Nombor', ...s], ['Nilai tempat', ...[0, 1, 2, 3].map(i => (!buka && ht.includes(i) ? '' : nt(i)))], ['Nilai digit', ...[0, 1, 2, 3].map(i => (!buka && hd.includes(i) ? '' : nd(i)))]]);
  return anQ(`Lengkapkan jadual nilai tempat dan nilai digit bagi nombor ${anN(s, b)}.`, `Nilai tempat: ${ht.map(nt).join(' dan ')}<br>Nilai digit: ${hd.map(nd).join(' dan ')}`, [`Nilai tempat dari kanan ke kiri ialah ${anPw(b, 0)}, ${anPw(b, 1)}, ${anPw(b, 2)} dan ${anPw(b, 3)}.`, ...hd.map(i => `${s[i]} × ${nt(i)} = ${nd(i)}`)], T(false), T(true));
};
AN.nilai = r => { const b = r.i(2, 9), s = anRand(r, b, anLen(r, b)); return anQ(`Tentukan nilai nombor ${anN(s, b)} dalam asas sepuluh.`, `${anV(anFrom(s, b))}<sub>10</sub>`, anKe10(s, b)); };
AN.senarai = r => {
  const m = r.p([[4, 6, 7, 8], [3, 5, 6, 8], [4, 5, 7, 8], [2, 4, 6, 8], [3, 4, 6, 7]]), N = m.map(x => { let s; do s = anRand(r, x + 1, 3); while (anMax(s) !== x); return s; }), L = anShuf(r, N), B = m.slice(0, 3).map(x => x + 1), J = b => L.filter(s => anMax(s) < b);
  return anQ(anJ('Jadual menunjukkan empat nombor. Senaraikan semua nombor yang boleh mewakili nombor dalam', ...B.map((b, i) => anAs(b) + (i < 2 ? ',' : '.'))), anA(...B.map(b => J(b).join(', '))), B.map(b => `${anAs(b)[0].toUpperCase() + anAs(b).slice(1)}: semua digit mesti kurang daripada ${b}.`).concat([`Digit terbesar bagi setiap nombor: ${L.map(s => `${s} → ${anMax(s)}`).join(', ')}`]), anTbl(null, [L.map(x => x)].map(a => a)).replace(/<th>(\d+)<\/th>/, '<td>$1</td>'));
};
AN.pq = (r, i) => {
  const t = i == null ? r.i(0, 2) : i % 3, b = r.p([3, 4, 5, 6, 7, 8]); let s; do s = anRand(r, b, 4); while (/0/.test(s) || s[0] === s[2]);
  const P = anI('p'), Q = anI('q'), S = [`(${s[0]} × ${anPw(b, 3)})`, `(${s[1]} × ${anPw(b, 2)})`, `(${s[2]} × ${anPw(b, 1)})`, `(${s[3]} × ${anPw(b, 0)})`]; let p, q, w;
  if (t === 0) { S[0] = `(${s[0]} × ${b}<sup>${P}</sup>)`; S[2] = `(${Q} × ${anPw(b, 1)})`; p = 3; q = +s[2]; w = [`Digit ${s[0]} yang pertama berada pada nilai tempat ${anPw(b, 3)}, maka ${P} = 3.`, `Digit pada nilai tempat ${anPw(b, 1)} ialah ${q}, maka ${Q} = ${q}.`]; }
  else if (t === 1) { S[1] = `(${P} × ${anPw(b, 2)})`; S[0] = `(${s[0]} × ${Q})`; p = +s[1]; q = b ** 3; w = [`Digit pada nilai tempat ${anPw(b, 2)} ialah ${p}, maka ${P} = ${p}.`, `Digit paling kiri berada pada nilai tempat ${anPw(b, 3)}, maka ${Q} = ${anPw(b, 3)} = ${anV(q)}.`]; }
  else { S[1] = `(${s[1]} × ${P}<sup>${Q}</sup>)`; p = b; q = 2; w = [`Nilai tempat bagi digit kedua dari kiri ialah ${anPw(b, 2)}.`, `${P}<sup>${Q}</sup> = ${anPw(b, 2)}, maka ${P} = ${b} dan ${Q} = 2.`]; }
  return anQ(`Diberi ${anN(s, b)} = ${S.join(' + ')}.<br>Tentukan nilai ${P} dan nilai ${Q}.`, `${P} = ${p}, ${Q} = ${anV(q)}`, w);
};
AN.duaDigit = (r, i) => {
  const b = r.i(4, 9), op = (i == null ? r.i(0, 1) : i % 2) ? 'beza antara' : 'hasil tambah'; let s; do s = anRand(r, b, 4); while (new Set(s).size < 4);
  let [x, y] = anShuf(r, [0, 1, 2, 3]).slice(0, 2).sort(); if (s[x] === '0') x = x ? 0 : [1, 2, 3].find(k => k !== y); if (s[y] === '0') y = [0, 1, 2, 3].find(k => k !== x && s[k] !== '0');
  const v = k => +s[k] * b ** (3 - k); let h = v(x), k = v(y), dx = s[x], dy = s[y]; const px = 3 - x, py = 3 - y;
  const tolak = op[0] === 'b', besar = Math.max(h, k), kecil = Math.min(h, k);
  return anQ(`Hitung ${op} nilai digit ${dx} ${tolak ? 'dengan' : 'dan'} nilai digit ${dy} dalam nombor ${anN(s, b)}.`, anV(tolak ? besar - kecil : h + k), [`Nilai digit ${dx} = ${dx} × ${anPw(b, px)} = ${anV(h)}`, `Nilai digit ${dy} = ${dy} × ${anPw(b, py)} = ${anV(k)}`, tolak ? `Beza = ${anV(besar)} − ${anV(kecil)} = ${anV(besar - kecil)}` : `Hasil tambah = ${anV(h)} + ${anV(k)} = ${anV(h + k)}`]);
};
AN.duaNombor = r => {
  const [b, c] = anShuf(r, [5, 6, 7, 8, 9]).slice(0, 2), d = r.i(2, Math.min(b, c) - 1), g = (B, n) => { let s, k; do { s = anRand(r, B, n); k = r.i(0, n - 1); s = s.slice(0, k) + d + s.slice(k + 1); } while (s.split('').filter(x => +x === d).length > 1); return [s, n - 1 - k]; };
  let s, t, p, q; do { [s, p] = g(b, 4); [t, q] = g(c, 3); } while (d * b ** p === d * c ** q);
  const x = d * b ** p, y = d * c ** q;
  return anQ(`Hitung beza antara nilai digit ${d} dalam nombor ${anN(s, b)} dengan nilai digit ${d} dalam nombor ${anN(t, c)}.`, anV(Math.abs(x - y)), [`Dalam ${anN(s, b)}, nilai digit ${d} = ${d} × ${anPw(b, p)} = ${anV(x)}`, `Dalam ${anN(t, c)}, nilai digit ${d} = ${d} × ${anPw(c, q)} = ${anV(y)}`, `Beza = ${anV(Math.max(x, y))} − ${anV(Math.min(x, y))} = ${anV(Math.abs(x - y))}`]);
};
AN.susun = (r, i) => {
  const t = i == null ? r.i(0, 1) : i % 2; let it;
  if (!t) { const b = r.i(2, 7), s = new Set(); while (s.size < 4) s.add(b === 2 ? r.i(5, 30) : r.i(b * b - 3, b * b * 3)); it = [...s].map(v => [v, b]); } else { const s = new Set(); while (s.size < 3) s.add(r.i(20, 70)); const B = anShuf(r, [2, 3, 4, 5, 6, 7, 8, 9]); it = [...s].map((v, k) => [v, B[k]]); }
  const U = it.slice().sort((x, y) => (t ? y[0] - x[0] : x[0] - y[0]));
  return anQ(`Susun nombor berikut mengikut tertib ${t ? 'menurun' : 'menaik'}.<br>${it.map(x => anB(...x)).join(', ')}`, U.map(x => anB(...x)).join(', '), t ? ['Tukar setiap nombor kepada asas sepuluh.', ...it.map(x => `${anB(...x)} = ${x[0]}<sub>10</sub>`), `${U.map(x => x[0]).join(' > ')}`.replace(/>/g, '&gt;')] : ['Semua nombor mempunyai asas yang sama.', 'Bandingkan bilangan digit dahulu. Kemudian, bandingkan digit dari kiri ke kanan.']);
};
AN.silapDigit = (r, i) => {
  const t = i == null ? r.i(0, 1) : i % 2, N = r.p(ANNAMA);
  if (t) { const [b, c] = anShuf(r, [5, 6, 7, 8, 9]).slice(0, 2), s = anRand(r, Math.min(b, c), 3), x = anFrom(s, b), y = anFrom(s, c); return anQ(`Adakah nilai ${anN(s, b)} sama dengan nilai ${anN(s, c)}? Berikan sebab untuk jawapan anda.`, `Tidak. ${anN(s, b)} = ${anV(x)}<sub>10</sub> tetapi ${anN(s, c)} = ${anV(y)}<sub>10</sub>. Digitnya sama tetapi nilai tempatnya berbeza.`, [...anKe10(s, b), ...anKe10(s, c)]); }
  const b = r.i(4, 9); let s, k; do { s = anRand(r, b, 4); k = r.i(0, 2); } while (+s[k] < 2 || s.split('').filter(x => x === s[k]).length > 1);
  const p = 3 - k, d = +s[k], v = d * b ** p;
  return anQ(`${N} mengatakan nilai digit ${d} dalam ${anN(s, b)} ialah ${anV(d * 10 ** p)}. Adakah ${N} betul? Berikan sebab untuk jawapan anda.`, `Tidak betul. ${N} menggunakan nilai tempat asas sepuluh. Nilai digit ${d} ialah ${anV(v)}.`, [`Nilai tempat bagi digit ${d} dalam ${anAs(b)} ialah ${anPw(b, p)}, bukan ${anPw(10, p)}.`, `Nilai digit = ${d} × ${anPw(b, p)} = ${anV(v)}`]);
};
AN.asasKecil = r => {
  const m = r.i(3, 8); let s; do s = anRand(r, m + 1, 3); while (anMax(s) !== m);
  return anQ(`Nyatakan asas terkecil yang mungkin bagi nombor ${s}. Seterusnya, hitung nilai nombor itu dalam asas tersebut.`, `${anAs(m + 1)[0].toUpperCase() + anAs(m + 1).slice(1)}. Nilainya ialah ${anV(anFrom(s, m + 1))}<sub>10</sub>.`, [`Digit terbesar dalam ${s} ialah ${m}. Asasnya mesti lebih besar daripada ${m}.`, `Maka, asas terkecil ialah ${m + 1}.`, ...anKe10(s, m + 1)]);
};
const ANBIL = ['', 'pertama', 'kedua', 'ketiga', 'keempat', 'kelima', 'keenam'];
AN.k1 = anKes([
  r => { const [b, d] = r.p([[4, '2313'], [5, '1403'], [6, '2054'], [8, '1352']]); return { q: anJ(`Sebuah kilang mengisi ${b} biji kek cawan ke dalam setiap kotak, ${b} buah kotak ke dalam setiap karton dan ${b} buah karton di atas setiap palet. Jadual menunjukkan stok kek cawan pada penghujung hari Isnin.`, `Tulis jumlah kek cawan itu sebagai nombor dalam ${anAs(b)}.`, 'Hitung jumlah kek cawan itu dalam asas sepuluh.'), ans: anA(anN(d, b), `${anV(anFrom(d, b))} biji`), work: [`1 kotak = ${b} biji, 1 karton = ${anPw(b, 2)} biji, 1 palet = ${anPw(b, 3)} biji`, `Maka, jumlah kek cawan = ${anN(d, b)}.`, ...anKe10(d, b)], fig: anTbl(['Palet', 'Karton', 'Kotak', 'Biji'], [d.split('')]) }; },
  r => { const [s, p] = r.p([['100110', 3], ['101001', 2], ['110001', 1], ['110010', 3], ['100101', 4]]), v = anFrom(s, 2); return { q: anJ('Gambar rajah menunjukkan enam biji lampu yang mewakili satu nombor dalam asas dua. Lampu yang menyala mewakili digit 1 dan lampu yang padam mewakili digit 0.', 'Tulis nombor yang diwakili oleh lampu itu dalam asas dua.', 'Hitung nilai nombor itu dalam asas sepuluh.', `Sebiji lagi lampu dinyalakan dan nilai nombor itu bertambah sebanyak ${2 ** p}. Lampu yang manakah dinyalakan?`), ans: anA(anN(s, 2), `${v}<sub>10</sub>`, `Lampu ${ANBIL[p + 1]} dari kanan`), work: [...anKe10(s, 2), `${2 ** p} = ${anPw(2, p)}. Digit pada nilai tempat ${anPw(2, p)} berubah daripada 0 kepada 1.`], fig: anLamps(s) }; },
  r => { const [b, k] = r.p([[5, '0134'], [6, '0245'], [7, '0136'], [8, '0257']]), N = r.p(ANNAMA), D = k.split(''), mx = D.slice().reverse().join(''), mn = D[1] + '0' + D[2] + D[3], x = anFrom(mx, b), y = anFrom(mn, b); return { q: anJ(`${N} mempunyai empat keping kad yang bertulis digit ${anDan(anShuf(r, D))}. Semua kad itu disusun untuk membentuk satu nombor empat digit dalam ${anAs(b)}. Digit pertama nombor itu bukan 0.`, 'Tulis nombor terbesar dan nombor terkecil yang boleh dibentuk.', 'Hitung beza antara nilai kedua-dua nombor itu dalam asas sepuluh.'), ans: anA(`Terbesar: ${anN(mx, b)}, terkecil: ${anN(mn, b)}`, anV(x - y)), work: ['Nombor terbesar: susun digit dari besar kepada kecil.', `Nombor terkecil: letakkan ${D[1]} pada tempat pertama, kemudian 0, ${D[2]} dan ${D[3]}.`, `${anN(mx, b)} = ${anV(x)}<sub>10</sub>, ${anN(mn, b)} = ${anV(y)}<sub>10</sub>`, `Beza = ${anV(x)} − ${anV(y)} = ${anV(x - y)}`] }; },
  r => { const [b, s, t] = r.p([[5, '341', '403'], [6, '253', '305'], [4, '233', '301'], [7, '265', '312']]), x = anFrom(s, b), y = anFrom(t, b), [M, N] = r.p([['Devi', 'Arif'], ['Li Wen', 'Hafiz'], ['Sofea', 'Kumar']]); return { q: anJ(`Dalam satu permainan, ${b} keping token gangsa boleh ditukar dengan sekeping token perak dan ${b} keping token perak boleh ditukar dengan sekeping token emas. Jadual menunjukkan token yang dikumpulkan oleh ${M} dan ${N}.`, `Tulis kutipan setiap pemain sebagai nombor dalam ${anAs(b)}.`, 'Siapakah yang mempunyai kutipan yang lebih tinggi? Hitung bezanya dalam bilangan token gangsa.'), ans: anA(`${M}: ${anN(s, b)}, ${N}: ${anN(t, b)}`, `${y > x ? N : M}, lebih ${Math.abs(x - y)} keping token gangsa`), work: [`1 token perak = ${b} token gangsa, 1 token emas = ${anPw(b, 2)} token gangsa`, `${M}: ${anN(s, b)} = ${x}<sub>10</sub>`, `${N}: ${anN(t, b)} = ${y}<sub>10</sub>`, `Beza = ${Math.max(x, y)} − ${Math.min(x, y)} = ${Math.abs(x - y)}`], fig: anTbl(['Pemain', 'Emas', 'Perak', 'Gangsa'], [[M, ...s], [N, ...t]]) }; },
  r => { const [b, h, d, m] = r.p([[6, 2, 4, 3], [8, 1, 4, 6], [5, 3, 2, 10], [9, 4, 3, 15], [7, 5, 3, 14]]), k = m * d / b, s = `${h}${k}${d}`; return { q: anJ(`Diberi nombor ${anN(`${h}<i>k</i>${d}`, b)}. Nilai digit <i>k</i> dalam nombor itu ialah ${m} kali nilai digit ${d}.`, 'Cari nilai <i>k</i>.', 'Hitung nilai nombor itu dalam asas sepuluh.'), ans: anA(`<i>k</i> = ${k}`, `${anFrom(s, b)}<sub>10</sub>`), work: [`Nilai digit <i>k</i> = <i>k</i> × ${b} dan nilai digit ${d} = ${d} × 1 = ${d}`, `${b}<i>k</i> = ${m} × ${d} = ${m * d}`, `<i>k</i> = ${m * d} ÷ ${b} = ${k}`, ...anKe10(s, b)] }; },
  r => { const v = r.p([26, 29, 34, 37, 45, 50]), B = r.p([[2, 5, 8], [3, 6, 9], [4, 7, 9]]); return { q: anJ(`Tulis tiga nombor berlainan asas yang mempunyai nilai ${v}<sub>10</sub>.`), ans: `Contoh jawapan: ${anDan(B.map(b => anB(v, b)))}`, work: [...B.map(b => `${anB(v, b)} = ${anTo(v, b).split('').map((d, i, a) => d * b ** (a.length - 1 - i)).join(' + ')} = ${v}`), 'Terima jawapan lain yang betul.'] }; },
  r => { const [b, c] = r.p([[4, 7], [5, 9], [6, 9], [3, 6], [5, 8]]), x = b ** 3 - 1, y = c * c; return { q: anJ(`<i>P</i> ialah nombor tiga digit yang terbesar dalam ${anAs(b)}. <i>Q</i> ialah nombor tiga digit yang terkecil dalam ${anAs(c)}.`, 'Tulis nombor <i>P</i> dan nombor <i>Q</i>.', 'Antara <i>P</i> dengan <i>Q</i>, yang manakah mempunyai nilai yang lebih besar? Tunjukkan pengiraan anda.'), ans: anA(`<i>P</i> = ${anB(x, b)}, <i>Q</i> = ${anB(y, c)}`, x > y ? '<i>P</i>' : '<i>Q</i>'), work: [`Digit terbesar dalam ${anAs(b)} ialah ${b - 1}, maka <i>P</i> = ${anB(x, b)}.`, `Nombor tiga digit yang terkecil bermula dengan 1 diikuti 0, maka <i>Q</i> = ${anB(y, c)}.`, `<i>P</i> = ${x}<sub>10</sub> dan <i>Q</i> = ${y}<sub>10</sub>`, `${Math.max(x, y)} &gt; ${Math.min(x, y)}`] }; }
]);

/* =================== 2.1.2 Penukaran asas =================== */
AN.dari10 = r => { const b = r.i(2, 9), n = b === 2 ? r.i(20, 120) : r.i(b * b + 5, Math.min(b ** 4 - 1, 900)); return anQ(`Tukar ${n}<sub>10</sub> kepada nombor dalam ${anAs(b)}.`, anB(n, b), anBahagi(n, b)); };
AN.ke10 = (r, i) => {
  const b = r.i(2, 9), s = anRand(r, b, b === 2 ? 6 : b < 6 ? 4 : 3);
  return anQ(`Tukar ${anN(s, b)} kepada nombor dalam asas sepuluh.`, `${anV(anFrom(s, b))}<sub>10</sub>`, anKe10(s, b));
};
AN.duaLapan = r => { const s = anTo(r.i(9, 500), 2); return anQ(`Tukar ${anN(s, 2)} kepada nombor dalam asas lapan.`, anB(anFrom(s, 2), 8), anDuaLapan(s)); };
AN.lapanDua = r => { const s = anTo(r.i(10, 660), 8); return anQ(`Tukar ${anN(s, 8)} kepada nombor dalam asas dua.`, anB(anFrom(s, 8), 2), anLapanDua(s)); };
AN.jadual38 = r => {
  const s = anRand(r, 8, 4), g = s.split('').map(d => (+d).toString(2).padStart(3, '0')), h = r.i(0, 1) ? [0, 2] : [1, 3], T = B => anTbl(null, [['Asas lapan', ...s.split('').map((d, i) => (h.includes(i) && !B ? '' : d))], ['Asas dua', ...g.map((d, i) => (!h.includes(i) && !B ? '' : d))]]);
  const v = anFrom(s, 8), H = [0, 1, 2, 3].filter(i => !h.includes(i));
  return anQ('Jadual menunjukkan cara menukar satu nombor dalam asas lapan kepada asas dua. Lengkapkan jadual itu. Seterusnya, tulis nombor tersebut dalam asas dua.', `Asas lapan: ${h.map(i => s[i]).join(' dan ')}<br>Asas dua: ${H.map(i => g[i]).join(' dan ')}<br>${anN(s, 8)} = ${anB(v, 2)}`, ['Setiap digit dalam asas lapan setara dengan tiga digit dalam asas dua.', ...h.map(i => `${anN(g[i], 2)} = ${s[i]}`), ...H.map(i => `${s[i]} = ${anN(g[i], 2)}`), `Gabungkan semua digit asas dua: ${anB(v, 2)}`], T(false), T(true));
};
AN.kembang = r => {
  const b = r.i(3, 9); let s; do s = anRand(r, b, 4); while (!/0/.test(s) || /00/.test(s)); const t = s.split('').map((d, i) => (d === '0' ? null : i === 3 ? d : `${d} × ${anPw(b, 3 - i)}`)).filter(Boolean).map(x => (x.length > 1 ? `(${x})` : x));
  return anQ(`Tulis ${t.join(' + ')} sebagai satu nombor dalam ${anAs(b)}.`, anN(s, b), ['Setiap pekali ialah digit pada nilai tempat masing-masing.', ...s.split('').map((d, i) => `Digit pada nilai tempat ${anPw(b, 3 - i)} ialah ${d}.`)]);
};
AN.antara = r => { let b, c; do { b = r.i(2, 9); c = r.i(2, 9); } while (b === c || (b === 2 && c === 8) || (b === 8 && c === 2)); const s = b === 2 ? anRand(r, 2, 6) : c === 2 ? anTo(r.i(20, 120), b) : anRand(r, b, 3), v = anFrom(s, b); return anQ(`Tukar ${anN(s, b)} kepada nombor dalam ${anAs(c)}.`, anB(v, c), [...anKe10(s, b), ...anBahagi(v, c)]); };
AN.nilaiKe = r => { const b = r.i(5, 9), c = r.p([2, 3, 4]), k = r.i(0, 1); let s; do s = anRand(r, b, 3); while (s[k] === '0' || new Set(s).size < 3); const d = +s[k], v = d * b ** (2 - k); return anQ(`Tukar nilai digit ${d} dalam nombor ${anN(s, b)} kepada nombor dalam ${anAs(c)}.`, anB(v, c), [`Nilai digit ${d} = ${d} × ${anPw(b, 2 - k)} = ${v}<sub>10</sub>`, ...anBahagi(v, c)]); };
AN.tangga = r => {
  const b = r.i(3, 8), n = r.i(b * b * 2, b ** 3 - 1), L = []; let m = n; while (m) { L.push([m, m % b]); m = Math.floor(m / b); }
  const T = B => { const H = (L.length + 1) * 44 + 14; return anSvg(300, H, L.map(([x, y], i) => { const Y = 28 + i * 44, p = i === 1, q = i === 0; return anT(70, Y, String(b), 'pa', 22) + `<path d="M92 ${Y - 18}V${Y + 18}H190" fill="none" style="stroke:var(--mu)" stroke-width="2"/>` + anT(140, Y, p && !B ? anSi('p') : x, p ? 'pk' : 'tx', 22) + anT(222, Y, `– ${q && !B ? anSi('q') : y}`, q ? 'pk' : 'am', 22); }).join('') + anT(140, 28 + L.length * 44, '0', 'tx', 22), 'Pembahagian berulang'); };
  return anQ(`Gambar rajah menunjukkan cara menukar ${n}<sub>10</sub> kepada nombor dalam ${anAs(b)}.<br>Cari nilai <i>p</i> dan nilai <i>q</i>. Seterusnya, nyatakan ${n}<sub>10</sub> dalam ${anAs(b)}.`, `<i>p</i> = ${L[1][0]}, <i>q</i> = ${L[0][1]}<br>${n}<sub>10</sub> = ${anB(n, b)}`, [`${n} ÷ ${b} = ${L[1][0]} baki ${L[0][1]}`, `Maka, <i>p</i> = ${L[1][0]} dan <i>q</i> = ${L[0][1]}.`, `Baca baki dari bawah ke atas: ${anB(n, b)}`], T(false), T(true));
};
AN.silapTukar = (r, i) => {
  const t = i == null ? r.i(0, 2) : i % 3, N = r.p(ANNAMA);
  if (t === 1) { let s; do s = anTo(r.i(20, 250), 2); while (s.length % 3 === 0); const L = Math.ceil(s.length / 3) * 3, x = s.padEnd(L, '0').match(/.{3}/g).map(y => parseInt(y, 2)).join(''), k = s.match(/.{1,3}/g).join(' | '); return anQ(`${N} mengasingkan digit bagi ${anN(s, 2)} dari kiri ke kanan sebagai ${k}, lalu mendapat ${anN(s.match(/.{1,3}/g).map(y => parseInt(y, 2)).join(''), 8)}.<br>Apakah kesilapan ${N}? Tulis jawapan yang betul dalam asas lapan.`, `Digit mesti diasingkan dari kanan ke kiri. Jawapan yang betul ialah ${anB(anFrom(s, 2), 8)}.`, anDuaLapan(s)); }
  const b = r.i(3, 8); let n, s, x; do { n = r.i(b * b, b ** 3 - 1); s = anTo(n, b); x = s.split('').reverse().join(''); } while (x === s || x[0] === '0');
  const ok = t === 2; return anQ(`${N} menukar ${n}<sub>10</sub> kepada ${anAs(b)} dan mendapat ${anN(ok ? s : x, b)}. Adakah jawapan ${N} betul? Tunjukkan pengiraan anda.`, ok ? 'Betul.' : `Tidak betul. ${N} membaca baki dari atas ke bawah. Jawapan yang betul ialah ${anN(s, b)}.`, anBahagi(n, b));
};
AN.sama = (r, i) => {
  const ok = i == null ? r.i(0, 1) : i % 2 === 0, [b, c] = anShuf(r, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2), v = r.i(20, 90), w = ok ? v : v + r.p([-2, -1, 1, 2]);
  return anQ(`Tentukan sama ada ${anB(v, b)} dan ${anB(w, c)} mempunyai nilai yang sama atau tidak. Tunjukkan pengiraan anda.`, ok ? `Sama. Kedua-duanya bernilai ${v}<sub>10</sub>.` : `Tidak sama. ${anB(v, b)} = ${v}<sub>10</sub> tetapi ${anB(w, c)} = ${w}<sub>10</sub>.`, [...anKe10(anTo(v, b), b), ...anKe10(anTo(w, c), c)]);
};
const anSatu = s => s.split('').filter(c => c === '1').length;
AN.k2 = anKes([
  r => { const [s, t] = r.p([['527', '431'], ['463', '715'], ['615', '342'], ['734', '526']]), x = anB(anFrom(s, 8), 2), u = t.split('').map(d => (+d).toString(2).padStart(3, '0')).join(''); return { q: anJ('Sebuah peti keselamatan menggunakan kod tiga digit dalam asas lapan. Kod itu dipaparkan oleh sembilan biji lampu. Lampu yang menyala mewakili digit 1 dan lampu yang padam mewakili digit 0 dalam asas dua.', `Tukar kod ${anN(s, 8)} kepada asas dua. Berapakah bilangan lampu yang menyala?`, 'Gambar rajah menunjukkan paparan bagi satu kod yang lain. Tulis kod itu dalam asas lapan.'), ans: anA(`${x}, ${anSatu(anTo(anFrom(s, 8), 2))} biji lampu`, anN(t, 8)), work: [...anLapanDua(s), `Bilangan digit 1 ialah ${anSatu(anTo(anFrom(s, 8), 2))}.`, `Paparan lampu: ${anN(u, 2)}`, anKumpul3(u).map(y => `${y} → ${parseInt(y, 2)}`).join(', ')], fig: anLamps(u) }; },
  r => { const [v, N] = r.p([[13, 'Mei Xin'], [11, 'Danish'], [9, 'Priya'], [17, 'Hafiz']]), s = anTo(v, 2).padStart(5, '0'), t = anTo(v + 1, 2).padStart(5, '0'); return { q: anJ(`Kek hari jadi ${N} dihiasi dengan sebaris lima batang lilin yang mewakili umurnya dalam asas dua. Lilin yang menyala mewakili digit 1 dan lilin yang padam mewakili digit 0. Gambar rajah menunjukkan lilin pada kek itu.`, `Berapakah umur ${N}?`, `Pada hari jadinya tahun hadapan, lilin yang manakah perlu dinyalakan? Nyatakan kedudukannya dari kiri.`), ans: anA(`${v} tahun`, `Lilin ${anDan(t.split('').map((c, i) => (c === '1' ? ANBIL[i + 1] : '')).filter(Boolean))}`), work: [`${s.replace(/^0+/, '')}<sub>2</sub> = ${s.split('').map((c, i) => (c === '1' ? 2 ** (4 - i) : 0)).filter(Boolean).join(' + ')} = ${v}<sub>10</sub>`, `Umur pada tahun hadapan = ${v + 1} tahun`, `${v + 1}<sub>10</sub> = ${anB(v + 1, 2)}`, `Lima batang lilin: ${t.split('').join(' ')}`], fig: anLilin(s), figAns: anLilin(t) }; },
  r => { const [b, n] = r.p([[5, 438], [5, 367], [4, 183], [4, 219], [6, 527]]), s = anTo(n, b).padStart(4, '0'), P = [b ** 3, b * b, b, 1], j = s.split('').reduce((t, c) => t + +c, 0), G = P.map((p, i) => [p, +s[i]]).filter(x => x[1]); return { q: anJ(`Sebuah penimbang menggunakan pemberat ${P[3]} g, ${P[2]} g, ${P[1]} g dan ${P[0]} g. Terdapat ${b - 1} biji bagi setiap jenis pemberat. Encik Raju ingin menimbang ${n} g serbuk kari dengan bilangan pemberat yang paling sedikit.`, `Tukar ${n} kepada nombor dalam ${anAs(b)}.`, 'Seterusnya, nyatakan pemberat yang perlu digunakan.'), ans: anA(anB(n, b), G.map(([p, k]) => `${k} biji pemberat ${p} g`).join(', ')), work: [...anBahagi(n, b), `Setiap digit ialah bilangan pemberat bagi nilai tempat itu.`, `Semak: ${G.map(([p, k]) => `${k} × ${p}`).join(' + ')} = ${n}`, `Jumlah pemberat = ${j} biji`] }; },
  r => { const [x, y, z, b] = r.p([[58, 61, 55, 4], [47, 44, 49, 3], [73, 70, 76, 5], [66, 68, 63, 4]]), [p, q, t] = [7, 5, 9], A = [['Haziq', anB(x, p), x], ['Jia Hao', anB(y, q), y], ['Suresh', anB(z, t), z]], m = A.reduce((u, v) => (v[2] > u[2] ? v : u)); return { q: anJ('Haziq, Jia Hao dan Suresh mengumpul setem. Mereka mencatat bilangan setem masing-masing dalam asas yang berbeza seperti dalam jadual.', 'Siapakah yang mempunyai setem paling banyak?', `Tulis jumlah setem mereka bertiga dalam ${anAs(b)}.`), ans: anA(m[0], anB(x + y + z, b)), work: [...A.map(u => `${u[1]} = ${u[2]}<sub>10</sub>`), `${m[2]} ialah bilangan yang paling besar.`, `Jumlah = ${x} + ${y} + ${z} = ${x + y + z}`, ...anBahagi(x + y + z, b)], fig: anTbl(['Nama', 'Bilangan setem'], A.map(u => [u[0], u[1]])) }; },
  r => { const [b, c, s] = r.p([[2, 4, '1101101'], [2, 4, '1011010'], [2, 4, '11100110'], [3, 9, '21102'], [3, 9, '120212']]), v = anFrom(s, b), g = s.padStart(Math.ceil(s.length / 2) * 2, '0').match(/.{2}/g); return { q: anJ(`Setiap digit dalam ${anAs(c)} setara dengan dua digit dalam ${anAs(b)}. Sebagai contoh, ${anB(c - 1, c)} = ${anB(c - 1, b)}.`, `Dengan mengasingkan setiap dua digit, tukar ${anN(s, b)} terus kepada ${anAs(c)}.`, 'Semak jawapan anda dengan menukar kedua-dua nombor itu kepada asas sepuluh.'), ans: anA(anB(v, c), `Kedua-duanya bernilai ${v}<sub>10</sub>.`), work: ['Asingkan setiap dua digit dari kanan ke kiri.', g.map(x => `${x} → ${parseInt(x, b)}`).join(', '), ...anKe10(s, b), ...anKe10(anTo(v, c), c)] }; },
  r => { const n = r.p([40, 45, 58, 60, 71]), b = Math.floor(Math.sqrt(n)) + 1; return { q: anJ(`Suria ingin menulis ${n}<sub>10</sub> sebagai nombor dua digit dalam satu asas yang kurang daripada sepuluh.<br>Cari asas terkecil yang boleh digunakan. Seterusnya, tulis ${n}<sub>10</sub> dalam asas itu.`), ans: `${anAs(b)[0].toUpperCase() + anAs(b).slice(1)}, ${anB(n, b)}`, work: ['Nombor dua digit dalam asas <i>n</i> mesti kurang daripada <i>n</i>².', `${b - 1}² = ${(b - 1) ** 2} tidak melebihi ${n}, tetapi ${b}² = ${b * b} melebihi ${n}.`, `Maka, asas terkecil ialah ${b}.`, `${n} = (${Math.floor(n / b)} × ${b}) + ${n % b}, maka ${n}<sub>10</sub> = ${anB(n, b)}.`] }; },
  r => { const [b, n] = r.p([[8, 406], [6, 197], [7, 333], [9, 520]]), s = anTo(n, b); return { q: anJ(`Encik Muthu mengutip ${n} biji manggis. Dia mengisi ${b} biji manggis ke dalam setiap beg dan ${b} beg ke dalam setiap bakul. Dia ingin memenuhkan sebanyak mungkin beg dan bakul.`, 'Berapakah bilangan bakul yang penuh, bilangan beg yang tidak dimasukkan ke dalam bakul dan bilangan manggis yang tinggal?', `Tulis ${n} dalam ${anAs(b)}. Apakah yang anda perhatikan?`), ans: anA(`${s[0]} buah bakul, ${s[1]} beg dan ${s[2]} biji manggis`, `${anN(s, b)}. Setiap digit sama dengan bilangan bakul, beg dan manggis yang tinggal.`), work: [`1 bakul = ${b} × ${b} = ${b * b} biji`, `${n} ÷ ${b * b} = ${s[0]} baki ${n % (b * b)}`, `${n % (b * b)} ÷ ${b} = ${s[1]} baki ${s[2]}`, ...anBahagi(n, b)] }; }
]);

/* =================== 2.1.3 Tambah dan tolak =================== */
const anPasTambah = (r, b, n, m) => { let a, c, t = 0; do { a = anRand(r, b, n); c = anRand(r, b, m); t++; } while (t < 60 && !anAdd(a, c, b).carry.some(Boolean)); return [a, c]; };
const anPasTolak = (r, b, n, m) => { let a, c; do { a = anRand(r, b, n); c = anRand(r, b, m); } while (anFrom(c, b) >= anFrom(a, b) || !anSub(a, c, b).w.some(x => /pinjam /.test(x))); return [a, c]; };
const anTA = (a, c, b) => { const R = anAdd(a, c, b); return [R.w.concat([anSemak(a, c, b, '+')]), anCol(a, c, R.s, b, '+', R.carry)]; };
const anTT = (a, c, b) => { const R = anSub(a, c, b); return [R.w.concat([anSemak(a, c, b, '−')]), anCol(a, c, R.s, b, '−')]; };
AN.tambah = r => { const b = r.i(3, 9), [a, c] = anPasTambah(r, b, 3, r.i(2, 3)), [w, f] = anTA(a, c, b); return anQ(`Hitung ${anN(a, b)} + ${anN(c, b)}.`, anB(anFrom(a, b) + anFrom(c, b), b), w, '', f); };
AN.tolak = r => { const b = r.i(3, 9), [a, c] = anPasTolak(r, b, 3, r.i(2, 3)), [w, f] = anTT(a, c, b); return anQ(`Hitung ${anN(a, b)} − ${anN(c, b)}.`, anB(anFrom(a, b) - anFrom(c, b), b), w, '', f); };
AN.duaT = r => { const a = anRand(r, 2, r.i(4, 5)), c = anRand(r, 2, r.i(3, 4)), [w, f] = anTA(a, c, 2); return anQ(`Hitung ${anN(a, 2)} + ${anN(c, 2)}.`, anB(anFrom(a, 2) + anFrom(c, 2), 2), w, '', f); };
AN.duaK = r => { const [a, c] = anPasTolak(r, 2, r.i(4, 5), r.i(2, 3)), [w, f] = anTT(a, c, 2); return anQ(`Hitung ${anN(a, 2)} − ${anN(c, 2)}.`, anB(anFrom(a, 2) - anFrom(c, 2), 2), w, '', f); };
AN.duaBhg = r => {
  const b = r.i(4, 9), g = () => String(r.i(1, b - 1)) + r.i(0, b - 1); let a, c, d, e;
  do { a = g(); c = g(); } while (+a[1] + +c[1] < b); do { d = g(); e = g(); } while (+d[0] <= +e[0] || +d[1] < +e[1]);
  const x = anAdd(a, c, b), y = anSub(d, e, b); return anQ(`Hitung nilai bagi setiap yang berikut.<span class="qj"><span class="bh"><b>(a)</b> ${anN(a, b)} + ${anN(c, b)}</span><span class="bh"><b>(b)</b> ${anN(d, b)} − ${anN(e, b)}</span></span>`, anA(anN(x.s, b), anN(y.s, b)), [...x.w, ...y.w]);
};
AN.tigaN = (r, i) => {
  const t = i == null ? r.i(0, 1) : i % 2, b = r.i(3, 9); let a, c, d; do { a = anRand(r, b, 3); c = anRand(r, b, 3); d = anRand(r, b, t ? 3 : 2); } while (t && anFrom(a, b) + anFrom(c, b) <= anFrom(d, b)); const m = anFrom(a, b) + anFrom(c, b), v = t ? m - anFrom(d, b) : m + anFrom(d, b), o = t ? '−' : '+';
  return anQ(`Hitung ${anN(a, b)} + ${anN(c, b)} ${o} ${anN(d, b)}.`, anB(v, b), [`Kira dari kiri ke kanan.`, `${anN(a, b)} + ${anN(c, b)} = ${anB(m, b)}`, `${anB(m, b)} ${o} ${anN(d, b)} = ${anB(v, b)}`, `Semak: ${anFrom(a, b)} + ${anFrom(c, b)} ${o} ${anFrom(d, b)} = ${anV(v)} dan ${anB(v, b)} = ${anV(v)}`]);
};
AN.campur = (r, i) => {
  const t = i == null ? r.i(0, 2) : i % 3, [b, c, d] = anShuf(r, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), g = x => anRand(r, x, x === 2 ? 5 : x < 5 ? 3 : 2);
  if (t === 0) { const S = [[g(b), b], [g(c), c], [g(d), d]], v = S.map(x => anFrom(...x)), z = v[0] + v[1] + v[2]; return anQ(`Hitung nilai ${S.map(x => anN(...x)).join(' + ')} dalam asas sepuluh.`, `${z}<sub>10</sub>`, [...S.map((x, k) => `${anN(...x)} = ${v[k]}<sub>10</sub>`), `${v.join(' + ')} = ${z}`]); }
  let s, u, x, y; do { s = anRand(r, b, b === 2 ? 6 : 3); u = g(c); x = anFrom(s, b); y = anFrom(u, c); } while (t === 1 && x - y < 5); const o = t === 1 ? '−' : '+', z = t === 1 ? x - y : x + y;
  return anQ(`Hitung ${anN(s, b)} ${o} ${anN(u, c)}. Berikan jawapan dalam ${anAs(d)}.`, anB(z, d), ['Asas kedua-dua nombor berbeza. Tukar kepada asas sepuluh dahulu.', `${anN(s, b)} = ${x}<sub>10</sub>, ${anN(u, c)} = ${y}<sub>10</sub>`, `${x} ${o} ${y} = ${z}`, ...anBahagi(z, d)]);
};
AN.hilang = r => {
  const b = r.i(4, 9), [a, c] = anPasTambah(r, b, 3, 3), R = anAdd(a, c, b), [x, y] = anShuf(r, [0, 1, 2]).slice(0, 2), A = a.slice(0, x) + 'p' + a.slice(x + 1), C = c.slice(0, y) + 'q' + c.slice(y + 1), w = []; let k = 0;
  for (let i = 2; i >= 0; i--) { const t = +a[i] + +c[i] + k, L = i === x || i === y; if (L) w.push(`${k ? '1 + ' : ''}${A[i] === 'p' ? '<i>p</i>' : A[i]} + ${C[i] === 'q' ? '<i>q</i>' : C[i]} = ${t >= b ? `${anB(t, b)} = ${t}<sub>10</sub>` : t}, maka <i>${i === x ? 'p' : 'q'}</i> = ${i === x ? a[i] : c[i]}.`); k = t >= b ? 1 : 0; }
  return anQ(`Gambar rajah menunjukkan penambahan dua nombor dalam ${anAs(b)}. Cari nilai <i>p</i> dan nilai <i>q</i>.`, `<i>p</i> = ${a[x]}, <i>q</i> = ${c[y]}`, ['Mulakan dari digit paling kanan.', ...w, anSemak(a, c, b, '+')], anCol(A, C, R.s, b, '+'), anCol(a, c, R.s, b, '+', R.carry));
};
AN.jadualT = r => {
  const b = r.i(4, 7), g = () => anShuf(r, Array.from({ length: b - 1 }, (_, i) => i + 1)).slice(0, 3).sort(); let H, V; do { H = g(); V = g(); } while (H[2] + V[2] < b || H[0] + V[0] >= b);
  let P; do P = anShuf(r, [0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 3); while (P.filter(k => V[Math.floor(k / 3)] + H[k % 3] >= b).length < 1); P.sort();
  const v = k => anTo(V[Math.floor(k / 3)] + H[k % 3], b), T = B => anTbl(['+', ...H], V.map((x, i) => [`<b>${x}</b>`, ...H.map((_, j) => { const k = i * 3 + j, q = P.indexOf(k); return q >= 0 && !B ? `<i>${'pqr'[q]}</i>` : v(k); })]));
  return anQ(`Jadual menunjukkan hasil tambah digit dalam ${anAs(b)}. Cari nilai <i>p</i>, <i>q</i> dan <i>r</i>.`, P.map((k, i) => `<i>${'pqr'[i]}</i> = ${v(k)}`).join(', '), P.map((k, i) => { const y = V[Math.floor(k / 3)], x = H[k % 3]; return `<i>${'pqr'[i]}</i>: ${y} + ${x} = ${y + x}${y + x >= b ? `<sub>10</sub> = ${anB(y + x, b)}` : ''}`; }), T(false), T(true));
};
AN.silapKira = (r, i) => {
  const t = i == null ? r.i(0, 2) : i % 3, N = r.p(ANNAMA), b = r.i(5, 8); let a, c, x; do { [a, c] = anPasTambah(r, b, 3, 3); x = t === 0 ? String(+a + +c) : anCarry(a, c, b); } while (t === 0 ? !/[89]/.test(x) && anMax(x) < b : x === anTo(anFrom(a, b) + anFrom(c, b), b)); const R = anAdd(a, c, b), h = t === 2 ? R.s : x;
  const sb = t === 0 ? `${N} menambah seperti nombor dalam asas sepuluh. Digit dalam ${anAs(b)} mesti kurang daripada ${b}.` : `${N} tidak membawa 1 ke nilai tempat seterusnya.`;
  return anQ(`${N} menghitung ${anN(a, b)} + ${anN(c, b)} dan mendapat ${h}<sub>${b}</sub>. Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, t === 2 ? 'Betul. Setiap hasil tambah digit telah ditukar kepada asas yang betul.' : `Tidak betul. ${sb} Jawapan yang betul ialah ${anN(R.s, b)}.`, anTA(a, c, b)[0], '', anTA(a, c, b)[1]);
};
AN.pola = r => {
  const b = r.i(3, 8), d = r.i(2, b + 2), v = r.i(b + 1, b * b), L = [0, 1, 2, 3, 4].map(k => anB(v + k * d, b));
  return anQ(`Nombor dalam ${anAs(b)} berikut disusun mengikut satu pola. Lengkapkan pola nombor itu.<br>${L.slice(0, 3).join(', ')}, ___, ___`, L.slice(3).join(', '), [`${L[1]} − ${L[0]} = ${anB(d, b)} dan ${L[2]} − ${L[1]} = ${anB(d, b)}`, `Polanya ialah menambah ${anB(d, b)}.`, `${L[2]} + ${anB(d, b)} = ${L[3]}`, `${L[3]} + ${anB(d, b)} = ${L[4]}`]);
};
AN.perimeter = (r, i) => {
  if (i == null ? r.i(0, 1) : i % 2) { const [[a, c, d], b] = r.p([[[17, 25, 28], 6], [[13, 20, 21], 5], [[15, 26, 29], 7], [[25, 39, 40], 8], [[10, 17, 21], 4]]), v = a + c + d; return anQ(`Gambar rajah menunjukkan sebuah segi tiga. Hitung perimeter segi tiga itu, dalam cm. Berikan jawapan dalam ${anAs(b)}.`, `${anB(v, b)} cm`, [`${anB(a, b)} + ${anB(c, b)} = ${anB(a + c, b)}`, `${anB(a + c, b)} + ${anB(d, b)} = ${anB(v, b)}`, `Semak: ${a} + ${c} + ${d} = ${v} dan ${anB(v, b)} = ${v}`], anTiga(`${anS(anTo(a, b), b, 20)}`, anS(anTo(c, b), b, 20), anS(anTo(d, b), b, 20))); }
  const b = r.i(4, 9), x = r.i(20, 45), y = r.i(9, x - 4), s = x + y; return anQ(`Gambar rajah menunjukkan sebuah segi empat tepat dengan ukuran dalam cm. Hitung perimeter segi empat tepat itu, dalam cm. Berikan jawapan dalam ${anAs(b)}.`, `${anB(2 * s, b)} cm`, [`Panjang + lebar = ${anB(x, b)} + ${anB(y, b)} = ${anB(s, b)}`, `Perimeter = ${anB(s, b)} + ${anB(s, b)} = ${anB(2 * s, b)}`, `Semak: 2 × (${x} + ${y}) = ${2 * s} dan ${anB(2 * s, b)} = ${2 * s}`], anSegi(anS(anTo(x, b), b, 20), anS(anTo(y, b), b, 20)));
};
AN.cariY = (r, i) => {
  const t = i == null ? r.i(0, 1) : i % 2, [b, c, d] = anShuf(r, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), x = r.i(20, 60), y = r.i(12, 48), Y = '<i>y</i>', z = t ? x + y : x;
  return anQ(t ? `Diberi ${anB(x, b)} + ${anN(Y, c)} = ${anB(z, d)}. Cari nilai ${Y}.` : `Diberi ${anN(Y, c)} − ${anB(x, b)} = ${anB(y, d)}. Cari nilai ${Y}.`, `${Y} = ${anTo(t ? y : x + y, c)}`, t ? [`${anB(x, b)} = ${x}<sub>10</sub>, ${anB(z, d)} = ${z}<sub>10</sub>`, `${anN(Y, c)} = ${z} − ${x} = ${y}<sub>10</sub>`, ...anBahagi(y, c)] : [`${anB(x, b)} = ${x}<sub>10</sub>, ${anB(y, d)} = ${y}<sub>10</sub>`, `${anN(Y, c)} = ${y} + ${x} = ${x + y}<sub>10</sub>`, ...anBahagi(x + y, c)]);
};
AN.k3 = anKes([
  r => { const [s, j, t] = r.p([[620, 145, 90], [540, 178, 125], [705, 236, 84], [480, 197, 150]]), a = anTo(s, 8), m = anTo(s - j, 8), z = s - j + t; return { q: anJ(`Rekod stok sebuah kedai alat tulis ditulis dalam asas lapan. Pada awal minggu, terdapat ${anN(a, 8)} batang pen. Sebanyak ${anB(j, 8)} batang pen dijual pada minggu itu. Kemudian, kedai itu menerima ${anB(t, 8)} batang pen yang baharu.`, 'Hitung bilangan pen yang ada sekarang dalam asas lapan.', 'Nyatakan bilangan itu dalam asas sepuluh.'), ans: anA(`${anB(z, 8)} batang`, `${z} batang`), work: [`${anN(a, 8)} − ${anB(j, 8)} = ${anN(m, 8)}`, `${anN(m, 8)} + ${anB(t, 8)} = ${anB(z, 8)}`, ...anKe10(anTo(z, 8), 8)] }; },
  r => { const [k, p, q, u] = r.p([[96, 45, 27, 30], [112, 58, 29, 21], [80, 37, 22, 24], [120, 61, 38, 19]]), g = k - p - q; return { q: anJ(`Sebuah peranti menyimpan data dalam unit MB. Kapasitinya ialah ${anB(k, 2)} MB. Peranti itu sudah mengandungi Fail <i>A</i> bersaiz ${anB(p, 2)} MB dan Fail <i>B</i> bersaiz ${anB(q, 2)} MB.`, 'Hitung jumlah saiz Fail <i>A</i> dan Fail <i>B</i> dalam asas dua.', `Fail <i>C</i> bersaiz ${anB(u, 2)} MB. Adakah peranti itu masih boleh menyimpan Fail <i>C</i>? Tunjukkan pengiraan anda.`), ans: anA(`${anB(p + q, 2)} MB`, `${g >= u ? 'Ya' : 'Tidak'}. Ruang yang tinggal ialah ${anB(g, 2)} MB, ${g >= u ? 'lebih' : 'kurang'} daripada ${anB(u, 2)} MB.`), work: [`${anB(p, 2)} + ${anB(q, 2)} = ${anB(p + q, 2)}`, `Ruang yang tinggal = ${anB(k, 2)} − ${anB(p + q, 2)} = ${anB(g, 2)}`, `${anB(g, 2)} = ${g}<sub>10</sub> dan ${anB(u, 2)} = ${u}<sub>10</sub>`] }; },
  r => { const [A, B, b] = r.p([[[28, 35, 19], [31, 22, 34], 6], [[17, 23, 14], [21, 12, 18], 4], [[33, 41, 27], [38, 25, 45], 7], [[24, 18, 23], [16, 27, 29], 5]]), h = A.reduce((x, y) => x + y), k = B.reduce((x, y) => x + y); return { q: anJ(`Jadual menunjukkan mata yang dikumpulkan oleh Pasukan Helang dan Pasukan Rajawali dalam tiga pusingan kuiz. Semua mata ditulis dalam ${anAs(b)}.`, `Hitung jumlah mata setiap pasukan dalam ${anAs(b)}.`, `Pasukan yang manakah menang? Hitung beza jumlah mata mereka dalam ${anAs(b)}.`), ans: anA(`Helang: ${anB(h, b)}, Rajawali: ${anB(k, b)}`, `Pasukan ${h > k ? 'Helang' : 'Rajawali'}, dengan beza ${anB(Math.abs(h - k), b)} mata`), work: [`Helang: ${A.map(x => anB(x, b)).join(' + ')} = ${anB(h, b)}`, `Rajawali: ${B.map(x => anB(x, b)).join(' + ')} = ${anB(k, b)}`, `Beza = ${anB(Math.max(h, k), b)} − ${anB(Math.min(h, k), b)} = ${anB(Math.abs(h - k), b)}`, `Semak: ${Math.max(h, k)} − ${Math.min(h, k)} = ${Math.abs(h - k)}`], fig: anTbl(['Pusingan', 'Helang', 'Rajawali'], [0, 1, 2].map(i => [i + 1, anB(A[i], b), anB(B[i], b)])) }; },
  r => { const [n, a, c] = r.p([[8, '24', '35'], [7, '36', '25'], [6, '25', '14'], [9, '47', '36'], [5, '13', '24']]), s = anTo(anFrom(a, n) + anFrom(c, n), n), u = +a[1] + +c[1]; return { q: anJ(`Diberi ${anN(a, '<i>n</i>')} + ${anN(c, '<i>n</i>')} = ${anN(s, '<i>n</i>')}.`, 'Cari nilai <i>n</i>.', `Hitung ${anN(s, '<i>n</i>')} − ${anN(c, '<i>n</i>')} dalam asas sepuluh.`), ans: anA(`<i>n</i> = ${n}`, `${anFrom(a, n)}<sub>10</sub>`), work: [`Tambah digit paling kanan: ${a[1]} + ${c[1]} = ${u}<sub>10</sub>, tetapi digit yang ditulis ialah ${s[1]}.`, `1 dibawa bernilai <i>n</i>, maka <i>n</i> = ${u} − ${s[1]} = ${n}.`, `Semak: ${anN(a, n)} + ${anN(c, n)} = ${anN(s, n)}`, `${anN(s, '<i>n</i>')} − ${anN(c, '<i>n</i>')} = ${anN(a, n)} = ${anFrom(a, n)}<sub>10</sub>`] }; },
  r => { const [b, a, c] = r.p([[6, '4215', '1352'], [7, '5143', '2356'], [5, '3214', '1423'], [8, '6235', '2571']]), R = anSub(a, c, b), A = a[0] + '?' + a.slice(2), C = c.slice(0, 2) + '?' + c[3], S = R.s; return { q: anJ(`Gambar rajah menunjukkan penolakan dua nombor dalam ${anAs(b)}. Dua digit telah terpadam. Cari kedua-dua digit itu.`), ans: `Digit yang terpadam ialah ${a[1]} pada nombor atas dan ${c[2]} pada nombor bawah.`, work: [`Gunakan operasi songsang: ${anN(S, b)} + nombor bawah = nombor atas.`, `Digit kedua dari kanan: ${S[2]} + ${c[2]}${+S[3] + +c[3] >= b ? ' + 1' : ''} memberi digit ${a[2]} dalam ${anAs(b)}.`, `Digit kedua dari kiri: ${S[1]} + ${c[1]}${+S[2] + +c[2] + (+S[3] + +c[3] >= b ? 1 : 0) >= b ? ' + 1' : ''} memberi digit ${a[1]} dalam ${anAs(b)}.`, `Semak: ${anN(S, b)} + ${anN(c, b)} = ${anN(a, b)}`], fig: anCol(A, C, S, b, '−'), figAns: anCol(a, c, S, b, '−') }; },
  r => { const [x, y, b] = r.p([[47, 29, 4], [68, 35, 6], [90, 53, 7], [59, 24, 5]]); return { q: anJ(`Hasil tambah dua nombor ialah ${anB(x + y, b)}. Salah satu daripada nombor itu ialah ${anB(y, b)}.`, `Cari nombor yang satu lagi dalam ${anAs(b)}.`, `Cari beza antara dua nombor itu dalam ${anAs(b)}.`), ans: anA(anB(x, b), anB(x - y, b)), work: [`Nombor yang satu lagi = ${anB(x + y, b)} − ${anB(y, b)} = ${anB(x, b)}`, `Beza = ${anB(x, b)} − ${anB(y, b)} = ${anB(x - y, b)}`, `Semak: ${x} + ${y} = ${x + y} dan ${x} − ${y} = ${x - y}`] }; },
  r => { const [x, y, z, b, c, d, e] = r.p([[36, 48, 60, 5, 7, 6, 4], [45, 52, 38, 6, 8, 5, 9], [54, 40, 66, 7, 3, 8, 5], [65, 72, 80, 8, 9, 7, 6]]), P = x + y + z; return { q: anJ(`Sebidang kebun berbentuk segi tiga dipagari di sekelilingnya. Panjang pagar yang digunakan ialah ${anB(P, b)} m. Dua sisi kebun itu masing-masing berukuran ${anB(x, c)} m dan ${anB(y, d)} m.<br>Hitung panjang sisi yang ketiga, dalam m. Berikan jawapan dalam ${anAs(e)}.`), ans: `${anB(z, e)} m`, work: [`${anB(P, b)} = ${P}<sub>10</sub>, ${anB(x, c)} = ${x}<sub>10</sub>, ${anB(y, d)} = ${y}<sub>10</sub>`, `Panjang sisi ketiga = ${P} − ${x} − ${y} = ${z} m`, ...anBahagi(z, e)] }; }
]);

/* =================== 2.1.4 Penyelesaian masalah =================== */
AN.urutan = r => { const b = r.i(2, 9), v = b === 2 ? r.i(4, 14) : b * r.i(2, b) - r.i(1, 3); return anQ(`Lengkapkan urutan nombor ${anAs(b)} yang berikut mengikut tertib menaik.<br>${anB(v, b)}, ___, ___, ___`, [1, 2, 3].map(k => anB(v + k, b)).join(', '), ['Tambah 1 kepada setiap nombor untuk mendapatkan nombor yang seterusnya.', ...[0, 1, 2].map(k => `${anB(v + k, b)} + ${anN(1, b)} = ${anB(v + k + 1, b)}`)]); };
AN.banding = r => { const [b, c] = anShuf(r, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2), x = r.i(20, 120), y = Math.max(12, x + r.p([-9, -5, -2, 2, 4, 8])), o = r.p(['&gt;', '&lt;']), ok = o === '&gt;' ? x > y : x < y; return anQ(`Tentukan sama ada ${anB(x, b)} ${o} ${anB(y, c)} adalah benar atau palsu.`, ok ? 'Benar' : 'Palsu', [`${anB(x, b)} = ${x}<sub>10</sub>`, `${anB(y, c)} = ${y}<sub>10</sub>`, `${x} ${x > y ? '&gt;' : '&lt;'} ${y}, maka ${anB(x, b)} ${o} ${anB(y, c)} adalah ${ok ? 'benar' : 'palsu'}.`]); };
AN.cariP = r => {
  const b = r.i(4, 9), s = anRand(r, b, 3), k = r.i(0, 1), d = +s[k], p = 2 - k, v = anFrom(s, b), P = '<i>p</i>', L = v - d * b ** p;
  return anQ(`Diberi ${anN(s.slice(0, k) + P + s.slice(k + 1), b)} = ${v}<sub>10</sub>. Cari nilai ${P}.`, `${P} = ${d}`, [`${s.split('').map((c, i) => `(${i === k ? P : c} × ${anPw(b, 2 - i)})`).join(' + ')} = ${v}`, `${b ** p}${P} + ${L} = ${v}`, `${b ** p}${P} = ${v - L}`, `${P} = ${v - L} ÷ ${b ** p} = ${d}`]);
};
AN.cariN = r => { const n = r.i(4, 9), a = r.i(2, n - 1), c = r.i(1, n - 1), v = a * n + c, N = '<i>n</i>'; return anQ(`Diberi ${anN(`${a}${c}`, N)} = ${v}<sub>10</sub>. Cari nilai ${N}.`, `${N} = ${n}`, [`(${a} × ${N}<sup>1</sup>) + (${c} × ${N}<sup>0</sup>) = ${v}`, `${a}${N} + ${c} = ${v}`, `${a}${N} = ${v - c}`, `${N} = ${v - c} ÷ ${a} = ${n}`]); };
AN.harian = anKes([
  r => { const [x, y, b] = r.p([[45, 38, 4], [57, 64, 5], [72, 49, 6], [86, 55, 7]]), z = x + y; return { q: anJ(`${r.p(['Puan Rohani', 'Puan Chua', 'Puan Letchumi'])} menjual ${anB(x, b)} biji kuih pada hari Sabtu dan ${anB(y, b)} biji kuih pada hari Ahad.<br>Berapakah jumlah kuih yang dijual pada dua hari itu? Berikan jawapan dalam ${anAs(b)}.`), ans: `${anB(z, b)} biji`, work: [`${anB(x, b)} + ${anB(y, b)} = ${anB(z, b)}`, `Semak: ${x} + ${y} = ${z} dan ${anB(z, b)} = ${z}`] }; },
  r => { const [x, y, b] = r.p([[38, 13, 8], [42, 15, 7], [35, 16, 6], [40, 17, 9]]); return { q: anJ(`Sebuah bas membawa ${anB(x, b)} orang penumpang. Di sebuah perhentian, ${anB(y, b)} orang penumpang turun dan tiada penumpang yang naik.<br>Berapakah bilangan penumpang yang masih berada di dalam bas itu? Berikan jawapan dalam ${anAs(b)}.`), ans: `${anB(x - y, b)} orang`, work: [`${anB(x, b)} − ${anB(y, b)} = ${anB(x - y, b)}`, `Semak: ${x} − ${y} = ${x - y} dan ${anB(x - y, b)} = ${x - y}`] }; },
  r => { const [v, b] = r.p([[150, 6], [185, 7], [210, 5], [240, 8]]); return { q: anJ(`Panjang sehelai kain batik ialah ${anB(v, b)} cm. Nyatakan panjang kain batik itu, dalam cm, sebagai nombor dalam asas sepuluh.`), ans: `${v} cm`, work: anKe10(anTo(v, b), b) }; },
  r => { const [v, b] = r.p([[128, 5], [96, 4], [147, 6], [200, 7]]); return { q: anJ(`Seramai ${v} orang murid menyertai larian amal sekolah. Tulis bilangan murid itu sebagai nombor dalam ${anAs(b)}.`), ans: `${anB(v, b)} orang`, work: anBahagi(v, b) }; }
]);
AN.tali = r => { const [v, b, c, d] = r.p([[20, 5, 7, 4], [18, 4, 5, 8], [24, 9, 5, 6], [32, 6, 9, 5], [15, 4, 8, 6], [27, 7, 4, 9]]); return anQ(`Gambar rajah menunjukkan seutas tali yang dipotong kepada tiga bahagian yang sama panjang. Cari nilai <i>x</i>.`, `<i>x</i> = ${anTo(2 * v, c)}`, [`${anB(v, b)} = ${v}<sub>10</sub>, ${anB(3 * v, d)} = ${3 * v}<sub>10</sub>`, `Panjang setiap bahagian = ${3 * v} ÷ 3 = ${v}`, `<i>x</i><sub>${c}</sub> = ${v} + ${v} = ${2 * v}<sub>10</sub>`, ...anBahagi(2 * v, c)], anTali(['0', anS(anTo(v, b), b, 21), anS(anSi('x'), c, 21), anS(anTo(3 * v, d), d, 21)])); };
AN.isiUrutan = r => {
  const B = anShuf(r, [2, 3, 4, 5, 6, 7, 8, 9]), v = r.i(30, 125), b = [B[0], B[1], B[2], B[1], B[3]], L = b.map((x, k) => anB(v + k, x)), H = r.p([[2, 3], [1, 3], [2, 4]]);
  return anQ(`Lima nombor berikut ialah nombor berturutan yang disusun mengikut tertib menaik. Isi tempat kosong dengan nombor dalam asas yang diberikan.<br>${L.map((x, k) => (H.includes(k) ? `___<sub>${b[k]}</sub>` : x)).join(', ')}`, H.map(k => L[k]).join(', '), [`${L[0]} = ${v}<sub>10</sub>`, `Lima nombor itu dalam asas sepuluh ialah ${[0, 1, 2, 3, 4].map(k => v + k).join(', ')}.`, ...H.map(k => `${v + k}<sub>10</sub> = ${L[k]}`)]);
};
AN.cariN2 = r => { const n = r.i(4, 9), a = r.i(0, Math.min(4, n - 1)), c = r.i(0, n - 1), v = n * n + a * n + c, N = '<i>n</i>', k = v - c, t = a ? ` + ${a > 1 ? a : ''}${N}` : ''; return anQ(`Diberi ${anN(`1${a}${c}`, N)} = ${v}<sub>10</sub>. Cari nilai ${N}.`, `${N} = ${n}`, [...(a || c ? [`${N}²${t}${c ? ` + ${c}` : ''} = ${v}`] : []), ...(a ? [`${N}²${t} − ${k} = 0`, `(${N} − ${n})(${N} + ${n + a}) = 0`, `${N} = ${n} atau ${N} = −${n + a}`] : [`${N}² = ${k}`]), `Asas nombor mestilah positif, maka ${N} = ${n}.`]); };
AN.situasi = anKes([
  r => { const [m, b] = r.p([[[76, 68, 52], 5], [[81, 66, 58], 4], [[63, 77, 70], 6], [[59, 84, 72], 7]]), N = r.p(ANNAMA), B = r.p([[9, 5, 2], [8, 4, 7], [6, 9, 3]]), M = Math.max(...m), k = Math.min(...m), S = ['Sejarah', 'Matematik', 'Bahasa Melayu']; return { q: anJ(`Jadual menunjukkan markah ${N} dalam tiga mata pelajaran. Setiap markah ditulis dalam asas yang berbeza.`, `Hitung jumlah markah ${N} dalam asas sepuluh.`, `Hitung beza antara markah tertinggi dengan markah terendah. Berikan jawapan dalam ${anAs(b)}.`), ans: anA(m[0] + m[1] + m[2] + ' markah', `${anB(M - k, b)} markah`), work: [...m.map((v, i) => `${S[i]}: ${anB(v, B[i])} = ${v}<sub>10</sub>`), `Jumlah = ${m.join(' + ')} = ${m[0] + m[1] + m[2]}`, `Beza = ${M} − ${k} = ${M - k}`, ...anBahagi(M - k, b)], fig: anTbl(['Mata pelajaran', 'Markah'], m.map((v, i) => [S[i], anB(v, B[i])])) }; },
  r => { const [p, q, x, y, b, c] = r.p([[85, 72, 49, 38, 5, 7], [120, 95, 78, 60, 6, 9], [64, 90, 45, 66, 4, 8], [150, 135, 112, 90, 7, 4]]), [M, N] = r.p([['Puan Santhi', 'Puan Amirah'], ['Puan Wong', 'Puan Halimah']]); return { q: anJ(`Sebuah kedai menjual dua jenama beg sekolah dengan harga diskaun. Harga asal beg jenama <i>K</i> ialah RM${p} dan harga asal beg jenama <i>L</i> ialah RM${q}. Selepas diskaun, ${M} membeli beg jenama <i>K</i> dengan harga RM${anB(x, b)} dan ${N} membeli beg jenama <i>L</i> dengan harga RM${anB(y, c)}.<br>Siapakah yang mendapat diskaun yang lebih tinggi? Tunjukkan pengiraan anda.`), ans: `${p - x > q - y ? M : N}`, work: [`${anB(x, b)} = ${x}<sub>10</sub>, maka diskaun ${M} = RM${p} − RM${x} = RM${p - x}`, `${anB(y, c)} = ${y}<sub>10</sub>, maka diskaun ${N} = RM${q} − RM${y} = RM${q - y}`, `RM${Math.max(p - x, q - y)} &gt; RM${Math.min(p - x, q - y)}`] }; },
  r => { const [u, d, b] = r.p([[42, 30, 5], [36, 31, 4], [58, 28, 6], [65, 30, 7]]), T = u * d, H = { 30: 'April', 31: 'Mac', 28: 'Februari' }; return { q: anJ(`Sebuah muzium menerima ${anB(T, b)} orang pelawat pada bulan ${H[d]} 2027. Muzium itu dibuka setiap hari.<br>Hitung purata bilangan pelawat sehari pada bulan itu. Berikan jawapan dalam ${anAs(b)}.`), ans: `${anB(u, b)} orang`, work: [`${anB(T, b)} = ${anV(T)}<sub>10</sub>`, `Bulan ${H[d]} 2027 mempunyai ${d} hari.`, `Purata = ${anV(T)} ÷ ${d} = ${u}`, ...anBahagi(u, b)] }; }
]);
AN.k4 = anKes([
  r => { const [p, l, b] = r.p([[84, 45, 4], [60, 35, 6], [90, 40, 5], [70, 48, 7]]), P = 2 * (p + l); return { q: anJ(`Gambar rajah menunjukkan sebidang tapak perkhemahan berbentuk segi empat tepat. Kawasan berlorek digunakan untuk mendirikan khemah dan kawasan yang selebihnya digunakan untuk permainan. Perimeter tapak perkhemahan itu ialah ${anB(P, b)} m.`, 'Cari nilai <i>x</i> dalam asas sepuluh.', 'Hitung luas, dalam m², kawasan untuk mendirikan khemah.'), ans: anA(`<i>x</i> = ${l}`, `${anV(p * l / 2)} m²`), work: [`${anB(P, b)} = ${P}<sub>10</sub>`, `2(${p} + <i>x</i>) = ${P}, maka ${p} + <i>x</i> = ${P / 2}`, `<i>x</i> = ${P / 2} − ${p} = ${l}`, `Luas = ${fr(1, 2)} × ${p} × ${l} = ${anV(p * l / 2)} m²`], fig: anSegi(`${p} m`, `${anSi('x')} m`, true) }; },
  r => { const [n, a, c, d, b] = r.p([[120, 3, 4, 10, 8], [180, 4, 6, 9, 7], [200, 5, 8, 4, 6], [240, 3, 5, 8, 9]]), z = n - n / a - n / c - n / d; return { q: anJ(`Sebuah tapak semaian mempunyai ${n} batang anak pokok. ${fr(1, a)} daripadanya ialah anak pokok cili, ${fr(1, c)} ialah anak pokok terung, ${fr(1, d)} ialah anak pokok bendi dan selebihnya ialah anak pokok tomato.<br>Berapakah bilangan anak pokok tomato? Berikan jawapan dalam ${anAs(b)}.`), ans: `${anB(z, b)} batang`, work: [`Cili: ${n} ÷ ${a} = ${n / a}`, `Terung: ${n} ÷ ${c} = ${n / c}`, `Bendi: ${n} ÷ ${d} = ${n / d}`, `Tomato: ${n} − ${n / a} − ${n / c} − ${n / d} = ${z}`, ...anBahagi(z, b)] }; },
  r => { const [h, k, b, c] = r.p([[80, 25, 4, 7], [120, 30, 5, 8], [150, 20, 6, 9], [90, 40, 7, 5]]), z = h * (100 - k) / 100, N = r.p(['Kishen', 'Farhan', 'Boon Keat']); return { q: anJ(`${N} membeli sepasang kasut sukan yang diberi diskaun ${k}%. Harga asal kasut itu ialah RM${anB(h, b)}.<br>Hitung harga kasut itu selepas diskaun. Berikan jawapan dalam ${anAs(c)}.`), ans: `RM${anB(z, c)}`, work: [`Harga asal = ${anB(h, b)} = ${h}<sub>10</sub>`, `Harga selepas diskaun = ${100 - k}% × RM${h} = RM${z}`, ...anBahagi(z, c)] }; },
  r => { const [n, P, b, c] = r.p([[200, [35, 30, 20, 15], 4, 7], [300, [40, 25, 20, 15], 5, 8], [400, [30, 35, 18, 17], 6, 9], [250, [36, 24, 28, 12], 7, 5]]), v = P.map(x => x * n / 100), S = ['Membaca', 'Bersukan', 'Melukis', 'Berkebun']; return { q: anJ(`Jadual menunjukkan hobi ${n} orang murid.`, `Tulis bilangan murid yang gemar membaca dan bilangan murid yang gemar bersukan dalam ${anAs(b)}.`, `Hitung jumlah murid yang gemar membaca dan bersukan dalam ${anAs(b)}.`, `Hitung beza antara bilangan murid yang gemar melukis dengan yang gemar berkebun. Berikan jawapan dalam ${anAs(c)}.`), ans: anA(`Membaca: ${anB(v[0], b)}, bersukan: ${anB(v[1], b)}`, anB(v[0] + v[1], b), anB(Math.abs(v[2] - v[3]), c)), work: [`Membaca: ${P[0]}% × ${n} = ${v[0]} = ${anB(v[0], b)}`, `Bersukan: ${P[1]}% × ${n} = ${v[1]} = ${anB(v[1], b)}`, `${anB(v[0], b)} + ${anB(v[1], b)} = ${anB(v[0] + v[1], b)}`, `Melukis: ${P[2]}% × ${n} = ${v[2]}, berkebun: ${P[3]}% × ${n} = ${v[3]}`, `Beza = ${Math.max(v[2], v[3])} − ${Math.min(v[2], v[3])} = ${Math.abs(v[2] - v[3])} = ${anB(Math.abs(v[2] - v[3]), c)}`], fig: anTbl(['Hobi', 'Peratus (%)'], S.map((s, i) => [s, P[i]])) }; },
  r => { const [S, V, b] = r.p([[500, [135, 98, 162], 6], [600, [174, 120, 188], 7], [450, [96, 143, 125], 5], [800, [215, 246, 180], 8]]), B = r.p([[4, 7, 9], [8, 5, 6], [9, 3, 4]]), J = V[0] + V[1] + V[2]; return { q: anJ(`Kelas 4 Bestari menyasarkan kutipan derma sebanyak RM${S} untuk mangsa banjir. Jadual menunjukkan kutipan derma selama tiga hari.`, 'Hitung jumlah kutipan selama tiga hari itu dalam asas sepuluh.', `Berapakah wang yang masih perlu dikutip untuk mencapai sasaran? Berikan jawapan dalam ${anAs(b)}.`), ans: anA(`RM${J}`, `RM${anB(S - J, b)}`), work: [...V.map((v, i) => `${['Isnin', 'Selasa', 'Rabu'][i]}: ${anB(v, B[i])} = ${v}<sub>10</sub>`), `Jumlah = ${V.join(' + ')} = ${J}`, `Baki = ${S} − ${J} = ${S - J}`, ...anBahagi(S - J, b)], fig: anTbl(['Hari', 'Kutipan (RM)'], V.map((v, i) => [['Isnin', 'Selasa', 'Rabu'][i], anB(v, B[i])])) }; },
  r => { const [a, p, d, q] = r.p([[3, 7, 1, 6], [5, 7, 3, 9], [2, 9, 2, 5], [4, 7, 4, 9], [5, 6, 2, 8]]), k = (a * p - d) / (q - 1), K = '<i>k</i>'; return { q: anJ(`Nombor ${anN(a + K, p)} dan nombor ${anN(K + d, q)} mempunyai nilai yang sama.`, `Cari nilai ${K}.`, 'Nyatakan nilai kedua-dua nombor itu dalam asas sepuluh.'), ans: anA(`${K} = ${k}`, `${a * p + k}<sub>10</sub>`), work: [`(${a} × ${p}) + ${K} = (${K} × ${q}) + ${d}`, `${a * p} + ${K} = ${q}${K} + ${d}`, `${q - 1}${K} = ${a * p - d}, maka ${K} = ${k}`, `${anN(`${a}${k}`, p)} = ${a * p + k}<sub>10</sub> dan ${anN(`${k}${d}`, q)} = ${k * q + d}<sub>10</sub>`] }; },
  r => { const [m, n, b, c, d] = r.p([[42, 13, 5, 2, 3], [45, 15, 6, 4, 2], [38, 12, 7, 3, 2], [40, 14, 8, 5, 3]]), t = m - 2 * n; return { q: anJ(`Umur Puan Liyana ialah ${anB(m, b)} tahun dan umur anaknya ialah ${anB(n, c)} tahun.<br>Selepas berapa tahunkah umur Puan Liyana menjadi dua kali umur anaknya? Berikan jawapan dalam ${anAs(d)}.`), ans: `${anB(t, d)} tahun`, work: [`${anB(m, b)} = ${m}<sub>10</sub>, ${anB(n, c)} = ${n}<sub>10</sub>`, `Katakan tempohnya ialah <i>t</i> tahun: ${m} + <i>t</i> = 2(${n} + <i>t</i>)`, `${m} + <i>t</i> = ${2 * n} + 2<i>t</i>, maka <i>t</i> = ${t}`, ...anBahagi(t, d), `Semak: ${m + t} = 2 × ${n + t}`] }; },
  r => { const [x, y, h, b, c] = r.p([[24, 15, 6, 5, 8], [32, 18, 5, 6, 7], [27, 20, 8, 4, 9], [35, 16, 4, 7, 6]]), g = x * 3 + y * h; return { q: anJ(`Tiket masuk ke sebuah pameran berharga RM3 bagi kanak-kanak dan RM${h} bagi orang dewasa. Pada satu pagi, ${anB(x, b)} orang kanak-kanak dan ${anB(y, b)} orang dewasa membeli tiket.`, `Hitung jumlah pengunjung pada pagi itu dalam ${anAs(b)}.`, `Hitung jumlah kutipan jualan tiket. Berikan jawapan dalam ${anAs(c)}.`), ans: anA(`${anB(x + y, b)} orang`, `RM${anB(g, c)}`), work: [`${anB(x, b)} + ${anB(y, b)} = ${anB(x + y, b)}`, `${anB(x, b)} = ${x}<sub>10</sub>, ${anB(y, b)} = ${y}<sub>10</sub>`, `Kutipan = (${x} × RM3) + (${y} × RM${h}) = RM${g}`, ...anBahagi(g, c)] }; }
]);

/* =================== GEN / WG / WSPLAN =================== */
const anGen = (...k) => k.map(n => () => AN[n](anRG));
const GEN = {
  '2.1.1': { m: anGen('bukan', 'contoh', 'tempat', 'digit', 'kumpul', 'jadual', 'nilai'), s: anGen('senarai', 'pq', 'duaDigit', 'duaNombor', 'susun', 'silapDigit', 'asasKecil'), k: anGen('k1') },
  '2.1.2': { m: anGen('dari10', 'ke10', 'duaLapan', 'lapanDua', 'jadual38', 'kembang'), s: anGen('antara', 'nilaiKe', 'tangga', 'silapTukar', 'sama'), k: anGen('k2') },
  '2.1.3': { m: anGen('tambah', 'tolak', 'duaT', 'duaK', 'duaBhg'), s: anGen('tigaN', 'campur', 'hilang', 'jadualT', 'silapKira', 'pola', 'perimeter', 'cariY'), k: anGen('k3') },
  '2.1.4': { m: anGen('urutan', 'banding', 'cariP', 'cariN', 'harian'), s: anGen('tali', 'isiUrutan', 'cariN2', 'situasi'), k: anGen('k4') }
};
const WG = {};
Object.keys(AN).forEach(n => { WG[n] = i => AN[n](anRW, i); });
const WSPLAN = {
  '2.1.1': [['m', 'bukan', 2], ['m', 'contoh', 2], ['m', 'kumpul', 3], ['m', 'tempat', 4], ['m', 'digit', 4], ['m', 'jadual', 2], ['m', 'nilai', 5], ['s', 'senarai', 2], ['s', 'pq', 3], ['s', 'duaDigit', 2], ['s', 'duaNombor', 2], ['s', 'susun', 4], ['s', 'silapDigit', 2], ['s', 'asasKecil', 2], ['k', 'k1', 7]],
  '2.1.2': [['m', 'dari10', 5], ['m', 'ke10', 3], ['m', 'duaLapan', 4], ['m', 'lapanDua', 4], ['m', 'jadual38', 2], ['m', 'kembang', 2], ['s', 'antara', 5], ['s', 'nilaiKe', 2], ['s', 'tangga', 2], ['s', 'silapTukar', 3], ['s', 'sama', 2], ['k', 'k2', 7]],
  '2.1.3': [['m', 'tambah', 5], ['m', 'tolak', 5], ['m', 'duaT', 3], ['m', 'duaK', 3], ['m', 'duaBhg', 3], ['s', 'tigaN', 2], ['s', 'campur', 3], ['s', 'hilang', 2], ['s', 'jadualT', 2], ['s', 'silapKira', 3], ['s', 'pola', 2], ['s', 'perimeter', 2], ['s', 'cariY', 2], ['k', 'k3', 7]],
  '2.1.4': [['m', 'urutan', 3], ['m', 'banding', 4], ['m', 'cariP', 3], ['m', 'cariN', 3], ['m', 'harian', 4], ['s', 'tali', 2], ['s', 'isiUrutan', 3], ['s', 'cariN2', 3], ['s', 'situasi', 3], ['k', 'k4', 8]]
};

/* =================== GAMES =================== */
// pilihan salah = kesilapan lazim; tambahan dijana hanya jika kurang daripada tiga
function anMcq(q, ans, wrongs, lebih) {
  const A = String(ans), seen = new Set([A]), w = [], sah = c => { const m = /^(\d+)<sub>(\d+)<\/sub>$/.exec(c); return c !== 'null' && (!m || (anMax(m[1]) < +m[2] && !/^0/.test(m[1]))); };
  for (const c of shuffle(wrongs.map(String))) { if (seen.has(c) || !sah(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const c = String(lebih(k)); if (!seen.has(c) && sah(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q, fig: '', opts, c: opts.indexOf(A) };
}
const anDek = (v, b) => k => { const x = v + [1, -1, 2, -2, b, -b][(k - 1) % 6] * Math.ceil(k / 6); return x > 0 ? (b === 10 ? anV(x) : anB(x, b)) : null; };
const anBalik = s => s.split('').reverse().join('');
const CQGEN = {
  nilai: L => {
    if (L === 0) { const b = ri(3, 9), s = anRand(anRG, b, 3), k = ri(0, 1), p = 2 - k; return anMcq(`Apakah nilai tempat bagi digit yang bergaris dalam ${anNu(s, b, k)}?`, anPw(b, p), [anPw(b, p + 1), anPw(b, p - 1), anPw(10, p), anPw(b, 3 - p)], k2 => anPw(b, p + k2)); }
    if (L === 1) { const b = ri(3, 9); let s, k; do { s = anRand(anRG, b, 3); k = ri(0, 1); } while (+s[k] < 1); const p = 2 - k, d = +s[k], v = d * b ** p; return anMcq(`Apakah nilai digit yang bergaris dalam ${anNu(s, b, k)}?`, anV(v), [d, d * 10 ** p, d * b ** (p + 1), d * b ** (p - 1), b ** p].map(anV), anDek(v, 10)); }
    const b = ri(4, 8); let s; do s = anRand(anRG, b, 3); while (new Set(s).size < 3 || /0/.test(s)); const [x, y, z] = s.split('').map(Number), v = x * b * b + y * b; return anMcq(`Apakah hasil tambah nilai digit ${x} dan nilai digit ${y} dalam ${anN(s, b)}?`, v, [x + y, x * 100 + y * 10, x * b + y, v + z, (x + y) * b], anDek(v, 10));
  },
  ke10: L => {
    const b = L === 0 ? ri(3, 9) : L === 1 ? ri(3, 8) : pick([2, 3, 4, 5]), s = anRand(anRG, b, L === 0 ? 2 : L === 1 ? 3 : b === 2 ? 6 : 4), v = anFrom(s, b);
    return anMcq(`${anN(s, b)} dalam asas sepuluh ialah`, anV(v), [s.split('').reduce((t, c) => t + +c, 0), +s, anFrom(s, b + 1), anFrom(anBalik(s), b), v * b].map(anV), anDek(v, 10));
  },
  dari10: L => {
    if (L < 2) { const b = L ? ri(3, 9) : ri(2, 5), n = L ? ri(b * b + 2, Math.min(b ** 3 - 1, 300)) : ri(6, 24), s = anTo(n, b); return anMcq(`${n}<sub>10</sub> dalam ${anAs(b)} ialah`, anN(s, b), [anN(anBalik(s), b), anB(n + b, b), anB(n + 1, b), anB(n * b, b)], anDek(n, b)); }
    if (ri(0, 1)) { const n = ri(20, 250), s = anTo(n, 2), x = s.match(/.{1,3}/g).map(y => parseInt(y, 2)).join(''); return anMcq(`${anN(s, 2)} dalam asas lapan ialah`, anB(n, 8), [anN(x, 8), anN(anBalik(anTo(n, 8)), 8), anB(n + 8, 8), anB(n + 1, 8)], anDek(n, 8)); }
    const s = anTo(ri(17, 63), 8), v = anFrom(s, 8), y = s.split('').map(d => (+d).toString(2)).join(''); return anMcq(`${anN(s, 8)} dalam asas dua ialah`, anB(v, 2), [anN(y, 2), anN(s.split('').map(d => anBalik((+d).toString(2).padStart(3, '0'))).join('').replace(/^0+/, ''), 2), anB(+s, 2)], anDek(v, 2));
  },
  operasi: L => {
    if (L === 0) { const b = ri(3, 8), [a, c] = anPasTambah(anRG, b, 2, 2), v = anFrom(a, b) + anFrom(c, b); return anMcq(`${anN(a, b)} + ${anN(c, b)} =`, anB(v, b), [anN(+a + +c, b), anN(anCarry(a, c, b), b), anB(v + 1, b), anB(v + b, b)], anDek(v, b)); }
    if (L === 1) { const b = ri(3, 9), [a, c] = anPasTolak(anRG, b, 3, 2), v = anFrom(a, b) - anFrom(c, b), y = a.split('').map((d, i) => Math.abs(+d - +c.padStart(3, '0')[i])).join('').replace(/^0+(?=.)/, ''); return anMcq(`${anN(a, b)} − ${anN(c, b)} =`, anB(v, b), [anN(y, b), anN(+a - +c, b), anB(v + b, b), anB(v + b * b, b)], anDek(v, b)); }
    const b = ri(3, 7), x = ri(b + 1, 40), y = ri(b + 1, 40), X = '<i>x</i>'; return anMcq(`${anN(X, b)} + ${anB(x, b)} = ${anB(x + y, b)}. Apakah nilai ${X}?`, anTo(y, b), [y, anTo(x + x + y, b), +anTo(x + y, b) - +anTo(x, b), anTo(y + b, b)].filter(v => String(v) === String(y) || anMax(String(v)) < b || v > 0), k => anTo(y + k, b));
  },
  masalah: L => {
    if (L === 0) { const b = ri(4, 8); let x = anRand(anRG, b, 3).split(''); x[ri(1, 2)] = String(b); x = x.join(''); const g = new Set(); while (g.size < 3) g.add(anRand(anRG, b, 3)); return { ...((o) => ({ type: 'mcq', q: `Antara berikut, yang manakah <b>bukan</b> nombor dalam ${anAs(b)}?`, fig: '', opts: o, c: o.indexOf(x) }))(shuffle([x, ...g])) }; }
    if (L === 1) { const n = ri(4, 9), a = ri(2, n - 1), c = ri(1, n - 1), v = a * n + c, N = '<i>n</i>', mn = Math.max(a, c) + 1; return anMcq(`Diberi ${anN(`${a}${c}`, N)} = ${v}<sub>10</sub>. Apakah nilai ${N}?`, n, [n + 1, n - 1, n + 2, a + c].filter(x => x >= mn && x <= 10), k => (k + 1 <= 10 && k + 1 !== n ? k + 1 : null)); }
    const B = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), V = new Set(); while (V.size < 4) V.add(ri(20, 60)); const it = [...V].map((v, i) => [v, B[i]]), t = ri(0, 1), m = it.reduce((p, q) => ((t ? q[0] > p[0] : q[0] < p[0]) ? q : p)); return { type: 'mcq', q: `Nombor yang manakah mempunyai nilai paling ${t ? 'besar' : 'kecil'}?`, fig: '', opts: it.map(x => anB(...x)), c: it.indexOf(m) };
  }
};
const CQT = { nilai: 'Nilai tempat & digit', ke10: 'Ke asas sepuluh', dari10: 'Dari asas sepuluh', operasi: 'Tambah & tolak', masalah: 'Cari digit, asas & banding' };
function gq(level) { return CQGEN[pick(Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
