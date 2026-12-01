'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py pemodelan; jangan sunting dengan tangan. */
/* =================== PEMODELAN · SOALAN BAB 8 PEMODELAN MATEMATIK (Tingkatan 5) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Semua nama global berawalan "pm" / "PM".

/* =================== pembantu =================== */
const pmRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const pmRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
// nombor kemas: 2 t.p. paling banyak, ruang ribuan (6 400)
const pmN = v => {
  let r = Math.round(v * 100) / 100; if (Object.is(r, -0)) r = 0;
  const [a, b] = String(Math.abs(r)).split('.');
  const s = a.length > 4 ? a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : a;
  return (r < 0 ? '−' : '') + s + (b ? '.' + b : '');
};
const pmRM = v => 'RM' + pmN(v);
const pmD = v => String(+v.toFixed(4));
const PML = ['Identifying and defining the problem', 'Making assumptions and identifying the variables', 'Applying mathematics to solve problems', 'Verifying and interpreting solutions in the context of the problem', 'Refining the mathematical model', 'Reporting the findings'];
const PMLS = ['Identify the problem', 'Assumptions & variables', 'Apply mathematics', 'Verify & interpret', 'Refine the model', 'Report the findings'];
// aktiviti → langkah
const PMACT = [
  [0, 'Group members discuss what needs to be found, that is the minimum cost for a school trip'], [0, 'Pupils write the main question: “How many buses are needed?”'], [0, 'Pupils identify the given information and the unknown information in the problem'],
  [1, 'Pupils assume that the price of petrol does not change throughout the month'], [1, 'Pupils set t as time (hours) and C as cost (RM)'], [1, 'Pupils ignore air resistance when the ball is thrown'],
  [2, 'Pupils construct the equation C = 4t + 10 and solve it'], [2, 'Pupils draw the graph and find the maximum point of the parabola'], [2, 'Pupils substitute t = 5 into N = 300(2ᵗ) to calculate N'],
  [3, 'Pupils compare the values from the model with the actual data collected'], [3, 'Pupils check whether the answer of 2.5 workers is reasonable'], [3, 'Pupils check that the time obtained is not a negative value'],
  [4, 'The model does not match the data, so pupils add a service charge into the equation'], [4, 'Pupils change the linear model to an exponential model because the data increases by multiples'], [4, 'Pupils change the assumption of “no discount” because in the actual situation there is a discount'],
  [5, 'Pupils present the solution and recommendations to the school'], [5, 'Pupils write a report explaining the model, the answer and the limitations of the model'], [5, 'Pupils present the findings to the class using tables and graphs']
];
// konteks pemboleh ubah: [situasi, pb tidak bersandar, pb bersandar]
const PMVAR = [
  ['The total taxi fare depends on the distance travelled.', 'distance travelled', 'total taxi fare'],
  ['The number of bacteria in a container increases with time.', 'time', 'number of bacteria'],
  ['The height of a thrown ball changes with time.', 'time', 'height of the ball'],
  ['The monthly electricity bill depends on the number of units of electricity used.', 'number of units of electricity', 'electricity bill'],
  ['The value of a car depreciates every year.', 'number of years', 'value of the car'],
  ["Aiman's total savings increase every week.", 'number of weeks', 'total savings'],
  ['The cost of printing club T-shirts depends on the number of T-shirts printed.', 'number of T-shirts', 'printing cost'],
  ['The volume of water in a tank decreases while the tap is open.', 'time the tap is open', 'volume of water']
];
// konteks linear: caj asas + kadar
const PMLIN = [
  { s: 'A shop rents out bicycles with a basic charge of RM{a} and RM{b} for every hour.', x: 't', xu: 'hours', y: 'C', a: [3, 4, 5, 6], b: [2, 3, 4, 5], ask: 'rental time' },
  { s: 'The taxi fare is RM{a} for the initial charge and RM{b} for every kilometre.', x: 'd', xu: 'km', y: 'T', a: [3, 4, 5], b: [1, 2, 3], ask: 'distance travelled' },
  { s: 'A company prints T-shirts with a design charge of RM{a} and RM{b} for every T-shirt.', x: 'n', xu: 'pieces', y: 'K', a: [20, 30, 40, 50], b: [12, 15, 18, 20], ask: 'number of T-shirts' },
  { s: 'The gym fee is RM{a} for registration and RM{b} for every month.', x: 'm', xu: 'months', y: 'Y', a: [30, 40, 50, 60], b: [25, 30, 35, 40], ask: 'number of months' },
  { s: 'The cost of renting a hall is RM{a} for the deposit and RM{b} for every hour.', x: 'h', xu: 'hours', y: 'D', a: [50, 80, 100], b: [40, 45, 60], ask: 'rental period' }
];
const pmFill = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => o[k]);

