'use strict';
/* =================== TerokaMath · TERAS: asas (dikongsi semua bab) =================== */
// Perlu dimuat SELEPAS bab.js dan slides.js bagi bab itu.
const KEY = BAB.key;
const APPNAME = `Bab ${BAB.no} ${BAB.tajuk}`; // nama app tidak dipaparkan lagi (24 Nov)
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const store = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = o => LS.set(KEY, JSON.stringify(Object.assign(store(), o)));
const isLight = () => document.documentElement.classList.contains('light');
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nz = (a, b) => { let v; do v = ri(a, b); while (v === 0); return v; };
const fmt = n => (n < 0 ? '−' + (-n) : '' + n);
const par = n => (n < 0 ? '(' + fmt(n) + ')' : fmt(n));
const P = (x, y) => `(${fmt(x)}, ${fmt(y)})`;
const vec = (a, b, c) => `<span class="vec"${c ? ` style="--c:var(--${c})"` : ''}>${fmt(a)}<br>${fmt(b)}</span>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- pecahan bertingkat & punca kuasa (25 Nov) ----------
   fr(a, b)  → pengangka di atas, garis, penyebut di bawah
   rt(x, n)  → √ dengan garis atas sampai habis x; n = indeks (3 untuk ∛)
   mathPlain(html) → teks biasa (a/b, √(x)) untuk game, senarai kuiz, RPH
   svgFr / svgRt → versi SVG untuk rajah (x, y = tengah garis pecahan / garis dasar teks) */
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const rt = (x, n) => `<span class="rt">${n ? `<sup class="rti">${n}</sup>` : ''}<span class="rts">√</span><span class="rtx">${x}</span></span>`;
const mathPlain = html => {
  let s = String(html == null ? '' : html), k = 0;
  const wrap = t => /^(−?\d+(\.\d+)?|[A-Za-zπθ][²³′]?|−?\d*[√∛](\d+|[A-Za-z]))$/.test(t) ? t : '(' + t + ')';
  const IN = '((?:[^<]|<(?!\\/?span)[^>]*>|<span(?! class="(?:fr|rt|rts|rtx|rti)")[^>]*>[^<]*<\\/span>)*?)';
  const FR = new RegExp('<span class="fr"><span>' + IN + '<\\/span><span>' + IN + '<\\/span><\\/span>', 'g');
  const RT = new RegExp('<span class="rt">(?:<sup class="rti">([^<]*)<\\/sup>)?<span class="rts">√<\\/span><span class="rtx">' + IN + '<\\/span><\\/span>', 'g');
  const tx = t => t.replace(/<[^>]+>/g, '').trim();
  while (k++ < 12 && /class="(fr|rt)"/.test(s)) {
    const s0 = s;
    s = s.replace(RT, (m, n, x) => ({ 3: '∛', 4: '∜' }[n] || (n ? n : '') + '√') + wrap(tx(x)));
    s = s.replace(FR, (m, a, b) => wrap(tx(a)) + '/' + wrap(tx(b)));
    if (s === s0) break;
  }
  return s.replace(/<sup>([^<]*\/[^<]*)<\/sup>/g, '^($1)');
};
const mathW = (t, size) => 1.12 * [...String(t)].reduce((w, c) => w + size * (c === ' ' ? .28 : /[²³⁰-⁹₀-₉′]/.test(c) ? .34 : /[−+=×÷]/.test(c) ? .62 : /[ijl1.,()]/.test(c) ? .36 : .56), 0);
const svgFr = (x, y, a, b, col, size = 20, anchor = 'middle') => {
  const w = Math.max(mathW(a, size), mathW(b, size)) + 10, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2, cx = x0 + w / 2;
  return `<text x="${cx}" y="${y - size * .25}" fill="${col}" font-size="${size}" font-weight="700" text-anchor="middle">${a}</text><line x1="${x0}" y1="${y}" x2="${x0 + w}" y2="${y}" stroke="${col}" stroke-width="${Math.max(1.5, size / 11)}"/><text x="${cx}" y="${y + size * .95}" fill="${col}" font-size="${size}" font-weight="700" text-anchor="middle">${b}</text>`;
};
const svgRt = (x, y, t, col, size = 20, anchor = 'middle', n) => {
  const tw = mathW(t, size), rw = size * .62, w = rw + tw + 4, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2, top = y - size * .9;
  return `${n ? `<text x="${x0 - 2}" y="${y - size * .55}" fill="${col}" font-size="${size * .5}" font-weight="700" text-anchor="end">${n}</text>` : ''}<path d="M${x0} ${y - size * .35} L${x0 + rw * .3} ${y - size * .45} L${x0 + rw * .6} ${y + size * .12} L${x0 + rw} ${top} L${x0 + w} ${top}" fill="none" stroke="${col}" stroke-width="${Math.max(1.5, size / 12)}" stroke-linejoin="round"/><text x="${x0 + rw + 2}" y="${y}" fill="${col}" font-size="${size}" font-weight="700">${t}</text>`;
};

/* ---------- warna slaid (gelap → cerah) ---------- */
const DARK = { bg: '#0B1220', surf: '#131C2E', nav: '#0E1626', bd: '#22304A', tx: '#E6EDF7', mu: '#94A3B8', grid: '#1E2A40', dim: '#334155', mu2: '#64748B', mu3: '#B6C2D3', tr: '#38BDF8', pa: '#FB923C', pu: '#A78BFA', am: '#FBBF24', gr: '#34D399', pk: '#F472B6', rd: '#F87171' };
const LIGHT = { bg: '#F4F6FB', surf: '#FFFFFF', nav: '#FAFBFE', bd: '#D5DCE8', tx: '#14152B', mu: '#55607A', grid: '#E3E8F1', dim: '#C3CBDA', mu2: '#6B7590', mu3: '#4A5568', tr: '#0284C7', pa: '#EA580C', pu: '#7C3AED', am: '#B45309', gr: '#059669', pk: '#DB2777', rd: '#DC2626' };
const D2L = {}; Object.keys(DARK).forEach(k => { D2L[DARK[k].toLowerCase()] = LIGHT[k]; });
Object.assign(D2L, { '#2dd4bf': '#0D9488', '#818cf8': '#4F46E5' }); // warna subtopik tambahan (teal, indigo)
const themed = (s, light) => { const m = light && typeof light === 'object' ? light : light ? D2L : null; return m ? s.replace(/#[0-9a-fA-F]{6}/g, h => m[h.toLowerCase()] || h) : s; };

/* ---------- ikon ---------- */
const sv = (d, w = 22, extra = '') => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const IC = {
  nota: sv('<path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z"/>'),
  teroka: sv('<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>'),
  latihan: sv('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
  games: sv('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>'),
  sun: sv('<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>', 20, ' style="color:#FBBF24"'),
  moon: sv('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', 20, ' style="color:#4B4BD6"'),
  fs: sv('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', 20),
  print: sv('<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/>', 20),
  left: sv('<path d="M15 18l-6-6 6-6"/>', 24),
  right: sv('<path d="M9 18l6-6-6-6"/>', 24),
  arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 24),
  x: sv('<path d="M18 6L6 18M6 6l12 12"/>', 20),
  check: sv('<path d="M5 12l5 5 9-10"/>', 24, ' stroke-width="3"'),
  eye: sv('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 22),
  eyeoff: sv('<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.6 3.3M6.6 6.6C4.3 8.2 3 12 3 12s4 6 9 6a9 9 0 0 0 4.4-1.1"/>', 22),
  play: sv('<path d="M7 4l13 8-13 8z"/>', 22),
  reset: sv('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', 22),
  clock: sv('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>', 26),
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg>',
  fire: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5.2C9.7 10 11 11 11 11s-1-4 1-9z"/></svg>',
  star: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.9z"/></svg>',
  mm: '<svg width="40" height="40" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#15162A"/><circle cx="256" cy="256" r="178" fill="none" stroke="#2B2C4A" stroke-width="14"/><polygon points="256,62 290,222 256,256 222,222" fill="#2EE6A6"/><polygon points="450,256 290,290 256,256 290,222" fill="#FF8A3D"/><polygon points="256,450 222,290 256,256 290,290" fill="#B57BFF"/><polygon points="62,256 222,222 256,256 222,290" fill="#FFC93C"/><circle cx="256" cy="256" r="24" fill="#FFFFFF"/></svg>'
};

/* ---------- data subtopik ---------- */

const subOf = no => SUBS.find(s => s.no === no);
const subCol = no => themed(subOf(no).col, isLight()); // UI halaman ikut mod gelap/cerah sahaja; tema slaid hanya dalam .stage

/* =================== Plot (rajah latihan & games) =================== */
function plot(o) {
  let { x0, x1, y0, y1 } = o; const u = o.u || 40, pad = 30;
  while (x1 - x0 < 8) { x0--; if (x1 - x0 < 8) x1++; }
  while (y1 - y0 < 6) { y0--; if (y1 - y0 < 6) y1++; }
  const W = (x1 - x0) * u + pad * 2, H = (y1 - y0) * u + pad * 2;
  const X = x => +(pad + (x - x0) * u).toFixed(1), Y = y => +(pad + (y1 - y) * u).toFixed(1);
  let s = '';
  for (let x = x0; x <= x1; x++) s += `<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" style="stroke:var(--grid)" stroke-width="1.5"/>`;
  for (let y = y0; y <= y1; y++) s += `<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" style="stroke:var(--grid)" stroke-width="1.5"/>`;
  if (o.axes !== false) {
    const ax = x0 <= 0 && 0 <= x1 ? 0 : x0, ay = y0 <= 0 && 0 <= y1 ? 0 : y0;
    s += `<line x1="${X(x0)}" y1="${Y(ay)}" x2="${X(x1)}" y2="${Y(ay)}" style="stroke:var(--mu)" stroke-width="2.5"/>`;
    s += `<line x1="${X(ax)}" y1="${Y(y0)}" x2="${X(ax)}" y2="${Y(y1)}" style="stroke:var(--mu)" stroke-width="2.5"/>`;
    const st = (x1 - x0) > 12 ? 2 : 1;
    for (let x = x0; x <= x1; x++) if (x !== ax && x % st === 0) s += `<text x="${X(x)}" y="${Y(ay) + 19}" style="fill:var(--mu)" font-size="13" font-weight="600" text-anchor="middle">${fmt(x)}</text>`;
    for (let y = y0; y <= y1; y++) if (y !== ay && y % st === 0) s += `<text x="${X(ax) - 8}" y="${Y(y) + 5}" style="fill:var(--mu)" font-size="13" font-weight="600" text-anchor="end">${fmt(y)}</text>`;
    if (x0 < 0 && y0 < 0) s += `<text x="${X(0) - 8}" y="${Y(0) + 19}" style="fill:var(--mu)" font-size="13" font-weight="600" text-anchor="end">0</text>`;
  }
  for (const it of o.items || []) {
    const c = `var(--${it.c || 'tx'})`;
    if (it.t === 'poly') s += `<polygon points="${it.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" style="fill:${c};fill-opacity:.2;stroke:${c}" stroke-width="3.5" stroke-linejoin="round"${it.dash ? ' stroke-dasharray="9 6"' : ''}/>`;
    if (it.t === 'line') s += `<line x1="${X(it.a[0])}" y1="${Y(it.a[1])}" x2="${X(it.b[0])}" y2="${Y(it.b[1])}" style="stroke:${c}" stroke-width="${it.w || 3}"${it.dash ? ' stroke-dasharray="7 6"' : ''}/>`;
    if (it.t === 'pt') {
      s += `<circle cx="${X(it.x)}" cy="${Y(it.y)}" r="7" style="fill:${c}"/>`;
      if (it.l) s += `<text x="${X(it.x) + (it.dx ?? 10)}" y="${Y(it.y) + (it.dy ?? -10)}" style="fill:${c}" font-family="Space Grotesk, sans-serif" font-size="19" font-weight="700"${it.anchor ? ` text-anchor="${it.anchor}"` : ''}>${it.l}</text>`;
    }
    if (it.t === 'text') s += `<text x="${X(it.x)}" y="${Y(it.y)}" style="fill:${c}" font-size="${it.size || 15}" font-weight="700" text-anchor="${it.anchor || 'middle'}">${it.s}</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || 'Rajah')}" font-family="Inter, sans-serif">${s}</svg>`;
}
function shapeSVG(kind, n) {
  // bentuk untuk simetri putaran
  const c = 'var(--pk)'; let s = '';
  const W = 300, cx = 150, cy = 150;
  if (kind === 'poly') {
    const pts = []; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n; pts.push((cx + 100 * Math.cos(a)).toFixed(1) + ',' + (cy + 100 * Math.sin(a)).toFixed(1)); }
    s = `<polygon points="${pts.join(' ')}" style="fill:${c};fill-opacity:.2;stroke:${c}" stroke-width="5" stroke-linejoin="round"/>`;
  } else if (kind === 'rect') s = `<rect x="45" y="95" width="210" height="110" style="fill:${c};fill-opacity:.2;stroke:${c}" stroke-width="5"/>`;
  else if (kind === 'letter') s = `<text x="150" y="215" text-anchor="middle" font-family="Inter, sans-serif" font-size="200" font-weight="800" style="fill:${c};fill-opacity:.2;stroke:${c}" stroke-width="4">${n}</text>`;
  return `<svg viewBox="0 0 ${W} 300" role="img" aria-label="Bentuk">${s}</svg>`;
}


