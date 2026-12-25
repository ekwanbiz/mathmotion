// Input papan kekunci, tetikus dan sentuhan. Bahagian atas fail ini tulen (boleh diuji dalam Node).
const ARAH = {
  KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1],
  KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0],
};
const LARI = ['ShiftLeft', 'ShiftRight'], SERANG = ['KeyJ', 'KeyF'], DASH = ['KeyK', 'KeyQ'];
const JAWAB = { Digit1: 0, Digit2: 1, Digit3: 2, Numpad1: 0, Numpad2: 1, Numpad3: 2 };
const JEDA = ['Escape', 'KeyP'];
const PAKAI = new Set([...Object.keys(ARAH), ...LARI, ...SERANG, ...DASH, ...Object.keys(JAWAB), ...JEDA, 'Space']);
const PEKA_TETIKUS = 0.0052, PEKA_SENTUH = 0.0078;   // radian sepiksel
const SERET = 6, KLIK_MS = 260;

export const jejariJoystick = 52;
/** Anjakan jari -> {x,y,lari}. Condong penuh = lari; `lari` lama memberi histeresis. */
export function joystick(dx, dy, r = jejariJoystick, lari = false) {
  const p = Math.hypot(dx, dy), k = Math.min(1, p / r);
  if (k < 0.14) return { x: 0, y: 0, lari: false };
  const L = k >= (lari ? 0.8 : 0.93), m = L ? 1 : (k - 0.14) / 0.86;
  return { x: dx / p * m, y: -dy / p * m, lari: L };
}

/** Keadaan input tanpa DOM. */
export class Input {
  constructor() { this.kosong(); }
  kosong() {
    this.kunci = new Set(); this.sentuhSerang = false; this.joy = { x: 0, y: 0, lari: false };
    this.butang = 0; this.mx = this.my = this.gerak = this.t0 = 0; this.tetikusSerang = false;
    this.kamX = this.kamY = 0; this.lompat = this.dash = this.serang = false;
  }
  tekan(kod, ulang = false) {
    this.kunci.add(kod);
    if (ulang) return;
    if (kod === 'Space') this.lompat = true;
    else if (DASH.includes(kod)) this.dash = true;
    else if (SERANG.includes(kod)) this.serang = true;
  }
  lepas(kod) { this.kunci.delete(kod); }
  putar(dx, dy, peka) { this.kamX += dx * peka; this.kamY += dy * peka; }
  // Satu fungsi untuk down/move/up kerana butang kedua dilaporkan sebagai pointermove.
  tetikus(buttons, x, y, t) {
    const baru = buttons & ~this.butang, lepas = this.butang & ~buttons;
    if (this.butang && buttons) {
      this.gerak += Math.hypot(x - this.mx, y - this.my);
      this.putar(x - this.mx, y - this.my, PEKA_TETIKUS);
    }
    this.mx = x; this.my = y;
    if (baru) { this.gerak = 0; this.t0 = t; }
    if (baru & 1) { this.serang = true; this.tetikusSerang = true; }
    // Seret serta-merta = pusing kamera sahaja; tahan dahulu kemudian seret = terus menembak.
    if (this.tetikusSerang && this.gerak > SERET && t - this.t0 < KLIK_MS) this.tetikusSerang = false;
    if (lepas & 1) this.tetikusSerang = false;
    if (lepas & 2 && this.gerak <= SERET && t - this.t0 < KLIK_MS * 1.5) this.dash = true;
    this.butang = buttons;
  }
  baca(o = {}) {
    let x = 0, y = 0, lari = false;
    for (const k of this.kunci) { const a = ARAH[k]; if (a) { x += a[0]; y += a[1]; } }
    x = Math.sign(x); y = Math.sign(y);
    if (x || y) { const p = Math.hypot(x, y); x /= p; y /= p; lari = LARI.some(k => this.kunci.has(k)); }
    else ({ x, y, lari } = this.joy);
    o.x = x; o.y = y; o.lari = lari; o.lompat = this.lompat; o.dash = this.dash;
    o.serang = this.serang || this.sentuhSerang || this.tetikusSerang || SERANG.some(k => this.kunci.has(k));
    o.kamX = this.kamX; o.kamY = this.kamY;
    this.lompat = this.dash = this.serang = false; this.kamX = this.kamY = 0;
    return o;
  }
}

