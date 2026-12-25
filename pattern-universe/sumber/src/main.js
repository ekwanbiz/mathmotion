import { createWorld } from './world.js';
import { makeRng, generate, checkKristal, checkBunga, checkPredict, checkArca, xpFor, starsFor, rankFor, newSave, migrate, record, LENCANA, TYPES } from './logic.js';
import { bunyi } from './audio.js';

const KUNCI = 'pattern-universe', PUSINGAN = 3;
const CABARAN = {
  kristal: {
    nama: 'Laluan Kristal', ringkas: 'Kristal di laluan ini disusun mengikut pola berulang. Isi batu yang kosong supaya cahaya dapat mengalir hingga ke hujung.',
    tahap: ['Satu unit berulang', 'Warna dan bentuk berulang berasingan', 'Warna, bentuk dan saiz'],
    arahan: 'Seret kristal dari dulang ke batu yang kosong.',
  },
  bunga: {
    nama: 'Bunga Berkembang', ringkas: 'Bunga ini membesar mengikut peringkat. Kaji peringkat 1 hingga 3, kemudian tanam petak cahaya untuk membina peringkat 4.',
    tahap: ['Tambah 1 atau 2 petak setiap kali', 'Tambah 3 petak atau lebih', 'Beza yang membesar, dan ramalan'],
    arahan: 'Peringkat 3 sudah menyala. Ketik petak untuk menjadikannya peringkat 4.',
  },
  arca: {
    nama: 'Arca Berputar', ringkas: 'Setiap arca berpusing daripada arca sebelumnya mengikut satu peraturan. Pusingkan arca ungu ke arah yang betul.',
    tahap: ['Pusingan tetap yang mudah', 'Sudut lebih mencabar, dua arca', 'Dua gelang atau pusingan bertambah'],
    arahan: 'Seret arca ungu mengikut bulatan untuk memusingnya.',
  },
};
const KAWASAN = [['Pattern Garden', 'Dibuka'], ['Sequence Bridge', 'Belum dibina'], ['Fractal Explorer', 'Belum dibina'], ['Symmetry Mirror', 'Belum dibina'], ['Secret Code', 'Belum dibina']];

/* ---------- simpanan ---------- */
let simpan;
try { simpan = migrate(JSON.parse(localStorage.getItem(KUNCI))); } catch { simpan = newSave(); }
const tulis = () => { try { localStorage.setItem(KUNCI, JSON.stringify(simpan)); } catch { /* mod peribadi: main tanpa simpanan */ } };
bunyi.set(simpan.sound);

/* ---------- alat DOM ---------- */
const ui = document.getElementById('ui');
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const ikon = {
  balik: '<path d="M15 5l-7 7 7 7"/>', tutup: '<path d="M6 6l12 12M18 6L6 18"/>', petunjuk: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  buku: '<path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"/>', on: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>', off: '<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>',
};
const I = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ikon[n]}</svg>`;
const BINTANG = 'M12 2l3 6.6 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z';
const bintang = n => `<span class="bintang" role="img" aria-label="${n} daripada 3 bintang">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'ada' : ''}"><path d="${BINTANG}"/></svg>`).join('')}</span>`;
const nanti = ms => new Promise(r => setTimeout(r, ms));
let dunia, labels = {}, main = null, panel = null;

function setPanel(html, { gelap = true, rendah = false, kelas = '' } = {}) {
  tutupPanel();
  panel = el(`<div class="lapis ${gelap ? 'gelap' : ''}"><section class="panel ${rendah ? 'rendah' : ''} ${kelas}" role="dialog" aria-modal="${gelap}" tabindex="-1">${html}</section></div>`);
  ui.append(panel);
  // perisai seketika: ketikan berganda pada butang sebelum ini tidak menekan panel baharu
  const perisai = el('<div style="position:fixed;inset:0;pointer-events:auto;z-index:9"></div>'); panel.append(perisai); setTimeout(() => perisai.remove(), 350);
  const p = panel.firstElementChild;
  p.setAttribute('aria-label', p.querySelector('h2')?.textContent || '');
  p.focus({ preventScroll: true });
  if (gelap) panel.addEventListener('click', e => { if (e.target === panel && panel.dataset.tutup) tutupPanel(); });
  return p;
}
function tutupPanel() { panel?.remove(); panel = null; }
const mqTepi = matchMedia('(min-width:900px),(max-height:500px) and (orientation:landscape)');
const lebar = () => mqTepi.matches;