/* =================== GAMES: Cabaran 60 Saat =================== */
const REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- bunyi (dijana, tiada fail) ---------- */
const SND = { ctx: null };
function snd(kind) {
  if (store().mute) return;
  try {
    const C = SND.ctx || (SND.ctx = new (window.AudioContext || window.webkitAudioContext)());
    if (C.state === 'suspended') C.resume();
    const t = C.currentTime;
    const tone = (f, st, d, type = 'sine', g = .16, f2) => {
      const o = C.createOscillator(), v = C.createGain(); o.type = type;
      o.frequency.setValueAtTime(f, t + st); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + st + d);
      v.gain.setValueAtTime(0, t + st); v.gain.linearRampToValueAtTime(g, t + st + .01); v.gain.exponentialRampToValueAtTime(.001, t + st + d);
      o.connect(v); v.connect(C.destination); o.start(t + st); o.stop(t + st + d + .05);
    };
    if (kind === 'ok') { tone(880, 0, .12); tone(1320, .09, .24); }
    else if (kind === 'combo') { tone(660, 0, .1); tone(990, .08, .1); tone(1320, .16, .28); }
    else if (kind === 'no') tone(220, 0, .3, 'square', .07, 140);
    else if (kind === 'tap') tone(620, 0, .05, 'triangle', .07);
    else if (kind === 'end') { tone(523, 0, .16); tone(659, .15, .16); tone(784, .3, .34); }
  } catch (e) {}
}
/* ---------- kesan ---------- */
function burst(el, col) {
  if (REDUCE || !el || !el.getBoundingClientRect) return;
  const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span'); s.className = 'spark';
    s.style.left = cx + 'px'; s.style.top = cy + 'px'; s.style.background = col || 'var(--am)';
    document.body.appendChild(s);
    const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 110;
    const an = s.animate([{ transform: 'translate(-50%,-50%) scale(1) rotate(0deg)', opacity: 1 }, { transform: `translate(calc(-50% + ${(Math.cos(a) * d).toFixed(0)}px), calc(-50% + ${(Math.sin(a) * d).toFixed(0)}px)) scale(.2) rotate(200deg)`, opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)' });
    an.onfinish = () => s.remove();
  }
}
function shake(el) { if (!REDUCE && el && el.animate) el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-12px)' }, { transform: 'translateX(10px)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }], { duration: 440 }); }

