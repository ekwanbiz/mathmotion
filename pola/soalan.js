'use strict';
/* =================== POLA · SOALAN BAB 1 POLA DAN JUJUKAN (Tingkatan 2) =================== */
// GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global berawalan "pl" / "PL". Satu kemahiran = satu ayat arahan.
// Masalah harian ditulis penuh satu per satu bersama set nombor yang disemak (lihat alat/nota/PANDUAN-AYAT-SOALAN.md).

/* =================== pembantu =================== */
const plRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const plRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
const plShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r.i(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plRd = v => Math.round(v * 1e6) / 1e6;
// nombor: tanda tolak betul, ribuan dengan ruang
const plN = v => { if (typeof v !== 'number') return v; v = plRd(v); const [b, p] = String(Math.abs(v)).split('.'); return (v < 0 ? '−' : '') + (b.length > 3 ? b.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : b) + (p ? '.' + p : ''); };
const plP = v => (v < 0 ? `(${plN(v)})` : plN(v));
const plDan = a => (a.length < 2 ? '' + a[0] : a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1]);
const plLs = a => a.map(plN).join(', ') + ', …';
const plArit = (a, d, n) => Array.from({ length: n }, (_, i) => plRd(a + d * i));
const plGeom = (a, k, n) => Array.from({ length: n }, (_, i) => plRd(a * Math.pow(k, i)));
const plFib = (a, b, n) => { const s = [a, b]; while (s.length < n) s.push(s[s.length - 1] + s[s.length - 2]); return s.slice(0, n); };
const plPascal = R => { const o = [[1]]; for (let r = 1; r <= R; r++) { const p = o[r - 1]; o.push([1, ...p.slice(1).map((v, i) => p[i] + v), 1]); } return o; };
const plSum = a => a.reduce((s, v) => s + v, 0);
const plGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
// pecahan n/d dalam bentuk termudah
const plFr = (n, d) => { const g = plGcd(n, d) || 1; n /= g; d /= g; return d === 1 ? plN(n) : (n < 0 ? '−' : '') + fr(Math.abs(n), d); };
const plV = s => `<i>${s}</i>`;
const plTk = k => `<i>T</i><sub>${k}</sub>`;
// ungkapan: a + dn (n = 0, 1, 2, …) dan dn + b (n = 1, 2, 3, …)
const plDn = d => `${Math.abs(d) === 1 ? '' : plN(Math.abs(d))}<i>n</i>`;
const plE0 = (a, d) => (a === 0 ? (d < 0 ? '−' : '') + plDn(d) : `${plN(a)} ${d < 0 ? '−' : '+'} ${plDn(d)}`);
const plE1 = (d, b) => (b === 0 ? (d < 0 ? '−' : '') + plDn(d) : d < 0 && b > 0 ? `${plN(b)} − ${plDn(d)}` : `${d < 0 ? '−' : ''}${plDn(d)} ${b < 0 ? '−' : '+'} ${plN(Math.abs(b))}`);
const PLN0 = '<i>n</i> = 0, 1, 2, 3, …', PLN1 = '<i>n</i> = 1, 2, 3, 4, …';
const plKira = (a, d, k) => `${plN(a)} ${d < 0 ? '−' : '+'} ${plN(Math.abs(d))}(${k})`;
const PLKE = ['', 'pertama', 'kedua', 'ketiga', 'keempat', 'kelima', 'keenam', 'ketujuh', 'kelapan', 'kesembilan', 'kesepuluh', 'kesebelas', 'kedua belas'];
const plJam = t => { t = ((t % 1440) + 1440) % 1440; const h = Math.floor(t / 60), m = t % 60; if (!t) return '12:00 tengah malam'; return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'pagi' : h < 13 ? 'tengah hari' : h < 19 ? 'petang' : 'malam'}`; };
const plMasa = m => { const j = Math.floor(m / 60), s = m % 60; return [j ? `${j} jam` : '', s ? `${s} minit` : ''].filter(Boolean).join(' '); };
// soalan panjang dan bahagian (a), (b), …
const plJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${b}</span>`).join('')}</span>`;
const plA = (...a) => a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>');
const plTbl = (kepala, baris) => `<table class="jd"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const PLNAMA = ['Aina', 'Hafiz', 'Mei Ling', 'Kumar', 'Farah', 'Jason', 'Nurul', 'Devi'];

const QV = { soalan: [d => ({ q: d.q })] };
const plQ = (q, ans, work, fig, figAns, lebih) => GEN_LQ('soalan', { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}, lebih || {}));

/* ---------- pola: tambah / tolak / darab / bahagi ---------- */
const PLOP = {
  add: k => `Menambah ${plN(k)} kepada nombor sebelumnya`,
  sub: k => `Menolak ${plN(k)} daripada nombor sebelumnya`,
  mul: k => `Mendarab nombor sebelumnya dengan ${plN(k)}`,
  div: k => `Membahagi nombor sebelumnya dengan ${plN(k)}`
};
const PLSYM = { add: '+', sub: '−', mul: '×', div: '÷' };
const plTeks = d => PLOP[d.kind](d.k);
const plDa = d => (d > 0 ? { kind: 'add', k: d } : { kind: 'sub', k: -d });
const plLangkah = (s, d, i) => `${plN(s[i])} ${PLSYM[d.kind]} ${plN(d.k)} = ${plN(s[i + 1])}`;
const plKerja = (s, d, n = 3) => Array.from({ length: Math.min(n, s.length - 1) }, (_, i) => plLangkah(s, d, i)).join(', ');
// urutan rawak n nombor; neg = benarkan nombor negatif
function plSeq(r, kind, n, neg) {
  let s, k;
  if (kind === 'add') { k = r.i(3, 15); s = plArit(neg ? -r.i(1, 25) : r.i(1, 30), k, n); }
  else if (kind === 'sub') { k = r.i(3, 14); s = plArit(neg ? r.i(-9, k + 5) : k * n + r.i(1, 40), -k, n); }
  else {
    k = r.p(n > 5 ? [2, 2, 3] : [2, 3, 3, 4, 5]); let a; do a = r.i(1, 9); while (a * Math.pow(k, n - 1) > 2600);
    s = plGeom(neg ? -a : a, k, n); if (kind === 'div') s = s.reverse();
  }
  return { s, kind, k };
}
const PLK4 = ['add', 'sub', 'mul', 'div'];
const plPilih = (r, i, a) => a[i == null ? r.i(0, a.length - 1) : i % a.length];

/* =================== rajah (var(--…) supaya ikut tema) =================== */
const plTx = (x, y, t, c = 'tx', sz = 18, w = 700, x2 = '') => `<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" font-family="Space Grotesk, sans-serif" text-anchor="middle" dominant-baseline="central"${x2}>${t}</text>`;
const plSvg = (w, h, s, label) => `<svg viewBox="0 0 ${Math.round(w)} ${Math.round(h)}" role="img" aria-label="${esc(label)}">${s}</svg>`;
// sebaris kotak nombor (games)
function plRowFig(vals, o = {}) {
  const n = vals.length, w = vals.some(v => String(plN(v)).length > 3) ? 66 : 54, gap = 12, hd = 70 + (o.subs ? 26 : 0);
  let s = '';
  vals.forEach((v, i) => {
    const x = 12 + i * (w + gap), t = v === '?' || v === 'x' || v === 'y';
    s += `<rect x="${x}" y="10" width="${w}" height="50" rx="8" style="fill:${t ? 'color-mix(in srgb,var(--tr) 16%,transparent)' : 'var(--surf)'};stroke:var(--${t ? 'tr' : 'bd'})" stroke-width="2.2"${t ? ' stroke-dasharray="6 4"' : ''}/>`;
    s += plTx(x + w / 2, 36, plN(v), t ? 'tr' : 'tx', String(plN(v)).length > 4 ? 16 : 20, 700, v === 'x' || v === 'y' ? ' font-style="italic"' : '');
    if (o.subs) s += plTx(x + w / 2, 78, o.subs[i], 'mu', 15, 600);
  });
  return plSvg(n * w + (n - 1) * gap + 24, hd, s, 'Senarai nombor');
}
// Segi Tiga Pascal baris 0..R; o.ganti = { 'r,k': teks }, o.kosong = bilangan baris terakhir yang dikosongkan
function plPascalFig(R, o = {}) {
  const P = plPascal(R), dx = 48, dy = 42, W = Math.max((R + 1) * dx + 24, 260), g = o.ganti || {};
  let s = '';
  P.forEach((row, r) => row.forEach((v, k) => {
    const x = W / 2 + (k - r / 2) * dx, y = 28 + r * dy, t = g[`${r},${k}`], kos = o.kosong && r > R - o.kosong && !(k === 0 || k === r);
    s += `<rect x="${+(x - 22).toFixed(1)}" y="${y - 18}" width="44" height="36" rx="5" style="fill:${t !== undefined || kos ? 'color-mix(in srgb,var(--tr) 16%,transparent)' : 'var(--surf)'};stroke:var(--${t !== undefined || kos ? 'tr' : 'bd'})" stroke-width="2"/>`;
    if (!kos) s += plTx(x, y + 1, t !== undefined ? t : v, t !== undefined ? 'tr' : 'tx', 17, 700, t !== undefined && isNaN(t) ? ' font-style="italic"' : '');
  }));
  return plSvg(W, (R + 1) * dy + 14, s, 'Segi Tiga Pascal');
}

