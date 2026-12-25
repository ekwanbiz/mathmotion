/* ALGEBRA HACKER: ikon dan ilustrasi SVG buatan tangan (Ejen 4) */
(function () {
  'use strict';
  var AH = window.AH = window.AH || {}, uid = 0;

  /* ================= SKIN ================= */
  AH.skins = [
    { id: 'default', name: 'NEON', price: 0, desc: 'Tudung asal ejen NEXUS.', col: { ac: '#3dff9e', ink: '#03150c', dim: '#0f4a33', bl: '#38b6ff' } },
    { id: 'ghost', name: 'GHOST', price: 250, desc: 'Cahaya sejuk, hampir tidak dapat dikesan.', col: { ac: '#bdf3ff', ink: '#04161c', dim: '#1f4b5a', bl: '#7ea6ff' } },
    { id: 'inferno', name: 'INFERNO', price: 400, desc: 'Panel menyala seperti litar yang terlebih panas.', col: { ac: '#ff9040', ink: '#1f0b00', dim: '#5c2d0d', bl: '#4fc3ff' } },
    { id: 'royal', name: 'ROYAL', price: 600, desc: 'Emas untuk hacker yang sudah menguasai sistem.', col: { ac: '#f6d55c', ink: '#1c1500', dim: '#57480f', bl: '#8db4ff' } }
  ];
  function skin(id) {
    id = String(id || 'default').replace(/^skin_/, '');
    return AH.skins.filter(function (s) { return s.id === id; })[0] || AH.skins[0];
  }
  AH.skinOf = skin;

  /* ================= IKON 24x24 ================= */
  var I = {
    home: '<path d="M3 11 12 3l9 8"/><path d="M5.5 9v11h4.5v-6h4v6h4.5V9"/>',
    missions: '<path d="M4 3h12l4 4v14H4z"/><path d="M15.5 3v4.5H20"/><path d="m8 12 2 2 3.5-3.5M8 18h8"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
    inventory: '<path d="M4 8h16v12H4zM8 8V4h8v4"/><path d="M4 13h6M14 13h6M10 11.5h4v3.5h-4z"/>',
    profile: '<path d="M12 3 7 6v5l5 4 5-4V6z"/><path d="M7 9h10M3 21l2-5 4-2M21 21l-2-5-4-2"/>',
    lock: '<path d="M5 11h14v10H5z"/><path d="M8 11V6l2-2.500h4L16 6v5"/><path d="M12 15v3"/>',
    unlock: '<path d="M5 11h14v10H5z"/><path d="M8 11V5l2-2h4l2 2v1.5"/><path d="M12 15v3"/>',
    play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
    back: '<path d="M14.5 5 8 12l6.5 7"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    check: '<path d="m4 12.5 5.5 5.500L20 6.5" stroke-width="2.6"/>',
    star: '<path d="m12 2.5 2.9 6.3 6.8.8-5 4.7 1.3 6.800L12 17.700l-6 3.4 1.3-6.8-5-4.7 6.8-.8z" fill="currentColor" stroke="none"/>',
    coin: '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="m9 9 6 6M15 9l-6 6"/>',
    xp: '<path d="M13.5 2 5 13.500h5.500L9.5 22 19 10h-6z"/>',
    hint: '<path d="M12 2.5 6 6v5l3 4v2h6v-2l3-4V6z"/><path d="M9.5 20.500h5M12 8v4M12 12l-2-2M12 12l2-2"/>',
    bypass: '<path d="M3 5h4v4H3zM3 15h4v4H3zM17 5h4v4h-4zM17 15h4v4h-4z"/><path d="M3 12h16M15.5 8.5 19 12l-3.5 3.5"/>',
    attempt: '<path d="M12 20.5 3 12V6l3-2.500h3.500L12 6l2.5-2.500H18L21 6v6z"/><path d="M12 9.500v5M9.5 12h5"/>',
    booster: '<path d="m5 12 7-7 7 7M5 19l7-7 7 7"/>',
    skin: '<path d="M12 2.5 5 7v8l3 6h8l3-6V7z"/><path d="m7.5 11 3.5 1v2.500H8.500zM16.5 11 13 12v2.500h2.500z" fill="currentColor"/>',
    shield: '<path d="M12 2.5 4 5.500v6.500c0 4.5 3.5 7.5 8 9.5 4.5-2 8-5 8-9.500V5.500z"/>',
    boss: '<path d="m4 3 4 3.500h8L20 3v10l-3 4v4H7v-4l-3-4z"/><path d="m7.5 10.5 3 1.500v1.500H8zM16.5 10.500l-3 1.500v1.500H16z" fill="currentColor"/><path d="M10.5 21v-2.500M13.5 21v-2.5"/>',
    sound: '<path d="M4 9h3.500L12 5v14l-4.5-4H4z"/><path d="M15.5 9v6M19 6.500v11"/>',
    mute: '<path d="M4 9h3.500L12 5v14l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.500l-5 5"/>',
    music: '<path d="M9 17V5l10-2v12"/><path d="M4.5 15.500H9V20H4.500zM14.5 13.500H19V18h-4.500zM9 9l10-2"/>',
    reset: '<path d="M5 5v5h5"/><path d="M5.5 10 9 5.500h6l4 4v5.500l-4 4H9L5.5 15.5"/>',
    edit: '<path d="M4 20v-4.500L15.5 4 20 8.5 8.5 20z"/><path d="m12.5 7 4.5 4.5"/>',
    arrow: '<path d="M4 12h15M13 5.500l6.5 6.5-6.5 6.5"/>',
    undo: '<path d="M8.5 4.5 4 9l4.5 4.5"/><path d="M4 9h12l4 4v2.500L16 19.500H9"/>',
    'delete': '<path d="M9 5h12v14H9l-6-7z"/><path d="m12 9 5.5 6M17.5 9 12 15"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    swap: '<path d="M4 8.500h15M15.5 5 19 8.5 15.5 12M20 15.500H5M8.5 12 5 15.5 8.5 19"/>',
    blocks: '<path d="M3 13h8v8H3zM13 13h8v8h-8zM8 3h8v8H8z"/>',
    balance: '<path d="M12 4v16M7.5 20h9M4 6.500h16"/><path d="M4.5 6.5 2 14h6zM19.5 6.5 16 14h6z"/>',
    list: '<path d="M4 4h4v4H4zM4 10h4v4H4zM4 16h4v4H4z"/><path d="M11.5 6H20M11.5 12H20M11.5 18H20"/>',
    scan: '<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5"/><path d="M3 12h18"/>',
    grid: '<path d="M3 3h18v18H3zM10 3v18M3 10h18"/><path d="M13 13h5v5h-5z" fill="currentColor"/>',
    build: '<path d="M14 7.5 17.5 3 15 2.5 11.5 5v3.500L3 17l4 4 8.5-8.500H19l2.5-3.500L21 6.5 16.5 10z"/>',
    cable: '<path d="M4 3v3M8 3v3M2.5 6h7v4L6 13zM20 21v-3M16 21v-3M21.5 18h-7v-4l3.5-3z"/><path d="M6 13v5h5V6h7v5"/>',
    trophy: '<path d="M7 3h10v7l-3 4h-4l-3-4z"/><path d="M7 5H3v3l4 3M17 5h4v3l-4 3M12 14v4M7.5 21h9L15 18H9z"/>',
    info: '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M12 11v6M12 7v1.5"/>',
    target: '<path d="M8 5h8l3 3v8l-3 3H8l-3-3V8z"/><path d="M12 1.500V8M12 16v6.500M1.5 12H8M16 12h6.5"/>',
    skull: '<path d="M7 3h10l4 5v6l-4 2v5H7v-5l-4-2V8z"/><path d="M7 10h3.500v3.500H8zM17 10h-3.500v3.500H16z" fill="currentColor"/><path d="M10.5 21v-3M13.5 21v-3"/>',
    clock: '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M12 7v5.500l3.5 2"/>',
    fire: '<path d="M12.5 2 6.5 9l-2 5 2.5 5 5 3 5-3 2.5-5-2-6-2.5 3z"/><path d="m12 13-2.5 3.500L12 19l2.5-2.500z"/>'
  };
  AH.icon = function (n) {
    return '<svg class="ico" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="miter" stroke-linecap="square" aria-hidden="true">' + (I[n] || I.info) + '</svg>';
  };
  AH.icon.names = Object.keys(I);

  /* ================= PEMBANTU ================= */
  function P(pts, fill, x) { return '<polygon points="' + pts + '" fill="' + fill + '"' + (x ? ' ' + x : '') + '/>'; }
  function L(pts, stroke, w, x) { return '<polyline points="' + pts + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' + (x ? ' ' + x : '') + '/>'; }
  function grad(id, a, b, dir) {
    var d = dir === 'h' ? 'x1="0" y1="0" x2="1" y2="0"' : dir === 'd' ? 'x1="0" y1="0" x2="1" y2="1"' : 'x1="0" y1="0" x2="0" y2="1"';
    return '<linearGradient id="' + id + '" ' + d + '><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
  }
  function rad(id, a, o) { return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + a + '" stop-opacity="' + (o || 0.7) + '"/><stop offset="1" stop-color="' + a + '" stop-opacity="0"/></radialGradient>'; }
  /* cermin separuh kiri pada paksi x = 120 */
  function mir(h) { return h + '<g transform="matrix(-1 0 0 1 240 0)">' + h + '</g>'; }
  function regular(cx, cy, r, n, rot) {
    var a = [], i, t; for (i = 0; i < n; i++) { t = (rot || 0) + i * Math.PI * 2 / n; a.push((cx + r * Math.cos(t)).toFixed(1) + ',' + (cy + r * Math.sin(t)).toFixed(1)); } return a.join(' ');
  }

  /* ================= SENTINEL ================= */
  var S = {};
  /* 1 WATCHDOG: kepala anjing pengawal bermuka kamera */
  S[1] = function (g) {
    return '<g class="ar-float">' +
      /* leher dan kolar */
      mir(P('120,176 78,166 52,232 120,238', g.dk) + P('84,186 72,214 120,224 120,196', g.md) + P('72,214 68,226 120,236 120,224', 'var(--pu-dim)') +
        P('88,190 76,188 74,200 86,204', 'var(--pu)', 'opacity=".55"')) +
      '<g class="ar-ear">' + mir(P('72,96 44,16 108,64', g.md, 'stroke="var(--pu)" stroke-width="1.5"') + P('73,80 57,37 93,64', g.dk) + P('44,16 57,37 73,80 66,74', g.hi)) + '</g>' +
      /* tengkorak */
      mir(P('120,56 104,60 68,90 52,130 72,170 96,182 120,186', g.md, 'stroke="var(--pu)" stroke-width="1.5"') +
        P('52,130 72,170 96,182 90,150 76,128', g.dk) +
        P('120,56 104,60 68,90 58,106 98,120 120,120', g.hi) + P('120,66 110,68 104,92 120,90', g.lt) +
        L('62,136 78,158 92,164', 'var(--pu)', 1.5, 'opacity=".5"') + L('66,146 78,162', 'var(--pu)', 1.5, 'opacity=".35"')) +
      /* visor */
      P('58,102 98,117 142,117 182,102 176,126 146,141 94,141 64,126', 'var(--bg)', 'stroke="var(--pu)" stroke-width="2"') +
      '<g class="ar-eye">' + mir(P('68,110 109,125 105,135 84,130', 'var(--ar-eye)') + P('87,119 101,124 98,130 91,128', 'var(--tx)')) + '</g>' +
      '<rect class="ar-sweep" x="66" y="104" width="7" height="34" fill="var(--tx)" opacity=".28"/>' +
      /* moncong dan rahang */
      '<g class="ar-jaw">' + mir(P('120,186 96,182 100,206 112,216 120,216', g.dk, 'stroke="var(--pu)" stroke-width="1.5"') + P('101,190 105,202 109,190', 'var(--tx)') + P('111,190 115,204 119,190', 'var(--tx)', 'opacity=".8"')) + '</g>' +
      mir(P('120,134 98,140 86,172 94,190 120,196', g.hi, 'stroke="var(--pu)" stroke-width="1.5"') + P('120,160 104,158 92,174 96,188 120,194', g.md) + P('120,140 105,143 109,155 120,160', 'var(--bg)') +
        P('96,184 101,197 105,186', 'var(--tx)') + P('107,188 111,199 115,190', 'var(--tx)', 'opacity=".85"') + '<circle cx="101" cy="170" r="1.6" fill="var(--pu)"/><circle cx="107" cy="175" r="1.6" fill="var(--pu)"/>') +
      P('120,72 124,82 120,92 116,82', 'var(--pu)', 'class="ar-pulse"') + '</g>';
  };
  /* 2 MIRROR: cakera cermin berbingkai roda kunci; separuh kanan ialah pantulan yang beranjak */
  S[2] = function (g) {
    function face(o) { return '<g' + o + '><g class="ar-eye">' + P('76,100 114,116 109,129 87,124', 'var(--ar-eye)') + P('95,110 107,115 104,123 97,121', 'var(--tx)') + '</g>' + P('120,128 113,134 116,142 120,142', 'var(--bg)') + P('120,150 96,144 86,134 92,152 120,162', 'var(--bg)') + P('97,146 101,156 105,148', 'var(--tx)') + P('108,149 112,159 116,151', 'var(--tx)') + '</g>'; }
    var bolts = '', teeth = '', i, a;
    for (i = 0; i < 12; i++) { a = i * 30; teeth += '<path d="M113 22h14l4 14h-22z" fill="' + g.md + '" stroke="var(--pu)" stroke-width="1" transform="rotate(' + a + ' 120 116)"/>'; }
    for (i = 0; i < 8; i++) bolts += '<circle cx="120" cy="60" r="4" fill="var(--pu)" opacity="' + (i % 2 ? 0.4 : 0.9) + '" transform="rotate(' + (i * 45 + 22) + ' 120 116)"/>';
    return '<g class="ar-float">' +
      mir(P('44,92 14,70 4,108 10,168 30,206 48,188 34,154 36,122', g.dk, 'stroke="var(--pu)" stroke-width="1.5"') + P('14,70 4,108 22,112 40,98', g.hi) + P('30,206 48,188 40,172 22,186', g.md) + P('30,206 40,224 52,206 48,188', 'var(--pu)', 'opacity=".7"') + L('16,120 20,160', 'var(--pu)', 3, 'opacity=".6"')) +
      '<g class="ar-spin">' + teeth + '</g>' +
      '<circle cx="120" cy="116" r="82" fill="' + g.md + '" stroke="var(--pu)" stroke-width="2"/><circle cx="120" cy="116" r="68" fill="' + g.dk + '"/>' +
      '<path d="M49 75A82 82 0 0 1 191 75L179 82A68 68 0 0 0 61 82Z" fill="var(--pu)" opacity=".28"/>' +
      '<g class="ar-spinr">' + bolts + '<path d="M120 58a58 58 0 0 1 50 29" fill="none" stroke="var(--pu)" stroke-width="3"/><path d="M120 174a58 58 0 0 1-50-29" fill="none" stroke="var(--pu)" stroke-width="3"/></g>' +
      '<clipPath id="' + g.id + 'g"><circle cx="120" cy="116" r="53"/></clipPath><circle cx="120" cy="116" r="54" fill="url(#' + g.id + 'h)" stroke="var(--pu)" stroke-width="2.5"/>' +
      '<g clip-path="url(#' + g.id + 'g)"><path d="M60 150 130 60h26L74 170zM98 172l82-104h9l-82 104z" fill="var(--tx)" opacity=".09"/>' +
      face('') + '<path d="M120 60v112" stroke="var(--bg)" stroke-width="3"/><g transform="matrix(-1 0 0 1 240 9)">' + face(' opacity=".62"') + '</g><path d="m120 62-4 18 7 16-6 20 7 18-5 16 2 20" fill="none" stroke="var(--tx)" stroke-width="1.5" opacity=".7"/></g>' +
      '<g class="ar-brow">' + mir(P('120,76 112,76 60,50 54,68 98,90 120,88', g.hi, 'stroke="var(--pu)" stroke-width="1.5"') + P('60,50 54,68 62,73 71,56', 'var(--pu)', 'opacity=".5"')) + '</g>' +
      '<g class="ar-jaw">' + mir(P('120,162 92,154 74,172 84,214 120,232', g.md, 'stroke="var(--pu)" stroke-width="1.5"') + P('120,162 92,154 74,172 100,178 120,180', g.hi) + '<path d="M90 186v22M101 186v30M112 186v35" stroke="var(--bg)" stroke-width="5"/>') + '</g></g>';
  };
  /* 3 titan reaktor */
  S[3] = function (g) {
    return '<g class="ar-float">' +
      '<g class="ar-arm">' + mir(P('26,112 4,160 6,204 28,232 52,214 48,164', g.dk, 'stroke="var(--pu)" stroke-width="1.5"') + P('4,160 6,204 20,206 26,166', g.md) + P('28,232 52,214 50,196 22,206', g.hi) + P('30,232 26,222 40,212 48,217', 'var(--pu)', 'opacity=".5"')) + '</g>' +
      mir(P('120,100 74,96 56,150 82,210 120,226', g.dk, 'stroke="var(--pu)" stroke-width="1.5"') + P('74,96 56,150 70,156 94,112', g.md) + P('70,156 82,210 96,204 88,172', g.md) + L('90,188 104,210 120,216', 'var(--pu)', 1.5, 'opacity=".6"')) +
      /* bahu */
      mir(P('120,102 88,84 48,66 12,94 16,140 48,154 78,126', g.md, 'stroke="var(--pu)" stroke-width="1.5"') + P('88,84 48,66 12,94 44,100 76,108', g.hi) + P('48,66 12,94 26,98 52,82', g.lt) +
        P('24,110 60,116 58,122 25,117', 'var(--ar-eye)', 'class="ar-pulse"') + P('26,123 56,129 53,135 27,130', 'var(--ar-eye)', 'class="ar-pulse"') +
        P('40,68 34,40 46,34 56,68', g.dk, 'stroke="var(--pu)" stroke-width="1"') + P('34,40 46,34 48,42 36,48', 'var(--pu)')) +
      /* tanduk dan kepala */
      mir(P('98,52 70,44 58,8 78,24 106,36', g.hi, 'stroke="var(--pu)" stroke-width="1.5"') + P('70,44 58,8 66,24 80,40', g.lt) +
        P('120,26 104,32 92,56 98,88 112,104 120,106', g.md, 'stroke="var(--pu)" stroke-width="1.5"') + P('120,26 104,32 100,54 120,60', g.hi) + P('98,88 112,104 120,106 120,92 108,84', g.dk) +
        P('112,84 112,100 116,102 116,84', 'var(--bg)') + P('105,82 105,94 109,98 109,83', 'var(--bg)')) +
      P('94,58 120,66 146,58 142,76 120,78 98,76', 'var(--bg)') +
      '<g class="ar-eye">' + mir(P('97,62 116,68 115,75 100,73', 'var(--ar-eye)') + P('107,67 113,69 112,73 107,72', 'var(--tx)')) + '</g>' +
      P('120,28 125,44 120,56 115,44', 'var(--pu)') +
      /* teras reaktor */
      P(regular(120, 154, 37, 6, Math.PI / 6), 'var(--bg)', 'stroke="var(--pu)" stroke-width="3"') + '<g class="ar-spin2">' + P(regular(120, 154, 29, 6, 0), 'none', 'stroke="var(--pu)" stroke-width="2" stroke-dasharray="14 8"') + '</g>' +
      '<circle cx="120" cy="154" r="30" fill="url(#' + g.id + 'r)"/><g class="ar-pulse">' + P(regular(120, 154, 17, 6, Math.PI / 6), 'var(--ar-eye)') + '</g><path d="m113 147 14 14M127 147l-14 14" stroke="var(--bg)" stroke-width="4.5"/>' + '</g>';
  };
  /* 4 HYDRA: lima kepala ular pada leher kabel, satu bagi setiap lapisan firewall */
  S[4] = function (g) {
    function neck(d, w) { return '<path d="' + d + '" fill="none" stroke="var(--pu)" stroke-width="' + (w + 3) + '"/><path d="' + d + '" fill="none" stroke="var(--bg2)" stroke-width="' + w + '"/><path d="' + d + '" fill="none" stroke="var(--pu-dim)" stroke-width="' + (w - 5) + '" stroke-dasharray="7 4"/><path d="' + d + '" fill="none" stroke="var(--pu)" stroke-width="2" opacity=".8"/>'; }
    function head(x, y, k, rot, delay, big) {
      var h = P('-24,-8 -44,2 -40,26 -26,42 -14,24', g.dk, 'stroke="var(--pu)" stroke-width="1.5"') + P('-30,6 -39,10 -36,24 -27,18', 'var(--pu)', 'opacity=".35"') +
        P('-9,-26 -20,-50 -26,-20', g.hi, 'stroke="var(--pu)" stroke-width="1.5"') + (big ? P('-24,-18 -40,-34 -32,-8', g.lt, 'stroke="var(--pu)" stroke-width="1"') : '') +
        P('0,-32 -13,-28 -27,-8 -21,12 -14,30 0,36', g.md, 'stroke="var(--pu)" stroke-width="2"') + P('0,-32 -13,-28 -27,-8 -11,-3 0,-8', g.hi) + P('-13,-28 -27,-8 -20,-6 -8,-24', g.lt) + P('-21,12 -14,30 0,36 0,26 -11,20', g.dk) +
        '<path d="M-4 16l-3 5" stroke="var(--pu)" stroke-width="2"/>' + '<g class="ar-eye">' + P('-23,-4 -6,5 -9,11 -20,6', 'var(--ar-eye)') + P('-14,1 -9,4 -11,8 -14,6', 'var(--tx)') + '</g>' + P('-14,27 -10,46 -6,31', 'var(--tx)') + P('-5,32 -3,41 0,34', 'var(--tx)', 'opacity=".8"');
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + k + ')"><g class="ar-leg" style="animation-delay:' + delay + 's">' + h + '<g transform="scale(-1 1)">' + h + '</g>' + P('0,-24 4,-14 0,-4 -4,-14', 'var(--pu)') + '</g></g>';
    }
    return '<g class="ar-float">' + mir(neck('M112 222C60 226 16 214 26 172', 15)) + mir(neck('M114 218C70 196 88 130 52 82', 18)) + neck('M120 226C104 190 136 160 120 110', 26) +
      head(27, 168, 0.72, -14, -0.5) + head(213, 168, 0.72, 14, -1.9) + head(50, 72, 0.95, -10, -1.2) + head(190, 72, 0.95, 10, -2.4) +
      mir(P('120,196 96,202 70,226 78,240 120,242', g.md, 'stroke="var(--pu)" stroke-width="2"') + P('120,196 96,202 88,216 120,212', g.hi) + P('84,222 104,220 102,226 82,229', 'var(--ar-eye)', 'class="ar-pulse"')) + P('120,206 131,219 120,234 109,219', 'var(--ar-eye)', 'class="ar-pulse"') +
      head(120, 104, 1.5, 0, 0, 1) + '</g>';
  };
  /* 5 SENTINEL teras: topeng bermahkota dengan lingkaran bilah */
  S[5] = function (g) {
    var bl = '', tick = '', i;
    for (i = 0; i < 16; i++) bl += '<path d="m120 -4 ' + (i % 2 ? '7 24-7 10-7-10z' : '5 34-5 12-5-12z') + '" fill="' + (i % 2 ? g.md : 'var(--pu)') + '" stroke="var(--pu)" stroke-width="1" opacity="' + (i % 2 ? 1 : 0.85) + '" transform="rotate(' + i * 22.5 + ' 120 114)"/>';
    for (i = 0; i < 40; i++) tick += '<path d="M120 38v' + (i % 5 ? 5 : 10) + '" stroke="var(--pu)" stroke-width="1.5" opacity=".6" transform="rotate(' + i * 9 + ' 120 114)"/>';
    return '<g class="ar-spin">' + bl + '</g><circle cx="120" cy="114" r="84" fill="' + g.dk + '" stroke="var(--pu)" stroke-width="2"/><g class="ar-spinr">' + tick + '</g>' +
      '<circle cx="120" cy="114" r="80" fill="url(#' + g.id + 'r)" opacity=".7"/>' +
      '<g class="ar-float">' +
      mir(P('120,176 88,176 46,196 20,238 120,240', g.dk, 'stroke="var(--pu)" stroke-width="1.5"') + P('88,176 46,196 20,238 56,232 92,200', g.md) + P('46,196 34,176 62,186 88,176', g.hi, 'stroke="var(--pu)" stroke-width="1"') + L('92,200 56,232', 'var(--pu)', 1.5)) +
      /* mahkota */
      mir(P('120,14 110,52 120,60', g.lt, 'stroke="var(--pu)" stroke-width="1"') + P('92,18 96,56 110,54', g.hi, 'stroke="var(--pu)" stroke-width="1.5"') + P('64,30 80,68 97,58', g.hi, 'stroke="var(--pu)" stroke-width="1.5"') + P('42,58 68,86 80,68', g.md, 'stroke="var(--pu)" stroke-width="1.5"')) +
      /* topeng */
      mir(P('120,50 92,56 70,82 66,118 80,152 100,188 120,204', g.md, 'stroke="var(--pu)" stroke-width="2"') + P('120,50 92,56 70,82 94,92 120,98', g.hi) + P('92,56 70,82 82,87 106,60', g.lt) +
        P('66,118 80,152 100,188 98,150 82,130', g.dk) + P('120,134 112,140 106,160 120,166', g.hi) + P('98,150 100,188 106,192 106,160', 'var(--bg)', 'opacity=".6"') +
        P('71,102 114,122 108,136 84,130', 'var(--bg)') + L('82,130 98,150 100,188', 'var(--pu)', 1.5, 'opacity=".7"')) +
      '<g class="ar-eye">' + mir(P('77,109 110,124 105,131 87,127', 'var(--ar-eye)') + P('92,118 104,123 101,128 94,126', 'var(--tx)')) +
      P('120,64 130,82 120,108 110,82', 'var(--bg)', 'stroke="var(--pu)" stroke-width="1.5"') + P('120,71 125,83 120,100 115,83', 'var(--ar-eye)') + P('120,78 122,84 120,92 118,84', 'var(--tx)') + '</g>' +
      '<g class="ar-jaw">' + mir(P('120,172 108,170 104,186 112,196 120,198', 'var(--bg)') + P('106,171 109,184 112,171', 'var(--tx)') + P('113,172 116,188 119,172', 'var(--tx)') + P('100,164 78,158 86,196 112,226 104,194', g.hi, 'stroke="var(--pu)" stroke-width="1.5"')) + '</g></g>' +
      '<g class="ar-shard">' + mir(P('26,132 34,140 30,156 20,146', 'var(--pu)', 'opacity=".8"') + P('12,108 18,112 15,122 9,116', g.hi) + P('38,166 43,170 41,178 35,174', 'var(--pu)', 'opacity=".5"')) + '</g>';
  };
  var CRACK = '<g class="ar-crack">' + P('96,60 104,74 98,86 112,98 104,112 116,126 101,113 106,99 91,87 97,75', 'var(--rd)') + P('152,170 144,158 150,148 138,138 141,150 134,160 146,172', 'var(--rd)') + P('150,72 156,88 148,98 160,108 154,96 163,86', 'var(--rd)', 'opacity=".8"') +
    L('70,150 84,144 90,154 104,148', 'var(--rd)', 2) + '</g>';
  AH.art = AH.art || {};
  AH.art.sentinel = function (z, o) {
    o = o || {}; z = S[z] ? +z : 1; var id = 'ars' + (++uid);
    var g = { id: id, dk: 'url(#' + id + 'd)', md: 'url(#' + id + 'm)', hi: 'url(#' + id + 'h)', lt: 'url(#' + id + 'l)', ln: 'var(--line2)' };
    return '<svg class="ar-sen ar-z' + z + (o.hurt ? ' is-hurt' : '') + '" viewBox="-4 -8 248 256" role="img" aria-label="Pengawal SENTINEL zon ' + z + '"><defs>' +
      grad(id + 'd', 'var(--bg2)', 'var(--bg)') + grad(id + 'm', 'var(--panel2)', 'var(--bg2)') + grad(id + 'h', 'var(--pu-dim)', 'var(--panel2)') +
      '<linearGradient id="' + id + 'l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--pu)" stop-opacity=".9"/><stop offset="1" stop-color="var(--pu-dim)"/></linearGradient>' +
      rad(id + 'r', 'var(--pu)', 0.55) + '</defs><ellipse cx="120" cy="122" rx="122" ry="126" fill="url(#' + id + 'r)" opacity=".5"/><g class="ar-body">' + S[z](g) + '</g>' + CRACK + '</svg>';
  };

  /* ================= AVATAR ================= */
  AH.art.avatar = function (sid) {
    var s = skin(sid), c = s.col, id = 'ara' + (++uid), A = c.ac, B = c.bl, face, hood = '', extra = '';
    var cloth = 'url(#' + id + 'c)';
    if (s.id === 'ghost') {
      face = P('38,56 56,60 54,69 42,67', A) + P('82,56 64,60 66,69 78,67', A) + L('50,82 70,82', B, 2, 'opacity=".7"');
      extra = '<path d="M8 40h16M4 47h10M98 74h16M104 81h10M92 30h12" stroke="' + A + '" stroke-width="2.5" opacity=".55"/>';
    } else if (s.id === 'inferno') {
      face = P('36,54 60,60 84,54 80,70 60,73 40,70', A) + P('42,58 60,63 78,58 76,63 60,67 44,63', 'var(--tx)', 'opacity=".75"') + '<path d="M52 79v8M60 80v9M68 79v8" stroke="' + A + '" stroke-width="3"/>';
      hood = P('60,2 50,16 40,8 38,22 24,20 30,38 60,26 90,38 96,20 82,22 80,8 70,16', A) + P('60,12 52,22 43,17 40,28 60,24 80,28 77,17 68,22', 'var(--am)');
    } else if (s.id === 'royal') {
      face = P('36,56 84,56 80,68 66,70 60,66 54,70 40,68', A) + P('42,59 54,59 48,65', 'var(--tx)') + L('50,82 60,86 70,82', B, 2);
      hood = P('36,24 32,4 46,14 60,0 74,14 88,4 84,24 60,18', A, 'stroke="' + c.dim + '" stroke-width="1.5"') + P('60,6 65,12 60,18 55,12', B);
    } else {
      face = P('35,55 85,55 81,69 64,71 60,68 56,71 39,69', A) + P('41,58 58,58 50,65 44,65', 'var(--tx)', 'opacity=".85"') + '<path d="M50 82h4M58 82h4M66 82h4" stroke="' + A + '" stroke-width="3"/>';
    }
    return '<svg class="ar-ava ar-ava-' + s.id + '" viewBox="0 0 120 120" role="img" aria-label="Avatar ' + s.name + '"><defs>' + grad(id + 'c', 'var(--line)', 'var(--bg2)') + grad(id + 'e', 'var(--line2)', 'var(--panel2)', 'd') + rad(id + 'g', A, 0.4) + '</defs>' +
      '<circle cx="60" cy="58" r="58" fill="url(#' + id + 'g)"/>' +
      P('4,120 10,100 34,88 86,88 110,100 116,120', cloth, 'stroke="' + A + '" stroke-width="1.5"') + P('34,88 46,120 60,106 74,120 86,88 60,98', 'var(--bg)') + L('44,92 52,120', B, 2) + L('76,92 68,120', B, 2) +
      P('10,100 34,88 40,104 22,120 4,120', 'url(#' + id + 'e)', 'opacity=".6"') +
      P('60,12 34,22 20,48 22,78 36,96 60,102 84,96 98,78 100,48 86,22', cloth, 'stroke="' + A + '" stroke-width="2"') +
      P('60,12 34,22 20,48 22,78 30,60 40,36 60,26', 'url(#' + id + 'e)') + P('60,12 86,22 80,36 60,26', 'url(#' + id + 'e)', 'opacity=".5"') +
      P('60,26 40,36 30,58 33,80 46,92 60,96 74,92 87,80 90,58 80,36', 'var(--bg)') + P('60,30 44,38 37,52 60,48 83,52 76,38', 'var(--panel)') + hood +
      '<g class="ar-visor">' + face + '</g>' + extra +
      L('22,78 28,90 38,97', B, 1.5) + '<path d="M96 60h7v12h-7z" fill="' + B + '"/><path d="M103 66h7" stroke="' + B + '" stroke-width="2"/></svg>';
  };

  /* ================= ZON (isometrik) ================= */
  function iso(x, y, z) { return [(80 + (x - y) * 0.866), (66 + (x + y) * 0.5 - z)]; }
  function pts(a) { return a.map(function (p) { var q = iso(p[0], p[1], p[2]); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
  function box(x, y, z, w, d, h, t, l, r, st) {
    var s = 'stroke="' + (st || 'var(--line2)') + '" stroke-width="1" stroke-linejoin="round"';
    return P(pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]), l, s) + P(pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]), r, s) + P(pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]), t, s);
  }
  function line3(a, c, w, x) { return '<polyline points="' + pts(a) + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 1.5) + '"' + (x ? ' ' + x : '') + '/>'; }
  var T = 'var(--line)', LF = 'var(--panel2)', RF = 'var(--bg2)', BL = 'var(--bl)', PU = 'var(--pu)';
  function tile(c) {
    return box(-38, -38, -7, 76, 76, 7, 'var(--panel2)', 'var(--bg2)', 'var(--bg)', 'var(--line2)') +
      line3([[-32, -32, 0], [32, -32, 0], [32, 32, 0], [-32, 32, 0], [-32, -32, 0]], 'var(--line2)', 1) +
      line3([[-32, 14, 0], [-14, 14, 0], [-6, 22, 0], [-6, 32, 0]], c, 1.2, 'opacity=".7"') + line3([[32, 8, 0], [22, 8, 0], [14, 16, 0], [14, 32, 0]], c, 1.2, 'opacity=".7"') + line3([[-38, 38, -3], [38, 38, -3], [38, -38, -3]], c, 1.5);
  }
  function ell(x, y, z, r, f, x2) { var c = iso(x, y, z); return '<ellipse cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" rx="' + (r * 1.2247).toFixed(1) + '" ry="' + (r * 0.7071).toFixed(1) + '" fill="' + f + '"' + (x2 ? ' ' + x2 : '') + '/>'; }
  function cyl(x, y, z, r, h, side, top, st) {
    var a = iso(x, y, z), b = iso(x, y, z + h), R = (r * 1.2247), q = (r * 0.7071), s = 'stroke="' + (st || 'var(--line2)') + '" stroke-width="1"';
    return '<path d="M' + (a[0] - R).toFixed(1) + ' ' + b[1].toFixed(1) + 'V' + a[1].toFixed(1) + 'A' + R.toFixed(1) + ' ' + q.toFixed(1) + ' 0 0 0 ' + (a[0] + R).toFixed(1) + ' ' + a[1].toFixed(1) + 'V' + b[1].toFixed(1) + 'Z" fill="' + side + '" ' + s + '/>' + ell(x, y, z + h, r, top, s);
  }
  var Z = {};
  Z[1] = function () {
    var g = tile(BL), i;
    g += box(-28, -14, 0, 12, 12, 40, T, LF, RF) + line3([[-28, -2, 8], [-28, -2, 34]], BL, 0) + line3([[-25, -2, 6], [-25, -2, 34]], BL, 2.5);
    g += box(-28, -14, 40, 56, 12, 9, 'var(--line2)', LF, RF) + line3([[-20, -2, 44.5], [20, -2, 44.5]], BL, 2.5, 'class="ar-pulse" stroke-dasharray="6 3"');
    for (i = 0; i < 4; i++) g += line3([[-16, -8, 7 + i * 9], [16, -8, 7 + i * 9]], i % 2 ? 'var(--rd)' : 'var(--rd)', 1.6, 'class="ar-pulse" style="animation-delay:-' + i * 0.4 + 's"');
    g += box(16, -14, 0, 12, 12, 40, T, LF, RF) + line3([[25, -2, 6], [25, -2, 34]], BL, 2.5);
    g += box(6, 16, 0, 12, 9, 13, T, LF, RF) + P(pts([[4, 25, 13], [20, 25, 13], [20, 19, 24], [4, 19, 24]]), 'var(--bg)', 'stroke="' + BL + '" stroke-width="1.5"') + line3([[7, 23.5, 16], [14, 23.5, 16]], 'var(--ac)', 1.4) + line3([[7, 21.5, 19.5], [11, 21.5, 19.5]], 'var(--ac)', 1.4);
    return g;
  };
  Z[2] = function () {
    var g = tile(BL), c = iso(4, 20, 20), M;
    g += box(-26, -24, 0, 56, 44, 40, T, LF, RF) + box(-20, -18, 40, 44, 32, 6, 'var(--line2)', LF, RF) + line3([[-14, -6, 46], [18, -6, 46]], BL, 1.5) + line3([[-14, 2, 46], [6, 2, 46]], BL, 1.5);
    [-20, 24].forEach(function (x) { g += line3([[x, 20, 4], [x, 20, 36]], BL, 2); });
    [-14, -4, 6].forEach(function (y, i) { g += P(pts([[30, y, 10], [30, y + 6, 10], [30, y + 6, 32], [30, y, 32]]), 'var(--bg)', 'stroke="' + BL + '" stroke-width="1" ' + (i === 1 ? 'class="ar-pulse"' : '')); });
    M = 'matrix(.866 .5 0 1 ' + (iso(2, 20, 19)[0]).toFixed(1) + ' ' + (iso(2, 20, 19)[1]).toFixed(1) + ')';
    g += '<g transform="' + M + '"><circle r="16" fill="var(--bg)" stroke="var(--line2)" stroke-width="2"/><circle r="12.5" fill="var(--panel)" stroke="' + BL + '" stroke-width="2"/><g class="ar-spin2"><path d="M0-9V9M-7.8-4.500l15.6 9M-7.8 4.500l15.6-9" stroke="var(--tx)" stroke-width="1.8"/></g><circle r="3.5" fill="' + BL + '"/></g>';
    return g;
  };
  Z[3] = function () {
    var g = tile(BL), i;
    g += cyl(-20, -22, 0, 9, 30, 'url(#ZZs)', T) + cyl(22, -22, 0, 9, 22, 'url(#ZZs)', T) + line3([[-20, -22, 30], [-20, -22, 38], [0, -4, 38]], 'var(--line2)', 4) + line3([[22, -22, 22], [22, -22, 30], [2, -4, 30]], 'var(--line2)', 4);
    g += cyl(2, 2, 0, 24, 8, 'url(#ZZs)', LF) + cyl(2, 2, 8, 16, 34, 'url(#ZZc)', 'var(--tx)', BL);
    for (i = 0; i < 3; i++) g += '<g class="ar-pulse" style="animation-delay:-' + i * 0.6 + 's">' + arc(2, 2, 16 + i * 9, 16) + '</g>';
    g += cyl(2, 2, 42, 20, 7, 'url(#ZZs)', T) + cyl(2, 2, 49, 9, 5, 'url(#ZZs)', BL);
    g += box(-30, 20, 0, 12, 10, 8, T, LF, RF) + line3([[-28, 30, 4], [-21, 30, 4]], 'var(--am)', 2);
    return g;
  };
  function arc(x, y, z, r) { var a = iso(x, y, z), R = (r * 1.2247), q = (r * 0.7071); return '<path d="M' + (a[0] - R).toFixed(1) + ' ' + a[1].toFixed(1) + 'A' + R.toFixed(1) + ' ' + q.toFixed(1) + ' 0 0 0 ' + (a[0] + R).toFixed(1) + ' ' + a[1].toFixed(1) + '" fill="none" stroke="var(--tx)" stroke-width="1.8"/>'; }
  Z[4] = function () {
    var g = tile(BL), h, w, i, top = iso(0, 0, 60), D = [[-1, 1], [1, 1], [1, -1]], lv = [0, 16, 31, 45, 58];
    g += box(-22, -22, 0, 44, 44, 5, T, LF, RF);
    function wd(z) { return 17 - z * 0.25; }
    for (i = 0; i < 4; i++) { h = lv[i]; w = lv[i + 1]; var a = wd(h), b = wd(w);
      g += line3([[-a, a, h + 5], [b, b, w + 5]], 'var(--line2)', 1.5) + line3([[a, a, h + 5], [-b, b, w + 5]], 'var(--line2)', 1.5) + line3([[a, a, h + 5], [b, -b, w + 5]], 'var(--line2)', 1.5) + line3([[a, -a, h + 5], [b, b, w + 5]], 'var(--line2)', 1.5) + line3([[-b, b, w + 5], [b, b, w + 5], [b, -b, w + 5]], BL, 1.5); }
    D.forEach(function (d) { g += line3([[17 * d[0], 17 * d[1], 5], [2.5 * d[0], 2.5 * d[1], 63]], 'var(--ghost)', 2.4); });
    g += '<g transform="translate(' + (top[0] - 13) + ' ' + (top[1] + 16) + ') rotate(-24)"><path d="M0-10A13 13 0 0 0 0 10Z" fill="var(--panel2)" stroke="' + BL + '" stroke-width="1.5"/><path d="M0 0h-6" stroke="var(--tx)" stroke-width="1.5"/></g>';
    g += '<g transform="translate(' + (top[0] + 13) + ' ' + (top[1] + 24) + ') rotate(204)"><path d="M0-8A11 11 0 0 0 0 8Z" fill="var(--panel2)" stroke="' + BL + '" stroke-width="1.5"/><path d="M0 0h-5" stroke="var(--tx)" stroke-width="1.5"/></g>';
    g += '<circle cx="' + top[0] + '" cy="' + (top[1] - 7) + '" r="3.5" fill="var(--rd)" class="ar-pulse"/>';
    [10, 17, 24].forEach(function (r, i) { g += '<path class="ar-pulse" style="animation-delay:' + i * 0.3 + 's" d="M' + (top[0] - r) + ' ' + (top[1] - 7 - r * 0.5) + 'q-' + r * 0.32 + ' ' + r * 0.5 + ' 0 ' + r + 'M' + (top[0] + r) + ' ' + (top[1] - 7 - r * 0.5) + 'q' + r * 0.32 + ' ' + r * 0.5 + ' 0 ' + r + '" fill="none" stroke="' + BL + '" stroke-width="1.8"/>'; });
    return g;
  };
  Z[5] = function () {
    var g = tile(PU);
    g += box(-26, -26, 0, 52, 52, 6, T, LF, RF, PU) + box(-18, -18, 6, 36, 36, 6, 'var(--pu-dim)', LF, RF, PU);
    [[-30, -30], [30, -30], [-30, 30]].forEach(function (p) { g += box(p[0] - 4, p[1] - 4, 0, 8, 8, 26, PU, LF, RF, PU); });
    g += '<path d="M80 60 62 30h36z" fill="url(#ZZg)" opacity=".5"/><g class="ar-hover"><polygon points="80,2 60,30 80,40" fill="var(--pu)"/><polygon points="80,2 100,30 80,40" fill="var(--pu-dim)"/><polygon points="60,30 80,40 80,62" fill="var(--pu-dim)"/><polygon points="100,30 80,40 80,62" fill="var(--panel)"/><path d="M80 2 60 30l20 32 20-32zM60 30l20 10 20-10M80 2v60" fill="none" stroke="var(--pu)" stroke-width="1.5" stroke-linejoin="round"/><path d="M72 21 78 6v20z" fill="var(--tx)" opacity=".65"/></g>';
    g += '<ellipse cx="80" cy="34" rx="36" ry="10" fill="none" stroke="var(--pu)" stroke-width="1.5" stroke-dasharray="30 8 6 8" class="ar-pulse"/>';
    g += box(26, 26, 0, 8, 8, 26, PU, LF, RF, PU);
    return g;
  };
  AH.art.zone = function (z) {
    z = Z[z] ? +z : 1; var id = 'arz' + (++uid);
    return '<svg class="ar-zone" viewBox="0 -8 160 122" role="img" aria-label="Lokasi zon ' + z + '"><defs>' + grad(id + 's', 'var(--panel2)', 'var(--bg)', 'h') +
      '<linearGradient id="' + id + 'c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--bl)"/><stop offset=".35" stop-color="var(--tx)"/><stop offset="1" stop-color="var(--bl-dim)"/></linearGradient>' + rad(id + 'g', 'var(--pu)', 0.9) + '</defs>' + Z[z]().replace(/#ZZ/g, '#' + id) + '</svg>';
  };

  /* ================= ITEM 64x64 ================= */
  function cart(c, inner, id) { /* kartrij perkakasan */
    return P('10,8 46,8 56,18 56,56 8,56 8,10', 'url(#' + id + 'b)', 'stroke="' + c + '" stroke-width="2"') + P('46,8 56,18 46,18', c) + '<path d="M14 56v5M22 56v5M30 56v5M38 56v5M46 56v5" stroke="var(--ghost)" stroke-width="4"/>' + P('14,20 50,20 50,48 14,48', 'var(--bg)', 'stroke="var(--line2)" stroke-width="1"') + '<path d="M14 14h16" stroke="var(--line2)" stroke-width="3"/>' + inner;
  }
  var IT = {
    hint_booster: function (id) { var c = 'var(--bl)'; return cart(c, P('32,22 24,27 24,34 28,39 36,39 40,34 40,27', c) + '<path d="M28 43h8M32 28v7" stroke="' + c + '" stroke-width="3"/><path d="M32 27v8M29 31l3 3 3-3" stroke="var(--bg)" stroke-width="2" fill="none"/><path d="M19 30v-4M45 30v-4M19 40v-3M45 40v-3" stroke="' + c + '" stroke-width="2" opacity=".6"/>', id); },
    firewall_bypass: function (id) { var c = 'var(--ac)'; return '<path d="M8 12h20v11H8zM8 41h20v11H8zM34 12h22v11H34zM34 41h22v11H34zM8 26.500h11v11H8zM45 26.500h11v11H45z" fill="url(#' + id + 'b)" stroke="var(--line2)" stroke-width="1.5"/>' + P('4,27 40,27 40,19 60,32 40,45 40,37 4,37', c, 'stroke="var(--bg)" stroke-width="2.5"') + '<path d="M8 32h26" stroke="var(--ac-ink)" stroke-width="2.5" stroke-dasharray="6 3"/>'; },
    extra_attempt: function (id) { var c = 'var(--rd)'; return P('24,4 40,4 40,10 24,10', 'var(--ghost)') + P('16,10 48,10 52,14 52,56 48,60 16,60 12,56 12,14', 'url(#' + id + 'b)', 'stroke="' + c + '" stroke-width="2"') + P('17,16 47,16 47,54 17,54', 'var(--bg)') + P('32,49 20,37 20,29 24,25 29,25 32,28 35,25 40,25 44,29 44,37', c) + '<path d="M32 32v10M27 37h10" stroke="var(--tx)" stroke-width="3"/><path d="M20 20h24" stroke="' + c + '" stroke-width="3" stroke-dasharray="6 3"/>'; },
    xp_booster: function (id) { var c = 'var(--am)'; return P('32,3 57,17 57,47 32,61 7,47 7,17', 'url(#' + id + 'b)', 'stroke="' + c + '" stroke-width="2"') + P('32,10 51,21 51,43 32,54 13,43 13,21', 'var(--bg)', 'stroke="var(--line2)" stroke-width="1"') + P('35,13 20,34 30,34 28,51 45,28 34,28', c) + '<path d="M4 26v12M60 26v12" stroke="' + c + '" stroke-width="3"/>'; }
  };
  AH.art.item = function (i) {
    i = String(i); if (/^skin_|^(default|ghost|inferno|royal)$/.test(i)) return AH.art.avatar(i);
    var id = 'ari' + (++uid);
    return '<svg class="ar-item" viewBox="0 0 64 64" aria-hidden="true"><defs>' + grad(id + 'b', 'var(--line)', 'var(--bg2)') + '</defs>' + (IT[i] || IT.hint_booster)(id) + '</svg>';
  };

  /* ================= LOGO: huruf potong buatan sendiri ================= */
  /* setiap huruf 40x56, strok 9 dilukis sebagai garis dengan sudut terpotong */
  var GL = {
    A: 'M4.5 56V16L16 4.500H35.500V56M4.5 37H35.5', L: 'M4.5 0V51.500H38', G: 'M39 4.500H16L4.5 16V51.500H35.500V29H22', E: 'M39 4.500H4.500V51.500H39M4.5 28H33',
    B: 'M4.5 0V51.500H27L35.5 43V35L28 28H4.500M28 28 33 22V11L27 4.500H4.5', R: 'M4.5 56V4.500H28L35.5 12V25L28 32.500H4.500M22 32.5 36 56', H: 'M4.5 0V56M35.5 0V56M4.5 28H35.5', C: 'M39 4.500H16L4.5 16V40L16 51.500H39', K: 'M4.5 0V56'
  };
  function word(w, x, y, s, gap) {
    return w.split('').map(function (c, i) { return '<path d="' + GL[c] + '" transform="translate(' + (x + i * (40 + gap) * s).toFixed(1) + ' ' + y + ') scale(' + s + ')"/>'; }).join('');
  }
  AH.art.logo = function () {
    var id = 'arl' + (++uid), a = word('ALGEBRA', 16, 8, 1, 8), hs = 1.17, h = word('HACKER', 16, 78, hs, 8.6), kx = 16 + 3 * 48.6 * hs;
    /* lengan K ialah x: pemboleh ubah menjadi kunci */
    var xg = '<g transform="translate(' + kx.toFixed(1) + ' 78) scale(' + hs + ')" fill="none" stroke="var(--bl)" stroke-width="9"><path d="M37 1 5 38M37 55 5 18"/></g>';
    var all = '<g fill="none" stroke-width="9" stroke-linejoin="miter" stroke-miterlimit="6">';
    function layer(col1, col2) { return all + '<g stroke="' + col1 + '">' + a + '</g><g stroke="' + col2 + '">' + h + '</g></g>' + xg; }
    function clip(n, y, hh) { return '<clipPath id="' + id + n + '"><rect x="-10" y="' + y + '" width="380" height="' + hh + '"/></clipPath>'; }
    return '<svg class="ar-logo" viewBox="0 0 360 186" role="img" aria-label="ALGEBRA HACKER. Hack the System. Master the Algebra."><defs>' +
      clip('a', 0, 21) + clip('b', 21, 5) + clip('c', 26, 101) + clip('d', 127, 5) + clip('e', 132, 54) + '</defs>' +
      '<g clip-path="url(#' + id + 'a)">' + layer('var(--tx)', 'var(--ac)') + '</g>' +
      '<g class="ar-gl1"><g clip-path="url(#' + id + 'b)" transform="translate(5 0)">' + layer('var(--bl)', 'var(--ac)') + '</g></g>' +
      '<g clip-path="url(#' + id + 'c)">' + layer('var(--tx)', 'var(--ac)') + '</g>' +
      '<g class="ar-gl2"><g clip-path="url(#' + id + 'd)" transform="translate(-6 0)">' + layer('var(--tx)', 'var(--ac)') + '</g></g>' +
      '<g clip-path="url(#' + id + 'e)">' + layer('var(--tx)', 'var(--ac)') + '</g>' +
      '<path d="M0 98v24M0 98h8M0 122h8M356 30v24M348 30h8M348 54h8" fill="none" stroke="var(--line2)" stroke-width="2"/>' +
      '<text x="180" y="174" text-anchor="middle" font-family="Chakra Petch,sans-serif" font-weight="500" font-size="15.5" letter-spacing="1.15" fill="var(--mu)">Hack the System. <tspan fill="var(--tx)">Master the Algebra.</tspan></text></svg>';
  };
})();
