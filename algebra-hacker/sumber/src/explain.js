/* ALGEBRA HACKER: penerangan animasi langkah demi langkah. AH.explain.mount(root, ch, {onDone}) -> {destroy, skip} */
(function (G) {
  'use strict';
  var AH = G.AH = G.AH || {};
  function el(t, a, k) { return AH.el(t, a, k); }
  function sig(t) { var m = t.replace(/\s/g, '').replace(/^[-+]/, '').match(/[a-z](?:\^\d+)?/gi); return m ? m.sort().join('') : ''; }
  /* warnai sebutan serupa dalam satu baris matematik; map: kunci pemboleh ubah -> 0..2 */
  function colour(m, map) {
    if (/[()\u0060]|[a-z]{4,}/i.test(m)) return AH.mathHTML(m);
    var out = '', op = '';
    m.split(/\s+([+\-=])\s+/).forEach(function (p, i) {
      if (i % 2) { op = p; if (p === '=') { out += '<span class="ex-eq">' + AH.mathHTML('=') + '</span>'; op = ''; } return; }
      var k = sig(p), g = k in map ? map[k] : k ? (map[k] = Object.keys(map).filter(function (q) { return q; }).length % 3) : 'k';
      out += '<span class="ex-t ex-g' + g + '">' + AH.mathHTML((op ? op + ' ' : '') + p) + '</span>'; op = '';
    });
    return out;
  }
  AH.explain = {
    mount: function (root, ch, opt) {
      opt = opt || {}; var U = AH.mkUtil, S = U.scope(root, {}, 'ex'), map = {}, i = 0, over = false, steps = ch.explain || [], strip = null, lines = el('div', { class: 'ex-lines', 'aria-live': 'polite' }), tip = el('div', { class: 'ex-tip', text: 'Tap untuk langkau' });
      if (ch.type === 'matcher' && ch.terms) { strip = el('div', { class: 'ex-strip' }); S.b.appendChild(strip); }
      S.b.appendChild(lines); S.b.appendChild(tip);
      function grp(v) { if (!v) return 'k'; var k = sig(v); if (!(k in map)) map[k] = Object.keys(map).length % 3; return map[k]; }
      function box(t, first) { return el('span', { class: 'ex-b ex-g' + grp(t.v), html: AH.mathHTML((!first && t.c > 0 ? '+' : '') + AH.termStr(t)) }); }
      function add(s, quick) {
        var old = lines.lastChild; if (old) old.classList.add('ex-old');
        var m = el('div', { class: 'ex-m', html: s.m ? colour(s.m, map) : '' }), l = el('div', { class: 'ex-l' }, [s.m ? m : null, el('p', { class: 'ex-p', html: AH.rich(s.t) })]); lines.appendChild(l); if (s.m) U.fit(m, 23, 13);
        if (!quick) { S.anim(m, [{ opacity: 0, transform: 'translateY(-26px) scale(.94)' }, { opacity: 1, transform: 'none' }], 340); S.anim(l.lastChild, [{ opacity: 0 }, { opacity: 0, offset: 0.4 }, { opacity: 1 }], 480); }
      }
      function finish() { if (over) return; over = true; tip.style.visibility = 'hidden'; S.b.classList.add('ex-done'); if (lines.lastChild) lines.lastChild.classList.add('ex-last'); S.b.setAttribute('data-done', '1'); if (opt.onDone) opt.onDone(); }
      function result() { strip.innerHTML = ''; var r = AH.combine(ch.terms); (r.length ? r : [{ c: 0, v: '' }]).forEach(function (t, k) { strip.appendChild(box(t, !k)); }); }
      function next() { if (over) return; if (i >= steps.length) return finish(); add(steps[i++]); S.after(i >= steps.length ? 500 : 1250, next); }
      async function merge() {
        var ks = [], by = {}, es = ch.terms.map(function (t, k) { var e = box(t, !k); strip.appendChild(e); if (!by[t.v]) { by[t.v] = []; ks.push(t.v); } by[t.v].push({ e: e, c: t.c }); return e; });
        await S.wait(650); if (over) return;
        U.flip(S, es, function () { ks.forEach(function (v) { by[v].forEach(function (o) { strip.appendChild(o.e); }); }); }, 520); await S.wait(720); if (over) return;
        for (var n = 0; n < ks.length; n++) {
          var g = by[ks[n]]; if (g.length < 2) continue; var a = g[0].e, ra = a.getBoundingClientRect(), sum = g.reduce(function (t, o) { return t + o.c; }, 0);
          await Promise.all(g.slice(1).map(function (o) { var r = o.e.getBoundingClientRect(); return S.anim(o.e, [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + (ra.left - r.left) + 'px,' + (ra.top - r.top) + 'px)', opacity: 0.2 }], { duration: 300, fill: 'forwards' }); }));
          if (over) return; var rest = es.filter(function (e) { return e.isConnected && !g.slice(1).some(function (o) { return o.e === e; }); });
          U.flip(S, rest, function () { g.slice(1).forEach(function (o) { o.e.remove(); }); a.innerHTML = AH.mathHTML(sum === 0 ? '0' : (a === strip.firstChild || sum < 0 ? '' : '+') + AH.termStr({ c: sum, v: ks[n] })); }, 240);
          a.classList.add('ex-hit'); S.pop(a, 1.3); try { AH.audio && AH.audio.sfx('merge'); } catch (e) { /* tiada bunyi */ } await S.wait(330); if (over) return;
        }
        result(); next();
      }
      function skip() { if (over) return; if (strip) result(); while (i < steps.length) add(steps[i++], true); finish(); }
      S.b.addEventListener('click', skip);
      if (strip) merge(); else S.after(120, next);
      return { destroy: function () { over = true; S.destroy(); }, skip: skip };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
