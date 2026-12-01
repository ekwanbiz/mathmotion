'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py circmotion; jangan sunting dengan tangan. */
/* =================== CIRCMOTION · SOALAN BAB 5 BULATAN (Tingkatan 2) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "bl" / "BL" supaya tidak bertembung dengan teras.

/* =================== pembantu nombor & π =================== */
const bn = x => String(Math.round(x * 1e4) / 1e4);                       // nombor tepat (≤ 4 t.p.)
const b2 = x => (Math.round(x * 100 + 1e-7) / 100).toFixed(2);            // bundar 2 tempat perpuluhan
const blDp2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;        // ≤ 2 tempat perpuluhan?
const blPiV = pi => (pi === 7 ? 22 / 7 : 3.142);
const blPiS = pi => (pi === 7 ? fr(22, 7) : '3.142');
const blPiQ = pi => (pi === 7 ? ('Use π = ' + fr(22, 7) + '.') : 'Use π = 3.142 and give the answer correct to two decimal places.');
const blAns = (pi, x, u) => `${pi === 7 ? bn(x) : b2(x)} ${u}`;
const blRes = (pi, x, u) => {
  if (pi === 7) return `= ${bn(x)} ${u}`;
  const r = b2(x), raw = bn(x);
  return Math.abs(+raw - +r) < 1e-9 ? `= ${r} ${u}` : `= ${raw} ≈ ${r} ${u} (2 decimal places)`;
};
// rawak: RG untuk Latihan Kelas / games, RW (berbenih) untuk Lembaran Kerja
const RG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const RW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const blShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const blDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);

/* =================== rajah bulatan (SVG, warna tema) =================== */
const BLR = 100;
const blP = (a, r = BLR) => [+(r * Math.cos(a * Math.PI / 180)).toFixed(2), +(-r * Math.sin(a * Math.PI / 180)).toFixed(2)];
const blAdd = (p, q) => [+(p[0] + q[0]).toFixed(2), +(p[1] + q[1]).toFixed(2)];
const blRot = (p, d) => { const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return [+(p[0] * c - p[1] * s).toFixed(2), +(p[0] * s + p[1] * c).toFixed(2)]; };
const blXY = p => `${p[0]} ${p[1]}`;
const blSvg = (inner, label, vb = '-150 -140 300 280') => `<svg viewBox="${vb}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${inner}</svg>`;
const blCirc = (c = 'mu', w = 3, r = BLR) => `<circle cx="0" cy="0" r="${r}" style="fill:none;stroke:var(--${c})" stroke-width="${w}"/>`;
const blTxt = (p, t, c = 'tx', sz = 18) => `<text x="${p[0]}" y="${p[1]}" style="fill:var(--${c})" font-size="${sz}" font-weight="700" font-family="Space Grotesk, sans-serif" text-anchor="middle" dominant-baseline="central">${t}</text>`;
const blDot = (p, c = 'tx', r = 4.5) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" style="fill:var(--${c})"/>`;
const blLn = (p, q, c = 'tx', w = 3, dash) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" style="stroke:var(--${c})" stroke-width="${w}" stroke-linecap="round"${dash ? ' stroke-dasharray="7 6"' : ''}/>`;
const blArcA = (a1, a2, r = BLR) => { const e = blP(a2, r), sp = ((a2 - a1) % 360 + 360) % 360; return `A${r} ${r} 0 ${sp > 180 ? 1 : 0} 0 ${blXY(e)}`; };
const blFill = (c, op = .28, w = 3) => `style="fill:var(--${c});fill-opacity:${op};stroke:var(--${c})" stroke-width="${w}" stroke-linejoin="round"`;
const blO = (p = [-14, -14]) => blDot([0, 0]) + blTxt(p, 'O', 'tx', 18);

