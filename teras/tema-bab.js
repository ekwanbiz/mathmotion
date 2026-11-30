/* =================== TEMA BAB: hiasan dunia setiap bab (enjin) ===================
   Aktif bila cikgu memilih "Tema Bab" (html[data-tbab] ditetapkan oleh temaApply() dalam asas.js).
   Pek: teras/tema/<id>.js mendaftar ke window.TM_PEK = [{ id, ms, en, b, bg, p, latar, css, art:[{svg, gaya, anim, hp}] }]
   - latar: latar belakang kawasan slaid (#ajpMain)
   - css:   gaya tambahan (sudah diskop kepada pek ini)
   - art:   gambar hiasan (cls = kelas tambahan; sub = '1.2' tunjuk hanya pada subtopik itu dalam NOTA); gaya = kedudukan CSS (cth. 'right:-40px;top:-50px;width:220px;opacity:.5'),
            anim = 'apung' | 'goyang' | 'putar' | '', hp = false untuk sorok di telefon
   Hiasan sentiasa di belakang isi slaid, dan mana-mana hiasan yang bertindih dengan tulisan,
   rajah, jadual atau kotak slaid disorok untuk slaid itu (semakan selepas setiap lukisan). */
(function () {
  'use strict';
  const PEK = {}; (window.TM_PEK || []).forEach(k => { PEK[k.id] = k; });
  const root = document.documentElement;

  // gaya tambahan setiap pek, diskop kepada html[data-tbab="id"]
  (function () {
    let css = '';
    Object.values(PEK).forEach(k => {
      const s = `html[data-tbab="${k.id}"]`;
      if (k.latar) css += `${s} .ajp-main{background:${k.latar}}`;
      if (k.css) css += k.css.replace(/&/g, s);
    });
    const st = document.createElement('style'); st.id = 'tbCss'; st.textContent = css; document.head.appendChild(st);
  })();

  function layer(k) {
    const d = document.createElement('div');
    d.className = 'tbdeco'; d.dataset.pek = k.id; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = (k.lapis || '') + (k.art || []).map((a, i) =>
      `<span class="tbart${a.cls ? ' ' + a.cls : ''}${a.anim ? ' tb-' + a.anim : ''}${a.hp === false ? ' tbnohp' : ''}"${a.sub ? ` data-sub="${a.sub}"` : ''} data-i="${i}" style="${a.gaya || ''}">${a.svg}</span>`).join('');
    return d;
  }

  // kotak isi slaid: teks (ikut baris sebenar), rajah, gambar, jadual, kotak berlatar
  const KIND = { svg: 1, img: 1, canvas: 1, table: 1, video: 1, iframe: 1, math: 1 };
  function contentRects(stage) {
    const out = [];
    const tw = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT, { acceptNode: n => /\S/.test(n.nodeValue) ? 1 : 2 });
    const rg = document.createRange(); let n;
    while ((n = tw.nextNode())) {
      if (n.parentElement && n.parentElement.closest('svg')) continue;
      rg.selectNodeContents(n); for (const r of rg.getClientRects()) if (r.width && r.height) out.push(r);
    }
    stage.querySelectorAll('*').forEach(e => {
      const t = e.tagName.toLowerCase();
      if (e.closest('svg') && t !== 'svg') return;
      if (t === 'svg') { // rajah: ikut bentuk sebenar yang dilukis, bukan seluruh kotak svg
        const R = e.getBoundingClientRect();
        e.querySelectorAll('path,line,polyline,polygon,rect,circle,ellipse,text,image,foreignObject').forEach(k => {
          if (k.closest('defs,clipPath,mask,pattern,marker')) return;
          const r = k.getBoundingClientRect(); if (!r.width && !r.height) return;
          if (r.width > R.width * 0.95 && r.height > R.height * 0.95) return; // latar rajah
          out.push(r);
        });
        return;
      }
      let box = KIND[t];
      if (!box) { const cs = getComputedStyle(e); box = (cs.backgroundColor && !/rgba\(.*,\s*0\)|transparent/.test(cs.backgroundColor)) || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0 || cs.backgroundImage !== 'none'; }
      if (box) { const r = e.getBoundingClientRect(); if (r.width > 2 && r.height > 2) out.push(r); }
    });
    return out;
  }
  const hit = (a, b, m) => a.left < b.right + m && a.right > b.left - m && a.top < b.bottom + m && a.bottom > b.top - m;
  function check(main) {
    const d = main.querySelector(':scope>.tbdeco'), st = main.querySelector(':scope>.stage');
    if (!d || !st) return;
    const rs = contentRects(st);
    const sm = (location.hash || '').match(/^#\/nota\/([\d.]+)\//), sub = sm ? sm[1] : '';
    // jalur latar (jalan raya, trek, ombak, kanopi): sorok jika isi slaid sampai ke situ
    const H = main.getBoundingClientRect().height;
    [...d.children].forEach(e => {
      if (e.classList.contains('tbart')) return;
      e.classList.remove('tbx');
      const r = e.getBoundingClientRect();
      if (r.height && r.height < H * 0.4 && rs.some(c => hit(r, c, 4))) e.classList.add('tbx');
    });
    d.querySelectorAll('.tbart').forEach(a => {
      a.classList.remove('tbx');
      if (a.dataset.sub && a.dataset.sub !== sub) { a.classList.add('tbx'); return; }
      if (getComputedStyle(a).display === 'none') return;
      // kedudukan asal (tanpa animasi) + jarak gerak --dx/--dy, supaya hiasan bergerak pun tidak melalui tulisan
      const o = d.getBoundingClientRect(), r = { left: o.left + a.offsetLeft, top: o.top + a.offsetTop, width: a.offsetWidth, height: a.offsetHeight }; r.right = r.left + r.width; r.bottom = r.top + r.height;
      const ix = r.width * 0.12, iy = r.height * 0.12, dx = parseFloat(a.style.getPropertyValue('--dx')) || 0, dy = parseFloat(a.style.getPropertyValue('--dy')) || 0;
      const core = { left: r.left + ix + Math.min(0, dx), right: r.right - ix + Math.max(0, dx), top: r.top + iy + Math.min(0, dy), bottom: r.bottom - iy + Math.max(0, dy) };
      if (rs.some(c => hit(core, c, 6))) a.classList.add('tbx');
    });
  }

  function apply() {
    const id = root.dataset.tbab, k = id && PEK[id];
    const main = document.getElementById('ajpMain');
    if (root.classList.contains('tb-on') !== !!k) root.classList.toggle('tb-on', !!k);
    if (!main) return;
    const old = main.querySelector(':scope>.tbdeco');
    const slide = main.querySelector(':scope>.stage');
    if (!k || !slide) { if (old) old.remove(); return; }
    if (!old || old.dataset.pek !== k.id) { if (old) old.remove(); main.insertBefore(layer(k), main.firstChild); }
    check(main);
    // semak semula selepas fon/gambar dimuat dan animasi masuk isi slaid tamat
    [350, 1000].forEach(t => setTimeout(() => { const m = document.getElementById('ajpMain'); if (m) check(m); }, t));
  }

  let q = 0;
  const kick = () => { if (q) return; q = requestAnimationFrame(() => { q = 0; apply(); }); };
  const app = document.getElementById('app');
  if (app) new MutationObserver(kick).observe(app, { childList: true, subtree: true });
  new MutationObserver(kick).observe(root, { attributes: true, attributeFilter: ['data-tbab', 'class'] });
  addEventListener('hashchange', kick); addEventListener('resize', kick);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(kick);
  kick();
  window.tbCheck = () => { const m = document.getElementById('ajpMain'); if (m) check(m); };
})();
