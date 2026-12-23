/* =================== GEOMETRI ===================
   Matematik tulen (tiada Three.js, tiada DOM) supaya boleh diuji dalam Node.
   PEPEJAL  = bucu V + muka F. BENTANGAN = pokok muka: setiap muka berengsel pada satu tepi muka induknya.
   Bentangan yang betul tidak dilukis dengan tangan: ia dikira dengan memusingkan muka sebenar mengelilingi tepi yang dikongsi.
   Muka tapak (F[0]) sentiasa di bawah dan menjadi punca pokok. */
export const jumlah = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const tolak = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const kali = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const titik = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const silang = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const pjg = a => Math.hypot(a[0], a[1], a[2]);
export const unit = a => kali(a, 1 / (pjg(a) || 1));
const purata = P => kali(P.reduce(jumlah, [0, 0, 0]), 1 / P.length);

/* matriks 3×4 [r00 r01 r02 tx | r10 … ] */
export const ID = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
export const guna = (M, p) => [M[0] * p[0] + M[1] * p[1] + M[2] * p[2] + M[3], M[4] * p[0] + M[5] * p[1] + M[6] * p[2] + M[7], M[8] * p[0] + M[9] * p[1] + M[10] * p[2] + M[11]];
export const arah = (M, p) => [M[0] * p[0] + M[1] * p[1] + M[2] * p[2], M[4] * p[0] + M[5] * p[1] + M[6] * p[2], M[8] * p[0] + M[9] * p[1] + M[10] * p[2]];
export function darab(A, B) { const C = new Array(12); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) C[r * 4 + c] = A[r * 4] * B[c] + A[r * 4 + 1] * B[4 + c] + A[r * 4 + 2] * B[8 + c] + (c === 3 ? A[r * 4 + 3] : 0); return C; }
function pusing(p, u, a) { // putaran a mengelilingi garis melalui p arah u
  const c = Math.cos(a), s = Math.sin(a), k = 1 - c, [x, y, z] = u;
  const R = [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k];
  const q = [R[0] * p[0] + R[1] * p[1] + R[2] * p[2], R[3] * p[0] + R[4] * p[1] + R[5] * p[2], R[6] * p[0] + R[7] * p[1] + R[8] * p[2]];
  return [R[0], R[1], R[2], p[0] - q[0], R[3], R[4], R[5], p[1] - q[1], R[6], R[7], R[8], p[2] - q[2]];
}

