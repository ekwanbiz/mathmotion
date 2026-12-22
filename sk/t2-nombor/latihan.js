'use strict';
/* Tahun 2 · Bab 1: latihan. Setiap subtopik: m = mudah, s = sederhana, k = sukar. Nombor rawak setiap kali. */
latihan(({ R, ambil, px, f, kocok }) => {
  const DG = [1, 2, 3, 4, 5, 6, 7, 8, 9], NM = ['Aina', 'Wei Jie', 'Kavitha', 'Danish', 'Mei Ling', 'Arif', 'Devi', 'Siti', 'Raju', 'Jalil'];
  const KALI = { 1: 'satu-satu', 2: 'dua-dua', 3: 'tiga-tiga', 4: 'empat-empat', 5: 'lima-lima', 6: 'enam-enam', 7: 'tujuh-tujuh', 8: 'lapan-lapan', 9: 'sembilan-sembilan', 10: 'sepuluh-sepuluh', 100: 'seratus-seratus' };
  const kt = kataTeks, no = d => +d.join(''), beza = () => no(ambil(DG, 3)), F = a => a.map(f);
  const kd = n => `${D3(n)[0]} ratus ${D3(n)[1]} puluh ${D3(n)[2]} sa`;
  // blok sebesar yang muat dalam kotak rajah
  const blk = n => { const [r, p, s] = D3(n), l = 70 * Math.min(r, 3) + 20 * p + (s ? 24 + 24 * Math.ceil(s / 5) : 0) + 14; return BN(n, Math.max(1, Math.min(1.6, 460 / l, 300 / (68 * Math.ceil(r / 3 || 1))))); };
  const besarG = n => `<div class="besar" style="font-size:130px">${warna(n)}</div>`;
  const kadG = a => `<div class="baris" style="gap:16px">${a.map(x => `<span class="kad" style="font-size:80px;padding:14px 34px;background:#FFF3D0">${x}</span>`).join('')}</div>`;
  const pola = (a, l, n = 5) => Array.from({ length: n }, (_, i) => a + l * i);
  const jujuk = (a, kos) => a.map((x, i) => kos.includes(i) ? `{${kos.indexOf(i)}}` : `<span>${f(x)}</span>`).join('<span style="margin-left:-8px">,</span>');
  const siriG = (a, w = '#E4F4FF') => `<div class="baris" style="gap:12px;flex-wrap:nowrap">${a.map(x => `<span class="lb" style="font-size:44px;min-width:150px;min-height:86px;background:${w}">${typeof x === 'number' ? f(x) : x}</span>`).join('')}</div>`;
  const dekakG = n => `<svg class="rj" width="440" height="302" viewBox="0 0 480 330" role="img" aria-label="Dekak-dekak ${D3(n)}"><rect x="10" y="272" width="460" height="54" rx="12" fill="#D9A066"/>${D3(n).map((d, i) => { const x = 90 + i * 150; return `<path d="M${x} 14v258" stroke="#5B6B8C" stroke-width="8" stroke-linecap="round"/>${Array.from({ length: d }, (_, k) => `<ellipse cx="${x}" cy="${259 - k * 26}" rx="38" ry="13" fill="${['#2F80D0', '#35A05A', '#E8842A'][i]}" stroke="#23304A" stroke-width="2.5"/>`).join('')}<text x="${x}" y="310" text-anchor="middle" font-size="32" fill="#23304A">${T3[i]}</text>`; }).join('')}</svg>`;
  const abakusG = n => { const mk = (x, y, i, on) => `<path d="M${x - 48} ${y + 15}L${x - 20} ${y}h40l28 15-28 15h-40z" fill="${on ? ['#2F80D0', '#35A05A', '#E8842A'][i] : '#D9A066'}" stroke="#6B3F1A" stroke-width="3"/>`;
    return `<svg class="rj" width="380" height="330" viewBox="0 0 410 376" role="img" aria-label="Abakus ${D3(n)}"><rect x="6" y="6" width="398" height="320" rx="18" fill="#FFF6E3" stroke="#8A5A2B" stroke-width="12"/>${D3(n).map((d, i) => { const x = 85 + i * 120, a = d >= 5, b = d % 5; return `<path d="M${x} 12v308" stroke="#6B3F1A" stroke-width="6"/>${mk(x, a ? 54 : 20, i, a)}${[1, 2, 3, 4].map(k => mk(x, (k <= b ? 106 : 150) + (k - 1) * 33 + 2, i, k <= b)).join('')}<text x="${x}" y="364" text-anchor="middle" font-size="32" fill="#23304A">${T3[i]}</text>`; }).join('')}<rect x="6" y="90" width="398" height="13" fill="#8A5A2B"/></svg>`; };
  const kuihG = (r, p) => `<div class="baris" style="gap:8px;flex-wrap:nowrap">${TIN(100).repeat(r)}</div><div class="baris" style="gap:8px;flex-wrap:nowrap">${PEK(10).repeat(p)}</div>`;
  // garis nombor a hingga b, 10 bahagian, penanda pada n
  const gn = (a, b, n) => { const l = (b - a) / 10, g = garis(a, b, l, v => v === a || v === b || v === a + l * 5); return g.svg(`<path d="M${g.x(n)} 36v38m-12-14 12 14 12-14" stroke="#D62839" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="${g.x(n)}" y="28" text-anchor="middle" font-size="30" style="fill:#D62839">${n}</text>`); };
  // garis lompat katak: label null ditulis ?
  const lompatG = (N, l) => { const X = i => 90 + i * 720 / (N.length - 1); return `<svg class="garis" viewBox="0 0 900 190" style="width:1000px" role="img" aria-label="Garis lompat ${N.join(' ')}"><path d="M20 124H880" stroke="#23304A" stroke-width="5" stroke-linecap="round"/>${N.map((v, i) => `<path d="M${X(i)} 112v24" stroke="#23304A" stroke-width="4"/><text x="${X(i)}" y="176" text-anchor="middle" font-size="38">${v === null ? '?' : f(v)}</text>${i ? `<path d="M${X(i - 1)} 106Q${(X(i - 1) + X(i)) / 2} 34 ${X(i) - 3} 104" fill="none" stroke="#E0325C" stroke-width="5"/><text x="${(X(i - 1) + X(i)) / 2}" y="52" text-anchor="middle" font-size="28" style="fill:#A81C63">${l > 0 ? '+' : '−'}${Math.abs(l)}</text>` : ''}`).join('')}</svg>`; };
  // petak nombor 3 baris, petak berwarna
  const petakG = (a, W) => `<svg viewBox="0 0 900 204" style="width:900px" role="img" aria-label="Petak nombor, berwarna: ${W.join(', ')}">${Array.from({ length: 30 }, (_, i) => { const v = a + i, x = i % 10 * 90, y = Math.floor(i / 10) * 68; return `<rect x="${x + 3}" y="${y + 3}" width="84" height="62" rx="12" fill="${W.includes(v) ? '#FFC21A' : '#EEF3FA'}"/><text x="${x + 45}" y="${y + 46}" text-anchor="middle" font-size="34" font-weight="900">${v}</text>`; }).join('')}</svg>`;
  const jad = (K, B) => `<table class="jd" style="border-spacing:6px">${[K, ...B].map((r, i) => `<tr>${r.map(x => i ? `<td style="background:#EEF3FA;font-size:34px;height:58px;min-width:200px">${x}</td>` : `<th style="background:#D9E6F7;height:52px;min-width:200px">${x}</th>`).join('')}</tr>`).join('')}</table>`;
  const bundar = (n, k) => Math.round(n / k) * k, takBulat = (k, a = 101, b = 994) => { let n; do n = R(a, b); while (n % k === 0); return n; };
  const balang = (h1, t1, h2) => { const w = ambil(['#FFC857', '#8FD14F', '#D9A066']); return BALANG(h1, t1, w, 170) + BALANG(h2, '?', w, 170); };
  const warnaDigit = (n, i) => `<div class="besar" style="font-size:130px">${D3(n).map((d, k) => k === i ? `<span style="background:#FFE27A;border-radius:22px;padding:0 16px">${d}</span>` : d).join('')}</div>`;

  return [
/* 1. Kenali dan Tulis Nombor */
{ m: [
  () => { const [r, p, s] = ambil([2, 3, 4, 5, 6, 7, 8, 9], 3), n = no([r, p, s]); return { q: 'Bagaimana sebut nombor ini?', g: besarG(n), a: kt(n), p: [kt(no([r, s, p])), kt(no([p, r, s]))] }; },
  () => { const n = no(ambil(DG, 3)); return { q: `Tulis dalam angka:<br>${kt(n)}`, a: n }; },
  () => { const [r, p, s] = ambil([2, 3, 4, 5, 6, 7, 8, 9], 3), n = no([r, p, s]); return { q: `Pilih nombor bagi<br>${kt(n)}.`, a: n, p: [no([r, s, p]), no([p, r, s]), no([s, p, r])] }; },
  () => { const n = R(1, 9) * 100 + R(2, 9) * 10; return { q: `Tulis dalam angka:<br>${kt(n)}`, a: n, w: 'Tiada sa: tulis 0', t: 'Tulis 0 di tempat sa.' }; }
], s: [
  () => { const r = R(1, 9), s = R(2, 9), n = r * 100 + s; return { q: 'Bagaimana sebut nombor ini?', g: besarG(n), a: kt(n), p: [kt(r * 100 + s * 10), kt(r * 10 + s)], w: `${r} ratus, tiada puluh, ${s} sa` }; },
  () => { const n = R(1, 9) * 100 + R(11, 19); return { q: `Tulis dalam angka:<br>${kt(n)}`, a: n, w: `${kt(n % 100)} = ${n % 100}`, t: 'Belas: 1 di tempat puluh.' }; },
  () => { const r = R(1, 9), s = R(2, 9); return { q: 'Padankan angka dengan perkataan.', pasang: [r * 100 + s, r * 100 + s * 10, r * 100 + 10 + s].map(n => [n, kt(n)]) }; },
  () => { const N = ambil([1000, 100, 110, 101, 111], 4); return { q: 'Padankan angka dengan perkataan.', pasang: N.map(n => [f(n), kt(n)]) }; },
  () => { const n = no([R(1, 9), R(2, 9), R(1, 9)]); return { q: `Susun perkataan bagi ${n}.`, susun: sebutan(n).map(k => k[0]) }; },
  () => { const [r, p, s] = ambil([2, 3, 4, 5, 6], 3), n = no([r, p, s]); return { q: 'Blok ini menunjukkan nombor apa?', g: blk(n), a: kt(n), p: [kt(no([p, r, s])), kt(no([r, s, p]))], w: kd(n) }; }
], k: [
  () => { const r = R(1, 9), s = R(1, 9), n = ambil([r * 100 + s, r * 100 + R(2, 9) * 10]); return { q: `${ambil(NM)} menulis "${kt(n)}" sebagai ${n % 100 < 10 ? r + '00' + s : r + '00' + n % 100}. Tulis nombor yang betul.`, a: n, w: [kd(n), `Tiga digit sahaja: ${n}`], t: 'Berapa digit yang perlu?' }; },
  () => { const [a, b, c] = ambil([2, 3, 4, 5, 6, 7, 8, 9], 3), k = (n, m) => `${n}: ${kt(m)}`; return { q: 'Pilih semua kad yang betul.', betul: [k(a * 100 + b, a * 100 + b), k(b * 100 + c * 10, b * 100 + c * 10)], silap: [k(a * 100 + c * 10, a * 100 + c), k(c * 100 + b, c * 10 + b)], t: 'Lihat di mana digit 0.' }; }
] },
/* 2. Nilai Nombor */
{ m: [
  () => { const n = no([R(1, 6), R(1, 6), R(1, 9)]); return { q: 'Apakah nombor ini?', g: blk(n), a: n, w: kd(n), t: 'Bilang ratus dahulu.' }; },
  () => { const [r, p, s] = ambil(DG, 3), n = no([r, p, s]); return { q: 'Apakah nombor pada dekak-dekak?', g: dekakG(n), a: n, p: [no([s, p, r]), no([r, s, p]), no([p, r, s])], w: kd(n) }; },
  () => { const r = R(2, 4), p = R(1, 5), n = r * 100 + p * 10; return { q: 'Berapakah jumlah kuih?', g: kuihG(r, p), f: '{0} biji', a: n, w: `${r} ratus dan ${p} puluh`, t: 'Satu tin 100. Satu peket 10.' }; },
  () => { const r = R(1, 3), p = R(2, 5), n = r * 100 + p * 10; return { q: 'Berapakah jumlah lidi?', g: `<div class="baris">${LIDI(100, 11).repeat(r)}${LIDI(10, 6).repeat(p)}</div>`, f: '{0} batang', a: n, w: `${r} ratus dan ${p} puluh` }; }
], s: [
  () => { const [r, p, s] = ambil(DG, 3), n = no([r, p, s]); return { q: 'Apakah nombor pada abakus?', g: abakusG(n), a: n, w: ['Manik atas 5. Manik bawah 1.', kd(n)], t: 'Kira manik yang rapat dengan palang.' }; },
  () => { const r = R(2, 6), s = R(2, 9), n = r * 100 + s; return { q: 'Apakah nombor ini?', g: blk(n), a: n, p: px(n, [r * 100 + s * 10, r * 10 + s, s * 100 + r, n + 10]), w: 'Tiada blok puluh: tulis 0' }; },
  () => { const [a, b, c] = ambil([1, 2, 3, 4], 3); return { q: 'Padankan blok dengan nombor.', pasang: [no([a, b, c]), no([a, c, b]), no([b, a, c])].map(n => [BN(n, .85), n]) }; },
  () => { const n = no([R(1, 5), R(2, 6), R(1, 8)]), i = R(0, 1), t = [100, 10][i]; return { q: `Tambah 1 blok ${T3[i]}. Apakah nombor baharu?`, g: blk(n), a: n + t, w: [`Mula: ${n}`, `${n} + ${t} = ${n + t}`] }; }
], k: [
  () => { const r = R(1, 4), p = R(11, 15), n = r * 100 + p * 10; return { q: 'Apakah nombor ini?', g: `<div class="bn"><div>${bl(0).repeat(r)}</div></div><div class="bn"><div style="flex-wrap:nowrap;gap:7px">${bl(1).repeat(10)}</div><div style="flex-wrap:nowrap;gap:7px;margin-left:14px">${bl(1).repeat(p - 10)}</div></div>`, a: n, w: [`${p} puluh = 1 ratus ${p - 10} puluh`, `${r} ratus + 1 ratus ${p - 10} puluh = ${n}`], t: '10 puluh = 1 ratus.' }; },
  () => { const r = R(1, 5), p = R(1, 5), k = R(2, 9 - p), n = r * 100 + p * 10; return { q: `Berapa blok puluh lagi untuk jadi ${n + k * 10}?`, g: blk(n), f: '{0} blok puluh', a: k, w: [`Sekarang ${p} puluh. Perlu ${p + k} puluh.`, `${p + k} − ${p} = ${k}`] }; },
  () => { const r = R(1, 4), p = R(3, 7), s = R(1, 6), n = no([r, p, s]), b = R(1, 2); return { q: `Tambah 2 blok ratus. Buang ${b} blok puluh. Apakah nombor baharu?`, g: blk(n), a: n + 200 - b * 10, w: [`${n} + 200 = ${n + 200}`, `${n + 200} − ${b * 10} = ${n + 200 - b * 10}`] }; }
] },
/* 3. Nilai Tempat, Nilai Digit dan Cerakin */
{ m: [
  () => { const n = beza(), i = R(0, 2); return { q: `Apakah nilai tempat bagi digit ${D3(n)[i]}?`, g: warnaDigit(n, i), tetap: T3, a: T3[i], t: 'Kiri ke kanan: ratus, puluh, sa.' }; },
  () => { const n = beza(), i = R(0, 2), d = D3(n)[i]; return { q: `Apakah nilai digit ${d}?`, g: warnaDigit(n, i), tetap: [d, d * 10, d * 100].map(String), a: String(d * N3[i]), w: `Digit ${d} di tempat ${T3[i]}` }; },
  () => { const n = no([R(1, 6), R(1, 6), R(1, 9)]); return { q: `Cerakinkan ${n} ikut nilai tempat.`, g: blk(n), f: '{0} ratus + {1} puluh + {2} sa', a: D3(n) }; },
  () => { const n = beza(), d = D3(n), i = R(0, 2); return { q: `${n} = ?<br>Isi petak kosong.`, f: d.map((x, k) => k === i ? '{0}' : `<span>${x * N3[k]}</span>`).join(' + '), a: d[i] * N3[i] }; }
], s: [
  () => { const n = beza(), d = D3(n); return { q: `Cerakinkan ${n} ikut nilai digit.`, f: '{0} + {1} + {2}', a: d.map((x, i) => x * N3[i]), w: kd(n), t: 'Tulis nilai setiap digit.' }; },
  () => { const [r, p, s] = ambil(DG, 3), z = R(0, 1), n = r * 100 + (z ? p * 10 : 0) + s; return { q: `${kocok(z ? [r * 100, p * 10, s] : [r * 100, s]).join(' + ')} = ?`, a: n, w: kd(n), t: 'Cari ratus dahulu.' }; },
  () => { const n = beza(), d = D3(n); return { q: `Padankan digit dalam ${n} dengan nilainya.`, pasang: d.map((x, i) => [`digit ${x}`, x * N3[i]]) }; },
  () => { const [d, a, b, c, e] = ambil(DG, 5); return { q: `Pilih semua nombor yang ada digit ${d} di tempat puluh.`, betul: [no([a, d, b]), no([c, d, e]), no([e, d, 0])], silap: [no([d, a, c]), no([b, c, d])] }; },
  () => { const n = beza(), d = D3(n), i = R(0, 2), K = [`${d[0]} ratus`, `${d[1]} puluh`, `${d[2]} sa`]; return { q: `${n} dicerakin. Mana yang salah?`, a: `${d[i]} ${T3[(i + 1) % 3]}`, p: K.filter((_, k) => k !== i), w: `${n} = ${K.join(' + ')}` }; }
], k: [
  () => { const r = R(1, 4), q = R(1, 9), p = r * 10 + q, s = R(1, 9); return { q: `${p} puluh dan ${s} sa. Apakah nombornya?`, a: p * 10 + s, w: [`${p} puluh = ${r} ratus ${q} puluh`, `${p * 10} + ${s} = ${p * 10 + s}`], t: '10 puluh = 1 ratus.' }; },
  () => { const [d, a] = ambil(DG, 2), n = no([d, d, a]); return { q: `Berapakah beza nilai dua digit ${d} dalam ${n}?`, a: d * 90, w: [`Nilai digit ${d}: ${d * 100} dan ${d * 10}`, `${d * 100} − ${d * 10} = ${d * 90}`], t: 'Tulis nilai setiap digit dahulu.' }; },
  () => { const r = R(4, 9), k = R(1, 3), s = R(1, 9), n = no([r, r - k, s]); return { q: `Digit ratus ${r}. Digit puluh ${k} kurang daripada digit ratus. Digit sa ${s}. Apakah nombor itu?`, a: n, w: [`Digit puluh: ${r} − ${k} = ${r - k}`, kd(n)] }; }
] },
/* 4. Banding dan Susun Nombor */
{ m: [
  () => { const [a, b] = ambil([1, 2, 3, 4], 2), N = [no([a, R(1, 5), R(1, 9)]), no([b, R(1, 5), R(1, 9)])]; return { q: 'Kumpulan mana lebih banyak?', lebar: true, g: N.map((n, i) => `<div class="kerja" style="gap:14px;padding:0 20px"><span class="lb" style="font-size:40px;min-width:70px;background:#FFE27A">${'AB'[i]}</span>${BN(n, 1.1, 2)}</div>`).join(''), tetap: ['A', 'B'], a: N[0] > N[1] ? 'A' : 'B', w: `A ialah ${N[0]}. B ialah ${N[1]}.`, t: 'Lihat blok ratus.' }; },
  () => { const [a, b] = ambil(DG, 2).map(x => x * 100 + R(1, 99)); return { q: 'Nombor mana lebih kecil?', tetap: [a, b].map(String), a: String(Math.min(a, b)), t: 'Banding ratus dahulu.' }; },
  () => { const r = R(1, 9) * 100, [x, y] = ambil(DG, 2), a = r + x * 10 + R(0, 9), b = r + y * 10 + R(0, 9); return { q: `${a} ____ ${b}`, tetap: ['lebih besar daripada', 'lebih kecil daripada'], a: `lebih ${a > b ? 'besar' : 'kecil'} daripada`, w: 'Ratus sama. Banding puluh.' }; },
  () => ({ q: 'Susun secara tertib menaik.', susun: ambil(DG, 4).sort((a, b) => a - b).map(x => x * 100 + R(1, 99)) })
], s: [
  () => { const r = R(1, 9) * 100, p = ambil(DG, 3).map(x => r + x * 10 + R(0, 9)), m = Math.max(...p); return { q: 'Nombor mana paling besar?', a: m, p: p.filter(x => x !== m), w: 'Ratus sama. Banding puluh.' }; },
  () => { const r = R(1, 9) * 100 + R(1, 9) * 10, s = ambil([0, ...DG], 3).map(x => r + x), m = Math.min(...s); return { q: 'Nombor mana paling kecil?', a: m, p: s.filter(x => x !== m), w: 'Ratus dan puluh sama. Banding sa.' }; },
  () => { const n = R(250, 800); return { q: `Pilih semua nombor yang lebih besar daripada ${n}.`, betul: [n + R(1, 9), n + R(20, 60), n + R(100, 190)], silap: [n - R(1, 9), n - R(20, 90)] }; },
  () => { const r = R(1, 9) * 100; return { q: 'Susun secara tertib menurun.', susun: ambil(DG, 4).sort((a, b) => b - a).map(x => r + x * 10 + R(0, 9)) }; },
  () => { const n = R(12, 97) * 10 + R(4, 6), a = n - R(1, 3), b = n + R(1, 3); return { q: `Nombor mana di antara ${a} dengan ${b}?`, lebar: true, g: garis(n - 5, n + 5, 1, v => v === a || v === b).svg(''), a: n, p: [a - R(1, 5), b + R(1, 5), n + ambil([-100, 10])], w: `${a}, ${n}, ${b}` }; }
], k: [
  () => { const r = R(1, 9), p = R(1, 8); return { q: `${r}▢2 lebih besar daripada ${r}${p}6.<br>Apakah digit paling kecil bagi ▢?`, a: p + 1, w: [`${r}${p}2 lebih kecil daripada ${r}${p}6`, `${r}${p + 1}2 lebih besar daripada ${r}${p}6`], t: 'Cuba letak satu digit.' }; },
  () => { const [a, b, c] = ambil(NM, 3), x = R(21, 90) * 10 + R(1, 9), [p, q] = ambil([[10, 20], [20, 10], [30, 10], [10, 30], [20, 40]]), y = x + p, z = y - q, N = [[a, x], [b, y], [c, z]], m = [...N].sort((i, j) => i[1] - j[1])[0]; return { q: `${a} ada ${x} setem. ${b} ada ${p} lebih daripada ${a}. ${c} ada ${q} kurang daripada ${b}. Siapa ada paling sedikit?`, tetap: [a, b, c], a: m[0], w: [`${b}: ${x} + ${p} = ${y}`, `${c}: ${y} − ${q} = ${z}`] }; },
  () => { const [a, b, c] = ambil(DG, 3).sort((x, y) => x - y); return { q: `Guna semua kad. Bina nombor paling besar yang kurang daripada ${b}00.`, g: kadG(kocok([a, b, c])), a: no([a, c, b]), w: [`Kurang daripada ${b}00: digit ratus ${a}`, `Digit lebih besar di puluh: ${no([a, c, b])}`], t: 'Pilih digit ratus dahulu.' }; }
] },
/* 5. Bilang Nombor */
{ m: [
  () => { const a = R(1, 6) * 100; return { q: 'Bilang seratus-seratus. Apakah nombor bertanda ?', lebar: true, g: lompatG([a, a + 100, a + 200, a + 300, null], 100), a: a + 400 }; },
  () => { const l = ambil([1, 2, 5, 10]), a = R(11, 90) * 10; return { q: `Bilang menaik ${KALI[l]}.`, f: jujuk(pola(a, l), [3, 4]), a: [a + l * 3, a + l * 4] }; },
  () => { const l = ambil([2, 5, 10, 100]), u = ambil([1, -1]), a = u > 0 ? R(10, 45) * 10 : R(50, 95) * 10; return { q: 'Menaik atau menurun?', lebar: true, g: siriG(pola(a, l * u)), tetap: ['menaik', 'menurun'], a: u > 0 ? 'menaik' : 'menurun' }; },
  () => { const l = ambil([1, 10]), a = R(20, 95) * 10 + 5; return { q: `Bilang menurun ${KALI[l]}.`, f: jujuk(pola(a, -l), [3, 4]), a: [a - l * 3, a - l * 4] }; }
], s: [
  () => { const l = R(3, 9), a = R(10, 90) * 10; return { q: `Bilang menaik ${KALI[l]}.`, f: jujuk(pola(a, l), [2, 4]), a: [a + l * 2, a + l * 4], w: `Tambah ${l} setiap kali` }; },
  () => { const l = R(3, 9), a = R(15, 90) * 10; return { q: `Bilang menurun ${KALI[l]}. Apakah nombor bertanda ?`, lebar: true, g: lompatG([a, a - l, a - l * 2, null, a - l * 4], -l), a: a - l * 3, w: `${a - l * 2} − ${l} = ${a - l * 3}` }; },
  () => { const r = R(1, 8) * 100, a = r + 70 + R(0, 9); return { q: `Bilang menaik ${KALI[10]}.`, f: jujuk(pola(a, 10), [3, 4]), a: [a + 30, a + 40], w: `Selepas ${a + 20} ialah ${f(a + 30)}`, t: 'Puluh penuh: tambah ratus.' }; },
  () => { const l = ambil([2, 5, 10, 100]), a = R(50, 90) * 10; return { q: `Susun nombor. Bilang menurun ${KALI[l]}.`, susun: pola(a, -l) }; },
  () => { const n = no([R(1, 5), R(1, 6), R(1, 6)]), k = R(2, 3); return { q: `Tambah 1 blok ratus setiap kali. Apakah nombor selepas ${k} kali?`, g: blk(n), a: n + k * 100, w: pola(n, 100, k + 1).join(', ') }; }
], k: [
  () => { const l = ambil([3, 4, 6, 7, 8, 9]), a = R(11, 90) * 10; return { q: 'Isi nombor yang hilang.', f: jujuk(pola(a, l), [0, 4]), a: [a, a + l * 4], w: [`Menaik ${KALI[l]}`, `${a + l} − ${l} = ${a}`], t: 'Cari beza dua nombor sebelah.' }; },
  () => { const l = ambil([5, 10]), a = R(1, 8) * 100 + (100 - 2 * l), k = 4; return { q: `Katak mula di ${a}. Setiap lompatan tambah ${l}. Di manakah katak selepas ${k} lompatan?`, a: a + k * l, w: pola(a, l, k + 1).join(', ') }; },
  () => { const l = ambil([2, 5, 10]), u = ambil([1, -1]), a = R(30, 80) * 10, i = R(2, 3), p = pola(a, l * u), x = p[i] + 1, q = [...p]; q[i] = x; return { q: `Bilang ${u > 0 ? 'menaik' : 'menurun'} ${KALI[l]}. Satu nombor salah. Tulis nombor yang betul.`, lebar: true, g: siriG(q), a: p[i], w: [`${x} salah`, `${p[i - 1]} ${u > 0 ? '+' : '−'} ${l} = ${p[i]}`] }; }
] },
/* 6. Anggar dan Bundar */
{ m: [
  () => { const r = ambil([50, 100, 200, 300]), u = R(0, 1), a = `${u ? 'lebih' : 'kurang'} daripada ${r}`; return { q: `Balang pertama ada ${r} guli. Anggarkan guli dalam balang kedua.`, g: u ? balang(.4, r, .93) : balang(.93, r, .3), tetap: [`kurang daripada ${r}`, `lebih daripada ${r}`], a }; },
  () => { const n = takBulat(10), a = Math.floor(n / 10) * 10; return { q: `Bundarkan ${n} kepada puluh terdekat.`, lebar: true, g: gn(a, a + 10, n), tetap: F([a, a + 10]), a: f(bundar(n, 10)), t: 'Mana lebih dekat? Di tengah: pilih yang besar.' }; },
  () => { const n = takBulat(10), a = Math.floor(n / 100) * 100; return { q: `Bundarkan ${n} kepada ratus terdekat.`, lebar: true, g: gn(a, a + 100, n), tetap: F([a, a + 100]), a: f(bundar(n, 100)), t: 'Mana lebih dekat?' }; },
  () => { const n = beza(), i = R(0, 1); return { q: `Bundarkan ${n} kepada ${['puluh', 'ratus'][i]} terdekat. Digit mana perlu dilihat?`, tetap: T3.map((t, k) => `${D3(n)[k]} (${t})`), a: i ? `${D3(n)[1]} (puluh)` : `${D3(n)[2]} (sa)` }; }
], s: [
  () => { const n = takBulat(100), d = D3(n)[1]; return { q: `Bundarkan ${n} kepada ratus terdekat.`, a: bundar(n, 100), w: [`Digit puluh ialah ${d}`, d > 4 ? '5 atau lebih: pilih ratus lebih besar' : 'Kurang daripada 5: kekal ratus itu'], t: 'Lihat digit puluh.' }; },
  () => { const r = ambil([100, 200, 400]), u = R(0, 1), a = u ? r * 2 : r / 2; return { q: `Balang pertama ada ${r} manik. Anggarkan manik dalam balang kedua.`, g: u ? balang(.47, r, .94) : balang(.94, r, .47), a: `lebih kurang ${a}`, p: [r, u ? r / 2 : r * 2].map(x => `lebih kurang ${x}`), w: u ? `Dua kali lebih tinggi: ${r} + ${r} = ${r * 2}` : `Separuh balang: separuh daripada ${r} ialah ${r / 2}` }; },
  () => { const b = R(2, 9) * 100; return { q: `Ratus terdekat. Pilih semua nombor yang menjadi ${b}.`, betul: ambil([-50, -36, -12, 8, 27, 49], 3).map(k => b + k), silap: ambil([-57, -72, 50, 64, 81], 2).map(k => b + k), t: 'Lihat digit puluh.' }; },
  () => { const b = R(12, 97) * 10, N = [b + R(-5, 4), b + 10 + R(-5, 4), b + 20 + R(-5, 4)]; return { q: 'Puluh terdekat. Padankan.', pasang: N.map(n => [n, f(bundar(n, 10))]), t: 'Lihat digit sa.' }; }
], k: [
  () => { const b = R(2, 9) * 100; return { q: `Satu nombor menjadi ${b} apabila dibundarkan kepada ratus terdekat. Apakah nombor paling kecil?`, a: b - 50, w: [`${b - 50} menjadi ${b}`, `${b - 51} menjadi ${b - 100}`], t: 'Digit puluh 5 atau lebih.' }; },
  () => { const b = R(12, 98) * 10; return { q: `Satu nombor menjadi ${b} apabila dibundarkan kepada puluh terdekat. Apakah nombor paling besar?`, a: b + 4, w: [`${b + 4} menjadi ${b}`, `${b + 5} menjadi ${b + 10}`], t: 'Digit sa kurang daripada 5.' }; },
  () => { const r = R(1, 8) * 100, n = r + 40 + R(5, 9), s = ambil(NM); return { q: `${s} membundarkan ${n} kepada ratus terdekat. Dia menulis ${r + 100}. Tulis jawapan yang betul.`, a: r, w: ['Digit puluh ialah 4', `Kurang daripada 5: ${n} menjadi ${r}`], t: 'Lihat digit puluh sahaja.' }; }
] },
/* 7. Pola Nombor */
{ m: [
  () => { const u = ambil([1, -1]), l = ambil([1, 2, 10]), a = R(20, 90) * 10; return { q: 'Apakah nombor kerusi seterusnya?', lebar: true, g: `<div class="baris" style="gap:14px;flex-wrap:nowrap">${pola(a, l * u, 4).map(KERUSI).join('')}${KERUSI('?')}</div>`, a: a + l * u * 4, t: 'Lihat apa yang berubah.' }; },
  () => { const l = ambil([1, 2, 5, 10, 100]), a = R(11, 55) * 10, p = [1, 2, 5, 10, 100].filter(x => x !== l); return { q: 'Apakah pola nombor ini?', lebar: true, g: siriG(pola(a, l), '#FFE3BD'), a: `menaik ${KALI[l]}`, p: ambil(p, 2).map(x => `menaik ${KALI[x]}`) }; },
  () => { const u = ambil([1, -1]), l = ambil([5, 10, 100]), a = (u > 0 ? R(10, 50) : R(50, 95)) * 10; return { q: `Pola ${u > 0 ? 'menaik' : 'menurun'} ${KALI[l]}. Lengkapkan.`, f: jujuk(pola(a, l * u), [4]), a: a + l * u * 4 }; }
], s: [
  () => { const l = R(3, 9), a = R(15, 90) * 10; return { q: 'Lengkapkan pola.', f: jujuk(pola(a, -l), [3, 4]), a: [a - l * 3, a - l * 4], w: `Menurun ${KALI[l]}`, t: 'Cari beza dua nombor pertama.' }; },
  () => { const l = ambil([3, 4, 6, 7, 8]), a = R(20, 90) * 10 + 1; return { q: 'Petak kuning membentuk pola. Apakah pola itu?', lebar: true, g: petakG(a, pola(a + R(0, 1), l, 4)), a: `menaik ${KALI[l]}`, p: [`menaik ${KALI[l - 1]}`, `menaik ${KALI[l + 1]}`], w: `Tambah ${l} setiap kali` }; },
  () => { const l = ambil([3, 5, 10]), a = R(30, 80) * 10; return { q: `Susun jadi pola menaik ${KALI[l]}.`, susun: pola(a, l) }; },
  () => { const l = ambil([4, 5, 6]), a = R(20, 90) * 10, s = (x, d) => pola(x, d, 4).join(', '); return { q: `Mana pola menurun ${KALI[l]}?`, a: s(a, -l), p: [s(a, -l - 1), s(a, l), s(a, -l + 1)], w: `${a} − ${l} = ${a - l}` }; }
], k: [
  () => { const l = R(3, 9), u = ambil([1, -1]), a = R(20, 90) * 10, p = pola(a, l * u); return { q: 'Cari dua nombor yang hilang.', f: jujuk(p, [1, 4]), a: [p[1], p[4]], w: [`${u > 0 ? `${p[3]} − ${p[2]}` : `${p[2]} − ${p[3]}`} = ${l}`, `Pola ${u > 0 ? 'menaik' : 'menurun'} ${KALI[l]}`], t: 'Banding nombor ketiga dan keempat.' }; },
  () => { const l = ambil([5, 10, 100]), u = ambil([1, -1]), a = (u > 0 ? R(10, 50) : R(50, 95)) * 10, i = R(2, 3), p = pola(a, l * u), q = [...p]; q[i] += l === 5 ? 2 : l / 10; return { q: `Satu nombor merosakkan pola. Tulis nombor yang betul.`, lebar: true, g: siriG(q, '#FFE3BD'), a: p[i], w: [`Pola ${u > 0 ? 'menaik' : 'menurun'} ${KALI[l]}`, `${q[i]} tukar kepada ${p[i]}`], t: 'Lihat dua nombor pertama.' }; },
  () => { const l = ambil([3, 4, 5]), a = R(20, 90) * 10, n = a + l * 6; return { q: `Pola bermula ${a}, ${a + l}, ${a + 2 * l}. Apakah nombor ketujuh?`, a: n, w: pola(a, l, 7).join(', '), t: 'Teruskan pola sampai tujuh nombor.' }; }
] },
/* 8. Selesaikan Masalah */
{ m: [
  () => { const n = ambil(NM, 3), v = ambil(DG, 3).map(x => x * 100 + R(1, 99)), i = v.indexOf(Math.max(...v)); return { q: 'Siapa kumpul tin paling banyak?', g: jad(['Nama', 'Tin'], n.map((x, k) => [x, v[k]])), tetap: n, a: n[i] }; },
  () => { const r = R(1, 9), p = R(1, 9), s = R(1, 9); return { q: `Ada ${r} kotak 100 pensel, ${p} bekas 10 pensel dan ${s} batang pensel. Berapakah jumlah pensel?`, a: no([r, p, s]), f: '{0} batang', w: `${r * 100} + ${p * 10} + ${s} = ${no([r, p, s])}` }; },
  () => { const d = ambil(DG, 3), n = no([...d].sort((a, b) => b - a)); return { q: 'Guna semua kad. Bina nombor paling besar.', g: kadG(d), a: n, t: 'Digit paling besar di tempat ratus.' }; },
  () => { const [a, b] = ambil(NM, 2), n = R(20, 90) * 10 + R(1, 9), k = ambil([10, 100].filter(x => n + x < 1000)); return { q: `${a} ada ${n} manik. ${b} ada ${k} lebih daripada ${a}. Berapakah manik ${b}?`, a: n + k, f: '{0} biji', w: `${n} + ${k} = ${n + k}` }; }
], s: [
  () => { const a = R(20, 90) * 10 + R(1, 9), n = ambil(NM, 3); return { q: `Markah ${n[1]} 10 lebih daripada ${n[0]} dan 10 kurang daripada ${n[2]}. Berapakah markah ${n[1]}?`, g: jad(['Nama', 'Markah'], [[n[0], a], [n[1], '?'], [n[2], a + 20]]), a: a + 10, w: [`${a} + 10 = ${a + 10}`, `${a + 20} − 10 = ${a + 10}`] }; },
  () => { const n = ambil(NM, 3), b = R(20, 80) * 10, d = kocok([[-4, 9, 20], [6, -15, 30], [-7, 12, -25], [5, -11, 18]][R(0, 3)]), i = d.findIndex(x => Math.abs(x) < 8); return { q: `Ada ${b} guli dalam balang. Tekaan siapa paling dekat?`, g: jad(['Nama', 'Tekaan'], n.map((x, k) => [x, b + d[k]])), tetap: n, a: n[i], w: `${b + d[i]} beza ${Math.abs(d[i])} sahaja daripada ${b}`, t: 'Cari beza setiap tekaan.' }; },
  () => { const a = R(11, 60) * 10, l = ambil([5, 10, 50]); return { q: `Minggu pertama, tabung ada ${a} syiling. Setiap minggu tambah ${l} syiling. Berapakah syiling pada minggu keempat?`, a: a + 3 * l, f: '{0} keping', w: pola(a, l, 4).join(', '), t: 'Tulis pola empat minggu.' }; },
  () => { const n = ambil(NM, 4), r = R(1, 8) * 100, v = ambil(DG, 4).map(x => r + x * 10 + R(0, 9)), P = n.map((x, i) => [x, v[i]]); return { q: 'Susun nama daripada bacaan paling sedikit.', g: jad(['Nama', 'Muka surat'], P), susun: [...P].sort((a, b) => a[1] - b[1]).map(p => p[0]) }; }
], k: [
  () => { const r = R(2, 9), s = R(5, 9), k = R(1, 4), n = no([r, s - k, s]); return { q: `Nombor saya lebih daripada ${r}00, kurang daripada ${r + 1 > 9 ? '1 000' : r + 1 + '00'}. Digit sa ${s}. Digit puluh ${k} kurang daripada digit sa. Siapakah saya?`, a: n, w: [`Digit ratus ${r}`, `Digit puluh: ${s} − ${k} = ${s - k}`] }; },
  () => { const l = ambil([5, 10, 100]), k = R(3, 5), a = l === 100 ? R(6, 9) * 100 : R(20, 90) * 10; return { q: `Kedai ada ${a} biji telur. Setiap hari ${l} biji dijual. Berapa hari sehingga tinggal ${a - l * k} biji?`, f: '{0} hari', a: k, w: [pola(a, -l, k + 1).join(', '), `${k} kali tolak ${l}`], t: 'Bilang menurun. Kira berapa kali.' }; },
  () => { const [a, b, c] = ambil(DG, 3).sort((x, y) => x - y); return { q: 'Guna semua kad, termasuk 0. Bina nombor tiga digit paling kecil.', g: kadG(kocok([0, a, b])), a: no([a, 0, b]), w: ['0 tidak boleh di depan', `${a} di ratus, 0 di puluh, ${b} di sa`], t: '0 tidak boleh di depan.' }; }
] }
  ];
});