/* ---------- rajah games (unit dunia, y ke atas) ---------- */
const NS = 'http://www.w3.org/2000/svg';
const pstr = p => p.map(([x, y]) => `${+x.toFixed(3)},${+(-y).toFixed(3)}`).join(' ');
function gSvg(R, inner, label, axes = true) {
  let s = '';
  for (let i = -R; i <= R; i++) s += `<line x1="${i}" y1="${-R}" x2="${i}" y2="${R}" style="stroke:var(--grid)" stroke-width=".05"/><line x1="${-R}" y1="${i}" x2="${R}" y2="${i}" style="stroke:var(--grid)" stroke-width=".05"/>`;
  if (axes) {
    s += `<line x1="${-R}" y1="0" x2="${R}" y2="0" style="stroke:var(--mu)" stroke-width=".08"/><line x1="0" y1="${-R}" x2="0" y2="${R}" style="stroke:var(--mu)" stroke-width=".08"/>`;
    for (let i = -R + 1; i < R; i++) if (i && i % 2 === 0) s += `<text x="${i}" y=".62" font-size=".42" text-anchor="middle" style="fill:var(--mu)">${fmt(i)}</text><text x="-.22" y="${-i + .15}" font-size=".42" text-anchor="end" style="fill:var(--mu)">${fmt(i)}</text>`;
  }
  return `<svg id="gsvg" viewBox="${-R - .6} ${-R - .6} ${2 * R + 1.2} ${2 * R + 1.2}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${s}${inner}</svg>`;
}
const gPoly = (p, c, dash, id) => `<polygon${id ? ` id="${id}"` : ''} points="${pstr(p)}" style="fill:var(--${c});fill-opacity:.22;stroke:var(--${c})" stroke-width=".12" stroke-linejoin="round"${dash ? ' stroke-dasharray=".35 .22"' : ''}/>`;
const gPt = (x, y, c, lab, dy = -.45) => `<circle cx="${x}" cy="${-y}" r=".3" style="fill:var(--${c})"/>${lab ? `<text x="${x + .4}" y="${-y + dy}" font-size=".6" font-weight="700" font-family="Space Grotesk, sans-serif" style="fill:var(--${c})">${lab}</text>` : ''}`;
const gLine = (a, b, c, w = .1, dash) => `<line x1="${a[0]}" y1="${-a[1]}" x2="${b[0]}" y2="${-b[1]}" style="stroke:var(--${c})" stroke-width="${w}"${dash ? ' stroke-dasharray=".3 .2"' : ''}/>`;

