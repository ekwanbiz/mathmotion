/* ---------- PECAHAN: kiraan tepat menggunakan integer (tiada nombor perpuluhan) ---------- */
const F = (() => {
  const fpb = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const gstk = (a, b) => Math.abs(a * b) / fpb(a, b);
  /** f(3,4) = 3/4. f(2,4) KEKAL 2/4; guna ringkas() untuk 1/2. */
  const f = (n, d = 1) => {
    if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error('Pecahan tidak sah: ' + n + '/' + d);
    return d < 0 ? { n: -n, d: -d } : { n, d };
  };
  const ringkas = p => { const g = fpb(p.n, p.d); return f(p.n / g, p.d / g); };
  const tambah = (a, b) => ringkas(f(a.n * b.d + b.n * a.d, a.d * b.d));
  const tolak = (a, b) => ringkas(f(a.n * b.d - b.n * a.d, a.d * b.d));
  const darab = (a, b) => ringkas(f(a.n * b.n, a.d * b.d));
  const bahagi = (a, b) => ringkas(f(a.n * b.d, a.d * b.n));
  const banding = (a, b) => Math.sign(a.n * b.d - b.n * a.d);
  const sama = (a, b) => banding(a, b) === 0;
  const jumlah = arr => arr.reduce(tambah, f(0));
  const nombor = p => p.n / p.d;              // untuk lukisan sahaja, bukan untuk semakan
  const samaPenyebut = (...ps) => { const d = ps.reduce((m, p) => gstk(m, p.d), 1); return ps.map(p => f(p.n * d / p.d, d)); };
  /** teks biasa: "1 3/4" */
  const teks = p => {
    if (p.d === 1) return String(p.n);
    const w = Math.trunc(p.n / p.d), r = Math.abs(p.n % p.d);
    if (!r) return String(w);
    return w ? `${w} ${r}/${p.d}` : `${p.n}/${p.d}`;
  };
  const sebut = p => {
    if (p.d === 1) return String(p.n);
    const w = Math.trunc(p.n / p.d), r = Math.abs(p.n % p.d);
    if (!r) return String(w);
    return w ? `${w} dan ${r} per ${p.d}` : `${p.n} per ${p.d}`;
  };
  const tindan = (n, d) => `<span class="pc-t"><span>${n}</span><span>${d}</span></span>`;
  /** HTML pecahan bertindan. opts.takWajar = kekalkan 7/4 (bukan 1 3/4) */
  const html = (p, o = {}) => {
    let isi;
    const w = Math.trunc(p.n / p.d), r = Math.abs(p.n % p.d);
    if (p.d === 1 && !o.takWajar) isi = `<span class="pc-w">${p.n}</span>`;
    else if (o.takWajar || w === 0) isi = p.n === 0 && !o.takWajar ? '<span class="pc-w">0</span>' : tindan(p.n, p.d);
    else isi = `<span class="pc-w">${w}</span>` + (r ? tindan(r, p.d) : '');
    return `<span class="pc" role="img" aria-label="${o.takWajar ? p.n + ' per ' + p.d : sebut(p)}">${isi}</span>`;
  };
  return { f, fpb, gstk, ringkas, tambah, tolak, darab, bahagi, banding, sama, jumlah, nombor, samaPenyebut, teks, sebut, html };
})();
if (typeof module !== 'undefined') module.exports = F;
