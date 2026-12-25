/* ALGEBRA HACKER: teras matematik dan utiliti (tiada DOM kecuali AH.el) */
(function (G) {
  'use strict';
  var AH = G.AH = G.AH || {};
  AH.VERSION = 1;

  /* ---------- utiliti ---------- */
  AH.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  AH.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  AH.wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  AH.reduced = function () { return !!(G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  /* AH.el('button', {class:'x', onclick:fn, 'data-t':'a', html:'<b>..'}, [anak | teks]) */
  AH.el = function (tag, attrs, kids) {
    var e = document.createElement(tag), k; attrs = attrs || {};
    for (k in attrs) {
      var v = attrs[k]; if (v == null || v === false) continue;
      if (k === 'html') e.innerHTML = v; else if (k === 'text') e.textContent = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    [].concat(kids == null ? [] : kids).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'object' ? c : document.createTextNode(c)); });
    if (tag === 'button' && !attrs.type) e.type = 'button';
    return e;
  };

  /* ---------- pecahan ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  AH.gcd = gcd;
  function F(n, d) { d = d == null ? 1 : d; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return { n: n / g || 0, d: d / g }; }
  AH.frac = {
    of: function (v) { if (typeof v === 'object') return v; var p = String(v).split('/'); return F(+p[0], p[1] ? +p[1] : 1); },
    add: function (a, b) { return F(a.n * b.d + b.n * a.d, a.d * b.d); },
    sub: function (a, b) { return F(a.n * b.d - b.n * a.d, a.d * b.d); },
    mul: function (a, b) { return F(a.n * b.n, a.d * b.d); },
    div: function (a, b) { return F(a.n * b.d, a.d * b.n); },
    str: function (a) { return a.d === 1 ? String(a.n) : a.n + '/' + a.d; },
    isInt: function (a) { return a.d === 1; }
  };

  /* ---------- penilai ungkapan: 3x + 5, 2(x - 3), x^2, 6ab/(2a), 3*4x ---------- */
  AH.evalExpr = function (src, vars) {
    var s = String(src).replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/×/g, '*').replace(/÷/g, '/'), i = 0;
    function fail(m) { throw new Error('Ungkapan tidak sah "' + src + '": ' + m); }
    function expr() { var v = term(); while (s[i] === '+' || s[i] === '-') { var o = s[i++], r = term(); v = o === '+' ? v + r : v - r; } return v; }
    function term() {
      var v = unary();
      while (i < s.length) {
        if (s[i] === '*') { i++; v *= unary(); } else if (s[i] === '/') { i++; v /= unary(); }
        else if (/[0-9a-z(]/i.test(s[i])) v *= pow(); else break;
      } return v;
    }
    function unary() { if (s[i] === '-') { i++; return -unary(); } if (s[i] === '+') { i++; return unary(); } return pow(); }
    function pow() { var b = atom(); if (s[i] === '^') { i++; b = Math.pow(b, atom()); } return b; }
    function atom() {
      var m;
      if (s[i] === '(') { i++; var v = expr(); if (s[i] !== ')') fail('kurungan'); i++; return v; }
      if ((m = /^\d+(\.\d+)?/.exec(s.slice(i)))) { i += m[0].length; return +m[0]; }
      if (/[a-z]/i.test(s[i] || '')) { var c = s[i++]; if (!(c in vars)) fail('pemboleh ubah ' + c); return vars[c]; }
      fail('simbol "' + (s[i] || 'tamat') + '"');
    }
    if (!s) fail('kosong'); var out = expr(); if (i < s.length) fail('baki ' + s.slice(i)); return out;
  };
  function samples() {
    var P = [2.37, -1.713, 5.191, 0.737, -3.319, 7.07], out = [];
    for (var j = 0; j < 6; j++) { var o = {}, L = 'abcdefghijklmnopqrstuvwxyz'; for (var k = 0; k < 26; k++) o[L[k]] = P[(j + k * 5) % 6] + k * 0.317 * (j % 2 ? 1 : -1) + j * 0.113; out.push(o); }
    return out;
  }
  var S = samples();
  function near(a, b) { return Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b)); }
  /* dua ungkapan setara? (false jika tidak sah) */
  AH.equivExpr = function (a, b) { try { return S.every(function (v) { return near(AH.evalExpr(a, v), AH.evalExpr(b, v)); }); } catch (e) { return false; } };
  /* dua persamaan setara (sama hingga darab pemalar bukan sifar)? */
  AH.equivEq = function (a, b) {
    try {
      var A = a.split('='), B = b.split('='); if (A.length !== 2 || B.length !== 2) return false;
      var r = null;
      return S.every(function (v) {
        var f = AH.evalExpr(A[0], v) - AH.evalExpr(A[1], v), g = AH.evalExpr(B[0], v) - AH.evalExpr(B[1], v);
        if (Math.abs(f) < 1e-9 || Math.abs(g) < 1e-9) return Math.abs(f - g) < 1e-9;
        if (r === null) r = f / g; return near(f / g, r);
      });
    } catch (e) { return false; }
  };

  /* ---------- sebutan {c:3, v:'x'} ---------- */
  AH.termStr = function (t) { if (!t.v) return String(t.c); return (t.c === 1 ? '' : t.c === -1 ? '-' : t.c) + t.v; };
  AH.termsStr = function (ts) {
    ts = ts.filter(function (t) { return t.c !== 0; }); if (!ts.length) return '0';
    return ts.map(function (t, i) { var s = AH.termStr(t); return i === 0 ? s : s[0] === '-' ? '- ' + s.slice(1) : '+ ' + s; }).join(' ');
  };
  /* gabung sebutan serupa, kekalkan susunan kemunculan pertama */
  AH.combine = function (ts) { var o = [], ix = {}; ts.forEach(function (t) { if (t.v in ix) o[ix[t.v]].c += t.c; else { ix[t.v] = o.length; o.push({ c: t.c, v: t.v }); } }); return o.filter(function (t) { return t.c !== 0; }); };

  /* ---------- paparan matematik ---------- */
  AH.mathHTML = function (src) {
    function plain(s) {
      return AH.esc(s).replace(/\^(\d+)/g, '<sup>$1</sup>').replace(/-/g, '−').replace(/\*/g, '×')
        .replace(/(<\/?sup>)|(&[a-z#0-9]+;)|([a-z])/gi, function (m, a, b, c) { return c ? '<i>' + c + '</i>' : m; });
    }
    var re = /(\([^()]+\)|[0-9a-z^]+)\/(\([^()]+\)|\d+[a-z]?|[a-z])/gi, out = '', last = 0, m;
    function strip(s) { return s[0] === '(' ? s.slice(1, -1) : s; }
    src = String(src);
    while ((m = re.exec(src))) { out += plain(src.slice(last, m.index)) + '<span class="fr"><span>' + plain(strip(m[1])) + '</span><span>' + plain(strip(m[2])) + '</span></span>'; last = m.index + m[0].length; }
    return '<span class="m">' + out + plain(src.slice(last)) + '</span>';
  };
  /* teks biasa dengan matematik dalam `backtick` */
  AH.rich = function (s) { return String(s == null ? '' : s).split('`').map(function (p, i) { return i % 2 ? AH.mathHTML(p) : AH.esc(p); }).join(''); };
})(typeof window !== 'undefined' ? window : globalThis);