/* ---------- corak objek ---------- */
const plBatang = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), a = [p[0] + dx / L * 3, p[1] + dy / L * 3], b = [q[0] - dx / L * 3, q[1] - dy / L * 3]; return `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" style="stroke:var(--am)" stroke-width="4" stroke-linecap="round"/><circle cx="${b[0].toFixed(1)}" cy="${b[1].toFixed(1)}" r="3.4" style="fill:var(--rd)"/>`; };
const plTitik = (x, y, c = 'tr') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" style="fill:var(--${c})"/>`;
// jubin hitam / putih: warna tetap supaya betul dalam mod gelap, cerah dan cetakan
const plJubin = (x, y, u, hitam) => `<rect x="${x}" y="${y}" width="${u}" height="${u}" fill="${hitam ? '#1b1b1b' : '#ffffff'}" stroke="#7a7a7a" stroke-width="1.6"/>`;
const plPetak = (x, y, u) => `<rect x="${x}" y="${y}" width="${u}" height="${u}" style="fill:color-mix(in srgb,var(--pu) 28%,transparent);stroke:var(--tx)" stroke-width="1.6"/>`;
const plButang = (x, y) => `<circle cx="${x}" cy="${y}" r="9" style="fill:color-mix(in srgb,var(--pk) 45%,transparent);stroke:var(--pk)" stroke-width="1.8"/>${[[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="1.3" style="fill:var(--tx)"/>`).join('')}`;
// setiap jenis: f(n) = bilangan, u = unit jawapan, b = nama benda, d(n) = { s, w, h }, t = pola
const PLOBJ = {
  petak: { a: 3, b: 1, f: n => 3 * n + 1, u: 'batang mancis', nm: 'batang mancis', d: n => { const u = 26; let s = ''; for (let i = 0; i < n; i++) s += plBatang([i * u, 0], [i * u + u, 0]) + plBatang([i * u, u], [i * u + u, u]); for (let i = 0; i <= n; i++) s += plBatang([i * u, u], [i * u, 0]); return { s, w: n * u, h: u }; } },
  segi3: { a: 2, b: 1, f: n => 2 * n + 1, u: 'batang mancis', nm: 'batang mancis', d: n => { const u = 30, h = u * .866, B = j => [j * u, h], T = j => [u / 2 + j * u, 0], E = {}; let s = ''; for (let i = 0; i < n; i++) { const t = i % 2 ? [T((i - 1) / 2), T((i + 1) / 2), B((i + 1) / 2)] : [B(i / 2), B(i / 2 + 1), T(i / 2)]; [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => { const k = [t[a], t[b]].map(p => p.map(v => v.toFixed(1)).join(',')).sort().join('|'); if (!E[k]) { E[k] = 1; s += plBatang(t[a], t[b]); } }); } return { s, w: (n + 1) / 2 * u, h }; } },
  heks: { a: 5, b: 1, f: n => 5 * n + 1, u: 'batang mancis', nm: 'batang mancis', d: n => { const L = 20, w = L * 1.732; let s = ''; for (let i = 0; i < n; i++) { const x = i * w; s += plBatang([x, L / 2], [x + w / 2, 0]) + plBatang([x + w / 2, 0], [x + w, L / 2]) + plBatang([x, L * 1.5], [x + w / 2, 2 * L]) + plBatang([x + w / 2, 2 * L], [x + w, L * 1.5]); } for (let i = 0; i <= n; i++) s += plBatang([i * w, L * 1.5], [i * w, L / 2]); return { s, w: n * w, h: 2 * L }; } },
  silang: { a: 4, b: -3, f: n => 4 * n - 3, u: 'buah segi empat sama', nm: 'segi empat sama', d: n => { const u = 15, m = n - 1; let s = plPetak(m * u, m * u, u); for (let i = 1; i <= m; i++) s += plPetak((m - i) * u, m * u, u) + plPetak((m + i) * u, m * u, u) + plPetak(m * u, (m - i) * u, u) + plPetak(m * u, (m + i) * u, u); return { s, w: (2 * n - 1) * u, h: (2 * n - 1) * u }; } },
  butang: { a: 6, b: 0, f: n => 6 * n, u: 'biji butang', nm: 'butang', d: n => { let s = ''; for (let i = 0; i < 2 * n; i++) for (let j = 0; j < 3; j++) s += plButang(10 + i * 21, 10 + j * 21); return { s, w: (2 * n - 1) * 21 + 20, h: 62 }; } },
  titikL: { a: 2, b: -1, f: n => 2 * n - 1, u: 'titik', nm: 'titik', d: n => { const g = 15; let s = ''; for (let i = 0; i < n; i++) s += plTitik(0, i * g); for (let i = 1; i < n; i++) s += plTitik(i * g, (n - 1) * g); return { s, w: (n - 1) * g, h: (n - 1) * g }; } },
  titikV: { a: 2, b: 1, f: n => 2 * n + 1, u: 'titik', nm: 'titik', d: n => { const g = 13; let s = plTitik(n * g, n * g, 'gr'); for (let i = 1; i <= n; i++) s += plTitik((n - i) * g, (n - i) * g, 'gr') + plTitik((n + i) * g, (n - i) * g, 'gr'); return { s, w: 2 * n * g, h: n * g }; } },
  jubin: { a: 2, b: 6, f: n => 2 * n + 6, u: 'keping jubin putih', nm: 'jubin putih', d: n => { const u = 17; let s = ''; for (let i = 0; i < n + 2; i++) for (let j = 0; j < 3; j++) s += plJubin(i * u, j * u, u, j === 1 && i > 0 && i <= n); return { s, w: (n + 2) * u, h: 3 * u }; } },
  tangga: { f: n => n * (n + 1) / 2, u: 'buah kotak', nm: 'kotak', d: n => { const u = 18; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) s += plPetak(i * u, (n - 1 - j) * u, u); return { s, w: n * u, h: n * u }; } },
  tigaT: { f: n => n * (n + 1) / 2, u: 'titik', nm: 'titik', d: n => { const g = 16; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) s += plTitik((j - i / 2) * g + (n - 1) * g / 2, i * g, 'pu'); return { s, w: (n - 1) * g, h: (n - 1) * g }; } },
  empatT: { f: n => n * n, u: 'titik', nm: 'titik', d: n => { const g = 15; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += plTitik(j * g, i * g, 'pk'); return { s, w: (n - 1) * g, h: (n - 1) * g }; } },
  meja: { a: 2, b: 2, f: n => 2 * n + 2, u: 'buah kerusi', nm: 'kerusi', d: n => { const u = 30; let s = ''; for (let i = 0; i < n; i++) s += `<rect x="${12 + i * u}" y="12" width="${u}" height="${u}" style="fill:color-mix(in srgb,var(--am) 30%,transparent);stroke:var(--am)" stroke-width="2"/>${plTitik(12 + i * u + u / 2, 4, 'tx')}${plTitik(12 + i * u + u / 2, u + 20, 'tx')}`; s += plTitik(4, 12 + u / 2, 'tx') + plTitik(n * u + 20, 12 + u / 2, 'tx'); return { s, w: n * u + 24, h: u + 24 }; } },
  poli: { f: n => n + 2, u: 'sisi', nm: 'sisi', d: n => { const R = 26, m = n + 2, p = Array.from({ length: m }, (_, i) => { const t = -Math.PI / 2 + (m % 2 ? 0 : Math.PI / m) + 2 * Math.PI * i / m; return `${(R + R * Math.cos(t)).toFixed(1)},${(R + R * Math.sin(t)).toFixed(1)}`; }).join(' '); return { s: `<polygon points="${p}" style="fill:color-mix(in srgb,var(--pk) 24%,transparent);stroke:var(--tx)" stroke-width="2"/>`, w: 2 * R, h: 2 * R }; } }
};
function plCorak(kind, ns, nama = 'Corak') {
  const o = PLOBJ[kind], D = ns.map(n => o.d(n)), H = Math.max(...D.map(d => d.h)), g = 30;
  let x = 18, s = '';
  D.forEach((d, i) => { const pw = Math.max(d.w, 62); s += `<g transform="translate(${(x + (pw - d.w) / 2).toFixed(1)} ${(16 + H - d.h).toFixed(1)})">${d.s}</g>` + plTx(x + pw / 2, H + 42, `${nama} ${ns[i]}`, 'mu', 14, 600); x += pw + g; });
  return plSvg(x - g + 18, H + 58, s, `${nama} ${ns.join(', ')}`);
}

/* =================== 1.1 · mudah =================== */
const PL = {};
PL.nyataPola = (r, i) => {
  const kind = plPilih(r, i, PLK4), d = plSeq(r, kind, 4, (i == null ? r.i(0, 9) : i) % 5 > 2);
  return plQ(`Nyatakan pola bagi urutan nombor berikut.<br>${plLs(d.s)}`, `${plTeks(d)}.`, [`${plKerja(d.s, d)}`, `Maka, pola ialah ${plTeks(d).toLowerCase()}.`]);
};
PL.nyataPola2 = (r, i) => {
  if (plPilih(r, i, [0, 1])) {
    const q = r.p([2, 3, 4, 5]), a = r.i(1, q + 2), turun = r.i(0, 1), n = [0, 1, 2, 3].map(j => (turun ? a + 1 - j : a + j)), t = n.map(v => plFr(v, q)), k = fr(1, q);
    return plQ(`Nyatakan pola bagi urutan nombor berikut.<br>${t.join(', ')}, …`, turun ? `Menolak ${k} daripada nombor sebelumnya.` : `Menambah ${k} kepada nombor sebelumnya.`, [`Samakan penyebut: ${n.map(v => (v < 0 ? '−' : '') + fr(Math.abs(v), q)).join(', ')}`, `Pola ialah ${turun ? '−' : '+'}${k}.`]);
  }
  const k = r.p([2, 3, 4, 5, 6, 7, 8, 12, 15]) / 10, kind = r.p(['add', 'sub']), a = r.i(-35, 60) / 10, s = plArit(a, kind === 'add' ? k : -k, 4), d = { kind, k };
  return plQ(`Nyatakan pola bagi urutan nombor berikut.<br>${plLs(s)}`, `${plTeks(d)}.`, [plKerja(s, d), `Maka, pola ialah ${plTeks(d).toLowerCase()}.`]);
};
PL.kelas = r => {
  let v, g; do { v = Array.from({ length: 7 }, () => r.i(11, 999)); g = v.filter(x => x % 2 === 0); } while (new Set(v).size < 7 || g.length < 2 || g.length > 5);
  const j = v.filter(x => x % 2);
  return plQ(`Kelaskan nombor berikut kepada nombor genap dan nombor ganjil.<br>${v.join(', ')}`, `Nombor genap: ${plDan(g)}<br>Nombor ganjil: ${plDan(j)}`, ['Nombor genap boleh dibahagi tepat dengan 2. Digit terakhirnya ialah 0, 2, 4, 6 atau 8.', 'Nombor ganjil tidak boleh dibahagi tepat dengan 2. Digit terakhirnya ialah 1, 3, 5, 7 atau 9.']);
};
PL.pascal = r => {
  const R = r.i(5, 6), P = plPascal(R), a = r.p([3, 4, 4, R - 1]), k = r.i(1, a - 1), m = r.i(1, R - 1);
  return plQ(`Gambar rajah menunjukkan sebahagian daripada Segi Tiga Pascal.<br>Cari nilai ${plV('p')} dan nilai ${plV('q')}.`, `${plV('p')} = ${P[a][k]}, ${plV('q')} = ${P[R][m]}`, ['Setiap nombor diperoleh dengan menambah dua nombor pada baris sebelumnya.', `${plV('p')} = ${P[a - 1][k - 1]} + ${P[a - 1][k]} = ${P[a][k]}`, `${plV('q')} = ${P[R - 1][m - 1]} + ${P[R - 1][m]} = ${P[R][m]}`], plPascalFig(R, { ganti: { [`${a},${k}`]: 'p', [`${R},${m}`]: 'q' } }), plPascalFig(R, { ganti: { [`${a},${k}`]: '' + P[a][k], [`${R},${m}`]: '' + P[R][m] } }));
};
// lengkapkan: jawapan penuh dengan tempat kosong bergaris
const plKosong = (s, b, f = plN) => s.map((v, i) => (b.includes(i) ? '___' : f(v))).join(', ') + ', …';
const plIsi = (s, b, f = plN) => s.map((v, i) => (b.includes(i) ? `<u>${f(v)}</u>` : f(v))).join(', ') + ', …';
PL.fibo = r => {
  const st = r.i(0, 6), s = plFib(0, 1, 15).slice(st, st + 7), b = r.p([[2, 3, 6], [2, 4, 5], [3, 4, 6], [2, 5, 6], [3, 5, 6]]);
  return plQ(`Lengkapkan urutan Nombor Fibonacci berikut.<br>${plKosong(s, b)}`, plIsi(s, b), ['Setiap nombor diperoleh dengan menambah dua nombor sebelumnya.', b.map(i => `${s[i - 2]} + ${s[i - 1]} = ${s[i]}`).join(', ')]);
};
const plPolaObj = o => (o.a ? `Menambah ${o.a} ${o.nm} kepada corak sebelumnya` : '');
PL.lukis = (r, i) => {
  const kind = plPilih(r, i, ['silang', 'poli', 'titikV', 'petak', 'titikL', 'segi3']), o = PLOBJ[kind], poli = kind === 'poli', NP = ['', 'segi tiga', 'segi empat', 'pentagon', 'heksagon', 'heptagon'], st = i == null && !poli ? r.i(1, 2) : 1, ns = [st, st + 1, st + 2];
  return plQ('Lukis corak seterusnya bagi gambar rajah berikut dan nyatakan polanya.', poli ? 'Corak 4 ialah sebuah heksagon.<br>Pola: Menambah satu sisi kepada corak sebelumnya.' : `Corak ${st + 3} mempunyai ${o.f(st + 3)} ${o.u}.<br>Pola: ${plPolaObj(o)}.`, poli ? [`Bilangan sisi: ${ns.map(o.f).join(', ')}, …`, `Corak 4 mempunyai 5 + 1 = 6 sisi, iaitu ${NP[4]}.`] : [`Bilangan ${o.nm}: ${ns.map(o.f).join(', ')}, …`, `Corak ${st + 3}: ${o.f(st + 2)} + ${o.a} = ${o.f(st + 3)}`], plCorak(kind, ns), plCorak(kind, [st + 3]), { kind: 'lukis' });
};
const PLISTILAH = [
  ['Nombor genap', 'Nombor yang boleh dibahagi tepat dengan 2.'], ['Nombor ganjil', 'Nombor yang tidak boleh dibahagi tepat dengan 2.'],
  ['Nombor Fibonacci', 'Urutan yang bermula dengan 0, 1, 1. Nombor seterusnya diperoleh dengan menambah dua nombor sebelumnya.'],
  ['Segi Tiga Pascal', 'Setiap baris bermula dan berakhir dengan 1. Nombor lain diperoleh dengan menambah dua nombor pada baris sebelumnya.'],
  ['Pola', 'Aturan atau corak tertentu dalam senarai nombor atau objek.']
];
PL.padan = r => {
  const L = plShuf(r, PLISTILAH).slice(0, 4), T = plShuf(r, L);
  return plQ('Padankan setiap istilah dengan pernyataan yang betul.', L.map((x, i) => `${i + 1} → ${'ABCD'[T.indexOf(x)]}`).join('<br>'), L.map(x => `${x[0]}: ${x[1]}`), plTbl(['Istilah', 'Pernyataan'], L.map((x, i) => [`${i + 1}. ${x[0]}`, `<b>${'ABCD'[i]}</b> · ${T[i][1]}`])));
};

/* =================== 1.1 · sederhana =================== */
PL.genapGanjil = r => {
  const k = r.p([3, 5, 7, 9, 11, 13]), a = r.i(2, 40), n = r.i(9, 12), s = plArit(a, k, n), j = s.filter(v => v % 2), g = s.filter(v => v % 2 === 0), t = `Menambah ${2 * k} kepada nombor sebelumnya`;
  return plQ(plJ(`Diberi urutan nombor ${s.slice(0, 5).join(', ')}, …, ${s[n - 1]}.<br>Kenal pasti dan nyatakan pola bagi`, 'nombor ganjil,', 'nombor genap.'), plA(`${plDan(j)}<br>Pola: ${t}.`, `${plDan(g)}<br>Pola: ${t}.`), [`Urutan penuh: ${s.join(', ')}`, `Ganjil: ${j[0]} + ${2 * k} = ${j[1]}, ${j[1]} + ${2 * k} = ${j[2]}, …`, `Genap: ${g[0]} + ${2 * k} = ${g[1]}, ${g[1]} + ${2 * k} = ${g[2]}, …`]);
};
PL.cabang = r => {
  const m = r.i(1, 12), N = 8 * m, v = [m, 3 * m, 3 * m, m], P = [[150, 26], [100, 76], [200, 76], [50, 126], [150, 126], [250, 126]];
  const gb = buka => { let s = ''; const ln = (a, b) => `<line x1="${a[0]}" y1="${a[1] + 14}" x2="${b[0]}" y2="${b[1] - 14}" style="stroke:var(--mu)" stroke-width="2.5"/>`; [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5]].forEach(([a, b]) => { s += ln(P[a], P[b]); }); [[3, 0], [3, 1], [4, 1], [4, 2], [5, 2], [5, 3]].forEach(([a, j]) => { s += ln(P[a], [30 + j * 80, 184]); });
    s += plTx(150, 26, N) + plTx(100, 76, N / 2) + plTx(200, 76, N / 2) + plTx(50, 126, buka ? 2 * m : '', 'mu') + plTx(150, 126, buka ? 4 * m : '', 'mu') + plTx(250, 126, buka ? 2 * m : '', 'mu');
    [3, 4, 5].forEach(a => { if (!buka) s += `<circle cx="${P[a][0]}" cy="${P[a][1]}" r="6" style="fill:var(--mu)"/>`; });
    'PQRS'.split('').forEach((h, j) => { s += `<rect x="${4 + j * 80}" y="172" width="52" height="36" rx="5" style="fill:color-mix(in srgb,var(--tr) 16%,transparent);stroke:var(--tr)" stroke-width="2"/>` + plTx(30 + j * 80, 191, buka ? v[j] : h, 'tr', 18, 700, buka ? '' : ' font-style="italic"'); });
    return plSvg(300, 216, s, 'Laluan bercabang'); };
  return plQ(plJ(`Sebanyak ${N} biji guli dijatuhkan melalui laluan bercabang seperti dalam gambar rajah. Pada setiap cabang, separuh daripada guli bergerak ke kiri dan separuh lagi bergerak ke kanan.<br>Cari bilangan guli dalam petak ${plV('P')}, ${plV('Q')}, ${plV('R')} dan ${plV('S')}.`), `${plV('P')} = ${v[0]}, ${plV('Q')} = ${v[1]}, ${plV('R')} = ${v[2]}, ${plV('S')} = ${v[3]}`, [`Baris kedua: ${N / 2}, ${N / 2}`, `Baris ketiga: ${2 * m}, ${2 * m} + ${2 * m} = ${4 * m}, ${2 * m}`, `Petak: ${m}, ${m} + ${2 * m} = ${3 * m}, ${2 * m} + ${m} = ${3 * m}, ${m}`, `Semak: ${v.join(' + ')} = ${N}`], gb(false), gb(true));
};
PL.barisPascal = (r, i) => {
  const R = plPilih(r, i, [3, 4, 5, 6]), P = plPascal(R + 2), a = r.i(0, 1);
  return plQ(`Baris ${PLKE[R + 1]} Segi Tiga Pascal ialah ${P[R].join(', ')}.<br>Tulis ${a ? `baris ${PLKE[R + 2]} dan baris ${PLKE[R + 3]}` : `baris ${PLKE[R + 2]} dan nyatakan cara baris itu diperoleh`}.`, a ? `Baris ${PLKE[R + 2]}: ${P[R + 1].join(', ')}<br>Baris ${PLKE[R + 3]}: ${P[R + 2].join(', ')}` : `${P[R + 1].join(', ')}<br>Tulis 1 di kedua-dua hujung. Nombor lain diperoleh dengan menambah dua nombor yang bersebelahan pada baris ${PLKE[R + 1]}.`, [`Baris ${PLKE[R + 2]}: 1, ${P[R].slice(1).map((v, j) => `${P[R][j]} + ${v}`).join(', ')}, 1`].concat(a ? [`Baris ${PLKE[R + 3]}: 1, ${P[R + 1].slice(1).map((v, j) => `${P[R + 1][j]} + ${v}`).join(', ')}, 1`] : [`= ${P[R + 1].join(', ')}`]));
};
PL.duaSebelum = r => {
  let a, b; do { a = r.i(1, 9); b = r.i(2, 12); } while (a === b || (a === 1 && b === 2)); const s = plFib(a, b, 7), bl = r.p([[2, 3, 5], [3, 4, 6], [2, 4, 6]]);
  return plQ(`Setiap nombor dalam urutan berikut diperoleh dengan menambah dua nombor sebelumnya. Lengkapkan urutan itu.<br>${plKosong(s, bl)}`, plIsi(s, bl), [bl.map(j => `${s[j - 2]} + ${s[j - 1]} = ${s[j]}`).join(', ')]);
};
PL.bezaUbah = r => {
  let s, b0, t; do { const a = r.i(1, 12); b0 = r.i(1, 6); t = r.i(1, 3); s = [a]; for (let j = 0; j < 6; j++) s.push(s[j] + b0 + t * j); } while (s[2] === s[0] + s[1] || s[1] / s[0] === s[2] / s[1]);
  const b = s.slice(1).map((v, j) => v - s[j]);
  return plQ(`Tentukan dua nombor yang berikutnya bagi urutan nombor berikut.<br>${plLs(s.slice(0, 5))}`, `${s[5]} dan ${s[6]}`, [`Beza antara dua nombor berturutan: ${b.slice(0, 4).map(v => '+' + v).join(', ')}`, `Beza itu bertambah ${t} setiap kali. Beza seterusnya ialah +${b[4]} dan +${b[5]}.`, `${s[4]} + ${b[4]} = ${s[5]}, ${s[5]} + ${b[5]} = ${s[6]}`]);
};
PL.silapPola = (r, i) => {
  const N = r.p(PLNAMA), betul = (i == null ? r.i(0, 3) : i) % 3 === 2, d = plSeq(r, r.p(['mul', 'div', 'mul']), 4, false), s = d.s, b = s[1] - s[0], salahT = b > 0 ? PLOP.add(b) : PLOP.sub(-b);
  return plQ(`${N} menyatakan bahawa pola bagi urutan nombor ${plLs(s)} ialah “${(betul ? plTeks(d) : salahT).toLowerCase()}”.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, betul ? `Betul. ${plKerja(s, d)}.` : `Tidak betul. ${plN(s[1])} ${b > 0 ? '+' : '−'} ${plN(Math.abs(b))} = ${plN(s[1] + b)}, bukan ${plN(s[2])}.<br>Pola: ${plTeks(d)}.`, [plKerja(s, d), `Pola mesti benar bagi semua nombor dalam urutan itu, bukan dua nombor pertama sahaja.`]);
};
PL.jadualCorak = (r, i) => {
  const kind = plPilih(r, i, ['heks', 'silang', 'jubin', 'butang', 'petak']), o = PLOBJ[kind], m = r.i(7, 10);
  return plQ(plJ(`Gambar rajah menunjukkan tiga corak pertama yang dibentuk dengan ${o.nm === 'jubin putih' ? 'jubin hitam dan jubin putih' : o.nm}.`, `Nyatakan pola bagi bilangan ${o.nm}.`, `Berapakah bilangan ${o.nm} dalam Corak 5 dan Corak ${m}?`), plA(`${plPolaObj(o)}.`, `Corak 5: ${o.f(5)} ${o.u}<br>Corak ${m}: ${o.f(m)} ${o.u}`), [`Bilangan ${o.nm}: ${[1, 2, 3].map(o.f).join(', ')}, …`, `Teruskan urutan: ${Array.from({ length: m }, (_, j) => o.f(j + 1)).join(', ')}`], plCorak(kind, [1, 2, 3]));
};

