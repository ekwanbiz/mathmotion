'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py isomove; jangan sunting dengan tangan. */
/* =================== ISOMOVE · SOALAN BAB =================== */
// Semua soalan bab ini datang daripada BANK (50 soalan / subtopik, gaya buku teks T2 KSSM).
// Satu bank dipakai oleh Latihan (GEN), Lembaran Kerja (WSPLAN/WG), Cabaran 60 Saat (gq),
// Kuiz Online & game kelas (CQT/cq). Dimuat selepas teras/asas.js.
/* =================== BANK SOALAN GAYA BUKU TEKS (50 soalan / subtopik) ===================
   Setiap item: { l:'m'|'s'|'k', q, fig?, a (jawapan betul ringkas), x:[3 pengganggu], ans? (jawapan penuh), work[] }
   Satu bank dipakai oleh Latihan (GEN), Lembaran Kerja (WSPLAN/WG), Kuiz Online & game kelas (cq), Cabaran 60 Saat (gq). */
const BK = (() => {
  const nrm = P => { const mx = Math.min(...P.map(p => p[0])), my = Math.min(...P.map(p => p[1])); return P.map(([x, y]) => [x - mx, y - my]); };
  const at = (P, ox, oy) => nrm(P).map(([x, y]) => [x + ox, y + oy]);
  const op = {
    tr: P => P,
    ref: P => P.map(([x, y]) => [-x, y]),
    refx: P => P.map(([x, y]) => [x, -y]),
    r90: P => P.map(([x, y]) => [-y, x]),
    r180: P => P.map(([x, y]) => [-x, -y]),
    r270: P => P.map(([x, y]) => [y, -x]),
    sh: P => P.map(([x, y]) => [x + y, y]),            // ricih: rupa bentuk berubah
    st: P => P.map(([x, y]) => [x * 2, y]),            // regang: rupa bentuk berubah
    sc: P => P.map(([x, y]) => [x * 2, y * 2]),        // saiz berubah
    sc15: P => P.map(([x, y]) => [x * 1.5, y * 1.5])
  };
  const SH = {
    L: [[0, 0], [3, 0], [3, 1], [1, 1], [1, 4], [0, 4]],
    trap: [[0, 0], [4, 0], [3, 2], [0, 2]],
    seg3: [[0, 0], [4, 0], [1, 3]],
    sisi4: [[0, 0], [3, 0], [4, 3], [1, 2]],
    pent: [[0, 0], [3, 0], [3, 2], [1, 3], [0, 2]],
    kecil: [[0, 0], [2, 0], [2, 1], [1, 2], [0, 1]]
  };
  const W = P => Math.max(...P.map(p => p[0])), H = P => Math.max(...P.map(p => p[1]));
  // dua bentuk sebelah-menyebelah
  function pair(sh, f, o) {
    o = o || {};
    const A = at(SH[sh], 0, 0), B0 = nrm(op[f](SH[sh])), gap = 2;
    const hh = Math.max(H(A), H(B0));
    const A2 = at(A, 0, Math.round((hh - H(A)) / 2)), B = at(B0, W(A) + gap, Math.round((hh - H(B0)) / 2));
    return { A: A2, B, w: W(B), h: hh };
  }
  const itemsOf = (A, B, cA, cB) => [{ t: 'poly', pts: A, c: cA || 'tr' }, { t: 'poly', pts: B, c: cB || 'pa' }];
  function fig2(sh, f, lab) {
    const p = pair(sh, f);
    const it = itemsOf(p.A, p.B);
    if (lab !== false) {
      it.push({ t: 'text', x: W(p.A) / 2, y: -0.75, s: 'Object', c: 'tr' });
      it.push({ t: 'text', x: (Math.min(...p.B.map(q => q[0])) + p.w) / 2, y: -0.75, s: 'Image', c: 'pa' });
    }
    return plot({ x0: -1, x1: p.w + 1, y0: -1.5, y1: p.h + 1, axes: false, items: it, label: 'Object and image', u: 34 });
  }
  // 4 panel (a)–(d)
  function fig4(list) {
    const parts = list.map(([sh, f]) => {
      const p = pair(sh, f);
      return plot({ x0: -1, x1: Math.max(p.w + 1, 9), y0: -1, y1: Math.max(p.h + 1, 5), axes: false, items: itemsOf(p.A, p.B), label: 'Pair of shapes', u: 26 });
    });
    const vb = s => s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
    const inner = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    const cw = Math.max(...parts.map(s => vb(s)[0])), ch = Math.max(...parts.map(s => vb(s)[1]));
    let out = '';
    parts.forEach((s, i) => {
      const [w, h] = vb(s), x = (i % 2) * (cw + 20), y = Math.floor(i / 2) * (ch + 34);
      out += `<text x="${x + 4}" y="${y + 22}" style="fill:var(--tx)" font-size="20" font-weight="800">(${'abcd'[i]})</text>`;
      out += `<svg x="${x}" y="${y + 26}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner(s)}</svg>`;
    });
    return `<svg viewBox="0 0 ${2 * cw + 20} ${2 * ch + 60}" role="img" aria-label="Empat pasangan bentuk (a) hingga (d)" font-family="Inter, sans-serif">${out}</svg>`;
  }
  // label bucu & sisi di luar poligon
  const cen = P => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
  function vlab(P, letters, c) {
    const n = P.length, area = P.reduce((s, [x, y], i) => s + x * P[(i + 1) % n][1] - P[(i + 1) % n][0] * y, 0), sg = Math.sign(area) || 1;
    return P.map(([x, y], i) => {
      const [ax, ay] = P[(i + n - 1) % n], [bx, by] = P[(i + 1) % n];
      const u1 = [x - ax, y - ay], u2 = [x - bx, y - by], l1 = Math.hypot(...u1), l2 = Math.hypot(...u2);
      let dx = u1[0] / l1 + u2[0] / l2, dy = u1[1] / l1 + u2[1] / l2;
      const cross = (x - ax) * (by - y) - (y - ay) * (bx - x);
      if (cross * sg < 0) { dx = -dx; dy = -dy; }          // bucu cekung: label ke luar
      const d = Math.hypot(dx, dy) || 1;
      return { t: 'text', x: x + dx / d * .55, y: y + dy / d * .55 - .2, s: letters[i], c, size: 18 };
    });
  }
  function slab(P, vals, c) {
    const [cx, cy] = cen(P);
    return P.map(([x, y], i) => {
      if (vals[i] == null) return null;
      const [x2, y2] = P[(i + 1) % P.length], mx = (x + x2) / 2, my = (y + y2) / 2, dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy) || 1;
      return { t: 'text', x: mx + dx / d * .55, y: my + dy / d * .55 - .2, s: vals[i], c: c || 'mu', size: 14 };
    }).filter(Boolean);
  }
  // objek berlabel + imej berlabel (imej[i] sepadan objek[i])
  function figMap(O, f, ol, il, o) {
    o = o || {};
    const A = at(O, 0, 0), B0 = nrm(op[f](O)), hh = Math.max(H(A), H(B0));
    const A2 = at(A, 0, (hh - H(A)) / 2), B = at(B0, W(A) + 3, (hh - H(B0)) / 2);
    const it = itemsOf(A2, B).concat(vlab(A2, ol, 'tr'), vlab(B, il, 'pa'));
    if (o.sa) it.push(...slab(A2, o.sa)); if (o.sb) it.push(...slab(B, o.sb));
    return plot({ x0: -1, x1: W(B) + 1, y0: -1, y1: hh + 1, axes: false, items: it, label: 'Labelled object and image', u: 40 });
  }
  return { fig2, fig4, figMap, SH, op };
})();

