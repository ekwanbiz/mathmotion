/* ---------- UTILITI ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
/** html -> elemen pertama */
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const tunggu = ms => new Promise(r => setTimeout(r, ms));
const kurangGerak = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const buatRng = benih => () => { benih |= 0; benih = benih + 0x6D2B79F5 | 0; let t = Math.imul(benih ^ benih >>> 15, 1 | benih); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const Acak = {
  int: (rng, a, b) => a + Math.floor(rng() * (b - a + 1)),
  pilih: (rng, arr) => arr[Math.floor(rng() * arr.length)],
  kocok: (rng, arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
};

/* ---------- IKON (garis 2px, 24x24) ---------- */
const ikon = (nama, kelas = '') => {
  const d = {
    balik: '<path d="M15 5l-7 7 7 7"/>', ulang: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v5h5"/>',
    bunyi: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
    senyap: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/>',
    kunci: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    masa: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
    main: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', betul: '<path d="M4.5 12.5l5 5L19.5 7"/>', silang: '<path d="M6 6l12 12M18 6L6 18"/>',
    naik: '<path d="M12 20V5M5.5 11.5L12 5l6.5 6.5"/>', tanya: '<path d="M8.5 9a3.5 3.5 0 1 1 5 3.2c-1 .6-1.5 1.2-1.5 2.3"/><path d="M12 18.2v.1"/>',
    kotak: '<path d="M4 8l8-4 8 4v8.5L12 21l-8-4.5z"/><path d="M4 8l8 4.5L20 8M12 12.5V21"/>', gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>',
  }[nama];
  return `<svg class="ik ${kelas}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
};
const ikonSyiling = '<svg class="ik-isi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#FFC21A" stroke="#17293B" stroke-width="2"/><path d="M12 7v10M9 9.5h4.5a2 2 0 0 1 0 4H9.5" fill="none" stroke="#17293B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ikonBintang = penuh => `<svg class="ik-isi bintang${penuh ? ' penuh' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" fill="${penuh ? '#FFC21A' : '#D5DEE5'}" stroke="#17293B" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const bintangHtml = n => `<span class="brs-bintang" role="img" aria-label="${n} daripada 3 bintang">${[1, 2, 3].map(i => ikonBintang(i <= n)).join('')}</span>`;

/* ---------- SIMPANAN ---------- */
const KUNCI = 'kilang-pecahan-v1';
const HARGA_BUKA = { 1: 0, 2: 40, 3: 90, 4: 150, 5: 220 };
const HARGA_ARAS = [30, 70, 140];            // aras 0->1, 1->2, 2->3
const NAMA_TAHAP = ['Mudah', 'Sederhana', 'Sukar'];
const GELARAN = ['Bengkel Kecil', 'Bengkel Sibuk', 'Kilang Baharu', 'Kilang Kampung', 'Kilang Daerah', 'Kilang Bandar', 'Kilang Negeri', 'Kilang Negara', 'Kilang Antarabangsa', 'Kilang Terulung'];
const Simpanan = (() => {
  const asal = () => ({ v: 1, syiling: 0, dibuka: { 1: true }, aras: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, bintang: {}, stok: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, pesanan: 0, bunyi: true, pernah: {} });
  const bulat = (x, maks = 1e9) => Number.isFinite(x) && x > 0 ? Math.min(maks, Math.floor(x)) : 0;
  /** Bersihkan data lama/rosak supaya game sentiasa boleh dibuka. */
  const pulih = d => {
    const s = asal();
    if (!d || typeof d !== 'object') return s;
    s.syiling = bulat(d.syiling); s.pesanan = bulat(d.pesanan); s.bunyi = d.bunyi !== false;
    for (let i = 1; i <= 5; i++) {
      s.dibuka[i] = i === 1 || !!(d.dibuka && d.dibuka[i]);
      s.aras[i] = bulat(d.aras && d.aras[i], 3);
      s.stok[i] = bulat(d.stok && d.stok[i], 999);
      for (let t = 1; t <= 3; t++) { const b = bulat(d.bintang && d.bintang[i + '-' + t], 3); if (b) s.bintang[i + '-' + t] = b; }
    }
    if (d.pernah && typeof d.pernah === 'object') for (const k of Object.keys(d.pernah)) s.pernah[k] = !!d.pernah[k];
    return s;
  };
  let S = asal();
  try { S = pulih(JSON.parse(localStorage.getItem(KUNCI))); } catch (e) { /* mula baharu */ }
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(S)); } catch (e) { /* mod peribadi */ } };
  const api = {
    get s() { return S; }, simpan, pulih,
    set(fn) { fn(S); simpan(); document.dispatchEvent(new CustomEvent('kilang:ubah')); },
    padam() { const b = S.bunyi; S = asal(); S.bunyi = b; simpan(); document.dispatchEvent(new CustomEvent('kilang:ubah')); },
    bintang: (id, t) => S.bintang[id + '-' + t] || 0,
    jumlahBintang: () => Object.values(S.bintang).reduce((a, b) => a + b, 0),
    /** bilangan syif (misi x tahap) yang pernah disiapkan, maksimum 15 */
    misiSelesai: () => Object.keys(S.bintang).length,
    tahapKilang: () => 1 + Math.floor(api.jumlahBintang() / 5),       // 1..10
    gelaran: () => GELARAN[api.tahapKilang() - 1],
    tahapTerbuka: (id, t) => !!S.dibuka[id] && (t === 1 || api.bintang(id, t - 1) > 0),
    /** null jika boleh dibeli; jika tidak, ayat sebab */
    halanganBuka(id) {
      if (S.dibuka[id]) return 'Sudah dibuka';
      if (!S.dibuka[id - 1] || !api.bintang(id - 1, 1)) return 'Siapkan tahap Mudah di mesin sebelumnya dahulu';
      if (S.syiling < HARGA_BUKA[id]) return `Perlu ${HARGA_BUKA[id] - S.syiling} syiling lagi`;
      return null;
    },
    buka(id) { if (api.halanganBuka(id)) return false; api.set(s => { s.syiling -= HARGA_BUKA[id]; s.dibuka[id] = true; }); return true; },
    hargaAras: id => S.aras[id] >= 3 ? null : HARGA_ARAS[S.aras[id]],
    naikAras(id) { const h = api.hargaAras(id); if (h === null || !S.dibuka[id] || S.syiling < h) return false; api.set(s => { s.syiling -= h; s.aras[id]++; }); return true; },
    /** jual 1 unit stok di peta. Pulangkan syiling diperoleh (0 jika tiada stok) */
    jualStok(id) { if (S.stok[id] <= 0) return 0; const u = 1 + S.aras[id]; api.set(s => { s.stok[id]--; s.syiling += u; }); return u; },
  };
  return api;
})();

