// Semua bunyi disintesis dengan WebAudio. Senyap tanpa ralat jika AudioContext tiada.
const nota = m => 440 * 2 ** ((m - 69) / 12);
const SELA = { klik: 0.04, laser: 0.07, laserKuat: 0.12, letupan: 0.09, kena: 0.1, syiling: 0.045, amaran: 0.15, hentak: 0.1, kristal: 0.06 };
const LEBIH = { klik: 2, laser: 2, kena: 1.6, lompat: 1.7, dash: 2, syiling: 1.8 };   // imbangan kelantangan

// Lagu: langkah 1/16. akor = nota setiap bar (MIDI); corak diulang 8 bar.
const LAGU = {
  menu: { bpm: 84, kuat: 0.85, akor: [[57, 60, 64, 71], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 69], [57, 60, 64, 67], [53, 57, 64, 67], [50, 57, 60, 65], [52, 59, 62, 67]] },
  arena: { bpm: 128, kuat: 0.8, akor: [[40, 55, 59, 64], [40, 55, 59, 64], [36, 55, 60, 64], [38, 54, 57, 62], [40, 55, 59, 64], [43, 55, 59, 62], [36, 55, 60, 64], [47, 54, 59, 63]] },
  bos: { bpm: 144, kuat: 0.85, akor: [[38, 50, 53, 57], [38, 50, 53, 57], [39, 51, 55, 58], [38, 50, 53, 57], [34, 50, 53, 58], [34, 50, 53, 58], [39, 51, 55, 58], [37, 49, 52, 57]] },
};
const MELODI = {
  arena: [76, 0, 0, 79, 0, 0, 78, 0, 76, 0, 74, 0, 71, 0, 0, 0, 76, 0, 0, 79, 0, 0, 83, 0, 81, 0, 79, 0, 78, 0, 74, 0,
    72, 0, 0, 76, 0, 0, 79, 0, 78, 0, 76, 0, 74, 0, 0, 0, 74, 0, 0, 78, 0, 0, 81, 0, 78, 0, 74, 0, 69, 0, 71, 0],
  bos: [74, 0, 0, 0, 0, 0, 75, 74, 0, 0, 72, 0, 69, 0, 0, 0, 0, 0, 0, 0, 74, 0, 77, 0, 75, 0, 0, 0, 74, 0, 0, 0,
    75, 0, 0, 0, 0, 0, 79, 78, 0, 0, 75, 0, 72, 0, 0, 0, 74, 0, 69, 0, 65, 0, 69, 0, 74, 0, 0, 0, 0, 0, 0, 0],
};
const ARP_MENU = [0, -1, 1, -1, 2, -1, 3, -1, 2, -1, 1, -1, 3, -1, 2, -1];

export class Bunyi {
  constructor() { this.ctx = null; this.bisu = false; this.mahu = null; this.lagu = null; this.lepas = {}; this.jam = null; this.kira = 0; this.lebih = 1; }

  mula() {
    try {
      if (!this.ctx) {
        const A = globalThis.AudioContext || globalThis.webkitAudioContext; if (!A) return;
        const c = new A({ latencyHint: 'interactive' });
        const G = v => { const g = c.createGain(); g.gain.value = v; return g; };
        this.induk = G(this.bisu ? 0 : 0.85);
        const k = c.createDynamicsCompressor();
        k.threshold.value = -16; k.knee.value = 14; k.ratio.value = 5; k.attack.value = 0.004; k.release.value = 0.16;
        this.sfx = G(0.8); this.mus = G(0.22);
        this.sfx.connect(k); this.mus.connect(k); k.connect(this.induk); this.induk.connect(c.destination);
        // gema pendek untuk muzik dan loceng
        this.gema = G(0.32); const l = c.createDelay(1), b = G(0.34), f = c.createBiquadFilter();
        l.delayTime.value = 0.27; f.type = 'lowpass'; f.frequency.value = 2600;
        this.gema.connect(l); l.connect(f); f.connect(b); b.connect(l); f.connect(k);
        const n = c.createBuffer(1, c.sampleRate, c.sampleRate), d = n.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        this.desir = n; this.ctx = c;
      }
      if (!this.bisu) this._sambung();
      if (this.mahu && !this.lagu) this._mulaLagu(this.mahu);
    } catch { /* tiada bunyi, permainan tetap jalan */ }
  }
  _sambung() { if (this.ctx.state !== 'running') this.ctx.resume?.()?.catch?.(() => {}); }