/* =================== 1.1 · sukar =================== */
function plKalendar(c, D, nama, hi) { // c = lajur hari pertama (0 = Ahad)
  let s = plTx(154, 20, nama, 'tx', 16); 'AHD ISN SEL RAB KHA JUM SAB'.split(' ').forEach((h, j) => { s += plTx(28 + j * 42, 48, h, 'mu', 12); });
  for (let d = 1; d <= D; d++) { const p = c + d - 1, x = 7 + (p % 7) * 42, y = 62 + Math.floor(p / 7) * 32; s += `<rect x="${x}" y="${y}" width="42" height="32" style="fill:${hi && hi.includes(d) ? 'color-mix(in srgb,var(--tr) 30%,transparent)' : 'none'};stroke:var(--bd)" stroke-width="1.5"/>` + plTx(x + 21, y + 17, d, 'tx', 15, 600); }
  return plSvg(308, 70 + Math.ceil((c + D) / 7) * 32, s, 'Kalendar ' + nama);
}
function plFibPetak(n, k) { // segi empat sama bersisi Nombor Fibonacci × k
  const u = 24, S = [[0, 0, 1]]; let x0 = 0, y0 = 0, x1 = 1, y1 = 1, s = '';
  for (let i = 1; i < n; i++) { const W = x1 - x0, H = y1 - y0; if (i % 4 === 1) { S.push([x1, y0, H]); x1 += H; } else if (i % 4 === 2) { S.push([x0, y1, W]); y1 += W; } else if (i % 4 === 3) { S.push([x0 - H, y0, H]); x0 -= H; } else { S.push([x0, y0 - W, W]); y0 -= W; } }
  S.forEach(([x, y, a]) => { const X = 12 + (x - x0) * u, Y = 12 + (y - y0) * u; s += `<rect x="${X}" y="${Y}" width="${a * u}" height="${a * u}" style="fill:color-mix(in srgb,var(--pu) 14%,transparent);stroke:var(--tx)" stroke-width="2"/>` + plTx(X + a * u / 2, Y + a * u / 2, a * k, 'tx', a === 1 ? 13 : 18); });
  return plSvg((x1 - x0) * u + 24, (y1 - y0) * u + 24, s, 'Susunan segi empat sama');
}
const PLK11A = [
  r => { const n = r.p([5, 6]), k = r.p([1, 2, 3, 5]), F = plFib(1, 1, n + 2).map(v => v * k), a = F[n], b = F[n + 1]; return [plJ(`Gambar rajah menunjukkan ${n === 5 ? 'lima' : 'enam'} buah segi empat sama yang disusun rapat. Nombor di dalam setiap segi empat sama mewakili panjang sisinya, dalam cm. Segi empat sama ${PLKE[n + 1]} akan ditambah mengikut pola yang sama.`, `Berapakah panjang sisi segi empat sama ${PLKE[n + 1]} itu?`, `Hitung perimeter segi empat tepat yang terbentuk selepas segi empat sama ${PLKE[n + 1]} ditambah.`), plA(`${a} cm`, `${2 * (a + b)} cm`), [`Panjang sisi: ${F.slice(0, n).join(', ')}, …`, `Setiap panjang sisi diperoleh dengan menambah dua panjang sisi sebelumnya: ${F[n - 2]} + ${F[n - 1]} = ${a}`, `Lebar segi empat tepat = ${a} cm, panjang = ${F[n - 1]} + ${a} = ${b} cm`, `Perimeter = 2 × (${b} + ${a}) = ${2 * (a + b)} cm`], plFibPetak(n, k)]; },
  r => { const [nm, c, D, x] = r.p([['Mac', 1, 31, 9], ['Jun', 2, 30, 16], ['Ogos', 0, 31, 12], ['November', 1, 30, 17], ['April', 4, 30, 7]]), v = [x, x + 1, x + 7, x + 8], N = r.p(PLNAMA); return [plJ(`Gambar rajah menunjukkan kalendar bagi bulan ${nm}. ${N} memilih empat tarikh yang membentuk petak 2 × 2 pada kalendar itu. Hasil tambah empat tarikh tersebut ialah ${plSum(v)}.`, 'Nyatakan pola bagi tarikh dalam setiap lajur, dari atas ke bawah.', 'Cari empat tarikh tersebut.'), plA('Menambah 7 kepada nombor sebelumnya.', plDan(v)), [`Katakan tarikh yang paling awal ialah ${plV('x')}. Tarikh lain ialah ${plV('x')} + 1, ${plV('x')} + 7 dan ${plV('x')} + 8.`, `4${plV('x')} + 16 = ${plSum(v)}`, `4${plV('x')} = ${4 * x}, maka ${plV('x')} = ${x}`, `Semak: ${v.join(' + ')} = ${plSum(v)}`], plKalendar(c, D, nm), plKalendar(c, D, nm, v)]; },
  r => { const m = r.p([8, 9, 10, 11]); return [plJ('Gambar rajah menunjukkan lima baris pertama Segi Tiga Pascal.', 'Hitung hasil tambah nombor dalam setiap baris.', 'Nyatakan pola bagi hasil tambah itu.', `Seterusnya, cari hasil tambah nombor dalam baris ke-${m}.`), plA('1, 2, 4, 8, 16', 'Mendarab nombor sebelumnya dengan 2.', plN(2 ** (m - 1))), ['1, 1 + 1 = 2, 1 + 2 + 1 = 4, 1 + 3 + 3 + 1 = 8, 1 + 4 + 6 + 4 + 1 = 16', `Teruskan pola: ${Array.from({ length: m }, (_, j) => plN(2 ** j)).join(', ')}`], plPascalFig(4)]; },
  r => { const [b, d, t, h, sbb] = r.p([
    [['1 × 1 = 1', '11 × 11 = 121', '111 × 111 = 12 321'], '1 111 × 1 111 = 1 234 321', '111 111 × 111 111', '12 345 654 321', 'Digit hasil darab menaik daripada 1 hingga bilangan digit 1, kemudian menurun semula kepada 1.'],
    [['9 × 9 + 7 = 88', '98 × 9 + 6 = 888', '987 × 9 + 5 = 8 888'], '9 876 × 9 + 4 = 88 888', '987 654 × 9 + 2', '8 888 888', 'Setiap baris mempunyai satu digit 8 lebih banyak daripada baris sebelumnya.'],
    [['1 × 8 + 1 = 9', '12 × 8 + 2 = 98', '123 × 8 + 3 = 987'], '1 234 × 8 + 4 = 9 876', '123 456 × 8 + 6', '987 654', 'Jawapan bermula dengan digit 9 dan setiap digit seterusnya berkurang 1.'],
    [['1 × 9 + 2 = 11', '12 × 9 + 3 = 111', '123 × 9 + 4 = 1 111'], '1 234 × 9 + 5 = 11 111', '123 456 × 9 + 7', '1 111 111', 'Bilangan digit 1 dalam jawapan sama dengan nombor yang ditambah.']]);
    return [plJ(`Perhatikan pengiraan berikut.<br>${b.join('<br>')}`, 'Tulis baris yang seterusnya mengikut pola yang sama.', `Tanpa melakukan pendaraban, nyatakan nilai bagi ${t}.`), plA(d, h), [sbb, d, `${t} = ${h}`]]; }
];
const PLK11B = [
  r => { const [a, b, p, q] = r.p([[7, 5, 1, 1], [3, 40, 4, 5], [2, 30, 3, 2], [10, 1, 5, 2], [50, 6, 10, 3], [4, 25, 6, 4]]), tb = a === 50 ? -p : p, A = plArit(a, tb, 5), B = plArit(b, a === 10 || a === 50 ? q : -q, 5), s = []; for (let j = 0; j < 5; j++) s.push(A[j], B[j]); const da = plDa(tb), db = plDa(B[1] - B[0]); return [plJ(`Satu urutan nombor adalah seperti yang berikut.<br>${plLs(s.slice(0, 7))}`, 'Nyatakan pola bagi nombor pertama, ketiga, kelima dan seterusnya.', 'Nyatakan pola bagi nombor kedua, keempat, keenam dan seterusnya.', 'Cari dua nombor yang berikutnya.'), plA(`${da.kind === 'add' ? 'Menambah' : 'Menolak'} ${da.k}.`, `${db.kind === 'add' ? 'Menambah' : 'Menolak'} ${db.k}.`, `${plN(s[7])} dan ${plN(s[8])}`), [`Nombor pertama, ketiga, …: ${plLs(A.slice(0, 4))}`, `Nombor kedua, keempat, …: ${plLs(B.slice(0, 3))}`, `${plLangkah(B, db, 2)} dan ${plLangkah(A, da, 3)}`]]; },
  r => { const [g, h, jl] = r.p([[57, 64, 'Melur'], [71, 58, 'Kenanga'], [45, 52, 'Cempaka'], [83, 90, 'Dahlia']]), a = (g + 1) / 2, b = h / 2; return [plJ(`Rumah di sebelah kiri Jalan ${jl} diberi nombor ganjil bermula dengan 1. Rumah di sebelah kanan pula diberi nombor genap bermula dengan 2. Nombor rumah yang terakhir di sebelah kiri ialah ${g} dan nombor rumah yang terakhir di sebelah kanan ialah ${h}.`, 'Nyatakan pola bagi nombor rumah di setiap sebelah jalan.', `Berapakah jumlah rumah di Jalan ${jl}?`), plA('Menambah 2 kepada nombor sebelumnya.', `${a + b} buah rumah`), [`Sebelah kiri: 1, 3, 5, …, ${g}. Bilangan rumah = (${g} + 1) ÷ 2 = ${a}`, `Sebelah kanan: 2, 4, 6, …, ${h}. Bilangan rumah = ${h} ÷ 2 = ${b}`, `Jumlah rumah = ${a} + ${b} = ${a + b}`]]; },
  r => { const [M, n] = r.p([[['bunga', 'daun', 'pucuk rebung'], 50], [['bunga raya', 'daun', 'rama-rama', 'daun'], 62], [['bintang', 'bulan', 'awan larat', 'bunga', 'bulan'], 73], [['daun', 'bunga', 'kunang-kunang', 'awan larat'], 45]]), p = M.length, h = Math.floor(n / p), b = n % p, m0 = M[0], jum = h + (b > 0 ? 1 : 0); return [plJ(`Puan Rohana mencetak motif pada tepi sehelai kain batik. Motif itu berulang mengikut susunan ${plDan(M)}.`, `Apakah motif yang ke-${n}?`, `Berapakah bilangan motif ${m0} dalam ${n} motif yang pertama?`), plA(`${wcap(M[(n - 1) % p])}`, `${jum} motif`), [`Satu set lengkap mempunyai ${p} motif.`, `${n} ÷ ${p} = ${h} baki ${b}`, `Motif ke-${n} ialah motif ${PLKE[b]} dalam set, iaitu ${M[b - 1]}.`, `Setiap set mempunyai satu motif ${m0}: ${h} + 1 = ${jum}`]]; }
];
const PLK11C = [
  r => { const g = r.i(0, 1), t = r.i(8, 30) * 2 + g, v = [t - 2, t, t + 2], jn = g ? 'ganjil' : 'genap'; return [plJ(`Hasil tambah tiga nombor ${jn} yang berturutan ialah ${3 * t}.<br>Cari tiga nombor tersebut.`), plDan(v), [`Nombor ${jn} yang berturutan mempunyai beza 2.`, `Nombor di tengah = ${3 * t} ÷ 3 = ${t}`, `Nombor lain ialah ${t} − 2 = ${t - 2} dan ${t} + 2 = ${t + 2}.`]]; },
  r => { const [syarat, c, k] = r.p([['bermula dengan 20 dan semua nombornya ialah nombor genap', [20, 16, 12, 8, 4], ['sub', 4]], ['bermula dengan 3 dan nombor kelimanya lebih besar daripada 200', [3, 12, 48, 192, 768], ['mul', 4]], ['bermula dengan 5 dan mempunyai nombor negatif', [5, 2, -1, -4, -7], ['sub', 3]], ['bermula dengan 80 dan nombor kelimanya ialah 5', [80, 40, 20, 10, 5], ['div', 2]], ['bermula dengan 7 dan nombor kelimanya ialah 35', [7, 14, 21, 28, 35], ['add', 7]], ['mempunyai nombor ganjil dan nombor genap yang berselang-seli', [4, 9, 14, 19, 24], ['add', 5]]]), d = { kind: k[0], k: k[1] }; return [plJ(`Bina satu urutan yang terdiri daripada lima nombor. Urutan itu mesti ${syarat}.<br>Kemudian, nyatakan pola bagi urutan anda.`), `Contoh jawapan: ${c.map(plN).join(', ')}<br>Pola: ${plTeks(d)}.`, [`Pilih satu pola, contohnya ${plTeks(d).toLowerCase()}.`, plKerja(c, d, 4), 'Semak bahawa semua syarat dipenuhi. Jawapan lain yang memenuhi syarat juga diterima.']]; },
  r => { const m = r.p([12, 15, 20, 25]), h = m - 3; return [plJ('Gambar rajah menunjukkan jubin hitam yang dikelilingi oleh jubin putih.', 'Nyatakan pola bagi bilangan jubin putih.', `Encik Osman menggunakan ${m} keping jubin hitam mengikut corak yang sama. Berapakah bilangan jubin putih yang diperlukannya?`), plA('Menambah 2 jubin putih kepada corak sebelumnya.', `${2 * m + 6} keping`), ['Bilangan jubin putih: 8, 10, 12, …', `Bilangan jubin hitam bertambah daripada 3 kepada ${m}, iaitu sebanyak ${h}.`, `Bilangan jubin putih = 12 + ${h} × 2 = ${2 * m + 6}`], plCorak('jubin', [1, 2, 3])]; }
];
const plKes = L => (r, i) => { const o = plPilih(r, i, L)(r); return plQ(...o); };
PL.k11a = plKes(PLK11A); PL.k11b = plKes(PLK11B); PL.k11c = plKes(PLK11C);

