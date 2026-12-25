// Kawalan: papan kekunci, tetikus dan sentuhan berbilang jari.
// Joystick & butang hanya kelihatan apabila uiRoot berkelas "touch" dan "hud-on" (lihat ui.hud()).
const TAMAT = 600;      // ms: tekanan yang tidak diambil akan luput
const DEAD = 0.12, RUN = 0.75, R = 54;   // R = jejari gerak joystick (px)
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const KEYS = { KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', ShiftLeft: 'run', ShiftRight: 'run' };
const TAPS = { Space: 'jump', KeyK: 'dash', KeyQ: 'dash', KeyJ: 'attack', Escape: 'pause', KeyP: 'pause' };
const NUMS = { Digit1: 0, Digit2: 1, Digit3: 2, Numpad1: 0, Numpad2: 1, Numpad3: 2 };
const ICON = {
  attack: '<path d="M27 3l2 2-1 5-13 13-4-4L24 6zM9 18l7 7-2 2-3-2-5 5-3-3 5-5-2-3z"/>',
  jump: '<path d="M16 3l10 11h-6v7h-8v-7H6zM6 25h20v4H6z"/>',
  dash: '<path d="M15 5l13 11-13 11v-7H9v-8h6zM3 9h7v3H3zm-1 6h5v3H2zm1 6h7v3H3z"/>',
};

export class Input {
  constructor(canvas, uiRoot) {
    this.canvas = canvas; this.root = uiRoot;
    this._keys = new Set(); this._press = {}; this._joy = { id: null, x: 0, y: 0, bx: 0, by: 0 };
    this._looks = new Map(); this._lx = 0; this._ly = 0; this._enabled = true; this._out = { dx: 0, dy: 0 };
    this.isTouch = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(any-pointer: fine)').matches);
    this._build(); this._setTouch(this.isTouch); this._bind();
  }

  // --- keadaan dibaca oleh game ---
  get enabled() { return this._enabled; }
  set enabled(v) { v = !!v; if (v === this._enabled) return; this._enabled = v; this.reset(); this.pad.classList.toggle('off', !v); }
  get x() { return this._enabled ? this._vec(0) : 0; }
  get y() { return this._enabled ? this._vec(1) : 0; }
  get run() { return this._enabled && (this._keys.has('run') || Math.hypot(this._joy.x, this._joy.y) > RUN); }
  _vec(i) {
    const j = this._joy, k = this._keys;
    if (j.id !== null) return i ? j.y : j.x;
    const x = k.has('r') - k.has('l'), y = k.has('u') - k.has('d');
    return (i ? y : x) * (x && y ? Math.SQRT1_2 : 1);
  }
  take(name) {
    const p = this._press[name], ok = p && performance.now() - p.t < TAMAT;
    this._press[name] = null;
    return name === 'answer' ? (ok ? p.v : -1) : !!ok;
  }
  look() { const o = this._out; o.dx = this._lx; o.dy = this._ly; this._lx = this._ly = 0; return o; }
  // f = baki tempoh menunggu: 1 baru guna, 0 sedia
  setCooldown(name, f) {
    const b = this.btn[name]; if (!b) return;
    f = Math.round(clamp(f, 0, 1) * 50) / 50;
    if (b._cd === f) return;
    b._cd = f; b.style.setProperty('--cd', f); b.classList.toggle('cd', f > 0);
  }
  reset() {
    this._keys.clear(); this._press = {}; this._looks.clear(); this._lx = this._ly = 0; this._endJoy();
    for (const n in this.btn) { this.btn[n]._id = null; this.btn[n].classList.remove('on'); }
  }

  // --- dalaman ---
  _tap(name, v) { this._press[name] = { t: performance.now(), v }; }
  _setTouch(v) { this.isTouch = v; this.root.classList.toggle('touch', v); }
  _build() {
    const pad = this.pad = document.createElement('div'); pad.className = 'pad'; pad.setAttribute('aria-hidden', 'true');
    pad.innerHTML = '<div class="joy"><i></i></div>' + [['dash', 'Pecut'], ['jump', 'Lompat'], ['attack', 'Serang']]
      .map(([n, t]) => `<div class="pb pb-${n}" data-n="${n}"><svg viewBox="0 0 32 32">${ICON[n]}</svg><b>${t}</b></div>`).join('');
    this.root.prepend(pad);
    this.joyEl = pad.querySelector('.joy'); this.knob = this.joyEl.firstElementChild;
    this.btn = {}; pad.querySelectorAll('.pb').forEach(b => this.btn[b.dataset.n] = b);
  }
  _startJoy(e) {
    const j = this._joy, m = 66;
    j.id = e.pointerId; j.bx = clamp(e.clientX, m, innerWidth / 2); j.by = clamp(e.clientY, m, innerHeight - m);
    this.joyEl.classList.add('on'); this._moveJoy(e);
  }
  _moveJoy(e) {
    const j = this._joy; let dx = e.clientX - j.bx, dy = e.clientY - j.by, d = Math.hypot(dx, dy);
    // tapak ikut jari jika jari terlajak jauh, supaya tukar arah tetap pantas
    if (d > R * 1.5) { const k = (d - R * 1.5) / d; j.bx += dx * k; j.by += dy * k; dx -= dx * k; dy -= dy * k; d = R * 1.5; }
    const m = Math.min(1, d / R), a = d ? 1 / d : 0, s = m < DEAD ? 0 : (m - DEAD) / (1 - DEAD);
    j.x = dx * a * s; j.y = -dy * a * s;
    this.joyEl.style.transform = `translate(${j.bx}px,${j.by}px)`;
    this.knob.style.transform = `translate(${dx * a * m * R}px,${dy * a * m * R}px)`;
  }
  _endJoy() {
    const j = this._joy; j.id = null; j.x = j.y = 0;
    this.joyEl.classList.remove('on'); this.joyEl.style.transform = this.knob.style.transform = '';
  }
  _cap(el, id) { try { el.setPointerCapture(id); } catch { /* pointer tiruan / sudah dilepas */ } }

  _bind() {
    const c = this.canvas, no = e => e.cancelable && e.preventDefault();
    // Safari iOS: matikan zum ketik dua kali, kanta pembesar, menu tekan lama dan cubit
    for (const el of [c, this.pad]) for (const t of ['touchstart', 'touchmove', 'touchend']) el.addEventListener(t, no, { passive: false });
    for (const t of ['gesturestart', 'gesturechange', 'dblclick', 'selectstart', 'dragstart']) document.addEventListener(t, no, { passive: false });
    document.addEventListener('contextmenu', no);

    c.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse') { if (this.isTouch) this._setTouch(false); } else if (!this.isTouch) this._setTouch(true);
      if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      if (!this._enabled) return;
      this._cap(c, e.pointerId);
      if (e.pointerType !== 'mouse' && this._joy.id === null && e.clientX < innerWidth / 2 && e.clientY > innerHeight * 0.4) return this._startJoy(e);
      this._looks.set(e.pointerId, { x: e.clientX, y: e.clientY, far: 0, click: e.pointerType === 'mouse' && e.button === 0 });
    });
    for (const n in this.btn) this.btn[n].addEventListener('pointerdown', e => {
      if (!this._enabled) return;
      const b = this.btn[n]; this._cap(b, e.pointerId); b._id = e.pointerId; b.classList.add('on'); this._tap(n);
    });
    addEventListener('pointermove', e => {
      if (e.pointerId === this._joy.id) return this._moveJoy(e);
      const l = this._looks.get(e.pointerId); if (!l) return;
      const dx = e.clientX - l.x, dy = e.clientY - l.y; l.x = e.clientX; l.y = e.clientY; l.far += Math.abs(dx) + Math.abs(dy);
      if (!l.click || l.far > 6) { this._lx += dx; this._ly += dy; }
    });
    const up = e => {
      if (e.pointerId === this._joy.id) this._endJoy();
      const l = this._looks.get(e.pointerId);
      if (l) { this._looks.delete(e.pointerId); if (l.click && l.far <= 6 && e.type === 'pointerup') this._tap('attack'); }
      for (const n in this.btn) if (this.btn[n]._id === e.pointerId) { this.btn[n]._id = null; this.btn[n].classList.remove('on'); }
    };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);

    addEventListener('keydown', e => {
      if (e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      const code = e.code;
      if (code in NUMS) { if (!e.repeat) this._tap('answer', NUMS[code]); return; }
      const hold = KEYS[code], tap = TAPS[code];
      if (tap === 'pause') { if (!e.repeat) this._tap('pause'); return; }
      if (!this._enabled || !(hold || tap)) return;   // biar menu guna Space/anak panah seperti biasa
      e.preventDefault();
      if (hold) this._keys.add(hold); else if (!e.repeat) this._tap(tap);
    });
    addEventListener('keyup', e => {
      if (e.key === 'Meta') return this._keys.clear();   // macOS tidak hantar keyup semasa Cmd ditekan
      const h = KEYS[e.code]; if (h) this._keys.delete(h);
    });
    addEventListener('blur', () => this.reset());
    addEventListener('orientationchange', () => this.reset());
    document.addEventListener('visibilitychange', () => document.hidden && this.reset());
  }
}