/* =================== PEPEJAL =================== */
const JALUR = 40, sudutMula = n => Math.PI / 2 + (n % 2 ? 0 : n === JALUR ? -Math.PI / n : Math.PI / n); /* jalur 0 menghadap depan */ // permukaan melengkung dihampiri dengan 40 jalur nipis
function siap(S) { // normal ke luar, senarai tepi
  const c = purata(S.V);
  S.F.forEach(f => { const P = f.v.map(i => S.V[i]); f.c = purata(P); f.n = unit(silang(tolak(P[1], P[0]), tolak(P[2], P[1]))); if (titik(f.n, tolak(f.c, c)) < 0) { f.v.reverse(); f.n = kali(f.n, -1); } });
  S.E = []; const peta = {}; S.F.forEach((f, i) => { f.e = f.v.map((a, k) => { const b = f.v[(k + 1) % f.v.length], id = Math.min(a, b) + '_' + Math.max(a, b); if (peta[id] == null) { peta[id] = S.E.length; S.E.push({ a, b, f: [i] }); } else S.E[peta[id]].f.push(i); return peta[id]; }); });
  S.F.forEach(f => { f.jenis = f.jenis || f.v.map((a, k) => pjg(tolak(S.V[a], S.V[f.v[(k + 1) % f.v.length]])).toFixed(3)).sort().join(','); });
  return S;
}
const kotak = (id, nama, p, t, l) => siap({
  id, nama, V: [[-p, -t, -l], [p, -t, -l], [p, -t, l], [-p, -t, l], [-p, t, -l], [p, t, -l], [p, t, l], [-p, t, l]].map(v => v.map(x => x / 2)),
  F: [{ v: [0, 1, 2, 3], nama: 'tapak' }, { v: [4, 5, 6, 7], nama: 'muka atas' }, { v: [3, 2, 6, 7], nama: 'muka depan' }, { v: [0, 1, 5, 4], nama: 'muka belakang' }, { v: [0, 3, 7, 4], nama: 'muka kiri' }, { v: [1, 2, 6, 5], nama: 'muka kanan' }]
});
const gelang = (n, r, y, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * Math.PI * 2; return [r * Math.cos(a), y, r * Math.sin(a)]; });
function prisma(id, nama, n, r, t) {
  const V = [...gelang(n, r, -t / 2, sudutMula(n)), ...gelang(n, r, t / 2, sudutMula(n))], i = [...Array(n).keys()];
  return siap({ id, nama, sisiTapak: n, V, F: [{ v: i, nama: 'tapak bawah' }, { v: i.map(k => k + n), nama: 'tapak atas' }, ...i.map(k => ({ v: [k, (k + 1) % n, (k + 1) % n + n, k + n], nama: 'muka sisi ' + (k + 1) }))] });
}
function piramid(id, nama, n, r, t) {
  const V = [...gelang(n, r, -t * .42, sudutMula(n)), [0, t * .58, 0]], i = [...Array(n).keys()];
  return siap({ id, nama, sisiTapak: n, V, F: [{ v: i, nama: 'tapak' }, ...i.map(k => ({ v: [k, (k + 1) % n, n], nama: 'muka segi tiga ' + (k + 1) }))] });
}
function silinder() {
  const n = JALUR, S = prisma('silinder', 'Silinder', n, .95, 2.3); S.lengkung = 'silinder';
  S.F.forEach((f, i) => { f.nama = ['tapak bawah', 'tapak atas'][i] || 'permukaan melengkung'; f.jalur = i > 1; }); return S;
}
function kon() { const n = JALUR, S = piramid('kon', 'Kon', n, 1.05, 2.5); S.lengkung = 'kon'; S.F.forEach((f, i) => { f.nama = i ? 'permukaan melengkung' : 'tapak'; f.jalur = i > 0; }); return S; }
function sfera() { // paksi mendatar supaya jalur tengah pertama berada di bawah; 16 ulas × 11 jalur
  const n = 16, m = 11, r = 1.35, V = [], F = [], id = (i, j) => j * n + (i % n);
  for (let j = 0; j <= m; j++) { const la = -Math.PI / 2 + Math.PI * j / m; for (let i = 0; i < n; i++) { const lo = (i - .5) / n * Math.PI * 2 - Math.PI / 2; V.push([r * Math.cos(la) * Math.cos(lo), r * Math.cos(la) * Math.sin(lo), r * Math.sin(la)]); } }
  const T = (m - 1) / 2, turut = [T]; for (let k = 1; k <= T; k++) turut.push(T + k, T - k);
  const muka = {}; for (const j of turut) for (let i = 0; i < n; i++) { const v = j === 0 ? [id(0, 0), id(i, 1), id(i + 1, 1)] : j === m - 1 ? [id(i, j), id(i + 1, j), id(0, m)] : [id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1)]; muka[i + ',' + j] = F.length; F.push({ v, nama: 'permukaan melengkung', jalur: true, ulas: i, jenis: 'ulas' }); }
  const S = siap({ id: 'sfera', nama: 'Sfera', lengkung: 'sfera', V, F, r }); S.muka = muka; S.dim = [n, m, T]; return S;
}
export const PEPEJAL = {
  kubus: kotak('kubus', 'Kubus', 2, 2, 2), kuboid: kotak('kuboid', 'Kuboid', 2.8, 1.3, 1.9),
  prisma3: prisma('prisma3', 'Prisma segi tiga', 3, 1.2, 2.3), prisma6: prisma('prisma6', 'Prisma heksagon', 6, 1.1, 2),
  piramid4: piramid('piramid4', 'Piramid segi empat', 4, 1.5, 2.2), piramid3: piramid('piramid3', 'Piramid segi tiga', 3, 1.5, 2.05),
  silinder: silinder(), kon: kon(), sfera: sfera()
};

