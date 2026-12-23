'use strict';
/* =================== OPERASI SET · SOALAN BAB 4 (Tingkatan 4) =================== */
// Semua nama global berawalan "os" / "OS". Gaya ayat: ikut cara buku teks bertanya (satu kemahiran, satu ayat arahan).
// Masalah harian ditulis penuh satu per satu bersama set nombor yang munasabah.

/* =================== rawak dan teks =================== */
const osMk = (i, p, f) => ({ i, p, f, sh: a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(f() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; } });
const osRG = osMk((a, b) => ri(a, b), a => pick(a), () => Math.random());
const osRW = osMk((a, b) => wri(a, b), a => wpick(a), () => WR());
const osList = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' dan ' + a[a.length - 1] : '' + a[0];
const osJ = (cerita, ...bhg) => `<span class="qj">${cerita}${bhg.map((b, i) => `<span class="bh"><b>(${'abcd'[i]})</b> ${b}</span>`).join('')}</span>`;
const osA = (...a) => a.length > 1 ? a.map((x, i) => `(${'abcd'[i]}) ${x}`).join('<br>') : a[0];
const osTbl = (kepala, baris) => `<table class="jd"><thead><tr>${kepala.map(k => `<th>${k}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const OS1 = d => ({ q: d.q });
const QV = { senarai: [OS1], venn: [OS1], lorek: [OS1], bilangan: [OS1], sebab: [OS1], cerita: [OS1] };
const osQ = (key, q, ans, work, fig, figAns, kind) => GEN_LQ(key, { q, ans, work }, Object.assign({}, fig ? { fig } : {}, figAns ? { figAns } : {}, kind ? { kind } : {}));
const OSX = '<i>x</i>';

/* =================== ungkapan set =================== */
// pokok: {k:'s', v} | {k:'n', a} | {k:'i'|'u', a, b}
function osParse(s) {
  const t = [...s].filter(c => c !== ' '); let i = 0;
  const un = () => { const c = t[i++]; let x; if (c === '(') { x = ex(); if (t[i++] !== ')') throw new Error('kurungan'); } else if (c && /[A-Z]/.test(c)) x = { k: 's', v: c }; else throw new Error('ungkapan'); while (t[i] === '′') { i++; x = { k: 'n', a: x }; } return x; };
  const ex = () => { let x = un(), op = null; while (t[i] === '∩' || t[i] === '∪') { const o = t[i++]; if (op && op !== o) throw new Error('campur'); op = o; x = { k: o === '∩' ? 'i' : 'u', a: x, b: un() }; } return x; };
  const x = ex(); if (i !== t.length) throw new Error('lebih'); return x;
}
const osEval = (t, o) => t.k === 's' ? o.s(t.v) : t.k === 'n' ? o.n(osEval(t.a, o)) : (t.k === 'i' ? o.i : o.u)(osEval(t.a, o), osEval(t.b, o));
function osStr(t) {
  if (t.k === 's') return t.v;
  const grp = c => c.k === 'i' || c.k === 'u';
  if (t.k === 'n') return (grp(t.a) ? `(${osStr(t.a)})` : osStr(t.a)) + '′';
  const side = (c, kanan) => grp(c) && (c.k !== t.k || kanan) ? `(${osStr(c)})` : osStr(c);
  return `${side(t.a, false)} ${t.k === 'i' ? '∩' : '∪'} ${side(t.b, true)}`;
}
// topeng kawasan: kawasan a (bit k = dalam set ke-k)
function osMask(E, nm) {
  const n = nm.length, full = (1 << (1 << n)) - 1, set = k => { let m = 0; for (let a = 0; a < 1 << n; a++) if (a >> k & 1) m |= 1 << a; return m; };
  return osEval(osParse(E), { s: v => set(nm.indexOf(v)), n: x => full & ~x, i: (x, y) => x & y, u: (x, y) => x | y });
}
const osVal = (E, U, S) => osEval(typeof E === 'string' ? osParse(E) : E, { s: v => S[v], n: x => U.filter(e => !x.includes(e)), i: (x, y) => x.filter(e => y.includes(e)), u: (x, y) => U.filter(e => x.includes(e) || y.includes(e)) });
const osRen = (E, nm) => E.replace(/[ABC]/g, c => nm['ABC'.indexOf(c)]);
const osI = E => `<span style="white-space:nowrap">${E.replace(/[A-Z]/g, '<i>$&</i>')}</span>`;   // nama set condong, ungkapan tidak terputus di hujung baris
const osNn = E => /^\([^()]*\)′$/.test(E) ? `<i>n</i>${osI(E)}` : `<i>n</i>(${osI(E)})`;
const osFS = a => a.length ? `{${a.join(', ')}}` : '{ }';
const osEq = (E, v) => `${osI(E)} = ${osFS(v)}`;
const osSama = (a, b) => a.length === b.length && a.every(v => b.includes(v));
// nilai setiap operasi, dari dalam kurungan ke luar
function osSteps(E, U, S, out = []) { const t = typeof E === 'string' ? osParse(E) : E; if (t.k === 's') return out; osSteps(t.a, U, S, out); if (t.b) osSteps(t.b, U, S, out); out.push(osEq(osStr(t), osVal(t, U, S))); return out; }
const osUniq = a => [...new Set(a)];
// langkah melorek
function osLSteps(E, out = []) {
  const t = typeof E === 'string' ? osParse(E) : E; if (t.k === 's') return out;
  osLSteps(t.a, out); if (t.b) osLSteps(t.b, out);
  const s = osI(osStr(t)), a = osI(osStr(t.a)), b = t.b && osI(osStr(t.b));
  out.push(t.k === 'n' ? `${s} ialah semua kawasan di luar ${a}.` : t.k === 'i' ? `${s} ialah kawasan yang sepunya bagi ${a} dan ${b}.` : `${s} ialah semua kawasan yang meliputi ${a} dan ${b}.`);
  return out;
}
const osAt = (mask, n) => { const o = []; for (let a = 0; a < 1 << n; a++) if (mask >> a & 1) o.push(a); return o; };

/* =================== gambar rajah Venn =================== */
// bentuk: [cx, cy, r] bulatan atau senarai titik [[x, y], …] poligon
const osKot = (x, y, X, Y) => [[x, y], [X, y], [X, Y], [x, Y]];
const OSLAY = {
  L2: { w: 360, h: 220, s: [[150, 112, 76], [232, 112, 76]], lab: [[82, 44], [300, 44]] },
  L2s: { w: 360, h: 220, s: [[189, 110, 90], [204, 128, 48]], lab: [[104, 40], [196, 62]] },
  L2d: { w: 370, h: 200, s: [[114, 108, 62], [270, 108, 62]], lab: [[58, 42], [326, 42]] },
  L2k: { w: 360, h: 210, s: [[136, 110, 76], osKot(168, 64, 318, 158)], lab: [[68, 42], [300, 46]] },
  L2t: { w: 360, h: 220, s: [[[120, 24], [240, 194], [36, 194]], [216, 112, 76]], lab: [[82, 48], [288, 46]] },
  L3: { w: 360, h: 296, s: [[148, 108, 80], [232, 108, 80], [190, 182, 80]], lab: [[78, 40], [302, 40], [274, 246]] },
  L3r: { w: 410, h: 214, s: [[114, 116, 70], [210, 116, 70], [306, 116, 70]], lab: [[52, 44], [210, 32], [368, 44]] },
  L3m: { w: 390, h: 210, s: [[114, 112, 70], osKot(138, 76, 284, 150), osKot(238, 50, 362, 178)], lab: [[52, 42], [208, 60], [348, 34]] },
  L3t: { w: 390, h: 210, s: [[114, 112, 70], osKot(138, 66, 296, 158), [[216, 112], [364, 44], [364, 180]]], lab: [[52, 42], [204, 50], [346, 34]] },
  L3n: { w: 360, h: 250, s: [[192, 125, 104], [192, 140, 72], [192, 156, 36]], lab: [[98, 46], [192, 48], [192, 100]] },
  L3s: { w: 380, h: 236, s: [[148, 118, 92], [258, 118, 80], [168, 136, 50]], lab: [[66, 38], [334, 46], [146, 70]] },
  L3b: { w: 370, h: 230, s: [[168, 116, 96], osKot(106, 84, 196, 164), osKot(152, 100, 340, 148)], lab: [[84, 34], [124, 68], [322, 84]] },
  L3v: { w: 360, h: 220, s: [[134, 112, 82], [236, 112, 82], [[152, 112], [274, 58], [274, 166]]], lab: [[62, 42], [308, 42], [238, 58]] },
  L3d: { w: 380, h: 220, s: [[128, 114, 86], [136, 130, 44], [294, 114, 60]], lab: [[54, 40], [130, 70], [350, 48]] }
};
const OSCOL = ['tr', 'pk', 'am'];
const osB = v => Math.round(v * 10) / 10;
const osBul = s => !Array.isArray(s[0]);
const osPoly = s => osBul(s) ? Array.from({ length: 120 }, (_, k) => [s[0] + s[2] * Math.cos(k * Math.PI / 60 + .013), s[1] + s[2] * Math.sin(k * Math.PI / 60 + .013)]) : s;
function osDlm(s, x, y) {
  if (osBul(s)) return (x - s[0]) ** 2 + (y - s[1]) ** 2 < s[2] ** 2;
  let c = false; for (let i = 0, j = s.length - 1; i < s.length; j = i++) { const [a, b] = s[i], [p, q] = s[j]; if (b > y !== q > y && x < (p - a) * (y - b) / (q - b) + a) c = !c; } return c;
}
function osJar(s, x, y) {
  if (osBul(s)) return Math.abs(Math.hypot(x - s[0], y - s[1]) - s[2]);
  return Math.min(...s.map(([a, b], i) => { const [p, q] = s[(i + 1) % s.length], t = Math.max(0, Math.min(1, ((x - a) * (p - a) + (y - b) * (q - b)) / ((p - a) ** 2 + (q - b) ** 2))); return Math.hypot(x - a - t * (p - a), y - b - t * (q - b)); }));
}
const osDi = (L, x, y, kec) => L.s.reduce((m, s, k) => m | (k !== kec && osDlm(s, x, y) ? 1 << k : 0), 0);
const osRX = L => [30, 10, L.w - 8, L.h - 10];
// laluan kawasan berlorek: pecahkan sempadan pada titik persilangan, simpan sempadan antara dalam dan luar topeng, kemudian rantaikan
const OSPATH = {};
function osPath(kind, mask) {
  const key = kind + ':' + mask; if (OSPATH[key]) return OSPATH[key];
  const L = OSLAY[kind], P = L.s.map(osPoly), T = [], cut = P.map(p => p.map(() => []));
  const titik = (x, y) => T.push([x, y]) - 1;
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) P[i].forEach((a, u) => { const b = P[i][(u + 1) % P[i].length]; P[j].forEach((c, v) => {
    const d = P[j][(v + 1) % P[j].length], D = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]); if (Math.abs(D) < 1e-9) return;
    const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / D, w = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / D;
    if (t <= 0 || t >= 1 || w <= 0 || w >= 1) return; const k = titik(a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])); cut[i][u].push([t, k]); cut[j][v].push([w, k]);
  }); });
  const inR = a => mask >> a & 1, E = [];
  P.forEach((p, i) => { const id = p.map(q => titik(q[0], q[1])); p.forEach((_, u) => { const v = [id[u], ...cut[i][u].sort((a, b) => a[0] - b[0]).map(q => q[1]), id[(u + 1) % p.length]]; for (let k = 0; k + 1 < v.length; k++) { const a = T[v[k]], b = T[v[k + 1]], m = osDi({ s: P }, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, i); if (inR(m | 1 << i) !== inR(m)) E.push({ i, a: v[k], b: v[k + 1] }); } }); });
  const adj = {}; E.forEach((e, k) => { (adj[e.a] = adj[e.a] || []).push(k); (adj[e.b] = adj[e.b] || []).push(k); });
  const guna = E.map(() => false); let d = ''; const tx = k => `${osB(T[k][0])} ${osB(T[k][1])}`;
  E.forEach((e0, k0) => {
    if (guna[k0]) return; let cur = e0.a, e = k0, st = null; d += 'M' + tx(cur);
    const buang = () => { if (st && st.n) { d += `A${st.r} ${st.r} 0 0 ${st.f} ${tx(cur)}`; } st = null; };
    while (e != null) {
      guna[e] = true; const q = E[e], f = q.a === cur ? 1 : 0, nx = f ? q.b : q.a, s = L.s[q.i];
      if (osBul(s)) { if (st && (st.i !== q.i || st.f !== f || st.n >= 40)) buang(); if (!st) st = { i: q.i, f, n: 0, r: s[2] }; st.n++; cur = nx; }
      else { buang(); cur = nx; d += 'L' + tx(cur); }
      e = adj[cur].find(k => !guna[k]);
    }
    buang(); d += 'Z';
  });
  if (inR(0)) { const [x, y, X, Y] = osRX(L); d += `M${x} ${y}H${X}V${Y}H${x}Z`; }
  return (OSPATH[key] = d);
}
// kedudukan k label selebar w dalam kawasan a (jarak terjauh dari sempadan dahulu)
const OSSLOT = {};
function osSlots(kind, a, w) {
  const key = `${kind}/${a}/${w}`; if (OSSLOT[key]) return OSSLOT[key];
  const L = OSLAY[kind], [x0, y0, x1, y1] = osRX(L), pts = [], H = 9;
  for (let y = y0 + 14; y < y1 - 12; y += 3) for (let x = x0 + w / 2 + 4; x < x1 - w / 2 - 3; x += 3) {
    if (osDi(L, x, y) !== a) continue;
    let ok = true; for (const u of [-1, -.5, 0, .5, 1]) for (const v of [-1, 0, 1]) if (ok && osDi(L, x + u * (w / 2 + 2), y + v * (H + 1)) !== a) ok = false;
    if (!ok || L.lab.some(p => Math.abs(p[0] - x) < w / 2 + 24 && Math.abs(p[1] - y) < 21)) continue;
    if (L.s.some(s => !osBul(s) && s.some(([p, q]) => Math.abs(p - x) < w / 2 + 2 && Math.abs(q - y) < H + 1))) continue;
    pts.push([Math.min(...L.s.map(s => osJar(s, x, y)), x - x0, x1 - x, y - y0, y1 - y), x, y]);
  }
  pts.sort((p, q) => q[0] - p[0]);
  const out = []; for (const [, x, y] of pts) if (out.every(([u, v]) => Math.abs(x - u) >= w + 4 || Math.abs(y - v) >= 20)) out.push([x, y]);
  return (OSSLOT[key] = out);
}
const osLbr = t => Math.ceil(String(t).replace(/<[^>]*>/g, '').length * 8.8 + 3);
const osMuat = (L, els) => Object.keys(els).every(a => !els[a].length || osSlots(L, +a, Math.max(...els[a].map(v => osLbr('•' + v)))).length >= els[a].length);
const OSATOM = {};
const osAtoms = L => OSATOM[L] || (OSATOM[L] = [...Array(1 << OSLAY[L].s.length).keys()].filter(a => osSlots(L, a, 14).length));
const osTx = (x, y, t, c = 'tx', sz = 16, w = 600, it = false) => `<text x="${osB(x)}" y="${osB(y)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" text-anchor="middle" dominant-baseline="central"${it ? ' font-style="italic"' : ''}>${t}</text>`;
const osPb = t => String(t).replace(/<i>(.*?)<\/i>/g, '<tspan font-style="italic">$1</tspan>');
// o = { L, nm, mask, els: { kawasan: [unsur] }, cnt: { kawasan: teks }, semua: true jika ξ = kesatuan semua set }
function osVenn(o) {
  const L = OSLAY[o.L], [x, y, X, Y] = osRX(L); let s = '';
  if (!o.semua) s += `<rect x="${x}" y="${y}" width="${X - x}" height="${Y - y}" rx="4" style="fill:none;stroke:var(--mu)" stroke-width="2.5"/>` + osTx(15, 22, 'ξ', 'tx', 20, 700);
  const mask = o.semua && o.mask ? o.mask & ~1 : o.mask;
  if (mask) s += `<path d="${osPath(o.L, mask)}" fill-rule="evenodd" style="fill:var(--gr);fill-opacity:.42"/>`;
  L.s.forEach((b, k) => { const g = `style="fill:none;stroke:var(--${OSCOL[k]})" stroke-width="3" stroke-linejoin="round"`; s += osBul(b) ? `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" ${g}/>` : `<polygon points="${b.map(p => p.join(',')).join(' ')}" ${g}/>`; });
  L.lab.forEach(([p, q], k) => { s += osTx(p, q, o.nm[k], OSCOL[k], 21, 800, true); });
  Object.keys(o.els || {}).forEach(a => { const it = o.els[a].map(v => '•' + v); if (!it.length) return; const sl = osSlots(o.L, +a, Math.max(...it.map(osLbr))); if (sl.length < it.length) throw new Error('unsur tidak muat ' + o.L + a); it.forEach((v, i) => { s += osTx(sl[i][0], sl[i][1], v); }); });
  Object.keys(o.cnt || {}).forEach(a => { const p = osSlots(o.L, +a, osLbr(o.cnt[a]))[0]; if (!p) throw new Error('bilangan tidak muat ' + o.L + a); s += osTx(p[0], p[1], osPb(o.cnt[a]), 'tx', 17, 700); });
  return `<svg viewBox="0 0 ${L.w} ${L.h}" role="img" aria-label="Gambar rajah Venn" font-family="Inter, sans-serif">${s}</svg>`;
}
const osBhg = (U, S, nm) => { const o = {}; U.forEach(v => { const a = [...nm].reduce((m, x, k) => m | (S[x].includes(v) ? 1 << k : 0), 0); (o[a] = o[a] || []).push(v); }); return o; };
const osCnt = (nm, cnt, mask, L) => osVenn({ L: L || (nm.length === 2 ? 'L2' : 'L3'), nm, cnt, mask });

