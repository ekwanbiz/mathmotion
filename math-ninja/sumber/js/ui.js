// Antara muka DOM: HUD, soalan, tajuk, pause/kedai, tamat. Tiada logik permainan di sini.
import { WORLDS } from './config.js';
import { upgradeCost, maxHP, attackPower } from './save.js';

const MAX_UP = 5;
const TG = 'https://t.me/cgikhwann';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// pemboleh ubah algebra (satu huruf kecil) dicondongkan supaya x tidak keliru dengan tanda ×
const mathHTML = s => esc(s).replace(/(^|[^A-Za-z&#])([a-z])(?![A-Za-z;])/g, '$1<i class="v">$2</i>').replace(/−/g, '<span class="mi">−</span>').replace(/□/g, '<span class="kt" role="img" aria-label="kotak kosong"></span>');
// ungkapan matematik tidak dipecahkan ke dua baris; hanya perkataan boleh dipisah
const soalHTML = s => String(s).split(/((?:[A-Za-z]{2,}[?,.:]*\s*)+)/).map((t, i) => i % 2 ? esc(t) : t.trim() ? `<span class="nb">${mathHTML(t.trim())}</span> ` : '').join('');
const num = n => Math.round(n || 0).toLocaleString('ms-MY');
const pct = (r, w) => r + w ? Math.round(r / (r + w) * 100) : 0;

const svg = (d, vb = '0 0 24 24', c = '') => `<svg class="ic ${c}" viewBox="${vb}" aria-hidden="true">${d}</svg>`;
const I = {
  pause: svg('<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>'),
  coin: svg('<path fill-rule="evenodd" d="M12 2a10 10 0 110 20 10 10 0 010-20zM8.5 8.5v7h7v-7z"/>', undefined, 'coin'),
  lock: svg('<path fill-rule="evenodd" d="M7 10V8a5 5 0 0110 0v2h2v11H5V10zm2.5 0h5V8a2.5 2.5 0 00-5 0z"/>'),
  arrow: svg('<path d="M12 2l8 18-8-4.500-8 4.500z"/>'),
  hp: svg('<path d="M12 21C5 15.500 2 12 2 8a5 5 0 0110-1.500A5 5 0 0122 8c0 4-3 7.500-10 13z"/>'),
  atk: svg('<path d="M21 3l-1 5-9.500 9.500-4-4L16 4zM5.500 14.500l4 4L8 20l-1.500-1L4 21.500 2.500 20 5 17.500 4 16z"/>'),
  def: svg('<path d="M12 2l9 3v6c0 5.500-3.500 9-9 11-5.500-2-9-5.500-9-11V5z"/>'),
  crest: svg('<circle cx="32" cy="32" r="31" fill="none" stroke="currentColor" stroke-width="2"/><path fill-rule="evenodd" d="M32 5l7 20 20 7-20 7-7 20-7-20-20-7 20-7zm0 21a6 6 0 100 12 6 6 0 000-12z"/>', '0 0 64 64', 'crest'),
  // hanamaru: bulatan bunga yang guru lukis pada jawapan betul
  maru: '<svg class="maru" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M50.0 47.0L51.3 46.7L52.7 46.9L54.2 47.8L55.3 49.3L55.7 51.4L55.3 53.6L54.0 55.8L51.9 57.4L49.1 58.1L46.0 57.8L43.1 56.3L40.8 53.6L39.5 50.2L39.6 46.2L41.2 42.4L44.1 39.3L48.2 37.4L52.9 37.0L57.7 38.4L61.7 41.5L64.5 46.0L65.6 51.5L64.6 57.1L61.5 62.3L56.6 66.1L50.5 67.9L44.0 67.5L37.8 64.7L32.9 59.7L30.0 53.2L29.6 45.8L31.9 38.5L36.8 32.4L43.7 28.3L51.8 26.9L60.1 28.6L67.4 33.1L72.8 40.1L75.4 48.8Q91.7 82.7 66.4 76.3Q61.0 101.9 45.7 80.7Q25.1 96.8 26.9 70.7Q0.8 69.8 19.0 51.1Q-0.4 33.6 25.6 30.9Q21.9 5.0 43.6 19.7Q57.4 -2.5 64.6 22.6Q89.4 14.6 78.8 38.4Q103.0 48.2 79.5 59.6"/></svg>',
  tele: '<svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="120" fill="#2AABEE"/><path fill="#fff" d="M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3.2 1 .4 3.1.2 4.7-1.8 19-9.6 65.1-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.900-16.500-11.200-26.800-18-11.900-7.800-4.200-12.100 2.600-19.100 1.800-1.800 32.500-29.800 33.100-32.300.1-.3.1-1.500-.6-2.100-.7-.6-1.700-.4-2.500-.2-1.100.2-17.900 11.400-50.600 33.500-4.800 3.300-9.100 4.900-13 4.800-4.300-.1-12.500-2.400-18.700-4.400-7.500-2.400-13.500-3.700-13-7.900.3-2.200 3.300-4.400 8.900-6.700z"/></svg>',
};
const SHOP = [
  { id: 'hp', nama: 'Nyawa', kesan: s => `HP penuh ${maxHP(s)}` },
  { id: 'atk', nama: 'Serangan', kesan: s => `Kuasa pedang ${attackPower(s)}` },
  { id: 'def', nama: 'Pertahanan', kesan: s => `Kerosakan kurang ${8 * (s.upgrades?.def || 0)}%` },
];

export class UI {
  constructor(root) {
    this.root = root; this._fn = {}; this._c = {}; this._qAt = 0; this._state = null; this._pauseState = null;
    document.getElementById('boot')?.remove();
    const box = document.createElement('div'); box.className = 'layers';
    box.innerHTML = `
<div class="hurt" data-r="hurt"></div>
<section class="hud" data-r="hud" aria-label="Status permainan">
  <div class="hl"><div class="lvl"><small>Tahap</small><b data-r="lvl">1</b></div>
    <div class="bars"><div class="bar hpb" data-r="hpb"><i data-r="hpf"></i><span data-r="hpt"></span></div>
      <div class="bar xpb"><i data-r="xpf"></i></div><small class="xpt" data-r="xpt"></small></div></div>
  <div class="hr"><div class="purse"><span class="cn">${I.coin}<b data-r="coins">0</b></span><small>Skor <b data-r="score">0</b></small></div>
    <button class="pz" data-act="pause" aria-label="Jeda permainan">${I.pause}</button></div>
  <div class="mis" data-r="mis"><div class="obj" data-r="obj"><span data-r="objA">${I.arrow}</span><b data-r="objM"></b></div>
    <p><b data-r="misT"></b><span data-r="misS"></span></p></div>
</section>
<div class="stack" data-r="stack">
  <div class="foe" data-r="foe"><div class="fn"><b data-r="foeN"></b><span class="ph" data-r="foeP"></span><span data-r="foeH"></span></div><div class="bar"><i data-r="foeF"></i></div></div>
  <div class="q" data-r="q" role="group" aria-label="Soalan"><div class="qp"><small data-r="qL"></small><p class="qt" data-r="qT" aria-live="polite"></p><div class="tm" data-r="tm"><i data-r="tmF"></i></div></div>
    <div class="tags" data-r="tags">${[0, 1, 2].map(i => `<button class="tag" data-i="${i}"><kbd>${i + 1}</kbd><span></span></button>`).join('')}</div></div>
  <p class="exp" data-r="exp" aria-live="polite"></p>
  <div class="toasts" data-r="toasts" aria-live="polite"></div>
</div>
<div class="combo" data-r="combo"><b data-r="comboN"></b><span>kombo</span></div>
<div class="ban" data-r="ban" aria-live="polite"><h2 data-r="banT"></h2><p data-r="banS"></p></div>
<section class="scr title" data-r="title" hidden></section>
<section class="scr sheet" data-r="modal" role="dialog" aria-modal="true" hidden></section>
<section class="scr sheet help" data-r="help" role="dialog" aria-modal="true" aria-label="Cara main" hidden></section>
<section class="load" data-r="load" role="status" hidden>${I.crest}<p data-r="loadT"></p><div class="bar"><i data-r="loadF"></i></div></section>`;
    root.append(box);
    this.r = {}; box.querySelectorAll('[data-r]').forEach(e => this.r[e.dataset.r] = e);
    this.tags = [...this.r.tags.children];
    this.tags.forEach((b, i) => {
      b.addEventListener('pointerdown', () => this._answer(i, true));
      b.addEventListener('click', e => { if (e.detail === 0) this._answer(i, false); });   // Enter / pembaca skrin
    });
    // click tidak dijana untuk jari kedua, jadi jeda guna pointerdown pada sentuhan
    box.querySelector('.pz').addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { this._pzAt = performance.now(); this._emit('pause'); } });
    addEventListener('resize', () => this._q && this._fit());
    box.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) this._act(b); });
    this.r.help.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); this._help(false); } });
  }

  on(ev, fn) { (this._fn[ev] ||= []).push(fn); return this; }
  _emit(ev, v) { (this._fn[ev] || []).forEach(f => f(v)); }
  // tulis DOM hanya apabila nilai berubah, jadi semua kaedah selamat dipanggil setiap bingkai
  _txt(k, v) { v = String(v ?? ''); if (this._c[k] !== v) { this._c[k] = v; this.r[k].textContent = v; } }
  _bar(k, f) { f = Math.round(Math.max(0, Math.min(1, f || 0)) * 1000) / 1000; if (this._c[k] !== f) { this._c[k] = f; this.r[k].style.transform = `scaleX(${f})`; } }
  _cls(k, c, on) { const id = k + '.' + c; on = !!on; if (this._c[id] !== on) { this._c[id] = on; this.r[k].classList.toggle(c, on); } }
  _pop(el, c) { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); }

  _answer(i, touch) {
    if (!this._q || this._done || (touch && performance.now() - this._qAt < 200)) return;   // elak tertekan soalan yang baru muncul
    this._emit('answer', i);
  }
  _act(b) {
    const a = b.dataset.act; b.blur();
    if (a === 'pause' && performance.now() - (this._pzAt || -1e4) < 800) return;   // sudah dikendali oleh pointerdown
    if (a === 'help') return this._help(true);
    if (a === 'helpx') return this._help(false);
    if (a === 'newgame' && !b.dataset.sure) {   // sahkan dengan tekan kali kedua
      const t = b.textContent; b.dataset.sure = performance.now(); b.textContent = 'Tekan lagi, kemajuan akan dipadam';
      setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = t; } }, 3500); return;
    }
    if (a === 'newgame' && performance.now() - b.dataset.sure < 700) return;   // ketik dua kali tidak dikira sah
    this._emit(a, a === 'world' ? +b.dataset.v : b.dataset.v);
    if (['buy', 'mute', 'quality'].includes(a)) {   // main mengubah state; lukis semula skrin yang terbuka
      if (!this.r.modal.hidden && this._pauseState) this.pause(this._pauseState);
      else if (!this.r.modal.hidden && this._over) this.gameover({ ...this._over, coins: undefined });
      if (!this.r.title.hidden) this.title(this._state);
    }
  }
  _show(k, html, focus = '.go') {
    const el = this.r[k], was = !el.hidden, top = el.scrollTop;
    if (html == null) { el.hidden = true; el.innerHTML = ''; return; }
    el.innerHTML = html; el.hidden = false; el.scrollTop = was ? top : 0;
    if (!was && k !== 'title' && !this.root.classList.contains('touch')) el.querySelector(focus)?.focus({ preventScroll: true });
  }

  // --- memuatkan & tajuk ---
  loading(p, text) {
    const on = p != null && p < 1; this.r.load.hidden = !on;
    if (on) { this._bar('loadF', p); this._txt('loadT', text || 'Memuatkan'); }
  }
  title(s) {
    this._state = s; if (!s) { this._help(false); return this._show('title', null); }
    this._pauseState = null; this._show('modal', null); this.hud(false);
    const open = Array.isArray(s.unlocked) ? Math.max(1, ...s.unlocked) : s.unlocked || 1;
    const w = WORLDS.find(w => w.id === s.world) || WORLDS[0], area = w.areas[Math.min(s.area || 0, w.areas.length - 1)];
    const played = s.world > 1 || s.area > 0 || s.xp > 0 || s.level > 1 || s.score > 0 || (s.cleared || []).length > 0;
    this._show('title', `
<div class="noren"><span></span><span></span><span></span><span></span><div class="nm">${I.crest}<h1>Math<br>Ninja</h1><p>The Number Warriors</p></div></div>
<div class="tgo"><button class="btn go" data-act="start"><b>${played ? 'Sambung' : 'Mula main'}</b><span>${esc(played ? `${w.nama}, ${area.name}` : 'Hutan Buluh: tambah dan tolak')}</span></button></div>
<div class="tw"><div class="wl">${WORLDS.map(w => {
      const lock = w.id > open, ok = (s.cleared || []).includes(w.id);
      return `<button class="wt" data-act="world" data-v="${w.id}" ${lock ? 'disabled' : ''}><b>${esc(w.name)}</b><span>${esc(w.nama)}</span><span>${esc(w.topic)}</span>${lock ? I.lock : ok ? I.maru : ''}${lock ? '<em class="sr">Berkunci</em>' : ok ? '<em class="sr">Sudah tamat</em>' : ''}</button>`;
    }).join('')}</div>
  <nav class="tl"><button data-act="help">Cara main</button><button data-act="mute" aria-pressed="${!s.muted}">Bunyi: ${s.muted ? 'mati' : 'hidup'}</button>${played ? '<button data-act="newgame">Mula baharu</button>' : ''}</nav></div>
<footer class="milik"><div class="mk"><a class="tgk" href="${TG}" target="_blank" rel="noopener" aria-label="Komuniti Telegram Cikgu Ikhwan">${I.tele}</a>
  <div><b>Math Ninja</b><span>Cikgu Ikhwan</span><a class="tgt" href="${TG}" target="_blank" rel="noopener">Sertai komuniti di Telegram →</a></div></div>
  <div class="mc"><p>© 2026 Math Ninja · Hak cipta terpelihara</p><p><b>Percuma untuk guru dan murid · Dilarang dijual</b></p></div></footer>`);
  }
  _help(on) {
    const t = this.root.classList.contains('touch');
    const rows = t
      ? [['Gerak', 'Seret ibu jari kiri. Tolak jauh untuk berlari.'], ['Kamera', 'Seret di bahagian kosong skrin.'], ['Serang', 'Pecahkan tong dan tembikar untuk syiling.'], ['Lompat, Pecut', 'Elak serangan khas boss.'], ['Jawab', 'Tekan satu daripada tiga papan jawapan.']]
      : [['Gerak', 'W A S D atau anak panah. Tahan Shift untuk berlari.'], ['Kamera', 'Seret tetikus.'], ['Serang', 'J atau klik kiri.'], ['Lompat', 'Space'], ['Pecut', 'K atau Q. Guna untuk elak serangan khas boss.'], ['Jawab', '1, 2, 3 atau klik papan jawapan.'], ['Jeda', 'Esc atau P']];
    this._show('help', on ? `<div class="pap"><h2>Cara main</h2><p>Dekati musuh dan soalan akan muncul. Jawapan betul membuatkan ninja menebas. Jawapan salah memberi musuh peluang membalas.</p>
<dl>${rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><button class="btn go" data-act="helpx"><b>Faham</b></button></div>` : null);
  }

  // --- HUD ---
  hud(on) { clearTimeout(this._expT); this._expOn = false; this.r.exp.classList.remove('on'); this.r.toasts.innerHTML = ''; this.root.classList.toggle('hud-on', !!on); if (on) { this._state = null; this._show('title', null); this._help(false); } }
  hp(v, max) { v = Math.max(0, Math.ceil(v)); this._bar('hpf', v / max); this._txt('hpt', `${v} / ${Math.round(max)}`); this._cls('hpb', 'low', v / max <= 0.3); }
  xp(v, max, level) { this._bar('xpf', v / max); this._txt('xpt', `XP ${Math.floor(v)} / ${Math.round(max)}`); this._txt('lvl', level); }
  coins(n) { this._txt('coins', num(n)); }
  score(n) { this._txt('score', num(n)); }
  combo(n) {
    if (this._c.combo === n) return; const up = n > (this._c.combo || 0); this._c.combo = n;
    this._cls('combo', 'on', n >= 2); if (n >= 2) { this._txt('comboN', n); if (up) this._pop(this.r.comboN, 'pop'); }
  }
  mission(text, sub) { this._txt('misT', text); this._txt('misS', sub); this._cls('mis', 'on', !!text); }
  // sudut skrin: 0 = lurus ke hadapan, + = ke kanan (ikut jam)
  objective(a, m) {
    this._cls('obj', 'on', a != null); if (a == null) return;
    const d = Math.round(a * 60 / Math.PI) * 3; if (this._c.ang !== d) { this._c.ang = d; this.r.objA.style.transform = `rotate(${d}deg)`; }
    this._txt('objM', Math.round(m) + ' m');
  }
  enemy(e) {
    this._cls('foe', 'on', !!e); if (!e) return;
    const hp = Math.max(0, Math.ceil(e.hp));
    this._cls('foe', 'boss', !!e.boss); this._txt('foeN', e.nama); this._txt('foeH', hp); this._bar('foeF', hp / e.max);
    const ph = e.boss ? e.phase || 1 : 0;
    if (this._c.ph !== ph) { this._c.ph = ph; this.r.foeP.innerHTML = ph ? `<em class="sr">Fasa ${ph} daripada 3</em>` + [1, 2, 3].map(i => `<i class="${i <= ph ? 'on' : ''}"></i>`).join('') : ''; }
  }
  hurt() { this._pop(this.r.hurt, 'on'); }

  // --- soalan ---
  question(q) {
    this._q = q; this._done = false; this.root.classList.toggle('q-on', !!q); this._cls('q', 'on', !!q);
    if (!q) return this.timer(null);
    this._qAt = performance.now(); clearTimeout(this._banT); this.r.ban.classList.remove('on'); this.root.classList.remove('ban-on');
    this.r.qL.textContent = q.label || ''; this.r.qT.innerHTML = soalHTML(q.text); this.r.qT.style.fontSize = '';
    const n = q.text.length; this.r.qT.dataset.s = n <= 10 ? 'xl' : n <= 16 ? 'l' : n <= 26 ? 'm' : 's';
    const long = Math.max(...q.choices.map(c => String(c).length));
    this.tags.forEach((b, i) => { b.className = 'tag' + (long > 6 ? ' long' : ''); b.querySelector('.maru')?.remove(); b.lastElementChild.innerHTML = mathHTML(q.choices[i]); });
    this._fit();
    this.timer(null); this._pop(this.r.q, 'in');
    if (this._expOn && !this._expOld) { this._expOld = true; this.r.exp.innerHTML = 'Soalan tadi: ' + this.r.exp.innerHTML; }
  }
  _fit() {
    this.r.qT.style.fontSize = '';
    const w = this.r.qT.clientWidth, sw = this.r.qT.scrollWidth;   // kecilkan jika masih terlalu lebar
    if (sw > w) this.r.qT.style.fontSize = Math.floor(parseFloat(getComputedStyle(this.r.qT).fontSize) * w / sw * 0.97) + 'px';
  }
  timer(f) {
    this._cls('tm', 'on', f != null); if (f == null) return;
    f = Math.round(Math.max(0, Math.min(1, f)) * 500) / 500;
    if (this._c.tm !== f) { this._c.tm = f; this.r.tmF.style.transform = `translateX(${(f - 1) * 100}%)`; }
    this._cls('tm', 'low', f < 0.3);
  }
  // i = pilihan pemain (-1 jika masa tamat), correct = indeks jawapan betul ATAU true/false
  answerResult(i, correct, explain) {
    const q = this._q, ci = typeof correct === 'number' ? correct : correct ? i : q?.correct ?? -1, ok = i === ci;
    this._done = true; this.timer(null);
    this.tags.forEach((b, k) => { b.classList.add(k === ci ? 'ok' : k === i ? 'no' : 'dim'); });
    if (ci >= 0) this.tags[ci].insertAdjacentHTML('beforeend', I.maru);
    clearTimeout(this._expT); this._expOn = !ok && !!explain; this._expOld = false;
    this.r.exp.classList.toggle('on', this._expOn);
    if (this._expOn) { this.r.exp.innerHTML = mathHTML(explain); this._expT = setTimeout(() => { this._expOn = false; this.r.exp.classList.remove('on'); }, 5000); }
  }

  // --- mesej ---
  toast(text, kind = 'info') {
    const t = document.createElement('p'); t.className = 'toast ' + kind; t.innerHTML = (kind === 'coin' ? I.coin : '') + esc(text);
    const box = this.r.toasts; box.append(t); while (box.children.length > 2) box.firstChild.remove();
    setTimeout(() => t.remove(), 2400);
  }
  banner(title, sub, seconds = 2.2) {
    this._txt('banT', title); this._txt('banS', sub); this._pop(this.r.ban, 'on'); this.root.classList.add('ban-on');
    clearTimeout(this._banT); this._banT = setTimeout(() => { this.r.ban.classList.remove('on'); this.root.classList.remove('ban-on'); }, seconds * 1000);
  }

  // --- pause / kedai / tamat ---
  pause(s) {
    this._pauseState = s; this._over = null; if (!s) return this._show('modal', null);
    const st = s.stats || {}, r = st.right || 0, w = st.wrong || 0;
    const tops = WORLDS.map(W => [W.topic, st.byWorld?.[W.id]]).filter(([, b]) => b && b.right + b.wrong);
    this.r.modal.setAttribute('aria-label', 'Jeda');
    this._show('modal', `<div class="pap two"><div><h2>Jeda</h2>
<button class="btn go" data-act="resume"><b>Sambung</b></button>
<button class="btn" data-act="restart"><b>Mula semula kawasan</b></button>
<button class="btn" data-act="menu"><b>Menu utama</b></button>
<div class="tog"><button data-act="mute" aria-pressed="${!s.muted}"><span>Bunyi</span><b>${s.muted ? 'Mati' : 'Hidup'}</b></button><button data-act="quality" aria-pressed="${!s.low}"><span>Grafik</span><b>${s.low ? 'Ringan' : 'Penuh'}</b></button></div></div>
<div>${this._shop(s)}
<h3>Jawapan betul <span>${r + w ? `${r} daripada ${r + w} (${pct(r, w)}%)` : 'belum ada'}</span></h3>
${tops.length ? `<dl class="acc">${tops.map(([t, b]) => `<dt>${esc(t)}</dt><dd>${pct(b.right, b.wrong)}%</dd>`).join('')}</dl>` : ''}</div></div>`);
  }
  _shop(s) { return `<h3>Kedai naik taraf <span class="cn">${I.coin}${num(s.coins)}</span></h3>
<ul class="shop">${SHOP.map(u => {
      const l = s.upgrades?.[u.id] || 0, full = l >= MAX_UP, c = full ? 0 : upgradeCost(s, u.id), can = !full && s.coins >= c;
      return `<li>${I[u.id]}<div><b>${u.nama}</b><span>${u.kesan(s)}</span><span class="pip" aria-label="Tahap ${l} daripada ${MAX_UP}">${'<i class="on"></i>'.repeat(l)}${'<i></i>'.repeat(MAX_UP - l)}</span></div>
<button class="buy" data-act="buy" data-v="${u.id}" ${can ? '' : 'disabled'} aria-label="${full ? u.nama + ' sudah penuh' : `Beli ${u.nama}, ${c} syiling`}">${full ? 'Penuh' : I.coin + num(c)}</button></li>`;
    }).join('')}</ul>`; }
  _rows(i) {
    const o = [];
    if (i.score != null) o.push(['Skor', num(i.score)]);
    if (i.right != null) o.push(['Jawapan betul', `${i.right} daripada ${i.right + (i.wrong || 0)}`]);
    if (i.bestCombo) o.push(['Kombo terbaik', i.bestCombo]);
    if (i.coins != null) o.push(['Syiling', num(i.coins)]);
    if (i.level) o.push(['Tahap', i.level]);
    return `<dl class="res">${o.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
  }
  _end(info, h, p, btns, extra = '') {
    this._pauseState = null; this._over = info?.state ? info : null; if (!info) return this._show('modal', null);
    this.question(null); this.r.modal.setAttribute('aria-label', h);
    this._show('modal', `<div class="pap end">${extra}<h2>${esc(h)}</h2><p>${esc(p)}</p>${this._rows(info)}<div class="acts">${btns.map(([a, t], i) => `<button class="btn ${i ? '' : 'go'}" data-act="${a}"><b>${t}</b></button>`).join('')}</div>${info.state ? this._shop(info.state) : ''}</div>`);
  }
  gameover(i) { this._end(i, 'Ninja tumbang', i?.text || 'Kemajuan disimpan. Cuba lagi dari permulaan kawasan ini.', [['retry', 'Cuba lagi'], ['menu', 'Menu utama']]); }
  cleared(i) {
    const next = i && WORLDS.find(w => w.id === i.world + 1);
    this._end(i, `${i?.nama || 'Dunia'} selamat`, i?.hasNext && next ? `${next.nama} kini terbuka. Topik seterusnya: ${next.topic.toLowerCase()}.` : 'Boss sudah tewas.',
      i?.hasNext ? [['next', next ? `Ke ${next.nama}` : 'Dunia seterusnya'], ['menu', 'Menu utama']] : [['menu', 'Menu utama']], I.maru);
  }
  ending(i) { this._end(i, 'Empat dunia selamat', 'Naga Ryujin tewas. Kamu sudah menguasai tambah, tolak, darab, bahagi, integer dan algebra.', [['menu', 'Menu utama']], I.maru); }
}