/* ---------- BUNYI (dijana, tiada fail) ---------- */
const Bunyi = (() => {
  let ac;
  const nada = (hz, mula, lama, jenis = 'square', kuat = .06, hujung) => {
    if (!Simpanan.s.bunyi) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + mula;
      o.type = jenis; o.frequency.setValueAtTime(hz, t); if (hujung) o.frequency.exponentialRampToValueAtTime(hujung, t + lama);
      g.gain.setValueAtTime(kuat, t); g.gain.exponentialRampToValueAtTime(.0001, t + lama);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + lama + .02);
    } catch (e) { /* tiada audio */ }
  };
  return {
    klik: () => nada(420, 0, .05, 'square', .035), angkat: () => nada(300, 0, .08, 'triangle', .09, 460), letak: () => nada(190, 0, .11, 'triangle', .16, 110),
    tuang: () => { nada(260, 0, .4, 'sine', .08, 620); nada(330, .1, .35, 'sine', .05, 760); },
    betul: () => { nada(523, 0, .12, 'triangle', .12); nada(659, .09, .12, 'triangle', .12); nada(784, .18, .22, 'triangle', .12); },
    salah: () => { nada(220, 0, .16, 'sawtooth', .05, 160); nada(160, .15, .25, 'sawtooth', .05, 110); },
    syiling: () => { nada(988, 0, .07, 'square', .04); nada(1319, .07, .2, 'square', .04); },
    mesin: () => { for (let i = 0; i < 4; i++) nada(95 + i * 12, i * .12, .1, 'sawtooth', .05); },
    menang: () => [523, 659, 784, 1047, 784, 1047].forEach((h, i) => nada(h, i * .11, .2, 'triangle', .12)),
  };
})();

