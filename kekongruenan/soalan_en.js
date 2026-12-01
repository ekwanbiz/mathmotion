'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py kekongruenan; jangan sunting dengan tangan. */
/* =================== KEKONGRUENAN · SOALAN BAB 5 (Tingkatan 5) =================== */
// QV · GEN · WG/WSPLAN · gq · CQT/cq. Semua nama global berawalan "kg" / "KG".

/* =================== pecahan bertingkat & punca (25 Nov) =================== */
// kgBt: teks soalan → a/b, ½ … menjadi pecahan bertingkat fr(); √x, √(..), ∛x menjadi rt() bergaris atas.
// Unit (km/j, m/s, RM/kg …) dan perkataan (dan/atau) tidak diubah. Rajah (fig) tidak disentuh.
const KGBTG = { '½': [1, 2], '⅓': [1, 3], '⅔': [2, 3], '¼': [1, 4], '¾': [3, 4], '⅕': [1, 5], '⅖': [2, 5], '⅗': [3, 5], '⅘': [4, 5], '⅙': [1, 6], '⅚': [5, 6], '⅛': [1, 8], '⅜': [3, 8], '⅝': [5, 8], '⅞': [7, 8] };
const KGBTAT = String.raw`(?:\d+(?:\.\d+)?|[A-Za-zθαβ]|\((?:[^()]|\([^()]*\))*\)|\u0004[^\u0006]*\u0006|\u0001[^\u0003]*\u0003)[²³]?`;
const KGBTRE = new RegExp(String.raw`(?<![\w.>\u0003\u0006])((?:${KGBTAT})+)( ?)\/\2((?:${KGBTAT})+)(?![\w]|\.\d)`);
const KGBTUN = /^(?:km|m|cm|mm|RM|kg|g|l|ml|sen|kWj|unit|orang|liter)$/, KGBTUD = /^(?:j|jam|s|min|saat|minit|hari|kg|g|m|m²|m³|cm|cm²|cm³|km|l|L|unit|liter|kWj|minggu|bulan|tahun|orang|kotak)$/;
const kgBtP = x => (/^\((?:[^()]|\([^()]*\))*\)$/.test(x) ? x.slice(1, -1) : x);
function kgBtTok(s) {
  s = s.replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, c => '\u0001' + KGBTG[c][0] + '\u0002' + KGBTG[c][1] + '\u0003');
  s = s.replace(/([√∛∜])(\((?:[^()]|\([^()]*\))*\)|\d+(?:\.\d+)?|[A-Za-zθ](?![A-Za-z]))/g, (m, r, x) => '\u0004' + ({ '∛': 3, '∜': 4 }[r] || '') + '\u0005' + kgBtP(x) + '\u0006');
  let k = 0, m, skip = '';
  while (k++ < 30 && (m = s.match(KGBTRE))) {
    const a = m[1], b = m[3];
    if ((/^[A-Za-z]{3,}$/.test(a) && /^[A-Za-z]{3,}$/.test(b)) || (KGBTUN.test(a) && KGBTUD.test(b)) || (/^[A-Za-z]{2,}$/.test(a) || /^RM/.test(a)) && KGBTUD.test(b)) {
      skip += s.slice(0, m.index + m[0].length).replace(/\//g, '\u0007'); s = s.slice(m.index + m[0].length); continue;
    }
    s = s.slice(0, m.index) + '\u0001' + kgBtP(a) + '\u0002' + kgBtP(b) + '\u0003' + s.slice(m.index + m[0].length);
  }
  return (skip + s).replace(/\u0007/g, '/');
}
function kgBt(s) {
  if (typeof s !== 'string' || !/[\/½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞√∛∜]/.test(s)) return s;
  s = kgBtTok(s);
  for (let k = 0; k < 12 && /[\u0001\u0004]/.test(s); k++)
    s = s.replace(/\u0001([^\u0001-\u0006]*)\u0002([^\u0001-\u0006]*)\u0003/g, (m, a, b) => fr(a, b))
      .replace(/\u0004([^\u0001-\u0006]*)\u0005([^\u0001-\u0006]*)\u0006/g, (m, n, x) => rt(x, n));
  return s;
}
// kgBtSvg: teks rajah SVG dengan pecahan bertingkat & punca; y = garis tengah, st = gaya isi (cth 'style="fill:var(--tx)"')
function kgBtTree(s) {
  let i = 0;
  const run = stop => {
    const out = []; let buf = '';
    const fl = () => { if (buf) out.push({ t: 's', v: buf }); buf = ''; };
    while (i < s.length) {
      const c = s[i];
      if (stop.includes(c)) break;
      if (c === '\u0001') { fl(); i++; const a = run('\u0002'); i++; const b = run('\u0003'); i++; out.push({ t: 'f', a, b }); }
      else if (c === '\u0004') { fl(); i++; const n = run('\u0005'); i++; const k = run('\u0006'); i++; out.push({ t: 'r', n, k }); }
      else { buf += c; i++; }
    }
    fl(); return out;
  };
  return run('');
}
const kgBtCW = ch => (ch === ' ' ? .27 : /[()[\].,:;'|]/.test(ch) ? .34 : ch === '1' ? .5 : /\d/.test(ch) ? .6 : /[mwMW]/.test(ch) ? .86 : /[−+=×÷<>≤≥]/.test(ch) ? .64 : /[ijlrtf]/.test(ch) ? .32 : /[A-Z]/.test(ch) ? .68 : ch === '°' ? .4 : .57);
function kgBtMeas(L, z) {
  let w = 0, up = z * .5, dn = z * .5;
  L.forEach(n => {
    if (n.t === 's') n.w = [...n.v].reduce((a, ch) => a + z * kgBtCW(ch), 0);
    else if (n.t === 'f') { const z2 = z * .8, A = kgBtMeas(n.a, z2), B = kgBtMeas(n.b, z2); n.A = A; n.B = B; n.w = Math.max(A.w, B.w) + z * .24; up = Math.max(up, A.up + A.dn + z * .12); dn = Math.max(dn, B.up + B.dn + z * .12); }
    else { const K = kgBtMeas(n.k, z), N = kgBtMeas(n.n, z * .5); n.K = K; n.ix = n.n.length ? Math.max(0, N.w - z * .25) : 0; n.w = K.w + z * .76 + n.ix; up = Math.max(up, K.up + z * .14); }
    w += n.w;
  });
  return { w, up, dn };
}
function kgBtDraw(L, x, y, z, st, fw) {
  let o = '';
  const r = v => +v.toFixed(1), col = (st.match(/var\(--[\w-]+\)|#[0-9a-fA-F]{3,8}/) || ['currentColor'])[0];
  L.forEach(n => {
    if (n.t === 's') o += `<text x="${r(x)}" y="${r(y)}" ${st} font-size="${r(z)}" font-weight="${fw}" dominant-baseline="central">${n.v.replace(/ /g, ' ')}</text>`;
    else if (n.t === 'f') {
      o += kgBtDraw(n.a, x + (n.w - n.A.w) / 2, y - z * .12 - n.A.dn, z * .8, st, fw) + kgBtDraw(n.b, x + (n.w - n.B.w) / 2, y + z * .12 + n.B.up, z * .8, st, fw);
      o += `<line x1="${r(x + z * .06)}" y1="${r(y)}" x2="${r(x + n.w - z * .06)}" y2="${r(y)}" style="stroke:${col}" stroke-width="${r(Math.max(1.3, z / 14))}"/>`;
    } else {
      const x0 = x + n.ix, rw = z * .62, top = y - n.K.up - z * .1;
      if (n.n.length) o += kgBtDraw(n.n, x, y - z * .38, z * .5, st, fw);
      o += `<path d="M${r(x0)} ${r(y + z * .05)} L${r(x0 + rw * .3)} ${r(y - z * .05)} L${r(x0 + rw * .6)} ${r(y + z * .5)} L${r(x0 + rw)} ${r(top)} L${r(x + n.w)} ${r(top)}" fill="none" style="stroke:${col}" stroke-width="${r(Math.max(1.3, z / 13))}" stroke-linejoin="round"/>`;
      o += kgBtDraw(n.k, x0 + rw + z * .06, y, z, st, fw);
    }
    x += n.w;
  });
  return o;
}
const kgBtW = (t, z) => kgBtMeas(kgBtTree(kgBtTok(String(t))), z).w;
function kgBtSvg(x, y, t, st, z, anchor = 'middle', fw = 700) {
  const L = kgBtTree(kgBtTok(String(t))), m = kgBtMeas(L, z), x0 = anchor === 'start' ? x : anchor === 'end' ? x - m.w : x - m.w / 2;
  return `<g>${kgBtDraw(L, x0, y, z, st, fw)}</g>`;
}
function kgBtO(o) {
  if (typeof o === 'string') return kgBt(o);
  if (Array.isArray(o)) return o.map(kgBtO);
  if (o && typeof o === 'object') for (const k in o) if (!/fig|svg|img|^type$|^id$|^key$/i.test(k)) o[k] = kgBtO(o[k]);
  return o;
}

const kgRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random(), n: (a, b) => nz(a, b) };
const kgRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR(), n: (a, b) => wnz(a, b) };
const kgGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const kgFr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = kgGcd(n, d) || 1; n /= g; d /= g; return (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d); };
const kgN = x => fmt(Math.round(x * 1000) / 1000);
const kgP = (x, y) => `(${kgN(x)}, ${kgN(y)})`;
const kgHUR = [['A', 'B', 'C', 'P', 'Q', 'R'], ['K', 'L', 'M', 'X', 'Y', 'Z'], ['D', 'E', 'F', 'S', 'T', 'U'], ['A', 'B', 'C', 'D', 'E', 'F'], ['P', 'Q', 'R', 'K', 'L', 'M']];
const KGPOLI = { 3: 'equilateral triangle', 4: 'square', 5: 'regular pentagon', 6: 'regular hexagon', 8: 'regular octagon', 9: 'regular nonagon', 10: 'regular decagon', 12: 'regular dodecagon' };
const kgSud = n => 180 * (n - 2) / n;

/* ---------- rajah ---------- */
const kgFig = (polys, pts, R = 7, label = 'Cartesian plane') => gSvg(R, polys.map(([p, c, d]) => gPoly(p, c, d)).join('') + (pts || []).map(([x, y, c, l]) => gPt(x, y, c, l)).join(''), label);
const kgTriFig = (L, info) => {
  const t = (x, y, s, c = 'tx') => `<text x="${x}" y="${y}" font-size="16" font-weight="700" text-anchor="middle" dominant-baseline="central" style="fill:var(--${c})">${s}</text>`;
  const A = [[30, 170], [150, 170], [60, 50]], B = [[190, 170], [310, 170], [280, 50]];
  const pl = p => `<polygon points="${p.map(q => q.join(',')).join(' ')}" style="fill:var(--tr);fill-opacity:.15;stroke:var(--tr)" stroke-width="3" stroke-linejoin="round"/>`;
  const pl2 = p => `<polygon points="${p.map(q => q.join(',')).join(' ')}" style="fill:var(--pk);fill-opacity:.15;stroke:var(--pk)" stroke-width="3" stroke-linejoin="round"/>`;
  let s = pl(A) + pl2(B);
  [[18, 185], [162, 185], [55, 35], [180, 185], [322, 185], [286, 35]].forEach(([x, y], i) => { s += t(x, y, L[i]); });
  if (info) s += t(170, 205, info, 'am');
  return `<svg viewBox="0 0 340 215" role="img" aria-label="Two triangles" font-family="Inter, sans-serif">${s}</svg>`;
};

/* =================== QV: cara tanya =================== */
const QV = {
  syarat: [
    d => ({ q: `In Δ${d.t1} and Δ${d.t2}, ${d.info}. State the congruency condition that is satisfied.` }),
    d => ({ q: `Given ${d.info} for Δ${d.t1} and Δ${d.t2}. By which condition is Δ${d.t1} ≅ Δ${d.t2}?` }),
    d => ({ q: `Show that Δ${d.t1} and Δ${d.t2} are congruent if ${d.info}. Name the condition.` })
  ],
  sepadan: [
    d => ({ q: `Δ${d.t1} ≅ Δ${d.t2}. Given ${d.s1} = ${d.v} cm. Find the length of ${d.s2}.` }),
    d => ({ q: `Triangles ${d.t1} and ${d.t2} are congruent with corresponding vertices in order. If ${d.s1} = ${d.v} cm, what is ${d.s2}?` }),
    d => ({ q: `Given Δ${d.t1} ≅ Δ${d.t2} and side ${d.s1} is ${d.v} cm. State the length of side ${d.s2}.` })
  ],
  sudutK: [
    d => ({ q: `Δ${d.t1} ≅ Δ${d.t2}. Given ∠${d.a1} = ${d.x}° and ∠${d.a2} = ${d.y}°. Find ∠${d.tgt}.` }),
    d => ({ q: `Triangle ${d.t1} is congruent to triangle ${d.t2}. If ∠${d.a1} = ${d.x}° and ∠${d.a2} = ${d.y}°, calculate ∠${d.tgt}.` }),
    d => ({ q: `Given Δ${d.t1} ≅ Δ${d.t2}, ∠${d.a1} = ${d.x}° and ∠${d.a2} = ${d.y}°. What is the size of ∠${d.tgt}?` })
  ],
  bsK: [
    d => ({ q: `True or false: ${d.s}` }),
    d => ({ q: `Determine whether the following statement is true or false. "${d.s}"` }),
    d => { const N = vnama(); return { q: `${N} says: "${d.s}" Is ${N} correct?` }; }
  ],
  kongYa: [
    d => ({ q: `Δ${d.t1}: ${d.i1}. Δ${d.t2}: ${d.i2}. Are the two triangles definitely congruent? Give a reason.` }),
    d => ({ q: `Given Δ${d.t1} with ${d.i1} and Δ${d.t2} with ${d.i2}. Determine whether Δ${d.t1} ≅ Δ${d.t2} and state the reason.` }),
    d => ({ q: `Are Δ${d.t1} (${d.i1}) and Δ${d.t2} (${d.i2}) congruent? Explain.` })
  ],
  pbImej: [
    d => ({ q: `Point ${d.L}${kgP(d.x, d.y)} is enlarged at centre ${d.cn} with a scale factor of ${d.k}. Find the coordinates of the image ${d.L}′.` }),
    d => ({ q: `Find the image of point ${kgP(d.x, d.y)} under an enlargement at centre ${d.cn} with a scale factor of ${d.k}.` }),
    d => ({ q: `An enlargement at centre ${d.cn} with a scale factor of ${d.k} maps ${d.L}${kgP(d.x, d.y)} to ${d.L}′. State the coordinates of ${d.L}′.` }),
    d => ({ q: `The diagram shows point ${d.L}${kgP(d.x, d.y)}. The point is enlarged with a scale factor of ${d.k} at centre ${d.cn}. Determine ${d.L}′.` })
  ],
  pbLuas: [
    d => ({ q: `The area of an object is ${d.a} cm². The object is enlarged with a scale factor of ${d.k}. Calculate the area of the image.` }),
    d => ({ q: `A polygon with an area of ${d.a} cm² undergoes an enlargement with a scale factor of ${d.k}. What is the area of its image?` }),
    d => ({ q: `A picture with an area of ${d.a} cm² is enlarged with a scale factor of ${d.k}. Find the area of the new picture.` }),
    d => { const N = vnama(); return Object.assign({ q: `An object with an area of ${d.a} cm² is enlarged with a scale factor of ${d.k}. ${N} says the area of the image is ${d.salah} cm². Is ${N} correct?` }, salah(N, d.ans, `${N} multiplied by k; it should be by k².`)); }
  ],
  pbK: [
    d => ({ q: `The side length of an object is ${d.o} cm and the corresponding side length of the image is ${d.i} cm. Find the scale factor of the enlargement (image on the same side as the object).` }),
    d => ({ q: `A quadrilateral with a side of ${d.o} cm is enlarged so that the corresponding side becomes ${d.i} cm. What is the scale factor?` }),
    d => ({ q: `An enlargement maps a side of ${d.o} cm to ${d.i} cm on the same side of the centre. State the value of k.` })
  ],
  pbLuasO: [
    d => ({ q: `The area of the image after an enlargement with a scale factor of ${d.k} is ${d.ai} cm². Find the area of the object.` }),
    d => ({ q: `A shape is enlarged with a scale factor of ${d.k} and the area of its image is ${d.ai} cm². Calculate the area of the original shape.` }),
    d => ({ q: `Given the area of the image = ${d.ai} cm² and k = ${d.k}. What is the area of the object?` })
  ],
  pbKLuas: [
    d => ({ q: `The area of the object is ${d.ao} cm² and the area of the image is ${d.ai} cm². The image is on the opposite side of the centre. Find the scale factor, k, and the length of the image of an object side of ${d.s} cm.` }),
    d => ({ q: `An enlargement with a negative k maps an object with an area of ${d.ao} cm² to an image with an area of ${d.ai} cm². Determine k and the length of the image side corresponding to an object side of ${d.s} cm.` }),
    d => ({ q: `The object (${d.ao} cm²) and the image (${d.ai} cm²) are on opposite sides of the centre of enlargement. Calculate k, then find the length of the image of a side of ${d.s} cm.` })
  ],
  gbAB: [
    d => ({ q: `${d.def} Find the image of point ${kgP(d.x, d.y)} under the combined transformation ${d.ord}.` }),
    d => ({ q: `${d.def} Point ${kgP(d.x, d.y)} is mapped by ${d.ord}. State the coordinates of the final image.` }),
    d => ({ q: `${d.def} Determine the image of ${kgP(d.x, d.y)} under the transformation ${d.ord}.` })
  ],
  gbTT: [
    d => ({ q: `Translation T = ${d.t1} and translation U = ${d.t2}. State a translation which is equivalent to UT.` }),
    d => ({ q: `The combination of translation ${d.t1} followed by translation ${d.t2} is equivalent to one translation. Find the translation.` }),
    d => ({ q: `A point moves according to translation ${d.t1}, then translation ${d.t2}. State the equivalent single translation.` })
  ],
  gbDua: [
    d => ({ q: `${d.def} Find the image of point ${kgP(d.x, d.y)} under (a) AB, (b) BA. Is AB = BA for this point?` }),
    d => ({ q: `${d.def} Compare the images of ${kgP(d.x, d.y)} under AB and BA.` }),
    d => ({ q: `${d.def} Determine the image of ${kgP(d.x, d.y)} under the combined transformation AB and also BA.` })
  ],
  gbPu: [
    d => ({ q: `R is a ${d.a}° ${d.ar1} rotation about the origin and S is a ${d.b}° ${d.ar2} rotation about the origin. Describe a single transformation which is equivalent to SR.` }),
    d => ({ q: `The combination of a ${d.a}° ${d.ar1} rotation followed by a ${d.b}° ${d.ar2} rotation, both about the origin, is equivalent to one rotation. Describe the rotation.` }),
    d => ({ q: `An object is rotated ${d.a}° ${d.ar1} about O, then ${d.b}° ${d.ar2} about O. State the equivalent single rotation.` })
  ],
  gbLuas: [
    d => ({ q: `V is an enlargement at the origin with a scale factor of ${d.k} and T is the translation ${d.t}. An object with an area of ${d.a} cm² is mapped by VT. Find the area of the final image and the image of point ${kgP(d.x, d.y)}.` }),
    d => ({ q: `An object with an area of ${d.a} cm² is translated by T = ${d.t}, then enlarged by V (centre O, k = ${d.k}). Calculate the area of the final image and find the image of point ${kgP(d.x, d.y)} under VT.` }),
    d => ({ q: `Under the combined transformation VT (T = translation ${d.t}, V = enlargement at centre O with scale factor ${d.k}), find the image of ${kgP(d.x, d.y)} and the area of the image of an object of ${d.a} cm².` })
  ],
  tsSudut: [
    d => ({ q: `Calculate the size of an interior angle of ${/^[aeiou]/.test(d.nm) ? 'an' : 'a'} ${d.nm}.` }),
    d => ({ q: `What is the size of each interior angle of ${/^[aeiou]/.test(d.nm) ? 'an' : 'a'} ${d.nm} (${d.n} sides)?` }),
    d => ({ q: `A tile is in the shape of ${/^[aeiou]/.test(d.nm) ? 'an' : 'a'} ${d.nm}. Find the size of one of its interior angles.` })
  ],
  tsBoleh: [
    d => ({ q: `Can ${/^[aeiou]/.test(d.nm) ? 'an' : 'a'} ${d.nm} alone form a tessellation? Give a reason.` }),
    d => ({ q: `Determine whether tiles in the shape of ${/^[aeiou]/.test(d.nm) ? 'an' : 'a'} ${d.nm} can cover a floor without gaps and without overlapping.` }),
    d => ({ q: `Can ${/^[aeiou]/.test(d.nm) ? 'an' : 'a'} ${d.nm} tessellate a plane on its own? Explain.` })
  ],
  tsBaki: [
    d => ({ q: `At a vertex of a tessellation, ${d.desc} meet, together with another regular polygon. Find the interior angle of that polygon and name the polygon.` }),
    d => ({ q: `A vertex of a tessellation is surrounded by ${d.desc}, together with one more regular polygon. Name the regular polygon.` }),
    d => ({ q: `If ${d.desc} meet at a vertex together with an unknown regular polygon, what is the polygon?` })
  ],
  tsSemak: [
    d => ({ q: `Can ${d.desc} meet at a vertex in a tessellation? Show the calculation.` }),
    d => ({ q: `Check whether the combination of ${d.desc} at a vertex forms a tessellation.` }),
    d => ({ q: `Can ${d.desc} surround a vertex without gaps? Prove it.` })
  ]
};

/* =================== penjana =================== */
const KG = {};
KG.syarat = (r, k) => {
  const L = r.p(kgHUR), [A, B, C, P, Q, R] = L, t1 = A + B + C, t2 = P + Q + R;
  const s1 = r.i(4, 12), s2 = r.i(4, 12), s3 = r.i(5, 14), a1 = r.i(30, 70), a2 = r.i(40, 80);
  const ty = ['SSS', 'SAS', 'ASA', 'AAS'][k == null ? r.i(0, 3) : k % 4];
  let info;
  if (ty === 'SSS') info = `${A}${B} = ${P}${Q} = ${s1} cm, ${B}${C} = ${Q}${R} = ${s2} cm and ${A}${C} = ${P}${R} = ${s3} cm`;
  else if (ty === 'SAS') info = `${A}${B} = ${P}${Q} = ${s1} cm, ∠${A}${B}${C} = ∠${P}${Q}${R} = ${a1}° and ${B}${C} = ${Q}${R} = ${s2} cm`;
  else if (ty === 'ASA') info = `∠${C}${A}${B} = ∠${R}${P}${Q} = ${a1}°, ${A}${B} = ${P}${Q} = ${s1} cm and ∠${A}${B}${C} = ∠${P}${Q}${R} = ${a2}°`;
  else info = `∠${C}${A}${B} = ∠${R}${P}${Q} = ${a1}°, ∠${A}${B}${C} = ∠${P}${Q}${R} = ${a2}° and ${B}${C} = ${Q}${R} = ${s2} cm`;
  const why = { SSS: 'Three pairs of corresponding sides are equal in length.', SAS: `Angle ∠${B} lies between sides ${A}${B} and ${B}${C}.`, ASA: `Side ${A}${B} lies between ∠${A} and ∠${B}.`, AAS: `Side ${B}${C} does not lie between ∠${A} and ∠${B}.` }[ty];
  return GEN_LQ('syarat', { t1, t2, info, ans: ty, work: [why, `Hence Δ${t1} ≅ Δ${t2} (${ty}).`] }, { fig: kgTriFig(L) });
};
KG.sepadan = r => {
  const L = r.p(kgHUR), t1 = L.slice(0, 3).join(''), t2 = L.slice(3).join(''), i = r.i(0, 2), j = (i + 1 + r.i(0, 1)) % 3;
  const s1 = L[i] + L[j], s2 = L[3 + i] + L[3 + j], v = r.i(3, 25);
  return GEN_LQ('sepadan', { t1, t2, s1, s2, v, ans: `${s2} = ${v} cm`, work: [`Match the vertices: ${L[0]}↔${L[3]}, ${L[1]}↔${L[4]}, ${L[2]}↔${L[5]}.`, `${s2} corresponds to ${s1}.`, `${s2} = ${s1} = ${v} cm`] }, { fig: kgTriFig(L) });
};
KG.sudutK = r => {
  const L = r.p(kgHUR), t1 = L.slice(0, 3).join(''), t2 = L.slice(3).join('');
  let x, y; do { x = r.i(25, 95); y = r.i(25, 95); } while (x + y >= 160 || x === y);
  const i = r.i(0, 2), a1 = L[i], a2 = L[(i + 1) % 3], tgtI = (i + 2) % 3, tgt = L[3 + tgtI], z = 180 - x - y;
  return GEN_LQ('sudutK', { t1, t2, a1, a2, x, y, tgt, ans: `∠${tgt} = ${z}°`, work: [`∠${tgt} corresponds to ∠${L[tgtI]}.`, `∠${L[tgtI]} = 180° − ${x}° − ${y}° = ${z}°`, `Hence ∠${tgt} = ${z}°`] });
};
const KGBS1 = [
  ['Two triangles with three pairs of equal corresponding angles are definitely congruent.', false, 'AAA only guarantees that the triangles are similar, not congruent.'],
  ['The image under a rotation is always congruent to the object.', true, 'Rotation is an isometry: the shape and size remain the same.'],
  ['SSA is a congruency condition for triangles.', false, 'SSA does not guarantee congruency; two different triangles can be formed.'],
  ['Congruent shapes have corresponding sides of equal length.', true, 'Congruent = same shape and size.'],
  ['The image under an enlargement with a scale factor of 2 is congruent to the object.', false, 'The size of the image changes, so the image is similar but not congruent.'],
  ['Two triangles that satisfy the AAS condition are congruent.', true, 'AAS is a congruency condition for triangles.'],
  ['An enlargement with a scale factor of −1 produces an image that is congruent to the object.', true, '|k| = 1, so the size does not change.'],
  ['All rectangles with the same perimeter are congruent.', false, 'Example: 2 × 4 and 1 × 5 have the same perimeter but different shapes.']
];
KG.bs = (r, list, k) => {
  const [s, b, why] = list[k == null ? r.i(0, list.length - 1) : k % list.length];
  return GEN_LQ('bsK', { s, ans: b ? 'True' : 'False', work: [why] });
};
KG.kongYa = (r, k) => {
  const L = r.p(kgHUR), t1 = L.slice(0, 3).join(''), t2 = L.slice(3).join('');
  const a = r.i(35, 75), b = r.i(40, 80), s = r.i(4, 15), mode = k == null ? r.i(0, 2) : k % 3;
  if (mode === 0) return GEN_LQ('kongYa', { t1, t2, i1: `∠${L[0]} = ${a}°, ∠${L[1]} = ${b}°, ${L[1]}${L[2]} = ${s} cm`, i2: `∠${L[3]} = ${a}°, ∠${L[4]} = ${b}°, ${L[4]}${L[5]} = ${s} cm`, ans: 'Yes, congruent (AAS)', work: ['Two pairs of corresponding angles are equal.', `Side ${L[1]}${L[2]} = ${L[4]}${L[5]} is not between the two angles.`, 'The AAS condition is satisfied.'] });
  if (mode === 1) return GEN_LQ('kongYa', { t1, t2, i1: `∠${L[0]} = ${a}°, ∠${L[1]} = ${b}°, ∠${L[2]} = ${180 - a - b}°`, i2: `∠${L[3]} = ${a}°, ∠${L[4]} = ${b}°, ∠${L[5]} = ${180 - a - b}°`, ans: 'Not definitely congruent (AAA)', work: ['Only the angles are known (AAA).', 'The triangles are similar, but their sizes may be different.', 'Hence not definitely congruent.'] });
  const p = r.i(5, 12), q = p + r.i(2, 6);
  return GEN_LQ('kongYa', { t1, t2, i1: `${L[0]}${L[1]} = ${p} cm, ${L[1]}${L[2]} = ${q} cm, ∠${L[1]} = ${a}°`, i2: `${L[3]}${L[4]} = ${p} cm, ${L[4]}${L[5]} = ${q} cm, ∠${L[4]} = ${a}°`, ans: 'Yes, congruent (SAS)', work: [`∠${L[1]} lies between sides ${L[0]}${L[1]} and ${L[1]}${L[2]}.`, 'Two sides and the angle between them are equal.', 'The SAS condition is satisfied.'] });
};
/* ---------- 5.2 ---------- */
const KGK = [[2, 1], [3, 1], [-1, 1], [-2, 1], [1, 2], [-1, 2], [3, 2], [-3, 1]];
KG.pbImej = (r, pusatLain) => {
  const [kn, kd] = r.p(KGK), cx = pusatLain ? r.n(-3, 3) : 0, cy = pusatLain ? r.n(-3, 3) : 0;
  let dx, dy; do { dx = r.i(-3, 3) * kd; dy = r.i(-3, 3) * kd; } while (!dx && !dy);
  const x = cx + dx, y = cy + dy, X = cx + dx * kn / kd, Y = cy + dy * kn / kd, k = kgFr(kn, kd), Lt = r.p(['A', 'B', 'P', 'Q', 'M']);
  const cn = pusatLain ? `${r.p(['C', 'E', 'O′'])}${kgP(cx, cy)}` : 'O(0, 0)';
  const ok = Math.abs(X) <= 9 && Math.abs(Y) <= 9;
  return GEN_LQ('pbImej', { L: Lt, x, y, cn, k, ans: `${Lt}′${kgP(X, Y)}`, work: [`Vector from the centre: (${kgN(dx)}, ${kgN(dy)})`, `Multiply by k = ${k}: (${kgN(dx * kn / kd)}, ${kgN(dy * kn / kd)})`, `Add to the centre ${kgP(cx, cy)}: ${Lt}′${kgP(X, Y)}`] }, ok && Math.abs(x) <= 6 && Math.abs(y) <= 6 ? { fig: kgFig([], [[cx, cy, 'am', 'centre'], [x, y, 'tr', Lt]], 7) } : {});
};
KG.pbLuas = r => {
  const [kn, kd] = r.p([[2, 1], [3, 1], [-2, 1], [-3, 1], [4, 1], [1, 2], [3, 2], [-1, 2], [5, 2]]);
  const a = r.i(2, 12) * kd * kd, ai = a * kn * kn / (kd * kd), k = kgFr(kn, kd);
  return GEN_LQ('pbLuas', { a, k, salah: kgN(Math.abs(a * kn / kd)), ans: `${kgN(ai)} cm²`, work: [`Area of image = k² × area of object`, `= (${k})² × ${a}`, `= ${kgFr(kn * kn, kd * kd)} × ${a} = ${kgN(ai)} cm²`] });
};
KG.pbK = r => {
  const [kn, kd] = r.p([[2, 1], [3, 1], [1, 2], [3, 2], [5, 2], [1, 3], [2, 3], [4, 1]]), m = r.i(1, 4), o = kd * m * r.i(1, 3), i = o * kn / kd;
  return GEN_LQ('pbK', { o, i, ans: `k = ${kgFr(kn, kd)}`, work: ['k = image length ÷ object length', `= ${kgN(i)} ÷ ${o}`, `= ${kgFr(kn, kd)}`] });
};
KG.pbLuasO = r => {
  const [kn, kd] = r.p([[2, 1], [3, 1], [-2, 1], [-3, 1], [4, 1], [3, 2], [-5, 2]]), ao = r.i(2, 15) * kd * kd, ai = ao * kn * kn / (kd * kd), k = kgFr(kn, kd);
  return GEN_LQ('pbLuasO', { k, ai: kgN(ai), ans: `${ao} cm²`, work: ['Area of object = area of image ÷ k²', `= ${kgN(ai)} ÷ ${kgFr(kn * kn, kd * kd)}`, `= ${ao} cm²`] });
};
KG.pbKLuas = r => {
  const kk = r.p([2, 3, 4, 5]), ao = r.i(2, 9), ai = ao * kk * kk, s = r.i(2, 8);
  return GEN_LQ('pbKLuas', { ao, ai, s, ans: `k = −${kk}; image side = ${s * kk} cm`, work: [`k² = ${ai} ÷ ${ao} = ${kk * kk}`, `|k| = ${kk}; the image is on the opposite side, so k = −${kk}`, `Length of image side = |k| × ${s} = ${s * kk} cm`] });
};
/* ---------- 5.3 ---------- */
const kgTv = (a, b) => `(${kgN(a)}, ${kgN(b)})`;
const KGPT = { // pantulan
  x: [p => [p[0], -p[1]], 'reflection in the x-axis'], y: [p => [-p[0], p[1]], 'reflection in the y-axis'],
  yx: [p => [p[1], p[0]], 'reflection in the line y = x'],
  r90: [p => [p[1], -p[0]], '90° clockwise rotation about the origin'], r90l: [p => [-p[1], p[0]], '90° anticlockwise rotation about the origin'],
  r180: [p => [-p[0], -p[1]], '180° rotation about the origin']
};
function kgPair(r) {
  const tx = r.n(-4, 4), ty = r.n(-4, 4), key = r.p(Object.keys(KGPT)), [f, nm] = KGPT[key], Tf = p => [p[0] + tx, p[1] + ty];
  const tFirst = r.f() < .5;
  const A = tFirst ? [Tf, `translation ${kgTv(tx, ty)}`] : [f, nm], B = tFirst ? [f, nm] : [Tf, `translation ${kgTv(tx, ty)}`];
  return { A, B, def: `A is a ${A[1]} and B is a ${B[1]}.` };
}
KG.gbAB = (r, k) => {
  const { A, B, def } = kgPair(r), x = r.n(-4, 4), y = r.n(-4, 4), ab = (k == null ? r.f() < .5 : k % 2 === 0);
  const [F1, n1, F2, n2] = ab ? [B[0], 'B', A[0], 'A'] : [A[0], 'A', B[0], 'B'], p1 = F1([x, y]), p2 = F2(p1);
  return GEN_LQ('gbAB', { def, x, y, ord: ab ? 'AB' : 'BA', ans: kgP(...p2), work: [`${ab ? 'AB' : 'BA'}: perform ${n1} first, then ${n2}.`, `${n1}: ${kgP(x, y)} → ${kgP(...p1)}`, `${n2}: ${kgP(...p1)} → ${kgP(...p2)}`] });
};
KG.gbTT = r => {
  const a = r.n(-6, 6), b = r.n(-6, 6), c = r.n(-6, 6), d = r.n(-6, 6);
  return GEN_LQ('gbTT', { t1: kgTv(a, b), t2: kgTv(c, d), ans: `translation ${kgTv(a + c, b + d)}`, work: ['Add the components of the translations.', `(${kgN(a)} + ${par(c)}, ${kgN(b)} + ${par(d)})`, `= ${kgTv(a + c, b + d)}`] });
};
KG.gbDua = r => {
  const { A, B, def } = kgPair(r), x = r.n(-4, 4), y = r.n(-4, 4);
  const b1 = B[0]([x, y]), ab = A[0](b1), a1 = A[0]([x, y]), ba = B[0](a1), same = ab[0] === ba[0] && ab[1] === ba[1];
  return GEN_LQ('gbDua', { def, x, y, ans: `AB: ${kgP(...ab)}; BA: ${kgP(...ba)}; ${same ? 'AB = BA' : 'AB ≠ BA'}`, work: [`AB: B → ${kgP(...b1)}, then A → ${kgP(...ab)}`, `BA: A → ${kgP(...a1)}, then B → ${kgP(...ba)}`, same ? 'Same image.' : 'Different images, so AB ≠ BA.'] });
};
KG.gbPu = r => {
  const a = r.p([30, 45, 60, 90, 120, 150]), b = r.p([30, 45, 60, 90, 120, 180]), c1 = r.f() < .5, c2 = r.f() < .5;
  const net = (c1 ? -a : a) + (c2 ? -b : b); // + lawan arah jam
  let ans; const m = ((net % 360) + 360) % 360;
  if (m === 0) ans = '360° rotation (image is the same as the object)';
  else if (m === 180) ans = '180° rotation about the origin';
  else ans = m < 180 ? `${m}° anticlockwise rotation about the origin` : `${360 - m}° clockwise rotation about the origin`;
  return GEN_LQ('gbPu', { a, b, ar1: ARAH(c1), ar2: ARAH(c2), ans, work: ['Take anticlockwise as positive.', `${c1 ? '−' : '+'}${a}° ${c2 ? '−' : '+'} ${b}° = ${net < 0 ? '−' + (-net) : net}°`, `Equivalent to ${ans}.`] });
};
KG.gbLuas = r => {
  const kk = r.p([2, 3, -2, -3]), tx = r.n(-3, 3), ty = r.n(-3, 3), a = r.i(3, 12), x = r.n(-3, 3), y = r.n(-3, 3), p1 = [x + tx, y + ty], p2 = [kk * p1[0], kk * p1[1]];
  return GEN_LQ('gbLuas', { k: kgN(kk), t: kgTv(tx, ty), a, x, y, ans: `Area = ${a * kk * kk} cm²; image = ${kgP(...p2)}`, work: ['VT: T first, then V.', `T: ${kgP(x, y)} → ${kgP(...p1)}; V: → ${kgP(...p2)}`, `A translation does not change the area: final area = (${kgN(kk)})² × ${a} = ${a * kk * kk} cm²`] });
};
/* ---------- 5.4 ---------- */
KG.tsSudut = (r, k) => {
  const ns = [3, 4, 5, 6, 8, 9, 10, 12], n = k == null ? r.p(ns) : ns[k % ns.length], s = kgSud(n);
  return GEN_LQ('tsSudut', { n, nm: KGPOLI[n], ans: `${kgN(s)}°`, work: ['Interior angle = (n − 2) × 180° ÷ n', `= (${n} − 2) × 180° ÷ ${n}`, `= ${kgN(s)}°`] });
};
KG.tsBoleh = (r, k) => {
  const ns = [3, 4, 5, 6, 8, 10, 12, 9], n = k == null ? r.p(ns) : ns[k % ns.length], s = kgSud(n), q = 360 / s, ya = Number.isInteger(q);
  return GEN_LQ('tsBoleh', { nm: KGPOLI[n], ans: ya ? `Yes, ${q} pieces meet at a vertex` : 'Cannot', work: [`Interior angle = ${kgN(s)}°`, `360° ÷ ${kgN(s)}° = ${kgN(q)}`, ya ? 'A whole number, so it can tessellate.' : 'Not a whole number, so it cannot tessellate on its own.'] });
};
const KGKOMBI = [ // [poligon diketahui], baki
  [[4, 8], 8], [[3, 3, 3, 3], 6], [[3, 12], 12], [[3, 3, 4], 12], [[3, 4, 4], 6], [[6, 6], 6], [[3, 3, 6], 6], [[4, 6], 12], [[3, 3, 3, 4], 4], [[4, 4, 4], 4]
];
const kgDesc = ns => { const c = {}; ns.forEach(n => { c[n] = (c[n] || 0) + 1; }); const parts = Object.keys(c).map(n => `${c[n] === 1 ? 'one' : c[n] === 2 ? 'two' : c[n] === 3 ? 'three' : 'four'} ${KGPOLI[n]}${c[n] > 1 ? 's' : ''}`); return parts.length < 2 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1]; };
KG.tsBaki = (r, k) => {
  const [ns, b] = KGKOMBI[k == null ? r.i(0, KGKOMBI.length - 1) : k % KGKOMBI.length], sum = ns.reduce((s, n) => s + kgSud(n), 0), rem = 360 - sum;
  if (Math.abs(rem - kgSud(b)) > 1e-9) throw new Error('kombi');
  return GEN_LQ('tsBaki', { desc: kgDesc(ns), ans: `${kgN(rem)}°, ${KGPOLI[b]}`, work: [`Sum of known angles = ${ns.map(n => kgN(kgSud(n)) + '°').join(' + ')} = ${kgN(sum)}°`, `Remainder = 360° − ${kgN(sum)}° = ${kgN(rem)}°`, `The regular polygon with an angle of ${kgN(rem)}° is the ${KGPOLI[b]}.`] });
};
const KGSEMAK = [[3, 3, 4, 4, 3], [5, 5, 10], [4, 8, 8], [5, 5, 5], [3, 12, 12], [6, 6, 6], [4, 6, 12], [8, 8, 5], [3, 3, 3, 3, 3, 3], [5, 6, 6]];
KG.tsSemak = (r, k) => {
  const ns = KGSEMAK[k == null ? r.i(0, KGSEMAK.length - 1) : k % KGSEMAK.length], sum = ns.reduce((s, n) => s + kgSud(n), 0), ok = Math.abs(sum - 360) < 1e-9;
  return GEN_LQ('tsSemak', { desc: kgDesc(ns), ans: ok ? 'Yes, sum of angles = 360°' : `No, sum of angles = ${kgN(sum)}°`, work: [ns.map(n => kgN(kgSud(n)) + '°').join(' + ') + ` = ${kgN(sum)}°`, ok ? 'Exactly 360°, so it can.' : (sum < 360 ? 'Less than 360°: there is a gap.' : 'More than 360°: overlapping.')] });
};