  senyap(on) {
    this.bisu = !!on;
    const c = this.ctx; if (!c) return;
    try {
      this.induk.gain.cancelScheduledValues(c.currentTime);
      this.induk.gain.setValueAtTime(on ? 0 : 0.85, c.currentTime);
      if (on) c.suspend?.()?.catch?.(() => {}); else this._sambung();
    } catch { /* abaikan */ }
  }

  /* ---------- blok sintesis ---------- */
  // Nada dengan luncuran frekuensi f0->f1, sampul pantas dan penapis pilihan.
  _nada(t, f0, f1, dur, g, { tipe = 'sine', serang = 0.004, tapis = 0, tapis1 = 0, q = 1, ke = this.sfx, gema = false, detune = 0 } = {}) {
    const c = this.ctx, o = c.createOscillator(), a = c.createGain(); if (ke === this.sfx) g *= this.lebih;
    o.type = tipe; o.detune.value = detune; o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur * 0.9);
    a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(g, t + serang); a.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, serang + 0.01));
    let h = o;
    if (tapis) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = q; f.frequency.setValueAtTime(tapis, t); f.frequency.exponentialRampToValueAtTime(tapis1 || tapis, t + dur); o.connect(f); h = f; }
    h.connect(a); a.connect(ke); if (gema) a.connect(this.gema);
    o.start(t); o.stop(t + dur + 0.03);
  }
  _desir(t, dur, g, { tipe = 'lowpass', f0 = 1000, f1 = f0, q = 0.8, serang = 0.002, ke = this.sfx } = {}) {
    if (ke === this.sfx) g *= this.lebih;
    const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain();
    s.buffer = this.desir; s.loop = true; f.type = tipe; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    a.gain.setValueAtTime(0.0001, t); a.gain.exponentialRampToValueAtTime(g, t + serang); a.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(a); a.connect(ke); s.start(t, Math.random() * 0.9); s.stop(t + dur + 0.03);
  }

  main(nama) {
    const c = this.ctx; if (!c || this.bisu) return;
    if (c.state !== 'running' && c.currentTime > 0) return;
    const t = c.currentTime + 0.005;
    if (t - (this.lepas[nama] ?? -9) < (SELA[nama] ?? 0.05)) return;
    const p = 1 + (Math.random() - 0.5) * 0.08;   // variasi pic
    try { if (KAMUS[nama]) { this.lebih = LEBIH[nama] ?? 1; KAMUS[nama](this, t, p); this.lepas[nama] = t; } } catch { /* abaikan */ }
  }

  /* ---------- muzik ---------- */
  muzik(id) {
    id = LAGU[id] ? id : null;
    if (id === this.mahu && (!id || this.lagu)) return;
    this.mahu = id;
    if (!this.ctx) return;
    try { this._henti(); if (id) this._mulaLagu(id); } catch { /* abaikan */ }
  }
  _henti() {
    clearInterval(this.jam); this.jam = null;
    const l = this.lagu; this.lagu = null; if (!l) return;
    const t = this.ctx.currentTime, g = l.g;
    g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(l.kuat, t); g.gain.linearRampToValueAtTime(0, t + 0.25);
    setTimeout(() => g.disconnect(), 700);
  }
  _mulaLagu(id) {
    const c = this.ctx, L = LAGU[id], g = c.createGain(); g.connect(this.mus);
    g.gain.value = L.kuat;
    this.lagu = { id, L, g, kuat: L.kuat, langkah: 0, t: c.currentTime + 0.12, s: 60 / L.bpm / 4 };
    clearInterval(this.jam); this.jam = setInterval(() => this._jadual(), 40);
    this._jadual();
  }
  // Jadual ke hadapan: nota diletak tepat pada jam audio, bukan pada pemasa JS.
  _jadual(depan = 0.18) {
    const l = this.lagu, c = this.ctx; if (!l || !c) return;
    try {
      if (l.t < c.currentTime - 0.3) l.t = c.currentTime + 0.05;   // tertinggal: langkau, jangan kejar
      while (l.t < c.currentTime + depan) { NOTA[l.id](this, l, l.t, l.langkah); l.t += l.s; l.langkah = (l.langkah + 1) % 256; }
    } catch { this._henti(); }
  }
  _gendang(ke, t, g = 0.9) { this._nada(t, 150, 44, 0.22, g, { ke, serang: 0.002 }); this._desir(t, 0.02, g * 0.25, { f0: 3000, ke }); }
  _snare(ke, t, g = 0.4) { this._desir(t, 0.16, g, { tipe: 'bandpass', f0: 2200, f1: 1500, q: 0.6, ke }); this._nada(t, 210, 150, 0.1, g * 0.6, { tipe: 'triangle', ke }); }
  _hat(ke, t, g = 0.12, d = 0.04) { this._desir(t, d, g, { tipe: 'highpass', f0: 7800, ke }); }
}