/* ---------- SERET & LETAK (sentuhan, tetikus, papan kekunci) ----------
   Seret.sumber(el, {data, mula?, tamat?})  -> el boleh diseret, ATAU ditekan untuk dipilih lalu tekan sasaran.
   Seret.sasaran(el, {terima?(data)->bool, letak(data, {x,y})})
   data boleh jadi fungsi: () => nilai. Pulangkan null untuk menolak seretan. */
const Seret = (() => {
  const sasaran = new Set(); let aktif = null, pilih = null;
  const nilai = o => typeof o.data === 'function' ? o.data() : o.data;
  const bersih = () => { for (const s of [...sasaran]) if (!s.el.isConnected) sasaran.delete(s); };
  const boleh = (s, d) => !s.o.terima || s.o.terima(d);
  const sorot = d => { bersih(); for (const s of sasaran) s.el.classList.toggle('boleh-letak', d != null && boleh(s, d)); };
  const cari = (x, y, d) => {
    bersih(); let t = null, luas = Infinity;
    for (const s of sasaran) {
      const r = s.el.getBoundingClientRect(), p = 18;
      if (x < r.left - p || x > r.right + p || y < r.top - p || y > r.bottom + p || !boleh(s, d)) continue;
      const dalam = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom, l = r.width * r.height + (dalam ? 0 : 1e9);
      if (l < luas) { luas = l; t = s; }
    }
    return t;
  };
  const lepasPilih = () => { if (pilih) { pilih.el.classList.remove('dipilih'); pilih.el.setAttribute('aria-pressed', 'false'); pilih = null; sorot(null); } };
  const batal = () => { if (aktif) { aktif.h && aktif.h.remove(); aktif.el.classList.remove('diseret'); for (const s of sasaran) s.el.classList.remove('atas-letak'); aktif = null; sorot(null); } lepasPilih(); };
  addEventListener('pointermove', e => {
    if (!aktif || e.pointerId !== aktif.id) return;
    const a = aktif;
    if (!a.gerak) {
      if (Math.hypot(e.clientX - a.x, e.clientY - a.y) < 6) return;
      a.gerak = true; lepasPilih();
      const r = a.el.getBoundingClientRect();
      a.h = a.el.cloneNode(true); a.h.removeAttribute('id'); a.h.classList.add('hantu'); a.h.setAttribute('aria-hidden', 'true');
      Object.assign(a.h.style, { width: r.width + 'px', height: r.height + 'px', left: r.left + 'px', top: r.top + 'px' });
      (a.el.closest('.skrin') || document.body).appendChild(a.h);
      a.el.classList.add('diseret'); a.angkat = e.pointerType === 'touch' ? 34 : 0;
      sorot(a.d); Bunyi.angkat(); a.o.mula && a.o.mula(a.d);
    }
    a.h.style.transform = `translate(${e.clientX - a.x}px,${e.clientY - a.y - a.angkat}px) rotate(-2deg) scale(1.05)`;
    const t = cari(e.clientX, e.clientY - a.angkat, a.d);
    for (const s of sasaran) s.el.classList.toggle('atas-letak', s === t);
  });
  const lepas = e => {
    if (!aktif || e.pointerId !== aktif.id) return;
    const a = aktif;
    if (!a.gerak) { aktif = null; return; }
    const y = e.clientY - a.angkat, t = e.type === 'pointerup' ? cari(e.clientX, y, a.d) : null;
    a.el._baruSeret = performance.now();
    batal();
    if (t) { Bunyi.letak(); t.o.letak(a.d, { x: e.clientX, y }); }
    a.o.tamat && a.o.tamat(!!t);
  };
  addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas);
  const letakPilihan = (s, e) => {
    if (!pilih) return false; const p = pilih;
    if (!boleh(s, p.d)) return false;
    lepasPilih(); Bunyi.letak(); s.o.letak(p.d, { x: e.clientX, y: e.clientY }); p.o.tamat && p.o.tamat(true); return true;
  };
  return {
    batal,
    sumber(elm, o) {
      elm.classList.add('seret'); elm.setAttribute('aria-pressed', 'false');
      if (elm.tagName !== 'BUTTON') { elm.tabIndex = 0; elm.setAttribute('role', 'button'); }
      elm.addEventListener('pointerdown', e => {
        if (e.button || aktif || elm.disabled) return;
        const d = nilai(o); if (d == null) return;
        aktif = { el: elm, o, d, id: e.pointerId, x: e.clientX, y: e.clientY };
        try { elm.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ }
      });
      const tekan = () => {
        if (elm._baruSeret && performance.now() - elm._baruSeret < 350) return;
        const sama = pilih && pilih.el === elm; lepasPilih(); if (sama) return;
        const d = nilai(o); if (d == null) return;
        pilih = { el: elm, o, d }; elm.classList.add('dipilih'); elm.setAttribute('aria-pressed', 'true'); sorot(d); Bunyi.angkat();
      };
      elm.addEventListener('click', e => {
        if (pilih && pilih.el !== elm) { const s = [...sasaran].find(s => s.el.contains(elm)); if (s && letakPilihan(s, e)) { e.stopPropagation(); return; } }
        e.stopPropagation(); tekan();
      });
      if (elm.tagName !== 'BUTTON') elm.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elm.click(); } });
      elm.addEventListener('dragstart', e => e.preventDefault());
      return elm;
    },
    sasaran(elm, o) {
      sasaran.add({ el: elm, o }); const s = [...sasaran].pop();
      if (elm.tagName !== 'BUTTON' && !elm.hasAttribute('tabindex')) elm.tabIndex = 0;
      elm.addEventListener('click', e => { if (letakPilihan(s, e)) e.stopPropagation(); });
      elm.addEventListener('keydown', e => { if (e.target === elm && (e.key === 'Enter' || e.key === ' ') && pilih) { e.preventDefault(); const r = elm.getBoundingClientRect(); letakPilihan(s, { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }); } });
      return elm;
    },
  };
})();

