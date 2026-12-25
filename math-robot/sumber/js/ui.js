// Semua paparan 2D: menu, HUD, panel soalan dan skrin keputusan.
import { ARENA, MUSUH, NAIK_TARAF, TAHAP_MAKS, PEMAIN, SERANGAN } from './config.js';

/* ---------- ikon dan lukisan (SVG tetap, tiada data pengguna) ---------- */
const svg = (vb, isi, cls = 'ik') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${isi}</svg>`;
const ik = isi => svg('0 0 24 24', isi);
const IKON = {
  main: ik('<path d="M6 3l15 9-15 9z"/>'),
  naik: ik('<path d="M12 2l9 9h-5v5H8v-5H3zM8 18h8v4H8z"/>'),
  arena: ik('<path d="M2 20V9l4-3v4l6-6 6 6V6l4 3v11h-7v-6H9v6z"/>'),
  tanya: ik('<path d="M7 3h10l4 4v6l-4 4h-3v1h-4v-4h5l2-2V8l-1-1H8L7 8v2H3V7zM10 19h4v4h-4z"/>'),
  balik: ik('<path d="M11 3v6h11v6H11v6l-9-9z"/>'),
  jeda: ik('<path d="M5 3h5v18H5zM14 3h5v18h-5z"/>'),
  ulang: ik('<path d="M12 3a9 9 0 1 0 9 9h-4a5 5 0 1 1-5-5v4l8-6-8-6z"/>'),
  betul: ik('<path d="M2 13l4-4 4 4L19 4l4 4-13 13z"/>'),
  salah: ik('<path d="M6 2l6 6 6-6 4 4-6 6 6 6-4 4-6-6-6 6-4-4 6-6-6-6z"/>'),
  kunci: ik('<path d="M6 10V7l3-5h6l3 5v3h3v12H3V10zm4 0h4V7l-1-1h-2l-1 1zm0 4v4h4v-4z" fill-rule="evenodd"/>'),
  bintang: ik('<path d="M12 1l3.4 7.2 7.6 1-5.6 5.4 1.4 7.8L12 18.6l-6.8 3.8 1.4-7.8L1 9.2l7.6-1z"/>'),
  bunyi: ik('<path d="M2 8h5l6-5v18l-6-5H2zM16 8l2-2q5 6 0 12l-2-2q3-4 0-8z"/>'),
  senyap: ik('<path d="M2 8h5l6-5v18l-6-5H2zM15 10l2-2 2 2 2-2 2 2-2 2 2 2-2 2-2-2-2 2-2-2 2-2z"/>'),
  laser: ik('<path d="M1 8h11l2 3h9v3h-9l-2 3H9l-1 5H4l1-5H1zM16 5l3-3 1 5zM16 19l3 3 1-5z"/>'),
  armor: ik('<path d="M12 1l10 4v8q-2 7-10 10Q4 20 2 13V5zm0 4v13q5-2 6-6V7z" fill-rule="evenodd"/>'),
  tenaga: ik('<path d="M14 1L4 14h7l-2 9 11-14h-7z"/>'),
  laju: ik('<path d="M2 4l8 8-8 8V15l3-3-3-3zM9 4h5l8 8-8 8H9l8-8z"/>'),
  syiling: svg('0 0 24 24', '<path fill="#0c1a3a" d="M7 1h10l6 6v10l-6 6H7l-6-6V7z"/><path fill="#ffc928" d="M8 3.500h8l4.500 4.500v8L16 20.500H8L3.500 16V8z"/><path fill="#b97a00" d="M10.500 6.500h3v4h4v3h-4v4h-3v-4h-4v-3h4z"/>', 'ik sy'),
};
const kepala = (luar, isi, mata) => svg('0 0 32 32', `<path fill="#17181d" d="${luar}"/><path fill="#e3172a" d="${isi}"/><path fill="#ffd9a0" d="${mata}"/>`, 'kep');
const MUKA = {
  mini: kepala('M15 2h2v6h-2zM8 8h16l5 5v10l-5 5H8l-5-5V13z', 'M9 11h14l3 3v2H6v-2z', 'M12 18h8v4h-8z'),
  warrior: kepala('M3 2l7 6h12l7-6v14l-4 12H7L3 16z', 'M6 8l5 3h10l5-3v6l-7 2-3 8-3-8-7-2z', 'M8 17l5 2v2l-5-1zM24 17l-5 2v2l5-1z'),
  heavy: kepala('M2 6h28v16l-4 7H6l-4-7z', 'M5 9h22v4H5zM8 24h16v3H8z', 'M6 16h6v4H6zM20 16h6v4h-6z'),
  titan: kepala('M1 3l7 4 8-6 8 6 7-4v18l-7 9H8l-7-9z', 'M4 9l5 2 7-6 7 6 5-2v6l-9 3h-6l-9-3zM12 24h8v4h-8z', 'M7 18l6 2v3l-6-2zM25 18l-6 2v3l6-2z'),
};
const L = isi => svg('0 0 240 160', isi, 'lukis').replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
const ulang = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// Satu lukisan kecil bagi setiap arena.
const PANDANG = {
  latihan: L(`<path fill="#8fd0ff" d="M0 0h240v160H0z"/><path fill="#c9e9ff" d="M0 62h240v50H0z"/>
    <path fill="#5b8fd6" d="M12 100V74l14-14h30l14 14v26zM170 100V66l16-16h30l16 16v34z"/><path fill="#fff" d="M22 78h38v7H22zM182 70h38v7h-38zM182 82h38v5h-38z"/>
    <path fill="#dfe8f4" d="M0 100h240v60H0z"/><path fill="none" stroke="#9fb4d2" stroke-width="3" d="M0 122h240M120 100v60M66 100L20 160M174 100l46 60"/>
    ${[[88, 1], [152, .8]].map(([x, s]) => `<g transform="translate(${x} 92) scale(${s})"><path fill="#0c1a3a" d="M-4 14h8v26h-8zM-14 38h28v6h-28z"/><path fill="#0c1a3a" d="M-13-31h26l18 18v26l-18 18h-26l-18-18v-26z"/><path fill="#fff" d="M-11-26h22l15 15v22l-15 15h-22l-15-15v-22z"/><path fill="#1f6bff" d="M-7-17H7L17-7V7L7 17H-7L-17 7V-7z"/><path fill="#ffc928" d="M-6-6H6V6H-6z"/></g>`).join('')}`),
  neon: L(`<path fill="#101a44" d="M0 0h240v160H0z"/><path fill="#24357c" d="M0 110V60h22V38h26v30h20V26h30v50h22V44h26v28h20V20h32v44h22V50h20v60z"/>
    <path fill="#070d26" d="M0 118V74h34v-20h30v46h34V66h20v52zM140 118V60h34v34h26V44h40v74z"/>
    <path fill="#ffc928" d="${ulang(4, i => `M8 ${82 + i * 9}h6v4H8zM20 ${82 + i * 9}h6v4h-6zM214 ${54 + i * 12}h7v5h-7z`)}"/>
    <path fill="#4fe3ff" d="${ulang(4, i => `M44 ${62 + i * 12}h12v4H44zM148 ${70 + i * 10}h16v3h-16zM226 ${54 + i * 12}h7v5h-7z`)}"/>
    <path fill="#ff4d8d" d="M104 72h8v34h-8zM182 66h12v20h-12z"/><path fill="#1c2658" d="M0 116h240v44H0z"/><path fill="#4fe3ff" d="M0 116h240v3H0zM106 119L30 160h8l70-41zM132 119l74 41h-8l-68-41z"/><path fill="#ffc928" d="M118 124h4l2 10h-8zM115 142h10l3 18h-16z"/>`),
  kilang: L(`<path fill="#f2a65a" d="M0 0h240v160H0z"/><path fill="#d97b36" d="M0 60l40-22v22l40-22v22l40-22v22l40-22v22l40-22v22l40-22v90H0z"/>
    <path fill="#5a3a35" d="M18 44V6h18v38zM206 44V0h20v44z"/><path fill="#ffe2bd" d="M18 12h18v6H18zM206 8h20v6h-20z"/>
    <path fill="#3b2b33" d="M0 118h240v42H0z"/><path fill="#6d5560" d="M0 112h240v14H0z"/><path fill="#ffc928" d="${ulang(9, i => `M${i * 28 - 6} 126h14l-8 10h-14z`)}"/>
    ${[44, 120, 196].map((x, i) => `<g transform="translate(${x} 88)"><path fill="#17181d" d="M-14-24h28l9 9v30l-6 9h-34l-6-9v-30z"/>${i < 2 ? '<path fill="#e3172a" d="M-12-19h24l6 6v5h-36v-5z"/><path fill="#ffd9a0" d="M-12-3h9v7h-9zM3-3h9v7H3z"/>' : '<path fill="#8d97aa" d="M-12-19h24l6 6v5h-36v-5z"/><path fill="#4a5163" d="M-12-3h9v7h-9zM3-3h9v7H3z"/>'}</g>`).join('')}
    <path fill="#17181d" d="M154 0h12v36h10v8l-8 8h-4v-8h-8v8h-4l-8-8v-8h10z"/>`),
  kubu: L(`<path fill="#123c4a" d="M0 0h240v160H0z"/><path fill="#1f6470" d="M60 0h26L64 90H20zM168 0h22l46 90h-46z"/>
    <path fill="#0a222c" d="M0 130V70h14v-10h12v10h12v-10h12v10h16V34h10V24h12v10h12V24h12v10h16V24h12v10h12V24h12v10h10v36h14v-10h12v10h12v-10h12v10h12v60z"/>
    <path fill="#2f8a8f" d="M0 82h64v6H0zM176 82h64v6h-64zM78 46h84v6H78z"/><path fill="#d5fff4" d="M84 60h12v18H84zM144 60h12v18h-12zM22 98h12v14H22zM206 98h12v14h-12z"/>
    <path fill="#17181d" d="M100 130V86l10-12h20l10 12v44z"/><path fill="#e3172a" d="M106 92h28v5h-28zM106 104h28v5h-28zM106 116h28v5h-28z"/><path fill="#2a5560" d="M0 130h240v30H0z"/><path fill="#4b8b8f" d="M96 130h48l24 30H72z"/>`),
  titan: L(`<path fill="#7d0f1c" d="M0 0h240v160H0z"/><path fill="#c21f2c" d="M40 130V60l40-44h80l40 44v70z"/><path fill="#ff8a3c" d="M64 130V70l30-32h52l30 32v60z"/>
    <path fill="#17181d" d="M70 26l26 12 24-20 24 20 26-12v28l26 8 14 30v42h-34v-28l-12-8v44H76v-44l-12 8v28H30V92l14-30 26-8z"/>
    <path fill="#e3172a" d="M84 46l16 5 20-17 20 17 16-5v10l-24 9h-24l-24-9zM44 74l22-8 6 14-28 12zM196 74l-22-8-6 14 28 12zM104 88h32v26l-16 10-16-10z"/>
    <path fill="#fff1c9" d="M92 64l18 6v8l-18-6zM148 64l-18 6v8l18-6zM112 94h16v12l-8 6-8-6z"/><path fill="#3a0a14" d="M0 132h240v28H0z"/><path fill="#ff8a3c" d="M20 144h200l12 6H8z"/>`),
};
const KEPALA_O = svg('0 0 64 64', '<path fill="#0c1a3a" d="M29 0h6v9h-6zM17 6h30l15 15v26L47 62H17L2 47V21z"/><path fill="#fff" d="M19 11h26l12 12v22L45 57H19L7 45V23z"/><path fill="#0c1a3a" d="M13 24h38v13l-6 6H19l-6-6z"/><path class="mata" fill="#4fe3ff" d="M19 28h9v8h-9zM36 28h9v8h-9z"/><path fill="#1f6bff" d="M24 57l3-8h10l3 8z"/>', 'hurufo');
const LOGO_TG = '<svg viewBox="0 0 240 240" aria-hidden="true"><defs><linearGradient id="tgg" x1=".5" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#2AABEE"/><stop offset="1" stop-color="#229ED9"/></linearGradient></defs><circle cx="120" cy="120" r="120" fill="url(#tgg)"/><path fill="#fff" d="M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3.2 1 .4 3.1.2 4.7-1.8 19-9.6 65.1-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.9-16.5-11.2-26.8-18-11.9-7.8-4.2-12.1 2.6-19.1 1.8-1.8 32.5-29.8 33.1-32.3.1-.3.1-1.5-.6-2.1-.7-.6-1.7-.4-2.5-.2-1.1.2-17.9 11.4-50.6 33.5-4.8 3.3-9.1 4.9-13 4.8-4.3-.1-12.5-2.4-18.7-4.4-7.5-2.4-13.5-3.7-13-7.9.3-2.2 3.3-4.4 8.9-6.7z"/></svg>';
const KAKI = `<footer class="milik"><div class="mk"><a class="tgk" href="https://t.me/cgikhwann" target="_blank" rel="noopener" aria-label="Komuniti Telegram Cg. Ikhwan" title="Sertai Komuniti Cg. Ikhwan di Telegram">${LOGO_TG}</a>
<div><b class="mn">Math <span>Robot</span></b><span class="mp">Cikgu Ikhwan</span><a class="tgt" href="https://t.me/cgikhwann" target="_blank" rel="noopener">Sertai komuniti di Telegram →</a></div></div>
<div class="mh"><p class="mc">© 2026 Math Robot · <span>Hak cipta terpelihara</span></p><p class="mc mj">Percuma untuk guru dan murid · Dilarang dijual</p></div></footer>`;

/* ---------- pembantu ---------- */
function el(tag, cls, ...isi) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const x of isi) if (x != null) e.append(x);            // rentetan menjadi nod teks
  return e;
}
function gambar(s) { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstChild; }
const nombor = n => Math.round(n).toLocaleString('en');
const tukar = (e, s) => { if (e.textContent !== s) e.textContent = s; };
const diam = matchMedia('(prefers-reduced-motion: reduce)');
const gerak = (e, bingkai, o) => { if (!diam.matches) e.animate(bingkai, o); };
const langkah = k => Math.abs(parseInt(NAIK_TARAF[k].kesan, 10));   // satu sumber: teks kesan dalam config
const NILAI = {
  laser: t => `${SERANGAN.kuat.rosak + t * langkah('laser')}`,
  armor: t => `${t * langkah('armor')}%`,
  tenaga: t => `${PEMAIN.energy + t * langkah('tenaga')}`,
  laju: t => `${100 + t * langkah('laju')}%`,
};
const UNIT = { laser: 'Kuasa laser', armor: 'Kerosakan ditahan', tenaga: 'Energy penuh', laju: 'Kelajuan' };

export class UI {
  constructor(h) {
    this.h = h;
    this.akar = document.getElementById('ui');
    this.akar.textContent = '';
    this.sejak = 0; this.kini = null; this.S = {}; this.c = {};
    for (const n of ['menu', 'arena', 'taraf', 'cara', 'jeda', 'menang', 'kalah']) {
      const s = this.S[n] = el('section', `skrin s-${n}`);
      s.hidden = true; this.akar.append(s);
    }
    this.binaHud(); this.binaMenu(); this.binaTaraf(); this.binaCara(); this.binaJeda();
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && ['arena', 'taraf', 'cara'].includes(this.kini)) { this.h.klik(); this.skrin('menu'); }
    });
  }

  data() { return this.h.dataSimpan(); }

  /* Butang plat. Menu guna click supaya senarai boleh ditatal; permainan guna pointerdown. */
  butang(cls, isi, fn, label) {
    const b = el('button', `plat ${cls}`, ...[].concat(isi));
    b.type = 'button';
    if (label) b.setAttribute('aria-label', label);
    b.addEventListener('click', () => {
      if (performance.now() - this.sejak < (this.kini === 'menang' || this.kini === 'kalah' ? 700 : 280) || b.getAttribute('aria-disabled') === 'true') return;
      this.h.klik(); fn(b);
    });
    return b;
  }
  segera(b, fn) {
    b.addEventListener('pointerdown', e => { if (e.button > 0) return; e.preventDefault(); e.stopPropagation(); fn(); });
    b.addEventListener('click', e => { if (e.detail === 0) fn(); });   // papan kekunci sahaja
  }
  berikon(ikon, teks) { return [gambar(IKON[ikon]), el('span', 't', teks)]; }
  duit() { const n = el('b', '', '0'), e = el('p', 'plat duit', gambar(IKON.syiling), n); e.setAttribute('aria-label', 'Coins'); e.n = n; return e; }
  kepalaSkrin(tajuk) {
    const d = this.duit();
    const k = el('header', 'atas', this.butang('kotak putih', gambar(IKON.balik), () => this.skrin('menu'), 'Kembali ke menu'), el('h2', '', tajuk), d);
    k.duit = d.n; return k;
  }

  /* ---------- menu ---------- */
  binaMenu() {
    const s = this.S.menu, robot = el('span', 'l2', 'R');
    robot.append(gambar(KEPALA_O), 'BOT');
    const h1 = el('h1', 'tajuk', el('span', 'l1', 'MATH'), robot); h1.setAttribute('aria-label', 'Math Robot');
    this.bBunyi = this.butang('kotak putih', '', () => { const d = this.data(); this.h.bunyi(!d.bunyi); this.segarTetapan(); }, 'Bunyi');
    this.bKual = [['auto', 'Auto'], ['tinggi', 'Tinggi'], ['rendah', 'Rendah']].map(([k, t]) => {
      const b = el('button', '', t); b.type = 'button'; b.dataset.k = k;
      b.addEventListener('click', () => { if (this.data().kualiti === k) return; this.h.klik(); this.h.kualiti(k); this.segarTetapan(); });
      return b;
    });
    const seg = el('div', 'plat putih seg', el('span', 'seg-l', 'Grafik'), ...this.bKual); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Mutu grafik');
    this.duitMenu = this.duit();
    s.append(
      el('div', 'papan', el('div', 'isi',
        el('div', 'jenama', h1, el('p', 'plat sub', 'BATTLE OF INTELLIGENCE')),
        el('nav', 'pilih',
          this.fokusMenu = this.butang('kuning besar', this.berikon('main', 'PLAY'), () => this.h.main()),
          this.butang('putih', this.berikon('naik', 'ROBOT UPGRADE'), () => this.skrin('taraf')),
          this.butang('putih', this.berikon('arena', 'ARENA SELECT'), () => this.skrin('arena')),
          this.butang('putih', this.berikon('tanya', 'HOW TO PLAY'), () => this.skrin('cara')),
          el('div', 'tetapan', this.bBunyi, seg)))),
      this.duitMenu, gambar(KAKI));
  }
  segarTetapan() {
    const d = this.data();
    this.bBunyi.replaceChildren(gambar(IKON[d.bunyi ? 'bunyi' : 'senyap']));
    this.bBunyi.setAttribute('aria-pressed', String(!!d.bunyi));
    for (const b of this.bKual) b.setAttribute('aria-pressed', String(b.dataset.k === (d.kualiti || 'auto')));
  }

  /* ---------- pilih arena ---------- */
  isiArena() {
    const d = this.data(), s = this.S.arena, k = this.kepalaSkrin('ARENA SELECT'); k.duit.textContent = nombor(d.coins);
    const senarai = el('div', 'arena-s');
    ARENA.forEach((a, i) => {
      const buka = i < d.buka, jenis = [...new Set(a.gelombang.flat())];
      const st = el('span', 'bint'); for (let n = 0; n < 3; n++) { const g = gambar(IKON.bintang); if (n < (d.bintang[i] || 0)) g.classList.add('ada'); st.append(g); }
      const lawan = el('span', 'lawan', ...jenis.map(j => gambar(MUKA[j])), el('span', '', jenis.map(j => MUSUH[j].nama).join(', ')));
      const kad = this.butang(`putih kad${buka ? '' : ' tutup'}`, [
        el('span', 'lukis-b', gambar(PANDANG[a.id]), el('b', 'no', String(i + 1)), buka ? null : el('span', 'gembok', gambar(IKON.kunci))),
        el('span', 'kad-t', el('b', 'nama', a.nama),
          buka ? st : el('span', 'syarat', `Menangi ${ARENA[i - 1].nama} dahulu`), lawan)],
      () => this.h.pilihArena(i));
      if (!buka) kad.setAttribute('aria-disabled', 'true');
      if (buka) kad.setAttribute('aria-label', `Arena ${i + 1}, ${a.nama}, ${d.bintang[i] || 0} daripada 3 bintang`);
      senarai.append(kad);
    });
    s.replaceChildren(k, senarai);
  }

  /* ---------- naik taraf ---------- */
  binaTaraf() {
    const k = this.kTaraf = this.kepalaSkrin('ROBOT UPGRADE'), list = el('div', 'taraf-s');
    this.baris = {};
    for (const key of Object.keys(NAIK_TARAF)) {
      const pip = Array.from({ length: TAHAP_MAKS }, () => el('i')), kini = el('b'), lepas = el('b', 'lepas'), anak = gambar(ik('<path d="M3 9h10V4l9 8-9 8v-5H3z"/>'));
      const harga = el('b'), kurang = el('small');
      const beli = this.butang('kuning beli', [gambar(IKON.syiling), el('span', 'hg', harga, kurang)], () => {
        if (!this.h.beli(key)) return;
        this.segarTaraf();
        const t = this.data().taraf[key];
        if (pip[t - 1]) gerak(pip[t - 1], [{ transform: 'scale(2.200)' }, { transform: 'none' }], { duration: 320, easing: 'ease-out' });
        gerak(kini, [{ transform: 'translateX(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'ease-out' });
      });
      list.append(el('div', 'plat putih baris', el('span', 'bi', gambar(IKON[key])),
        el('div', 'bt', el('b', 'nama', NAIK_TARAF[key].nama), el('span', 'pip', ...pip), el('span', 'kesan', el('span', 'unit', UNIT[key]), el('span', 'nilai', kini, anak, lepas))), beli));
      this.baris[key] = { pip, kini, lepas, anak, harga, kurang, beli };
    }
    this.S.taraf.append(el('div', 'papan', el('div', 'isi', k, list)));
  }
  segarTaraf() {
    const d = this.data(); tukar(this.kTaraf.duit, nombor(d.coins));
    for (const [key, r] of Object.entries(this.baris)) {
      const t = d.taraf[key] || 0, maks = t >= TAHAP_MAKS, kos = NAIK_TARAF[key].kos[t], kurang = maks ? 0 : kos - d.coins;
      r.pip.forEach((p, i) => p.classList.toggle('ada', i < t));
      tukar(r.kini, NILAI[key](t)); tukar(r.lepas, maks ? '' : NILAI[key](t + 1)); r.anak.toggleAttribute('hidden', maks);
      tukar(r.harga, maks ? 'MAKS' : nombor(kos)); tukar(r.kurang, kurang > 0 ? `Kurang ${nombor(kurang)}` : '');
      r.beli.classList.toggle('maks', maks); r.beli.classList.toggle('miskin', kurang > 0);
      r.beli.setAttribute('aria-disabled', String(maks || kurang > 0));
      r.beli.setAttribute('aria-label', maks ? `${NAIK_TARAF[key].nama} sudah maksimum` : `Naik taraf ${NAIK_TARAF[key].nama}, ${kos} coins`);
    }
  }

  /* ---------- cara main ---------- */
  binaCara() {
    const kek = (t, c = '') => el('kbd', `kek ${c}`, t);
    const baris = (k, t) => el('li', '', el('span', 'kk', ...k), el('span', '', t));
    const tetikus = gambar(svg('0 0 24 32', '<path fill="#0c1a3a" d="M7 1h10l6 7v16l-6 7H7l-6-7V8z"/><path fill="#fff" d="M8 4h3v10H4V9zM4 16h16v7l-4 5H8l-4-5z"/><path fill="#ffc928" d="M13 4h3l4 5v5h-7z" transform="matrix(-1 0 0 1 24 0)"/><path fill="#fff" d="M13 4h3l4 5v5h-7z"/>', 'tikus'));
    const pc = el('section', 'cara-k', el('h3', '', 'Komputer'), el('ul', '',
      baris([el('span', 'wasd', kek('W', 'w'), kek('A'), kek('S'), kek('D'))], 'Bergerak'),
      baris([kek('Shift')], 'Berlari'), baris([kek('Space')], 'Melompat'), baris([kek('Q')], 'Dash, elak serangan'),
      baris([tetikus], 'Tembak laser biasa'), baris([kek('1'), kek('2'), kek('3')], 'Pilih jawapan')));
    const tel = el('section', 'cara-t', el('h3', '', 'Telefon'), gambar(svg('0 0 320 170', `
      <path fill="#0c1a3a" d="M16 4h288l12 12v138l-12 12H16L4 154V16z"/><path fill="#cfe0fb" d="M20 12h280l8 8v130l-8 8H20l-8-8V20z"/><path fill="#a9c3ee" d="M12 96h296v54l-8 8H20l-8-8z"/>
      <path fill="#fff" stroke="#0c1a3a" stroke-width="3" d="M104 20h112v18H104z"/><path fill="#1f6bff" d="M106 44h32v14h-32zM144 44h32v14h-32zM182 44h32v14h-32z"/>
      <circle cx="66" cy="112" r="34" fill="#fff" stroke="#0c1a3a" stroke-width="4"/><circle cx="76" cy="103" r="15" fill="#1f6bff" stroke="#0c1a3a" stroke-width="4"/>
      <circle cx="270" cy="118" r="25" fill="#ffc928" stroke="#0c1a3a" stroke-width="4"/><circle cx="218" cy="132" r="17" fill="#fff" stroke="#0c1a3a" stroke-width="4"/><circle cx="240" cy="84" r="17" fill="#fff" stroke="#0c1a3a" stroke-width="4"/>
      <g font-family="Russo One" font-size="15" text-anchor="middle" fill="#0c1a3a"><text x="270" y="124" font-size="18">1</text><text x="218" y="138">2</text><text x="240" y="90">3</text><text x="33" y="76">4</text></g>`, 'fon')),
      el('ol', 'senarai-t', el('li', '', 'Tembak laser'), el('li', '', 'Dash, elak serangan'), el('li', '', 'Lompat'), el('li', '', 'Joystick, tolak penuh untuk lari')));
    const jaw = (h, n, c) => el('span', `mj-j ${c || ''}`, el('small', '', h), n);
    const math = el('section', 'cara-m', el('h3', '', 'Laser matematik'),
      el('div', 'contoh', el('p', 'plat putih soal-c', '12 + 8 = ?'), el('div', '', jaw('A', '18'), jaw('B', '20', 'ok'), jaw('C', '22'))),
      el('ul', 'hukum', el('li', '', gambar(MUKA.mini), el('span', '', 'Dekati robot merah, soalan akan keluar.')),
        el('li', 'h-ok', gambar(IKON.betul), el('span', '', 'Betul: robot anda menembak laser kuat. Combo menambah Score.')),
        el('li', 'h-no', gambar(IKON.salah), el('span', '', 'Salah: musuh menyerang balas dan HP berkurang.')),
        el('li', 'h-en', gambar(IKON.tenaga), el('span', '', 'Setiap tembakan guna Energy. Kutip kristal untuk isi semula.'))));
    const k = this.kCara = this.kepalaSkrin('HOW TO PLAY');
    this.S.cara.append(k, el('div', 'cara-s', math, tel, pc));
  }

  /* ---------- jeda, menang, kalah ---------- */
  binaJeda() {
    this.S.jeda.append(el('div', 'papan', el('div', 'isi', el('h2', 'besar-t', 'Jeda'), el('nav', 'pilih',
      this.butang('kuning besar', this.berikon('main', 'SAMBUNG'), () => this.h.sambung()),
      this.butang('putih', this.berikon('ulang', 'ULANG'), () => this.h.ulang()),
      this.butang('putih', this.berikon('arena', 'MENU'), () => this.h.menu())),
      el('div', 'gelap', this.bGelap = this.butang('putih', el('span', 't', 'Skrin gelap? Tukar mod grafik'), () => { this.info.textContent = this.h.tukarPaparan(); }), this.info = el('p', '')))));
  }
  isiTamat(nama, d) {
    const menang = nama === 'menang', a = ARENA[d.arena] || ARENA[0], isi = el('div', 'isi');
    isi.append(el('h2', 'besar-t', menang ? 'Menang!' : 'Robot tumbang'),
      el('p', 'ket', menang ? (d.terakhir ? 'MEGA TITAN tumbang. Semua arena sudah ditawan.' : a.nama) : `${a.nama}. Naik taraf boleh membantu.`));
    if (menang) {
      const st = el('div', 'bint3'); st.setAttribute('role', 'img'); st.setAttribute('aria-label', `${d.bintang} daripada 3 bintang`);
      for (let n = 0; n < 3; n++) {
        const g = gambar(IKON.bintang); st.append(g);
        if (n < d.bintang) { g.classList.add('ada'); gerak(g, [{ transform: 'scale(2.400) rotate(-30deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: 250 + n * 220, easing: 'cubic-bezier(.2,.9,.3,1.200)', fill: 'backwards' }); }
      }
      isi.append(st);
    }
    const kira = (t, n, c) => el('div', c || '', el('dt', '', t), el('dd', '', ...[].concat(n)));
    isi.append(el('dl', 'kira', kira('Score', nombor(d.score)), kira('Coins', [gambar(IKON.syiling), `+${nombor(d.coins)}`]),
      kira('Jawapan betul', `${d.betul} / ${d.betul + d.salah}`), menang ? kira('Combo terbaik', `x${d.comboMaks}`) : null));
    const ke = s => () => { this.h.menu(); this.skrin(s); };
    const B = (c, i, t, f) => this.butang(c, this.berikon(i, t), f);
    isi.append(el('nav', 'pilih', ...(menang
      ? [d.terakhir ? B('kuning besar', 'arena', 'ARENA SELECT', ke('arena')) : B('kuning besar', 'main', 'SETERUSNYA', () => this.h.seterusnya()),
        B('putih', 'naik', 'ROBOT UPGRADE', ke('taraf')), B('putih', 'ulang', 'ULANG', () => this.h.ulang()), B('putih', 'arena', 'MENU', () => this.h.menu())]
      : [B('kuning besar', 'ulang', 'CUBA LAGI', () => this.h.ulang()), B('putih', 'naik', 'ROBOT UPGRADE', ke('taraf')), B('putih', 'arena', 'MENU', () => this.h.menu())])));
    this.S[nama].replaceChildren(el('div', 'papan', isi));
  }

  skrin(nama, data) {
    if (nama === 'jeda') this.info.textContent = this.h.infoPaparan?.() || '';
    if (nama === 'menu') { this.segarTetapan(); this.duitMenu.n.textContent = nombor(this.data().coins); }
    else if (nama === 'arena') this.isiArena();
    else if (nama === 'taraf') this.segarTaraf();
    else if (nama === 'cara') this.kCara.duit.textContent = nombor(this.data().coins);
    else if (nama === 'menang' || nama === 'kalah') this.isiTamat(nama, data);
    const dulu = this.kini; this.kini = nama; this.sejak = performance.now();
    document.body.dataset.skrin = nama;
    for (const [n, s] of Object.entries(this.S)) s.hidden = n !== nama;
    this.H.hidden = nama !== 'main' && nama !== 'jeda';
    this.H.inert = nama !== 'main';
    if (nama === 'main') { document.activeElement?.blur?.(); if (dulu !== 'jeda') this.kosongHud(); }
    else if (dulu) (this.S[nama].querySelector('.kuning:not([aria-disabled=true])') || this.S[nama].querySelector('button'))?.focus({ preventScroll: true });
    this.S[nama]?.scrollTo?.(0, 0);
  }

  /* ---------- HUD ---------- */
  binaHud() {
    const bar = (cls, nama, ikon) => {
      const isi = el('i', 'isi-b'), jejak = el('i', 'jejak'), n = el('b', 'n'), t = el('span', 'nm', nama);
      const e = el('div', `bar ${cls}`, ikon ? gambar(ikon) : null, t, el('div', 'trek', jejak, isi), n);
      return Object.assign(e, { isi, jejak, n, t });
    };
    this.bHp = bar('b-hp', 'HP'); this.bEn = bar('b-en', 'Energy');
    this.cn = el('b', '', 'x2'); this.combo = el('div', 'combo', el('span', '', 'Combo'), this.cn); this.combo.hidden = true;
    this.skor = el('b', '', '0'); this.syil = el('b', '', '0');
    this.pSyil = el('p', 'angka', gambar(IKON.syiling), this.syil); this.pSyil.setAttribute('aria-label', 'Coins');
    const bj = el('button', 'plat putih kotak b-jeda', gambar(IKON.jeda)); bj.type = 'button'; bj.setAttribute('aria-label', 'Jeda'); this.segera(bj, () => this.h.jeda());
    this.sas = bar('sasaran', ''); this.sas.hidden = true;
    this.soal = el('p', 'soal-t'); this.soal.setAttribute('aria-live', 'polite');
    this.jw = ['A', 'B', 'C'].map((h, i) => {
      const n = el('b'), tanda = el('span', 'tanda'), b = el('button', 'plat jw', el('span', 'hrf', h), n, tanda, el('kbd', 'ptj', String(i + 1)));
      b.type = 'button'; Object.assign(b, { nilai: n, tanda }); this.segera(b, () => { if (!this.beku) this.h.jawab(i); }); return b;
    });
    this.panel = el('div', 'plat putih panel', el('div', 'panel-i', this.soal, el('div', 'jw-s', ...this.jw))); this.panel.hidden = true;
    this.tun = el('p', 'petunjuk'); this.tun.hidden = true;
    this.pes = el('p', 'plat pesan'); this.pes.hidden = true; this.pes.setAttribute('role', 'status');
    this.gn = el('b'); this.gp = el('span', 'gp'); this.gel = el('div', 'gelombang', this.gn, this.gp); this.gel.hidden = true;
    this.vin = el('div', 'vinyet');
    this.H = el('div', 'hud', this.vin, el('div', 'kiri', this.bHp, this.bEn, this.combo),
      el('div', 'tengah', this.sas, this.panel, this.pes, this.tun),
      el('div', 'kanan', el('div', 'plat skor', el('p', 'angka', el('span', '', 'Score'), this.skor), this.pSyil), bj), this.gel);
    this.H.hidden = true; this.akar.prepend(this.H);
  }
  kosongHud() {
    clearTimeout(this.tPes); clearTimeout(this.tGel); this.pes.hidden = this.gel.hidden = this.tun.hidden = true;
    this.c = {}; this.combo.hidden = true; this.beku = false;
  }
  isiBar(b, k, nilai, maks) {
    const c = this.c, v = Math.ceil(nilai), p = Math.max(0, Math.min(1, nilai / maks)), s = p.toFixed(3);
    if (c[k + 's'] !== s) { c[k + 's'] = s; b.isi.style.transform = b.jejak.style.transform = `scaleX(${s})`; }
    if (c[k] !== v || c[k + 'm'] !== maks) { c[k] = v; c[k + 'm'] = maks; b.n.textContent = v; b.classList.toggle('rendah', p <= 0.3); }
  }
  hud(d) {
    const c = this.c;
    this.isiBar(this.bHp, 'hp', d.hp, d.hpMaks); this.isiBar(this.bEn, 'en', d.energy, d.energyMaks);
    if (c.score !== d.score) { c.score = d.score; this.skor.textContent = nombor(d.score); }
    if (c.coins !== d.coins) {
      if (c.coins < d.coins) gerak(this.pSyil, [{ transform: 'scale(1.180)' }, { transform: 'none' }], { duration: 160 });
      c.coins = d.coins; this.syil.textContent = nombor(d.coins);
    }
    if (c.combo !== d.combo) {
      const naik = d.combo > (c.combo || 0); c.combo = d.combo;
      this.combo.hidden = d.combo < 2;
      if (d.combo >= 2) { this.cn.textContent = `x${d.combo}`; if (naik) gerak(this.cn, [{ transform: 'scale(1.900) rotate(-8deg)' }, { transform: 'scale(.920)', offset: .6 }, { transform: 'none' }], { duration: 320, easing: 'ease-out' }); }
    }
  }
  soalan(q) {
    this.beku = false;
    if (!q) { this.panel.hidden = true; return; }
    const baru = this.panel.hidden;
    this.soal.textContent = q.teks;
    this.jw.forEach((b, i) => { b.nilai.textContent = q.pilihan[i]; b.classList.remove('ok', 'silap', 'pudar'); b.tanda.replaceChildren(); });
    this.panel.hidden = false;
    gerak(baru ? this.panel : this.soal, [{ transform: baru ? 'translateY(-24px)' : 'scale(.850)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 160, easing: 'ease-out' });
  }
  keputusan(p, b, ok) {
    this.beku = true;
    this.jw.forEach((e, i) => {
      const k = i === b ? 'ok' : i === p ? 'silap' : 'pudar'; e.classList.add(k);
      if (k !== 'pudar') e.tanda.replaceChildren(gambar(IKON[k === 'ok' ? 'betul' : 'salah']));
    });
    this.soal.textContent = this.soal.textContent.replace('?', this.jw[b].nilai.textContent);
    if (ok) gerak(this.jw[p], [{ transform: 'scale(.920)' }, { transform: 'scale(1.090)', offset: .4 }, { transform: 'none' }], { duration: 300 });
    else gerak(this.panel, [0, -9, 8, -6, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 340 });
  }
  sasaran(m) {
    const c = this.c;
    if (!m) { if (!this.sas.hidden) this.sas.hidden = true; c.sas = null; return; }
    if (c.sas !== m.nama + m.bos) { c.sas = m.nama + m.bos; this.sas.t.textContent = m.nama; this.sas.classList.toggle('bos', !!m.bos); }
    if (c.sasId !== m.id) { c.sasId = m.id; this.sas.jejak.style.transition = 'none'; requestAnimationFrame(() => { this.sas.jejak.style.transition = ''; }); }
    if (this.sas.hidden) this.sas.hidden = false;
    this.isiBar(this.sas, 'sh', Math.max(0, m.hp), m.hpMaks);
  }
  gelombang(n, jum) {
    this.gn.textContent = n === jum ? 'Gelombang akhir' : `Gelombang ${n}`;
    this.gp.replaceChildren(...Array.from({ length: jum }, (_, i) => el('i', i < n ? 'ada' : '')));
    this.gel.hidden = false;
    gerak(this.gel, [{ transform: 'translateX(-110%)' }, { transform: 'none', offset: .14, easing: 'linear' }, { transform: 'none', offset: .86, easing: 'ease-in' }, { transform: 'translateX(110%)' }], { duration: 1700, easing: 'ease-out', fill: 'forwards' });
    clearTimeout(this.tGel); this.tGel = setTimeout(() => { this.gel.hidden = true; }, 1680);
  }
  pesan(teks, masa = 1.4) {
    this.pes.textContent = teks; this.pes.hidden = false;
    gerak(this.pes, [{ transform: 'translateY(-10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 140 });
    clearTimeout(this.tPes); this.tPes = setTimeout(() => { this.pes.hidden = true; }, masa * 1000);
  }
  kena() { this.vin.getAnimations().forEach(a => a.cancel()); this.vin.animate([{ opacity: diam.matches ? .45 : 1 }, { opacity: 0 }], { duration: 480, easing: 'ease-out' }); }
  petunjuk(t) {
    if (this.c.tun === t) return;
    this.c.tun = t; this.tun.hidden = !t; if (t) this.tun.textContent = t;
  }
}