const BANK = {};
BANK['11.1'] = (() => {
  const Q = [];
  const add = (l, q, a, x, work, ex) => Q.push(Object.assign({ l, q, a, x, work: work || [] }, ex || {}));

  /* ---- Mudah: konsep (6) ---- */
  add('m', 'In a transformation, the original shape before the transformation is called the ____.', 'Object', ['Image', 'Axis', 'Vector'],
    ['Before the transformation, the original shape is called the <b>object</b>.', 'After the transformation, the shape is called the image.']);
  add('m', 'The shape produced after a transformation is called the ____.', 'Image', ['Object', 'Centre', 'Angle'],
    ['The original shape is the object.', 'The shape produced after a transformation is called the <b>image</b>.']);
  add('m', 'Two objects are congruent if both have ____.', 'the same shape and size', ['the same shape, different size', 'the same size, different shape', 'the same orientation only'],
    ['Congruent means having <b>the same shape and the same size</b>.', 'Orientation is not taken into account.']);
  add('m', 'What is meant by orientation?', 'The direction of an object', ['The size of an object', 'The area of an object', 'The number of vertices of an object'],
    ['Orientation is the <b>direction</b> of something.', 'For example, clockwise, anticlockwise, left and right.'],
    { ans: 'The direction of an object, for example clockwise, anticlockwise, left or right' });
  add('m', 'A transformation involves the ____ of points on a plane.', 'transfer', ['enlargement', 'cutting', 'addition'],
    ['A transformation involves the <b>transfer</b> of points on a plane.', 'Every point of the object follows the same pattern of movement.']);
  add('m', 'Every point on the object is mapped to exactly one point on the image. What is this mapping called?', 'One-to-one mapping', ['One-to-many mapping', 'Many-to-one mapping', 'Many-to-many mapping'],
    ['One point of the object corresponds to <b>one</b> point of the image only.', 'So the mapping is a one-to-one mapping.']);

  /* ---- Mudah: situasi harian (4) ---- */
  add('m', 'A 10 sen coin and a 20 sen coin are both round. Are the two coins congruent?', 'No, their sizes are different', ['Yes, their shapes are the same', 'Yes, both are round', 'No, their shapes are different'],
    ['Both coins are round, so their shapes are the same.', 'But the 20 sen coin is bigger.', 'Same shape but different size → <b>not congruent</b> (only similar).']);
  add('m', 'Two 10 sen coins are placed on a table. Are the two coins congruent?', 'Yes, their shape and size are the same', ['No, their positions are different', 'No, their orientations are different', 'Yes, because their colours are the same'],
    ['All 10 sen coins have the same shape and size.', 'Position is not taken into account.', 'So both are <b>congruent</b>.']);
  add('m', 'Akmal walks from his house to the bus stop. What changes about Akmal?', 'His position', ['His size', 'His shape', 'His size and shape'],
    ['Akmal moves from one place to another.', 'His shape and size do not change.', 'Only his <b>position</b> changes.']);
  add('m', 'The blades of a ceiling fan spin. Do the shape and size of the fan blades change?', 'They do not change', ['The shape changes', 'The size changes', 'The shape and size change'],
    ['The fan blades only spin about one point.', 'Their position and orientation change.', 'Their shape and size <b>do not change</b>.'],
    { ans: 'They do not change; only the position and orientation change' });

  /* ---- Mudah: transformasi atau bukan (7) ---- */
  const TY = 'A transformation, the shape does not change', TN = 'Not a transformation, the shape changes';
  const tfX = ok => ok ? [TN, 'A transformation, the shape changes', 'Not a transformation, the position changes'] : [TY, 'A transformation, the shape changes', 'Not a transformation, the position changes'];
  const tfW = ok => ok ? ['Compare the shapes of the object and the image.', 'The shape of the image is <b>the same</b> as the object; only the position or orientation changes.', 'So this is a transformation.'] : ['Compare the shapes of the object and the image.', 'The shape of the image <b>changes</b> (the angles and sides are not the same).', 'So this is not a transformation.'];
  [['L', 'tr', 1, 'Does the diagram below show a transformation? Give a reason.'],
   ['trap', 'sh', 0, 'The object (blue) is mapped to the image (orange). Is this a transformation? Why?'],
   ['seg3', 'r90', 1, 'The diagram below shows an object and an image. Is this a transformation? Give a reason.'],
   ['pent', 'ref', 1, 'Is the image (orange) produced by a transformation of the object (blue)? Explain.'],
   ['sisi4', 'st', 0, 'Does the diagram below show a transformation? Give a reason.'],
   ['L', 'sh', 0, 'The object (blue) and the image (orange) are shown below. Is this a transformation? Why?'],
   ['trap', 'ref', 1, 'The diagram below shows an object and an image. Is this a transformation? Give a reason.']
  ].forEach(([sh, f, ok, q]) => add('m', q, ok ? TY : TN, tfX(ok), tfW(ok), { fig: BK.fig2(sh, f) }));

  /* ---- Mudah: kongruen atau tidak (8) ---- */
  const KY = 'Congruent, the shape and size are the same', KS = 'Not congruent, the size is not the same', KB = 'Not congruent, the shape is not the same', KO = 'Not congruent, the orientation is different';
  const kgW = { Y: ['Compare the shape and size of both diagrams.', 'The shape and size are <b>the same</b>; only the position or orientation is different.', 'So both are congruent.'],
    S: ['The shapes of both diagrams are the same.', 'But their sizes are <b>not the same</b>.', 'So they are not congruent.'],
    B: ['Compare the angles and sides of both diagrams.', 'The shapes are <b>not the same</b>.', 'So they are not congruent.'] };
  const kgA = { Y: KY, S: KS, B: KB }, kgX = { Y: [KS, KB, KO], S: [KY, KB, KO], B: [KY, KS, KO] };
  [['seg3', 'r90', 'Y', 'Are the two diagrams below congruent? State why.'],
   ['L', 'sc', 'S', 'Identify whether the pair of diagrams below is congruent and state why.'],
   ['trap', 'ref', 'Y', 'Is the pair of diagrams below congruent? State why.'],
   ['sisi4', 'tr', 'Y', 'Identify whether the pair of diagrams below is congruent and state why.'],
   ['kecil', 'sc', 'S', 'Are the two diagrams below congruent? State why.'],
   ['L', 'r180', 'Y', 'Is the pair of diagrams below congruent? State why.'],
   ['seg3', 'sc', 'S', 'Identify whether the pair of diagrams below is congruent and state why.'],
   ['sisi4', 'sh', 'B', 'Are the two diagrams below congruent? State why.']
  ].forEach(([sh, f, k, q]) => add('m', q, kgA[k], kgX[k], kgW[k], { fig: BK.fig2(sh, f, false) }));

  /* ---- Sederhana: pilih satu daripada (a)–(d) (4) ---- */
  const AD = ['(a)', '(b)', '(c)', '(d)'], adX = c => AD.filter(v => v !== c);
  add('s', 'Which of the following diagrams does <b>not</b> show a transformation?', '(c)', adX('(c)'),
    ['Check the shape of the object and the image in each diagram.', '(a), (b) and (d): the shape does not change.', '(c): the shape changes, so it is <b>not a transformation</b>.'],
    { fig: BK.fig4([['L', 'tr'], ['seg3', 'r90'], ['trap', 'sh'], ['pent', 'ref']]) });
  add('s', 'Which of the following diagrams does <b>not</b> show a transformation?', '(a)', adX('(a)'),
    ['Check the shape of the object and the image in each diagram.', '(a): the shape changes, so it is <b>not a transformation</b>.', '(b), (c) and (d): the shape does not change.'],
    { fig: BK.fig4([['sisi4', 'st'], ['L', 'r180'], ['trap', 'tr'], ['seg3', 'ref']]) });
  add('s', 'Which of the following pairs of diagrams is congruent?', '(d)', adX('(d)'),
    ['Congruent means the same shape and the same size.', '(a) and (c): the sizes are not the same. (b): the shapes are not the same.', '(d): the shape and size are the same, so they are <b>congruent</b>.'],
    { fig: BK.fig4([['seg3', 'sc'], ['L', 'sh'], ['kecil', 'sc'], ['trap', 'r180']]) });
  add('s', 'Which of the following pairs of diagrams is congruent?', '(b)', adX('(b)'),
    ['Congruent means the same shape and the same size.', '(b): the shape and size are the same although the orientation is different, so they are <b>congruent</b>.', '(a) and (d): the sizes are not the same. (c): the shapes are not the same.'],
    { fig: BK.fig4([['L', 'sc'], ['pent', 'ref'], ['trap', 'st'], ['kecil', 'sc']]) });

  /* ---- Sederhana: padanan titik, sisi, sudut (10) ---- */
  const mapQs = (O, f, ol, il, list) => {
    const fig = BK.figMap(O, f, ol, il), n = ol.length, I = c => il[ol.indexOf(c)];
    list.forEach(([kind, s, q]) => {
      let a, x, w;
      if (kind === 'pt') { a = I(s); x = il.split('').filter(c => c !== a).slice(0, 3); w = [`Find the vertex of the image that is in the same position as vertex ${s} on the object.`, `The image of point ${s} is <b>${a}</b>.`]; }
      if (kind === 'obj') { a = ol[il.indexOf(s)]; x = ol.split('').filter(c => c !== a).slice(0, 3); w = [`Point ${s} on the image corresponds to one vertex of the object.`, `The object of point ${s} is <b>${a}</b>.`]; }
      if (kind === 'sisi') {
        a = I(s[0]) + I(s[1]);
        const i0 = ol.indexOf(s[0]), cand = [];
        for (let k = 0; k < n; k++) { const e = il[k] + il[(k + 1) % n]; if (e !== a && e.split('').reverse().join('') !== a) cand.push(e); }
        x = cand.slice(0, 3); w = [`The image of ${s[0]} is ${I(s[0])} and the image of ${s[1]} is ${I(s[1])}.`, `So the image of side ${s} is <b>${a}</b>.`];
      }
      if (kind === 'sud') {
        a = '∠' + I(s[0]) + I(s[1]) + I(s[2]);
        const cand = [];
        for (let k = 0; k < n; k++) { const v = '∠' + il[(k + n - 1) % n] + il[k] + il[(k + 1) % n]; if (il[k] !== I(s[1])) cand.push(v); }
        x = cand.slice(0, 3); w = [`Match each vertex: ${s[0]} → ${I(s[0])}, ${s[1]} → ${I(s[1])}, ${s[2]} → ${I(s[2])}.`, `So the image of ∠${s} is <b>${a}</b>.`];
      }
      add('s', q, a, x, w, { fig });
    });
  };
  mapQs(BK.SH.pent, 'r90', 'ABCDE', 'RSTPQ', [
    ['pt', 'C', 'Pentagon ABCDE (blue) is mapped to a pentagon (orange) under a transformation. State the image of point C.'],
    ['sisi', 'AB', 'Pentagon ABCDE is mapped to the orange pentagon under a transformation. State the image of side AB.'],
    ['sud', 'BCD', 'Pentagon ABCDE is mapped to the orange pentagon under a transformation. State the image of ∠BCD.'],
    ['obj', 'Q', 'The orange pentagon is the image of pentagon ABCDE. State the object of point Q.']]);
  mapQs(BK.SH.L, 'ref', 'ABCDEF', 'NMLKQP', [
    ['pt', 'D', 'The diagram below shows ABCDEF is the object and the orange shape is the image. State the image of point D.'],
    ['sisi', 'EF', 'ABCDEF is the object and the orange shape is the image. State the image of line EF.'],
    ['obj', 'L', 'ABCDEF is the object and the orange shape is the image. State the object of point L.']]);
  mapQs(BK.SH.sisi4, 'r180', 'ABCD', 'YZWX', [
    ['pt', 'B', 'Quadrilateral ABCD is mapped to the orange quadrilateral under a transformation. Identify the image of vertex B.'],
    ['sud', 'DAB', 'Quadrilateral ABCD is mapped to the orange quadrilateral. Identify the image of ∠DAB.'],
    ['sisi', 'CD', 'Quadrilateral ABCD is mapped to the orange quadrilateral. Identify the image of length CD.']]);

  /* ---- Sederhana & Sukar: dua segi tiga kongruen (6) ---- */
  const T1 = [[0, 0], [4, 0], [0, 3]];            // PQR: PQ = 4, QR = 5, RP = 3
  const f1 = BK.figMap(T1, 'r90', 'PQR', 'BCA', { sa: ['4 cm', '5 cm', '3 cm'], sb: ['4 cm', '5 cm', '3 cm'] });
  add('s', 'Triangle PQR and triangle ABC below are congruent. Which side of triangle ABC corresponds to side PQ?', 'BC', ['AB', 'CA', 'PQ'],
    ['PQ = 4 cm.', 'The side of triangle ABC with a length of 4 cm is <b>BC</b>.'], { fig: f1 });
  add('s', 'Triangle PQR and triangle ABC below are congruent. Which angle corresponds to ∠PQR?', '∠BCA', ['∠CAB', '∠ABC', '∠PRQ'],
    ['P corresponds to B, Q corresponds to C, R corresponds to A.', 'So ∠PQR corresponds to <b>∠BCA</b>.'], { fig: f1 });
  add('s', 'Triangle PQR and triangle ABC below are congruent. Which side of triangle PQR corresponds to side AB?', 'RP', ['PQ', 'QR', 'BC'],
    ['AB = 3 cm.', 'The side of triangle PQR with a length of 3 cm is <b>RP</b>.'], { fig: f1 });
  const T2 = [[0, 0], [5, 0], [1.5, 2.5]];        // KLM: KL = 11, LM = 8, MK = 5 (tidak ikut skala)
  const f2 = BK.figMap(T2, 'ref', 'KLM', 'XZY', { sa: ['11 cm', '8 cm', '5 cm'], sb: ['11 cm', '8 cm', '5 cm'] });
  add('k', 'Triangle KLM and triangle XYZ are congruent (the diagram is not drawn to scale). Complete: the side that corresponds to LM is ____ and the angle that corresponds to ∠KLM is ____.', 'ZY; ∠XZY', ['XY; ∠XYZ', 'ZY; ∠XYZ', 'XZ; ∠ZXY'],
    ['LM = 8 cm, so the corresponding side is ZY (8 cm).', 'K → X, L → Z, M → Y.', 'So ∠KLM corresponds to <b>∠XZY</b>.'], { fig: f2, ans: 'LM ↔ ZY; ∠KLM ↔ ∠XZY' });
  add('k', 'Triangle KLM and triangle XYZ are congruent (the diagram is not drawn to scale). Given ∠LKM = 38°. Which angle in triangle XYZ is 38°?', '∠ZXY', ['∠XYZ', '∠XZY', '∠KLM'],
    ['K corresponds to X because the sides of 11 cm and 5 cm meet at K and at X.', 'Corresponding angles are equal.', 'So <b>∠ZXY</b> = 38°.'], { fig: f2 });
  add('k', 'Triangle KLM and triangle XYZ are congruent (the diagram is not drawn to scale). Calculate the perimeter of triangle XYZ.', '24 cm', ['19 cm', '16 cm', '48 cm'],
    ['Congruent triangles have sides of equal length.', 'Perimeter of XYZ = 11 + 8 + 5 = <b>24 cm</b>.'], { fig: f2 });

  /* ---- Sukar: penyelesaian masalah kekongruenan (5) ---- */
  add('k', 'Triangle ABC is congruent to triangle PQR, with A corresponding to P, B corresponding to Q and C corresponding to R. Given ∠A = 48° and ∠B = 75°. Calculate ∠R.', '57°', ['48°', '75°', '123°'],
    ['∠C = 180° − 48° − 75° = 57°.', 'C corresponds to R, so ∠R = ∠C = <b>57°</b>.']);
  add('k', 'Quadrilateral ABCD is congruent to quadrilateral PQRS. Given AB = 7 cm, BC = 5 cm, CD = 6 cm and DA = 4 cm. Calculate the perimeter of quadrilateral PQRS.', '22 cm', ['18 cm', '11 cm', '44 cm'],
    ['Congruent shapes have corresponding sides of equal length.', 'Perimeter of PQRS = perimeter of ABCD = 7 + 5 + 6 + 4 = <b>22 cm</b>.']);
  add('k', 'Triangle KLM is congruent to triangle XYZ, with K ↔ X, L ↔ Y and M ↔ Z. Given KL = 9 cm, LM = 12 cm and ∠KLM = 90°. Calculate the area of triangle XYZ.', '54 cm²', ['108 cm²', '21 cm²', '42 cm²'],
    ['XY = KL = 9 cm, YZ = LM = 12 cm and ∠XYZ = 90°.', 'Area = ' + fr(1, 2) + ' × 9 × 12 = <b>54 cm²</b>.']);
  add('k', 'Two rectangles are congruent. One of them measures 8 cm × 5 cm. Calculate the area of the other rectangle.', '40 cm²', ['13 cm²', '26 cm²', '80 cm²'],
    ['Congruent shapes have the same size.', 'So its measurements are also 8 cm × 5 cm.', 'Area = 8 × 5 = <b>40 cm²</b>.']);
  add('k', 'Triangle DEF is congruent to triangle RST, with D ↔ R, E ↔ S and F ↔ T. Given ∠D = 2x°, ∠S = 70° and ∠T = 50°. Find the value of x.', 'x = 30', ['x = 60', 'x = 35', 'x = 25'],
    ['∠R = 180° − 70° − 50° = 60°.', 'D corresponds to R, so 2x = 60.', '<b>x = 30</b>.']);
  return Q;
})();


