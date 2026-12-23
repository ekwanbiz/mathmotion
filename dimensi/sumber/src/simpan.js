/* =================== SIMPAN: progres, XP, level, pencapaian (localStorage) =================== */
const KUNCI = 'terokamath-dimensi', KOSONG = () => ({ v: 1, xp: 0, senyap: false, kristal: {}, bentang: {}, cabaran: {}, pencapaian: [], betul: 0, turut: 0, turutMaks: 0 });
let D; try { D = Object.assign(KOSONG(), JSON.parse(localStorage.getItem(KUNCI) || '{}')); } catch (e) { D = KOSONG(); }
{ const k = KOSONG(); for (const n in k) if (D[n] == null || typeof D[n] !== typeof k[n] || Array.isArray(D[n]) !== Array.isArray(k[n]) || (typeof k[n] === 'number' && !isFinite(D[n]))) D[n] = k[n]; } // rekod rosak tidak menghentikan permainan
const dengar = new Set(); let tunda;
export const data = () => D;
export const padaUbah = f => dengar.add(f);
export function tulis() { clearTimeout(tunda); tunda = setTimeout(() => { try { localStorage.setItem(KUNCI, JSON.stringify(D)); } catch (e) {} }, 120); dengar.forEach(f => f()); }
export const padam = () => { const s = D.senyap; D = KOSONG(); D.senyap = s; tulis(); };
/* level n bermula pada 40·n·(n−1) XP: 0, 80, 240, 480, 800 … */
export const xpLevel = n => 40 * n * (n - 1);
export const level = (x = D.xp) => { let n = 1; while (x >= xpLevel(n + 1)) n++; return n; };
export const pangkat = n => ['Pengembara', 'Pencari Portal', 'Pembuka Bentangan', 'Pelipat Ruang', 'Arkitek Dimensi', 'Penjaga Geometri'][Math.min(5, Math.floor((n - 1) / 2))];
export const PENCAPAIAN = [
  ['lipatan', 'Lipatan pertama', 'Buka dan lipat semula satu bentuk', d => Object.values(d.kristal).some(k => k.buka && k.lipat)],
  ['kristal3', 'Tiga kristal', 'Lengkapkan 3 dunia bentuk', d => bilKristal(d) >= 3],
  ['kristal7', 'Tujuh dunia', 'Lengkapkan semua 7 dunia bentuk', d => bilKristal(d) >= 7],
  ['kubus5', 'Pencari bentangan', 'Temui 5 bentangan kubus', d => (d.bentang.kubus || []).length >= 5],
  ['kubus11', 'Rahsia 11', 'Temui semua 11 bentangan kubus', d => (d.bentang.kubus || []).length >= 11],
  ['turut5', 'Lima berturut-turut', 'Jawab 5 soalan betul tanpa silap', d => d.turutMaks >= 5],
  ['semua5', 'Penakluk portal', 'Cuba kelima-lima cabaran', d => ['A', 'B', 'C', 'D', 'E'].every(k => d.cabaran[k])],
  ['sempurna', 'Sempurna', 'Dapat markah penuh dalam satu cabaran', d => Object.values(d.cabaran).some(c => Object.values(c).some(x => x >= 5))],
  ['sukar', 'Dimensi sukar', 'Lulus satu cabaran tahap Sukar', d => Object.values(d.cabaran).some(c => (c[3] || 0) >= 3)],
  ['betul50', 'Lima puluh', 'Kumpul 50 jawapan betul', d => d.betul >= 50]
];
export const QUEST = [['putar', 'Pusing objek'], ['bahagian', 'Kenal muka, tepi dan bucu'], ['buka', 'Buka bentangannya'], ['lipat', 'Lipat semula']];
export const questBagi = id => QUEST.filter(q => id !== 'sfera' || q[0] !== 'lipat').map(q => id === 'sfera' && q[0] === 'buka' ? ['buka', 'Cuba ratakan'] : id === 'sfera' && q[0] === 'bahagian' ? ['bahagian', 'Kenal permukaannya'] : q);
export const lengkap = (id, d = D) => questBagi(id).every(q => (d.kristal[id] || {})[q[0]]);
export const bilKristal = (d = D) => ['kubus', 'kuboid', 'prisma', 'piramid', 'silinder', 'kon', 'sfera'].filter(k => lengkap(k, d)).length;
let beritahu = () => {}; export const padaBerita = f => { beritahu = f; };
export function tambahXP(n) { const a = level(); D.xp += n; const b = level(); if (b > a) beritahu('level', b); semakPencapaian(); tulis(); }
export function semakPencapaian() { PENCAPAIAN.forEach(p => { if (!D.pencapaian.includes(p[0]) && p[3](D)) { D.pencapaian.push(p[0]); beritahu('pencapaian', p); } }); }
export function selesaiQuest(id, q) { const k = D.kristal[id] = D.kristal[id] || {}; if (k[q]) return false; k[q] = 1; tambahXP(5); if (lengkap(id)) { beritahu('kristal', id); tambahXP(20); } return true; }
export function jumpaBentangan(id, i) { const a = D.bentang[id] = D.bentang[id] || []; if (a.includes(i)) return false; a.push(i); tambahXP(4); return true; }
export function jawab(ok) { if (ok) { D.betul++; D.turut++; D.turutMaks = Math.max(D.turutMaks, D.turut); } else D.turut = 0; }
export function rekod(k, tahap, markah) { const c = D.cabaran[k] = D.cabaran[k] || {}; c[tahap] = Math.max(c[tahap] || 0, markah); semakPencapaian(); tulis(); }
export const terbuka = (k, tahap) => tahap === 1 || ((D.cabaran[k] || {})[tahap - 1] || 0) >= 3;
export function setSenyap(x) { D.senyap = x; tulis(); }

/* =================== BUNYI =================== */
let C; const nada = (f, s, d, g = .06, jenis = 'sine', f2) => { const t = C.currentTime + s, o = C.createOscillator(), v = C.createGain(); o.type = jenis; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(g, t + .015); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v); v.connect(C.destination); o.start(t); o.stop(t + d + .05); };
export function bunyi(k) { if (D.senyap) return; try { C = C || new (window.AudioContext || window.webkitAudioContext)(); if (C.state !== 'running') C.resume().catch(() => {}); /* iPhone: 'interrupted' selepas panggilan */
  ({ ketik: () => nada(720, 0, .06, .03, 'triangle'), pilih: () => nada(990, 0, .09, .035), buka: () => { nada(220, 0, .7, .045, 'sine', 660); nada(330, .08, .7, .03, 'triangle', 990); }, lipat: () => { nada(660, 0, .7, .045, 'sine', 220); nada(990, .05, .7, .03, 'triangle', 330); }, cantum: () => { nada(523, 0, .2); nada(784, .06, .3); }, betul: () => { nada(659, 0, .14); nada(880, .1, .16); nada(1319, .2, .36); }, salah: () => { nada(233, 0, .22, .05, 'triangle', 185); nada(175, .16, .34, .05, 'triangle', 140); }, level: () => [523, 659, 784, 1047, 1319].forEach((f, i) => nada(f, i * .09, .34, .05)) })[k](); } catch (e) {} }