/* =================== QV: cara tanya =================== */
const QV = {
  langkah: [
    d => ({ q: `In a mathematical modeling project, ${d.act.toLowerCase()}. State the step of the mathematical modeling process involved.` }),
    d => ({ q: `“${d.act}.” Which step of the mathematical modeling process is this activity?` }),
    d => ({ q: `Identify the step of the mathematical modeling process for the following activity: ${d.act}.` })
  ],
  urutan: [
    d => ({ q: `In the mathematical modeling process, what is the step ${d.arah === 'selepas' ? 'after' : 'before'} the step “${d.L}”?` }),
    d => ({ q: `State the step of the mathematical modeling process ${d.arah === 'selepas' ? 'after' : 'before'} “${d.L}”.` }),
    d => ({ q: `A pupil ${d.arah === 'selepas' ? 'has just completed' : 'is about to start'} the step “${d.L}”. What is the ${d.arah === 'selepas' ? 'next' : 'previous'} step?` })
  ],
  pbu: [
    d => ({ q: `${d.sit} Identify the ${d.jenis} variable in this situation.` }),
    d => ({ q: `${d.sit} What is the suitable ${d.jenis} variable for constructing a mathematical model?` }),
    d => ({ q: `Step “making assumptions and identifying the variables”: ${d.sit} State the ${d.jenis} variable.` })
  ],
  binaLin: [
    d => ({ q: `${d.s} (a) Construct a mathematical model for ${d.y} (RM) in terms of ${d.x} (${d.xu}). (b) Find the ${d.ask} if ${d.y} = RM${d.Y}.` }),
    d => ({ q: `${d.s} State one assumption, construct a model of ${d.y} in terms of ${d.x}, then calculate ${d.x} when ${d.y} = ${d.Y}.` }),
    d => ({ q: `${d.s} A customer pays RM${d.Y}. By constructing a mathematical model, determine the ${d.ask} (${d.x}).` })
  ],
  tentusah: [
    d => ({ q: `The model ${d.model} is used to predict the ${d.ap}. Actual data shows that the ${d.ap} = ${d.obs} when ${d.cond}. Calculate the value from the model and state whether the model is acceptable (difference ≤ ${d.tol}).` }),
    d => ({ q: `Verify the model ${d.model}: when ${d.cond}, the actual value is ${d.obs}. Is this model acceptable if the allowed difference is ${d.tol}?` }),
    d => ({ q: `A group of pupils constructed the model ${d.model}. Data collected: ${d.cond}, ${d.ap} = ${d.obs}. With a difference limit of ${d.tol}, does this model need to be refined?` })
  ],
  kitaran: [
    d => ({ q: d.q }),
    d => ({ q: d.q.replace('Use the mathematical modeling process', 'Using the steps of mathematical modeling') }),
    d => ({ q: d.q.replace('Use the mathematical modeling process', 'Solve through mathematical modeling') })
  ],
  jenisData: [
    d => ({ q: `The table below shows the values of ${d.Y} for several values of ${d.X}. Determine the most suitable type of model (linear, quadratic or exponential). Give a reason.` }),
    d => ({ q: `Based on the data in the table, is the relationship between ${d.X} and ${d.Y} linear, quadratic or exponential? Show your test.` }),
    d => ({ q: `A pupil collected data as in the table below. Choose a suitable mathematical model for this data and explain.` })
  ],
  nilaiLin: [
    d => ({ q: `${d.s} Model: ${d.model}. Calculate ${d.y} when ${d.x} = ${d.X}.` }),
    d => ({ q: `Use the model ${d.model} to predict ${d.y} when ${d.x} = ${d.X}. (${d.s})` }),
    d => ({ q: `${d.s} With the model ${d.model}, what is ${d.y} if ${d.x} = ${d.X}?` })
  ],
  nilaiEksp: [
    d => ({ q: `${d.s} Model: ${d.model}. Find the ${d.ap} after ${d.t} ${d.tu}.` }),
    d => ({ q: `Given the exponential model ${d.model}, with ${d.t0}. Calculate the ${d.ap} when t = ${d.t}.` }),
    d => ({ q: `${d.s} Predict the ${d.ap} after ${d.t} ${d.tu} using the model ${d.model}.` })
  ],
  kuad: [
    d => ({ q: `The height, h m, of a ball after t seconds is modelled by ${d.model}. Find (a) the maximum height of the ball, (b) the time the ball hits the ground.` }),
    d => ({ q: `A ball is thrown upwards. Its height is ${d.model}, with h in metres and t in seconds. When does the ball reach its maximum height, what is that height, and when does it fall to the ground?` }),
    d => ({ q: `The model ${d.model} describes the motion of a ball (h in m, t in s). Determine the maximum height and the time the ball is in the air.` })
  ],
  binaModel: [
    d => ({ q: `The table below shows data on the ${d.ctx}. Identify the type of model and construct a mathematical model for ${d.Y} in terms of ${d.X}.` }),
    d => ({ q: `Based on the table below (${d.ctx}), construct a suitable mathematical model. Hence, predict ${d.Y} when ${d.X} = ${d.xp}.`, ans: d.ans + `; when ${d.X} = ${d.xp}, ${d.Y} = ${d.yp}`, work: d.work.concat([`${d.Y} = ${d.yp} when ${d.X} = ${d.xp}`]) }),
    d => ({ q: `Data on the ${d.ctx} is given in the table. Write a mathematical model that represents the data.` })
  ],
  masalah: [
    d => ({ q: d.q }),
    d => ({ q: d.q.replace('Use mathematical modeling to', 'Build a mathematical model to') }),
    d => ({ q: d.q.replace('Use mathematical modeling to solve:', 'Solve through mathematical modeling:') })
  ]
};