/* =================== 1.2 · mudah =================== */
PL.jujukan = (r, i) => {
  const ya = (i == null ? r.i(0, 1) : i % 2) === 0, k = r.i(4, 16), naik = r.i(0, 1), s = plArit(r.i(-20, 40), naik ? k : -k, 5), d = { kind: naik ? 'add' : 'sub', k };
  if (!ya) s[2] += r.p([1, -1]) * r.i(1, k - 2);
  const b = s.slice(1).map((v, j) => v - s[j]), bt = b.map(v => (v < 0 ? '−' : '+') + Math.abs(v)).join(', ');
  return plQ(`Tentukan sama ada urutan nombor berikut ialah suatu jujukan atau bukan. Berikan sebab untuk jawapan anda.<br>${plLs(s)}`, ya ? `Ya. Urutan itu mengikut pola ${plTeks(d).toLowerCase()}.` : 'Bukan. Urutan itu tidak mengikut suatu pola.', [`Beza antara dua nombor berturutan: ${bt}`, ya ? 'Semua beza adalah sama, maka urutan nombor ini ialah jujukan.' : 'Beza itu tidak mengikut suatu pola, maka urutan nombor ini bukan jujukan.']);
};
PL.lengkap = (r, i) => {
  const d = plSeq(r, plPilih(r, i, ['add', 'sub']), 6, (i == null ? r.i(0, 3) : i) % 3 === 2), b = r.p([[2, 4, 5], [1, 4, 5], [2, 3, 5], [0, 3, 5], [0, 1, 4]]), bk = { add: 'sub', sub: 'add' };
  let t = 0; while (b.includes(t) || b.includes(t + 1)) t++;
  return plQ(`Lengkapkan jujukan nombor berikut.<br>${plKosong(d.s, b)}`, plIsi(d.s, b), [`${plLangkah(d.s, d, t)}, maka pola ialah ${plTeks(d).toLowerCase()}.`].concat(b.map(j => (j < t ? null : plLangkah(d.s, d, j - 1))).filter(Boolean), b.filter(j => j < t).reverse().map(j => `Kira ke belakang: ${plN(d.s[j + 1])} ${PLSYM[bk[d.kind]]} ${d.k} = ${plN(d.s[j])}`)));
};
PL.ikutPola = (r, i) => {
  const kind = plPilih(r, i, PLK4); let d;
  if (kind === 'div') { const k = r.p([2, 4, 5]), a = r.p(k === 2 ? [48, 80, 96, 112, 160] : k === 4 ? [512, 256, 768] : [500, 1250, 250, 750]); d = { kind, k, s: plGeom(a, 1 / k, 6) }; }
  else if (kind === 'sub' && r.i(0, 1)) { const k = r.i(3, 9); d = { kind, k, s: plArit(r.i(120, 260) / 10, -k, 6) }; }
  else d = plSeq(r, kind, 6, kind === 'add' && r.i(0, 1));
  return plQ(`Lengkapkan jujukan nombor berikut berdasarkan pola yang diberikan.<br>${plTeks(d)}.<br>${plN(d.s[0])}, ___, ___, ___, ___, ___, …`, plIsi(d.s, [1, 2, 3, 4, 5]), [0, 1, 2, 3, 4].map(j => plLangkah(d.s, d, j)));
};
PL.duaLagi = (r, i) => {
  const d = plSeq(r, plPilih(r, i, ['add', 'sub', 'mul', 'sub']), 6, (i == null ? r.i(0, 1) : i % 4 === 3)), n = 4;
  return plQ(`Tulis dua sebutan yang seterusnya bagi jujukan ${plLs(d.s.slice(0, n))}`, `${plN(d.s[4])} dan ${plN(d.s[5])}`, [`Pola: ${plTeks(d)}.`, plLangkah(d.s, d, 3), plLangkah(d.s, d, 4)]);
};
const PLBS = [
  ['Jujukan ialah suatu set nombor atau objek yang disusun mengikut suatu pola.', 1, 'Setiap jujukan mesti mengikut suatu pola.'],
  ['Semua urutan nombor ialah jujukan.', 0, 'Urutan nombor yang tidak mengikut suatu pola bukan jujukan, contohnya 4, 5, −7, 10, …'],
  ['Jujukan 5, 10, 15, 20, … dan jujukan 20, 15, 10, 5, … mempunyai pola yang sama.', 0, 'Pola jujukan pertama ialah menambah 5 manakala pola jujukan kedua ialah menolak 5.'],
  ['Bilangan titik dalam susunan berbentuk segi tiga membentuk jujukan 1, 3, 6, 10, …', 1, 'Beza antara sebutannya ialah 2, 3, 4, … dan bertambah 1 setiap kali.'],
  ['Pola bagi jujukan 2, 4, 8, 16, … ialah menambah 2 kepada nombor sebelumnya.', 0, '4 + 2 = 6, bukan 8. Polanya ialah mendarab nombor sebelumnya dengan 2.'],
  ['Suatu jujukan boleh mempunyai sebutan yang bernilai negatif.', 1, 'Contohnya, −9, −4, 1, 6, … mengikut pola menambah 5.'],
  ['Nombor Fibonacci bukan jujukan kerana beza antara nombornya tidak sama.', 0, 'Nombor Fibonacci mengikut pola menambah dua nombor sebelumnya, maka urutan itu ialah jujukan.'],
  ['Sebutan yang seterusnya bagi jujukan 90, 30, 10, … bukan nombor bulat.', 1, `Pola: Membahagi nombor sebelumnya dengan 3. Sebutan seterusnya ialah ${fr(10, 3)}.`]
];
PL.betulSalah = (r, i) => { const [s, ok, sb] = plPilih(r, i, PLBS); return plQ(`Tentukan sama ada pernyataan berikut betul atau salah. Berikan sebab untuk jawapan anda.<br>“${s}”`, `${ok ? 'Betul' : 'Salah'}. ${sb}`, [sb]); };
PL.jujObjek = (r, i) => {
  const kind = plPilih(r, i, ['tigaT', 'empatT', 'petak', 'tangga', 'butang', 'segi3', 'heks']), o = PLOBJ[kind], s = [1, 2, 3, 4, 5].map(o.f), b = s.slice(1).map((v, j) => v - s[j]);
  return plQ(`Gambar rajah menunjukkan tiga corak pertama yang dibentuk dengan ${o.nm}.<br>Tulis jujukan bilangan ${o.nm} bagi lima corak yang pertama.`, s.join(', '), [`Kira bilangan ${o.nm}: Corak 1 = ${s[0]}, Corak 2 = ${s[1]}, Corak 3 = ${s[2]}`, o.a ? `Pola: ${PLOP.add(o.a)}.` : `Beza antara sebutan ialah ${b[0]}, ${b[1]}, …, iaitu bertambah ${b[1] - b[0]} setiap kali.`, `Corak 4 = ${s[2]} + ${b[2]} = ${s[3]}, Corak 5 = ${s[3]} + ${b[3]} = ${s[4]}`], plCorak(kind, [1, 2, 3]));
};