/* =================== GEN =================== */
const GEN = {
  '5.1': { m: [() => KG.syarat(kgRG), () => KG.sepadan(kgRG), () => KG.bs(kgRG, KGBS1)], s: [() => KG.sudutK(kgRG), () => KG.syarat(kgRG)], k: [() => KG.kongYa(kgRG)] },
  '5.2': { m: [() => KG.pbImej(kgRG, false), () => KG.pbLuas(kgRG), () => KG.pbK(kgRG)], s: [() => KG.pbImej(kgRG, true), () => KG.pbLuasO(kgRG)], k: [() => KG.pbKLuas(kgRG)] },
  '5.3': { m: [() => KG.gbAB(kgRG), () => KG.gbTT(kgRG)], s: [() => KG.gbDua(kgRG), () => KG.gbPu(kgRG)], k: [() => KG.gbLuas(kgRG)] },
  '5.4': { m: [() => KG.tsSudut(kgRG), () => KG.tsBoleh(kgRG)], s: [() => KG.tsBaki(kgRG), () => KG.tsSemak(kgRG)], k: [() => KG.tsBaki(kgRG)] }
};

/* =================== WG + WSPLAN =================== */
const WG = {
  syarat: i => KG.syarat(kgRW, i), sepadan: () => KG.sepadan(kgRW), bs1: i => KG.bs(kgRW, KGBS1, i), sudutK: () => KG.sudutK(kgRW), kongYa: i => KG.kongYa(kgRW, i),
  pbImejO: () => KG.pbImej(kgRW, false), pbLuas: () => KG.pbLuas(kgRW), pbK: () => KG.pbK(kgRW), pbImejC: () => KG.pbImej(kgRW, true), pbLuasO: () => KG.pbLuasO(kgRW), pbKLuas: () => KG.pbKLuas(kgRW),
  gbAB: i => KG.gbAB(kgRW, i), gbTT: () => KG.gbTT(kgRW), gbDua: () => KG.gbDua(kgRW), gbPu: () => KG.gbPu(kgRW), gbLuas: () => KG.gbLuas(kgRW),
  tsSudut: i => KG.tsSudut(kgRW, i), tsBoleh: i => KG.tsBoleh(kgRW, i), tsBaki: i => KG.tsBaki(kgRW, i), tsSemak: i => KG.tsSemak(kgRW, i), tsBakiK: i => KG.tsBaki(kgRW, i + 7)
};
const WSPLAN = {
  '5.1': [['m', 'syarat', 8], ['m', 'sepadan', 6], ['m', 'bs1', 4], ['s', 'sudutK', 6], ['s', 'syarat', 3], ['k', 'kongYa', 3]],
  '5.2': [['m', 'pbImejO', 7], ['m', 'pbLuas', 6], ['m', 'pbK', 5], ['s', 'pbImejC', 5], ['s', 'pbLuasO', 4], ['k', 'pbKLuas', 3]],
  '5.3': [['m', 'gbAB', 12], ['m', 'gbTT', 6], ['s', 'gbDua', 5], ['s', 'gbPu', 4], ['k', 'gbLuas', 3]],
  '5.4': [['m', 'tsSudut', 8], ['m', 'tsBoleh', 8], ['m', 'tsSemak', 2], ['s', 'tsBaki', 6], ['s', 'tsSemak', 3], ['k', 'tsBakiK', 3]]
};

