/* Cangkerang permainan: progres, XP, peta, senarai misi, skrin main, kemenangan. */
(() => {
  const KEY = 'transformation-realm', $ = (s, r = document) => r.querySelector(s);
  TR.modules = TR.modules || {};
  TR.ZONES = [
    { id: 'z1', name: 'Koridor Vektor', mods: ['translation'], text: 'Landasan terapung yang hanya boleh dilalui dengan lompatan vektor.' },
    { id: 'z2', name: 'Lembah Cermin', mods: ['mirror'], text: 'Portal cermin yang memindahkan objek ke sisi bertentangan.' },
    { id: 'z3', name: 'Menara Putaran', mods: ['rotation'], text: 'Kebuk purba yang terbuka apabila objek diputar pada pusat yang betul.' },
    { id: 'z4', name: 'Nexus Portal', mods: ['puzzle', 'portal'], text: 'Tempat ketiga-tiga transformasi bertemu.' }
  ];
  TR.MODNAME = { translation: 'Translation Runner', mirror: 'Mirror Dimension', rotation: 'Rotation Chamber', puzzle: 'Transformation Puzzle', portal: 'Portal Shift' };
  TR.RELIC = { translation: 'Kompas Vektor', mirror: 'Serpihan Cermin', rotation: 'Teras Gasing', puzzle: 'Mata Penilik', portal: 'Kunci Nexus' };
  const RANKS = [[0, 'Pengembara'], [120, 'Perintis Grid'], [300, 'Pelompat Vektor'], [550, 'Penjaga Cermin'], [850, 'Pengawal Putaran'], [1250, 'Penenun Portal'], [1700, 'Arkitek Realm'], [2200, 'Penguasa Realm']];
  const SKINS = [['sian', 'Sian', 1], ['nilam', 'Nilam', 3], ['nova', 'Nova', 5], ['suria', 'Suria', 7]];

  /* ---------- simpanan ---------- */
  const blank = () => ({ v: 1, done: {}, snd: true, all: false, skin: 'sian' });
  TR.migrate = raw => {
    let d; try { d = typeof raw === 'string' ? JSON.parse(raw) : raw; } catch (e) { }
    if (!d || typeof d !== 'object') return blank();
    const o = blank(); if (d.done && typeof d.done === 'object') for (const k in d.done) { const s = +(d.done[k] && d.done[k].stars); if (s >= 1) o.done[k] = { stars: Math.min(3, Math.floor(s)), best: +d.done[k].best || 0 }; }
    o.snd = d.snd !== false; o.all = !!d.all; if (SKINS.some(s => s[0] === d.skin)) o.skin = d.skin; return o;
  };
  let sv; try { sv = TR.migrate(localStorage.getItem(KEY)); } catch (e) { sv = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(sv)); } catch (e) { } };
  const missionXP = (i, stars) => 20 + 10 * (i + 1) + 10 * stars;
  TR.xp = d => { let t = 0; for (const m in TR.modules) TR.modules[m].missions.forEach((q, i) => { const r = d.done[q.id]; if (r) t += missionXP(i, r.stars); }); return t; };
  TR.level = xp => { let i = 0; while (i + 1 < RANKS.length && xp >= RANKS[i + 1][0]) i++; return { n: i + 1, name: RANKS[i][1], from: RANKS[i][0], to: RANKS[i + 1] ? RANKS[i + 1][0] : null }; };
  const doneIn = m => TR.modules[m] ? TR.modules[m].missions.filter(q => sv.done[q.id]).length : 0;
  const zoneOpen = i => sv.all || i === 0 || TR.ZONES[i - 1].mods.reduce((s, m) => s + doneIn(m), 0) >= 2;
  const missionOpen = (m, i) => sv.all || i === 0 || !!sv.done[TR.modules[m].missions[i - 1].id];
  TR.stars = (par, used) => used <= par ? 3 : used <= par + 2 ? 2 : 1;

  /* ---------- bunyi ---------- */
  let ac; const note = (f, t, d, type = 'sine', g = .12, to) => { const o = ac.createOscillator(), a = ac.createGain(), s = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d); a.gain.setValueAtTime(0, s); a.gain.linearRampToValueAtTime(g, s + .015); a.gain.exponentialRampToValueAtTime(.0008, s + d); o.connect(a).connect(ac.destination); o.start(s); o.stop(s + d + .02); };
  const FX = { tick: () => note(880, 0, .05, 'triangle', .05), pick: () => note(520, 0, .09, 'triangle', .08, 700), go: () => { note(180, 0, .5, 'sawtooth', .035, 720); note(360, .04, .45, 'sine', .08, 1080); }, orb: () => { note(988, 0, .1, 'sine', .1); note(1319, .07, .22, 'sine', .1); }, bad: () => { note(220, 0, .16, 'square', .04, 150); note(150, .13, .25, 'square', .04, 90); }, win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => { note(f, i * .09, .5, 'triangle', .09); note(f / 2, i * .09, .4, 'sine', .06); }), star: () => note(1175, 0, .3, 'triangle', .1, 1568) };
  TR.sfx = k => { if (!sv.snd) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); FX[k] && FX[k](); } catch (e) { } };

  /* ---------- UI kecil ---------- */
  const IC = {
    back: '<path d="M15 5l-7 7 7 7"/>', undo: '<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" transform="translate(0 -3)"/>', reset: '<path d="M20 12a8 8 0 1 1-2.5-5.8M20 3v4.5h-4.5"/>', hint: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2V16h5.400v-.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3z"/>', gear: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', minus: '<path d="M6 12h12"/>', plus: '<path d="M6 12h12M12 6v12"/>', next: '<path d="M9 5l7 7-7 7"/>', snd: '<path d="M4 10v4h3l5 4V6L7 10zM16 9a4 4 0 0 1 0 6M18.5 6.500a8 8 0 0 1 0 11"/>', free: '<path d="M12 3v18M3 12h18M12 3l-2.5 2.500M12 3l2.5 2.500M12 21l-2.5-2.500M12 21l2.5-2.500M3 12l2.5-2.500M3 12l2.5 2.500M21 12l-2.5-2.500M21 12l-2.5 2.5"/>', cw: '<path d="M5 12a7 7 0 1 1 2.5 5.400M19.5 8.500L19 13l-4.5-1" transform="matrix(1 0 0 1 0 0)"/>', trash: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>'
  };
  TR.icon = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ''}</svg>`;
  const star = on => `<svg class="star${on ? ' on' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500L15 9l7.5 3L15 15l-3 7.500L9 15l-7.5-3L9 9z"/></svg>`;
  const stars = n => `<span class="stars" role="img" aria-label="${n} daripada 3 kristal">${star(n > 0)}${star(n > 1)}${star(n > 2)}</span>`;
  const el = TR.el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const ui = TR.ui = {
    btn(html, cls, on) { const b = el('button', 'btn ' + (cls || ''), html); b.type = 'button'; b.addEventListener('click', e => on && on(e)); return b; },
    /* pemilih nombor: label, nilai awal, {min,max,step,fmt}, on(v). .set(v) tidak memanggil on */
    stepper(label, v, o, on) {
      const w = el('div', 'stepper'), t = el('span', 'sl', label), out = el('output'); let val = v; const step = o.step || 1, fmt = o.fmt || TR.txt.n;
      const go = d => { const n = Math.max(o.min, Math.min(o.max, val + d)); if (n === val) return; val = n; draw(); TR.sfx('tick'); on(val); };
      const a = ui.btn(TR.icon('minus'), 'sb', () => go(-step)), b = ui.btn(TR.icon('plus'), 'sb', () => go(step));
      const plain = label.replace(/<[^>]+>/g, ''); a.setAttribute('aria-label', 'Kurangkan ' + plain); b.setAttribute('aria-label', 'Tambah ' + plain);
      const draw = () => { out.innerHTML = fmt(val); a.disabled = val <= o.min; b.disabled = val >= o.max; };
      w.append(t, a, out, b); draw(); return { el: w, get value() { return val; }, set(n) { val = n; draw(); } };
    },
    /* pilihan bersegmen: opts = [[nilai, html, ariaLabel?]] */
    seg(label, opts, v, on) {
      const w = el('div', 'seg-c'); w.setAttribute('role', 'group'); w.setAttribute('aria-label', label); let val = v;
      const bs = opts.map(o => { const b = ui.btn(o[1], 'sg', () => { if (val === o[0]) return; val = o[0]; draw(); TR.sfx('tick'); on(val); }); if (o[2]) b.setAttribute('aria-label', o[2]); w.append(b); return b; });
      const draw = () => bs.forEach((b, i) => { const s = opts[i][0] === val; b.classList.toggle('on', s); b.setAttribute('aria-pressed', s); }); draw();
      return { el: w, get value() { return val; }, set(n) { val = n; draw(); }, buttons: bs };
    },
    /* jadual koordinat objek dan imej. set(objPts, imgPts|null) */
    coords(labels) {
      labels = labels || 'ABCDEFGH'; const w = el('div', 'coords'); w.innerHTML = '<div class="ch"><span class="c-obj">Objek</span><span class="c-img">Imej</span></div><div class="cb"></div>'; const b = w.lastChild;
      return { el: w, set(P, Q) { b.style.setProperty('--n', P.length); b.innerHTML = P.map((p, i) => `<div><span class="c-obj"><b>${labels[i]}</b>${TR.txt.co(p)}</span><span class="c-img">${Q ? `<b>${labels[i]}′</b>${TR.txt.co(Q[i])}` : '<b>' + labels[i] + '′</b>(?)'}</span></div>`).join(''); } };
    }
  };

  /* ---------- skrin ---------- */
  const app = () => $('#app'); let live = null, lastFocus;
  const kill = () => { if (live) { const l = live; live = null; l(); } };
  const hush = () => { const t = $('#toast'); if (t) t.className = ''; };
  const show = (cls, node) => { hush(); kill(); closeSheet(true); const a = app(); a.className = cls; a.replaceChildren(node); a.scrollTop = 0; window.scrollTo(0, 0); };
  let sheetEl = null, sheetBack = null;
  function closeSheet(quiet) { if (!sheetEl) return; sheetEl.remove(); sheetEl = null; app().inert = false; const b = sheetBack; sheetBack = null; if (!quiet) { b && b(); lastFocus && lastFocus.isConnected && lastFocus.focus({ preventScroll: true }); } }
  function sheet(title, body, o = {}) {
    hush();
    closeSheet(true); lastFocus = document.activeElement; const w = el('div', 'sheet ' + (o.cls || '')), c = el('div', 'sc'); c.setAttribute('role', 'dialog'); c.setAttribute('aria-modal', 'true'); c.setAttribute('aria-label', title);
    if (!o.lock) { const h = el('div', 'sh', `<h2>${title}</h2>`), x = ui.btn(TR.icon('close'), 'ib', () => closeSheet()); x.setAttribute('aria-label', 'Tutup'); h.append(x); c.append(h); w.addEventListener('click', e => { if (e.target === w) closeSheet(); }); }
    c.append(body); w.append(c); document.body.append(w); sheetEl = w; sheetBack = o.onClose; app().inert = true; const f = c.querySelector('.btn.pri') || c.querySelector('button'); f && f.focus({ preventScroll: true }); return w;
  }
  TR.sheet = sheet; TR.closeSheet = closeSheet;
  let tt; TR.toast = (msg, kind) => { let t = $('#toast'); t.innerHTML = msg; t.className = 'on ' + (kind || ''); clearTimeout(tt); tt = setTimeout(() => t.className = '', 3200); };

  function hud() {
    const xp = TR.xp(sv), L = TR.level(xp), f = L.to ? (xp - L.from) / (L.to - L.from) : 1;
    return `<div class="rank"><span class="lv">${L.n}</span><div><b>${L.name}</b><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(f * 100)}" aria-label="XP"><i style="width:${f * 100}%"></i></div><small>${xp}${L.to ? ' / ' + L.to : ''} XP</small></div></div>`;
  }

  /* skrin mula: seret segi tiga, tiga imej bergerak serentak */
  function title() {
    const n = el('main', 'title'); n.innerHTML = `<div class="tt"><h1>Transformation<span>Realm</span></h1><p class="tag">Move Beyond The Ordinary.</p></div><div class="hero"></div><p class="cap">Seret segi tiga sian. Imej translasi, pantulan dan putarannya bergerak bersama.</p>`;
    const go = ui.btn(Object.keys(sv.done).length ? 'Sambung pengembaraan' : 'Masuk ke Realm', 'pri big', () => { TR.sfx('go'); map(); }); n.append(go); show('s-title', n);
    const S = TR.Stage($('.hero', n), { R: 6, bare: true, label: 'Objek interaktif' }); live = () => S.destroy();
    const base = [[0, 0], [2, 0], [0, 3]], M = { t: 'M', l: 'y' }, Q = { t: 'R', c: [0, 0], d: 180, dir: 'lawan' }, V = { t: 'T', v: [0, -6] };
    let o = [1.5, 1.5]; const at = () => base.map(p => [p[0] + o[0], p[1] + o[1]]);
    S.mirror(M, { cls: 'nolabel' }); const c = S.dot([0, 0], { r: 6 }); c.el.style.pointerEvents = 'none';
    const m = S.poly(at(), { kind: 'img', layer: 'main' }), r = S.poly(at(), { kind: 'img', layer: 'main' }), t = S.poly(at(), { kind: 'img', layer: 'main' }), a = S.poly(at(), { kind: 'obj' });
    const draw = () => { const p = at(); a.set(p); m.set(TR.geo.apply(M, p)); r.set(TR.geo.apply(Q, p)); t.set(TR.geo.apply(V, p)); }; draw();
    let o0, held = false; S.onDrag(a.el, { start() { o0 = o; held = true; }, move(p, d) { o = [Math.max(.3, Math.min(4, o0[0] + d[0])), Math.max(.3, Math.min(3, o0[1] + d[1]))]; draw(); } });
    if (!TR.reduced()) { const t0 = performance.now(); const f = t => { if (S.dead || held) return; const k = (t - t0) / 1000; o = [1.5 + Math.sin(k * .7) * .9, 1.5 + Math.sin(k * .9 + 1) * .9]; draw(); requestAnimationFrame(f); }; requestAnimationFrame(f); }
  }

  /* pulau terapung dalam SVG */
  function isle(k) {
    const rock = `<path class="r1" d="M20 96L110 58 200 96 110 134Z"/><path class="r2" d="M20 96L110 134 110 206 78 178 60 150 38 132Z"/><path class="r3" d="M200 96L110 134 110 206 136 170 166 152 184 124Z"/><path class="r4" d="M60 150L78 113 78 178ZM136 170L150 117 166 152Z"/>`;
    const iso = (u, v) => [110 + (u - v) * 22.5, 96 + (u + v) * 9.5]; let g = ''; for (let i = -1; i <= 1; i++) { const a = iso(i, -2), b = iso(i, 2), c = iso(-2, i), d = iso(2, i); g += `M${a}L${b}M${c}L${d}`; }
    const art = {
      z1: '<g class="fl"><path class="c-o" d="M52 84l22-26 14 24z"/><path class="c-i" d="M130 62l22-26 14 24z"/></g><path class="v" d="M80 68L132 50"/><path class="vh" d="M140 47l-13-1 5 10z"/><path class="gt" d="M112 92V40l14 6v52M150 104V66l12 5v38"/>',
      z2: '<path class="mr" d="M110 20l22 14v72l-22 14-22-14V34z"/><path class="mr2" d="M110 32l13 8v60l-13 8-13-8V40z"/><g class="fl"><path class="c-o" d="M80 84L46 90 72 50z"/><path class="c-i" d="M140 84l34 6-26-40z"/></g>',
      z3: '<ellipse class="rg" cx="110" cy="88" rx="62" ry="24"/><ellipse class="rg b" cx="110" cy="70" rx="46" ry="18"/><ellipse class="rg" cx="110" cy="52" rx="30" ry="12"/><g class="fl"><path class="c-o" d="M112 66L144 58 118 34z"/><path class="c-i" d="M108 66L76 74 102 98z"/></g><circle class="ct" cx="110" cy="66" r="5"/>',
      z4: '<path class="gt" d="M70 104V52l40-32 40 32v52"/><path class="mr" d="M82 100V58l28-22 28 22v42l-28 12z"/><path class="sw" d="M110 52c18 0 18 34 0 34s-14-24 0-24 10 14 1 14"/><g class="fl"><path class="c-o" d="M34 70l20-18 6 22z"/><path class="c-i" d="M166 74l22-16 2 24z"/></g>'
    }[k];
    return `<svg class="isle" viewBox="0 0 220 212" aria-hidden="true">${rock}<path class="ig" d="${g}"/>${art}</svg>`;
  }
  function map() {
    const n = el('main', 'map'); const h = el('header', 'top', hud()); const g = ui.btn(TR.icon('gear'), 'ib', settings); g.setAttribute('aria-label', 'Tetapan'); h.append(g); n.append(h);
    const w = el('div', 'isles'); w.innerHTML = '<svg class="path" aria-hidden="true"><path/></svg>';
    TR.ZONES.forEach((z, i) => {
      const open = zoneOpen(i), tot = z.mods.reduce((s, m) => s + (TR.modules[m] ? TR.modules[m].missions.length : 0), 0), d = z.mods.reduce((s, m) => s + doneIn(m), 0);
      const b = el('button', 'zone ' + z.id + (open ? '' : ' locked')); b.type = 'button';
      b.innerHTML = `${isle(z.id)}<span class="zt"><b>${z.name}</b><span>${z.mods.map(m => TR.MODNAME[m]).join(' · ')}</span><small>${open ? `${d} / ${tot} misi` : TR.icon('lock') + ' Selesaikan 2 misi di ' + TR.ZONES[i - 1].name}</small></span>`;
      b.addEventListener('click', () => { if (!open) { TR.sfx('bad'); return TR.toast(`Selesaikan 2 misi di ${TR.ZONES[i - 1].name} untuk membuka kawasan ini.`); } TR.sfx('pick'); zone(i); }); w.append(b);
    });
    n.append(w);
    const rl = el('section', 'relics', '<h2>Relik</h2>'); const ul = el('ul'); Object.keys(TR.RELIC).filter(m => TR.modules[m]).forEach(m => { const has = doneIn(m) === TR.modules[m].missions.length; ul.append(el('li', has ? 'has' : '', `<svg viewBox="0 0 40 40" aria-hidden="true">${relicArt(m)}</svg><b>${TR.RELIC[m]}</b><small>${has ? 'Dimiliki' : 'Tamatkan ' + TR.MODNAME[m]}</small>`)); }); rl.append(ul); n.append(rl);
    const ft = el('div'); ft.innerHTML = $('#kaki').innerHTML; n.append(ft);
    show('s-map', n);
    const link = () => { const r = w.getBoundingClientRect(), pts = [...w.querySelectorAll('.isle')].map(e => { const q = e.getBoundingClientRect(); return [q.left - r.left + q.width / 2, q.top - r.top + q.height * .55]; }); let d = 'M' + pts[0]; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], hz = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) * 1.5; d += hz ? `C${(a[0] + b[0]) / 2} ${a[1]} ${(a[0] + b[0]) / 2} ${b[1]} ${b}` : `C${a[0]} ${(a[1] + b[1]) / 2} ${b[0]} ${(a[1] + b[1]) / 2} ${b}`; } $('.path path', w).setAttribute('d', d); };
    link(); const ro = new ResizeObserver(link); ro.observe(w); live = () => ro.disconnect();
  }
  const relicArt = m => ({ translation: '<circle cx="20" cy="20" r="14"/><path class="f" d="M12 28L30 10 24 24z"/>', mirror: '<path d="M20 4v32"/><path class="f" d="M16 10v20L5 24z"/><path d="M24 10v20l11-6z"/>', rotation: '<path d="M33 20a13 13 0 1 1-4-9M30 5v7h-7"/><path class="f" d="M20 14l6 6-6 6-6-6z"/>', puzzle: '<path d="M4 20c8-13 24-13 32 0-8 13-24 13-32 0z"/><path class="f" d="M20 13l7 7-7 7-7-7z"/>', portal: '<path d="M9 36V16L20 5l11 11v20"/><path class="f" d="M20 14l5 8-5 10-5-10z"/>' })[m];

  function zone(i) {
    const z = TR.ZONES[i], n = el('main', 'zonep ' + z.id), h = el('header', 'top'); const b = ui.btn(TR.icon('back'), 'ib', map); b.setAttribute('aria-label', 'Kembali ke peta'); h.append(b, el('h1', '', z.name)); n.append(h);
    n.append(el('div', 'zi', isle(z.id) + `<p>${z.text}</p>`));
    z.mods.forEach(m => {
      const M = TR.modules[m]; if (!M) return; const s = el('section', 'mod', `<h2>${M.name}</h2><p>${M.about}</p>`), ol = el('ol');
      M.missions.forEach((q, j) => {
        const open = missionOpen(m, j), r = sv.done[q.id], li = el('li'), c = el('button', 'mi' + (open ? '' : ' locked') + (open && !r ? ' cur' : '')); c.type = 'button';
        c.innerHTML = `<span class="no">${j + 1}</span><span class="mt"><b>${q.title}</b><small>${r ? missionXP(j, r.stars) + ' XP diperoleh' : missionXP(j, 3) + ' XP'}</small></span>${open ? stars(r ? r.stars : 0) : TR.icon('lock')}`;
        c.addEventListener('click', () => { if (!open) { TR.sfx('bad'); return TR.toast('Selesaikan misi sebelumnya dahulu.'); } TR.sfx('pick'); play(m, j); }); li.append(c); ol.append(li);
      });
      s.append(ol); if (M.sandbox) s.append(ui.btn(TR.icon('free') + 'Makmal bebas', 'sec', () => play(m, -1))); n.append(s);
    }); show('s-zone', n);
  }

  /* ---------- skrin main ---------- */
  function play(m, j) {
    const M = TR.modules[m], q = j < 0 ? { id: m + '-bebas', title: 'Makmal bebas', brief: M.free || 'Ubah apa sahaja dan perhatikan imejnya.', ...M.sandbox } : M.missions[j], zi = TR.ZONES.findIndex(z => z.mods.includes(m));
    const n = el('main', 'play m-' + m); n.innerHTML = `<header class="top"><div class="pt"><small>${M.name}${j < 0 ? '' : ' · Misi ' + (j + 1)}</small><h1>${q.title}</h1></div></header><p class="brief">${q.brief}</p><div class="board"></div><div class="panel"><div class="pc"></div><div class="pa"></div></div>`;
    const top = $('.top', n), bk = ui.btn(TR.icon('back'), 'ib', () => zone(zi)); bk.setAttribute('aria-label', 'Kembali'); top.prepend(bk);
    const mv = el('div', 'mv'); if (j >= 0) top.append(mv);
    show('s-play', n);
    let hinted = false, ended = false, inst; const S = TR.Stage($('.board', n), { R: q.R || 8, label: 'Satah Cartes misi ' + q.title });
    const ctx = {
      stage: S, mission: q, free: j < 0, panel: $('.pc', n), actions: $('.pa', n), skin: sv.skin,
      brief(h) { $('.brief', n).innerHTML = h; },
      moves(u, label) { mv.innerHTML = `<b>${u}</b><small>${label || 'langkah'}</small>${q.par ? '<small>sasaran ' + q.par + '</small>' : ''}`; },
      toast: TR.toast, sfx: TR.sfx, get ended() { return ended; },
      restart() { play(m, j); },
      /* o = {used, explain: html, at:[x,y]} */
      win(o) {
        if (ended || j < 0) return; ended = true; n.classList.add('won'); TR.sfx('win'); const c = o.at || [0, 0]; S.burst(c, 28); S.wait(260).then(() => S.burst([c[0] + 1, c[1] + 1], 14));
        let st = TR.stars(q.par, o.used); if (hinted) st = Math.min(st, 2);
        const b0 = TR.xp(sv), l0 = TR.level(b0), full0 = doneIn(m) === M.missions.length, zo = TR.ZONES.map((_, i) => zoneOpen(i)), old = sv.done[q.id];
        if (!old || st > old.stars) sv.done[q.id] = { stars: st, best: old ? Math.min(old.best || o.used, o.used) : o.used }; else old.best = Math.min(old.best || o.used, o.used); save();
        const b1 = TR.xp(sv), l1 = TR.level(b1), news = []; if (l1.n > l0.n) { news.push(`Pangkat baharu: <b>${l1.name}</b>`); SKINS.forEach(s => { if (s[2] > l0.n && s[2] <= l1.n) news.push(`Warna objek <b>${s[1]}</b> dibuka`); }); }
        if (!full0 && doneIn(m) === M.missions.length) news.push(`Relik <b>${TR.RELIC[m]}</b> diperoleh`); TR.ZONES.forEach((z, i) => { if (!zo[i] && zoneOpen(i)) news.push(`Kawasan <b>${z.name}</b> dibuka`); });
        S.wait(TR.reduced() ? 100 : 1150).then(() => {
          const b = el('div', 'winb'); b.innerHTML = `<div class="wh"><div class="ws">${star(st > 0)}${star(st > 1)}${star(st > 2)}</div><h2>Misi selesai</h2><p class="xpg">+<span>${b1 - b0}</span> XP</p>${news.map(x => `<p class="news">${x}</p>`).join('')}${st < 3 ? `<p class="why">${hinted ? 'Petunjuk digunakan, jadi maksimum 2 kristal.' : `Selesaikan dalam ${q.par} ${q.unit || 'langkah'} untuk 3 kristal.`}</p>` : ''}</div><h3>Apa yang berlaku</h3><div class="wx">${o.explain}</div>`;
          const f = el('div', 'wf'), nx = M.missions[j + 1]; if (nx) f.append(ui.btn('Misi seterusnya' + TR.icon('next'), 'pri', () => play(m, j + 1))); else f.append(ui.btn('Kembali ke peta', 'pri', map));
          f.append(ui.btn('Ulang', 'sec', () => play(m, j)), ui.btn('Senarai misi', 'sec', () => zone(zi))); b.append(f); sheet('Misi selesai', b, { lock: true, cls: 'win' }); for (let i = 0; i < st; i++) setTimeout(() => sheetEl && TR.sfx('star'), 250 + i * 220);
        });
      }
    };
    if (j >= 0) { ctx.moves(0); if (q.hint) { const hb = ui.btn(TR.icon('hint'), 'ib', () => { hinted = true; sheet('Petunjuk', el('div', 'hb', `<p>${q.hint}</p>`)); }); hb.setAttribute('aria-label', 'Petunjuk'); top.append(hb); } }
    const rb = ui.btn(TR.icon('reset'), 'ib', () => play(m, j)); rb.setAttribute('aria-label', 'Mula semula'); top.append(rb);
    n.dataset.skin = sv.skin; live = () => { inst && inst.destroy && inst.destroy(); S.destroy(); }; TR.ctx = ctx; inst = TR.inst = M.start(ctx, q) || {};
  }
  TR.play = play; TR.map = map; TR.zone = zone;

  function settings() {
    const b = el('div', 'set'), L = TR.level(TR.xp(sv)); const tg = (t, d, k) => { const x = el('button', 'tg', `<span><b>${t}</b><small>${d}</small></span><i></i>`); x.type = 'button'; x.setAttribute('role', 'switch'); const f = () => x.setAttribute('aria-checked', !!sv[k]); f(); x.addEventListener('click', () => { sv[k] = !sv[k]; save(); f(); TR.sfx('pick'); }); b.append(x); };
    tg('Bunyi', 'Kesan bunyi semasa bermain', 'snd'); tg('Buka semua misi', 'Untuk guru: semua kawasan dan misi boleh dipilih terus', 'all');
    const sk = el('div', 'sk', '<b>Warna objek</b>'), row = el('div', 'skr'); SKINS.forEach(s => { const ok = L.n >= s[2], c = ui.btn(`<i class="sw-${s[0]}"></i>${s[1]}${ok ? '' : `<small>Pangkat ${s[2]}</small>`}`, 'skb', () => { sv.skin = s[0]; save(); draw(); TR.sfx('pick'); }); c.disabled = !ok; c.dataset.s = s[0]; row.append(c); }); const draw = () => [...row.children].forEach(c => c.setAttribute('aria-pressed', c.dataset.s === sv.skin)); draw(); sk.append(row); b.append(sk);
    const z = el('div', 'rs'); const ask = () => { z.replaceChildren(ui.btn(TR.icon('trash') + 'Padam progres', 'sec', () => { z.replaceChildren(el('p', '', 'Semua kristal, XP dan relik pada peranti ini akan hilang.'), ui.btn('Ya, padam', 'dng', () => { const s = sv.snd; sv = blank(); sv.snd = s; save(); map(); TR.toast('Progres telah dipadam.'); }), ui.btn('Batal', 'sec', ask)); })); }; ask(); b.append(z);
    sheet('Tetapan', b, { onClose: map });
  }

  /* langit: dilukis sekali setiap saiz skrin */
  function sky() {
    const c = $('#sky'), d = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight; c.width = w * d; c.height = h * d; const g = c.getContext('2d'); g.scale(d, d); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < w * h / 4200; i++) { const x = r() * w, y = r() * h, a = r(); g.fillStyle = `rgba(${a > .8 ? '150,235,255' : '205,195,255'},${.15 + a * .55})`; const z = a > .93 ? 1.6 : .8; g.fillRect(x, y, z, z); }
  }
  TR.boot = () => { sky(); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(sky, 200); }); addEventListener('keydown', e => { if (e.key === 'Escape' && sheetEl && !sheetEl.classList.contains('win')) closeSheet(); }); title(); };
  TR.save = { get: () => sv, set: d => { sv = TR.migrate(d); save(); } };
})();