/* =================== 1.2 · sederhana =================== */
PL.lengkapDarab = (r, i) => {
  const [a, k, kind] = plPilih(r, i, [() => [r.p([128, 160, 192, 96, 320]), .5, 'div', 2], () => [r.p([.02, .03, .05, .1, .3]), 4, 'mul', 4], () => [r.p([.2, .3, .4, .5]), r.p([11, 12]), 'mul'], () => [-r.p([400, 250, 750, 500]), .2, 'div', 5], () => [r.p([2, 3, 4, 5]), -r.p([2, 3]), 'mul'], () => [r.p([10, 20, 30, 50]), r.p([.2, .3, .1]), 'mul']])();
  const n = k === 11 || k === 12 ? 5 : 6, s = plGeom(a, k, n), d = { kind, k: kind === 'div' ? Math.round(1 / k) : k }, b = n === 5 ? [3, 4] : r.p([[1, 3, 5], [0, 3, 5], [2, 4, 5]]);
  let t = 0; while (b.includes(t) || b.includes(t + 1)) { t++; if (t > n - 2) break; }
  const L = (j) => (d.k < 0 ? `${plN(s[j])} × (${plN(d.k)}) = ${plN(s[j + 1])}` : plLangkah(s, d, j)), op = kind === 'mul' ? 'Mendarab' : 'Membahagi';
  const u = t > n - 2 ? 0 : t, tk = t > n - 2;
  return plQ(`Lengkapkan jujukan nombor berikut.<br>${plKosong(s, b)}`, plIsi(s, b), [tk ? `Pola: ${op} nombor sebelumnya dengan ${plN(d.k)}.` : `Pola: ${op} nombor sebelumnya dengan ${plN(d.k)}, kerana ${L(u)}.`].concat(b.filter(j => j > 0).map(j => L(j - 1)), b.includes(0) ? [`Sebutan pertama = ${plN(s[1])} ${kind === 'div' ? '×' : '÷'} ${plP(d.k)} = ${plN(s[0])}`] : []));
};
PL.lengkapPecahan = r => {
  const q = r.p([3, 4, 5, 6, 8, 10, 12]), h = r.p([1, 1, 2]), a = r.i(1, 5), turun = r.i(0, 1), v = [0, 1, 2, 3, 4, 5].map(j => (turun ? a + 2 * h - j * h : a + j * h)), b = r.p([[0, 3, 5], [2, 3, 5], [2, 4, 5], [0, 4, 5]]);
  let t = 0; while (b.includes(t) || b.includes(t + 1)) t++;
  const f = x => plFr(x, q), m = x => (x < 0 ? '−' : '') + fr(Math.abs(x), q);
  return plQ(`Lengkapkan jujukan nombor berikut.<br>${plKosong(v, b, f)}`, plIsi(v, b, f), [`Samakan penyebut: ${m(v[t])} dan ${m(v[t + 1])}. Pola ialah ${turun ? '−' : '+'}${plFr(h, q)}.`, `Jujukan dengan penyebut ${q}: ${v.map(m).join(', ')}, …`, 'Tulis setiap pecahan dalam bentuk termudah.']);
};
PL.lengkapJauh = r => {
  const g = r.p([2, 3]), k = r.i(4, 35), d = r.i(0, 1) ? k : -k, a = d > 0 ? r.i(-30, 60) : r.i(60, 290), s = plArit(a, d, 6), b = g === 2 ? [1, 3, 5] : [1, 2, 4], t = g === 2 ? [0, 2] : [0, 3];
  return plQ(`Lengkapkan jujukan nombor berikut.<br>${plKosong(s, b)}`, plIsi(s, b), [`Dari ${plN(s[t[0]])} kepada ${plN(s[t[1]])}, pola digunakan sebanyak ${g} kali.`, `Pola = (${plN(s[t[1]])} − ${plP(s[t[0]])}) ÷ ${g} = ${plN(d)}, iaitu ${plTeks(plDa(d)).toLowerCase()}.`, b.map(j => plLangkah(s, plDa(d), j - 1)).join(', ')]);
};
PL.cariX = r => {
  const d = r.p([1, -1]) * r.i(4, 15), a = r.i(-15, 30), s = plArit(a, d, 4), j = r.i(1, 2), t = j === 1 ? 2 : 0;
  return plQ(plJ(`Empat sebutan pertama bagi suatu jujukan ialah ${s.map((v, m) => (m === j ? plV('x') : plN(v))).join(', ')}, …`, `Hitung nilai ${plV('x')}.`, 'Nyatakan pola jujukan itu.'), plA(`${plV('x')} = ${plN(s[j])}`, `${plTeks(plDa(d))}.`), [`${plN(s[t])} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${plN(s[t + 1])}, maka pola ialah ${plTeks(plDa(d)).toLowerCase()}.`, `${plV('x')} = ${plN(s[j - 1])} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${plN(s[j])}`]);
};
PL.salahSalin = r => {
  const d = plSeq(r, r.p(['add', 'sub', 'mul']), 6, false), j = r.i(2, 4), t = d.s.slice(); t[j] += r.p([1, -1, 2, -2]); const N = r.p(PLNAMA);
  return plQ(`${N} menyalin suatu jujukan seperti yang berikut.<br>${plLs(t)}<br>Satu sebutan telah disalin dengan salah. Kenal pasti sebutan itu dan betulkannya.`, `${plN(t[j])} sepatutnya ${plN(d.s[j])}.`, [`Pola: ${plTeks(d)}.`, `${plLangkah(d.s, d, j - 1)}, bukan ${plN(t[j])}.`, `Semak: ${plLangkah(d.s, d, j)}`]);
};
PL.susun = r => {
  const g = r.i(0, 3) === 0, d = g ? plSeq(r, 'mul', 5, false) : plSeq(r, 'add', 5, r.i(0, 1)); let m; do m = plShuf(r, d.s); while (m.every((v, j) => v === d.s[j]) || m.every((v, j) => v === d.s[4 - j]));
  return plQ(`Susun nombor berikut mengikut tertib menaik supaya membentuk satu jujukan. Kemudian, nyatakan polanya.<br>${m.map(plN).join(', ')}`, `${plLs(d.s)}<br>Pola: ${plTeks(d)}.`, [`Tertib menaik: ${d.s.map(plN).join(', ')}`, plKerja(d.s, d, 4)]);
};
const PLS12 = [
  r => { const [a, k] = r.p([[27, 3], [25, 4], [28, 5], [30, 6]]), s = plArit(a, -k, 6); return [plJ('Jadual menunjukkan suhu di dalam sebuah peti sejuk beku yang direkodkan setiap 10 minit selepas dihidupkan. Suhu itu menurun mengikut suatu pola.', `Cari nilai ${plV('p')} dan nilai ${plV('q')}.`, 'Nyatakan pola bagi suhu itu.'), plA(`${plV('p')} = ${plN(s[2])}, ${plV('q')} = ${plN(s[4])}`, `Menolak ${k} daripada suhu sebelumnya.`), [`${a} − ${k} = ${s[1]}, maka pola ialah menolak ${k}.`, `${plV('p')} = ${s[1]} − ${k} = ${plN(s[2])}`, `${plV('q')} = ${plN(s[3])} − ${k} = ${plN(s[4])}`], plTbl(['Masa (minit)', 'Suhu (°C)'], s.slice(0, 5).map((v, j) => [j * 10, j === 2 ? plV('p') : j === 4 ? plV('q') : plN(v)]))]; },
  r => { const [a, k, m] = r.p([[2.4, .3, 8], [1.8, .4, 7], [3.2, .5, 6], [4.5, .6, 7]]), s = plArit(a, k, m); return [plJ(`Tinggi sebatang anak pokok kacang diukur pada setiap hari. Tinggi pada empat hari yang pertama ialah ${s.slice(0, 4).map(v => plN(v) + ' cm').join(', ')}. Pokok itu terus membesar mengikut pola yang sama.<br>Berapakah tinggi pokok itu pada hari ${PLKE[m]}?`), `${plN(s[m - 1])} cm`, [`Pola: ${PLOP.add(k)}.`, `Tinggi (cm): ${s.map(plN).join(', ')}`]]; },
  r => { const [a, k] = r.p([[640, 2], [480, 2], [800, 2], [560, 2]]), s = plGeom(a, 1 / k, 5); return [plJ(`Sebuah kedai pakaian mempunyai ${a} helai baju lama. Pada setiap bulan, separuh daripada baju yang tinggal terjual.<br>Tulis jujukan bilangan baju yang tinggal bagi empat bulan yang pertama.`), s.slice(1).join(', '), ['Pola: Membahagi nombor sebelumnya dengan 2.', [0, 1, 2, 3].map(j => `${s[j]} ÷ 2 = ${s[j + 1]}`).join(', ')]]; }
];
PL.situasi12 = plKes(PLS12);

/* =================== 1.2 · sukar =================== */
const PLK12A = [
  r => { const [H, k] = r.p([[160, 5], [256, 6], [320, 6], [192, 5]]), s = plGeom(H, .5, k + 1), n = s.filter(v => v > 15).length - 1; return [plJ(`Sebiji bola dijatuhkan dari ketinggian ${H} cm. Selepas setiap lantunan, bola itu mencapai separuh daripada ketinggian sebelumnya.`, 'Tulis tinggi lantunan bagi empat lantunan yang pertama.', 'Selepas lantunan yang keberapakah tinggi lantunan bola itu kurang daripada 15 cm buat kali pertama?'), plA(`${s.slice(1, 5).map(plN).join(' cm, ')} cm`, `Lantunan ${PLKE[n + 1]}`), ['Pola: Membahagi nombor sebelumnya dengan 2.', `Tinggi lantunan (cm): ${s.slice(1, n + 2).map(plN).join(', ')}`, `${plN(s[n + 1])} cm < 15 cm, iaitu pada lantunan ${PLKE[n + 1]}.`]]; },
  r => { const [L, m] = r.p([[6, 48], [7, 60], [8, 50], [9, 80]]), T = n => n * (n + 1) / 2, k = [...Array(20).keys()].filter(n => T(n) <= m).pop(); return [plJ('Tin susu disusun seperti dalam gambar rajah di sebuah pasar mini.', `Berapakah bilangan tin yang diperlukan untuk membina susunan yang mempunyai ${L} aras?`, `Pekerja pasar mini itu mempunyai ${m} tin. Berapakah bilangan aras yang paling banyak boleh dibina, dan berapakah bilangan tin yang tinggal?`), plA(`${T(L)} tin`, `${k} aras, ${m - T(k)} tin tinggal`), ['Bilangan tin: 1, 3, 6, … Beza antara sebutan ialah 2, 3, 4, …', `Teruskan jujukan: ${Array.from({ length: Math.max(L, k + 1) }, (_, j) => T(j + 1)).join(', ')}`, `(a) Sebutan ${PLKE[L]} ialah ${T(L)}.`, `(b) ${T(k)} ${T(k) === m ? '=' : '<'} ${m} < ${T(k + 1)}, maka ${m} − ${T(k)} = ${m - T(k)}`], plTin([1, 2, 3])]; },
  r => { const [a, m, b, t] = r.p([[50, 20, 3000, 540], [30, 30, 1000, 480], [25, 15, 1500, 600], [40, 20, 5000, 510]]), s = [a]; while (s[s.length - 1] <= b) s.push(s[s.length - 1] * 2); const n = s.length - 1; return [plJ(`Pada pukul ${plJam(t)}, sebuah piring makmal mengandungi ${a} sel bakteria. Bilangan sel itu menjadi dua kali ganda setiap ${m} minit.`, `Tulis lima sebutan pertama bagi jujukan bilangan sel bakteria.`, `Bilangan sel dikira setiap ${m} minit. Pada pukul berapakah bilangan sel yang dikira melebihi ${plN(b)} buat kali pertama?`), plA(s.slice(0, 5).join(', '), `Pukul ${plJam(t + n * m)}`), ['Pola: Mendarab nombor sebelumnya dengan 2.', `Jujukan: ${s.map(plN).join(', ')}`, `Bilangan sel melebihi ${plN(b)} selepas digandakan ${n} kali.`, `Masa = ${n} × ${m} minit = ${plMasa(n * m)} selepas pukul ${plJam(t)}`]]; },
  r => { const [n, L] = r.p([[5, 640], [6, 640], [4, 624], [5, 480]]), s = plGeom(1, 2, n + 1), l = plGeom(L, .5, n + 1); return [plJ(`Sehelai kertas mempunyai luas ${L} cm². Kertas itu dilipat dua berulang kali. Setiap kali dilipat, bilangan lapisan kertas menjadi dua kali ganda dan luas permukaan atasnya menjadi separuh.`, `Berapakah bilangan lapisan kertas selepas ${n} kali lipatan?`, `Berapakah luas permukaan atas, dalam cm², selepas ${n} kali lipatan?`, 'Apakah yang anda perhatikan tentang hasil darab bilangan lapisan dan luas permukaan atas?'), plA(`${s[n]} lapisan`, `${plN(l[n])} cm²`, `Hasil darabnya sentiasa ${L}, iaitu luas asal kertas.`), [`Bilangan lapisan: ${s.join(', ')}`, `Luas (cm²): ${l.map(plN).join(', ')}`, `${s[n]} × ${plN(l[n])} = ${L}`]]; }
];
const PLK12B = [
  r => { const [a, p, b, q] = r.p([[4, 3, 5, 5], [2, 5, 3, 4], [6, 4, 1, 7], [1, 6, 5, 4], [3, 5, 2, 3]]), A = plArit(a, p, 40), B = plArit(b, q, 60), c = A.filter(v => B.includes(v)).slice(0, 3); return [plJ(`Diberi dua jujukan.<br>Jujukan ${plV('P')}: ${plLs(A.slice(0, 4))}<br>Jujukan ${plV('Q')}: ${plLs(B.slice(0, 4))}`, 'Cari dua nombor terkecil yang terdapat dalam kedua-dua jujukan itu.', 'Seterusnya, cari nombor ketiga yang terdapat dalam kedua-dua jujukan tanpa menyenaraikan semua sebutan.'), plA(plDan(c.slice(0, 2)), `${c[2]}`), [`Jujukan P: ${A.slice(0, A.indexOf(c[1]) + 1).join(', ')}, …`, `Jujukan Q: ${B.slice(0, B.indexOf(c[1]) + 1).join(', ')}, …`, `Nombor yang sama bertambah ${c[1] - c[0]} setiap kali: ${c[1]} + ${c[1] - c[0]} = ${c[2]}`]]; },
  r => { const [a, c, d, k] = r.p([[4, 36, 16, 3], [2, 50, 24, 5], [5, 45, 20, 3], [4, 64, 30, 4], [3, 75, 36, 5]]); return [plJ(`Sebutan pertama bagi suatu jujukan ialah ${a} dan sebutan ketiganya ialah ${c}. ${r.p(['Hana', 'Wei Jian', 'Sanjay'])} mendapati bahawa jujukan itu boleh dibentuk dengan lebih daripada satu pola.<br>Tulis dua jujukan yang berbeza sehingga sebutan keempat dan nyatakan pola setiap jujukan.`), `Contoh jawapan:<br>${plLs(plArit(a, d, 4))} (menambah ${d})<br>${plLs(plGeom(a, k, 4))} (mendarab dengan ${k})`, [`Pola menambah: (${c} − ${a}) ÷ 2 = ${d}`, `Pola mendarab: ${c} ÷ ${a} = ${k * k} = ${k} × ${k}`, `Sebutan kedua ialah ${a + d} atau ${a * k}. Jawapan lain yang munasabah juga diterima.`]]; },
  r => { const [a, d, n] = r.p([[5, 7, 3], [12, 9, 3], [40, -6, 4], [8, 11, 4], [50, -8, 3]]), s = plArit(a, d, n + 1), v = ['p', 'q', 'r'].slice(0, n - 1), h = plSum(s.slice(1, n)); return [plJ(`Jujukan ${plN(a)}, ${v.map(plV).join(', ')}, ${plN(s[n])}, … dibentuk dengan ${d > 0 ? 'menambah nombor yang sama kepada' : 'menolak nombor yang sama daripada'} sebutan sebelumnya.<br>Cari nilai ${v.map(plV).join(' + ')}.`), `${h}`, [`Pola digunakan sebanyak ${n} kali dari ${a} kepada ${s[n]}.`, `(${s[n]} − ${a}) ÷ ${n} = ${plN(d)}`, `${v.map((x, j) => `${plV(x)} = ${s[j + 1]}`).join(', ')}`, `${s.slice(1, n).join(' + ')} = ${h}`]]; },
  r => { const [V, k, m, had] = r.p([[90, 7, 5, 30], [120, 9, 10, 40], [75, 6, 10, 20], [100, 8, 5, 25]]), s = []; for (let x = V; ; x -= k) { s.push(x); if (x < had) break; } const n = s.length - 1; return [plJ(`Sebuah tangki berisi ${V} ${plV('l')} air. Tangki itu bocor dan isi padu airnya direkodkan setiap ${m} minit seperti dalam jadual.`, `Cari nilai ${plV('x')}.`, `Penggera akan berbunyi apabila isi padu air yang direkodkan kurang daripada ${had} ${plV('l')}. Selepas berapa minitkah penggera itu akan berbunyi?`), plA(`${plV('x')} = ${s[3]}`, `${n * m} minit`), [`Pola: ${PLOP.sub(k)}.`, `${plV('x')} = ${s[2]} − ${k} = ${s[3]}`, `Isi padu air (<i>l</i>): ${s.join(', ')}`, `Isi padu kurang daripada ${had} <i>l</i> selepas ${n} × ${m} = ${n * m} minit.`], plTbl(['Masa (minit)', `Isi padu air (${plV('l')})`], [0, 1, 2, 3].map(j => [j * m, j === 3 ? plV('x') : s[j]]))]; }
];
function plTin(ns) {
  let x = 16, s = ''; const u = 22, h = 26, H = Math.max(...ns) * h;
  ns.forEach(n => { const w = Math.max(n * u, 60); for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { const X = x + w / 2 + (j - (i + 1) / 2) * u, Y = 14 + H - (n - i) * h; s += `<rect x="${X + 1}" y="${Y}" width="${u - 2}" height="${h - 1}" rx="3" style="fill:color-mix(in srgb,var(--tr) 22%,transparent);stroke:var(--tr)" stroke-width="1.6"/><path d="M${X + 1} ${Y + 7}h${u - 2}M${X + 1} ${Y + 18}h${u - 2}" style="stroke:var(--tr)" stroke-width="1.2"/>`; } s += plTx(x + w / 2, H + 36, `${n} aras`, 'mu', 14, 600); x += w + 30; });
  return plSvg(x - 14, H + 52, s, 'Susunan tin');
}
PL.k12a = plKes(PLK12A); PL.k12b = plKes(PLK12B);
PL.k12c = r => {
  const a = r.i(2, 15), d = r.i(3, 9), s = plArit(a, d, 5), h = s[0] + s[4], m = s[2];
  return plQ(plJ(`Lima sebutan pertama bagi suatu jujukan ialah ${a}, ${plV('p')}, ${plV('q')}, ${plV('r')}, ${plV('s')}. Jujukan itu dibentuk dengan menambah nombor yang sama. Hasil tambah sebutan pertama dan sebutan kelima ialah ${h}.`, `Cari nilai ${plV('s')}.`, `Seterusnya, cari nilai ${plV('p')}, ${plV('q')} dan ${plV('r')}.`), plA(`${plV('s')} = ${s[4]}`, `${plV('p')} = ${s[1]}, ${plV('q')} = ${m}, ${plV('r')} = ${s[3]}`), [`${plV('s')} = ${h} − ${a} = ${s[4]}`, `Pola = (${s[4]} − ${a}) ÷ 4 = ${d}, iaitu menambah ${d}.`, plKerja(s, { kind: 'add', k: d }, 4)]);
};