const NOTA = {
  menu(B, l, t, n) {
    const ke = l.g, i = n % 16, bar = (n >> 4) % 8, A = l.L.akor[bar], s = l.s;
    if (!i) {
      for (const m of A) for (const d of [-7, 7]) B._nada(t, nota(m), nota(m), s * 17, 0.075, { tipe: 'sawtooth', serang: s * 5, tapis: 420, tapis1: 900, ke, detune: d });
      B._nada(t, nota(A[0] - 12), nota(A[0] - 12), s * 14, 0.34, { ke, serang: 0.05 });
    }
    const a = ARP_MENU[i];
    if (a >= 0) B._nada(t, nota(A[a] + 12), nota(A[a] + 12), 0.5, i % 4 ? 0.13 : 0.18, { tipe: 'triangle', ke, gema: true });
    if (n >= 128 && (i === 0 || i === 6 || i === 12)) { const m = A[(i / 6 + bar) % 4] + 24; B._nada(t, nota(m), nota(m), 0.9, 0.1, { ke, gema: true, serang: 0.01 }); }
    if (i === 0 || i === 10) B._gendang(ke, t, 0.28);
    if (i % 4 === 2) B._hat(ke, t, 0.04);
  },
  arena(B, l, t, n) {
    const ke = l.g, i = n % 16, bar = (n >> 4) % 8, A = l.L.akor[bar], b2 = n >= 128;
    if (i % 4 === 0) B._gendang(ke, t, 0.8);
    if (i === 4 || i === 12) B._snare(ke, t, 0.42);
    if (bar === 7 && i > 11) B._snare(ke, t, 0.12 + (i - 11) * 0.06);
    B._hat(ke, t, i % 4 === 2 ? 0.16 : 0.05, i % 4 === 2 ? 0.09 : 0.03);
    if (i % 2 === 0 || i === 7 || i === 15) {
      const m = A[0] + (i === 6 || i === 14 ? 12 : 0);
      B._nada(t, nota(m), nota(m), l.s * 1.7, 0.34, { tipe: 'sawtooth', tapis: i % 8 ? 700 : 1300, tapis1: 160, q: 5, ke });
      B._nada(t, nota(m - 12), nota(m - 12), l.s * 1.6, 0.26, { ke });
    }
    if (i === 3 || i === 6 || i === 11 || i === 14) for (const m of A.slice(1)) B._nada(t, nota(m), nota(m), 0.14, 0.09, { tipe: 'sawtooth', tapis: 2400, tapis1: 600, ke, gema: true });
    const m = MELODI.arena[n % 64];
    if (m && (b2 || bar >= 4)) for (const d of [-6, 6]) B._nada(t, nota(m), nota(m), 0.24, 0.085, { tipe: 'square', tapis: 3200, tapis1: 900, ke, detune: d, gema: true });
    if (!b2 && bar < 4) { const q = A[1 + n % 3] + 12; B._nada(t, nota(q), nota(q), 0.1, 0.05, { tipe: 'square', tapis: 1800, ke, gema: true }); }
  },
  bos(B, l, t, n) {
    const ke = l.g, i = n % 16, bar = (n >> 4) % 8, A = l.L.akor[bar], b2 = n >= 128;
    if (i === 0 || i === 6 || i === 8 || (b2 && i === 14) || i === 3) B._gendang(ke, t, i % 8 ? 0.6 : 0.95);
    if (i === 4 || i === 12) B._snare(ke, t, 0.5);
    if (i > 9 && bar % 4 === 3) B._nada(t, 190 - (i - 10) * 17, 60, 0.18, 0.5, { ke });
    if (i % 2 === 0) B._hat(ke, t, 0.1);
    const o = [0, 0, 12, 0, 0, 1, 0, 12, 0, 0, 12, 0, 3, 0, 1, 0][i];
    B._nada(t, nota(A[0] + o), nota(A[0] + o), l.s * 1.3, 0.32, { tipe: 'sawtooth', tapis: 500 + 500 * Math.sin((n % 64) / 64 * Math.PI), tapis1: 150, q: 7, ke });
    if (i % 4 === 0) B._nada(t, nota(A[0] - 12), nota(A[0] - 12), l.s * 3.6, 0.26, { ke });
    if (i === 0 || (b2 && i === 10)) for (const m of A.slice(1)) for (const d of [-9, 9]) B._nada(t, nota(m), nota(m), i ? 0.2 : 0.7, 0.085, { tipe: 'sawtooth', tapis: 2200, tapis1: 350, ke, detune: d });
    const m = MELODI.bos[n % 64];
    if (m && (b2 || bar >= 4)) for (const d of [-8, 8]) B._nada(t, nota(m), nota(m), 0.3, 0.085, { tipe: 'sawtooth', tapis: 3000, tapis1: 800, ke, detune: d, gema: true });
  },
};

