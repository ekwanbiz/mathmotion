'use strict';
/* Tahun 1 · Bab 7: Pengurusan Data (Piktograf). Buku teks KP2027 hlm 109–121.
   sp = Standard Pembelajaran DSKP, hlm = muka surat buku teks. */
const BAB = { label: 'Tahun 1 · Bab 7', tajuk: 'Piktograf' };
/* ==================== ALAT KECIL ==================== */
const MR = '#C4006E', DK = '#23304A', BTG = 'role="button" tabindex="0"';
const teks = (x, y, t, z = 40, w = DK, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${w}" text-anchor="${a}">${t}</text>`;
const grs = (x1, y1, x2, y2, w = DK, t = 4) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${w}" stroke-width="${t}" stroke-linecap="round" fill="none"/>`;
const gb = (w, h, d, s = 1, l = '') => `<svg class="gb" width="${w * s}" height="${h * s}" viewBox="0 0 ${w} ${h}" ${l ? `role="img" aria-label="${l}"` : 'aria-hidden="true"'}>${d}</svg>`;
const dua = (kiri, kanan, w = 460) => papar(`<div class="ss"><div class="sk">${kiri}</div><div class="kn" style="width:${w}px">${kanan}</div></div>`);
const tekan = (g, fn) => { g.onclick = fn; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(); } }; };
const kasih = (t, fn) => { const ini = kini; setTimeout(() => { if (kini === ini) fn(); }, t); };
const besar = t => t[0].toUpperCase() + t.slice(1), kira1 = (A, x) => A.filter(y => y === x).length;
/* soalan bergambar. Q: { g gambar, g2 gambar selepas betul, t teks, p pilihan, j jawapan, tip, r rumusan } */
function pilih(Q, o = {}) {
  let q = 0; const w = papar(`<div class="${o.sisi ? 'ss' : 'plh'}"></div>`);
  const tanya = () => { const { g = '', t, p, j, tip, r, g2 } = Q[q]; let kunci = false; if (q) cakap(Q[q].c || 'Cuba yang ini.');
    w.innerHTML = `<div class="sk">${g}</div><div class="kn" style="width:${o.sisi ? (o.w || 520) + 'px' : 'auto'}"><div class="tny">${t}</div><div class="baris op">${p.map(x => `<button type="button" class="kad" data-v="${x}">${o.lukis ? o.lukis(x) : x}</button>`).join('')}</div></div>`;
    const z = Math.max(...p.map(x => String(x).length)); if (!o.lukis && z > 5) w.querySelectorAll('.op .kad').forEach(b => b.style.fontSize = z > 8 ? '32px' : '36px');
    w.querySelectorAll('.op .kad').forEach(b => b.onclick = () => { if (kunci) return; if (b.dataset.v !== String(j)) { goyang(b); return silap(tip); } kunci = true; b.classList.add('ok'); if (typeof j === 'number' && !o.lukis) sebut(j); if (g2) w.querySelector('.sk').innerHTML = g2; if (r) w.querySelector('.tny').innerHTML = H(r); if (++q === Q.length) siap(o.c); else { betul(); kasih(r ? 2000 : 1300, tanya); } }); };
  tanya();
}
/* ==================== ALAT DATA ==================== */
const WR = { Merah: '#E0303F', Biru: '#2E8FE0', Kuning: '#FFC21A', Hijau: '#3FA84A' };
// gundal: setiap yang kelima dipalang serong
const gundal = (n, s = 1) => { const W = Math.max(1, Math.ceil(n / 5)) * 78; return `<svg class="gb gdl" data-n="${n}" width="${W * s}" height="${48 * s}" viewBox="0 0 ${W} 48" role="img" aria-label="Gundal ${n}">${Array.from({ length: n }, (_, i) => { const x = 10 + Math.floor(i / 5) * 78, k = i % 5; return k === 4 ? grs(x - 6, 38, x + 54, 8, MR, 6) : grs(x + k * 15, 6, x + k * 15, 42, DK, 6); }).join('')}</svg>`; };
/* gambar kecil 60 x 60 */
const GB = {
  gelung: w => `<ellipse cx="30" cy="30" rx="26" ry="17" fill="none" stroke="${w || '#3FA84A'}" stroke-width="7"/>`,
  bola: () => `<circle cx="30" cy="30" r="25" fill="#fff" stroke="${DK}" stroke-width="3"/><path d="M30 20l10 7-4 11H24l-4-11z" fill="${DK}"/><path d="M30 20V7M40 27l12-5M36 38l8 11M24 38l-8 11M20 27L8 22" stroke="${DK}" stroke-width="3"/>`,
  kon: () => '<path d="M25 6h10l12 40H13z" fill="#F0802A"/><path d="M22 18h16l3 10H19z" fill="#fff"/><path d="M4 46h52v9H4z" fill="#D9601A"/>',
  pensel: () => '<g transform="rotate(-40 30 30)"><path d="M2 30l12-7v14z" fill="#FFE2B8"/><path d="M2 30l5-3v6z" fill="#23304A"/><path d="M14 23h34v14H14z" fill="#F0A02A"/><path d="M48 23h10v14H48z" fill="#F26FA8"/></g>',
  pengasah: () => '<path d="M8 12h44l-4 18 4 18H8l4-18z" fill="#2E8FE0"/><path d="M16 20h28v20H16z" fill="#5B6680"/><path d="M16 20h28L16 32z" fill="#C9D6E6"/><circle cx="30" cy="30" r="4" fill="#fff"/>',
  pemadam: () => '<path d="M6 18h48v24H6z" fill="#fff" stroke="#8895AE" stroke-width="2"/><path d="M22 17h33v26H22z" fill="#E0567F"/>',
  donat: () => '<circle cx="30" cy="30" r="25" fill="#D9964A"/><circle cx="30" cy="29" r="20" fill="#F26FA8"/><circle cx="30" cy="30" r="8" fill="#FFF6E4"/><path d="M15 28l1-4M24 14l4-2M37 14l4 3M45 28v4M37 44l-4 1M22 43l-4-3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  orang: () => `<circle cx="30" cy="13" r="10" fill="${DK}"/><path d="M16 26h28v18h-6v14h-6V46h-4v12h-6V44h-6z" fill="${DK}"/>`
};
const g1 = (n, z = 56, w) => gb(60, 60, GB[n](w), z / 60);
/* simbol piktograf 40 x 40 */
const SB = {
  permata: '<rect x="8" y="8" width="24" height="24" rx="5" transform="rotate(45 20 20)" fill="#2FA84A" stroke="#1F7A3A" stroke-width="2.5"/>',
  bulat: '<circle cx="20" cy="20" r="17" fill="#FFC21A" stroke="#C98A00" stroke-width="2.5"/>', ungu: '<circle cx="20" cy="20" r="17" fill="#6A5AC8" stroke="#40329A" stroke-width="2.5"/>',
  bintang: `<path d="M${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5, r = i % 2 ? 8.4 : 18.5; return `${(20 + r * Math.sin(a)).toFixed(1)} ${(21 - r * Math.cos(a)).toFixed(1)}`; }).join('L')}z" fill="#4CB85C" stroke="#1F7A3A" stroke-width="2" stroke-linejoin="round"/>`,
  buku: '<path d="M4 9q8-4 16 1 8-5 16-1v22q-8-4-16 1-8-5-16-1z" fill="#FFD98A" stroke="#8A5A00" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 10v22M9 16l7 1M24 17l7-1M9 23l7 1M24 24l7-1" stroke="#8A5A00" stroke-width="2"/>',
  tayar: `<circle cx="20" cy="20" r="18" fill="${DK}"/><circle cx="20" cy="20" r="11" fill="#E8EEF6"/><path d="M20 9v22M9 20h22M12 12l16 16M28 12L12 28" stroke="${DK}" stroke-width="2.4"/><circle cx="20" cy="20" r="4" fill="${DK}"/>`,
  orang: '<circle cx="20" cy="8" r="6.5" fill="#1668B8"/><path d="M11 16h18v13h-4v10h-4V30h-2v9h-4V29h-4z" fill="#1668B8"/>',
  bunga: `${[0, 72, 144, 216, 288].map(a => `<ellipse cx="20" cy="10" rx="7" ry="8" transform="rotate(${a} 20 20)" fill="#8E5BD0" stroke="#5B2E9A" stroke-width="1.5"/>`).join('')}<circle cx="20" cy="20" r="5" fill="#FFE27A"/>`,
  wang: '<rect x="1" y="9" width="38" height="22" rx="4" fill="#E0484F" stroke="#A81C2C" stroke-width="2"/><circle cx="20" cy="20" r="6" fill="#FFD3D3"/>',
  tiga: '<path d="M20 4L37 35H3z" fill="#E0303F" stroke="#8E1622" stroke-width="2.5" stroke-linejoin="round"/>',
  enam: '<path d="M11 4h18l9 16-9 16H11L2 20z" fill="#FFE2C4" stroke="#E07A1A" stroke-width="4" stroke-linejoin="round"/>',
  donat: `<g transform="scale(.6667)">${GB.donat()}</g>`
};
const sb = (n, z = 42, k = '') => `<svg class="gb sbl ${k}" data-s="${n}" width="${z}" height="${z}" viewBox="0 0 40 40" aria-hidden="true">${SB[n]}</svg>`;
/* data buku: D [[nama, bilangan simbol]], s simbol, k nilai satu simbol, u unit */
const DT = {
  buah: { t: 'Buah Kegemaran Murid 1 Bestari', D: [['Mangga', 4], ['Rambutan', 8], ['Pisang', 2], ['Tembikai', 6]], s: 'bintang', k: 1, u: 'murid' },
  buku: { t: 'Buku Kegemaran Murid Tahun 1', D: [['Rakyat', 1], ['Jenaka', 2], ['Adiwira', 4]], s: 'buku', k: 10, u: 'murid' },
  kereta: { t: 'Warna Kereta di Sekolah', D: [['Biru', 3], ['Hitam', 5], ['Merah', 4], ['Kelabu', 2]], s: 'tayar', k: 1, u: 'kereta', tegak: 1 },
  makan: { t: 'Makanan Kesukaan Murid Tahun 1', D: [['Nasi lemak', 5], ['Mi goreng', 2], ['Karipap', 1], ['Sandwic', 2]], s: 'orang', k: 10, u: 'murid' },
  bunga: { t: 'Pokok Bunga di Taman Ibu', D: [['Mawar', 6], ['Bunga raya', 8], ['Matahari', 4]], s: 'bunga', k: 1, u: 'pokok' },
  wang: { t: 'Wang Simpanan', D: [['Mohan', 2], ['Alex', 3], ['Sarah', 5]], s: 'wang', k: 10, u: 'RM' },
  markah: { t: 'Projek Matematik Kelas 1 Pintar', D: [['Kumpulan A', 8], ['Kumpulan B', 3], ['Kumpulan C', 8], ['Kumpulan D', 9]], s: 'bintang', k: 1, u: 'markah' },
  kelas: { t: 'Bilangan Murid Kelas Tahun 1', D: [['Bumi', 3], ['Marikh', 2], ['Neptun', 2], ['Zuhal', 3]], s: 'ungu', k: 10, u: 'murid', tegak: 1 },
  cara: { t: 'Cara ke Sekolah Murid 1 Tekun', D: [['Kereta', 9], ['Basikal', 4], ['Bas sekolah', 7], ['Berjalan kaki', 5]], s: 'tiga', k: 1, u: 'murid' },
  warna: { t: 'Warna Kesukaan Murid Tahun 1', D: [['Biru', 2], ['Merah', 3], ['Kuning', 1], ['Hijau', 4]], s: 'enam', k: 10, u: 'murid', tegak: 1 }
};
const petunjuk = (s, k, u) => `<div class="pkt">${sb(s, 40)} mewakili ${u === 'RM' ? `RM${k}` : `${k} ${u}`}</div>`;
/* piktograf. o: { sorot: [nama], z saiz simbol, isi: {nama: n} ganti bilangan, nom: nombor bilang bawah simbol } */
function pikto(n, o = {}) {
  const c = typeof n === 'string' ? DT[n] : n, so = o.sorot || [], N = q => o.isi ? o.isi[q[0]] ?? 0 : q[1], z = o.z || (c.D.some(q => q[1] > 7) ? 34 : c.tegak ? 38 : 42), M = Math.max(...c.D.map(q => q[1])), isi = q => `<div>${sb(c.s, z).repeat(N(q))}</div>`;
  const T = c.tegak ? `<table class="pg pgt" style="--t:${M * (z + 6) + 14}px"><tr>${c.D.map(q => `<td data-b="${q[0]}" class="${so.includes(q[0]) ? 'kini' : ''}">${isi(q)}</td>`).join('')}</tr><tr>${c.D.map(q => `<th class="${so.includes(q[0]) ? 'kini' : ''}">${q[0]}</th>`).join('')}</tr></table>` : `<table class="pg" style="--lb:${M * (z + 6) + 26}px;--r:${o.r || 60}px">${c.D.map(q => `<tr data-b="${q[0]}" class="${so.includes(q[0]) ? 'kini' : ''}"><th>${o.ikon ? o.ikon[q[0]] : q[0]}</th><td data-b="${q[0]}">${isi(q)}</td></tr>`).join('')}</table>`;
  return `<div class="plh pk" style="gap:6px"><div class="pj">${c.t}</div>${T}${o.pt === 0 ? '' : petunjuk(c.s, c.k, c.u)}</div>`;
}
const nl = (n, a) => DT[n].D.find(q => q[0] === a)[1] * DT[n].k;
// soalan piktograf: [teks, jawapan, pilihan, petunjuk, rumusan, sorot]
const soalP = (n, S, o = {}) => pilih(S.map(([t, j, p, tip, r, so]) => ({ g: pikto(n), g2: so ? pikto(n, { sorot: so }) : '', t, j, p, tip, r })), { sisi: 1, w: 520, ...o });
/* murid kelas hlm 111: L lelaki, P perempuan, T perempuan bertudung; H hijau, M merah, K kuning, B biru */
const KLS25 = 'LH LM PH PK TB LH PK LB TM PH PH PB LM LM PK TH PH PK LB TK LM LB PM PM TM'.split(' '), WK = { Merah: 'M', Biru: 'B', Hijau: 'H', Kuning: 'K' };
const murid = ([j, w], i, on = 1) => { const k = ['#F2C79A', '#D9A070', '#B9804E'][i % 3]; return `<svg class="gb mrd" opacity="${on ? 1 : .18}" width="72" height="76" viewBox="0 0 88 94" aria-hidden="true"><path d="M12 94q0-28 32-28t32 28z" fill="${WR[Object.keys(WK).find(x => WK[x] === w)]}"/>${j === 'P' ? `<path d="M16 44Q14 8 44 8t28 36v26q-10 6-14-2H30q-6 8-14 2z" fill="${DK}"/>` : ''}<ellipse cx="44" cy="42" rx="23" ry="24" fill="${k}"/>${j === 'T' ? `<path d="M44 6Q12 8 14 50q2 26 30 32 28-6 30-32Q76 8 44 6zM44 20q20 0 20 24T44 66 24 44t20-24z" fill="#fff" stroke="#C9D6E6" stroke-width="2" fill-rule="evenodd"/>` : j === 'L' ? `<path d="M20 38Q18 12 44 12t24 26q-6-14-12-14-14 4-24-1-8 4-12 15z" fill="${DK}"/>` : `<path d="M21 40Q24 16 44 18t23 22q-10-4-18-12-10 10-28 12z" fill="${DK}"/>`}<circle cx="36" cy="43" r="3.2" fill="${DK}"/><circle cx="52" cy="43" r="3.2" fill="${DK}"/><path d="M36 53q8 7 16 0" stroke="${DK}" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`; };
/* jadual gundal yang diisi apabila butang ditekan. K: [[kunci, label html, bilangan, warna]] */
const jadualG = (h, K, g = 190) => `<table class="jd" style="--g:${g}px"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${K.map(k => `<tr data-r="${k[0]}"><td class="${k[3] ? 'pdg' : ''}">${k[3] ? `<button type="button" class="wb" data-k="${k[0]}" style="--w:${k[3]};--k:${k[4] || '#fff'}">${k[1]}</button>` : k[1]}</td><td class="gd"></td><td class="bl"></td></tr>`).join('')}</table>`;
const isiR = (k, n) => { const r = P.querySelector(`[data-r="${k}"]`); r.querySelector('.gd').innerHTML = n ? gundal(n) : ''; r.querySelector('.bl').textContent = n || ''; return r; };
/* ==================== SLAID ==================== */
// alat sukan hlm 110: 3 gelung, 5 bola, 7 kon
const AS = [['kon', 30, 10], ['kon', 118, 4], ['kon', 206, 14], ['kon', 294, 4], ['kon', 382, 12], ['kon', 470, 4], ['kon', 74, 88], ['bola', 200, 96], ['bola', 300, 90], ['bola', 400, 100], ['bola', 484, 92], ['bola', 474, 178], ['gelung', 30, 176], ['gelung', 160, 184], ['gelung', 310, 180]], WG = ['#3FA84A', '#FFC21A', '#E0303F'];
const ALAT = [['gelung', 3], ['bola', 5], ['kon', 7]], IKN = Object.fromEntries(ALAT.map(a => [a[0], g1(a[0], 52)]));
const ALATP = { t: 'Alatan Sukan', D: ALAT, s: 'permata', k: 1, u: 'unit' }, SUKAN = { t: 'Aktiviti Sukan Murid Tahun 1', D: [['Bola sepak', 3], ['Memanah', 3], ['Badminton', 1], ['Berenang', 2]], s: 'bulat', k: 10, u: 'murid' };
/* bina piktograf daripada jadual: tekan baris yang kuning, kemudian Semak */
function bina(c, o = {}) {
  let q = 0; const n = {}, e = papar(`<div class="ss"><table class="jd" style="flex:none"><tr><th>${o.h[0]}</th><th>${o.h[1]}</th></tr>${c.D.map((d, i) => `<tr class="${i ? '' : 'kini'}"><td>${o.ikon ? o.ikon[d[0]] : d[0]}</td><td class="bl">${d[1] * c.k}</td></tr>`).join('')}</table><div class="plh"><div class="bn"></div><div class="baris bb"><button type="button" class="bt" data-t="-1" style="min-height:58px">Buang</button><button type="button" class="bt u" data-t="1" style="min-height:58px">Letak ${sb(c.s, 30).replace('class="gb', 'style="display:inline-block;vertical-align:-6px" class="')}</button><button type="button" class="bt" id="smk" style="min-height:62px">Semak</button></div></div></div>`);
  const l = () => { e.querySelector('.bn').innerHTML = pikto(c, { isi: n, ikon: o.ikon, sorot: q < c.D.length ? [c.D[q][0]] : [], z: o.z || 40, r: o.r }); [...e.querySelectorAll('.jd tr')].forEach((r, i) => r.classList.toggle('kini', i === q + 1)); }; l();
  e.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const k = c.D[q][0], x = (n[k] || 0) + +b.dataset.t; if (x < 0 || x > Math.max(...c.D.map(d => d[1]))) return goyang(b); n[k] = x; ton(420 + x * 60); if (x) sebut(x * c.k); l(); cakap(`${x} simbol, ${x * c.k} ${c.u}.`); });
  $('#smk').onclick = () => { const [k, j] = c.D[q]; if ((n[k] || 0) !== j) { goyang($('#smk')); return silap((n[k] || 0) < j ? `Belum cukup ${j * c.k}.` : `Terlebih. Perlu ${j * c.k}.`); } q++; l(); if (q === c.D.length) { e.querySelector('.bb').outerHTML = H(o.r); siap(o.c); } else betul('Betul! Baris seterusnya.'); };
}
const A = {
/* 1 kumpul maklumat, 2 jadual kelas */
aKira: { tj: 'Kira Alatan Sukan', sp: '7.1.1', hlm: 110, c: 'Tekan setiap alat sekali.', m() {
  let j = 0; const n = { gelung: 0, bola: 0, kon: 0 }; let w = 0;
  const e = dua(`<svg class="gb" width="590" height="286" viewBox="0 0 560 272" role="group" aria-label="Alatan sukan"><rect width="560" height="272" rx="26" fill="#EAF1F8" stroke="#5B6680" stroke-width="5"/>${AS.map(([a, x, y]) => `<g class="tk" data-a="${a}" ${BTG} aria-label="${a}" transform="translate(${x} ${y})"><rect class="hit" x="-4" y="-2" width="78" height="82" rx="14"/><g transform="scale(${a === 'gelung' ? 1.7 : 1.22}) translate(${a === 'gelung' ? '-6 -6' : 0})">${GB[a](a === 'gelung' ? WG[w++] : '')}</g></g>`).join('')}</svg>`, jadualG(['Alat', 'Gundal', 'Bilangan'], ALAT.map(a => [a[0], IKN[a[0]]]), 170), 540);
  e.querySelectorAll('.tk').forEach(g => tekan(g, () => { if (g.classList.contains('dah')) return; const a = g.dataset.a; g.classList.add('dah'); n[a]++; j++; g.insertAdjacentHTML('beforeend', `<circle cx="${a === 'gelung' ? 40 : 37}" cy="${a === 'gelung' ? 41 : 37}" r="19" fill="#FFE27A" stroke="${DK}" stroke-width="3"/>${teks(a === 'gelung' ? 40 : 37, (a === 'gelung' ? 41 : 37) + 10, n[a], 28)}`); ton(420 + n[a] * 50); sebut(n[a]); isiR(a, n[a]); if (j === AS.length) siap('3 gelung, 5 bola, 7 kon.'); else cakap(`${besar(a)}: ${n[a]}`); }));
} },
aGundal: { tj: 'Tanda Gundal', sp: '7.1.1', hlm: 110, c: '1 garis, 1 benda.', m() {
  let e; const l = (n, t) => { e.innerHTML = `<div class="plh" style="gap:24px"><div class="baris" style="min-height:76px;flex-wrap:nowrap">${g1('kon', 74).repeat(n)}</div><div style="background:#fff;border-radius:26px;padding:22px 40px;min-width:420px;display:grid;place-items:center">${gundal(n, 2.3)}</div>${H(t)}</div>`; };
  belajar([() => { e = papar('<div></div>'); l(1, 'Tanda ini mewakili 1'); }, () => { l(4, '4'); cakap('Satu kon, satu garis.'); }, () => { l(5, 'Tanda ini mewakili <span class="kk">5</span>'); cakap('Yang kelima dipalang.'); }, () => { l(7, '5, 6, <span class="kk">7</span>'); cakap('Kira dari 5.'); }]);
} },
aBina: { tj: 'Buat Gundal', sp: '7.1.1', hlm: 110, c: 'Kira bola. Buat gundal.', m() {
  const Q = [[4, 'bola'], [6, 'kon'], [9, 'pensel']]; let q = 0, n = 0, k = false; papar('<div class="baris" style="flex-wrap:nowrap;min-height:84px;gap:10px"></div>'); papar('<div style="background:#fff;border-radius:24px;padding:18px 34px;min-width:460px;min-height:130px;display:grid;place-items:center"></div>'); papar('<div class="besar" style="font-size:70px"></div>'); papar('<div class="baris"><button type="button" class="bt" data-t="-1" style="min-height:64px">Padam</button><button type="button" class="bt u" data-t="1" style="min-height:64px">1 garis</button><button type="button" class="bt" id="smk" style="min-height:64px">Semak</button></div>');
  const l = () => { P.children[1].innerHTML = g1(Q[q][1], 82).repeat(Q[q][0]); P.children[2].innerHTML = n ? gundal(n, 1.9) : ''; P.children[3].textContent = n; }; l();
  P.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (k) return; const x = n + +b.dataset.t; if (x < 0 || x > 12) return goyang(b); n = x; ton(440 + n * 40); l(); if (n === 5 && b.dataset.t === '1') cakap('Yang kelima dipalang!'); });
  $('#smk').onclick = () => { if (k) return; if (n !== Q[q][0]) { goyang($('#smk')); return silap(n < Q[q][0] ? 'Belum cukup.' : 'Terlebih. Padam satu.'); } k = true; sebut(n); if (++q === 3) { q--; $('#smk').parentElement.outerHTML = H('5 dan 4 lagi: 9'); siap('Gundal senang dikira.'); } else { betul(); kasih(1700, () => { k = false; n = 0; l(); cakap('Kira yang ini pula.'); }); } };
} },
aBaca: { tj: 'Baca Gundal', sp: '7.1.1', hlm: 110, c: 'Mula kira dari 5.', m() { const g = n => `<div style="background:#fff;border-radius:26px;padding:26px 44px;min-width:420px;display:grid;place-items:center">${gundal(n, 2.4)}</div>`, q = (n, p) => ({ g: g(n), t: 'Berapa?', p, j: n, r: n > 5 ? `5 dan ${n - 5} lagi: ${n}` : `${n}`, tip: 'Yang dipalang ialah 5.' }); pilih([q(5, [4, 5, 6]), q(3, [2, 3, 5]), q(8, [5, 7, 8]), q(10, [5, 9, 10])], { c: 'Dua kumpulan 5: 10.' }); } },
aAsing: { tj: 'Asingkan Alat Tulis', sp: '7.1.1', hlm: 121, c: 'Masukkan ke bekas betul.', m() {
  const X = 'pensel pengasah pensel pemadam pensel pengasah pensel pemadam pensel pengasah pensel pemadam pengasah pensel pengasah pensel'.split(' '), N = [['pensel', 'Pensel'], ['pengasah', 'Pengasah pensel'], ['pemadam', 'Pemadam']], n = { pensel: 0, pengasah: 0, pemadam: 0 }; let j = 0;
  papar(`<div class="baris tg1" style="min-height:130px"></div>`); papar(`<div class="baris" style="align-items:stretch">${N.map(([k, t]) => `<button type="button" class="rk" data-k="${k}">${t}<span></span></button>`).join('')}</div>`);
  const l = () => P.querySelector('.tg1').innerHTML = `<div class="kad" style="padding:10px 40px">${g1(X[j], 100)}</div><div class="pkt" style="padding:10px 18px;gap:4px">${X.slice(j + 1).map(x => g1(x, 34)).join('') || 'Yang akhir!'}</div>`; l();
  klik('.rk', b => { if (j >= X.length) return; const k = b.dataset.k; if (k !== X[j]) { goyang(b); return silap(); } n[k]++; ton(420 + n[k] * 50); b.querySelector('span').insertAdjacentHTML('beforeend', g1(k, 34)); if (++j < X.length) return l(), cakap(`${n[k]} ${N.find(x => x[0] === k)[1].toLowerCase()}`);
    P.children[2].remove(); P.children[1].outerHTML = `<div>${jadualG(['Alat tulis', 'Gundal', 'Bilangan'], N.map(x => [x[0], `<span style="display:flex;align-items:center;gap:12px">${g1(x[0], 50)}${x[1]}</span>`]))}</div>`; N.forEach(x => isiR(x[0], n[x[0]])); siap('Bilangan Alat Tulis.'); });
} },
aBaju: { tj: 'Misi: Warna Baju', sp: '7.1.1', hlm: 111, c: 'Tekan satu warna. Kira.', m() {
  const b = new Set(), gbr = w => `<div class="kls" style="--k:5">${KLS25.map((m, i) => murid(m, i, !w || m[1] === w)).join('')}</div>`, e = dua(gbr(), jadualG(['Warna', 'Gundal', 'Bilangan'], Object.keys(WK).map(k => [k, k, 0, WR[k], k === 'Kuning' ? DK : '#fff'])), 640);
  klik('.wb', x => { const k = x.dataset.k, n = KLS25.filter(m => m[1] === WK[k]).length; e.children[0].innerHTML = gbr(WK[k]); isiR(k, n); ton(500, 620); sebut(n); b.add(k); if (b.size === 4) kasih(1600, () => e.children[0].innerHTML = gbr()); if (b.size === 4) siap('Merah paling banyak.'); else cakap(`${k}: ${n} murid.`); });
} },
aJantina: { tj: 'Misi: Jantina', sp: '7.1.1', hlm: 111, c: 'Lelaki atau perempuan? Kira.', m() {
  const b = new Set(), K = [['Lelaki', 'L'], ['Perempuan', 'PT']], gbr = w => `<div class="kls" style="--k:5">${KLS25.map((m, i) => murid(m, i, !w || w.includes(m[0]))).join('')}</div>`, e = dua(gbr(), jadualG(['Jantina', 'Gundal', 'Bilangan'], K.map(k => [k[0], k[0], 0, k[0] === 'Lelaki' ? '#2E6FC0' : '#C93A7E']), 320) + '<div class="hs rs"></div>', 740);
  klik('.wb', (x, i) => { const w = K[i][1], n = KLS25.filter(m => w.includes(m[0])).length; e.children[0].innerHTML = gbr(w); isiR(K[i][0], n); ton(500, 620); sebut(n); b.add(i); if (b.size === 2) { e.querySelector('.hs').innerHTML = H('Semua: 25 murid'); kasih(1600, () => e.children[0].innerHTML = gbr()); siap('Perempuan lebih banyak.'); } else cakap(`${K[i][0]}: ${n} murid.`); });
} },
aRumah: { tj: 'Cuba Ini: Rumah Sukan', sp: '7.1.1', hlm: 111, c: 'Tanya kawan. Tekan warnanya.', m() {
  const K = ['Merah', 'Biru', 'Kuning', 'Hijau'], n = { Merah: 0, Biru: 0, Hijau: 0, Kuning: 0 }, S = []; papar(jadualG(['Rumah sukan', 'Gundal', 'Bilangan murid'], K.map(k => [k, k, 0, WR[k], k === 'Kuning' ? DK : '#fff']), 480)); papar('<div class="baris"><span class="hasil">0 murid</span><button type="button" class="bt" id="pd" style="min-height:58px">Padam satu</button></div>');
  const l = () => { K.forEach(k => isiR(k, n[k])); P.querySelector('.hasil').textContent = `${S.length} murid`; };
  klik('.wb', b => { const k = b.dataset.k; if (n[k] >= 30) return goyang(b); n[k]++; S.push(k); ton(440 + n[k] * 25); l(); cakap(`${k}: ${n[k]}`); if (S.length === 10) siap('Teruskan sampai semua!'); }); $('#pd').onclick = () => { if (!S.length) return goyang($('#pd')); n[S.pop()]--; l(); cakap('Satu dipadam.'); };
} },
ingat1: { tj: 'Ingat!', sp: '7.1.1', hlm: 110, c: 'Sebut, kemudian salin.', m() { ingat([`${gundal(1)} <mark>1</mark>`, `${gundal(5)} <mark>5</mark>`, 'Tulis bilangan dalam <mark>jadual</mark>']); } },
ingatJ: { tj: 'Ingat!', sp: '7.1.1', hlm: 111, c: 'Sebut, kemudian salin.', m() { ingat(['<mark>1</mark> Tanya atau kira', `<mark>2</mark> Buat gundal ${gundal(7)}`, '<mark>3</mark> Tulis bilangan <mark>7</mark>']); } },
/* 3 kenal piktograf */
bKenal: { tj: 'Ini Piktograf', sp: '7.1.2', hlm: 112, c: 'Dahulu jadual, kini piktograf.', m() {
  let e; const l = (k, s) => { e.innerHTML = `<table class="jd" style="flex:none;--g:170px"><tr><th>Alat</th><th>Gundal</th><th>Bilangan</th></tr>${ALAT.map(a => `<tr class="${s === a[0] ? 'kini' : ''}"><td>${IKN[a[0]]}</td><td class="gd">${gundal(a[1])}</td><td class="bl">${a[1]}</td></tr>`).join('')}</table>${k ? pikto(ALATP, { ikon: IKN, z: 40, sorot: s ? [s] : [], pt: k > 1 ? 1 : 0, r: 64 }) : ''}`; };
  belajar([() => { e = papar('<div class="ss"></div>'); l(0); }, () => { l(1); cakap('Piktograf guna simbol.'); }, () => { l(2); cakap('Ini petunjuk. Baca!'); }, () => { l(2, 'gelung'); cakap('3 simbol, 3 gelung.'); }, () => { l(2, 'kon'); cakap('7 simbol, 7 kon.'); }]);
} },
bBina: { tj: 'Bina Piktograf', sp: '7.1.2', hlm: 112, c: 'Letak simbol ikut jadual.', m() { bina(ALATP, { h: ['Alat', 'Bilangan'], ikon: IKN, r: 'Piktograf Alatan Sukan siap', c: 'Baca setiap baris.' }); } },
bSatu: { tj: '1 Simbol, 1 Biji', sp: '7.1.2', hlm: 112, c: 'Tekan untuk tambah donat.', m() {
  let n = 0; const e = papar('<div class="plh" style="gap:22px"></div>'), l = () => e.innerHTML = `${petunjuk('donat', 1, 'biji donat')}<div class="baris" style="background:#fff;border-radius:26px;padding:16px 30px;min-width:640px;min-height:130px">${sb('donat', 96, 'muncul').repeat(n)}</div><div class="tny" style="min-height:58px">${n ? `${n} simbol: ${n} biji donat` : 'Berapa biji donat?'}</div>`; l(); papar('<button type="button" class="bt u" id="tb" style="min-height:64px;font-size:30px">Tambah 1 simbol</button>');
  $('#tb').onclick = () => { n++; ton(420 + n * 60); sebut(n); l(); if (n < 5) return cakap('Kira bersama.'); $('#tb').remove(); siap('5 simbol, 5 biji.'); };
} },
bBuah: { tj: 'Cuba Ini: Buah', sp: '7.1.2', hlm: 114, c: 'Baca petunjuk dahulu.', m() { soalP('buah', [['1 simbol mewakili?', 1, [1, 4, 10], 'Lihat petunjuk di bawah.', '1 simbol mewakili 1 murid'], ['Berapa murid suka mangga?', 4, [2, 4, 6], 'Kira simbol mangga.', '4 simbol: 4 murid', ['Mangga']], ['Berapa murid suka tembikai?', 6, [4, 6, 8], 'Kira simbol tembikai.', '6 simbol: 6 murid', ['Tembikai']], ['Berapa murid suka rambutan?', 8, [6, 7, 8], 'Kira simbol rambutan.', '8 simbol: 8 murid', ['Rambutan']]]); } },
ingat2: { tj: 'Ingat!', sp: '7.1.2', hlm: 112, c: 'Sebut, kemudian salin.', m() { ingat(['<mark>Piktograf</mark> guna simbol', `${sb('permata', 48)} <mark>mewakili 1</mark>`, `${sb('permata', 48).repeat(3)} <mark>3</mark>`]); } },
/* 4 satu simbol sepuluh */
cPek: { tj: '10 Jadi 1', sp: '7.1.2', hlm: 113, c: 'Tekan: tukar 10 donat.', m() {
  let n = 0; const e = papar('<div class="plh" style="gap:16px"></div>'), l = () => { e.innerHTML = `<div class="baris" style="gap:20px;flex-wrap:nowrap;min-height:172px">${[0, 1, 2].map(i => `<div style="background:#fff;border-radius:24px;width:330px;height:172px;display:grid;place-items:center">${i < n ? `<div style="display:grid;justify-items:center">${sb('donat', 108, 'muncul')}<b style="font-size:30px;line-height:1.1">10 biji</b></div>` : `<div style="display:grid;grid-template-columns:repeat(5,52px);gap:8px 6px">${g1('donat', 52).repeat(10)}</div>`}</div>`).join('')}</div>${petunjuk('donat', 10, 'biji donat')}<div class="tny" style="min-height:58px">${n ? `${n} simbol: ${n * 10} biji` : 'Ada 10, 10 dan 10'}</div>`; }; l(); papar('<button type="button" class="bt u" id="tb" style="min-height:64px;font-size:30px">Tukar 10 jadi 1 simbol</button>');
  $('#tb').onclick = () => { n++; ton(420 + n * 100); sebut(n * 10); l(); if (n < 3) return cakap(`${n * 10} biji donat.`); $('#tb').remove(); siap('10, 20, 30.'); };
} },
cKenal: { tj: 'Aktiviti Sukan', sp: '7.1.2', hlm: 113, c: 'Setiap simbol, 10 murid.', m() {
  let e; const l = (s, h) => { e.innerHTML = pikto(SUKAN, { sorot: s ? [s] : [], r: 58 }) + `<div class="kn" style="width:440px">${h}</div>`; };
  belajar([() => { e = papar('<div class="ss"></div>'); l('', '<div class="tny">Berapa main bola sepak?</div>'); }, () => { l('Bola sepak', `<div class="baris">${sb('bulat', 84)}</div>${H('1 simbol: 10 murid')}`); cakap('Baca petunjuk.'); }, () => { l('Bola sepak', `<div class="baris">${[10, 20, 30].map(v => `<div style="display:grid;justify-items:center">${sb('bulat', 84)}<b>${v}</b></div>`).join('')}</div>${H('3 simbol: 30 murid')}`); cakap('Kira 10, 20, 30.'); sebut(30); }]);
} },
cBina: { tj: 'Bina: 1 Simbol 10', sp: '7.1.2', hlm: 113, c: 'Kira sepuluh-sepuluh.', m() { bina(SUKAN, { z: 36, r: 48, h: ['Sukan', 'Murid'], r: 'Piktograf Aktiviti Sukan siap', c: 'Badminton 1 simbol sahaja.' }); } },
cBeza: { tj: 'Lihat Petunjuk!', sp: '7.1.2', hlm: 113, c: 'Simbol sama. Petunjuk berbeza.', m() { const g = (n, k) => `<div class="plh" style="gap:18px"><div class="baris" style="background:#fff;border-radius:26px;padding:18px 40px;min-width:480px">${sb('donat', 92).repeat(n)}</div>${petunjuk('donat', k, 'biji')}</div>`, q = (n, k, p) => ({ g: g(n, k), t: 'Berapa biji donat?', p, j: n * k, r: `${n} simbol: ${n * k} biji`, tip: `1 simbol ialah ${k}.` }); pilih([q(3, 1, [3, 13, 30]), q(3, 10, [3, 13, 30]), q(4, 1, [4, 14, 40]), q(5, 10, [5, 15, 50])], { c: 'Baca petunjuk dahulu!' }); } },
cBuku: { tj: 'Cuba Ini: Buku', sp: '7.1.2', hlm: 114, c: 'Baca petunjuk dahulu.', m() { soalP('buku', [['1 simbol mewakili?', 10, [1, 2, 10], 'Lihat petunjuk di bawah.', '1 simbol mewakili 10 murid'], ['Berapa murid suka buku jenaka?', 20, [2, 10, 20], 'Kira 10, 20.', '2 simbol: 20 murid', ['Jenaka']], ['Berapa murid suka buku adiwira?', 40, [4, 30, 40], 'Kira 10, 20, 30, 40.', '4 simbol: 40 murid', ['Adiwira']]], { w: 560 }); } },
ingat3: { tj: 'Ingat!', sp: '7.1.2', hlm: 113, c: 'Sebut, kemudian salin.', m() { ingat(['Baca <mark>petunjuk</mark> dahulu', `${sb('bulat', 48)} <mark>mewakili 10</mark>`, `${sb('bulat', 48).repeat(3)} 10, 20, <mark>30</mark>`]); } },
/* 5 baca piktograf */
dKereta: { tj: 'Warna Kereta', sp: '7.1.3', hlm: 115, c: 'Kira tayar dari bawah.', m() { soalP('kereta', [['Ada berapa warna kereta?', 4, [3, 4, 5], 'Biru, hitam, merah, kelabu.', '4 warna kereta'], ['Berapa kereta biru?', 3, [2, 3, 4], 'Kira tayar pada biru.', '3 simbol: 3 kereta biru', ['Biru']], ['Warna paling sedikit?', 'Kelabu', ['Biru', 'Merah', 'Kelabu'], 'Cari yang paling rendah.', 'Kelabu paling sedikit', ['Kelabu']], ['Berapa kereta merah?', 4, [3, 4, 5], 'Kira tayar pada merah.', '4 simbol: 4 kereta merah', ['Merah']]]); } },
dTekan: { tj: 'Tekan Jawapannya', sp: '7.1.3', hlm: 115, c: 'Tekan lajur kereta.', m() {
  const S = [['Paling banyak?', 'Hitam', 'Hitam paling banyak: 5', 'Cari yang paling tinggi.'], ['Kurang satu daripada hitam?', 'Merah', 'Merah kurang daripada hitam', 'Hitam 5. Cari 4.'], ['Lebih satu daripada kelabu?', 'Biru', 'Biru lebih daripada kelabu', 'Kelabu 2. Cari 3.']]; let q = 0, k = false; const w = dua('', '<div class="tny"></div>', 500), e = w.children[0], T = w.querySelector('.tny');
  const l = so => { e.innerHTML = pikto('kereta', { sorot: so ? [so] : [] }); e.querySelectorAll('[data-b]').forEach(t => { t.setAttribute('role', 'button'); t.tabIndex = 0; t.style.cursor = 'pointer'; t.setAttribute('aria-label', 'Kereta ' + t.dataset.b); tekan(t, () => { if (k) return; if (t.dataset.b !== S[q][1]) { goyang(t); return silap(S[q][3]); } k = true; l(S[q][1]); T.innerHTML = H(S[q][2]); if (++q === S.length) siap('Kelabu 2, biru 3, merah 4.'); else { betul(); kasih(2000, tanya); } }); }); }, tanya = () => { k = false; T.innerHTML = S[q][0]; l(); }; tanya();
} },
dMakan: { tj: 'Makanan Kesukaan', sp: '7.1.3', hlm: 116, c: 'Satu simbol, 10 murid.', m() { soalP('makan', [['Makanan paling disukai?', 'Nasi lemak', ['Nasi lemak', 'Karipap'], 'Cari simbol paling banyak.', 'Nasi lemak paling disukai', ['Nasi lemak']], ['Berapa murid suka nasi lemak?', 50, [5, 40, 50], 'Kira 10, 20, 30 ...', '5 simbol: 50 murid', ['Nasi lemak']], ['Mi goreng sama banyak dengan?', 'Sandwic', ['Karipap', 'Sandwic'], 'Mi goreng ada 2 simbol.', 'Mi goreng dan sandwic sama banyak', ['Mi goreng', 'Sandwic']], ['Berapa murid semuanya?', 100, [10, 90, 100], 'Kira semua: 10, 20, 30 ...', 'Semua: 100 murid', ['Nasi lemak', 'Mi goreng', 'Karipap', 'Sandwic']]], { w: 530, c: '10 simbol, 100 murid.' }); } },
dBetul: { tj: 'Betul atau Salah?', sp: '7.1.3', hlm: 116, c: 'Baca bersama. Kemudian pilih.', m() { const p = ['Betul', 'Salah']; soalP('makan', [['Karipap paling sedikit', 'Betul', p, 'Karipap ada 1 simbol.', 'Betul: karipap 10 murid', ['Karipap']], ['2 murid suka sandwic', 'Salah', p, '1 simbol ialah 10 murid.', 'Salah: 2 simbol, 20 murid', ['Sandwic']], ['Nasi lemak lebih daripada mi goreng', 'Betul', p, 'Banding 5 dan 2 simbol.', 'Betul: 50 lebih daripada 20', ['Nasi lemak', 'Mi goreng']]]); } },
dBunga: { tj: 'Cuba Ini: Bunga', sp: '7.1.3', hlm: 117, c: 'Satu simbol, 1 pokok.', m() { soalP('bunga', [['1 simbol mewakili?', 1, [1, 3, 10], 'Lihat petunjuk di bawah.', '1 simbol mewakili 1 pokok'], ['Ada berapa jenis pokok bunga?', 3, [2, 3, 4], 'Mawar, bunga raya, matahari.', '3 jenis pokok bunga'], ['Berapa pokok bunga raya?', 8, [6, 7, 8], 'Kira simbolnya.', '8 pokok bunga raya', ['Bunga raya']], ['Paling sedikit?', 'Matahari', ['Mawar', 'Matahari'], 'Cari simbol paling sedikit.', 'Bunga matahari paling sedikit', ['Matahari']]], { w: 500 }); } },
dWang: { tj: 'Cuba Ini: Wang', sp: '7.1.3', hlm: 117, c: 'Satu simbol, RM10.', m() { soalP('wang', [['Berapa wang Mohan?', 'RM20', ['RM2', 'RM10', 'RM20'], 'Kira 10, 20.', 'Mohan simpan RM20', ['Mohan']], ['Siapa simpan paling banyak?', 'Sarah', ['Mohan', 'Alex', 'Sarah'], 'Cari simbol paling banyak.', 'Sarah paling banyak: RM50', ['Sarah']], ['Sarah lebih berapa daripada Alex?', 'RM20', ['RM2', 'RM20', 'RM30'], 'Lebih 2 simbol.', 'Lebih 2 simbol: RM20', ['Alex', 'Sarah']]], { w: 560 }); } },
ingat4: { tj: 'Ingat!', sp: '7.1.3', hlm: 115, c: 'Sebut, kemudian salin.', m() { const b = n => sb('tayar', 44).repeat(n); ingat([`${b(5)} <mark>paling banyak</mark>`, `${b(3)} ${b(3).replace(/^/, '<span style="width:20px"></span>')} <mark>sama banyak</mark>`, `${b(1)} <mark>paling sedikit</mark>`]); } },
/* 6 selesaikan */
eMarkah: { tj: 'Jumlah Markah', sp: '7.1.4', hlm: 118, c: 'Kumpulan B dan C sahaja.', m() {
  let e; const l = (so, h) => { e.innerHTML = pikto('markah', { sorot: so, r: 54 }) + `<div class="kn" style="width:470px">${h}</div>`; }, bar = (n, a) => `<div class="baris" style="gap:4px">${Array.from({ length: n }, (_, i) => `<div style="display:grid;justify-items:center;width:48px">${sb('bintang', 44)}<b style="font-size:26px;line-height:1">${a + i}</b></div>`).join('')}</div>`;
  belajar([() => { e = papar('<div class="ss"></div>'); l([], '<div class="tny">Jumlah markah B dan C?</div>'); }, () => { l(['Kumpulan B'], H('Kumpulan B: 3 markah')); cakap('B ada 3 simbol.'); }, () => { l(['Kumpulan B', 'Kumpulan C'], H('Kumpulan B: 3 markah') + H('Kumpulan C: 8 markah')); cakap('C ada 8 simbol.'); }, () => { l(['Kumpulan B', 'Kumpulan C'], bar(3, 1) + bar(8, 4) + H('Jumlah: 11 markah')); cakap('Kira semua simbol: 11.'); sebut(11); }]);
} },
eKira: { tj: 'Kumpulan A dan D', sp: '7.1.4', hlm: 118, c: 'Tekan setiap simbol. Kira.', m() {
  let n = 0; papar('<div class="tny rs">Jumlah markah A dan D?</div>'); const w = (k, m) => `<div class="baris" style="background:#fff;border-radius:22px;padding:10px 20px;gap:10px;flex-wrap:nowrap;width:1000px;justify-content:flex-start"><b style="font-size:32px;width:200px">Kumpulan ${k}</b>${`<button type="button" class="bs" aria-label="Simbol" style="border:0;background:none;padding:0;width:72px;height:96px;display:grid;justify-items:center;align-content:center">${sb('bintang', 60)}<b style="font-size:28px;line-height:1.1;min-height:31px"></b></button>`.repeat(m)}</div>`; papar(w('A', 8)); papar(w('D', 9)); papar(petunjuk('bintang', 1, 'markah'));
  klik('.bs', b => { if (b.dataset.n) return; n++; b.dataset.n = n; b.querySelector('b').textContent = n; b.style.background = '#FFE27A'; b.style.borderRadius = '14px'; ton(380 + n * 25); sebut(n); if (n === 17) { P.children[1].innerHTML = H('Jumlah: 17 markah'); siap('8 dan 9: 17.'); } else if (n % 5 === 0) cakap(`${n}. Teruskan!`); });
} },
eBeza: { tj: 'Berapa Bezanya?', sp: '7.1.4', hlm: 119, c: 'Kelas Neptun dan Kelas Zuhal.', m() {
  let e; const pd = (j, k) => `<svg class="gb" width="300" height="300" viewBox="0 0 330 330" role="img" aria-label="Neptun 2 simbol, Zuhal 3 simbol"><path d="M4 4h158v256H4zM168 4h158v256H168z" fill="#fff"/>${j > 2 ? `<rect x="206" y="12" width="82" height="80" rx="16" fill="#FFE27A"/>` : ''}${[0, 1, 2].map(i => `<g transform="translate(211 ${176 - i * 80}) scale(1.8)">${SB.ungu}</g>${i < 2 ? `<g transform="translate(47 ${176 - i * 80}) scale(1.8)">${SB.ungu}</g>` : ''}`).join('')}${[0, 1].map(i => i < k ? `<path d="M118 ${212 - i * 80}H212" stroke="#E0303F" stroke-width="6" stroke-dasharray="12 8"/>` : '').join('')}<path d="M4 266h158v60H4zM168 266h158v60H168z" fill="#FFE9C4"/>${teks(83, 306, 'Neptun', 32)}${teks(247, 306, 'Zuhal', 32)}</svg>`;
  const l = (so, h) => { e.innerHTML = pikto('kelas', { sorot: so }) + h; };
  belajar([() => { e = papar('<div class="ss"></div>'); l(['Neptun', 'Zuhal'], '<div class="kn" style="width:460px"><div class="tny">Beza Neptun dengan Zuhal?</div></div>'); }, () => { l(['Neptun', 'Zuhal'], pd(1, 0)); cakap('Banding dua kelas ini.'); }, () => { l(['Neptun', 'Zuhal'], pd(2, 2)); cakap('Padankan satu dengan satu.'); }, () => { l(['Neptun', 'Zuhal'], pd(3, 2)); papar(H('Zuhal lebih 1 simbol. Beza: 10 murid')); cakap('1 simbol ialah 10 murid.'); }]);
} },
eBumi: { tj: 'Cuba Banding', sp: '7.1.4', hlm: 119, c: 'Kira simbol. Banding.', m() { soalP('kelas', [['Bumi dan Zuhal?', 'sama banyak', ['sama banyak', 'berbeza'], 'Kedua-duanya 3 simbol.', 'Sama banyak: 30 murid', ['Bumi', 'Zuhal']], ['Beza Bumi dengan Marikh?', 10, [1, 10, 20], 'Lebih 1 simbol.', 'Bezanya 10 murid', ['Bumi', 'Marikh']], ['Jumlah murid Marikh dan Neptun?', 40, [4, 30, 40], 'Kira 10, 20, 30, 40.', 'Jumlah: 40 murid', ['Marikh', 'Neptun']]]); } },
eCara: { tj: 'Cuba Ini: Ke Sekolah', sp: '7.1.4', hlm: 120, c: 'Satu simbol, 1 murid.', m() { soalP('cara', [['Kereta lebih berapa daripada berjalan kaki?', 4, [3, 4, 5], '5, kemudian 6, 7, 8, 9.', 'Beza: 4 murid', ['Kereta', 'Berjalan kaki']], ['Berapa murid naik kenderaan?', 20, [16, 20, 25], 'Kereta, basikal dan bas.', 'Jumlah: 20 murid', ['Kereta', 'Basikal', 'Bas sekolah']]], { w: 510, c: '9, 4 dan 7: 20.' }); } },
eWarna: { tj: 'Cuba Ini: Warna', sp: '7.1.4', hlm: 120, c: 'Satu simbol, 10 murid.', m() { soalP('warna', [['Jumlah hijau dan kuning?', 50, [5, 40, 50], 'Kira 10, 20, 30, 40, 50.', '5 simbol: 50 murid', ['Hijau', 'Kuning']], ['Merah lebih berapa daripada biru?', 10, [1, 10, 30], 'Lebih 1 simbol.', 'Merah lebih 10 murid daripada biru', ['Merah', 'Biru']]], { c: 'Merah 30, biru 20.' }); } },
eKelas: { tj: 'Piktograf Kelas Kita', sp: '7.1.4', hlm: 121, c: 'Suka apa? Tekan buahnya.', m() {
  const D = [['Mangga', 0], ['Pisang', 0], ['Rambutan', 0], ['Tembikai', 0]], n = Object.fromEntries(D.map(d => [d[0], 0])), S = []; papar('<div></div>'); papar(`<div class="baris"><span class="hasil">0 murid</span><button type="button" class="bt" id="pd" style="min-height:58px">Padam satu</button></div>`);
  const l = () => { P.children[1].innerHTML = `<div class="pj">Buah Kegemaran Kelas Kita</div><table class="pg" style="--lb:850px;--r:66px">${D.map(([k]) => `<tr><td style="min-width:220px;padding:0;background:none"><button type="button" class="wb" data-k="${k}" style="--w:#7A4FC8;font-size:32px;background:#7A4FC8">${k}</button></td><td data-b="${k}"><div>${sb('bintang', Math.min(44, Math.floor(826 / Math.max(1, n[k])) - 6)).repeat(n[k])}</div></td></tr>`).join('')}</table>`; P.querySelector('.hasil').innerHTML = `<span style="display:inline-flex;align-items:center;gap:10px">${sb('bintang', 36)} mewakili 1 murid. Ada ${S.length}</span>`; klik('.wb', b => { const k = b.dataset.k; if (n[k] >= 30) return goyang(b); n[k]++; S.push(k); ton(440 + n[k] * 25); l(); cakap(`${k}: ${n[k]}`); if (S.length === 10) siap('Mana paling banyak?'); }); }; l();
  $('#pd').onclick = () => { if (!S.length) return goyang($('#pd')); n[S.pop()]--; l(); cakap('Satu dipadam.'); };
} },
ingat5: { tj: 'Ingat!', sp: '7.1.4', hlm: 119, c: 'Sebut, kemudian salin.', m() { ingat(['Baca <mark>petunjuk</mark> dan kira simbol', '<mark>Jumlah</mark> kira semua', '<mark>Beza</mark> kira yang lebih']); } }
};
/* ==================== SUBTOPIK ==================== */
const SUB = [
  { nama: 'Kumpul Maklumat', w: '#BFE8A8', i: gundal(7, 1.05), s: ['aKira', 'aGundal', 'aBina', 'aBaca', 'ingat1'] },
  { nama: 'Jadual Kelas', w: '#E3CCFF', i: `<span style="display:flex;gap:6px">${KLS25.slice(1, 5).map((m, i) => murid(m, i).replace('width="72" height="76"', 'width="48" height="51"')).join('')}</span>`, s: ['aAsing', 'aBaju', 'aJantina', 'aRumah', 'ingatJ'] },
  { nama: 'Kenal Piktograf', w: '#BFD9FF', i: `<span style="display:flex;gap:6px">${sb('permata', 44).repeat(3)}</span>`, s: ['bKenal', 'bBina', 'bSatu', 'bBuah', 'ingat2'] },
  { nama: 'Satu Simbol Sepuluh', w: '#FFC4D6', i: `<span style="display:flex;gap:10px;align-items:center">${sb('bulat', 46)} 10</span>`, s: ['cPek', 'cKenal', 'cBina', 'cBeza', 'cBuku', 'ingat3'] },
  { nama: 'Baca Piktograf', w: '#A9E4E8', i: `<span style="display:flex;gap:6px">${sb('tayar', 44).repeat(4)}</span>`, s: ['dKereta', 'dTekan', 'dMakan', 'dBetul', 'dBunga', 'dWang', 'ingat4'] },
  { nama: 'Selesaikan', w: '#BFEAD9', i: '?', s: ['eMarkah', 'eKira', 'eBeza', 'eBumi', 'eCara', 'eWarna', 'eKelas', 'ingat5'] }
];
mulaNota();