/* =================== 1.3 · mudah =================== */
const plAD = (r, neg) => { const d = neg ? -r.i(2, 9) : r.i(2, 12); return [neg ? r.i(3, 60) : r.i(-6, 25) || 4, d]; };
PL.tigaCara1 = (r, i) => {
  const d = plSeq(r, plPilih(r, i, PLK4), 5, false);
  return plQ(plJ(`Nyatakan pola bagi jujukan nombor ${plLs(d.s)} menggunakan`, 'nombor,', 'perkataan.'), plA(`${PLSYM[d.kind]}${plN(d.k)}`, `${plTeks(d)}.`), [plKerja(d.s, d, 4)]);
};
PL.ungkapan = (r, i) => {
  const [a, d] = plAD(r, plPilih(r, i, [0, 0, 1])), s = plArit(a, d, 4), g = d < 0 ? '−' : '+';
  return plQ(`Nyatakan pola bagi jujukan nombor ${plLs(s)} menggunakan ungkapan algebra.`, `${plE0(a, d)}, ${PLN0}`, [`Pola: ${plTeks(plDa(d))}.`, s.map((v, j) => `${plN(v)} = ${plKira(a, d, j)}`).join('<br>'), `Maka, pola jujukan itu ialah ${plE0(a, d)} dengan keadaan ${PLN0}`]);
};
PL.nyataT = r => {
  const d = plSeq(r, r.p(['add', 'sub', 'mul']), 6, r.i(0, 1)), [a, b] = r.p([[1, 4], [2, 5], [3, 5], [2, 6], [3, 6], [4, 6]]);
  return plQ(`Berdasarkan jujukan ${plLs(d.s)}, nyatakan nilai ${plTk(a)} dan nilai ${plTk(b)}.`.replace(', …,', ', …'), `${plTk(a)} = ${plN(d.s[a - 1])}, ${plTk(b)} = ${plN(d.s[b - 1])}`, [`${plTk(a)} ialah sebutan ${PLKE[a]} dan ${plTk(b)} ialah sebutan ${PLKE[b]}.`, d.s.map((v, j) => `${plTk(j + 1)} = ${plN(v)}`).join(', ')]);
};
PL.sebutanKe = (r, i) => {
  const d = plSeq(r, plPilih(r, i, ['add', 'sub', 'add', 'mul']), 7, (i == null ? r.i(0, 1) : i % 4 === 2)), k = d.kind === 'mul' ? r.p([5, 6]) : r.p([5, 6, 7]);
  return plQ(`Nyatakan sebutan ${PLKE[k]} bagi jujukan nombor ${plLs(d.s.slice(0, 3))}`, plN(d.s[k - 1]), [`Pola: ${plTeks(d)}.`, d.s.slice(0, k).map((v, j) => `${plTk(j + 1)} = ${plN(v)}`).join(', '), `Maka, sebutan ${PLKE[k]} ialah ${plN(d.s[k - 1])}.`]);
};
PL.janaT = (r, i) => {
  const [a, d] = plAD(r, plPilih(r, i, [0, 1])), s = plArit(a, d, 5);
  return plQ(`Pola bagi suatu jujukan ialah ${plE0(a, d)} dengan keadaan ${PLN0}<br>Senaraikan lima sebutan pertama bagi jujukan itu.`, s.map(plN).join(', '), s.map((v, j) => `<i>n</i> = ${j}: ${plKira(a, d, j)} = ${plN(v)}`));
};
PL.keberapa = (r, i) => {
  const d = plSeq(r, plPilih(r, i, ['sub', 'add', 'sub', 'add']), 9, (i == null ? r.i(0, 1) : i % 4 > 1)), k = r.i(6, 9);
  return plQ(`Diberi jujukan nombor ${plLs(d.s.slice(0, 4))}<br>Nombor ${plN(d.s[k - 1])} ialah sebutan yang keberapa dalam jujukan itu?`, `Sebutan ke-${k}`, [`Pola: ${plTeks(d)}.`, d.s.slice(0, k).map((v, j) => `${plTk(j + 1)} = ${plN(v)}`).join(', '), `Maka, ${plN(d.s[k - 1])} ialah sebutan ke-${k}.`]);
};

/* =================== 1.3 · sederhana =================== */
PL.sebutanJauh = (r, i) => {
  const [a, d] = plAD(r, plPilih(r, i, [0, 0, 1])), k = r.p([15, 18, 20, 24, 25, 30, 36, 40]);
  return plQ(`Diberi jujukan nombor ${plLs(plArit(a, d, 4))}<br>Cari nilai ${plTk(k)}.`, `${plTk(k)} = ${plN(a + d * (k - 1))}`, [`Pola: ${plE0(a, d)}, ${PLN0}`, `${plTk(1)} diperoleh apabila <i>n</i> = 0, maka ${plTk(k)} diperoleh apabila <i>n</i> = ${k - 1}.`, `${plTk(k)} = ${plKira(a, d, k - 1)} = ${plN(a + d * (k - 1))}`]);
};
PL.jadual3 = (r, i) => {
  const g = plPilih(r, i, [0, 1, 0]), k = g ? r.p([2, 5]) : 0, a = g ? 0 : r.i(-4, 20) || 3, d = g ? 0 : r.p([2, 3, 4, 5, 6, 7, 8, -2, -3, -4, -5, -6]), s = g ? [1, 2, 3, 4].map(j => k * j) : plArit(a, d, 4), dd = g ? { kind: 'add', k } : plDa(d);
  const ug = g ? `${plDn(k)}, ${PLN1}` : `${plE0(a, d)}, ${PLN0}`, B = (x, y, z) => plTbl(['Jujukan', plLs(s)], [['Nombor', x], ['Perkataan', y], ['Ungkapan algebra', z]]);
  return plQ('Lengkapkan jadual bagi pola jujukan berikut.', `Nombor: ${PLSYM[dd.kind]}${dd.k}<br>Perkataan: ${plTeks(dd)}.<br>Ungkapan algebra: ${ug}`, [plKerja(s, dd), g ? s.map((v, j) => `${v} = ${k} × ${j + 1}`).join(', ') : s.map((v, j) => `${plN(v)} = ${plKira(a, d, j)}`).join('<br>')], B('', '', ''), B(`${PLSYM[dd.kind]}${dd.k}`, plTeks(dd), ug));
};
PL.xDanT = r => {
  const d = r.p([1, -1]) * r.i(4, 13), a = r.i(-10, 30), s = plArit(a, d, 4), k = r.p([10, 12, 15, 20]);
  return plQ(plJ(`Empat sebutan pertama bagi suatu jujukan ialah ${plN(s[0])}, ${plV('x')}, ${plN(s[2])}, ${plN(s[3])}, …`, `Hitung nilai ${plV('x')}.`, `Cari sebutan ke-${k}, ${plTk(k)}.`), plA(`${plV('x')} = ${plN(s[1])}`, `${plTk(k)} = ${plN(a + d * (k - 1))}`), [`${plN(s[2])} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${plN(s[3])}, maka pola ialah ${plTeks(plDa(d)).toLowerCase()}.`, `${plV('x')} = ${plN(s[0])} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${plN(s[1])}`, `Pola: ${plE0(a, d)}, ${PLN0}`, `${plTk(k)} = ${plKira(a, d, k - 1)} = ${plN(a + d * (k - 1))}`]);
};
PL.keberapaJauh = (r, i) => {
  const [a, d] = plAD(r, plPilih(r, i, [0, 1])), k = r.i(14, 40), v = a + d * (k - 1);
  return plQ(`Diberi jujukan nombor ${plLs(plArit(a, d, 4))}<br>Sebutan yang keberapakah bernilai ${plN(v)}?`, `Sebutan ke-${k}`, [`Pola: ${plTeks(plDa(d))}.`, `Beza antara ${plN(v)} dan sebutan pertama = ${plN(v)} − ${plP(a)} = ${plN(v - a)}`, `Bilangan kali pola digunakan = ${plN(v - a)} ÷ ${plP(d)} = ${k - 1}`, `Kedudukan sebutan = ${k - 1} + 1 = ${k}`]);
};
PL.adakah = (r, i) => {
  const ya = plPilih(r, i, [0, 1]), a = r.i(-5, 20), d = r.i(3, 9), k = r.i(12, 35), v = a + d * (k - 1) + (ya ? 0 : r.i(1, d - 1)), h = Math.floor((v - a) / d);
  return plQ(`Adakah ${v} satu sebutan dalam jujukan ${plLs(plArit(a, d, 4))}? Berikan sebab untuk jawapan anda.`, ya ? `Ya. ${v} ialah sebutan ke-${k}.` : `Bukan. Beza antara ${v} dan sebutan pertama tidak boleh dibahagi tepat dengan ${d}.`, [`Pola: ${PLOP.add(d)}.`, `${v} − ${plP(a)} = ${v - a}`, ya ? `${v - a} ÷ ${d} = ${h}, maka ${v} ialah sebutan ke-(${h} + 1), iaitu ke-${k}.` : `${v - a} ÷ ${d} = ${h} baki ${v - a - d * h}`]);
};
PL.corakT = (r, i) => {
  const kind = plPilih(r, i, ['butang', 'petak', 'silang', 'segi3', 'heks', 'titikV']), o = PLOBJ[kind], N = r.p(['Nina', 'Ravi', 'Siew Lan', 'Danish', 'Alia']), k = r.p([10, 12, 15, 20, 25]);
  return plQ(plJ(`${N} menyusun ${o.nm} seperti dalam gambar rajah.`, `Nyatakan jujukan bilangan ${o.nm} dan polanya.`, `Tulis satu ungkapan algebra bagi bilangan ${o.nm} dalam Corak ${plV('n')}.`, `Hitung bilangan ${o.nm} dalam Corak ${k}.`), plA(`${[1, 2, 3].map(o.f).join(', ')}, …<br>Pola: ${PLOP.add(o.a)}.`, `${plE1(o.a, o.b)}`, `${o.f(k)} ${o.u}`), [`Setiap corak bertambah ${o.a} ${o.nm}, maka ungkapan itu mengandungi ${plDn(o.a)}.`, `Corak 1: ${o.a}(1)${o.b ? ` ${o.b > 0 ? '+' : '−'} ${Math.abs(o.b)}` : ''} = ${o.f(1)}`, `Corak ${k}: ${o.a}(${k})${o.b ? ` ${o.b > 0 ? '+' : '−'} ${Math.abs(o.b)}` : ''} = ${o.f(k)}`], plCorak(kind, [1, 2, 3]));
};
PL.silapT = (r, i) => {
  const betul = plPilih(r, i, [0, 0, 1]), a = r.i(2, 15), d = r.i(3, 9), k = r.p([12, 15, 20, 25]), N = r.p(PLNAMA), v = a + d * (k - 1), w = a + d * k;
  return plQ(`${N} mengira sebutan ke-${k} bagi jujukan ${plLs(plArit(a, d, 4))} seperti yang berikut.<br>${plTk(k)} = ${a} + ${betul ? k - 1 : k} × ${d} = ${betul ? v : w}<br>Adakah pengiraan ${N} betul? Berikan sebab untuk jawapan anda.`, betul ? `Betul. Dari sebutan pertama ke sebutan ke-${k}, ${d} ditambah sebanyak ${k - 1} kali.` : `Tidak betul. Dari sebutan pertama ke sebutan ke-${k}, ${d} ditambah sebanyak ${k - 1} kali sahaja.<br>${plTk(k)} = ${v}`, [`${plTk(2)} = ${a} + 1 × ${d}, ${plTk(3)} = ${a} + 2 × ${d}, ${plTk(4)} = ${a} + 3 × ${d}`, `${plTk(k)} = ${a} + ${k - 1} × ${d} = ${v}`]);
};
PL.duaSebutan = (r, i) => {
  const p = plPilih(r, i, [0, 1, 2]), [x, y] = r.p([[7, 11], [6, 10], [8, 12], [7, 10]]);
  if (p === 1) { const q = r.p([2, 3, 4]), h = r.p([1, q + 1, 2 * q - 1]), a = r.i(1, 5) * q, S = k => plFr(a + h * (k - 1), q); return plQ(`Hitung sebutan ${PLKE[x]} dan sebutan ${PLKE[y]} bagi jujukan nombor ${[1, 2, 3].map(S).join(', ')}, …`, `${plTk(x)} = ${S(x)}, ${plTk(y)} = ${S(y)}`, [`Pola: Menambah ${plFr(h, q)} kepada nombor sebelumnya.`, `${plTk(x)} = ${plFr(a, q)} + ${x - 1} × ${plFr(h, q)} = ${S(x)}`, `${plTk(y)} = ${plFr(a, q)} + ${y - 1} × ${plFr(h, q)} = ${S(y)}`]); }
  const a = p ? -r.i(12, 48) / 10 : r.i(-9, 12), d = p ? -r.p([3, 4, 6, 7, 8]) / 10 : r.i(3, 12), S = k => plN(a + d * (k - 1));
  return plQ(`Hitung sebutan ${PLKE[x]} dan sebutan ${PLKE[y]} bagi jujukan nombor ${[1, 2, 3].map(S).join(', ')}, …`, `${plTk(x)} = ${S(x)}, ${plTk(y)} = ${S(y)}`, [`Pola: ${plTeks(plDa(d))}.`, `${plTk(x)} = ${plKira(a, d, x - 1)} = ${S(x)}`, `${plTk(y)} = ${plKira(a, d, y - 1)} = ${S(y)}`]);
};
PL.kuasa = (r, i) => {
  if (plPilih(r, i, [0, 1])) { const [a, k] = r.p([[100, 2], [200, 2], [400, 2], [81, 3], [162, 3], [1000, 10], [500, 5]]), s = plGeom(a, 1 / k, 4); return plQ(`Nyatakan pola bagi jujukan nombor ${plLs(s)} menggunakan perkataan dan ungkapan algebra.`, `${PLOP.div(k)}.<br>${fr(plN(a), `${k}<sup>${plV('n')}</sup>`)}, ${PLN0}`, [`${plN(a)} = ${plN(a)} ÷ ${k}<sup>0</sup>`, `${plN(s[1])} = ${plN(a)} ÷ ${k}<sup>1</sup>, ${plN(s[2])} = ${plN(a)} ÷ ${k}<sup>2</sup>, ${plN(s[3])} = ${plN(a)} ÷ ${k}<sup>3</sup>`]); }
  const k = r.p([2, 3, 4, 5, 6, 10]), s = plGeom(k, k, 4);
  return plQ(`Nyatakan pola bagi jujukan nombor ${plLs(s)} menggunakan perkataan dan ungkapan algebra.`, `${PLOP.mul(k)}.<br>${k}<sup>${plV('n')}</sup>, ${PLN1}`, [s.map((v, j) => `${plN(v)} = ${k}<sup>${j + 1}</sup>`).join(', ')]);
};
PL.jadualBas = r => {
  const [dr, ke, jam] = r.p([['Kuala Lumpur', 'Pulau Pinang', 300], ['Klang', 'Kuantan', 270], ['Ipoh', 'Johor Bahru', 390], ['Seremban', 'Kota Bharu', 480], ['Melaka', 'Alor Setar', 420]]), t = r.p([420, 435, 450, 480, 510]), s = r.p([20, 25, 30, 40, 45]), k = r.p(['E', 'F', 'G']), n = 'ABCDEFG'.indexOf(k), w = t + n * s;
  return plQ(plJ(`Jadual menunjukkan masa bertolak bagi beberapa buah bas dari ${dr} ke ${ke}. Selang masa antara dua buah bas adalah sama.`, 'Hitung selang masa bertolak antara dua buah bas.', `Pada pukul berapakah Bas ${plV(k)} akan bertolak?`, `Perjalanan ke ${ke} mengambil masa ${plMasa(jam)}. Pada pukul berapakah Bas ${plV(k)} akan tiba?`), plA(`${s} minit`, `Pukul ${plJam(w)}`, `Pukul ${plJam(w + jam)}`), [`${plJam(t)} hingga ${plJam(t + s)} ialah ${s} minit.`, `Bas ${k} ialah bas ${PLKE[n + 1]}. ${n} × ${s} minit = ${plMasa(n * s)} selepas pukul ${plJam(t)}`, `${plMasa(jam)} selepas pukul ${plJam(w)} ialah pukul ${plJam(w + jam)}.`], plTbl(['Bas', 'Masa bertolak'], [0, 1, 2].map(j => [plV('ABC'[j]), plJam(t + j * s)])));
};