/* animasi: gerakkan salinan objek ke kedudukan imej */
function playAnim(an, done) {
  const svg = document.getElementById('gsvg');
  if (!svg || !an) { if (done) done(); return; }
  const single = an.from.length === 1, col = an.col || 'gr';
  const trail = document.createElementNS(NS, 'polyline');
  trail.setAttribute('fill', 'none'); trail.setAttribute('stroke-width', '.08'); trail.setAttribute('stroke-dasharray', '.25 .18'); trail.setAttribute('style', `stroke:var(--${col})`);
  const el = document.createElementNS(NS, single ? 'circle' : 'polygon');
  if (single) { el.setAttribute('r', '.36'); el.setAttribute('style', `fill:var(--${col});stroke:var(--tx)`); el.setAttribute('stroke-width', '.07'); }
  else { el.setAttribute('style', `fill:var(--${col});fill-opacity:.3;stroke:var(--${col})`); el.setAttribute('stroke-width', '.14'); el.setAttribute('stroke-linejoin', 'round'); }
  svg.appendChild(trail); svg.appendChild(el);
  const at = t => an.from.map((p, i) => {
    const q = an.to[i];
    if (an.kind === 'pu') { const th = an.th * t * Math.PI / 180, dx = p[0] - an.cx, dy = p[1] - an.cy; return [an.cx + dx * Math.cos(th) - dy * Math.sin(th), an.cy + dx * Math.sin(th) + dy * Math.cos(th)]; }
    if (an.kind === 'L') { if (t < .5) { const u = t * 2; return [p[0] + (q[0] - p[0]) * u, p[1]]; } const u = (t - .5) * 2; return [q[0], p[1] + (q[1] - p[1]) * u]; }
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  });
  const path = [], D = REDUCE ? 250 : 1100, t0 = performance.now();
  if (an.cx != null) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', an.cx); c.setAttribute('cy', -an.cy); c.setAttribute('r', '.25'); c.setAttribute('style', 'fill:var(--am)'); svg.appendChild(c); }
  const frame = now => {
    const k = Math.min(1, (now - t0) / D), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    const p = at(e);
    if (single) { el.setAttribute('cx', p[0][0]); el.setAttribute('cy', -p[0][1]); path.push(p[0]); trail.setAttribute('points', pstr(path)); }
    else { el.setAttribute('points', pstr(p)); path.push(p[0]); trail.setAttribute('points', pstr(path)); }
    if (k < 1) requestAnimationFrame(frame); else if (done) done();
  };
  requestAnimationFrame(frame);
}
function rotAnim(angle, done) {
  const g = document.getElementById('gRot');
  if (!g) { if (done) done(); return; }
  const D = REDUCE ? 250 : 1200, t0 = performance.now();
  const frame = now => { const k = Math.min(1, (now - t0) / D), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; g.setAttribute('transform', `rotate(${(angle * e).toFixed(2)} 150 150)`); if (k < 1) requestAnimationFrame(frame); else if (done) done(); };
  requestAnimationFrame(frame);
}


