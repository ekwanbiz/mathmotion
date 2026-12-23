'use strict';
/* Tahun 3 · Bab 8: Koordinat. Buku teks Jilid 2 hlm 97–106.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 3 · Bab 8', tajuk: 'Koordinat' };
const MR = '#C4006E', DK = '#23304A';
const teks = (x, y, t, z = 40, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}">${t}</text>`;
const grs = (x1, y1, x2, y2, w = DK, t = 4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${w}" stroke-width="${t}" stroke-linecap="round" fill="none"/>`;
/* ---------- alat kecil ---------- */
const KT = '<span class="ktk">?</span>', S2 = t => `<span style="white-space:nowrap">${t}</span>`, B2 = t => `<div class="besar" style="font-size:54px;letter-spacing:0">${t}</div>`;
const gb = (w, h, d, s = 1) => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${d}</svg>`;
const brg = (g, h) => `<div class="brg">${g}<span class="hrg">${h}</span></div>`;
// soalan dengan rajah tetap di sebelah kiri. Q: [[teks, jawapan, [pilihan], petunjuk, kiri baharu?]]
function soalSisi(kiri, Q) {
  let q = 0; const ini = kini, w = papar(`<div class="ss"><div class="sk">${kiri}</div><div class="sn"></div></div>`), n = w.lastElementChild;
  const tanya = () => { const [t, j, p, tip, k] = Q[q]; if (k) w.firstElementChild.innerHTML = k; let kunci = false; n.innerHTML = `<div class="tny" style="font-size:40px">${t}</div>${p.map(x => `<button type="button" class="kad" style="font-size:34px" data-v="${x}">${x}</button>`).join('')}`;
    n.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, 1300); } }); };
  tanya();
}
/* ---------- gambar kecil 48 x 48 ---------- */
const muka = (r, t = '#C98A5B') => `<circle cx="24" cy="24" r="19" fill="${t}"/><path d="M5 22Q6 3 24 3t19 19q-8-9-19-9T5 22z" fill="${r}"/><circle cx="17" cy="25" r="2.6" fill="${DK}"/><circle cx="31" cy="25" r="2.6" fill="${DK}"/><path d="M16 33q8 6 16 0" stroke="${DK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
const tudung = w => `<path d="M24 2Q4 4 4 28q0 14 8 18h24q8-4 8-18Q44 4 24 2z" fill="${w}"/><circle cx="24" cy="23" r="13" fill="#E8B88A"/><circle cx="19" cy="22" r="2.2" fill="${DK}"/><circle cx="29" cy="22" r="2.2" fill="${DK}"/><path d="M18 29q6 4 12 0" stroke="${DK}" stroke-width="2.4" fill="none"/>`;
const I = {
  petani: '<path d="M2 20Q24-8 46 20z" fill="#E6B84A"/><circle cx="24" cy="26" r="13" fill="#D9A070"/><circle cx="19" cy="26" r="2.4" fill="#23304A"/><circle cx="29" cy="26" r="2.4" fill="#23304A"/><path d="M12 48q0-10 12-10t12 10z" fill="#3C8DDB"/>',
  pondok: '<path d="M24 2 2 22h44z" fill="#B5702A"/><path d="M8 22h32v24H8z" fill="#E6B67E"/><path d="M19 28h11v18H19z" fill="#6B3F1A"/>',
  cawan: '<path d="M6 16h28v16q0 10-14 10T6 32z" fill="#F26FA8"/><path d="M34 20q10 0 8 8t-9 5" stroke="#F26FA8" stroke-width="5" fill="none"/><ellipse cx="20" cy="16" rx="14" ry="5" fill="#fff"/><path d="M2 44h36" stroke="#8E5BD0" stroke-width="5" stroke-linecap="round"/>',
  langgar: '<path d="M4 32q0-14 20-14t20 14v6H4z" fill="#3C8DDB"/><path d="M2 36h44v7H2z" fill="#FFC21A"/><path d="M24 18V6" stroke="#23304A" stroke-width="3"/><circle cx="24" cy="5" r="4" fill="#E0303F"/>',
  hantu: '<path d="M24 2 4 18v28h40V18z" fill="#5B4A8A"/><path d="M14 44V28q0-9 10-9t10 9v16l-5-4-5 4-5-4z" fill="#fff"/><circle cx="20" cy="28" r="2.4" fill="#23304A"/><circle cx="28" cy="28" r="2.4" fill="#23304A"/>',
  api: '<path d="M4 20h26v18H4z" fill="#E0303F"/><path d="M28 10h14v28H28z" fill="#3A4668"/><path d="M31 14h8v8h-8z" fill="#BFE9FF"/><path d="M8 8h8v12H8z" fill="#3A4668"/><circle cx="12" cy="40" r="6" fill="#23304A"/><circle cx="35" cy="40" r="6" fill="#23304A"/>',
  roda: '<circle cx="24" cy="21" r="17" fill="none" stroke="#8E5BD0" stroke-width="4"/><path d="M24 4v34M7 21h34M12 9l24 24M36 9 12 33" stroke="#8E5BD0" stroke-width="2"/><g fill="#FFC21A"><circle cx="24" cy="4" r="4"/><circle cx="41" cy="21" r="4"/><circle cx="24" cy="38" r="4"/><circle cx="7" cy="21" r="4"/></g><path d="M24 21 14 47M24 21l10 26" stroke="#23304A" stroke-width="3"/>',
  itik: '<ellipse cx="22" cy="32" rx="17" ry="11" fill="#FFD23F"/><circle cx="34" cy="18" r="9" fill="#FFD23F"/><path d="M42 17l6 3-6 3z" fill="#F0702A"/><circle cx="36" cy="16" r="2" fill="#23304A"/><path d="M0 42q6-5 12 0t12 0 12 0 12 0" stroke="#3C8DDB" stroke-width="4" fill="none"/>',
  bendera: w => `<path d="M8 4v42" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/><path d="M11 6h33l-8 11 8 11H11z" fill="${w}"/>`,
  ting: '<g fill="#fff" stroke="#23304A" stroke-width="3"><path d="M17 34h14v12H17zM17 22h14v12H17zM5 11h14v11H5zM29 11h14v11H29zM17 1h14v10H17z"/></g>',
  gasing: '<path d="M4 18h40Q40 38 24 44 8 38 4 18z" fill="#E0303F"/><path d="M4 18q20-10 40 0-20 9-40 0z" fill="#FFC21A"/><path d="M24 14V4M24 44v4" stroke="#23304A" stroke-width="5"/>',
  guli: '<circle cx="15" cy="17" r="10" fill="#3C8DDB"/><circle cx="34" cy="20" r="10" fill="#3FA84A"/><circle cx="23" cy="36" r="10" fill="#E0303F"/><g fill="#fff"><circle cx="12" cy="13" r="3"/><circle cx="31" cy="16" r="3"/><circle cx="20" cy="32" r="3"/></g>',
  congkak: '<path d="M2 22q2-9 10-9h24q8 0 10 9 0 14-22 14T2 22z" fill="#A8622A"/><g fill="#5A3414"><circle cx="9" cy="23" r="4"/><circle cx="18" cy="20" r="3"/><circle cx="25" cy="20" r="3"/><circle cx="32" cy="20" r="3"/><circle cx="18" cy="28" r="3"/><circle cx="25" cy="28" r="3"/><circle cx="32" cy="28" r="3"/><circle cx="40" cy="23" r="4"/></g>',
  tin: '<g fill="#B8C4D6" stroke="#5B6680" stroke-width="2.5"><path d="M4 32h12v14H4zM18 32h12v14H18zM32 32h12v14H32zM11 17h12v14H11zM25 17h12v14H25zM18 2h12v14H18z"/></g>',
  lawi: '<path d="M22 44Q4 24 10 4q12 10 14 38zM24 44Q22 20 32 2q8 18-6 42z" fill="#3FA84A"/><path d="M26 44q4-20 18-26 0 18-16 28z" fill="#E0303F"/><circle cx="24" cy="44" r="4" fill="#FFC21A"/>',
  batu: '<g stroke="#8A2A20" stroke-width="2.5"><path d="M14 4l10 16H4z" fill="#E0605A"/><path d="M34 6l10 16H24z" fill="#F0902A"/><path d="M14 26l10 16H4z" fill="#FFC21A"/><path d="M34 26l10 16H24z" fill="#E0605A"/></g>',
  teropong: '<path d="M6 14h12l3 26H2zM30 14h12l4 26H27z" fill="#2FA79B"/><path d="M18 18h12v10H18z" fill="#23304A"/><path d="M7 6h10v8H7zM31 6h10v8H31z" fill="#23304A"/>',
  cermin: '<circle cx="13" cy="26" r="10" fill="#D8F2FF" stroke="#23304A" stroke-width="4"/><circle cx="36" cy="26" r="10" fill="#D8F2FF" stroke="#23304A" stroke-width="4"/><path d="M23 25q1.5-3 3 0" stroke="#23304A" stroke-width="4" fill="none"/>',
  lampu: '<path d="M10 44h22" stroke="#C98A00" stroke-width="6" stroke-linecap="round"/><path d="M20 42V28l10-12" stroke="#C98A00" stroke-width="4" fill="none"/><path d="M22 16 34 4l12 16z" fill="#FFC21A"/>',
  pembesar: '<circle cx="20" cy="19" r="15" fill="#D8F2FF" stroke="#5B6680" stroke-width="5"/><path d="M31 31 44 44" stroke="#5B6680" stroke-width="7" stroke-linecap="round"/>',
  gajah: '<ellipse cx="20" cy="26" rx="18" ry="14" fill="#9AA6BA"/><circle cx="36" cy="18" r="11" fill="#9AA6BA"/><ellipse cx="29" cy="18" rx="7" ry="9" fill="#7F8CA3"/><path d="M44 20q4 12-2 20" stroke="#9AA6BA" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M9 36v10M29 36v10" stroke="#7F8CA3" stroke-width="8"/><circle cx="39" cy="15" r="2" fill="#23304A"/>',
  tapir: '<ellipse cx="22" cy="26" rx="19" ry="13" fill="#2B3148"/><path d="M8 18q12-10 22-3 6 10 0 22-12 4-22-2-5-9 0-17z" fill="#fff"/><path d="M34 16q12-6 12 10l1 6-6-2q-8 2-10-4z" fill="#2B3148"/><path d="M9 36v10M31 36v10" stroke="#2B3148" stroke-width="7"/><circle cx="39" cy="19" r="2" fill="#fff"/>',
  harimau: '<circle cx="24" cy="26" r="19" fill="#F0902A"/><circle cx="9" cy="10" r="6" fill="#F0902A"/><circle cx="39" cy="10" r="6" fill="#F0902A"/><path d="M24 8v8M16 9l2 7M32 9l-2 7M6 26h7M42 26h-7M8 34l6-2M40 34l-6-2" stroke="#23304A" stroke-width="3"/><ellipse cx="24" cy="34" rx="9" ry="7" fill="#fff"/><circle cx="17" cy="23" r="2.6" fill="#23304A"/><circle cx="31" cy="23" r="2.6" fill="#23304A"/><path d="M21 31h6l-3 4z" fill="#23304A"/>',
  badak: '<ellipse cx="19" cy="28" rx="18" ry="14" fill="#A88A96"/><path d="M28 16q18-6 19 10 0 12-10 11-12 0-12-9z" fill="#B89AA6"/><path d="M8 38v8M27 38v8" stroke="#8A6E7A" stroke-width="8"/><circle cx="35" cy="19" r="2.2" fill="#23304A"/><circle cx="43" cy="27" r="1.8" fill="#5A4450"/><circle cx="30" cy="13" r="3" fill="#A88A96"/>',
  utan: '<circle cx="24" cy="24" r="21" fill="#D9622A"/><ellipse cx="24" cy="28" rx="14" ry="13" fill="#F7C9A0"/><circle cx="19" cy="22" r="2.6" fill="#23304A"/><circle cx="29" cy="22" r="2.6" fill="#23304A"/><path d="M17 33q7 5 14 0" stroke="#23304A" stroke-width="3" fill="none"/>',
  enggang: '<path d="M6 46q0-28 18-34 12 0 12 12 0 16-14 22z" fill="#23304A"/><path d="M32 14q14-2 16 14-8-6-15-4z" fill="#FFC21A"/><path d="M28 9q8-8 15 2l-10 3z" fill="#F0702A"/><circle cx="28" cy="17" r="3" fill="#fff"/><path d="M8 40h14v8H8z" fill="#fff"/>',
  belon: '<ellipse cx="24" cy="19" rx="15" ry="18" fill="#F0702A"/><path d="M24 37v10" stroke="#23304A" stroke-width="2.5"/><circle cx="18" cy="12" r="4" fill="#fff" opacity=".7"/>',
  agar: '<path d="M8 36q0-26 16-26t16 26z" fill="#E0303F"/><ellipse cx="24" cy="38" rx="21" ry="5" fill="#fff" stroke="#8895AE" stroke-width="2"/><path d="M16 30q0-12 6-14" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>',
  hadiah: '<path d="M6 18h36v28H6z" fill="#3C8DDB"/><path d="M3 12h42v9H3z" fill="#5AB4F0"/><path d="M21 12h6v34h-6z" fill="#E0303F"/><path d="M24 12Q10 10 14 3q8-2 10 9 2-11 10-9 4 7-10 9z" fill="#E0303F"/>',
  kek: '<path d="M6 24h36v18H6z" fill="#fff" stroke="#C9B48A" stroke-width="3"/><path d="M6 24q0-8 18-8t18 8q-4 8-9 2-4 8-9 0-5 8-9 0-5 5-9-2z" fill="#F7A6C4"/><path d="M24 16V6" stroke="#3C8DDB" stroke-width="4"/><circle cx="24" cy="4" r="3" fill="#FFC21A"/>',
  biskut: '<circle cx="24" cy="24" r="20" fill="#C98A4B"/><g fill="#5A3414"><circle cx="16" cy="17" r="3.5"/><circle cx="30" cy="15" r="3.5"/><circle cx="34" cy="28" r="3.5"/><circle cx="21" cy="29" r="3.5"/><circle cx="27" cy="38" r="3"/><circle cx="11" cy="28" r="3"/></g>',
  taman: '<path d="M2 34h44v12H2z" fill="#3FA84A"/><path d="M12 36V22M24 36V16M36 36V22" stroke="#1F7A3A" stroke-width="3"/><circle cx="12" cy="19" r="7" fill="#F26FA8"/><circle cx="24" cy="12" r="8" fill="#FFC21A"/><circle cx="36" cy="19" r="7" fill="#E0303F"/><g fill="#fff"><circle cx="12" cy="19" r="2.5"/><circle cx="24" cy="12" r="3"/><circle cx="36" cy="19" r="2.5"/></g>',
  sains: '<path d="M19 4h10v14l13 22q2 6-4 6H10q-6 0-4-6l13-22z" fill="#D8F2FF" stroke="#5B6680" stroke-width="3"/><path d="M13 32h22l6 10H7z" fill="#8E5BD0"/><circle cx="20" cy="38" r="2.5" fill="#fff"/><circle cx="29" cy="35" r="2" fill="#fff"/>',
  muzium: '<path d="M24 3 2 18h44z" fill="#B5502A"/><path d="M4 18h40v5H4zM4 40h40v6H4z" fill="#E6C79A"/><path d="M10 23v17M20 23v17M29 23v17M38 23v17" stroke="#E6C79A" stroke-width="6"/>',
  burung: '<ellipse cx="22" cy="28" rx="16" ry="12" fill="#3FA84A"/><circle cx="34" cy="16" r="10" fill="#FFC21A"/><path d="M43 14l5 4-6 3z" fill="#E0303F"/><circle cx="36" cy="14" r="2" fill="#23304A"/><path d="M8 24q10-6 20 4-8 8-20-4z" fill="#3C8DDB"/><path d="M20 40v7M27 39v8" stroke="#C98A00" stroke-width="3"/>',
  tema: '<path d="M8 46V8M40 46V20" stroke="#5B6680" stroke-width="4"/><path d="M8 8q6 20 18 20t18 14" stroke="#F0702A" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M0 46q6-5 12 0t12 0 12 0 12 0" stroke="#3C8DDB" stroke-width="5" fill="none"/>',
  gaun: '<path d="M16 4h4q4 5 8 0h4v14l12 26H4l12-26z" fill="#F26FA8"/><path d="M16 18h16" stroke="#3C8DDB" stroke-width="4"/>',
  tidur: '<path d="M12 4 2 12l5 9 4-3v20h15V18l4 3 5-9L25 4q-6 5-13 0z" fill="#A9C4F0"/><path d="M30 26h14v20h-5l-2-12-2 12h-5z" fill="#7F9FD9"/><g fill="#fff"><circle cx="16" cy="16" r="2"/><circle cx="22" cy="24" r="2"/><circle cx="15" cy="31" r="2"/></g>',
  sukan: '<path d="M12 4 2 12l5 9 4-3v20h15V18l4 3 5-9L25 4q-6 5-13 0z" fill="#7ED33B"/><path d="M30 22h14v24h-5l-2-14-2 14h-5z" fill="#23304A"/><path d="M42 24v20" stroke="#fff" stroke-width="2"/>',
  sekolah: '<path d="M12 4 2 12l5 9 4-3v20h15V18l4 3 5-9L25 4q-6 5-13 0z" fill="#fff" stroke="#8895AE" stroke-width="2"/><path d="M30 18h14v28H30z" fill="#1D3F8F"/>',
  bas: '<rect x="3" y="10" width="42" height="28" rx="6" fill="#E0303F"/><path d="M8 15h9v10H8zM20 15h9v10h-9zM32 15h9v10h-9z" fill="#fff"/><circle cx="13" cy="39" r="6" fill="#23304A"/><circle cx="35" cy="39" r="6" fill="#23304A"/>'
};
/* ---------- grid: lajur huruf (paksi mengufuk), baris nombor (paksi mencancang) ---------- */
const HRF = 'ABCDE';
// K: { A3: [ikon, 'nama|baris dua'] }. o: { l, b bilangan lajur/baris, w, h saiz petak, latar }
function grid(K, o) {
  // telefon tegak: petak lebih tinggi supaya senang ditekan, gambar di atas nama
  const { l, b, w, bk = '#F0902A' } = o, tgi = adaHP() && !o.latar && w < 165 && o.h < 90 && (o.tekan || Object.values(K).some(x => x[1])), h = tgi ? 130 : o.h, X = i => 54 + i * w, Y = j => 10 + (b - 1 - j) * h, W = 54 + l * w + 12, T = 10 + b * h + 48;
  const isi = (k, i, j) => { if (!K[k]) return ''; const [g, n] = K[k], t = n ? n.split('|') : [], s = Math.min(h - 16, n ? o.s || 40 : w - 20), x = X(i), y = Y(j);
    if (tgi && n) return `<svg x="${x + w / 2 - 26}" y="${y + (t.length > 1 ? 8 : 20)}" width="52" height="52" viewBox="0 0 48 48">${g}</svg>${t.map((q, r) => teks(x + w / 2, y + (t.length > 1 ? 86 : 104) + r * 28, q, 26)).join('')}`;
    return `<svg x="${n ? x + 6 : x + (w - s) / 2}" y="${y + (h - s) / 2}" width="${s}" height="${s}" viewBox="0 0 48 48">${g}</svg>${t.map((q, r) => teks(x + s + 11, y + h / 2 + 8 + (r - (t.length - 1) / 2) * 25, q, 22, DK, 'start').replace('<text', '<text stroke="#fff" stroke-width="5" paint-order="stroke"')).join('')}`; };
  return `<svg class="gb grd${tgi ? ' tgi' : ''}" style="--t:${58 + b * o.h}px" width="${W}" height="${T}" viewBox="0 0 ${W} ${T}" role="group" aria-label="Grid ${l} lajur ${b} baris"><rect width="${W}" height="${T}" rx="22" fill="${bk}"/><rect x="54" y="10" width="${l * w}" height="${b * h}" fill="#F4FBFF"/>${o.latar || ''}<g class="jejak"></g>${Array.from({ length: b }, (_, j) => Array.from({ length: l }, (_, i) => { const k = HRF[i] + (j + 1); return `<g class="ptk" data-k="${k}" ${o.tekan ? `role="button" tabindex="0" aria-label="Petak ${k}" style="cursor:pointer"` : ''}><rect x="${X(i)}" y="${Y(j)}" width="${w}" height="${h}" fill="#fff" fill-opacity="0" stroke="${DK}" stroke-width="2.5"/><g class="isi">${o.sorok ? '' : isi(k, i, j)}</g></g>`; }).join('')).join('')}${Array.from({ length: l }, (_, i) => `<g class="ph" data-i="${i}"><circle cx="${X(i) + w / 2}" cy="${T - 25}" r="20" fill="#fff"/>${teks(X(i) + w / 2, T - 15, HRF[i], 30)}</g>`).join('')}${Array.from({ length: b }, (_, j) => `<g class="pv" data-j="${j}"><circle cx="28" cy="${Y(j) + h / 2}" r="20" fill="#fff"/>${teks(28, Y(j) + h / 2 + 10, j + 1, 30)}</g>`).join('')}</svg>`;
}
const cat = (e, q, w) => e.querySelectorAll(q).forEach(c => c.setAttribute('fill', w));
const sorot = (e, k, langkah = 3) => { cat(e, '.ptk>rect', '#fff'); e.querySelectorAll('.ptk>rect').forEach(r => r.setAttribute('fill-opacity', 0)); cat(e, '.ph>circle,.pv>circle', '#fff'); if (!k) return; const i = HRF.indexOf(k[0]), j = +k[1] - 1;
  const w = (q, c) => e.querySelectorAll(q).forEach(g => { g.firstElementChild.setAttribute('fill', c); g.firstElementChild.setAttribute('fill-opacity', .75); });
  if (langkah & 1) { w(`.ptk[data-k^="${k[0]}"]`, '#CFE4FF'); cat(e, `.ph[data-i="${i}"]>circle`, '#FFE27A'); } if (langkah & 2) { w(`.ptk[data-k$="${k[1]}"]`, '#FFD9E6'); cat(e, `.pv[data-j="${j}"]>circle`, '#FFE27A'); } if (langkah === 3) w(`.ptk[data-k="${k}"]`, '#FFE27A'); };