/* =================== 1.3 · sukar =================== */
const plTreler = (n = 4) => { const u = 60, h = 52; let s = ''; const B = j => [30 + j * u, 24 + h], T = j => [60 + j * u, 24], P = []; for (let j = 0; j < 3; j++) P.push(B(j)); for (let j = 0; j < 2; j++) P.push(T(j)); const L = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="stroke:var(--mu)" stroke-width="2" stroke-dasharray="5 4"/>`; s += L(B(0), B(1)) + L(B(1), B(2)) + L(T(0), T(1)) + L(B(0), T(0)) + L(T(0), B(1)) + L(B(1), T(1)) + L(T(1), B(2)); return [s, P]; };
const PLK13A = [
  r => { const [N, h, k, t] = r.p([['Puan Salina', 'kucing', 3, 390], ['Encik Goh', 'ikan', 4, 465], ['Kavin', 'arnab', 3, 435], ['Encik Rosli', 'ayam', 4, 405]]), s = 1440 / k, m = r.p([5, 6, 7]); return [plJ(`${N} menggunakan mesin automatik untuk memberi ${h} peliharaannya makan ${k} kali sehari pada selang masa yang sama. Mesin itu memberikan makanan buat kali pertama pada pukul ${plJam(t)} hari Isnin.`, `Pada pukul berapakah ${h} itu diberi makan buat kali ketiga?`, `Nyatakan hari dan waktu ${h} itu diberi makan buat kali ${PLKE[m]}.`), plA(`Pukul ${plJam(t + 2 * s)}`, `${['Isnin', 'Selasa', 'Rabu'][Math.floor((t + (m - 1) * s) / 1440)]}, pukul ${plJam(t + (m - 1) * s)}`), [`Selang masa = 24 jam ÷ ${k} = ${s / 60} jam`, `${plTk(1)} = ${plJam(t)}, ${plTk(2)} = ${plJam(t + s)}, ${plTk(3)} = ${plJam(t + 2 * s)}`, `Kali ${PLKE[m]}: ${m - 1} × ${s / 60} jam = ${(m - 1) * s / 60} jam selepas pukul ${plJam(t)} hari Isnin`]]; },
  r => { const t = r.p([420, 450, 480, 510]), N = r.p(['Raiyan', 'Li Wen', 'Shalini']), B = [['Ubat demam', 3], ['Antibiotik', 2], ['Ubat selesema', 1]]; const isi = b => B.map(([n, k]) => [n].concat([0, 1, 2].map(j => (j >= k ? '–' : b || j === 0 ? plJam(t + j * 1440 / k) : '')))); return [plJ(`Doktor memberikan tiga jenis ubat kepada ${N}. Ubat demam perlu dimakan 3 kali sehari, antibiotik 2 kali sehari dan ubat selesema 1 kali sehari pada selang masa yang sama. ${N} mula makan semua ubat itu pada pukul ${plJam(t)}.`, `Lengkapkan jadual pemakanan ubat ${N}.`, 'Selepas berapa jamkah ubat demam dan antibiotik akan dimakan pada waktu yang sama sekali lagi?'), plA(`Ubat demam: ${[0, 1, 2].map(j => plJam(t + j * 480)).join(', ')}<br>Antibiotik: ${[0, 1].map(j => plJam(t + j * 720)).join(', ')}<br>Ubat selesema: ${plJam(t)}`, '24 jam'), ['Ubat demam: 24 ÷ 3 = 8 jam sekali', 'Antibiotik: 24 ÷ 2 = 12 jam sekali', 'Gandaan bagi 8: 8, 16, 24, … Gandaan bagi 12: 12, 24, … Gandaan sepunya terkecil ialah 24.'], plTbl(['Ubat', '1', '2', '3'], isi(false)), plTbl(['Ubat', '1', '2', '3'], isi(true))]; },
  r => { const [t, s, k] = r.p([[380, 35, 8], [365, 25, 12], [410, 40, 9], [395, 45, 7]]), c = t + s * (k - 1), tm = 720, ada = (tm - t) % s === 0, n = Math.floor((tm - t) / s) + 1; return [plJ(`Bas pertama ke bandar bertolak dari sebuah perhentian pada pukul ${plJam(t)}. Bas seterusnya bertolak setiap ${s} minit.`, `Pada pukul berapakah bas ke-${k} bertolak?`, `${r.p(['Balqis', 'Jun Hao', 'Prakash'])} tiba di perhentian itu pada pukul 12:00 tengah hari. Berapa minitkah dia perlu menunggu bas yang seterusnya?`), plA(`Pukul ${plJam(c)}`, `${ada ? 0 : t + s * n - tm} minit`), [`(a) ${k - 1} × ${s} minit = ${plMasa((k - 1) * s)} selepas pukul ${plJam(t)}`, `(b) Dari ${plJam(t)} hingga 12:00 tengah hari ialah ${tm - t} minit. ${tm - t} ÷ ${s} = ${n - 1} baki ${(tm - t) % s}`, `Bas seterusnya bertolak pada pukul ${plJam(t + s * n)}. Masa menunggu = ${s} − ${(tm - t) % s} = ${t + s * n - tm} minit`]]; }
];
const PLK13B = [
  r => { const [a, d, k, n] = r.p([[12, 3, 15, 21], [10, 4, 12, 18], [16, 2, 20, 26], [14, 5, 10, 14]]), x = a + d * (n - 1); return [plJ(`Di dalam sebuah dewan, baris pertama mempunyai ${a} buah kerusi. Setiap baris seterusnya mempunyai ${d} buah kerusi lebih banyak daripada baris di hadapannya.`, `Tulis satu ungkapan algebra bagi bilangan kerusi dalam baris ke-${plV('n')}.`, `Berapakah bilangan kerusi dalam baris ke-${k}?`, `Baris terakhir mempunyai ${x} buah kerusi. Berapakah bilangan baris kerusi di dalam dewan itu?`), plA(plE1(d, a - d), `${a + d * (k - 1)} buah kerusi`, `${n} baris`), [`Jujukan: ${plLs(plArit(a, d, 4))} Pola ialah +${d}.`, `(a) Baris 1: ${d}(1) + ${a - d} = ${a}, maka ungkapannya ialah ${plE1(d, a - d)}.`, `(b) ${d}(${k}) + ${a - d} = ${a + d * (k - 1)}`, `(c) ${plE1(d, a - d)} = ${x}, ${plDn(d)} = ${x - a + d}, <i>n</i> = ${n}`]]; },
  r => { const [o, m, nm] = r.p([['petak', 50, 'segi empat sama'], ['petak', 75, 'segi empat sama'], ['segi3', 40, 'segi tiga'], ['heks', 60, 'heksagon'], ['heks', 88, 'heksagon']]), O = PLOBJ[o], n = Math.floor((m - O.b) / O.a), N = r.p(['Sofea', 'Kai Wen', 'Dinesh']); return [plJ(`${N} menggunakan batang mancis untuk membentuk ${nm} yang bersambung seperti dalam gambar rajah.`, `Tulis satu ungkapan algebra bagi bilangan batang mancis untuk membentuk ${plV('n')} buah ${nm}.`, `${N} mempunyai ${m} batang mancis. Berapakah bilangan ${nm} yang paling banyak boleh dibentuk dalam satu baris?`), plA(plE1(O.a, O.b), `${n} buah ${nm}`), [`Jujukan: ${[1, 2, 3].map(O.f).join(', ')}, … Pola ialah +${O.a}.`, `${O.f(n)} batang mancis membentuk ${n} buah ${nm}.`, `${O.f(n + 1)} batang mancis diperlukan untuk ${n + 1} buah, iaitu melebihi ${m} batang.`, `Baki batang mancis = ${m} − ${O.f(n)} = ${m - O.f(n)}`], plCorak(o, [1, 2, 3])]; },
  r => { const [p, b] = r.p([[30, 5], [38, 4], [26, 3], [44, 6]]), n = (p - 2) / 2; return [plJ('Gambar rajah menunjukkan susunan meja dan kerusi di sebuah kantin. Meja disambung dalam satu baris apabila bilangan tetamu bertambah.', `Tulis satu ungkapan algebra bagi bilangan kerusi untuk ${plV('n')} buah meja yang disambung.`, `Berapakah bilangan meja yang perlu disambung untuk ${p} orang tetamu?`, `Jika ${n} buah meja itu tidak disambung, berapakah bilangan tetamu tambahan yang boleh duduk?`), plA(plE1(2, 2), `${n} buah meja`, `${4 * n - p} orang`), ['Bilangan kerusi: 4, 6, 8, … Pola ialah +2.', `2<i>n</i> + 2 = ${p}, 2<i>n</i> = ${p - 2}, <i>n</i> = ${n}`, `Meja yang tidak disambung: ${n} × 4 = ${4 * n} buah kerusi`, `${4 * n} − ${p} = ${4 * n - p}`], plCorak('meja', [1, 2, 3], 'Susunan')]; },
  r => { const [j, m] = r.p([[9, 16], [8, 20], [9, 24], [7, 18]]), [s, P] = plTreler(), g = plSvg(180, 104, s + P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="7" style="fill:var(--gr)"/>`).join('') + plTx(60, 92, `${j} m`, 'tx', 14), 'Pokok kelapa sawit'); return [plJ(`Encik Hamid menanam pokok kelapa sawit dalam dua baris seperti dalam gambar rajah. Setiap tiga batang pokok yang berdekatan membentuk segi tiga sama sisi dengan sisi ${j} m. Pagar dipasang mengelilingi kawasan itu melalui pokok di bahagian tepi.`, 'Berapakah panjang pagar jika terdapat 3, 4 dan 5 batang pokok?', `Cari panjang pagar jika Encik Hamid menanam ${m} batang pokok.`), plA(`${3 * j} m, ${4 * j} m, ${5 * j} m`, `${m * j} m`), [`3 batang pokok membentuk satu segi tiga: 3 × ${j} = ${3 * j} m`, `Setiap pokok yang ditambah menambah panjang pagar sebanyak ${j} m.`, `Panjang pagar bagi ${m} batang pokok = ${m} × ${j} = ${m * j} m`], g]; }
];
const PLK13C = [
  r => { const [a, d, w, X] = r.p([[5, 2, 8, 25], [10, 3, 6, 40], [4, 1.5, 9, 22], [8, 2.5, 7, 33]]), s = plArit(a, d, w), n = (X - a) / d + 1, R = v => 'RM' + (Number.isInteger(v) ? v : v.toFixed(2)), N = r.p(['Izzati', 'Chong Wei', 'Thivya']); return [plJ(`${N} menyimpan ${R(a)} pada minggu pertama. Pada setiap minggu berikutnya, dia menyimpan ${R(d)} lebih banyak daripada minggu sebelumnya.`, `Pada minggu yang keberapakah ${N} menyimpan ${R(X)}?`, `Hitung jumlah simpanan ${N} selepas ${w} minggu.`), plA(`Minggu ke-${n}`, R(plSum(s))), [`Simpanan setiap minggu: ${s.slice(0, 4).map(R).join(', ')}, …`, `(a) (${plN(X)} − ${a}) ÷ ${d} = ${n - 1}, maka minggu ke-(${n - 1} + 1) = minggu ke-${n}`, `(b) ${s.map(plN).join(' + ')} = ${plN(plSum(s))}`]]; },
  r => { const [a, b, c, d] = r.p([[14, 3, 5, 6], [20, 4, 8, 6], [18, 2, 6, 4], [25, 5, 10, 8]]), n = (a - c) / (d - b) + 1, k = n + 3, P = a + b * (k - 1), Q = c + d * (k - 1); return [plJ(`Kedai ${plV('P')} dan Kedai ${plV('Q')} menyewakan khemah. Kedai ${plV('P')} mengenakan bayaran RM${a} bagi hari pertama dan RM${b} bagi setiap hari tambahan. Kedai ${plV('Q')} pula mengenakan bayaran RM${c} bagi hari pertama dan RM${d} bagi setiap hari tambahan.`, 'Untuk sewaan berapa harikah bayaran di kedua-dua kedai adalah sama?', `Kedai yang manakah lebih murah untuk sewaan selama ${k} hari? Tunjukkan pengiraan anda.`), plA(`${n} hari`, `Kedai ${plV('P')}, kerana bayarannya RM${P} manakala bayaran di Kedai ${plV('Q')} ialah RM${Q}.`), [`Kedai P (RM): ${plLs(plArit(a, b, n))}`, `Kedai Q (RM): ${plLs(plArit(c, d, n))}`, `Bayaran adalah sama pada hari ke-${n}, iaitu RM${a + b * (n - 1)}.`, `Kedai P: ${a} + ${k - 1} × ${b} = ${P}, Kedai Q: ${c} + ${k - 1} × ${d} = ${Q}`]]; },
  r => { const [a, d, k, X] = r.p([[2, .5, 9, 10], [1.5, .3, 11, 6], [3, .4, 8, 7], [2.4, .6, 6, 9]]), n = Math.round((X - a) / d * 1e6) / 1e6, m = Math.ceil(n) + 1, N = r.p(['Amirul', 'Zhi Yong', 'Ganesh']); return [plJ(`Untuk menyertai larian amal sejauh ${X} km, ${N} berlatih berlari setiap minggu. Dia berlari sejauh ${a} km pada minggu pertama dan menambah jarak lariannya sebanyak ${d} km pada setiap minggu berikutnya.`, `Berapakah jarak larian ${N} pada minggu ke-${k}?`, `Pada minggu yang keberapakah jarak lariannya mencapai atau melebihi ${X} km buat kali pertama?`), plA(`${plN(a + d * (k - 1))} km`, `Minggu ke-${m}`), [`(a) ${a} + ${k - 1} × ${d} = ${plN(a + d * (k - 1))}`, `(b) (${X} − ${a}) ÷ ${d} = ${Number.isInteger(n) ? n : 'kira-kira ' + n.toFixed(1)}, maka tambahan dibuat sebanyak ${m - 1} kali.`, `Jarak pada minggu ke-${m} = ${a} + ${m - 1} × ${d} = ${plN(a + d * (m - 1))} km`]]; },
  r => { const [a, p, b, q] = r.p([[3, 4, 24, 1], [5, 6, 40, 1], [2, 5, 34, 1], [60, -3, 10, 2]]), n = (b - a) / (p - q) + 1, v = a + p * (n - 1); return [plJ(`Dua jujukan nombor adalah seperti yang berikut.<br>Jujukan ${plV('A')}: ${plLs(plArit(a, p, 4))}<br>Jujukan ${plV('B')}: ${plLs(plArit(b, q, 4))}`, `Nyatakan pola bagi setiap jujukan menggunakan ungkapan algebra.`, 'Sebutan yang keberapakah mempunyai nilai yang sama dalam kedua-dua jujukan? Nyatakan nilai itu.'), plA(`${plV('A')}: ${plE0(a, p)}, ${plV('B')}: ${plE0(b, q)} dengan keadaan ${PLN0}`, `Sebutan ke-${n}, nilainya ialah ${v}.`), [`${plE0(a, p)} = ${plE0(b, q)}`, p > q ? `${plDn(p - q)} = ${b - a}, maka <i>n</i> = ${n - 1}` : `${plDn(q - p)} = ${a - b}, maka <i>n</i> = ${n - 1}`, `Apabila <i>n</i> = ${n - 1}, sebutan itu ialah sebutan ke-${n}: ${plKira(a, p, n - 1)} = ${v}`]]; }
];
PL.k13a = plKes(PLK13A); PL.k13b = plKes(PLK13B); PL.k13c = plKes(PLK13C);