/* ---------- VISUAL PECAHAN ---------- */
const WARNA = { oren: '#FF7A1A', kuning: '#FFC21A', biru: '#1F7AE0', langit: '#7CC4F5', hijau: '#2FA66A', merah: '#E0452F', kelabu: '#B9C5CF', dakwat: '#17293B' };
const Vis = {
  /** Bar blok: nilai pecahan, dipotong kepada `bahagi` (lalai penyebut) per satu unit. maks = bilangan unit penuh yang dipaparkan. */
  bar(p, { bahagi = p.d, maks = Math.max(1, Math.ceil(p.n / p.d)), warna = 'var(--oren)', tinggi = 30 } = {}) {
    const sel = maks * bahagi, isi = p.n * bahagi / p.d;          // isi mungkin bukan integer jika bahagi tidak sesuai
    let h = '';
    for (let i = 0; i < sel; i++) {
      const k = Math.max(0, Math.min(1, isi - i)) * 100;
      h += `<i class="${i && i % bahagi === 0 ? 'unit' : ''}" style="background:linear-gradient(90deg,${warna} ${k}%,#fff ${k}%)"></i>`;
    }
    return `<div class="v-bar" style="height:${tinggi}px" role="img" aria-label="Bar menunjukkan ${F.sebut(p)}">${h}</div>`;
  },
  /** Dua (atau lebih) bar sejajar pada skala sama. baris: [{label:html, nilai:F, warna?}]; sekutu=true potong ikut penyebut sepunya. */
  banding(baris, { sekutu = false } = {}) {
    const maks = Math.max(1, ...baris.map(b => Math.ceil(b.nilai.n / b.nilai.d)));
    const D = baris.reduce((m, b) => F.gstk(m, b.nilai.d), 1);
    return `<div class="v-banding">${baris.map((b, i) => `<div class="v-label">${b.label ?? F.html(b.nilai)}</div>${Vis.bar(b.nilai, { maks, bahagi: sekutu ? D : b.nilai.d, warna: b.warna || ['var(--oren)', 'var(--biru)', 'var(--kuning)', 'var(--hijau)'][i % 4] })}`).join('')}</div>`;
  },
};