/* ---------- pembantu rajah satah Cartes & pengganggu ---------- */
const BK2 = (() => {
  const bnd = (all, pad) => { const xs = all.map(p => p[0]).concat(0), ys = all.map(p => p[1]).concat(0); return { x0: Math.floor(Math.min(...xs)) - pad, x1: Math.ceil(Math.max(...xs)) + pad, y0: Math.floor(Math.min(...ys)) - pad, y1: Math.ceil(Math.max(...ys)) + pad }; };
  // o = { pts:[[x,y,label,col]], polys:[[pts,col,dash]], lines:[[a,b,col,dash,label]], axes, pad, extra:[[x,y]] }
  function cart(o) {
    const all = [];
    (o.pts || []).forEach(p => all.push([p[0], p[1]]));
    (o.polys || []).forEach(p => all.push(...p[0]));
    (o.extra || []).forEach(p => all.push(p));
    const b = bnd(all, o.pad == null ? 1 : o.pad), it = [];
    (o.lines || []).forEach(([a, c2, col, dash, lab]) => {
      it.push({ t: 'line', a, b: c2, c: col || 'pa', dash: dash !== false, w: 3 });
      if (lab) it.push({ t: 'text', x: c2[0] + .2, y: c2[1] + .3, s: lab, c: col || 'pa', anchor: 'start', size: 15 });
    });
    (o.polys || []).forEach(([pts, c, dash]) => it.push({ t: 'poly', pts, c, dash }));
    (o.pts || []).forEach(([x, y, l, c, dx, dy]) => it.push({ t: 'pt', x, y, l, c: c || 'tr', dx, dy }));
    if (o.axes === false) { b.x0 = Math.min(b.x0, ...all.map(p => p[0])); }
    return plot(Object.assign(b, { axes: o.axes !== false, items: it, label: o.label || 'Diagram on a grid', u: o.u || 34 }));
  }
  // pengganggu titik: buang yang sama dengan jawapan / berulang
  function dPts(ans, cands) {
    const k = p => p[0] + ',' + p[1], seen = new Set([k(ans)]), out = [];
    cands = cands.concat([[ans[0] + 1, ans[1]], [ans[0], ans[1] - 1], [ans[0] - 1, ans[1] + 1], [ans[1], ans[0]]]);
    for (const c of cands) { if (!seen.has(k(c))) { seen.add(k(c)); out.push(c); } if (out.length === 3) break; }
    return out;
  }
  const dNum = (ans, cands) => { const seen = new Set([String(ans)]), out = []; for (const c of cands) { if (!seen.has(String(c))) { seen.add(String(c)); out.push(c); } if (out.length === 3) break; } return out; };
  const rot = (x, y, cx, cy, t) => { const dx = x - cx, dy = y - cy; return t === 90 ? [cx - dy, cy + dx] : t === 180 ? [cx - dx, cy - dy] : [cx + dy, cy - dx]; }; // t: 90 lawan, 180, 270 lawan (=90 ikut)
  return { cart, dPts, dNum, rot };
})();

/* ======================= 11.2 TRANSLASI ======================= */
BANK['11.2'] = (() => {
  const Q = [], add = (l, q, a, x, work, ex) => Q.push(Object.assign({ l, q, a, x, work: work || [] }, ex || {}));
  const V = (a, b) => vec(a, b), PP = p => P(p[0], p[1]);
  const vX = (a, b) => [V(b, a), V(-a, -b), V(a, -b), V(-a, b), V(a + 1, b), V(a, b - 1)].filter(s => s !== V(a, b)).filter((s, i, A) => A.indexOf(s) === i).slice(0, 3);
  const arahW = (a, b) => [`${a > 0 ? 'To the right → positive' : a < 0 ? 'To the left → negative' : 'No horizontal movement → 0'}: a = ${fmt(a)}.`, `${b > 0 ? 'Up → positive' : b < 0 ? 'Down → negative' : 'No vertical movement → 0'}: b = ${fmt(b)}.`, `Translation vector = ${V(a, b)}.`];

  /* Mudah: konsep (4) */
  add('m', 'Translation is the transfer of all points on a plane in the same ____ and through the same distance.', 'direction', ['size', 'angle', 'axis'],
    ['In a translation, all points move in the same <b>direction</b> and through the same distance.']);
  add('m', 'Under a translation, the object and the image have the same shape, size and ____.', 'orientation', ['position', 'coordinates', 'axis of symmetry'],
    ['A translation only changes the position.', 'The shape, size and <b>orientation</b> of the image are the same as the object.']);
  add('m', `In the translation vector ${V('a', 'b')}, a positive value of a means the object moves to the ____.`, 'right', ['left', 'up', 'down'],
    ['a represents the movement parallel to the x-axis.', 'a positive → moves to the <b>right</b>; a negative → to the left.']);
  add('m', `In the translation vector ${V('a', 'b')}, a negative value of b means the object moves ____.`, 'down', ['up', 'right', 'left'],
    ['b represents the movement parallel to the y-axis.', 'b positive → up; b negative → <b>down</b>.']);

  /* Mudah: kenal translasi (4) */
  const TY = 'A translation, the orientation is the same', TN = 'Not a translation, the orientation changes';
  [['L', 'tr', 1], ['L', 'ref', 0], ['trap', 'tr', 1], ['seg3', 'r90', 0]].forEach(([sh, f, ok]) =>
    add('m', 'Does the diagram below show a translation? Justify.', ok ? TY : TN, ok ? [TN, 'Not a translation, the size changes', 'A translation, the orientation changes'] : [TY, 'Not a translation, the size changes', 'A translation, the orientation changes'],
      ok ? ['Compare the shape, size and orientation of the object and the image.', 'All three are <b>the same</b>; only the position changes.', 'So this is a translation.'] : ['Compare the orientation of the object and the image.', 'The orientation of the image <b>changes</b> (flipped or turned).', 'So this is not a translation.'],
      { fig: BK.fig2(sh, f) }));

  /* Mudah: huraian kata → vektor (5) */
  [[3, -2], [-4, 1], [5, 0], [0, 4], [-2, -5]].forEach(([a, b]) => {
    const t = [a ? `${Math.abs(a)} ${Math.abs(a) === 1 ? 'unit' : 'units'} to the ${a > 0 ? 'right' : 'left'}` : '', b ? `${Math.abs(b)} ${Math.abs(b) === 1 ? 'unit' : 'units'} ${b > 0 ? 'up' : 'down'}` : ''].filter(Boolean).join(' and ');
    add('m', `An object moves ${t}. Write the translation in the form of a vector.`, V(a, b), vX(a, b), arahW(a, b));
  });

  /* Mudah: vektor daripada rajah titik (5) */
  [[[-3, -2], [0, 2]], [[2, 3], [-1, 1]], [[-2, 1], [3, -2]], [[1, -3], [1, 2]], [[3, 2], [-2, 2]]].forEach(([p, q]) => {
    const a = q[0] - p[0], b = q[1] - p[1];
    add('m', 'The diagram below shows point P and its image P′ under a translation. Determine the translation vector.', V(a, b), vX(a, b), arahW(a, b),
      { fig: BK2.cart({ pts: [[p[0], p[1], 'P', 'tr'], [q[0], q[1], 'P′', 'pa']], lines: [[p, q, 'gr', true]] }) });
  });

  /* Mudah: koordinat imej (7) */
  [[[5, -3], [2, 2]], [[5, -3], [4, 6]], [[5, -3], [-3, -1]], [[5, -3], [-2, -5]], [[2, 4], [-3, 1]], [[-1, -2], [4, 3]], [[0, 5], [-2, -6]]].forEach(([[x, y], [a, b]], i) => {
    const X = x + a, Y = y + b;
    add('m', i < 4 ? `Determine the coordinates of the image of object ${P(x, y)} under the translation ${V(a, b)}.` : `Point Q${P(x, y)} is translated by ${V(a, b)}. Find the coordinates of image Q′.`,
      P(X, Y), BK2.dPts([X, Y], [[x - a, y - b], [x + b, y + a], [X, y - b], [x + a, y - b], [X + 1, Y]]).map(PP),
      [`Image = ${V(x, y)} + ${V(a, b)}.`, `x′ = ${fmt(x)} + ${par(a)} = ${fmt(X)}, y′ = ${fmt(y)} + ${par(b)} = ${fmt(Y)}.`, `Coordinates of the image = <b>${P(X, Y)}</b>.`]);
  });

  /* Sederhana: koordinat objek (6) */
  [[[-2, 3], [1, 4]], [[-2, 3], [-3, 5]], [[-2, 3], [6, 0]], [[-2, 3], [4, -2]], [[-5, 2], [3, -1]], [[8, 1], [-2, -4]]].forEach(([[X, Y], [a, b]], i) => {
    const x = X - a, y = Y - b;
    add('s', i < 4 ? `Determine the coordinates of the object of image ${P(X, Y)} under the translation ${V(a, b)}.` : `A′${P(X, Y)} is the image of point A under the translation ${V(a, b)}. Find the coordinates of A.`,
      P(x, y), BK2.dPts([x, y], [[X + a, Y + b], [X - a, Y + b], [X + a, Y - b], [X - b, Y - a]]).map(PP),
      ['To find the object, subtract the translation vector from the image.', `x = ${fmt(X)} − ${par(a)} = ${fmt(x)}, y = ${fmt(Y)} − ${par(b)} = ${fmt(y)}.`, `Coordinates of the object = <b>${P(x, y)}</b>.`]);
  });

  /* Sederhana: vektor daripada koordinat (5) */
  [[[2, 1], [5, 4], 'A'], [[6, 3], [-1, 1], 'B'], [[-3, 4], [2, -2], 'C'], [[0, -5], [-4, 0], 'D'], [[7, -2], [7, 3], 'E']].forEach(([[x, y], [X, Y], L]) => {
    const a = X - x, b = Y - y;
    add('s', `State the translation vector that maps ${L}${P(x, y)} to ${L}′${P(X, Y)}.`, V(a, b), vX(a, b),
      [`Translation vector = ${V("x′ − x", "y′ − y")}.`, `= ${V(`${fmt(X)} − ${par(x)}`, `${fmt(Y)} − ${par(y)}`)} = <b>${V(a, b)}</b>.`]);
  });

  /* Sederhana: vektor daripada rajah bentuk (3) */
  [[BK.SH.seg3, [-4, -3], [5, 2]], [BK.SH.L, [1, 2], [-5, -4]], [BK.SH.trap, [-5, 2], [6, -3]]].forEach(([S, [ox, oy], [a, b]]) => {
    const A = S.map(([x, y]) => [x + ox, y + oy]), B = A.map(([x, y]) => [x + a, y + b]);
    add('s', 'The diagram below shows an object (blue) and its image (orange) under a translation. Determine the translation vector.', V(a, b), vX(a, b),
      ['Choose one vertex of the object and the corresponding vertex of the image.', `Horizontal movement = ${fmt(a)}, vertical movement = ${fmt(b)}.`, `Translation vector = <b>${V(a, b)}</b>.`],
      { fig: BK2.cart({ polys: [[A, 'tr'], [B, 'pa']] }) });
  });

  /* Sederhana: bucu imej segi tiga (3) */
  [[[[1, 1], [4, 1], [1, 3]], [-2, 3], 1, 'B'], [[[-3, 0], [0, 2], [-2, 4]], [4, -3], 2, 'C'], [[[2, -1], [5, -1], [5, 2]], [-6, 2], 0, 'A']].forEach(([T, [a, b], k, L]) => {
    const [x, y] = T[k], X = x + a, Y = y + b;
    add('s', `Triangle ABC with A${P(...T[0])}, B${P(...T[1])} and C${P(...T[2])} is translated by ${V(a, b)}. State the coordinates of ${L}′.`,
      P(X, Y), BK2.dPts([X, Y], [[x - a, y - b], [x + b, y + a], [X, y], [x, Y]]).map(PP),
      [`${L}${P(x, y)} + ${V(a, b)}.`, `${L}′ = (${fmt(x)} + ${par(a)}, ${fmt(y)} + ${par(b)}) = <b>${P(X, Y)}</b>.`],
      { fig: BK2.cart({ polys: [[T, 'tr']], pts: T.map((p, i) => [p[0], p[1], 'ABC'[i], 'tr']) }) });
  });

  /* Sukar: translasi yang sama (3) */
  const tk = [-3, 2];
  add('k', `Point K${P(2, 3)} is mapped to K′${P(-1, 5)} under a translation. Find the image of point A${P(4, -1)} under the same translation.`, P(1, 1), [P(7, -3), P(1, -1), P(6, -4)].slice(0, 3),
    [`Translation vector = ${V('−1 − 2', '5 − 3')} = ${V(-3, 2)}.`, `A′ = (4 + (−3), −1 + 2) = <b>${P(1, 1)}</b>.`]);
  add('k', `Point K${P(2, 3)} is mapped to K′${P(-1, 5)} under a translation. Find the object of point S′${P(0, 2)} under the same translation.`, P(3, 0), [P(-3, 4), P(3, 4), P(-3, 0)],
    [`Translation vector = ${V(-3, 2)}.`, `Object = image − vector = (0 − (−3), 2 − 2) = <b>${P(3, 0)}</b>.`]);
  add('k', `Under a translation, M${P(-4, 1)} is mapped to M′${P(1, -2)}. Point J${P(-3, -2)} and its image J′ are translated by the same translation. Find the coordinates of J′.`, P(2, -5), [P(-8, 1), P(2, 1), P(-2, -5)],
    [`Translation vector = ${V('1 − (−4)', '−2 − 1')} = ${V(5, -3)}.`, `J′ = (−3 + 5, −2 + (−3)) = <b>${P(2, -5)}</b>.`]);

  /* Sukar: papan catur (3) */
  const board = (() => {
    const it = [];
    const pcs = [[1, 4, 'A'], [5, 2, 'B'], [2, 0, 'C']];
    pcs.forEach(([x, y, l]) => it.push([x + .5, y + .5, l, l === 'A' ? 'tr' : l === 'B' ? 'pa' : 'gr', -6, -12]));
    return BK2.cart({ pts: it, axes: false, extra: [[0, 0], [7, 6]], pad: 0, label: 'Positions of checker pieces A, B and C' });
  })();
  add('k', 'The diagram shows the positions of checker pieces A, B and C on a board. A checker piece is moved from A to B. State the movement in the form of a translation vector.', V(4, -2), [V(-4, 2), V(-2, 4), V(4, 2)],
    ['From A to B: 4 squares to the right and 2 squares down.', `Translation vector = <b>${V(4, -2)}</b>.`], { fig: board });
  add('k', 'The diagram shows the positions of checker pieces A, B and C on a board. The checker piece is then moved from B to C. State the movement in the form of a translation vector.', V(-3, -2), [V(3, 2), V(-2, -3), V(3, -2)],
    ['From B to C: 3 squares to the left and 2 squares down.', `Translation vector = <b>${V(-3, -2)}</b>.`], { fig: board });
  add('k', `Point P${P(1, 1)} is translated by ${V(2, -1)}, then its image is translated by ${V(-5, 3)}. State the coordinates of the final image.`, P(-2, 3), [P(3, 0), P(-4, 4), P(4, -1)],
    [`First image = (1 + 2, 1 + (−1)) = ${P(3, 0)}.`, `Final image = (3 + (−5), 0 + 3) = <b>${P(-2, 3)}</b>.`]);
  add('k', `A toy car moves from ${P(-2, 1)} to ${P(3, -2)}. The car then moves once more with the same translation. State the final position of the car.`, P(8, -5), [P(5, -3), P(1, 4), P(8, 1)],
    [`Translation vector = ${V('3 − (−2)', '−2 − 1')} = ${V(5, -3)}.`, `Final position = (3 + 5, −2 + (−3)) = <b>${P(8, -5)}</b>.`]);
  add('k', `An object is translated by ${V(2, -1)} and then by ${V(-5, 3)}. State a single translation that gives the same effect.`, V(-3, 2), [V(7, -4), V(-7, 4), V(3, -2)],
    ['Add both vectors.', `${V(2, -1)} + ${V(-5, 3)} = <b>${V(-3, 2)}</b>.`]);
  return Q;
})();