/* =================== GEN / WG / WSPLAN =================== */
const plGen = (...k) => k.map(n => () => PL[n](plRG));
const GEN = {
  '1.1': { m: plGen('nyataPola', 'nyataPola2', 'kelas', 'pascal', 'fibo', 'lukis', 'padan'), s: plGen('genapGanjil', 'cabang', 'barisPascal', 'duaSebelum', 'bezaUbah', 'silapPola', 'jadualCorak'), k: plGen('k11a', 'k11b', 'k11c') },
  '1.2': { m: plGen('jujukan', 'lengkap', 'ikutPola', 'duaLagi', 'betulSalah', 'jujObjek'), s: plGen('lengkapDarab', 'lengkapPecahan', 'lengkapJauh', 'cariX', 'salahSalin', 'susun', 'situasi12'), k: plGen('k12a', 'k12b', 'k12c') },
  '1.3': { m: plGen('tigaCara1', 'ungkapan', 'nyataT', 'sebutanKe', 'janaT', 'keberapa'), s: plGen('sebutanJauh', 'jadual3', 'xDanT', 'keberapaJauh', 'adakah', 'corakT', 'silapT', 'duaSebutan', 'kuasa', 'jadualBas'), k: plGen('k13a', 'k13b', 'k13c') }
};
const WG = {};
Object.keys(PL).forEach(n => { WG[n] = i => PL[n](plRW, i); });
const WSPLAN = {
  '1.1': [['m', 'nyataPola', 5], ['m', 'nyataPola2', 4], ['m', 'kelas', 2], ['m', 'pascal', 4], ['m', 'fibo', 3], ['m', 'lukis', 5], ['m', 'padan', 2], ['s', 'genapGanjil', 3], ['s', 'cabang', 2], ['s', 'barisPascal', 2], ['s', 'duaSebelum', 2], ['s', 'bezaUbah', 2], ['s', 'silapPola', 2], ['s', 'jadualCorak', 3], ['k', 'k11a', 4], ['k', 'k11b', 3], ['k', 'k11c', 3]],
  '1.2': [['m', 'jujukan', 5], ['m', 'lengkap', 5], ['m', 'ikutPola', 4], ['m', 'duaLagi', 4], ['m', 'betulSalah', 4], ['m', 'jujObjek', 3], ['s', 'lengkapDarab', 5], ['s', 'lengkapPecahan', 3], ['s', 'lengkapJauh', 2], ['s', 'cariX', 2], ['s', 'salahSalin', 2], ['s', 'susun', 2], ['s', 'situasi12', 3], ['k', 'k12a', 4], ['k', 'k12b', 4], ['k', 'k12c', 1]],
  '1.3': [['m', 'tigaCara1', 4], ['m', 'ungkapan', 5], ['m', 'nyataT', 4], ['m', 'sebutanKe', 5], ['m', 'janaT', 4], ['m', 'keberapa', 4], ['s', 'sebutanJauh', 3], ['s', 'jadual3', 3], ['s', 'xDanT', 2], ['s', 'keberapaJauh', 2], ['s', 'adakah', 2], ['s', 'corakT', 3], ['s', 'silapT', 2], ['s', 'duaSebutan', 3], ['s', 'kuasa', 2], ['s', 'jadualBas', 2], ['k', 'k13a', 3], ['k', 'k13b', 4], ['k', 'k13c', 4]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// pilihan salah = kesilapan lazim; tambahan dijana hanya jika kurang daripada tiga
function plMcq(q, fig, ans, salahP, lebih) {
  const f = v => (typeof v === 'number' ? plN(v) : String(v)), A = f(ans), seen = new Set([A]), w = [];
  for (const c of salahP) { const s = f(c); if (seen.has(s)) continue; seen.add(s); w.push(s); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 60; k++) { const s = f(lebih ? lebih(k) : ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2)); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q, fig, opts, c: opts.indexOf(A) };
}
const CQGEN = {
  pola: L => {
    if (L === 0) { const d = plSeq(plRG, pick(['add', 'sub']), 5, false), s = d.s; return plMcq('Apakah nombor yang seterusnya?', plRowFig(s.slice(0, 4).concat('?')), s[4], [s[3] + (d.kind === 'add' ? -d.k : d.k), s[4] + 1, s[4] + (d.kind === 'add' ? d.k : -d.k)]); }
    if (L === 1) { const d = plSeq(plRG, pick(['mul', 'div']), 4, false), s = d.s, b = s[1] - s[0], lain = d.kind === 'mul' ? 'div' : 'mul'; return plMcq('Apakah pola bagi urutan nombor ini?', plRowFig(s.concat('…')), plTeks(d), [b > 0 ? PLOP.add(b) : PLOP.sub(-b), PLOP[lain](d.k), PLOP[d.kind](d.k + 1)], k => PLOP[d.kind](d.k + 1 + k)); }
    let a, b, s; do { a = ri(1, 15); b = ri(1, 5); const t = ri(1, 3); s = [a]; for (let j = 0; j < 5; j++) s.push(s[j] + b + t * j); } while (s[2] === s[0] + s[1]); const e = s[4] - s[3]; return plMcq('Apakah nombor yang seterusnya?', plRowFig(s.slice(0, 5).concat('?')), s[5], [s[4] + e, s[4] + b, s[5] + 1]);
  },
  istimewa: L => {
    if (L === 0) { const g = ri(0, 1), A = ri(6, 49) * 2 + g, w = []; while (w.length < 3) { const v = ri(6, 49) * 2 + 1 - g; if (!w.includes(v)) w.push(v); } return plMcq(`Antara berikut, yang manakah nombor ${g ? 'ganjil' : 'genap'}?`, '', '' + A, w.map(String)); }
    if (L === 1) { const i = ri(5, 12), F = plFib(0, 1, 15); return plMcq('Apakah Nombor Fibonacci yang seterusnya?', plRowFig(F.slice(i - 4, i).concat('?')), F[i], [2 * F[i - 1], F[i - 1] + F[i - 3], F[i] + 1]); }
    const R = ri(5, 7), k = ri(2, R - 2), P = plPascal(R), a = P[R - 1][k - 1], b = P[R - 1][k]; return plMcq(`Cari nilai ${plV('p')} dalam Segi Tiga Pascal ini.`, plPascalFig(R, { ganti: { [`${R},${k}`]: 'p' } }), a + b, [P[R - 1][k - 1] + 1, a + b + 1, Math.max(a, b) + P[R - 1][Math.min(1, R)], a + b - 1]);
  },
  jujukan: L => {
    if (L === 0) { const d = plSeq(plRG, pick(['add', 'sub']), 5, false), i = ri(1, 3), t = d.kind === 'add' ? d.k : -d.k; return plMcq('Lengkapkan jujukan ini.', plRowFig(d.s.map((v, j) => (j === i ? '?' : v))), d.s[i], [d.s[i] + 1, d.s[i - 1] - t, d.s[i] - 1]); }
    if (L === 1) { const k = ri(3, 12), a = ri(1, 30), s = plArit(a, pick([k, -k]), 5), T = s[1] - s[0]; return plMcq('Lengkapkan jujukan ini.', plRowFig([s[0], s[1], s[2], s[3], '?']), s[4], [s[3] - T, s[4] + T, -s[4] || 1, s[4] + 1]); }
    const d = ri(3, 12) * pick([1, -1]), a = ri(-10, 40), s = plArit(a, d, 4); return plMcq('Jujukan ini dibentuk dengan menambah atau menolak nombor yang sama. Cari nilai <i>x</i>.', plRowFig([s[0], 'x', 'y', s[3]]), s[1], [s[1] + (d > 0 ? 1 : -1), s[2], s[0] - d]);
  },
  sebutan: L => {
    if (L === 0) { const d = plSeq(plRG, pick(['add', 'sub', 'mul']), 5, false), k = ri(2, 4); return plMcq(`Nyatakan nilai ${plTk(k)}.`, plRowFig(d.s), d.s[k - 1], [d.s[k], d.s[k - 2], k, d.s[4]]); }
    if (L === 1) { const a = ri(2, 15), d = ri(2, 9), k = pick([10, 11, 12, 20, 21]), v = a + d * (k - 1); return plMcq(`Cari nilai ${plTk(k)} bagi jujukan ini.`, plRowFig(plArit(a, d, 4).concat('…')), v, [v + d, v - d, d * k]); }
    const a = ri(2, 15), d = pick([2, 3, 4, 5, 6, 7, -2, -3, -4, -5]), E = (x, y) => plE0(x, y); return plMcq('Apakah pola bagi jujukan ini, jika <i>n</i> = 0, 1, 2, 3, …?', plRowFig(plArit(a, d, 4).concat('…')), E(a, d), [d === a ? E(a + 1, d) : E(d, a), E(a, -d), E(a + d, d)], k => E(a + k, d));
  }
};
const CQT = { pola: 'Pola nombor', istimewa: 'Genap, ganjil, Pascal & Fibonacci', jujukan: 'Jujukan', sebutan: 'Sebutan ke-n' };
const plLv = l => Math.max(0, Math.min(2, l | 0));
function gq(level) { return CQGEN[pick(Object.keys(CQT))](plLv(level)); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](plLv(level)); }