/* ---------- DIALOG & TOAST ---------- */
const UI = {
  /** Pulangkan Promise nilai butang. butang: [{teks, nilai, kelas:'utama'|'kedua'}] */
  dialog({ tajuk, html = '', butang = [{ teks: 'Tutup', nilai: true, kelas: 'utama' }], kelas = '', bolehTutup = false }) {
    return new Promise(res => {
      const d = el(`<dialog class="dlg ${kelas}" aria-labelledby="dlg-t"><div class="dlg-isi">${tajuk ? `<h2 id="dlg-t">${tajuk}</h2>` : ''}<div class="dlg-badan">${html}</div><div class="dlg-btn"></div></div></dialog>`);
      const habis = v => { d.close(); d.remove(); UI.buka.delete(d); res(v); };
      butang.forEach(b => { const x = el(`<button type="button" class="btn ${b.kelas || 'kedua'}">${b.teks}</button>`); x.dataset.nilai = b.nilai; x.onclick = () => { Bunyi.klik(); habis(b.nilai); }; $('.dlg-btn', d).append(x); });
      d.addEventListener('cancel', e => { e.preventDefault(); if (bolehTutup) habis(null); });
      d._tutup = () => habis(null);
      document.body.append(d); UI.buka.add(d); d.showModal(); const u = $('.dlg-btn .utama', d); u && u.focus();
    });
  },
  buka: new Set(),
  tutupSemua() { for (const d of [...UI.buka]) d._tutup(); },
  toast(html, jenis = 'betul') {
    $$('.toast').forEach(t => t.remove());
    const t = el(`<div class="toast ${jenis}" role="status">${ikon(jenis === 'betul' ? 'betul' : 'tanya')}<span>${html}</span></div>`);
    document.body.append(t); setTimeout(() => t.remove(), 2200);
  },
};

/* ---------- PELANGGAN ---------- */
const PELANGGAN = [
  { nama: 'Mak Teh', kedai: 'Warung Pantai Remis', kulit: '#D99A6C', baju: '#1F7AE0', kepala: 'tudung', warna: '#FFC21A' },
  { nama: 'Encik Lim', kedai: 'Kopitiam Jalan Besar', kulit: '#F1C59B', baju: '#FF7A1A', kepala: 'rambut', warna: '#2B2F36' },
  { nama: 'Puan Devi', kedai: 'Katering Seri Devi', kulit: '#A96B43', baju: '#2FA66A', kepala: 'sanggul', warna: '#1D1B20' },
  { nama: 'Pak Usop', kedai: 'Kantin SK Bukit Damar', kulit: '#C98B5E', baju: '#7CC4F5', kepala: 'songkok', warna: '#17293B' },
  { nama: 'Cikgu Aina', kedai: 'Koperasi Sekolah', kulit: '#E5AF84', baju: '#E0452F', kepala: 'tudung', warna: '#7CC4F5' },
  { nama: 'Jugah', kedai: 'Kafe Tepi Sungai', kulit: '#CF9468', baju: '#FFC21A', kepala: 'topi', warna: '#FF7A1A' },
];
const wajah = p => {
  const k = { tudung: `<path d="M12 46c-3-26 6-38 20-38s23 12 20 38z" fill="${p.warna}"/>`, rambut: '', sanggul: `<circle cx="32" cy="8" r="6" fill="${p.warna}"/>`, songkok: '', topi: '' }[p.kepala];
  const a = { tudung: '', rambut: `<path d="M18 27c-1-13 6-17 14-17s15 4 14 17c-3-6-6-8-14-8s-11 2-14 8z" fill="${p.warna}"/>`, sanggul: `<path d="M18 29c-1-13 6-17 14-17s15 4 14 17c-3-7-8-10-14-10s-11 3-14 10z" fill="${p.warna}"/>`, songkok: `<path d="M19 21l2-11h22l2 11z" fill="${p.warna}"/>`, topi: `<path d="M18 21c0-8 6-12 14-12s14 4 14 12z" fill="${p.warna}"/><path d="M42 19h12v3H42z" fill="${p.warna}"/>` }[p.kepala];
  return `<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#17293B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M8 64c1-14 10-19 24-19s23 5 24 19z" fill="${p.baju}"/>${k}<ellipse cx="32" cy="29" rx="13" ry="14.5" fill="${p.kulit}"/>${a}<path d="M27 29v1M37 29v1M27.5 36c3 3 6 3 9 0" fill="none"/></svg>`;
};