/* =================== penjana teras =================== */
const PM = {};
PM.langkah = r => {
  const [i, act] = r.p(PMACT);
  return GEN_LQ('langkah', { act, ans: `Step ${i + 1}: ${PML[i]}`, work: ['Six steps: ' + PMLS.map((s, j) => `${j + 1}. ${s}`).join(', ') + '.', `This activity corresponds to step ${i + 1}: ${PML[i]}.`] });
};
PM.urutan = r => {
  const after = r.p([true, false]), i = after ? r.i(0, 4) : r.i(1, 5), j = after ? i + 1 : i - 1;
  return GEN_LQ('urutan', { L: PMLS[i], arah: after ? 'selepas' : 'sebelum', ans: PML[j], work: ['Order: ' + PMLS.map((s, k) => `${k + 1}. ${s}`).join(' → '), `Step ${i + 1} ${after ? 'is followed by' : 'is preceded by'} step ${j + 1}.`] });
};
PM.pbu = r => {
  const [sit, xi, yi] = r.p(PMVAR), dep = r.p([true, false]);
  return GEN_LQ('pbu', { sit, jenis: dep ? 'dependent' : 'independent', ans: dep ? yi : xi, work: [`Independent variable: ${xi} (a value that changes freely).`, `Dependent variable: ${yi} (depends on ${xi}).`] });
};
function pmLinData(r) {
  const c = r.p(PMLIN), a = r.p(c.a), b = r.p(c.b), X = r.i(3, 12), Y = a + b * X;
  return { c, a, b, X, Y, s: pmFill(c.s, { a, b }), model: `${c.y} = ${b}${c.x} + ${a}` };
}
PM.binaLin = r => {
  const L = pmLinData(r), c = L.c;
  return GEN_LQ('binaLin', {
    s: L.s, x: c.x, xu: c.xu, y: c.y, Y: L.Y, ask: c.ask,
    ans: `${L.model}; ${c.x} = ${L.X} ${c.xu}`,
    work: [`Assumption: the rate of RM${L.b} is fixed; there are no other charges.`, `Variables: ${c.x} (${c.xu}), ${c.y} (RM).`, `Model: ${L.model}`, `${L.Y} = ${L.b}${c.x} + ${L.a} → ${L.b}${c.x} = ${L.Y - L.a} → ${c.x} = ${L.X}`, `Verify: ${L.b}(${L.X}) + ${L.a} = ${L.Y} ✓`]
  });
};
PM.tentusah = r => {
  const kind = r.p(['lin', 'eksp']);
  let model, ap, cond, val, work0;
  if (kind === 'lin') {
    const m = r.i(2, 9), c = r.i(5, 30), x = r.i(4, 15); val = m * x + c;
    model = `y = ${m}x + ${c}`; ap = 'y'; cond = `x = ${x}`; work0 = `Model: y = ${m}(${x}) + ${c} = ${val}`;
  } else {
    const a = r.p([50, 100, 200, 300]), b = r.p([2, 3]), t = r.i(2, 4); val = a * b ** t;
    model = `N = ${a}(${b}ᵗ)`; ap = 'N'; cond = `t = ${t}`; work0 = `Model: N = ${a} × ${b}${'⁰¹²³⁴'[t]} = ${pmN(val)}`;
  }
  const tol = Math.max(2, Math.round(val * 0.05)), ok = r.p([true, false]);
  const diff = ok ? r.i(1, tol) : tol + r.i(2, Math.max(3, tol));
  const obs = r.p([1, -1]) === 1 ? val + diff : val - diff;
  return GEN_LQ('tentusah', { model, ap, cond, obs: pmN(obs), tol: pmN(tol), ans: `Model value = ${pmN(val)}; difference = ${pmN(diff)}; ${ok ? 'the model is acceptable' : 'the model needs to be refined'}`, work: [work0, `Difference = |${pmN(obs)} − ${pmN(val)}| = ${pmN(diff)}`, ok ? `${pmN(diff)} ≤ ${pmN(tol)} → the model is acceptable.` : `${pmN(diff)} > ${pmN(tol)} → the model is not accurate; refine the assumptions/model.`] });
};
const PMKIT = [
  r => { const p = r.p([8, 10, 12]), n = r.i(150, 320), k = r.p([40, 44, 48]), bus = Math.ceil((n + p) / k);
    return { q: `Use the mathematical modeling process: ${n} pupils and ${p} teachers will join a trip. Each bus can carry ${k} people. What is the minimum number of buses that need to be rented?`, ans: `${bus} buses`,
      work: [`Problem: find the minimum number of buses.`, `Assumption: all buses are the same size; every seat can be used. Variable: b = number of buses.`, `Model: ${k}b ≥ ${n + p} → b ≥ ${pmN((n + p) / k)}`, `Interpret: the number of buses must be a whole number, so b = ${bus}.`, `Report: rent ${bus} buses.`] }; },
  r => { const a = r.p([2, 3, 4]), b = r.p([5, 6, 8]), A = r.p([30, 40, 50]), B = r.p([10, 15, 20]);
    // pelan A: A + a·x, pelan B: B + b·x → sama apabila x = (A−B)/(b−a)
    let x = (A - B) / (b - a); if (!Number.isInteger(x)) { return PMKIT[0](r); }
    return { q: `Use the mathematical modeling process: Phone plan P charges RM${A} a month and RM${a} for every GB of data. Plan Q charges RM${B} a month and RM${b} for every GB. For how many GB of data do both plans cost the same, and which plan is cheaper when using ${x + 2} GB?`, ans: `${x} GB; plan P is cheaper for ${x + 2} GB`,
      work: [`Assumption: fixed rates, no hidden charges. Variables: g GB, cost RM.`, `Model: P = ${a}g + ${A}, Q = ${b}g + ${B}`, `${a}g + ${A} = ${b}g + ${B} → ${b - a}g = ${A - B} → g = ${x}`, `g = ${x + 2}: P = RM${a * (x + 2) + A}, Q = RM${b * (x + 2) + B}`, `Report: plan P is cheaper if the usage exceeds ${x} GB.`] }; },
  r => { const a = r.p([100, 200, 500]), t = r.i(3, 6), N = a * 2 ** t;
    return { q: `Use the mathematical modeling process: A pond has ${a} lotus leaves. The number of leaves doubles every week. Predict the number of leaves after ${t} weeks and state one limitation of this model.`, ans: `${pmN(N)} leaves; limitation: the pond is limited, growth cannot double forever`,
      work: [`Assumption: the growth rate is constant (doubling) and there is enough space.`, `Variables: t weeks, N leaves.`, `Model: N = ${a}(2ᵗ)`, `N = ${a} × 2^${t} = ${a} × ${2 ** t} = ${pmN(N)}`, `Verify: the pond has a limited size, so the model needs to be refined for a long period.`] }; }
];
PM.kitaran = (r, idx) => GEN_LQ('kitaran', (idx == null ? r.p(PMKIT) : PMKIT[idx % PMKIT.length])(r));

