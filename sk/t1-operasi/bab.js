'use strict';
/* Tahun 1 (KP2027) · Bab 2: Operasi Asas. Buku teks hlm 31–54.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. Tambah dan tolak hingga 30 sahaja. */
const BAB = { label: 'Tahun 1 · Bab 2', tajuk: 'Operasi Asas' };
/* ==================== ENJIN BENTUK LAZIM (dari t2-operasi) ==================== */
let _id = 0;
const N0 = h => `<span class="nw">${h}</span>`;
const tmp = (c, n) => TMP[4 - n + c] || 'puluh ribu', kls = (c, n) => KLS[4 - n + c] || '';
const T = (c, n) => `<span class="${kls(c, n)}">${tmp(c, n)}</span>`;
// grid nilai tempat. baris: [{d: digit, s: simbol, g: garis di atas}]
function petak(id, n, baris, { m = 1, kpl = true, c = 88, h = 64 } = {}) {
  const D = baris.map(b => String(b.d ?? '').padStart(n, ' '));
  return `<div class="lz" id="${id}" style="--m:${m};--c:${c}px;--h:${h}px"><div class="lk tn">${kpl ? '<small></small>' : ''}<div class="td"></div>${baris.map(b => `<b class="${b.g ? 'g' : ''}">${b.s || '&nbsp;'}</b>`).join('')}</div>${Array.from({ length: n }, (_, i) => `<div class="lk ${kls(i, n)}">${kpl ? `<small>${tmp(i, n)}</small>` : ''}<div class="td" data-t="${i}"></div>${baris.map((b, r) => `<b class="${b.g ? 'g' : ''}" data-r="${r}" data-c="${i}">${D[r][i] === ' ' ? '&nbsp;' : D[r][i]}</b>`).join('')}</div>`).join('')}</div>`;
}
function Lazim(op, N, o = {}) {
  const id = 'lz' + ++_id, hasil = op === '+' ? N.reduce((a, b) => a + b) : op === '−' ? N[0] - N[1] : N[0] * N[1];
  const n = Math.max(...[hasil, ...N].map(x => String(x).length)), cari = o.cari ?? N.length, ev = [];
  const dg = x => { const s = String(x); return Array.from({ length: n }, (_, i) => i < n - s.length ? null : +s[i - n + s.length]); };
  const D = N.map(dg), R = dg(hasil), sasar = o.cari === undefined ? R : D[cari];
  if (op === '−') {
    const k = D[0].map(x => x || 0);
    for (let c = n - 1; c >= 0; c--) {
      if (sasar[c] === null) break; const b = D[1][c] || 0;
      while (k[c] < b) { let i = c - 1; while (!k[i]) i--; k[i]--; k[i + 1] += 10; ev.push({ j: 'tukar', c, dari: i, a: k[i], b: k[i + 1], kata: `Tukar 1 ${tmp(i, n)} kepada 10 ${tmp(i + 1, n)}.` }); }
      ev.push({ j: 'isi', c, v: sasar[c], kata: `${k[c]} − ${b} = ${k[c] - b} ${T(c, n)}`, tip: o.cari === undefined ? `${k[c]} tolak ${b}?` : `${k[c]} tolak berapa jadi ${R[c] || 0}?` });
    }
  } else {
    let bawa = 0;
    for (let c = n - 1; c >= 0; c--) {
      if (sasar[c] === null) break;
      const X = op === '+' ? D.map(d => d[c]).filter(x => x !== null) : [], m = D[0][c], lama = bawa;
      const j = op === '+' ? X.reduce((a, b) => a + b, 0) + bawa : (m === null ? 0 : m * N[1]) + bawa;
      bawa = Math.floor(j / 10);
      const kira = op === '+' ? (lama ? [lama, ...X] : X).join(' + ') : m === null ? '' : `${N[1]} × ${m}${lama ? ' + ' + lama : ''}`;
      const sm = kira && kira !== String(j) ? `${kira} = ${j}` : j;
      ev.push({ j: 'isi', c, v: sasar[c], bawa, kata: `${sm} ${T(c, n)}${bawa ? ` = ${bawa} ${T(c - 1, n)} ${j % 10} ${T(c, n)}` : ''}`, tip: o.cari === undefined ? `${kira || lama} = ?` : `${X[0] + lama} tambah berapa jadi ${j}?` });
    }
  }
  const tukar = ev.filter(e => e.j === 'tukar'), sus = Array(n).fill(0); tukar.forEach(e => { sus[e.dari]++; sus[e.c === e.dari + 1 ? e.c : e.dari + 1]++; });
  const m = op === '−' ? Math.max(...sus) : ev.some(e => e.bawa) ? 1 : 0;
  const html = petak(id, n, [...N.map((x, i) => ({ d: i === cari ? '' : x, s: i === N.length - 1 ? op : '' })), { d: o.cari === undefined ? '' : hasil, g: true }], { m, ...o });
  const el = q => document.querySelector(`#${id} ${q}`), sel = c => el(`[data-r="${cari}"][data-c="${c}"]`);
  const tanda = (c, v) => { const t = el(`[data-t="${c}"]`), atas = t.lastElementChild || el(`[data-r="0"][data-c="${c}"]`); if (op === '−') atas.classList.add('x'); t.insertAdjacentHTML('beforeend', `<span class="muncul">${v}</span>`); };
  return { html, ev, hasil, n, sel, sorok() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = 'hidden'); }, buka() { document.querySelectorAll(`#${id} [data-r="0"]`).forEach(b => b.style.visibility = ''); },
    buat(e) { if (e.j === 'tukar') { tanda(e.dari, e.a); tanda(e.dari + 1, e.b); } else { const s = sel(e.c); s.innerHTML = `<span class="muncul">${e.v}</span>`; s.style.display = ''; if (e.bawa) tanda(e.c - 1, e.bawa); } } };
}
/* murid mengira di depan: isi digit dari sa dengan pad nombor. Soalan: {a: ayat, L: () => [kiraan...]} */
function cubaKira(S) {
  let q = 0; const ini = kini, w = papar('<div class="cuba"></div>');
  const mula = () => {
    const { a, L: buat, u = '' } = S[q], L = buat(), adaTolak = L.some(l => l.ev.some(e => e.j === 'tukar')); let l = 0, e = 0, sudah = false;
    w.innerHTML = `<div class="tny nw">${a.replace('?', '<span class="lb jw" style="min-height:0;min-width:84px;background:#FFE27A">?</span>')}</div><div class="kerja">${L.map(x => x.html).join('')}<div class="pdk">${[7, 8, 9, 4, 5, 6, 1, 2, 3, 0].map(x => `<button type="button" class="kad" data-v="${x}"${x || adaTolak ? '' : ' style="grid-column:2"'}>${x}</button>`).join('')}${adaTolak ? '<button type="button" class="kad lbr" data-v="tukar">Tukar</button>' : ''}</div></div>`;
    L.slice(1).forEach(x => x.sorok());
    const tanda = on => { const E = L[l].ev.slice(e).find(z => z.j === 'isi'), s = E && L[l].sel(E.c); if (!s) return; if (s.tagName === 'rect') s.setAttribute('fill', on ? '#FFE27A' : 'none'); else s.classList.toggle('kini', on); };
    const maju1 = () => { tanda(false); L[l].buat(L[l].ev[e++]); while (L[l].ev[e] && L[l].ev[e].j === 'turun') L[l].buat(L[l].ev[e++]);
      if (e === L[l].ev.length) { if (++l === L.length) { sudah = true; w.querySelector('.jw').innerHTML = S[q].j ? S[q].j : L[l - 1].hasil; w.querySelector('.jw').style.background = '#C9F2C2'; if (++q === S.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) mula(); }, 1700); } return; } e = 0; L[l].buka(); }
      tanda(true); ton(560 + e * 30); };
    w.querySelectorAll('.pdk .kad').forEach(b => b.onclick = () => { if (sudah) return; const z = L[l].ev[e], v = b.dataset.v;
      if (v === 'tukar') { if (z.j !== 'tukar') { goyang(b); return silap('Cukup. Terus tolak.'); } cakap(z.kata); return maju1(); }
      if (z.j === 'tukar') { goyang(b); return silap('Tidak cukup. Tekan Tukar.'); }
      if (+v !== z.v) { goyang(b); return silap(z.tip); } cakap(z.kata); maju1(); });
    tanda(true); cakap(u || ('Mula dari sa.'));
  };
  mula();
}
/* ==================== PEMBANTU TAHUN 1 ==================== */
const U = '#8E5BD0', K = '#FFC21A', DK = '#23304A', MR = '#E0325C'; // nombor pertama ungu, nombor kedua kuning
const ulang = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const lepas = (ms, fn) => { const ini = kini; setTimeout(() => { if (kini === ini) fn(); }, ms); };
const tekan = (q, fn) => P.querySelectorAll(q).forEach((g, i) => { g.onclick = () => fn(g, i); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(g, i); } }; });
const BTG = 'role="button" tabindex="0"', ay = h => `<div class="ayt">${h}</div>`, tn = t => `<b class="tn1">${t}</b>`, sm = t => `<b class="sm1">${t}</b>`;
const semua = L => L.ev.forEach(e => L.buat(e));
const kata1 = e => e.kata.replace(/<[^>]+>/g, '').split(' = ').slice(0, 2).join(' = ');
/* ---------- lukisan (petak 60 x 60) ---------- */
const OB = {
  kumbang: '<circle cx="30" cy="14" r="10" fill="#23304A"/><path d="M24 7 18 1M36 7l6-6" stroke="#23304A" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="12" r="2.6" fill="#fff"/><circle cx="34" cy="12" r="2.6" fill="#fff"/><circle cx="30" cy="36" r="21" fill="#E63946"/><path d="M30 15v42" stroke="#23304A" stroke-width="3"/><circle cx="20" cy="30" r="4" fill="#23304A"/><circle cx="40" cy="30" r="4" fill="#23304A"/><circle cx="21" cy="44" r="4" fill="#23304A"/><circle cx="39" cy="44" r="4" fill="#23304A"/>',
  harimau: '<circle cx="13" cy="14" r="9" fill="#F28A1E"/><circle cx="47" cy="14" r="9" fill="#F28A1E"/><circle cx="13" cy="14" r="4" fill="#FFD9B0"/><circle cx="47" cy="14" r="4" fill="#FFD9B0"/><circle cx="30" cy="32" r="25" fill="#F28A1E"/><path d="M30 8v11M22 9l2 9M38 9l-2 9M6 30l9 2M7 40l9-1M54 30l-9 2M53 40l-9-1" stroke="#23304A" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="30" cy="43" rx="13" ry="10" fill="#fff"/><circle cx="21" cy="28" r="3.6" fill="#23304A"/><circle cx="39" cy="28" r="3.6" fill="#23304A"/><path d="M26 37h8l-4 5z" fill="#23304A"/><path d="M30 42v3m-6 1q3 3 6-1 3 4 6 1" stroke="#23304A" stroke-width="2" fill="none" stroke-linecap="round"/>',
  ros: '<path d="M30 30v28" stroke="#2F8A22" stroke-width="4"/><path d="M30 48q-14 2-16-10 14-2 16 10zM30 52q13 0 16-10-14-2-16 10z" fill="#3FA535"/><circle cx="30" cy="19" r="17" fill="#E0325C"/><path d="M30 10q9 1 8 9t-9 7-9-8q1-5 6-5t5 5-4 4M15 22q3 12 15 13t16-12" stroke="#8F1236" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
  oren: '<circle cx="30" cy="33" r="24" fill="#FF9420"/><path d="M30 10q8-10 20-6-5 10-20 9z" fill="#3FA535"/><circle cx="21" cy="26" r="5" fill="#FFC98A"/><path d="M30 14v-6" stroke="#7A4A16" stroke-width="3"/>',
  telur: '<path d="M30 4C41 4 50 21 50 35a20 21 0 0 1-40 0C10 21 19 4 30 4z" fill="#F6D3A8" stroke="#C99A5B" stroke-width="2.5"/><ellipse cx="22" cy="28" rx="4" ry="8" fill="#FFF1DC" transform="rotate(18 22 28)"/>',
  burung: '<path d="M44 34 59 28v14z" fill="#3E6FA8"/><ellipse cx="29" cy="35" rx="19" ry="14" fill="#6FA3DC"/><circle cx="16" cy="22" r="11" fill="#6FA3DC"/><path d="M6 21 0 25l7 2z" fill="#F0902A"/><circle cx="13" cy="20" r="2.6" fill="#23304A"/><path d="M24 30q14-4 20 6-10 8-20-6z" fill="#3E6FA8"/><path d="M26 48v8M34 48v8" stroke="#F0902A" stroke-width="3" stroke-linecap="round"/>',
  terbang: '<path d="M44 36 59 32v13z" fill="#3E6FA8"/><path d="M22 30Q22 6 44 2q2 20-8 30z" fill="#3E6FA8"/><ellipse cx="29" cy="37" rx="19" ry="12" fill="#6FA3DC"/><circle cx="14" cy="29" r="10" fill="#6FA3DC"/><path d="M5 28-2 31l7 3z" fill="#F0902A"/><circle cx="12" cy="27" r="2.6" fill="#23304A"/><path d="M26 36Q34 14 52 14q-2 18-14 26z" fill="#8FBDEB"/>',
  tomato: '<ellipse cx="30" cy="35" rx="25" ry="22" fill="#E63946"/><path d="M30 17l-13 0 7 6-3 8 9-7 9 7-3-8 7-6z" fill="#2F8A22"/><path d="M30 17V7" stroke="#2F8A22" stroke-width="4" stroke-linecap="round"/><ellipse cx="17" cy="36" rx="4" ry="7" fill="#FF8D93"/>',
  guli: '<circle cx="30" cy="30" r="26" fill="#7FD3E8" stroke="#2D8CA6" stroke-width="3"/><path d="M12 40Q22 10 48 20 36 28 38 46 24 34 12 40z" fill="#F27BA5"/><circle cx="20" cy="18" r="5" fill="#fff"/>',
  cili: '<path d="M40 14q12 6 4 22T10 56q18-12 18-26 0-14 12-16z" fill="#E12D39"/><path d="M34 18q2-8 12-6 6 2 4 10-6-6-16-4z" fill="#2F8A22"/><path d="M44 12q0-8 8-9" stroke="#2F8A22" stroke-width="4" fill="none" stroke-linecap="round"/>',
  kambing: '<path d="M18 16Q8 12 10 0q10 2 14 14zM42 16Q52 12 50 0 40 2 36 14z" fill="#B58A4A"/><path d="M16 24 2 22q2 12 16 10zM44 24l14-2q-2 12-16 10z" fill="#D9C2A0"/><path d="M14 22q2-12 16-12t16 12q0 20-8 28h-16q-8-8-8-28z" fill="#fff" stroke="#A8906C" stroke-width="2.5"/><path d="M26 50h8l-4 10z" fill="#B9A283"/><circle cx="22" cy="26" r="3.4" fill="#23304A"/><circle cx="38" cy="26" r="3.4" fill="#23304A"/><path d="M26 39h8l-4 4z" fill="#D9788F"/>',
  manik: '<circle cx="30" cy="30" r="25" fill="#F06BA8" stroke="#A81C63" stroke-width="3"/><circle cx="30" cy="30" r="8" fill="#fff" stroke="#A81C63" stroke-width="3"/><path d="M14 24q4-10 12-12" stroke="#FFD0E4" stroke-width="5" fill="none" stroke-linecap="round"/>'
};
const ob = (k, s = 60, x = '') => `<svg class="ob ${x}" data-o="${k}" width="${s}" height="${s}" viewBox="0 0 60 60" aria-hidden="true">${OB[k]}</svg>`;
const di = (k, x, y, s, a = '') => `<g ${a} transform="translate(${x} ${y}) scale(${s / 60})"><rect width="60" height="60" fill="#fff" fill-opacity=".01"/>${k === 'katak' ? '<use href="#katak" width="60" height="50" y="8"/>' : OB[k]}</g>`;
// wajah ringkas: tudung (warna) atau rambut
const muka = (kulit, r, t = '', s = 84) => `<svg width="${s}" height="${s}" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="42" fill="#FFF3B0"/>${t === 'tudung' ? `<path d="M10 84Q6 10 42 8t32 76z" fill="${r}"/>` : `<path d="M16 84q2-18 26-18t26 18z" fill="${t || '#4C8BD6'}"/>`}<ellipse cx="42" cy="42" rx="22" ry="24" fill="${kulit}"/>${t === 'tudung' ? `<path d="M19 40q2-24 23-24t23 24q-8-12-23-12T19 40z" fill="${r}"/>` : `<path d="M18 40q-2-28 24-28t24 28q-6-12-20-12-18 0-28 12z" fill="${r}"/>`}<circle cx="34" cy="44" r="3" fill="#23304A"/><circle cx="50" cy="44" r="3" fill="#23304A"/><path d="M35 54q7 6 14 0" stroke="#23304A" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
/* ---------- kiub cantum, bingkai sepuluh, ikatan nombor ---------- */
const kb = (n, w, z = 70, x = () => 0) => `<span class="kb" data-n="${n}" style="--z:${z}px">${ulang(n, i => `<i style="background:${w}" class="${x(i) ? 'x2' : ''}"></i>`)}</span>`;
const bingkai = (n, { w = () => U, x = () => 0, z = 70, b = 0, d = 0 } = {}) => `<div class="bk10" style="--z:${z}px">${ulang(10, i => `<${b ? 'button type="button"' : 'span'} class="sl" data-i="${d + i}" ${b ? `aria-label="Petak ${d + i + 1}"` : ''}>${i < n ? `<i class="pn ${x(i + d) ? 'x2' : ''}" style="background:${w(i + d)}"></i>` : ''}</${b ? 'button' : 'span'}>`)}</div>`;
const ikatan = (a, b, c, s = 1) => `<svg class="ik1" width="${330 * s}" height="${230 * s}" viewBox="0 0 330 230" role="img" aria-label="Ikatan nombor ${a}, ${b} dan ${c}"><path d="M60 58 262 115 60 172" stroke="#2D8CA6" stroke-width="8" fill="none"/>${[[60, 58, a, '#FF9CC6'], [60, 172, b, '#FF9CC6'], [262, 115, c, '#FFE14D']].map(([x, y, t, w]) => `<circle cx="${x}" cy="${y}" r="50" fill="${w}" stroke="${DK}" stroke-width="4"/><text x="${x}" y="${y + 20}" font-size="56" text-anchor="middle" fill="${DK}">${t}</text>`).join('')}</svg>`;
// kurungan di atas atau di bawah sesuatu selebar w
const kurung = (w, t, bawah) => `<svg class="ik1" width="${w}" height="58" viewBox="0 0 ${w} 58" aria-hidden="true"><path d="${bawah ? `M4 4v10H${w / 2}v10v-10H${w - 4}V4` : `M4 54V44H${w / 2}V34v10H${w - 4}v10`}" fill="none" stroke="${MR}" stroke-width="4" stroke-linejoin="round"/><text x="${w / 2}" y="${bawah ? 54 : 28}" font-size="34" text-anchor="middle" fill="${DK}">${t}</text></svg>`;
/* ---------- model bar ikut skala ---------- */
const brT = (x, y, w, h, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${DK}" stroke-width="3"/><text x="${x + w / 2}" y="${y + h / 2 + 13}" font-size="36" text-anchor="middle" fill="${DK}">${t}</text>`;
// jumlah: dua bahagian di atas, semua di bawah. tolak: semua di atas, dua bahagian di bawah
const barJ = (a, b, s, W = 620, balik = 0) => { const w = a / (a + b) * (W - 8), y = balik ? [68, 6] : [6, 68], q = balik ? '?' : b; return `<svg class="ik1" width="${W}" height="136" viewBox="0 0 ${W} 136" role="img" aria-label="Model bar">${brT(4, y[0], w, 62, '#FFF1B8', a)}${brT(4 + w, y[0], W - 8 - w, 62, '#DCC8F5', q)}${brT(4, y[1], W - 8, 62, '#D5DBE4', s)}</svg>`; };
// banding: lebih (kecil diberi) atau kurang (besar diberi)
const barB = (kecil, beza, atas, bawah, kata, kurang, W = 620) => { const w = kecil / (kecil + beza) * (W - 8), L = W - 8, k = (y) => `<path d="M${w + 6} ${y}v10H${W - 6}v-10" stroke="${MR}" stroke-width="4" fill="none"/>`; return kurang ? `<svg class="ik1" width="${W}" height="150" viewBox="0 0 ${W} 150" role="img" aria-label="Model bar">${brT(4, 4, L, 58, '#F9B4D3', atas)}${brT(4, 62, w, 58, '#FFC97A', bawah)}${k(72)}<text x="${4 + w + (L - w) / 2}" y="118" font-size="32" text-anchor="middle" fill="${DK}">${kata}</text></svg>` : `<svg class="ik1" width="${W}" height="160" viewBox="0 0 ${W} 160" role="img" aria-label="Model bar">${brT(4, 38, w, 58, '#FFCBA4', atas)}${brT(4, 96, L, 58, '#FFF1B8', bawah)}<path d="M${w + 6} 90V80H${W - 6}v10" stroke="${MR}" stroke-width="4" fill="none"/><text x="${4 + w + (L - w) / 2}" y="66" font-size="32" text-anchor="middle" fill="${DK}">${kata}</text></svg>`; };
/* ---------- papan puluh dan sa. Kumpulan dipisahkan jarak. o: xp, xs = bilangan dipangkah; pil = set dipilih; baru = puluh baharu; b = boleh ditekan ---------- */
function papan(Pk, Sk, { xp = new Set(), xs = new Set(), pil = new Set(), baru = -1, b = 0, sepuluh = 0 } = {}) {
  let i = 0, j = 0; const tg = b ? 'button type="button"' : 'span', tt = b ? 'button' : 'span';
  return `<div class="pp"><div class="tg pu"><h3 class="p">puluh</h3><div class="bp">${Pk.map(n => `<div>${ulang(n, () => { const k = i++; return `<${tg} class="rd ${xp.has(k) ? 'x2' : ''} ${k === baru ? 'br' : ''}" ${b ? 'aria-label="1 puluh"' : ''}><svg width="38" height="190" aria-hidden="true"><use href="#b10"/></svg></${tt}>`; })}</div>`).join('')}</div></div><div class="tg sa"><h3 class="s">sa</h3><div class="bs">${Sk.map(n => n ? `<div>${ulang(n, () => { const k = j++; return `<${tg} class="bs1 ${xs.has(k) ? 'x2' : ''} ${pil.has(k) || k < sepuluh ? 'br' : ''}" ${b ? 'aria-label="1 sa"' : ''}><svg width="48" height="48" aria-hidden="true"><use href="#b1"/></svg></${tt}>`; })}</div>` : '').join('')}</div></div></div>`;
}
const meja = (h, L) => papar(`<div class="kerja"><div class="kiri">${h}</div><div class="kanan">${L.html}<div class="bwh"></div></div></div>`), isiK = h => P.querySelector('.kiri').innerHTML = h, bwh = h => P.querySelector('.bwh').innerHTML = h;
const dgt = n => [Math.floor(n / 10), n % 10];
// penerangan tambah dengan blok
function ajarTambah(a, b) {
  const [p1, s1] = dgt(a), [p2, s2] = dgt(b), L = Lazim('+', [a, b], { h: 58 }), S = s1 + s2, lagi = S > 9;
  belajar([() => { meja(papan([p1, p2], [s1, s2]), L); bwh(ay(`${a} + ${b}`)); },
    ...(lagi ? [() => { isiK(papan([p1, p2], [s1, s2], { sepuluh: 10 })); cakap(`${s1} + ${s2} = ${S} sa.`); }, () => { isiK(papan([p1, p2, 1], [S - 10], { baru: p1 + p2 })); L.buat(L.ev[0]); cakap('10 sa jadi 1 puluh.'); }] : [() => { isiK(papan([p1, p2], [S])); L.buat(L.ev[0]); cakap(`${s1} + ${s2} = ${S} sa.`); }]),
    () => { isiK(papan([p1 + p2 + lagi], [S % 10])); L.buat(L.ev[1]); cakap(kata1(L.ev[1]) + '.'); }, () => { bwh(H(`${a} + ${b} = ${a + b}`)); cakap('Baca bersama-sama.'); }]);
}
// murid kumpul 10 sa sendiri
function kumpul10(a, b) {
  const [p1, s1] = dgt(a), [p2, s2] = dgt(b), L = Lazim('+', [a, b], { h: 58 }), pil = new Set(); meja('', L); bwh(ay(`${a} + ${b}`)); let hbs = 0;
  const l = () => { isiK(papan([p1, p2], [s1, s2], { pil, b: 1 })); klik('.bs1', (_, i) => { if (hbs) return; pil.has(i) ? pil.delete(i) : pil.add(i); l(); ton(420 + pil.size * 40); if (pil.size) sebut(pil.size); cakap(`${pil.size} sa.`); if (pil.size === 10) { hbs = 1; lepas(900, () => { isiK(papan([p1, p2, 1], [s1 + s2 - 10], { baru: p1 + p2 })); L.buat(L.ev[0]); betul('10 sa jadi 1 puluh!'); bwh('<button type="button" class="bt u" id="tp">Tambah puluh</button>'); $('#tp').onclick = () => { L.buat(L.ev[1]); bwh(H(`${a} + ${b} = ${a + b}`)); siap(`${a} + ${b} = ${a + b}`); }; }); } }); klik('.rd', b => goyang(b)); }; l();
}
// penerangan tolak dengan blok
const S0 = (n, d = 0) => new Set(Array.from({ length: n }, (_, i) => d + i));
function ajarTolak(a, b) {
  const [p1, s1] = dgt(a), [p2, s2] = dgt(b), L = Lazim('−', [a, b], { h: 58 }), t = L.ev.some(e => e.j === 'tukar') ? 1 : 0, p = p1 - t, s = s1 + 10 * t, xs = S0(s2, s - s2), xp = S0(p2, p - p2);
  belajar([() => { meja(papan([p1], [s1], { baru: t ? p1 - 1 : -1 }), L); bwh(ay(`${a} − ${b}`)); }, ...L.ev.map((e, i) => () => { L.buat(e); if (e.j === 'tukar') { isiK(papan([p], t ? [s1, 10] : [s], {})); return cakap('Tukar 1 puluh: 10 sa.'); } isiK(papan([p], t ? [s1, 10] : [s], { xs, xp: i === L.ev.length - 1 ? xp : new Set() })); cakap(kata1(e) + '.'); }), () => { bwh(H(`${a} − ${b} = ${a - b}`)); cakap('Baca bersama-sama.'); }]);
}
// murid tukar dan pangkah sendiri
function pangkah(a, b) {
  const [p1, s1] = dgt(a), [p2, s2] = dgt(b), L = Lazim('−', [a, b], { h: 58 }), xs = new Set(), xp = new Set(); let t = 0, e = 0, hbs = 0; const perlu = s1 < s2; meja('', L);
  const tamat = () => { hbs = 1; bwh(H(`${a} − ${b} = ${a - b}`)); siap(`${a} − ${b} = ${a - b}`); };
  const l = () => { isiK(papan([p1 - t], t ? [s1, 10] : [s1], { xs, xp, b: 1 }));
    klik('.bs1', (k, i) => { if (hbs || xs.has(i)) return; if (perlu && !t) { goyang(k); return silap('Tidak cukup. Tukar dahulu.'); } if (xs.size === s2) { goyang(k); return silap(`Cukup ${s2} sa.`); } xs.add(i); ton(640 - xs.size * 30); l(); cakap(`Tolak ${xs.size}.`); if (xs.size === s2) { L.buat(L.ev[e++]); if (L.ev[e] && !p2) L.buat(L.ev[e++]); if (!p2) tamat(); else cakap(`Pangkah ${p2} puluh.`); } });
    klik('.rd', (k, i) => { if (hbs || xp.has(i)) return; if (!p2 || xs.size < s2) { goyang(k); return silap('Tolak sa dahulu.'); } if (xp.size === p2) return; xp.add(i); l(); if (xp.size === p2) { L.buat(L.ev[e++]); tamat(); } }); };
  bwh((perlu ? '' : ay(`${a} − ${b}`)) + (perlu ? '<button type="button" class="bt u" id="tk">Tukar 1 puluh</button>' : '')); l();
  if (perlu) $('#tk').onclick = () => { t = 1; L.buat(L.ev[e++]); ton(500, 700); bwh(ay(`${a} − ${b}`)); l(); cakap(`Pangkah ${s2} sa.`); };
}
/* ---------- kiub: cabut satu demi satu ---------- */
function cabut(a, b, z) {
  let j = 0; const L = Lazim('−', [a, b], { kpl: a > 9, c: 76, h: a > 9 ? 42 : 46 }); papar('<div class="kiub" id="kb"></div>'); papar(`<div class="kerja" id="bw">${ay(`${a} − ${b}`)}<button type="button" class="bt u" id="cb">Cabut 1</button></div>`);
  const l = () => $('#kb').innerHTML = `${kurung(a * z, a)}<div style="display:flex">${kb(a - j, U, z)}<span class="kb hantu" style="--z:${z}px">${ulang(j, () => '<i></i>')}</span></div><div style="display:flex;justify-content:flex-end;width:100%;min-height:${z + 12}px;padding-top:12px">${j ? kb(j, U, z) : ''}</div>`; l();
  $('#cb').onclick = () => { if (j === b) return; j++; ton(640 - j * 40); l(); cakap(`Tinggal ${a - j}.`); if (j === b) { $('#bw').innerHTML = L.html + H(`${a} − ${b} = ${a - b}`); semua(L); siap(`Tinggal ${a - b}.`); } };
}
/* ---------- katak melompat pada garis nombor ---------- */
function lompat(maks, a, d, n) {
  let j = 0; const x = i => 60 + i / maks * 1000, G = papar('<div></div>'), r = a + d * n; papar(`<div class="kerja" id="bw">${ay(`${a} ${d > 0 ? '+' : '−'} ${n}`)}<button type="button" class="bt u" id="lp">Lompat 1</button></div>`);
  const l = () => { const k = a + d * j, t = j === n; G.innerHTML = `<svg class="ik1" width="960" height="231" viewBox="0 0 1120 270" role="img" aria-label="Garis nombor 0 hingga ${maks}"><path d="M30 180H1090m-16-10 18 10-18 10" stroke="${DK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${t ? `<circle cx="${x(r)}" cy="233" r="33" fill="#FFE27A" stroke="${MR}" stroke-width="5"/>` : ''}${ulang(maks + 1, i => `<path d="M${x(i)} 166v28" stroke="${DK}" stroke-width="5"/><text x="${x(i)}" y="248" font-size="44" text-anchor="middle" fill="${DK}">${i}</text>`)}${ulang(j, i => `<path d="M${x(a + d * i)} 158Q${x(a + d * (i + .5))} 82 ${x(a + d * (i + 1))} 158" stroke="${MR}" stroke-width="6" fill="none" stroke-linecap="round"/><text x="${x(a + d * (i + .5))}" y="98" font-size="30" text-anchor="middle" fill="${MR}">${i + 1}</text>`)}<use href="#katak" x="${x(k) - 46}" y="${j ? 14 : 80}" width="92" height="76"/>${j ? `<path d="M${x(k)} 94v54" stroke="#4FB83D" stroke-width="4" stroke-dasharray="4 9"/>` : ''}</svg>`; }; l();
  $('#lp').onclick = () => { if (j === n) return; j++; ton(440 + (d > 0 ? j : n - j) * 50); l(); sebut(a + d * j); cakap(`${j} lompatan.`); if (j === n) { const L = Lazim(d > 0 ? '+' : '−', [a, n], { kpl: false, c: 76, h: 44 }); $('#bw').innerHTML = L.html + H(`${a} ${d > 0 ? '+' : '−'} ${n} = ${r}`); semua(L); siap(`Berhenti di ${r}.`); } };
}
/* ---------- bingkai sepuluh boleh ditekan ---------- */
function isiBingkai(a, b) {
  let j = 0; const G = papar('<div></div>'), B2 = papar(ay(`${a} + ${b}`)), l = () => { G.innerHTML = bingkai(a + j, { w: i => i < a ? U : K, z: 118, b: 1 }); klik('.sl', (_, i) => { if (i < a + j || j === b) return; j++; ton(440 + j * 60); l(); cakap(`Tambah ${j}.`); if (j === b) { B2.outerHTML = H(`${a} + ${b} = ${a + b}`); siap('Bingkai penuh! 10.'); } }); }; l();
}
function pangkahBingkai(a, b, akhir, z = 96) {
  const x = new Set(), G = papar('<div class="kerja" style="gap:30px"></div>'); let B2 = papar(ay(`${a} − ${b}`));
  const l = () => { G.innerHTML = [0, 10].map(d => bingkai(Math.min(10, Math.max(0, a - d)), { d, z, b: 1, x: i => x.has(i) })).join(''); klik('.sl', (_, i) => { if (i >= a || x.size === b || x.has(i)) return; x.add(i); ton(640 - x.size * 30); l(); cakap(`Tolak ${x.size}.`); if (x.size === b) { B2.outerHTML = H(akhir || `${a} − ${b} = ${a - b}`); siap(`Tinggal ${a - b}.`); } }); }; l();
}
/* ---------- soalan dengan gambar: [gambar, soalan, jawapan, pilihan, rumusan] ---------- */
function soalG(S) {
  let q = 0; const w = papar('<div class="cuba" style="gap:24px"></div>');
  const tanya = () => { const [g, t, j, p, r] = S[q]; let k = 0; w.innerHTML = `${g}<div class="tny" style="font-size:60px">${t}</div><div class="baris">${p.map(x => `<button type="button" class="kad" data-v="${x}" style="min-width:150px;font-size:60px;padding:10px 20px">${x}</button>`).join('')}</div>`;
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (b.dataset.v !== String(j)) { goyang(b); return silap('Kira sekali lagi.'); } k = 1; b.classList.add('ok'); w.querySelector('.tny').innerHTML = H(r); w.querySelectorAll('.ik1 text').forEach(x => { if (x.textContent === '?') x.textContent = j; }); if (++q === S.length) siap(); else { betul(); lepas(1600, tanya); } }); };
  tanya();
}
const sT = (a, b, p) => [bingkai(a + b, { w: i => i < a ? U : K, z: 84 }), `${a} + ${b} = ?`, a + b, p, `${a} + ${b} = ${a + b}`], sK = (a, b, p) => [bingkai(a, { x: i => i >= a - b, z: 84 }), `${a} − ${b} = ?`, a - b, p, `${a} − ${b} = ${a - b}`];
const cL = (op, a, b) => ({ a: `${a} ${op} ${b} = ?`, L: () => [Lazim(op, [a, b])] });
/* ---------- congak: murid jawab, guru buka ---------- */
function congak(S) { const b = new Set(); papar(`<div class="cg">${S.map(s => `<button type="button" class="kad cgk"><span>${s.join(' ')}</span></button>`).join('')}</div>`); klik('.cgk', (k, i) => { if (b.has(i)) return; b.add(i); const [x, o, y] = S[i]; k.classList.add('ok'); k.innerHTML = `<span>${x} ${o} ${y} = <mark>${o === '+' ? x + y : x - y}</mark></span>`; ton(560 + i * 40); if (b.size === S.length) siap('Hebat semua!'); }); }
/* ---------- masalah harian ---------- */
// kad: [nama, objek, bilangan atau null, teks]. rajah: fn => html
const kadO = ([n, o, b, t]) => `<div class="tg ko"><h3>${n}</h3><div class="oo">${b === null ? '<span class="tanya">?</span>' : ulang(b, () => ob(o, 52))}</div><div class="n" ${b === null ? 'style="font-size:32px;white-space:nowrap"' : ''}>${t}</div></div>`;
function masalah({ A1, B1, soalan, op, N, rajah, jawab }) {
  const L = Lazim(op, N), r = L.hasil; let e;
  belajar([() => { e = papar(`<div class="ms"><div class="kerja" id="ga" style="align-items:stretch">${kadO(A1)}${kadO(B1)}</div><div class="hasil">${soalan}</div></div>`); },
    () => { e.innerHTML = `<div class="kerja" style="gap:44px"><div class="cuba" id="kr" style="gap:22px"><div class="hasil">${soalan}</div><div>${rajah}</div>${ay(`${N[0]} ${op} ${N[1]} = ?`)}</div></div>`; cakap(op === '+' ? 'Kita tambah.' : 'Kita tolak.'); },
    () => { e.firstElementChild.insertAdjacentHTML('beforeend', L.html); cakap('Mula dari sa.'); }, ...L.ev.map(v => () => { L.buat(v); cakap(v.j === 'tukar' ? 'Tukar 1 puluh.' : kata1(v) + '.'); }),
    () => { $('#kr').querySelectorAll('.ik1 text').forEach(x => { if (x.textContent === '?') x.textContent = r; }); $('#kr').lastElementChild.innerHTML = `${N[0]} ${op} ${N[1]} = ${r}`; $('#kr').firstElementChild.outerHTML = H(jawab); cakap('Baca jawapan bersama-sama.'); }]);
}
/* ---------- lengkapkan kad satu demi satu. kad: [nama, gambar, nilai|null, unit]; Q: [soalan, indeks|-1, jawapan, pilihan, ayat] ---------- */
function rantai(kad, Q) {
  let q = 0; const V = kad.map(k => k[2]), G = papar('<div class="kerja" style="gap:14px;align-items:stretch"></div>'), w = papar('<div class="cuba" style="gap:18px"></div>');
  const l = () => G.innerHTML = kad.map(([n, g, , u], i) => `<div class="tg rk ${Q[q] && Q[q][1] === i ? 'on' : ''}"><h3>${n}</h3>${g}<div class="n">${V[i] === null ? '<span class="lb kos rkk">?</span>' : V[i]}${u ? ` <small>${u}</small>` : ''}</div></div>`).join('');
  const tanya = () => { const [t, i, j, p, a] = Q[q]; let k = 0; l(); w.innerHTML = `<div class="tny" style="font-size:42px">${t}</div><div class="baris">${p.map(x => `<button type="button" class="kad" data-v="${x}" style="min-width:140px;padding:9px 20px">${x}</button>`).join('')}</div>`;
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (+b.dataset.v !== j) { goyang(b); return silap('Kira sekali lagi.'); } k = 1; b.classList.add('ok'); if (i >= 0) V[i] = j; w.querySelector('.tny').innerHTML = H(a); q++; l(); if (q === Q.length) siap(); else { betul(); lepas(1900, tanya); } }); };
  tanya();
}
const Kt = '#23304A', AZ = { ayah: muka('#D9A273', Kt, '#5B6B8C'), ibu: muka('#F2C29A', '#E88BB5', 'tudung'), abang: muka('#D9A273', '#5E3617', '#B5562B'), kakak: muka('#F2C29A', '#8E5BD0', 'tudung'), adam: muka('#E3AE80', Kt, '#35A05A'), adik: muka('#F2C29A', Kt, '#FFC21A') };
const rumah = (w, a) => `<svg width="115" height="92" viewBox="0 0 150 120" aria-hidden="true"><path d="M20 56h110v62H20z" fill="#FFF6DC" stroke="${DK}" stroke-width="3"/><path d="M8 60 75 8l67 52z" fill="${w}" stroke="${DK}" stroke-width="3" stroke-linejoin="round"/><path d="M86 74h28v44H86z" fill="${a}" stroke="${DK}" stroke-width="3"/><path d="M34 74h34v26H34zM51 74v26M34 87h34" fill="#CBEFFF" stroke="${DK}" stroke-width="3"/></svg>`;
/* ==================== SLAID ==================== */
const D53 = [['MULA', 10, '−', 3], [14, 21, '+', 7], [25, 16, '−', 10], [28, 28, '−', 16], [21, 22, '−', 8], [23, 25, '−', 15], [10, 23, '−', 7], [7, 16, '+', 5], [12, 16, '+', 9], [6, 18, '+', 5], [16, 16, '+', 14], [30, 'TAMAT']];
const kira = (a, o, b) => o === '+' ? a + b : a - b;
const A = {
/* 1 Kenal Tambah */
kKumbang: { tj: '2 dan 3', sp: '2.1.1', hlm: 31, c: '3 kumbang datang. Tekan!', m() {
  const R = [[250, 90], [400, 170], [560, 70], [300, 215], [520, 225]], L0 = [[880, 40], [980, 150], [860, 230]], d = new Set(); const G = papar('<div></div>'), T2 = papar(ay('2 dan ?'));
  const l = () => { G.innerHTML = `<svg class="ik1" width="960" height="300" viewBox="0 0 1120 350" role="group" aria-label="Kumbang di atas daun"><path d="M60 190Q200 0 470 20t330 170Q620 340 400 336T60 190z" fill="#58B848"/><path d="M60 190h740M260 190 330 60M260 190l70 120M450 190l80-150M450 190l80 130M630 190l50-90M630 190l50 80" stroke="#2F8A22" stroke-width="6" fill="none"/>${di('kumbang', ...R[0], 90)}${di('kumbang', ...R[1], 90)}${[0, 1, 2].map(i => d.has(i) ? di('kumbang', ...R[2 + i], 90) : di('kumbang', ...L0[i], 100, `class="kbg" data-i="${i}" ${BTG} aria-label="Kumbang"`)).join('')}</svg>`;
    tekan('.kbg', g => { d.add(+g.dataset.i); ton(440 + d.size * 80); l(); cakap(`2 dan ${d.size}.`); T2.innerHTML = `2 dan ${d.size}`; if (d.size === 3) { T2.outerHTML = H('2 dan 3 jadi 5'); siap('Ada 5 semuanya!'); } }); }; l();
} },
kHarimau: { tj: '4 dan 2', sp: '2.1.1', hlm: 32, c: 'Ada berapa harimau?', m() {
  let e; belajar([() => { e = papar(`<div class="cuba" style="gap:18px"><svg class="ik1" width="1060" height="190" viewBox="0 0 1060 190" role="img" aria-label="4 harimau di batu, 2 harimau di air"><rect width="1060" height="190" rx="26" fill="#CDEBB0"/><path d="M20 170Q30 100 120 110t220-10 240 20 60 60H20z" fill="#A9A08F"/><path d="M660 190Q650 100 760 104t170 0 110 86z" fill="#5CB8E6"/>${[60, 190, 320, 450].map((x, i) => di('harimau', x, i % 2 ? 24 : 36, 96)).join('')}${[720, 870].map((x, i) => di('harimau', x, 50 + i * 8, 90)).join('')}<path d="M700 142q14-12 28 0t28 0 28 0 28 0M850 150q14-12 28 0t28 0 28 0 28 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></svg></div>`); },
    () => { e.insertAdjacentHTML('beforeend', `<div class="kerja muncul" style="gap:60px">${kb(4, U, 60)}${kb(2, K, 60)}</div>`); cakap('4 harimau. 2 lagi berenang.'); }, () => { e.lastElementChild.insertAdjacentHTML('beforeend', `<div class="muncul" id="ay6">${ay(`4 ${tn('dan')} 2 ${sm('jadi')} 6`)}</div>`); cakap('Sebut bersama-sama.'); }, () => { $('#ay6').innerHTML = ay(`4 ${tn('+')} 2 ${sm('=')} 6`); cakap('+ tambah, = sama dengan.'); }, () => { e.insertAdjacentHTML('beforeend', H(`4 ${tn('tambah')} 2 ${sm('sama dengan')} 6`)); cakap('Tambah jadi semakin banyak.'); }]);
} },
kIkatan: { tj: 'Ikatan Nombor', sp: '2.1.1', hlm: 32, c: 'Semuanya berapa?', m() { const q = (a, b, p) => [`<div class="kerja" style="gap:70px">${ikatan(a, b, '?', .82)}<div class="cuba">${kb(a, U, 64)}${kb(b, K, 64)}</div></div>`, `${a} dan ${b} jadi ?`, a + b, p, `${a} + ${b} = ${a + b}`]; soalG([q(4, 2, [5, 6, 7]), q(3, 2, [4, 5, 6]), q(2, 3, [5, 6, 3])]); } },
kSimbol: { tj: 'Bina Ayat', sp: '2.1.1', hlm: 32, c: 'Susun nombor dan simbol.', m() { papar(`<div class="kerja" style="gap:70px"><span class="kumpul">${ulang(4, () => ob('harimau', 84))}</span><span class="kumpul">${ulang(2, () => ob('harimau', 84))}</span></div>`); isi({ barisan: [{ k: 4 }, { k: '+' }, { k: 2 }, { k: '=' }, { k: 6 }], pilihan: [4, '+', 2, '=', 6], tamat() { papar(H('4 tambah 2 sama dengan 6')); siap('Baca bersama-sama.'); } }); P.querySelectorAll('.lb,.kad').forEach(b => { b.style.fontSize = '56px'; b.style.minWidth = '120px'; }); } },
ingat1: { tj: 'Ingat!', sp: '2.1.1', hlm: 32, c: 'Salin dalam buku.', m() { ingat(['4 dan 2 jadi 6', '<span>4 <mark>+</mark> 2 <mark>=</mark> 6</span>', '<span><mark>Tambah</mark> jadi semakin banyak</span>']); } },
/* 2 Tambah hingga 10 */
sBunga: { tj: '4 + 3', sp: '2.1.2', hlm: 33, c: 'Berapa semua bunga?', m() { const L = Lazim('+', [4, 3], { kpl: false, m: 0, h: 54 }); let e; belajar([() => { e = papar(`<div class="cuba" style="gap:20px"><div class="kerja" style="align-items:flex-end">${[4, 3].map(n => `<div>${kurung(n * 104, n)}<span class="kumpul lk0">${ulang(n, () => ob('ros', 104))}</span></div>`).join(ay('dan'))}</div></div>`); }, () => { e.insertAdjacentHTML('beforeend', `<div class="kerja muncul" id="lz1">${ay('4 + 3')}${L.html}</div>`); cakap('Tulis 4. Tambah 3.'); }, () => { semua(L); cakap('5, 6, 7.'); }, () => { $('#lz1').firstElementChild.outerHTML = H('4 + 3 = 7'); cakap('Semua bunga ialah 7.'); }]); } },
sKubus: { tj: '5 + 5', sp: '2.1.2', hlm: 34, c: 'Cantumkan kiub!', m() { const L = Lazim('+', [5, 5], { kpl: false, m: 0 }); papar(`<div class="kiub" id="kb"><div class="kerja" style="gap:70px">${[U, K].map(w => `<div>${kurung(430, 5)}${kb(5, w, 86)}</div>`).join('')}</div></div>`); papar(`<div class="kerja" id="bw">${ay('5 + 5')}<button type="button" class="bt u" id="ct">Cantum</button></div>`); $('#ct').onclick = () => { $('#kb').innerHTML = `<div style="display:flex">${kb(5, U, 100)}${kb(5, K, 100)}</div>${kurung(1000, 10, 1)}`; $('#bw').innerHTML = L.html + H('5 + 5 = 10'); L.ev.forEach(e => { e.bawa = 0; L.buat(e); }); sebut(10); siap('Ada 10 kiub.'); }; } },
sLompat: { tj: '1 + 6', sp: '2.1.2', hlm: 34, c: 'Mula di 1. Lompat 6.', m() { lompat(7, 1, 1, 6); } },
cuba2: { tj: 'Cuba Ini', sp: '2.1.2', hlm: 34, c: 'Kira jumlah.', m() { soalG([sT(2, 7, [8, 9, 10]), sT(6, 3, [9, 8, 3]), sT(4, 0, [0, 5, 4]), sT(8, 2, [9, 10, 6])]); } },
ingat2: { tj: 'Ingat!', sp: '2.1.2', hlm: 33, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Tambah</mark> kira jumlah</span>', '4 + 3 = 7', '5 + 5 = 10']); } },
/* 3 Tambah hingga 30 */
tKubus: { tj: '11 + 3', sp: '2.1.2', hlm: 35, c: 'Cantum 11 dan 3.', m() { const L = Lazim('+', [11, 3]); let e; belajar([() => { e = papar(`<div class="cuba" style="gap:22px"><div id="kb" class="kiub"><div class="kerja" style="gap:50px;align-items:flex-end"><div>${kurung(704, 11)}${kb(11, U, 64)}</div><div>${kurung(192, 3)}${kb(3, K, 64)}</div></div></div></div>`); }, () => { $('#kb').innerHTML = `<div style="display:flex">${kb(11, U, 64)}${kb(3, K, 64)}</div>${kurung(896, 14, 1)}`; cakap('12, 13, 14.'); }, () => { e.insertAdjacentHTML('beforeend', `<div class="kerja muncul" id="lz1">${ay('11 + 3')}${L.html}</div>`); cakap('Tambah sa dahulu.'); }, ...L.ev.map(v => () => { L.buat(v); cakap(kata1(v) + '.'); }), () => { $('#lz1').firstElementChild.outerHTML = H('11 + 3 = 14'); cakap('Baca bersama-sama.'); }]); } },
tBar: { tj: '12 + 4', sp: '2.1.2', hlm: 35, c: 'Lihat model bar.', m() { const L = Lazim('+', [12, 4], { m: 0 }); belajar([() => papar(`<div class="kerja" style="gap:50px"><div class="cuba" id="kr" style="gap:26px"><div id="br">${barJ(12, 4, '?', 700)}</div>${ay('12 + 4 = ?')}</div>${L.html}</div>`), ...L.ev.map(v => () => { L.buat(v); cakap(kata1(v) + '.'); }), () => { $('#br').innerHTML = barJ(12, 4, 16, 700); $('#kr').lastElementChild.outerHTML = H('12 + 4 = 16'); cakap('Semuanya 16.'); }]); } },
tKumpul: { tj: '7 + 5', sp: '2.1.2', hlm: 36, c: 'Tekan 10 sa.', m() { kumpul10(7, 5); } },
cuba3: { tj: 'Cuba Ini', sp: '2.1.2', hlm: 36, c: '', m() { cubaKira([cL('+', 10, 8), cL('+', 13, 6), cL('+', 9, 7), cL('+', 16, 4)]); } },
uBlok: { tj: '10 + 17', sp: '2.1.2', hlm: 37, c: 'Lihat puluh dan sa.', m() { ajarTambah(10, 17); } },
uKumpul: { tj: '11 + 19', sp: '2.1.2', hlm: 38, c: 'Ada berapa sa?', m() { ajarTambah(11, 19); } },
cuba4: { tj: 'Cuba Ini', sp: '2.1.2', hlm: 39, c: '', m() { cubaKira([cL('+', 18, 6), cL('+', 13, 14), cL('+', 15, 10), cL('+', 19, 9), cL('+', 9, 20), cL('+', 12, 18)]); } },
ingat3: { tj: 'Ingat!', sp: '2.1.2', hlm: 38, c: 'Salin dalam buku.', m() { ingat(['<span>Tambah <span class="s">sa</span> dahulu</span>', '<span>Kemudian, tambah <span class="p">puluh</span></span>', '<span><span class="s">10 sa</span> = <span class="p">1 puluh</span></span>']); } },
/* 4 Selesaikan Tambah */
mCongak: { tj: 'Congak', sp: '2.1.2', hlm: 36, c: 'Jawab tanpa menulis!', m() { congak([[7, '+', 2], [5, '+', 5], [10, '+', 6], [9, '+', 4], [8, '+', 7], [9, '+', 9]]); } },
mBingkai: { tj: '6 + 4', sp: '2.1.3', hlm: 40, c: 'Tekan petak kosong.', m() { isiBingkai(6, 4); } },
mBunga: { tj: 'Bunga', sp: '2.1.3', hlm: 40, c: 'Siti dan Devi beli bunga.', m() { masalah({ A1: ['Siti', 'ros', 11, 11], B1: ['Devi', 'ros', 7, 7], soalan: 'Jumlah bunga?', op: '+', N: [11, 7], rajah: `<div style="display:flex">${kb(11, U, 42)}${kb(7, K, 42)}</div>${kurung(756, '?', 1)}`, jawab: 'Jumlah bunga ialah 18' }); } },
mGuli: { tj: 'Guli', sp: '2.1.3', hlm: 41, c: 'Lina dan Alex ada guli.', m() { masalah({ A1: ['Lina', 'guli', 12, 12], B1: ['Alex', 'guli', 16, 16], soalan: 'Jumlah guli?', op: '+', N: [12, 16], rajah: barJ(12, 16, '?'), jawab: 'Jumlah guli ialah 28' }); } },
mCili: { tj: 'Lebih Daripada', sp: '2.1.3', hlm: 41, c: 'Alice petik lebih banyak.', m() { masalah({ A1: ['Raju', 'cili', 14, 14], B1: ['Alice', 'cili', null, '16 lebih daripada Raju'], soalan: 'Berapa cili Alice?', op: '+', N: [14, 16], rajah: barB(14, 16, 14, '?', 'lebih 16'), jawab: 'Alice ada 30 cili' }); } },
mAdam: { tj: 'Keluarga Adam', sp: '2.1.3', hlm: 42, c: 'Cari umur mereka.', m() { rantai([['Ayah', AZ.ayah, 48, 'tahun'], ['Ibu', AZ.ibu, 42, 'tahun'], ['Abang', AZ.abang, null, 'tahun'], ['Kakak', AZ.kakak, null, 'tahun'], ['Adam', AZ.adam, 7, 'tahun'], ['Adik', AZ.adik, 5, 'tahun']], [['Kakak: jumlah umur adik dan Adam', 3, 12, [11, 12, 13], '5 + 7 = 12'], ['Abang: jumlah umur kakak dan adik', 2, 17, [16, 17, 7], '12 + 5 = 17'], ['Jumlah umur abang dan Adam?', -1, 24, [24, 14, 23], '17 + 7 = 24'], ['Jumlah umur abang dan kakak?', -1, 29, [28, 19, 29], '17 + 12 = 29']]); } },
ingat4: { tj: 'Ingat!', sp: '2.1.3', hlm: 41, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Jumlah</mark> kita tambah</span>', '<span><mark>Lebih daripada</mark> kita tambah</span>', '12 + 16 = 28']); } },
/* 5 Kenal Tolak */
nPokok: { tj: 'Tinggal Berapa?', sp: '2.2.1', hlm: 43, c: 'Tekan 1 burung.', m() {
  let b = -1, k = -1; const G = papar('<div></div>'), T2 = papar(`<div class="kerja" style="gap:30px;min-height:76px">${ay('4 burung')}${ay('4 katak')}</div>`);
  const l = () => { G.innerHTML = `<svg class="ik1" width="980" height="302" viewBox="0 0 1180 364" role="group" aria-label="4 burung di dahan, 4 katak di kolam"><path d="M40 364V80q-2-40 20-60l30 4q-14 40-6 70l14 270z" fill="#8A5A2B"/><path d="M70 150q200-26 500 0v16q-300-20-500 6z" fill="#8A5A2B"/><circle cx="62" cy="62" r="60" fill="#58B848"/><circle cx="600" cy="150" r="34" fill="#58B848"/><circle cx="634" cy="172" r="26" fill="#6CC75B"/><ellipse cx="880" cy="280" rx="290" ry="80" fill="#5CB8E6"/>${[0, 1, 2, 3].map(i => `<ellipse cx="${680 + i * 134}" cy="${288 + (i % 2) * 26}" rx="58" ry="17" fill="#3FA535"/>`).join('')}
    ${[0, 1, 2, 3].map(i => i === b ? di('terbang', 640, 4, 108) : di('burung', 140 + i * 104, 62, 92, `class="brg1" ${BTG} aria-label="Burung"`)).join('')}${[0, 1, 2, 3].map(i => i === k ? di('katak', 1080, 90, 96) : di('katak', 632 + i * 134, 205 + (i % 2) * 26, 96, `class="ktk1" ${BTG} aria-label="Katak"`)).join('')}</svg>`;
    tekan('.brg1', (g, i) => { if (b >= 0) return silap('Seekor sahaja.'); b = i; ton(520, 700); l(); T2.children[0].outerHTML = H('4 kurang 1 jadi 3'); betul('Sekarang, tekan 1 katak.'); });
    tekan('.ktk1', (g, i) => { if (b < 0) return silap('Tekan burung dahulu.'); if (k >= 0) return; k = i; l(); T2.children[1].outerHTML = H('4 kurang 1 jadi 3'); siap('Tinggal 3!'); }); }; l();
} },
nOren: { tj: '4 − 1', sp: '2.2.1', hlm: 44, c: 'Ada 4 oren. Beri 1.', m() { let e; belajar([() => { e = papar(`<div class="cuba" style="gap:20px"><div class="kerja" id="or" style="gap:60px"><span class="kumpul">${ulang(4, () => ob('oren', 98))}</span></div></div>`); }, () => { $('#or').innerHTML = `<span class="kumpul">${ulang(3, () => ob('oren', 98))}</span><span class="kumpul muncul">${ob('oren', 98)}</span>`; cakap('1 oren diberi.'); }, () => { e.insertAdjacentHTML('beforeend', `<div class="muncul">${kb(4, U, 56, i => i === 3)}</div>`); cakap('Pangkah 1.'); }, () => { e.insertAdjacentHTML('beforeend', `<div class="muncul">${ay(`4 ${tn('kurang')} 1 ${sm('jadi')} 3`)}</div>`); cakap('Sebut bersama-sama.'); }, () => { e.lastElementChild.innerHTML = ay(`4 ${tn('−')} 1 ${sm('=')} 3`); cakap('− ialah tolak.'); }, () => { e.insertAdjacentHTML('beforeend', H(`4 ${tn('tolak')} 1 ${sm('sama dengan')} 3`)); cakap('Tolak jadi semakin sedikit.'); }]); } },
nLawan: { tj: 'Tambah Lawannya Tolak', sp: '2.2.1', hlm: 44, c: 'Sebut. Kemudian tekan kad.', m() { const S = [['3 dan 1 jadi 4', '3 + 1 = 4'], ['4 kurang 1 jadi 3', '4 − 1 = 3'], ['1 dan 3 jadi 4', '1 + 3 = 4'], ['4 kurang 3 jadi 1', '4 − 3 = 1']], b = new Set(); papar(`<div class="kerja" style="gap:44px">${ikatan(3, 1, 4, 1.1)}<div class="lw">${S.map(s => `<button type="button" class="kad lwk"><span>${s[0]}</span><b>&nbsp;</b></button>`).join('')}</div></div>`); klik('.lwk', (k, i) => { if (b.has(i)) return; b.add(i); k.classList.add('ok'); k.lastElementChild.innerHTML = `<span class="muncul">${S[i][1]}</span>`; ton(520 + i * 60); if (b.size === 4) siap('Tambah lawannya tolak!'); }); } },
nCari: { tj: 'Guna Ikatan', sp: '2.2.1', hlm: 44, c: 'Lihat ikatan nombor.', m() { const g = ikatan(6, 4, 10, .82); soalG([[g, '6 + 4 = ?', 10, [9, 10, 2], '6 + 4 = 10'], [g, '10 − 6 = ?', 4, [4, 6, 5], '10 − 6 = 4'], [g, '10 − 4 = ?', 6, [4, 7, 6], '10 − 4 = 6']]); } },
ingat5: { tj: 'Ingat!', sp: '2.2.1', hlm: 44, c: 'Salin dalam buku.', m() { ingat(['4 kurang 1 jadi 3', '<span>4 <mark>−</mark> 1 <mark>=</mark> 3</span>', '<span><mark>Tolak</mark> jadi semakin sedikit</span>']); } },
/* 6 Tolak hingga 10 */
hTelur: { tj: '7 − 2', sp: '2.2.2', hlm: 45, c: '2 telur menetas. Pangkah!', m() { const x = new Set(), L = Lazim('−', [7, 2], { kpl: false, m: 0 }), G = papar('<div></div>'), W = papar(ay('7 − 2')); const l = () => { G.innerHTML = `<div class="tlr">${ulang(7, i => `<button type="button" class="tl ${x.has(i) ? 'x2' : ''}" aria-label="Telur">${ob('telur', 118)}</button>`)}</div>`; klik('.tl', (_, i) => { if (x.has(i) || x.size === 2) return; x.add(i); ton(600 - x.size * 60); l(); cakap(`Tolak ${x.size}.`); if (x.size === 2) { W.outerHTML = `<div class="kerja">${L.html}${H('7 − 2 = 5')}</div>`; semua(L); siap('Tinggal 5 telur.'); } }); }; l(); } },
hKiub: { tj: '8 − 5', sp: '2.2.2', hlm: 46, c: 'Cabut 5 kiub.', m() { cabut(8, 5, 68); } },
hLompat: { tj: '9 − 4', sp: '2.2.2', hlm: 46, c: 'Lompat ke belakang.', m() { lompat(9, 9, -1, 4); } },
cuba6: { tj: 'Cuba Ini', sp: '2.2.2', hlm: 46, c: 'Kira baki.', m() { soalG([sK(5, 2, [3, 4, 7]), sK(6, 3, [2, 9, 3]), sK(8, 7, [2, 1, 0]), sK(9, 2, [7, 6, 8])]); } },
ingat6: { tj: 'Ingat!', sp: '2.2.2', hlm: 45, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Tolak</mark> kira baki</span>', '7 − 2 = 5', '9 − 4 = 5']); } },
/* 7 Tolak hingga 30 */
vKiub: { tj: '14 − 3', sp: '2.2.2', hlm: 47, c: 'Cabut 3 kiub.', m() { cabut(14, 3, 60); } },
vBingkai: { tj: '15 − 8', sp: '2.2.2', hlm: 48, c: 'Pangkah 8.', m() { pangkahBingkai(15, 8); } },
vTukar: { tj: '20 − 6', sp: '2.2.2', hlm: 48, c: 'Ada 0 sa. Cukup?', m() { ajarTolak(20, 6); } },
wBlok: { tj: '29 − 6', sp: '2.2.2', hlm: 49, c: 'Pangkah 6 sa.', m() { pangkah(29, 6); } },
wTukar: { tj: '22 − 5', sp: '2.2.2', hlm: 49, c: '2 sa. Cukup?', m() { pangkah(22, 5); } },
wDua: { tj: '30 − 17', sp: '2.2.2', hlm: 50, c: 'Tukar 1 puluh dahulu.', m() { ajarTolak(30, 17); } },
cuba7: { tj: 'Cuba Ini', sp: '2.2.2', hlm: 50, c: '', m() { cubaKira([cL('−', 19, 6), cL('−', 11, 5), cL('−', 13, 4), cL('−', 29, 5), cL('−', 23, 6), cL('−', 21, 12)]); } },
ingat7: { tj: 'Ingat!', sp: '2.2.2', hlm: 49, c: 'Salin dalam buku.', m() { ingat(['<span>Tolak <span class="s">sa</span> dahulu</span>', '<span>Kemudian, tolak <span class="p">puluh</span></span>', '<span>Tidak cukup? <span class="p">1 puluh</span> = <span class="s">10 sa</span></span>']); } },
/* 8 Selesaikan Tolak */
xCongak: { tj: 'Congak', sp: '2.2.2', hlm: 48, c: 'Jawab tanpa menulis!', m() { congak([[9, '−', 3], [10, '−', 5], [16, '−', 10], [12, '−', 3], [17, '−', 8], [18, '−', 9]]); } },
xBar: { tj: '17 − 7', sp: '2.2.2', hlm: 47, c: 'Lihat model bar.', m() { const L = Lazim('−', [17, 7], { m: 0 }); belajar([() => papar(`<div class="kerja" style="gap:50px"><div class="cuba" id="kr" style="gap:26px"><div id="br">${barJ(7, 10, 17, 700, 1)}</div>${ay('17 − 7 = ?')}</div>${L.html}</div>`), ...L.ev.map(v => () => { L.buat(v); cakap(kata1(v) + '.'); }), () => { $('#br').innerHTML = barJ(7, 10, 17, 700, 1).replace('>?<', '>10<'); $('#kr').lastElementChild.outerHTML = H('17 − 7 = 10'); cakap('7 dan 10 jadi 17.'); }]); } },
xTomato: { tj: 'Tomato', sp: '2.2.3', hlm: 51, c: 'Ibu masak 6. Pangkah!', m() { papar(`<div class="kerja" style="gap:14px">${ob('tomato', 84)}${ay('16 tomato, masak 6')}</div>`); pangkahBingkai(16, 6, '16 − 6 = 10. Tinggal 10 tomato', 92); } },
xKambing: { tj: 'Beza', sp: '2.2.3', hlm: 52, c: 'Siapa ada lebih banyak?', m() { masalah({ A1: ['Johan', 'kambing', 14, 14], B1: ['Muthu', 'kambing', 9, 9], soalan: 'Beza bilangan kambing?', op: '−', N: [14, 9], rajah: `<div class="rjb" style="text-align:left">${kb(14, U, 48)}<div style="display:flex;margin-top:8px">${kb(9, K, 48)}${kurung(240, '?', 1)}</div></div>`, jawab: 'Beza kambing ialah 5' }); } },
xManik: { tj: 'Kurang Daripada', sp: '2.2.3', hlm: 52, c: 'Manik Janet lebih sedikit.', m() { masalah({ A1: ['Hana', 'manik', 23, 23], B1: ['Janet', 'manik', null, '15 kurang daripada Hana'], soalan: 'Berapa manik Janet?', op: '−', N: [23, 15], rajah: barB(8, 15, 23, '?', 'kurang 15', 1), jawab: 'Janet ada 8 manik' }); } },
xDomino: { tj: 'Domino Pintar', sp: '2.2.3', hlm: 53, c: 'Kira. Cari jawapannya.', m() {
  let k = 0, n = 1; papar(`<div class="dm">${D53.map(([a, x, o, y], i) => `<button type="button" class="dk1" data-i="${i}"><b>${a}</b><span>${o ? `${x} ${o} ${y}` : x}</span></button>`).join('')}</div>`); const T2 = papar(ay('10 − 3 = ?')); const D = P.querySelectorAll('.dk1'); D[0].classList.add('kini');
  klik('.dk1', (b, i) => { if (i === k || b.classList.contains('ok') || k === 11) return; const [, x, o, y] = D53[k], r = kira(x, o, y); if (D53[i][0] !== r) { goyang(b); return silap(`${x} ${o} ${y} = ?`); } D[k].classList.remove('kini'); D[k].classList.add('ok'); k = i; n++; D[k].classList.add('kini'); if (k === 11) { D[k].className = 'dk1 ok'; T2.outerHTML = H('16 + 14 = 30. Tamat!'); return siap('Semua kad bersambung!'); } betul(`${x} ${o} ${y} = ${r}`); T2.innerHTML = `${D53[k].slice(1).join(' ')} = ?`; });
} },
xRumah: { tj: 'Nombor Rumah', sp: '2.2.3', hlm: 54, c: 'Cari nombor rumah.', m() { rantai([['Kamal', rumah('#6FA3DC', '#C98A4B'), 19], ['Umar', rumah('#5DBB4C', '#8A5A2B'), null], ['Tan', rumah('#F27BA5', '#8E5BD0'), null], ['Banu', rumah('#FFB25C', '#2D8CA6'), null], ['Mei Mei', rumah('#B79CE8', '#E0705A'), 28]], [['Umar: kurang 5 daripada Kamal', 1, 14, [13, 14, 24], '19 − 5 = 14'], ['Tan: kurang 18 daripada Mei Mei', 2, 10, [10, 20, 9], '28 − 18 = 10'], ['Banu: beza rumah Umar dan Tan', 3, 4, [24, 5, 4], '14 − 10 = 4'], ['Beza rumah Mei Mei dan Kamal?', -1, 9, [8, 9, 11], '28 − 19 = 9']]); } },
ingat8: { tj: 'Ingat!', sp: '2.2.3', hlm: 52, c: 'Salin dalam buku.', m() { ingat(['<span><mark>Tinggal</mark> dan <mark>beza</mark> kita tolak</span>', '<span><mark>Kurang daripada</mark> kita tolak</span>', '14 − 9 = 5']); } }
};
/* ==================== SUBTOPIK ==================== */
const iK = (a, b) => `<span style="display:flex;gap:6px">${kb(a, U, 26)}${kb(b, K, 26)}</span>`;
const SUB = [
  { nama: 'Kenal Tambah', w: '#FFC4DC', i: '4 + 2', s: ['kKumbang', 'kHarimau', 'kIkatan', 'kSimbol', 'ingat1'] },
  { nama: 'Tambah hingga 10', w: '#BFE8A8', i: iK(3, 3), s: ['sBunga', 'sKubus', 'sLompat', 'cuba2', 'ingat2'] },
  { nama: 'Tambah hingga 30', w: '#8FD8F7', i: '11 + 19', s: ['tKubus', 'tBar', 'tKumpul', 'cuba3', 'uBlok', 'uKumpul', 'cuba4', 'ingat3'] },
  { nama: 'Selesaikan Tambah', w: '#FFE08A', i: ob('guli', 50) + '', s: ['mCongak', 'mBingkai', 'mBunga', 'mGuli', 'mCili', 'mAdam', 'ingat4'] },
  { nama: 'Kenal Tolak', w: '#FFD0A8', i: '4 − 1', s: ['nPokok', 'nOren', 'nLawan', 'nCari', 'ingat5'] },
  { nama: 'Tolak hingga 10', w: '#C9F2D9', i: ob('telur', 52), s: ['hTelur', 'hKiub', 'hLompat', 'cuba6', 'ingat6'] },
  { nama: 'Tolak hingga 30', w: '#E3CCFF', i: '30 − 17', s: ['vKiub', 'vBingkai', 'vTukar', 'wBlok', 'wTukar', 'wDua', 'cuba7', 'ingat7'] },
  { nama: 'Selesaikan Tolak', w: '#A8E6E0', i: ob('tomato', 50), s: ['xCongak', 'xBar', 'xTomato', 'xKambing', 'xManik', 'xDomino', 'xRumah', 'ingat8'] }
];
mulaNota();
