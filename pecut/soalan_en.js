'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py pecut; jangan sunting dengan tangan. */
/* =================== PECUT · SOALAN BAB 9 LAJU DAN PECUTAN (Tingkatan 2) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "pc" / "PC" supaya tidak bertembung dengan teras.

/* =================== pembantu nombor, unit & masa =================== */
// nombor kemas: bundar 3 t.p., tiada −0, tanda tolak sebenar (−)
const pcN = x => { let v = Math.round(x * 1000) / 1000; if (v === 0) v = 0; return v < 0 ? '−' + (-v) : String(v); };
const pcU = (x, u) => `${pcN(x)} ${u}`;
const pcP = x => (x < 0 ? `(${pcN(x)})` : pcN(x));
const pcGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const pcFr = (n, d) => { const g = pcGcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : fr(n, d); };
// minit → "2 jam 30 minit"
const pcJM = m => { const h = Math.floor(m / 60), mm = m % 60, H = `${h} ${h === 1 ? 'hour' : 'hours'}`, M = `${mm} ${mm === 1 ? 'minute' : 'minutes'}`; return h && mm ? `${H} ${M}` : h ? H : M; };
// minit → nilai jam (perpuluhan tepat jika boleh, jika tidak pecahan)
const pcJamX = m => ((m * 1000) % 60 === 0 ? pcN(m / 60) : pcFr(m, 60));
const pcIsDec = (num, den, dp) => (num * Math.pow(10, dp)) % den === 0; // num/den tepat dalam dp tempat perpuluhan
const pcClock = min => { const h = Math.floor(min / 60), mm = min % 60, sf = h < 12 ? 'a.m.' : 'p.m.'; return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, '0')} ${sf}`; };
// rawak: pcRG untuk Latihan Kelas / games, pcRW (berbenih) untuk Lembaran Kerja
const pcRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const pcRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const pcCap = s => s[0].toUpperCase() + s.slice(1);
const pcNama = ex => { let N, k = 0; do { N = vnama(); k++; } while (N === ex && k < 12); return N; };

/* =================== data konteks =================== */
// [Pengenalan (awal ayat), rujukan, kata kerja]
const PCSUBJ = {
  ms: [['A runner', 'the runner', 'runs'], ['A horse', 'the horse', 'runs'], ['A cyclist', 'the cyclist', 'cycles'], ['A remote-controlled car', 'the remote-controlled car', 'moves'], ['A dog', 'the dog', 'runs']],
  kmj: [['A bus', 'the bus', 'moves'], ['A car', 'the car', 'moves'], ['A train', 'the train', 'moves'], ['A lorry', 'the lorry', 'moves'], ['A motorcycle', 'the motorcycle', 'moves'], ['A van', 'the van', 'moves']],
  mmin: [['A pupil', 'the pupil', 'walks'], ['A pedestrian', 'the pedestrian', 'walks'], ['A race walker', 'the race walker', 'walks'], ['A security guard', 'the security guard', 'patrols']]
};
const PCUNIT = { ms: { du: 'm', tu: 's', vu: 'm/s', t1: 'second' }, kmj: { du: 'km', tu: 'hours', vu: 'km/h', t1: 'hour' }, mmin: { du: 'm', tu: 'minutes', vu: 'm/min', t1: 'minute' } };
const PCTEMPAT = ['P', 'Q', 'R', 'S', 'T', 'K', 'L', 'M', 'A', 'B', 'D', 'E'].map(h => 'town ' + h);
const pcHur = t => t.slice(-1); // label rajah: 'bandar P' → 'P'
const PCLOKASI = { ms: ['the starting line', 'the finishing line'], kmj: null, mmin: ['home', 'school'] };
const PCKEND = [['A car', 'the car'], ['A motorcycle', 'the motorcycle'], ['A bus', 'the bus'], ['A lorry', 'the lorry'], ['A van', 'the van'], ['A taxi', 'the taxi']];
const PCGERAK = [['A car', 'the car'], ['A motorcycle', 'the motorcycle'], ['A racing car', 'the racing car'], ['A train', 'the train'], ['A speedboat', 'the speedboat'], ['A van', 'the van']];
function pcSubj(r, kind) {
  const [S, s, act] = r.p(PCSUBJ[kind]);
  if (kind !== 'kmj' && r.f() < .35) { const N = vnama(); return { S: N, s: N, sl: N, act, nm: N }; }
  return { S, s, sl: S[0].toLowerCase() + S.slice(1), act, nm: '' };
}
const pcObj = (r, list) => { const [S, s] = r.p(list); return { S, s, sl: S[0].toLowerCase() + S.slice(1) }; };
const pcTowns = (r, n) => { const a = PCTEMPAT.slice(), o = []; while (o.length < n) o.push(a.splice(Math.floor(r.f() * a.length), 1)[0]); return o; };

/* =================== rajah (warna tema var(--…)) =================== */
const pcSvg = (w, h, s, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${s}</svg>`;
const pcT = (x, y, t, c = 'tx', sz = 15, a = 'middle', fw = 700) => `<text x="${+(+x).toFixed(1)}" y="${+(+y).toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${fw}" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const pcLn = (x1, y1, x2, y2, c, w = 3, dash) => `<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const pcCar = (x, y, c) => `<g><path d="M${x - 24} ${y - 7}v-9h10l7-8h15l8 8h8v9z" style="fill:var(--${c});stroke:var(--tx)" stroke-width="1.4" stroke-linejoin="round"/><circle cx="${x - 13}" cy="${y - 5}" r="5" style="fill:var(--tx)"/><circle cx="${x + 12}" cy="${y - 5}" r="5" style="fill:var(--tx)"/></g>`;
// perjalanan berperingkat: stops = nama hentian, segs = [{d, t}], rest = { indeksHentian: 'teks' }
function pcTrip(stops, segs, rest, c = 'rd') {
  const n = segs.length, x0 = 34, x1 = 306, xs = stops.map((_, i) => x0 + (x1 - x0) * i / n), yR = 98;
  let s = pcLn(x0 - 14, yR, x1 + 14, yR, 'dim', 12) + pcLn(x0 - 10, yR, x1 + 10, yR, 'mu', 1.5, '8 8');
  segs.forEach((g, i) => {
    const a = xs[i] + 14, b = xs[i + 1] - 14, m = (xs[i] + xs[i + 1]) / 2;
    s += pcLn(a, 62, b, 62, 'mu', 2) + `<path d="M${b - 7} 57l7 5-7 5" style="fill:none;stroke:var(--mu)" stroke-width="2" stroke-linejoin="round"/>`;
    s += pcT(m, 44, g.d, 'tx', 15) + pcT(m, 78, g.t, 'pa', 14);
  });
  stops.forEach((nm, i) => {
    s += `<circle cx="${xs[i]}" cy="${yR}" r="7" style="fill:var(--${c});stroke:var(--tx)" stroke-width="1.5"/>`;
    s += pcT(xs[i], 124, nm, 'tx', 14, i === 0 ? 'start' : i === n ? 'end' : 'middle');
    if (rest && rest[i]) s += pcT(xs[i], 144, rest[i], 'tr', 13);
  });
  if (n === 1) s += pcCar(x0 + 40, yR - 8, c);
  return pcSvg(340, 156, s, 'Journey diagram');
}
// kedudukan objek setiap 1 saat
function pcDots(incs, c = 'rd', u = 'm') {
  const tot = incs.reduce((a, b) => a + b, 0), x0 = 24, W = 292, y = 82;
  const pos = [0]; incs.forEach(d => pos.push(pos[pos.length - 1] + d));
  const X = p => x0 + W * p / tot;
  let s = pcLn(x0 - 10, y, x0 + W + 12, y, 'mu', 2.5);
  incs.forEach((d, i) => { const m = (X(pos[i]) + X(pos[i + 1])) / 2; s += pcT(m, i % 2 ? 36 : 54, `${d} ${u}`, 'tr', 13); });
  pos.forEach((p, i) => {
    s += `<circle cx="${X(p).toFixed(1)}" cy="${y}" r="7" style="fill:var(--${c});fill-opacity:${(.35 + .65 * i / incs.length).toFixed(2)};stroke:var(--${c})" stroke-width="1.5"/>`;
    s += pcLn(X(p), y + 10, X(p), y + 16, 'mu', 1.5) + pcT(X(p), i % 2 ? 128 : 110, `${i} s`, 'mu', 13);
  });
  return pcSvg(340, 146, s, 'Position of the object every 1 second');
}
// jadual mengufuk: rows = [[tajuk, nilai…], …]
function pcTable(rows, c = 'rd') {
  const n = rows[0].length - 1, w0 = 112, w = Math.min(52, Math.floor(216 / n)), H = 38, W = w0 + w * n;
  let s = '';
  rows.forEach((row, ri2) => row.forEach((v, j) => {
    const x = j === 0 ? 0 : w0 + w * (j - 1), cw = j === 0 ? w0 : w, y = ri2 * H;
    s += `<rect x="${x + 1}" y="${y + 1}" width="${cw}" height="${H}" style="fill:${j === 0 ? `var(--${c})` : 'var(--surf2)'};fill-opacity:${j === 0 ? .18 : 1};stroke:var(--mu)" stroke-width="1.5"/>`;
    s += pcT(x + cw / 2 + 1, y + H / 2 + 1, v, j === 0 ? c : 'tx', j === 0 ? 13 : 15, 'middle', j === 0 ? 700 : 600);
  }));
  return pcSvg(W + 2, rows.length * H + 2, s, 'Table');
}
// graf garis lurus berpaksi bernama (jarak-masa / laju-masa)
function pcGraph(o) {
  const ox = 56, oy = 184, PW = 254, PH = 150, X = x => ox + PW * x / o.xmax, Y = y => oy - PH * y / o.ymax, c = o.c || 'rd';
  let s = '';
  for (let x = o.xstep; x <= o.xmax + 1e-9; x += o.xstep) s += pcLn(X(x), oy, X(x), oy - PH, 'grid', 1.2) + pcT(X(x), oy + 14, pcN(x), 'mu', 12);
  for (let y = o.ystep; y <= o.ymax + 1e-9; y += o.ystep) s += pcLn(ox, Y(y), ox + PW, Y(y), 'grid', 1.2) + pcT(ox - 7, Y(y), pcN(y), 'mu', 12, 'end');
  s += pcLn(ox, oy, ox + PW + 8, oy, 'mu', 2.5) + pcLn(ox, oy, ox, oy - PH - 8, 'mu', 2.5) + pcT(ox - 7, oy + 12, '0', 'mu', 12, 'end');
  (o.pts || []).forEach(([x, y]) => { if (x > 0 || y > 0) { if (y > 0) s += pcLn(ox, Y(y), X(x), Y(y), 'mu', 1.3, '4 4'); if (x > 0) s += pcLn(X(x), oy, X(x), Y(y), 'mu', 1.3, '4 4'); } });
  s += `<polyline points="${o.pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}" style="fill:none;stroke:var(--${c})" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  o.pts.forEach(([x, y]) => { s += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4.5" style="fill:var(--${c})"/>`; });
  (o.labs || []).forEach(([x, y, t]) => { s += pcT(X(x), Y(y) - 13, t, 'tx', 15); });
  s += pcT(8, 14, o.yl, 'tx', 13, 'start') + pcT(330, 214, o.xl, 'tx', 13, 'end');
  return pcSvg(336, 222, s, o.label || 'Graph');
}
// dua meter laju (awal → akhir)
function pcGauge(cx, cy, v, max, lab, u, c) {
  const R = 46, ang = Math.PI * (1 - Math.min(v, max) / max), nx = cx + (R - 10) * Math.cos(ang), ny = cy - (R - 10) * Math.sin(ang);
  let s = `<path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}" style="fill:none;stroke:var(--dim)" stroke-width="9" stroke-linecap="round"/>`;
  if (v > 0) s += `<path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${(cx + R * Math.cos(ang)).toFixed(1)} ${(cy - R * Math.sin(ang)).toFixed(1)}" style="fill:none;stroke:var(--${c})" stroke-width="9" stroke-linecap="round"/>`;
  s += pcLn(cx, cy, nx, ny, 'tx', 3.5) + `<circle cx="${cx}" cy="${cy}" r="5" style="fill:var(--tx)"/>`;
  s += pcT(cx, cy + 22, `${pcN(v)} ${u}`, 'tx', 16) + pcT(cx, cy + 42, lab, 'mu', 12, 'middle', 600);
  return s;
}
function pcGauges(u, v, t, un = 'm/s', c = 'am') {
  const max = Math.max(10, Math.ceil(Math.max(u, v) * 1.25 / 10) * 10);
  const s = pcGauge(78, 82, u, max, 'initial speed', un, c) + pcGauge(262, 82, v, max, 'final speed', un, c) +
    pcLn(140, 70, 196, 70, 'tr', 2.5) + `<path d="M189 64l8 6-8 6" style="fill:none;stroke:var(--tr)" stroke-width="2.5" stroke-linejoin="round"/>` + pcT(168, 52, t, 'tr', 15);
  return pcSvg(340, 140, s, 'Initial and final speedometers');
}