/* ---------- pembantu soalan ---------- */
const GEN_LQ = (key, d, extra) => { const v = vq(key, d), e = Object.assign({}, extra || {}); if (v.rev) delete e.fig; delete v.rev; return Object.assign(e, v); };
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
let WR = Math.random;
const wri = (a, b) => a + Math.floor(WR() * (b - a + 1));
const wpick = a => a[Math.floor(WR() * a.length)];
const wnz = (a, b) => { let v; do v = wri(a, b); while (v === 0); return v; };
const wcap = s => s[0].toUpperCase() + s.slice(1);
const LVLN = { m: ['Mudah', 'gr'], s: ['Sederhana', 'am'], k: ['Sukar', 'rd'] };

let VR = Math.random;
let VUSE = {};
function vreset(rnd) { VUSE = {}; VR = rnd || Math.random; }
const vr = a => a[Math.floor(VR() * a.length)];
function vq(key, d) {
  const list = QV[key], u = VUSE[key] || (VUSE[key] = list.map(() => 0));
  const min = Math.min(...u), idx = [];
  u.forEach((c, i) => { if (c === min) idx.push(i); });
  const k = idx[Math.floor(VR() * idx.length)];
  u[k]++;
  const v = list[k](d);
  return { q: v.q, ans: v.ans || d.ans, work: v.work || (v.pre || []).concat(d.work || []), rev: !!v.rev };
}
const pr = s => s.split('').map(c => c + '′').join('');
const vcap = s => s[0].toUpperCase() + s.slice(1);
const HUR = ['A', 'B', 'D', 'E', 'G', 'H', 'K', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'U', 'W'];
const vlet = () => vr(HUR);
const NAMA = ['Amir', 'Siti', 'Mei Ling', 'Ravi', 'Aisyah', 'Daniel'];
const vnama = () => vr(NAMA);
const arahX = a => `${Math.abs(a)} unit ke ${a > 0 ? 'kanan' : 'kiri'}`;
const arahY = b => `${Math.abs(b)} unit ke ${b > 0 ? 'atas' : 'bawah'}`;
const PK = onX => (onX ? 'paksi-x' : 'paksi-y');
const ARAH = cw => ((typeof tmEN !== 'undefined' && tmEN) ? (cw ? 'clockwise' : 'anticlockwise') : (cw ? 'ikut arah jam' : 'lawan arah jam'));
const KATAKERJA = { translasi: 'ditranslasikan', pantulan: 'dipantulkan pada satu garis', putaran: 'diputar pada satu titik' };
const salah = (N, betul, sebab) => ({ ans: (typeof tmEN !== 'undefined' && tmEN) ? `Not correct. The correct answer: ${betul}` : `Tidak betul. Jawapan yang betul: ${betul}`, pre: [sebab] });

/* ---------- TEMA SLAID: latar nota yang cikgu pilih (satu tema untuk semua slaid) ----------
   Setiap tema = palet penuh (kunci sama dengan DARK). Warna hex dalam slaid ditukar melalui
   themed(s, peta) dan pemboleh ubah CSS ditetapkan pada .stage / .ajpv. '' = ikut mod gelap/cerah. */