/* ======================= 11.3 PANTULAN ======================= */
BANK['11.3'] = (() => {
  const Q = [], add = (l, q, a, x, work, ex) => Q.push(Object.assign({ l, q, a, x, work: work || [] }, ex || {}));
  const PP = p => P(p[0], p[1]);
  /* Mudah: sifat (5) */
  add('m', 'Under a reflection, the object and the image are on the ____ sides of the axis of reflection.', 'opposite', ['same', 'parallel', 'overlapping'],
    ['The object and the image are on the <b>opposite</b> sides of the axis of reflection.']);
  add('m', 'Under a reflection, the perpendicular distance of the object from the axis of reflection is ____ the perpendicular distance of the image from the axis.', 'equal to', ['twice', 'half', 'greater than'],
    ['The object and the image have the <b>same</b> perpendicular distance from the axis of reflection.']);
  add('m', 'Under a reflection, the shape and size of the image are the same as the object but the orientation is ____.', 'reversed', ['same', 'larger', 'unchanged'],
    ['The shape and size do not change.', 'The orientation of the image is <b>reversed</b>, like an image in a mirror.']);
  add('m', 'The image of a point on the axis of reflection is ____.', 'the point itself', ['the origin', 'no image', 'a point on the y-axis'],
    ['A point on the axis of reflection does not change its position.', 'Its image is <b>the point itself</b>.']);
  add('m', 'What is the name of the line that is the perpendicular bisector of the line connecting an object and its image in a reflection?', 'Axis of reflection', ['x-axis', 'Line of translation', 'Centre of rotation'],
    ['The line divides the object and the image into two congruent parts.', 'The line is the <b>axis of reflection</b>.']);

  /* Mudah: kenal pantulan (5) */
  const fRef = (sh, f) => { // pasangan + paksi
    const A = BK.SH[sh].map(p => p.slice()), w = Math.max(...A.map(p => p[0])), h = Math.max(...A.map(p => p[1]));
    let B, ax = null;
    if (f === 'ref') { const m = w + 1; B = A.map(([x, y]) => [2 * m - x, y]); ax = [[m, -1], [m, h + 1]]; }
    else if (f === 'tr') B = A.map(([x, y]) => [x + w + 2, y]);
    else { B = A.map(([x, y]) => [h - y + w + 2, x]); }
    return BK2.cart({ polys: [[A, 'tr'], [B, 'pa']], lines: ax ? [[ax[0], ax[1], 'gr', true]] : [], axes: false, pad: 1, label: 'Object and image' });
  };
  const RY = 'A reflection, the orientation is reversed', RN1 = 'Not a reflection, the orientation is the same', RN2 = 'Not a reflection, the image is turned';
  [['L', 'ref', RY], ['seg3', 'tr', RN1], ['pent', 'ref', RY], ['L', 'r90', RN2], ['trap', 'ref', RY]].forEach(([sh, f, a]) =>
    add('m', 'Does the diagram below show a reflection? Give a reason.', a, [RY, RN1, RN2, 'A reflection, the size changes'].filter(s => s !== a).slice(0, 3),
      a === RY ? ['The image is like a mirror image of the object.', 'The orientation is <b>reversed</b>, the shape and size are the same.', 'So this is a reflection.'] : a === RN1 ? ['The orientation of the image is the same as the object.', 'The image only shifts its position (translation).', 'So this is <b>not a reflection</b>.'] : ['The image is turned compared to the object.', 'This is a rotation, not a mirror image.', 'So this is <b>not a reflection</b>.'],
      { fig: fRef(sh, f) }));

  /* Mudah: pantulan pada paksi-x (5) & paksi-y (5) */
  [[3, 4], [-3, -5], [2, -1], [-4, 6], [5, 0]].forEach(([x, y]) => add('m', `State the coordinates of the image of point ${P(x, y)} under a reflection in the x-axis.`, P(x, -y),
    BK2.dPts([x, -y], [[-x, y], [-x, -y], [y, x], [x, y + 1]]).map(PP), ['Reflection in the x-axis: (x, y) → (x, −y).', `The x-coordinate stays the same, the y-coordinate changes sign.`, `Image = <b>${P(x, -y)}</b>.`]));
  [[3, 4], [-3, -5], [-2, 7], [6, -1], [0, 3]].forEach(([x, y]) => add('m', `State the coordinates of the image of point ${P(x, y)} under a reflection in the y-axis.`, P(-x, y),
    BK2.dPts([-x, y], [[x, -y], [-x, -y], [y, x], [x - 1, y]]).map(PP), ['Reflection in the y-axis: (x, y) → (−x, y).', `The y-coordinate stays the same, the x-coordinate changes sign.`, `Image = <b>${P(-x, y)}</b>.`]));

  /* Mudah: huraikan pantulan daripada rajah (5) */
  const AXN = { x: 'Reflection in the x-axis', y: 'Reflection in the y-axis' };
  [['x', [[-4, 1], [1, 1], [-4, 3]]], ['y', [[-4, -3], [-1, -3], [-1, 1]]], ['x', [[1, 1], [4, 1], [4, 3], [2, 3]]], ['y', [[1, 1], [3, 1], [3, 4], [1, 2]]], ['h', [[-3, 0], [-1, 0], [-1, 3]]]].forEach(([k, T]) => {
    let B, a, lines = [];
    if (k === 'x') { B = T.map(([x, y]) => [x, -y]); a = AXN.x; }
    else if (k === 'y') { B = T.map(([x, y]) => [-x, y]); a = AXN.y; }
    else { B = T.map(([x, y]) => [2 - x, y]); a = 'Reflection in the line x = 1'; lines = [[[1, -1], [1, 4], 'gr', true, 'x = 1']]; }
    add('m', 'In the diagram below, M′ (orange) is the image of M (blue) under a reflection. Describe the reflection.', a,
      [AXN.x, AXN.y, 'Reflection in the line x = 1', 'Reflection in the line y = 1'].filter(s => s !== a).slice(0, 3),
      ['Find the line that is midway between the object and the image.', 'The distance of each vertex of the object and of the image from the line is the same.', `So this is a <b>${a.toLowerCase()}</b>.`],
      { fig: BK2.cart({ polys: [[T, 'tr'], [B, 'pa']], lines }) });
  });

  /* Sederhana: pantulan pada x = h (5) dan y = k (5) */
  [[[4, 3], 1], [[-2, 5], 2], [[6, -1], 3], [[0, 4], -2], [[-5, -3], -1]].forEach(([[x, y], h]) => {
    const X = 2 * h - x;
    add('s', `Determine the coordinates of the image of point ${P(x, y)} under a reflection in the line x = ${fmt(h)}.`, P(X, y),
      BK2.dPts([X, y], [[-x, y], [x, 2 * h - y], [X + 1, y], [h, y]]).map(PP),
      [`The horizontal distance of the point from the line x = ${fmt(h)} is ${Math.abs(x - h)} units.`, `The image is ${Math.abs(x - h)} units on the opposite side: x′ = ${fmt(X)}.`, `Image = <b>${P(X, y)}</b>.`]);
  });
  [[[2, 5], 1], [[-3, 0], 2], [[4, -2], -1], [[-1, 6], 3], [[5, 1], -3]].forEach(([[x, y], k]) => {
    const Y = 2 * k - y;
    add('s', `Determine the coordinates of the image of point ${P(x, y)} under a reflection in the line y = ${fmt(k)}.`, P(x, Y),
      BK2.dPts([x, Y], [[x, -y], [2 * k - x, y], [x, Y - 1], [x, k]]).map(PP),
      [`The vertical distance of the point from the line y = ${fmt(k)} is ${Math.abs(y - k)} units.`, `The image is ${Math.abs(y - k)} units on the opposite side: y′ = ${fmt(Y)}.`, `Image = <b>${P(x, Y)}</b>.`]);
  });

  /* Sederhana: kenal pasti paksi daripada pasangan titik (5) */
  const AX4 = ['x-axis', 'y-axis'];
  [[[3, 2], [-3, 2], 'y-axis'], [[-4, 5], [-4, -5], 'x-axis'], [[2, 5], [6, 5], 'line x = 4'], [[1, -3], [1, 7], 'line y = 2'], [[-5, 1], [1, 1], 'line x = −2']].forEach(([p, q, a]) => {
    const x = a === 'y-axis' ? ['x-axis', 'line y = 2', 'line x = 3'] : a === 'x-axis' ? ['y-axis', 'line y = 5', 'line x = −4'] : a.startsWith('line x') ? ['y-axis', `line y = ${fmt(p[1])}`, `line x = ${fmt((p[0] + q[0]) / 2 + 1)}`] : ['x-axis', `line x = ${fmt(p[0])}`, `line y = ${fmt((p[1] + q[1]) / 2 + 1)}`];
    add('s', `Point A${PP(p)} is mapped to A′${PP(q)} under a reflection. Identify the axis of reflection.`, vcap(a), x.map(vcap),
      [p[0] === q[0] ? 'The x-coordinates are the same, so the axis of reflection is a horizontal line.' : 'The y-coordinates are the same, so the axis of reflection is a vertical line.', p[0] === q[0] ? `Midpoint: y = (${fmt(p[1])} + ${par(q[1])}) ÷ 2 = ${fmt((p[1] + q[1]) / 2)}.` : `Midpoint: x = (${fmt(p[0])} + ${par(q[0])}) ÷ 2 = ${fmt((p[0] + q[0]) / 2)}.`, `Axis of reflection: <b>${a}</b>.`]);
  });

  /* Sederhana: pantulan pada garis y = x (2) */
  [[4, 1], [-2, 5]].forEach(([x, y]) => add('s', `Point ${P(x, y)} is reflected in the line y = x. State the coordinates of its image.`, P(y, x),
    BK2.dPts([y, x], [[-x, y], [x, -y], [-y, -x], [y, -x]]).map(PP), ['The line y = x is inclined at 45°.', 'A reflection in the line y = x swaps the x-coordinate and the y-coordinate.', `Image = <b>${P(y, x)}</b>.`],
    { fig: BK2.cart({ pts: [[x, y, `${P(x, y)}`, 'tr']], lines: [[[-3, -3], [5, 5], 'gr', true, 'y = x']], extra: [[y, x]] }) }));

  /* Sukar (8) */
  add('k', `Point L${P(2, -1)} is mapped to L′${P(2, 5)} under a reflection. State the axis of reflection.`, 'Line y = 2', ['Line x = 2', 'x-axis', 'Line y = 3'],
    ['The x-coordinates are the same, so the axis is a horizontal line.', 'Midpoint: y = (−1 + 5) ÷ 2 = 2.', 'Axis of reflection: <b>y = 2</b>.']);
  add('k', `Point L${P(2, -1)} is mapped to L′${P(2, 5)} under a reflection. Find the coordinates of the image of point ${P(-4, 0)} under the same reflection.`, P(-4, 4), [P(4, 0), P(-4, 5), P(-4, -4)],
    ['The axis of reflection is y = 2.', 'Point (−4, 0) is 2 units below the axis, so the image is 2 units above the axis.', `Image = <b>${P(-4, 4)}</b>.`]);
  add('k', `Point L${P(2, -1)} is mapped to L′${P(2, 5)} under a reflection. Find the coordinates of the object of image ${P(6, -3)} under the same reflection.`, P(6, 7), [P(6, 3), P(-6, -3), P(6, 5)],
    ['The axis of reflection is y = 2.', 'Image (6, −3) is 5 units below the axis, so the object is 5 units above the axis.', `Object = <b>${P(6, 7)}</b>.`]);
  const Mk = [[1, 2], [4, 2], [4, 4], [2, 4]], Mi = Mk.map(([x, y]) => [-2 - x, y]);
  add('k', 'In the diagram, M′ is the image of M under a reflection. Determine the coordinates of the image of point P under the same reflection.', P(-5, -2), [P(1, 2), P(3, -2), P(-3, 2)],
    ['The axis of reflection is midway between M and M′, that is the line x = −1.', 'P(3, −2) is 4 units to the right of the line x = −1.', `Image = (−1 − 4, −2) = <b>${P(-5, -2)}</b>.`],
    { fig: BK2.cart({ polys: [[Mk, 'tr'], [Mi, 'pa']], pts: [[3, -2, 'P', 'gr']], extra: [[-6, -3]] }), ans: 'P′(−5, −2); axis of reflection x = −1' });
  add('k', 'Point P is 3 units from the axis of reflection. What is the distance between P and its image, P′?', '6 units', ['3 units', '9 units', '1.5 units'],
    ['The distance of P′ from the axis is also 3 units, on the opposite side.', 'Distance PP′ = 3 + 3 = <b>6 units</b>.']);
  add('k', `Point A${P(5, 2)} is reflected in the line x = h and produces the image A′${P(-1, 2)}. Find the value of h.`, 'h = 2', ['h = 3', 'h = 4', 'h = −2'],
    ['The axis of reflection is at the midpoint of the x-coordinates.', 'h = (5 + (−1)) ÷ 2 = <b>2</b>.']);
  add('k', `Point B${P(-3, 4)} is reflected in the x-axis and then its image is reflected in the y-axis. State the coordinates of the final image.`, P(3, -4), [P(-3, -4), P(3, 4), P(4, -3)],
    ['Reflection in the x-axis: (−3, 4) → (−3, −4).', 'Reflection in the y-axis: (−3, −4) → <b>(3, −4)</b>.']);
  add('k', `Point C${P(1, 3)} is mapped to C′${P(5, 3)} under a reflection. Point D${P(-2, 6)} is also reflected in the same axis. Find the coordinates of D′.`, P(8, 6), [P(2, 6), P(-2, 0), P(6, 6)],
    ['Axis of reflection: x = (1 + 5) ÷ 2 = 3.', 'D is 5 units to the left of the line x = 3, so D′ is 5 units to the right.', `D′ = <b>${P(8, 6)}</b>.`]);
  return Q;
})();