/* ---------- 5.1 bahagian bulatan ---------- */
const BLBAH = {
  pusat: ['Centre', 'Radius', ['The fixed point in the middle of a circle is the <b>centre</b>.', 'All points on the circumference are equidistant from the centre.']],
  jejari: ['Radius', 'Diameter', ['A straight line from the centre to a point on the circumference is a <b>radius</b>.']],
  diameter: ['Diameter', 'Radius', ['A chord that passes through the centre of the circle is a <b>diameter</b>.', 'Diameter = 2 × radius.']],
  perentas: ['Chord', 'Diameter', ['A straight line that joins two points on the circumference is a <b>chord</b>.', 'This chord does not pass through the centre, so it is not a diameter.']],
  lkMin: ['Minor arc', 'Major arc', ['Part of the circumference is an <b>arc</b>.', 'This arc is shorter than half of the circumference: <b>minor arc</b>.']],
  lkMaj: ['Major arc', 'Minor arc', ['Part of the circumference is an <b>arc</b>.', 'This arc is longer than half of the circumference: <b>major arc</b>.']],
  skMin: ['Minor sector', 'Minor segment', ['The region enclosed by two radii and an arc is a <b>sector</b>.', 'This sector is smaller than half of the circle: <b>minor sector</b>.']],
  skMaj: ['Major sector', 'Minor sector', ['The region enclosed by two radii and an arc is a <b>sector</b>.', 'This sector is larger than half of the circle: <b>major sector</b>.']],
  tbMin: ['Minor segment', 'Minor sector', ['The region enclosed by a chord and an arc is a <b>segment</b>.', 'This segment is smaller than half of the circle: <b>minor segment</b>.']],
  tbMaj: ['Major segment', 'Minor segment', ['The region enclosed by a chord and an arc is a <b>segment</b>.', 'This segment is larger than half of the circle: <b>major segment</b>.']],
  lilitan: ['Circumference', 'Diameter', ['The boundary (perimeter) of a circle is the <b>circumference</b>.']]
};
const BLBAHK = Object.keys(BLBAH);
function blBahFig(part, lab, rot, r) {
  const lb = p => blTxt(p, lab, 'pa', 26), op = blP(rot + 180, 18);
  let s = blCirc('mu', 3);
  if (part === 'pusat') return blSvg(s + blDot([0, 0], 'pa', 6) + lb(blP(rot, 24)), 'Circle with one labelled point');
  if (part === 'jejari') { const e = blP(rot); s += blLn([0, 0], e, 'pa', 5) + blDot(e, 'pa') + lb(blAdd(blP(rot, 52), blP(rot + 90, 20))) + blO(op); }
  if (part === 'diameter') { const e = blP(rot), f = blP(rot + 180); s += blLn(f, e, 'pa', 5) + blDot(e, 'pa') + blDot(f, 'pa') + lb(blAdd(blP(rot, 52), blP(rot + 90, 20))) + blO(blP(rot - 90, 18)); }
  if (part === 'perentas') { const sp = r.i(100, 130), e = blP(rot - sp / 2), f = blP(rot + sp / 2); s += blLn(e, f, 'pa', 5) + blDot(e, 'pa') + blDot(f, 'pa') + lb(blP(rot, 100 * Math.cos(sp / 2 * Math.PI / 180) - 20)) + blO(op); }
  if (part === 'lkMin' || part === 'lkMaj') {
    const sp = part === 'lkMin' ? r.i(90, 140) : r.i(220, 260), a1 = rot - sp / 2, a2 = rot + sp / 2;
    s += `<path d="M${blXY(blP(a1))} ${blArcA(a1, a2)}" style="fill:none;stroke:var(--pa)" stroke-width="8" stroke-linecap="round"/>` + blDot(blP(a1), 'tx') + blDot(blP(a2), 'tx') + lb(blP(rot, 124)) + blO(op);
  }
  if (part === 'skMin' || part === 'skMaj') {
    const sp = part === 'skMin' ? r.i(70, 120) : r.i(230, 290), a1 = rot - sp / 2, a2 = rot + sp / 2;
    s += `<path d="M0 0 L${blXY(blP(a1))} ${blArcA(a1, a2)} Z" ${blFill('pa')}/>` + lb(blP(rot, 58)) + blO(op);
  }
  if (part === 'tbMin' || part === 'tbMaj') {
    const sp = part === 'tbMin' ? r.i(120, 150) : r.i(220, 250), a1 = rot - sp / 2, a2 = rot + sp / 2;
    s += `<path d="M${blXY(blP(a1))} ${blArcA(a1, a2)} Z" ${blFill('pa')}/>` + lb(blP(rot, part === 'tbMin' ? (100 + 100 * Math.cos(sp / 2 * Math.PI / 180)) / 2 : 58)) + blO(op);
  }
  if (part === 'lilitan') s = blCirc('pa', 7) + lb(blP(rot, 124)) + blO(op);
  return blSvg(s, 'Circle with one labelled part');
}
// rajah garis: diameter, perentas dan jejari berlabel huruf
function blGarisFig(rot, L) {
  const [A, B, C, D, E] = L, pA = blP(rot), pB = blP(rot + 180), pC = blP(rot + 40), pD = blP(rot + 140), pE = blP(rot + 250);
  const lab = (a, t) => blTxt(blP(a, 120), t, 'tx', 20);
  let s = blCirc('mu', 3) + blLn(pA, pB, 'tr', 4) + blLn(pC, pD, 'gr', 4) + blLn([0, 0], pE, 'pu', 4);
  s += [pA, pB, pC, pD, pE].map(p => blDot(p)).join('') + lab(rot, A) + lab(rot + 180, B) + lab(rot + 40, C) + lab(rot + 140, D) + lab(rot + 250, E) + blO(blP(rot + 300, 20));
  return blSvg(s, 'Circle with centre O and some straight lines');
}
// sektor: th darjah berpusat pada arah mid
function blSekFig(th, mid, o = {}) {
  const a1 = mid - th / 2, a2 = mid + th / 2, A = blP(a1), B = blP(a2);
  let s = blCirc('mu', 2.5);
  s += `<path d="M0 0 L${blXY(A)} ${blArcA(a1, a2)} Z" ${blFill(o.c || 'tr', .25)}/>`;
  if (o.arc) s += `<path d="M${blXY(A)} ${blArcA(a1, a2)}" style="fill:none;stroke:var(--pa)" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M${blXY(blP(a1, 22))} ${blArcA(a1, a2, 22)}" style="fill:none;stroke:var(--am)" stroke-width="2.5"/>`;
  if (o.th) s += blTxt(blP(mid, th < 70 ? 46 : 40), o.th, 'am', 17);
  if (o.jl) s += blTxt(blAdd(blP(a1, 55), blP(a1 - 90, 15)), o.jl, 'tx', 16);
  if (o.L) s += blDot(A) + blDot(B) + blTxt(blP(a1, 117), o.L[0], 'tx', 19) + blTxt(blP(a2, 117), o.L[1], 'tx', 19);
  s += blO(blP(mid + 180, 19));
  return blSvg(s, o.label || 'Sector of a circle');
}
// perentas pada jarak t×jejari dari pusat (kaki tegak ke bawah, diputar rot darjah)
function blChordIn(t, L, rot = 0, o = {}) {
  const dp = 100 * t, hp = 100 * Math.sqrt(1 - t * t), R = p => blRot(p, rot);
  const A = R([-hp, dp]), B = R([hp, dp]), M = R([0, dp]);
  let s = '';
  if (o.tri) s += `<polygon points="0,0 ${A} ${M}" style="fill:var(--gr);fill-opacity:.25;stroke:none"/>`;
  s += blLn(A, B, o.c || 'tr', 4) + blLn([0, 0], M, 'pa', 3, o.dash);
  if (o.rad) s += blLn([0, 0], A, 'am', 3);
  s += `<polyline points="${R([0, dp - 11])} ${R([11, dp - 11])} ${R([11, dp])}" style="fill:none;stroke:var(--tx)" stroke-width="2"/>`;
  s += blDot(A) + blDot(B) + blDot(M, 'pa', 3.5);
  s += blTxt(R([-hp - 14, dp + 8]), L[0], 'tx', 19) + blTxt(R([hp + 14, dp + 8]), L[1], 'tx', 19) + blTxt(R(o.mp || [19, dp + 15]), L[2], 'pa', 18);
  if (o.labs) {
    const g = o.labs;
    if (g.om) s += blTxt(R([26, dp / 2]), g.om, 'pa', 15);
    if (g.am) s += blTxt(R([-hp / 2, dp + 19]), g.am, 'gr', 15);
    if (g.oa) s += blTxt(R([-hp / 2 - dp * .2, dp / 2 - hp * .2]), g.oa, 'am', 15);
  }
  return s;
}
const blChordFig = (t, L, o = {}) => blSvg(blCirc('mu', 3) + blChordIn(t, L, 0, o) + blO([16, -14]), 'Circle with centre O and a chord');

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 5.1 Sifat Bulatan ---------- */
  namaBah: [
    ({ lab }) => ({ q: `Name the part of the circle labelled ${lab} in the diagram below.` }),
    ({ lab }) => ({ q: `The diagram below shows a circle. What is the name of the part ${lab} marked?` }),
    ({ lab }) => ({ q: `Identify the part ${lab} on the circle below.` }),
    ({ lab, ans, claim }) => { const N = vnama(); return Object.assign({ q: `${N} says the part ${lab} in the diagram below is the ${claim.toLowerCase()}. Is ${N} correct? If not, state the correct name.` }, salah(N, ans, `The part ${lab} is the ${ans.toLowerCase()}, not the ${claim.toLowerCase()}.`)); },
    ({ lab }) => ({ q: `Complete: The part ${lab} in the diagram below is the ______.` })
  ],
  istilah: [
    ({ def }) => ({ q: `What is the term for ${def}?` }),
    ({ def }) => ({ q: `What is ${def} called?` }),
    ({ def }) => ({ q: `Complete: ${vcap(def)} is called ______.` }),
    ({ def }) => ({ q: `Name the part of the circle defined as ${def}.` })
  ],
  j2d: [
    ({ j }) => ({ q: `The radius of a circle is ${bn(j)} cm. Find the diameter of the circle.` }),
    ({ j }) => ({ q: `Find the diameter of a circle with a radius of ${bn(j)} cm.` }),
    ({ j }) => ({ q: `A circular wall clock has a radius of ${bn(j)} cm. What is the diameter of the clock?` }),
    ({ j, dd }) => { const N = vnama(); return Object.assign({ q: `The radius of a circle is ${bn(j)} cm. ${N} says its diameter is ${bn(j / 2)} cm. Is ${N} correct?` }, salah(N, `${bn(dd)} cm`, `${N} halved the radius; it should be diameter = 2 × radius.`)); },
    ({ j }) => ({ q: `Complete: If the radius of a circle = ${bn(j)} cm, then its diameter = ___ cm.` })
  ],
  d2j: [
    ({ dd }) => ({ q: `The diameter of a circle is ${bn(dd)} cm. Find the radius of the circle.` }),
    ({ dd }) => ({ q: `Find the radius of a circle with a diameter of ${bn(dd)} cm.` }),
    ({ dd }) => ({ q: `A circular plate has a diameter of ${bn(dd)} cm. What is the radius of the plate?` }),
    ({ dd, j }) => { const N = vnama(); return Object.assign({ q: `The diameter of a circle is ${bn(dd)} cm. ${N} says its radius is ${bn(dd * 2)} cm. Is ${N} correct?` }, salah(N, `${bn(j)} cm`, `${N} doubled the diameter; it should be radius = diameter ÷ 2.`)); },
    ({ dd }) => ({ q: `Complete: If the diameter of a circle = ${bn(dd)} cm, then its radius = ___ cm.` })
  ],
  sifatBS: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  garis: [
    ({ what }) => ({ q: `The diagram below shows a circle with centre O. Name the ${what} in the diagram.` }),
    ({ what }) => ({ q: `Based on the diagram below, which straight line is the ${what}?` }),
    ({ what, list }) => ({ q: `Among the lines ${list} in the diagram below, which one is the ${what}?` }),
    ({ what, claim, ans, why }) => { const N = vnama(); return Object.assign({ q: `O is the centre of the circle below. ${N} says the line ${claim} is the ${what}. Is ${N} correct?` }, salah(N, ans, why)); }
  ],
  sudutMaj: [
    ({ th, A, B }) => ({ q: `The angle at the centre of the minor sector ${A}O${B} is ${th}°. Find the angle at the centre of the major sector ${A}O${B}.` }),
    ({ th, A, B }) => ({ q: `The minor arc ${A}${B} subtends an angle of ${th}° at the centre O. What is the angle subtended by the major arc ${A}${B} at the centre O?` }),
    ({ th }) => ({ q: `Complete: If the angle at the centre of the minor sector is ${th}°, then the angle at the centre of the major sector is ___°.` }),
    ({ th }) => { const N = vnama(); return Object.assign({ q: `${N} says if the angle at the centre of the minor sector is ${th}°, then the angle at the centre of the major sector is ${180 - th}°. Is ${N} correct?` }, salah(N, `${360 - th}°`, `The total angle at the centre is 360°, not 180°.`)); },
    ({ th }) => ({ q: `The angle at the centre of the major sector of a circle is ${360 - th}°. Find the angle at the centre of the minor sector.`, ans: `${th}°`, work: ['Angle of minor sector + angle of major sector = 360°.', `Angle of minor sector = 360° − ${360 - th}° = ${th}°.`] })
  ],
  k51: [
    ({ j }) => ({ q: `The longest chord in a circle is ${2 * j} cm. Find the radius of the circle.`, ans: `${j} cm`, work: ['The longest chord is the diameter.', `Radius = ${2 * j} ÷ 2 = ${j} cm.`] }),
    ({ j }) => ({ q: `The diameter of a small circle is equal to the radius of a large circle. The diameter of the large circle is ${4 * j} cm. Find the radius of the small circle.`, ans: `${j} cm`, work: [`Radius of large circle = ${4 * j} ÷ 2 = ${2 * j} cm.`, `So the diameter of the small circle = ${2 * j} cm.`, `Radius of small circle = ${2 * j} ÷ 2 = ${j} cm.`] }),
    ({ j, n }) => ({ q: `${n} coins of the same size are arranged in a row touching one another. The length of the row of coins is ${2 * n * j} mm. Find the radius of each coin.`, ans: `${j} mm`, work: [`Length of row = ${n} × diameter.`, `Diameter = ${2 * n * j} ÷ ${n} = ${2 * j} mm.`, `Radius = ${2 * j} ÷ 2 = ${j} mm.`] }),
    ({ j }) => ({ q: `The sum of the radius and the diameter of a circle is ${3 * j} cm. Find the diameter of the circle.`, ans: `${2 * j} cm`, work: ['Diameter = 2 × radius, so radius + diameter = 3 × radius.', `Radius = ${3 * j} ÷ 3 = ${j} cm.`, `Diameter = 2 × ${j} = ${2 * j} cm.`] }),
    ({ j }) => { const N = vnama(); return Object.assign({ q: `Points A and B lie on the circumference of a circle with centre O such that AOB is a straight line. Given OA = ${j} cm. ${N} says the length of AB is ${j} cm. Is ${N} correct?` }, salah(N, `AB = ${2 * j} cm`, `AOB is a straight line through the centre, so AB is a diameter = 2 × OA = ${2 * j} cm.`)); }
  ],

  /* ---------- 5.2 Sifat Simetri Perentas ---------- */
  sepPer: [
    ({ A, B, M, ab }) => ({ q: `O is the centre of the circle and O${M} is perpendicular to the chord ${A}${B}. Given ${A}${B} = ${ab} cm, find the length of ${A}${M}.` }),
    ({ A, B, M, ab }) => ({ q: `In the diagram below, the line O${M} from the centre O is perpendicular to the chord ${A}${B}. If the length of ${A}${B} is ${ab} cm, what is the length of ${M}${B}?` }),
    ({ A, B, M, am, ab }) => ({ q: `O${M} is perpendicular to the chord ${A}${B} and ${A}${M} = ${am} cm. Find the length of the chord ${A}${B}.`, ans: `${ab} cm`, work: ['A line from the centre that is perpendicular to the chord bisects the chord.', `${A}${B} = 2 × ${am} = ${ab} cm.`] }),
    ({ A, B, M, am, ab }) => { const N = vnama(); return Object.assign({ q: `O${M} is perpendicular to the chord ${A}${B} of length ${ab} cm. ${N} says ${A}${M} = ${ab} cm. Is ${N} correct?` }, salah(N, `${A}${M} = ${am} cm`, `${M} is the midpoint of ${A}${B}, so ${A}${M} is half of ${A}${B}.`)); },
    ({ A, B, M, ab }) => ({ q: `Complete: Since O${M} is perpendicular to ${A}${B}, ${A}${M} = ${M}${B}. If ${A}${B} = ${ab} cm, then ${A}${M} = ___ cm.` }),
    ({ A, B, M, ab }) => ({ q: `A straight rod ${A}${B} of length ${ab} cm is fixed across a circular hoop with centre O. A string from O is tied perpendicular to the rod at point ${M}. Find the distance ${A}${M}.` })
  ],
  samaJ: [
    ({ ab, d }) => ({ q: `In the diagram below, AB = CD = ${ab} cm. The distance of the chord AB from the centre O is ${d} cm. What is the distance of the chord CD from O?` }),
    ({ d }) => ({ q: `The chords AB and CD in a circle with centre O are equal in length. Given OM = ${d} cm where OM is perpendicular to AB. Find the length of ON, that is the distance of CD from O.` }),
    ({ ab, d }) => ({ q: `In the diagram below, OM = ON = ${d} cm. Given AB = ${ab} cm, find the length of CD.`, ans: `${ab} cm`, work: ['Chords that are equidistant from the centre of the circle are equal in length.', `So CD = AB = ${ab} cm.`] }),
    ({ d }) => { const N = vnama(); return { q: `The chords AB and CD are each ${d} cm from the centre O. ${N} says CD is longer than AB. Is ${N} correct?`, ans: `Not correct. CD = AB because both are equidistant from the centre`, work: ['Chords that are equidistant from the centre of the circle are equal in length.'] }; },
    ({ ab, d }) => ({ q: `Complete: If AB = CD = ${ab} cm and OM = ${d} cm, then ON = ___ cm.` })
  ],
  pitaPer: [
    ({ j, d, A, B }) => ({ q: `A circle with centre O has a radius of ${j} cm. The chord ${A}${B} is ${d} cm from O. Find the length of ${A}${B}.` }),
    ({ j, d, A, B, M }) => ({ q: `In the diagram below, O is the centre of the circle, O${M} is perpendicular to ${A}${B}, O${A} = ${j} cm and O${M} = ${d} cm. Calculate the length of the chord ${A}${B}.` }),
    ({ j, d }) => ({ q: `A round table has a radius of ${j} cm. A straight line is drawn from edge to edge of the table as a chord at a distance of ${d} cm from the centre of the table. What is the length of the line?` }),
    ({ j, d, h, A, B, M }) => { const N = vnama(); return Object.assign({ q: `The radius of a circle is ${j} cm and the distance of the chord ${A}${B} from the centre is ${d} cm. ${N} found ${A}${B} = ${h} cm. Is ${N} correct?` }, salah(N, `${A}${B} = ${2 * h} cm`, `${N} only calculated ${A}${M} = ${h} cm; the length of ${A}${B} = 2 × ${A}${M}.`)); },
    ({ j, d, h, A, B, M }) => ({ q: `Given O${A} = ${j} cm and O${M} = ${d} cm where O${M} is perpendicular to the chord ${A}${B}. Find the length of ${A}${M}, hence the length of ${A}${B}.`, ans: `${A}${M} = ${h} cm, ${A}${B} = ${2 * h} cm` })
  ],
  pitaJar: [
    ({ j, ab, A, B }) => ({ q: `A chord ${A}${B} of length ${ab} cm lies in a circle with centre O and radius ${j} cm. Find the distance of the chord from O.` }),
    ({ j, ab, A, B, M }) => ({ q: `In the diagram below, O${M} is perpendicular to the chord ${A}${B}. Given ${A}${B} = ${ab} cm and the radius of the circle = ${j} cm. Calculate the length of O${M}.` }),
    ({ j, ab }) => ({ q: `A wheel with a radius of ${j} cm has a straight bar ${ab} cm long with both ends touching the rim of the wheel. What is the distance of the bar from the centre of the wheel?` }),
    ({ j, ab, d, h, A, B, M }) => { const N = vnama(); return Object.assign({ q: `The chord ${A}${B} = ${ab} cm in a circle with a radius of ${j} cm. ${N} calculated O${M} with ${rt(`${j}² − ${ab}²`)}. Is ${N}'s method correct?` }, salah(N, `O${M} = ${d} cm`, `${N} needs to use half of the chord, ${A}${M} = ${h} cm, not ${ab} cm.`)); }
  ],
  pitaJej: [
    ({ ab, d, A, B }) => ({ q: `A chord ${A}${B} of length ${ab} cm is ${d} cm from the centre of the circle O. Find the radius of the circle.` }),
    ({ ab, d, A, B, M }) => ({ q: `In the diagram below, O${M} is perpendicular to ${A}${B}, ${A}${B} = ${ab} cm and O${M} = ${d} cm. Calculate the length of O${A}.` }),
    ({ ab, d, j, h }) => ({ q: `A round plate is broken. On a broken piece, a pupil measures a chord ${ab} cm long. The distance of the chord from the centre of the plate is ${d} cm. What is the diameter of the plate?`, ans: `${2 * j} cm`, work: [`Half of the chord = ${ab} ÷ 2 = ${h} cm.`, `Radius = ${rt(`${h}² + ${d}²`)} = ${rt(h * h + d * d)} = ${j} cm.`, `Diameter = 2 × ${j} = ${2 * j} cm.`] }),
    ({ ab, d, j, h }) => { const N = vnama(); return Object.assign({ q: `A chord ${ab} cm long is ${d} cm from the centre of a circle. ${N} calculated the radius with ${rt(`${ab}² + ${d}²`)}. Is ${N}'s method correct?` }, salah(N, `Radius = ${j} cm`, `${N} needs to use half of the chord, that is ${h} cm.`)); }
  ],
  duaPer: [
    ({ j, ab, cd, same }) => ({ q: `The chords AB and CD are parallel in a circle with centre O and radius ${j} cm. AB = ${ab} cm and CD = ${cd} cm. Both chords are on ${same ? 'the same side' : 'opposite sides'} of the centre O. Find the distance between the two chords.` }),
    ({ j, ab, cd }) => ({ q: `In the diagram below, the chord AB is parallel to the chord CD. The radius of the circle is ${j} cm, AB = ${ab} cm and CD = ${cd} cm. Calculate the distance MN between the two chords.` }),
    ({ j, ab, cd, same }) => ({ q: `Two parallel wooden bars, ${ab} cm and ${cd} cm long, are fixed on a round window with a radius of ${j} cm. Both bars are on ${same ? 'the same side' : 'opposite sides'} of the centre of the window. What is the distance between the two bars?` })
  ],
  diaSer: [
    ({ j, ab }) => ({ q: `In the diagram below, the diameter CD is perpendicular to the chord AB at M. The radius of the circle is ${j} cm and AB = ${ab} cm. Find the length of MD.` }),
    ({ j, ab, d }) => ({ q: `The diameter CD of a circle with centre O is perpendicular to the chord AB at M. Given the radius = ${j} cm and AB = ${ab} cm. Calculate the length of CM.`, ans: `${j + d} cm`, work: [`AM = ${ab} ÷ 2 = ${ab / 2} cm.`, `OM = ${rt(`${j}² − ${ab / 2}²`)} = ${d} cm.`, `CM = CO + OM = ${j} + ${d} = ${j + d} cm.`] }),
    ({ j, ab, d }) => ({ q: `A circular water tunnel has a radius of ${j} m. The water surface in the tunnel forms a chord ${ab} m wide below the centre. What is the greatest depth of the water?`, ans: `${j - d} m`, work: [`Half of the width of the water surface = ${ab} ÷ 2 = ${ab / 2} m.`, `Distance of the water surface from the centre = ${rt(`${j}² − ${ab / 2}²`)} = ${d} m.`, `Depth = ${j} − ${d} = ${j - d} m.`] })
  ],

  /* ---------- 5.3 Lilitan dan Luas ---------- */
  lilitan: [
    ({ gvb, pt }) => ({ q: `Calculate the circumference of a circle ${gvb}. ${pt}` }),
    ({ gv, pt }) => ({ q: `Find the circumference of a circle that has ${gv}. ${pt}` }),
    ({ gv, obj, pt }) => ({ q: `A circular ${obj} has ${gv}. What is the circumference of the ${obj}? ${pt}` }),
    ({ gvb, ans, pt }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the circumference of a circle ${gvb} using the formula πr². Is ${N}'s method correct? If not, find the correct circumference. ${pt}` }, salah(N, ans, 'πr² is the formula for area. The formula for circumference is 2πr or πd.')); },
    ({ gvb, u, pt }) => ({ q: `Complete: The circumference of a circle ${gvb} = ___ ${u}. ${pt}` }),
    ({ gvb, pt }) => ({ q: `A piece of wire is bent exactly into a circle ${gvb}. What is the length of the wire? ${pt}` })
  ],
  luas: [
    ({ gvb, pt }) => ({ q: `Calculate the area of a circle ${gvb}. ${pt}` }),
    ({ gv, pt }) => ({ q: `Find the area of a circle that has ${gv}. ${pt}` }),
    ({ gv, obj, pt }) => ({ q: `A circular ${obj} has ${gv}. Calculate the surface area of the ${obj}. ${pt}` }),
    ({ gvb, ans, pt }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the area of a circle ${gvb} using the formula 2πr. Is ${N}'s method correct? If not, find the correct area. ${pt}` }, salah(N, ans, '2πr is the formula for circumference. The formula for area is πr².')); },
    ({ gvb, u, pt }) => ({ q: `Complete: The area of a circle ${gvb} = ___ ${u}². ${pt}` }),
    ({ gv, pt }) => ({ q: `A circular metal plate has ${gv}. What is the area of the metal plate? ${pt}` })
  ],
  cariJL: [
    ({ L, u, pt }) => ({ q: `The circumference of a circle is ${L} ${u}. Find the radius of the circle. ${pt}` }),
    ({ L, u, pt }) => ({ q: `A rattan hoop has a circumference of ${L} ${u}. What is the radius of the hoop? ${pt}` }),
    ({ L, u, j, pt }) => ({ q: `The circumference of a circle is ${L} ${u}. Find the diameter of the circle. ${pt}`, ans: `${bn(2 * j)} ${u}`, work: ['Circumference = πd.', `d = ${L} ÷ ${pt.includes(fr(22, 7)) ? fr(22, 7) : '3.142'}`, `= ${bn(2 * j)} ${u}`] }),
    ({ L, u, j, pt }) => { const N = vnama(); return Object.assign({ q: `The circumference of a circle is ${L} ${u}. ${N} says the radius of the circle is ${bn(2 * j)} ${u}. Is ${N} correct? ${pt}` }, salah(N, `${bn(j)} ${u}`, `${bn(2 * j)} ${u} is the diameter; radius = diameter ÷ 2.`)); }
  ],
  cariJA: [
    ({ A, u, pt }) => ({ q: `The area of a circle is ${A} ${u}². Find the radius of the circle. ${pt}` }),
    ({ A, u, pt }) => ({ q: `A circular pond has a surface area of ${A} ${u}². What is the radius of the pond? ${pt}` }),
    ({ A, u, j, pt }) => ({ q: `The area of a circle is ${A} ${u}². Find the diameter of the circle. ${pt}`, ans: `${bn(2 * j)} ${u}`, work: [`r² = ${A} ÷ ${pt.includes(fr(22, 7)) ? fr(22, 7) : '3.142'} = ${bn(j * j)}`, `r = ${rt(bn(j * j))} = ${bn(j)} ${u}`, `Diameter = 2 × ${bn(j)} = ${bn(2 * j)} ${u}`] }),
    ({ A, u, j, pt }) => { const N = vnama(); return Object.assign({ q: `The area of a circle is ${A} ${u}². ${N} says its radius is ${bn(j * j)} ${u}. Is ${N} correct? ${pt}` }, salah(N, `${bn(j)} ${u}`, `${N} forgot to find the square root: r² = ${bn(j * j)}, so r = ${bn(j)}.`)); }
  ],
  lengkok: [
    ({ j, th, A, B, pt }) => ({ q: `The diagram below shows the sector ${A}O${B} with a radius of ${j} cm and ∠${A}O${B} = ${th}°. Find the length of the arc ${A}${B}. ${pt}` }),
    ({ j, th, pt }) => ({ q: `Calculate the length of arc of a circle with a radius of ${j} cm that subtends an angle of ${th}° at the centre. ${pt}` }),
    ({ j, th, pt }) => ({ q: `The minute hand of a wall clock is ${j} cm long. The hand rotates through ${th}°. What is the length of the arc travelled by the tip of the hand? ${pt}` }),
    ({ j, th, ans, pt }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the length of arc of a sector with a radius of ${j} cm and an angle of ${th}° using the formula ${fr(`${th}°`, '360°')} × πr². Is ${N}'s method correct? If not, find the correct length of arc. ${pt}` }, salah(N, ans, ('That formula is for the area of a sector. Length of arc = ' + fr('θ', '360°') + ' × 2πr.'))); },
    ({ j, th, pt }) => ({ q: `Complete: Length of arc = ${fr(`${th}°`, '360°')} × 2 × π × ${j} = ___ cm. ${pt}` })
  ],
  sektor: [
    ({ j, th, A, B, pt }) => ({ q: `The diagram below shows the sector ${A}O${B} with a radius of ${j} cm and ∠${A}O${B} = ${th}°. Find the area of the sector ${A}O${B}. ${pt}` }),
    ({ j, th, pt }) => ({ q: `Calculate the area of a sector of a circle with a radius of ${j} cm if the angle at the centre of the sector is ${th}°. ${pt}` }),
    ({ j, th, pt }) => ({ q: `A round cake has a radius of ${j} cm. A sector-shaped slice with an angle of ${th}° is cut. Calculate the area of the top surface of the slice. ${pt}` }),
    ({ j, th, ans, pt }) => { const N = vnama(); return Object.assign({ q: `${N} calculated the area of a sector with a radius of ${j} cm and an angle of ${th}° using the formula ${fr(`${th}°`, '360°')} × 2πr. Is ${N}'s method correct? If not, find the correct area. ${pt}` }, salah(N, ans, ('That formula is for the length of arc. Area of sector = ' + fr('θ', '360°') + ' × πr².'))); },
    ({ j, th, pt }) => ({ q: `Complete: Area of sector = ${fr(`${th}°`, '360°')} × π × ${j}² = ___ cm². ${pt}` })
  ],
  sudutL: [
    ({ j, L, A, B, pt }) => ({ q: `The length of arc ${A}${B} of a circle with centre O and a radius of ${j} cm is ${L} cm. Find ∠${A}O${B}. ${pt}` }),
    ({ j, L, pt }) => ({ q: `An arc ${L} cm long subtends an angle θ at the centre of a circle with a radius of ${j} cm. Calculate the value of θ. ${pt}` }),
    ({ j, L, pt }) => ({ q: `The tip of a minute hand ${j} cm long moves ${L} cm along an arc. What is the angle turned by the hand? ${pt}` })
  ],
  sudutS: [
    ({ j, S, A, B, pt }) => ({ q: `The area of the sector ${A}O${B} is ${S} cm² and its radius is ${j} cm. Find ∠${A}O${B}. ${pt}` }),
    ({ j, S, pt }) => ({ q: `A sector of a circle with a radius of ${j} cm has an area of ${S} cm². Calculate the angle at the centre of the sector. ${pt}` }),
    ({ j, S, pt }) => ({ q: `A sector-shaped slice of pizza is cut from a pizza with a radius of ${j} cm. The area of the slice is ${S} cm². What is the angle at the centre of the slice of pizza? ${pt}` })
  ],
  jejL: [
    ({ L, th, pt }) => ({ q: `The length of the minor arc of a circle is ${L} cm and its angle at the centre is ${th}°. Find the radius of the circle. ${pt}` }),
    ({ L, th, pt }) => ({ q: `A pendulum swings through an angle of ${th}°. Its tip travels along an arc ${L} cm long. What is the length of the pendulum? ${pt}` }),
    ({ L, th, j, pt }) => ({ q: `A sector with an angle of ${th}° has an arc length of ${L} cm. Find the diameter of the circle. ${pt}`, ans: `${2 * j} cm`, work: [`${fr(`${th}°`, '360°')} × 2 × ${fr(22, 7)} × r = ${L}`, `r = ${j} cm`, `Diameter = 2 × ${j} = ${2 * j} cm`] })
  ],
  roda: [
    ({ D, n, m }) => ({ q: `The diameter of a bicycle wheel is ${D} cm. Calculate the distance, in m, travelled by the bicycle when its wheel rotates ${n} times. Use π = ${fr(22, 7)}.`, ans: `${bn(m)} m` }),
    ({ D, n, m }) => ({ q: `A road measuring wheel with a diameter of ${D} cm rotates ${n} times along a road. What is the length of the road, in metres? Use π = ${fr(22, 7)}.`, ans: `${bn(m)} m` }),
    ({ D, n, m, c }) => ({ q: `The wheel of a wheelbarrow has a diameter of ${D} cm. How many complete rotations does the wheel make to travel ${bn(m)} m? Use π = ${fr(22, 7)}.`, ans: `${n} rotations`, work: [`Circumference of wheel = πd = ${fr(22, 7)} × ${D} = ${c} cm.`, `${bn(m)} m = ${bn(m * 100)} cm.`, `Number of rotations = ${bn(m * 100)} ÷ ${c} = ${n}.`] })
  ],
  trek: [
    ({ Pj, D, per }) => ({ q: `The diagram below shows a running track consisting of two straight lines ${Pj} m long and two semicircles with a diameter of ${D} m. Calculate the perimeter of the track. Use π = ${fr(22, 7)}.`, ans: `${bn(per)} m` }),
    ({ Pj, D, area }) => ({ q: `The diagram below shows a field in the shape of a rectangle ${Pj} m × ${D} m with a semicircle at both ends. Calculate the area of the field. Use π = ${fr(22, 7)}.`, ans: `${bn(area)} m²`, work: [`Area of rectangle = ${Pj} × ${D} = ${Pj * D} m².`, `Two semicircles = one circle: ${fr(22, 7)} × ${D / 2}² = ${bn(area - Pj * D)} m².`, `Area of field = ${Pj * D} + ${bn(area - Pj * D)} = ${bn(area)} m².`] }),
    ({ Pj, D, per, n }) => ({ q: `An athlete runs ${n} laps around the track below. The track consists of two straight lines ${Pj} m long and two semicircles with a diameter of ${D} m. What is the total distance run by the athlete? Use π = ${fr(22, 7)}.`, ans: `${bn(n * per)} m`, work: [`One lap = 2 × ${Pj} + ${fr(22, 7)} × ${D} = ${bn(per)} m.`, `Total distance = ${n} × ${bn(per)} = ${bn(n * per)} m.`] })
  ],
  gelang: [
    ({ R, r }) => ({ q: `The diagram below shows two concentric circles with radii ${R} cm and ${r} cm. Calculate the area of the shaded region between the two circles. Use π = ${fr(22, 7)}.`, ans: `${bn(22 / 7 * (R * R - r * r))} cm²` }),
    ({ R, r }) => ({ q: `A round pond with a radius of ${r} m is surrounded by a footpath ${R - r} m wide. Find the area of the footpath. Use π = ${fr(22, 7)}.`, ans: `${bn(22 / 7 * (R * R - r * r))} m²`, pre: [`Outer radius = ${r} + ${R - r} = ${R} m.`] }),
    ({ R, r }) => ({ q: `A metal ring has an outer radius of ${R} mm and an inner radius of ${r} mm. Find the surface area of the ring. Use π = ${fr(22, 7)}.`, ans: `${bn(22 / 7 * (R * R - r * r))} mm²` })
  ],
  pizza: [
    ({ j, n }) => ({ q: `A round pizza with a radius of ${j} cm is cut into ${n} equal sector-shaped slices. Calculate the area of one slice of pizza. Use π = ${fr(22, 7)}.`, ans: `${bn(22 / 7 * j * j / n)} cm²`, work: [`Angle of each slice = 360° ÷ ${n} = ${bn(360 / n)}°.`, `Area of one slice = ${fr(1, n)} × ${fr(22, 7)} × ${j}²`, `= ${bn(22 / 7 * j * j / n)} cm²`] }),
    ({ j, n }) => ({ q: `A pizza with a radius of ${j} cm is cut into ${n} equal sector-shaped slices. Find the length of the curved edge of one slice of pizza. Use π = ${fr(22, 7)}.`, ans: `${bn(44 / 7 * j / n)} cm`, work: [`Circumference of pizza = 2 × ${fr(22, 7)} × ${j} = ${bn(44 / 7 * j)} cm.`, `Length of arc of one slice = ${bn(44 / 7 * j)} ÷ ${n} = ${bn(44 / 7 * j / n)} cm.`] }),
    ({ j, n }) => ({ q: `A pizza with a radius of ${j} cm is cut into ${n} equal sector-shaped slices. Calculate the perimeter of one slice of pizza. Use π = ${fr(22, 7)}.`, ans: `${bn(44 / 7 * j / n + 2 * j)} cm`, work: [`Length of arc = 2 × ${fr(22, 7)} × ${j} ÷ ${n} = ${bn(44 / 7 * j / n)} cm.`, `Perimeter = arc + 2 radii = ${bn(44 / 7 * j / n)} + ${2 * j}`, `= ${bn(44 / 7 * j / n + 2 * j)} cm`] })
  ],
  separuh: [
    ({ D }) => ({ q: `The diagram below shows a semicircle with a diameter of ${D} cm. Calculate the perimeter of the diagram. Use π = ${fr(22, 7)}.`, ans: `${bn(11 / 7 * D + D)} cm`, work: [`Length of arc = ${fr(1, 2)} × ${fr(22, 7)} × ${D} = ${bn(11 / 7 * D)} cm.`, `Perimeter = arc + diameter = ${bn(11 / 7 * D)} + ${D}`, `= ${bn(11 / 7 * D + D)} cm`] }),
    ({ D }) => ({ q: `A semicircular window has a diameter of ${D} cm. Calculate the area of the window. Use π = ${fr(22, 7)}.`, ans: `${bn(11 / 7 * D * D / 4)} cm²`, work: [`Radius = ${D} ÷ 2 = ${D / 2} cm.`, `Area = ${fr(1, 2)} × ${fr(22, 7)} × ${D / 2}²`, `= ${bn(11 / 7 * D * D / 4)} cm²`] }),
    ({ D }) => { const N = vnama(); return Object.assign({ q: `${N} says the perimeter of a semicircle with a diameter of ${D} cm is ${bn(11 / 7 * D)} cm. Is ${N} correct? Use π = ${fr(22, 7)}.` }, salah(N, `${bn(11 / 7 * D + D)} cm`, `${N} forgot to add the length of the diameter (the straight side): ${bn(11 / 7 * D)} + ${D} = ${bn(11 / 7 * D + D)} cm.`)); }
  ]
};

/* =================== data bersama =================== */
const BLIST = [
  ['a fixed point that is equidistant from all points on the circumference', 'Centre'],
  ['a straight line that joins the centre to a point on the circumference', 'Radius'],
  ['a chord that passes through the centre of the circle', 'Diameter'],
  ['a straight line that joins two points on the circumference', 'Chord'],
  ['part of the circumference of a circle', 'Arc'],
  ['the region enclosed by two radii and an arc', 'Sector'],
  ['the region enclosed by a chord and an arc', 'Segment'],
  ['the perimeter or boundary of a circle', 'Circumference'],
  ['the longest chord in a circle', 'Diameter'],
  ['an arc that is longer than half of the circumference', 'Major arc'],
  ['a sector that is smaller than half of the circle', 'Minor sector'],
  ['a segment that is larger than half of the circle', 'Major segment']
];
const BLBS1 = [
  ['The diameter is the longest chord in a circle.', true, 'The diameter passes through the centre and is the longest chord.'],
  ['The length of the diameter is twice the length of the radius.', true, 'Diameter = 2 × radius.'],
  ['All the radii of a circle are equal in length.', true, 'All points on the circumference are equidistant from the centre.'],
  ['A sector is enclosed by two radii and an arc.', true, 'That is the definition of a sector.'],
  ['A segment is enclosed by a chord and an arc.', true, 'That is the definition of a segment.'],
  ['All chords pass through the centre of the circle.', false, 'Only a diameter passes through the centre of the circle.'],
  ['The length of the radius is twice the length of the diameter.', false, 'Radius = diameter ÷ 2.'],
  ['A segment is enclosed by two radii and an arc.', false, 'That region is a sector. A segment is enclosed by a chord and an arc.'],
  ['A major arc is shorter than a minor arc.', false, 'A major arc is longer than half of the circumference.'],
  ['A circle has only one diameter.', false, 'A circle has many diameters passing through the centre.']
];
const BLBS2 = [
  ['A straight line from the centre of a circle that is perpendicular to a chord bisects the chord.', true, 'This is a symmetrical property of chords.'],
  ['The perpendicular bisector of any chord passes through the centre of the circle.', true, 'The perpendicular bisector of a chord is an axis of symmetry of the circle.'],
  ['Two equal chords are at the same distance from the centre of the circle.', true, 'Equal chords are equidistant from the centre.'],
  ['A diameter that is perpendicular to a chord bisects the chord.', true, 'A diameter passes through the centre, so it bisects the chord.'],
  ['A longer chord is further from the centre of the circle.', false, 'A longer chord is nearer to the centre.'],
  ['The line from the centre to the midpoint of a chord is parallel to the chord.', false, 'That line is perpendicular (90°) to the chord.'],
  ['Two chords that are equidistant from the centre have different lengths.', false, 'Chords that are equidistant from the centre are equal in length.']
];
const BLPDIR = [
  ['What is the angle between a chord and the straight line from the centre of the circle to the midpoint of the chord?', '90°', ['The line from the centre to the midpoint of a chord is perpendicular to the chord.']],
  ['The perpendicular bisector of any chord always passes through a fixed point. Name the point.', 'Centre of the circle', ['The perpendicular bisector of a chord is an axis of symmetry of the circle.', 'The axis of symmetry of a circle passes through the centre.']],
  ['Two chords in a circle have different lengths. Which chord is nearer to the centre?', 'The longer chord', ['The longer the chord, the nearer the chord is to the centre.', 'The diameter (the longest chord) passes through the centre.']],
  ['A straight line from the centre of a circle is perpendicular to the chord AB at point M. What is the relationship between the lengths of AM and MB?', 'AM = MB', ['A line from the centre that is perpendicular to the chord bisects the chord.']],
  ['Two chords are at the same distance from the centre of a circle. What can be said about the lengths of the two chords?', 'Both are equal in length', ['Chords that are equidistant from the centre of the circle are equal in length.']]
];
const BLTRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [12, 16, 20], [10, 24, 26], [15, 20, 25], [20, 21, 29]];
const BLDUA = { 5: [[3, 4], [4, 3]], 10: [[6, 8], [8, 6]], 13: [[5, 12], [12, 5]], 15: [[9, 12], [12, 9]], 17: [[8, 15], [15, 8]], 20: [[12, 16], [16, 12]], 25: [[7, 24], [24, 7], [15, 20], [20, 15]], 26: [[10, 24], [24, 10]], 29: [[20, 21], [21, 20]] };
const BLHUR = [['A', 'B', 'M'], ['P', 'Q', 'R'], ['K', 'L', 'M'], ['S', 'T', 'U'], ['E', 'F', 'G'], ['X', 'Y', 'Z']];
const BLOBJ = { cm: ['wall clock', 'plate', 'mirror', 'food cover', 'tray'], m: ['pond', 'flower bed', 'playground', 'court'] };
const blTri = r => { const [a, b, c] = r.p(BLTRI); return r.f() < .5 ? { h: a, d: b, j: c } : { h: b, d: a, j: c }; };
const blPyW = (A, B, M, j, d, h) => [`Use Pythagoras theorem in the triangle O${A}${M}: O${A}² = O${M}² + ${A}${M}².`];

/* =================== pembina soalan (r = RG atau RW) =================== */
const BL = {};
/* ---------- 5.1 ---------- */
BL.namaBah = (r, part, lab) => {
  part = part || r.p(BLBAHK); lab = lab || r.p(['P', 'Q', 'R', 'S', 'T', 'X', 'Y']);
  const [ans, claim, work] = BLBAH[part], rot = r.i(0, 359);
  return GEN_LQ('namaBah', { lab, ans, claim, work }, { fig: blBahFig(part, lab, rot, r) });
};
BL.istilah = (r, k) => { const [def, term] = k == null ? r.p(BLIST) : BLIST[k % BLIST.length]; return GEN_LQ('istilah', { def, term, ans: term, work: [`${vcap(def)} is the <b>${term.toLowerCase()}</b>.`] }); };
BL.j2d = r => { const j = r.p([3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 18, 21, 25, 2.5, 3.5, 4.5, 6.5, 7.5, 12.5]), dd = 2 * j; return GEN_LQ('j2d', { j, dd, ans: `${bn(dd)} cm`, work: ['Diameter = 2 × radius', `= 2 × ${bn(j)} = ${bn(dd)} cm`] }); };
BL.d2j = r => { const dd = r.i(4, 40), j = dd / 2; return GEN_LQ('d2j', { j, dd, ans: `${bn(j)} cm`, work: ['Radius = diameter ÷ 2', `= ${dd} ÷ 2 = ${bn(j)} cm`] }); };
BL.sifatBS = (r, list, k) => { const [s, ok, why] = k == null ? r.p(list) : list[k % list.length]; return GEN_LQ('sifatBS', { s, ok, work: [why] }); };
BL.garis = (r, k) => {
  const L = blShuf(r, ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'K', 'P', 'Q', 'R', 'S', 'T']).slice(0, 5), [A, B, C, D, E] = L, rot = r.i(0, 359);
  const T = [
    { what: 'diameter', ans: `${A}${B}`, claim: `${C}${D}`, why: `${C}${D} does not pass through the centre O, so ${C}${D} is only a chord. The diameter is ${A}${B}.`, work: [`${A}${B} passes through the centre O and joins two points on the circumference.`] },
    { what: 'a chord that is not a diameter', ans: `${C}${D}`, claim: `O${E}`, why: `O${E} joins the centre to the circumference, so O${E} is a radius.`, work: [`${C}${D} joins two points on the circumference but does not pass through O.`] },
    { what: `a radius that does not lie on the line ${A}${B}`, ans: `O${E}`, claim: `${C}${D}`, why: `${C}${D} joins two points on the circumference, so ${C}${D} is a chord. The radius is O${E}.`, work: [`O${E} joins the centre O to a point on the circumference.`] }
  ];
  const t = T[k == null ? r.i(0, 2) : k % 3];
  return GEN_LQ('garis', Object.assign({ list: blDan([`${A}${B}`, `${C}${D}`, `O${E}`]) }, t), { fig: blGarisFig(rot, L) });
};
BL.sudutMaj = r => {
  const th = r.p([40, 55, 70, 80, 95, 100, 110, 115, 125, 130, 140, 150, 160]), [A, B] = r.p([['A', 'B'], ['P', 'Q'], ['M', 'N'], ['R', 'S']]);
  const mid = r.i(0, 359), a1 = mid - th / 2, a2 = mid + th / 2;
  const fig = blSvg(blCirc('mu', 2.5) + `<path d="M0 0 L${blXY(blP(a2))} ${blArcA(a2, a1 + 360)} Z" ${blFill('pa', .14, 2)}/>` + `<path d="M0 0 L${blXY(blP(a1))} ${blArcA(a1, a2)} Z" ${blFill('tr', .3)}/>` + blDot(blP(a1)) + blDot(blP(a2)) + blTxt(blP(a1, 117), A) + blTxt(blP(a2, 117), B) + blTxt(blP(mid, 55), 'minor', 'tr', 15) + blTxt(blP(mid + 180, 55), 'major', 'pa', 15) + blDot([0, 0]) + blTxt(blAdd(blP(mid + 90, 16), [0, 0]), 'O'), 'Minor sector and major sector');
  return GEN_LQ('sudutMaj', { th, A, B, ans: `${360 - th}°`, work: ['Angle of minor sector + angle of major sector = 360°.', `Angle of major sector = 360° − ${th}° = ${360 - th}°.`] }, { fig });
};
BL.k51 = r => GEN_LQ('k51', { j: r.i(5, 15), n: r.p([3, 4, 5, 6]) });