const TEMA_KEY = 'terokamath-tema';
const TEMA = [
  { id: 'malam', ms: 'Malam', en: 'Night', b: 'd', bg: 'radial-gradient(1200px 700px at 15% 0%,#18264A 0%,#0B1220 62%)', p: {} },
  { id: 'papanhijau', ms: 'Papan Hijau', en: 'Chalkboard', b: 'd', bg: 'radial-gradient(ellipse 90% 80% at 50% 35%,#2E5646 0%,#1F3D31 60%,#183227 100%)',
    p: { bg: '#1F3D31', surf: '#264A3C', nav: '#1C382D', bd: '#3F6A58', tx: '#F2F7EC', mu: '#B9CDB6', grid: '#2D5444', dim: '#4C7A66', mu2: '#8FAE9F', mu3: '#D3E2CF', tr: '#93DDFD', pa: '#FDC08A', pu: '#D3C4FE', am: '#FDE58A', gr: '#B4F5D2', pk: '#FBB8DA', rd: '#FDA4A4', te: '#99F0E0', in: '#C2C8FE' } },
  { id: 'papanhitam', ms: 'Papan Hitam', en: 'Blackboard', b: 'd', bg: 'radial-gradient(ellipse 90% 80% at 50% 30%,#35373D 0%,#232428 65%,#1B1C1F 100%)',
    p: { bg: '#232428', surf: '#2C2E33', nav: '#202124', bd: '#44474F', tx: '#F4F4F2', mu: '#B4B6BC', grid: '#33353B', dim: '#50535B', mu2: '#8A8D95', mu3: '#D6D7DA' } },
  { id: 'angkasa', ms: 'Angkasa', en: 'Space', b: 'd',
    bg: 'radial-gradient(1.5px 1.5px at 12% 18%,#ffffffaa 50%,transparent 51%) 0 0/260px 260px,radial-gradient(1px 1px at 63% 42%,#ffffff88 50%,transparent 51%) 0 0/180px 180px,radial-gradient(1.2px 1.2px at 38% 77%,#c4b5fd99 50%,transparent 51%) 0 0/220px 220px,radial-gradient(900px 500px at 85% 10%,#3B2470 0%,transparent 70%),linear-gradient(160deg,#1A1242 0%,#0D0F2E 60%,#130A2B 100%)',
    p: { bg: '#130F33', surf: '#1D1846', nav: '#16123A', bd: '#352D6B', tx: '#EEEBFF', mu: '#A9A3D6', grid: '#241E52', dim: '#3E3678', mu2: '#7D76B0', mu3: '#CDC8F0' } },
  { id: 'lautan', ms: 'Lautan', en: 'Ocean', b: 'd', bg: 'radial-gradient(1000px 600px at 80% 0%,#0F5068 0%,transparent 65%),linear-gradient(170deg,#0B3A4F 0%,#082838 60%,#061F2C 100%)',
    p: { bg: '#082838', surf: '#0E3446', nav: '#0A2C3C', bd: '#1C5068', tx: '#E8F7FC', mu: '#9CC3D2', grid: '#12405A', dim: '#24607A', mu2: '#6E9AAD', mu3: '#C6E3EE' } },
  { id: 'senja', ms: 'Senja', en: 'Dusk', b: 'd', bg: 'radial-gradient(900px 520px at 90% 0%,#6B2A4A 0%,transparent 65%),linear-gradient(160deg,#3A1D3F 0%,#2A1530 55%,#1D1230 100%)',
    p: { bg: '#2A1530', surf: '#361E3D', nav: '#2E1834', bd: '#56335C', tx: '#FCEFF6', mu: '#CDA9C6', grid: '#43284A', dim: '#6A4470', mu2: '#A07D9C', mu3: '#E8D1E3' } },
  { id: 'kopi', ms: 'Kopi', en: 'Coffee', b: 'd', bg: 'radial-gradient(ellipse 90% 80% at 50% 25%,#3D3027 0%,#2A211B 65%,#221A15 100%)',
    p: { bg: '#2A211B', surf: '#352A22', nav: '#2E241D', bd: '#54443A', tx: '#FAF1E8', mu: '#C9B6A4', grid: '#3E3229', dim: '#65544A', mu2: '#9C8775', mu3: '#E7D8CA' } },
  { id: 'cerah', ms: 'Cerah', en: 'Light', b: 'l', bg: '#F4F6FB', p: {} },
  { id: 'kertas', ms: 'Kertas', en: 'Paper', b: 'l',
    bg: 'linear-gradient(90deg,transparent 54px,#F2B8B0 54px,#F2B8B0 56px,transparent 56px),repeating-linear-gradient(180deg,transparent 0,transparent 33px,#E8DCC0 33px,#E8DCC0 34px),#FBF6E9',
    p: { bg: '#FBF6E9', surf: '#FFFCF3', nav: '#FFFDF7', bd: '#E3D6B8', tx: '#2C2A25', mu: '#6E6656', grid: '#EFE6D0', dim: '#D8CBAA', mu2: '#857C69', mu3: '#4E4739' } },
  { id: 'grid', ms: 'Kertas Graf', en: 'Graph Paper', b: 'l',
    bg: 'linear-gradient(#DCE8F7 1px,transparent 1px) 0 0/28px 28px,linear-gradient(90deg,#DCE8F7 1px,transparent 1px) 0 0/28px 28px,#FAFCFF',
    p: { bg: '#FAFCFF', surf: '#FFFFFF', nav: '#FFFFFF', bd: '#CFDCEC', tx: '#14213D', mu: '#526079', grid: '#E3ECF7' } },
  { id: 'langit', ms: 'Langit', en: 'Sky', b: 'l', bg: 'radial-gradient(900px 500px at 85% 0%,#FDF2F8 0%,transparent 60%),linear-gradient(160deg,#DFF1FD 0%,#EEF0FE 55%,#F4ECFE 100%)',
    p: { bg: '#E9F0FD', surf: '#FFFFFF', nav: '#F8FAFF', bd: '#C9D8F0', tx: '#152040', mu: '#55628A', grid: '#DDE6F6' } },
  { id: 'pic', ms: 'Pic', en: 'Peach', b: 'l', bg: 'radial-gradient(800px 480px at 10% 0%,#FFF7D6 0%,transparent 60%),linear-gradient(160deg,#FFF1E6 0%,#FFE8EC 100%)',
    p: { bg: '#FFEDE9', surf: '#FFFBF8', nav: '#FFFCFA', bd: '#F2D3C8', tx: '#3A2422', mu: '#7D5C57', grid: '#F8E2DA', dim: '#E9C4B8' } },
  { id: 'pudina', ms: 'Pudina', en: 'Mint', b: 'l', bg: 'radial-gradient(800px 480px at 90% 0%,#E0F2FE 0%,transparent 60%),linear-gradient(160deg,#E6FBF2 0%,#E3F6F8 100%)',
    p: { bg: '#E5F9F4', surf: '#FBFFFD', nav: '#FCFFFE', bd: '#C3E6DA', tx: '#123229', mu: '#4D6E64', grid: '#D8F0E8', dim: '#B2D9CC' } },
  { id: 'lavender', ms: 'Lavender', en: 'Lavender', b: 'l', bg: 'radial-gradient(800px 480px at 10% 0%,#FCE7F3 0%,transparent 60%),linear-gradient(160deg,#F3E8FF 0%,#E7EBFF 100%)',
    p: { bg: '#EFEAFF', surf: '#FFFFFF', nav: '#FDFCFF', bd: '#D9CFF3', tx: '#24183F', mu: '#625684', grid: '#E8E1FA', dim: '#CEC2EE' } }
];
/* Pek Tema Bab (teras/tema/<id>.js, dimuat sebelum asas.js): palet + gambar hiasan setiap bab. Tidak dipapar dalam grid; dipilih melalui "Tema Bab". */
(window.TM_PEK || []).forEach(k => TEMA.push({ id: 'pek-' + k.id, ms: k.ms, en: k.en, b: k.b || 'd', bg: k.bg, p: Object.assign({}, k.p || {}), pek: k.id }));
const pekBab = () => (typeof BAB !== 'undefined' && BAB.pek && TEMA.find(t => t.id === 'pek-' + BAB.pek)) || null;
TEMA.forEach(t => {
  const base = t.b === 'l' ? Object.assign({}, LIGHT, { te: '#0D9488', in: '#4F46E5' }) : Object.assign({}, DARK, { te: '#2DD4BF', in: '#818CF8' });
  t.p = Object.assign(base, t.p);
  const m = {}; Object.keys(DARK).forEach(k => { m[DARK[k].toLowerCase()] = t.p[k]; });
  Object.assign(m, { '#2dd4bf': t.p.te, '#818cf8': t.p.in, '#26344f': t.p.bd, '#1b2a44': t.p.surf, '#0b1220': t.p.bg });
  t.map = m;
});
const temaId = () => { try { return localStorage.getItem(TEMA_KEY) || ''; } catch (e) { return ''; } };
// 'bab' = Tema Bab: pek bab ini (jika ada), jika tiada pek ikut mod gelap/cerah
const temaNow = () => { const id = temaId(); if (id === 'bab') return pekBab(); return TEMA.find(t => t.id === id && !t.pek) || null; };
function temaApply() {
  const t = temaNow(), r = document.documentElement;
  if (t) r.dataset.tema = t.id; else delete r.dataset.tema;
  if (t && t.pek) r.dataset.tbab = t.pek; else delete r.dataset.tbab;
}
// palet untuk slaid di skrin: peta tema jika dipilih, jika tidak ikut mod gelap/cerah
const slPal = () => { const t = temaNow(); return t ? t.map : isLight(); };
(function temaCss() {
  const LATL = '--lat-am:#FEF3C7;--lat-tr:#E0F2FE;--lat-gr:#DCFCE7;--lat-pk:#FCE7F3', LATD = '--lat-am:#3A3218;--lat-tr:#102E40;--lat-gr:#0F3326;--lat-pk:#3A1730';
  const css = TEMA.map(t => { const p = t.p, s = `html[data-tema="${t.id}"]`;
    return `${s} .stage,${s} .ajpv{--bg:${p.bg};--surf:${p.surf};--surf2:${p.bg};--diag:${p.nav};--nav:${p.nav};--bd:${p.bd};--tx:${p.tx};--mu:${p.mu};--grid:${p.grid};--dim:${p.dim};--tr:${p.tr};--pa:${p.pa};--pu:${p.pu};--am:${p.am};--gr:${p.gr};--pk:${p.pk};--rd:${p.rd};--on:${t.b === 'l' ? '#FFFFFF' : p.bg};${t.b === 'l' ? LATL : LATD};color:var(--tx);background:${t.bg}}`; }).join('\n');
  const st = document.createElement('style'); st.id = 'temaCss'; st.textContent = css; document.head.appendChild(st);
  temaApply();
})();
IC.tema = sv('<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>');
// butang + panel pilihan tema (dipanggil dari bar slaid)
const temaBtn = () => `<button type="button" class="ib" id="temaBtn" aria-label="${typeof tmEN !== 'undefined' && tmEN ? 'Slide theme' : 'Tema slaid'}" title="${typeof tmEN !== 'undefined' && tmEN ? 'Slide theme' : 'Tema slaid'}" aria-haspopup="true">${IC.tema}</button>`;
function temaPanel(onPick, btnId) {
  const EN = typeof tmEN !== 'undefined' && tmEN, cur = temaId() === 'bab' ? 'bab' : ((temaNow() || {}).id || ''), pb = pekBab();
  const old = document.getElementById('temaPop'); if (old) { old.remove(); return; }
  const sw = t => { const p = t ? t.p : null;
    return `<button type="button" class="tmsw${(t ? t.id : '') === cur ? ' on' : ''}" data-tema="${t ? t.id : ''}" aria-pressed="${(t ? t.id : '') === cur}">
      <span class="tmpv" style="${t ? `background:${t.bg};color:${p.tx}` : ''}">${t ? `<b>a<sup>n</sup></b><i style="background:${p.tr}"></i><i style="background:${p.am}"></i><i style="background:${p.gr}"></i><i style="background:${p.pk}"></i>` : `<b>${EN ? 'Auto' : 'Auto'}</b>`}</span>
      <span class="tmnm">${t ? (EN ? t.en : t.ms) : (EN ? 'Follow mode' : 'Ikut mod')}</span></button>`; };
  const pop = document.createElement('div'); pop.id = 'temaPop'; pop.className = 'tmpop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', EN ? 'Slide theme' : 'Tema slaid');
  pop.innerHTML = `<div class="tmhd"><b>${EN ? 'Slide theme' : 'Tema slaid'}</b><span>${EN ? 'Applies to all note slides' : 'Untuk semua slaid nota'}</span></div>
    ${pb ? `<div class="tmh">${EN ? 'CHAPTER' : 'IKUT BAB'}</div><div class="tmgrid"><button type="button" class="tmsw tmbab${cur === 'bab' ? ' on' : ''}" data-tema="bab" aria-pressed="${cur === 'bab'}"><span class="tmpv" style="background:${pb.bg};color:${pb.p.tx}"><b>✨</b><i style="background:${pb.p.tr}"></i><i style="background:${pb.p.am}"></i><i style="background:${pb.p.gr}"></i><i style="background:${pb.p.pk}"></i></span><span class="tmnm">${EN ? 'Chapter theme' : 'Tema Bab'}</span></button></div>` : ''}
    <div class="tmh">${EN ? 'DARK' : 'GELAP'}</div><div class="tmgrid">${sw(null)}${TEMA.filter(t => t.b === 'd' && !t.pek).map(sw).join('')}</div>
    <div class="tmh">${EN ? 'LIGHT' : 'CERAH'}</div><div class="tmgrid">${TEMA.filter(t => t.b === 'l' && !t.pek).map(sw).join('')}</div>`;
  document.body.appendChild(pop);
  const btn = document.getElementById(btnId || 'temaBtn');
  if (btn) { // letak dekat butang, sentiasa dalam skrin (telefon & bar pen tayangan)
    const r = btn.getBoundingClientRect(), w = pop.offsetWidth, h = pop.scrollHeight, H = innerHeight, W = innerWidth;
    const clampL = x => Math.round(Math.min(Math.max(8, x), W - w - 8));
    let top, maxH, left;
    if (r.right < W * 0.3 && W - r.right - 20 >= w) { // butang di tepi kiri (bar pen menegak): buka ke kanan
      maxH = H - 16; top = Math.round(Math.min(Math.max(8, r.top + r.height / 2 - Math.min(h, maxH) / 2), H - Math.min(h, maxH) - 8)); left = Math.round(r.right + 12);
    } else {
      const below = H - r.bottom - 16, above = r.top - 16;
      if (below >= Math.min(h, 320) || below >= above) { top = Math.round(r.bottom + 8); maxH = below; }
      else { maxH = above; top = Math.round(r.top - 8 - Math.min(h, maxH)); }
      left = clampL(r.right - w);
    }
    pop.style.top = top + 'px'; pop.style.left = left + 'px'; pop.style.maxHeight = Math.max(160, maxH) + 'px';
  }
  const close = () => { pop.remove(); document.removeEventListener('pointerdown', out, true); document.removeEventListener('keydown', esc_, true); };
  const out = e => { if (!pop.contains(e.target) && !(btn && btn.contains(e.target))) close(); };
  const esc_ = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
  setTimeout(() => { document.addEventListener('pointerdown', out, true); document.addEventListener('keydown', esc_, true); });
  pop.querySelectorAll('[data-tema]').forEach(b => b.onclick = () => {
    const id = b.dataset.tema; try { id ? localStorage.setItem(TEMA_KEY, id) : localStorage.removeItem(TEMA_KEY); } catch (e) {}
    temaApply();
    close(); if (onPick) onPick();
  });
}