/* ======================= 11.4 PUTARAN ======================= */
BANK['11.4'] = (() => {
  const Q = [], add = (l, q, a, x, work, ex) => Q.push(Object.assign({ l, q, a, x, work: work || [] }, ex || {}));
  const PP = p => P(p[0], p[1]), R = BK2.rot;
  /* Mudah: konsep (5) */
  add('m', 'When describing a rotation, we need to state the centre, angle and ____ of rotation.', 'direction', ['size', 'axis', 'vector'],
    ['A rotation is described by the <b>centre</b>, <b>angle</b> and <b>direction</b> of rotation.']);
  add('m', 'Under a rotation, which point does not change its position?', 'Centre of rotation', ['All vertices of the object', 'The origin only', 'A point on the x-axis'],
    ['The centre of rotation is a stationary point.', 'Its position does not change.']);
  add('m', 'Under a rotation, the distance of every point of the image to the centre of rotation is ____ the distance of the object point to the centre of rotation.', 'equal to', ['twice', 'half', 'less than'],
    ['The distance of all points of the image to the centre of rotation is <b>the same</b> as the distance of the object points to the centre of rotation.']);
  add('m', 'The image produced by a 180° clockwise rotation is the same as the image produced by a rotation of ____.', '180° anticlockwise', ['90° anticlockwise', '90° clockwise', '360° clockwise'],
    ['A 180° rotation is half a turn.', 'Clockwise or anticlockwise gives the same image.']);
  add('m', 'A 90° clockwise rotation gives the same image as a rotation of ____.', '270° anticlockwise', ['90° anticlockwise', '180° anticlockwise', '270° clockwise'],
    ['90° clockwise + 270° anticlockwise = one full turn from opposite directions.', 'So both give the same image.']);

  /* Mudah: kenal putaran (4) */
  const UY = 'A rotation, the shape turns about a point', UN = 'Not a rotation';
  [['L', 'r90', 1], ['L', 'tr', 0], ['trap', 'r180', 1], ['seg3', 'ref', 0]].forEach(([sh, f, ok]) =>
    add('m', 'Is the image (orange) produced by a rotation of the object (blue)?', ok ? UY : (f === 'tr' ? 'Not a rotation, this is a translation' : 'Not a rotation, this is a reflection'),
      ok ? ['Not a rotation, this is a translation', 'Not a rotation, this is a reflection', 'Not a rotation, the size changes'] : [UY, f === 'tr' ? 'Not a rotation, this is a reflection' : 'Not a rotation, this is a translation', 'Not a rotation, the size changes'],
      ok ? ['The image is turned compared to the object but not flipped.', 'The shape and size are the same.', 'So this is a rotation.'] : f === 'tr' ? ['The orientation of the image is the same as the object.', 'The image only shifts its position.', 'So this is a translation, <b>not a rotation</b>.'] : ['The image is flipped like a mirror image.', 'So this is a reflection, <b>not a rotation</b>.'],
      { fig: BK.fig2(sh, f) }));

  /* Mudah: jam (4) */
  [['12', '3', '90° clockwise', ['90° anticlockwise', '180°', '30° clockwise']], ['12', '6', '180°', ['90° clockwise', '60° clockwise', '360°']],
   ['2', '6', '120° clockwise', ['120° anticlockwise', '90° clockwise', '150° clockwise']], ['12', '9', '270° clockwise', ['90° clockwise', '180°', '270° anticlockwise']]].forEach(([a, b, ans, x]) =>
    add('m', `The minute hand of a clock rotates about the centre of the clock from the number ${a} to the number ${b} in the direction of the clock hands. State the angle and direction of the rotation.`, ans, x,
      ['One full turn = 360°, every 3 numbers = 90°.', `From ${a} to ${b} in the direction of the clock hands → <b>${ans}</b>.`]));

  /* Mudah: 180° pada asalan (6) & 90° ikut arah jam pada asalan (6) */
  [[3, 1], [-2, 4], [5, -3], [-1, -6], [0, 4], [4, 2]].forEach(([x, y]) => add('m', `Determine the coordinates of the image of point ${P(x, y)} under a rotation of 180° at the origin O.`, P(-x, -y),
    BK2.dPts([-x, -y], [[-x, y], [x, -y], [y, -x], [-y, x]]).map(PP), ['Rotation of 180° at the origin: (x, y) → (−x, −y).', `Image = <b>${P(-x, -y)}</b>.`]));
  [[-3, 2], [2, 5], [4, -1], [-2, -3], [5, 0], [1, 3]].forEach(([x, y]) => add('m', `Determine the coordinates of the image of point ${P(x, y)} under a clockwise rotation of 90° at the origin O.`, P(y, -x),
    BK2.dPts([y, -x], [[-y, x], [-x, -y], [y, x], [-x, y]]).map(PP), ['Clockwise rotation of 90° at the origin: (x, y) → (y, −x).', `Image = <b>${P(y, -x)}</b>.`],
    { fig: BK2.cart({ pts: [[x, y, 'A', 'tr'], [0, 0, 'O', 'mu', 8, 18]], extra: [[y, -x]] }) }));

  /* Sederhana: 90° lawan arah jam pada asalan (5) */
  [[3, 1], [-2, 4], [5, -2], [-4, -1], [0, -3]].forEach(([x, y]) => add('s', `Determine the coordinates of the image of point ${P(x, y)} under an anticlockwise rotation of 90° at the origin O.`, P(-y, x),
    BK2.dPts([-y, x], [[y, -x], [-x, -y], [y, x], [-y, -x]]).map(PP), ['Anticlockwise rotation of 90° at the origin: (x, y) → (−y, x).', `Image = <b>${P(-y, x)}</b>.`]));

  /* Sederhana: pusat bukan asalan (6) */
  const TN = { 90: '90° anticlockwise', 180: '180°', 270: '90° clockwise' };
  [[[4, 3], [1, 2], 180], [[3, 1], [1, 1], 270], [[-1, 4], [1, 2], 90], [[5, -1], [2, 0], 180], [[2, 4], [0, 1], 270], [[-3, 1], [-1, -1], 90]].forEach(([[x, y], [cx, cy], t]) => {
    const [X, Y] = R(x, y, cx, cy, t), o = [90, 180, 270].filter(u => u !== t);
    add('s', `Point A${P(x, y)} is rotated ${TN[t]} at the centre ${P(cx, cy)}. Find the coordinates of image A′.`, P(X, Y),
      BK2.dPts([X, Y], [R(x, y, cx, cy, o[0]), R(x, y, cx, cy, o[1]), R(x, y, 0, 0, t), [X + 1, Y]]).map(PP),
      [`Draw a line from the centre ${P(cx, cy)} to A.`, `Rotate the line ${TN[t]} with the same length.`, `Image A′ = <b>${P(X, Y)}</b>.`],
      { fig: BK2.cart({ pts: [[x, y, 'A', 'tr'], [cx, cy, 'C', 'pu']], extra: [[X, Y]], lines: [[[cx, cy], [x, y], 'tr', true]] }) });
  });

  /* Sederhana: huraikan putaran daripada rajah (6) */
  const S = [[0, 0], [2, 0], [2, 1], [1, 1], [1, 2], [0, 2]];
  [[[0, 0], 270, [1, 1]], [[1, -1], 180, [2, 0]], [[0, 0], 90, [1, 1]], [[-1, 2], 270, [0, 3]], [[2, 0], 180, [3, 1]], [[0, 1], 90, [1, 2]]].forEach(([[cx, cy], t, [ox, oy]]) => {
    const A = S.map(([x, y]) => [x + ox, y + oy]), B = A.map(([x, y]) => R(x, y, cx, cy, t)), a = TN[t] + ' at centre C';
    add('s', 'In the diagram, the image (orange) is the result of a rotation of the object (blue). Point C is the centre of rotation. Describe the rotation.', vcap(a),
      Object.values(TN).filter(s => s !== TN[t]).map(s => vcap(s + ' at centre C')).concat(['Reflection in a line through C']),
      ['Join one vertex of the object and the corresponding vertex of the image to the centre C.', `The angle between the two lines is ${t === 180 ? 180 : 90}°${t === 180 ? '' : t === 90 ? ', anticlockwise' : ', clockwise'}.`, `So the rotation is <b>${a}</b>.`],
      { fig: BK2.cart({ polys: [[A, 'tr'], [B, 'pa']], pts: [[cx, cy, 'C', 'pu']] }) });
  });

  /* Sukar (8) */
  [[[-1, 3], [0, 0], 270, 'P'], [[3, 2], [1, 1], 90, 'Q'], [[4, -1], [0, -1], 90, 'R'], [[2, 5], [0, 3], 270, 'S']].forEach(([[X, Y], [cx, cy], t, L]) => {
    const inv = t === 90 ? 270 : t === 270 ? 90 : 180, [x, y] = R(X, Y, cx, cy, inv);
    add('k', `${L}′${P(X, Y)} is the image of point ${L} under a rotation of ${TN[t]} at the centre ${P(cx, cy)}. Determine the coordinates of ${L}.`, P(x, y),
      BK2.dPts([x, y], [R(X, Y, cx, cy, t), R(X, Y, cx, cy, 180), [x, y + 1], [-x, y]]).map(PP),
      ['To find the object, rotate the image in the <b>opposite</b> direction.', `Rotate ${L}′ ${TN[inv]} at ${P(cx, cy)}.`, `${L} = <b>${P(x, y)}</b>.`]);
  });
  add('k', `Point A${P(2, 1)} is mapped to A′${P(4, 5)} under a rotation of 180°. Determine the coordinates of the centre of rotation.`, P(3, 3), [P(1, 2), P(6, 6), P(2, 4)],
    ['Under a rotation of 180°, the centre of rotation is the midpoint of AA′.', `Centre = ((2 + 4) ÷ 2, (1 + 5) ÷ 2) = <b>${P(3, 3)}</b>.`]);
  add('k', `Point B${P(-4, 2)} is mapped to B′${P(0, -6)} under a rotation of 180°. Determine the coordinates of the centre of rotation.`, P(-2, -2), [P(-4, -4), P(2, -4), P(-2, 2)],
    ['The centre of a 180° rotation is the midpoint of BB′.', `Centre = ((−4 + 0) ÷ 2, (2 + (−6)) ÷ 2) = <b>${P(-2, -2)}</b>.`]);
  add('k', `Point ${P(5, 2)} is rotated 90° clockwise at the origin, then its image is rotated 180° at the origin. State the coordinates of the final image.`, P(-2, 5), [P(2, -5), P(-5, -2), P(5, -2)],
    ['90° clockwise: (5, 2) → (2, −5).', '180°: (2, −5) → <b>(−2, 5)</b>.', 'This is the same as an anticlockwise rotation of 90°.']);
  add('k', `Point ${P(-3, 4)} is rotated 90° anticlockwise at point ${P(2, 1)}. State the coordinates of its image.`, P(-1, -4), [P(5, 6), P(7, -2), P(-4, -3)],
    ['From the centre (2, 1) to the point: 5 units to the left, 3 units up.', 'Rotate 90° anticlockwise: it becomes 3 units to the left, 5 units down.', `Image = (2 − 3, 1 − 5) = <b>${P(-1, -4)}</b>.`]);
  return Q;
})();