const lagu = (B, t, a, s, o, g = 0.2, d = 0.3) => a.forEach((m, i) => m && B._nada(t + i * s, nota(m), nota(m), d, g, o));
const KAMUS = {
  klik(B, t, p) { B._nada(t, 900 * p, 1500 * p, 0.05, 0.2, { tipe: 'triangle' }); B._desir(t, 0.015, 0.12, { tipe: 'highpass', f0: 4000 }); },
  laser(B, t, p) {
    B._nada(t, 1700 * p, 260, 0.13, 0.17, { tipe: 'sawtooth', tapis: 5200, tapis1: 900, q: 3 });
    B._nada(t, 850 * p, 140, 0.11, 0.2, { tipe: 'triangle' }); B._desir(t, 0.035, 0.18, { tipe: 'bandpass', f0: 3600, f1: 1800 });
  },
  laserKuat(B, t, p) {
    B._nada(t, 160, 48, 0.42, 0.75, {}); B._desir(t, 0.07, 0.5, { f0: 6000, f1: 900 });
    for (const d of [-14, 0, 14]) B._nada(t, 1250 * p, 130, 0.44, 0.17, { tipe: 'sawtooth', tapis: 7000, tapis1: 420, q: 4, detune: d });
    B._nada(t + 0.02, 2600 * p, 700, 0.3, 0.07, { tipe: 'square', tapis: 6000, tapis1: 1500 });
    B._desir(t + 0.03, 0.42, 0.2, { tipe: 'bandpass', f0: 2800, f1: 500, q: 1.4 });
  },
  betul(B, t) { lagu(B, t, [76, 83], 0.075, { tipe: 'triangle', gema: true }, 0.3, 0.3); lagu(B, t, [88, 95], 0.075, { gema: true }, 0.1, 0.36); },
  salah(B, t) { for (const [i, m] of [[0, 55], [1, 49]]) for (const d of [-12, 12]) B._nada(t + i * 0.13, nota(m), nota(m) * 0.96, 0.22, 0.16, { tipe: 'square', tapis: 1400, tapis1: 400, detune: d }); },
  letupan(B, t, p) {
    B._desir(t, 0.05, 0.6, { f0: 8000, f1: 2500 }); B._desir(t, 0.75, 0.75, { f0: 1900 * p, f1: 70 });
    B._nada(t, 125 * p, 30, 0.55, 0.95, { serang: 0.003 }); B._desir(t + 0.12, 0.5, 0.11, { tipe: 'bandpass', f0: 3200, f1: 900, q: 2 });
  },
  kena(B, t, p) { B._nada(t, 230 * p, 62, 0.2, 0.6, { tipe: 'triangle' }); B._desir(t, 0.1, 0.45, { tipe: 'bandpass', f0: 1500, f1: 500, q: 1 }); B._nada(t, 620 * p, 410, 0.16, 0.09, { tipe: 'square', tapis: 2400 }); },
  lompat(B, t, p) { B._nada(t, 240 * p, 620 * p, 0.17, 0.26, { tipe: 'triangle', serang: 0.01 }); B._desir(t, 0.16, 0.13, { tipe: 'bandpass', f0: 700, f1: 2200 }); },
  dash(B, t, p) { B._desir(t, 0.28, 0.5, { tipe: 'bandpass', f0: 500 * p, f1: 3800, q: 1.6, serang: 0.05 }); B._nada(t, 130, 420 * p, 0.22, 0.16, { tipe: 'sawtooth', tapis: 900, tapis1: 2200, serang: 0.02 }); },
  kristal(B, t) { lagu(B, t, [84, 88, 91, 96], 0.045, { gema: true, tipe: 'triangle' }, 0.17, 0.32); },
  syiling(B, t) {   // pic menaik bila dikutip berturut-turut
    B.kira = t - (B.lepas.syiling ?? -9) < 0.35 ? Math.min(7, B.kira + 1) : 0;
    const m = 83 + [0, 2, 4, 5, 7, 9, 11, 12][B.kira];
    B._nada(t, nota(m), nota(m), 0.06, 0.1, { tipe: 'square', tapis: 5000 }); B._nada(t + 0.05, nota(m + 5), nota(m + 5), 0.2, 0.11, { tipe: 'square', tapis: 5000, tapis1: 1500 });
  },
  naikTaraf(B, t) { lagu(B, t, [64, 68, 71, 76, 80, 83], 0.06, { tipe: 'sawtooth', tapis: 3600, tapis1: 900, gema: true }, 0.16, 0.34); B._nada(t, 110, 880, 0.4, 0.13, { tipe: 'triangle', serang: 0.1 }); B._desir(t + 0.34, 0.45, 0.1, { tipe: 'highpass', f0: 6000 }); },
  gelombang(B, t) { for (const [i, m] of [[0, 52], [0.16, 52], [0.32, 59]]) for (const d of [-8, 8]) B._nada(t + i, nota(m), nota(m), i > 0.3 ? 0.6 : 0.15, 0.19, { tipe: 'sawtooth', tapis: 2600, tapis1: 500, detune: d, gema: true }); B._nada(t + 0.32, 90, 40, 0.5, 0.6, {}); },
  amaran(B, t) { for (const i of [0, 0.13]) B._nada(t + i, 740, 700, 0.09, 0.19, { tipe: 'square', tapis: 2600 }); },
  hentak(B, t, p) { B._nada(t, 105 * p, 28, 0.6, 1, { serang: 0.002 }); B._desir(t, 0.3, 0.65, { f0: 1100, f1: 80 }); B._nada(t, 330 * p, 90, 0.18, 0.16, { tipe: 'square', tapis: 1500, tapis1: 200 }); },
  menang(B, t) {
    lagu(B, t, [67, 72, 76, 79, 0, 76, 79], 0.12, { tipe: 'square', tapis: 3400, tapis1: 1200, gema: true }, 0.15, 0.24);
    for (const m of [60, 64, 67, 72, 84]) B._nada(t + 0.86, nota(m), nota(m), 1.3, 0.13, { tipe: 'sawtooth', tapis: 3200, tapis1: 500, serang: 0.015, gema: true });
    for (const i of [0, 0.36, 0.86]) B._gendang(B.sfx, t + i, 0.5);
  },
  kalah(B, t) {
    lagu(B, t, [67, 63, 60, 56], 0.21, { tipe: 'triangle', gema: true }, 0.27, 0.4);
    for (const m of [43, 51, 55]) B._nada(t + 0.84, nota(m), nota(m) * 0.97, 1.3, 0.16, { tipe: 'sawtooth', tapis: 1100, tapis1: 180, serang: 0.03 });
  },
};
export const NAMA_BUNYI = Object.keys(KAMUS);