/* =================== data =================== */
const osPrima = x => { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; };
const osDgt = x => String(x).split('').reduce((s, d) => s + +d, 0);
const OSPRED = [
  ['nombor genap', x => x % 2 === 0], ['nombor ganjil', x => x % 2 === 1], ['gandaan 3', x => x % 3 === 0], ['gandaan 4', x => x % 4 === 0], ['gandaan 5', x => x % 5 === 0], ['gandaan 6', x => x % 6 === 0], ['nombor perdana', osPrima],
  ['faktor bagi 12', x => 12 % x === 0], ['faktor bagi 18', x => 18 % x === 0], ['faktor bagi 20', x => 20 % x === 0], ['faktor bagi 24', x => 24 % x === 0], ['faktor bagi 30', x => 30 % x === 0], ['nombor kuasa dua sempurna', x => Number.isInteger(Math.sqrt(x))],
  ['nombor yang hasil tambah dua digitnya ganjil', x => osDgt(x) % 2 === 1]
];
const OSNM = ['ABC', 'PQR', 'JKL', 'EFG', 'KLM', 'RST', 'GHK'];
const OSJUL = [[1, 10], [1, 12], [1, 15], [2, 14], [5, 16], [10, 20], [11, 22], [20, 30], [30, 40], [40, 50], [50, 60]];
function osData(r, n, ok) {
  for (let t = 0; t < 900; t++) {
    const [lo, hi] = r.p(OSJUL), U = []; for (let x = lo; x <= hi; x++) U.push(x);
    const pr = r.sh(OSPRED).slice(0, n), ada = s => pr.some(p => p[0].includes(s));
    if (ada('genap') && ada('ganjil') || lo < 10 && ada('dua digit') || pr.filter(p => p[0].includes('faktor')).length > 1 && r.f() < .7) continue;
    const nm = r.p(OSNM).slice(0, n), S = {}, D = {}; pr.forEach(([d, f], k) => { S[nm[k]] = U.filter(f); D[nm[k]] = d; });
    const v = [...nm].map(x => S[x]); if (v.some(a => a.length < 2 || a.length > 8) || v.some((a, i) => v.some((b, j) => j > i && osSama(a, b)))) continue;
    const d = { U, S, D, nm, lo, hi }; if (!ok || ok(d)) return d;
  }
  throw new Error('osData');
}
const osXi = d => `ξ = {${OSX} : ${OSX} ialah integer, ${d.lo} ≤ ${OSX} ≤ ${d.hi}}`;
const osTS = (d, x) => `set <i>${x}</i> = {${OSX} : ${OSX} ialah ${d.D[x]}}`;
const osMula = d => `Diberi set semesta, ${osXi(d)}, ${osList([...d.nm].map(x => osTS(d, x)))}.`.replace(/, set (<i>.<\/i> = [^,]*) dan set/, ', set $1 dan set');
const osSenW = d => [...d.nm].map(x => osEq(x, d.S[x]));
// isi gambar rajah dengan unsur rawak: setiap kawasan mendapat 1 hingga maks unsur
function osIsi(r, L, o = {}) {
  const at = osAtoms(L).filter(a => !(o.semua && a === 0)), n = OSLAY[L].s.length, nm = o.nm || r.p(OSNM).slice(0, n);
  for (let t = 0; t < 1500; t++) {
    const huruf = r.f() < .3, lo = r.p([1, 1, 2, 10, 11, 21]), c = at.map(a => r.i(a === 0 || a === 1 || a === 2 || a === 4 ? 1 : 0, o.maks || 3)); let N = c.reduce((s, v) => s + v, 0);
    if (N < 7 || N > 13) continue; if (o.isi && o.isi.some(a => at.includes(a) && !c[at.indexOf(a)])) continue;
    const U = Array.from({ length: N }, (_, k) => huruf ? 'abcdefghijklmn'[k] : lo + k), g = r.sh(U), els = {}; let k = 0; at.forEach((a, i) => { els[a] = U.filter(v => g.slice(k, k + c[i]).includes(v)); k += c[i]; });
    if (!osMuat(L, els)) continue;
    const S = {}; [...nm].forEach((x, b) => { S[x] = U.filter(v => at.some(a => a >> b & 1 && els[a].includes(v))); });
    return { U, S, nm, els, L, semua: !!o.semua };
  }
  throw new Error('osIsi ' + L);
}
const osSemuaT = nm => `ξ = ${[...nm].map(x => `<i>${x}</i>`).join(' ∪ ')}`;
const osKet = (nm, semua) => `Gambar rajah Venn menunjukkan ${semua ? '' : 'set semesta ξ, '}${osList([...nm].map(x => `set <i>${x}</i>`))}${semua ? ` dengan keadaan set semesta, ${osSemuaT(nm)}` : ''}.`;
const osPi = (r, i, a) => i == null ? r.p(a) : a[i % a.length];
const OS = {};

/* =================== pembina umum =================== */
// senarai unsur daripada tatatanda pembina set
function osGSen(r, n, exprs, o = {}) {
  const d = osData(r, n, d => exprs.filter(e => osVal(osRen(e, d.nm), d.U, d.S).length).length >= (o.min == null ? exprs.length : o.min) && (o.ada || []).concat(...exprs.map(e => (e.match(/\([^()]*\)′/g) || []).map(x => x.slice(1, -2)))).every(e => osVal(osRen(e, d.nm), d.U, d.S).length) && !osSama(...exprs.slice(-2).map(e => osVal(osRen(e, d.nm), d.U, d.S)))), Es = exprs.map(e => osRen(e, d.nm)), v = Es.map(e => osVal(e, d.U, d.S));
  const works = osUniq((exprs.some(e => /′/.test(e)) ? [`ξ = ${osFS(d.U)}`] : []).concat(osSenW(d), ...Es.map(e => osSteps(e, d.U, d.S)), o.n ? Es.map((e, i) => `${osNn(e)} = ${v[i].length}`) : []));
  const els = osBhg(d.U, d.S, d.nm), L = n === 2 ? 'L2' : 'L3', E = Es[Es.length - 1];
  return osQ('senarai', osJ(`${osMula(d)} Senaraikan semua unsur${o.n ? ' dan nyatakan bilangan unsur' : ''} bagi set yang berikut.`, ...Es.map(osI)), osA(...Es.map((e, i) => osEq(e, v[i]) + (o.n ? `, ${osNn(e)} = ${v[i].length}` : ''))), works, '', osMuat(L, els) ? osVenn({ L, nm: d.nm, els, mask: osMask(E, d.nm) }) : '');
}
// senarai unsur daripada gambar rajah Venn
function osGVenn(r, L, exprs, o = {}) {
  const V = osIsi(r, L, o), Es = exprs.map(e => osRen(e, V.nm)), v = Es.map(e => osVal(e, V.U, V.S));
  return osQ('venn', osJ(`${osKet(V.nm, V.semua)} Senaraikan semua unsur bagi set yang berikut.`, ...Es.map(osI)), osA(...Es.map((e, i) => osEq(e, v[i]))), osUniq([].concat(...Es.map(e => osSteps(e, V.U, V.S)))), osVenn(V), osVenn(Object.assign({ mask: osMask(Es[Es.length - 1], V.nm) }, V)));
}
const OSHUB = { L2s: n => `<i>${n[1]}</i> ⊂ <i>${n[0]}</i>`, L2d: n => `<i>${n[0]}</i> ∩ <i>${n[1]}</i> = { }`, L3n: n => `<i>${n[2]}</i> ⊂ <i>${n[1]}</i> ⊂ <i>${n[0]}</i>`, L3d: n => `<i>${n[1]}</i> ⊂ <i>${n[0]}</i>`, L3s: n => `<i>${n[2]}</i> ⊂ <i>${n[0]}</i>`, L3b: n => `<i>${n[1]}</i> ⊂ <i>${n[0]}</i>`, L3v: n => `<i>${n[2]}</i> ⊂ <i>${n[1]}</i>` };
const osHub = (L, nm) => OSHUB[L] ? [`Daripada gambar rajah, ${OSHUB[L](nm)}.`] : [];
function osGLor(r, L, e, semua) {
  const nm = r.p(OSNM).slice(0, OSLAY[L].s.length), E = osRen(e, nm);
  return osQ('lorek', `${osKet(nm, semua)} Lorekkan kawasan yang mewakili set ${osI(E)}.`, `Kawasan ${osI(E)} dilorekkan seperti dalam gambar rajah jawapan.`, osHub(L, nm).concat(osLSteps(E)), osVenn({ L, nm, semua }), osVenn({ L, nm, semua, mask: osMask(E, nm) }), 'lukis');
}
function osGNama(r, L, e, pilih, semua) {
  const nm = r.p(OSNM).slice(0, OSLAY[L].s.length), E = osRen(e, nm), P = r.sh(pilih.map(x => osRen(x, nm)).concat([E]));
  return osQ('lorek', `${osKet(nm, semua)} Antara yang berikut, yang manakah mewakili kawasan berlorek?<br>${P.map(osI).join(' &nbsp;&nbsp; ')}`, osI(E), osHub(L, nm).concat(osLSteps(E), [`Maka, kawasan berlorek mewakili ${osI(E)}.`]), osVenn({ L, nm, semua, mask: osMask(E, nm) }));
}
// lukis gambar rajah Venn daripada tatatanda set
function osGLuk(r, pilih, e) {
  let d; do { d = osData(r, pilih, d => { const v = osVal(osRen(e, d.nm), d.U, d.S).length; return v && v < d.U.length && osMuat(pilih === 2 ? 'L2' : 'L3', osBhg(d.U, d.S, d.nm)); }); } while (0);
  const E = osRen(e, d.nm), els = osBhg(d.U, d.S, d.nm), L = pilih === 2 ? 'L2' : 'L3';
  return osQ('lorek', osJ(osMula(d), `Lukis gambar rajah Venn yang mewakili semua set yang diberikan.`, `Berdasarkan gambar rajah di (a), lorekkan kawasan yang mewakili set ${osI(E)}.`), osA('Unsur bagi setiap set diisi seperti dalam gambar rajah jawapan.', `Kawasan berlorek: ${osEq(E, osVal(E, d.U, d.S))}`), osSenW(d).concat(osSteps(E, d.U, d.S), ['Isi unsur yang sepunya dahulu, kemudian unsur yang lain.']), '', osVenn({ L, nm: d.nm, els, mask: osMask(E, d.nm) }), 'lukis');
}
// nyatakan betul atau salah beserta sebab
const osGBs = (r, i, B) => { const [s, ok, w] = i == null ? r.p(B) : B[i % B.length]; return osQ('sebab', `Tentukan sama ada pernyataan yang berikut betul atau salah. Berikan sebab untuk jawapan anda.<br>${s}`, `${ok ? 'Betul' : 'Salah'}. ${w}`, [w]); };
const OSNAMA = ['Aina', 'Hakim', 'Mei Xin', 'Wei Jie', 'Kavitha', 'Arvind', 'Nurin', 'Jeffrey'];
function osGSil(r, e, salahE, sebab, n = 2) {
  const d = osData(r, n, d => { const a = osVal(osRen(e, d.nm), d.U, d.S), b = osVal(osRen(salahE, d.nm), d.U, d.S); return a.length && b.length && b.length < 10 && !osSama(a, b); });
  const E = osRen(e, d.nm), F = osRen(salahE, d.nm), N = r.p(OSNAMA), b = osVal(F, d.U, d.S), a = osVal(E, d.U, d.S);
  return osQ('sebab', `${osMula(d)} ${N} menulis ${osEq(E, b)}.<br>Adakah jawapan ${N} betul? Berikan sebab untuk jawapan anda.`, `Tidak betul. ${sebab(E, F)}<br>${osEq(E, a)}`, osUniq((/′/.test(e) ? [`ξ = ${osFS(d.U)}`] : []).concat(osSenW(d), osSteps(E, d.U, d.S), [`Jawapan ${N} ialah ${osI(F)}.`])));
}
// perihalan set harian
const OSPER = [
  ['murid Tingkatan 4', 'K', 'murid yang bermain piano', 'L', 'murid yang bermain biola', 'bermain piano', 'bermain biola'],
  ['penduduk Kampung Seri Aman', 'P', 'penduduk yang menanam sayur', 'T', 'penduduk yang menternak ayam', 'menanam sayur', 'menternak ayam'],
  ['ahli kelab rekreasi', 'B', 'ahli yang berbasikal', 'R', 'ahli yang berenang', 'berbasikal', 'berenang'],
  ['pelanggan sebuah kedai runcit', 'S', 'pelanggan yang membeli susu', 'R', 'pelanggan yang membeli roti', 'membeli susu', 'membeli roti'],
  ['murid di dalam sebuah bas', 'M', 'murid yang memakai cermin mata', 'T', 'murid yang memakai topi', 'memakai cermin mata', 'memakai topi'],
  ['pekerja sebuah kilang', 'A', 'pekerja yang menaiki bas', 'B', 'pekerja yang tinggal di asrama', 'menaiki bas', 'tinggal di asrama']
];
function osGPer(r, i, jenis) {
  const [u, A, a, B, b, x, y] = i == null ? r.p(OSPER) : OSPER[i % OSPER.length], org = a.split(' yang ')[0];
  const X = { i: [`${A} ∩ ${B}`, `{${org} yang ${x} dan ${y}}`], ic: [`(${A} ∩ ${B})′`, `{${org} yang tidak ${x} dan ${y} sekali gus}`], u: [`${A} ∪ ${B}`, `{${org} yang ${x} atau ${y}}`], uc: [`(${A} ∪ ${B})′`, `{${org} yang tidak ${x} dan tidak ${y}}`] };
  const K = jenis === 'i' ? ['i', 'ic'] : ['u', 'uc'], w = { i: 'Persilangan set mengandungi unsur yang sepunya bagi kedua-dua set.', ic: 'Pelengkap bagi persilangan set mengandungi semua unsur yang bukan dalam persilangan itu.', u: 'Kesatuan set mengandungi semua unsur dalam set yang pertama, set yang kedua atau kedua-duanya.', uc: 'Pelengkap bagi kesatuan set mengandungi semua unsur yang bukan dalam mana-mana set itu.' };
  return osQ('senarai', osJ(`Diberi set semesta, ξ = {${u}}, set <i>${A}</i> = {${a}} dan set <i>${B}</i> = {${b}}. Huraikan set yang berikut dalam perkataan.`, ...K.map(k => osI(X[k][0]))), osA(...K.map(k => X[k][1])), K.map(k => w[k]));
}
// jadual pilihan murid
const OSJAD = [
  ['sukan yang diminati oleh lapan orang murid', ['badminton', 'ping-pong', 'bola jaring'], 'murid yang meminati ', 'Sukan', ['Aiman', 'Bella', 'Chong', 'Devi', 'Farid', 'Grace', 'Hana', 'Ravi']],
  ['kuih yang dibeli oleh lapan orang pelanggan', ['karipap', 'seri muka', 'kuih lapis'], 'pelanggan yang membeli ', 'Kuih', ['Salmah', 'Lim', 'Muthu', 'Zaiton', 'Rahim', 'Suzy', 'Kumar', 'Yati']],
  ['kelab yang disertai oleh lapan orang murid', ['Kelab Robotik', 'Kelab Seni', 'Kelab Bahasa'], 'murid yang menyertai ', 'Kelab', ['Amin', 'Shanti', 'Wei Jie', 'Nurin', 'Joshua', 'Mawar', 'Prem', 'Li Na']],
  ['haiwan yang dipelihara oleh lapan buah keluarga', ['kucing', 'arnab', 'ikan hias'], 'keluarga yang memelihara ', 'Haiwan', ['Azman', 'Tan', 'Raju', 'Halim', 'Wong', 'Samy', 'Osman', 'Lee']]
];
function osGJad(r, i, op) {
  const [apa, [p, q, z], org, tj, nm] = i == null ? r.p(OSJAD) : OSJAD[i % OSJAD.length], c = r.sh([1, 1, 2, 2, 3, 3, 0, r.p([0, 1, 2, 3])]), pil = c.map(v => !v ? z : v === 1 ? p : v === 2 ? q : r.i(0, 1) ? `${p} dan ${q}` : `${q} dan ${p}`), A = nm.filter((_, k) => c[k] & 1), B = nm.filter((_, k) => c[k] & 2), T = nm.filter((_, k) => op === '∩' ? c[k] === 3 : c[k]);
  const bs = []; for (let k = 0; k < 8; k++) bs.push([nm[k], pil[k]]);
  return osQ('senarai', osJ(`Jadual menunjukkan ${apa}. Diberi set <i>A</i> = {${org}${p}} dan set <i>B</i> = {${org}${q}}. Senaraikan semua unsur bagi set yang berikut.`, '<i>A</i>', '<i>B</i>', `<i>A</i> ${op} <i>B</i>`), osA(osEq('A', A), osEq('B', B), osEq(`A ${op} B`, T)), [op === '∩' ? `<i>A</i> ∩ <i>B</i> terdiri daripada nama yang terdapat dalam kedua-dua set <i>A</i> dan set <i>B</i>.` : `<i>A</i> ∪ <i>B</i> terdiri daripada semua nama dalam set <i>A</i> atau set <i>B</i>. Nama yang sama ditulis sekali sahaja.`, osEq(`A ${op} B`, T)], osTbl(['Nama', tj], bs));
}
// huruf dalam perkataan
const OSKATA = [['CERIA', 'RAJIN', 'TEKUN'], ['BERANI', 'SABAR', 'CEKAP'], ['MESRA', 'SETIA', 'RAMAH'], ['HORMAT', 'TABAH', 'IKHLAS'], ['KREATIF', 'INOVASI', 'BIJAK'], ['AMANAH', 'SOPAN', 'JUJUR'], ['PATUH', 'TEPAT', 'SYUKUR'], ['SELAMAT', 'SIHAT', 'CERGAS']];
function osGHur(r, i, op) {
  const K = i == null ? r.p(OSKATA) : OSKATA[i % OSKATA.length], [a, b] = i == null ? r.p([[0, 1], [0, 2], [1, 2]]) : [[0, 1], [0, 2], [1, 2]][i % 3], U = s => osUniq(s.split('')), A = U(K[a]), B = U(K[b]), C = op === '∩' ? A.filter(x => B.includes(x)) : A.concat(B.filter(x => !A.includes(x)));
  return osQ('senarai', `Diberi set <i>A</i> = {${OSX} : ${OSX} ialah huruf dalam perkataan “${K[a]}”} dan set <i>B</i> = {${OSX} : ${OSX} ialah huruf dalam perkataan “${K[b]}”}.<br>Senaraikan semua unsur bagi <i>A</i> ${op} <i>B</i>. Seterusnya, nyatakan <i>n</i>(<i>A</i> ${op} <i>B</i>).`, `${`<i>A</i> ${op} <i>B</i>`} = ${osFS(C)}, <i>n</i>(<i>A</i> ${op} <i>B</i>) = ${C.length}`, ['Huruf yang berulang ditulis sekali sahaja.', `<i>A</i> = ${osFS(A)}`, `<i>B</i> = ${osFS(B)}`, `<i>A</i> ${op} <i>B</i> = ${osFS(C)}`]);
}
const osC = (o, r) => osQ('cerita', o.q, o.ans, o.work, o.fig, o.figAns, o.kind);
const osK = B => (r, i) => osC(B[i == null ? r.i(0, B.length - 1) : i % B.length](r));

