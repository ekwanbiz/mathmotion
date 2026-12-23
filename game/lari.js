'use strict';
/* =================== LARI PECUT · JALAN KAMPUNG ===================
   Lari bebas dilihat dari belakang pelari: kutip syiling, elak halangan. Setiap ~15 saat soalan muncul;
   empat gerbang jawapan datang dan murid masuk gerbang yang betul.
   Dunia: X = kedudukan melintang (1 = satu lorong), d = jarak di hadapan pelari. Lukisan dalam lari-seni.js. */
const LR_HOR = 304, LR_PY = 628, LR_LW = 192, LR_D = 3.2, LR_JAUH = 78;      // ufuk, tapak pelari, lebar lorong (px), kamera, jarak nampak
const LR_V0 = 9, LR_VMAX = 23, LR_ACC = .085, LR_LOR = [-1.5, -.5, .5, 1.5];
const LR_WARNA = [0x38BDF8, 0xFBBF24, 0xA78BFA, 0xF472B6], LR_CSS = ['#38BDF8', '#FBBF24', '#A78BFA', '#F472B6'];
const LR_FON = '"Space Grotesk", sans-serif';
const lrCampur = (a, b, t) => { const k = s => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t) << s; return k(16) | k(8) | k(0); };

class LariScene extends Phaser.Scene {
  constructor() { super('lari'); }
  create() {
    TMG.scene = this;
    Object.assign(this, { v: LR_V0, pecut: 0, mT: 0, lane: 1, px: LR_LOR[1], cam: 0, tinggi: 0, lompatT: -1, fasa: 0, sendeng: 0, kebal: 0, jarak: 0, seterus: 26, bend: 0, senja: 0, gate: null, tungguSoalan: false, obj: [], hias: [], zarah: [] });
    this.r = TMG.RES || 1;
    this.cameras.main.setOrigin(0, 0).setZoom(this.r);
    this.tekstur();
    /* langit: pagi, dan senja yang muncul perlahan-lahan ikut bilangan soalan */
    this.add.image(-40, -20, 'lr-pagi').setOrigin(0).setDisplaySize(1360, 350);
    this.langitS = this.add.image(-40, -20, 'lr-senja').setOrigin(0).setDisplaySize(1360, 350).setAlpha(0);
    this.suria = this.add.image(905, 176, 'lr-suria').setDisplaySize(420, 420);
    this.awan = [['awanA', 210, 132, .8], ['awanB', 700, 96, .75], ['awanA', 1130, 178, .55], ['awanB', 420, 214, .5]].map(([k, x, y, s]) => this.gbr(k, x, y, s).setAlpha(.92));
    this.jauh = [['gunungA', LR_HOR + 6, .16], ['gunungB', LR_HOR + 5, .3], ['hutan', LR_HOR + 9, .55]].map(([k, y, p]) => { const g = this.gbr(k, 640, y, 1).setOrigin(.5, 1); g.par = p; return g; });
    this.tanah = this.add.graphics();
    this.kabus = this.add.image(640, LR_HOR - 26, 'lr-kabus').setOrigin(.5, 0).setDisplaySize(1360, 120).setDepth(1);
    this.garis = this.add.graphics().setDepth(1900);
    /* pelari */
    this.bayang = this.add.ellipse(0, 0, 118, 26, 0x0B1220, .3).setDepth(998);
    this.pelari = this.binaPelari().setDepth(1000);
    /* cahaya senja di atas segala-galanya */
    this.warnaS = this.add.rectangle(640, 360, 1360, 780, 0xFF9A5C).setBlendMode(Phaser.BlendModes.MULTIPLY).setAlpha(0).setDepth(1950);
    for (let d = 4; d < LR_JAUH; d += 3.1) this.tambahHias(d);
    if (!TMG.demo) { this.kawalan(); this.jadualSoalan(TMG.SELANG * .6); }
    lrKad.tutup();
    this.lukis(0);
  }
  gbr(k, x, y, s) { const g = this.add.image(x, y, 'lr-' + k); g.nk = k; g.asas = 1 / LR_KANVAS[k][1]; g.setScale(g.asas * s); return g; }
  tekstur() {
    if (this.textures.exists('lr-pagi')) return;
    Object.entries(LR_KANVAS).forEach(([k, [c, z]]) => { this.textures.addCanvas('lr-' + k, c);
      /* versi kecil untuk objek yang jauh: lebih licin dan lebih ringan (LR_KECIL = 1/4 saiz) */
      if (z === 2) { const h = document.createElement('canvas'), q = document.createElement('canvas'); h.width = c.width / 2; h.height = c.height / 2; h.getContext('2d').drawImage(c, 0, 0, h.width, h.height); q.width = Math.ceil(c.width / 4); q.height = Math.ceil(c.height / 4); q.getContext('2d').drawImage(h, 0, 0, q.width, q.height); this.textures.addCanvas('lr-' + k + '-k', q); } });
    const buat = (k, w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); this.textures.addCanvas(k, c); };
    const tegak = st => (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); st.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, w, h); };
    buat('lr-pagi', 8, 330, tegak([[0, '#3E9FE0'], [.5, '#8FCDEF'], [.86, '#E3F2EC'], [1, '#FFF0CF']]));
    buat('lr-senja', 8, 330, tegak([[0, '#3B3478'], [.42, '#B4508A'], [.74, '#F9865A'], [1, '#FFD27A']]));
    buat('lr-kabus', 8, 120, tegak([[0, 'rgba(255,246,222,0)'], [.3, 'rgba(255,246,222,.75)'], [1, 'rgba(255,246,222,0)']]));
    buat('lr-suria', 256, 256, (x, w) => { const g = x.createRadialGradient(128, 128, 8, 128, 128, 128); g.addColorStop(0, '#FFFDF0'); g.addColorStop(.24, '#FFF1B8'); g.addColorStop(.27, 'rgba(255,236,160,.5)'); g.addColorStop(1, 'rgba(255,236,160,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
    /* gerbang jawapan: tiang, papan dan tirai cahaya; warna diberi melalui tint */
    buat('lr-gerbang', 384, 640, (x) => {
      x.scale(2, 2); const rr = (a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
      let g = x.createLinearGradient(0, 110, 0, 320); g.addColorStop(0, 'rgba(255,255,255,.62)'); g.addColorStop(1, 'rgba(255,255,255,.12)'); x.fillStyle = g; x.fillRect(16, 104, 160, 216);
      x.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 5; i++) x.fillRect(28 + i * 33, 104, 5, 216);
      g = x.createLinearGradient(4, 0, 20, 0); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#A9A9A9'); x.fillStyle = g; rr(4, 60, 15, 260, 5); g = x.createLinearGradient(173, 0, 189, 0); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#A9A9A9'); x.fillStyle = g; rr(173, 60, 15, 260, 5);
      x.fillStyle = '#8A8A8A'; rr(0, 8, 192, 104, 18); x.fillStyle = '#FFFFFF'; rr(0, 2, 192, 104, 18);
    });
    buat('lr-papan', 344, 176, (x) => { x.scale(2, 2); x.fillStyle = '#0F1B33'; x.beginPath(); x.roundRect(0, 0, 172, 88, 12); x.fill(); x.fillStyle = 'rgba(255,255,255,.07)'; x.beginPath(); x.roundRect(0, 0, 172, 40, 12); x.fill(); });
    buat('lr-kilau', 64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,240,170,.7)'); g.addColorStop(1, 'rgba(255,230,120,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  }
  /* ---------- pelari: anggota berasingan, digerakkan ikut fasa larian ---------- */
  binaPelari() {
    const im = (k, x, y, ox, oy) => { const g = this.add.image(x, y, 'lr-' + k).setOrigin(ox, oy).setScale(1 / LR_KANVAS[k][1]); g.s0 = g.scaleX; return g; };
    const kaki = s => { const c = this.add.container(s * 19, -92); c.peha = im('peha', 0, 0, .5, .05); c.betis = im('betis', 0, 44, .5, .05); c.tumit = im('tumit', 0, 92, .5, .85); c.tapak = im('tapak', 0, 92, .5, .15); c.add([c.betis, c.tumit, c.peha, c.tapak]); return c; };
    const tangan = s => { const c = this.add.container(s * 41, -174); c.g = im('lengan', 0, 0, .5, .1); c.g.setFlipX(s > 0); c.add(c.g); return c; };
    const P = this.add.container(640, LR_PY), T = this.add.container(0, 0);
    this.kk = [kaki(-1), kaki(1)]; this.tg = [tangan(-1), tangan(1)];
    this.kepala = im('kepala', 0, -182, .5, .92); this.beg = im('beg', 0, -188, .5, 0);
    T.add([...this.tg, im('badan', 0, -190, .5, 0), this.beg, this.kepala]);
    P.add([...this.kk, T]); P.T = T; return P;
  }
  gerakPelari(dt) {
    const P = this.pelari, udara = this.lompatT >= 0;
    this.fasa += dt * (8.6 + this.v * .28) * (udara ? .25 : 1);
    this.kk.forEach((c, i) => {
      const f = Math.sin(this.fasa + i * Math.PI), a = udara ? (i ? .85 : .55) : Math.max(0, f), maju = udara ? 0 : Math.max(0, -f);
      c.y = -92 - maju * 7; c.peha.scaleY = c.peha.s0 * (1 - .12 * a - .2 * maju); const lutut = 46 * (1 - .12 * a - .2 * maju);
      c.betis.y = lutut; c.betis.scaleY = c.betis.s0 * (1 - .74 * a - .1 * maju); const kakiY = lutut + 48 * (1 - .74 * a - .1 * maju);
      c.tumit.y = kakiY + 3; c.tapak.y = kakiY - 8; c.tapak.setVisible(a > .3); c.tumit.setVisible(a <= .3); c.tapak.scaleY = c.tapak.s0 * (.55 + .5 * a); c.x = (i ? 1 : -1) * (19 - a * 3);
    });
    this.tg.forEach((c, i) => {
      const s = i ? 1 : -1, f = udara ? -1 : Math.sin(this.fasa + (i ? 0 : Math.PI));
      c.angle = udara ? s * -128 : s * (-16 - 10 * f); c.g.scaleY = c.g.s0 * (udara ? .95 : .84 + .16 * f); c.y = -174 - (udara ? 0 : f * 3);
    });
    const e = Math.abs(Math.cos(this.fasa)); P.T.y = udara ? -4 : -e * 7; P.T.angle = udara ? 0 : Math.sin(this.fasa) * 2.2; this.beg.y = -188 + (udara ? -5 : (1 - e) * 4); this.kepala.y = -182 + (udara ? 0 : (1 - e) * 2);
    if (!udara && !TMG.over && Math.floor(this.fasa / Math.PI) !== this.langkah) { this.langkah = Math.floor(this.fasa / Math.PI); this.debu(this.langkah % 2 ? -18 : 18); }
  }
  kawalan() {
    const k = this.input.keyboard;
    ['LEFT', 'A'].forEach(n => k.on('keydown-' + n, () => this.tukar(-1))); ['RIGHT', 'D'].forEach(n => k.on('keydown-' + n, () => this.tukar(1)));
    ['SPACE', 'UP', 'W'].forEach(n => k.on('keydown-' + n, () => this.lompat()));
    let s = null; // leret: bertindak sebaik sahaja jari bergerak cukup jauh, tanpa menunggu jari diangkat
    this.input.on('pointerdown', p => { s = { x: p.x, y: p.y, t: p.downTime, guna: false }; });
    this.input.on('pointermove', p => { if (!s || s.guna || !p.isDown) return; const dx = p.x - s.x, dy = p.y - s.y, had = 46 * this.r; if (Math.abs(dx) > had && Math.abs(dx) > Math.abs(dy)) { s.guna = true; this.tukar(dx < 0 ? -1 : 1); } else if (dy < -had) { s.guna = true; this.lompat(); } });
    this.input.on('pointerup', p => { if (s && !s.guna && p.upTime - s.t < 300) this.lompat(); s = null; });
  }
  tukar(a) { if (TMG.over || TMG.demo) return; const n = Phaser.Math.Clamp(this.lane + a, 0, 3); if (n === this.lane) return; this.lane = n; lrKad.pilih(n); }
  lompat() { if (this.lompatT >= 0 || TMG.over || TMG.demo) return; this.lompatT = 0; this.lompatLama = Math.max(.46, .66 - (this.v - LR_V0) * .013); TMG.bunyi('tap'); }

  /* ---------- unjuran perspektif ---------- */
  s(d) { return LR_D / (LR_D + d); }
  bx(s) { const q = Math.max(0, 1 - s); return this.bend * q * q * 210; }
  X(x, s) { return 640 + (x - this.cam) * LR_LW * s + this.bx(s); }
  Y(s) { return LR_HOR + (LR_PY - LR_HOR) * s; }

  /* ---------- hiasan tepi jalan ---------- */
  tambahHias(d) {
    this.sisi = -(this.sisi || 1); const s = this.sisi, A = Phaser.Utils.Array.GetRandom, dekat = A(['kelapa', 'pisang', 'semak', 'semak', 'lampu', 'kelapa', 'tanda', 'gerai']), n = this.bilHias = (this.bilHias || 0) + 1;
    const letak = (k, x, skala, flip) => { const g = this.gbr(k, 0, 0, 1).setOrigin(.5, .985).setVisible(false); g.wx = x; g.d = d; g.sk = skala; if (flip) g.setFlipX(true); this.hias.push(g); };
    if (n % 5 < 2) letak(A(['rumahA', 'rumahB', 'rumahA']), s * Phaser.Math.FloatBetween(5.3, 6.4), 1.5, s > 0);
    else { const k = n % 9 === 4 ? 'gerai' : dekat === 'gerai' ? 'kelapa' : dekat; letak(k, s * { kelapa: 3.5, pisang: 3.5, semak: 3.05, lampu: 2.62, tanda: 2.75, gerai: 3.75 }[k] + (k === 'lampu' || k === 'tanda' ? 0 : s * Math.random() * .7), { kelapa: 1.25, pisang: 1.15, semak: .9, lampu: 1.15, tanda: .95, gerai: 1.1 }[k], k === 'lampu' ? s > 0 : Math.random() < .5); if (k !== 'gerai') letak('kelapa', s * Phaser.Math.FloatBetween(6, 10), 1.35, Math.random() < .5); }
    letak('rumput', -s * Phaser.Math.FloatBetween(2.45, 3.4), .9, Math.random() < .5);
  }
  tanahLukis() {
    const g = this.tanah, L = 3, o = this.jarak % (L * 2); g.clear();
    const jalur = []; for (let d = -.92; d < LR_JAUH + 20; d += d < 8 ? 1 : d < 30 ? 2 : 4) jalur.push(d);
    /* sempadan jalur dijajarkan dengan pergerakan supaya tanah nampak bergerak */
    const tepi = []; for (let d = -o; d < LR_JAUH + 20; d += L) if (d > -.9) tepi.push(d);
    const D = [...jalur, ...tepi].sort((a, b) => a - b);
    const q = (x1, x2, s1, s2, c, a) => { const y1 = this.Y(s1), y2 = this.Y(s2), a1 = this.X(x1, s1), b1 = this.X(x2, s1), b2 = this.X(x2, s2), a2 = this.X(x1, s2); g.fillStyle(c, a == null ? 1 : a); g.fillTriangle(a1, y1, b1, y1, b2, y2); g.fillTriangle(a1, y1, b2, y2, a2, y2); };
    g.fillStyle(0xBFD9A0); g.fillRect(-40, LR_HOR, 1360, 30);
    for (let i = D.length - 2; i >= 0; i--) {
      const d1 = D[i], d2 = D[i + 1]; if (d2 - d1 < 1e-4) continue; const s1 = this.s(d1), s2 = this.s(d2) * .998, y1 = this.Y(s1), y2 = this.Y(s2), k = Phaser.Math.Clamp((d1 - 6) / 62, 0, 1) ** .8, ganjil = Math.floor((d1 + o + 1e-3) / L) & 1;
      const w = (a, b) => lrCampur(ganjil ? a : b, 0xE6E8CF, k * .72);
      g.fillStyle(w(0x6DBB57, 0x63B04F)); g.fillRect(-40, y2, 1360, y1 - y2 + 1);
      q(-13, -7.6, s1, s2, w(0x9CCB4E, 0x8EC046)); q(7.6, 13, s1, s2, w(0x9CCB4E, 0x8EC046));
      q(-2.5, 2.5, s1, s2, w(0xD9B981, 0xCFAE75)); q(-2.18, 2.18, s1, s2, w(0x5A6070, 0x545A6A));
      q(-2.1, -2.04, s1, s2, w(0xF4F6FA, 0xF4F6FA)); q(2.04, 2.1, s1, s2, w(0xF4F6FA, 0xF4F6FA));
      if (ganjil && d1 < 60) [-1, 0, 1].forEach(x => q(x - .025, x + .025, s1, s2, lrCampur(0xFDE68A, 0xE6E8CF, k * .6)));
    }
    if (this.gate && !TMG.over) { const x = this.px; for (let d = -.9; d < 9; d += .9) q(x - .46, x + .46, this.s(d), this.s(d + .9), LR_WARNA[this.lane], .42 * (1 - (d + .9) / 9.9)); } // cahaya lorong yang dipilih
  }

  /* ---------- soalan sekali-sekala ---------- */
  jadualSoalan(ms) {
    if (TMG.over || TMG.qn >= TMG.MAX) return;
    this.time.delayedCall(Math.max(0, ms - 1500), () => { if (!TMG.over) { this.tungguSoalan = true; TMG.amaran(); } });
    this.time.delayedCall(ms, () => this.soalanBaru());
  }
  soalanBaru() {
    if (TMG.over) return;
    const q = TMG.nextQ(); if (!q) return;
    /* jalan dikosongkan supaya murid boleh membaca; soalan panjang atau berajah dapat masa lebih */
    this.obj = this.obj.filter(o => { if (o.d < 9) return true; this.tweens.add({ targets: o, alpha: 0, duration: 260, onComplete: () => o.destroy() }); o.hilang = true; return false; });
    const saat = Math.min(9.5, 6 + TMG.plain(q.html).length / 45 + (q.fig ? 1 : 0)), n = q.opts.length;
    const G = this.gate = { q, d: this.v * saat, pintu: [], peta: n === 2 ? [0, 0, 1, 1] : [0, 1, 2, 3].map(i => i < n ? i : -1) }; G.d0 = G.d;
    for (let i = 0; i < 4; i++) {
      const j = G.peta[i], c = this.add.container(0, 0).setVisible(false); c.wx = LR_LOR[i]; c.lor = i; c.j = j;
      if (j < 0) { const b = this.gbr('palang', 0, 0, 1).setOrigin(.5, 1); c.add(b); }
      else {
        const w = LR_WARNA[i], t = this.add.text(0, -262, q.opts[j], { fontFamily: LR_FON, fontSize: '54px', fontStyle: '700', color: '#FFFFFF' }).setOrigin(.5).setResolution(this.r);
        t.setScale(Math.min(1, 152 / t.width)); c.add([this.add.image(0, 0, 'lr-gerbang').setOrigin(.5, 1).setScale(.5).setTint(w), this.add.image(0, -266, 'lr-papan').setScale(.5), t]); c.teks = t;
      }
      G.pintu.push(c);
    }
    lrKad.buka(q.opts, G.peta, this.lane);
  }
  nilai() {
    const G = this.gate, L = this.lane, ok = G.peta[L] === G.q.c, sebelum = TMG.skor; this.gate = null; this.tungguSoalan = false;
    const end = ok ? TMG.betul() : TMG.salah(), x = this.X(LR_LOR[L], 1);
    lrKad.keputusan(L, G.q.c, G.peta, ok);
    G.pintu.forEach(c => { c.lepas = true; this.tweens.add({ targets: c, alpha: 0, duration: c.lor === L ? 200 : 320, onComplete: () => c.destroy() }); });
    this.seterus = this.jarak + this.v * 1.2;
    if (ok) {
      this.konfeti(x, 430); this.timbul('+' + (TMG.skor - sebelum), x, 330, '#FFFFFF', 58); if (TMG.combo > 1) this.timbul('Kombo ×' + TMG.combo, x, 392, '#FDE68A', 34);
      this.pecut = 1.5; this.kilat(0xFFFFFF, .3);
    } else { this.cameras.main.shake(260, .008); this.kilat(0xDC2626, .3); this.kelip(); }
    if (!end) { this.time.delayedCall(ok ? 1300 : 2400, () => { lrKad.tutup(); if (!TMG.over && !this.gate && !this.tungguSoalan) TMG.rehat(); }); this.jadualSoalan(TMG.SELANG); }
  }

  /* ---------- kesan ---------- */
  timbul(txt, x, y, warna, saiz) {
    const t = this.add.text(x, y, txt, { fontFamily: LR_FON, fontSize: saiz + 'px', fontStyle: '700', color: warna, stroke: '#0B1220', strokeThickness: saiz / 6 }).setOrigin(.5).setDepth(1960).setScale(.4).setResolution(this.r);
    this.tweens.add({ targets: t, scale: 1, duration: 200, ease: 'Back.easeOut' }); this.tweens.add({ targets: t, y: y - 70, alpha: 0, delay: 520, duration: 480, ease: 'Quad.easeIn', onComplete: () => t.destroy() });
  }
  konfeti(x, y) {
    for (let i = 0; i < 46; i++) { const r = this.add.rectangle(x, y, Phaser.Math.Between(8, 15), Phaser.Math.Between(6, 10), Phaser.Utils.Array.GetRandom([...LR_WARNA, 0x34D399, 0xFFFFFF])).setDepth(1955), a = Math.random() * Math.PI * 2, v = Phaser.Math.Between(160, 620);
      this.zarah.push({ r, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 260, g: 980, w: Phaser.Math.Between(-600, 600), t: Phaser.Math.FloatBetween(.8, 1.3), T: 1.3 }); }
  }
  percik(x, y) { for (let i = 0; i < 7; i++) { const r = this.add.image(x, y, 'lr-kilau').setScale(Phaser.Math.FloatBetween(.25, .6)).setDepth(1100).setBlendMode(Phaser.BlendModes.ADD), a = Math.random() * Math.PI * 2; this.zarah.push({ r, vx: Math.cos(a) * 190, vy: Math.sin(a) * 190 - 80, g: 260, w: 0, t: .38, T: .38 }); } }
  debu(dx) { if (this.zarah.length > 70) return; const r = this.add.ellipse(this.pelari.x + dx, LR_PY - 2, 15, 7, 0xF1E6CC, .4).setDepth(997); this.zarah.push({ r, vx: dx * 2, vy: 60 + this.v * 5, g: 0, w: 0, t: .34, T: .5, besar: 1.8, malap: .4 }); }
  kilat(c, a) { const k = this.add.rectangle(640, 360, 1360, 780, c, a).setDepth(1940); this.tweens.add({ targets: k, alpha: 0, duration: 320, onComplete: () => k.destroy() }); }
  kelip() { this.tweens.add({ targets: this.pelari, alpha: .35, duration: 90, yoyo: true, repeat: 4, onComplete: () => this.pelari.setAlpha(1) }); }

  /* ---------- syiling & halangan ---------- */
  spawn() {
    const t = Math.min(1, (this.v - LR_V0) / (LR_VMAX - LR_V0)), A = Phaser.Utils.Array, D = LR_JAUH - 4;
    this.seterus = this.jarak + Phaser.Math.FloatBetween(13, 19) + this.v * .32;
    if (Math.random() < .36 - t * .12) { const ln = Phaser.Math.Between(0, 3), n = Phaser.Math.Between(4, 7); for (let i = 0; i < n; i++) this.tambah('syiling', D + i * 1.7, ln, .34); return; }
    const nb = Math.random() < t * .8 ? (Math.random() < t * .5 ? 3 : 2) : 1, lor = A.Shuffle([0, 1, 2, 3]), kena = lor.slice(0, nb), bebas = lor.slice(nb);
    kena.forEach(l => { const k = A.GetRandom(['palang', 'tong', 'peti', 'palang', 'lembu']); this.tambah(k, D, l, 0); if (k === 'palang' && Math.random() < .6) [-2.4, -1.2, 0, 1.2, 2.4].forEach(e => this.tambah('syiling', D + e, l, 1.12 - e * e * .13)); });
    if (Math.random() < .5) { const l = A.GetRandom(bebas); for (let i = 0; i < 3; i++) this.tambah('syiling', D + i * 1.7, l, .34); }
  }
  tambah(k, d, ln, h) {
    const o = this.gbr(k, 0, 0, 1).setOrigin(.5, k === 'syiling' ? .5 : .97).setVisible(false); Object.assign(o, { k, d, lor: ln, wx: LR_LOR[ln], h, sk: { syiling: .92, palang: .98, tong: .95, peti: 1, lembu: .98 }[k], syil: k === 'syiling' });
    if (k !== 'syiling') { o.byg = this.add.ellipse(0, 0, o.width * o.asas * .92, 22, 0x0B1220, .28).setVisible(false); o.once('destroy', () => o.byg.destroy()); }
    this.obj.push(o);
  }
  letak(o, sk, h) { // tempatkan satu objek dunia di skrin
    const s = this.s(o.d), nampak = o.d < LR_JAUH && o.d > -1.15; o.setVisible(nampak); if (o.byg) o.byg.setVisible(nampak); if (!nampak) return s;
    o.setPosition(this.X(o.wx, s), this.Y(s) - (h || 0) * LR_LW * s); if (o.nk) { const kecil = sk * s * this.r < .5; if (kecil !== !!o.kecil) { o.kecil = kecil; o.setTexture('lr-' + o.nk + (kecil ? '-k' : '')); o.asas = kecil ? 2 : .5; } }
    o.setScale((o.asas || 1) * sk * s); o.setDepth(s * 999 + (o.d < 0 ? 5 : 0));
    if (!o.hilang && !o.lepas) o.setAlpha(Phaser.Math.Clamp((LR_JAUH - o.d) / 12, 0, 1) * (o.d < -.55 && !o.syil ? .55 : 1));
    if (o.byg) o.byg.setPosition(o.x, o.y + 2 * s).setScale(s).setDepth(s * 999 - .5);
    return s;
  }
  lukis(dt) {
    this.tanahLukis();
    const lg = this.cam * 26 + this.bend * 60; this.jauh.forEach(g => { g.x = 640 - lg * g.par * 2; });
    this.awan.forEach((a, i) => { a.x -= dt * (5 + i * 2); if (a.x < -180) a.x = 1460; });
    this.langitS.setAlpha(this.senja); this.warnaS.setAlpha(this.senja * .5); this.suria.setPosition(905, 176 + this.senja * 84); this.suria.setTint(lrCampur(0xFFFFFF, 0xFFB070, this.senja));
    this.hias.forEach(g => { if (g.x > -400) this.letak(g, g.sk); });
    this.obj.forEach(o => { this.letak(o, o.sk, o.h); if (o.syil) o.scaleX *= Math.max(.12, Math.abs(Math.cos(this.time.now / 210 + o.d * .3))); });
    if (this.gate) this.gate.pintu.forEach(c => { c.d = this.gate.d; this.letak(c, 1); c.setAlpha(1); });
    const P = this.pelari, y = this.tinggi * LR_LW; P.x = this.X(this.px, 1); P.y = LR_PY - y; P.angle = this.sendeng * 7; this.bayang.setPosition(P.x, LR_PY).setScale(1 - this.tinggi * .42).setAlpha(.32 - this.tinggi * .14);
    this.garis.clear(); if (this.pecut > 0) { const a = Math.min(1, this.pecut) * .5; for (let i = 0; i < 26; i++) { const t = i / 26 * Math.PI * 2 + Math.random() * .12, r1 = Phaser.Math.Between(430, 560), r2 = r1 + Phaser.Math.Between(120, 330); this.garis.lineStyle(Phaser.Math.Between(2, 5), 0xFFFFFF, a * Math.random()); this.garis.lineBetween(640 + Math.cos(t) * r1, 400 + Math.sin(t) * r1 * .62, 640 + Math.cos(t) * r2, 400 + Math.sin(t) * r2 * .62); } }
  }
  /* peranti perlahan: kecilkan resolusi lukisan satu peringkat jika dua bacaan berturut-turut (2 saat setiap satu) bawah 40 bingkai sesaat */
  mutu() {
    const kini = performance.now(); if (TMG.over || document.hidden || !this.mT || kini - this.mL > 500) { this.mT = this.mL = kini; this.mN = 0; return; }
    this.mL = kini; this.mN++; if (kini - this.mT < 2000) return;
    const fps = this.mN / (kini - this.mT) * 1000; this.mT = kini; this.mN = 0; this.mR = fps < 40 ? (this.mR || 0) + 1 : 0; if (this.mR < 2 || this.r <= .6) return; this.mR = 0;
    this.r = TMG.RES = this.r > 1 ? 1 : this.r > .8 ? .75 : .6; this.game.scale.resize(Math.round(1280 * this.r), Math.round(720 * this.r)); this.cameras.main.setSize(1280 * this.r, 720 * this.r).setZoom(this.r);
  }
  update(t, dtms) {
    this.mutu();
    const dt = Math.min(dtms, 50) / 1000;
    if (TMG.over) this.v = Math.max(0, this.v - dt * 14); else if (!TMG.demo) this.v = Math.min(LR_VMAX, this.v + LR_ACC * dt);
    this.pecut = Math.max(0, this.pecut - dt); this.kebal = Math.max(0, this.kebal - dt);
    const j = this.v * (1 + Math.min(1, this.pecut) * .55) * dt; this.jarak += j;
    this.bend = Math.sin(this.jarak / 95) * .9 + Math.sin(this.jarak / 37) * .25;
    this.senja += (Math.min(1, Math.max(0, TMG.qn - 2) / 7) - this.senja) * Math.min(1, dt * .5);
    const sasar = LR_LOR[this.lane], beza = sasar - this.px; this.px += beza * Math.min(1, dt * 13); this.sendeng += (Phaser.Math.Clamp(beza, -1, 1) - this.sendeng) * Math.min(1, dt * 14); this.cam += (this.px * .42 - this.cam) * Math.min(1, dt * 7);
    if (this.lompatT >= 0) { this.lompatT += dt / this.lompatLama; if (this.lompatT >= 1) { this.lompatT = -1; this.tinggi = 0; this.debu(-26); this.debu(26); } else this.tinggi = 4 * this.lompatT * (1 - this.lompatT) * .92; }
    this.gerakPelari(this.v < .5 ? 0 : dt);
    [this.hias, this.obj].forEach(a => a.forEach(o => { o.d -= j; }));
    this.hias = this.hias.filter(o => { if (o.d > -1.2) return true; o.destroy(); return false; });
    this.jHias = (this.jHias || 0) + j; if (this.jHias > 3.1) { this.jHias -= 3.1; this.tambahHias(LR_JAUH + 2); }
    if (!TMG.over && !TMG.demo) this.langgar(j);
    this.obj = this.obj.filter(o => { if (!o.active) return false; if (o.d < -1.2) { o.destroy(); return false; } return true; });
    this.zarah = this.zarah.filter(z => { z.t -= dt; if (z.t <= 0) { z.r.destroy(); return false; } z.vy += z.g * dt; z.r.x += z.vx * dt; z.r.y += z.vy * dt; z.r.angle += z.w * dt; z.r.setAlpha(Math.min(1, z.t / z.T * 1.6) * (z.malap || 1)); if (z.besar) z.r.setScale(1 + (1 - z.t / z.T) * z.besar); return true; });
    this.lukis(dt);
  }
  langgar(j) {
    if (this.gate) { this.gate.d -= j; lrKad.masa(Math.max(0, this.gate.d / this.gate.d0)); if (this.gate.d <= .15) this.nilai(); if (TMG.over) return; }
    else if (!this.tungguSoalan && this.jarak >= this.seterus) this.spawn();
    for (const o of this.obj) {
      if (o.hilang || o.d > .45 || o.d < -.5 - j || Math.abs(o.wx - this.px) > .52) continue;
      if (o.syil) { if (Math.abs(o.h - .34 - this.tinggi) > .62) continue; o.hilang = true; TMG.kutip(10); this.percik(o.x, o.y); o.destroy(); }
      else if (!this.kebal && !this.pecut && this.tinggi < (o.k === 'lembu' ? .62 : .4)) {
        o.hilang = true; o.byg.setVisible(false); this.kebal = 1.2; this.cameras.main.shake(200, .009); this.kelip();
        const k = o.wx > this.px ? 1 : -1; this.zarah.push({ r: o, vx: 420 * k, vy: -560, g: 1500, w: 420 * k, t: .7, T: .7 }); this.obj = this.obj.filter(a => a !== o); o.setDepth(1200);
        this.timbul('Aduh!', this.pelari.x, 380, '#FCA5A5', 40);
        if (TMG.cedera()) return; break;
      }
    }
  }
}

/* ---------- kad jawapan di bawah soalan: warna dan kedudukannya sama dengan gerbang di jalan ---------- */
const lrKad = {
  el: null,
  sedia() {
    if (this.el) return this.el;
    const st = document.createElement('style'); st.textContent = `
#lrKad{position:absolute;left:11cqw;right:11cqw;display:grid;grid-template-columns:repeat(4,1fr);gap:1cqw;pointer-events:none;animation:lrMasuk .35s cubic-bezier(.2,1.3,.4,1)}
#lrKad .k{--w:#fff;height:5.2cqw;border-radius:1.1cqw;background:#0F1B33EE;box-shadow:inset 0 0 0 .22cqw var(--w);display:flex;align-items:center;justify-content:center;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:2.3cqw;color:#fff;transition:transform .14s,background .14s,opacity .2s;padding:0 .8cqw;text-align:center;line-height:1.1}
#lrKad .k.pj{font-size:1.6cqw}#lrKad .k.pg{font-size:1.25cqw}
#lrKad .k.on{background:var(--w);color:#0B1220;transform:translateY(.35cqw) scale(1.05)}
#lrKad .k.tt{opacity:.4;font-size:1.3cqw;box-shadow:inset 0 0 0 .22cqw #64748B}
#lrKad.siap .k{opacity:.35;transform:none}#lrKad.siap .k.ya{opacity:1;background:#22C55E;box-shadow:none;color:#052E16;transform:scale(1.06)}#lrKad.siap .k.tak{opacity:1;background:#EF4444;box-shadow:none;color:#fff}
#lrKad .m{grid-column:1/-1;height:.55cqw;border-radius:1cqw;background:#0F1B3399;overflow:hidden}#lrKad .m i{display:block;height:100%;width:100%;border-radius:inherit;background:#FBBF24;transform-origin:left}#lrKad.siap .m{visibility:hidden}
@keyframes lrMasuk{from{transform:translateY(-2cqw);opacity:0}}@media (prefers-reduced-motion:reduce){#lrKad{animation:none}}`;
    document.head.appendChild(st);
    this.el = document.createElement('div'); this.el.id = 'lrKad'; this.el.hidden = true; TMG.$('hud').after(this.el); return this.el;
  },
  buka(opts, peta, lane) {
    const e = this.sedia(); e.className = ''; e.innerHTML = peta.map((j, i) => { const o = j < 0 ? 'Tutup' : opts[j], n = [...o].length; return `<div class="k${j < 0 ? ' tt' : n > 18 ? ' pg' : n > 11 ? ' pj' : ''}" style="--w:${LR_CSS[i]}"></div>`; }).join('') + '<div class="m"><i></i></div>';
    peta.forEach((j, i) => { e.children[i].textContent = j < 0 ? 'Tutup' : opts[j]; }); e.hidden = false; this.bar = e.querySelector('i'); this.pilih(lane);
    const F = TMG.$('frame').getBoundingClientRect(); e.style.top = (TMG.$('qbox').getBoundingClientRect().bottom - F.top + F.width * .01) + 'px';
  },
  pilih(n) { if (this.el && !this.el.hidden && !this.el.classList.contains('siap')) [...this.el.querySelectorAll('.k')].forEach((k, i) => k.classList.toggle('on', i === n)); },
  masa(t) { if (this.bar) { this.bar.style.transform = `scaleX(${t})`; this.bar.style.background = t < .3 ? '#F87171' : '#FBBF24'; } },
  keputusan(L, c, peta, ok) { const k = this.el.querySelectorAll('.k'); this.el.classList.add('siap'); k.forEach(x => x.classList.remove('on')); peta.forEach((j, i) => { if (j === c) k[i].classList.add('ya'); }); if (!ok) k[L].classList.add('tak'); },
  tutup() { if (this.el) this.el.hidden = true; }
};

const GAMEDEF = {
  nama: 'Lari Pecut', warna: '#FBBF24', scene: LariScene, sedia: LR_SIAP, tajam: true, latar: true,
  rehat: 'Kutip syiling dan elak halangan!',
  cara: '<b>← →</b> tukar lorong · <b>Ruang</b> lompat · <b>P</b> jeda',
  caraSentuh: 'Tekan <b>← →</b> (atau leret) untuk tukar lorong, <b>LOMPAT</b> untuk elak halangan. Kutip syiling. Bila soalan muncul, masuk gerbang jawapan betul.',
  sentuh(el) {
    const S = 'width:9.4cqw;height:9.4cqw;bottom:2.4cqw;';
    el.innerHTML = `<button id="sL" aria-label="Lorong kiri" style="${S}left:2cqw;font-size:3.6cqw">←</button><button id="sR" aria-label="Lorong kanan" style="${S}left:12.8cqw;font-size:3.6cqw">→</button>`
      + `<button id="sJ" aria-label="Lompat" style="${S}right:2.4cqw;width:11cqw;height:11cqw;font-size:1.6cqw;border-color:#FBBF24;background:#FBBF24CC;color:#0B1220">LOMPAT</button>`;
    const on = (id, f) => el.querySelector(id).addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (TMG.scene && TMG.scene.scene.isActive()) f(); });
    on('#sL', () => TMG.scene.tukar(-1)); on('#sR', () => TMG.scene.tukar(1)); on('#sJ', () => TMG.scene.lompat());
  }
};