/* =================== jalan kerja bersama =================== */
const pcWLaju = (d, du, t, tu, v, vu) => ['Speed = distance ÷ time', `= ${d} ${du} ÷ ${t} ${tu}`, `= ${pcN(v)} ${vu}`];
const pcWPec = (u, v, t, un = 'm/s', tu = 's', au = 'm/s²') => ['Acceleration = (final speed − initial speed) ÷ time', `= (${pcN(v)} − ${pcN(u)}) ÷ ${t}`, `= ${pcN(v - u)} ÷ ${t}`, `= ${pcN((v - u) / t)} ${au}`];

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 9.1 Laju ---------- */
  lajuKira: [
    ({ S, s, act, d, du, t, tu }) => ({ q: `${S} ${act} ${d} ${du} in ${t} ${tu}. Calculate the speed of ${s}.` }),
    ({ sl, act, d, du, t, tu }) => ({ q: `What is the speed of ${sl} that ${act} ${d} ${du} in ${t} ${tu}?` }),
    ({ d, du, t, tu, vu }) => ({ q: `Complete: Speed = ${d} ${du} ÷ ${t} ${tu} = ___ ${vu}` }),
    ({ S, s, act, d, du, t, tu, vu, ans, nm }) => { const N = pcNama(nm); return Object.assign({ q: `${S} ${act} ${d} ${du} in ${t} ${tu}. ${N} calculated the speed of ${s} as ${d} × ${t} = ${d * t} ${vu}. Is ${N} correct?` }, salah(N, ans, `${N} multiplied the distance by the time. It should be speed = distance ÷ time.`)); },
    ({ S, s, act, d, du, t, tu, t1, v, vu }) => ({ q: `${S} ${act} ${d} ${du} in ${t} ${tu} at a uniform speed. What distance does ${s} travel in every 1 ${t1}?`, ans: `${v} ${du} every ${t1}, that is a speed of ${v} ${vu}` })
  ],
  jarakKira: [
    ({ S, act, v, vu, tTxt }) => ({ q: `${S} ${act} at a uniform speed of ${v} ${vu} for ${tTxt}. Calculate the distance travelled.` }),
    ({ sl, act, v, vu, tTxt }) => ({ q: `What is the distance travelled by ${sl} moving at a speed of ${v} ${vu} for ${tTxt}?` }),
    ({ v, vu, tV, tu, du }) => ({ q: `Complete: Distance = speed × time = ${v} ${vu} × ${tV} ${tu} = ___ ${du}` }),
    ({ S, s, act, v, vu, tTxt, tV, du, ans, nm }) => { const N = pcNama(nm), dv = (v * 1000) % (+tV * 1000) === 0; return Object.assign({ q: `${S} ${act} at a speed of ${v} ${vu} for ${tTxt}. ${N} says the distance travelled by ${s} is ${dv ? pcN(v / tV) : pcN(v + +tV)} ${du}. Is ${N} correct?` }, salah(N, ans, `${N} ${dv ? 'divided the speed by the time' : 'added the speed to the time'}. It should be distance = speed × time.`)); }
  ],
  masaKira: [
    ({ S, s, act, d, du, v, vu }) => ({ q: `${S} ${act} ${d} ${du} at a uniform speed of ${v} ${vu}. What is the time taken by ${s}?` }),
    ({ P1, P2, d, du, S, s, act, v, vu }) => ({ q: `The distance from ${P1} to ${P2} is ${d} ${du}. ${S} ${act} at a uniform speed of ${v} ${vu}. How long does ${s} take to reach ${P2}?` }),
    ({ d, du, v, vu, tu }) => ({ q: `Complete: Time = distance ÷ speed = ${d} ${du} ÷ ${v} ${vu} = ___ ${tu}` }),
    ({ sl, act, d, du, v, vu, kind }) => ({ q: `Calculate the time needed by ${sl} moving at a speed of ${v} ${vu} to travel a distance of ${d} ${du}.${kind === 'kmj' ? ' Give the answer in hours and minutes.' : ''}` })
  ],
  seragam: [
    ({ sl, s }) => ({ q: `The diagram below shows the position of ${sl} every 1 second. Does ${s} move at a uniform speed or a non-uniform speed?` }),
    ({ sl, s }) => ({ q: `The table below shows the distance of ${sl} from the starting point every second. State whether ${s} moves at a uniform speed or a non-uniform speed.` }),
    ({ sl, s, claim, ans, nm }) => { const N = pcNama(nm); return Object.assign({ q: `The diagram below shows the position of ${sl} every 1 second. ${N} says ${s} moves at a ${claim.toLowerCase()}. Is ${N} correct?` }, salah(N, ans, `Compare the distance travelled in every 1 second.`)); },
    ({ s, ans, why }) => ({ q: `Based on the table below, state the type of speed of ${s}. Give a reason.`, ans: `${ans}, because ${why}` })
  ],
  tukarUnit: [
    ({ from, toU }) => ({ q: `Convert ${from} to ${toU}.` }),
    ({ obj, from, toU }) => ({ q: `The speed of ${obj} is ${from}. State the speed in ${toU}.` }),
    ({ from, toU }) => ({ q: `Complete: ${from} = ___ ${toU}` }),
    ({ from, toU, wrong, why, ans }) => { const N = vnama(); return Object.assign({ q: `${N} converted ${from} to ${toU} and got ${wrong}. Is ${N} correct?` }, salah(N, ans, why.replace(/\$N/g, N))); }
  ],
  masaMinit: [
    ({ S, s, act, d, tm }) => ({ q: `${S} ${act} ${d} km in ${tm} minutes. Calculate the speed of ${s} in km/h.` }),
    ({ sl, d, tm }) => ({ q: `What is the speed, in km/h, of ${sl} that travels a distance of ${d} km in ${tm} minutes?` }),
    ({ S, s, act, d, tm, ans, wr }) => { const N = vnama(); return Object.assign({ q: `${S} ${act} ${d} km in ${tm} minutes. ${N} says the speed of ${s} is ${d} ÷ ${tm} = ${wr} km/h. Is ${N} correct?` }, salah(N, ans, `${N} did not convert minutes to hours. ${tm} minutes = ${fr(tm, 60)} hour.`)); },
    ({ d, tm }) => ({ q: `Complete: Speed = ${d} km ÷ ${fr(tm, 60)} hour = ___ km/h` })
  ],
  lajuPurata: [
    ({ S, s, A, B, C, d1, d2, t1, t2, r }) => ({ q: `${S} moves from ${A} to ${B}, a distance of ${d1} km, in ${pcJM(t1)}. ${pcCap(s)} stops to rest at ${B} for ${pcJM(r)}, then moves another ${d2} km to ${C} in ${pcJM(t2)}. Calculate the average speed of ${s} for the whole journey.` }),
    ({ sl, s, A, B, C }) => ({ q: `The diagram below shows the journey of ${sl} from ${A} to ${C} through ${B}, including the rest time at ${B}. Find the average speed of ${s} for the whole journey in km/h.` }),
    ({ S, s, A, B, C, d1, d2, t1, t2, r, D, ans }) => { const N = vnama(); return Object.assign({ q: `${S} moves ${d1} km from ${A} to ${B} in ${pcJM(t1)}, stops for ${pcJM(r)} at ${B}, then moves ${d2} km to ${C} in ${pcJM(t2)}. ${N} calculated the average speed of ${s} by dividing ${D} km by ${pcJM(t1 + t2)}. Is ${N} correct?` }, salah(N, ans, `${N} did not include the rest time. The total time must include the stopping time.`)); },
    ({ sl, A, B, C, d1, d2, t1, t2, r }) => ({ q: `A driver drives ${sl} from ${A} to ${C}. He drives ${d1} km in the first ${pcJM(t1)}, rests for ${pcJM(r)} at ${B}, and drives another ${d2} km in ${pcJM(t2)}. What is the average speed for the journey?` })
  ],
  purataLaju: [
    ({ S, s, v1, v2, t1, t2 }) => ({ q: `${S} moves at an average speed of ${v1} km/h for ${pcJM(t1)}, then at an average speed of ${v2} km/h for ${pcJM(t2)}. Calculate the average speed of ${s} for the whole journey.` }),
    ({ S, s, v1, v2, t1, t2, ans }) => { const N = vnama(); return Object.assign({ q: `${S} moves at ${v1} km/h for ${pcJM(t1)}, then at ${v2} km/h for ${pcJM(t2)}. ${N} says the average speed of ${s} is (${v1} + ${v2}) ÷ 2 = ${pcN((v1 + v2) / 2)} km/h. Is ${N} correct?` }, salah(N, ans, 'The average speed is not the mean of the two speeds. Average speed = total distance ÷ total time.')); },
    ({ sl, v1, v2, t1, t2, D, avg }) => ({ q: `A driver drives ${sl} at an average speed of ${v1} km/h for the first ${pcJM(t1)} and ${v2} km/h for the next ${pcJM(t2)}. Calculate the total distance travelled and the average speed for the whole journey.`, ans: `Total distance = ${D} km, average speed = ${pcN(avg)} km/h` })
  ],
  grafJM: [
    ({ sl, s, t1, du, tu }) => ({ q: `The distance-time graph below shows the journey of ${sl}. Calculate the speed of ${s} in the first ${t1} ${tu}.` }),
    ({ s, rest, tu }) => ({ q: `Based on the distance-time graph below, how long did ${s} stop? Explain how you know.`, ans: `${rest} ${tu}, because that part of the graph is horizontal (the distance does not change)` }),
    ({ sl, s, a3, vu }) => ({ q: `The distance-time graph below shows the journey of ${sl}. Calculate the average speed of ${s} for the whole journey.`, ans: `${pcN(a3)} ${vu}` }),
    ({ s, t2, t3, v3, vu, tu }) => ({ q: `The distance-time graph below shows the journey of ${s}. Calculate the speed of ${s} from ${tu === 'hours' ? 'hour' : 'minute'} ${t2} to ${tu === 'hours' ? 'hour' : 'minute'} ${t3}.`, ans: `${pcN(v3)} ${vu}` })
  ],
  k91: [
    ({ jm }) => ({ q: `A ${jm.kend} departs from ${jm.A} at ${pcClock(jm.dep)} and arrives in ${jm.B} at ${pcClock(jm.dep + jm.dur)}. The distance of the journey is ${jm.D} km. (a) What is the time of the journey? (b) Calculate the average speed of the ${jm.kend} in km/h. (c) State the average speed in m/s.`, ans: `(a) ${pcJM(jm.dur)} (b) ${jm.v} km/h (c) ${jm.v * 5 / 18} m/s`, work: [`(a) Time = ${pcClock(jm.dep + jm.dur)} − ${pcClock(jm.dep)} = ${pcJM(jm.dur)} = ${pcJamX(jm.dur)} hours`, `(b) Average speed = ${jm.D} ÷ ${pcJamX(jm.dur)} = ${jm.v} km/h`, `(c) ${jm.v} km/h = ${jm.v} × 1000 m ÷ 3600 s = ${jm.v * 5 / 18} m/s`] }),
    ({ rt }) => ({ q: `${rt.N} drives ${rt.D} km from ${rt.A} to ${rt.B} at an average speed of ${rt.v1} km/h. He returns to ${rt.A} by the same road at an average speed of ${rt.v2} km/h. (a) Calculate the total time of the outward and return journeys. (b) Calculate the average speed for the whole journey. (c) Is the average speed equal to the mean of the two speeds? Explain.`, ans: `(a) ${rt.t1 + rt.t2} hours (b) ${pcN(rt.avg)} km/h (c) No, because (${rt.v1} + ${rt.v2}) ÷ 2 = ${pcN((rt.v1 + rt.v2) / 2)} km/h`, work: [`(a) Outward time = ${rt.D} ÷ ${rt.v1} = ${rt.t1} hours; return time = ${rt.D} ÷ ${rt.v2} = ${rt.t2} hours`, `Total time = ${rt.t1} + ${rt.t2} = ${rt.t1 + rt.t2} hours`, `(b) Total distance = 2 × ${rt.D} = ${2 * rt.D} km`, `Average speed = ${2 * rt.D} ÷ ${rt.t1 + rt.t2} = ${pcN(rt.avg)} km/h`, `(c) (${rt.v1} + ${rt.v2}) ÷ 2 = ${pcN((rt.v1 + rt.v2) / 2)} km/h ≠ ${pcN(rt.avg)} km/h, because the outward and return times are not the same.`] }),
    ({ tg }) => ({ q: `A bus needs to travel ${tg.D} km at an average speed of ${tg.V} km/h. In the first ${pcJM(tg.t1)}, the bus travels ${tg.d1} km. (a) What is the total time allowed for the whole journey? (b) What is the average speed needed for the rest of the journey?`, ans: `(a) ${pcJM(tg.T)} (b) ${pcN(tg.v2)} km/h`, work: [`(a) Time = distance ÷ speed = ${tg.D} ÷ ${tg.V} = ${pcJamX(tg.T)} hours = ${pcJM(tg.T)}`, `(b) Remaining distance = ${tg.D} − ${tg.d1} = ${tg.D - tg.d1} km`, `Remaining time = ${pcJM(tg.T)} − ${pcJM(tg.t1)} = ${pcJM(tg.T - tg.t1)} = ${pcJamX(tg.T - tg.t1)} hours`, `Speed needed = ${tg.D - tg.d1} ÷ ${pcJamX(tg.T - tg.t1)} = ${pcN(tg.v2)} km/h`] }),
    ({ ch }) => ({ q: `A cheetah runs ${ch.d} m in ${ch.t} s. A horse runs at a speed of ${ch.kh} km/h. (a) Calculate the speed of the cheetah in km/h. (b) Which animal is faster, and what is the difference in their speeds in m/s?`, ans: `(a) ${pcN(ch.vc * 3.6)} km/h (b) ${ch.vc > ch.vk ? 'Cheetah' : 'Horse'}; difference ${Math.abs(ch.vc - ch.vk)} m/s`, work: [`(a) Speed of the cheetah = ${ch.d} ÷ ${ch.t} = ${ch.vc} m/s`, `${ch.vc} m/s = ${ch.vc} × 3600 ÷ 1000 = ${pcN(ch.vc * 3.6)} km/h`, `(b) Speed of the horse = ${ch.kh} × 1000 ÷ 3600 = ${ch.vk} m/s`, `Difference = ${Math.max(ch.vc, ch.vk)} − ${Math.min(ch.vc, ch.vk)} = ${Math.abs(ch.vc - ch.vk)} m/s, so the ${ch.vc > ch.vk ? 'cheetah' : 'horse'} is faster.`] })
  ],

  /* ---------- 9.2 Pecutan ---------- */
  pecutanKira: [
    ({ sl, s, u, v, t }) => ({ q: `The speed of ${sl} increases from ${u} m/s to ${v} m/s in ${t} s. Calculate the acceleration of ${s}.` }),
    ({ S, u, v, t }) => ({ q: `${S} ${u === 0 ? 'starts from a stationary state and reaches' : `accelerates from ${u} m/s to reach`} a speed of ${v} m/s in ${t} seconds. What is its acceleration?` }),
    ({ u, v, t }) => ({ q: `Complete: Acceleration = (${v} − ${u}) m/s ÷ ${t} s = ___ m/s²` }),
    ({ S, s, u, v, t, ans }) => { const N = vnama(); return Object.assign({ q: `The speed of ${S[0].toLowerCase() + S.slice(1)} increases from ${u} m/s to ${v} m/s in ${t} s. ${N} says the acceleration of ${s} is ${v - u} m/s². Is ${N} correct?` }, salah(N, ans, `${N} forgot to divide the change in speed by the time.`)); },
    ({ sl, s, t }) => ({ q: `The diagram below shows the speedometer readings of ${sl} at the start and end of a period of ${t} seconds. Calculate the acceleration of ${s}.` })
  ],
  nyahpecutan: [
    ({ S, s, u, v, t }) => ({ q: `${S} brakes. Its speed decreases from ${u} m/s to ${v} m/s in ${t} s. Calculate the deceleration of ${s}.` }),
    ({ sl, u, v, t, a }) => ({ q: `Calculate the acceleration of ${sl} whose speed decreases from ${u} m/s to ${v} m/s in ${t} s. State whether the motion is an acceleration or a deceleration.`, ans: `−${a} m/s², that is a deceleration` }),
    ({ S, s, u, v, t }) => ({ q: `${S} moves at a speed of ${u} m/s. The driver applies the brake and ${s} ${v === 0 ? 'stops' : `slows down to ${v} m/s`} after ${t} seconds. Find the deceleration of ${s}.` }),
    ({ sl, s, u, v, t, a, ans }) => { const N = vnama(); return Object.assign({ q: `The speed of ${sl} decreases from ${u} m/s to ${v} m/s in ${t} s. ${N} says the acceleration of ${s} is ${a} m/s². Is ${N} correct?` }, salah(N, ans, 'The speed decreases, so the acceleration is negative. Acceleration = (final speed − initial speed) ÷ time.')); },
    ({ sl, s, t }) => ({ q: `The diagram below shows the speedometer readings of ${sl} before and after braking for ${t} seconds. Calculate the deceleration of ${s}.` })
  ],
  jenisP: [
    ({ sl, s }) => ({ q: `The table below shows the speed of ${sl} every second. Does ${s} experience acceleration, deceleration or zero acceleration?` }),
    ({ sl, s, desc }) => ({ q: `The speed of ${sl} ${desc}. State whether ${s} experiences acceleration, deceleration or zero acceleration, and calculate the value of its acceleration.` }),
    ({ sl, s, claim, ans }) => { const N = vnama(); return Object.assign({ q: `The table below shows the speed of ${sl} every second. ${N} says ${s} experiences ${claim.toLowerCase()}. Is ${N} correct?` }, salah(N, ans, 'Look at the change in speed in every second.')); }
  ],
  unitKmjs: [
    ({ sl, s, u, v, t }) => ({ q: `The speed of ${sl} increases from ${u} km/h to ${v} km/h in ${t} seconds. Calculate the acceleration of ${s} in km/h per s.` }),
    ({ S, u, v, t }) => ({ q: `${S} ${u === 0 ? 'starts from a stationary state and reaches' : `accelerates from ${u} km/h to`} ${v} km/h in ${t} s. What is its acceleration in km/h per s?` }),
    ({ u, v, t }) => ({ q: `Complete: Acceleration = (${v} − ${u}) km/h ÷ ${t} s = ___ km/h per s` })
  ],
  bs: [
    ({ st, ok }) => ({ q: `State whether the following statement is true or false: "${st}"`, ans: ok ? 'True' : 'False' }),
    ({ st, ok }) => ({ q: `True or false? ${st}`, ans: ok ? 'True' : 'False' }),
    ({ st, ok }) => { const N = vnama(); return { q: `${N} says, "${st}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  lajuAkhir: [
    ({ S, s, u, a, t, dec }) => ({ q: `${S} moves at a speed of ${u} m/s and ${dec ? `experiences a uniform deceleration of ${a} m/s²` : `accelerates with a uniform acceleration of ${a} m/s²`} for ${t} s. Calculate the final speed of ${s}.` }),
    ({ sl, u, sa, t }) => ({ q: `The initial speed of ${sl} is ${u} m/s. If its acceleration is ${pcN(sa)} m/s², what is its speed after ${t} seconds?` }),
    ({ S, s, u, a, t, dec, ans }) => { const N = vnama(); return Object.assign({ q: `${S} moves at ${u} m/s and ${dec ? `experiences a deceleration of ${a} m/s²` : `accelerates at ${a} m/s²`} for ${t} s. ${N} says the final speed of ${s} is ${dec ? u - a : u + a} m/s. Is ${N} correct?` }, salah(N, ans, `${N} forgot to multiply the acceleration by the time: change in speed = acceleration × time.`)); },
    ({ u, a, t, dec }) => ({ q: `Complete: Final speed = ${u} m/s ${dec ? '−' : '+'} (${a} m/s² × ${t} s) = ___ m/s` })
  ],
  masaP: [
    ({ sl, ph }) => ({ q: `What is the time taken by ${sl} that ${ph}?` }),
    ({ S, s, ph }) => ({ q: `${S} ${ph}. Calculate the time taken by ${s}.` }),
    ({ u, v, sa }) => ({ q: `Complete: Time = (${v} − ${u}) m/s ÷ ${pcP(sa)} m/s² = ___ s` })
  ],
  tukarMs2: [
    ({ sl, s, u, v, t }) => ({ q: `The speed of ${sl} increases from ${u} km/h to ${v} km/h in ${t} s. Calculate the acceleration of ${s} in m/s².` }),
    ({ S, u, v, t }) => ({ q: `${S} accelerates ${u === 0 ? 'from a stationary state' : `from ${u} km/h`} to ${v} km/h in ${t} seconds. State its acceleration in m/s².` }),
    ({ dv, t }) => ({ q: `The speed of an object increases by ${dv} km/h in ${t} s. Convert the change in speed to m/s, then calculate the acceleration in m/s².`, pre: [] })
  ],
  tukarKmj2: [
    ({ sl, s, u, v, tm }) => ({ q: `The speed of ${sl} ${u > v ? 'decreases' : 'increases'} from ${u} km/h to ${v} km/h in ${tm} minutes. Calculate the acceleration of ${s} in km/h².` }),
    ({ S, u, v, tm }) => ({ q: `${S} ${u > v ? 'slows down' : 'accelerates'} from ${u} km/h to ${v} km/h in ${tm} minutes. What is its acceleration in km/h²?` }),
    ({ u, v, tm }) => ({ q: `Complete: Acceleration = (${v} − ${u}) km/h ÷ ${fr(tm, 60)} hour = ___ km/h²` })
  ],
  grafLM: [
    ({ sl, s, t1 }) => ({ q: `The speed-time graph below shows the motion of ${sl}. Calculate the acceleration of ${s} in the first ${t1} seconds.` }),
    ({ sl, s, t2, t3, a3 }) => ({ q: `The speed-time graph below shows the motion of ${sl}. Calculate the deceleration of ${s} from t = ${t2} s to t = ${t3} s.`, ans: `Deceleration ${pcN(a3)} m/s² (acceleration = −${pcN(a3)} m/s²)` }),
    ({ s, t1, t2, V }) => ({ q: `Based on the speed-time graph below, state the period of time ${s} moves at a uniform speed and its acceleration in that period.`, ans: `${t2 - t1} s (from t = ${t1} s to t = ${t2} s); acceleration = 0 m/s²` }),
    ({ s, t1, t2, V }) => { const N = vnama(); return { q: `The speed-time graph below shows the motion of ${s}. ${N} says ${s} is stationary from t = ${t1} s to t = ${t2} s because the graph is horizontal. Is ${N} correct?`, ans: `Not correct. ${pcCap(s)} moves at a uniform speed of ${V} m/s (zero acceleration)` }; }
  ],
  k92: [
    ({ st }) => ({ q: `The speed-time graph below shows the motion of a car. The car starts from a stationary state, reaches ${st.V} m/s in ${st.t1} s, moves at a uniform speed for ${st.t2} s, then brakes until it stops in ${st.t3} s. Calculate (a) the acceleration in the first ${st.t1} s, (b) the acceleration during the uniform speed, (c) the deceleration in the last ${st.t3} s.`, ans: `(a) ${st.V / st.t1} m/s² (b) 0 m/s² (c) ${st.V / st.t3} m/s²`, work: [`(a) Acceleration = (${st.V} − 0) ÷ ${st.t1} = ${st.V / st.t1} m/s²`, '(b) The speed does not change, so acceleration = 0 m/s².', `(c) Acceleration = (0 − ${st.V}) ÷ ${st.t3} = −${st.V / st.t3} m/s², so deceleration = ${st.V / st.t3} m/s²`] }),
    ({ km }) => ({ q: `The speed of a train increases from ${km.u} km/h to ${km.v} km/h in ${km.t} s. (a) State the change in speed in m/s. (b) Calculate the acceleration of the train in m/s².`, ans: `(a) ${km.dms} m/s (b) ${pcN(km.dms / km.t)} m/s²`, work: [`(a) Change in speed = ${km.v} − ${km.u} = ${km.v - km.u} km/h`, `${km.v - km.u} km/h = ${km.v - km.u} × 1000 ÷ 3600 = ${km.dms} m/s`, `(b) Acceleration = ${km.dms} ÷ ${km.t} = ${pcN(km.dms / km.t)} m/s²`] }),
    ({ br }) => ({ q: `A lorry moves at a speed of ${br.u} m/s. The driver brakes and the lorry experiences a uniform deceleration of ${br.a} m/s². (a) What is the speed of the lorry after ${br.t1} s? (b) What is the time taken for the lorry to stop?`, ans: `(a) ${br.u - br.a * br.t1} m/s (b) ${br.u / br.a} s`, work: [`(a) Change in speed = ${br.a} × ${br.t1} = ${br.a * br.t1} m/s (decrease)`, `Speed = ${br.u} − ${br.a * br.t1} = ${br.u - br.a * br.t1} m/s`, `(b) Stops: final speed = 0`, `Time = (0 − ${br.u}) ÷ (−${br.a}) = ${br.u / br.a} s`] }),
    ({ cp }) => ({ q: `Car P accelerates from a stationary state to ${cp.v1} km/h in ${cp.t1} s. Car Q accelerates from a stationary state to ${cp.v2} km/h in ${cp.t2} s. (a) Calculate the acceleration of each car in km/h per s. (b) Which car has the greater acceleration?`, ans: `(a) P: ${pcN(cp.a1)} km/h per s, Q: ${pcN(cp.a2)} km/h per s (b) Car ${cp.a1 > cp.a2 ? 'P' : 'Q'}`, work: [`(a) Acceleration of P = (${cp.v1} − 0) ÷ ${cp.t1} = ${pcN(cp.a1)} km/h per s`, `Acceleration of Q = (${cp.v2} − 0) ÷ ${cp.t2} = ${pcN(cp.a2)} km/h per s`, `(b) ${pcN(Math.max(cp.a1, cp.a2))} > ${pcN(Math.min(cp.a1, cp.a2))}, so car ${cp.a1 > cp.a2 ? 'P' : 'Q'} has the greater acceleration.`] })
  ]
};

/* =================== pembina soalan (r = pcRG atau pcRW) =================== */
const PC = {};
/* ---------- 9.1 ---------- */
PC.lajuKira = (r, kind) => {
  kind = kind || r.p(['ms', 'kmj', 'mmin']);
  const U = PCUNIT[kind], sj = pcSubj(r, kind);
  let v, t;
  if (kind === 'ms') { v = r.i(2, 12); t = r.i(4, 30); }
  else if (kind === 'kmj') { v = r.p([40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110]); t = r.i(2, 5); }
  else { v = r.p([40, 45, 50, 55, 60, 65, 70, 75, 80, 90]); t = r.i(5, 25); }
  const d = v * t, ans = `${v} ${U.vu}`;
  return GEN_LQ('lajuKira', Object.assign({}, sj, U, { d, t, v, ans, work: pcWLaju(d, U.du, t, U.tu, v, U.vu) }), { fig: pcTrip(['Start', 'Finish'], [{ d: `${d} ${U.du}`, t: `${t} ${U.tu}` }]) });
};
PC.jarakKira = (r, kind) => {
  kind = kind || r.p(['ms', 'kmj', 'mmin']);
  const U = PCUNIT[kind], sj = pcSubj(r, kind);
  let v, tm, tTxt, tV, d, pre = [];
  if (kind === 'ms') { v = r.i(3, 15); tm = r.i(6, 40); tTxt = `${tm} seconds`; tV = tm; d = v * tm; }
  else if (kind === 'mmin') { v = r.p([40, 50, 60, 65, 70, 75, 80, 85]); tm = r.i(5, 30); tTxt = `${tm} minutes`; tV = tm; d = v * tm; }
  else {
    do { v = r.p([40, 48, 50, 56, 60, 64, 70, 72, 80, 84, 90, 96, 100, 110, 120]); tm = r.p([30, 45, 75, 90, 105, 120, 135, 150, 180, 210]); } while ((v * tm) % 60);
    tTxt = pcJM(tm); tV = pcN(tm / 60); d = v * tm / 60;
    if (tm % 60) pre = [`${tTxt} = ${tV} hours`];
  }
  const ans = `${d} ${U.du}`;
  return GEN_LQ('jarakKira', Object.assign({}, sj, U, { v, tTxt, tV, d, ans, work: pre.concat(['Distance = speed × time', `= ${v} ${U.vu} × ${tV} ${U.tu}`, `= ${d} ${U.du}`]) }), { fig: pcTrip(['Start', 'Finish'], [{ d: `? ${U.du}`, t: tTxt }]) });
};
PC.masaKira = (r, kind) => {
  kind = kind || r.p(['ms', 'kmj', 'mmin']);
  const U = PCUNIT[kind], sj = pcSubj(r, kind);
  let v, tm, d, ans, work, P1, P2;
  if (kind === 'kmj') {
    do { v = r.p([40, 48, 50, 60, 64, 70, 72, 80, 90, 100, 120]); tm = r.p([60, 90, 105, 120, 135, 150, 180, 195, 210, 240, 270]); } while ((v * tm) % 60);
    d = v * tm / 60; const tH = pcN(tm / 60);
    ans = tm % 60 ? `${tH} hours = ${pcJM(tm)}` : `${tH} hours`;
    work = ['Time = distance ÷ speed', `= ${d} km ÷ ${v} km/h`, `= ${tH} hours`].concat(tm % 60 ? [`= ${Math.floor(tm / 60)} hours + ${pcN((tm % 60) / 60)} × 60 minutes = ${pcJM(tm)}`] : []);
    [P1, P2] = pcTowns(r, 2);
  } else {
    if (kind === 'ms') { v = r.i(2, 12); tm = r.i(5, 40); } else { v = r.p([40, 50, 60, 70, 75, 80]); tm = r.i(4, 25); }
    d = v * tm; ans = `${tm} ${U.tu}`; work = ['Time = distance ÷ speed', `= ${d} ${U.du} ÷ ${v} ${U.vu}`, `= ${tm} ${U.tu}`];
    [P1, P2] = PCLOKASI[kind];
  }
  return GEN_LQ('masaKira', Object.assign({}, sj, U, { kind, v, d, ans, work, P1, P2 }), { fig: pcTrip([kind === 'kmj' ? pcCap(P1) : pcCap(P1), kind === 'kmj' ? pcCap(P2) : pcCap(P2)], [{ d: `${d} ${U.du}`, t: '? ' + U.tu }]) });
};
PC.seragam = (r, k) => {
  const ser = k == null ? r.f() < .5 : k % 2 === 0, sj = pcSubj(r, 'ms');
  let incs;
  if (ser) { const st = r.i(3, 9); incs = [st, st, st, st]; }
  else { do { incs = [0, 0, 0, 0].map(() => r.i(3, 11)); } while (new Set(incs).size < 3); }
  const pos = [0]; incs.forEach(d => pos.push(pos[pos.length - 1] + d));
  const ans = ser ? 'Uniform speed' : 'Non-uniform speed', claim = ser ? 'Non-uniform speed' : 'Uniform speed';
  const why = ser ? `the same distance (${incs[0]} m) is travelled in every 1 second` : 'the distance travelled in every 1 second is not the same';
  const work = [`Distance in every 1 second: ${incs.join(' m, ')} m.`, ser ? `The same distance is travelled in the same interval of time, so the speed is uniform (${incs[0]} m/s).` : 'The distance travelled in the same interval of time is different, so the speed is non-uniform.'];
  const v = vq('seragam', Object.assign({}, sj, { ans, claim, why, work }));
  const fig = /[Tt]able/.test(v.q) ? pcTable([['Time (s)', 0, 1, 2, 3, 4], ['Distance (m)'].concat(pos)]) : pcDots(incs);
  return { q: v.q, ans: v.ans, work: v.work, fig };
};
const PCTUKAR = {
  kmj2ms: r => { const k = r.i(1, 7), v = 18 * k, o = 5 * k; return { from: `${v} km/h`, toU: 'm/s', ans: `${o} m/s`, wrong: `${pcN(v * 3.6)} m/s`, why: '$N multiplied by 3.6. To convert km/h to m/s, multiply by 1000 and divide by 3600.', work: [`${v} km/h = ${v} × 1000 m ÷ 3600 s`, `= ${v * 1000} m ÷ 3600 s`, `= ${o} m/s`], v, o }; },
  ms2kmj: r => { const v = r.i(2, 30), o = v * 3.6; return { from: `${v} m/s`, toU: 'km/h', ans: `${pcN(o)} km/h`, wrong: `${v * 60} km/h`, why: '$N only multiplied by 60. 1 hour = 3600 s and 1 km = 1000 m, so multiply by 3600 and divide by 1000.', work: [`${v} m/s = ${v} m in 1 s`, `In 1 hour (3600 s): ${v} × 3600 = ${v * 3600} m = ${pcN(v * 3.6)} km`, `= ${pcN(o)} km/h`], v, o }; },
  kmj2mmin: r => { const v = 3 * r.i(1, 20), o = v * 1000 / 60; return { from: `${v} km/h`, toU: 'm/min', ans: `${pcN(o)} m/min`, wrong: `${v * 60} m/min`, why: '$N multiplied by 60. It should be converting km to m (× 1000) and hours to minutes (÷ 60).', work: [`${v} km/h = ${v} × 1000 m ÷ 60 minutes`, `= ${v * 1000} m ÷ 60 minutes`, `= ${pcN(o)} m/min`], v, o }; },
  ms2mmin: r => { const v = r.i(2, 15), o = v * 60; return { from: `${v} m/s`, toU: 'm/min', ans: `${o} m/min`, wrong: `${v * 3600} m/min`, why: '$N multiplied by 3600. 1 minute = 60 s, so multiply by 60 only.', work: [`${v} m/s = ${v} m in 1 s`, `In 1 minute (60 s): ${v} × 60 = ${o} m`, `= ${o} m/min`], v, o }; },
  mmin2kmj: r => { const v = 50 * r.i(1, 30), o = v * 60 / 1000; return { from: `${v} m/min`, toU: 'km/h', ans: `${pcN(o)} km/h`, wrong: `${v * 60} km/h`, why: '$N forgot to convert metres to kilometres (÷ 1000).', work: [`In 1 hour (60 minutes): ${v} × 60 = ${v * 60} m`, `${v * 60} m = ${v * 60} ÷ 1000 = ${pcN(o)} km`, `= ${pcN(o)} km/h`], v, o }; }
};
const PCTK = ['kmj2ms', 'ms2kmj', 'kmj2mmin', 'ms2mmin', 'mmin2kmj'];
const PCTOBJ = { kmj2ms: ['a car', 'a bus', 'a train', 'a motorcycle'], ms2kmj: ['a runner', 'a horse', 'a bicycle', 'a drone'], kmj2mmin: ['a pedestrian', 'a bicycle', 'a small boat'], ms2mmin: ['a runner', 'an escalator', 'a dog'], mmin2kmj: ['a pedestrian', 'a race walker', 'a remote-controlled car'] };
PC.tukarUnit = (r, k) => {
  const kind = k == null ? r.p(PCTK) : PCTK[k % PCTK.length], d = PCTUKAR[kind](r);
  return GEN_LQ('tukarUnit', Object.assign(d, { obj: r.p(PCTOBJ[kind]) }));
};
PC.masaMinit = r => {
  let v, tm, d; do { tm = r.p([10, 12, 15, 20, 30, 40, 45, 50]); v = r.i(6, 20) * 6; d = v * tm / 60; } while (!Number.isInteger(d) || d < 2);
  const sj = pcSubj(r, 'kmj'), g = pcGcd(tm, 60);
  const wr = pcIsDec(d, tm, 3) ? pcN(d / tm) : `${pcFr(d, tm)}`;
  return GEN_LQ('masaMinit', Object.assign({}, sj, { d, tm, wr, ans: `${v} km/h`, work: [`${tm} minutes = ${fr(tm, 60)} hour = ${pcFr(tm, 60)} hour`, `Speed = ${d} km ÷ ${pcFr(tm, 60)} hour`, `= ${d} × ${60 / g} ÷ ${tm / g}`, `= ${v} km/h`] }), { fig: pcTrip(['Start', 'Finish'], [{ d: `${d} km`, t: `${tm} minutes` }]) });
};
PC.lajuPurata = r => {
  let v1, v2, t1, t2, rs, d1, d2, D, T;
  do {
    v1 = r.p([40, 48, 50, 60, 64, 70, 72, 80, 90, 100]); v2 = r.p([40, 48, 50, 60, 64, 70, 72, 80, 90, 100]);
    t1 = r.p([45, 60, 75, 90, 105, 120, 150]); t2 = r.p([30, 45, 60, 75, 90, 120]); rs = r.p([15, 20, 30, 45]);
    d1 = v1 * t1 / 60; d2 = v2 * t2 / 60; D = d1 + d2; T = t1 + rs + t2;
  } while (!Number.isInteger(d1) || !Number.isInteger(d2) || !pcIsDec(D * 60, T, 1));
  const ob = pcObj(r, PCKEND), [A, B, C] = pcTowns(r, 3), avg = D * 60 / T, ans = `${pcN(avg)} km/h`;
  const work = [`Total distance = ${d1} + ${d2} = ${D} km`, `Total time = ${pcJM(t1)} + ${pcJM(rs)} + ${pcJM(t2)} = ${pcJM(T)}${T % 60 ? ` = ${pcJamX(T)} hours` : ''}`, 'Average speed = total distance ÷ total time', `= ${D} ÷ ${pcJamX(T)}`].concat(pcJamX(T).includes('class="fr"') ? [`= ${D} × 60 ÷ ${T}`] : []).concat([`= ${pcN(avg)} km/h`]);
  return GEN_LQ('lajuPurata', Object.assign({}, ob, { A, B, C, d1, d2, t1, t2, r: rs, D, ans, work }), { fig: pcTrip([A, B, C].map(pcHur), [{ d: `${d1} km`, t: pcJM(t1) }, { d: `${d2} km`, t: pcJM(t2) }], { 1: `rest ${pcJM(rs)}` }) });
};
PC.purataLaju = r => {
  let v1, v2, t1, t2, d1, d2, D, T;
  do {
    v1 = r.p([40, 50, 60, 70, 80, 90, 100, 110]); v2 = r.p([40, 50, 60, 70, 80, 90, 100, 110]);
    t1 = r.p([30, 45, 60, 90, 120, 150]); t2 = r.p([30, 45, 60, 90, 120]);
    d1 = v1 * t1 / 60; d2 = v2 * t2 / 60; D = d1 + d2; T = t1 + t2;
  } while (v1 === v2 || t1 === t2 || !Number.isInteger(d1) || !Number.isInteger(d2) || !pcIsDec(D * 60, T, 2) || D * 60 / T === (v1 + v2) / 2);
  const ob = pcObj(r, PCKEND), avg = D * 60 / T;
  const work = [`First distance = ${v1} × ${pcJamX(t1)} = ${d1} km`, `Second distance = ${v2} × ${pcJamX(t2)} = ${d2} km`, `Total distance = ${d1} + ${d2} = ${D} km`, `Total time = ${pcJamX(t1)} + ${pcJamX(t2)} = ${pcJamX(T)} hours`, `Average speed = ${D} ÷ ${pcJamX(T)} = ${pcN(avg)} km/h`];
  return GEN_LQ('purataLaju', Object.assign({}, ob, { v1, v2, t1, t2, D, avg, ans: `${pcN(avg)} km/h`, work }));
};
PC.grafJM = (r, k) => {
  const km = r.f() < .6, du = km ? 'km' : 'm', tu = km ? 'hours' : 'minutes', vu = km ? 'km/h' : 'm/min';
  let ys, t1, t2, t3, d1, d3, v1, v3, a3;
  do {
    ys = km ? r.p([20, 30, 40, 50]) : r.p([100, 200]);
    t1 = r.i(1, 3); t2 = t1 + 1; t3 = t2 + r.i(1, 3);
    d1 = ys * r.i(1, 4); d3 = d1 + ys * r.i(1, 3);
    v1 = d1 / t1; v3 = (d3 - d1) / (t3 - t2); a3 = d3 / t3;
  } while (!Number.isInteger(v1) || !Number.isInteger(v3) || !pcIsDec(d3, t3, 2) || v1 === v3 || d3 / ys > 7);
  const sj = km ? pcObj(r, PCKEND) : pcSubj(r, 'mmin');
  const ymax = Math.ceil(d3 / ys) * ys + ys;
  const fig = pcGraph({ xmax: t3 + 1, xstep: 1, ymax, ystep: ys, pts: [[0, 0], [t1, d1], [t2, d1], [t3, d3]], xl: `Time (${tu})`, yl: `Distance (${du})`, label: 'Distance-time graph' });
  const kk = k == null ? r.i(0, 3) : k % 4, d = Object.assign({}, sj, { t1, t2, t3, d1, d3, v3, a3, du, tu, vu, rest: t2 - t1 });
  const W = [
    { ans: `${v1} ${vu}`, work: [`In the first ${t1} ${tu}, distance = ${d1} ${du}.`].concat(pcWLaju(d1, du, t1, tu, v1, vu)) },
    { work: [`From ${t1} to ${t2} ${tu}, the distance stays at ${d1} ${du}.`, `A horizontal graph means ${sj.s} is stationary (stopped).`, `Stopping time = ${t2} − ${t1} = ${t2 - t1} ${tu}`] },
    { work: [`Total distance = ${d3} ${du}, total time = ${t3} ${tu} (including the stopping time).`, `Average speed = ${d3} ÷ ${t3}`, `= ${pcN(a3)} ${vu}`] },
    { work: [`Distance = ${d3} − ${d1} = ${d3 - d1} ${du}`, `Time = ${t3} − ${t2} = ${t3 - t2} ${tu}`, `Speed = ${d3 - d1} ÷ ${t3 - t2} = ${v3} ${vu}`] }
  ][kk];
  const v = QV.grafJM[kk](d);
  return { q: v.q, ans: v.ans || W.ans, work: W.work, fig };
};
PC.k91 = r => {
  let jm; do { const dur = r.p([90, 120, 135, 150, 165, 180, 210]), v = r.p([54, 72, 90, 108]), dep = r.i(84, 114) * 5; jm = { dur, v, dep, D: v * dur / 60 }; } while (!Number.isInteger(jm.D) || jm.dep + jm.dur >= 17 * 60);
  [jm.A, jm.B] = pcTowns(r, 2); jm.kend = r.p(['bus', 'train']);
  let rt; do { const t1 = r.i(1, 4), t2 = r.i(1, 5), v1 = r.p([40, 50, 60, 70, 80, 90, 100, 120]), D = v1 * t1; rt = { t1, t2, v1, D, v2: D / t2, avg: 2 * D / (t1 + t2) }; } while (rt.t1 === rt.t2 || !Number.isInteger(rt.v2) || rt.v2 < 30 || rt.v2 > 120 || !pcIsDec(2 * rt.D, rt.t1 + rt.t2, 2));
  [rt.A, rt.B] = pcTowns(r, 2); rt.N = vnama();
  let tg; do { const V = r.p([50, 60, 70, 80, 90]), T = r.p([120, 150, 180, 210, 240, 300]), t1 = r.p([30, 60, 90, 120]), v1 = r.p([40, 50, 60, 70, 80, 90, 100]); tg = { V, T, t1, D: V * T / 60, d1: v1 * t1 / 60 }; tg.v2 = (tg.D - tg.d1) * 60 / (T - t1); } while (tg.t1 > tg.T - 60 || !Number.isInteger(tg.D) || !Number.isInteger(tg.d1) || tg.d1 >= tg.D || !pcIsDec((tg.D - tg.d1) * 60, tg.T - tg.t1, 2) || tg.v2 > 120 || tg.v2 < 20);
  let ch; do { const vc = r.p([20, 25, 30]), t = r.i(3, 8), kh = 18 * r.i(2, 4); ch = { vc, t, d: vc * t, kh, vk: kh * 5 / 18 }; } while (ch.vc === ch.vk);
  return GEN_LQ('k91', { jm, rt, tg, ch });
};

/* ---------- 9.2 ---------- */
PC.pecutanKira = r => {
  const ob = pcObj(r, PCGERAK); let a, t, u, v; do { a = r.i(1, 6); t = r.i(2, 10); u = r.f() < .3 ? 0 : r.i(1, 15); v = u + a * t; } while (v > 40);
  return GEN_LQ('pecutanKira', Object.assign({}, ob, { u, v, t, a, ans: `${a} m/s²`, work: pcWPec(u, v, t) }), { fig: pcGauges(u, v, `${t} s`) });
};
PC.nyahpecutan = r => {
  const ob = pcObj(r, PCKEND); let a, t, u, v; do { a = r.i(1, 6); t = r.i(2, 8); v = r.f() < .35 ? 0 : r.i(1, 10); u = v + a * t; } while (u > 35);
  return GEN_LQ('nyahpecutan', Object.assign({}, ob, { u, v, t, a, ans: `Deceleration ${a} m/s² (acceleration = −${a} m/s²)`, work: pcWPec(u, v, t).concat(['A negative value shows a deceleration.']) }), { fig: pcGauges(u, v, `${t} s`) });
};
const PCJENIS = { pos: ['Acceleration', 'increases'], neg: ['Deceleration', 'decreases'], zero: ['Zero acceleration', 'does not change'] };
PC.jenisP = (r, k) => {
  const kind = k == null ? r.p(['pos', 'neg', 'zero']) : ['pos', 'neg', 'zero'][k % 3], ob = pcObj(r, PCGERAK);
  const a = kind === 'zero' ? 0 : r.i(1, 4) * (kind === 'pos' ? 1 : -1), u = kind === 'neg' ? r.i(-a * 4 + 1, 20) : kind === 'zero' ? r.i(3, 15) : r.i(0, 10);
  const vs = [0, 1, 2, 3, 4].map(i => u + a * i), v = vs[4];
  const J = PCJENIS[kind], ans = kind === 'pos' ? `Acceleration, ${a} m/s²` : kind === 'neg' ? `Deceleration, acceleration = −${-a} m/s²` : 'Zero acceleration (uniform speed), 0 m/s²';
  const desc = kind === 'zero' ? `stays at ${u} m/s for 4 s` : `${J[1]} from ${u} m/s to ${v} m/s in 4 s`;
  const claim = kind === 'pos' ? 'Deceleration' : kind === 'neg' ? 'Acceleration' : 'Deceleration';
  const work = [`The speed ${J[1]}${kind === 'zero' ? '' : ` by ${Math.abs(a)} m/s every second`}.`, `Acceleration = (${v} − ${u}) ÷ 4 = ${pcN(a)} m/s²`, kind === 'pos' ? 'Positive acceleration: the speed increases.' : kind === 'neg' ? 'A negative acceleration is a deceleration: the speed decreases.' : 'Zero acceleration: the object moves at a uniform speed.'];
  const vv = vq('jenisP', Object.assign({}, ob, { desc, claim, ans, work }));
  return { q: vv.q, ans: vv.ans, work: vv.work, fig: pcTable([['Time (s)', 0, 1, 2, 3, 4], ['Speed (m/s)'].concat(vs)], 'am') };
};
PC.unitKmjs = r => {
  const ob = pcObj(r, PCKEND), a = r.i(2, 15), t = r.i(2, 10), u = r.f() < .4 ? 0 : 10 * r.i(1, 4), v = u + a * t;
  if (v > 160) return PC.unitKmjs(r);
  return GEN_LQ('unitKmjs', Object.assign({}, ob, { u, v, t, ans: `${a} km/h per s`, work: pcWPec(u, v, t, 'km/h', 's', 'km/h per s') }), { fig: pcGauges(u, v, `${t} s`, 'km/h') });
};
const PCBS = [
  ['Acceleration is the rate of change of speed over time.', true, 'Acceleration = change in speed ÷ time.'],
  ['The unit of acceleration is m/s.', false, 'm/s is a unit of speed. The unit of acceleration is m/s² or km/h².'],
  ['An object moving at a uniform speed has zero acceleration.', true, 'The speed does not change, so the change in speed = 0 and the acceleration = 0.'],
  ['Deceleration happens when the speed of an object increases.', false, 'Deceleration happens when the speed decreases.'],
  ['A negative acceleration shows a deceleration.', true, 'If the final speed is less than the initial speed, the acceleration is negative, that is a deceleration.'],
  ['Acceleration = (initial speed − final speed) ÷ time.', false, 'The correct formula: acceleration = (final speed − initial speed) ÷ time.'],
  ['An acceleration of 3 m/s² means the speed of the object increases by 3 m/s every second.', true, 'm/s² = change in speed (m/s) for every second.'],
  ['If the speed of a car decreases by 2 m/s every second, its acceleration is 2 m/s².', false, 'The speed decreases, so acceleration = −2 m/s² (deceleration 2 m/s²).'],
  ['A stationary car has a speed of 0 m/s and an acceleration of 0 m/s².', true, 'Stationary means not moving; the speed does not change, so the acceleration is also zero.']
];
PC.bs = (r, k) => { const [st, ok, why] = k == null ? r.p(PCBS) : PCBS[k % PCBS.length]; return GEN_LQ('bs', { st, ok, work: [why] }); };
PC.lajuAkhir = (r, k) => {
  const dec = k == null ? r.f() < .5 : k % 2 === 1, ob = pcObj(r, PCGERAK);
  let u, a, t, v; do { a = r.i(1, 5); t = r.i(2, 8); u = r.i(dec ? 10 : 1, 30); v = dec ? u - a * t : u + a * t; } while (v < 0 || v > 40 || (dec && v === 0 && r.f() < .5));
  const sa = dec ? -a : a;
  return GEN_LQ('lajuAkhir', Object.assign({}, ob, { u, a, t, dec, sa, ans: `${v} m/s`, work: ['Acceleration = (final speed − initial speed) ÷ time', `${pcN(sa)} = (v − ${u}) ÷ ${t}`, `v − ${u} = ${pcN(sa)} × ${t} = ${pcN(sa * t)}`, `v = ${u} ${dec ? '−' : '+'} ${a * t} = ${v} m/s`] }), { fig: pcGauges(u, v, `${t} s`).replace(`>${v} m/s<`, '>? m/s<') });
};
PC.masaP = (r, k) => {
  const dec = k == null ? r.f() < .5 : k % 2 === 1, ob = pcObj(r, dec ? PCKEND : PCGERAK);
  let u, a, t, v; do { a = r.i(1, 6); t = r.i(2, 10); if (dec) { v = r.f() < .5 ? 0 : r.i(1, 8); u = v + a * t; } else { u = r.i(1, 12); v = u + a * t; } } while (u > 40 || v > 40);
  const sa = dec ? -a : a;
  const ph = dec ? (v === 0 ? `brakes from ${u} m/s until it stops with a uniform deceleration of ${a} m/s²` : `slows down from ${u} m/s to ${v} m/s with a uniform deceleration of ${a} m/s²`) : `accelerates from ${u} m/s to ${v} m/s with a uniform acceleration of ${a} m/s²`;
  return GEN_LQ('masaP', Object.assign({}, ob, { u, v, a, sa, ph, ans: `${t} s`, work: ['Acceleration = (final speed − initial speed) ÷ time', 'Time = (final speed − initial speed) ÷ acceleration', `= (${v} − ${u}) ÷ ${pcP(sa)}`, `= ${pcN(v - u)} ÷ ${pcP(sa)}`, `= ${t} s`] }), { fig: pcGauges(u, v, '? s') });
};
PC.tukarMs2 = r => {
  let a, t; do { a = r.i(1, 5); t = r.i(2, 12); } while ((a * t) % 5 || a * t > 30);
  const dms = a * t, dv = dms * 18 / 5, u = 18 * r.i(0, 4), v = u + dv, ob = pcObj(r, PCKEND);
  return GEN_LQ('tukarMs2', Object.assign({}, ob, { u, v, t, dv, ans: `${a} m/s²`, work: [`Change in speed = ${v} − ${u} = ${dv} km/h`, `${dv} km/h = ${dv} × 1000 m ÷ 3600 s = ${dms} m/s`, `Acceleration = ${dms} m/s ÷ ${t} s = ${a} m/s²`] }));
};
PC.tukarKmj2 = r => {
  const tm = r.p([1, 2, 3, 4, 5, 6, 10, 12, 15]), dvv = 10 * r.i(1, 6), dec = r.f() < .3, ob = pcObj(r, PCKEND);
  const u = dec ? dvv + 10 * r.i(1, 5) : 10 * r.i(0, 5), v = dec ? u - dvv : u + dvv, acc = (v - u) * 60 / tm;
  return GEN_LQ('tukarKmj2', Object.assign({}, ob, { u, v, tm, ans: dec ? `${pcN(acc)} km/h² (deceleration ${pcN(-acc)} km/h²)` : `${pcN(acc)} km/h²`, work: [`Change in speed = ${v} − ${u} = ${pcN(v - u)} km/h`, `${tm} minutes = ${fr(tm, 60)} hour = ${pcFr(tm, 60)} hour`, `Acceleration = ${pcN(v - u)} ÷ ${pcFr(tm, 60)}`, `= ${pcN(v - u)} × 60 ÷ ${tm}`, `= ${pcN(acc)} km/h²`] }));
};
PC.grafLM = (r, k) => {
  let ys, u0, V, t1, t2, t3, xs;
  do {
    xs = r.p([1, 2, 5]); ys = r.p([2, 4, 5, 10]);
    V = ys * r.i(2, 5); u0 = r.f() < .5 ? 0 : ys * r.i(1, 2);
    t1 = xs * r.i(1, 3); t2 = t1 + xs * r.i(1, 3); t3 = t2 + xs * r.i(1, 3);
  } while (V > 30 || u0 >= V || (V - u0) % t1 || V % (t3 - t2) || t3 / xs > 8);
  const ob = pcObj(r, PCGERAK), a1 = (V - u0) / t1, a3 = V / (t3 - t2);
  const fig = pcGraph({ xmax: t3 + xs, xstep: xs, ymax: V + ys, ystep: ys, pts: [[0, u0], [t1, V], [t2, V], [t3, 0]], xl: 'Time (s)', yl: 'Speed (m/s)', c: 'am', label: 'Speed-time graph' });
  const kk = k == null ? r.i(0, 3) : k % 4, d = Object.assign({}, ob, { t1, t2, t3, V, a3 });
  const W = [
    { ans: `${a1} m/s²`, work: pcWPec(u0, V, t1) },
    { work: pcWPec(V, 0, t3 - t2).concat([`Negative acceleration, so deceleration = ${a3} m/s².`]) },
    { work: [`The graph is horizontal from t = ${t1} s to t = ${t2} s: the speed stays at ${V} m/s.`, `Period = ${t2} − ${t1} = ${t2 - t1} s`, 'The speed does not change, so acceleration = 0 m/s².'] },
    { work: [`A horizontal speed-time graph means the speed does not change (${V} m/s), not stationary.`, 'An object is stationary only if speed = 0 m/s (the graph is on the time axis).'] }
  ][kk];
  const v = QV.grafLM[kk](d);
  return { q: v.q, ans: v.ans || W.ans, work: W.work, fig };
};
PC.k92 = r => {
  let st; do { const V = r.i(2, 6) * 5, t1 = r.i(2, 10), t2 = r.i(5, 20), t3 = r.i(2, 8); st = { V, t1, t2, t3 }; } while (st.V % st.t1 || st.V % st.t3);
  let km; do { const t = r.i(4, 12), a = r.i(1, 3), u = 18 * r.i(1, 4); km = { t, u, dms: a * t, v: u + a * t * 3.6 }; } while (km.dms % 5);
  km.v = Math.round(km.v);
  let br; do { const a = r.i(2, 6), ts = r.i(3, 9); br = { a, u: a * ts, t1: r.i(1, ts - 1) }; } while (br.u > 40);
  let cp; do { const v1 = 10 * r.i(6, 12), t1 = r.i(4, 12), v2 = 10 * r.i(6, 12), t2 = r.i(4, 12); cp = { v1, t1, v2, t2, a1: v1 / t1, a2: v2 / t2 }; } while (cp.a1 === cp.a2 || !pcIsDec(cp.v1, cp.t1, 2) || !pcIsDec(cp.v2, cp.t2, 2));
  const v = vq('k92', { st, km, br, cp });
  const fig = v.q.startsWith('The speed-time graph') ? pcGraph({ xmax: st.t1 + st.t2 + st.t3 + 2, xstep: st.t1 + st.t2 + st.t3 > 16 ? 2 : 1, ymax: st.V + 5, ystep: 5, pts: [[0, 0], [st.t1, st.V], [st.t1 + st.t2, st.V], [st.t1 + st.t2 + st.t3, 0]], xl: 'Time (s)', yl: 'Speed (m/s)', c: 'am', label: 'Speed-time graph' }) : '';
  return Object.assign({ q: v.q, ans: v.ans, work: v.work }, fig ? { fig } : {});
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '9.1': {
    m: [() => PC.lajuKira(pcRG), () => PC.lajuKira(pcRG), () => PC.jarakKira(pcRG), () => PC.masaKira(pcRG), () => PC.seragam(pcRG), () => PC.tukarUnit(pcRG), () => PC.masaMinit(pcRG)],
    s: [() => PC.lajuPurata(pcRG), () => PC.lajuPurata(pcRG), () => PC.purataLaju(pcRG), () => PC.grafJM(pcRG)],
    k: [() => PC.k91(pcRG)]
  },
  '9.2': {
    m: [() => PC.pecutanKira(pcRG), () => PC.pecutanKira(pcRG), () => PC.nyahpecutan(pcRG), () => PC.jenisP(pcRG), () => PC.unitKmjs(pcRG), () => PC.bs(pcRG)],
    s: [() => PC.lajuAkhir(pcRG), () => PC.masaP(pcRG), () => PC.tukarMs2(pcRG), () => PC.tukarKmj2(pcRG), () => PC.grafLM(pcRG)],
    k: [() => PC.k92(pcRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 9.1
WG.lajuKira = i => PC.lajuKira(pcRW, ['ms', 'kmj', 'mmin'][i % 3]);
WG.jarakKira = i => PC.jarakKira(pcRW, ['kmj', 'ms', 'mmin'][i % 3]);
WG.masaKira = i => PC.masaKira(pcRW, ['kmj', 'ms', 'mmin', 'kmj'][i % 4]);
WG.seragam = i => PC.seragam(pcRW, i);
WG.tukarUnit = i => PC.tukarUnit(pcRW, i);
WG.masaMinit = () => PC.masaMinit(pcRW);
WG.lajuPurata = () => PC.lajuPurata(pcRW);
WG.purataLaju = () => PC.purataLaju(pcRW);
WG.grafJM = i => PC.grafJM(pcRW, i);
WG.k91 = () => PC.k91(pcRW);
// 9.2
WG.pecutanKira = () => PC.pecutanKira(pcRW);
WG.nyahpecutan = () => PC.nyahpecutan(pcRW);
WG.jenisP = i => PC.jenisP(pcRW, i);
WG.unitKmjs = () => PC.unitKmjs(pcRW);
WG.bs = i => PC.bs(pcRW, i * 3 + wri(0, 2));
WG.lajuAkhir = i => PC.lajuAkhir(pcRW, i);
WG.masaP = i => PC.masaP(pcRW, i);
WG.tukarMs2 = () => PC.tukarMs2(pcRW);
WG.tukarKmj2 = () => PC.tukarKmj2(pcRW);
WG.grafLM = i => PC.grafLM(pcRW, i);
WG.k92 = () => PC.k92(pcRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '9.1': [['m', 'lajuKira', 4], ['m', 'jarakKira', 3], ['m', 'masaKira', 3], ['m', 'seragam', 3], ['m', 'tukarUnit', 3], ['m', 'masaMinit', 2], ['s', 'lajuPurata', 3], ['s', 'purataLaju', 2], ['s', 'grafJM', 4], ['k', 'k91', 3]],
  '9.2': [['m', 'pecutanKira', 5], ['m', 'nyahpecutan', 4], ['m', 'jenisP', 3], ['m', 'unitKmjs', 3], ['m', 'bs', 3], ['s', 'lajuAkhir', 2], ['s', 'masaP', 2], ['s', 'tukarMs2', 1], ['s', 'tukarKmj2', 1], ['s', 'grafLM', 3], ['k', 'k92', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// pilihan nombor + unit: jawapan + calon kesilapan biasa (unik, positif)
function pcOpts(ans, cands, f, allowNeg) {
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!isFinite(c) || (!allowNeg && c <= 0) || Math.abs(Math.round(c * 100) - c * 100) > 1e-6) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  const st = Math.abs(ans) >= 20 ? Math.max(1, Math.round(Math.abs(ans) / 10)) : 1;
  for (let k = 1; w.length < 3 && k < 80; k++) { const vv = ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * st; if (!allowNeg && vv <= 0) continue; const s = f(vv); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function pcOptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const pcMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const pcFU = u => x => pcU(x, u);
const CQGEN = {
  laju: [
    () => {
      const kind = pick(['ms', 'kmj']), U = PCUNIT[kind], v = kind === 'ms' ? ri(2, 12) : pick([40, 50, 60, 70, 80, 90]), t = kind === 'ms' ? ri(3, 12) : ri(2, 5), d = v * t;
      return pcMcq(`A distance of ${d} ${U.du} is travelled in ${t} ${U.tu}. What is the speed?`, pcTrip(['Start', 'Finish'], [{ d: `${d} ${U.du}`, t: `${t} ${U.tu}` }]), pcOpts(v, [d * t, v + t, d - t, v * 2], pcFU(U.vu)));
    },
    () => {
      let v, tm; do { v = pick([40, 48, 60, 64, 72, 80, 90, 100]); tm = pick([30, 45, 90, 150, 75]); } while ((v * tm) % 60);
      const d = v * tm / 60, h = Math.floor(tm / 60), mm = tm % 60;
      if (Math.random() < .5) return pcMcq(`A car moves at ${v} km/h for ${pcJM(tm)}. What is the distance travelled?`, pcTrip(['Start', 'Finish'], [{ d: '? km', t: pcJM(tm) }]), pcOpts(d, [v * (h + mm / 100), v * tm, v + tm, d + v / 2], pcFU('km')));
      const o = pcOptsT(pcJM(tm), [pcJM(tm + 15), pcJM(Math.max(15, tm - 15)), pcJM(tm + 60), pcJM(tm + 30), pcJM(tm * 2)]);
      return pcMcq(`A bus travels ${d} km at a uniform speed of ${v} km/h. What is the time taken?`, pcTrip(['Start', 'Finish'], [{ d: `${d} km`, t: '? hours' }]), o);
    },
    () => {
      let v, tm, d; do { tm = pick([10, 12, 15, 20, 30, 40, 45]); v = ri(6, 20) * 6; d = v * tm / 60; } while (!Number.isInteger(d) || d < 2);
      return pcMcq(`A motorcycle travels ${d} km in ${tm} minutes. What is its speed in km/h?`, pcTrip(['Start', 'Finish'], [{ d: `${d} km`, t: `${tm} minutes` }]), pcOpts(v, [d * tm, v / 2, v * 2, d * 6, v + 10], pcFU('km/h')));
    }
  ],
  purata: [
    () => {
      let d1, d2, t1, t2; do { t1 = ri(1, 3); t2 = ri(1, 3); d1 = t1 * pick([40, 50, 60, 70, 80]); d2 = t2 * pick([40, 50, 60, 70, 80, 90]); } while (!pcIsDec(d1 + d2, t1 + t2, 1));
      const D = d1 + d2, T = t1 + t2;
      return pcMcq(`A car travels ${d1} km in ${t1} hours, then ${d2} km in ${t2} hours. What is the average speed of the car?`, pcTrip(['A', 'B', 'C'], [{ d: `${d1} km`, t: `${t1} hours` }, { d: `${d2} km`, t: `${t2} hours` }]), pcOpts(D / T, [(d1 / t1 + d2 / t2) / 2, D, D / t1, D / T + 10, (d1 + d2) / 2], pcFU('km/h')));
    },
    () => {
      let d1, d2, t1, t2, rs; do { t1 = pick([60, 90, 120]); t2 = pick([60, 90, 120]); rs = pick([30, 60]); d1 = t1 / 60 * pick([40, 60, 80]); d2 = t2 / 60 * pick([40, 60, 80, 100]); } while (!Number.isInteger(d1) || !Number.isInteger(d2) || !pcIsDec((d1 + d2) * 60, t1 + t2 + rs, 1) || !pcIsDec((d1 + d2) * 60, t1 + t2, 1));
      const D = d1 + d2, T = t1 + t2 + rs;
      return pcMcq(`A bus travels ${d1} km in ${pcJM(t1)}, stops for ${pcJM(rs)}, then travels ${d2} km in ${pcJM(t2)}. What is the average speed of the bus?`, pcTrip(['A', 'B', 'C'], [{ d: `${d1} km`, t: pcJM(t1) }, { d: `${d2} km`, t: pcJM(t2) }], { 1: `rest ${pcJM(rs)}` }), pcOpts(D * 60 / T, [D * 60 / (t1 + t2), D / T, D * 60 / T + 5, D * 60 / T - 5], pcFU('km/h')));
    },
    () => { const q = PC.grafJM(pcRG, pick([0, 2, 3])), n = parseFloat(q.ans.replace('−', '-')), u = q.ans.split(' ').slice(1).join(' '); return pcMcq(q.q.replace('The distance-time graph below', 'This distance-time graph').replace('below', 'this'), q.fig, pcOpts(n, [n * 2, n / 2, n + 10, n - 10], pcFU(u))); }
  ],
  unit: [
    () => { const k = ri(1, 7), v = 18 * k; return pcMcq(`Convert ${v} km/h to m/s.`, pcTrip(['0 hours', '1 hour'], [{ d: `${v} km`, t: '1 hour' }]), pcOpts(5 * k, [v * 3.6, 5 * k + 5, v / 10, 10 * k, 18 * k / 5], pcFU('m/s'))); },
    () => { const v = ri(2, 25); return pcMcq(`Convert ${v} m/s to km/h.`, pcTrip(['0 s', '1 s'], [{ d: `${v} m`, t: '1 second' }]), pcOpts(v * 3.6, [v * 60, v * 36, v * 3.6 + 3.6, v * 3.6 - 3.6, v / 3.6], pcFU('km/h'))); },
    () => {
      if (Math.random() < .5) { const v = ri(2, 15); return pcMcq(`${v} m/s = ? m/min`, pcTrip(['0 s', '60 s'], [{ d: '? m', t: '1 minute' }]), pcOpts(v * 60, [v * 3600, v * 6, v * 100, v * 60 + 60], pcFU('m/min'))); }
      let a, t; do { a = ri(1, 4); t = ri(2, 10); } while ((a * t) % 5); const dv = a * t * 3.6;
      return pcMcq(`The speed increases by ${pcN(dv)} km/h in ${t} s. What is the acceleration in m/s²?`, pcGauges(0, dv, `${t} s`, 'km/h'), pcOpts(a, [dv / t, a * 3.6, a + 1, a * t], pcFU('m/s²')));
    }
  ],
  pecutan: [
    () => { const a = ri(1, 6), t = ri(2, 8), u = ri(0, 10), v = u + a * t; return pcMcq(`The speed increases from ${u} m/s to ${v} m/s in ${t} s. What is the acceleration?`, pcGauges(u, v, `${t} s`), pcOpts(a, [v - u, v / t, (u + v) / t, a + 2, t], pcFU('m/s²'))); },
    () => {
      if (Math.random() < .5) { const a = ri(1, 5), t = ri(2, 6), v = ri(0, 8), u = v + a * t; return pcMcq(`A car brakes. Its speed decreases from ${u} m/s to ${v} m/s in ${t} s. What is the acceleration?`, pcGauges(u, v, `${t} s`), pcOpts(-a, [a, -(u - v), -(u + v) / t, -a - 1, -a + 1 || -2], pcFU('m/s²'), true)); }
      const kind = pick(['pos', 'neg', 'zero']), u = ri(5, 15), v = kind === 'pos' ? u + ri(3, 10) : kind === 'neg' ? u - ri(3, 5) : u;
      return pcMcq(`The speed of an object changes from ${u} m/s to ${v} m/s. The object experiences …`, pcGauges(u, v, '4 s'), pcOptsT({ pos: 'Acceleration', neg: 'Deceleration', zero: 'Zero acceleration' }[kind], ['Acceleration', 'Deceleration', 'Zero acceleration', 'Stationary']));
    },
    () => {
      if (Math.random() < .5) { const a = ri(1, 5), t = ri(2, 8), u = ri(0, 15), v = u + a * t; return pcMcq(`Initial speed ${u} m/s, acceleration ${a} m/s², time ${t} s. What is the final speed?`, pcGauges(u, v, `${t} s`).replace(`>${v} m/s<`, '>? m/s<'), pcOpts(v, [u + a, a * t, u * a * t, v + a], pcFU('m/s'))); }
      const a = ri(2, 15), t = ri(2, 8), v = a * t;
      return pcMcq(`A car accelerates from a stationary state to ${v} km/h in ${t} s. What is its acceleration?`, pcGauges(0, v, `${t} s`, 'km/h'), pcOpts(a, [v, v * t, a + 2, a * 2], pcFU('km/h per s')));
    }
  ]
};
const CQT = { laju: 'Speed, distance & time', purata: 'Average speed', unit: 'Converting units', pecutan: 'Acceleration & deceleration' };
function pcCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.laju;
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['laju', 'laju', 'unit', 'pecutan', 'purata'] : Object.keys(CQT);
  return pcCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return pcCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