/* =================== 4.1 Persilangan Set =================== */
OS.sen41 = r => osGSen(r, 2, ['A', 'B', 'A ∩ B']);
OS.jad41 = (r, i) => osGJad(r, i, '∩');
OS.hur41 = (r, i) => osGHur(r, i, '∩');
OS.ven41 = (r, i) => osGVenn(r, i == null ? r.p(['L2', 'L2k', 'L2t', 'L2s']) : ['L2', 'L2k', 'L2s', 'L2t'][i % 4], ['A ∩ B', '(A ∩ B)′'], { isi: [3] });
OS.lor41 = (r, i) => { const [L, e] = i == null ? [r.p(['L2', 'L2k', 'L2t', 'L2s']), r.p(['A ∩ B', '(A ∩ B)′'])] : [['L2k', 'A ∩ B'], ['L2', '(A ∩ B)′'], ['L2s', '(A ∩ B)′'], ['L2t', 'A ∩ B']][i % 4]; return osGLor(r, L, e); };
OS.per41 = (r, i) => osGPer(r, i, 'i');
OS.pel41 = r => { const [u, c] = [r.i(20, 60), r.i(4, 18)], [A, B] = r.p(['AB', 'PQ', 'JK', 'ST']), bal = r.i(0, 2) === 0, E = `${A} ∩ ${B}`, F = `(${E})′`; return osQ('bilangan', bal ? `Diberi <i>n</i>(ξ) = ${u} dan ${osNn(F)} = ${u - c}. Cari ${osNn(E)}.` : `Diberi <i>n</i>(ξ) = ${u} dan ${osNn(E)} = ${c}. Cari ${osNn(F)}.`, bal ? `${osNn(E)} = ${c}` : `${osNn(F)} = ${u - c}`, [`${osNn(E)} + ${osNn(F)} = <i>n</i>(ξ)`, bal ? `${osNn(E)} = ${u} − ${u - c} = ${c}` : `${osNn(F)} = ${u} − ${c} = ${u - c}`]); };
const OSKEL = [['ahli Kelab Fotografi', 'ahli Kelab Catur'], ['ahli Pengakap', 'ahli Kelab Komputer'], ['ahli Persatuan Sejarah', 'ahli Kelab Teater'], ['ahli Kelab Memanah', 'ahli Kelab Olahraga']];
OS.kel41 = r => { const [p, q] = r.p(OSKEL), a = r.i(6, 14), c = r.i(3, 9), x = r.i(8, 17), T = v => osVenn({ L: 'L2', nm: 'AB', semua: true, cnt: { 1: a, 3: c, 2: v } }); return osQ('bilangan', osJ(`Gambar rajah Venn menunjukkan bilangan unsur dalam set <i>A</i> = {${p}} dan set <i>B</i> = {${q}}. Diberi <i>n</i>(<i>B</i>) = ${c + x}, hitung`, `nilai ${OSX}.`, 'jumlah ahli bagi kedua-dua kelab itu.'.replace('kelab', /Pengakap|Persatuan/.test(p) ? 'kumpulan' : 'kelab')), osA(`${OSX} = ${x}`, `${a + c + x} orang`), [`<i>n</i>(<i>B</i>) = ${c} + ${OSX} = ${c + x}`, `${OSX} = ${c + x} − ${c} = ${x}`, `Jumlah ahli = ${a} + ${c} + ${x} = ${a + c + x}`], T(OSX), T(x)); };

