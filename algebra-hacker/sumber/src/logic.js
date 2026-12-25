/* ALGEBRA HACKER: peraturan permainan dan simpanan (tiada DOM). AH.logic, AH.store */
(function (G) {
  'use strict';
  var AH = G.AH = G.AH || {}, L = AH.logic = {};
  L.KEY = 'algebraHacker.v1';
  L.V = 1;

  /* ---------- pangkat dan level ---------- */
  L.RANKS = [
    { level: 1, name: 'Rookie', xp: 0 }, { level: 2, name: 'Script Kiddie', xp: 100 },
    { level: 3, name: 'Code Breaker', xp: 600 }, { level: 4, name: 'System Hacker', xp: 1400 },
    { level: 5, name: 'Elite Hacker', xp: 2400 }, { level: 6, name: 'Master Hacker', xp: 3600 },
    { level: 7, name: 'Nexus Legend', xp: 5200 }
  ];
  L.xpForLevel = function (n) { return L.RANKS[Math.max(1, Math.min(7, n)) - 1].xp; };
  L.levelOf = function (xp) {
    var i = 0; xp = num(xp, 0, 0, 1e9);
    while (i < 6 && xp >= L.RANKS[i + 1].xp) i++;
    var a = L.RANKS[i], b = L.RANKS[i + 1];
    return { level: a.level, name: a.name, from: a.xp, next: b ? b.xp : null, left: b ? b.xp - xp : 0, pct: b ? (xp - a.xp) / (b.xp - a.xp) : 1 };
  };

  /* ---------- item dan harga ---------- */
  L.ITEMS = [
    { id: 'hint_booster', name: 'Hint Booster', icon: 'hint', price: 25, desc: 'Buka ketiga-tiga hint untuk satu soalan.', use: 'Tekan butang hint semasa misi.' },
    { id: 'firewall_bypass', name: 'Firewall Bypass', icon: 'bypass', price: 60, desc: 'Lepasi satu cabaran. Tiada XP untuk cabaran itu dan bintang paling tinggi ialah 2.', use: 'Tekan BYPASS semasa misi.' },
    { id: 'extra_attempt', name: 'Extra Attempt', icon: 'attempt', price: 45, desc: 'Pulihkan integriti apabila jatuh ke 0% dan sambung misi.', use: 'Ditawarkan apabila integriti habis.' },
    { id: 'xp_booster', name: 'XP Booster', icon: 'booster', price: 50, desc: 'XP berganda untuk misi seterusnya yang kamu selesaikan.', use: 'Aktifkan di sini sebelum misi.' }
  ];
  L.item = function (id) { return L.ITEMS.filter(function (i) { return i.id === id; })[0]; };
  L.HINT_COST = [0, 10, 15];
  /* harga hint ke-n (1..3); hint 2 percuma selepas 3 kesilapan pada cabaran yang sama, hint 3 selepas 6 */
  L.hintCost = function (n, streak) { return (n === 2 && streak >= 3) || (n === 3 && streak >= 6) ? 0 : L.HINT_COST[n - 1]; };
  L.skins = function () {
    return AH.skins && AH.skins.length ? AH.skins : [{ id: 'default', name: 'Standard', price: 0, desc: 'Hijau terminal.' }, { id: 'ghost', name: 'Ghost', price: 150, desc: 'Putih kebiruan.' }, { id: 'inferno', name: 'Inferno', price: 250, desc: 'Jingga panas.' }, { id: 'royal', name: 'Royal', price: 400, desc: 'Ungu diraja.' }];
  };

  /* ---------- achievement ---------- */
  L.ACH = [
    { id: 'first_breach', name: 'First Breach', coins: 20, desc: 'Selesaikan misi pertama.' },
    { id: 'perfect_equation', name: 'Perfect Equation', coins: 30, desc: 'Selesaikan 5 cabaran persamaan yang berbeza tanpa salah dan tanpa hint.' },
    { id: 'zero_mistake', name: 'Zero Mistake', coins: 30, desc: 'Selesaikan satu misi tanpa sebarang kesilapan dan tanpa Firewall Bypass.' },
    { id: 'firewall_breaker', name: 'Firewall Breaker', coins: 40, desc: 'Kalahkan boss yang pertama.' },
    { id: 'boss_slayer', name: 'Boss Slayer', coins: 80, desc: 'Kalahkan kelima-lima boss.' },
    { id: 'algebra_master', name: 'Algebra Master', coins: 150, desc: 'Dapatkan 3 bintang pada semua 30 misi.' }
  ];
  L.isEquation = function (ch) {
    return ch.type === 'balance' || (ch.type === 'password' && !ch.given) || (ch.type === 'sequence' && /=/.test(ch.start || '')) || (ch.type === 'builder' && /=/.test(ch.answer || ''));
  };

  /* ---------- keadaan ---------- */
  function num(v, d, lo, hi) { v = Number(v); if (!isFinite(v)) return d; v = Math.floor(v); return v < lo ? lo : v > hi ? hi : v; }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function zones(z) { return z || (AH.content && AH.content.zones) || []; }
  L.list = function (z) { return zones(z).reduce(function (a, x) { return a.concat(x.missions); }, []); };
  L.mission = function (id, z) { return L.list(z).filter(function (m) { return m.id === id; })[0]; };
  L.newState = function () {
    return {
      v: L.V, name: '', xp: 0, level: 1, coins: 40, skin: 'default', skins: ['default'],
      missions: {}, zones: [1], ach: {}, gifts: {}, answers: {},
      inv: { hint_booster: 1, firewall_bypass: 1, extra_attempt: 1, xp_booster: 0 }, boost: false,
      stats: { solved: 0, wrongs: 0, hints: 0, ms: 0, plays: 0, fails: 0, maxCombo: 0 },
      audio: { sfx: true, music: true }, seen: { intro: false, ending: false, mech: {} }
    };
  };
  L.cleanName = function (s) {
    s = String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e]/g, ' ').replace(/\s+/g, ' ').trim();
    var n = Array.from(s).length;
    if (n < 2) return { ok: false, name: s, msg: 'Nama kod perlu sekurang-kurangnya 2 aksara.' };
    if (n > 14) return { ok: false, name: s, msg: 'Nama kod paling panjang 14 aksara.' };
    if (!/^[\p{L}\p{M}\p{N} ._-]+$/u.test(s) || !/[\p{L}\p{N}]/u.test(s)) return { ok: false, name: s, msg: 'Guna huruf, nombor, titik, sempang atau garis bawah sahaja.' };
    return { ok: true, name: s, msg: '' };
  };
  var MID = /^z[1-5](m[1-5]|b)$/, CID = /^z[1-5](m[1-5]|b)c\d$/;
  /* terima string/objek/apa-apa sahaja, pulangkan keadaan yang sah */
  L.migrate = function (raw) {
    var s = L.newState(), o = raw, k;
    if (typeof raw === 'string') { try { o = JSON.parse(raw); } catch (e) { return s; } }
    if (!o || typeof o !== 'object' || Array.isArray(o)) return s;
    /* if (o.v < 2) {...} langkah migrasi akan datang diletak di sini */
    var n = L.cleanName(typeof o.name === 'string' ? o.name : ''); if (n.ok) s.name = n.name;
    s.xp = num(o.xp, 0, 0, 1e7); s.coins = num(o.coins, s.coins, 0, 1e7);
    var ms = obj(o.missions);
    for (k in ms) if (MID.test(k)) { var q = obj(ms[k]), st = num(q.stars, 0, 0, 3); if (st) s.missions[k] = { stars: st, acc: num(q.acc, 0, 0, 100), plays: num(q.plays, 1, 1, 1e6) }; }
    var zs = {}; zs[1] = 1; (Array.isArray(o.zones) ? o.zones : []).forEach(function (z) { if (z >= 1 && z <= 5 && z % 1 === 0) zs[z] = 1; });
    for (k = 1; k < 5; k++) if (s.missions['z' + k + 'b']) zs[k + 1] = 1;
    s.zones = Object.keys(zs).map(Number).sort();
    L.ACH.forEach(function (a) { if (obj(o.ach)[a.id]) s.ach[a.id] = 1; });
    for (k in obj(o.gifts)) if (/^(boss|zone)[1-5]$/.test(k)) s.gifts[k] = 1;
    var inv = obj(o.inv); L.ITEMS.forEach(function (i) { if (i.id in inv) s.inv[i.id] = num(inv[i.id], 0, 0, 999); });
    s.boost = o.boost === true;
    var as = obj(o.answers);
    for (k in as) if (CID.test(k)) { var a = obj(as[k]); s.answers[k] = { s: typeof a.s === 'string' ? a.s.slice(0, 40) : '', ok: num(a.ok, 0, 0, 1e6), w: num(a.w, 0, 0, 1e6), cw: num(a.cw, 0, 0, 1e6), clean: a.clean === true, eq: a.eq === true, by: num(a.by, 0, 0, 1e6) }; }
    var ss = obj(o.stats); for (k in s.stats) s.stats[k] = num(ss[k], 0, 0, 1e12);
    var ids = L.skins().map(function (x) { return x.id; });
    (Array.isArray(o.skins) ? o.skins : []).forEach(function (x) { if (ids.indexOf(x) >= 0 && s.skins.indexOf(x) < 0) s.skins.push(x); });
    if (s.skins.indexOf(o.skin) >= 0) s.skin = o.skin;
    var au = obj(o.audio); s.audio.sfx = au.sfx !== false; s.audio.music = au.music !== false;
    var se = obj(o.seen); s.seen.intro = se.intro === true; s.seen.ending = se.ending === true;
    for (k in obj(se.mech)) if (/^[a-z]{3,12}$/.test(k)) s.seen.mech[k] = 1;
    s.level = L.levelOf(s.xp).level;
    return s;
  };

  /* ---------- buka kunci ---------- */
  L.done = function (s, id) { return !!(s.missions[id] && s.missions[id].stars); };
  L.zoneOpen = function (s, zid) { return s.zones.indexOf(zid) >= 0; };
  L.unlocked = function (s, id, z) {
    if (L.done(s, id)) return true;
    var l = L.list(z), i = l.findIndex(function (m) { return m.id === id; }); if (i < 0) return false;
    if (!L.zoneOpen(s, l[i].zone)) return false;
    return i === 0 || l[i - 1].zone !== l[i].zone || L.done(s, l[i - 1].id);
  };
  /* misi belum siap yang pertama boleh dimain; null jika semuanya siap */
  L.next = function (s, z) { return L.list(z).filter(function (m) { return !L.done(s, m.id) && L.unlocked(s, m.id, z); })[0] || null; };
  L.starsTotal = function (s, z) { return L.list(z).reduce(function (a, m) { return a + (s.missions[m.id] ? s.missions[m.id].stars : 0); }, 0); };

  /* ---------- bintang dan ganjaran ---------- */
  /* r = {n, wrongs, hints, bypassed, ms} */
  L.stars = function (r) { return !r.wrongs && r.hints <= 1 && !r.bypassed ? 3 : r.wrongs <= 2 ? 2 : 1; };
  L.accuracy = function (r) { var ok = r.n - r.bypassed; return ok <= 0 ? 0 : Math.round(100 * ok / (ok + r.wrongs)); };
  var XP = { ROOKIE: 20, ADVANCED: 30, ELITE: 40 }, CO = { ROOKIE: 16, ADVANCED: 22, ELITE: 30 };
  L.rewards = function (m, r, o) {
    o = o || {}; var st = L.stars(r), f = 0.5 + L.accuracy(r) / 200, part = Math.max(0, r.n - r.bypassed), full = o.full !== false;
    var xp = (XP[m.diff] || 20) * part * f * [0, 1, 1.2, 1.5][st] * (m.boss ? 1.25 : 1);
    var co = (CO[m.diff] || 16) * (part / r.n) * [0, 0.6, 0.8, 1][st] * (m.boss ? 2 : 1);
    if (!full) { xp *= 0.25; co *= 0.25; }
    xp = Math.round(xp); if (o.boost) xp *= 2;
    return { xp: xp, coins: Math.round(co) };
  };

  /* ---------- rekod jawapan ---------- */
  function rec(s, ch) { return s.answers[ch.id] || (s.answers[ch.id] = { s: ch.skill || '', ok: 0, w: 0, cw: 0, clean: false, eq: L.isEquation(ch), by: 0 }); }
  L.streak = function (s, ch) { return s.answers[ch.id] ? s.answers[ch.id].cw : 0; };
  L.recordWrong = function (s, ch) { var a = rec(s, ch); a.w++; a.cw++; s.stats.wrongs++; };
  L.recordSolved = function (s, ch, st) {
    var a = rec(s, ch); a.cw = 0; s.stats.hints += st.hintsUsed; s.stats.ms += st.ms;
    if (st.bypassed) { a.by++; return; }
    a.ok++; s.stats.solved++; if (!st.wrongs && !st.hintsUsed) a.clean = true;
  };
  /* [{key, ok, w, acc}] ikut ketepatan menaik */
  L.skillStats = function (s) {
    var o = {}; Object.keys(s.answers).forEach(function (k) { var a = s.answers[k]; if (!a.s || !(a.ok + a.w)) return; var b = o[a.s] || (o[a.s] = { key: a.s, ok: 0, w: 0 }); b.ok += a.ok; b.w += a.w; });
    return Object.keys(o).map(function (k) { o[k].acc = Math.round(100 * o[k].ok / (o[k].ok + o[k].w)); return o[k]; }).sort(function (a, b) { return a.acc - b.acc || b.w - a.w; });
  };
  /* misi yang boleh diulang untuk kemahiran paling lemah */
  L.suggest = function (s, z) {
    var w = L.skillStats(s).filter(function (x) { return x.acc < 90; })[0]; if (!w) return null;
    var best = null, bn = 0;
    L.list(z).forEach(function (m) { if (m.boss || !L.unlocked(s, m.id, z)) return; var n = m.challenges.filter(function (c) { return c.skill === w.key; }).length; if (n > bn) { bn = n; best = m; } });
    return best && { skill: w.key, acc: w.acc, mission: best };
  };

  /* ---------- siap misi: SATU-SATUNYA tempat ganjaran diberi ---------- */
  L.GIFTS = { boss1: ['firewall_bypass'], boss2: ['extra_attempt', 'hint_booster'], boss3: ['xp_booster', 'hint_booster'], boss4: ['firewall_bypass', 'extra_attempt'], boss5: ['skin_royal'] };
  function gift(s, key, out) {
    if (s.gifts[key]) return 0; s.gifts[key] = 1; var c = 0;
    (key.slice(0, 4) === 'zone' ? ['hint_booster', 'xp_booster'] : L.GIFTS[key]).forEach(function (id) {
      if (id.slice(0, 5) === 'skin_') {
        var k = id.slice(5); if (s.skins.indexOf(k) >= 0 || !L.skins().some(function (x) { return x.id === k; })) { c += 100; return; }
        s.skins.push(k);
      } else s.inv[id] = (s.inv[id] || 0) + 1;
      out.push(id);
    }); return c;
  }
  L.complete = function (s, m, r, z) {
    r = { n: m.challenges.length, wrongs: r.wrongs || 0, hints: r.hints || 0, bypassed: Number(r.bypassed) || 0, ms: r.ms || 0, maxCombo: r.maxCombo || 0 };
    var old = s.missions[m.id], st = L.stars(r), before = L.levelOf(s.xp), first = !old, improved = !!old && st > old.stars;
    var g = L.rewards(m, r, { full: first || improved, boost: s.boost }), items = [], boosted = s.boost, bonus = 0;
    s.boost = false; s.stats.plays++; s.stats.maxCombo = Math.max(s.stats.maxCombo, r.maxCombo);
    s.missions[m.id] = { stars: Math.max(st, old ? old.stars : 0), acc: Math.max(L.accuracy(r), old ? old.acc : 0), plays: (old ? old.plays : 0) + 1 };
    var opened = null;
    if (m.boss) { bonus += gift(s, 'boss' + m.zone, items); if (m.zone < 5 && !L.zoneOpen(s, m.zone + 1)) { opened = m.zone + 1; s.zones.push(opened); s.zones.sort(); } }
    if (zones(z).some(function (x) { return x.id === m.zone && x.missions.every(function (q) { return s.missions[q.id] && s.missions[q.id].stars === 3; }); })) bonus += gift(s, 'zone' + m.zone, items);
    var ach = L.checkAch(s, { wrongs: r.wrongs, bypassed: r.bypassed }, z);
    var ac = ach.reduce(function (a, x) { return a + x.coins; }, 0);
    s.xp += g.xp; s.coins += g.coins + ac + bonus; var after = L.levelOf(s.xp); s.level = after.level;
    return { mission: m.id, stars: st, best: s.missions[m.id].stars, acc: L.accuracy(r), wrongs: r.wrongs, hints: r.hints, bypassed: r.bypassed, ms: r.ms, xp: g.xp, coins: g.coins, bonusCoins: ac + bonus, first: first, improved: improved, boosted: boosted, items: items, ach: ach, before: before, after: after, zoneOpened: opened, ending: m.id === 'z5b' };
  };
  L.checkAch = function (s, run, z) {
    var bosses = [1, 2, 3, 4, 5].filter(function (i) { return L.done(s, 'z' + i + 'b'); }).length, l = L.list(z);
    var eq = Object.keys(s.answers).filter(function (k) { return s.answers[k].eq && s.answers[k].clean; }).length;
    var ok = {
      first_breach: Object.keys(s.missions).length > 0, perfect_equation: eq >= 5, zero_mistake: !!run && !run.wrongs && !run.bypassed,
      firewall_breaker: bosses >= 1, boss_slayer: bosses === 5, algebra_master: l.length > 0 && l.every(function (m) { return s.missions[m.id] && s.missions[m.id].stars === 3; })
    };
    return L.ACH.filter(function (a) { if (!ok[a.id] || s.ach[a.id]) return false; s.ach[a.id] = 1; return true; });
  };

  /* ---------- beli dan guna ---------- */
  L.price = function (id) {
    if (id.slice(0, 5) === 'skin_') { var k = L.skins().filter(function (x) { return x.id === id.slice(5); })[0]; return k ? k.price : null; }
    var i = L.item(id); return i ? i.price : null;
  };
  L.buy = function (s, id) {
    var p = L.price(id), sk = id.slice(0, 5) === 'skin_' ? id.slice(5) : null;
    if (p == null || (sk && s.skins.indexOf(sk) >= 0) || s.coins < p) return false;
    s.coins -= p; if (sk) s.skins.push(sk); else s.inv[id] = (s.inv[id] || 0) + 1; return true;
  };
  L.spend = function (s, n) { if (s.coins < n) return false; s.coins -= n; return true; };
  L.use = function (s, id) {
    if (!(s.inv[id] > 0) || (id === 'xp_booster' && s.boost)) return false;
    s.inv[id]--; if (id === 'xp_booster') s.boost = true; return true;
  };
  L.equip = function (s, id) { if (s.skins.indexOf(id) < 0) return false; s.skin = id; return true; };

  /* ---------- simpanan: localStorage dengan sandaran memori ---------- */
  var mem = null, S = AH.store = { blocked: false };
  function ls() { return G.localStorage; }
  S.load = function () {
    var raw = null;
    try { var t = ls(); t.setItem(L.KEY + '.t', '1'); t.removeItem(L.KEY + '.t'); raw = t.getItem(L.KEY); }
    catch (e) { S.blocked = true; raw = mem; }
    if (raw) { try { JSON.parse(raw); } catch (e) { try { ls().setItem(L.KEY + '.rosak', raw); } catch (e2) { } } }
    return raw ? L.migrate(raw) : L.newState();
  };
  S.save = function (s) { mem = JSON.stringify(s); try { ls().setItem(L.KEY, mem); return true; } catch (e) { S.blocked = true; return false; } };
  S.clear = function () { mem = null; try { ls().removeItem(L.KEY); ls().removeItem(L.KEY + '.rosak'); } catch (e) { S.blocked = true; } };
})(typeof window !== 'undefined' ? window : globalThis);