/* ---------- 5.2 ---------- */
BL.sepPer = r => {
  const [A, B, M] = r.p(BLHUR), am = r.i(3, 15), ab = 2 * am, t = r.p([.35, .45, .55, .65]);
  return GEN_LQ('sepPer', { A, B, M, am, ab, ans: `${am} cm`, work: ['A line from the centre that is perpendicular to the chord bisects the chord.', `${A}${M} = ${M}${B} = ${ab} ÷ 2 = ${am} cm.`] }, { fig: blChordFig(t, [A, B, M]) });
};
BL.samaJ = r => {
  let tr; do tr = blTri(r); while (tr.d / tr.j > .85);
  const { h, d, j } = tr, ab = 2 * h, t = d / j, rot = r.p([110, 125, -115, -135, 180]);
  const dirs = [[0, 1], blRot([0, 1], rot)], sx = dirs[0][0] + dirs[1][0], sy = dirs[0][1] + dirs[1][1], ln = Math.hypot(sx, sy);
  const op = ln < .1 ? [-20, 0] : [+(-sx / ln * 20).toFixed(2), +(-sy / ln * 20).toFixed(2)];
  const fig = blSvg(blCirc('mu', 3) + blChordIn(t, ['A', 'B', 'M'], 0) + blChordIn(t, ['C', 'D', 'N'], rot, { c: 'gr' }) + blO(op), 'Circle with two equal chords');
  return GEN_LQ('samaJ', { ab, d, ans: `${d} cm`, work: ['Equal chords are equidistant from the centre of the circle.', `So ON = OM = ${d} cm.`] }, { fig });
};
BL.sifatPer = (r, k) => {
  if (k == null ? r.f() < .5 : k % 2 === 0) return BL.sifatBS(r, BLBS2, k == null ? null : k / 2 * 3 + 1);
  const [q, ans, work] = k == null ? r.p(BLPDIR) : BLPDIR[((k - 1) / 2) % BLPDIR.length];
  return { q, ans, work };
};
const blPyFig = (j, d, h, L, show) => {
  const t = d / j, base = blCirc('mu', 3) + blO([16, -14]);
  return {
    fig: blSvg(base + blChordIn(t, L, 0, { rad: true }), 'Circle with centre O and chords'),
    figAns: blSvg(base + blChordIn(t, L, 0, { rad: true, tri: true, labs: { om: `${d}`, am: `${h}`, oa: `${j}`, ...(show || {}) } }), 'Right-angled triangle in a circle')
  };
};
BL.pitaPer = r => {
  const { h, d, j } = blTri(r), [A, B, M] = r.p(BLHUR);
  return GEN_LQ('pitaPer', { j, d, h, A, B, M, ans: `${A}${B} = ${2 * h} cm`, work: blPyW(A, B, M).concat([`${A}${M} = ${rt(`${j}² − ${d}²`)} = ${rt(j * j - d * d)} = ${h} cm`, `${A}${B} = 2 × ${h} = ${2 * h} cm`]) }, blPyFig(j, d, h, [A, B, M]));
};
BL.pitaJar = r => {
  const { h, d, j } = blTri(r), [A, B, M] = r.p(BLHUR), ab = 2 * h;
  return GEN_LQ('pitaJar', { j, d, h, ab, A, B, M, ans: `O${M} = ${d} cm`, work: [`${A}${M} = ${ab} ÷ 2 = ${h} cm`, `O${M} = ${rt(`${j}² − ${h}²`)} = ${rt(j * j - h * h)} = ${d} cm`] }, blPyFig(j, d, h, [A, B, M]));
};
BL.pitaJej = r => {
  const { h, d, j } = blTri(r), [A, B, M] = r.p(BLHUR), ab = 2 * h;
  return GEN_LQ('pitaJej', { j, d, h, ab, A, B, M, ans: `${j} cm`, work: [`${A}${M} = ${ab} ÷ 2 = ${h} cm`, `O${A} = ${rt(`${h}² + ${d}²`)} = ${rt(h * h + d * d)} = ${j} cm`] }, blPyFig(j, d, h, [A, B, M]));
};
BL.duaPer = r => {
  const j = +r.p(Object.keys(BLDUA)), pr2 = blShuf(r, BLDUA[j]).slice(0, 2), same = r.f() < .5;
  let [[h1, d1], [h2, d2]] = pr2; if (d1 < d2) [[h1, d1], [h2, d2]] = [[h2, d2], [h1, d1]];
  const ab = 2 * h1, cd = 2 * h2, dist = same ? d1 - d2 : d1 + d2;
  const s = blCirc('mu', 3) + blChordIn(d1 / j, ['A', 'B', 'M'], 0, { mp: [20, 100 * d1 / j - 14] }) + blChordIn(d2 / j, ['C', 'D', 'N'], same ? 0 : 180, { c: 'gr', mp: [20, 100 * d2 / j - 14] }) + blO([-18, same ? -12 : 0]);
  return GEN_LQ('duaPer', { j, ab, cd, same, ans: `${dist} cm`, work: [`Distance of AB from O: OM = ${rt(`${j}² − ${h1}²`)} = ${d1} cm.`, `Distance of CD from O: ON = ${rt(`${j}² − ${h2}²`)} = ${d2} cm.`, same ? `Same side: MN = ${d1} − ${d2} = ${dist} cm.` : `Opposite sides: MN = ${d1} + ${d2} = ${dist} cm.`] }, { fig: blSvg(s, 'Circle with two parallel chords') });
};
BL.diaSer = r => {
  const { h, d, j } = blTri(r), ab = 2 * h, t = d / j;
  const s = blCirc('mu', 3) + blLn([0, -100], [0, 100], 'pu', 3) + blChordIn(t, ['A', 'B', 'M'], 0, { mp: [-19, 100 * t - 14] }) + blDot([0, -100]) + blDot([0, 100]) + blTxt([0, -116], 'C') + blTxt([0, 117], 'D') + blO([16, -14]);
  return GEN_LQ('diaSer', { j, ab, d, ans: `${j - d} cm`, work: [`AM = ${ab} ÷ 2 = ${h} cm.`, `OM = ${rt(`${j}² − ${h}²`)} = ${d} cm.`, `MD = OD − OM = ${j} − ${d} = ${j - d} cm.`] }, { fig: blSvg(s, 'Diameter perpendicular to a chord') });
};