OS.sen341 = r => osGSen(r, 3, ['A ∩ B', 'B ∩ C', 'A ∩ B ∩ C'], { min: 2, n: true });
OS.pel341 = r => osGSen(r, 3, ['(A ∩ B)′', '(A ∩ C)′', '(A ∩ B ∩ C)′'], { n: true, ada: ['A ∩ B', 'A ∩ C', 'A ∩ B ∩ C'] });
OS.ven341 = (r, i) => { const L = i == null ? r.p(['L3', 'L3s', 'L3b', 'L3n', 'L3t']) : ['L3b', 'L3', 'L3s', 'L3n', 'L3t'][i % 5]; return osGVenn(r, L, i == null ? r.p([['A ∩ B', 'A ∩ C', 'B ∩ C', 'A ∩ B ∩ C'], ['(A ∩ B)′', '(B ∩ C)′', '(A ∩ B ∩ C)′']]) : i % 2 ? ['(A ∩ B)′', '(B ∩ C)′', '(A ∩ B ∩ C)′'] : ['A ∩ B', 'A ∩ C', 'B ∩ C', 'A ∩ B ∩ C'], { maks: 2, isi: [3, 6, 7] }); };
OS.lor341 = (r, i) => { const B = [['L3', '(A ∩ B)′'], ['L3', '(A ∩ B ∩ C)′'], ['L3s', 'A ∩ B ∩ C'], ['L3t', '(B ∩ C)′'], ['L3', '(A ∩ C)′'], ['L3b', 'B ∩ C'], ['L3m', 'A ∩ B']]; const [L, e] = i == null ? r.p(B) : B[i % B.length]; return osGLor(r, L, e); };
OS.luk41 = r => osGLuk(r, 3, 'A ∩ B ∩ C');
const OSBS1 = [
  ['Jika <i>A</i> = {1, 2, 3} dan <i>B</i> = {4, 5}, maka <i>A</i> ∩ <i>B</i> = {0}.', false, '<i>A</i> dan <i>B</i> tidak mempunyai unsur sepunya, maka <i>A</i> ∩ <i>B</i> = { }.'],
  ['Jika <i>B</i> ⊂ <i>A</i>, maka <i>A</i> ∩ <i>B</i> = <i>B</i>.', true, 'Semua unsur set <i>B</i> terdapat dalam set <i>A</i>.'],
  ['Jika <i>P</i> = {2, 4, 6} dan <i>Q</i> = {4, 6, 8}, maka <i>n</i>(<i>P</i> ∩ <i>Q</i>) = 4.', false, '<i>P</i> ∩ <i>Q</i> = {4, 6}, maka <i>n</i>(<i>P</i> ∩ <i>Q</i>) = 2.'],
  ['<i>P</i> ∩ <i>Q</i> = <i>Q</i> ∩ <i>P</i> bagi sebarang set <i>P</i> dan set <i>Q</i>.', true, 'Unsur sepunya bagi dua set itu tetap sama walaupun susunan setnya ditukar.'],
  ['<i>n</i>(<i>A</i> ∩ <i>B</i>) boleh lebih besar daripada <i>n</i>(<i>A</i>).', false, 'Semua unsur dalam <i>A</i> ∩ <i>B</i> terdapat dalam set <i>A</i>, maka <i>n</i>(<i>A</i> ∩ <i>B</i>) tidak melebihi <i>n</i>(<i>A</i>).'],
  ['Jika <i>A</i> ∩ <i>B</i> = { }, maka (<i>A</i> ∩ <i>B</i>)′ = ξ.', true, 'Tiada unsur dalam <i>A</i> ∩ <i>B</i>, maka semua unsur ξ berada dalam pelengkapnya.'],
  ['Pelengkap bagi <i>A</i> ∩ <i>B</i> hanya mengandungi unsur di luar set <i>A</i> dan di luar set <i>B</i>.', false, '(<i>A</i> ∩ <i>B</i>)′ juga mengandungi unsur dalam set <i>A</i> sahaja dan unsur dalam set <i>B</i> sahaja.']
];
OS.bs41 = (r, i) => osGBs(r, i, OSBS1);
OS.sil41 = (r, i) => (i == null ? r.i(0, 1) : i % 2) ? osGSil(r, '(A ∩ B)′', 'A′ ∩ B′', (E, F) => `Unsur dalam satu set sahaja juga termasuk dalam ${osI(E)}.`) : osGSil(r, 'A ∩ B', 'A ∪ B', E => `${osI(E)} hanya mengandungi unsur sepunya bagi kedua-dua set.`);
const OSS41 = [
  r => { const [u, a, b, c] = r.p([[36, 14, 10, 6], [32, 12, 9, 4], [40, 18, 13, 7], [35, 16, 11, 5]]); return { q: osJ(`Diberi ξ = {murid Tingkatan 4 Bestari}, set <i>G</i> = {murid yang boleh bermain gitar} dan set <i>K</i> = {murid yang boleh bermain kompang}. Jika <i>n</i>(ξ) = ${u}, <i>n</i>(<i>G</i>) = ${a}, <i>n</i>(<i>K</i>) = ${b} dan <i>n</i>(<i>G</i> ∩ <i>K</i>) = ${c}, hitung bilangan murid yang tidak boleh bermain kedua-dua alat muzik tersebut.`), ans: `${u - a - b + c} orang murid`, work: [`Gitar sahaja = ${a} − ${c} = ${a - c}`, `Kompang sahaja = ${b} − ${c} = ${b - c}`, `Tidak boleh bermain kedua-duanya = ${u} − ${a - c} − ${c} − ${b - c} = ${u - a - b + c}`], figAns: osCnt('GK', { 1: a - c, 3: c, 2: b - c, 0: u - a - b + c }) }; },
  r => { const [t, a, b] = r.p([[42, 24, 29], [36, 22, 25], [50, 31, 28], [45, 26, 32]]), c = a + b - t; return { q: osJ(`Sebuah kelab renang mengadakan pertandingan dalaman. Seramai ${t} orang ahli mengambil bahagian. ${a} orang ahli bertanding dalam acara kuak dada dan ${b} orang ahli bertanding dalam acara gaya bebas.<br>Hitung bilangan ahli yang bertanding dalam kedua-dua acara itu.`), ans: `${c} orang ahli`, work: [`Jumlah penyertaan = ${a} + ${b} = ${a + b}`, 'Ahli yang bertanding dalam kedua-dua acara dikira dua kali.', `Kedua-dua acara = ${a + b} − ${t} = ${c}`], figAns: osVenn({ L: 'L2', nm: 'DG', semua: true, cnt: { 1: a - c, 3: c, 2: b - c } }) }; },
  r => { const [u, a, b, c] = r.p([[160, 75, 60, 40], [120, 54, 48, 30], [180, 90, 72, 45], [140, 66, 58, 35]]); return { q: osJ(`Sebanyak ${u} orang murid Tingkatan 4 ditawarkan kelas tambahan Fizik dan Kimia. Seramai ${a} orang murid memilih kelas Fizik, ${b} orang murid memilih kelas Kimia dan ${c} orang murid memilih kedua-dua kelas itu. Hitung`, 'bilangan murid yang menyertai kelas tambahan.', 'bilangan murid yang tidak menyertai sebarang kelas tambahan.'), ans: osA(`${a + b - c} orang murid`, `${u - a - b + c} orang murid`), work: [`Fizik sahaja = ${a} − ${c} = ${a - c}`, `Kimia sahaja = ${b} − ${c} = ${b - c}`, `(a) ${a - c} + ${c} + ${b - c} = ${a + b - c}`, `(b) ${u} − ${a + b - c} = ${u - a - b + c}`], figAns: osCnt('FK', { 1: a - c, 3: c, 2: b - c, 0: u - a - b + c }) }; },
  r => { const [a, b, c, d] = r.p([[14, 9, 11, 6], [18, 7, 12, 5], [21, 10, 8, 9], [16, 12, 13, 7]]); return { q: osJ(`Di sebuah stesen minyak, ${a} orang pelanggan membeli petrol sahaja, ${b} orang pelanggan membeli barang di kedai sahaja, ${c} orang pelanggan membeli petrol dan barang di kedai, manakala ${d} orang pelanggan hanya menggunakan tandas.`, 'Lukis gambar rajah Venn yang mewakili maklumat itu.', 'Hitung bilangan pelanggan yang membeli petrol.', 'Hitung bilangan pelanggan yang tidak membeli petrol dan barang di kedai sekali gus.'), ans: osA(`Rujuk gambar rajah jawapan. <i>P</i> = {pelanggan yang membeli petrol} dan <i>K</i> = {pelanggan yang membeli barang di kedai}.`, `${a + c} orang pelanggan`, `${a + b + d} orang pelanggan`), work: [`(b) <i>n</i>(<i>P</i>) = ${a} + ${c} = ${a + c}`, `(c) <i>n</i>(<i>P</i> ∩ <i>K</i>)′ = ${a} + ${b} + ${d} = ${a + b + d}`], figAns: osCnt('PK', { 1: a, 3: c, 2: b, 0: d }), kind: 'lukis' }; }
];
OS.cer41 = osK(OSS41);
const OSK41 = [
  r => { const [N, s, c, g] = r.p([[200, 45, 30, 10], [250, 40, 28, 12], [120, 60, 45, 10], [300, 50, 35, 5]]), S = N * s / 100, C = N * c / 100, G = N * g / 100, M = N - G - S + C; return { q: osJ(`Seramai ${N} orang murid menduduki ujian lisan Bahasa Melayu dan Bahasa Inggeris. Sebanyak ${s}% daripada jumlah murid lulus Bahasa Melayu dan ${c}% daripada jumlah murid lulus kedua-dua ujian. Jika ${g}% daripada jumlah murid gagal dalam kedua-dua ujian, hitung bilangan murid yang`, 'lulus Bahasa Inggeris.', 'lulus Bahasa Melayu sahaja.', 'lulus Bahasa Inggeris sahaja.'), ans: osA(`${M} orang murid`, `${S - C} orang murid`, `${M - C} orang murid`), work: [`Lulus Bahasa Melayu = ${s}% × ${N} = ${S}`, `Lulus kedua-duanya = ${c}% × ${N} = ${C}`, `Gagal kedua-duanya = ${g}% × ${N} = ${G}`, `Bahasa Melayu sahaja = ${S} − ${C} = ${S - C}`, `Bahasa Inggeris sahaja = ${N} − ${S - C} − ${C} − ${G} = ${M - C}`, `Lulus Bahasa Inggeris = ${M - C} + ${C} = ${M}`], figAns: osCnt('MI', { 1: S - C, 3: C, 2: M - C, 0: G }) }; },
  r => { const [N, a, ab, c, ac] = r.p([[180, 62, 14, 45, 17], [150, 48, 12, 36, 15], [210, 75, 18, 52, 21], [240, 84, 22, 58, 16]]), b = N - a - ab - c - ac; return { q: osJ(`Seorang peniaga di pasar malam menjual air tebu, air kelapa dan air soya. Seramai ${N} orang pelanggan membeli sekurang-kurangnya satu jenis minuman itu. Jadual menunjukkan rekod jualannya. Tiada pelanggan yang membeli ketiga-tiga jenis minuman dan tiada pelanggan yang membeli air kelapa dan air soya sekali gus.<br>Berapakah bilangan pelanggan yang membeli air kelapa sahaja?`), ans: `${b} orang pelanggan`, work: ['<i>T</i> = {air tebu}, <i>K</i> = {air kelapa}, <i>S</i> = {air soya}', `Air kelapa sahaja = ${N} − ${a} − ${ab} − ${ac} − ${c} = ${b}`], fig: osTbl(['Minuman yang dibeli', 'Bilangan pelanggan'], [['Air tebu sahaja', a], ['Air soya sahaja', c], ['Air tebu dan air kelapa', ab], ['Air tebu dan air soya', ac]]), figAns: osVenn({ L: 'L3r', nm: 'KTS', semua: true, cnt: { 1: b, 3: ab, 2: a, 6: ac, 4: c } }) }; },
  r => { const [N, x, ao, ab, ac, bo, bc, co] = r.p([[200, 18, 64, 35, 8, 24, 9, 16], [150, 12, 45, 22, 10, 18, 6, 14], [180, 15, 52, 28, 12, 20, 11, 19], [160, 14, 48, 26, 7, 21, 8, 17]]), A = ao + ab + ac + x, B = bo + ab + bc + x, C = co + ac + bc + x, q = N - ao - ab - ac - bo - bc - co - x; return { q: osJ(`Seramai ${N} orang pelancong ditanya tentang tempat yang pernah mereka lawati. Seramai ${A} orang pernah melawat Langkawi, ${B} orang pernah melawat Cameron Highlands dan ${C} orang pernah melawat Kundasang. Jadual menunjukkan maklumat selanjutnya. Hitung bilangan pelancong yang`, 'pernah melawat ketiga-tiga tempat itu.', 'tidak pernah melawat mana-mana tempat itu.'), ans: osA(`${x} orang pelancong`, `${q} orang pelancong`), work: ['<i>L</i> = {Langkawi}, <i>C</i> = {Cameron Highlands}, <i>K</i> = {Kundasang}', `(a) ${A} − ${ao} − ${ab} − ${ac} = ${x}`, `Cameron Highlands sahaja = ${B} − ${ab} − ${bc} − ${x} = ${bo}`, `Kundasang sahaja = ${C} − ${ac} − ${bc} − ${x} = ${co}`, `(b) ${N} − ${A} − ${bo} − ${bc} − ${co} = ${q}`], fig: osTbl(['Tempat yang pernah dilawati', 'Bilangan'], [['Langkawi sahaja', ao], ['Langkawi dan Cameron Highlands sahaja', ab], ['Langkawi dan Kundasang sahaja', ac], ['Cameron Highlands dan Kundasang sahaja', bc]]), figAns: osCnt('LCK', { 1: ao, 2: bo, 4: co, 3: ab, 5: ac, 6: bc, 7: x, 0: q }) }; },
  r => { const [p, k, m, t, q, n] = r.p([[[2, 6], 3, 1, 11, [4, 9], 2], [[5, 8], 2, 3, 13, [7, 10], 3], [[3, 12], 4, 1, 15, [6, 20], 5], [[4, 9], 2, 1, 15, [2, 11], 4]]), x = (t + m) / k, s = p[1], y = s - n; return { q: osJ(`Diberi set <i>P</i> = {${p[0]}, ${s}, ${k}${OSX} − ${m}}, set <i>Q</i> = {${q[0]}, ${t}, <i>y</i> + ${n}} dan <i>P</i> ∩ <i>Q</i> = {${s}, ${t}}.`, `Cari nilai ${OSX}.`, 'Cari nilai <i>y</i>.'), ans: osA(`${OSX} = ${x}`, `<i>y</i> = ${y}`), work: [`${s} dan ${t} mesti terdapat dalam kedua-dua set.`, `Dalam set <i>P</i>: ${k}${OSX} − ${m} = ${t}, maka ${OSX} = ${x}`, `Dalam set <i>Q</i>: <i>y</i> + ${n} = ${s}, maka <i>y</i> = ${y}`] }; },
  r => { const [u, a, b] = r.p([[30, 18, 16], [40, 25, 22], [35, 24, 20], [32, 21, 15]]), lo = a + b - u, hi = Math.min(a, b); return { q: osJ(`Di dalam sebuah kelas ${u} orang murid, ${a} orang murid mempunyai adik dan ${b} orang murid mempunyai kakak.`, 'Berapakah bilangan terbesar murid yang mungkin mempunyai adik dan kakak?', 'Berapakah bilangan terkecil murid yang mungkin mempunyai adik dan kakak? Berikan sebab untuk jawapan anda.'), ans: osA(`${hi} orang murid`, `${lo} orang murid, kerana ${a} + ${b} = ${a + b} melebihi ${u} sebanyak ${lo}.`), work: ['<i>A</i> = {murid yang mempunyai adik}, <i>K</i> = {murid yang mempunyai kakak}', `(a) <i>n</i>(<i>A</i> ∩ <i>K</i>) paling besar apabila set yang lebih kecil ialah subset bagi set yang lebih besar, iaitu ${hi}.`, `(b) <i>n</i>(<i>A</i> ∩ <i>K</i>) paling kecil apabila setiap murid berada dalam sekurang-kurangnya satu set: ${a} + ${b} − ${u} = ${lo}`] }; },
  r => { const [N, p, q, l] = r.p([[60, 4, 6, 12], [90, 6, 9, 18], [80, 4, 10, 20], [72, 6, 8, 24]]), v = []; for (let k = l; k <= N; k += l) v.push(k); return { q: osJ(`Rumah di sebuah taman perumahan dinomborkan dari 1 hingga ${N}. Lampu suria dipasang di setiap rumah yang bernombor gandaan ${p}. Tong kitar semula diberikan kepada setiap rumah yang bernombor gandaan ${q}. Set <i>L</i> = {rumah yang dipasang lampu suria} dan set <i>T</i> = {rumah yang menerima tong kitar semula}.`, 'Senaraikan nombor rumah bagi <i>L</i> ∩ <i>T</i>.', 'Hitung <i>n</i>(<i>L</i> ∩ <i>T</i>)′. Seterusnya, nyatakan maksud nilai itu.'), ans: osA(`<i>L</i> ∩ <i>T</i> = ${osFS(v)}`, `${N - v.length}. Sebanyak ${N - v.length} buah rumah tidak menerima kedua-dua kemudahan itu sekali gus.`), work: [`Nombor rumah mesti gandaan ${p} dan juga gandaan ${q}, iaitu gandaan ${l}.`, `<i>n</i>(<i>L</i> ∩ <i>T</i>) = ${v.length}`, `<i>n</i>(<i>L</i> ∩ <i>T</i>)′ = ${N} − ${v.length} = ${N - v.length}`] }; },
  r => { const [f, F, s, n, ex] = r.p([[12, [1, 2, 3, 4, 6, 12], [2, 3], 4, [2, 3, 5, 7]], [18, [1, 2, 3, 6, 9, 18], [3, 9], 5, [3, 5, 7, 9, 11]], [20, [1, 2, 4, 5, 10, 20], [4, 10], 4, [4, 6, 8, 10]], [16, [1, 2, 4, 8, 16], [4, 8], 4, [4, 6, 8, 12]]]); return { q: osJ(`Diberi ξ = {${OSX} : ${OSX} ialah integer, 1 ≤ ${OSX} ≤ 20} dan set <i>A</i> = {${OSX} : ${OSX} ialah faktor bagi ${f}}.<br>Tulis satu set <i>B</i> yang mungkin jika <i>n</i>(<i>B</i>) = ${n} dan <i>A</i> ∩ <i>B</i> = ${osFS(s)}.`), ans: `Contoh jawapan: <i>B</i> = ${osFS(ex)}`, work: [`<i>A</i> = ${osFS(F)}`, `Set <i>B</i> mesti mengandungi ${osList(s)}.`, `Pilih ${n - s.length} unsur lain dalam ξ yang bukan faktor bagi ${f}.`, 'Terima jawapan lain yang betul.'] }; },
  r => { const [u, g, d, x] = r.p([[50, 5, 15, 10], [44, 6, 14, 8], [60, 8, 16, 12], [40, 4, 15, 7]]); return { q: osJ(`Seramai ${u} orang ahli Kelab Permainan Dalaman ditanya tentang permainan catur dan dam. Bilangan ahli yang bermain catur sahaja ialah dua kali bilangan ahli yang bermain kedua-dua permainan. Seramai ${d} orang ahli bermain dam sahaja dan ${g} orang ahli tidak bermain kedua-dua permainan itu.`, 'Hitung bilangan ahli yang bermain catur dan dam.', 'Hitung bilangan ahli yang bermain catur.'), ans: osA(`${x} orang ahli`, `${3 * x} orang ahli`), work: [`Katakan ${OSX} orang ahli bermain kedua-dua permainan.`, `2${OSX} + ${OSX} + ${d} + ${g} = ${u}`, `3${OSX} = ${3 * x}`, `${OSX} = ${x}`, `Bermain catur = 2(${x}) + ${x} = ${3 * x}`], figAns: osCnt('CD', { 1: 2 * x, 3: x, 2: d, 0: g }) }; }
];
OS.k41 = osK(OSK41);

/* =================== 4.2 Kesatuan Set =================== */
OS.sen42 = r => { const [M, N, P] = r.p([['baik', 'bijak', 'berani'], ['rapi', 'sihat', 'pintar'], ['tekun', 'cermat', 'rajin'], ['mesra', 'setia', 'ramah'], ['kuat', 'tabah', 'sabar'], ['cekap', 'teliti', 'cekal'], ['bersih', 'segar', 'cantik'], ['jujur', 'amanah', 'tulus']]).map(s => osUniq(s.split(''))), U = osUniq(M.concat(N, P)).sort(), S = { M: M, N: N, P: P }, t = r.p([['M ∪ N', 'M ∪ N ∪ P'], ['M ∪ P', 'N ∪ P'], ['M ∪ N', 'N ∪ P']]); return osQ('senarai', osJ(`Diberi set <i>M</i> = ${osFS(M)}, set <i>N</i> = ${osFS(N)} dan set <i>P</i> = ${osFS(P)}. Senaraikan semua unsur bagi set yang berikut.`, ...t.map(osI)), osA(...t.map(e => osEq(e, osVal(e, U, S)))), ['Unsur yang sama ditulis sekali sahaja.', ...t.map(e => osEq(e, osVal(e, U, S)))]); };
OS.senu42 = r => osGSen(r, 2, ['A', 'B', 'A ∪ B']);
OS.jad42 = (r, i) => osGJad(r, i, '∪');
OS.hur42 = (r, i) => osGHur(r, i == null ? i : i + 4, '∪');
OS.ven42 = (r, i) => osGVenn(r, i == null ? r.p(['L2', 'L2k', 'L2t', 'L2d', 'L2s']) : ['L2', 'L2t', 'L2d', 'L2k', 'L2s'][i % 5], ['A′', 'A ∪ B', '(A ∪ B)′']);
OS.lor42 = (r, i) => { const [L, e] = i == null ? [r.p(['L2', 'L2k', 'L2t', 'L2s', 'L2d']), r.p(['A ∪ B', '(A ∪ B)′'])] : [['L2t', '(A ∪ B)′'], ['L2d', 'A ∪ B'], ['L2s', 'A ∪ B'], ['L2k', '(A ∪ B)′']][i % 4]; return osGLor(r, L, e); };
OS.per42 = (r, i) => osGPer(r, i, 'u');
const OSM42 = [
  r => { const [u, v] = r.p([[36, 29], [40, 33], [32, 25], [38, 30]]); return { q: `Diberi set <i>K</i> = {murid yang berasal dari Kelantan} dan set <i>T</i> = {murid yang berasal dari Terengganu}. Sebuah kelas terdiri daripada ${u} orang murid dan <i>n</i>(<i>K</i> ∪ <i>T</i>) = ${v}. Hitung bilangan murid yang bukan berasal dari Kelantan atau Terengganu.`, ans: `${u - v} orang murid`, work: ['<i>n</i>(<i>K</i> ∪ <i>T</i>)′ = <i>n</i>(ξ) − <i>n</i>(<i>K</i> ∪ <i>T</i>)', `= ${u} − ${v} = ${u - v}`] }; },
  r => { const c = r.i(3, 9), a = c + r.i(4, 14), b = c + r.i(4, 14), [A, B] = r.p(['PQ', 'AB', 'JK', 'ST']); return { q: `Diberi <i>n</i>(<i>${A}</i>) = ${a}, <i>n</i>(<i>${B}</i>) = ${b} dan <i>n</i>(<i>${A}</i> ∩ <i>${B}</i>) = ${c}. Cari <i>n</i>(<i>${A}</i> ∪ <i>${B}</i>).`, ans: `<i>n</i>(<i>${A}</i> ∪ <i>${B}</i>) = ${a + b - c}`, work: [`<i>${A}</i> sahaja = ${a} − ${c} = ${a - c}`, `<i>${B}</i> sahaja = ${b} − ${c} = ${b - c}`, `<i>n</i>(<i>${A}</i> ∪ <i>${B}</i>) = ${a - c} + ${c} + ${b - c} = ${a + b - c}`], figAns: osVenn({ L: 'L2', nm: A + B, semua: true, cnt: { 1: a - c, 3: c, 2: b - c } }) }; },
  r => { const a = r.i(5, 18), b = r.i(5, 18), c = r.i(2, 9), d = r.i(2, 9), nm = r.p(['PQ', 'AB', 'JK', 'ST']), E = `${nm[0]} ∪ ${nm[1]}`, F = `(${E})′`; return { q: osJ(`Gambar rajah Venn menunjukkan bilangan unsur dalam set semesta ξ, set <i>${nm[0]}</i> dan set <i>${nm[1]}</i>. Hitung`, osNn(E) + '.', osNn(F) + '.'), ans: osA(`${osNn(E)} = ${a + b + c}`, `${osNn(F)} = ${d}`), work: [`${osNn(E)} = ${a} + ${c} + ${b} = ${a + b + c}`, `${osNn(F)} ialah bilangan unsur di luar kedua-dua set, iaitu ${d}.`], fig: osCnt(nm, { 1: a, 2: b, 3: c, 0: d }) }; }
];
OS.bil42 = osK(OSM42);