/* ---------- skrin mula ---------- */
function skrinMula() {
  const s = el(`<div id="mula"><div><h1>Pattern<br>Universe</h1><p class="tag">Discover the Hidden Patterns</p></div>
    <div class="kaki"><button class="btn" id="masuk">${simpan.plays ? 'Sambung meneroka' : 'Masuk ke hutan'}</button><small>TerokaMath, oleh Cikgu Ikhwan</small></div></div>`);
  ui.append(s);
  s.querySelector('#masuk').onclick = () => { bunyi.mula(); bunyi.main('grow'); s.classList.add('pergi'); s.style.pointerEvents = 'none'; s.querySelector('#masuk').disabled = true; setTimeout(() => s.remove(), 650); taman(); };
}

/* ---------- taman ---------- */
const tumbuh = () => Object.fromEntries(TYPES.map(t => [t, simpan.best[t].filter(Boolean).length]));
function kosongkan() { ui.querySelectorAll('.hud,.stesen,#arahan').forEach(e => e.remove()); labels = {}; tutupPanel(); }

function taman() {
  kosongkan(); main = null;
  dunia.setInsets({ top: 84, bottom: 40 }); dunia.home(); dunia.setGrowth(tumbuh());
  const r = rankFor(simpan.xp), pct = r.next ? (simpan.xp - r.min) / (r.next - r.min) * 100 : 100;
  const h = el(`<header class="hud atas"><button id="pangkat" aria-label="Buka buku penjelajah"><div><b>${r.nama}</b><span>${simpan.xp}${r.next ? ' / ' + r.next : ''} XP</span></div><div class="bar" style="display:block"><i style="width:${pct}%"></i></div></button><span class="renggang"></span>
    <button class="bulat" id="buku" aria-label="Buku penjelajah">${I('buku')}</button><button class="bulat" id="bunyi" aria-label="Bunyi" aria-pressed="${simpan.sound}">${I(simpan.sound ? 'on' : 'off')}</button></header>`);
  ui.append(h);
  h.querySelector('#pangkat').onclick = h.querySelector('#buku').onclick = buku;
  h.querySelector('#bunyi').onclick = e => { simpan = { ...simpan, sound: !simpan.sound }; tulis(); bunyi.mula(); bunyi.set(simpan.sound); bunyi.main('tap'); const b = e.currentTarget; b.innerHTML = I(simpan.sound ? 'on' : 'off'); b.setAttribute('aria-pressed', simpan.sound); };
  for (const t of TYPES) {
    const b = labels[t] = el(`<button class="stesen" data-t="${t}"><b>${CABARAN[t].nama}</b><span class="permata" aria-label="${tumbuh()[t]} daripada 3 tahap siap">${simpan.best[t].map(n => `<i class="${n ? 'ada' : ''}"></i>`).join('')}</span></button>`);
    b.onclick = () => stesen(t); ui.append(b);
  }
}
function letakLabel() {
  requestAnimationFrame(letakLabel);
  if (!labels.kristal) return;
  const p = dunia.stationPoints();
  for (const t in labels) {
    const b = labels[t], w = b.offsetWidth, q = p[t];
    const x = Math.max(8, Math.min(innerWidth - w - 8, q.x - w / 2)), y = Math.max(76, Math.min(innerHeight - 70, q.y + 26));
    b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
}

function stesen(t) {
  if (main || panel) return;
  bunyi.mula(); bunyi.main('pick');
  const c = CABARAN[t];
  const p = setPanel(`<div class="kepala"><h2>${c.nama}</h2><button class="bulat" data-x aria-label="Tutup">${I('tutup')}</button></div><p>${c.ringkas}</p>
    <div class="tahap">${c.tahap.map((d, i) => `<button data-l="${i + 1}"><b>Tahap ${i + 1}</b><span>${d}</span>${bintang(simpan.best[t][i])}</button>`).join('')}</div>`);
  panel.dataset.tutup = 1;
  p.querySelector('[data-x]').onclick = tutupPanel;
  p.querySelectorAll('[data-l]').forEach(b => b.onclick = () => mulaMain(t, +b.dataset.l));
}

const LENCANA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500l9 5.200v10.600l-9 5.200-9-5.200V6.700z"/><path d="M12 6l4.500 6-4.500 6-4.500-6z" fill="none" stroke="#7a4b00"/></svg>';
function buku() {
  if (panel) return;
  const r = rankFor(simpan.xp);
  const p = setPanel(`<div class="kepala"><h2>Buku penjelajah</h2><button class="bulat" data-x aria-label="Tutup">${I('tutup')}</button></div>
    <p>Pangkat ${r.lv}: ${r.nama}. ${r.next ? `${r.next - simpan.xp} XP lagi untuk naik pangkat.` : 'Pangkat tertinggi sudah dicapai.'}</p>
    <h3>Lencana</h3><div class="senarai">${LENCANA.map(l => `<div class="lencana ${simpan.lencana.includes(l.id) ? 'ada' : ''}">${LENCANA_SVG}<b>${l.nama}</b><span>${simpan.lencana.includes(l.id) ? 'Diperoleh. ' : ''}${l.syarat}</span></div>`).join('')}</div>
    <h3>Kawasan hutan</h3><ul class="kawasan">${KAWASAN.map(([n, s], i) => `<li class="${i ? '' : 'buka'}"><b>${n}</b><span>${s}</span></li>`).join('')}</ul>
    <button class="kecil" data-padam>Padam kemajuan</button>
    <footer class="milik"><div class="mk"><a class="tgk" href="https://t.me/cgikhwann" target="_blank" rel="noopener" aria-label="Komuniti Telegram Cg. Ikhwan"><svg viewBox="0 0 240 240"><circle cx="120" cy="120" r="120" fill="#27a4e4"/><path fill="#fff" d="M54.300 118.800c35-15.200 58.300-25.300 70-30.200 33.300-13.900 40.300-16.300 44.800-16.400 1 0 3.200.2 4.700 1.400 1.200 1 1.500 2.300 1.700 3.300.2 1 .4 3.100.2 4.700-1.800 19-9.600 65.100-13.600 86.300-1.700 9-5 12-8.200 12.300-7 .6-12.300-4.600-19-9-10.600-6.900-16.500-11.200-26.800-18-11.900-7.800-4.200-12.100 2.600-19.100 1.800-1.800 32.500-29.800 33.100-32.300.1-.3.1-1.500-.6-2.100-.7-.6-1.700-.4-2.500-.2-1.100.2-17.900 11.400-50.600 33.500-4.800 3.300-9.100 4.900-13 4.800-4.300-.1-12.500-2.400-18.700-4.400-7.500-2.400-13.500-3.700-13-7.900.3-2.200 3.300-4.400 8.900-6.700z"/></svg></a><div><b class="mn">Pattern Universe</b><span>Cikgu Ikhwan</span><a class="tgt" href="https://t.me/cgikhwann" target="_blank" rel="noopener">Sertai komuniti di Telegram →</a></div></div><p>© 2026 Pattern Universe · Hak cipta terpelihara</p><p class="mj">Percuma untuk guru dan murid · Dilarang dijual</p></footer>`);
  panel.dataset.tutup = 1;
  p.querySelector('[data-x]').onclick = tutupPanel;
  const d = p.querySelector('[data-padam]');
  d.onclick = () => {
    if (!d.dataset.sah) { d.dataset.sah = 1; d.textContent = 'Ketik sekali lagi untuk padam semua XP, bintang dan lencana'; d.disabled = true; setTimeout(() => { d.disabled = false; }, 800); return; }
    simpan = { ...newSave(), sound: simpan.sound }; tulis(); taman();
  };
}

/* ---------- permainan ---------- */
function mulaMain(t, level) {
  kosongkan();
  const rng = makeRng((Date.now() ^ Math.random() * 2 ** 31) >>> 0);
  main = { t, level, rng, ke: 0, salah: 0, petunjuk: 0, lama: '' };
  const c = CABARAN[t];
  ui.append(el(`<header class="hud atas"><button class="bulat" id="keluar" aria-label="Kembali ke taman">${I('balik')}</button><div id="maklum"><b>${c.nama}, Tahap ${level}</b><span class="permata"></span></div><button class="bulat" id="petunjuk" aria-label="Petunjuk">${I('petunjuk')}</button></header>`));
  ui.append(el('<div id="arahan" role="status" aria-live="polite"></div>'));
  ui.append(el(t === 'kristal' ? '<footer class="hud bawah" hidden></footer>' : '<footer class="hud bawah"><span id="bacaan"></span><button class="btn" id="semak">Semak</button></footer>'));
  ui.querySelector('#keluar').onclick = taman;
  ui.querySelector('#petunjuk').onclick = mintaPetunjuk;
  const s = ui.querySelector('#semak'); if (s) s.onclick = semak;
  pusingan();
}
const cakap = (teks, kelas = '') => { const a = ui.querySelector('#arahan'); if (a) { a.className = kelas; a.textContent = teks; } };
const goyang = e => { e.classList.remove('goyang'); void e.offsetWidth; e.classList.add('goyang'); };
const baca = teks => { const b = ui.querySelector('#bacaan'); if (b) b.textContent = teks; };
const SENTUH = matchMedia('(pointer:coarse)').matches; // jauhkan objek daripada zon leret-ke-rumah iPhone
const insetMain = t => dunia.setInsets({ top: ruangArahan() + 8, bottom: t === 'kristal' ? (SENTUH ? 38 : 20) : (SENTUH ? 98 : 84) });
const petunjukPenuh = (p, i) => p.hints[i] + (p.type === 'kristal' && p.level > 1 && i === 1 ? ` Jalur berwarna untuk warna, jalur putih dan ungu muda untuk bentuk${p.level === 3 ? ', jalur emas untuk saiz' : ''}.` : '');
const AJAK = ' Ketik mentol untuk petunjuk.';
/** Ruang bagi mesej paling panjang ditetapkan sekali setiap pusingan, supaya papan tidak bergerak bila mesej bertukar. */
function ruangArahan() {
  const a = ui.querySelector('#arahan'), s = a.textContent, p = main.p; let b = 0;
  const panjang = { kristal: 'Belum padan. Semak semula warna, bentuk dan saiz kristal itu.' + AJAK, bunga: '10 petak tidak kena pada tempatnya. Lihat arah bunga ini membesar.' + AJAK, arca: 'Arca 4 dan Arca 5 belum mengikut pola. Bandingkan dengan arca kelabu.' + AJAK }[p.type];
  for (const t of [petunjukPenuh(p, 0), petunjukPenuh(p, 1), panjang]) { a.textContent = t; b = Math.max(b, a.getBoundingClientRect().bottom); }
  a.textContent = s; return b;
}
const TETAP = {
  kristal: 'Kristal ini sudah di tempatnya. Seret kristal dari dulang di bawah.', penuh: 'Batu itu sudah berisi. Cari batu yang kosong.', kosong: 'Pilih satu kristal dari dulang dahulu.',
  petak: 'Petak hijau ialah peringkat 3. Tanam petak baharu di sekelilingnya.', arca: 'Arca kelabu sudah betul. Pusingkan arca ungu.',
};

function pusingan() {
  tutupPanel();
  const m = main, t = m.t;
  let p, tanda;
  do { p = generate(t, m.level, m.rng); tanda = JSON.stringify([p.seq, p.stages, p.items]); } while (tanda === m.lama);
  Object.assign(m, { p, lama: tanda, isi: new Set(), sel: p.given, sudut: {}, h: 0, salahKini: 0, tamat: false, sah: false, disemak: '' });
  ui.querySelector('#maklum .permata').innerHTML = Array.from({ length: PUSINGAN }, (_, i) => `<i class="${i < m.ke ? 'ada' : i === m.ke ? 'kini' : ''}"></i>`).join('');
  const mentol = ui.querySelector('#petunjuk'); mentol.hidden = false; mentol.setAttribute('aria-label', 'Petunjuk');
  const bawah = ui.querySelector('.hud.bawah'); if (t !== 'kristal') bawah.hidden = false;
  insetMain(t);
  cakap(t === 'arca' && p.items[0].inner != null ? 'Dua gelang, dua pola. Pusingkan gelang luar dan gelang dalam pada arca ungu.' : CABARAN[t].arahan);
  if (t === 'bunga') baca(`${p.given.length} petak`);
  if (t === 'arca') { for (const i of p.blanks) m.sudut[i] = { ...p.start }; bacaSudut(p.blanks[0]); }
  dunia.startPuzzle(p, {
    onPlace(i, k) {
      if (m !== main || m.tamat) return false; m.sah = false;
      if (!checkKristal(p, i, k)) { salah(ciriSalah(p.seq[i], k)); return false; }
      m.isi.add(i);
      if (m.isi.size === p.blanks.length) selesai();
      else cakap(`Betul. ${p.blanks.length - m.isi.size} batu lagi.`);
      return true;
    },
    onFixed(k) { if (m === main && !m.tamat) cakap(TETAP[k]); },
    onCells(sel) { if (m !== main || m.tamat) return; m.sah = false; m.sel = sel; baca(`${sel.length} petak`); },
    onAngles(a) { if (m !== main || m.tamat) return; m.sah = false; let ubah = p.blanks[0]; for (const i in a) { const q = m.sudut[i]; if (q.outer !== a[i].outer || q.inner !== a[i].inner) ubah = +i; m.sudut[i] = { ...a[i] }; } bacaSudut(ubah); },
  });
}
const norma = d => ((Math.round(d) % 360) + 360) % 360;
const bacaSudut = i => { const s = main.sudut[i]; baca(`Arca ${i + 1}: ${norma(s.outer)}°${s.inner != null ? `, dalam ${norma(s.inner)}°` : ''}`); };
function ciriSalah(j, k) {
  const x = [j.color !== k.color && 'warna', j.shape !== k.shape && 'bentuk', j.size !== k.size && 'saiz'].filter(Boolean);
  return `Belum padan. Semak semula ${x.length > 1 ? x.slice(0, -1).join(', ') + ' dan ' + x.at(-1) : x[0]} kristal itu.`;
}

function salah(teks) {
  const m = main; m.sah = false; m.salah++; m.salahKini++;
  cakap(teks + (m.salahKini >= 2 && m.h < 2 ? AJAK : ''), 'salah');
}
function semak() {
  const m = main, p = m.p; if (m.tamat) return;
  // jawapan yang sama disemak dua kali tidak dikira sebagai kesilapan baharu
  const jawab = JSON.stringify([m.sel && [...m.sel].map(String).sort(), m.sudut]);
  if (jawab === m.disemak) { goyang(ui.querySelector('#arahan')); return dunia.feedback('bad', m.t === 'bunga' ? checkBunga(p, m.sel) : { wrong: p.blanks.filter(i => !checkArca(p, i, m.sudut[i])) }); } m.disemak = jawab;
  if (m.t === 'bunga') {
    if (m.sel.length === p.given.length) return cakap('Belum ada petak baharu. Ketik petak untuk menanam.');
    const r = checkBunga(p, m.sel);
    if (r.ok) return selesai();
    dunia.feedback('bad', r);
    const beza = p.target.cells.length - m.sel.length;
    salah(r.extra.length ? `${r.extra.length} petak tidak kena pada tempatnya. Lihat arah bunga ini membesar.` : beza > 0 ? 'Bentuknya belum cukup besar untuk peringkat 4.' : 'Bandingkan bentuknya dengan peringkat 3.');
  } else {
    if (p.blanks.every(i => norma(m.sudut[i].outer) === norma(p.start.outer) && (p.start.inner == null || norma(m.sudut[i].inner) === norma(p.start.inner)))) return cakap(CABARAN.arca.arahan);
    const x = p.blanks.filter(i => !checkArca(p, i, m.sudut[i]));
    if (!x.length) return selesai();
    dunia.feedback('bad', { wrong: x });
    salah(`${x.map(i => 'Arca ' + (i + 1)).join(' dan ')} belum mengikut pola. Bandingkan dengan arca kelabu.`);
  }
}
function mintaPetunjuk() {
  const m = main; if (!m || m.tamat) return;
  const mentol = ui.querySelector('#petunjuk'); mentol.disabled = true; setTimeout(() => { mentol.disabled = false; }, 500);
  if (m.h < 2) {
    dunia.hint(m.h + 1); m.petunjuk++;
    const t = petunjukPenuh(m.p, m.h++);
    cakap(t, 'petunjuk'); bunyi.main('grow');
    if (m.h === 2) ui.querySelector('#petunjuk').setAttribute('aria-label', 'Tunjukkan jawapan');
  } else if (m.sah) { m.sah = false; m.salah += 3; m.p.tunjuk = true; selesai(); }
  else { m.sah = true; cakap('Ketik mentol sekali lagi untuk melihat jawapan. Bintang akan berkurang.', 'petunjuk'); }
}

async function selesai() {
  const m = main, p = m.p; m.tamat = true; m.sah = false;
  dunia.lock(true); ui.querySelector('#petunjuk').hidden = true;
  const bawah = ui.querySelector('.hud.bawah'); bawah.hidden = true;
  if (p.tunjuk) { cakap('Lihat bagaimana pola ini lengkap.'); dunia.solve(); await nanti(1300); }
  else { cakap(['Tepat. Polanya lengkap.', 'Betul. Cahaya mengalir semula.', 'Kena pada polanya.'][m.ke % 3]); dunia.feedback('good'); await nanti(1500); }
  if (m !== main) return;
  if (p.predict) await ramalan(m);
  if (m === main) terang(m);
}

function ramalan(m) {
  const p = m.p, { n, answer } = p.predict, maks = answer < 90 ? 100 : answer < 180 ? 200 : 300;
  cakap('');
  return new Promise(siap => {
    let v = p.counts[3], cuba = 0, akhir = null;
    const q = setPanel(`<h2>Berapa petak pada peringkat ${n}?</h2><p>Peringkat 1 hingga 4 ada ${p.counts.join(', ')} petak.</p>
      <div class="ramal"><output>${v}</output><button data-d="-1" aria-label="Kurang satu">−</button><div class="gelongsor"><input type="range" min="0" max="${maks}" value="${v}" aria-label="Bilangan petak"></div><button data-d="1" aria-label="Tambah satu">+</button></div>
      <p class="maklumbalas" role="status"></p><button class="btn lebar" data-ok>Semak ramalan</button>`, { gelap: false, rendah: false });
    insetPanel();
    const o = q.querySelector('output'), r = q.querySelector('input'), f = q.querySelector('.maklumbalas');
    const set = x => { v = Math.max(0, Math.min(maks, x)); o.textContent = v; r.value = v; };
    r.oninput = () => set(+r.value);
    // gelongsor dikawal sendiri: di iPhone, gelongsor biasa hanya bergerak jika hujung kecilnya disentuh tepat
    const g = q.querySelector('.gelongsor'), ikut = e => { const k = g.getBoundingClientRect(); set(Math.round((e.clientX - k.left - 17) / (k.width - 34) * maks)); };
    g.onpointerdown = e => { g.setPointerCapture?.(e.pointerId); g.dataset.seret = 1; ikut(e); }; g.onpointermove = e => { if (g.dataset.seret) ikut(e); }; g.onpointerup = g.onpointercancel = () => { delete g.dataset.seret; };
    q.querySelectorAll('[data-d]').forEach(b => {
      let j = 0, ulang = false; const d = +b.dataset.d, henti = () => { clearTimeout(j); clearInterval(j); };
      b.onpointerdown = () => { henti(); ulang = false; j = setTimeout(() => { ulang = true; j = setInterval(() => { if (!b.isConnected) return henti(); set(v + d); }, 70); }, 380); };
      b.onpointerup = b.onpointercancel = b.onpointerleave = henti;
      b.onclick = () => { if (ulang) { ulang = false; return; } bunyi.main('turn'); set(v + d); };
    });
    q.querySelector('[data-ok]').onclick = () => {
      if (checkPredict(p, v)) { bunyi.main('good'); return siap(); }
      goyang(f); if (v === akhir) { bunyi.main('bad'); f.textContent ||= 'Cuba nombor lain.'; return; } akhir = v;
      cuba++; m.salah++; bunyi.main('bad');
      const b = p.counts.slice(1).map((c, i) => c - p.counts[i]);
      if (cuba >= 4) { set(answer); f.textContent = `Jawapannya ${answer}. Lihat sebabnya selepas ini.`; const k = q.querySelector('[data-ok]'); k.textContent = 'Lihat penerangan'; k.onclick = siap; return; }
      f.textContent = cuba === 1 ? (v < answer ? 'Lebih banyak daripada itu.' : 'Kurang daripada itu.') + ` Beza setakat ini: ${b.join(', ')}.` : `Teruskan beza ${b.join(', ')} satu demi satu hingga peringkat ${n}.`;
    };
  });
}
function insetPanel() {
  const r = panel.firstElementChild.getBoundingClientRect();
  dunia.setInsets(lebar() ? { top: 90, bottom: 30, right: innerWidth - r.left } : { top: 78, bottom: Math.min(innerHeight * .66, panel.firstElementChild.offsetHeight) + 8 });
}
const selamat = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function terang(m) {
  const e = m.p.explain, akhir = m.ke === PUSINGAN - 1;
  dunia.reveal(); cakap('');
  const p = setPanel(`<h2>${selamat(e.tajuk)}</h2>${e.rumus ? `<p class="rumus">${selamat(e.rumus)}</p>` : ''}<p class="terang">${selamat(e.teks).replace(/ (?=(Warna:|Bentuk:|Saiz:|Untuk |Gandaan |Baki 0|Satu pusingan |Pada peringkat ))/g, '\n')}</p><div class="tetap"><button class="btn lebar" data-ok>${akhir ? 'Lihat hasil' : 'Teka-teki seterusnya'}</button></div>`, { gelap: false, rendah: true });
  insetPanel();
  p.querySelector('[data-ok]').onclick = () => { m.ke++; akhir ? hasil(m) : pusingan(); };
}

function hasil(m) {
  const stars = starsFor(m.salah, m.petunjuk), xp = xpFor(m.level, m.salah, m.petunjuk), dulu = simpan, r0 = rankFor(dulu.xp);
  simpan = record(simpan, m.t, m.level, { stars, xp }); tulis();
  const r = rankFor(simpan.xp), baru = LENCANA.filter(l => simpan.lencana.includes(l.id) && !dulu.lencana.includes(l.id));
  const pct = x => r.next ? Math.max(0, (x - r.min) / (r.next - r.min) * 100) : 100, tumbuhBaru = !dulu.best[m.t][m.level - 1];
  kosongkan(); dunia.home(); dunia.setGrowth(tumbuh()); bunyi.main('menang');
  const p = setPanel(`<h2>${CABARAN[m.t].nama}, Tahap ${m.level} selesai</h2>${bintang(stars)}<div class="xp" aria-label="${xp} XP">+0 XP</div>
    <p>${r.lv > r0.lv ? `Naik pangkat: ${r.nama}.` : r.next ? `${r.nama}, ${r.next - simpan.xp} XP lagi untuk naik pangkat.` : r.nama} ${tumbuhBaru ? 'Tumbuhan baharu menyala di taman.' : ''}</p><div class="bar"><i style="width:${pct(dulu.xp)}%"></i></div>
    ${stars < 3 ? '<p>Tiga bintang untuk permainan tanpa salah dan tanpa petunjuk.</p>' : ''}
    <div class="aksi"><button class="btn dua" data-taman>Kembali ke taman</button>${m.level < 3 ? `<button class="btn" data-lagi="${m.level + 1}">Tahap ${m.level + 1}</button>` : `<button class="btn" data-lagi="${m.level}">Main semula</button>`}</div>
    ${baru.map(l => `<div class="lencana ada">${LENCANA_SVG}<b>Lencana baharu: ${l.nama}</b><span>${l.syarat}</span></div>`).join('')}`, { gelap: false, kelas: 'hasil' });
  const x = p.querySelector('.xp'), t0 = performance.now();
  const kira = t => { const k = Math.min(1, Math.max(0, (t - t0 - 500) / 900)); x.textContent = `+${Math.round(xp * k)} XP`; if (k < 1 && x.isConnected) requestAnimationFrame(kira); }; requestAnimationFrame(kira);
  setTimeout(() => { p.querySelector('.bar i').style.width = pct(simpan.xp) + '%'; }, 500);
  p.querySelector('[data-taman]').onclick = taman;
  p.querySelector('[data-lagi]').onclick = e => mulaMain(m.t, +e.currentTarget.dataset.lagi);
}

/* ---------- mula ---------- */
try {
  dunia = createWorld(document.getElementById('dunia'), { onStation: stesen, onSound: n => bunyi.main(n) });
  dunia.setInsets({ top: 84, bottom: 40 }); dunia.home({ immediate: true }); dunia.setGrowth(tumbuh());
  skrinMula(); letakLabel();
  addEventListener('resize', () => { if (main && !panel) insetMain(main.t); else if (main && panel) insetPanel(); });
  addEventListener('pointerup', () => bunyi.mula());
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (panel?.dataset.tutup) tutupPanel(); } });
  if (location.hash === '#uji') window.PU = { dunia, get main() { return main; }, get simpan() { return simpan; } };
} catch (e) {
  if (e.message !== 'WEBGL') throw e;
  ui.append(el('<div id="mula"><div><h1>Pattern<br>Universe</h1><p class="tag">Pelayar ini tidak dapat memaparkan grafik 3D. Buka permainan ini dalam Chrome atau Safari versi terkini.</p></div></div>'));
}