const padaKlik = (e, fn) => e.querySelectorAll('.ptk').forEach(g => { g.onclick = () => fn(g.dataset.k, g); g.onkeydown = x => { if (x.key === 'Enter' || x.key === ' ') { x.preventDefault(); x.stopPropagation(); fn(g.dataset.k, g); } }; });
const dua = (kiri, kanan) => papar(`<div class="ss gs"><div class="sk">${kiri}</div><div class="kn">${kanan}</div></div>`);
// tekan petak. Q: [[arahan, petak, jawapan ditunjuk, petunjuk]]
function tekanPetak(K, o, Q, akhir) {
  let q = 0, kunci = false; const ini = kini, e = dua(grid(K, { ...o, tekan: 1 }), '<div class="tny"></div><div class="jws"></div>');
  const l = () => { e.querySelector('.tny').innerHTML = Q[q][0]; e.querySelector('.jws').innerHTML = ''; sorot(e); kunci = false; }; l();
  padaKlik(e, (k, g) => { if (kunci) return; if (k !== Q[q][1]) { g.classList.add('gyg'); setTimeout(() => g.classList.remove('gyg'), 600); return silap(Q[q][3] || `Itu ${k}. Lajur dahulu, kemudian baris.`); } kunci = true; sorot(e, k); if (o.letak) g.querySelector('.isi').innerHTML = o.letak(k, g); e.querySelector('.jws').innerHTML = H(Q[q][2]); if (++q === Q.length) { siap(); akhir && akhir(e); } else { betul(); setTimeout(() => { if (kini === ini) { l(); cakap('Seterusnya!'); } }, 1700); } });
}
// tulis kedudukan: huruf dahulu, kemudian nombor. Q: [[soalan, 'D4']]
function tulisKed(K, o, Q) {
  let q = 0, h = '', kunci = false; const ini = kini, bt = x => `<button type="button" class="bt" data-x="${x}">${x}</button>`;
  const e = dua(grid(K, o), `<div class="tny"></div><div class="besar kd"></div><div class="kk5">${HRF.slice(0, o.l).split('').map(bt).join('')}</div><div class="kk5">${Array.from({ length: o.b }, (_, i) => bt(i + 1)).join('')}</div>`);
  const l = () => { e.querySelector('.tny').innerHTML = Q[q][0]; e.querySelector('.kd').innerHTML = `<span>${h || '_'}</span><span>_</span>`; }; l();
  e.querySelectorAll('.bt').forEach(b => b.onclick = () => { if (kunci) return; const x = b.dataset.x, j = Q[q][1], n = /\d/.test(x); if (!h && n) { goyang(b); return silap('Huruf dahulu. Lihat paksi mengufuk.'); } if (h && !n) return cakap('Sekarang nombor. Lihat paksi mencancang.');
    if (x !== j[h ? 1 : 0]) { goyang(b); return silap(h ? 'Lihat baris.' : 'Lihat lajur.'); } if (!h) { h = x; l(); sorot(e, j, 1); ton(560); return cakap(`Lajur ${x}. Baris berapa?`); }
    kunci = true; e.querySelector('.kd').innerHTML = `<span>${j[0]}</span><span>${j[1]}</span>`; sorot(e, j); if (++q === Q.length) siap(); else { betul(`Lajur ${j[0]}, baris ${j[1]}: ${j}`); setTimeout(() => { if (kini !== ini) return; kunci = false; h = ''; sorot(e); l(); }, 1600); } });
}
/* ---------- sawah: titik rujukan pondok ---------- */
const SW = 150, SH = 104, sx = i => 96 + i * SW - SW / 2, sy = j => 352 - j * SH + SH / 2 - 14;
function sawah(O, laluan = '') { return `<svg class="gb" width="740" height="408" viewBox="0 0 780 430" role="img" aria-label="Petak sawah 4 lajur 3 baris"><rect x="96" y="26" width="${4 * SW}" height="${3 * SH}" fill="#BFE39A"/>${Array.from({ length: 12 }, (_, n) => { const i = n % 4, j = Math.floor(n / 4); return `<rect x="${96 + i * SW}" y="${26 + j * SH}" width="${SW}" height="${SH}" fill="none" stroke="#7A9A4A" stroke-width="4"/>${[0, 1, 2].map(k => `<path d="M${118 + i * SW + k * 50} ${26 + j * SH + 92}q-8-12-10-18m10 18q0-14 0-22m0 22q8-12 10-18" stroke="#5FA83A" stroke-width="3" fill="none"/>`).join('')}`; }).join('')}<svg x="10" y="348" width="76" height="76" viewBox="0 0 48 48">${I.pondok}</svg>${teks(4, 342, 'pondok', 25, DK, 'start')}${laluan}${O.map(([n, i, j]) => `<g class="muncul"><svg x="${sx(i) - 32}" y="${sy(j) - 44}" width="64" height="64" viewBox="0 0 48 48">${I.petani}</svg><rect x="${sx(i) - 44}" y="${sy(j) + 18}" width="88" height="32" rx="10" fill="#fff"/>${teks(sx(i), sy(j) + 43, n, 25)}</g>`).join('')}</svg>`; }
const jejak = (i, j) => `<path d="M48 386H${sx(i) - 0}" stroke="#1668B8" stroke-width="7" stroke-dasharray="4 14" stroke-linecap="round"/>${Array.from({ length: i }, (_, k) => `<circle cx="${sx(k + 1)}" cy="386" r="17" fill="#1668B8"/>${teks(sx(k + 1), 395, k + 1, 24, '#fff')}`).join('')}<path d="M${sx(i) + 56} 386V${sy(j)}" stroke="${MR}" stroke-width="7" stroke-dasharray="4 14" stroke-linecap="round"/>${Array.from({ length: j }, (_, k) => `<circle cx="${sx(i) + 56}" cy="${sy(k + 1)}" r="17" fill="${MR}"/>${teks(sx(i) + 56, sy(k + 1) + 9, k + 1, 24, '#fff')}`).join('')}`;
const NM = ['Raj Jane Khairul Rina Leha', 'Amri Teng Nurinis Musa Chew', 'Jas Ram Jim Sina Ramzi', 'Siva Jimbo Rita Tan Suria', 'Amir Yong Kenneth Emi Kinin'].map(b => b.split(' '));
const RB = ['#3A2A1A', '#23304A', '#5A3414'], TD = { Leha: '#3C8DDB', Suria: '#8E5BD0', Emi: '#F26FA8' };
const MURID = {}; NM.forEach((b, j) => b.forEach((n, i) => MURID[HRF[i] + (j + 1)] = [TD[n] ? tudung(TD[n]) : muka(RB[(i + j) % 3], ['#E8B88A', '#C98A5B', '#D9A070'][(i * 2 + j) % 3]), n]));
const PESTA = { A4: [I.cawan, 'cawan|pusing'], D4: [I.langgar, 'kereta|langgar'], C3: [I.hantu, 'rumah|hantu'], C2: [I.api, 'kereta|api'], E2: [I.roda, 'roda|gergasi'], B1: [I.itik, 'pancing|itik'] };
const BEND = {}; [['B5', 'Johor', '#1D3F8F'], ['D5', 'Sabah', '#5AB4F0'], ['E5', 'Kelantan', '#E0303F'], ['B4', 'Kedah', '#E0303F'], ['C4', 'Pulau|Pinang', '#5AB4F0'], ['E4', 'Terengganu', '#23304A'], ['A3', 'Perlis', '#FFC21A'], ['D3', 'Selangor', '#E0303F'], ['E3', 'Negeri|Sembilan', '#FFC21A'], ['B2', 'Wilayah|Persekutuan', '#1D3F8F'], ['C2', 'Melaka', '#1D3F8F'], ['A1', 'Sarawak', '#FFC21A'], ['D1', 'Pahang', '#23304A'], ['E1', 'Perak', '#23304A']].forEach(([k, n, w]) => BEND[k] = [I.bendera(w), n]);
const TRAD = { A5: [I.ting, 'keting-|ting'], E5: [I.gasing, 'gasing'], D4: [I.guli, 'tikam|guli'], C3: [I.congkak, 'congkak'], B2: [I.tin, 'baling|tin'], A1: [I.lawi, 'tating|lawi ayam'], D1: [I.batu, 'batu|seremban'] };
const ZOO = { B4: [I.enggang], C3: [I.gajah], A2: [I.utan], E2: [I.harimau], B1: [I.badak], D1: [I.tapir] };
const CUTI = { A4: [I.taman, 'taman|bunga'], A3: [I.sains, 'Petro-|sains'], D3: [I.muzium, 'muzium'], B2: [I.burung, 'taman|burung'], C1: [I.tema, 'taman|tema'] };
const BAJU = { A2: [I.gaun, 'gaun'], B4: [I.tidur, 'baju|tidur'], C3: [I.sukan, 'baju|sukan'], D2: [I.sekolah, 'baju|sekolah'] };
// garis luar ringkas Semenanjung, dalam unit petak grid
const PETA = [[.83, .2], [1.4, .2], [1.65, .75], [2.05, .8], [2.6, .55], [2.9, .9], [3.3, 1.1], [3.75, 2], [3.7, 2.5], [3.8, 3.2], [3.87, 3.85], [4.35, 4.3], [4.4, 4.9], [3.85, 4.8], [2.8, 4.2], [1.9, 3.6], [1.6, 2.9], [1.1, 2.4], [1, 1.5], [.9, .75]];
const g5 = { l: 5, b: 5, w: 158, h: 70, s: 36 };
/* ==================== SLAID ==================== */
const A = {
kArah: { tj: 'Empat Arah', sp: '8.1.1', hlm: 97, c: 'Tekan setiap anak panah.', m() {
  const X = [['utara', 'ke atas', 300, 78, 0], ['timur', 'ke kanan', 470, 210, 90], ['selatan', 'ke bawah', 300, 342, 180], ['barat', 'ke kiri', 130, 210, 270]], b = new Set();
  papar(`<svg class="gb" width="840" height="404" viewBox="-130 4 860 414" role="group" aria-label="Mata angin"><circle cx="300" cy="210" r="70" fill="#fff"/><circle cx="300" cy="210" r="12" fill="${DK}"/>${X.map(([n, d, x, y, r], i) => `<g class="arh" data-i="${i}" role="button" tabindex="0" aria-label="Arah" style="cursor:pointer"><path transform="translate(${x} ${y}) rotate(${r})" d="M0-62 46-6H20V56H-20V-6H-46z" fill="${['#3C8DDB', '#F0702A', '#3FA84A', '#8E5BD0'][i]}" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></g>`).join('')}<g class="lb4"></g></svg>`);
  P.querySelectorAll('.arh').forEach((g, i) => { const go = () => { const [n, d, x, y] = X[i]; ton(480 + i * 70); cakap(`${n[0].toUpperCase() + n.slice(1)}: ${d}.`); if (b.has(i)) return; b.add(i); P.querySelector('.lb4').innerHTML += i % 2 ? teks(i === 1 ? 640 : -40, 204, n, 42) + teks(i === 1 ? 640 : -40, 244, d, 30, MR) : teks(x + 70, y - 6, n, 42, DK, 'start') + teks(x + 70, y + 32, d, 30, MR, 'start'); if (b.size === 4) siap(`${n[0].toUpperCase() + n.slice(1)}: ${d}.`); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } }; });
} },
kSawah: { tj: 'Sawah Padi', sp: '8.1.1', hlm: 97, c: 'Mula dari pondok. Itu titik rujukan.', m() {
  const O = [['Angah', 3, 1], ['Acik', 1, 2], ['Along', 2, 3]], T = ['3 petak ke kanan,<br>1 petak ke depan', 'lajur 1,<br>baris 2', '2 petak ke timur,<br>3 petak ke utara'], l = (n, j) => () => { e.querySelector('.sk').innerHTML = sawah(O.slice(0, n), j ? jejak(O[n - 1][1], O[n - 1][2]) : ''); e.querySelector('.kn').innerHTML = n ? `<div class="tny">${O[n - 1][0]}</div>${H(T[n - 1])}` : '<div class="tny">Di mana Angah?</div>'; if (n) cakap(`${O[n - 1][0]}: ${T[n - 1].replace('<br>', ' ')}.`); }; let e;
  belajar([() => { e = dua('', ''); l(0)(); }, l(1, 1), l(2, 1), l(3, 1)]);
} },
kJalan: { tj: 'Jalan dari Pondok', sp: '8.1.1', hlm: 97, c: 'Tekan arah sampai jumpa.', m() {
  const Q = [['Uda', 4, 2], ['Along', 2, 3]]; let q = 0, x = 0, y = 0, k = false; const ini = kini;
  const e = dua('', `<div class="tny"></div><div class="arr">${[['Utara', 0, 1], ['Barat', -1, 0], ['Timur', 1, 0], ['Selatan', 0, -1]].map(([n, a, b]) => `<button type="button" class="bt ${n}" data-a="${a}" data-b="${b}">${n}</button>`).join('')}</div><div class="hasil" style="white-space:pre-line"></div>`);
  const l = () => { const px = x ? sx(x) : 48, py = y ? sy(y) : 386; e.querySelector('.sk').innerHTML = sawah([[Q[q][0], Q[q][1], Q[q][2]]], `<circle cx="${px}" cy="${py}" r="26" fill="#FF5D73" stroke="#fff" stroke-width="6"/>`); e.querySelector('.tny').textContent = `Cari ${Q[q][0]}!`; e.querySelector('.hasil').textContent = `${x} ke timur\n${y} ke utara`; }; l();
  e.querySelectorAll('.arr button').forEach(b => b.onclick = () => { if (k) return; const a = x + +b.dataset.a, c = y + +b.dataset.b; if (a < 0 || c < 0 || a > 4 || c > 3) { goyang(b); return silap('Keluar dari sawah!'); } x = a; y = c; ton(420 + (x + y) * 50); l(); cakap(b.textContent + '!'); if (x !== Q[q][1] || y !== Q[q][2]) return; k = true; const t = `${Q[q][0]}: ${x} petak ke timur, ${y} petak ke utara.`; if (++q === 2) { q--; siap(t); } else { betul(t); setTimeout(() => { if (kini !== ini) return; k = false; x = y = 0; l(); cakap('Mula semula dari pondok.'); }, 2200); } });
} },
kPaksi: { tj: 'Paksi Mengufuk, Paksi Mencancang', sp: '8.1.2', hlm: 98, c: 'Siapa duduk di A3?', m() {
  let e; const t = (h, c) => { e.querySelector('.kn').insertAdjacentHTML('beforeend', `<div class="muncul">${h}</div>`); cakap(c); };
  belajar([() => { e = dua(grid(MURID, g5), '<div class="tny">A3</div>'); }, () => { cat(e, '.ph>circle', '#FFE27A'); t('<b class="tnd" style="background:#CFE4FF">A hingga E<br>paksi mengufuk</b>', 'Mengufuk: melintang. Ini lajur.'); }, () => { cat(e, '.ph>circle', '#fff'); cat(e, '.pv>circle', '#FFE27A'); t('<b class="tnd" style="background:#FFD9E6">1 hingga 5<br>paksi mencancang</b>', 'Mencancang: menegak. Ini baris.'); }, () => { sorot(e, 'A3', 1); cakap('Lajur A dahulu.'); }, () => { sorot(e, 'A3'); t(H('Jas di A3'), 'Kemudian baris 3. Jumpa!'); }]);
} },
kMurid: { tj: 'Cari Murid', sp: '8.1.2', hlm: 98, c: 'Tekan petak yang betul.', m() { tekanPetak(MURID, g5, [['D4', 'ketua darjah'], ['C5', 'pengawas'], ['A2'], ['B1'], ['E3']].map(([k, t]) => [`Siapa di ${k}?`, k, `${MURID[k][1]}${t ? `, ${t}` : ''}`])); } },
kPesta: { tj: 'Permainan di Pesta', sp: '8.1.2', hlm: 99, c: 'Lajur ke atas. Baris ke tepi.', m() {
  tekanPetak(PESTA, { l: 5, b: 4, w: 158, h: 88, s: 54, bk: '#3C9FE0' }, [['Sama lajur dengan rumah hantu?', 'C2', 'kereta api', 'Lihat lajur C.'], ['Di baris 4: cawan pusing dan ... ?', 'D4', 'kereta langgar', 'Lihat baris 4.'], ['Apa di C3?', 'C3', 'rumah hantu'], ['Apa di B1?', 'B1', 'pancing itik']]);
} },
kBendera: { tj: 'Cuba Ini', sp: '8.1.2', hlm: 100, c: 'Lihat grid bendera negeri.', m() {
  soalSisi(grid(BEND, { ...g5, w: 164, s: 19, bk: '#C98AD0' }), [['Kedah: 2 petak ke kanan dan ... ?', '4 petak ke atas', ['2 petak ke atas', '4 petak ke atas', '5 petak ke atas'], 'Kira dari bawah.'], ['Perlis di lajur?', 'A', ['A', 'B', '3'], 'Lajur ialah huruf.'], ['Melaka di baris?', '2', ['2', '3', 'C'], 'Baris ialah nombor.'], ['Negeri di A1?', 'Sarawak', ['Sarawak', 'Sabah', 'Perlis']], ['Negeri di Bawah Bayu, di D5?', 'Sabah', ['Kelantan', 'Sabah', 'Selangor']]]);
} },
ingat1: { tj: 'Ingat!', sp: '8.1.2', hlm: 98, c: 'Salin dalam buku.', m() { ingat(['<mark>ke kanan</mark> timur <span>&nbsp;</span> <mark>ke atas</mark> utara', '<mark>Lajur</mark> A, B, C <span>paksi mengufuk</span>', '<mark>Baris</mark> 1, 2, 3 <span>paksi mencancang</span>', 'Mula dari <mark>titik rujukan</mark>']); } },
/* 2 tentukan */
tGuli: { tj: 'Di Mana Tikam Guli?', sp: '8.1.3', hlm: 101, c: 'Cari lajur dahulu.', m() {
  let e; belajar([() => { e = dua(grid(TRAD, { ...g5, bk: '#F0805A' }), '<div class="tny">tikam guli</div><div class="besar kd"><span>_</span><span>_</span></div>'); }, () => { sorot(e, 'D4', 1); e.querySelector('.kd').innerHTML = '<span>D</span><span>_</span>'; cakap('Lajur D. Tulis D dahulu.'); }, () => { sorot(e, 'D4'); e.querySelector('.kd').innerHTML = '<span>D</span><span>4</span>'; cakap('Baris 4. Tulis 4.'); }, () => { e.querySelector('.kn').insertAdjacentHTML('beforeend', H('Kedudukannya di D4')); cakap('Sebut: D, empat.'); }]);
} },
tStesen: { tj: 'Tulis Kedudukan', sp: '8.1.3', hlm: 101, c: 'Huruf dahulu, kemudian nombor.', m() { tulisKed(TRAD, { ...g5, bk: '#F0805A' }, [['gasing', 'E5'], ['baling tin', 'B2'], ['tating lawi ayam', 'A1'], ['batu seremban', 'D1']]); } },
tZoo: { tj: 'Cuba Ini: Zoo', sp: '8.1.3', hlm: 102, c: 'Di mana kandang haiwan ini?', m() { tulisKed(ZOO, { l: 5, b: 4, w: 124, h: 88, bk: '#F26F9A' }, [['gajah', 'C3'], ['tapir', 'D1'], ['harimau', 'E2'], ['badak air', 'B1'], ['orang utan', 'A2'], ['burung enggang', 'B4']]); } },
tLetak: { tj: 'Letak Barang', sp: '8.1.3', hlm: 106, c: 'Tekan petak untuk letak barang.', m() {
  const X = { B3: ['belon', I.belon], D4: ['kek', I.kek], E3: ['agar-agar', I.agar], C5: ['hadiah', I.hadiah], A5: ['biskut', I.biskut] }, o = { l: 5, b: 5, w: 124, h: 70, bk: '#F26F9A', sorok: 1, letak: (k, g) => { const r = g.firstElementChild; return `<svg x="${+r.getAttribute('x') + 32}" y="${+r.getAttribute('y') + (r.getAttribute('height') - 56) / 2}" width="60" height="60" viewBox="0 0 48 48">${X[k][1]}</svg>`; } };
  tekanPetak({}, o, Object.entries(X).map(([k, [n, g]]) => [`<div style="display:grid;justify-items:center;gap:8px">${gb(48, 48, g, 2.4)}<span>Letak ${n} di ${k}</span></div>`, k, `${n} di ${k}`]));
} },
tDekat: { tj: 'Paling Dekat', sp: '8.1.3', hlm: 101, c: 'Dekat dengan tikam guli. Tekan!', m() { tekanPetak(TRAD, { ...g5, bk: '#F0805A' }, [['Congkak, ketingting atau batu seremban? Mana paling dekat dengan tikam guli?', 'C3', 'congkak di C3', 'Lihat petak D4. Siapa jiran terdekat?']]); } },
tRabun: { tj: 'Cabar Minda', sp: '8.1.3', hlm: 102, c: 'Liew rabun. Dia hendak membaca.', m() { tulisKed({ B3: [I.teropong], C2: [I.cermin], A1: [I.lampu], C1: [I.pembesar] }, { l: 3, b: 3, w: 170, h: 116, bk: '#F26F9A' }, [['Apa yang Liew perlu? Tulis kedudukannya.', 'C2']]); } },
ingat2: { tj: 'Ingat!', sp: '8.1.3', hlm: 101, c: 'Salin dalam buku.', m() { ingat(['Tulis <mark>huruf</mark> dahulu, kemudian <mark>nombor</mark>', 'Lajur D, baris 4 → <mark>D4</mark>', '<mark>Huruf</mark> pada paksi mengufuk', '<mark>Nombor</mark> pada paksi mencancang']); } },
/* 3 masalah */
sCuti: { tj: 'Cuti Sekolah', sp: '8.2.1', hlm: 103, c: 'Encik Karim pergi ke A3. Di mana?', m() {
  let e; const o = { l: 4, b: 4, w: 178, h: 88, s: 66, bk: '#3FA84A' }, b = (t, w, h) => `<div class="muncul"><b class="tnd" style="background:${w}">${t}</b> ${h}</div>`, t = h => e.querySelector('.kn').insertAdjacentHTML('beforeend', h);
  belajar([() => { e = dua(grid(CUTI, o), ''); }, () => { t(b('Diberi', '#C9F2C2', 'tempat di A3')); cakap('Baca soalan.'); }, () => { t(b('Dicari', '#CFE4FF', 'nama tempat')); cakap('Apa yang ditanya?'); }, () => { sorot(e, 'A3', 1); t(b('Cara', '#FFD9E6', 'lajur A,<br>kemudian baris 3')); cakap('Lajur A dahulu.'); }, () => { sorot(e, 'A3'); t(H('Petrosains')); cakap('Mereka pergi ke Petrosains.'); }]);
} },
sBaju: { tj: 'Pakaian Sukaneka', sp: '8.2.1', hlm: 104, c: 'Rekha sertai sukaneka. Pakai apa?', m() {
  tekanPetak(BAJU, { l: 4, b: 4, w: 170, h: 86, s: 60, bk: '#8E5BD0' }, [['Tekan pakaian yang sesuai.', 'C3', 'baju sukan di C3', 'Mana sesuai untuk berlari?']], e => { e.querySelector('.kn').insertAdjacentHTML('beforeend', `<table class="jd kcl muncul"><tr><th>gaun</th><th>baju tidur</th></tr><tr><td>A2</td><td>B4</td></tr><tr><th>baju sukan</th><th>baju sekolah</th></tr><tr><td class="on">C3</td><td>D2</td></tr></table>`); });
} },
sBas: { tj: 'Cuba Ini: Laluan Bas', sp: '8.2.1', hlm: 105, c: 'Johor Bahru ke Pulau Pinang.', m() {
  // peta ringkas: petak 124 x 74, sama susunan bandar seperti buku
  const o = { l: 5, b: 5, w: 130, h: 70, s: 36, bk: '#5AB4F0', latar: `<path d="${PETA.map(([u, v], i) => (i ? 'L' : 'M') + (54 + u * 130).toFixed(0) + ' ' + (10 + v * 70).toFixed(0)).join('')}z" fill="#BFE39A" stroke="#7DB35A" stroke-width="7" stroke-linejoin="round"/><ellipse cx="150" cy="104" rx="12" ry="16" fill="#BFE39A" stroke="#7DB35A" stroke-width="4"/>` };
  const K = { A4: [I.bas, 'Pulau|Pinang'], B4: [I.bas, 'Taiping'], C2: [I.bas, 'Kuala|Lumpur'], D1: [I.bas, 'Johor|Bahru'] };
  tulisKed(K, o, [['terminal Johor Bahru', 'D1'], ['rehat di Kuala Lumpur', 'C2'], ['rehat di Taiping', 'B4'], ['terminal Pulau Pinang', 'A4']]);
} },
ingat3: { tj: 'Ingat!', sp: '8.2.1', hlm: 103, c: 'Salin dalam buku.', m() { ingat(['<mark>Diberi</mark> maklumat dalam soalan', '<mark>Dicari</mark> nama objek atau kedudukan', '<mark>Cara</mark> lihat lajur, kemudian baris', '<mark>Semak</mark> huruf dahulu, kemudian nombor']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kenal Kedudukan', w: '#BFE8A8', i: 'A B C', s: ['kArah', 'kSawah', 'kJalan', 'kPaksi', 'kMurid', 'kPesta', 'kBendera', 'ingat1'] },
  { nama: 'Tentukan Kedudukan', w: '#FFD98A', i: 'D4', s: ['tGuli', 'tStesen', 'tDekat', 'tLetak', 'tZoo', 'tRabun', 'ingat2'] },
  { nama: 'Selesaikan Masalah', w: '#A9E4E8', i: '?', s: ['sCuti', 'sBaju', 'sBas', 'ingat3'] }
];
mulaNota();