/* ---------- 5.3 ---------- */
const blRFig = (lab, useD) => blSvg(blCirc('mu', 3) + (useD ? blLn([-100, 0], [100, 0], 'tr', 4) + blDot([-100, 0]) + blDot([100, 0]) : blLn([0, 0], blP(30), 'tr', 4) + blDot(blP(30))) + blDot([0, 0]) + blTxt(useD ? [0, 16] : [-14, 12], 'O', 'tx', 17) + blTxt(useD ? [0, -18] : blAdd(blP(30, 50), blP(120, 16)), lab, 'tr', 17), 'Circle with measurements');
function blCData(r, pi, useD, u) {
  let j, dd;
  if (pi === 7) { if (useD) { dd = r.p([7, 14, 21, 28, 35, 42, 56, 70]); j = dd / 2; } else { j = r.p([7, 14, 21, 28, 35, 42]); dd = 2 * j; } }
  else if (useD) { dd = r.i(5, 30); j = dd / 2; } else { j = r.i(3, 20); dd = 2 * j; }
  const gv = useD ? `a diameter of ${bn(dd)} ${u}` : `a radius of ${bn(j)} ${u}`, gvb = useD ? `with a diameter of ${bn(dd)} ${u}` : `with a radius of ${bn(j)} ${u}`;
  return { j, dd, gv, gvb, pt: blPiQ(pi), obj: r.p(BLOBJ[u]), u, fig: blRFig(`${bn(useD ? dd : j)} ${u}`, useD) };
}
BL.lilitan = (r, pi, useD) => {
  pi = pi || r.p([7, 7, 3]); useD = useD == null ? r.f() < .4 : useD;
  const u = r.f() < .7 ? 'cm' : 'm', c = blCData(r, pi, useD, u), L = blPiV(pi) * c.dd;
  const work = useD ? ['Circumference = πd', `= ${blPiS(pi)} × ${bn(c.dd)}`, blRes(pi, L, u)] : ['Circumference = 2πr', `= 2 × ${blPiS(pi)} × ${bn(c.j)}`, blRes(pi, L, u)];
  return GEN_LQ('lilitan', Object.assign(c, { ans: blAns(pi, L, u), work }), { fig: c.fig });
};
BL.luas = (r, pi, useD) => {
  pi = pi || r.p([7, 7, 3]); useD = useD == null ? r.f() < .4 : useD;
  const u = r.f() < .7 ? 'cm' : 'm', c = blCData(r, pi, useD, u), A = blPiV(pi) * c.j * c.j;
  const work = (useD ? [`Radius = ${bn(c.dd)} ÷ 2 = ${bn(c.j)} ${u}`] : []).concat([`Area = πr² = ${blPiS(pi)} × ${bn(c.j)}²`, blRes(pi, A, u + '²')]);
  return GEN_LQ('luas', Object.assign(c, { ans: blAns(pi, A, u + '²'), work }), { fig: c.fig });
};
BL.cariJ = (r, kind) => {
  kind = kind || (r.f() < .5 ? 'L' : 'A');
  const pi = r.f() < .7 ? 7 : 3, u = r.p(['cm', 'cm', 'm']), j = pi === 7 ? r.p([7, 14, 21, 28, 35]) : r.p([5, 10, 15, 20]), pt = blPiQ(pi);
  if (kind === 'L') { const L = bn(2 * blPiV(pi) * j); return GEN_LQ('cariJL', { L, u, j, pt, ans: `${j} ${u}`, work: ['Circumference = 2πr', `2 × ${blPiS(pi)} × r = ${L}`, `r = ${L} ÷ ${bn(2 * blPiV(pi))} = ${j} ${u}`.replace(`÷ ${bn(2 * 22 / 7)}`, ('÷ ' + fr(44, 7)))] }); }
  const A = bn(blPiV(pi) * j * j);
  return GEN_LQ('cariJA', { A, u, j, pt, ans: `${j} ${u}`, work: [`πr² = ${A}`, `r² = ${A} ÷ ${blPiS(pi)} = ${j * j}`, `r = ${rt(j * j)} = ${j} ${u}`] });
};
function blArcData(r, pi, easy) {
  for (let t = 0; t < 300; t++) {
    const th = r.p(easy ? [45, 60, 90, 120, 180, 270] : [30, 40, 45, 60, 72, 80, 100, 120, 135, 150, 210, 225, 240, 270, 300]);
    const j = pi === 7 ? r.p([7, 14, 21, 28, 35]) : r.i(4, 20), pv = blPiV(pi);
    const L = th / 360 * 2 * pv * j, S = th / 360 * pv * j * j;
    if (pi === 3 || (blDp2(L) && blDp2(S))) return { th, j, L, S };
  }
  return { th: 90, j: 14, L: 22, S: 154 };
}
BL.lengkok = (r, pi, easy) => {
  pi = pi || r.p([7, 7, 3]);
  const { th, j, L } = blArcData(r, pi, easy), [A, B] = r.p([['A', 'B'], ['P', 'Q'], ['M', 'N'], ['R', 'S']]);
  return GEN_LQ('lengkok', { j, th, A, B, pt: blPiQ(pi), ans: blAns(pi, L, 'cm'), work: [('Length of arc = ' + fr('θ', '360°') + ' × 2πr'), `= ${fr(`${th}°`, '360°')} × 2 × ${blPiS(pi)} × ${j}`, blRes(pi, L, 'cm')] }, { fig: blSekFig(th, r.i(0, 359), { arc: true, th: `${th}°`, jl: `${j} cm`, L: [A, B], c: 'tr' }) });
};
BL.sektor = (r, pi, easy) => {
  pi = pi || r.p([7, 7, 3]);
  const { th, j, S } = blArcData(r, pi, easy), [A, B] = r.p([['A', 'B'], ['P', 'Q'], ['M', 'N'], ['R', 'S']]);
  return GEN_LQ('sektor', { j, th, A, B, pt: blPiQ(pi), ans: blAns(pi, S, 'cm²'), work: [('Area of sector = ' + fr('θ', '360°') + ' × πr²'), `= ${fr(`${th}°`, '360°')} × ${blPiS(pi)} × ${j}²`, blRes(pi, S, 'cm²')] }, { fig: blSekFig(th, r.i(0, 359), { th: `${th}°`, jl: `${j} cm`, L: [A, B], c: 'gr' }) });
};
BL.sudut = (r, kind) => {
  kind = kind || (r.f() < .5 ? 'L' : 'S');
  let a; do a = blArcData(r, 7); while (kind === 'S' && a.th > 180);
  const { th, j, L, S } = a, [A, B] = r.p([['A', 'B'], ['P', 'Q'], ['M', 'N']]), pt = blPiQ(7), fig = blSekFig(th, r.i(0, 359), { arc: kind === 'L', th: 'θ', jl: `${j} cm`, L: [A, B], c: kind === 'L' ? 'tr' : 'gr' });
  if (kind === 'L') return GEN_LQ('sudutL', { j, L: bn(L), A, B, pt, ans: `${th}°`, work: [`${fr('θ', '360°')} × 2 × ${fr(22, 7)} × ${j} = ${bn(L)}`, `${fr('θ', '360°')} × ${bn(44 / 7 * j)} = ${bn(L)}`, `θ = ${bn(L)} ÷ ${bn(44 / 7 * j)} × 360° = ${th}°`] }, { fig });
  return GEN_LQ('sudutS', { j, S: bn(S), A, B, pt, ans: `${th}°`, work: [`${fr('θ', '360°')} × ${fr(22, 7)} × ${j}² = ${bn(S)}`, `${fr('θ', '360°')} × ${bn(22 / 7 * j * j)} = ${bn(S)}`, `θ = ${bn(S)} ÷ ${bn(22 / 7 * j * j)} × 360° = ${th}°`] }, { fig });
};
BL.jejL = r => {
  let a; do a = blArcData(r, 7); while (a.th >= 180);
  const { th, j, L } = a;
  return GEN_LQ('jejL', { th, j, L: bn(L), pt: blPiQ(7), ans: `${j} cm`, work: [`${fr(`${th}°`, '360°')} × 2 × ${fr(22, 7)} × r = ${bn(L)}`, `r = ${bn(L)} × ${fr(360, th)} ÷ ${fr(44, 7)}`, `= ${j} cm`] });
};
BL.roda = r => {
  const D = r.p([35, 42, 49, 56, 63, 70, 77, 84]), n = r.p([25, 50, 100, 125, 200, 250, 500]), c = 22 * D / 7, m = n * c / 100;
  return GEN_LQ('roda', { D, n, c, m, work: [`Circumference of wheel = πd = ${fr(22, 7)} × ${D} = ${c} cm.`, `Distance = ${n} × ${c} = ${bn(n * c)} cm.`, `${bn(n * c)} cm ÷ 100 = ${bn(m)} m.`] });
};
function blTrekFig(Pj, D) {
  const w = 150, h = 80, x0 = -w / 2, y0 = -h / 2, rr = h / 2;
  const d = `M${x0} ${y0} H${x0 + w} A${rr} ${rr} 0 0 1 ${x0 + w} ${y0 + h} H${x0} A${rr} ${rr} 0 0 1 ${x0} ${y0} Z`;
  const s = `<path d="${d}" ${blFill('gr', .18, 4)}/>` + blLn([x0, y0], [x0, y0 + h], 'mu', 2, true) + blLn([x0 + w, y0], [x0 + w, y0 + h], 'mu', 2, true) + blTxt([0, y0 - 16], `${Pj} m`, 'tx', 16) + blTxt([x0 + 22, 0], `${D} m`, 'tx', 15);
  return blSvg(s, 'Track with two semicircles', '-150 -90 300 180');
}
BL.trek = r => {
  const D = r.p([14, 28, 42, 56, 70]), Pj = r.p([50, 60, 80, 100, 120].filter(v => v > D + 10)), per = 2 * Pj + 22 / 7 * D, area = Pj * D + 22 / 7 * (D / 2) ** 2, n = r.p([2, 3, 4, 5]);
  return GEN_LQ('trek', { Pj, D, per, area, n, work: [`Two semicircles = one circumference: ${fr(22, 7)} × ${D} = ${bn(22 / 7 * D)} m.`, `Perimeter = 2 × ${Pj} + ${bn(22 / 7 * D)}`, `= ${bn(per)} m`] }, { fig: blTrekFig(Pj, D) });
};
BL.gelang = r => {
  const [R, rr] = r.p([[14, 7], [21, 14], [21, 7], [28, 14], [28, 21], [35, 28], [35, 14], [42, 35]]), ri2 = +(100 * rr / R).toFixed(2);
  const fig = blSvg(`<path d="M-100 0 A100 100 0 1 0 100 0 A100 100 0 1 0 -100 0 Z M-${ri2} 0 A${ri2} ${ri2} 0 1 0 ${ri2} 0 A${ri2} ${ri2} 0 1 0 -${ri2} 0 Z" fill-rule="evenodd" ${blFill('pu', .28, 3)}/>` + blLn([0, 0], blP(35), 'tx', 2.5) + blLn([0, 0], blP(160, ri2), 'tx', 2.5) + blO([0, 16]), 'Two concentric circles');
  return GEN_LQ('gelang', { R, r: rr, work: ['Shaded area = area of large circle − area of small circle', `= ${fr(22, 7)} × ${R}² − ${fr(22, 7)} × ${rr}²`, `= ${bn(22 / 7 * R * R)} − ${bn(22 / 7 * rr * rr)} = ${bn(22 / 7 * (R * R - rr * rr))}`] }, { fig });
};
BL.pizza = r => {
  const [j, n] = r.p([[14, 4], [14, 8], [21, 6], [21, 12], [28, 8], [28, 4], [7, 4], [35, 10]]);
  let s = blCirc('am', 3);
  for (let i = 0; i < n; i++) s += blLn([0, 0], blP(90 + i * 360 / n), 'am', 2);
  s += `<path d="M0 0 L${blXY(blP(90))} ${blArcA(90, 90 + 360 / n)} Z" ${blFill('pa', .35)}/>` + blDot([0, 0]);
  return GEN_LQ('pizza', { j, n }, { fig: blSvg(s, 'Pizza cut into several equal slices') });
};
BL.separuh = r => {
  const D = r.p([14, 28, 42, 56]);
  const s = `<path d="M-110 30 A110 110 0 0 1 110 30 Z" ${blFill('tr', .22, 3.5)}/>` + blTxt([0, 50], `${D} cm`, 'tx', 17);
  return GEN_LQ('separuh', { D }, { fig: blSvg(s, 'Semicircle', '-150 -100 300 170') });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '5.1': {
    m: [() => BL.namaBah(RG), () => BL.namaBah(RG), () => (Math.random() < .5 ? BL.j2d(RG) : BL.d2j(RG)), () => BL.istilah(RG)],
    s: [() => BL.garis(RG), () => BL.sifatBS(RG, BLBS1), () => BL.sudutMaj(RG)],
    k: [() => BL.k51(RG)]
  },
  '5.2': {
    m: [() => BL.sepPer(RG), () => BL.samaJ(RG), () => BL.sifatPer(RG)],
    s: [() => BL.pitaPer(RG), () => BL.pitaJar(RG)],
    k: [() => BL.pitaJej(RG), () => BL.duaPer(RG), () => BL.diaSer(RG)]
  },
  '5.3': {
    m: [() => BL.lilitan(RG), () => BL.luas(RG), () => BL.lengkok(RG, 7, true), () => BL.sektor(RG, 7, true)],
    s: [() => BL.cariJ(RG), () => BL.sudut(RG), () => BL.lengkok(RG, 3), () => BL.sektor(RG, 3), () => BL.pizza(RG), () => BL.separuh(RG)],
    k: [() => BL.roda(RG), () => BL.trek(RG), () => BL.gelang(RG), () => BL.jejL(RG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
const wq = GEN_LQ;
const BLBAHWS = ['jejari', 'perentas', 'skMin', 'lkMaj', 'tbMin', 'diameter', 'skMaj', 'lkMin', 'tbMaj'];
// 5.1
WG.namaBah = i => BL.namaBah(RW, BLBAHWS[i % BLBAHWS.length], 'PQRSTUXYZ'[i % 9]);
WG.j2d = () => BL.j2d(RW);
WG.d2j = () => BL.d2j(RW);
WG.istilah = i => BL.istilah(RW, [1, 7, 4][i % 3] + wri(0, 1) * 5);
WG.garis = i => BL.garis(RW, i);
WG.sifatBS = i => BL.sifatBS(RW, BLBS1, [0, 5, 7][i % 3] + wri(0, 2));
WG.sudutMaj = () => BL.sudutMaj(RW);
WG.k51 = () => BL.k51(RW);
// 5.2
WG.sepPer = () => BL.sepPer(RW);
WG.samaJ = () => BL.samaJ(RW);
WG.sifatPer = i => BL.sifatPer(RW, i);
WG.pitaPer = () => BL.pitaPer(RW);
WG.pitaJar = () => BL.pitaJar(RW);
WG.pitaJej = () => BL.pitaJej(RW);
WG.duaPer = () => BL.duaPer(RW);
WG.diaSer = () => BL.diaSer(RW);
// 5.3
WG.lilitan = i => BL.lilitan(RW, i % 2 ? 3 : 7, i % 3 === 2);
WG.luas = i => BL.luas(RW, i % 2 ? 3 : 7, i % 3 === 1);
WG.lengkokM = () => BL.lengkok(RW, 7, true);
WG.sektorM = () => BL.sektor(RW, 7, true);
WG.cariJ = i => BL.cariJ(RW, i % 2 ? 'A' : 'L');
WG.sudut = i => BL.sudut(RW, i % 2 ? 'S' : 'L');
WG.lsk3 = i => (i % 2 ? BL.sektor(RW, 3) : BL.lengkok(RW, 3));
WG.separuh = () => BL.separuh(RW);
WG.pizza = () => BL.pizza(RW);
WG.roda = () => BL.roda(RW);
WG.gelang = () => BL.gelang(RW);
WG.trek = () => BL.trek(RW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '5.1': [['m', 'namaBah', 9], ['m', 'j2d', 3], ['m', 'd2j', 3], ['m', 'istilah', 3], ['s', 'garis', 3], ['s', 'sifatBS', 3], ['s', 'sudutMaj', 3], ['k', 'k51', 3]],
  '5.2': [['m', 'sepPer', 8], ['m', 'samaJ', 5], ['m', 'sifatPer', 5], ['s', 'pitaPer', 5], ['s', 'pitaJar', 4], ['k', 'pitaJej', 1], ['k', 'duaPer', 1], ['k', 'diaSer', 1]],
  '5.3': [['m', 'lilitan', 6], ['m', 'luas', 6], ['m', 'lengkokM', 3], ['m', 'sektorM', 3], ['s', 'cariJ', 3], ['s', 'sudut', 2], ['s', 'lsk3', 2], ['s', 'separuh', 1], ['s', 'pizza', 1], ['k', 'roda', 1], ['k', 'gelang', 1], ['k', 'trek', 1]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
// pilihan nombor: jawapan + calon kesilapan biasa (unik, positif)
function blOpts(ans, cands, f) {
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!(c > 0) || !isFinite(c)) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  const st = ans >= 20 ? Math.max(1, Math.round(ans / 10)) : 1;
  for (let k = 1; w.length < 3 && k < 50; k++) { const v = ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * st; if (v <= 0) continue; const s = f(v); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
function blOptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const blF = u => x => `${bn(x)} ${u}`;
const blMcq = (q, fig, o, reveal) => Object.assign({ type: 'mcq', q, fig, opts: o.opts, c: o.c }, reveal ? { reveal } : {});
const BLPARTN = BLBAHK.map(k => BLBAH[k][0]);
const BLFAM = { pusat: ['Radius', 'Diameter', 'Circumference'], jejari: ['Diameter', 'Chord', 'Centre'], diameter: ['Radius', 'Chord', 'Circumference'], perentas: ['Diameter', 'Radius', 'Minor segment'], lkMin: ['Major arc', 'Minor sector', 'Chord'], lkMaj: ['Minor arc', 'Major sector', 'Circumference'], skMin: ['Major sector', 'Minor segment', 'Minor arc'], skMaj: ['Minor sector', 'Major segment', 'Major arc'], tbMin: ['Major segment', 'Minor sector', 'Minor arc'], tbMaj: ['Minor segment', 'Major sector', 'Major arc'], lilitan: ['Diameter', 'Major arc', 'Radius'] };
const CQGEN = {
  bahagian: [
    () => { const part = pick(BLBAHK), lab = pick(['P', 'Q', 'R', 'X']), ans = BLBAH[part][0]; return blMcq(`What is the name of the part labelled ${lab}?`, blBahFig(part, lab, ri(0, 359), RG), blOptsT(ans, BLFAM[part].concat(shuffle(BLPARTN)))); },
    () => {
      if (Math.random() < .5) { const j = pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 2.5, 4.5, 6.5]); return blMcq(`The radius of the circle is ${bn(j)} cm. What is its diameter?`, blRFig(`${bn(j)} cm`, false), blOpts(2 * j, [j / 2, j, 4 * j, j + 2], blF('cm'))); }
      const L = shuffle(['A', 'B', 'C', 'D', 'E', 'K', 'P', 'Q']).slice(0, 5), [A, B, C, D, E] = L, k = ri(0, 1);
      const ans = k ? `${C}${D}` : `${A}${B}`;
      return blMcq(k ? 'Which line is a chord that is <b>not</b> a diameter?' : 'Which line is a <b>diameter</b>?', blGarisFig(ri(0, 359), L), blOptsT(ans, [`${A}${B}`, `${C}${D}`, `O${E}`, `O${A}`, `O${B}`]));
    },
    () => {
      if (Math.random() < .5) { const th = pick([50, 70, 80, 100, 110, 125, 140, 150]), mid = ri(0, 359); return blMcq(`The angle of the minor sector is ${th}°. What is the angle of the major sector?`, blSekFig(th, mid, { th: `${th}°`, c: 'tr' }), blOpts(360 - th, [180 - th, 180 + th, 2 * th], x => `${bn(x)}°`)); }
      const t = shuffle(BLBS1.filter(s => s[1]))[0], f = shuffle(BLBS1.filter(s => !s[1])).slice(0, 3).map(s => s[0]);
      const opts = shuffle([t[0], ...f]);
      return { type: 'mcq', q: 'Which statement is <b>true</b>?', fig: blBahFig(pick(['diameter', 'skMin', 'tbMin']), '', ri(0, 359), RG), opts, c: opts.indexOf(t[0]) };
    }
  ],
  perentas: [
    () => { const [A, B, M] = ['A', 'B', 'M'], am = ri(3, 14), ab = 2 * am; return blMcq(`OM is perpendicular to the chord AB. AB = ${ab} cm. What is the length of AM?`, blChordFig(pick([.4, .5, .6]), [A, B, M]), blOpts(am, [ab, am / 2, 2 * ab, am + 2], blF('cm'))); },
    () => {
      const { h, d, j } = blTri(RG), F = blPyFig(j, d, h, ['A', 'B', 'M']);
      const rev = blChordIn(d / j, ['', '', ''], 0, { tri: true, labs: { am: `${h}` } });
      if (Math.random() < .5) return blMcq(`OA = ${j} cm and OM = ${d} cm. What is the length of the chord AB?`, F.fig, blOpts(2 * h, [h, j + d, 2 * d, 2 * j, j - d], blF('cm')), rev);
      return blMcq(`Radius = ${j} cm and AB = ${2 * h} cm. What is the distance OM?`, F.fig, blOpts(d, [h, j - h, j + h, 2 * d, j], blF('cm')), rev);
    },
    () => {
      if (Math.random() < .35) { const { h, d } = blTri(RG); return blMcq(`The chords AB and CD are equal in length. OM = ${d} cm is the distance of AB from the centre. What is the distance of CD from the centre?`, BL.samaJ(RG).fig, blOpts(d, [2 * d, d / 2, h, d + h], blF('cm'))); }
      const { h, d, j } = blTri(RG), F = blPyFig(j, d, h, ['A', 'B', 'M']);
      return blMcq(`AB = ${2 * h} cm and OM = ${d} cm. What is the radius OA?`, F.fig, blOpts(j, [h + d, 2 * j, 2 * h, Math.round(Math.sqrt(4 * h * h + d * d))], blF('cm')), blChordIn(d / j, ['', '', ''], 0, { tri: true, labs: { am: `${h}`, om: `${d}` } }));
    }
  ],
  lilitanLuas: [
    () => { const j = pick([7, 14, 21, 28, 35]), L = 44 * j / 7; return blMcq(`Radius = ${j} cm. What is the circumference of the circle? (π = ${fr(22, 7)})`, blRFig(`${j} cm`, false), blOpts(L, [L / 2, 2 * L, 22 / 7 * j * j, 22 / 7 * j], blF('cm'))); },
    () => {
      if (Math.random() < .5) { const j = pick([7, 14, 21, 28]), A = 22 / 7 * j * j; return blMcq(`Radius = ${j} cm. What is the area of the circle? (π = ${fr(22, 7)})`, blRFig(`${j} cm`, false), blOpts(A, [44 / 7 * j, 22 / 7 * 4 * j * j, 22 / 7 * j * 2, A / 2], x => `${bn(x)} cm²`)); }
      const dd = pick([14, 28, 42, 56]), A = 22 / 7 * dd * dd / 4; return blMcq(`Diameter = ${dd} cm. What is the area of the circle? (π = ${fr(22, 7)})`, blRFig(`${dd} cm`, true), blOpts(A, [22 / 7 * dd * dd, 22 / 7 * dd, 4 * A, A / 2], x => `${bn(x)} cm²`));
    },
    () => {
      const j = pick([7, 14, 21, 28, 35]);
      if (Math.random() < .5) return blMcq(`The circumference of a circle is ${bn(44 * j / 7)} cm. What is its radius? (π = ${fr(22, 7)})`, blRFig('r = ?', false), blOpts(j, [2 * j, j / 2, j + 7, 44 * j / 7 / 2], blF('cm')));
      return blMcq(`The area of a circle is ${bn(22 / 7 * j * j)} cm². What is its radius? (π = ${fr(22, 7)})`, blRFig('r = ?', false), blOpts(j, [j * j, 2 * j, j / 2, j + 7], blF('cm')));
    }
  ],
  lengkokSektor: [
    () => { const { th, j, L } = blArcData(RG, 7, true), mid = ri(0, 359); return blMcq(`Radius = ${j} cm, angle = ${th}°. What is the length of arc? (π = ${fr(22, 7)})`, blSekFig(th, mid, { arc: true, th: `${th}°`, jl: `${j} cm` }), blOpts(L, [th / 360 * 22 / 7 * j * j, 2 * L, 44 / 7 * j, L / 2], blF('cm'))); },
    () => { const { th, j, S, L } = blArcData(RG, 7, true), mid = ri(0, 359); return blMcq(`Radius = ${j} cm, angle = ${th}°. What is the area of the sector? (π = ${fr(22, 7)})`, blSekFig(th, mid, { th: `${th}°`, jl: `${j} cm`, c: 'gr' }), blOpts(S, [L, 2 * S, 22 / 7 * j * j, S / 2], x => `${bn(x)} cm²`)); },
    () => {
      const { th, j, S, L } = blArcData(RG, 7), mid = ri(0, 359), A = Math.random() < .5;
      return blMcq(A ? `Radius = ${j} cm and length of arc = ${bn(L)} cm. What is θ? (π = ${fr(22, 7)})` : `Radius = ${j} cm and area of sector = ${bn(S)} cm². What is θ? (π = ${fr(22, 7)})`, blSekFig(th, mid, { arc: A, th: 'θ', jl: `${j} cm`, c: A ? 'tr' : 'gr' }), blOpts(th, [360 - th, th / 2, 2 * th, th + 30], x => `${bn(x)}°`));
    }
  ]
};
const CQT = { bahagian: 'Parts of a circle', perentas: 'Properties of chords', lilitanLuas: 'Circumference & area', lengkokSektor: 'Arcs & sectors' };
function blCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.bahagian;
  // aras lebih tinggi kadang-kadang mengulang soalan aras lebih rendah supaya pelbagai
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['bahagian', 'bahagian', 'perentas', 'lilitanLuas'] : Object.keys(CQT);
  return blCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return blCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