const OKT = 'M31 4H69L96 31V69L69 96H31L4 69V31Z', DALAM = 'M34 15H66L85 34V66L66 85H34L15 66V34Z';
const plat = (warna, gelap, ikon, cincin = '') => `<svg viewBox="0 0 100 100" aria-hidden="true">
<path d="${OKT}" fill="#fff" stroke="#0c1a3a" stroke-width="5" stroke-linejoin="round"/>${cincin}
<path d="${DALAM}" fill="${warna}" stroke="#0c1a3a" stroke-width="4" stroke-linejoin="round"/>
<path d="M17 62V65L35 83H65L83 65V62L64 74H36Z" fill="${gelap}"/>${ikon}</svg>`;
const garis = (d, w, warna) => `<path d="${d}" fill="none" stroke="${warna}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const IKON = {
  serang: ['Serang', plat('#ffc928', '#e59a00', `<circle cx="50" cy="49" r="15" fill="none" stroke="#0c1a3a" stroke-width="6"/><circle cx="50" cy="49" r="4.5" fill="#0c1a3a"/>${garis('M50 25V33M50 65V73M26 49H34M66 49H74', 6, '#0c1a3a')}`)],
  lompat: ['Lompat', plat('#1f6bff', '#1450c8', garis('M50 60V29M36 42L50 28L64 42M35 71H65', 7.5, '#fff'))],
  dash: ['Dash', plat('#1f6bff', '#1450c8', `<g class="kw-ikon">${garis('M44 34L59 49L44 64M61 34L76 49L61 64', 7.5, '#fff')}${garis('M25 41H37M29 57H37', 5.5, '#fff')}</g>`,
    `<path class="kw-cincin" d="M50 9.5H67L90.5 33V67L67 90.5H33L9.5 67V33L33 9.5Z" pathLength="100" fill="none" stroke="#1f6bff" stroke-width="7"/>`)],
};

export class Kawalan {
  constructor(kanvas, el, cb = {}) {
    this.kanvas = kanvas; this.el = el; this.cb = cb;
    this.input = new Input(); this._o = {}; this._aktif = false; this._soalan = false; this._sejuk = -1;
    this.jariJoy = null; this.jariKam = new Map();
    this.utamaSentuh = matchMedia('(pointer: coarse)').matches;
    this._bina(); this._dengar(); this.setSentuh(this.utamaSentuh); this.setSejuk(0); this.aktif(false);
  }

  baca() { return this.input.baca(this._o); }

  aktif(b) {
    this._aktif = !!b; this._kosong();
    this.el.classList.toggle('kw-aktif', this._aktif);
    if (b && document.activeElement !== document.body) document.activeElement?.blur?.();   // Space tidak menekan butang menu
  }
  setSentuh(b) { this.sentuh = !!b; this.el.classList.toggle('kw-sentuh', this.sentuh); }
  setSoalan(b) { this._soalan = !!b; }
  setSejuk(k) {
    const n = Math.round((1 - Math.max(0, Math.min(1, k))) * 50) * 2;
    if (n === this._sejuk) return;
    this._sejuk = n;
    this.cincin.style.strokeDasharray = n >= 100 ? 'none' : `${n} 200`;
    this.butang.dash.classList.toggle('kw-sejuk', n < 100);
  }

  _bina() {
    this.el.classList.add('kw');
    this.el.innerHTML = `<div class="kw-joy"><i></i></div>` + Object.entries(IKON).map(([k, [nama, svg]]) =>
      `<button type="button" tabindex="-1" class="kw-btn kw-${k}" data-k="${k}" aria-label="${nama}">${svg}</button>`).join('');
    this.joy = this.el.querySelector('.kw-joy'); this.tombol = this.joy.firstElementChild;
    this.cincin = this.el.querySelector('.kw-cincin'); this.butang = {};
    for (const b of this.el.querySelectorAll('button')) { this.butang[b.dataset.k] = b; this._butang(b, b.dataset.k); }
  }

  _butang(b, k) {
    let id = null;
    const lepas = e => {
      if (e && e.pointerId !== id) return;
      id = null; b.classList.remove('kw-tekan');
      if (k === 'serang') this.input.sentuhSerang = false;
    };
    b.lepas = () => lepas();
    b.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      if (!this._aktif || id !== null) return;
      id = e.pointerId; tangkap(b, id); b.classList.add('kw-tekan');
      this.input[k] = true;
      if (k === 'serang') this.input.sentuhSerang = true;
    });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, lepas);
  }

  _kosong() {
    this.input.kosong(); this.jariKam.clear(); this._lepasJoy();
    for (const k in this.butang) this.butang[k].lepas();
  }
  _lepasJoy() {
    this.jariJoy = null; this.input.joy = { x: 0, y: 0, lari: false };
    this.joy.classList.remove('kw-pegang', 'kw-lari'); this.joy.style.transform = this.tombol.style.transform = '';
  }
  _gerakJoy(x, y) {
    let dx = x - this.jx, dy = y - this.jy; const p = Math.hypot(dx, dy), R = jejariJoystick;
    if (p > R * 1.25) {                       // tapak mengekori ibu jari supaya patah balik terasa segera
      const s = 1 - R * 1.25 / p; this.jx += dx * s; this.jy += dy * s; dx = x - this.jx; dy = y - this.jy;
    }
    const j = this.input.joy = joystick(dx, dy, R, this.input.joy.lari), k = Math.min(1, R / (Math.hypot(dx, dy) || 1));
    this.joy.style.transform = `translate(${(this.jx - this.rx).toFixed(1)}px,${(this.jy - this.ry).toFixed(1)}px)`;
    this.tombol.style.transform = `translate(${(dx * k).toFixed(1)}px,${(dy * k).toFixed(1)}px)`;
    this.joy.classList.toggle('kw-lari', j.lari);
  }

  _dengar() {
    const K = this.kanvas, W = window, I = this.input;
    W.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') this.setSentuh(true);
      else if (e.pointerType === 'mouse' && !this.utamaSentuh) this.setSentuh(false);
    }, true);

    K.addEventListener('pointerdown', e => {
      if (!this._aktif) return;
      e.preventDefault(); tangkap(K, e.pointerId);
      if (e.pointerType === 'mouse') return I.tetikus(e.buttons, e.clientX, e.clientY, e.timeStamp);
      if (e.clientX < innerWidth / 2 && this.jariJoy === null) {
        const r = this.joy.getBoundingClientRect();
        this.rx = r.left + r.width / 2; this.ry = r.top + r.height / 2;
        this.jariJoy = e.pointerId; this.jx = e.clientX; this.jy = e.clientY;
        this.joy.classList.add('kw-pegang'); this._gerakJoy(e.clientX, e.clientY);
      } else this.jariKam.set(e.pointerId, { x: e.clientX, y: e.clientY });
    });
    K.addEventListener('pointermove', e => {
      if (!this._aktif) return;
      if (e.pointerType === 'mouse') return I.tetikus(e.buttons & (I.butang ? 7 : 0), e.clientX, e.clientY, e.timeStamp);
      if (e.pointerId === this.jariJoy) return this._gerakJoy(e.clientX, e.clientY);
      const j = this.jariKam.get(e.pointerId);
      if (j) { I.putar(e.clientX - j.x, e.clientY - j.y, PEKA_SENTUH); j.x = e.clientX; j.y = e.clientY; }
    });
    const lepas = e => {
      if (e.pointerType === 'mouse') { if (I.butang) I.tetikus(e.type === 'pointerup' ? e.buttons : 0, e.clientX, e.clientY, e.type === 'pointerup' ? e.timeStamp : Infinity); return; }
      if (e.pointerId === this.jariJoy) this._lepasJoy();
      this.jariKam.delete(e.pointerId);
    };
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) K.addEventListener(n, lepas);

    // Tiada zum dua ketik, pilihan teks atau menu konteks di kawasan permainan.
    const halang = e => { if (e.cancelable) e.preventDefault(); };
    for (const x of [K, this.el]) {
      x.addEventListener('contextmenu', halang);
      for (const n of ['touchstart', 'touchmove', 'touchend', 'dblclick', 'selectstart']) x.addEventListener(n, halang, { passive: false });
    }
    document.addEventListener('gesturestart', e => { if (this._aktif) halang(e); }, { passive: false });

    W.addEventListener('keydown', e => {
      if (e.key === 'Meta') return I.kunci.clear();             // macOS tidak menghantar keyup semasa Cmd ditekan
      if (e.ctrlKey || e.metaKey || e.altKey || !PAKAI.has(e.code) || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
      if (JEDA.includes(e.code)) { if (!e.repeat && !e.defaultPrevented) { e.preventDefault(); this.cb.jeda?.(); } return; }
      if (!this._aktif) return;
      e.preventDefault();
      if (e.code in JAWAB) { if (!e.repeat && this._soalan) this.cb.jawab?.(JAWAB[e.code]); return; }
      I.tekan(e.code, e.repeat);
    });
    W.addEventListener('keyup', e => {
      I.lepas(e.code);
      if (this._aktif && e.code === 'Space') e.preventDefault();
    });
    W.addEventListener('blur', () => this._kosong());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this._kosong(); });
  }
}
function tangkap(el, id) { try { el.setPointerCapture(id); } catch { /* penunjuk sudah dilepaskan */ } }