/* ---------- MISI: daftar & rangka syif ---------- */
const Misi = { semua: {}, daftar(m) { Misi.semua[m.id] = m; } };
const SVG_LORI = '<svg viewBox="0 0 120 74" aria-hidden="true" stroke="#17293B" stroke-width="3" stroke-linejoin="round"><rect x="3" y="8" width="72" height="48" rx="3" fill="#1F7AE0"/><path d="M3 44h72" /><path d="M75 22h22l18 18v16H75z" fill="#FFC21A"/><path d="M83 28h12l10 11H83z" fill="#DDF0FC"/><circle cx="24" cy="58" r="11" fill="#17293B"/><circle cx="24" cy="58" r="4" fill="#B9C5CF"/><circle cx="93" cy="58" r="11" fill="#17293B"/><circle cx="93" cy="58" r="4" fill="#B9C5CF"/></svg>';

const App = (() => {
  let syif = null;
  const skrin = n => { $$('.skrin').forEach(s => s.hidden = s.id !== n); scrollTo(0, 0); };
  const henti = () => { if (!syif) return; syif.hidup = false; clearInterval(syif.jam); Seret.batal(); try { syif.inst && syif.inst.musnah && syif.inst.musnah(); } finally { syif = null; } };
  const keKilang = () => { henti(); UI.tutupSemua(); skrin('kilang'); Peta.papar(); };
  const minit = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const bunyiBtn = b => { const s = () => { b.innerHTML = ikon(Simpanan.s.bunyi ? 'bunyi' : 'senyap'); b.setAttribute('aria-label', Simpanan.s.bunyi ? 'Matikan bunyi' : 'Hidupkan bunyi'); }; s(); b.onclick = () => { Simpanan.set(x => x.bunyi = !x.bunyi); s(); Bunyi.klik(); }; };

  function mulaMisi(id, tahap) {
    const m = Misi.semua[id];
    if (!m || !Simpanan.tahapTerbuka(id, tahap)) return;
    henti(); UI.tutupSemua(); skrin('misi');
    const rng = buatRng(App.benih ?? (Math.random() * 2 ** 31 | 0)), aras = Simpanan.s.aras[id];
    const pesanan = m.janaPesanan(tahap, rng), sasaranMasa = Math.round(m.tahap[tahap - 1].masa * (1 + .15 * aras));
    const pel = Acak.kocok(rng, PELANGGAN);
    const S = syif = { hidup: true, id, tahap, i: 0, salah: 0, salahPesanan: 0, saat: 0, syiling: 0, jeda: 0 };
    const root = $('#misi'); root.style.setProperty('--zon', m.warna); root.dataset.misi = id;
    root.innerHTML = `
      <header class="m-atas">
        <button type="button" class="btn-ik" id="b-balik" aria-label="Kembali ke kilang">${ikon('balik')}</button>
        <div class="m-nama"><b>${m.nama}</b><span>${NAMA_TAHAP[tahap - 1]}</span></div>
        <div class="m-ukur" title="Masa sasaran ${minit(sasaranMasa)}">${ikon('masa')}<b id="m-masa">0:00</b></div>
        <div class="m-ukur">${ikonSyiling}<b id="m-syiling">${Simpanan.s.syiling}</b></div>
        <button type="button" class="btn-ik" id="b-tolong" aria-label="Cara kendali mesin">${ikon('tanya')}</button>
        <button type="button" class="btn-ik" id="b-ulang" aria-label="Ulang misi">${ikon('ulang')}</button>
        <button type="button" class="btn-ik" id="b-bunyi"></button>
      </header>
      <section class="m-tiket" aria-live="polite"></section>
      <main class="m-lantai m${id}" id="lantai"></main>
      <footer class="m-tali"><div class="corong" aria-hidden="true"></div><div class="tali"><div class="tali-atas"></div><div class="tali-roda"></div></div><div class="lori">${SVG_LORI}<b id="m-kira">0/${pesanan.length}</b></div></footer>`;
    bunyiBtn($('#b-bunyi'));
    $('#b-balik').onclick = async () => { Bunyi.klik(); S.jeda++; const v = S.i === 0 && S.saat < 5 ? 'ya' : await UI.dialog({ tajuk: 'Tinggalkan syif ini?', html: '<p>Syiling daripada pesanan yang sudah dihantar tetap disimpan, tetapi syif ini tidak dikira siap.</p>', butang: [{ teks: 'Teruskan syif', nilai: 'tidak', kelas: 'utama' }, { teks: 'Kembali ke kilang', nilai: 'ya' }], bolehTutup: true }); S.jeda--; if (v === 'ya') keKilang(); };
    $('#b-ulang').onclick = async () => { Bunyi.klik(); S.jeda++; const v = await UI.dialog({ tajuk: 'Ulang syif dari mula?', html: '<p>Pesanan baharu akan masuk dan masa bermula semula.</p>', butang: [{ teks: 'Ulang misi', nilai: 'ya', kelas: 'utama' }, { teks: 'Batal', nilai: 'tidak' }], bolehTutup: true }); S.jeda--; if (v === 'ya') mulaMisi(id, tahap); };
    const tolong = async () => { S.jeda++; await UI.dialog({ tajuk: m.nama, html: m.panduan(tahap), butang: [{ teks: 'Mula bekerja', nilai: 1, kelas: 'utama' }], bolehTutup: true }); S.jeda--; };
    $('#b-tolong').onclick = () => { Bunyi.klik(); tolong(); };
    S.jam = setInterval(() => { if (S.jeda || document.hidden) return; S.saat++; const e = $('#m-masa'); e.textContent = minit(S.saat); e.parentNode.classList.toggle('lewat', S.saat > sasaranMasa); }, 1000);

    const ctx = {
      el: $('#lantai'), tahap, aras, rng, hidup: () => S.hidup,
      /** Tiket pesanan. teks & sasaran ialah HTML. */
      tiket({ teks, sasaran = '' }) { const p = pel[S.i % pel.length]; $('.m-tiket').innerHTML = `<div class="t-muka">${wajah(p)}</div><div class="t-isi"><span class="t-nama"><b>${p.nama}</b> ${p.kedai}</span><p>${teks}</p></div>${sasaran ? `<div class="t-sasar">${sasaran}</div>` : ''}`; },
      /** Kira 1 kesilapan & terangkan sebabnya. Selesai apabila pemain menutup dialog. */
      async salah({ tajuk, html }) { S.salah++; S.salahPesanan++; S.jeda++; Bunyi.salah(); Seret.batal(); $$('.toast').forEach(t => t.remove()); await UI.dialog({ tajuk, html, kelas: 'dlg-salah', butang: [{ teks: 'Faham, cuba lagi', nilai: 1, kelas: 'utama' }], bolehTutup: true }); S.jeda--; },
      /** Penerangan tanpa dikira salah. */
      async info({ tajuk, html, teks = 'Baik' }) { S.jeda++; await UI.dialog({ tajuk, html, butang: [{ teks, nilai: 1, kelas: 'utama' }], bolehTutup: true }); S.jeda--; },
      betul(t) { Bunyi.betul(); UI.toast(t); },
      /** Pesanan siap: produk (SVG string) jatuh ke tali sawat & dihantar. Teras akan panggil inst.pesanan() seterusnya atau tamatkan syif. */
      async siap(svg) {
        if (!S.hidup || S.sibuk) return; S.sibuk = true;
        const upah = Math.round((8 + 4 * tahap) * (S.salahPesanan ? .5 : 1) * (1 + .2 * aras));
        S.syiling += upah; S.i++; S.salahPesanan = 0; S.jeda++;
        Simpanan.set(s => { s.syiling += upah; s.pesanan++; });
        const tali = $('.m-tali'), pr = el(`<div class="produk-jalan">${svg}</div>`);
        tali.classList.add('laju'); $('.tali').append(pr); Bunyi.mesin();
        const jarak = $('.tali').clientWidth - 40, a = pr.animate([{ transform: 'translate(0,-46px) scale(.7)' }, { transform: 'translate(0,0)', offset: .18, easing: 'linear' }, { transform: `translate(${jarak}px,0)` }], { duration: kurangGerak() ? 400 : 1500, fill: 'forwards' });
        await a.finished.catch(() => {}); if (!S.hidup) return;
        pr.remove(); tali.classList.remove('laju'); const l = $('.lori'); l.classList.remove('lompat'); void l.offsetWidth; l.classList.add('lompat');
        $('#m-kira').textContent = `${S.i}/${pesanan.length}`; $('#m-syiling').textContent = Simpanan.s.syiling; Bunyi.syiling();
        l.append(el(`<span class="untung">+${upah}</span>`)); await tunggu(350); if (!S.hidup) return; S.jeda--; S.sibuk = false; $$('.untung').forEach(x => x.remove());
        if (S.i < pesanan.length) S.inst.pesanan(pesanan[S.i], S.i); else tamat();
      },
    };
    async function tamat() {
      clearInterval(S.jam);
      const tepat = S.salah <= 1, cekap = S.saat <= sasaranMasa, b = 1 + tepat + cekap, dulu = Simpanan.bintang(id, tahap), bonus = b * 5, unit = b * 4, tk = Simpanan.tahapKilang();
      Simpanan.set(s => { s.bintang[id + '-' + tahap] = Math.max(dulu, b); s.syiling += bonus; s.stok[id] = Math.min(999, s.stok[id] + unit); });
      Bunyi.menang();
      const naik = Simpanan.tahapKilang() > tk, lanjut = tahap < 3;
      const v = await UI.dialog({
        tajuk: 'Syif selesai', kelas: 'dlg-tamat',
        html: `<div class="tamat-bintang">${bintangHtml(b)}</div><ul class="tamat-senarai">
          <li class="ok">${ikon('betul')}<span>Semua pesanan dihantar</span></li>
          <li class="${tepat ? 'ok' : ''}">${ikon(tepat ? 'betul' : 'silang')}<span>Ketepatan: ${S.salah} kesilapan (had 1)</span></li>
          <li class="${cekap ? 'ok' : ''}">${ikon(cekap ? 'betul' : 'silang')}<span>Kecekapan: ${minit(S.saat)} (sasaran ${minit(sasaranMasa)})</span></li></ul>
          <div class="tamat-hasil"><div>${ikonSyiling}<b>+${S.syiling + bonus}</b><span>syiling</span></div><div>${ikon('kotak')}<b>+${unit}</b><span>stok untuk dijual di kilang</span></div></div>
          ${naik ? `<p class="tamat-naik">Kilang naik ke tahap ${Simpanan.tahapKilang()}: ${Simpanan.gelaran()}</p>` : ''}`,
        butang: [{ teks: 'Kembali ke kilang', nilai: 'kilang', kelas: 'utama' }, ...(lanjut ? [{ teks: `Teruskan ke ${NAMA_TAHAP[tahap]}`, nilai: 'lanjut' }] : []), { teks: 'Ulang misi', nilai: 'ulang' }],
      });
      if (v === 'lanjut') mulaMisi(id, tahap + 1); else if (v === 'ulang') mulaMisi(id, tahap); else if (v === 'kilang') keKilang();
    }
    S.inst = m.mula(ctx); S.inst.pesanan(pesanan[0], 0);
    const kunci = `p${id}-${tahap}`; if (!Simpanan.s.pernah[kunci]) { Simpanan.set(s => s.pernah[kunci] = true); tolong(); }
  }
  return { mulaMisi, keKilang, bunyiBtn, benih: null };
})();