/* ---------- 8.1.2 ---------- */
function pmTable(X, Y, xs, ys) {
  const w = 110 + xs.length * 80, cell = (x, y, t, c) => `<text x="${x}" y="${y}" style="fill:var(--${c})" font-size="20" font-weight="700" font-family="Space Grotesk, sans-serif" text-anchor="middle" dominant-baseline="central">${t}</text>`;
  let s = `<rect x="2" y="2" width="${w - 4}" height="116" rx="12" style="fill:var(--sf);stroke:var(--bd)" stroke-width="2"/><line x1="2" y1="60" x2="${w - 2}" y2="60" style="stroke:var(--bd)" stroke-width="2"/><line x1="100" y1="2" x2="100" y2="118" style="stroke:var(--bd)" stroke-width="2"/>`;
  s += cell(51, 31, X, 'tr') + cell(51, 89, Y, 'pk');
  xs.forEach((v, i) => { s += cell(140 + i * 80, 31, v, 'tx') + cell(140 + i * 80, 89, pmN(ys[i]), 'tx'); });
  return `<svg viewBox="0 0 ${w} 120" style="max-width:${w}px;width:100%" role="img" aria-label="Table of values of ${X} and ${Y}">${s}</svg>`;
}
const pmDiff = a => a.slice(1).map((v, i) => v - a[i]);
function pmSeries(r, kind) {
  const xs = [0, 1, 2, 3, 4];
  if (kind === 'linear') { const m = r.p([2, 3, 4, 5, 6, 7, 8, -3, -4]), c = r.i(5, 40); return { xs, ys: xs.map(x => m * x + c), model: `y = ${pmN(m)}x + ${c}`, m, c }; }
  if (kind === 'kuadratik') { const a = r.p([1, 2, 3]), b = r.i(0, 4), c = r.i(1, 10); return { xs, ys: xs.map(x => a * x * x + b * x + c), model: `y = ${a === 1 ? '' : a}x² ${b ? `+ ${b}x ` : ''}+ ${c}`, a, b, c }; }
  const a = r.p([2, 3, 4, 5, 10]), b = r.p([2, 3]); return { xs, ys: xs.map(x => a * b ** x), model: `y = ${a}(${b}ˣ)`, a, b };
}
PM.jenisData = r => {
  const kind = r.p(['linear', 'kuadratik', 'eksponen']), S = pmSeries(r, kind), d1 = pmDiff(S.ys), d2 = pmDiff(d1);
  const rat = S.ys.slice(1).map((v, i) => pmN(v / S.ys[i]));
  const work = [`First differences: ${d1.map(pmN).join(', ')}`];
  if (kind === 'linear') work.push('Constant first differences → linear model.');
  else if (kind === 'kuadratik') work.push(`Second differences: ${d2.map(pmN).join(', ')} (constant) → quadratic model.`);
  else work.push(`Consecutive ratios: ${rat.join(', ')} (constant) → exponential model.`);
  return GEN_LQ('jenisData', { X: 'x', Y: 'y', ans: `${{linear: 'Linear', kuadratik: 'Quadratic', eksponen: 'Exponential'}[kind]} model`, work }, { fig: pmTable('x', 'y', S.xs, S.ys) });
};
PM.nilaiLin = r => {
  const L = pmLinData(r), c = L.c;
  return GEN_LQ('nilaiLin', { s: L.s, model: L.model, x: c.x, y: c.y, X: L.X, ans: `${c.y} = ${pmRM(L.Y)}`, work: [`${L.model}`, `${c.y} = ${L.b}(${L.X}) + ${L.a} = ${L.b * L.X} + ${L.a} = ${L.Y}`] });
};
const PMEKS = [
  { s: 'A bacteria population starts with {a} and doubles every hour.', a: [100, 150, 200, 300, 500], b: 2, ap: 'number of bacteria', tu: 'hours', v: 'N', t: [3, 4, 5, 6] },
  { s: 'The number of followers of a social media account is {a} and triples every month.', a: [20, 40, 50, 100], b: 3, ap: 'number of followers', tu: 'months', v: 'P', t: [2, 3, 4] },
  { s: 'The mass of {a} mg of a radioactive substance halves every day.', a: [640, 800, 960, 1280], b: 0.5, ap: 'mass of the substance', tu: 'days', v: 'M', t: [2, 3, 4] },
  { s: 'The number of yeast cells is {a} and quadruples every hour.', a: [10, 25, 50], b: 4, ap: 'number of cells', tu: 'hours', v: 'N', t: [2, 3] }
];
PM.nilaiEksp = r => {
  const c = r.p(PMEKS), a = r.p(c.a), t = r.p(c.t), val = a * c.b ** t, bs = c.b === 0.5 ? fr(1, 2) : '' + c.b;
  const model = `${c.v} = ${a}(${bs})ᵗ`;
  return GEN_LQ('nilaiEksp', { s: pmFill(c.s, { a }), model, ap: c.ap, t, tu: c.tu, t0: `${c.v} = ${a} when t = 0`, ans: `${c.v} = ${pmN(val)}`, work: [`${model}`, `${c.v} = ${a} × (${bs})^${t} = ${a} × ${pmD(c.b ** t)} = ${pmN(val)}`] });
};
PM.kuad = r => {
  // h = −5t² + vt ; v = 5T  → mendarat T, puncak T/2, hmax = 5(T/2)²
  const T = r.p([2, 4, 6, 8]), v = 5 * T, tm = T / 2, hm = -5 * tm * tm + v * tm;
  const model = `h = −5t² + ${v}t`;
  return GEN_LQ('kuad', { model, ans: `Maximum height ${pmN(hm)} m (t = ${pmN(tm)} s); hits the ground at t = ${T} s`, work: [`Assumption: air resistance is ignored.`, `Axis of symmetry: t = −${v} ÷ (2 × −5) = ${pmN(tm)}`, `h = −5(${pmN(tm)})² + ${v}(${pmN(tm)}) = ${pmN(hm)}`, `h = 0: −5t(t − ${T}) = 0 → t = 0 or t = ${T}`, `Interpret: the ball lands at t = ${T} s.`] });
};
const PMBM = [
  { ctx: 'total rental payment (RM) against number of days', X: 'x', Y: 'y', kind: 'linear' },
  { ctx: 'number of bacteria against time (hours)', X: 'x', Y: 'y', kind: 'eksponen' },
  { ctx: 'volume of water (litres) in a tank against time (minutes)', X: 'x', Y: 'y', kind: 'linear' },
  { ctx: 'number of app users against months', X: 'x', Y: 'y', kind: 'eksponen' }
];
PM.binaModel = r => {
  const c = r.p(PMBM); let S = pmSeries(r, c.kind);
  if (c.ctx.startsWith('volume')) { const m = -r.p([5, 10, 15, 20]), k = r.p([200, 300, 400]); S = { xs: [0, 1, 2, 3, 4], ys: [0, 1, 2, 3, 4].map(x => m * x + k), model: `y = ${pmN(m)}x + ${k}`, m, c: k }; }
  else if (c.kind === 'linear' && S.m < 0) S = pmSeries({ i: r.i, p: () => 5 }, 'linear');
  const xp = 6, yp = c.kind === 'linear' ? S.m * xp + S.c : S.a * S.b ** xp;
  const work = c.kind === 'linear'
    ? [`Constant first difference = ${pmN(S.m)} → linear model y = mx + c.`, `c = value of y when x = 0 = ${S.c}; m = ${pmN(S.m)}.`, S.model]
    : [`Constant consecutive ratio = ${S.b} → exponential model y = a(bˣ).`, `a = value of y when x = 0 = ${S.a}; b = ${S.b}.`, S.model];
  return GEN_LQ('binaModel', { ctx: c.ctx, X: 'x', Y: 'y', xp, yp: pmN(yp), ans: `${{linear: 'Linear', kuadratik: 'Quadratic', eksponen: 'Exponential'}[c.kind]} model: ${S.model}`, work }, { fig: pmTable('x', 'y', S.xs, S.ys) });
};
const PMMAS = [
  r => { const P = r.p([40000, 50000, 60000, 80000]), t = r.i(2, 4), v = P * 0.8 ** t;
    return { q: `Use mathematical modeling to solve: The price of a new car is RM${pmN(P)}. Its value depreciates by 20% every year. Construct a model of the value of the car, V, after t years and find its value after ${t} years.`, ans: `V = ${pmN(P)}(0.8ᵗ); ${pmRM(v)}`,
      work: [`Assumption: a constant depreciation rate of 20% per year.`, `Each year 80% = 0.8 of the value remains → exponential model.`, `V = ${pmN(P)}(0.8ᵗ)`, `t = ${t}: V = ${pmN(P)} × ${pmD(0.8 ** t)} = ${pmN(v)}`, `Report: the value of the car is ${pmRM(v)}.`] }; },
  r => { const k = r.p([1, 2]), b = r.p([20, 30, 40]) * k, a = b / 10, hm = b * b / (4 * a), xm = b / (2 * a);
    // untung U = −a x² + b x (RM ratus), x = harga
    return { q: `Use mathematical modeling to solve: The daily profit of a stall, U (RM), when the price of a burger is RM x is modelled by U = −${pmN(a)}x² + ${b}x. Find the price of the burger that gives the maximum profit and that profit.`, ans: `Price RM${pmN(xm)}; maximum profit RM${pmN(hm)}`,
      work: [`A quadratic model with a < 0 → the graph has a maximum point.`, `x = −b ÷ 2a = −${b} ÷ (2 × −${pmN(a)}) = ${pmN(xm)}`, `U = −${pmN(a)}(${pmN(xm)})² + ${b}(${pmN(xm)}) = ${pmN(hm)}`, `Interpret: a price of RM${pmN(xm)} is reasonable for a burger.`] }; },
  r => { const L = r.p([600, 800, 900, 1200]), q = r.p([20, 30, 40, 50]), t = L / q;
    return { q: `Use mathematical modeling to solve: A tank contains ${L} litres of water. Water flows out at a constant rate of ${q} litres per minute. Construct a model of the volume of water, V, after t minutes and find the time the tank becomes empty.`, ans: `V = ${L} − ${q}t; ${pmN(t)} minutes`,
      work: [`Assumption: the flow rate is constant; no water flows in.`, `Linear model: V = ${L} − ${q}t`, `V = 0: ${q}t = ${L} → t = ${pmN(t)}`, `Verify: ${L} − ${q}(${pmN(t)}) = 0 ✓`] }; }
];
PM.masalah = (r, idx) => GEN_LQ('masalah', (idx == null ? r.p(PMMAS) : PMMAS[idx % PMMAS.length])(r));

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '8.1.1': { m: [() => PM.langkah(pmRG), () => PM.urutan(pmRG), () => PM.pbu(pmRG)], s: [() => PM.binaLin(pmRG), () => PM.tentusah(pmRG)], k: [() => PM.kitaran(pmRG)] },
  '8.1.2': { m: [() => PM.jenisData(pmRG), () => PM.nilaiLin(pmRG), () => PM.nilaiEksp(pmRG)], s: [() => PM.kuad(pmRG), () => PM.binaModel(pmRG)], k: [() => PM.masalah(pmRG)] }
};

