'use strict';
/* Tahun 1 · Bab 3: Wang. Buku teks hlm 55–72 (KP2027).
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. Nilai wang dalam kod sentiasa dalam sen. */
const BAB = { label: 'Tahun 1 · Bab 3', tajuk: 'Wang' };
/* ==================== ALAT KECIL (pilih dan padan sama dengan t2-wang) ==================== */
const MR = '#C4006E', DK = '#23304A';
const teks = (x, y, t, z = 34, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}">${t}</text>`;
const gb = (w, h, d, s = 1, l = '') => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" ${l ? `role="img" aria-label="${l}"` : 'aria-hidden="true"'}>${d}</svg>`;
const brg = (g, h) => `<div class="brg">${g}<span class="hrg">${h}</span></div>`;
const dua = (kiri, kanan, w = 500) => papar(`<div class="ss"><div class="sk">${kiri}</div><div class="kn" style="width:${w}px">${kanan}</div></div>`);
/* soalan bergambar. Q: { g gambar, t teks, p pilihan, j jawapan, tip petunjuk, r rumusan }. o.sisi: gambar di kiri */
function pilih(Q, o = {}) {
  let q = 0; const ini = kini, w = papar(`<div class="${o.sisi ? 'ss' : 'plh'}"></div>`);
  const tanya = () => { const { g = '', t, p, j, tip, r } = Q[q]; let kunci = false; if (q) cakap(Q[q].c || 'Seterusnya!');
    w.innerHTML = `<div class="sk">${g}</div><div class="kn" style="width:${o.sisi ? (o.w || 560) + 'px' : 'auto'}"><div class="tny">${t}</div><div class="baris op">${p.map(x => `<button type="button" class="kad" data-v="${x}">${o.lukis ? o.lukis(x) : x}</button>`).join('')}</div></div>`;
    if (!g) w.querySelector('.sk').remove(); const z = Math.max(...p.map(x => String(x).length)); if (!o.lukis && z > 12) w.querySelectorAll('.op .kad').forEach(b => b.style.fontSize = '38px');
    w.querySelectorAll('.op .kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (r) w.querySelector('.tny').innerHTML = H(r); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, r ? 2000 : 1300); } }); };
  tanya();
}
/* padankan: X: [[kunci, kiri, kanan]] tekan atas, kemudian bawah */
function padan(X, kls = '') {
  let a = null, j = 0;
  papar(`<div class="baris">${X.map(x => `<button type="button" class="kad a ${kls}" data-n="${x[0]}">${x[1]}</button>`).join('')}</div>`); papar(`<div class="baris">${kocok(X).map(x => `<button type="button" class="kad b ${kls}" data-n="${x[0]}">${x[2]}</button>`).join('')}</div>`);
  klik('.a', b => { P.querySelectorAll('.a').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); });
  klik('.b', b => { if (!a) return cakap('Pilih yang atas dahulu.'); if (a.dataset.n !== b.dataset.n) { goyang(b); return silap(); }
    a.classList.remove('pilih'); a.classList.add('ok', 'jadi'); a.disabled = true; a.insertAdjacentHTML('beforeend', `<div class="muncul jd2">${b.innerHTML}</div>`); b.style.visibility = 'hidden'; a = null; if (++j === X.length) { P.lastElementChild.remove(); siap('Baca semua pasangan!'); } else betul(); });
}
/* ---------- wang: lukisan ringkas (warna, nombor, RM/sen), bukan rupa sebenar ---------- */
const WN = { 1: '#3C8DDB', 5: '#3FA84A', 10: '#E0485A' }, WNA = { 1: 'biru', 5: 'hijau', 10: 'merah', perak: 'perak', emas: 'emas' }, PRK = '#D5DCE8', EMS = '#FFD23F';
const nota = (n, k = 1) => `<svg width="${150 * k}" height="${80 * k}" viewBox="0 0 150 80" role="img" aria-label="RM${n}" class="nt"><rect x="2" y="2" width="146" height="76" rx="10" fill="${WN[n]}"/><rect x="8" y="8" width="134" height="64" rx="6" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>${k < .9 ? `<circle cx="75" cy="40" r="32" fill="#fff"/>${teks(75, 57, n, 47)}` : `<circle cx="39" cy="40" r="25" fill="#fff"/>${teks(39, 52, n, 36)}${teks(104, 49, 'RM' + n, n > 9 ? 23 : 28, '#fff')}`}</svg>`;
const syil = (n, k = 1) => { const r = { 50: 31, 20: 29, 10: 27, 5: 25 }[n], w = n >= 20 ? [EMS, '#C98A00'] : [PRK, '#8895AE'], b = k >= 1.8; return `<svg width="${66 * k}" height="${66 * k}" viewBox="0 0 66 66" role="img" aria-label="${n} sen" class="nt"><circle cx="33" cy="33" r="${r}" fill="${w[0]}" stroke="${w[1]}" stroke-width="4"/>${teks(33, b ? 39 : 44, n, b ? 29 : 32)}${b ? teks(33, 52, 'sen', 13) : ''}</svg>`; };
const kts = v => v >= 100, wg = (v, k = 1) => kts(v) ? nota(v / 100, k) : syil(v, k);
const jumW = a => a.reduce((x, y) => x + y, 0), ulangW = (v, n) => Array(n).fill(v);
const tl = (v, s) => s ? `${v} sen` : `RM${v / 100}`, sb = (v, s) => s ? kataTeks(v) + ' sen' : kataTeks(v / 100) + ' ringgit'; // tulis dan sebut; s = duit syiling
const nl = a => tl(jumW(a), !kts(a[0])), sbA = a => sb(jumW(a), !kts(a[0])), Bsr = t => t[0].toUpperCase() + t.slice(1);
const lgk = (a, k = 1, w = 0) => `<div class="lgk" ${w ? `style="width:${w}px"` : ''}>${a.map(v => wg(v, k)).join('')}</div>`;
// "1 keping RM5 dan 3 keping RM1"
const keping = a => { const L = [...new Set(a)].sort((x, y) => y - x).map(v => `${a.filter(x => x === v).length} keping ${tl(v, !kts(v))}`); return L.length > 1 ? L.slice(0, -1).join(', ') + ' dan ' + L.at(-1) : L[0]; };
/* bilang wang: anak panah dan nilai terkumpul seperti buku. n = berapa keping sudah dibilang */
function bil(a, n = a.length, k = 1) {
  const s = !kts(a[0]), w = (s ? 66 : 150) * k, h = (s ? 66 : 80) * k, p = Math.max(w + 22, 140), X = i => p * i + p / 2; let t = 0;
  return `<svg class="gb bil" width="${p * a.length}" height="${h + 96}" viewBox="0 0 ${p * a.length} ${h + 96}" role="img" aria-label="${a.length} keping wang">${a.map((v, i) => { t += v; return wg(v, k).replace('<svg ', `<svg x="${X(i) - w / 2}" y="0" `) + (i < n ? teks(X(i), h + 86, tl(t, s), 34) : '') + (i && i < n ? `<path d="M${X(i - 1) + 8} ${h + 6}Q${(X(i - 1) + X(i)) / 2} ${h + 72} ${X(i) - 10} ${h + 16}" fill="none" stroke="#E0303F" stroke-width="5" stroke-linecap="round"/><path d="M${X(i) - 1} ${h + 3}l-2 21-17-11z" fill="#E0303F"/>` : ''); }).join('')}</svg>`;
}
const pil = (n, w) => `<svg width="${w}" height="${w * .28}" viewBox="0 0 100 28" class="nt" aria-hidden="true"><path d="M4 8h66l24 6-24 6H4z" fill="${n % 2 ? '#FF9A3C' : '#FFC21A'}" stroke="${DK}" stroke-width="2" stroke-linejoin="round"/><path d="M70 8l24 6-24 6z" fill="#FFE9C9" stroke="${DK}" stroke-width="2" stroke-linejoin="round"/><path d="M86 12l8 2-8 2z" fill="${DK}"/><path d="M4 8h10v12H4z" fill="#F26FA8" stroke="${DK}" stroke-width="2"/></svg>`;
/* ---------- gambar barang (lukisan sendiri) ---------- */
const PG = '<ellipse cx="75" cy="78" rx="70" ry="22" fill="#fff" stroke="#C9D6E6" stroke-width="4"/>';
const G = {
  lemak: s => gb(150, 104, PG + '<path d="M75 8L124 80Q75 96 26 80z" fill="#D9B27C" stroke="#8A5A2B" stroke-width="3" stroke-linejoin="round"/><path d="M75 8L94 86Q75 90 56 86z" fill="#3FA84A"/><path d="M75 10v76" stroke="#1F7A3A" stroke-width="3"/>', s),
  ayam: s => gb(150, 104, PG + '<path d="M34 76q2-42 38-42t38 42z" fill="#FFF3D0" stroke="#D9C48A" stroke-width="3"/><path d="M46 50q10-26 44-16 14 6 10 18-28 12-54-2z" fill="#B8642A" stroke="#7A3F16" stroke-width="3"/><path d="M62 36l-6 16M76 32l-5 22M90 36l-4 18" stroke="#7A3F16" stroke-width="3"/><g fill="#9FD65A" stroke="#4F8A1F" stroke-width="3"><circle cx="112" cy="78" r="9"/><circle cx="126" cy="74" r="9"/></g><circle cx="26" cy="78" r="9" fill="#E0303F"/>', s),
  karipap: s => gb(150, 104, PG + '<path d="M18 74Q26 22 78 20t54 54q-56 16-114 0z" fill="#F2B04E" stroke="#A8691A" stroke-width="4" stroke-linejoin="round"/><path d="M22 68q8 10 14 0 6 12 14 2 6 12 14 2 6 12 14 1 6 11 14 0 6 10 14-2 6 9 13-3" fill="none" stroke="#A8691A" stroke-width="4" stroke-linecap="round"/>', s),
  biskut: s => gb(110, 120, '<path d="M12 12l8-8 8 8 9-8 9 8 9-8 9 8 9-8 9 8 8-8 8 8v96l-8 8-8-8-9 8-9-8-9 8-9-8-9 8-9-8-8 8-8-8z" fill="#CFEFFF" stroke="#5B8FB0" stroke-width="3" stroke-linejoin="round"/><g fill="#E8A85A" stroke="#9A6420" stroke-width="3"><rect x="26" y="78" width="58" height="15" rx="7"/><rect x="26" y="61" width="58" height="15" rx="7"/><rect x="26" y="44" width="58" height="15" rx="7"/><rect x="26" y="27" width="58" height="15" rx="7"/></g>', s),
  papan: (s, t) => gb(130, 130, `<path d="M20 20L8 126M110 20l12 106" stroke="#A8622A" stroke-width="9" stroke-linecap="round"/><rect x="14" y="8" width="102" height="92" rx="8" fill="#2C4A3E" stroke="#C98A4B" stroke-width="8"/>${teks(65, 69, t, 40, '#fff')}`, s),
  nanas: s => gb(90, 130, '<path d="M45 48Q20 34 16 12q18 8 24 22Q34 14 45 2q11 12 5 32Q56 20 74 12 70 34 45 48z" fill="#3FA84A" stroke="#1F7A3A" stroke-width="3" stroke-linejoin="round"/><ellipse cx="45" cy="86" rx="32" ry="41" fill="#F5A623" stroke="#A8691A" stroke-width="4"/><path d="M20 62l46 54M14 82l34 42M34 48l42 50M70 62l-46 54M76 82l-34 42M56 48L14 98" stroke="#A8691A" stroke-width="3"/>', s),
  anggur: s => gb(120, 110, `<path d="M62 6v20" stroke="#7A5A1A" stroke-width="6" stroke-linecap="round"/><path d="M62 18Q88 2 102 18 84 34 62 18z" fill="#3FA84A"/><g fill="#8E3FA8" stroke="#5A1F70" stroke-width="3">${[[26, 38], [50, 34], [74, 34], [96, 40], [38, 56], [62, 54], [86, 58], [50, 76], [74, 76], [62, 95]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13"/>`).join('')}</g>`, s),
  pisang: s => gb(130, 80, '<path d="M12 20Q30 74 112 58q10-4 8-14-52 14-88-28z" fill="#FFD23F" stroke="#B98200" stroke-width="4" stroke-linejoin="round"/><path d="M10 10l14-6 8 14-16 8z" fill="#7A5A1A"/><path d="M34 34q26 24 66 20" stroke="#B98200" stroke-width="3" fill="none"/>', s),
  kek: s => gb(120, 90, '<path d="M8 36h104l-8 46H16z" fill="#7A4524" stroke="#4A2812" stroke-width="3"/><path d="M4 26h112v14H4z" fill="#E4F5FF" stroke="#7FA8C0" stroke-width="3"/><path d="M12 26q48-26 96 0z" fill="#4A2812"/><path d="M34 20l8-3M54 14l9 1M76 18l8 3M46 22l6-2M66 22l7 1" stroke="#F2B04E" stroke-width="3" stroke-linecap="round"/><path d="M26 58h68" stroke="#F7C9A0" stroke-width="7"/>', s),
  mi: s => gb(120, 100, '<path d="M8 40h104l-14 54H22z" fill="#E0303F" stroke="#8E1622" stroke-width="3" stroke-linejoin="round"/><path d="M12 40Q16 12 60 12t48 28z" fill="#FFC95A" stroke="#C98A00" stroke-width="3"/><path d="M24 34q8-12 16 0t16 0 16 0 16 0" fill="none" stroke="#C98A00" stroke-width="4"/><g fill="#B8642A" stroke="#7A3F16" stroke-width="3"><circle cx="44" cy="18" r="9"/><circle cx="66" cy="14" r="10"/><circle cx="84" cy="22" r="8"/></g>', s),
  pembaris: s => gb(150, 60, `<rect x="4" y="14" width="142" height="32" rx="5" fill="#B9E34A" stroke="#5E8A12" stroke-width="4"/><path d="${Array.from({ length: 13 }, (_, i) => `M${15 + i * 10} 16v${i % 5 ? 10 : 17}`).join('')}" stroke="#3E5E0A" stroke-width="3"/>`, s),
  pengasah: s => gb(110, 70, '<path d="M8 24L26 8h76L88 24z" fill="#FF8A93"/><path d="M8 24h80v38H8z" fill="#E0303F" stroke="#8E1622" stroke-width="3"/><path d="M88 24l14-16v38L88 62z" fill="#A81E2C"/><path d="M28 12h56l-8 9H20z" fill="#D9E2EC" stroke="#5B6680" stroke-width="2"/><circle cx="52" cy="16" r="3" fill="#5B6680"/><circle cx="32" cy="44" r="9" fill="#5A0F18"/>', s),
  buku: (s, w = '#3C8DDB', t = '') => gb(90, 108, `<path d="M8 6h70v92H8z" fill="${w}" stroke="${DK}" stroke-width="3"/><path d="M8 6h12v92H8z" fill="#00000033"/><path d="M78 12h6v90H14v-4h64z" fill="#fff" stroke="${DK}" stroke-width="2"/><rect x="28" y="22" width="42" height="42" rx="6" fill="#fff"/>${teks(49, 56, t, 36)}`, s),
  warna: s => gb(100, 110, `<rect x="6" y="30" width="88" height="74" rx="8" fill="#5B6BC0" stroke="${DK}" stroke-width="3"/>${['#E0303F', '#F0902A', '#FFD23F', '#3FA84A', '#3C8DDB', '#8E5BD0'].map((c, i) => `<path d="M${13 + i * 13} 40V18l5-12 5 12v22z" fill="${c}" stroke="${DK}" stroke-width="2"/>`).join('')}<rect x="6" y="40" width="88" height="64" rx="8" fill="#5B6BC0" stroke="${DK}" stroke-width="3"/><rect x="20" y="58" width="60" height="28" rx="6" fill="#fff"/><path d="M30 72h40" stroke="#E0303F" stroke-width="7" stroke-linecap="round"/>`, s),
  tabung: (s, n = 3) => gb(110, 120, `<rect x="14" y="26" width="82" height="88" rx="16" fill="#E4F5FF" stroke="#5B8FB0" stroke-width="5"/><g fill="#FFC21A" stroke="#C98A00" stroke-width="3">${[[38, 100], [72, 100], [55, 88], [36, 78], [74, 77]].slice(0, n).map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="7"/>`).join('')}</g><rect x="8" y="10" width="94" height="20" rx="8" fill="#F26FA8"/><path d="M38 20h34" stroke="#7A1F48" stroke-width="6" stroke-linecap="round"/>`, s),
  air: s => gb(80, 100, '<path d="M14 24h52l-7 70H21z" fill="#E4F5FF" stroke="#5B8FB0" stroke-width="4" stroke-linejoin="round"/><path d="M17 44h46l-5 47H22z" fill="#5AB4F0"/>', s),
  baju: s => gb(110, 90, '<path d="M34 6 6 24l12 20 12-7v48h50V37l12 7 12-20L76 6q-21 16-42 0z" fill="#fff" stroke="#8895AE" stroke-width="4" stroke-linejoin="round"/><path d="M55 16v66" stroke="#8895AE" stroke-width="3"/><rect x="62" y="38" width="14" height="14" fill="#3C8DDB"/>', s),
  kereta: s => gb(130, 80, '<path d="M8 38h22l10-24h46l14 24h22v24H8z" fill="#E0305C" stroke="#7A1230" stroke-width="3" stroke-linejoin="round"/><path d="M46 20h16v18H38zM68 20h14l10 18H68z" fill="#BFE9FF"/><g fill="#23304A" stroke="#C9D6E6" stroke-width="5"><circle cx="34" cy="62" r="13"/><circle cx="96" cy="62" r="13"/></g>', s),
  gula: s => gb(90, 110, '<path d="M45 54v50" stroke="#8895AE" stroke-width="7" stroke-linecap="round"/><circle cx="45" cy="36" r="31" fill="#F26FA8" stroke="#A81C63" stroke-width="4"/><path d="M45 36q0-9 9-9 13 2 11 14-4 15-21 13-17-4-15-22 5-19 25-18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>', s),
  belon: s => gb(80, 120, '<path d="M40 76q-10 18 2 40" fill="none" stroke="#5B6680" stroke-width="4"/><ellipse cx="40" cy="40" rx="31" ry="36" fill="#FF9A3C" stroke="#B65200" stroke-width="4"/><path d="M34 76h12l-6-8z" fill="#B65200"/><path d="M24 30q4-12 14-13" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>', s),
  kotak: (s, t) => gb(120, 110, `<path d="M8 36L28 10h84L92 36z" fill="#E6B67E" stroke="#7A4A1A" stroke-width="3" stroke-linejoin="round"/><path d="M8 36h84v66H8z" fill="#C98A4B" stroke="#7A4A1A" stroke-width="3"/><path d="M92 36l20-26v64l-20 28z" fill="#A86C30" stroke="#7A4A1A" stroke-width="3" stroke-linejoin="round"/>${t ? '<path d="M44 23h34" stroke="#3A1F08" stroke-width="7" stroke-linecap="round"/>' : ''}${t > 1 ? '<circle cx="28" cy="58" r="11" fill="#FFD23F"/><circle cx="70" cy="58" r="11" fill="#5AB4F0"/><path d="M50 72l12 20H38z" fill="#F26FA8"/><path d="M14 94h72" stroke="#3FA84A" stroke-width="7"/><path d="M98 48l8-10v30l-8 10z" fill="#8E5BD0"/>' : ''}`, s)
};
const muka = (w, n) => `<div class="brg" style="flex-direction:row;gap:16px"><svg width="84" height="84" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="${w}" stroke="${DK}" stroke-width="2.5"/><circle cx="21" cy="26" r="4" fill="${DK}"/><circle cx="39" cy="26" r="4" fill="${DK}"/><path d="M18 37q12 12 24 0" stroke="${DK}" stroke-width="4" fill="none" stroke-linecap="round"/></svg><span class="hrg">${n}</span></div>`;
const wrn = w => `<span class="wrn" style="background:${w}"></span>`;
/* ==================== KOMPONEN BAB ==================== */
/* ciri wang: warna, nombor, nilai. V: satu atau dua wang (sen) */
function ciri(V, tamat) {
  const baris = v => { const k = kts(v), n = k ? v / 100 : v; return [['Warna', wrn(k ? WN[n] : n >= 20 ? EMS : PRK) + (k ? WNA[n] : n >= 20 ? 'emas' : 'perak'), k ? `Warna ${WNA[n]}.` : `Warna seperti ${n >= 20 ? 'emas' : 'perak'}.`], ['Nombor', k ? `${n} dan RM${n}` : n, 'Cari nombornya!'], ['Nilai', sb(v, !k), 'Sebut bersama-sama!']]; }, R = V.map(baris), s = V.length > 1;
  const kad = (v, i) => `<div class="cr ${s ? 'sml' : ''}" data-k="${i}">${R[i].map(r => `<div><i>${r[0]}</i><b>?</b></div>`).join('')}</div>`;
  belajar([() => { if (s) papar(`<div class="ss">${V.map((v, i) => `<div class="brg" style="gap:18px">${wg(v, 2.1)}${kad(v, i)}</div>`).join('')}</div>`); else dua(wg(V[0], 3.5), kad(V[0], 0), 560); },
    ...[0, 1, 2].map(j => () => { V.forEach((v, i) => { const b = P.querySelectorAll(`[data-k="${i}"] b`)[j]; b.innerHTML = `<span class="muncul">${R[i][j][1]}</span>`; }); cakap(j === 2 && tamat ? tamat : R[0][j][2]); })]);
}
/* beli barang: bilang satu demi satu, sebut, tulis */
function beli(g, a) {
  let e; const s = !kts(a[0]), k = s ? 1.5 : 1.35, l = n => e.querySelector('.bw').innerHTML = bil(a, n, k);
  belajar([() => { e = dua(g, '<div class="bw"></div><div class="lgk hs" style="gap:24px;min-height:92px"><span class="ucp">?</span><span class="tls">?</span></div>', 760); l(0); }, ...a.map((_, i) => () => { l(i + 1); cakap(Bsr(sbA(a.slice(0, i + 1))) + '.'); }),
    () => { e.querySelector('.ucp').innerHTML = `<span class="muncul">${sbA(a)}</span>`; cakap('Sebut nilainya!'); }, () => { e.querySelector('.tls').innerHTML = `<span class="muncul">${nl(a)}</span>`; cakap(s ? 'Tulis nombor, kemudian sen.' : 'RM ditulis huruf besar.'); }]);
}
/* asingkan: tekan gambar, kemudian kotak. X: [[kunci, gambar, label]], K: [[kunci, tajuk, warna]] */
function asing(X, K, o = {}) {
  let a = null, j = 0; papar(`<div class="pol">${kocok(X).map(([k, g, l]) => `<button type="button" class="kad itm" data-k="${k}" aria-label="${l}">${g}</button>`).join('')}</div>`);
  papar(`<div class="bks">${K.map(([k, t, w]) => `<button type="button" class="bk" data-k="${k}" style="--w:${w};width:${Math.min(560, (1200 - 20 * (K.length - 1)) / K.length)}px"><span>${t}</span><div></div></button>`).join('')}</div>`);
  klik('.itm', b => { P.querySelectorAll('.itm').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); cakap('Letak di kotak mana?'); });
  klik('.bk', b => { if (j === X.length) return; if (!a) return cakap('Pilih gambar dahulu.'); if (a.dataset.k !== b.dataset.k) { goyang(b); return silap(o.tip); } b.querySelector('div').insertAdjacentHTML('beforeend', `<span class="muncul">${a.innerHTML}</span>`); a.remove(); a = null; if (++j < X.length) return betul(); P.querySelector('.pol').remove(); if (o.r) papar(H(o.r)); siap(o.c); });
}
/* susun nilai kecil ke besar. Q: senarai wang ikut urutan betul */
function susun(Q, o = {}) {
  let q = 0; const ini = kini, w = papar('<div style="display:contents"></div>');
  const mula = () => { const U = Q[q], k = kts(U[0]) ? 1.6 : 2.2; let K = kocok(U), j = 0; if (K.every((x, i) => x === U[i])) K = [...U].reverse();
    w.innerHTML = `<div class="lgk sus" style="min-height:190px;gap:30px">${U.map(v => `<span class="ktk" style="width:${kts(v) ? 240 : 146}px;height:${kts(v) ? 128 : 146}px">?</span>`).join('')}</div><div class="baris">${K.map(v => `<button type="button" class="kad wn" data-n="${v}">${wg(v, k)}</button>`).join('')}</div>`;
    w.querySelectorAll('.wn').forEach(b => b.onclick = () => { if (+b.dataset.n !== U[j]) { goyang(b); return silap('Cari yang lebih kecil.'); } w.querySelector('.sus').children[j].outerHTML = `<div class="muncul">${brg(wg(U[j], k), tl(U[j], !kts(U[j])))}</div>`; b.style.visibility = 'hidden'; b.disabled = true; if (++j < U.length) return betul();
      w.lastElementChild.innerHTML = H('kecil → besar'); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap('Susun duit syiling pula.'); } }, 2200); } }); };
  mula();
}
/* bina nilai. Q: { v sasaran sen, t teks, N wang yang boleh ditekan, s jumlah dalam sen, lain: mesti berbeza daripada cara tadi, r: a => rumusan, c kata maskot } */
function bina(Q, o = {}) {
  let q = 0, ada = [], kunci = false, dulu = []; const ini = kini, w = papar('<div style="display:contents"></div>'), sama = a => [...a].sort((x, y) => x - y).join();
  const mula = () => { const { t, N, v } = Q[q]; ada = []; kunci = false; if (!Q[q].lain) dulu = []; w.innerHTML = `<div class="tny">${t}</div><div class="baris"><div class="kot lgk"></div><div class="jm"></div></div><div class="baris tls0">${N.map(n => `<button type="button" class="kad wn" data-n="${n}" aria-label="Tambah ${tl(n, !kts(n))}">${wg(n, kts(n) ? 1.15 : 1.5)}</button>`).join('')}<button type="button" class="bt" id="bt0" style="min-height:76px">Ambil balik</button></div>`; l();
    $('#bt0').onclick = () => { if (kunci || !ada.length) return; ada.pop(); ton(400); l(); };
    w.querySelectorAll('.wn').forEach(b => b.onclick = () => { if (kunci) return; const n = +b.dataset.n; if (jumW(ada) + n > v) { goyang(b); return silap('Terlebih! Guna yang kecil.'); } ada.push(n); ton(420 + ada.length * 35); l(); if (jumW(ada) < v) return cakap(Bsr(sbA(ada)) + '.');
      if (dulu.includes(sama(ada))) { silap('Sama! Cuba cara lain.'); kunci = true; return setTimeout(() => { if (kini === ini) { ada = []; kunci = false; l(); } }, 1400); }
      kunci = true; dulu.push(sama(ada)); w.querySelector('.tny').innerHTML = H(Q[q].r ? Q[q].r(ada) : `${keping(ada)} ialah ${nl(ada)}`); w.querySelector('.tls0').style.visibility = 'hidden'; if (++q === Q.length) { w.querySelector('.tls0').remove(); siap(o.c); } else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap(Q[q].c || 'Buat yang ini pula.'); } }, 2600); } }); };
  const l = () => { const k = kts(Q[q].N[0]) ? (ada.length > 4 ? .9 : 1.2) : ada.length > 14 ? .92 : 1.05; w.querySelector('.kot').innerHTML = ada.map(n => wg(n, k)).join(''); w.querySelector('.jm').textContent = ada.length ? nl(ada) : tl(0, !kts(Q[q].N[0])); };
  mula();
}
/* lengkapkan ayat. Q: { a: teks dengan {0} {1}, v sasaran, w: [wang petak 0, wang petak 1] , j: satu contoh jawapan } */
function lengkap(Q, o = {}) {
  let q = 0; const ini = kini, w = papar('<div style="display:contents"></div>');
  const mula = () => { const { a, v, w: W } = Q[q]; let i = 0; const J = [];
    w.innerHTML = `<div class="ayt">${a.replace(/\{(\d)\}/g, '<span class="ktk" data-p="$1">?</span>')}</div><div class="lgk gmb" style="min-height:120px;max-width:1160px"></div><div class="kkn">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => `<button type="button" class="bt" data-d="${x}">${x}</button>`).join('')}</div>`;
    const tanda = () => w.querySelectorAll('.ktk').forEach((k, z) => k.className = 'ktk' + (z < i ? ' isi' : z === i ? ' kini' : '')); tanda();
    w.querySelectorAll('.kkn button').forEach(b => b.onclick = () => { if (i >= W.length) return; const d = +b.dataset.d, baki = v - W.reduce((s, x, z) => s + (J[z] || 0) * x, 0), akhir = i === W.length - 1, sah = akhir ? d * W[i] === baki : d * W[i] < baki && (baki - d * W[i]) % W[i + 1] === 0 && (baki - d * W[i]) / W[i + 1] <= 10; if (!sah) { goyang(b); return silap('Bilang nilainya. Cuba lagi.'); }
      J[i] = d; w.querySelectorAll('.ktk')[i].textContent = d; w.querySelector('.gmb').insertAdjacentHTML('beforeend', ulangW(W[i], d).map(x => wg(x, kts(x) ? .95 : 1.25)).join('')); i++; tanda(); if (i < W.length) return betul('Betul! Satu petak lagi.');
      w.querySelector('.kkn').outerHTML = H(`${keping(W.flatMap((x, z) => ulangW(x, J[z])))} ialah ${tl(v, !kts(W[0]))}`); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap('Lengkapkan yang ini.'); } }, 2600); } }); };
  mula();
}
/* banding dua nilai. Q: [kiri, kanan, gambar kiri?, gambar kanan?] */
const FR = ['kurang daripada', 'sama dengan', 'lebih daripada'], bz = (a, b) => FR[Math.sign(jumW(a) - jumW(b)) + 1];
const panel = (a, g = '', k = 0) => `<div class="pnl" style="width:${a.length > 4 ? 390 : 350}px;min-height:${g ? 230 : 210}px;padding:12px;gap:10px">${g}${lgk(a, k || (kts(a[0]) ? a.length > 2 ? g ? .7 : .82 : 1 : a.length > 4 ? 1.4 : 1.45), 314)}<span class="hrg nl0">?</span></div>`;
function banding(Q, o = {}) {
  let q = 0; const ini = kini, w = papar('<div style="display:contents"></div>');
  const mula = () => { const [a, b, g, h] = Q[q], j = bz(a, b); let kunci = false; w.innerHTML = `<div class="ss" style="gap:24px">${panel(a, g)}<span class="ktk kini" style="width:310px;height:110px;font-size:36px">?</span>${panel(b, h)}</div><div class="baris">${FR.map(x => `<button type="button" class="kad" data-v="${x}" style="font-size:35px;width:340px;padding:16px 8px">${x}</button>`).join('')}</div>`;
    w.querySelectorAll('.kad').forEach(k => k.onclick = () => { if (kunci) return; if (k.dataset.v !== j) { goyang(k); return silap('Bilang kedua-duanya dahulu.'); } kunci = true; w.querySelector('.ktk').className = 'ktk isi'; w.querySelector('.ktk').textContent = j; w.querySelectorAll('.nl0').forEach((e, i) => e.textContent = nl(i ? b : a)); w.lastElementChild.innerHTML = H(`${nl(a)} <b style="color:${MR}">${j}</b> ${nl(b)}`); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap('Bandingkan yang ini.'); } }, 2500); } }); };
  mula();
}
/* banding, guru terangkan: nilai kiri, nilai kanan, dua ayat */
function terangB(a, b, g, h, c) {
  let e; const n = i => () => { e.querySelectorAll('.nl0')[i].textContent = nl(i ? b : a); cakap(Bsr(sbA(i ? b : a)) + '.'); }, y = (p, r) => () => { P.querySelector('.ay').insertAdjacentHTML('beforeend', `<div class="hasil">${nl(p)} <b style="color:${MR}">${bz(p, r)}</b> ${nl(r)}</div>`); cakap(c || 'Baca bersama-sama!'); };
  belajar([() => { e = papar(`<div class="ss" style="gap:90px">${panel(a, g, 0)}${panel(b, h, 0)}</div>`); papar('<div class="ay baris" style="min-height:66px;gap:26px"></div>'); }, n(0), n(1), y(a, b), ...(jumW(a) === jumW(b) ? [] : [y(b, a)])]);
}
/* ==================== SLAID ==================== */
const R1 = 100, R5 = 500, R10 = 1000, U = ulangW;
const A = {
/* 1 kenal wang kertas */
kSatu: { tj: 'Satu Ringgit', sp: '3.1.1', hlm: 56, c: 'Lihat wang kertas ini.', m() { ciri([R1]); } },
kLima: { tj: 'Lima Ringgit', sp: '3.1.1', hlm: 56, c: 'Apa warnanya?', m() { ciri([R5]); } },
kSepuluh: { tj: 'Sepuluh Ringgit', sp: '3.1.1', hlm: 57, c: 'Ada nombor apa?', m() { ciri([R10], 'RM: simbol mata wang Malaysia.'); } },
kWarna: { tj: 'Teka Warna', sp: '3.1.1', hlm: 56, c: 'Nombornya hilang! Wang apa?', m() { const q = n => ({ g: `<svg class="gb" width="420" height="224" viewBox="0 0 150 80" aria-hidden="true"><rect x="2" y="2" width="146" height="76" rx="10" fill="${WN[n]}"/><rect x="8" y="8" width="134" height="64" rx="6" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><circle cx="75" cy="40" r="31" fill="#fff"/>${teks(75, 56, '?', 45)}</svg>`, t: `Warna ${WNA[n]}`, p: ['RM1', 'RM5', 'RM10'], j: 'RM' + n, r: `RM${n} warna ${WNA[n]}`, tip: 'Ingat warnanya.' }); pilih([q(5), q(10), q(1)], { sisi: 1, w: 600 }); } },
kPadan: { tj: 'Padankan Wang', sp: '3.1.1', hlm: 57, c: 'Tekan wang, kemudian nilai.', m() { padan([R5, R1, R10].map(v => [v, nota(v / 100, 1.45), sb(v)])); } },
kCuba: { tj: 'Cuba Ini', sp: '3.1.1', hlm: 57, c: 'Ceritakan ciri wang ini.', m() { bukaKad([R5, R10, R1].map(v => [nota(v / 100, 1.7), `<span style="font-size:34px;line-height:1.3;display:block">warna ${WNA[v / 100]}<br>${v / 100} dan RM${v / 100}<br><span style="color:${MR}">${sb(v)}</span></span>`])); P.querySelectorAll('.sebut').forEach(b => b.style.cssText = 'width:330px;min-height:320px;padding:16px'); } },
ingat1: { tj: 'Ingat!', sp: '3.1.1', hlm: 57, c: 'Baca bersama-sama.', m() { ingat([1, 5, 10].map(n => `${nota(n, 1.2)} <span>RM${n}</span> <mark>${kataTeks(n)} ringgit</mark>`)); } },
/* 2 kenal duit syiling */
sPerak: { tj: 'Syiling Perak', sp: '3.1.1', hlm: 58, c: 'Lihat dua syiling ini.', m() { ciri([5, 10]); } },
sEmas: { tj: 'Syiling Emas', sp: '3.1.1', hlm: 58, c: 'Apa warnanya?', m() { ciri([20, 50]); } },
sAsing: { tj: 'Perak atau Emas?', sp: '3.1.1', hlm: 58, c: 'Tekan syiling, kemudian kotak.', m() { asing([5, 10, 20, 50, 10, 50, 5, 20].map(v => [v >= 20 ? 'emas' : 'perak', syil(v, 1.35), `${v} sen`]), [['perak', wrn(PRK) + 'perak', '#C4D0E4'], ['emas', wrn(EMS) + 'emas', '#FFE9A0']], { tip: 'Lihat warnanya.', r: 'Perak: 5 sen, 10 sen. Emas: 20 sen, 50 sen.', c: 'Pandai asingkan!' }); } },
sPadan: { tj: 'Padankan Nilai', sp: '3.1.1', hlm: 58, c: 'Tekan wang, kemudian nilai.', m() { padan([10, R1, 50, R10].map(v => [v, kts(v) ? nota(v / 100, 1.3) : syil(v, 1.8), tl(v, !kts(v))])); } },
sBeza: { tj: 'Cuba Ini', sp: '3.1.1', hlm: 59, c: 'Apakah beza duit ini?', m() { papar(`<div class="baris" style="gap:34px">${[5, 10, 20, 50].map(v => syil(v, 2.2)).join('')}</div>`); bukaKad([['Warna?', 'perak dan emas'], ['Nombor?', '5, 10, 20, 50'], ['Nilai?', 'tidak sama']].map(([a, b]) => [a, `<span style="font-size:32px;color:${MR}">${b}</span>`])); P.querySelectorAll('.sebut').forEach(b => b.style.cssText = 'width:310px;min-height:170px'); } },
sTeka: { tj: 'Teka Wang', sp: '3.1.1', hlm: 59, c: 'Dengar. Wang apa?', m() { const p = [R5, R10, 50, 10], q = (w, n, j) => ({ t: `Warna ${w}. Ada nombor ${n}.`, p, j, r: `${tl(j, !kts(j))}!`, tip: 'Semak warna dan nombor.' }); pilih([q('seperti perak', 10, 10), q('seperti emas', 50, 50), q('hijau', 5, R5), q('merah', 10, R10)], { lukis: v => kts(v) ? nota(v / 100, 1.35) : syil(v, 1.75) }); } },
ingat2: { tj: 'Ingat!', sp: '3.1.1', hlm: 58, c: 'Baca bersama-sama.', m() { ingat([`${syil(5, 1.3)}${syil(10, 1.3)} <mark>perak</mark> <span>5 sen, 10 sen</span>`, `${syil(20, 1.3)}${syil(50, 1.3)} <mark>emas</mark> <span>20 sen, 50 sen</span>`]); } },
/* 3 nilai wang */
nLemak: { tj: 'Beli Nasi Lemak', sp: '3.2.1', hlm: 60, c: 'Mari bilang wang ini.', m() { beli(G.lemak(2), [R1, R1]); } },
nAyam: { tj: 'Beli Nasi Ayam', sp: '3.2.1', hlm: 61, c: 'Mula dengan RM5.', m() { beli(G.ayam(2), [R5, R1]); } },
nKaripap: { tj: 'Beli Karipap', sp: '3.2.1', hlm: 61, c: 'Bilang sepuluh-sepuluh.', m() { beli(G.karipap(2), U(10, 5)); } },
nPilih: { tj: 'Berapa Nilainya?', sp: '3.2.1', hlm: 61, c: 'Bilang. Kemudian pilih.', m() { const q = (a, p) => ({ g: lgk(a, kts(a[0]) ? 1.5 : 2.1, 520), t: 'Berapa?', p, j: nl(a), r: `${nl(a)}: ${sbA(a)}`, tip: 'Mula dengan nilai besar.' }); pilih([q([10, 10], ['10 sen', '20 sen', '2 sen']), q([R5, R1, R1], ['RM3', 'RM6', 'RM7']), q([50, 20, 10, 5], ['75 sen', '80 sen', '85 sen'])], { sisi: 1, w: 640 }); } },
nSusun: { tj: 'Susun Nilai', sp: '3.2.1', hlm: 62, c: 'Tekan paling kecil dahulu.', m() { susun([[R1, R5, R10], [5, 10, 20, 50]], { c: 'Sebut dari kecil!' }); } },
nPensel: { tj: '50 sen dan RM5', sp: '3.2.1', hlm: 62, c: 'Dapat beli berapa pensel?', m() {
  const L = (v, n) => () => { P.querySelector(`[data-v="${v}"] .ps`).innerHTML = Array.from({ length: n }, (_, i) => pil(i, 112)).join(''); P.querySelector(`[data-v="${v}"] .hrg`).textContent = `${n} pensel`; cakap(`${tl(v, !kts(v))}: ${n} pensel.`); };
  belajar([() => papar(`<div class="ss" style="gap:60px">${[50, R5].map(v => `<div class="pnl" data-v="${v}" style="width:440px;height:304px;gap:8px">${kts(v) ? nota(5, 1) : syil(v, 1.25)}<div class="ps lgk" style="width:400px;min-height:120px;gap:2px 10px"></div><span class="hrg">?</span></div>`).join('')}</div>`), L(50, 1), L(R5, 10), () => { papar(H(`50 sen <b style="color:${MR}">lebih kecil daripada</b> RM5`)); cakap('Syiling lebih kecil nilainya.'); }]);
} },
nKecil: { tj: 'Mana Lebih Kecil?', sp: '3.2.1', hlm: 62, c: 'Tekan nilai lebih kecil.', m() { const q = (a, b) => ({ t: 'Mana lebih kecil?', p: [a, b], j: Math.min(a, b), r: `${tl(Math.min(a, b), 1)} lebih kecil daripada ${tl(Math.max(a, b))}`, tip: 'Syiling atau wang kertas?' }); pilih([q(10, R1), q(R10, 10), q(R5, 20)], { lukis: v => `<span style="display:grid;place-items:center;width:330px;height:190px">${kts(v) ? nota(v / 100, 2) : syil(v, 2.4)}</span>`, c: 'Syiling lebih kecil nilainya.' }); } },
ingat3: { tj: 'Ingat!', sp: '3.2.1', hlm: 62, c: 'Baca bersama-sama.', m() { ingat([`${nota(1, 1)}${nota(1, 1)} <span>dua ringgit</span> <mark>RM2</mark>`, `${syil(10, 1.1)}${syil(10, 1.1)} <span>dua puluh sen</span> <mark>20 sen</mark>`, `<span>50 sen <mark>lebih kecil daripada</mark> RM5</span>`]); } },
/* 4 bina nilai wang */
bSeratus: { tj: 'RM1 dan 100 sen', sp: '3.2.1', hlm: 63, c: 'RM1 ialah berapa sen?', m() {
  const X = [U(50, 2), U(20, 5), [50, 20, 20, 10]]; let e; const u = (i, n) => () => { e.innerHTML = bil(X[i], n, 1.7); cakap(n ? 'Cukup seratus sen!' : ['Guna 50 sen.', 'Guna 20 sen.', 'Guna campur-campur.'][i]); };
  belajar([() => { papar(`<div class="baris" style="gap:24px">${nota(1, 1.6)}<span class="tny">= <span class="sr">?</span></span></div>`); e = papar('<div style="min-height:210px;display:grid;place-items:center"></div>'); u(0, 0)(); }, u(0, 2), u(1, 0), u(1, 5), u(2, 0), u(2, 4), () => { P.querySelector('.sr').textContent = '100 sen'; e.innerHTML = `<div style="display:grid;gap:12px" class="muncul">${X.map(a => `<div class="baris" style="gap:18px">${lgk(a, 1.05)}<span class="hrg">100 sen</span></div>`).join('')}</div>`; cakap('Nilai RM1 sama 100 sen.'); }]);
} },
bCukup: { tj: 'Buat 100 sen', sp: '3.2.1', hlm: 63, c: 'Tekan sampai cukup RM1.', m() { const r = a => `${keping(a)} = RM1`, t = n => `<span style="display:flex;align-items:center;gap:16px;justify-content:center">${nota(1, .95)} = 100 sen</span>`; bina([{ v: 100, t: t(), N: [20], r }, { v: 100, t: t(), N: [10], r, c: 'Guna 10 sen pula.' }, { v: 100, t: t(), N: [50, 20, 10, 5], r, c: 'Guna mana-mana syiling.' }]); } },
bLapan: { tj: 'Dua Cara RM8', sp: '3.2.1', hlm: 64, c: 'Harganya RM8. Bayar bagaimana?', m() {
  const X = [U(R1, 8), [R5, R1, R1, R1]]; const l = i => () => { P.querySelectorAll('.pnl')[i].innerHTML = `${lgk(X[i], .82)}<span class="hasil" style="font-size:32px;padding:4px 20px">${keping(X[i])}</span>`; cakap(`Bilang sampai RM8.`); };
  belajar([() => dua(G.papan(2.2, 'RM8'), [220, 146].map(h => `<div class="pnl" style="width:640px;height:${h}px;padding:8px;gap:8px">?</div>`).join(''), 700), l(0), l(1), () => cakap('Nilainya sama. RM8!')]);
} },
bEnam: { tj: 'Buat Nilai Ringgit', sp: '3.2.1', hlm: 64, c: 'Tekan wang sampai RM6.', m() { bina([{ v: 600, t: 'Buat RM6', N: [R5, R1] }, { v: 600, t: 'Buat RM6. Cara lain!', N: [R5, R1], lain: 1, c: 'Ada cara lain?' }, { v: R10, t: 'Buat RM10', N: [R5, R1] }], { c: 'Ada cara lain lagi?' }); } },
bBiskut: { tj: 'Tiga Cara 65 sen', sp: '3.2.1', hlm: 65, c: 'Biskut ini 65 sen.', m() {
  const X = [[...U(10, 6), 5], [50, 10, 5], [20, 20, 20, 5]]; const l = (a, i) => () => { P.querySelectorAll('.pnl')[i].innerHTML = `${lgk(a, .95)}<span class="hasil" style="font-size:28px;white-space:nowrap;padding:2px 14px">${keping(a)}</span>`; cakap('Bilang sampai 65 sen.'); };
  belajar([() => { dua(brg(G.biskut(2), '65 sen'), X.map(() => '<div class="pnl" style="width:760px;height:128px;padding:4px;gap:4px">?</div>').join(''), 780); P.querySelector('.kn').style.gap = '10px'; }, ...X.map(l), () => cakap('Semua cara 65 sen!')]);
} },
bLima: { tj: 'Buat 35 sen', sp: '3.2.1', hlm: 65, c: 'Tekan syiling sampai cukup.', m() { const N = [20, 10, 5]; bina([{ v: 35, t: 'Buat 35 sen', N }, { v: 35, t: 'Buat 35 sen. Cara lain!', N, lain: 1, c: 'Ada cara lain?' }, { v: 35, t: 'Satu cara lagi!', N, lain: 1, c: 'Cuba satu cara lagi.' }], { c: 'Hebat! Tiga cara.' }); } },
bCuba: { tj: 'Cuba Ini', sp: '3.2.1', hlm: 65, c: 'Berapa keping?', m() { lengkap([{ a: `{0} keping ${nota(1, 1)} ialah RM4`, v: 400, w: [R1] }, { a: `{0} keping ${nota(5, 1)} dan {1} keping ${nota(1, 1)} ialah RM9`, v: 900, w: [R5, R1] }, { a: `{0} keping ${syil(50, 1.2)} dan {1} keping ${syil(10, 1.2)} ialah 70 sen`, v: 70, w: [50, 10] }, { a: `85 sen ialah {0} keping ${syil(20, 1.2)} dan {1} keping ${syil(5, 1.2)}`, v: 85, w: [20, 5] }]); } },
ingat4: { tj: 'Ingat!', sp: '3.2.1', hlm: 63, c: 'Baca bersama-sama.', m() { ingat([`${nota(1, 1.1)} <span>sama dengan</span> <mark>100 sen</mark>`, `<span class="lgk">${[R5, R1].map(v => wg(v, 1)).join('')}</span> <span>ialah</span> <mark>RM6</mark>`, 'Satu nilai, <mark>banyak cara</mark>']); } },
/* 5 tukar nilai wang */
tNanas: { tj: 'Tukar RM5', sp: '3.2.2', hlm: 66, c: 'Nanas ini RM5.', m() { tukarT(G.nanas(.66), R5, [U(R1, 5)]); } },
tAnggur: { tj: 'Tukar RM10', sp: '3.2.2', hlm: 67, c: 'Anggur ini RM10.', m() { tukarT(G.anggur(.8), R10, [[R5, R5], [R5, ...U(R1, 5)]]); } },
tPisang: { tj: 'Tukar 50 sen', sp: '3.2.2', hlm: 68, c: 'Pisang ini 50 sen.', m() { tukarT(G.pisang(1), 50, [U(10, 5), [20, 20, 10], [20, 20, 5, 5]]); } },
tMesin: { tj: 'Jom Tukar Wang', sp: '3.2.2', hlm: 67, c: 'Guna RM1 sahaja.', m() { bina([tk(R5, [R1]), tk(R10, [R5], 'Guna RM5 sahaja.'), tk(R10, [R5, R1], 'Guna RM5 dan RM1.', 1), tk(50, [20, 10], 'Guna syiling pula.')]); } },
tCuba: { tj: 'Cuba Ini', sp: '3.2.2', hlm: 68, c: 'Berapa keping 5 sen?', m() { bina([tk(50, [5]), tk(20, [10, 5], 'Tukar 20 sen pula.'), tk(20, [10, 5], 'Ada cara lain?', 1)], { c: 'Nilainya tetap sama!' }); } },
tPadan: { tj: 'Cari Sama Nilai', sp: '3.2.2', hlm: 68, c: 'Tekan atas, kemudian bawah.', m() { padan([[R5, U(R1, 5)], [R10, U(R5, 2)], [50, U(10, 5)], [20, U(5, 4)]].map(([v, a]) => { if (jumW(a) !== v) throw Error('nilai'); return [v, wg(v, kts(v) ? 1.2 : 1.5), `<span class="lgk" style="gap:4px">${a.map(x => wg(x, kts(x) ? a.length > 2 ? .5 : .7 : .78)).join('')}</span>`]; })); } },
ingat5: { tj: 'Ingat!', sp: '3.2.2', hlm: 67, c: 'Baca bersama-sama.', m() { ingat([`${nota(5, 1)} <span>sama dengan</span> <mark>5 keping RM1</mark>`, `${nota(10, 1)} <span>sama dengan</span> <mark>2 keping RM5</mark>`, `${syil(50, 1.2)} <span>sama dengan</span> <mark>5 keping 10 sen</mark>`]); } },
/* 6 banding nilai wang */
dKertas: { tj: 'RM2 dan RM10', sp: '3.2.3', hlm: 69, c: 'Siapa ada lebih?', m() { terangB(U(R1, 2), U(R5, 2), muka('#FF9FBF', 'Mei'), muka('#8FC7F5', 'Raju')); } },
dHarga: { tj: 'Banding Harga', sp: '3.2.3', hlm: 70, c: 'Kek atau makaroni keju?', m() { terangB([R5], [R10], G.kek(1.15), G.mi(1.05)); } },
dSama: { tj: 'Sama Nilai', sp: '3.2.3', hlm: 70, c: 'Bilang kiri dan kanan.', m() { terangB(U(R1, 6), [R5, R1], '', '', 'Nilainya sama!'); } },
dKertas2: { tj: 'Banding Wang Kertas', sp: '3.2.3', hlm: 70, c: 'Bilang. Kemudian pilih.', m() { banding([[[R10], [R5, R1, R1]], [U(R1, 4), [R5]], [[R5, R5], [R10]]]); } },
dSyiling: { tj: 'Banding Duit Syiling', sp: '3.2.3', hlm: 71, c: 'Bilang. Kemudian pilih.', m() { banding([[[10, 10], [20, 20]], [[50, 10], [10, 10, 5, 5]], [[20, 20, 20, 10, 10, 10], [50, 20, 20]]]); } },
dCuba: { tj: 'Cuba Ini', sp: '3.2.3', hlm: 71, c: 'Bandingkan harga.', m() { const b = (g, v, s) => brg(g, tl(v, s)), q = (g, x, y, s) => ({ g: `<div class="baris" style="gap:110px;align-items:flex-end">${g}</div>`, t: `${tl(x, s)} <span class="ktk">?</span> ${tl(y, s)}`, p: FR, j: bz([x], [y]), r: `${tl(x, s)} ${bz([x], [y])} ${tl(y, s)}`, tip: 'Nombor mana lebih besar?' }); pilih([q(b(G.pembaris(1.7), 80, 1) + b(G.pengasah(1.4), 30, 1), 80, 30, 1), q(b(G.buku(1.35, '#3C8DDB', '1'), 600) + b(G.warna(1.35), 900), 600, 900)]); } },
ingat6: { tj: 'Ingat!', sp: '3.2.3', hlm: 70, c: 'Baca bersama-sama.', m() { ingat(['<span>RM2 <mark>kurang daripada</mark> RM10</span>', '<span>RM10 <mark>lebih daripada</mark> RM2</span>', '<span>5 keping RM1 <mark>sama dengan</mark> RM5</span>']); } },
/* 7 cerita wang */
cKaripap: { tj: 'Raju Beli Karipap', sp: '3.2.1', hlm: 61, c: 'Harga 70 sen. Bayar!', m() { bina([{ v: 70, t: `<span style="display:flex;align-items:center;gap:20px;justify-content:center">${G.karipap(.62)} 70 sen</span>`, N: [50, 20, 10] }, { v: 70, t: `<span style="display:flex;align-items:center;gap:20px;justify-content:center">${G.karipap(.62)} Cara lain!</span>`, N: [50, 20, 10], lain: 1, c: 'Bayar cara lain pula.' }], { c: 'Terima kasih!' }); } },
cBuku: { tj: 'Buku A dan B', sp: '3.2.3', hlm: 71, c: 'Harga mana kurang?', m() { terangB([R5], [R5, R1, R1, R1], G.buku(.8, '#F26FA8', 'A'), G.buku(.8, '#3FA84A', 'B'), 'Harga A kurang daripada B.'); } },
cLim: { tj: 'Lim dan Ravi', sp: '3.2.3', hlm: 71, c: 'Bilang duit mereka.', m() { const L = [50, 10], V = [20, 10, 10]; pilih([{ g: `<div class="ss" style="gap:70px">${[['#FFC27A', 'Lim', L], ['#9FD9A0', 'Ravi', V]].map(([w, n, a]) => `<div class="pnl" style="width:420px;padding:12px">${muka(w, n)}${lgk(a, 1.25)}</div>`).join('')}</div>`, t: 'Siapa ada lebih?', p: ['Lim', 'Ravi'], j: jumW(L) > jumW(V) ? 'Lim' : 'Ravi', r: `${nl(L)} ${bz(L, V)} ${nl(V)}`, tip: 'Bilang dahulu.' }], { c: 'Lim ada lebih.' }); } },
cPerlu: { tj: 'Perlu atau Mahu?', sp: '3.2.1', hlm: 72, c: 'Mana perlu dibeli dahulu?', m() { const X = [['p', G.ayam(.85), 'makanan'], ['m', G.kereta(.95), 'kereta mainan'], ['p', G.air(.95), 'air'], ['m', G.gula(.88), 'gula-gula'], ['p', G.baju(.98), 'baju sekolah'], ['m', G.belon(.8), 'belon']]; asing(X, [['p', 'Keperluan', '#C9F2C2'], ['m', 'Kehendak', '#FFD9E6']], { tip: 'Perlu atau mahu sahaja?', r: 'Beli keperluan dahulu', c: 'Bijak berbelanja!' }); } },
cSimpan: { tj: 'Simpan RM1', sp: '3.2.1', hlm: 72, c: 'Tekan RM1 untuk simpan.', m() { const e = dua(`<div class="tb">${G.tabung(2.6, 3)}</div>`, `<div class="tny" style="font-size:42px">Emak beri RM5</div><div class="lgk" style="width:520px;min-height:180px">${U(0, 5).map(() => `<button type="button" class="kad wn" style="padding:8px" aria-label="Simpan RM1">${nota(1, .95)}</button>`).join('')}</div>`, 560); let k = false; klik('.wn', b => { if (k) return; k = true; b.remove(); e.querySelector('.tb').insertAdjacentHTML('beforeend', `<div class="muncul" style="display:grid;place-items:center;margin-top:-150px;position:relative">${nota(1, .95)}</div>`); e.querySelector('.tb').style.height = '312px'; e.querySelector('.tny').innerHTML = H(`Simpan RM1, tinggal RM${P.querySelectorAll('.wn').length}`); siap('Bagus! Rajin menabung.'); }); } },
cTabung: { tj: 'Tabung Kreatif', sp: '3.2.1', hlm: 72, c: 'Jom buat tabung!', m() {
  const X = [[G.kotak(1.35), 'Ambil kotak', '#FFE9C9'], [G.kotak(1.35, 1), 'Tebuk lubang', '#CFE4FF'], [G.kotak(1.35, 2), 'Hias', '#FFD9E6']]; const k = i => () => { P.querySelector('.bks').insertAdjacentHTML('beforeend', `<div class="bk lkh muncul" style="--w:${X[i][2]}"><div>${X[i][0]}</div><span>${i + 1}. ${X[i][1]}</span></div>`); cakap(['Guna kotak terpakai.', 'Minta orang dewasa tolong.', 'Hias ikut suka hati!'][i]); };
  belajar([() => { papar('<div class="bks"></div>'); k(0)(); cakap('Jom buat tabung!'); }, k(1), k(2), () => { papar(`<table class="jd muncul"><tr>${['Hari', 'Dapat', 'Simpan', 'Belanja'].map(t => `<th>${t}</th>`).join('')}</tr><tr>${['Isnin', 'RM5', 'RM1', 'RM4'].map(t => `<td>${t}</td>`).join('')}</tr></table>`); cakap('4. Catat wang setiap hari.'); }]);
} },
ingat7: { tj: 'Ingat!', sp: '3.2.1', hlm: 72, c: 'Baca bersama-sama.', m() { ingat([`<span>Beli <mark>keperluan</mark> dahulu</span>`, `${G.tabung(.62)} <span>Rajin <mark>menabung</mark></span>`]); } }
};
/* ---------- tukar: guru tunjuk ---------- */
function tukarT(g, v, X) {
  let e; const s = !kts(v), AP = '<svg class="gb" width="42" height="35" viewBox="0 0 60 50" aria-hidden="true"><path d="M22 2h16v22h16L30 48 6 24h16z" fill="#23304A"/></svg>';
  const pj = X.length > 1, besar = X.map(a => () => { e.innerHTML = bil(a, 0, s ? 1.3 : a.length > 5 ? .95 : 1.05); cakap(['Tukar dengan nilai sama.', 'Ada cara lain.', 'Satu cara lagi.'][X.indexOf(a)]); }), kira = X.map(a => () => { e.innerHTML = bil(a, a.length, s ? 1.3 : a.length > 5 ? .95 : 1.05) + `<div class="muncul" style="margin-top:6px">${H(`1 keping ${tl(v, s)} sama dengan ${keping(a)}`)}</div>`; cakap('Bilang bersama-sama!'); });
  belajar([() => { papar(`<div class="baris" style="gap:34px">${g}${wg(v, s ? 1.25 : 1.1)}</div>`); papar(AP); e = papar('<div style="min-height:210px;display:grid;place-items:center;align-content:center"></div>'); besar[0](); cakap(A[SUB[sub].s[no]].c); }, kira[0], ...X.slice(1).flatMap((_, i) => [besar[i + 1], kira[i + 1]])]);
}
function tk(v, N, c, lain) { const s = !kts(v); return { v, N, c, lain, t: `<span style="display:flex;align-items:center;gap:20px;justify-content:center">Tukar ${wg(v, s ? 1.05 : .95)}</span>`, r: a => `1 keping ${tl(v, s)} sama dengan ${keping(a)}` }; }
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kenal Wang Kertas', w: '#8FD8F7', i: nota(5, .72), s: ['kSatu', 'kLima', 'kSepuluh', 'kWarna', 'kPadan', 'kCuba', 'ingat1'] },
  { nama: 'Kenal Duit Syiling', w: '#FFE08A', i: `<span class="lgk">${syil(10, .8)}${syil(50, .8)}</span>`, s: ['sPerak', 'sEmas', 'sAsing', 'sPadan', 'sBeza', 'sTeka', 'ingat2'] },
  { nama: 'Nilai Wang', w: '#FFC4D6', i: 'RM2', s: ['nLemak', 'nAyam', 'nKaripap', 'nPilih', 'nSusun', 'nPensel', 'nKecil', 'ingat3'] },
  { nama: 'Bina Nilai Wang', w: '#BFE8A8', i: '<span style="font-size:.8em">100 sen</span>', s: ['bSeratus', 'bCukup', 'bLapan', 'bEnam', 'bBiskut', 'bLima', 'bCuba', 'ingat4'] },
  { nama: 'Tukar Nilai Wang', w: '#FFD98A', i: `<span class="lgk" style="flex-wrap:nowrap;gap:6px">${nota(10, .4)}<svg width="34" height="24" viewBox="0 0 34 24" aria-hidden="true"><path d="M2 8h20V1l11 11-11 11v-7H2z" fill="#23304A"/></svg>${nota(5, .4)}${nota(5, .4)}</span>`, s: ['tNanas', 'tAnggur', 'tPisang', 'tMesin', 'tCuba', 'tPadan', 'ingat5'] },
  { nama: 'Banding Nilai Wang', w: '#BFD9FF', i: `<span class="lgk" style="gap:26px">${syil(20, .8)}${nota(10, .6)}</span>`, s: ['dKertas', 'dHarga', 'dSama', 'dKertas2', 'dSyiling', 'dCuba', 'ingat6'] },
  { nama: 'Cerita Wang', w: '#E3CCFF', i: G.tabung(.45), s: ['cKaripap', 'cBuku', 'cLim', 'cPerlu', 'cSimpan', 'cTabung', 'ingat7'] }
];
mulaNota();