/* =================== GAMES =================== */
function kgOpts(ans, cands, fill) {
  const seen = new Set([ans]), w = [];
  for (const c of shuffle(cands)) { if (!seen.has(c)) { seen.add(c); w.push(c); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && fill && k < 60; k++) { const c = fill(k); if (!seen.has(c)) { seen.add(c); w.push(c); } }
  const opts = shuffle([ans, ...w]); return { opts, c: opts.indexOf(ans) };
}
const kgMcq = (q, fig, o) => ({ type: 'mcq', q, fig: fig || '', opts: o.opts, c: o.c });
const kgNoFig = t => `<svg viewBox="0 0 320 120" role="img" aria-label="${esc(t)}" font-family="Inter, sans-serif"><text x="160" y="60" font-size="30" font-weight="700" text-anchor="middle" dominant-baseline="central" style="fill:var(--am)">${t}</text></svg>`;
const CQGEN = {
  kongruen: [
    () => { const ty = pick(['SSS', 'SAS', 'ASA', 'AAS']); const d = KG.syarat(kgRG, ['SSS', 'SAS', 'ASA', 'AAS'].indexOf(ty)); return kgMcq(d.q, d.fig, kgOpts(ty, ['SSS', 'SAS', 'ASA', 'AAS', 'SSA', 'AAA'])); },
    () => { const s = pick(KGBS1); return kgMcq(`True or false: ${s[0]}`, kgNoFig('≅ ?'), kgOpts(s[1] ? 'True' : 'False', [s[1] ? 'False' : 'True', 'Not sure', 'Depends on the size'])); },
    () => { let x, y; do { x = ri(30, 90); y = ri(30, 90); } while (x + y >= 160); const z = 180 - x - y; return kgMcq(`ΔABC ≅ ΔPQR, ∠A = ${x}°, ∠B = ${y}°. Find ∠R.`, kgNoFig('ΔABC ≅ ΔPQR'), kgOpts(`${z}°`, [`${x}°`, `${y}°`, `${180 - x}°`, `${z + 10}°`])); }
  ],
  pembesaran: [
    () => { const k = pick([2, 3, -2, -3, 4]), a = ri(2, 10); return kgMcq(`Area of object ${a} cm², scale factor ${fmt(k)}. Area of image?`, kgNoFig(`k = ${fmt(k)}`), kgOpts(`${a * k * k} cm²`, [`${a * Math.abs(k)} cm²`, `${a * k * k * 2} cm²`, `${a + k * k} cm²`, `${a * (k * k + 1)} cm²`])); },
    () => { const k = pick([2, 3, -1, -2]), x = nz(-3, 3), y = nz(-3, 3); return kgMcq(`Image of ${kgP(x, y)} under an enlargement at centre O, k = ${fmt(k)}?`, kgFig([], [[0, 0, 'am', 'O'], [x, y, 'tr', 'A']], 7), kgOpts(kgP(k * x, k * y), [kgP(-k * x, -k * y), kgP(x + k, y + k), kgP(k * y, k * x), kgP(k * x, -k * y)], j => kgP(k * x + j, k * y - j))); },
    () => { const kk = pick([2, 3, 4]), ao = ri(2, 8); return kgMcq(`Area of object ${ao} cm², area of image ${ao * kk * kk} cm². Image on the opposite side of the centre. Value of k?`, kgNoFig('k = ?'), kgOpts(`−${kk}`, [`${kk}`, `−${kk * kk}`, `${kk * kk}`, `−1/${kk}`])); }
  ],
  gabungan: [
    () => { const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5), d = nz(-5, 5); return kgMcq(`Translation ${kgTv(a, b)} followed by ${kgTv(c, d)} is equivalent to?`, kgNoFig('T + U'), kgOpts(kgTv(a + c, b + d), [kgTv(a - c, b - d), kgTv(a * c, b * d), kgTv(a + d, b + c), kgTv(c - a, d - b)])); },
    () => { const d = KG.gbAB(kgRG), x = d.ans; return kgMcq(d.q, '', kgOpts(x, [], k => { const m = x.match(/\(([^,]+), ([^)]+)\)/); const u = +m[1].replace('−', '-'), v = +m[2].replace('−', '-'); return kgP(u + [1, -1, 0, 2, -2][k % 5], v + [0, 1, -1, 2, 1][k % 5]); })); },
    () => { const s = pick([['In the combined transformation AB, the transformation performed first is', 'B'], ['In the combined transformation BA, the transformation performed first is', 'A']]); return kgMcq(s[0] + '?', kgNoFig('AB'), kgOpts(s[1], [s[1] === 'A' ? 'B' : 'A', 'Both at the same time', 'Not important'])); }
  ],
  teselasi: [
    () => { const n = pick([3, 4, 5, 6, 8, 10, 12]); return kgMcq(`Interior angle of a ${KGPOLI[n]}?`, kgNoFig(`n = ${n}`), kgOpts(`${kgN(kgSud(n))}°`, [3, 4, 5, 6, 8, 10, 12].filter(m => m !== n).map(m => `${kgN(kgSud(m))}°`))); },
    () => kgMcq('Which regular polygon can tessellate on its own?', kgNoFig('360°'), kgOpts(pick(['regular hexagon', 'square', 'equilateral triangle']), ['regular pentagon', 'regular octagon', 'regular decagon', 'regular nonagon'])),
    () => { const i = ri(0, KGKOMBI.length - 1), d = KG.tsBaki(kgRG, i), b = KGKOMBI[i][1]; return kgMcq(`${vcap(kgDesc(KGKOMBI[i][0]))} meet at a vertex, together with another regular polygon. The polygon?`, kgNoFig('Σ = 360°'), kgOpts(KGPOLI[b], Object.values(KGPOLI))); }
  ]
};
const CQT = { kongruen: 'Congruency', pembesaran: 'Enlargement', gabungan: 'Combined transformation', teselasi: 'Tessellation' };
function kgCqMake(ty, level) { const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.kongruen, k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1; return fns[k](); }
function gq(level) { return kgCqMake(pick(Object.keys(CQT)), level); }
function cq(level, types) { const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]); return kgCqMake(pick(pool.length ? pool : Object.keys(CQT)), level); }

/* pecahan bertingkat & punca (25 Nov): semua soalan Latihan, Lembaran, game & kuiz melalui kgBtO */
for (const s in GEN) for (const l in GEN[s]) GEN[s][l] = GEN[s][l].map(f => (...a) => kgBtO(f(...a)));
if (typeof WG === 'object') for (const k in WG) { const f = WG[k]; WG[k] = (...a) => kgBtO(f(...a)); }
{ const c0 = cq, g0 = gq; cq = (...a) => kgBtO(c0(...a)); gq = (...a) => kgBtO(g0(...a)); }