/* =================== BENTANGAN =================== */
export const tepiKongsi = (S, a, b) => S.E.find(e => e.f.includes(a) && e.f.includes(b));
/* nod: {f: muka, p: nod induk, e: tepi pepejal, sudut: putaran dari terlipat ke rata} */
function nod(S, f, p, induk, e, lain) { const E = S.E[e], a = S.V[E.a], u = unit(tolak(S.V[E.b], a)), nc = S.F[f].n, np = S.F[induk].n; return Object.assign({ f, p, e, a, u, sudut: Math.atan2(titik(u, silang(nc, np)), titik(nc, np)) }, lain); }
export function pokok(S, pasangan) { // pasangan [induk, anak] muka, induk dahulu
  const N = [{ f: 0, p: -1 }], kat = { 0: 0 }; pasangan.forEach(([a, b]) => { kat[b] = N.length; N.push(nod(S, b, kat[a], a, S.E.indexOf(tepiKongsi(S, a, b)))); }); return jadual({ S, N });
}
/* bila setiap engsel bergerak semasa dibuka (t 0→1): muka paling luar dahulu */
function jadual(B) {
  const N = B.N, dalam = N.map(() => 0); N.forEach((x, i) => { if (i) dalam[i] = dalam[x.p] + 1; }); const D = Math.max(1, ...dalam), L = 1 / (1 + (D - 1) * .55);
  N.forEach((x, i) => { if (!i || x.w) return; const m = (D - dalam[i]) * .55 * L; x.w = [m, m + L]; }); B.dalam = D; return B;
}
const licin = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
export function pose(B, t) { // matriks setiap nod; t = 0 terlipat, 1 rata
  const M = []; B.N.forEach((x, i) => { if (!i) { M.push(ID); return; } const a = x.sudut * Math.max(x.tahan || 0, licin((t - x.w[0]) / (x.w[1] - x.w[0]))); M.push(a ? darab(M[x.p], pusing(x.a, x.u, a)) : M[x.p]); }); return M;
}
export function bucuNod(B, i) { const x = B.N[i], f = B.S.F[x.f], P = f.v.map(k => B.S.V[k]); if (!x.skala) return P; const e = B.S.E[x.poros ?? x.e], o = kali(jumlah(B.S.V[e.a], B.S.V[e.b]), .5); return P.map(p => jumlah(o, kali(tolak(p, o), x.skala))); }
/* poligon 2D dilihat dari atas: [x, z] */
export function rata(B) { if (B.rata) return B.rata; const M = pose(B, 1); return B.rata = B.N.map((x, i) => bucuNod(B, i).map(p => { const q = guna(M[i], p); return [q[0], q[2]]; })); }
function bertindih(P, Q) { // SAT untuk poligon cembung, sentuhan tepi dibenarkan
  for (const [A] of [[P], [Q]]) for (let i = 0; i < A.length; i++) { const a = A[i], b = A[(i + 1) % A.length], n = [b[1] - a[1], a[0] - b[0]], l = Math.hypot(n[0], n[1]) || 1, pr = R => { let lo = 1e9, hi = -1e9; R.forEach(p => { const d = (p[0] * n[0] + p[1] * n[1]) / l; lo = Math.min(lo, d); hi = Math.max(hi, d); }); return [lo, hi]; }, [a0, a1] = pr(P), [b0, b1] = pr(Q); if (a1 - b0 < .012 || b1 - a0 < .012) return false; } return true;
}
export const tindihRata = B => { const R = rata(B); for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) if (bertindih(R[i], R[j])) return true; return false; };
/* kunci bentuk bentangan: sama bagi putaran dan pantulan */
export function kunci(B) {
  if (B.kunci) return B.kunci; const R = rata(B), C = R.map(P => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length]), J = B.N.map(x => B.S.F[x.f].jenis); let best = null;
  R.forEach((P, i) => P.forEach(p => { const dx = p[0] - C[i][0], dy = p[1] - C[i][1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; for (const m of [1, -1]) { const k = C.map((c, j) => { const x = c[0] - C[i][0], y = c[1] - C[i][1]; return J[j] + '@' + (Math.round((x * ux + y * uy) * 50) + 0) + ',' + (Math.round((y * ux - x * uy) * m * 50) + 0); }).sort().join(';'); if (best === null || k < best) best = k; } })); return B.kunci = best;
}
/* semakan: setiap muka tepat sekali dan tiada tindihan rata */
export function semak(B) {
  const bil = {}; B.N.forEach((x, i) => (bil[x.f] = bil[x.f] || []).push(i));
  const ganda = Object.values(bil).filter(a => a.length > 1), hilang = B.S.F.map((_, i) => i).filter(i => !bil[i]), saiz = B.N.some(x => x.skala);
  return { sah: !ganda.length && !hilang.length && !saiz && !tindihRata(B), ganda, hilang, saiz };
}
/* bilangan tepi yang selari dengan skrin: antara bentangan yang sama, pilih yang tidak senget */
const lurus = B => rata(B).reduce((n, P) => n + P.filter((p, i) => { const q = P[(i + 1) % P.length]; return Math.abs(p[0] - q[0]) < 1e-6 || Math.abs(p[1] - q[1]) < 1e-6; }).length, 0);
/* semua pokok rentang graf muka → semua bentangan berbeza (kubus: 11) */
export function semuaBentangan(S) {
  if (S.semua) return S.semua; const n = S.F.length, out = new Map(), pilih = [];
  const cuba = () => { const j = Array.from({ length: n }, () => []); pilih.forEach(e => { const [a, b] = S.E[e].f; j[a].push(b); j[b].push(a); }); const pas = [], lihat = new Set([0]), q = [0]; while (q.length) { const a = q.shift(); for (const b of j[a]) if (!lihat.has(b)) { lihat.add(b); pas.push([a, b]); q.push(b); } } if (lihat.size < n) return; const B = pokok(S, pas); if (tindihRata(B)) return; const k = kunci(B), l = out.get(k); B.lurus = lurus(B); if (!l || B.lurus > l.lurus || B.lurus === l.lurus && B.dalam < l.dalam) out.set(k, B); };
  const rek = i => { if (pilih.length === n - 1) { cuba(); return; } if (S.E.length - i < n - 1 - pilih.length) return; pilih.push(i); rek(i + 1); pilih.pop(); rek(i + 1); }; rek(0);
  return S.semua = [...out.values()].sort((a, b) => a.dalam - b.dalam || luasKotak(a) - luasKotak(b));
}
export const had = P => { const x = P.flat().map(p => p[0]), y = P.flat().map(p => p[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
const luasKotak = B => { const h = had(rata(B)); return (h[2] - h[0]) * (h[3] - h[1]); };
/* prisma heksagon: keluarga "jalur segi empat + dua tapak" sahaja (terlalu banyak jika semua) */
function jalurPrisma(S) {
  const n = S.sisiTapak, out = new Map();
  for (let s = 0; s < n; s++) for (let atas = 0; atas < n; atas++) { const turut = [...Array(n).keys()].map(i => (s + i) % n), bawah = turut.indexOf(n - 1), pas = [[0, 2 + turut[bawah]]]; /* tapak melekat pada muka depan; s = tempat jalur dipotong */ for (let i = bawah; i < n - 1; i++) pas.push([2 + turut[i], 2 + turut[i + 1]]); for (let i = bawah; i > 0; i--) pas.push([2 + turut[i], 2 + turut[i - 1]]); pas.push([2 + atas, 1]); const B = pokok(S, pas); if (!tindihRata(B)) out.set(kunci(B), B); }
  const bunga = [[...Array(n).keys()].map(i => [0, 2 + i]).concat([[2, 1]])].map(p => pokok(S, p)).filter(B => !tindihRata(B)); return [...bunga, ...out.values()];
}
/* silinder dan kon: k = jalur yang melekat pada tapak bawah, m = jalur yang melekat pada tapak atas */
export function bentangLengkung(S, k, m, lain = {}) {
  const n = JALUR, dua = S.lengkung === 'silinder', A = dua ? 2 : 1, N = [{ f: 0, p: -1 }], kat = {}, e = (a, b) => S.E.indexOf(tepiKongsi(S, a, b)), bil = lain.pendek ? Math.round(n * lain.pendek) : n, T = dua ? [.22, .74] : [.05, .66];
  const tambah = (i, p) => { kat[i] = N.length; N.push(nod(S, A + i, p < 0 ? 0 : kat[p], p < 0 ? 0 : A + p, p < 0 ? e(0, A + i) : e(A + p, A + i), { w: p < 0 ? [.62, 1] : T })); };
  tambah(k, -1); const kn = Math.ceil((bil - 1) / 2), kr = bil - 1 - kn; for (let i = 1; i <= kn; i++) tambah((k + i) % n, (k + i - 1) % n); for (let i = 1; i <= kr; i++) tambah((k - i + n * 2) % n, (k - i + 1 + n * 2) % n);
  if (dua && !lain.duaBawah) N.push(nod(S, 1, kat[m], A + m, e(1, A + m), { w: [0, .34], skala: lain.skala, cakera: true }));
  if (lain.duaBawah) N.push(nod(S, 0, kat[m], A + m, e(0, A + m), { w: [0, .34], cakera: true }));
  if (!dua && lain.skala) { N[0].skala = lain.skala; N[0].poros = N[1].e; }
  return Object.assign(jadual({ S, N }), { ralat: lain.ralat });
}
export function kulitSfera(S) { // bukan bentangan: percubaan meratakan sfera, sentiasa ada celah
  const [n, m, T] = S.dim, N = [{ f: 0, p: -1 }], kat = { [S.muka['0,' + T]]: 0 }, sambung = (a, b, w) => { const x = S.muka[a], y = S.muka[b]; kat[y] = N.length; N.push(nod(S, y, kat[x], x, S.E.indexOf(tepiKongsi(S, x, y)), { w })); };
  const kn = n / 2; for (let i = 1; i <= kn; i++) sambung(`${i - 1},${T}`, `${i},${T}`, [.3, 1]); for (let i = 1; i < n - kn; i++) sambung(`${(n - i + 1) % n},${T}`, `${n - i},${T}`, [.3, 1]);
  for (let i = 0; i < n; i++) for (let j = 1; j <= T; j++) { sambung(`${i},${T + j - 1}`, `${i},${T + j}`, [0, .6]); sambung(`${i},${T - j + 1}`, `${i},${T - j}`, [0, .6]); }
  return jadual({ S, N, kulit: true });
}

/* =================== BENTANGAN PALSU ===================
   Ambil bentangan betul, alihkan satu muka ke tepi lain yang bila dilipat jatuh di tempat yang sudah ada muka.
   Kuncinya disemak dengan SEMUA bentangan betul, jadi ia pasti tidak boleh membentuk pepejal itu. */
export function palsu(S, had_ = 12) {
  if (S.palsu) return S.palsu; const betul = senaraiSah(S), sah = new Set((S.F.length <= 6 ? semuaBentangan(S) : betul).map(kunci)), out = new Map();
  for (const B of betul) { const N = B.N, anak = N.map(() => 0); N.forEach((x, i) => { if (i) anak[x.p]++; });
    for (let L = 1; L < N.length; L++) { if (anak[L] || (S.F.length > 6 && N[L].f > 1)) continue; /* prisma heksagon: hanya alih tapak, supaya pasti tidak sah */ const N2 = N.filter((_, i) => i !== L).map(x => Object.assign({}, x, { w: null, p: x.p > L ? x.p - 1 : x.p }));
      N2.forEach((P, pi) => S.F[P.f].e.forEach(e => { if (P.e === e || N2.some(x => x.p === pi && x.e === e)) return; const F = S.E[e].f.find(f => f !== P.f); if (S.F[F].jenis !== S.F[N[L].f].jenis || !N2.some(x => x.f === F)) return; const Bx = jadual({ S, N: [...N2.map(x => ({ ...x })), nod(S, F, pi, P.f, e)] }); if (tindihRata(Bx)) return; const k = kunci(Bx); if (!sah.has(k) && !out.has(k)) out.set(k, Bx); })); } }
  const semua = [...out.values()], langkah = Math.max(1, Math.floor(semua.length / had_)); S.palsuPenuh = semua; return S.palsu = semua.filter((_, i) => i % langkah === 0).slice(0, had_);
}
export function senaraiSah(S) {
  if (S.sah) return S.sah; let L;
  if (S.lengkung === 'silinder') L = [[0, 0], [30, 10], [0, 34], [10, 2]].map(([k, m]) => bentangLengkung(S, k, m)); else if (S.lengkung === 'kon') L = [0, 10, 30].map(k => bentangLengkung(S, k)); else if (S.lengkung) L = []; else if (S.F.length > 6) L = jalurPrisma(S).slice(0, 14); else L = semuaBentangan(S);
  if (S.id === 'kubus') { const s = L.findIndex(B => B.dalam === 2 && had(rata(B)).map(Math.round).join() !== '' && salibKubus(B)); if (s > 0) L.unshift(L.splice(s, 1)[0]); }
  return S.sah = L;
}
const salibKubus = B => { const K = kunci(B); return K === kunci(petakKubus([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]])); };
export function senaraiPalsu(S) {
  if (S.lengkung === 'silinder') return S.palsu = S.palsu || [bentangLengkung(S, 0, 14, { duaBawah: true, ralat: 'Kedua-dua bulatan berada di sebelah yang sama. Bahagian atas silinder tidak bertutup.' }), bentangLengkung(S, 20, 20, { skala: .55, ralat: 'Bulatan atas terlalu kecil. Kedua-dua bulatan mesti kongruen.' }), bentangLengkung(S, 0, 4, { pendek: .62, ralat: 'Segi empat tepat terlalu pendek. Panjangnya mesti sama dengan lilitan bulatan.' }), bentangLengkung(S, 10, 10, { skala: 1.45, ralat: 'Bulatan atas terlalu besar. Kedua-dua bulatan mesti kongruen.' })];
  if (S.lengkung === 'kon') return S.palsu = S.palsu || [bentangLengkung(S, 0, 0, { pendek: .6, ralat: 'Sektor terlalu kecil. Panjang lengkoknya mesti sama dengan lilitan tapak.' }), bentangLengkung(S, 0, 0, { skala: .5, ralat: 'Bulatan terlalu kecil. Lilitannya mesti sama dengan panjang lengkok sektor.' }), bentangLengkung(S, 0, 0, { duaBawah: true, ralat: 'Ada dua bulatan. Kon hanya ada satu tapak.' })];
  return S.lengkung ? [] : palsu(S);
}

/* =================== KUBUS DARIPADA PETAK (Build the Cube) ===================
   petak [lajur, baris] → pokok muka, dengan "menggolekkan" kubus dari petak ke petak */
export function petakKubus(sel) {
  const S = PEPEJAL.kubus, cari = n => S.F.findIndex(f => titik(f.n, n) > .9), k = (x, y) => x + ',' + y, ada = new Map(sel.map(([x, y], i) => [k(x, y), i])); if (!sel.length) return null;
  /* mula dari petak paling tengah supaya lipatan kemas */
  const cx = sel.reduce((s, p) => s + p[0], 0) / sel.length, cy = sel.reduce((s, p) => s + p[1], 0) / sel.length, mula = [...sel].sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy))[0];
  const N = [{ f: 0, p: -1, sel: mula }], q = [{ i: 0, s: mula, n: [0, -1, 0], R: [1, 0, 0], D: [0, 0, 1] }], lihat = new Set([k(...mula)]);
  while (q.length) { const c = q.shift(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const s = [c.s[0] + dx, c.s[1] + dy]; if (!ada.has(k(...s)) || lihat.has(k(...s))) continue; lihat.add(k(...s));
    const n = dx ? kali(c.R, dx) : kali(c.D, dy), R = dx ? kali(c.n, -dx) : c.R, D = dy ? kali(c.n, -dy) : c.D, f = cari(n), pf = N[c.i].f; q.push({ i: N.length, s, n, R, D }); N.push(nod(S, f, c.i, pf, S.E.indexOf(tepiKongsi(S, pf, f)), { sel: s })); } }
  return Object.assign(jadual({ S, N }), { sambung: lihat.size === sel.length });
}

/* =================== LUKISAN 2D (SVG) =================== */
export function garisLuar(B) { // satu poligon bagi setiap kepingan; jalur melengkung dicantum
  const R = rata(B), J = B.N.map((x, i) => i).filter(i => B.S.F[B.N[i].f].jalur), out = [];
  if (J.length && !B.kulit) { const kiraan = new Map(), kk = p => p.map(v => Math.round(v * 500)).join(); J.forEach(i => R[i].forEach((p, a) => { const q = R[i][(a + 1) % R[i].length], id = [kk(p), kk(q)].sort().join('|'); kiraan.set(id, kiraan.has(id) ? null : [p, q]); })); const S = [...kiraan.values()].filter(Boolean), jejak = [S[0][0], S[0][1]]; S.splice(0, 1); while (S.length) { const h = kk(jejak[jejak.length - 1]), j = S.findIndex(s => kk(s[0]) === h || kk(s[1]) === h); if (j < 0) break; const s = S.splice(j, 1)[0]; jejak.push(kk(s[0]) === h ? s[1] : s[0]); } out.push({ P: jejak, i: J[0], lengkung: true }); }
  R.forEach((P, i) => { if (!B.S.F[B.N[i].f].jalur || B.kulit) out.push({ P, i }); }); return out;
}
