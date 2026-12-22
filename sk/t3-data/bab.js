'use strict';
/* Tahun 3 · Bab 9: Pengurusan Data. Buku teks Jilid 2 hlm 107–116.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 3 · Bab 9', tajuk: 'Pengurusan Data' };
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
/* ---------- carta: semuanya dilukis ikut skala daripada data. D: [[nama, bilangan, warna]] ---------- */
const jum = D => D.reduce((a, d) => a + d[1], 0), terang = w => /^#(f|F|e|E)|^#(5AB4F0|7ED33B|A9DC5A|8FD8F7)/.test(w) && !/^#E0/.test(w), J1 = (t, h) => `<b class="tjk">${t}</b>${h}`;
// carta pai: sudut = bilangan / jumlah x 360. o: { z saiz, tekan, kosong: set indeks tanpa nombor }
function pai(D, o = {}) {
  const z = o.z || 300, T = jum(D), p = (a, r) => [160 + r * Math.sin(a), 160 - r * Math.cos(a)].map(x => x.toFixed(2)).join(' '); let a = 0;
  return `<svg class="gb pai" width="${z}" height="${z}" viewBox="0 0 320 320" role="${o.tekan ? 'group' : 'img'}" aria-label="Carta pai">${D.map(([n, v, w], i) => { const b = a + v / T * 2 * Math.PI, m = (a + b) / 2, d = `M160 160L${p(a, 150)}A150 150 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b, 150)}z`, [x, y] = p(m, v / T < .12 ? 112 : 96).split(' '); a = b;
    return `<g class="phn" data-i="${i}" data-s="${(v / T * 360).toFixed(1)}" ${o.tekan ? `role="button" tabindex="0" aria-label="Bahagian ${n}" style="cursor:pointer"` : ''}><path d="${d}" fill="${w}" stroke="${DK}" stroke-width="4" stroke-linejoin="round"/>${o.kosong ? `<g class="nb"></g>` : teks(x, +y + 12, v, z < 100 ? 34 : Math.max(34, Math.ceil(7400 / z)), terang(w) ? DK : '#fff')}<desc>${x} ${y}</desc></g>`; }).join('')}</svg>`;
}
const petunjuk = D => `<div class="ptj"><b>Petunjuk</b>${D.map(d => `<span><i style="background:${d[2]}"></i>${d[0]}</span>`).join('')}</div>`;
// carta palang menegak atau mengufuk; 1 senggatan = 1
function palang(D, o = {}) {
  const M = o.maks || Math.max(...D.map(d => d[1])) + 1, B = o.b || 92, S = o.s || 32, L = D.length;
  if (o.ufuk) { const X = v => 120 + v * S, H1 = 35, T = L * H1 + 12; return `<svg class="gb plg" width="${(X(M) + 20) * (o.k || 1)}" height="${(T + 44) * (o.k || 1)}" viewBox="0 0 ${X(M) + 20} ${T + 44}" role="img" aria-label="Carta palang">${Array.from({ length: M + 1 }, (_, i) => grs(X(i), 4, X(i), T, '#D5DEEA', 2) + teks(X(i), T + 32, i, 24)).join('')}${D.map(([n, v, w], i) => teks(110, 34 + i * H1, n, 24, DK, 'end') + `<rect class="plgn" data-v="${v}" x="${X(0)}" y="${11 + i * H1}" width="${v * S}" height="28" fill="${w}" stroke="${DK}" stroke-width="2.5"/>`).join('')}${grs(X(0), 2, X(0), T)}${grs(X(0), T, X(M) + 8, T)}</svg>`; }
  const Y = v => 14 + (M - v) * S, x = i => 50 + i * B; return `<svg class="gb plg" width="${(60 + L * B) * (o.k || 1)}" height="${(Y(0) + 40) * (o.k || 1)}" viewBox="0 0 ${60 + L * B} ${Y(0) + 40}" role="${o.tekan ? 'group' : 'img'}" aria-label="Carta palang">${Array.from({ length: M + 1 }, (_, i) => grs(50, Y(i), 54 + L * B, Y(i), '#D5DEEA', 2) + (S < 24 && i % 2 ? '' : teks(38, Y(i) + 9, i, 24, DK, 'end'))).join('')}${D.map(([n, v, w], i) => `<g class="pgn" data-i="${i}" ${o.tekan ? `role="button" tabindex="0" aria-label="Palang ${n}" style="cursor:pointer"` : ''}><rect x="${x(i)}" y="14" width="${B}" height="${Y(0) - 14}" fill="#fff" fill-opacity="0"/><rect class="plgn" data-v="${v}" x="${x(i) + 14}" y="${Y(v)}" width="${B - 28}" height="${v * S}" fill="${w}" stroke="${DK}" stroke-width="2.5"/></g>${teks(x(i) + B / 2, Y(0) + 32, n, o.f || 24)}`).join('')}${grs(50, 6, 50, Y(0))}${grs(50, Y(0), 58 + L * B, Y(0))}</svg>`;
}
const SB = { buku: w => `<path d="M3 3h22v26H3z" fill="#E0303F"/><path d="M8 8h13v5H8z" fill="#fff"/>`, bulat: () => '<circle cx="14" cy="16" r="12" fill="#3C9FE0"/>', donat: () => '<circle cx="14" cy="16" r="9" fill="none" stroke="#F0902A" stroke-width="8"/>', orang: () => '<circle cx="14" cy="8" r="7" fill="#1D6FC0"/><path d="M2 30q0-14 12-14t12 14z" fill="#1D6FC0"/>' };
const sim = (s, z = 30) => `<svg width="${z * .9}" height="${z}" viewBox="0 0 28 32" aria-hidden="true">${SB[s]()}</svg>`;
const pikto = (D, s, u, o = {}) => `<table class="pkt${o.tekan ? ' lbr' : ''}">${D.map(([n, v], i) => `<tr class="pkn" data-i="${i}" ${o.tekan ? `role="button" tabindex="0" aria-label="Baris ${n}" style="cursor:pointer"` : ''}><th>${n}</th><td data-v="${v}">${sim(s, o.z).repeat(v)}</td></tr>`).join('')}</table><div class="wkl">${sim(s, 28)} mewakili ${u}</div>`;
// gundal: setiap yang kelima dipalang serong
const gundal = n => `<svg class="gdl" width="${Math.max(1, Math.ceil(n / 5)) * 78}" height="48" viewBox="0 0 ${Math.max(1, Math.ceil(n / 5)) * 78} 48" role="img" aria-label="Gundal ${n}">${Array.from({ length: n }, (_, i) => { const x = 10 + Math.floor(i / 5) * 78, k = i % 5; return k === 4 ? grs(x - 6, 38, x + 54, 8, MR, 6) : grs(x + k * 15, 6, x + k * 15, 42, DK, 6); }).join('')}</svg>`;
const kereta = w => gb(64, 40, `<path d="M3 28q2-9 13-10l9-10h17l11 11q8 1 9 9v4H3z" fill="${w}" stroke="${DK}" stroke-width="2.5"/><path d="M27 11h6v8h-11zM36 11h6l7 8H36z" fill="#BFE9FF"/><circle cx="17" cy="32" r="6.5" fill="${DK}" stroke="#C9D6E6" stroke-width="2.5"/><circle cx="48" cy="32" r="6.5" fill="${DK}" stroke="#C9D6E6" stroke-width="2.5"/>`);
const jus = w => `<svg width="46" height="60" viewBox="0 0 46 60" aria-hidden="true"><path d="M8 14h28l-4 42H12z" fill="${w}" stroke="${DK}" stroke-width="2.5"/><path d="M24 14 34 2" stroke="${DK}" stroke-width="3.5"/><circle cx="9" cy="13" r="8" fill="#fff" stroke="${w}" stroke-width="4"/></svg>`;
const kon = w => gb(44, 70, `<path d="M8 32h28L22 68z" fill="#D9A066" stroke="#8A5A2B" stroke-width="2"/><path d="M22 2Q42 18 38 34H6Q2 18 22 2z" fill="${w}"/>`);
const tekanT = (q, fn) => P.querySelectorAll(q).forEach((g, i) => { const go = () => fn(g, +(g.dataset.i ?? i)); g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } }; });
/* ---------- data buku teks ---------- */
const WK = { p: ['Putih', '#FFFFFF'], m: ['Merah', '#D8202F'], b: ['Biru', '#5AB4F0'], h: ['Hitam', '#2B2F3A'] }, KR = 'pmbpmm' + 'hpmbph' + 'mpppmh' + 'hmmphh' + 'bppppm';
const kira1 = (s, k) => [...s].filter(x => x === k).length;
const DK1 = ['b', 'm', 'h', 'p'].map(k => ['Kereta ' + WK[k][0].toLowerCase(), kira1(KR, k), WK[k][1]]);
const WJ = { T: ['Tembikai', '#E0303F'], O: ['Oren', '#FFC21A'], K: ['Kiwi', '#6F8F2A'], B: ['Belimbing', '#F0902A'], L: ['Limau', '#A9E05A'] }, JS = 'TTTBOKKKOL' + 'BTKBOOLBOB' + 'KTOLTLOTKT';
const LAHIR = [['Mac', 10, '#8E6BC8'], ['April', 8, '#A9DC5A'], ['Jun', 13, '#FFB03A'], ['Ogos', 5, '#F26FB0']];
const BUKU = [['Alif', 5, '#FFC21A'], ['Sara', 8, '#5AB4F0'], ['Yi Min', 5, '#F0705A'], ['Mohan', 7, '#A9DC5A']];
const BUAH = [['Epal', 7, '#D8202F'], ['Oren', 3, '#F0902A'], ['Kiwi', 2, '#3F9A3A'], ['Manggis', 4, '#6B3FA0'], ['Mangga', 4, '#FFC21A']];
const DONAT = [['Coklat', 4, '#8A4B2A'], ['Strawberi', 1, '#F26FB0'], ['Kacang', 2, '#F0A03A'], ['Vanila', 3, '#FFF3D0']];
const MAIN = [['Gasing', 4, '#FFC27A'], ['Batu seremban', 7, '#6B7C86'], ['Guli', 3, '#5AB4F0'], ['Congkak', 6, '#A9DC5A']];
const kc = (t, h, w = '') => `<div class="krt" style="${w}"><b class="tjk">${t}</b>${h}</div>`;
const tiga = (D, s, u, o = {}) => `<div class="tg3">${kc('Piktograf', pikto(D, s, u, { z: o.z || 26, tekan: o.tekan }))}${kc('Carta palang', palang(D, { b: 84, s: 30, tekan: o.tekan }))}${kc('Carta pai', `<div class="baris" style="flex-wrap:nowrap;gap:12px">${pai(D, { z: 220, tekan: o.tekan })}${petunjuk(D)}</div>`)}</div>`;
const jdlG = (R, o = {}) => `<table class="jd gdt"><tr><th>${o.t || 'Warna'}</th><th>${o.g || 'Gundal'}</th><th>Bilangan</th></tr>${R.map(([n, v], i) => `<tr data-r="${i}"><td>${n}</td><td class="gd">${o.f ? o.f(v) : gundal(v)}</td><td class="bl">${v}</td></tr>`).join('')}</table>`;
/* ==================== SLAID ==================== */
const A = {
dKumpul: { tj: 'Kumpul Data', sp: '9.1.1', hlm: 107, c: 'Kereta lalu! Tekan warnanya.', m() {
  const U = ['p', 'm', 'b', 'h'], Q = KR.slice(0, 8), n = { p: 0, m: 0, b: 0, h: 0 }; let q = 0;
  papar('<div class="jln"></div>'); papar(`<div class="baris" style="gap:18px">${U.map(k => `<button type="button" class="kad wkr" data-k="${k}"><i style="background:${WK[k][1]}"></i>${WK[k][0]}<span></span></button>`).join('')}</div>`);
  const l = () => { P.querySelector('.jln').innerHTML = q < Q.length ? `<div class="muncul krb">${kereta(WK[Q[q]][1])}</div>` : H('Ini data yang dikumpul'); P.querySelectorAll('.wkr span').forEach((s, i) => s.innerHTML = n[U[i]] ? gundal(n[U[i]]) : ''); }; l();
  klik('.wkr', b => { if (q >= Q.length) return; const k = b.dataset.k; if (k !== Q[q]) { goyang(b); return silap('Lihat warna kereta.'); } n[k]++; q++; ton(460 + q * 40); l(); cakap(`${WK[k][0]}: ${n[k]}`); if (q === Q.length) siap('1 kereta, 1 gundal.'); });
} },
dGundal: { tj: 'Gundal', sp: '9.1.1', hlm: 108, c: 'Yang kelima dipalang.', m() {
  const Q = [5, 9, 12]; let q = 0, n = 0, k = false; const ini = kini;
  papar('<div class="tny"></div>'); papar('<div class="gb1"></div>'); papar('<div class="besar" style="font-size:64px"></div>'); papar('<div class="baris"><button type="button" class="bt u" data-t="1">+ 1 gundal</button><button type="button" class="bt" data-t="-1">Padam</button></div>');
  const l = () => { P.children[1].textContent = `Buat gundal ${Q[q]}`; P.children[2].innerHTML = gundal(n); P.children[3].textContent = n; }; l();
  klik('[data-t]', b => { if (k) return; n = Math.max(0, n + +b.dataset.t); ton(420 + n * 30); l(); if (n && n % 5 === 0) cakap('Lima! Palang.'); if (n !== Q[q]) return; k = true; const t = ['5: satu ikat', '9 = 5 + 4', '12 = 5 + 5 + 2'][q]; if (++q === 3) { q--; siap(t); } else { betul(t); setTimeout(() => { if (kini !== ini) return; k = false; n = 0; l(); cakap('Lagi satu!'); }, 1800); } });
} },
dKelas: { tj: 'Kelas dan Susun', sp: '9.1.1', hlm: 108, c: 'Tekan satu warna. Kumpulkan!', m() {
  const U = ['p', 'm', 'b', 'h'], b = new Set();
  papar(`<div class="ss" style="gap:36px"><div class="k30">${[...KR].map(k => `<span data-k="${k}">${kereta(WK[k][1])}</span>`).join('')}</div><table class="jd gdt"><tr><th>Warna</th><th>Gundal</th><th>Bilangan</th></tr>${U.map(k => `<tr><td style="padding:4px"><button type="button" class="bt wb" data-k="${k}"><i style="background:${WK[k][1]}"></i>${WK[k][0]}</button></td><td class="gd" style="width:260px"></td><td class="bl"></td></tr>`).join('')}</table></div>`);
  klik('.wb', (x, i) => { const k = x.dataset.k, n = kira1(KR, k); P.querySelectorAll('.k30 span').forEach(s => s.classList.toggle('nyala', s.dataset.k === k)); if (!b.has(k)) { b.add(k); const r = x.closest('tr'); r.querySelector('.gd').innerHTML = gundal(n); r.querySelector('.bl').textContent = n; } ton(480 + i * 70); cakap(`${WK[k][0]} ada ${n}.`); if (b.size === 4) { P.querySelectorAll('.k30 span').forEach(s => s.classList.add('nyala')); siap('12 + 9 + 3 + 6 = 30 kereta'); } });
} },
dDua: { tj: 'Dua Cara', sp: '9.1.1', hlm: 108, c: 'Cara mana lebih mudah?', m() {
  const R = ['p', 'm', 'b', 'h'].map(k => [WK[k][0], kira1(KR, k)]), tn = v => `<svg width="${Math.min(v, 6) * 30 + 6}" height="${v > 6 ? 60 : 32}" aria-label="${v} tanda">${Array.from({ length: v }, (_, i) => `<path d="M${6 + i % 6 * 30} ${16 + Math.floor(i / 6) * 28}l6 9 12-19" stroke="#1F7A3A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`;
  belajar([() => papar('<div class="baris c2" style="align-items:flex-start;gap:30px"></div>'), () => P.querySelector('.c2').insertAdjacentHTML('beforeend', `<div class="muncul"><b class="cr">Cara 1</b>${jdlG(R)}</div>`), () => P.querySelector('.c2').insertAdjacentHTML('beforeend', `<div class="muncul"><b class="cr">Cara 2</b>${jdlG(R, { g: 'Tanda', f: tn })}</div>`), () => cakap('Gundal mudah dikira: lima, sepuluh, ...')]);
} },
dJus: { tj: 'Cuba Ini: Jus', sp: '9.1.1', hlm: 108, c: 'Kira jus yang sama jenis.', m() {
  const K = Object.keys(WJ), PL = { T: [6, 8, 9], O: [6, 7, 8], K: [5, 6, 7], B: [4, 5, 6], L: [3, 4, 5] }; let q = 0, k = false; const ini = kini;
  papar(`<div class="ss" style="gap:40px"><div class="j30">${[...JS].map(x => `<span data-k="${x}">${jus(WJ[x][1])}</span>`).join('')}</div><div class="kn"><div class="tny" style="font-size:38px"></div><div class="baris nk"></div><table class="jd gdt kcl"></table></div></div>`);
  const l = () => { const x = K[q]; P.querySelector('.tny').innerHTML = `${WJ[x][0]}?`; P.querySelectorAll('.j30 span').forEach(s => s.classList.toggle('nyala', s.dataset.k === x)); P.querySelector('.nk').innerHTML = PL[x].map(n => `<button type="button" class="kad" data-v="${n}">${n}</button>`).join('');
    klik('.nk .kad', b => { if (k) return; if (+b.dataset.v !== kira1(JS, x)) { goyang(b); return silap('Kira sekali lagi.'); } k = true; b.classList.add('ok'); P.querySelector('.gdt').insertAdjacentHTML('beforeend', `<tr><td>${WJ[x][0]}</td><td>${gundal(+b.dataset.v)}</td><td>${b.dataset.v}</td></tr>`); if (++q === K.length) { P.querySelector('.nk').remove(); P.querySelector('.tny').textContent = 'Siap!'; siap('Jus tembikai paling digemari.'); } else { betul(); setTimeout(() => { if (kini === ini) { k = false; l(); } }, 1200); } }); }; l();
} },
ingat1: { tj: 'Ingat!', sp: '9.1.1', hlm: 108, c: 'Salin dalam buku.', m() { ingat(['<mark>Kumpul</mark> data', '<mark>Kelas</mark> yang sama bersama', '<mark>Susun</mark> dalam jadual', `<span>5 =</span> ${gundal(5)} <span>7 =</span> ${gundal(7)}`]); } },
/* 2 carta pai */
cKenal: { tj: 'Kenal Carta Pai', sp: '9.2.1', hlm: 109, c: 'Data dalam bentuk bulatan.', m() {
  let e; const s = (h, c) => { e.querySelector('.kn').insertAdjacentHTML('beforeend', `<div class="muncul">${h}</div>`); cakap(c); };
  belajar([() => { e = papar(`<div class="ss" style="gap:50px"><div class="krt" style="min-width:420px;min-height:400px"><b class="tjk" style="visibility:hidden">Warna Kereta yang Dilihat</b>${pai(DK1, { z: 320 })}</div><div class="kn" style="width:420px"></div></div>`); }, () => { e.querySelector('.tjk').style.visibility = ''; s('<b class="tnd" style="background:#CFE4FF">Tajuk</b>', 'Tajuk beritahu data tentang apa.'); }, () => s(petunjuk(DK1), 'Petunjuk beritahu maksud setiap warna.'), () => { e.querySelector('.phn[data-i="3"] path').setAttribute('stroke-width', 10); s(H('Putih paling banyak: 12'), 'Bahagian paling besar, paling banyak.'); }]);
} },
cTekan: { tj: 'Baca Setiap Bahagian', sp: '9.2.1', hlm: 109, c: 'Tekan setiap bahagian carta.', m() {
  const b = new Set(); papar(`<div class="ss" style="gap:50px"><div class="krt">${J1('Warna Kereta yang Dilihat', pai(DK1, { z: 320, tekan: 1 }))}</div><div class="kn" style="width:420px">${petunjuk(DK1)}<div class="hasil" style="min-width:320px">?</div></div></div>`);
  tekanT('.phn', (g, i) => { P.querySelectorAll('.phn path').forEach(p => p.setAttribute('stroke-width', 4)); g.querySelector('path').setAttribute('stroke-width', 11); g.parentNode.append(g); P.querySelector('.hasil').textContent = `${DK1[i][0]}: ${DK1[i][1]}`; b.add(i); ton(480 + i * 70); cakap(`${DK1[i][0]} ada ${DK1[i][1]}.`); if (b.size === 4) siap(`${DK1[i][0]} ada ${DK1[i][1]}.`); });
} },
cSoal: { tj: 'Warna Kereta', sp: '9.2.1', hlm: 109, c: 'Lihat carta pai.', m() { soalSisi(`<div class="krt">${J1('Warna Kereta yang Dilihat', `<div class="baris">${pai(DK1, { z: 310 })}${petunjuk(DK1)}</div>`)}</div>`, [['Kereta merah?', '9', ['6', '9', '12'], 'Cari bahagian merah.'], ['Kereta hitam?', '6', ['3', '6', '9'], 'Cari bahagian hitam.'], ['Bilangan paling sedikit?', '3', ['3', '6', '12'], 'Cari bahagian paling kecil.']]); } },
cLahir: { tj: 'Cuba Ini', sp: '9.2.1', hlm: 109, c: 'Bulan kelahiran murid.', m() { soalSisi(`<div class="krt">${J1('Bulan Kelahiran Murid', `<div class="baris">${pai(LAHIR, { z: 310 })}${petunjuk(LAHIR)}</div>`)}</div>`, [['Lahir bulan Mac?', '10 orang', ['5 orang', '8 orang', '10 orang'], 'Lihat petunjuk.'], ['Bulan paling sedikit?', 'Ogos', ['April', 'Jun', 'Ogos'], 'Cari bahagian paling kecil.'], ['Berapa orang?', '5 orang', ['5 orang', '8 orang', '13 orang']], ['Bulan paling banyak?', 'Jun', ['Mac', 'Jun', 'Ogos'], 'Cari bahagian paling besar.']]); } },
cBina: { tj: 'Reka Carta Pai', sp: '9.2.1', hlm: 116, c: 'Pilih nombor. Tekan bahagiannya.', m() {
  const D = [['merah', 30, '#F0506A'], ['biru tua', 20, '#3A4AA8'], ['biru', 25, '#5AB4F0'], ['hijau', 15, '#A9DC5A'], ['kuning', 10, '#FFD23F']]; let v = null, j = 0;
  papar(`<div class="ss" style="gap:50px"><div class="krt">${J1('Kuih Kegemaran', pai(D, { z: 320, tekan: 1, kosong: 1 }))}</div><div class="kn" style="width:300px"><div class="tny" style="font-size:34px">Bilangan murid</div>${[30, 25, 20, 15, 10].map(n => `<button type="button" class="kad nm" data-v="${n}">${n}</button>`).join('')}</div></div>`);
  klik('.nm', b => { P.querySelectorAll('.nm').forEach(x => x.classList.remove('pilih')); b.classList.add('pilih'); v = b; ton(560); cakap('Sekarang tekan bahagian carta.'); });
  tekanT('.phn', (g, i) => { if (!v) return cakap('Pilih nombor dahulu.'); if (g.dataset.ok) return; if (D[i][1] !== +v.dataset.v) return silap('Nombor besar, bahagian besar.'); g.dataset.ok = 1; const [x, y] = g.querySelector('desc').textContent.split(' '); g.querySelector('.nb').innerHTML = teks(x, +y + 11, D[i][1], 34, terang(D[i][2]) ? DK : '#fff'); v.style.visibility = 'hidden'; v = null; if (++j < 5) return betul(); P.querySelector('.kn').innerHTML = H('Jumlah 100 murid') + H('Merah paling banyak'); siap('Sekarang beri nama kuih!'); });
} },
ingat2: { tj: 'Ingat!', sp: '9.2.1', hlm: 109, c: 'Salin dalam buku.', m() { ingat(['<mark>Carta pai</mark> data dalam bulatan', 'Ada <mark>tajuk</mark> dan <mark>petunjuk</mark>', 'Bahagian paling <mark>besar</mark> paling banyak', 'Bahagian paling <mark>kecil</mark> paling sedikit']); } },
/* 3 perkaitan */
pTiga: { tj: 'Bilangan Buku yang Dibaca', sp: '9.3.1', hlm: 111, c: 'Tiga carta. Adakah data sama?', m() {
  let e; const t = i => () => { e.children[i].style.visibility = ''; e.children[i].classList.add('muncul'); cakap(['Piktograf guna simbol.', 'Carta palang guna palang.', 'Carta pai guna bahagian bulatan.'][i]); };
  belajar([() => { papar(tiga(BUKU, 'buku', '1 buah buku')); e = P.querySelector('.tg3'); [...e.children].forEach(c => c.style.visibility = 'hidden'); }, t(0), t(1), t(2), () => cakap('Ketiga-tiga carta mewakili data yang sama.')]);
} },
pSara: { tj: 'Siapa Paling Banyak Membaca?', sp: '9.3.1', hlm: 111, c: 'Tekan jawapan pada setiap carta.', m() {
  papar(tiga(BUKU, 'buku', '1 buah buku', { tekan: 1 })); const b = new Set();
  const T = [['.pkn', 'Simbol paling banyak.'], ['.pgn', 'Palang paling tinggi.'], ['.phn', 'Bahagian paling besar.']];
  T.forEach(([q, t], k) => tekanT(q, (g, i) => { if (b.has(k)) return; if (i !== 1) return silap(t.replace('.', '?')); b.add(k); (k ? g.querySelector(k === 1 ? '.plgn' : 'path') : null)?.setAttribute('stroke-width', 9); if (!k) g.classList.add('nyala'); g.closest('.krt').style.background = '#E3F8DD'; if (b.size === 3) siap('Sara, 8 buah buku!'); else betul(t); }));
} },
pSama: { tj: 'Sama Banyak', sp: '9.3.1', hlm: 111, c: 'Lihat carta palang.', m() { soalSisi(`<div class="krt">${J1('Bilangan Buku yang Dibaca', palang(BUKU, { b: 120, s: 31 }))}</div>`, [['Alif sama banyak dengan?', 'Yi Min', ['Sara', 'Yi Min', 'Mohan'], 'Cari palang yang sama tinggi.'], ['Berapa buah buku?', '5', ['5', '7', '8'], 'Baca nombor di tepi.'], ['Dalam carta pai, bahagian Alif dan Yi Min?', 'sama besar', ['sama besar', 'tidak sama'], 'Bilangan sama, bahagian pun sama.']]); } },
pBina: { tj: 'Bina Carta Palang', sp: '9.3.1', hlm: 112, c: 'Lihat piktograf. Naikkan palang.', m() {
  const n = BUAH.map(() => 0); papar(`<div class="ss" style="gap:28px"><div class="krt">${J1('Buah-buahan yang Dijual', pikto(BUAH, 'bulat', '1 biji', { z: 30 }))}</div><div class="krt cp"></div></div>`);
  const l = () => { P.querySelector('.cp').innerHTML = palang(BUAH.map((b, i) => [b[0], n[i], b[2]]), { b: 116, s: 29, maks: 8 }) + `<div class="pmb">${BUAH.map((b, i) => `<button type="button" class="bt" data-i="${i}" data-a="-1" aria-label="Turunkan ${b[0]}">−</button><button type="button" class="bt" data-i="${i}" data-a="1" aria-label="Naikkan ${b[0]}">+</button>`).join('')}</div>`; klik('.pmb button', t); };
  let tamat = false; const t = b => { if (tamat) return; const i = +b.dataset.i, v = n[i] + +b.dataset.a; if (v < 0) return; if (v > BUAH[i][1]) { goyang(b); return silap(`${BUAH[i][0]}: kira simbol lagi.`); } n[i] = v; ton(400 + v * 50); l(); if (v === BUAH[i][1]) cakap(`${BUAH[i][0]} ${v}. Betul!`); if (n.every((x, k) => x === BUAH[k][1])) { tamat = true; siap('Piktograf dan carta palang: data sama!'); } }; l();
} },
pBuah: { tj: 'Cuba Ini: Buah-buahan yang Dijual', sp: '9.3.1', hlm: 112, c: 'Bandingkan tiga carta.', m() { soal([['Paling banyak dijual?', 'Epal', ['Epal', 'Oren', 'Mangga'], 'Palang paling panjang.'], ['Paling sedikit dijual?', 'Kiwi', ['Oren', 'Kiwi', 'Manggis'], 'Bahagian paling kecil.'], ['1 simbol atau 1 senggatan mewakili?', '1 biji', ['1 biji', '2 biji', '7 biji'], 'Lihat bawah piktograf.']], `<div class="tg3 kci">${kc('Piktograf', pikto(BUAH, 'bulat', '1 biji', { z: 20 }))}${kc('Carta palang', palang(BUAH, { ufuk: 1, s: 29, maks: 7, k: .95 }))}${kc('Carta pai', `<div style="display:flex;gap:12px;align-items:center">${pai(BUAH, { z: 190 })}${petunjuk(BUAH)}</div>`)}</div>`); } },
ingat3: { tj: 'Ingat!', sp: '9.3.1', hlm: 114, c: 'Salin dalam buku.', m() { ingat(['Tiga carta, <mark>data yang sama</mark>', '<mark>Piktograf</mark> simbol paling banyak', '<mark>Carta palang</mark> palang paling tinggi', '<mark>Carta pai</mark> bahagian paling besar']); } },
/* 4 masalah */
mWarna: { tj: 'Warna Paling Kurang Digemari', sp: '9.4.1', hlm: 113, c: '12 orang rakan Sukdev.', m() {
  const W = { u: ['Ungu', '#9A5BC8'], m: ['Merah', '#E0303F'], h: ['Hijau', '#3FA84A'], k: ['Kuning', '#FFC21A'] }, S = 'umhumkkmuuum', U = ['u', 'm', 'h', 'k'];
  belajar([() => papar(`<div class="ss" style="gap:50px"><div class="w12">${[...S].map(x => `<i data-k="${x}" style="background:${W[x][1]}"></i>`).join('')}</div><table class="jd gdt"><tr><th>Warna</th><th>Gundal</th><th>Bilangan</th></tr></table></div>`), ...U.map(k => () => { const n = kira1(S, k); P.querySelectorAll('.w12 i').forEach(i => i.classList.toggle('nyala', i.dataset.k === k)); P.querySelector('.gdt').insertAdjacentHTML('beforeend', `<tr class="muncul" data-k="${k}"><td>${W[k][0]}</td><td style="width:150px">${gundal(n)}</td><td>${n}</td></tr>`); cakap(`${W[k][0]}: ${n}`); }), () => { P.querySelectorAll('.gdt tr[data-k="h"] td').forEach(t => t.classList.add('on')); papar(H('Paling kurang digemari: hijau')); cakap('1 paling sedikit.'); }]);
} },
mSubjek: { tj: 'Mata Pelajaran Kesukaan', sp: '9.4.1', hlm: 113, c: 'Carta pai 100 orang murid.', m() { const D = [['Matematik', 25, '#5AB4F0'], ['Sains', 15, '#F0902A'], ['Bahasa Inggeris', 10, '#D8202F'], ['Bahasa Melayu', 50, '#A9DC5A']]; soalSisi(`<div class="krt">${J1('Mata Pelajaran Kesukaan', `<div class="baris">${pai(D, { z: 300 })}${petunjuk(D)}</div>`)}</div>`, [['Suka Matematik?', '25 orang', ['15 orang', '25 orang', '50 orang'], 'Bahagian biru.'], ['Paling disukai?', 'Bahasa Melayu', ['Sains', 'Matematik', 'Bahasa Melayu'], 'Bahagian paling besar.']]); } },
mDonat: { tj: 'Donat yang Dimakan', sp: '9.4.1', hlm: 114, c: 'Donat mana paling banyak dimakan?', m() { soal([['Simbol paling banyak?', 'Coklat', ['Coklat', 'Vanila', 'Kacang'], 'Lihat piktograf.'], ['Palang paling tinggi?', 'Coklat', ['Strawberi', 'Coklat', 'Vanila'], 'Lihat carta palang.'], ['Bahagian paling besar?', 'Coklat', ['Vanila', 'Kacang', 'Coklat'], 'Lihat carta pai.']], `<div class="tg3 kci">${kc('Piktograf', pikto(DONAT, 'donat', '1 orang', { z: 26 }))}${kc('Carta palang', palang(DONAT, { b: 108, s: 27, maks: 5 }))}${kc('Carta pai', `<div style="display:flex;gap:12px;align-items:center">${pai(DONAT, { z: 190 })}${petunjuk(DONAT)}</div>`)}</div>`); } },
mCuba: { tj: 'Cuba Ini', sp: '9.4.1', hlm: 115, c: 'Kira, kemudian banding.', m() {
  const W = { s: '#F26F9A', c: '#6B3A1E', v: '#FFD23F' }, S = 'svvsccvc' + 'sscvsssc', D = [['Jingga', 4, '#F07A2A'], ['Kuning', 5, '#FFE03A'], ['Biru', 3, '#5AB4F0'], ['Merah', 8, '#E0404F']];
  soalSisi('', [['Perisa paling disukai?', 'Strawberi', ['Strawberi', 'Coklat', 'Vanila'], 'Kira setiap warna.', `<div class="krt"><b class="tjk">Aiskrim Kesukaan</b><div class="k16">${[...S].map(x => kon(W[x])).join('')}</div></div>`], ['Warna belon paling sedikit?', 'Biru', ['Jingga', 'Kuning', 'Biru'], 'Bahagian paling kecil.', `<div class="krt">${J1('Warna Belon', `<div class="baris">${pai(D, { z: 300 })}${petunjuk(D)}</div>`)}</div>`], ['Permainan paling disukai?', 'Batu seremban', ['Congkak', 'Gasing', 'Batu seremban'], 'Palang paling tinggi.', `<div class="krt">${J1('Permainan Tradisional yang Disukai', palang(MAIN, { b: 172, s: 33 }))}</div>`]]);
} },
ingat4: { tj: 'Ingat!', sp: '9.4.1', hlm: 113, c: 'Salin dalam buku.', m() { ingat(['<mark>Susun data</mark> dalam jadual', 'Baca <mark>tajuk</mark> dan <mark>petunjuk</mark>', 'Cari <mark>paling banyak</mark> atau <mark>paling sedikit</mark>', '<mark>Semak</mark> bilangan']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kumpul, Kelas dan Susun Data', w: '#8FD8F7', i: gundal(5), s: ['dKumpul', 'dGundal', 'dKelas', 'dDua', 'dJus', 'ingat1'] },
  { nama: 'Carta Pai', w: '#FFC4D6', i: pai(DK1, { z: 84 }), s: ['cKenal', 'cTekan', 'cSoal', 'cLahir', 'cBina', 'ingat2'] },
  { nama: 'Piktograf, Carta Palang dan Carta Pai', w: '#BFE8A8', i: gb(80, 70, '<path d="M8 66h68" stroke="#23304A" stroke-width="5"/><path d="M14 34h14v30H14z" fill="#FFC21A"/><path d="M34 10h14v54H34z" fill="#3C9FE0"/><path d="M54 24h14v40H54z" fill="#E0303F"/>'), s: ['pTiga', 'pSara', 'pSama', 'pBina', 'pBuah', 'ingat3'] },
  { nama: 'Selesaikan Masalah', w: '#FFE08A', i: '?', s: ['mWarna', 'mSubjek', 'mDonat', 'mCuba', 'ingat4'] }
];
mulaNota();