/* ======================= 11.5 ISOMETRI ======================= */
BANK['11.5'] = (() => {
  const Q = [], add = (l, q, a, x, work, ex) => Q.push(Object.assign({ l, q, a, x, work: work || [] }, ex || {}));
  /* Mudah: konsep (6) */
  add('m', 'An isometry is a transformation that preserves the ____ between any two points on the object.', 'distance', ['orientation', 'position', 'coordinates'],
    ['An isometry preserves the <b>distance</b> between any two points.', 'So the shape and size of the object are preserved.']);
  add('m', 'Under an isometry, the object and the image are ____.', 'congruent', ['similar but of different sizes', 'of different shapes', 'parallel'],
    ['An isometry preserves the shape and size.', 'So the object and the image are <b>congruent</b>.']);
  add('m', 'Which of the following is <b>not</b> an isometry?', 'A transformation that doubles the size', ['Translation', 'Reflection', 'Rotation'],
    ['Translation, reflection and rotation preserve the shape and size → isometries.', 'A transformation that changes the size is <b>not</b> an isometry.']);
  add('m', 'Which of the following are isometries?', 'Translation, reflection and rotation', ['Translation only', 'Reflection only', 'Rotation only'],
    ['All three transformations preserve the shape and size.', 'So <b>translation, reflection and rotation</b> are isometries.']);
  add('m', 'An isometry is a transformation where the image is ____ with the object.', 'congruent', ['not congruent', 'of a different size', 'of different shapes'],
    ['An isometry is a transformation where the image is <b>congruent</b> with the object.']);
  add('m', 'If an object is mapped to a larger image, the transformation is ____.', 'not an isometry', ['isometry', 'translation', 'reflection'],
    ['The size of the image changes, so the distance between points is not preserved.', 'The transformation is <b>not an isometry</b>.']);

  /* Mudah: isometri atau bukan daripada rajah (8) */
  const IY = 'An isometry, the shape and size are the same', IS = 'Not an isometry, the size changes', IB = 'Not an isometry, the shape changes';
  [['seg3', 'tr', IY], ['L', 'sc', IS], ['trap', 'ref', IY], ['sisi4', 'sh', IB], ['pent', 'r90', IY], ['kecil', 'sc', IS], ['L', 'r180', IY], ['trap', 'st', IB]].forEach(([sh, f, a]) =>
    add('m', 'Determine whether the transformation that maps the object (blue) to the image (orange) is an isometry.', a, [IY, IS, IB, 'An isometry, the orientation is the same'].filter(s => s !== a).slice(0, 3),
      a === IY ? ['Compare the shape and size.', 'The shape and size are <b>the same</b>.', 'So the transformation is an isometry.'] : a === IS ? ['The shape is the same but the size <b>changes</b>.', 'So it is not an isometry.'] : ['The shape <b>changes</b>.', 'So it is not an isometry.'],
      { fig: BK.fig2(sh, f) }));

  /* Mudah: ukuran dikekalkan (6) */
  [['translation', 'AB = 5 cm', 'A′B′', '5 cm', ['10 cm', '2.5 cm', '0 cm']], ['reflection', '∠PQR = 64°', '∠P′Q′R′', '64°', ['116°', '26°', '128°']], ['rotation of 90°', 'KL = 7.5 cm', 'K′L′', '7.5 cm', ['15 cm', '3.75 cm', '9.5 cm']],
   ['rotation of 180°', '∠ABC = 110°', '∠A′B′C′', '110°', ['70°', '290°', '220°']], ['reflection', 'perimeter of the rectangle = 26 cm', 'the perimeter of the image', '26 cm', ['52 cm', '13 cm', '20 cm']], ['translation', 'area of the triangle = 18 cm²', 'the area of the image', '18 cm²', ['36 cm²', '9 cm²', '24 cm²']]].forEach(([tf, g, ask, a, x]) =>
    add('m', `An object is mapped to its image under a ${tf}. Given ${g}. State ${ask}.`, a, x,
      [`${vcap(tf)} is an isometry.`, 'An isometry preserves the lengths of sides, the sizes of angles, the perimeter and the area.', `So ${ask} = <b>${a}</b>.`]));

  /* Mudah: pernyataan (5) */
  [['A reflection followed by a reflection.', 'Isometry'], ['A translation.', 'Isometry'], ['Successive rotations.', 'Isometry'], ['A transformation that doubles the length of each side.', 'Not an isometry'], ['A rotation followed by a translation.', 'Isometry']].forEach(([s, a]) =>
    add('m', `Determine whether the following transformation is an isometry: ${s}`, a, a === 'Isometry' ? ['Not an isometry', 'An isometry only if the object is a triangle', 'Cannot be determined'] : ['Isometry', 'An isometry only if the object is a triangle', 'Cannot be determined'],
      a === 'Isometry' ? ['Every translation, reflection and rotation preserves the shape and size.', 'Their combination also preserves the shape and size.', 'So it is an <b>isometry</b>.'] : ['The lengths of the sides change.', 'The size is not preserved, so it is <b>not an isometry</b>.']));

  /* Sederhana: jenis isometri daripada rajah (8) */
  const TT = { tr: 'Translation', ref: 'Reflection', r90: 'Rotation', r180: 'Rotation' };
  [['L', 'tr'], ['L', 'ref'], ['L', 'r90'], ['trap', 'r180'], ['seg3', 'ref'], ['pent', 'tr'], ['sisi4', 'r90'], ['sisi4', 'ref']].forEach(([sh, f]) => {
    const a = TT[f];
    add('s', 'The object (blue) is mapped to the image (orange) under an isometry. State the type of isometry.', a, ['Translation', 'Reflection', 'Rotation', 'Not an isometry'].filter(s => s !== a).slice(0, 3),
      a === 'Translation' ? ['The orientation of the image is the same as the object.', 'All points move in the same direction.', 'So the isometry is a <b>translation</b>.'] : a === 'Reflection' ? ['The image is flipped like a mirror image.', 'The orientation is reversed.', 'So the isometry is a <b>reflection</b>.'] : ['The image is turned compared to the object but not flipped.', 'So the isometry is a <b>rotation</b>.'],
      { fig: BK.fig2(sh, f) });
  });

  /* Sederhana: pasangan kongruen (3) */
  const AD = ['(a)', '(b)', '(c)', '(d)'];
  [[[['L', 'sc'], ['pent', 'r90'], ['trap', 'sh'], ['kecil', 'sc']], '(b)'], [[['seg3', 'sc'], ['sisi4', 'st'], ['L', 'ref'], ['trap', 'sh']], '(c)'], [[['trap', 'tr'], ['L', 'sh'], ['kecil', 'sc'], ['seg3', 'st']], '(a)']].forEach(([L4, a]) =>
    add('s', 'Which of the following pairs of diagrams shows an isometric image of the object?', a, AD.filter(v => v !== a),
      ['An isometric image must be congruent with the object.', `Only ${a} has the same shape and size.`], { fig: BK.fig4(L4) }));

  /* Sederhana: penamaan poligon kongruen (3) */
  add('s', 'Quadrilateral ABCD and quadrilateral SRQP are congruent (the letters are written according to the corresponding vertices). Which side corresponds to BC?', 'RQ', ['QP', 'SR', 'PS'],
    ['A ↔ S, B ↔ R, C ↔ Q, D ↔ P.', 'So BC corresponds to <b>RQ</b>.']);
  add('s', 'Triangle KLM and triangle ZYX are congruent (the letters are written according to the corresponding vertices). Which angle corresponds to ∠KLM?', '∠ZYX', ['∠YXZ', '∠XZY', '∠KML'],
    ['K ↔ Z, L ↔ Y, M ↔ X.', 'So ∠KLM corresponds to <b>∠ZYX</b>.']);
  add('s', 'Pentagon ABCDE is congruent to pentagon VWXYZ (the letters are written according to the corresponding vertices). Given DE = 6 cm. State the side that has the same length as DE.', 'YZ', ['XY', 'ZV', 'WX'],
    ['D ↔ Y and E ↔ Z.', 'So DE = <b>YZ</b> = 6 cm.']);
  add('s', `The distance between points A and B is 7 units. After a rotation, A and B are mapped to A′ and B′. What is the distance A′B′?`, '7 units', ['14 units', '3.5 units', '0 units'],
    ['A rotation is an isometry.', 'An isometry preserves the distance between two points.', 'A′B′ = <b>7 units</b>.']);
  add('s', `Points A${P(1, 2)} and B${P(4, 6)} are translated by ${vec(-3, 2)}. Calculate the distance A′B′.`, '5 units', ['3 units', '4 units', '7 units'],
    ['A translation is an isometry, so A′B′ = AB.', `AB = ` + rt('3² + 4²') + ' = ' + rt(25) + ' = <b>5 units</b>.']);

  /* Sukar (8) */
  add('k', 'Triangle ABC is the image of triangle DEF under an isometry, with A ↔ D, B ↔ E and C ↔ F. Given ∠D = 40° and ∠E = 65°. Calculate ∠C.', '75°', ['40°', '65°', '105°'],
    ['∠A = ∠D = 40°, ∠B = ∠E = 65°.', '∠C = 180° − 40° − 65° = <b>75°</b>.']);
  add('k', 'Isosceles triangle PQR has PQ = PR and ∠QPR = 50°. Triangle XYZ is the image of triangle PQR under a reflection (P ↔ X, Q ↔ Y, R ↔ Z). Calculate ∠XYZ.', '65°', ['50°', '130°', '75°'],
    ['∠PQR = (180° − 50°) ÷ 2 = 65°.', 'A reflection is an isometry, so ∠XYZ = ∠PQR = <b>65°</b>.']);
  add('k', 'ABCD is the image of PQRS under an isometry, with A ↔ P, B ↔ Q, C ↔ R and D ↔ S. Given ∠P = 90°, ∠Q = 90° and ∠R = 65°. Calculate ∠D.', '115°', ['65°', '90°', '125°'],
    ['∠A = 90°, ∠B = 90°, ∠C = 65°.', 'The sum of the angles of a quadrilateral = 360°.', '∠D = 360° − 90° − 90° − 65° = <b>115°</b>.']);
  add('k', 'Trapezium ABCD is the image of trapezium PQRS under an isometry. Given PQ = 9 cm, QR = 5 cm, RS = 4 cm and SP = 5 cm. Calculate the perimeter of ABCD.', '23 cm', ['18 cm', '46 cm', '14 cm'],
    ['An isometry preserves the lengths of the sides.', 'Perimeter of ABCD = 9 + 5 + 4 + 5 = <b>23 cm</b>.']);
  add('k', 'Rectangle EFGH is the image of rectangle JKLM under a rotation. Given JK = 12 cm and KL = 5 cm. Calculate the area of EFGH.', '60 cm²', ['34 cm²', '17 cm²', '120 cm²'],
    ['A rotation is an isometry, so EFGH is congruent with JKLM.', 'Area = 12 × 5 = <b>60 cm²</b>.']);
  add('k', 'Triangle KLM is the image of triangle RST under an isometry (R ↔ K, S ↔ L, T ↔ M). Given ∠R = 3y°, ∠S = 2y° and ∠M = 80°. Find the value of y.', 'y = 20', ['y = 16', 'y = 25', 'y = 30'],
    ['∠T = ∠M = 80°.', '3y + 2y + 80 = 180 → 5y = 100.', '<b>y = 20</b>.']);
  add('k', `Points P${P(-2, 1)} and Q${P(4, 9)} are reflected in the y-axis. Calculate the distance P′Q′.`, '10 units', ['6 units', '8 units', '14 units'],
    ['A reflection is an isometry, so P′Q′ = PQ.', 'PQ = ' + rt('6² + 8²') + ' = ' + rt(100) + ' = <b>10 units</b>.']);
  add('s', 'Two congruent triangles are joined to form a parallelogram. Each triangle has an area of 21 cm². Calculate the area of the parallelogram.', '42 cm²', ['21 cm²', '10.5 cm²', '63 cm²'],
    ['Congruent triangles have the same area.', 'Area = 21 + 21 = <b>42 cm²</b>.']);
  add('k', `Points A${P(0, 0)} and B${P(5, 12)} are rotated 90° clockwise at the origin. Calculate the length of A′B′.`, '13 units', ['17 units', '12 units', '7 units'],
    ['A rotation is an isometry, so A′B′ = AB.', 'AB = ' + rt('5² + 12²') + ' = ' + rt(169) + ' = <b>13 units</b>.']);
  return Q;
})();

