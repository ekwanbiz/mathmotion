'use strict';
/* Tahun 1 · Bab 4: Bentuk Dua Dimensi. Buku teks hlm 73–84 (KP2027).
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. Bilangan sisi, bucu dan bentuk dikira daripada data, bukan ditaip. */
const BAB = { label: 'Tahun 1 · Bab 4', tajuk: 'Bentuk Dua Dimensi' };
/* ==================== ALAT KECIL (pilih sama dengan t2-ruang) ==================== */
const MR = '#C4006E', DK = '#23304A';
const teks = (x, y, t, z = 34, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}">${t}</text>`;
const gb = (w, h, d, s = 1, l = '') => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" ${l ? `role="img" aria-label="${l}"` : 'aria-hidden="true"'}>${d}</svg>`;
const brg = (g, h) => `<div class="brg">${g}<span class="hrg">${h}</span></div>`;
const dua = (kiri, kanan, w = 500) => papar(`<div class="ss"><div class="sk">${kiri}</div><div class="kn" style="width:${w}px">${kanan}</div></div>`);
const tekan = (g, fn) => { g.onclick = fn; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(); } }; };
/* soalan bergambar. Q: { g gambar, t teks, p pilihan, j jawapan, tip petunjuk, r rumusan }. o.sisi: gambar di kiri */
function pilih(Q, o = {}) {
  let q = 0; const ini = kini, w = papar(`<div class="${o.sisi ? 'ss' : 'plh'}"></div>`);
  const tanya = () => { const { g = '', t, p, j, tip, r } = Q[q]; let kunci = false; if (q) cakap(Q[q].c || 'Seterusnya!');
    w.innerHTML = `<div class="sk">${g}</div><div class="kn" style="width:${o.sisi ? (o.w || 560) + 'px' : 'auto'}"><div class="tny">${t}</div><div class="baris op ${o.kls || ''}">${p.map(x => `<button type="button" class="kad" data-v="${x}">${o.lukis ? o.lukis(x) : x}</button>`).join('')}</div></div>`;
    if (!g) w.querySelector('.sk').remove(); const z = Math.max(...p.map(x => String(x).length)); if (!o.lukis && z > 12) w.querySelectorAll('.op .kad').forEach(b => b.style.fontSize = '38px');
    w.querySelectorAll('.op .kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (r) w.querySelector('.tny').innerHTML = H(r); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) tanya(); }, r ? 2000 : 1300); } }); };
  tanya();
}
/* ==================== BENTUK ==================== */
const NM = { sama: 'segi empat sama', tepat: 'segi empat tepat', tiga: 'segi tiga', bulat: 'bulatan' }, KN = Object.keys(NM);
const W = { biru: '#3C9FE0', merah: '#E0485A', kuning: '#FFD23F', hijau: '#4DB84D', ungu: '#A56BE0', jingga: '#FF9A3C', pink: '#F26FA8' };
// bucu dalam petak 100 x 100; siku dan condong ialah segi tiga juga
const V = { sama: [[12, 12], [88, 12], [88, 88], [12, 88]], tepat: [[2, 25], [98, 25], [98, 75], [2, 75]], tiga: [[50, 12], [94, 88], [6, 88]], siku: [[10, 14], [90, 86], [10, 86]], condong: [[24, 16], [96, 80], [4, 86]] };
const jns = k => V[k] && !NM[k] ? 'tiga' : k, laluan = p => `M${p.map(q => q.join(' ')).join('L')}z`;
const WA = { sama: W.biru, tepat: W.hijau, tiga: W.jingga, bulat: W.kuning };
const bt = (k, s = 90, w = WA[jns(k)], r = 0) => `<svg class="gb" width="${s}" height="${s}" viewBox="${r ? '-6 -6 112 112' : '0 0 100 100'}" role="img" aria-label="${NM[jns(k)]}"><g fill="${w}" stroke="${DK}" stroke-width="4" stroke-linejoin="round" ${r ? `transform="rotate(${r} 50 50)"` : ''}>${k === 'bulat' ? '<circle cx="50" cy="50" r="42"/>' : `<path d="${laluan(V[k])}"/>`}</g></svg>`;
const CR = { sama: ['4 sisi sama panjang', '4 bucu'], tepat: ['4 sisi', '4 bucu'], tiga: ['3 sisi', '3 bucu'], bulat: ['1 sisi melengkung', 'Tiada bucu'] };
const blg = k => k === 'bulat' ? [1, 0] : [V[k].length, V[k].length];
const lcn = (x, y, n, w = '#fff', r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${w}" stroke="${DK}" stroke-width="3"/>${teks(x, y + r * .5, n, r * 1.4)}`;
/* bentuk besar dengan sisi atau bucu disorot dan dinomborkan */
function besar(k, apa, s = 340) {
  const z = 3, P0 = k === 'bulat' ? [] : V[k].map(q => q.map(v => v * z)); let d = k === 'bulat' ? `<circle cx="150" cy="150" r="126" fill="${WA[k]}" stroke="${apa === 'sisi' ? '#E0303F' : DK}" stroke-width="${apa === 'sisi' ? 13 : 7}"/>` : `<path d="${laluan(P0)}" fill="${WA[k]}" stroke="${DK}" stroke-width="7" stroke-linejoin="round"/>`;
  if (apa === 'sisi') d += k === 'bulat' ? lcn(276, 150, 1, '#fff', 20) : P0.map((a, i) => { const b = P0[(i + 1) % P0.length]; return `<path d="M${a.join(' ')}L${b.join(' ')}" stroke="#E0303F" stroke-width="12" stroke-linecap="round"/>`; }).join('') + P0.map((a, i) => { const b = P0[(i + 1) % P0.length]; return lcn((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, i + 1, '#fff', 20); }).join('');
  if (apa === 'bucu') d += P0.map(([x, y], i) => lcn(x, y, i + 1, '#FF9AA6', 20)).join('');
  return `<svg class="gb" width="${s}" height="${s}" viewBox="-24 -24 348 348" role="img" aria-label="${NM[k]}">${d}</svg>`;
}
/* ---------- objek sekeliling (lukisan sendiri, 140 x 140) ---------- */
const ST = `stroke="${DK}" stroke-width="4" stroke-linejoin="round"`;
const OB = {
  tingkap: `<path d="M12 12h116v116H12z" fill="#fff" ${ST}/><path d="M24 24h92v92H24z" fill="#9FDBFA" ${ST}/><path d="M24 92q20-22 40-6t52-14v44H24z" fill="#7ED36B"/><circle cx="94" cy="46" r="11" fill="#FFD23F"/><path d="M70 24v92M24 70h92" stroke="#fff" stroke-width="7"/><path d="M24 24h92v92H24z" fill="none" ${ST}/>`,
  papan: `<path d="M66 100h8v38h-8z" fill="#8895AE"/><path d="M4 38h132v62H4z" fill="#fff" ${ST}/><path d="M12 46h116v46H12z" fill="none" stroke="#E0303F" stroke-width="6"/>${teks(70, 77, 'SEKOLAH', 21, '#E0303F')}`,
  tanda: `<path d="M66 100h8v38h-8z" fill="#8895AE"/><path d="M8 14h124L70 122z" fill="#E0303F" ${ST}/><path d="M34 29h72L70 92z" fill="#fff"/>`,
  lampu: `<circle cx="70" cy="70" r="60" fill="#E0303F" ${ST}/><circle cx="70" cy="70" r="46" fill="#FF6B74"/><path d="M42 58q8-22 30-22" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`,
  jam: `<circle cx="70" cy="70" r="60" fill="#fff" stroke="#3C8DDB" stroke-width="11"/>${[[12, 70, 39], [3, 112, 79], [6, 70, 118], [9, 29, 79]].map(([n, x, y]) => teks(x, y, n, 24)).join('')}<path d="M70 70V44M70 70l22 12" stroke="${DK}" stroke-width="6" stroke-linecap="round"/><circle cx="70" cy="70" r="6" fill="#E0303F"/>`,
  pintu: `<path d="M36 6h68v128H36z" fill="#C98A4B" ${ST}/><path d="M48 18h44v42H48zM48 72h44v50H48z" fill="none" stroke="#7A4A1A" stroke-width="4"/><circle cx="94" cy="68" r="6" fill="#FFD23F" stroke="#7A4A1A" stroke-width="2"/>`,
  panji: `<path d="M12 6v130" stroke="#8A5A2B" stroke-width="9" stroke-linecap="round"/><path d="M17 14L132 54 17 94z" fill="#3C8DDB" ${ST}/><circle cx="50" cy="54" r="15" fill="#FFD23F"/>`,
  jubin: `<path d="M12 12h116v116H12z" fill="#FFE9C9" ${ST}/><path d="M70 22q18 24 0 48-18-24 0-48zM70 118q-18-24 0-48 18 24 0 48zM22 70q24-18 48 0-24 18-48 0zM118 70q-24 18-48 0 24-18 48 0z" fill="#3FA8B0"/><circle cx="70" cy="70" r="9" fill="#E0485A"/>`,
  pinggan: `<circle cx="70" cy="70" r="60" fill="#fff" ${ST}/><circle cx="70" cy="70" r="40" fill="#EAF4FB" stroke="#9DB6CC" stroke-width="4"/>`,
  surat: `<path d="M6 30h128v80H6z" fill="#fff" ${ST}/><path d="M6 30l64 46 64-46" fill="none" ${ST}/><circle cx="70" cy="74" r="10" fill="#E0485A"/>`
};
const ob = (n, s = 2) => gb(140, 140, OB[n], s, n);
/* ==================== GAMBAR DARIPADA BENTUK ASAS. k = jenis, dikira oleh kiraG ==================== */
const S = (x, y, s, w, r = 0) => ({ k: 'sama', x, y, w: s, h: s, c: w, r }), R = (x, y, a, b, w, r = 0) => { if (a === b) throw Error('bukan segi empat tepat'); return { k: 'tepat', x, y, w: a, h: b, c: w, r }; }, T = (p, w) => ({ k: 'tiga', p, c: w }), C = (x, y, r, w) => ({ k: 'bulat', x, y, j: r, c: w });
const cermin = (L, W0) => L.flatMap(b => [b, b.p ? { ...b, p: b.p.map(([x, y]) => [W0 - x, y]) } : b.k === 'bulat' ? { ...b, x: W0 - b.x } : { ...b, x: W0 - b.x - b.w, r: -b.r }]); // bentuk kiri dan kanan
const GB = {
  robot: { W: 300, H: 330, b: [C(150, 14, 10, W.merah), T([[150, 24], [126, 54], [174, 54]], W.merah), S(108, 54, 84, W.jingga), ...cermin([C(131, 84, 9, DK)], 300), R(130, 108, 40, 16, W.hijau), R(130, 138, 40, 12, '#5B6B8C'), ...cermin([R(62, 152, 28, 78, W.hijau, 30), C(50, 236, 17, W.biru)], 300), S(98, 150, 104, W.biru), C(150, 172, 10, W.kuning), C(150, 202, 10, W.kuning), C(150, 232, 10, W.kuning), ...cermin([R(112, 254, 26, 46, W.jingga), R(98, 300, 46, 24, W.kuning)], 300)] },
  rumah: { W: 530, H: 310, b: [T([[150, 6], [36, 116], [264, 116]], W.ungu), R(20, 116, 260, 28, W.pink), R(36, 144, 228, 156, W.kuning), R(58, 200, 54, 100, '#C98A4B'), S(146, 166, 46, W.biru), S(200, 166, 46, '#9FDBFA'), S(146, 220, 46, '#9FDBFA'), S(200, 220, 46, W.biru), R(396, 176, 26, 124, '#A8703A'), C(409, 136, 46, W.merah), ...[288, 340, 430, 482].map(x => T([[x + 23, 254], [x, 300], [x + 46, 300]], W.hijau))] },
  gerabak: { W: 420, H: 290, b: [R(24, 56, 170, 34, W.hijau), R(16, 90, 304, 126, W.kuning), S(60, 110, 48, W.merah), S(126, 110, 48, W.merah), S(192, 110, 48, W.merah), R(320, 12, 14, 204, DK), T([[334, 18], [404, 52], [334, 86]], W.ungu), C(88, 246, 36, W.biru), C(246, 246, 36, W.biru)] },
  roket: { W: 280, H: 356, b: [T([[140, 6], [94, 84], [186, 84]], W.kuning), R(94, 84, 92, 160, W.merah), C(140, 124, 24, '#fff'), C(140, 182, 18, '#fff'), ...cermin([T([[90, 164], [90, 240], [44, 218]], W.biru), T([[40, 228], [86, 248], [22, 296]], W.biru)], 280), R(102, 250, 76, 18, '#2E8B2E'), R(114, 274, 52, 16, W.hijau), C(104, 308, 12, W.pink), C(140, 306, 14, W.pink), C(176, 308, 12, W.pink), C(86, 338, 11, W.pink), C(122, 338, 13, W.pink), C(158, 338, 12, W.pink)] },
  ikan: { W: 430, H: 300, b: [T([[108, 150], [24, 84], [24, 216]], W.merah), T([[158, 64], [158, 12], [236, 64]], W.hijau), T([[158, 236], [158, 288], [236, 236]], W.biru), C(194, 150, 88, W.kuning), C(238, 124, 12, DK), T([[282, 132], [282, 168], [320, 150]], W.jingga), C(346, 104, 11, W.biru), C(368, 70, 15, W.biru), C(394, 28, 19, W.biru)] },
  istana: { W: 500, H: 290, b: [R(190, 160, 180, 120, W.kuning), R(120, 100, 70, 180, W.jingga), R(370, 100, 70, 180, W.jingga), T([[155, 14], [106, 100], [204, 100]], W.merah), T([[405, 14], [356, 100], [454, 100]], W.merah), S(134, 130, 42, W.biru), S(384, 130, 42, W.biru), R(252, 200, 56, 80, '#A8703A'), C(48, 52, 36, W.kuning)] }
};
const kiraG = (n, k) => GB[n].b.filter(b => b.k === k).length;
const tgh = b => b.p ? [0, 1].map(i => b.p.reduce((a, q) => a + q[i], 0) / b.p.length) : b.k === 'bulat' ? [b.x, b.y] : [b.x + b.w / 2, b.y + b.h / 2];
const lukB = (b, o = '') => b.p ? `<path d="${laluan(b.p)}" fill="${b.c}" stroke="${DK}" stroke-width="3" stroke-linejoin="round" ${o}/>` : b.k === 'bulat' ? `<circle cx="${b.x}" cy="${b.y}" r="${b.j}" fill="${b.c}" stroke="${DK}" stroke-width="3" ${o}/>` : `<path d="M${b.x} ${b.y}h${b.w}v${b.h}h${-b.w}z" ${b.r ? `transform="rotate(${b.r} ${tgh(b).join(' ')})"` : ''} fill="${b.c}" stroke="${DK}" stroke-width="3" stroke-linejoin="round" ${o}/>`;
/* o.sorot: jenis yang disorot dan dinomborkan; o.dah: indeks yang sudah ditekan (ikut turutan); o.tk: boleh ditekan */
function lukG(n, s, o = {}) {
  const G = GB[n]; let no = 0, d = ''; const lbl = [];
  G.b.forEach((b, i) => { const on = o.sorot && b.k === o.sorot, z = o.dah ? o.dah.indexOf(i) : -1, p = tgh(b); if (on) lbl.push([p, ++no, b]); if (z >= 0) lbl.push([p, z + 1, b]);
    const g = lukB(b, o.sorot && !on ? 'opacity=".22"' : ''); d += o.tk ? `<g class="hit" data-i="${i}" data-k="${b.k}" role="button" tabindex="0" aria-label="${NM[b.k]}">${g}${b.k === 'tepat' && Math.min(b.w, b.h) < 40 ? `<path d="M${b.x} ${b.y}h${b.w}v${b.h}h${-b.w}z" fill="none" stroke="#fff" stroke-opacity="0" stroke-width="18"/>` : ''}</g>` : g; });
  return `<svg class="gb" width="${G.W * s}" height="${G.H * s}" viewBox="0 0 ${G.W} ${G.H}" role="${o.tk ? 'group' : 'img'}" aria-label="Gambar ${n}">${d}${lbl.map(([[x, y], t, b]) => `<g style="pointer-events:none">${lcn(b.lx || x, b.ly || y, t, '#fff', Math.max(11, 13 / s * 1.15))}</g>`).join('')}</svg>`;
}
/* ==================== KOMPONEN BAB ==================== */
/* kenal bentuk: nama, sisi, bucu, kemudian objek sebenar */
function kenal(k, o, c1, c2) {
  const e = () => P.querySelector('.sk'), baris = (i, h) => { P.querySelectorAll('.cr>div')[i].innerHTML = `<span class="muncul">${h}</span>`; };
  belajar([() => dua(besar(k), `<div class="cr">${'<div>?</div>'.repeat(3)}</div>`, 520), () => { baris(0, `<span style="color:${MR}">${NM[k]}</span>`); cakap('Sebut namanya!'); }, () => { e().innerHTML = besar(k, 'sisi'); baris(1, CR[k][0]); cakap(c1); }, () => { e().innerHTML = besar(k, 'bucu'); baris(2, CR[k][1]); cakap(c2); },
    () => { e().innerHTML = `<div class="ss muncul" style="gap:20px">${bt(k, 230)}${ob(o, 1.7)}</div>`; cakap('Cari benda sama bentuk!'); }]);
}
/* asingkan: tekan bentuk, kemudian kotak. X: [[kunci, gambar]], K: [[kunci, tajuk, warna latar]] */
function asing(X, K, o = {}) {
  let a = null, j = 0; papar(`<div class="pol">${kocok(X).map(([k, g]) => `<button type="button" class="kad itm" data-k="${k}">${g}</button>`).join('')}</div>`);
  papar(`<div class="bks">${K.map(([k, t, w]) => `<button type="button" class="bk" data-k="${k}" style="--w:${w};width:${Math.min(560, (1220 - 16 * (K.length - 1)) / K.length)}px"><span>${t}</span><div></div></button>`).join('')}</div>`);
  klik('.itm', b => { P.querySelectorAll('.itm').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); a = b; ton(600); cakap('Letak di kotak mana?'); });
  klik('.bk', b => { if (j === X.length) return; if (!a) return cakap('Pilih bentuk dahulu.'); if (a.dataset.k !== b.dataset.k) { goyang(b); return silap(o.tip); } b.querySelector('div').insertAdjacentHTML('beforeend', `<span class="muncul">${a.innerHTML}</span>`); a.remove(); a = null; if (++j < X.length) return betul(); P.querySelector('.pol').remove(); if (o.r) papar(H(o.r)); siap(o.c); });
}
/* tekan semua bentuk yang diminta. Q: [[jenis, senarai [bentuk, warna, putaran]]] */
function cari(Q, o = {}) {
  let q = 0; const ini = kini, w = papar('<div class="plh"></div>');
  const mula = () => { const [k, L] = Q[q], n = L.filter(x => jns(x[0]) === k).length; let j = 0; w.innerHTML = `<div class="tny">Cari semua ${NM[k]}</div><div class="pol" style="max-width:900px;gap:16px">${L.map(([b, c, r]) => `<button type="button" class="kad itm" data-k="${jns(b)}">${bt(b, 112, c, r)}</button>`).join('')}</div>`;
    w.querySelectorAll('.itm').forEach(b => b.onclick = () => { if (j === n || b.classList.contains('ok')) return; if (b.dataset.k !== k) { goyang(b); return silap(o.tip || 'Kira sisinya.'); } b.classList.add('ok'); j++; ton(480 + j * 70); cakap(`${j} ${NM[k]}.`); if (j < n) return; w.querySelector('.tny').innerHTML = H(`Ada ${n} ${NM[k]}`); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap('Cari yang ini pula.'); } }, 2000); } }); };
  mula();
}
/* ---------- pola. unit: [[bentuk, warna, putaran]] ---------- */
const bp = (u, s) => bt(u[0], s, u[1], u[2]), sbU = u => u.map(x => NM[jns(x[0])]);
function pola(unit, n, kata) {
  const m = unit.length, s = 88, baki = n % m, ulang = Math.ceil(n / m);
  const l = (on, akhir) => { P.children[1].innerHTML = Array.from({ length: ulang }, (_, i) => `<div class="u ${i < on ? 'on' : ''}">${unit.slice(0, i === ulang - 1 && baki ? baki : m).map(u => `<span>${bp(u, s)}</span>`).join('')}</div>`).join('') + (akhir ? `<span class="kos ${akhir > 1 ? '' : 'kini'}" style="width:104px;height:104px">${akhir > 1 ? `<span class="muncul" style="padding:0">${bp(unit[n % m], s)}</span>` : '?'}</span>` : ''); };
  belajar([() => { papar('<div class="pola"></div>'); papar('<div class="ktl" style="min-height:66px"></div>'); l(0); }, () => { l(1); P.querySelector('.ktl').innerHTML = H(kata); cakap('Ini yang berulang.'); }, () => { l(ulang); cakap(`Berulang ${ulang} kali.`); }, () => { l(ulang, 1); cakap('Apa bentuk seterusnya?'); }, () => { l(ulang, 2); cakap(Bsr(NM[jns(unit[n % m][0])]) + '!'); }]);
}
const Bsr = t => t[0].toUpperCase() + t.slice(1);
/* isi tempat kosong dalam pola. Q: { u unit, n bilangan, k kedudukan kosong (dari 0), m mula dari ahli ke- } */
function isiP(Q, o = {}) {
  let q = 0; const ini = kini, w = papar('<div class="plh" style="gap:34px"></div>');
  const mula = () => { const { u, n, k, m = 0 } = Q[q], s = n > 11 ? 74 : 88, A1 = Array.from({ length: n }, (_, i) => (i + m) % u.length); let j = 0;
    w.innerHTML = `<div class="pola" style="padding:26px 14px">${A1.map((a, i) => k.includes(i) ? `<span class="kos" data-i="${i}" style="width:${s + 6}px;height:${s + 6}px">?</span>` : `<span>${bp(u[a], s)}</span>`).join('')}</div><div class="baris">${kocok(u.map((_, i) => i)).map(i => `<button type="button" class="kad" data-v="${i}">${bp(u[i], 104)}</button>`).join('')}</div>`;
    const K = [...w.querySelectorAll('.kos')]; K[0].classList.add('kini');
    w.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (j >= K.length) return; if (+b.dataset.v !== A1[k[j]]) { goyang(b); return silap('Baca pola dari mula.'); } K[j].className = 'muncul isi'; K[j].style.background = '#C9F2C2'; K[j].innerHTML = bp(u[+b.dataset.v], s); if (++j < K.length) { K[j].classList.add('kini'); return betul(); }
      w.lastElementChild.innerHTML = H(sbU(u).join(', ')); if (++q === Q.length) siap(o.c); else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap('Lengkapkan yang ini.'); } }, 2000); } }); };
  mula();
}
/* ---------- jadual bilangan bentuk ---------- */
const jadualG = isi => `<table class="jd"><tr><th>Bentuk</th><th>Bilangan</th></tr>${KN.map((k, i) => `<tr><td>${bt(k, 56, '#fff')}</td><td data-r="${i}">${isi ? isi(k) : '?'}</td></tr>`).join('')}</table>`;
/* 12 bentuk pada papan (hlm 77): [bentuk, warna, besar?, putaran] */
const PAPAN = [['sama', 'kuning', 1, -8], ['bulat', 'merah'], ['sama', 'hijau'], ['bulat', 'biru', 1], ['tepat', 'merah', 0, 90], ['siku', 'kuning'], ['bulat', 'hijau'], ['tepat', 'hijau', 1], ['sama', 'biru', 0, 12], ['tepat', 'kuning', 0, 90], ['tiga', 'biru'], ['tiga', 'merah', 1, 12]];
const bpn = ([k, w, b, r]) => bt(k, b ? 112 : 60, W[w], r), wrn = w => `<span class="wrn" style="background:${W[w]}"></span>${w}`, WL = { kuning: '#FFF6D0', hijau: '#D9F5D2', merah: '#FFDDE0', biru: '#D6ECFC' };
const KB = [['sama', NM.sama, '#D6ECFC'], ['tepat', NM.tepat, '#D9F5D2'], ['tiga', NM.tiga, '#FFE6CC'], ['bulat', NM.bulat, '#FFF6D0']];
/* ==================== SLAID ==================== */
const A = {
/* 1 kenal bentuk */
kSuluh: { tj: 'Bentuk Tersembunyi', sp: '4.1.1', hlm: 74, c: 'Suluh! Tekan tempat gelap.', m() { const b = new Set(), L = ['sama', 'tiga', 'tepat', 'bulat']; papar(`<div class="glp">${L.map(k => `<button type="button" class="gl" data-k="${k}" aria-label="Suluh di sini">?</button>`).join('')}</div>`); klik('.gl', (g, i) => { if (b.has(i)) return; b.add(i); g.classList.add('on'); g.innerHTML = `<span class="muncul">${bt(L[i], 160, '#fff')}</span><span style="line-height:1.1">${NM[L[i]]}</span>`; ton(520 + i * 80); cakap(`Ini ${NM[L[i]]}.`); if (b.size === 4) siap('Empat bentuk dijumpai!'); }); } },
kSama: { tj: 'Segi Empat Sama', sp: '4.1.1', hlm: 75, c: 'Bentuk apa ini?', m() { kenal('sama', 'tingkap', 'Semua sisi sama panjang.', 'Bucu di hujung sisi.'); } },
kTepat: { tj: 'Segi Empat Tepat', sp: '4.1.1', hlm: 75, c: 'Bentuk apa ini?', m() { kenal('tepat', 'papan', 'Kira sisinya bersama-sama.', 'Kira bucunya pula.'); } },
kBeza: { tj: 'Apa Bezanya?', sp: '4.1.1', hlm: 75, c: 'Lihat sisi kedua-duanya.', m() {
  const l = (n, x) => { P.querySelectorAll('.bz').forEach((e, i) => { const k = ['sama', 'tepat'][i]; e.innerHTML = besar(k, n, 250); }); if (x) P.querySelectorAll('.bt2').forEach((e, i) => { e.innerHTML = `<span class="muncul">${x[i]}</span>`; }); };
  belajar([() => { papar(`<div class="ss" style="gap:90px">${['sama', 'tepat'].map(k => `<div class="brg"><div class="bz"></div><span class="hrg">${NM[k]}</span><div class="cr"><div class="bt2">?</div></div></div>`).join('')}</div>`); l(); }, () => { l('sisi', ['4 sisi', '4 sisi']); cakap('Sama! Ada 4 sisi.'); }, () => { l('bucu', ['4 bucu', '4 bucu']); cakap('Sama! Ada 4 bucu.'); }, () => { l('sisi', ['semua sama panjang', 'tidak semua sama']); cakap('Panjang sisinya berbeza!'); }]);
} },
kTiga: { tj: 'Segi Tiga', sp: '4.1.1', hlm: 76, c: 'Bentuk apa ini?', m() { kenal('tiga', 'tanda', 'Kira sisinya bersama-sama.', 'Kira bucunya pula.'); } },
kBulat: { tj: 'Bulatan', sp: '4.1.1', hlm: 76, c: 'Bentuk apa ini?', m() { kenal('bulat', 'lampu', 'Sisinya melengkung.', 'Licin! Tiada bucu.'); } },
ingat1: { tj: 'Ingat!', sp: '4.1.1', hlm: 76, c: 'Baca bersama-sama.', m() { ingat([['sama', 'tepat'], ['tiga'], ['bulat']].map(L => `<span class="baris" style="gap:12px">${L.map(k => bt(k, 78)).join('')}</span> <mark>${L.length > 1 ? 'segi empat' : NM[L[0]]}</mark> <span style="font-size:36px">${CR[L[0]].map(x => x.replace(' sama panjang', '').toLowerCase()).join(', ')}</span>`)); } },
/* 2 cari bentuk */
oBenda: { tj: 'Bentuk Apa?', sp: '4.1.1', hlm: 75, c: 'Lihat benda ini.', m() { const q = (o, n, k) => ({ g: ob(o, 2.5), t: Bsr(n), p: KN.map(x => NM[x]), j: NM[k], r: `${Bsr(n)}: ${NM[k]}`, tip: 'Lihat sisi dan bucunya.' }); pilih([q('jam', 'jam', 'bulat'), q('pintu', 'pintu', 'tepat'), q('panji', 'bendera', 'tiga'), q('jubin', 'jubin', 'sama'), q('surat', 'sampul surat', 'tepat'), q('pinggan', 'pinggan', 'bulat')], { sisi: 1, w: 660, kls: 'dua2', c: 'Cari benda dalam kelas!' }); } },
oCari: { tj: 'Cari Bentuk', sp: '4.1.1', hlm: 76, c: 'Tekan semuanya.', m() { cari([['tiga', [['tiga', W.biru, 0], ['sama', W.merah, 0], ['siku', W.hijau, 0], ['bulat', W.kuning, 0], ['tiga', W.pink, 180], ['tepat', W.ungu, 0], ['condong', W.jingga, 0], ['sama', W.biru, 45], ['siku', W.kuning, 90], ['bulat', W.merah, 0]]], ['sama', [['sama', W.kuning, 0], ['tepat', W.biru, 0], ['tiga', W.merah, 0], ['sama', W.hijau, 45], ['bulat', W.jingga, 0], ['tepat', W.pink, 90], ['sama', W.ungu, 15], ['siku', W.biru, 0], ['tepat', W.hijau, 30], ['bulat', W.biru, 0]]]], { tip: 'Lihat sisinya betul-betul.' }); } },
oJadual: { tj: 'Sisi dan Bucu', sp: '4.1.1', hlm: 76, c: 'Kira. Kemudian tekan jawapan.', m() {
  const J = [...KN.map(k => blg(k)[0]), ...KN.map(k => blg(k)[1])]; let j = 0; papar(`<table class="jd"><tr><th></th>${KN.map(k => `<th style="width:210px">${bt(k, 104)}</th>`).join('')}</tr>${['Sisi', 'Bucu'].map((n, r) => `<tr><th>${n}</th>${KN.map((k, i) => `<td data-r="${r * 4 + i}">?</td>`).join('')}</tr>`).join('')}</table>`); papar(`<div class="kkn">${['Tiada', 1, 2, 3, 4].map((x, i) => `<button type="button" class="bt" data-d="${i}">${x}</button>`).join('')}</div>`);
  const t = () => P.querySelector(`[data-r="${j}"]`)?.classList.add('kini'); t(); klik('.kkn .bt', b => { if (j >= 8) return; if (+b.dataset.d !== J[j]) { goyang(b); return silap(j > 3 ? 'Kira hujung yang tajam.' : 'Kira sisinya.'); } const e = P.querySelector(`[data-r="${j}"]`); e.className = 'isi'; e.innerHTML = j === 3 ? '<span style="font-size:26px;white-space:nowrap">1 melengkung</span>' : b.textContent; if (++j < 8) { t(); betul(j === 4 ? 'Sekarang kira bucu.' : ''); } else { P.lastElementChild.remove(); siap('Baca jadual bersama-sama!'); } });
} },
oCuba: { tj: 'Siapakah Saya?', sp: '4.1.1', hlm: 76, c: 'Dengar. Kemudian teka!', m() { const q = (t, k) => ({ t, p: KN, j: k, r: `Saya ${NM[k]}`, tip: 'Kira sisi dan bucu.' }); pilih([q('Saya ada 3 sisi dan 3 bucu.', 'tiga'), q('4 sisi sama panjang. 4 bucu.', 'sama'), q('Saya tiada bucu.', 'bulat')], { lukis: k => bt(k, 170) }); } },
ingat2: { tj: 'Ingat!', sp: '4.1.1', hlm: 76, c: 'Baca bersama-sama.', m() { ingat([`${bt('sama', 78)} <span>4 sisi</span> <mark>sama panjang</mark>`, `${bt('bulat', 78)} <mark>tiada bucu</mark>`, `<span class="baris" style="gap:12px">${bt('tiga', 78)}${bt('siku', 78)}${bt('condong', 78)}</span> <span>semua</span> <mark>segi tiga</mark>`]); } },
/* 3 kelaskan */
lPapan: { tj: 'Kelaskan Bentuk', sp: '4.1.1', hlm: 77, c: 'Macam-macam bentuk ada!', m() {
  let e; const kl = (t, K) => () => { const lb = (1210 - 16 * (K.length - 1)) / K.length; e.innerHTML = `<div style="display:grid;gap:18px;justify-items:center" class="muncul">${H('Ikut ' + t)}<div class="bks">${K.map(([n, w, f]) => `<div class="bk" style="--w:${w};width:${lb}px;min-height:270px"><span>${n}</span><div>${PAPAN.filter(f).map(bpn).join('')}</div></div>`).join('')}</div></div>`; };
  belajar([() => { e = papar(`<div><div class="pnl0" style="background:#fff;border:10px solid #C98A4B;border-radius:22px;width:1000px;min-height:330px;display:flex;flex-wrap:wrap;gap:18px 40px;align-items:center;justify-content:center;padding:14px 40px">${PAPAN.map(bpn).join('')}</div></div>`); },
    () => { kl('bentuk', KB.map(([k, n, w]) => [n, w, x => jns(x[0]) === k]))(); cakap('Bentuk sama duduk bersama.'); }, () => { kl('saiz', [['besar', '#D6ECFC', x => x[2]], ['kecil', '#FFE6CC', x => !x[2]]])(); cakap('Besar dan kecil.'); }, () => { kl('warna', Object.keys(WL).map(w => [wrn(w), WL[w], x => x[1] === w]))(); cakap('Warna sama duduk bersama.'); }]);
} },
lSaiz: { tj: 'Ikut Saiz', sp: '4.1.1', hlm: 78, c: 'Besar atau kecil?', m() { asing([['bulat', 'biru', 1], ['tiga', 'merah', 1], ['sama', 'kuning', 1], ['tepat', 'hijau', 1], ['sama', 'biru'], ['tepat', 'merah', 0, 90], ['tiga', 'biru'], ['bulat', 'hijau']].map(x => [x[2] ? 'besar' : 'kecil', bpn(x)]), [['besar', 'besar', '#D6ECFC'], ['kecil', 'kecil', '#FFE6CC']], { tip: 'Lihat saiznya.', c: '4 besar, 4 kecil.' }); } },
lWarna: { tj: 'Ikut Warna', sp: '4.1.1', hlm: 78, c: 'Kelaskan ikut warna.', m() { asing([['sama', 'kuning'], ['tepat', 'kuning'], ['bulat', 'hijau'], ['tepat', 'hijau'], ['tiga', 'merah'], ['bulat', 'merah'], ['tiga', 'biru'], ['sama', 'biru']].map(x => [x[1], bt(x[0], 84, W[x[1]])]), Object.keys(WL).map(w => [w, wrn(w), WL[w]]), { tip: 'Lihat warnanya.', c: 'Setiap warna ada dua.' }); } },
lKumpulan: { tj: 'Cuba Ini', sp: '4.1.1', hlm: 79, c: 'Kumpulan A atau B?', m() { const kp = (h, L) => `<div class="brg"><div class="bk" style="--w:#fff;width:520px;min-height:206px"><span style="background:#FFE27A">Kumpulan ${h}</span><div style="gap:16px">${L.join('')}</div></div></div>`, g = (a, b) => `<div class="ss" style="gap:30px">${kp('A', a)}${kp('B', b)}</div>`, z = 92; pilih([
  { g: g([bt('tepat', z, W.pink, -30), bt('tiga', z, W.pink), bt('bulat', z, W.pink), bt('sama', z, W.pink)], [bt('tepat', z, W.kuning), bt('bulat', z, W.jingga), bt('sama', z, W.ungu), bt('tiga', z, W.biru)]), t: 'Mana ikut warna?', p: ['A', 'B'], j: 'A', r: 'A: semua warna sama', tip: 'Warna mesti sama.' },
  { g: g([bt('bulat', 118, W.merah), bt('tiga', 56, W.biru, 100), bt('sama', 56, W.ungu, 15), bt('tepat', 124, W.kuning, -12)], [bt('tepat', 64, W.biru, 40), bt('tiga', 60, W.kuning), bt('sama', 56, W.ungu), bt('bulat', 60, W.merah)]), t: 'Mana ikut saiz?', p: ['A', 'B'], j: 'B', r: 'B: semua kecil', tip: 'Saiz mesti sama.' }]); } },
lCuba: { tj: 'Cuba Ini', sp: '4.1.1', hlm: 79, c: 'Kelaskan ikut bentuk.', m() { asing([['tiga', W.hijau], ['tepat', W.merah, -25], ['siku', '#2E8B2E'], ['bulat', W.biru], ['sama', W.ungu], ['bulat', W.jingga], ['tepat', W.pink, 50], ['sama', '#6B5BC0', 45]].map(([k, w, r]) => [jns(k), bt(k, 88, w, r)]), KB, { tip: 'Kira sisi dan bucu.', c: 'Setiap bentuk ada dua.' }); } },
ingat3: { tj: 'Ingat!', sp: '4.1.1', hlm: 78, c: 'Baca bersama-sama.', m() { ingat([`<span>Ikut</span> <mark>bentuk</mark> ${bt('tiga', 66, W.merah)}${bt('tiga', 66, W.biru)}${bt('siku', 66, W.kuning)}`, `<span>Ikut</span> <mark>saiz</mark> ${bt('bulat', 40, W.biru)}${bt('sama', 40, W.merah)}${bt('tiga', 40, W.hijau)}`, `<span>Ikut</span> <mark>warna</mark> ${bt('sama', 66, W.hijau)}${bt('bulat', 66, W.hijau)}${bt('tepat', 66, W.hijau)}`]); } },
/* 4 susunan */
sDua: { tj: 'Dua Berulang', sp: '4.1.2', hlm: 81, c: 'Apa yang berulang?', m() { pola([['tiga', W.kuning], ['tiga', W.merah, 180]], 8, 'atas, bawah'); } },
sTiga: { tj: 'Tiga Berulang', sp: '4.1.2', hlm: 81, c: 'Apa yang berulang?', m() { pola([['sama', W.biru], ['bulat', W.pink], ['tiga', W.kuning]], 9, 'segi empat sama, bulatan, segi tiga'); } },
sEmpat: { tj: 'Empat Berulang', sp: '4.1.2', hlm: 81, c: 'Apa yang berulang?', m() { pola([['tiga', W.kuning], ['sama', W.biru], ['tepat', W.hijau], ['bulat', W.pink]], 8, '<span style="font-size:30px">segi tiga, segi empat sama, segi empat tepat, bulatan</span>'); } },
sSambung: { tj: 'Apa Seterusnya?', sp: '4.1.2', hlm: 81, c: 'Baca pola. Kemudian pilih.', m() { isiP([{ u: [['bulat', W.merah], ['sama', W.kuning]], n: 7, k: [6] }, { u: [['tiga', W.hijau], ['bulat', W.biru], ['bulat', W.jingga]], n: 8, k: [7] }, { u: [['tepat', W.ungu], ['tiga', W.pink], ['sama', W.biru]], n: 9, k: [7, 8] }]); } },
sHilang: { tj: 'Bentuk Hilang', sp: '4.1.2', hlm: 81, c: 'Bentuk mana yang hilang?', m() { isiP([{ u: [['tiga', W.biru], ['tepat', W.jingga]], n: 8, k: [3] }, { u: [['bulat', W.hijau], ['tiga', W.merah], ['sama', W.kuning]], n: 9, k: [4] }, { u: [['sama', W.ungu], ['bulat', W.kuning], ['tepat', W.biru]], n: 9, k: [0, 5] }]); } },
sCuba: { tj: 'Cuba Ini', sp: '4.1.2', hlm: 81, c: 'Lengkapkan susunan ini.', m() { isiP([{ u: [['bulat', '#5CC9B5'], ['tepat', W.pink]], n: 10, k: [4, 8, 9] }, { u: [['tepat', W.ungu, 90], ['tiga', W.merah, 90], ['bulat', '#7FBCEB']], n: 12, k: [5, 9, 10] }, { u: [['sama', W.hijau], ['bulat', W.kuning], ['tiga', W.merah], ['tepat', '#3E48A8']], n: 12, k: [0, 6, 10] }]); } },
sBina: { tj: 'Bina Pola Kamu', sp: '4.1.2', hlm: 81, c: 'Pilih 2 atau 3 bentuk.', m() {
  const X = [['sama', W.biru], ['tepat', W.hijau], ['tiga', W.jingga], ['bulat', W.pink]]; let u = [], k = false; papar('<div class="unt"></div>'); papar(`<div class="baris tl0">${X.map((x, i) => `<button type="button" class="kad" data-v="${i}">${bp(x, 100)}</button>`).join('')}<button type="button" class="bt" id="bt0" style="min-height:76px">Padam</button><button type="button" class="bt u" id="ulg" style="min-height:76px">Ulang</button></div>`);
  const l = () => { P.querySelector('.unt').innerHTML = u.length ? u.map(i => `<span class="muncul">${bp(X[i], 100)}</span>`).join('') : '<span class="tny">?</span>'; $('#ulg').disabled = u.length < 2 || new Set(u).size < 2; }; l();
  klik('.kad', b => { if (k) return; if (u.length === 3) return cakap('Cukup! Tekan Ulang.'); u.push(+b.dataset.v); ton(480 + u.length * 80); l(); cakap(u.length === 1 ? 'Pilih lagi.' : new Set(u).size < 2 ? 'Pilih bentuk lain pula.' : 'Tekan Ulang!'); }); $('#bt0').onclick = () => { if (k) return; u = []; l(); ton(400); };
  $('#ulg').onclick = () => { if (k) return; k = true; P.querySelector('.tl0').remove(); P.querySelector('.unt').outerHTML = `<div class="pola">${[0, 1, 2].map(() => `<div class="u on muncul">${u.map(i => `<span>${bp(X[i], 96)}</span>`).join('')}</div>`).join('')}</div>`; papar(H(u.map(i => NM[X[i][0]]).join(', '))); siap('Baca pola kamu!'); };
} },
ingat4: { tj: 'Ingat!', sp: '4.1.2', hlm: 81, c: 'Baca bersama-sama.', m() { const r = (u, n) => `<span class="baris" style="gap:6px;flex-wrap:nowrap">${Array.from({ length: n }, (_, i) => bp(u[i % u.length], 70)).join('')}</span>`; ingat(['<span>Pola ialah susunan yang <mark>berulang</mark></span>', r([['tiga', W.kuning], ['tiga', W.merah, 180]], 8), r([['sama', W.biru], ['bulat', W.pink], ['tiga', W.kuning]], 9)]); } },
/* 5 bentuk asas */
aRobot: { tj: 'Robot Bentuk', sp: '4.1.3', hlm: 82, c: 'Bentuk apa pada robot?', m() { const s = 1.13; belajar([() => { dua(`<div class="lkg">${lukG('robot', s)}</div>`, jadualG(), 460); }, ...KN.map((k, i) => () => { P.querySelector('.lkg').innerHTML = lukG('robot', s, { sorot: k }); P.querySelectorAll('.jd .kini').forEach(e => e.className = 'isi'); const t = P.querySelector(`[data-r="${i}"]`); t.textContent = kiraG('robot', k); t.className = 'kini'; cakap(`Kira ${NM[k]}.`); }), () => { P.querySelector('.lkg').innerHTML = lukG('robot', s); P.querySelector('.jd .kini').className = 'isi'; cakap('Baca jadual bersama-sama.'); }]); } },
aRumah: { tj: 'Rumah Bentuk', sp: '4.1.3', hlm: 82, c: 'Tekan semua segi empat sama.', m() {
  let r = 0, d = []; const K = KN; dua('<div class="lkg"></div>', jadualG(), 370); P.querySelector('.ss').style.gap = '24px'; const sel = i => P.querySelector(`[data-r="${i}"]`), l = () => { P.querySelector('.lkg').innerHTML = lukG('rumah', 1.22, { dah: d, tk: 1 }); P.querySelectorAll('.hit').forEach(g => tekan(g, () => { if (r === 4) return; const i = +g.dataset.i; if (d.includes(i)) return; if (g.dataset.k !== K[r]) return silap(`Cari ${NM[K[r]]}.`); d.push(i); ton(460 + d.length * 60); sel(r).textContent = d.length; l(); cakap(`${d.length}`); if (d.length < kiraG('rumah', K[r])) return; sel(r).className = 'isi'; r++; if (r === 4) return siap('Semua bentuk sudah dikira!'); d = []; sel(r).className = 'kini'; betul(`Sekarang, ${NM[K[r]]}.`); })); }; l(); sel(0).className = 'kini';
} },
aGerabak: { tj: 'Cuba Ini', sp: '4.1.3', hlm: 83, c: 'Namakan bentuk ikut warna.', m() { const q = (w, k) => { if (!GB.gerabak.b.filter(b => b.c === W[w]).every(b => b.k === k)) throw Error(w); return { g: `<div class="lkg">${lukG('gerabak', 1.3)}</div>`, t: `${wrn(w)}?`, p: KN.map(x => NM[x]), j: NM[k], r: `${Bsr(w)}: ${NM[k]}`, tip: 'Cari warna itu dahulu.' }; }; pilih([q('merah', 'sama'), q('biru', 'bulat'), q('ungu', 'tiga'), q('hijau', 'tepat')], { sisi: 1, w: 640, kls: 'dua2' }); } },
aRoket: { tj: 'Cuba Ini', sp: '4.1.3', hlm: 83, c: 'Kira. Kemudian tekan nombor.', m() {
  let j = 0; const T0 = ['tiga', 'sama', 'tepat', 'bulat']; papar(`<div class="ss" style="gap:36px"><div class="lkg">${lukG('roket', 1.07)}</div><table class="jd"><tr><th>Bentuk</th><th>Bilangan</th></tr>${T0.map((k, i) => `<tr><td>${bt(k, 56, '#fff')}</td><td data-r="${i}">?</td></tr>`).join('')}</table><div class="kkn" style="width:300px">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(x => `<button type="button" class="bt" data-d="${x}">${x}</button>`).join('')}</div></div>`);
  const c = () => P.querySelector(`[data-r="${j}"]`); c().className = 'kini'; klik('.kkn .bt', b => { if (j > 3) return; const n = kiraG('roket', T0[j]); if (+b.dataset.d !== n) { goyang(b); return silap(n ? 'Kira sekali lagi.' : 'Ada atau tiada?'); } P.querySelector('.lkg').innerHTML = lukG('roket', 1.07, { sorot: T0[j] }); c().textContent = n; c().className = 'isi'; if (++j < 4) { c().className = 'kini'; betul(n ? '' : 'Betul! Tiada satu pun.'); } else { siap('Roket sedia berlepas!'); const ini = kini; setTimeout(() => { if (kini === ini) P.querySelector('.lkg').innerHTML = lukG('roket', 1.07); }, 5000); } });
} },
aIkan: { tj: 'Cuba Ini', sp: '4.1.3', hlm: 83, c: 'Bentuk apa tiada? Pilih dua.', m() { const n = KN.filter(k => !kiraG('ikan', k)); let j = 0; dua(`<div class="lkg">${lukG('ikan', 1.24)}</div>`, `<div class="tny">Apa yang tiada?</div><div class="baris op dua2" style="max-width:520px">${KN.map(k => `<button type="button" class="kad" data-v="${k}" style="width:240px;font-size:28px;gap:2px;padding:10px 8px">${bt(k, 72)}${NM[k]}</button>`).join('')}</div>`, 540); klik('.kad', b => { if (b.classList.contains('ok') || j === n.length) return; const k = b.dataset.v; if (!n.includes(k)) { P.querySelector('.lkg').innerHTML = lukG('ikan', 1.24, { sorot: k }); goyang(b); return silap(`Ada! Lihat ${NM[k]}.`); } b.classList.add('ok'); if (++j < n.length) return betul('Betul! Satu lagi.'); P.querySelector('.lkg').innerHTML = lukG('ikan', 1.24); P.querySelector('.tny').innerHTML = H('Tiada segi empat'); siap('Ikan ada bulatan, segi tiga.'); }); } },
aCantum: { tj: 'Cantum Bentuk', sp: '4.1.3', hlm: 84, c: 'Tekan Cantum. Jadi apa?', m() {
  // [kepingan [laluan, warna, dx, dy], jawapan]
  const Q = [[[['M0 0H200V200z', W.jingga, 60, -16], ['M0 0V200H200z', W.biru, -60, 16]], 'sama', '2 segi tiga'], [[['M-60 20H100V180H-60z', W.hijau, -50, 0], ['M100 20H260V180H100z', W.kuning, 50, 0]], 'tepat', '2 segi empat sama'], [[['M100 0V200H-60z', W.merah, -46, 0], ['M100 0V200H260z', W.ungu, 46, 0]], 'tiga', '2 segi tiga'], [[['M100 0A100 100 0 0 0 100 200z', W.pink, -50, 0], ['M100 0A100 100 0 0 1 100 200z', W.biru, 50, 0]], 'bulat', '2 keping']]; let q = 0; const ini = kini, e = papar('<div class="plh" style="gap:18px"></div>');
  const mula = () => { const [K, j, n] = Q[q]; let k = false; e.innerHTML = `<svg class="gb lkg" width="620" height="230" viewBox="-160 -26 520 252" role="img" aria-label="Kepingan bentuk">${K.map(([d, w, x, y]) => `<path class="pg" d="${d}" fill="${w}" stroke="${DK}" stroke-width="5" stroke-linejoin="round" style="transform:translate(${x}px,${y}px)"/>`).join('')}</svg><div class="tny jw">${n}</div><div class="kw"><button type="button" class="bt u" id="ctm" style="min-height:76px;font-size:32px">Cantum</button></div>`;
    $('#ctm').onclick = () => { e.querySelectorAll('.pg').forEach(p => p.style.transform = 'none'); ton(500, 700); cakap('Bentuk apa sekarang?'); e.querySelector('.kw').innerHTML = `<div class="baris op">${KN.map(x => `<button type="button" class="kad" data-v="${x}" style="width:285px;font-size:32px;padding:18px 6px">${NM[x]}</button>`).join('')}</div>`; e.querySelectorAll('.kad').forEach(b => b.onclick = () => { if (k) return; if (b.dataset.v !== j) { goyang(b); return silap('Lihat sisi luarnya.'); } k = true; b.classList.add('ok'); e.querySelector('.jw').innerHTML = H(`${n} jadi ${NM[j]}`); if (++q === Q.length) siap(); else { betul(); setTimeout(() => { if (kini === ini) { mula(); cakap('Cantum yang ini pula.'); } }, 2000); } }); }; }; mula();
} },
aGambar: { tj: 'Bina Istana', sp: '4.1.3', hlm: 84, c: 'Bentuk mana untuk tempat kuning?', m() {
  const G0 = GB.istana; let j = 0; const e = dua('<div class="lkg"></div>', `<div class="baris op dua2" style="max-width:470px;gap:14px">${KN.map(k => `<button type="button" class="kad" data-v="${k}" style="width:220px;font-size:26px;gap:4px;padding:8px">${bt(k, 84)}${NM[k]}</button>`).join('')}</div>`, 480); e.style.gap = '30px';
  const l = () => { e.querySelector('.lkg').innerHTML = `<svg class="gb" width="${G0.W * 1.28}" height="${G0.H * 1.28}" viewBox="0 0 ${G0.W} ${G0.H}" role="img" aria-label="Gambar istana">${G0.b.map((b, i) => i < j ? lukB(b) : lukB({ ...b, c: i === j ? '#FFF08A' : 'none' }, `style="stroke-dasharray:8 6;${i === j ? 'stroke:#C4006E;stroke-width:5' : 'opacity:.35'}"`)).join('')}</svg>`; }; l();
  klik('.kad', b => { if (j === G0.b.length) return; if (b.dataset.v !== G0.b[j].k) { goyang(b); return silap('Lihat sisinya.'); } j++; ton(440 + j * 50); l(); if (j < G0.b.length) return cakap(PUJI[j % 4]); e.querySelector('.kn').innerHTML = H('Istana sudah siap!') + `<div class="baris" style="gap:14px;max-width:460px">${KN.map(k => `<span class="hrg" style="display:flex;align-items:center;gap:12px">${bt(k, 64)} ${kiraG('istana', k)}</span>`).join('')}</div>`; siap('Kamu mahu bina apa?'); });
} },
ingat5: { tj: 'Ingat!', sp: '4.1.3', hlm: 84, c: 'Baca bersama-sama.', m() { ingat(['<span>Empat <mark>bentuk asas</mark></span>', `<span class="baris" style="gap:30px">${KN.map(k => bt(k, 100)).join('')}</span>`, '<span>Cantum bentuk, jadi <mark>gambar</mark></span>']); } }
};
/* ==================== SUBTOPIK ==================== */
const iB = (...k) => `<span class="baris" style="gap:8px;flex-wrap:nowrap">${k.map(x => bp(x, 48)).join('')}</span>`;
const SUB = [
  { nama: 'Kenal Bentuk', w: '#8FD8F7', i: iB(['sama', W.kuning], ['bulat', W.pink]), s: ['kSuluh', 'kSama', 'kTepat', 'kBeza', 'kTiga', 'kBulat', 'ingat1'] },
  { nama: 'Cari Bentuk', w: '#FFE08A', i: gb(140, 140, OB.jam, .4), s: ['oBenda', 'oCari', 'oJadual', 'oCuba', 'ingat2'] },
  { nama: 'Kelaskan Bentuk', w: '#FFC4D6', i: iB(['tiga', W.merah], ['tiga', W.biru], ['tiga', W.kuning]), s: ['lPapan', 'lSaiz', 'lWarna', 'lKumpulan', 'lCuba', 'ingat3'] },
  { nama: 'Susunan Bentuk', w: '#BFE8A8', i: iB(['sama', W.biru], ['bulat', W.pink], ['sama', W.biru], ['bulat', W.pink]), s: ['sDua', 'sTiga', 'sEmpat', 'sSambung', 'sHilang', 'sCuba', 'sBina', 'ingat4'] },
  { nama: 'Bentuk Asas', w: '#E3CCFF', i: lukG('rumah', .18), s: ['aRobot', 'aRumah', 'aGerabak', 'aRoket', 'aIkan', 'aCantum', 'aGambar', 'ingat5'] }
];
mulaNota();