/* =================== WG + WSPLAN =================== */
const WG = {
  langkah: () => PM.langkah(pmRW), urutan: () => PM.urutan(pmRW), pbu: () => PM.pbu(pmRW), binaLin: () => PM.binaLin(pmRW), tentusah: () => PM.tentusah(pmRW), kitaran: i => PM.kitaran(pmRW, i),
  jenisData: () => PM.jenisData(pmRW), nilaiLin: () => PM.nilaiLin(pmRW), nilaiEksp: () => PM.nilaiEksp(pmRW), kuad: () => PM.kuad(pmRW), binaModel: () => PM.binaModel(pmRW), masalah: i => PM.masalah(pmRW, i)
};
const WSPLAN = {
  '8.1.1': [['m', 'langkah', 6], ['m', 'urutan', 6], ['m', 'pbu', 6], ['s', 'binaLin', 5], ['s', 'tentusah', 4], ['k', 'kitaran', 3]],
  '8.1.2': [['m', 'jenisData', 6], ['m', 'nilaiLin', 6], ['m', 'nilaiEksp', 6], ['s', 'kuad', 4], ['s', 'binaModel', 5], ['k', 'masalah', 3]]
};

/* =================== GAMES: pilih jawapan =================== */
function pmOpts(ans, cands) {
  const seen = new Set([ans]), w = [];
  for (const c of shuffle(cands)) { if (c == null || seen.has(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const pmMcq = (q, o, fig) => ({ type: 'mcq', q, fig: fig || '', opts: o.opts, c: o.c });
const CQGEN = {
  langkah: () => { const [i, act] = pick(PMACT); return pmMcq(`“${act}.” Which modeling step is this?`, pmOpts(PMLS[i], PMLS)); },
  jenis: () => { const kind = pick(['linear', 'kuadratik', 'eksponen']), S = pmSeries(pmRG, kind); return pmMcq(`Data y for x = 0, 1, 2, 3, 4: ${S.ys.map(pmN).join(', ')}. The most suitable model is`, pmOpts({linear: 'Linear model', kuadratik: 'Quadratic model', eksponen: 'Exponential model'}[kind], ['Linear model', 'Quadratic model', 'Exponential model', 'No model'])); },
  nilai: () => {
    if (Math.random() < .5) { const L = pmLinData(pmRG); return pmMcq(`${L.s} Model ${L.model}. Find ${L.c.y} when ${L.c.x} = ${L.X}.`, pmOpts(pmRM(L.Y), [pmRM(L.Y + L.b), pmRM(L.Y - L.a), pmRM((L.a + L.b) * L.X), pmRM(L.Y + L.a), pmRM(L.b * L.X)])); }
    const a = pick([100, 200, 300, 500]), b = pick([2, 3]), t = ri(2, 4), v = a * b ** t;
    return pmMcq(`Model N = ${a}(${b}ᵗ). Find N when t = ${t}.`, pmOpts(pmN(v), [pmN(a * b * t), pmN(v / b), pmN(v * b), pmN((a * b) ** t > 1e7 ? a * b * t + a : (a * b) ** t), pmN(a + b ** t)]));
  }
};
const CQT = { langkah: 'Modeling steps', jenis: 'Types of model', nilai: 'Using models' };
function pmCqMake(ty) { return (CQGEN[ty] || CQGEN.langkah)(); }
function gq(level) {
  const pool = level === 0 ? ['langkah', 'langkah', 'jenis', 'nilai'] : level === 1 ? ['langkah', 'jenis', 'nilai', 'nilai'] : ['jenis', 'nilai', 'nilai'];
  return pmCqMake(pick(pool));
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return pmCqMake(pick(pool.length ? pool : Object.keys(CQT)));
}