OS.sen342 = r => osGSen(r, 3, ['A ∪ B', 'B ∪ C', 'A ∪ B ∪ C']);
OS.pel342 = r => osGSen(r, 3, ['(A ∪ B)′', '(B ∪ C)′', '(A ∪ B ∪ C)′'], { n: true, min: 3 });
OS.ven342 = (r, i) => { const L = i == null ? r.p(['L3', 'L3r', 'L3t', 'L3m']) : ['L3t', 'L3', 'L3m', 'L3r'][i % 4], s = i == null ? r.i(0, 1) : i % 2 === 0; return osGVenn(r, L, s ? ['A ∪ B', 'A ∪ C', 'B ∪ C'] : ['A ∪ C', '(A ∪ C)′', '(A ∪ B ∪ C)′'], { semua: !!s, maks: 2 }); };
OS.lor342 = (r, i) => { const B = [['L3m', '(A ∪ B)′'], ['L3', 'A ∪ C'], ['L3r', '(B ∪ C)′'], ['L3t', '(A ∪ B ∪ C)′'], ['L3m', 'A ∪ C'], ['L3', '(A ∪ B)′'], ['L3t', 'B ∪ C']]; const [L, e] = i == null ? r.p(B) : B[i % B.length]; return osGLor(r, L, e); };
OS.luk42 = (r, i) => osGLuk(r, 3, (i == null ? r.i(0, 1) : i % 2) ? '(A ∪ B ∪ C)′' : 'A ∪ B');
OS.x42 = (r, i) => {
  const [a, ab, p, bc, q, x] = osPi(r, i, [[8, 3, 1, 2, 4, 5], [6, 4, 3, 5, 2, 4], [9, 2, 4, 3, 1, 6], [5, 3, 2, 4, 6, 7], [10, 4, 5, 2, 3, 3]]), nm = r.p(OSNM), k = i == null ? r.i(1, 2) : 1 + i % 2, T = a + ab + bc + p + q + (k + 1) * x, kx = k === 1 ? OSX : `2${OSX}`;
  const fg = v => osVenn({ L: 'L3r', nm, semua: true, cnt: v ? { 1: a, 3: ab, 2: x + p, 6: bc, 4: k * x + q } : { 1: a, 3: ab, 2: `${OSX} + ${p}`, 6: bc, 4: `${kx} + ${q}` } });
  return osQ('bilangan', `Gambar rajah Venn menunjukkan bilangan unsur dalam set <i>${nm[0]}</i>, set <i>${nm[1]}</i> dan set <i>${nm[2]}</i>. Diberi ${osSemuaT(nm)} dan <i>n</i>(ξ) = ${T}, hitung nilai ${OSX}.`, `${OSX} = ${x}`, [`${a} + ${ab} + (${OSX} + ${p}) + ${bc} + (${kx} + ${q}) = ${T}`, `${k + 1}${OSX} + ${a + ab + bc + p + q} = ${T}`, `${k + 1}${OSX} = ${(k + 1) * x}`, `${OSX} = ${x}`], fg(false), fg(true));
};
const OSBS2 = [
  ['{1, 2} ∪ {2, 3} = {1, 2, 2, 3}', false, 'Unsur yang sama hanya ditulis sekali, maka {1, 2} ∪ {2, 3} = {1, 2, 3}.'],
  ['<i>A</i> ∪ <i>A</i>′ = ξ bagi sebarang set <i>A</i>.', true, 'Setiap unsur dalam ξ berada dalam set <i>A</i> atau dalam <i>A</i>′.'],
  ['<i>n</i>(<i>P</i> ∪ <i>Q</i>) = <i>n</i>(<i>P</i>) + <i>n</i>(<i>Q</i>) bagi sebarang set <i>P</i> dan set <i>Q</i>.', false, 'Jika ada unsur sepunya, unsur itu dikira dua kali. Contohnya, <i>P</i> = {1, 2} dan <i>Q</i> = {2, 3} memberikan <i>n</i>(<i>P</i> ∪ <i>Q</i>) = 3, bukan 4.'],
  ['Jika <i>B</i> ⊂ <i>A</i>, maka <i>A</i> ∪ <i>B</i> = <i>A</i>.', true, 'Semua unsur set <i>B</i> sudah terdapat dalam set <i>A</i>.'],
  ['Jika <i>A</i> ∪ <i>B</i> = <i>A</i> ∩ <i>B</i>, maka <i>A</i> = <i>B</i>.', true, 'Semua unsur dalam <i>A</i> atau <i>B</i> mesti menjadi unsur sepunya, maka kedua-dua set mempunyai unsur yang sama.'],
  ['Set (<i>A</i> ∪ <i>B</i>)′ boleh menjadi set kosong.', true, 'Jika <i>A</i> ∪ <i>B</i> = ξ, tiada unsur yang tinggal di luar kedua-dua set itu.'],
  ['Unsur dalam <i>A</i> ∩ <i>B</i> tidak termasuk dalam <i>A</i> ∪ <i>B</i>.', false, '<i>A</i> ∪ <i>B</i> mengandungi semua unsur dalam set <i>A</i>, set <i>B</i> atau kedua-duanya.']
];
OS.bs42 = (r, i) => osGBs(r, i, OSBS2);
OS.sil42 = (r, i) => (i == null ? r.i(0, 1) : i % 2) ? osGSil(r, '(A ∪ B)′', '(A ∩ B)′', E => `${osI(E)} tidak mengandungi sebarang unsur daripada kedua-dua set itu.`) : osGSil(r, 'A ∪ B', 'A ∩ B', E => `${osI(E)} mengandungi semua unsur dalam kedua-dua set, bukan unsur sepunya sahaja.`);
const OSS42 = [
  r => { const [u, a, b, c] = r.p([[180, 104, 58, 26], [150, 82, 47, 19], [220, 125, 66, 34], [160, 95, 41, 22]]); return { q: osJ(`Sebuah perpustakaan awam membuat tinjauan terhadap ${u} orang pengunjung. Hasil tinjauan menunjukkan ${a} orang meminjam buku, ${b} orang membaca majalah dan ${c} orang melakukan kedua-duanya. Hitung bilangan pengunjung yang`, 'meminjam buku sahaja.', 'membaca majalah sahaja.', 'tidak meminjam buku dan tidak membaca majalah.'), ans: osA(`${a - c} orang`, `${b - c} orang`, `${u - a - b + c} orang`), work: [`(a) ${a} − ${c} = ${a - c}`, `(b) ${b} − ${c} = ${b - c}`, `(c) ${u} − ${a - c} − ${c} − ${b - c} = ${u - a - b + c}`], figAns: osCnt('BM', { 1: a - c, 3: c, 2: b - c, 0: u - a - b + c }) }; },
  r => { const [u, a, b, c] = r.p([[32, 19, 16, 7], [36, 21, 18, 8], [28, 17, 13, 6], [40, 24, 20, 9]]); return { q: osJ(`Seramai ${u} orang pengakap menyertai perkhemahan di Hutan Lipur Sungai Congkak. Seramai ${a} orang menyertai aktiviti merentas hutan, ${b} orang menyertai aktiviti memanjat tembok dan ${c} orang menyertai kedua-dua aktiviti.<br>Berapakah bilangan pengakap yang menyertai sekurang-kurangnya satu aktiviti itu?`), ans: `${a + b - c} orang pengakap`, work: [`Merentas hutan sahaja = ${a} − ${c} = ${a - c}`, `Memanjat tembok sahaja = ${b} − ${c} = ${b - c}`, `Jumlah = ${a - c} + ${c} + ${b - c} = ${a + b - c}`], figAns: osCnt('HT', { 1: a - c, 3: c, 2: b - c, 0: u - a - b + c }) }; },
  r => { const [u, a, n, c] = r.p([[45, 26, 8, 12], [50, 28, 6, 15], [38, 20, 5, 9], [60, 34, 9, 14]]), b = u - n - a + c; return { q: osJ(`Pada Hari Kantin, ${u} orang guru ditanya tentang jualan yang mereka beli. Seramai ${a} orang guru membeli mi goreng, ${c} orang guru membeli mi goreng dan laksa, manakala ${n} orang guru tidak membeli kedua-dua makanan itu.<br>Hitung bilangan guru yang membeli laksa.`), ans: `${b} orang guru`, work: [`<i>n</i>(<i>M</i> ∪ <i>L</i>) = ${u} − ${n} = ${u - n}`, `Laksa sahaja = ${u - n} − ${a} = ${u - n - a}`, `Laksa = ${u - n - a} + ${c} = ${b}`], figAns: osCnt('ML', { 1: a - c, 3: c, 2: b - c, 0: n }) }; },
  r => { const [A, B, C] = r.p([[['Isnin', 'Rabu', 'Jumaat'], ['Selasa', 'Rabu', 'Khamis'], 0], [['Isnin', 'Selasa', 'Sabtu'], ['Selasa', 'Jumaat', 'Sabtu'], 0], [['Selasa', 'Khamis', 'Ahad'], ['Isnin', 'Khamis', 'Ahad'], 0], [['Rabu', 'Jumaat', 'Ahad'], ['Isnin', 'Rabu', 'Sabtu'], 0]]), H = ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu', 'Ahad'], S = { A, B }, u = osVal('A ∪ B', H, S), c = osVal('(A ∪ B)′', H, S), N = r.p(['Aishah', 'Mei Ling', 'Priya']); return { q: osJ(`${N} berjoging pada hari ${osList(A)}. Dia bermain badminton pada hari ${osList(B)}. Diberi ξ = {hari dalam seminggu}, set <i>A</i> = {hari ${N} berjoging} dan set <i>B</i> = {hari ${N} bermain badminton}.`, 'Senaraikan semua unsur bagi <i>A</i> ∪ <i>B</i>.', `Pada hari apakah ${N} tidak bersenam?`), ans: osA(osEq('A ∪ B', u), `Hari ${osList(c)}`), work: [osEq('A ∪ B', u), osEq('(A ∪ B)′', c)] }; }
];
OS.cer42 = osK(OSS42);
// tiga set: jumlah setiap set dan persilangan (termasuk ketiga-tiga)
const osTiga = (ao, bo, co, ab, bc, ac, x) => ({ A: ao + ab + ac + x, B: bo + ab + bc + x, C: co + ac + bc + x, AB: ab + x, BC: bc + x, AC: ac + x, x, t: ao + bo + co + ab + bc + ac + x, c: { 1: ao, 2: bo, 4: co, 3: ab, 6: bc, 5: ac, 7: x } });
const OSK42 = [
  r => { const d = osTiga(...r.p([[38, 12, 9, 13, 10, 2, 6], [30, 16, 8, 11, 7, 3, 5], [42, 14, 11, 9, 12, 4, 7], [27, 18, 13, 8, 6, 5, 4]])), w = d.c; return { q: osJ('Murid Tingkatan 4 mengumpulkan botol plastik, kertas dan tin untuk Program Kitar Semula. Setiap murid mengumpulkan sekurang-kurangnya satu jenis bahan. Jadual menunjukkan bilangan murid yang mengumpulkan bahan tersebut.<br>Hitung jumlah murid yang terlibat dalam program itu.'), ans: `${d.t} orang murid`, work: ['Isikan bilangan murid yang mengumpulkan ketiga-tiga bahan dahulu.', `Botol plastik dan kertas sahaja = ${d.AB} − ${d.x} = ${w[3]}`, `Kertas dan tin sahaja = ${d.BC} − ${d.x} = ${w[6]}`, `Botol plastik dan tin sahaja = ${d.AC} − ${d.x} = ${w[5]}`, `Botol plastik sahaja = ${d.A} − ${w[3]} − ${w[5]} − ${d.x} = ${w[1]}`, `Kertas sahaja = ${d.B} − ${w[3]} − ${w[6]} − ${d.x} = ${w[2]}`, `Tin sahaja = ${d.C} − ${w[5]} − ${w[6]} − ${d.x} = ${w[4]}`, `Jumlah = ${[1, 2, 4, 3, 6, 5, 7].map(k => w[k]).join(' + ')} = ${d.t}`], fig: osTbl(['Bahan', 'Bilangan murid'], [['Botol plastik', d.A], ['Kertas', d.B], ['Tin', d.C], ['Botol plastik dan kertas', d.AB], ['Kertas dan tin', d.BC], ['Botol plastik dan tin', d.AC], ['Ketiga-tiga bahan', d.x]]), figAns: osVenn({ L: 'L3', nm: 'BKT', semua: true, cnt: w }) }; },
  r => { const [N, p, q, dk, x] = r.p([[48, 2, 4, 9, 2], [60, 3, 4, 8, 3], [40, 2, 5, 7, 2], [72, 3, 6, 10, 4]]), D = N / p, L = N / q, dO = D - dk, lO = L - x, kO = N - D - lO; return { q: osJ(`Sebuah sekolah mengadakan pertandingan pantun, syair dan sajak sempena Minggu Bahasa. Seramai ${N} orang murid mengambil bahagian. Diberi ${fr(1, p)} daripada jumlah murid menyertai pantun dan ${fr(1, q)} daripada jumlah murid menyertai syair. Seramai ${dk} orang murid menyertai pantun dan sajak, termasuk ${x} orang murid yang menyertai ketiga-tiga pertandingan. Tiada murid yang menyertai pantun dan syair sahaja atau syair dan sajak sahaja.<br>Berapakah bilangan murid yang menyertai sajak sahaja?`), ans: `${kO} orang murid`, work: [`Pantun = ${fr(1, p)} × ${N} = ${D}`, `Syair = ${fr(1, q)} × ${N} = ${L}`, `Pantun sahaja = ${D} − ${dk} = ${dO}`, `Syair sahaja = ${L} − ${x} = ${lO}`, `Sajak sahaja = ${N} − ${dO} − ${dk} − ${lO} = ${kO}`], figAns: osVenn({ L: 'L3', nm: 'PSJ', semua: true, cnt: { 1: dO, 2: lO, 4: kO, 3: 0, 6: 0, 5: dk - x, 7: x } }) }; },
  r => { const [a, u] = r.p([[[32, 18, 11, 7, 4, 3, 5], 110], [[26, 21, 14, 9, 6, 5, 3], 100], [[40, 15, 12, 8, 5, 6, 4], 120], [[29, 17, 16, 10, 7, 4, 2], 95]]), d = osTiga(...a), w = d.c; return { q: osJ(`Seramai ${u} orang dewasa ditanya tentang cara mereka mendapatkan berita. Jadual menunjukkan hasil tinjauan itu.<br>Berapakah bilangan orang dewasa yang tidak menggunakan sebarang cara tersebut?`), ans: `${u - d.t} orang`, work: ['<i>P</i> = {portal berita}, <i>T</i> = {televisyen}, <i>R</i> = {radio}', `Portal dan televisyen sahaja = ${d.AB} − ${d.x} = ${w[3]}`, `Televisyen dan radio sahaja = ${d.BC} − ${d.x} = ${w[6]}`, `Portal dan radio sahaja = ${d.AC} − ${d.x} = ${w[5]}`, `Portal sahaja = ${w[1]}, televisyen sahaja = ${w[2]}, radio sahaja = ${w[4]}`, `<i>n</i>(<i>P</i> ∪ <i>T</i> ∪ <i>R</i>) = ${d.t}`, `<i>n</i>(<i>P</i> ∪ <i>T</i> ∪ <i>R</i>)′ = ${u} − ${d.t} = ${u - d.t}`], fig: osTbl(['Cara mendapatkan berita', 'Bilangan'], [['Portal berita', d.A], ['Televisyen', d.B], ['Radio', d.C], ['Portal berita dan televisyen', d.AB], ['Televisyen dan radio', d.BC], ['Portal berita dan radio', d.AC], ['Ketiga-tiga cara', d.x]]), figAns: osCnt('PTR', Object.assign({ 0: u - d.t }, w)) }; },
  r => { const [u, a, b] = r.p([[50, 28, 19], [40, 21, 15], [60, 33, 24], [45, 25, 17]]); return { q: osJ(`Diberi <i>n</i>(ξ) = ${u}, <i>n</i>(<i>P</i>) = ${a} dan <i>n</i>(<i>Q</i>) = ${b}.`, 'Cari nilai terbesar yang mungkin bagi <i>n</i>(<i>P</i> ∪ <i>Q</i>).', 'Cari nilai terkecil yang mungkin bagi <i>n</i>(<i>P</i> ∪ <i>Q</i>).', 'Nyatakan hubungan antara set <i>P</i> dengan set <i>Q</i> bagi nilai di (b).'), ans: osA(`${a + b}`, `${a}`, '<i>Q</i> ⊂ <i>P</i>'), work: ['(a) Nilai terbesar diperoleh apabila <i>P</i> dan <i>Q</i> tidak mempunyai unsur sepunya.', `<i>n</i>(<i>P</i> ∪ <i>Q</i>) = ${a} + ${b} = ${a + b}, dan nilai ini tidak melebihi ${u}.`, '(b) Nilai terkecil diperoleh apabila semua unsur set <i>Q</i> terdapat dalam set <i>P</i>.', `<i>n</i>(<i>P</i> ∪ <i>Q</i>) = <i>n</i>(<i>P</i>) = ${a}`] }; },
  r => { const [x, m, n, c, g] = r.p([[7, 4, 3, 6, 5], [8, 2, 5, 9, 4], [6, 5, 7, 8, 3], [9, 3, 1, 7, 6]]), A = 2 * x + m, B = x + c + n, u = A + B - c + g; return { q: osJ(`Diberi <i>n</i>(ξ) = ${u}, <i>n</i>(<i>P</i>) = 2${OSX} + ${m}, <i>n</i>(<i>Q</i>) = ${OSX} + ${c + n}, <i>n</i>(<i>P</i> ∩ <i>Q</i>) = ${c} dan <i>n</i>(<i>P</i> ∪ <i>Q</i>)′ = ${g}.`, `Cari nilai ${OSX}.`, 'Hitung bilangan unsur yang terdapat dalam set <i>P</i> sahaja.'), ans: osA(`${OSX} = ${x}`, `${A - c}`), work: [`<i>n</i>(<i>P</i> ∪ <i>Q</i>) = ${u} − ${g} = ${u - g}`, `(2${OSX} + ${m}) + (${OSX} + ${c + n}) − ${c} = ${u - g}`, `3${OSX} + ${m + n} = ${u - g}`, `${OSX} = ${x}`, `<i>P</i> sahaja = 2(${x}) + ${m} − ${c} = ${A - c}`], figAns: osCnt('PQ', { 1: A - c, 3: c, 2: B - c, 0: g }) }; },
  r => { const [A, U, n, ex] = r.p([[[2, 4, 6, 8], [1, 2, 3, 4, 5, 6, 7, 8], 3, [1, 3, 4]], [[1, 3, 5], [1, 2, 3, 4, 5, 6, 7], 4, [2, 3, 5, 6]], [[3, 6, 9], [3, 4, 5, 6, 7, 8, 9, 10], 4, [4, 5, 6, 8]], [[5, 10, 15], [5, 8, 10, 12, 15, 18, 20], 3, [8, 10, 12]]]), S = { A, B: ex }, u = osVal('A ∪ B', U, S), c = osVal('(A ∪ B)′', U, S); return { q: osJ(`Diberi ξ = ${osFS(U)}, set <i>A</i> = ${osFS(A)} dan (<i>A</i> ∪ <i>B</i>)′ = ${osFS(c)}.`, 'Senaraikan semua unsur bagi <i>A</i> ∪ <i>B</i>.', `Tulis satu set <i>B</i> yang mungkin jika <i>n</i>(<i>B</i>) = ${n}.`), ans: osA(osEq('A ∪ B', u), `Contoh jawapan: <i>B</i> = ${osFS(ex)}`), work: [`<i>A</i> ∪ <i>B</i> mengandungi semua unsur ξ kecuali ${osList(c)}.`, `Set <i>B</i> mesti mengandungi ${osList(u.filter(v => !A.includes(v)))}.`, `Unsur selebihnya dipilih daripada set <i>A</i> supaya <i>n</i>(<i>B</i>) = ${n}. Terima jawapan lain yang betul.`] }; },
  r => { const [N, a, b, g] = r.p([[80, 65, 45, 15], [120, 70, 55, 10], [160, 60, 50, 20], [200, 58, 42, 25]]), n = v => N * v / 100, c = a + b + g - 100; return { q: osJ(`Dalam satu tinjauan terhadap ${N} orang penduduk, ${a}% pernah menderma darah, ${b}% pernah menjadi sukarelawan banjir dan ${g}% tidak pernah melakukan kedua-duanya. Hitung bilangan penduduk yang`, 'pernah melakukan sekurang-kurangnya satu daripadanya.', 'pernah melakukan kedua-duanya.'), ans: osA(`${n(100 - g)} orang`, `${n(c)} orang`), work: [`(a) 100% − ${g}% = ${100 - g}%`, `${100 - g}% × ${N} = ${n(100 - g)}`, `(b) ${a}% + ${b}% − ${100 - g}% = ${c}%`, `${c}% × ${N} = ${n(c)}`], figAns: osCnt('DS', { 1: n(a - c), 3: n(c), 2: n(b - c), 0: n(g) }) }; }
];
OS.k42 = osK(OSK42);

/* =================== 4.3 Gabungan Operasi Set =================== */
const OSG = ['(A ∪ B) ∩ C', 'A ∩ (B ∪ C)', 'A ∪ (B ∩ C)', '(A ∩ B) ∪ C', 'B ∩ (A ∪ C)', '(A ∩ C) ∪ B'];
const OSGC = ['(A ∪ B)′ ∩ C', 'A′ ∩ (B ∪ C)', '(A ∩ B)′ ∩ C', 'A ∩ (B ∪ C)′', '(A ∪ B) ∩ C′', '(A ∩ B) ∪ C′', '(A ∩ C)′ ∩ B', '(A ∩ C)′ ∪ (B ∩ C)'];
const osAda = (E, V) => osVal(osRen(E, V.nm), V.U, V.S).length;
OS.sen43 = (r, i) => { const e = i == null ? r.p(OSG) : OSG[i % OSG.length]; for (let t = 0; t < 200; t++) { const U = Array.from({ length: 9 }, (_, k) => k + 1), nm = r.p(OSNM), S = {}; [...nm].forEach(x => { S[x] = r.sh(U).slice(0, r.i(3, 5)).sort((a, b) => a - b); }); const E = osRen(e, nm), v = osVal(E, U, S), dl = osRen(e.match(/\(([^()]*)\)/)[1], nm); if (!v.length || !osVal(dl, U, S).length || osSama(v, osVal(dl, U, S))) continue; return osQ('senarai', osJ(`Diberi ${osList([...nm].map(x => `set ${osEq(x, S[x])}`)).replace(/, set/g, ', set')}. Senaraikan semua unsur bagi set yang berikut.`, osI(dl), osI(E)), osA(osEq(dl, osVal(dl, U, S)), osEq(E, v)), ['Selesaikan operasi dalam kurungan dahulu.', ...osSteps(E, U, S)]); } throw new Error('sen43'); };
OS.ven43 = (r, i) => { const L = i == null ? r.p(['L3r', 'L3', 'L3m', 'L3t']) : ['L3r', 'L3', 'L3t', 'L3m'][i % 4], e = i == null ? r.sh(['A ∩ (B ∪ C)', 'B ∩ (A ∪ C)', '(B ∩ C) ∪ A', '(A ∩ B) ∪ C']).slice(0, 2) : [['A ∩ (B ∪ C)', '(B ∩ C) ∪ A'], ['B ∩ (A ∪ C)', '(A ∩ B) ∪ C']][i % 2]; return osGVenn(r, L, e, { semua: true, maks: 3, isi: [3, 6] }); };
OS.lor43 = (r, i) => { const B = [['L3m', '(A ∪ C) ∩ B'], ['L3', '(A ∪ B) ∩ C'], ['L3t', 'A ∩ (B ∪ C)'], ['L3', 'A ∪ (B ∩ C)'], ['L3r', '(A ∩ B) ∪ C'], ['L3s', '(A ∩ B) ∪ C']]; const [L, e] = i == null ? r.p(B) : B[i % B.length]; return osGLor(r, L, e, L !== 'L3s'); };
const OSROM = { 1: 'I', 3: 'II', 2: 'III', 6: 'IV', 7: 'V', 5: 'VI', 4: 'VII', 0: 'VIII' }, OSUR = [1, 3, 2, 6, 7, 5, 4, 0];
const osRom = m => osList(OSUR.filter(a => m >> a & 1).map(a => OSROM[a]));
OS.rom43 = (r, i) => { const E1 = ['P ∩ (Q ∪ R)', 'Q ∩ (P ∪ R)', 'P ∪ (Q ∩ R)', '(P ∩ Q) ∪ (Q ∩ R)', '(P ∪ Q) ∩ R'], E2 = ['P ∪ (Q ∩ R)′', 'P′ ∩ (Q ∪ R)', 'Q′ ∩ (P ∩ R)′', '(P ∩ Q)′ ∩ R', '(P ∪ Q)′ ∪ (P ∩ R)'], a = i == null ? r.p(E1) : E1[i % 5], b = i == null ? r.p(E2) : E2[(i + 1) % 5]; return osQ('venn', osJ('Gambar rajah Venn menunjukkan set semesta ξ, set <i>P</i>, set <i>Q</i> dan set <i>R</i> dengan kawasan yang berlabel I hingga VIII. Nyatakan semua kawasan yang mewakili set yang berikut.', osI(a), osI(b)), osA(osRom(osMask(a, 'PQR')), osRom(osMask(b, 'PQR'))), [a, b].flatMap(e => { const t = osParse(e), dl = []; (function g(n) { if (n.k === 's') return; g(n.a); if (n.b) g(n.b); dl.push(`${osI(osStr(n))}: kawasan ${osRom(osMask(osStr(n), 'PQR'))}`); })(t); return dl; }).filter((v, k, s) => s.indexOf(v) === k), osVenn({ L: 'L3', nm: 'PQR', cnt: OSROM })); };
OS.bil43 = r => { const L = 'L3', nm = r.p(OSNM), c = {}; osAtoms(L).forEach(a => { c[a] = r.i(1, 12); }); const e = r.p(OSG), E = osRen(e, nm), m = osMask(E, nm), at = OSUR.filter(a => m >> a & 1), v = at.reduce((s, a) => s + c[a], 0); return osQ('bilangan', `Gambar rajah Venn menunjukkan bilangan unsur dalam set semesta ξ, set <i>${nm[0]}</i>, set <i>${nm[1]}</i> dan set <i>${nm[2]}</i>. Hitung ${osNn(E)}.`, `${osNn(E)} = ${v}`, osLSteps(E).concat([`${osNn(E)} = ${at.map(a => c[a]).join(' + ')} = ${v}`]), osVenn({ L, nm, cnt: c }), osVenn({ L, nm, cnt: c, mask: m })); };
const OSHOBI = [
  [['menyanyi', 'menari', 'melukis'], 'hobi sekumpulan murid', 'murid yang suka ', 'Hobi'],
  [['memancing', 'berkebun', 'memasak'], 'aktiviti hujung minggu bagi sekumpulan penduduk', 'penduduk yang suka ', 'Aktiviti'],
  [['berenang', 'berbasikal', 'berjoging'], 'senaman yang dilakukan oleh sekumpulan guru', 'guru yang ', 'Senaman'],
  [['membaca', 'melancong', 'fotografi'], 'minat sekumpulan pekerja', 'pekerja yang meminati aktiviti ', 'Minat']
];
OS.hob43 = (r, i) => { const [h, apa, org, tj] = i == null ? r.p(OSHOBI) : OSHOBI[i % 4], nm = r.sh(['Amir', 'Zila', 'Lily', 'Emy', 'Gopal', 'Iris', 'Adam', 'May', 'Jay', 'Nani']).slice(0, 8), c = r.sh([1, 2, 4, 3, 5, 6, 7, r.p([1, 2, 4])]), S = {}; [...'PQR'].forEach((x, b) => { S[x] = nm.filter((_, k) => c[k] >> b & 1); }); const E = i == null ? r.p([['(P ∪ Q) ∩ R', 'Q ∪ (P ∩ R)'], ['P ∩ (Q ∪ R)', '(P ∩ Q) ∪ R'], ['(P ∪ R) ∩ Q', 'P ∪ (Q ∩ R)']]) : [['(P ∪ Q) ∩ R', 'Q ∪ (P ∩ R)'], ['P ∩ (Q ∪ R)', '(P ∩ Q) ∪ R'], ['(P ∪ R) ∩ Q', 'P ∪ (Q ∩ R)']][i % 3]; return osQ('senarai', osJ(`Jadual menunjukkan ${apa}. Diberi set <i>P</i> = {${org}${h[0]}}, set <i>Q</i> = {${org}${h[1]}} dan set <i>R</i> = {${org}${h[2]}}. Senaraikan semua unsur bagi set yang berikut.`, ...E.map(osI)), osA(...E.map(e => osEq(e, osVal(e, nm, S)))), osUniq([...'PQR'].map(x => osEq(x, S[x])).concat(...E.map(e => osSteps(e, nm, S)))), osTbl(['Nama', tj], nm.map((n, k) => [n, osList(h.filter((_, b) => c[k] >> b & 1))]))); };

OS.senc43 = (r, i) => { const a = i == null ? r.sh(OSGC.slice(0, 7)) : OSGC.slice(i % 6).concat(OSGC); const e = a.slice(0, 2); return osGSen(r, 3, e); };
OS.lorc43 = (r, i) => { const B = [['L3t', '(A ∩ B)′ ∩ (B ∪ C)'], ['L3', '(A ∪ B)′ ∩ C'], ['L3s', '(A ∩ B)′ ∩ (B ∪ C)'], ['L3', 'A′ ∩ (B ∪ C)'], ['L3m', '(A ∩ B)′ ∪ C'], ['L3r', '(A ∪ C)′ ∩ B'], ['L3', '(A ∩ C)′ ∪ (B ∩ C)'], ['L3b', 'A ∩ (B ∪ C)′']]; const [L, e] = i == null ? r.p(B) : B[i % B.length]; return osGLor(r, L, e); };
OS.nam43 = (r, i) => { const B = [['(A ∪ B) ∩ C', ['A ∪ (B ∩ C)', 'A ∩ B ∩ C']], ['A′ ∩ (B ∪ C)', ['(A ∪ B)′ ∩ C', 'A ∪ (B ∩ C)′']], ['A ∪ (B ∩ C)', ['A ∩ (B ∪ C)', '(A ∪ B) ∩ C']], ['(A ∪ B)′ ∩ C', ['(A ∩ B)′ ∩ C', '(A ∪ B) ∩ C']], ['(A ∩ B) ∪ C', ['(A ∪ B) ∩ C', 'A ∩ (B ∪ C)']], ['A ∩ (B ∪ C)′', ['A ∩ (B ∩ C)′', 'A′ ∩ (B ∪ C)']]]; const [e, p] = i == null ? r.p(B) : B[i % B.length]; return osGNama(r, 'L3', e, p); };
OS.x43 = (r, i) => { // ξ = X ∪ V ∪ W, cari k
  const [a, ab, x, bc, ac, m, n, p, k] = osPi(r, i, [[14, 3, 4, 2, 5, 2, 4, 1, 5], [11, 4, 6, 3, 2, 3, 2, 3, 4], [9, 5, 2, 6, 4, 2, 3, 4, 6], [16, 2, 5, 4, 3, 3, 5, 2, 3]]), nm = r.p(OSNM), B = m * k, C = n * k - p, T = a + ab + x + bc + ac + B + C, j = a + ab + x + bc + ac - p, K = '<i>k</i>';
  const fg = v => osVenn({ L: 'L3', nm, semua: true, cnt: { 1: a, 3: ab, 7: x, 6: bc, 5: ac, 2: v ? B : m + K, 4: v ? C : `${n}${K} − ${p}` } });
  const E = osRen('(A ∪ B)′ ∩ C', nm);
  return osQ('bilangan', osJ(`Gambar rajah Venn menunjukkan bilangan unsur dalam set <i>${nm[0]}</i>, set <i>${nm[1]}</i> dan set <i>${nm[2]}</i>. Diberi ${osSemuaT(nm)} dan <i>n</i>(ξ) = ${T}.`, `Tentukan nilai ${K}.`, `Seterusnya, hitung ${osNn(E)}.`), osA(`${K} = ${k}`, `${C}`), [`${a} + ${ab} + ${x} + ${bc} + ${ac} + ${m}${K} + (${n}${K} − ${p}) = ${T}`, `${m + n}${K} + ${j} = ${T}`, `${K} = ${k}`, `${osI(E)} ialah kawasan <i>${nm[2]}</i> sahaja: ${n}(${k}) − ${p} = ${C}`], fg(false), fg(true));
};
OS.y43 = (r, i) => { // n(B′) = n(B ∩ C)
  const [a, ac, c, b, bc, p, q, y] = osPi(r, i, [[3, 4, 11, 5, 8, 2, 1, 11], [4, 6, 9, 7, 5, 3, 2, 16], [5, 3, 12, 6, 10, 4, 1, 11], [2, 7, 13, 4, 9, 1, 3, 16]]), nm = r.p(OSNM), Y = '<i>y</i>', B = osRen('B', nm), C = osRen('C', nm), v = { 1: a, 2: b, 4: c, 5: ac, 6: bc, 3: y - p, 7: y - q }, T = Object.values(v).reduce((s, x) => s + x, 0);
  const fg = s => osVenn({ L: 'L3', nm, semua: true, cnt: s ? v : Object.assign({}, v, { 3: `${Y} − ${p}`, 7: `${Y} − ${q}` }) });
  return osQ('bilangan', osJ(`Gambar rajah Venn menunjukkan bilangan unsur dalam set <i>${nm[0]}</i>, set <i>${nm[1]}</i> dan set <i>${nm[2]}</i>. Diberi ${osSemuaT(nm)} dan <i>n</i>(<i>${B}</i>′) = <i>n</i>(<i>${B}</i> ∩ <i>${C}</i>). Tentukan`, `nilai ${Y}.`, '<i>n</i>(ξ).'), osA(`${Y} = ${y}`, `<i>n</i>(ξ) = ${T}`), [`<i>n</i>(<i>${B}</i>′) = ${a} + ${ac} + ${c} = ${a + ac + c}`, `<i>n</i>(<i>${B}</i> ∩ <i>${C}</i>) = (${Y} − ${q}) + ${bc}`, `${Y} − ${q} + ${bc} = ${a + ac + c}`, `${Y} = ${y}`, `<i>n</i>(ξ) = ${[1, 3, 2, 5, 7, 6, 4].map(k => v[k]).join(' + ')} = ${T}`], fg(false), fg(true));
};
OS.sil43 = r => osGSil(r, 'A ∩ (B ∪ C)', '(A ∩ B) ∪ C', E => 'Operasi dalam kurungan mesti diselesaikan dahulu.', 3);
OS.banding43 = (r, i) => { const B = [['(A ∩ B)′', 'A′ ∪ B′'], ['(A ∪ B)′', 'A′ ∪ B′'], ['A ∩ (B ∪ C)', '(A ∩ B) ∪ (A ∩ C)'], ['A ∪ (B ∩ C)', '(A ∪ B) ∩ C'], ['(A ∪ B)′', 'A′ ∩ B′']], [e, f] = i == null ? r.p(B) : B[i % 5], n = /C/.test(e + f) ? 3 : 2, V = osIsi(r, n === 2 ? 'L2' : 'L3', { maks: n === 2 ? 3 : 2, isi: n === 2 ? [3] : [1, 3, 5, 6, 7] }), E = osRen(e, V.nm), F = osRen(f, V.nm), a = osVal(E, V.U, V.S), b = osVal(F, V.U, V.S), ok = osSama(a, b); return osQ('sebab', `${osKet(V.nm)} Adakah ${osI(E)} = ${osI(F)}? Senaraikan unsur kedua-dua set untuk menyokong jawapan anda.`, `${ok ? 'Ya' : 'Tidak'}. ${osEq(E, a)}${ok ? ' dan ' : ', manakala '}${osEq(F, b)}`, osUniq(osSteps(E, V.U, V.S).concat(osSteps(F, V.U, V.S), [`Kedua-dua set mempunyai unsur yang ${ok ? 'sama' : 'berbeza'}.`])), osVenn(V)); };
const OSS43 = [
  r => { const [u, a, b, c] = r.p([[95, 56, 50, 11], [80, 47, 41, 8], [110, 63, 58, 11], [70, 38, 41, 9]]); return { q: osJ(`Sempena Hari Tanpa Straw Plastik, setiap pelanggan sebuah kafe memilih straw kertas atau straw logam. Seramai ${u} orang pelanggan hadir pada hari itu. Seramai ${a} orang memilih straw kertas, ${b} orang memilih straw logam dan ${c} orang memilih kedua-duanya. Hitung bilangan pelanggan yang`, 'tidak memilih straw kertas.', 'memilih satu jenis straw sahaja.'), ans: osA(`${b - c} orang pelanggan`, `${u - c} orang pelanggan`), work: [`Straw kertas sahaja = ${a} − ${c} = ${a - c}`, `Straw logam sahaja = ${b} − ${c} = ${b - c}`, `(a) Tidak memilih straw kertas = ${b - c}`, `(b) ${a - c} + ${b - c} = ${u - c}`], figAns: osVenn({ L: 'L2', nm: 'KL', semua: true, cnt: { 1: a - c, 3: c, 2: b - c } }) }; },
  r => { const [u, a, b, c] = r.p([[90, 61, 44, 23], [120, 78, 55, 29], [100, 64, 47, 25], [80, 52, 39, 18]]); return { q: osJ(`Berdasarkan kajian terhadap ${u} buah keluarga di sebuah taman perumahan, ${a} buah keluarga memiliki kereta, ${b} buah keluarga memiliki motosikal dan ${c} buah keluarga memiliki kedua-duanya. Set <i>K</i> = {keluarga yang memiliki kereta} dan set <i>M</i> = {keluarga yang memiliki motosikal}. Hitung`, '<i>n</i>(<i>K</i> ∩ <i>M</i>′).', '<i>n</i>(<i>K</i>′ ∩ <i>M</i>).', '<i>n</i>(<i>K</i> ∪ <i>M</i>)′.'), ans: osA(`${a - c}`, `${b - c}`, `${u - a - b + c}`), work: [`(a) Kereta sahaja = ${a} − ${c} = ${a - c}`, `(b) Motosikal sahaja = ${b} − ${c} = ${b - c}`, `(c) ${u} − ${a - c} − ${c} − ${b - c} = ${u - a - b + c}`], figAns: osCnt('KM', { 1: a - c, 3: c, 2: b - c, 0: u - a - b + c }) }; }
];
OS.cer43 = osK(OSS43);
const OSK43 = [
  r => { const [ao, bo, co, ab, bc, x] = r.p([[27, 12, 6, 3, 5, 2], [22, 15, 7, 4, 6, 3], [31, 10, 9, 2, 7, 4], [25, 13, 8, 5, 4, 2]]), A = ao + ab + x, B = bo + ab + bc + x, C = co + bc + x; return { q: osJ(`Persatuan Penduduk Taman Seri Indah menganjurkan pertandingan sepak takraw, dart dan boling. Seramai ${A} orang menyertai sepak takraw, ${B} orang menyertai dart dan ${C} orang menyertai boling. Seramai ${ab + x} orang menyertai sepak takraw dan dart, ${bc + x} orang menyertai dart dan boling, termasuk ${x} orang yang menyertai ketiga-tiga pertandingan. Tiada peserta yang menyertai sepak takraw dan boling sahaja.<br>Hitung bilangan peserta yang menyertai satu pertandingan sahaja.`), ans: `${ao + bo + co} orang peserta`, work: [`Sepak takraw dan dart sahaja = ${ab + x} − ${x} = ${ab}`, `Dart dan boling sahaja = ${bc + x} − ${x} = ${bc}`, `Sepak takraw sahaja = ${A} − ${ab} − ${x} = ${ao}`, `Dart sahaja = ${B} − ${ab} − ${bc} − ${x} = ${bo}`, `Boling sahaja = ${C} − ${bc} − ${x} = ${co}`, `Satu pertandingan sahaja = ${ao} + ${bo} + ${co} = ${ao + bo + co}`], figAns: osVenn({ L: 'L3', nm: 'TDB', semua: true, cnt: { 1: ao, 2: bo, 4: co, 3: ab, 6: bc, 5: 0, 7: x } }) }; },
  r => { const [ao, bo, co, ab, bc, ac, x] = r.p([[24, 30, 10, 16, 3, 5, 2], [28, 33, 13, 17, 2, 4, 3], [21, 27, 9, 13, 4, 5, 1], [32, 36, 14, 24, 5, 6, 3]]), d = osTiga(ao, bo, co, ab, bc, ac, x); return { q: osJ(`Seramai ${d.t} orang kanak-kanak memilih makanan semasa majlis hari jadi. Setiap kanak-kanak memilih sekurang-kurangnya satu daripada ayam goreng, mi goreng dan puding. Jadual menunjukkan pilihan mereka.<br>Hitung bilangan kanak-kanak yang memilih puding sahaja.`), ans: `${co} orang kanak-kanak`, work: [`Ayam dan mi sahaja = ${d.AB} − ${x} = ${ab}`, `Mi dan puding sahaja = ${d.BC} − ${x} = ${bc}`, `Ayam dan puding sahaja = ${d.AC} − ${x} = ${ac}`, `Ayam sahaja = ${d.A} − ${ab} − ${ac} − ${x} = ${ao}`, `Mi sahaja = ${d.B} − ${ab} − ${bc} − ${x} = ${bo}`, `Puding sahaja = ${d.t} − ${ao} − ${bo} − ${ab} − ${bc} − ${ac} − ${x} = ${co}`], fig: osTbl(['Makanan', 'Bilangan'], [['Ayam goreng', d.A], ['Mi goreng', d.B], ['Ayam goreng dan mi goreng', d.AB], ['Mi goreng dan puding', d.BC], ['Ayam goreng dan puding', d.AC], ['Ketiga-tiga makanan', x]]), figAns: osVenn({ L: 'L3', nm: 'AMP', semua: true, cnt: d.c }) }; },
  r => { const [ao, bo, co, ab, bc, ac, x, g] = r.p([[9, 10, 5, 4, 6, 3, 2, 6], [6, 12, 6, 5, 7, 2, 4, 3], [8, 14, 7, 6, 5, 4, 3, 8], [11, 8, 4, 3, 7, 5, 2, 5]]), d = osTiga(ao, bo, co, ab, bc, ac, x), u = d.t + g; return { q: osJ(`Kelab Warisan memperkenalkan permainan gasing, wau dan congkak kepada ${u} orang ahlinya. Seramai ${d.A} orang bermain gasing, ${d.B} orang bermain wau dan ${d.C} orang bermain congkak. Seramai ${d.AB} orang bermain gasing dan wau, ${d.BC} orang bermain wau dan congkak, termasuk ${x} orang yang bermain ketiga-tiga permainan. Bilangan ahli yang bermain wau sahaja ialah dua kali bilangan ahli yang bermain congkak sahaja. Hitung bilangan ahli yang`, 'bermain wau sahaja.', 'bermain gasing dan congkak.', 'tidak bermain sebarang permainan itu.'), ans: osA(`${bo} orang`, `${d.AC} orang`, `${g} orang`), work: [`Gasing dan wau sahaja = ${d.AB} − ${x} = ${ab}`, `Wau dan congkak sahaja = ${d.BC} − ${x} = ${bc}`, `(a) Wau sahaja = ${d.B} − ${ab} − ${bc} − ${x} = ${bo}`, `Congkak sahaja = ${bo} ÷ 2 = ${co}`, `Gasing dan congkak sahaja = ${d.C} − ${co} − ${bc} − ${x} = ${ac}`, `(b) ${ac} + ${x} = ${d.AC}`, `Gasing sahaja = ${d.A} − ${ab} − ${ac} − ${x} = ${ao}`, `(c) ${u} − ${d.B} − ${ao} − ${ac} − ${co} = ${g}`], figAns: osCnt('GWC', Object.assign({ 0: g }, d.c)) }; },
  r => { const [ko, km, ke, mm, x, k, n] = r.p([[8, 10, 5, 7, 4, 9, 3], [6, 12, 7, 5, 3, 12, 2], [9, 8, 6, 4, 5, 7, 4], [7, 11, 4, 8, 2, 11, 3]]), K = ko + km + ke + x, T = K + mm + (n + 1) * k; return { q: osJ(`Seramai ${T} orang remaja ditanya tentang perkara yang mempengaruhi mereka untuk menabung, iaitu keluarga, rakan dan media sosial. Setiap remaja dipengaruhi oleh sekurang-kurangnya satu perkara. Jadual menunjukkan sebahagian daripada maklumat itu. Nisbah bilangan remaja yang dipengaruhi oleh rakan sahaja kepada bilangan remaja yang dipengaruhi oleh media sosial sahaja ialah ${n} : 1. Hitung bilangan remaja yang dipengaruhi oleh`, 'keluarga dan media sosial sahaja.', 'media sosial sahaja.', 'rakan.'), ans: osA(`${ke} orang`, `${k} orang`, `${n * k + km + mm + x} orang`), work: [`Rakan dan media sosial sahaja = ${mm + x} − ${x} = ${mm}`, `(a) ${K} − ${ko} − ${km + x} = ${ke}`, `Rakan sahaja dan media sosial sahaja = ${T} − ${K} − ${mm} = ${(n + 1) * k}`, `(b) ${fr(1, n + 1)} × ${(n + 1) * k} = ${k}`, `Rakan sahaja = ${n} × ${k} = ${n * k}`, `(c) ${n * k} + ${km} + ${mm} + ${x} = ${n * k + km + mm + x}`], fig: osTbl(['Pengaruh', 'Bilangan'], [['Keluarga', K], ['Keluarga sahaja', ko], ['Keluarga dan rakan', km + x], ['Rakan dan media sosial', mm + x], ['Ketiga-tiga perkara', x]]), figAns: osVenn({ L: 'L3', nm: 'KRM', semua: true, cnt: { 1: ko, 2: n * k, 4: k, 3: km, 5: ke, 6: mm, 7: x } }) }; },
  r => { const [N, k, ku, kk, bk, x] = r.p([[90, 28, 53, 8, 6, 2], [75, 24, 45, 9, 5, 3], [100, 35, 62, 10, 8, 4], [120, 40, 74, 12, 9, 3]]), b = N - ku; return { q: osJ(`Seramai ${N} orang murid ditanya tentang pengangkutan yang mereka gunakan untuk pulang ke kampung. Setiap murid menggunakan sekurang-kurangnya satu daripada bas, kereta api dan kereta. Jadual menunjukkan maklumat yang diperoleh.<br>Berapakah bilangan murid yang menaiki bas atau kereta api tetapi tidak menaiki kereta?`), ans: `${b + k - kk} orang murid`, work: ['<i>B</i> = {bas}, <i>K</i> = {kereta api}, <i>T</i> = {kereta}', `Bas sahaja = ${N} − ${ku} = ${b}`, `Kereta api tetapi bukan kereta = ${k} − ${kk} = ${k - kk}`, `Jumlah = ${b} + ${k - kk} = ${b + k - kk}`], fig: osTbl(['Pengangkutan', 'Bilangan murid'], [['Kereta api', k], ['Kereta api atau kereta', ku], ['Kereta api dan kereta', kk]]) }; },
  r => { const [a, ab, x, bc, k, m, n] = r.p([[4, 3, 2, 5, 5, 4, 2], [6, 2, 3, 7, 4, 3, 3], [5, 4, 1, 9, 7, 2, 2], [3, 5, 2, 8, 5, 2, 3]]); // B = ab+m k+x+bc ; luar A∪C = m k + n k
    const K = '<i>k</i>', nm = r.p(OSNM), v = { 1: a, 3: ab, 2: m * k, 5: k, 7: x, 6: bc, 0: n * k }, T = Object.values(v).reduce((s, y) => s + y, 0), kons = ab + x + bc; if (kons !== n * k) throw new Error('k43 nisbah');
    const fg = s => osVenn({ L: 'L3', nm, cnt: s ? Object.assign({ 4: 0 }, v) : { 1: a, 3: ab, 2: m + K, 5: K, 7: x, 6: bc, 0: n + K, 4: 0 } });
    return { q: osJ(`Gambar rajah Venn menunjukkan bilangan unsur dalam set semesta ξ, set <i>${nm[0]}</i>, set <i>${nm[1]}</i> dan set <i>${nm[2]}</i>. Diberi <i>n</i>(<i>${nm[1]}</i>) = <i>n</i>(<i>${nm[0]}</i> ∪ <i>${nm[2]}</i>)′. Tentukan <i>n</i>(ξ).`), ans: `<i>n</i>(ξ) = ${T}`, work: [`<i>n</i>(<i>${nm[1]}</i>) = ${ab} + ${m}${K} + ${x} + ${bc} = ${m}${K} + ${kons}`, `<i>n</i>(<i>${nm[0]}</i> ∪ <i>${nm[2]}</i>)′ = ${m}${K} + ${n}${K} = ${m + n}${K}`, `${m}${K} + ${kons} = ${m + n}${K}`, `${n}${K} = ${kons}, maka ${K} = ${k}`, `<i>n</i>(ξ) = ${[1, 3, 2, 5, 7, 6, 0].map(q => v[q]).join(' + ')} = ${T}`], fig: fg(false), figAns: fg(true) }; },
  r => { const [a, ab, bc, b, x] = r.p([[12, 5, 6, 4, 7], [9, 3, 8, 6, 9], [14, 6, 4, 7, 5], [10, 4, 7, 5, 8]]), T = a + ab + bc + b + ab + 2 * x; const fg = s => osVenn({ L: 'L3v', nm: 'PQR', cnt: Object.assign({ 1: a, 3: ab, 6: bc, 2: b }, s ? { 7: x, 0: ab + x } : {}) }); return { q: osJ(`Gambar rajah Venn yang belum lengkap menunjukkan bilangan unsur dalam set <i>P</i>, set <i>Q</i> dan set <i>R</i>. Diberi <i>n</i>(<i>P</i> ∩ <i>Q</i>) = <i>n</i>(<i>P</i> ∪ <i>Q</i>)′ dan <i>n</i>(ξ) = ${T}. Tentukan <i>n</i>(<i>P</i>).`), ans: `<i>n</i>(<i>P</i>) = ${a + ab + x}`, work: [`Katakan <i>n</i>(<i>P</i> ∩ <i>Q</i> ∩ <i>R</i>) = ${OSX}.`, `<i>n</i>(<i>P</i> ∩ <i>Q</i>) = ${ab} + ${OSX}, maka <i>n</i>(<i>P</i> ∪ <i>Q</i>)′ = ${ab} + ${OSX}`, `${a} + (${ab} + ${OSX}) + ${bc} + ${b} + (${ab} + ${OSX}) = ${T}`, `2${OSX} + ${a + 2 * ab + bc + b} = ${T}`, `${OSX} = ${x}`, `<i>n</i>(<i>P</i>) = ${a} + ${ab} + ${x} = ${a + ab + x}`], fig: fg(false), figAns: fg(true) }; },
  r => { const [h, a, b, c] = r.p([['biasiswa', 'mendapat sekurang-kurangnya 8A', 'aktif dalam kokurikulum', 'berasal daripada keluarga berpendapatan rendah'], ['geran perniagaan', 'mempunyai lesen perniagaan', 'pernah menghadiri kursus keusahawanan', 'telah berniaga lebih daripada dua tahun'], ['pas masuk percuma ke muzium', 'berumur 60 tahun ke atas', 'bekerja sebagai guru', 'tinggal di negeri itu']]), t = r.i(0, 1); return { q: osJ(`Pemohon ${h} mesti memenuhi syarat yang berikut.<br>${t ? `“Pemohon ${a} atau ${b}, dan juga ${c}.”` : `“Pemohon ${a}. Jika tidak, pemohon mesti ${b} dan juga ${c}.”`}<br>Diberi set <i>A</i> = {pemohon yang ${a}}, set <i>B</i> = {pemohon yang ${b}} dan set <i>C</i> = {pemohon yang ${c}}. Encik Farid hanya memenuhi syarat <i>A</i>.`, `Antara (<i>A</i> ∪ <i>B</i>) ∩ <i>C</i> dengan <i>A</i> ∪ (<i>B</i> ∩ <i>C</i>), yang manakah mewakili pemohon yang layak?`, 'Adakah Encik Farid layak? Berikan sebab untuk jawapan anda.'), ans: osA(t ? '(<i>A</i> ∪ <i>B</i>) ∩ <i>C</i>' : '<i>A</i> ∪ (<i>B</i> ∩ <i>C</i>)', t ? 'Tidak layak, kerana dia bukan unsur set <i>C</i>.' : 'Layak, kerana semua unsur set <i>A</i> terdapat dalam <i>A</i> ∪ (<i>B</i> ∩ <i>C</i>).'), work: [t ? 'Syarat <i>A</i> atau <i>B</i> digabungkan dahulu, kemudian pemohon mesti juga berada dalam set <i>C</i>.' : 'Syarat <i>B</i> dan <i>C</i> dipenuhi sekali gus, atau pemohon memenuhi syarat <i>A</i> sahaja.', `Lorekkan kawasan ${t ? '(<i>A</i> ∪ <i>B</i>) ∩ <i>C</i>' : '<i>A</i> ∪ (<i>B</i> ∩ <i>C</i>)'} dan semak kawasan <i>A</i> sahaja.`], figAns: osVenn({ L: 'L3', nm: 'ABC', mask: osMask(t ? '(A ∪ B) ∩ C' : 'A ∪ (B ∩ C)', 'ABC') }) }; }
];
OS.k43 = osK(OSK43);

/* =================== GEN / WG / WSPLAN =================== */
const osGen = (...k) => k.map(n => () => OS[n](osRG));
// setiap situasi menjadi satu penjana tersendiri dalam Latihan Kelas
const osGenK = (B, ...g) => g.map(ix => () => osC(B[pick(ix)](osRG)));
const GEN = {
  '4.1': { m: osGen('sen41', 'jad41', 'hur41', 'ven41', 'lor41', 'per41', 'pel41', 'kel41'), s: osGen('sen341', 'pel341', 'ven341', 'lor341', 'luk41', 'bs41', 'sil41', 'cer41'), k: osGenK(OSK41, [0, 7], [1, 2], [3, 6], [4, 5]) },
  '4.2': { m: osGen('sen42', 'senu42', 'jad42', 'hur42', 'ven42', 'lor42', 'per42', 'bil42'), s: osGen('sen342', 'pel342', 'ven342', 'lor342', 'luk42', 'x42', 'bs42', 'sil42', 'cer42'), k: osGenK(OSK42, [0, 2], [1, 6], [3, 5], [4, 6]) },
  '4.3': { m: osGen('sen43', 'ven43', 'lor43', 'rom43', 'bil43', 'hob43'), s: osGen('senc43', 'lorc43', 'nam43', 'x43', 'y43', 'sil43', 'banding43', 'cer43'), k: osGenK(OSK43, [0, 1], [2, 3], [4, 7], [5, 6]) }
};
const WG = {};
Object.keys(OS).forEach(n => { WG[n] = i => OS[n](osRW, i); });
const WSPLAN = {
  '4.1': [['m', 'sen41', 4], ['m', 'jad41', 2], ['m', 'hur41', 3], ['m', 'ven41', 4], ['m', 'lor41', 4], ['m', 'per41', 2], ['m', 'pel41', 2], ['m', 'kel41', 2], ['s', 'sen341', 2], ['s', 'pel341', 2], ['s', 'ven341', 4], ['s', 'lor341', 3], ['s', 'luk41', 1], ['s', 'bs41', 3], ['s', 'sil41', 2], ['s', 'cer41', 4], ['k', 'k41', 8]],
  '4.2': [['m', 'sen42', 3], ['m', 'senu42', 3], ['m', 'jad42', 2], ['m', 'hur42', 2], ['m', 'ven42', 4], ['m', 'lor42', 4], ['m', 'per42', 2], ['m', 'bil42', 3], ['s', 'sen342', 2], ['s', 'pel342', 2], ['s', 'ven342', 3], ['s', 'lor342', 4], ['s', 'luk42', 2], ['s', 'x42', 2], ['s', 'bs42', 3], ['s', 'sil42', 2], ['s', 'cer42', 4], ['k', 'k42', 7]],
  '4.3': [['m', 'sen43', 5], ['m', 'ven43', 4], ['m', 'lor43', 5], ['m', 'rom43', 4], ['m', 'bil43', 3], ['m', 'hob43', 3], ['s', 'senc43', 3], ['s', 'lorc43', 4], ['s', 'nam43', 3], ['s', 'x43', 2], ['s', 'y43', 2], ['s', 'sil43', 1], ['s', 'banding43', 3], ['s', 'cer43', 2], ['k', 'k43', 8]]
};

/* =================== GAMES =================== */
// pilihan salah = kesilapan lazim; tambahan dijana hanya jika kurang daripada tiga
function osMcq(q, fig, ans, wrongs, lebih) {
  const A = String(ans), seen = new Set([A]), w = [];
  for (const c of wrongs.map(String)) { if (seen.has(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const c = String(lebih ? lebih(k) : +ans + k); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([A, ...w]); return { type: 'mcq', q, fig, opts, c: opts.indexOf(A) };
}
// soalan senarai unsur daripada gambar rajah
function osCqSet(L, e, salahE, semua) {
  let V, v, had = 0; do { if (had++ > 400) throw new Error('osCqSet ' + L + e); V = osIsi(osRG, L, { maks: OSLAY[L].s.length === 2 ? 3 : 2, semua, isi: [3] }); v = osAda(e, V); } while (!v || v > 7);
  const E = osRen(e, V.nm), a = osVal(E, V.U, V.S), tulis = s => osFS(V.U.filter(x => s.includes(x)));
  return osMcq(`${osI(E)} = ?`, osVenn(V), osFS(a), salahE.map(x => osFS(osVal(osRen(x, V.nm), V.U, V.S))), k => { const x = V.U[k % V.U.length]; return a.includes(x) && a.length > 1 ? tulis(a.filter(y => y !== x)) : tulis(a.concat(a.includes(x) ? V.U.slice(0, 1 + k % V.U.length) : [x])); });
}
function osCqLor(L, e, salahE) { const nm = pick(OSNM).slice(0, OSLAY[L].s.length), m = osMask(osRen(e, nm), nm), at = osAtoms(L).reduce((s, a) => s | 1 << a, 0), seen = new Set([m & at]), w = []; shuffle(salahE).forEach(x => { const E = osRen(x, nm), v = osMask(E, nm) & at; if (!seen.has(v)) { seen.add(v); w.push(osI(E)); } }); if (w.length < 3) throw new Error('osCqLor'); return osMcq('Kawasan berlorek mewakili', osVenn({ L, nm, mask: m }), osI(osRen(e, nm)), w.slice(0, 3)); }
const osCqN = (L, e, salahE) => { const nm = pick(OSNM).slice(0, OSLAY[L].s.length), c = {}; osAtoms(L).forEach(a => { c[a] = ri(1, 12); }); const jum = x => osAt(osMask(osRen(x, nm), nm), nm.length).reduce((s, a) => s + (c[a] || 0), 0), E = osRen(e, nm); return osMcq(`${osNn(E)} = ?`, osVenn({ L, nm, cnt: c }), jum(e), salahE.map(jum)); };
const OSW2 = ['A ∩ B', 'A ∪ B', '(A ∩ B)′', '(A ∪ B)′', 'A′ ∩ B', 'A ∩ B′'];
const CQGEN = {
  irisan: L => L === 0 ? osCqSet(pick(['L2', 'L2k', 'L2t']), 'A ∩ B', ['A ∪ B', 'A', 'B']) : L === 1 ? osCqSet('L2', '(A ∩ B)′', ['A ∩ B', '(A ∪ B)′', 'A ∪ B', 'A′']) : osCqSet('L3', pick(['(A ∩ C)′', '(B ∩ C)′', '(A ∩ B)′']), ['(A ∩ B ∩ C)′', '(A ∪ B)′', 'A ∩ B', '(A ∪ C)′']),
  kesatuan: L => L === 0 ? osCqSet(pick(['L2', 'L2k', 'L2t']), 'A ∪ B', ['A ∩ B', 'A', 'B']) : L === 1 ? osCqSet('L3r', pick(['A ∪ B', 'B ∪ C', 'A ∪ C']), ['A ∩ B', 'B', 'A ∪ B ∪ C', 'A'], true) : (() => { const c = ri(3, 9), a = c + ri(4, 13), b = c + ri(4, 13), g = ri(3, 9); return osMcq(`<i>n</i>(ξ) = ${a + b - c + g}, <i>n</i>(<i>A</i>) = ${a}, <i>n</i>(<i>B</i>) = ${b} dan <i>n</i>(<i>A</i> ∩ <i>B</i>) = ${c}. Cari <i>n</i>(<i>A</i> ∪ <i>B</i>)′.`, '', g, [a + b - c, g + c, Math.abs(g - c)]); })(),
  pelengkap: L => L === 0 ? osCqSet(pick(['L2', 'L2k']), 'A′', ['A', 'B', '(A ∪ B)′']) : L === 1 ? osCqSet('L2', '(A ∪ B)′', ['(A ∩ B)′', 'A ∪ B', 'A′', 'B′']) : osCqSet('L3', pick(['(A ∪ B)′ ∩ C', 'A′ ∩ (B ∪ C)', 'A ∩ (B ∪ C)′']), ['(A ∪ B) ∩ C', '(A ∪ B)′', 'A ∩ (B ∪ C)', '(A ∩ B)′ ∩ C']),
  lorek: L => L === 0 ? osCqLor(pick(['L2', 'L2k', 'L2t']), pick(['A ∩ B', 'A ∪ B', '(A ∪ B)′']), OSW2) : L === 1 ? osCqLor(pick(['L2', 'L2t']), pick(['(A ∩ B)′', 'A′ ∩ B', 'A ∩ B′', 'A ∪ B′']), OSW2.concat(['A′ ∪ B'])) : osCqLor('L3', pick(OSG.concat(OSGC)), OSG.concat(OSGC)),
  bilangan: L => L === 0 ? osCqN('L2', pick(['A ∪ B', 'A', 'B']), ['A ∩ B′', 'A′ ∩ B', 'A ∩ B', '(A ∩ B)′']) : L === 1 ? osCqN('L3', pick(['A ∪ B', '(A ∩ B)′', 'B ∪ C', 'A ∩ C']), ['A ∩ B', 'A ∩ B ∩ C', '(A ∪ B)′', 'A ∪ B ∪ C']) : osCqN('L3', pick(OSG.concat(OSGC.slice(0, 7))), ['A ∩ (B ∪ C)', '(A ∩ B) ∪ C', '(A ∪ B) ∩ C', 'A ∪ B', '(A ∪ B)′'])
};
const CQT = { irisan: 'Persilangan set', kesatuan: 'Kesatuan set', pelengkap: 'Pelengkap set', lorek: 'Kawasan berlorek', bilangan: 'Bilangan unsur' };
function gq(level) { return CQGEN[pick(Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](Math.max(0, Math.min(2, level | 0))); }