/* ======================= 11.6 SIMETRI PUTARAN ======================= */
BANK['11.6'] = (() => {
  const Q = [], add = (l, q, a, x, work, ex) => Q.push(Object.assign({ l, q, a, x, work: work || [] }, ex || {}));
  const c = 'var(--pk)', wrap = s => `<svg viewBox="0 0 300 300" role="img" aria-label="Bentuk" font-family="Inter, sans-serif">${s}</svg>`;
  const poly = pts => `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" style="fill:${c};fill-opacity:.2;stroke:${c}" stroke-width="5" stroke-linejoin="round"/>`;
  const reg = (n, r, a0) => Array.from({ length: n }, (_, i) => { const a = (a0 ?? -Math.PI / 2) + i * 2 * Math.PI / n; return [150 + r * Math.cos(a), 150 + r * Math.sin(a)]; });
  const star = n => { const o = reg(n, 115), I = reg(n, 50, -Math.PI / 2 + Math.PI / n); return o.flatMap((p, i) => [p, I[i]]); };
  const SV = {
    poly: n => wrap(poly(reg(n, 110))), star: n => wrap(poly(star(n))),
    plus: () => wrap(poly([[115, 40], [185, 40], [185, 115], [260, 115], [260, 185], [185, 185], [185, 260], [115, 260], [115, 185], [40, 185], [40, 115], [115, 115]])),
    kincir: n => wrap(Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n, p = [[0, 0], [110, 0], [70, 45]].map(([x, y]) => [150 + x * Math.cos(a) - y * Math.sin(a), 150 + x * Math.sin(a) + y * Math.cos(a)]); return poly(p); }).join('')),
    arrow: () => wrap(poly([[40, 120], [170, 120], [170, 70], [260, 150], [170, 230], [170, 180], [40, 180]])),
    rect: () => shapeSVG('rect'), letter: s => shapeSVG('letter', s),
    flag: () => wrap(poly([[70, 40], [90, 40], [90, 60], [230, 100], [90, 140], [90, 260], [70, 260]]))
  };
  const ORD = ['Order 1', 'Order 2', 'Order 3', 'Order 4', 'Order 5', 'Order 6', 'Order 8'];
  const oX = n => { const base = ['Order ' + (n + 1), 'Order ' + Math.max(1, n - 1), 'Order ' + (n * 2), 'Order 1', 'Order 3', 'Order ' + (n + 2), 'Order 4']; const out = []; for (const s of base) if (s !== 'Order ' + n && !out.includes(s)) out.push(s); return out.slice(0, 3); };
  /* Mudah: konsep (5) */
  add('m', 'A shape has rotational symmetry if the shape does not change after being rotated ____ than one complete rotation.', 'less', ['more', 'exactly', 'twice'],
    ['A shape has rotational symmetry if it looks the same after a rotation of <b>less</b> than 360°.']);
  add('m', 'The order of rotational symmetry is the number of times a shape ____ itself in one complete rotation.', 'fits onto', ['exceeds', 'reflects', 'doubles'],
    ['Order of rotational symmetry = the number of times the shape <b>fits onto</b> itself in one 360° rotation.']);
  add('m', 'A shape that only fits onto itself after a complete rotation of 360° has rotational symmetry of order ____.', '1', ['0', '2', '360'],
    ['The shape fits onto itself only once in one complete rotation.', 'Its order is <b>1</b>, that is no rotational symmetry.']);
  add('m', 'One complete rotation is equal to ____.', '360°', ['180°', '90°', '270°'], ['One complete rotation = <b>360°</b>.']);
  add('m', 'The fixed point that is the centre of the rotational symmetry of a shape is called the ____.', 'centre of rotation', ['axis of reflection', 'the origin', 'vertex'], ['The shape is rotated about a fixed point, that is the <b>centre of rotation</b>.']);

  /* Mudah: ada simetri putaran? (8) */
  const HY = 'Yes, it has rotational symmetry', HN = 'No, it has no rotational symmetry';
  [[SV.star(5), 1], [SV.arrow(), 0], [SV.letter('S'), 1], [SV.letter('L'), 0], [SV.kincir(3), 1], [SV.flag(), 0], [SV.letter('Z'), 1], [SV.letter('F'), 0]].forEach(([fig, ok]) =>
    add('m', 'Does the shape below have rotational symmetry?', ok ? HY : HN, ok ? [HN, 'Yes, but only after 360°', 'Cannot be determined'] : [HY, 'Yes, after a rotation of 180°', 'Cannot be determined'],
      ok ? ['Rotate the shape about its centre.', 'The shape looks the same before completing one full turn.', 'So the shape <b>has rotational symmetry</b>.'] : ['Rotate the shape about its centre.', 'The shape only looks the same after a complete 360°.', 'So there is <b>no rotational symmetry</b> (order 1).'],
      { fig }));

  /* Mudah: peringkat (12) */
  [[SV.poly(3), 3, 'equilateral triangle'], [SV.poly(4), 4, 'square'], [SV.poly(5), 5, 'regular pentagon'], [SV.poly(6), 6, 'regular hexagon'], [SV.poly(8), 8, 'regular octagon'], [SV.rect(), 2, 'rectangle'],
   [SV.letter('H'), 2, 'letter H'], [SV.letter('N'), 2, 'letter N'], [SV.plus(), 4, 'plus sign'], [SV.star(6), 6, 'six-pointed star'], [SV.letter('E'), 1, 'letter E'], [SV.kincir(4), 4, 'pinwheel']].forEach(([fig, n, nm]) =>
    add('m', `Determine the order of rotational symmetry of the ${nm} below.`, 'Order ' + n, oX(n),
      [`Rotate the ${nm} one complete rotation about its centre.`, `Count the number of times the shape fits onto itself: ${n} times.`, `Order of rotational symmetry = <b>${n}</b>.`], { fig }));

  /* Sederhana: sudut putaran terkecil (5) & peringkat daripada sudut (4) */
  [3, 4, 5, 6, 8].forEach(n => add('s', `A shape has rotational symmetry of order ${n}. What is the smallest angle of rotation for the shape to fit onto itself?`, (360 / n) + '°',
    BK2.dNum((360 / n) + '°', [(180 / n) + '°', (360 / (n + 1)).toFixed(0) + '°', (360 * n) + '°', n * 10 + '°', '90°']),
    [`Smallest angle = 360° ÷ order.`, `= 360° ÷ ${n} = <b>${360 / n}°</b>.`]));
  [[120, 3], [72, 5], [45, 8], [180, 2]].forEach(([d, n]) => add('s', `A shape fits onto itself for the first time after being rotated ${d}°. Determine the order of rotational symmetry of the shape.`, 'Order ' + n, oX(n),
    ['Order = 360° ÷ smallest angle.', `= 360° ÷ ${d}° = <b>${n}</b>.`]));

  /* Sederhana: bentuk (5) + pilih (a)–(d) (3) */
  [[SV.star(4), 4, 'four-pointed star'], [SV.kincir(5), 5, 'five-bladed fan'], [SV.letter('Z'), 2, 'letter Z'], [SV.star(8), 8, 'eight-pointed star'], [SV.kincir(6), 6, 'six-bladed windmill']].forEach(([fig, n, nm]) =>
    add('s', `State the order of rotational symmetry of the ${nm} below.`, 'Order ' + n, oX(n),
      ['Mark one vertex and rotate the shape about its centre.', `The shape fits onto itself ${n} times in one complete rotation.`, `Order = <b>${n}</b>.`], { fig }));
  const four = (L, lbl) => {
    const vb = 300, g = 20;
    return `<svg viewBox="0 0 ${4 * vb + 3 * g} ${vb + 50}" role="img" aria-label="Empat bentuk" font-family="Inter, sans-serif">` + L.map((s, i) =>
      `<text x="${i * (vb + g) + 10}" y="34" style="fill:var(--tx)" font-size="34" font-weight="800">(${'abcd'[i]})</text><svg x="${i * (vb + g)}" y="50" width="${vb}" height="${vb}" viewBox="0 0 300 300">${s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg>`).join('') + '</svg>';
  };
  add('s', 'Which of the following shapes has rotational symmetry?', '(c)', ['(a)', '(b)', '(d)'],
    ['(a), (b) and (d) only fit onto themselves after 360°.', '(c) fits onto itself after 180°, so it <b>has rotational symmetry</b>.'], { fig: four([SV.arrow(), SV.letter('L'), SV.letter('S'), SV.flag()]) });
  add('s', 'Which of the following shapes does <b>not</b> have rotational symmetry?', '(b)', ['(a)', '(c)', '(d)'],
    ['(a), (c) and (d) fit onto themselves before 360°.', '(b) only fits onto itself after 360°, so it has <b>no rotational symmetry</b>.'], { fig: four([SV.poly(5), SV.letter('F'), SV.plus(), SV.letter('N')]) });
  add('s', 'Which of the following shapes has the highest order of rotational symmetry?', '(d)', ['(a)', '(b)', '(c)'],
    ['(a) order 2, (b) order 3, (c) order 4.', '(d) order 6, so <b>(d)</b> is the highest.'], { fig: four([SV.letter('H'), SV.poly(3), SV.plus(), SV.poly(6)]) });

  /* Sukar (8) */
  const pentL = (() => { const pts = reg(5, 100); return wrap(poly(pts) + pts.map(([x, y], i) => { const dx = x - 150, dy = y - 150, d = Math.hypot(dx, dy); return `<text x="${x + dx / d * 26}" y="${y + dy / d * 26 + 9}" text-anchor="middle" style="fill:var(--tx)" font-size="28" font-weight="800">${'ABCDE'[i]}</text>`; }).join('')); })();
  add('k', 'Regular pentagon ABCDE is rotated clockwise about its centre. Determine the order of rotational symmetry when the position of A is at position D.', 'Third order', ['Second order', 'Fourth order', 'Fifth order'],
    ['A → B → C → D.', 'A passes through 3 positions.', 'So it is the <b>third order</b>.'], { fig: pentL });
  add('k', 'Regular pentagon ABCDE is rotated clockwise about its centre. What is the angle of rotation when the position of A is at position C?', '144°', ['72°', '216°', '120°'],
    ['Each step = 360° ÷ 5 = 72°.', 'A → B → C is 2 steps.', 'Angle = 2 × 72° = <b>144°</b>.'], { fig: pentL });
  add('k', 'A regular hexagon is rotated about its centre through 240°. How many times has the hexagon fitted onto itself during the rotation?', '4 times', ['2 times', '3 times', '6 times'],
    ['Smallest angle = 360° ÷ 6 = 60°.', '240° ÷ 60° = <b>4 times</b>.']);
  add('k', `A square has its centre at point ${P(3, 3)}. Vertex A is at ${P(5, 5)}. The square is rotated 90° anticlockwise about its centre. State the new position of A.`, P(1, 5), [P(5, 1), P(1, 1), P(3, 5)],
    ['From the centre (3, 3) to A: 2 units to the right, 2 units up.', 'Rotation of 90° anticlockwise: 2 units to the left, 2 units up.', `New position = <b>${P(1, 5)}</b>, that is the position of another vertex.`]);
  add('k', 'A compass has eight equally spaced directions (North, Northeast, East, Southeast, South, Southwest, West, Northwest). What is the order of rotational symmetry of the compass?', 'Order 8', ['Order 4', 'Order 2', 'Order 16'],
    ['Eight equally spaced directions.', 'The compass fits onto itself every 360° ÷ 8 = 45°.', 'Order = <b>8</b>.']);
  add('k', 'On a compass with eight equally spaced directions, the needle is rotated clockwise from Southeast to Southwest, then to Northwest. What is the total angle of rotation?', '180°', ['90°', '135°', '225°'],
    ['Each adjacent direction = 45°.', 'Southeast → South → Southwest → West → Northwest = 4 steps.', '4 × 45° = <b>180°</b>.']);
  add('k', 'A logo has rotational symmetry of order 3. The logo is rotated 600° about its centre. How many times does the logo fit onto itself?', '5 times', ['3 times', '6 times', '4 times'],
    ['Smallest angle = 360° ÷ 3 = 120°.', '600° ÷ 120° = <b>5 times</b>.']);
  add('k', 'A star has rotational symmetry of order 5. The star is rotated 72° clockwise, then another 144° clockwise. Does the star look the same as the original? What is the total angle of rotation?', 'Yes, 216°', ['No, 216°', 'Yes, 180°', 'No, 144°'],
    ['Smallest angle = 360° ÷ 5 = 72°.', 'Total = 72° + 144° = 216° = 3 × 72°.', 'A multiple of 72°, so <b>yes, the star looks the same</b>.']);
  return Q;
})();
/* ---------- sambungkan bank kepada Latihan, Lembaran, kuiz & game ---------- */
const bankQ = it => ({ q: it.q, fig: it.fig || '', ans: it.ans || it.a, work: it.work || [] });
const bankMcq = it => { const o = shuffle([it.a, ...it.x]); return { type: 'mcq', q: it.q, fig: it.fig || '', opts: o, c: o.indexOf(it.a), work: it.work || [] }; };
const bankLv = (sub, L) => { const B = BANK[sub], want = ['m', 's', 'k'][L] || 'm', p = B.filter(it => it.l === want); return p.length ? p : B; };
const GEN = {}, WG = {}, WSPLAN = {}, CQT = {};
Object.keys(BANK).forEach(sub => {
  const B = BANK[sub], by = l => B.filter(it => it.l === l);
  GEN[sub] = { m: by('m').map(it => () => bankQ(it)), s: by('s').map(it => () => bankQ(it)), k: by('k').map(it => () => bankQ(it)) };
  WSPLAN[sub] = ['m', 's', 'k'].map(l => { WG['bk' + sub + l] = i => bankQ(by(l)[i]); return [l, 'bk' + sub + l, by(l).length]; }).filter(r => r[2]);
  CQT[sub] = SHORT[sub] + ' (' + sub + ')';
});
function cq(level, types) {
  const pool = (types || []).filter(t => BANK[t]), ty = pick(pool.length ? pool : Object.keys(BANK));
  return bankMcq(pick(bankLv(ty, level)));
}
function gq(level) {   // Cabaran 60 Saat & game: pilihan jawapan pendek sahaja
  for (let k = 0; k < 40; k++) {
    const p = bankLv(pick(Object.keys(BANK)), level).filter(it => [it.a, ...it.x].every(s => !/class="vec"/.test(s) && mathPlain(s).replace(/<[^>]+>/g, '').length <= 24));
    if (p.length) return bankMcq(pick(p));
  }
  return cq(level);
}
