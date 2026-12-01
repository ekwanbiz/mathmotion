'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py kewangan; jangan sunting dengan tangan. */
/* =================== KEWANGAN · SOALAN BAB 10 MATEMATIK PENGGUNA: PENGURUSAN KEWANGAN (Tingkatan 4) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Dimuat selepas teras/asas.js. Semua nama global di sini berawalan "kw" / "KW" supaya tidak bertembung dengan teras.
// Takrif yang digunakan (ikut buku teks):
//   aliran tunai = jumlah pendapatan − jumlah perbelanjaan (positif = lebihan, negatif = defisit)
//   pelan kewangan: pendapatan − simpanan tetap (10%) − dana kecemasan − perbelanjaan tetap − perbelanjaan tidak tetap = lebihan
//   simpanan bulanan = nilai matlamat ÷ bilangan bulan; tempoh = nilai matlamat ÷ simpanan bulanan (bundar ke atas)
//   pelan boleh dilaksanakan jika simpanan bulanan yang diperlukan ≤ lebihan pendapatan bulanan

/* =================== pembantu nombor & wang =================== */
const kwR2 = x => Math.round((x + (x >= 0 ? 1e-9 : -1e-9)) * 100) / 100;
const kwGrp = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const kwN = x => { x = kwR2(x); const neg = x < 0; x = Math.abs(x); const s = Number.isInteger(x) ? kwGrp(String(x)) : (() => { const [a, b] = x.toFixed(2).split('.'); return kwGrp(a) + '.' + b; })(); return (neg ? '−' : '') + s; };
const kwRM = x => { x = kwR2(x); return (x < 0 ? '−' : '') + 'RM' + kwN(Math.abs(x)); };
const kwD2 = x => { const v = Math.round(x * 100) / 100; return String(v); };       // 16.67 (perpuluhan kemas)
const kwDan = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const kwSum = a => a.reduce((s, v) => s + v, 0);
// rawak: kwRG untuk Latihan Kelas / games, kwRW (berbenih) untuk Lembaran Kerja
const kwRG = { i: (a, b) => ri(a, b), p: a => pick(a), f: () => Math.random() };
const kwRW = { i: (a, b) => wri(a, b), p: a => wpick(a), f: () => WR() };
const kwShuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kwStep = (r, a, b, s) => a + s * r.i(0, Math.floor((b - a) / s));           // nombor rawak a..b dengan langkah s
const kwAt = (r, list, k, m = 7) => (k == null ? r.p(list) : list[(k * m + 3) % list.length]);
const kwCF = x => (x > 0 ? 'positive cash flow' : x < 0 ? 'negative cash flow' : 'zero cash flow');

/* =================== data bersama =================== */
const KWLANGKAH = ['Setting financial goals', 'Evaluating financial status', 'Creating a financial plan', 'Carrying out the financial plan', 'Reviewing and revising the progress'];
const KWAKT = [
  ['decides to buy a laptop within a year', 0],
  ['decides to collect RM5 000 for a car down payment', 0],
  ['lists the desired items and prioritises needs', 0],
  ['lists all the assets and liabilities owned', 1],
  ['calculates the current total monthly income and expenses', 1],
  ['checks the bank account balance and the total debts', 1],
  ['prepares a monthly budget and sets the amount of savings', 2],
  ['plans to set aside 10% of the salary as savings', 2],
  ['plans an emergency fund and a monthly spending limit', 2],
  ['records daily expenses according to the budget', 3],
  ['compares the actual expenses with the planned expenses', 3],
  ['puts RM200 into a savings account every month as planned', 3],
  ['finds the goal unrealistic and extends the savings period', 4],
  ['checks the savings progress every three months and modifies the plan', 4],
  ['changes the financial plan after a salary increase', 4]
];
const KWPERLU = [
  ['rice and side dishes', 1], ['house rent', 1], ['electricity bill', 1], ['bus fare to school', 1],
  ['medicines', 1], ['school uniforms', 1], ['water bill', 1], ['exercise books and stationery', 1],
  ['the latest smartphone model', 0], ['branded sports shoes', 0], ['an online game subscription', 0], ['dinner at a luxury restaurant', 0],
  ['a smartwatch', 0], ['a holiday abroad', 0], ['a branded handbag', 0], ['a video game console', 0]
];
const KWPEND = [
  ['monthly salary', 1], ['overtime allowance', 1], ['sales commission', 1], ['tuition teaching fees', 1],
  ['annual bonus from the employer', 1], ['part-time work wages', 1], ['payment for sewing tailored clothes', 1], ['food delivery wages', 1],
  ['rent from a house rented out to others', 0], ['share dividends', 0], ['fixed deposit interest', 0], ['book royalties', 0],
  ['shop rental income', 0], ['unit trust dividends', 0], ['land rental income', 0], ['savings account interest', 0]
];
const KWBEL = [
  ['house rent', 1], ['car instalment', 1], ['insurance premium', 1], ['PTPTN loan repayment', 1],
  ['house instalment', 1], ["child's monthly tuition fees", 1], ['motorcycle instalment', 1], ['monthly gym fees', 1],
  ['electricity bill', 0], ['water bill', 0], ['food', 0], ['petrol', 0],
  ['entertainment', 0], ['clothing', 0], ['groceries', 0], ['eating out', 0]
];
// matlamat: [frasa, harga min, harga maks, langkah]
const KWBARANG = [['buying a laptop', 1800, 4200, 600], ['buying a smartphone', 1200, 3000, 600], ['buying a bicycle', 480, 1200, 120],
  ['buying a motorcycle', 4800, 9600, 1200], ['paying driving course fees', 1200, 2400, 600], ['travelling to Sabah', 1800, 3600, 600],
  ['buying a sewing machine', 960, 1920, 240], ['buying a new refrigerator', 1800, 3000, 600]];
// matlamat jangka panjang: [frasa kerja, frasa nama, harga min, harga maks]
const KWPANJANG = [['buying a house', 'a house down payment', 300000, 600000], ['saving for retirement', 'a retirement fund', 200000, 500000], ["financing a child's university studies", "a child's education fund", 50000, 150000],
  ['opening a business', 'business capital', 30000, 100000], ['performing the hajj', 'hajj savings', 20000, 40000]];
// pilih matlamat yang sesuai dengan nilai wang
const KWITEM = [[1500, ['buying a bicycle', 'buying a smartphone', 'buying a sewing machine', 'paying driving course fees']],
  [5000, ['buying a laptop', 'travelling to Sabah', 'buying a new refrigerator', 'buying a new sofa set']],
  [15000, ['buying a motorcycle', 'travelling to Japan', 'renovating the house kitchen', 'buying new furniture']],
  [Infinity, ['paying a car down payment', 'paying a house down payment', 'buying a used car']]];
const kwItemFor = (r, v) => r.p(KWITEM.find(x => v <= x[0])[1]);
const KWHURUF = ['P', 'Q', 'R', 'S', 'T'];
const KWSMART = { S: 'Specific (S)', M: 'Measurable (M)', T: 'Time-bound (T)' };
const KWBS1 = [
  ['The first step in the financial management process is setting financial goals.', true, 'The process starts with setting financial goals.'],
  ['The financial management process has five steps.', true, 'Five steps: goals, status, plan, carry out, review.'],
  ['The goal "I want to be rich" is a SMART goal.', false, 'The goal is not specific, not measurable and has no time period.'],
  ['Wants need to be prioritised before needs.', false, 'Needs must be prioritised before wants.'],
  ['A short-term financial goal is usually achieved within a year or less.', true, 'Short-term goal: a year or less.'],
  ['Buying a house is usually a short-term financial goal.', false, 'Buying a house needs a large amount of money and a long period, so it is a long-term goal.'],
  ['The letter T in SMART means time-bound.', true, 'T: the goal must have a time period or a deadline.'],
  ['A financial plan does not need to be reviewed after it is carried out.', false, 'The fifth step is reviewing and revising the progress of the plan.'],
  ['Evaluating financial status includes identifying assets and liabilities.', true, 'Financial status is evaluated through income, expenses, assets and liabilities.']
];
const KWBS2 = [
  ['Salary is an example of active income.', true, 'Salary is earned by working, so it is active income.'],
  ['Share dividends are an example of active income.', false, 'Dividends are earned without actively working, so they are passive income.'],
  ['A car instalment is a fixed expense.', true, 'The amount of the car instalment is the same every month.'],
  ['An electricity bill is a fixed expense because it is paid every month.', false, 'The amount of the electricity bill changes every month, so it is a variable expense.'],
  ['A positive cash flow means the total income exceeds the total expenses.', true, 'Cash flow = income − expenses > 0.'],
  ['A negative cash flow means there is surplus money to save.', false, 'A negative cash flow means the expenses exceed the income (deficit).'],
  ['The net salary is used in a personal financial plan.', true, 'The net salary is the money actually received after deductions.'],
  ['Savings should preferably be set aside at the beginning of the month, before spending.', true, 'The concept of "pay yourself first".'],
  ['The rent received from a house that is rented out is passive income.', true, 'The rent is received without actively working.']
];
const KWBS3 = [
  ['A financial plan is feasible if the monthly savings needed do not exceed the surplus income.', true, 'Savings needed ≤ surplus → feasible.'],
  ['Extending the savings period will increase the monthly savings needed.', false, 'A longer period → smaller monthly savings.'],
  ['If the monthly savings are RM250 and the goal is RM1 000, the period is 4 months.', true, 'Period = 1 000 ÷ 250 = 4 months.'],
  ['A period of 2 years is equivalent to 24 months.', true, '2 × 12 = 24 months.'],
  ['A savings period of 16.2 months is rounded to 16 months.', false, 'After 16 months the savings are not enough yet, so round up: 17 months.'],
  ['Reducing variable expenses can increase the surplus income.', true, 'Surplus = income − expenses; when expenses decrease, the surplus increases.'],
  ['The feasibility of a plan is evaluated by comparing the savings needed with the total income.', false, 'Compare with the surplus income, not the total income.'],
  ['Increasing passive income is one way to improve a financial plan.', true, 'The income increases, so the surplus increases.']
];

/* =================== rajah (SVG ikut tema: var(--…)) =================== */
const kwT = (x, y, t, c = 'tx', sz = 16, a = 'middle', w = 700) => `<text x="${+(+x).toFixed(1)}" y="${+(+y).toFixed(1)}" style="fill:var(--${c})" font-size="${sz}" font-weight="${w}" font-family="Inter, sans-serif" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const kwRect = (x, y, w, h, c, op = .18, rx = 10, sw = 2) => `<rect x="${+(+x).toFixed(1)}" y="${+(+y).toFixed(1)}" width="${+Math.max(1, w).toFixed(1)}" height="${+Math.max(1, h).toFixed(1)}" rx="${rx}" style="fill:var(--${c});fill-opacity:${op};stroke:var(--${c})" stroke-width="${sw}"/>`;
const kwSvg = (w, h, s, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-family="Inter, sans-serif">${s}</svg>`;
// penyata / kad maklumat: rows = [[label, nilai, warna]] ; label '—' = garis pemisah
function kwKad(title, rows, c = 'gr') {
  let y = 66, s = '';
  rows.forEach(([l, v, cl]) => {
    if (l === '—') { s += `<line x1="18" y1="${y - 16}" x2="342" y2="${y - 16}" style="stroke:var(--bd)" stroke-width="2"/>`; y += 6; return; }
    s += kwT(20, y, l, 'mu', 15, 'start', 600) + kwT(340, y, v, cl || 'tx', 16, 'end', 800); y += 34;
  });
  const H = y - 8;
  return kwSvg(360, H, `<rect x="2" y="2" width="356" height="${H - 4}" rx="16" style="fill:var(--surf);stroke:var(--${c})" stroke-width="2.5"/>` + kwT(180, 28, title, c, 16, 'middle', 800) + `<line x1="18" y1="46" x2="342" y2="46" style="stroke:var(--bd)" stroke-width="2"/>` + s, title);
}
// balang simpanan: isi (0..1), label atas & bawah
function kwBalang(top, bot, frac, c = 'gr') {
  const fh = 150 * Math.max(0, Math.min(1, frac));
  let s = kwRect(108, 182 - fh, 124, fh, c, .35, 8, 0);
  s += `<path d="M100 40 V170 Q100 190 120 190 H220 Q240 190 240 170 V40" style="fill:none;stroke:var(--${c})" stroke-width="5" stroke-linejoin="round"/>` + kwRect(92, 26, 156, 16, c, .3, 6, 3);
  s += `<circle cx="170" cy="112" r="24" style="fill:var(--am);fill-opacity:.25;stroke:var(--am)" stroke-width="4"/>` + kwT(170, 113, 'RM', 'am', 16, 'middle', 800);
  s += kwT(300, 70, top, 'tx', 17, 'middle', 800) + kwT(300, 150, bot, 'mu', 15, 'middle', 700);
  return kwSvg(380, 210, s, 'Savings jar');
}
// ikon tema (untuk games)
function kwIkon(kind) {
  let s = '';
  if (kind === 'kitaran') {
    const cols = ['tr', 'pu', 'gr', 'am', 'pk'];
    for (let i = 0; i < 5; i++) { const a = (-90 + 72 * i) * Math.PI / 180, x = 150 + 92 * Math.cos(a), y = 140 + 92 * Math.sin(a); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="26" style="fill:var(--${cols[i]});fill-opacity:.25;stroke:var(--${cols[i]})" stroke-width="4"/>` + kwT(x, y + 1, i + 1, cols[i], 22, 'middle', 800); }
    s += `<circle cx="150" cy="140" r="56" style="fill:none;stroke:var(--mu2)" stroke-width="3" stroke-dasharray="7 7"/>` + kwT(150, 141, 'RM', 'am', 22, 'middle', 800);
  } else if (kind === 'smart') {
    const cols = ['tr', 'gr', 'am', 'pa', 'pk'];
    'SMART'.split('').forEach((L, i) => { s += kwRect(14 + i * 56, 100, 48, 72, cols[i], .22, 12, 3) + kwT(38 + i * 56, 137, L, cols[i], 34, 'middle', 800); });
    s += kwT(150, 60, 'Financial goals', 'tx', 20, 'middle', 800) + kwT(150, 214, 'Specific · Measurable · Attainable', 'mu', 14, 'middle', 700) + kwT(150, 236, 'Realistic · Time-bound', 'mu', 14, 'middle', 700);
  } else if (kind === 'aliran') {
    s = kwRect(30, 60, 90, 170, 'gr', .25, 8, 3) + kwRect(180, 110, 90, 120, 'pk', .25, 8, 3) + kwT(75, 40, 'In', 'gr', 18, 'middle', 800) + kwT(225, 90, 'Out', 'pk', 18, 'middle', 800);
    s += `<line x1="20" y1="232" x2="280" y2="232" style="stroke:var(--mu)" stroke-width="3"/>` + kwT(150, 262, 'Cash flow = in − out', 'mu', 15, 'middle', 700);
  } else {
    s = `<ellipse cx="150" cy="150" rx="92" ry="66" style="fill:var(--gr);fill-opacity:.2;stroke:var(--gr)" stroke-width="5"/><rect x="122" y="80" width="56" height="10" rx="4" style="fill:var(--gr)"/><line x1="92" y1="208" x2="92" y2="232" style="stroke:var(--gr)" stroke-width="12" stroke-linecap="round"/><line x1="208" y1="208" x2="208" y2="232" style="stroke:var(--gr)" stroke-width="12" stroke-linecap="round"/><circle cx="200" cy="138" r="7" style="fill:var(--gr)"/><circle cx="150" cy="46" r="24" style="fill:var(--am);fill-opacity:.25;stroke:var(--am)" stroke-width="4"/>` + kwT(150, 47, 'RM', 'am', 17, 'middle', 800);
  }
  return kwSvg(300, 280, s, 'Financial management icon');
}

/* =================== QV: bank cara tanya =================== */
const QV = {
  /* ---------- 10.1.1 Proses Kewangan ---------- */
  langkahNo: [
    ({ n }) => ({ q: `What is step ${n} in the financial management process?` }),
    ({ n }) => ({ q: `The financial management process has five steps. State step ${n}.` }),
    ({ n }) => ({ q: `Complete: Step ${n} in the financial management process is ___.` }),
    ({ n, prev }) => ({ q: n === 1 ? `The financial management process is a cycle. After the step "${prev}", which step does the process start again with?` : `In the financial management process, which step is carried out after "${prev}"?` })
  ],
  langkahAkt: [
    ({ N, akt }) => ({ q: `${N} ${akt}. Which step in the financial management process is being carried out?` }),
    ({ akt }) => ({ q: `The activity "${akt}" belongs to which financial management step?` }),
    ({ N, akt }) => ({ q: `${N} ${akt}. State the financial management step that matches this action.` }),
    ({ N, akt, wrong, ans }) => Object.assign({ q: `${N} ${akt}. A friend says this is the step "${wrong}". Is the friend correct?` }, salah(N, ans, `The step "${wrong}" does not match this activity.`))
  ],
  perlu: [
    ({ item }) => ({ q: `Classify "${item}" as a need or a want.` }),
    ({ item }) => ({ q: `Is spending on ${item} a need or a want?` }),
    ({ N, item }) => ({ q: `${N} wants to use the money for ${item}. Is this a need or a want?` }),
    ({ N, item, claim, ans }) => Object.assign({ q: `${N} says ${item} is a ${claim}. Is ${N} correct?` }, salah(N, ans, `${vcap(item)} is a ${ans.toLowerCase()}.`))
  ],
  jangka: [
    ({ N, goal, amt, per }) => ({ q: `${N} is planning on ${goal} worth ${amt} within ${per}. Is this a short-term or long-term financial goal?` }),
    ({ goal, amt, per }) => ({ q: `Classify the following goal as short-term or long-term: ${goal} worth ${amt} within ${per}.` }),
    ({ N, goal, amt, per }) => ({ q: `The goal of ${N}: "${vcap(goal)} (${amt}) within ${per}." What type of financial goal is this?` })
  ],
  bs: [
    ({ s, ok }) => ({ q: `State whether the following statement is true or false: "${s}"`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => ({ q: `True or false? ${s}`, ans: ok ? 'True' : 'False' }),
    ({ s, ok }) => { const N = vnama(); return { q: `${N} says, "${s}" Is ${N} correct?`, ans: ok ? `Yes, ${N} is correct` : `No, ${N} is not correct` }; }
  ],
  smartKurang: [
    ({ N, st }) => ({ q: `The goal of ${N}: "${st}" Which SMART characteristic is not met by this goal?` }),
    ({ N, st }) => ({ q: `${N} writes the financial goal "${st}" State the SMART characteristic that is missing from the goal.` }),
    ({ st }) => ({ q: `Why is the goal "${st}" not a SMART goal?` }),
    ({ st }) => ({ q: `Identify the SMART characteristic that needs to be added so that the goal "${st}" becomes a SMART goal.` })
  ],
  realistik: [
    ({ N, g, goal, item, m }) => ({ q: `${N} receives a net salary of ${kwRM(g)} a month. The plan is to save ${kwRM(goal)} for ${item} in ${m} months. Calculate the monthly savings and state the savings as a percentage of the net salary.` }),
    ({ N, g, goal, m }) => ({ q: `The goal of ${N} is to collect ${kwRM(goal)} within ${m} months. The net salary is ${kwRM(g)} a month. How much monthly savings are needed, and what percentage of the salary is it?` }),
    ({ N, g, goal, item, m }) => ({ q: `To evaluate whether the goal is realistic, ${N} (net salary ${kwRM(g)}) calculates the monthly savings for ${item} worth ${kwRM(goal)} in ${m} months as a percentage of the salary. What is the answer?` })
  ],
  susun: [
    ({ list }) => ({ q: `Arrange the following steps in the order of the financial management process: ${list}.` }),
    ({ list }) => ({ q: `The financial management steps below are not in order: ${list}. Write the correct order.` }),
    ({ N, list }) => ({ q: `${N} wrote down the financial management steps randomly: ${list}. Help ${N} arrange them in the correct order.` })
  ],
  k111: [
    ({ a }) => ({ q: `${a.N} receives a net salary of ${kwRM(a.g)} a month. There are two goals: (i) ${a.g1} worth ${kwRM(a.c1)} in ${a.m1} months, (ii) collecting ${a.g2} of ${kwRM(a.c2)} in ${a.y2} years. (a) Classify each goal as short-term or long-term. (b) Calculate the monthly savings for each goal. (c) What is the balance of the salary after both savings?`,
      ans: `(a) (i) short-term, (ii) long-term (b) ${kwRM(a.s1)} and ${kwRM(a.s2)} (c) ${kwRM(a.g - a.s1 - a.s2)}`,
      work: [`(a) (i) ${a.m1} months ≤ 1 year → short-term; (ii) ${a.y2} years > 5 years → long-term.`, `(b) (i) ${kwN(a.c1)} ÷ ${a.m1} = ${kwRM(a.s1)}`, `(ii) ${a.y2} years = ${a.y2 * 12} months; ${kwN(a.c2)} ÷ ${a.y2 * 12} = ${kwRM(a.s2)}`, `(c) ${kwN(a.g)} − ${kwN(a.s1)} − ${kwN(a.s2)} = ${kwRM(a.g - a.s1 - a.s2)}`] }),
    ({ b }) => ({ q: `${b.N} wants to collect ${kwRM(b.D)} for ${b.what} within ${b.y} years. The net salary is ${kwRM(b.g)} a month. (a) Calculate the monthly savings needed. (b) What percentage of the salary are the savings? (c) If only 10% of the salary can be saved, how many years are needed?`,
      ans: `(a) ${kwRM(b.s)} (b) ${b.pc}% (c) ${b.Y2} years`,
      work: [`(a) ${b.y} years = ${b.y * 12} months; ${kwN(b.D)} ÷ ${b.y * 12} = ${kwRM(b.s)}`, `(b) ${kwN(b.s)} ÷ ${kwN(b.g)} × 100% = ${b.pc}%`, `(c) 10% × ${kwN(b.g)} = ${kwRM(b.g / 10)} a month`, `${kwN(b.D)} ÷ ${kwN(b.g / 10)} = ${b.Y2 * 12} months = ${b.Y2} years`] }),
    ({ c }) => ({ q: `The goal of ${c.N}: "My goal is ${c.goal}." (a) State two SMART characteristics that are not met. (b) The estimated cost is ${kwRM(c.cost)} and ${c.N} wants to achieve it in ${c.m} months. Rewrite the goal as a SMART goal. (c) Calculate the monthly savings needed.`,
      ans: `(a) Measurable (no amount of money) and time-bound (no time period) (b) "I want to save ${kwRM(c.cost)} for ${c.goal} within ${c.m} months." (c) ${kwRM(c.cost / c.m)}`,
      work: ['(a) The goal does not state the amount of money and does not state the time period.', `(b) Add the amount of money (${kwRM(c.cost)}) and the time period (${c.m} months).`, `(c) ${kwN(c.cost)} ÷ ${c.m} = ${kwRM(c.cost / c.m)}`] })
  ],

  /* ---------- 10.1.2 Pelan & Aliran Tunai ---------- */
  jenisPend: [
    ({ item }) => ({ q: `Is ${item} active income or passive income?` }),
    ({ item }) => ({ q: `Classify "${item}" as active income or passive income.` }),
    ({ N, item }) => ({ q: `${N} receives money from ${item}. What type of income is this?` }),
    ({ N, item, claim, ans, why }) => Object.assign({ q: `${N} says ${item} is ${claim.toLowerCase()}. Is ${N} correct?` }, salah(N, ans, why))
  ],
  jenisBel: [
    ({ item }) => ({ q: `Is spending on ${item} a fixed expense or a variable expense?` }),
    ({ item }) => ({ q: `Classify "${item}" as a fixed expense or a variable expense.` }),
    ({ N, item }) => ({ q: `${N} spends money on ${item} every month. What type of expense is this?` }),
    ({ N, item, claim, ans, why }) => Object.assign({ q: `${N} says ${item} is ${claim.toLowerCase()}. Is ${N} correct?` }, salah(N, ans, why))
  ],
  aliranJum: [
    ({ N, I, E }) => ({ q: `The total monthly income of ${N} is ${kwRM(I)} and the total expenses are ${kwRM(E)}. Calculate the cash flow and state whether it is positive or negative.` }),
    ({ N, I, E, mo }) => ({ q: `In ${mo}, ${N} receives ${kwRM(I)} and spends ${kwRM(E)}. What is the cash flow for that month?` }),
    ({ I, E }) => ({ q: `Complete: Cash flow = ${kwRM(I)} − ${kwRM(E)} = ___` }),
    ({ N, I, E, ans }) => Object.assign({ q: `The income of ${N} is ${kwRM(I)} and the expenses are ${kwRM(E)}. ${N} calculates the cash flow as ${kwN(E)} − ${kwN(I)} = ${kwRM(E - I)}. Is ${N} correct?` }, salah(N, ans, 'Cash flow = total income − total expenses, not the other way round.'))
  ],
  jumPend: [
    ({ N }) => ({ q: `The diagram below shows the monthly income of ${N}. Calculate the total income.` }),
    ({ N }) => ({ q: `Based on the information in the diagram, what is the total monthly income of ${N}?` }),
    ({ N }) => ({ q: `${N} lists all the sources of income as in the diagram. What is the total cash inflow a month?` })
  ],
  jumJenis: [
    ({ N, jenis }) => ({ q: `The diagram below shows the sources of income of ${N}. Calculate the total ${jenis} income.` }),
    ({ N, jenis }) => ({ q: `Based on the diagram, identify the ${jenis} income of ${N} and calculate the total.` }),
    ({ N, jenis }) => ({ q: `Out of the income of ${N} in the diagram, what is the total ${jenis} income?` })
  ],
  aliranSenarai: [
    ({ N }) => ({ q: `The diagram below shows the monthly income and expenses of ${N}. Calculate the cash flow and state whether it is positive or negative.` }),
    ({ N }) => ({ q: `Based on the monthly statement of ${N} in the diagram, does ${N} have a positive or negative cash flow? Show the calculation.` }),
    ({ N }) => ({ q: `${N} lists the monthly income and expenses as in the diagram. What is the surplus or deficit a month?` })
  ],
  kelasJumlah: [
    ({ N }) => ({ q: `The diagram below shows the monthly expenses of ${N}. Calculate the total fixed expenses and the total variable expenses.` }),
    ({ N }) => ({ q: `Classify the expenses of ${N} in the diagram into fixed and variable, then calculate the total of each type.` }),
    ({ N }) => ({ q: `Based on the list of expenses of ${N} in the diagram, what are the total fixed expenses and the total variable expenses?` })
  ],
  pelan: [
    ({ N, g, p, dk, tf, tv }) => ({ q: `${N} receives a net salary of ${kwRM(g)} and a passive income of ${kwRM(p)} a month. 10% of the total income is saved and ${kwRM(dk)} goes to an emergency fund. The fixed expenses are ${kwRM(tf)} and the variable expenses are ${kwRM(tv)}. Calculate the surplus or deficit income.` }),
    ({ N }) => ({ q: `The diagram below shows the monthly financial plan of ${N}. Complete the plan by finding the value of the surplus or deficit income.` }),
    ({ N, g, p, dk, tf, tv }) => ({ q: `In the financial plan of ${N}, the total income is ${kwRM(g + p)}. After the 10% fixed savings and the emergency fund of ${kwRM(dk)}, the fixed expenses of ${kwRM(tf)} and the variable expenses of ${kwRM(tv)} are paid. What is the final balance?` })
  ],
  cariX: [
    ({ N, I, known, x, CF }) => ({ q: `The total income of ${N} is ${kwRM(I)} a month. The expenses are ${known} and ${x}. If the cash flow is ${kwRM(CF)}, what is the expense for ${x}?` }),
    ({ N, I, known, x, CF }) => ({ q: `${N} has a positive cash flow of ${kwRM(CF)} a month. The income is ${kwRM(I)}, and the expenses consist of ${known} and ${x}. Find the expense for ${x}.` }),
    ({ N, x }) => ({ q: `The diagram below shows the monthly statement of ${N}. The expense for ${x} is missing. Find the value.` })
  ],
  k112: [
    ({ a }) => ({ q: `${a.N} receives a net salary of ${kwRM(a.g)} and room rent of ${kwRM(a.p)} a month. The fixed expenses are ${kwRM(a.tf)} and the variable expenses are ${kwRM(a.tv)}. 10% of the total income is saved. (a) Calculate the total income. (b) Calculate the monthly savings. (c) Calculate the surplus or deficit income. (d) ${a.neg ? 'How much of the variable expenses need to be reduced so that there is no deficit?' : `How many months of the surplus are needed to collect ${kwRM(a.T)}?`}`,
      ans: `(a) ${kwRM(a.I)} (b) ${kwRM(a.sv)} (c) ${a.L < 0 ? 'Deficit ' + kwRM(-a.L) : 'Surplus ' + kwRM(a.L)} (d) ${a.neg ? kwRM(-a.L) : a.mo + ' months'}`,
      work: [`(a) ${kwN(a.g)} + ${kwN(a.p)} = ${kwRM(a.I)}`, `(b) 10% × ${kwN(a.I)} = ${kwRM(a.sv)}`, `(c) ${kwN(a.I)} − ${kwN(a.sv)} − ${kwN(a.tf)} − ${kwN(a.tv)} = ${kwRM(a.L)}`, a.neg ? `(d) Reduce the variable expenses by at least ${kwRM(-a.L)} a month.` : `(d) ${kwN(a.T)} ÷ ${kwN(a.L)} = ${a.mo} months`] }),
    ({ b }) => ({ q: `The income of ${b.N} is ${kwRM(b.I)} every month. In January, the expenses are ${kwRM(b.E1)}. In February, the fixed expenses do not change but the variable expenses increase by ${kwRM(b.d)}. (a) Calculate the cash flow for January. (b) Calculate the cash flow for February and state its type. (c) What is the change in the cash flow?`,
      ans: `(a) ${kwRM(b.I - b.E1)} (b) ${kwRM(b.I - b.E1 - b.d)}, ${kwCF(b.I - b.E1 - b.d)} (c) decreases by ${kwRM(b.d)}`,
      work: [`(a) ${kwN(b.I)} − ${kwN(b.E1)} = ${kwRM(b.I - b.E1)}`, `(b) February expenses = ${kwN(b.E1)} + ${kwN(b.d)} = ${kwRM(b.E1 + b.d)}`, `Cash flow = ${kwN(b.I)} − ${kwN(b.E1 + b.d)} = ${kwRM(b.I - b.E1 - b.d)} (${kwCF(b.I - b.E1 - b.d)})`, `(c) The cash flow decreases by ${kwRM(b.d)}, that is the increase in variable expenses.`] }),
    ({ c }) => ({ q: `${c.N} is a Form 4 pupil. The pocket money received is ${kwRM(c.ws)} and the part-time work wages are ${kwRM(c.up)} a month. The spending is ${kwRM(c.mk)} on food, ${kwRM(c.tb)} on fares and ${kwRM(c.hb)} on entertainment. (a) Calculate the cash flow. (b) ${c.N} wants to save 10% of the income. Is the surplus enough? (c) If the entertainment is reduced by half, what is the new surplus after the 10% savings?`,
      ans: `(a) ${kwRM(c.CF)} (b) ${c.CF >= c.sv ? 'Yes' : 'No'}, 10% savings = ${kwRM(c.sv)} (c) ${kwRM(c.CF + c.hb / 2 - c.sv)}`,
      work: [`(a) Income = ${c.ws} + ${c.up} = ${kwRM(c.I)}; expenses = ${c.mk} + ${c.tb} + ${c.hb} = ${kwRM(c.E)}`, `Cash flow = ${kwN(c.I)} − ${kwN(c.E)} = ${kwRM(c.CF)}`, `(b) 10% × ${kwN(c.I)} = ${kwRM(c.sv)}; ${kwRM(c.CF)} ${c.CF >= c.sv ? '≥' : '<'} ${kwRM(c.sv)}`, `(c) New entertainment = ${c.hb} ÷ 2 = ${kwRM(c.hb / 2)}; surplus = ${kwN(c.CF)} + ${kwN(c.hb / 2)} − ${kwN(c.sv)} = ${kwRM(c.CF + c.hb / 2 - c.sv)}`] })
  ],

  /* ---------- 10.1.3 Menilai Pelan ---------- */
  simpBulan: [
    ({ N, goal, item, m }) => ({ q: `${N} wants to collect ${kwRM(goal)} for ${item} within ${m} months. How much monthly savings are needed?` }),
    ({ goal, m }) => ({ q: `Calculate the monthly savings to achieve the goal of ${kwRM(goal)} in ${m} months.` }),
    ({ goal, m }) => ({ q: `Complete: Monthly savings = ${kwRM(goal)} ÷ ${m} months = ___` }),
    ({ N, goal, item, m, ans }) => Object.assign({ q: `${N} is planning on ${item} worth ${kwRM(goal)} in ${m} months. ${N} says ${kwRM(goal * m)} needs to be saved a month. Is ${N} correct?` }, salah(N, ans, `${N} multiplied by the number of months. It should be the goal value ÷ the number of months.`))
  ],
  simpTahun: [
    ({ N, goal, item, y }) => ({ q: `${N} is planning on ${item} worth ${kwRM(goal)} within ${y} years. How much needs to be saved every month?` }),
    ({ goal, y }) => ({ q: `The goal of a family is to collect ${kwRM(goal)} within ${y} years. Calculate the monthly savings needed.` }),
    ({ N, goal, y, ans }) => Object.assign({ q: `${N} wants to collect ${kwRM(goal)} in ${y} years. ${N} calculates the monthly savings as ${kwN(goal)} ÷ ${y} = ${kwRM(goal / y)}. Is ${N} correct?` }, salah(N, ans, `${N} did not convert ${y} years into ${y * 12} months.`)),
    ({ goal, y }) => ({ q: `How much needs to be saved a month to reach ${kwRM(goal)} in ${y} years?` })
  ],
  tempoh: [
    ({ N, goal, s, item }) => ({ q: `${N} saves ${kwRM(s)} a month for ${item} worth ${kwRM(goal)}. How many months are needed to achieve the goal?` }),
    ({ goal, s }) => ({ q: `How many months are needed to collect ${kwRM(goal)} if ${kwRM(s)} is saved every month?` }),
    ({ goal, s }) => ({ q: `Complete: Period = ${kwRM(goal)} ÷ ${kwRM(s)} = ___ months` }),
    ({ N, goal, s, item }) => ({ q: `By saving ${kwRM(s)} every month, in how many months can ${N} achieve ${item} that costs ${kwRM(goal)}?` })
  ],
  bolehMudah: [
    ({ N, need, L }) => ({ q: `${N} needs to save ${kwRM(need)} a month to achieve the goal. The surplus income is ${kwRM(L)} a month. Is the financial plan feasible?` }),
    ({ need, L }) => ({ q: `The monthly savings needed are ${kwRM(need)} and the monthly surplus income is ${kwRM(L)}. Evaluate the feasibility of this plan.` }),
    ({ N, need, L }) => ({ q: `The surplus income of ${N} is ${kwRM(L)} a month. The goal requires savings of ${kwRM(need)} a month. Can the goal be achieved according to the plan?` })
  ],
  tempohAtas: [
    ({ N, goal, s, item }) => ({ q: `${N} saves ${kwRM(s)} a month for ${item} costing ${kwRM(goal)}. What is the minimum number of months needed?` }),
    ({ goal, s }) => ({ q: `Calculate the minimum period (in months) to collect ${kwRM(goal)} with savings of ${kwRM(s)} a month.` }),
    ({ N, goal, s, ans, lo }) => Object.assign({ q: `${N} saves ${kwRM(s)} a month to collect ${kwRM(goal)}. ${N} says ${lo} months are needed. Is ${N} correct?` }, salah(N, ans, `After ${lo} months, the savings are only ${kwRM(s * lo)}, not enough yet. The period must be rounded up.`))
  ],
  nilai: [
    ({ N, goal, item, y, L }) => ({ q: `${N} is planning on ${item} worth ${kwRM(goal)} in ${y} years. The surplus income is ${kwRM(L)} a month. Is this plan feasible? Show the calculation.` }),
    ({ N, goal, item, y, L }) => ({ q: `Evaluate the feasibility of the plan of ${N}: a goal of ${kwRM(goal)} for ${item} within ${y} years, with a surplus income of ${kwRM(L)} a month.` }),
    ({ N, goal, y, L }) => ({ q: `The monthly surplus income of ${N} is ${kwRM(L)}. The goal is to collect ${kwRM(goal)} in ${y} years. Can it be achieved? If not, what is the shortfall a month?` })
  ],
  ubahTempoh: [
    ({ N, goal, m, L }) => ({ q: `${N} wants to collect ${kwRM(goal)} in ${m} months, but the surplus income is only ${kwRM(L)} a month. If all the surplus is saved, what is the minimum period needed?` }),
    ({ N, goal, m, L }) => ({ q: `The plan of ${N} to collect ${kwRM(goal)} in ${m} months is not feasible because the surplus is ${kwRM(L)} a month. Suggest the shortest new period (in months).` }),
    ({ goal, m, L }) => ({ q: `The goal of ${kwRM(goal)} in ${m} months cannot be achieved with a surplus of ${kwRM(L)} a month. How many months are actually needed if all the surplus is saved?` })
  ],
  kurangBelanja: [
    ({ N, goal, m, L }) => ({ q: `${N} wants to collect ${kwRM(goal)} in ${m} months. The surplus income is ${kwRM(L)} a month. How much of the variable expenses needs to be reduced every month so that the plan is feasible?` }),
    ({ N, goal, m, L }) => ({ q: `To reach ${kwRM(goal)} in ${m} months, ${N}, who has a surplus of ${kwRM(L)} a month, needs to reduce expenses. Calculate the minimum amount that needs to be reduced a month.` }),
    ({ N, goal, m, L }) => ({ q: `${N} has a surplus of ${kwRM(L)} a month. The goal is ${kwRM(goal)} in ${m} months. How much additional income a month is needed from a part-time job?` })
  ],
  k113: [
    ({ a }) => ({ q: `${a.N} receives a net salary of ${kwRM(a.I)} a month. The fixed expenses are ${kwRM(a.tf)} and the variable expenses are ${kwRM(a.tv)}. The plan is ${a.item} worth ${kwRM(a.goal)} in ${a.y} years. (a) Calculate the surplus income. (b) Calculate the monthly savings needed. (c) Is this plan feasible? (d) ${a.ok ? 'What is the balance of the surplus after the savings?' : 'Suggest the minimum period (in months) if all the surplus is saved.'}`,
      ans: `(a) ${kwRM(a.L)} (b) ${kwRM(a.need)} (c) ${a.ok ? 'Feasible' : 'Not feasible'} (d) ${a.ok ? kwRM(a.L - a.need) : a.mo + ' months'}`,
      work: [`(a) ${kwN(a.I)} − ${kwN(a.tf)} − ${kwN(a.tv)} = ${kwRM(a.L)}`, `(b) ${a.y} years = ${a.y * 12} months; ${kwN(a.goal)} ÷ ${a.y * 12} = ${kwRM(a.need)}`, `(c) ${kwRM(a.need)} ${a.ok ? '≤' : '>'} ${kwRM(a.L)}, so it ${a.ok ? 'can' : 'cannot'} be carried out.`, a.ok ? `(d) ${kwN(a.L)} − ${kwN(a.need)} = ${kwRM(a.L - a.need)}` : `(d) ${kwN(a.goal)} ÷ ${kwN(a.L)} = ${kwD2(a.goal / a.L)} → ${a.mo} months`] }),
    ({ b }) => ({ q: `${b.N} wants to collect ${kwRM(b.goal)} for a car down payment. The surplus income is ${kwRM(b.L)} a month and all of it is saved. (a) How many months are needed? (b) If the entertainment expenses are reduced by ${kwRM(b.x)} a month and that money is saved too, how many months are needed? (c) How many months earlier is the goal reached?`,
      ans: `(a) ${b.m1} months (b) ${b.m2} months (c) ${b.m1 - b.m2} months`,
      work: [`(a) ${kwN(b.goal)} ÷ ${kwN(b.L)} = ${b.m1} months`, `(b) New savings = ${kwN(b.L)} + ${kwN(b.x)} = ${kwRM(b.L + b.x)}; ${kwN(b.goal)} ÷ ${kwN(b.L + b.x)} = ${b.m2} months`, `(c) ${b.m1} − ${b.m2} = ${b.m1 - b.m2} months`] }),
    ({ c }) => ({ q: `${c.N} already has savings of ${kwRM(c.S0)}. The plan is ${c.item} worth ${kwRM(c.goal)} in ${c.m} months. The surplus income is ${kwRM(c.L)} a month. (a) How much more money needs to be collected? (b) Calculate the monthly savings needed. (c) Is the plan feasible? Give a reason.`,
      ans: `(a) ${kwRM(c.goal - c.S0)} (b) ${kwRM(c.need)} (c) ${c.ok ? 'Feasible' : 'Not feasible'}, because ${kwRM(c.need)} ${c.ok ? '≤' : '>'} ${kwRM(c.L)}`,
      work: [`(a) ${kwN(c.goal)} − ${kwN(c.S0)} = ${kwRM(c.goal - c.S0)}`, `(b) ${kwN(c.goal - c.S0)} ÷ ${c.m} = ${kwRM(c.need)}`, `(c) Compare with the surplus: ${kwRM(c.need)} ${c.ok ? '≤' : '>'} ${kwRM(c.L)}, so the plan ${c.ok ? 'can' : 'cannot'} be carried out.`] })
  ]
};

/* =================== pembina soalan (r = kwRG atau kwRW) =================== */
const KW = {};
/* ---------- 10.1.1 ---------- */
KW.langkahNo = (r, k) => {
  const n = k == null ? r.i(1, 5) : (k % 5) + 1, ans = KWLANGKAH[n - 1], prev = KWLANGKAH[(n + 3) % 5];
  return GEN_LQ('langkahNo', { n, prev, ans, work: ['Five steps: (1) setting financial goals, (2) evaluating financial status, (3) creating a financial plan, (4) carrying out the financial plan, (5) reviewing and revising the progress.', `Step ${n}: ${ans}.`] });
};
KW.langkahAkt = (r, k) => {
  const [akt, st] = kwAt(r, KWAKT, k, 4), ans = KWLANGKAH[st];
  const wrong = KWLANGKAH[(st + 1 + r.i(0, 3)) % 5], N = vnama();
  return GEN_LQ('langkahAkt', { N, akt, wrong, ans, work: [`This activity is part of step ${st + 1}: ${ans.toLowerCase()}.`] });
};
KW.perlu = (r, k) => {
  const [item, ok] = kwAt(r, KWPERLU, k, 5), ans = ok ? 'Need' : 'Want', N = vnama();
  return GEN_LQ('perlu', { N, item, claim: ok ? 'want' : 'need', ans, work: [ok ? `${vcap(item)} is necessary for daily life, so it is a need.` : `We can still live without ${item}, so it is a want.`] });
};
KW.jangka = (r, k) => {
  const pendek = k == null ? r.f() < .5 : k % 2 === 0, N = vnama();
  let goal, amt, per, ans, work;
  if (pendek) {
    const [g, lo, hi, st] = r.p(KWBARANG), m = r.p([3, 4, 6, 8, 10, 12]);
    goal = g; amt = kwRM(kwStep(r, lo, hi, st)); per = m === 12 ? '1 year' : `${m} months`; ans = 'Short-term';
    work = [`A period of ${per} is a year or less, so it is a short-term goal.`];
  } else {
    const [g, , lo, hi] = r.p(KWPANJANG), y = r.p([6, 8, 10, 15, 20, 25]);
    goal = g; amt = kwRM(kwStep(r, lo, hi, 10000)); per = `${y} years`; ans = 'Long-term';
    work = [`A period of ${per} is more than 5 years and the amount of money is large, so it is a long-term goal.`];
  }
  return GEN_LQ('jangka', { N, goal, amt, per, ans, work });
};
KW.bs = (r, list, k) => { const [s, ok, why] = k == null ? r.p(list) : list[k % list.length]; return GEN_LQ('bs', { s, ok, work: [why] }); };
KW.smartKurang = (r, k) => {
  const miss = k == null ? r.p(['S', 'M', 'T']) : ['S', 'M', 'T'][k % 3], N = vnama();
  const [g, lo, hi, st] = r.p(KWBARANG), m = r.p([6, 8, 10, 12, 18, 24]);
  const amt = kwRM(kwStep(r, lo, hi, st)), per = `${m} months`;
  const stTxt = miss === 'S' ? `I want to save ${amt} within ${per}.` : miss === 'M' ? `I want to save money for ${g} within ${per}.` : `I want to save ${amt} for ${g}.`;
  const why = { S: 'The goal does not state what the money is saved for.', M: 'The goal does not state the amount of money, so the progress cannot be measured.', T: 'The goal does not state a time period or a deadline.' }[miss];
  return GEN_LQ('smartKurang', { N, st: stTxt, ans: KWSMART[miss], work: [why] });
};
KW.realistik = r => {
  const g = kwStep(r, 1200, 4500, 100), pc = r.p([5, 8, 10, 12, 15, 20]), m = r.p([6, 8, 10, 12, 18, 24]), s = g * pc / 100, goal = s * m;
  const item = kwItemFor(r, goal), N = vnama();
  return GEN_LQ('realistik', { N, g, goal, item, m, ans: `${kwRM(s)} a month, that is ${pc}% of the net salary`, work: [`Monthly savings = ${kwN(goal)} ÷ ${m} = ${kwRM(s)}`, `Percentage = ${kwN(s)} ÷ ${kwN(g)} × 100% = ${pc}%`, 'Guide: savings of about 10% of income are considered reasonable.'] });
};
KW.susun = r => {
  const perm = kwShuf(r, [0, 1, 2, 3, 4]), N = vnama();
  const list = perm.map((st, i) => `${KWHURUF[i]}: ${KWLANGKAH[st].toLowerCase()}`).join('; ');
  const order = [0, 1, 2, 3, 4].map(st => KWHURUF[perm.indexOf(st)]);
  return GEN_LQ('susun', { N, list, ans: order.join(' → '), work: KWLANGKAH.map((t, i) => `${i + 1}. ${t} (${KWHURUF[perm.indexOf(i)]})`) });
};
KW.k111 = r => {
  // (1) dua matlamat
  const [g1, lo, hi, st] = r.p(KWBARANG), m1 = r.p([6, 8, 10, 12]), s1 = kwStep(r, Math.ceil(lo / m1 / 10) * 10, Math.max(Math.ceil(lo / m1 / 10) * 10, Math.floor(hi / m1 / 10) * 10), 10);
  const g2 = r.p(KWPANJANG)[1], y2 = r.p([6, 8, 10]), s2 = r.p([100, 150, 200, 250]), gg = kwStep(r, 2500, 5000, 100);
  const a = { N: vnama(), g: gg, g1, c1: s1 * m1, m1, s1, g2, c2: s2 * 12 * y2, y2, s2 };
  // (2) wang pendahuluan
  const g = r.p([2000, 2400, 3000, 3600, 4000, 5000]), [Y2, y] = r.p([[10, 5], [8, 4], [6, 4], [10, 4], [8, 5], [6, 5]]);
  const D = g / 10 * 12 * Y2, s = D / (12 * y);
  const b = { N: vnama(), D, g, y, Y2, s, pc: kwR2(s / g * 100), what: r.p(['a house down payment', 'business capital', 'an education fund']) };
  // (3) tulis semula SMART
  const [goal, cost, m] = r.p([['travelling to Sabah', 2400, 12], ['buying a laptop', 3000, 10], ['buying a new bicycle', 900, 6], ['buying a sewing machine', 1440, 8], ['buying a smartphone', 1800, 9]]);
  const c = { N: vnama(), goal, cost, m };
  return GEN_LQ('k111', { a, b, c });
};

/* ---------- 10.1.2 ---------- */
KW.jenisPend = (r, k) => {
  const [item, akt] = kwAt(r, KWPEND, k, 5), ans = akt ? 'Active income' : 'Passive income', N = vnama();
  const why = 'Ask: is the money earned by working (active) or without actively working (passive)?';
  return GEN_LQ('jenisPend', { N, item, ans, why, claim: akt ? 'Passive income' : 'Active income', work: [akt ? `${vcap(item)} is earned by working, so it is active income.` : `${vcap(item)} is earned without actively working, so it is passive income.`] });
};
KW.jenisBel = (r, k) => {
  const [item, tetap] = kwAt(r, KWBEL, k, 5), ans = tetap ? 'Fixed expense' : 'Variable expense', N = vnama();
  const why = 'Ask: is the amount the same every month (fixed) or does it change (variable)?';
  return GEN_LQ('jenisBel', { N, item, ans, why, claim: tetap ? 'Variable expense' : 'Fixed expense', work: [tetap ? `The expense for ${item} is the same every month, so it is a fixed expense.` : `The expense for ${item} changes every month, so it is a variable expense.`] });
};
KW.aliranJum = r => {
  let I, E; do { I = kwStep(r, 1500, 8000, 100); E = I + kwStep(r, -1200, 800, 50); } while (E <= 0 || E === I);
  const CF = I - E, N = vnama(), mo = r.p(['January', 'March', 'May', 'July', 'October', 'December']);
  return GEN_LQ('aliranJum', { N, I, E, mo, ans: `${kwRM(CF)} (${kwCF(CF)})`, work: ['Cash flow = total income − total expenses', `= ${kwN(I)} − ${kwN(E)} = ${kwRM(CF)}`, CF > 0 ? 'The income exceeds the expenses, so the cash flow is positive.' : 'The expenses exceed the income, so the cash flow is negative.'] });
};
KW.jumPend = r => {
  const N = vnama(), akt = kwShuf(r, KWPEND.filter(x => x[1])).slice(0, 2), pas = kwShuf(r, KWPEND.filter(x => !x[1])).slice(0, r.i(1, 2));
  const va = akt.map((_, i) => i === 0 ? kwStep(r, 1800, 5000, 100) : kwStep(r, 100, 900, 50)), vp = pas.map(() => kwStep(r, 50, 1200, 50));
  const rows = akt.map((x, i) => [vcap(x[0]), kwRM(va[i]), 'gr']).concat(pas.map((x, i) => [vcap(x[0]), kwRM(vp[i]), 'tr']));
  const mode = r.p([0, 0, 1, 2]), all = va.concat(vp);
  let ans, work, pasOnly = false;
  if (mode === 0) { ans = kwRM(kwSum(all)); work = [`Total income = ${all.map(kwN).join(' + ')} = ${ans}`]; }
  else if (mode === 1) { pasOnly = true; ans = kwRM(kwSum(vp)); work = [`Passive income: ${pas.map(x => x[0]).join(', ')}.`, `Total = ${vp.map(kwN).join(' + ')} = ${ans}`]; }
  else { ans = kwRM(kwSum(va)); work = [`Active income: ${akt.map(x => x[0]).join(', ')}.`, `Total = ${va.map(kwN).join(' + ')} = ${ans}`]; }
  const v = mode === 0 ? vq('jumPend', { N }) : vq('jumJenis', { N, jenis: pasOnly ? 'passive' : 'active' });
  return { q: v.q, ans, work, fig: kwKad(`Monthly income of ${N}`, rows, 'gr') };
};
// penyata pendapatan & perbelanjaan rawak
function kwPenyata(r, opt = {}) {
  const inc = [['net salary', kwStep(r, 2500, 5000, 100)]];
  if (r.f() < .6) inc.push([r.p(KWPEND.filter(x => !x[1]))[0], kwStep(r, 100, 800, 50)]);
  const fix = kwShuf(r, KWBEL.filter(x => x[1])).slice(0, 2).map(x => [x[0], kwStep(r, 150, 1200, 50)]);
  const vr_ = kwShuf(r, KWBEL.filter(x => !x[1])).slice(0, 3).map(x => [x[0], kwStep(r, 150, 1200, 10)]);
  return { inc, fix, vr: vr_, I: kwSum(inc.map(x => x[1])), F: kwSum(fix.map(x => x[1])), V: kwSum(vr_.map(x => x[1])) };
}
KW.aliranSenarai = r => {
  let p; do { p = kwPenyata(r); } while (p.I === p.F + p.V);
  const N = vnama(), CF = p.I - p.F - p.V, all = p.fix.concat(p.vr);
  const rows = p.inc.map(([a, b]) => [vcap(a), kwRM(b), 'gr']).concat([['—']]).concat(all.map(([a, b]) => [vcap(a), kwRM(b), 'pk']));
  return GEN_LQ('aliranSenarai', { N, ans: `${kwRM(CF)} (${kwCF(CF)})`, work: [p.inc.length > 1 ? `Total income = ${p.inc.map(x => kwN(x[1])).join(' + ')} = ${kwRM(p.I)}` : `Total income = ${kwRM(p.I)}`, `Total expenses = ${all.map(x => kwN(x[1])).join(' + ')} = ${kwRM(p.F + p.V)}`, `Cash flow = ${kwN(p.I)} − ${kwN(p.F + p.V)} = ${kwRM(CF)}`] }, { fig: kwKad(`Monthly statement of ${N}`, rows, 'gr') });
};
KW.kelasJumlah = r => {
  const N = vnama(), fix = kwShuf(r, KWBEL.filter(x => x[1])).slice(0, r.i(2, 3)).map(x => [x[0], kwStep(r, 150, 1200, 50)]);
  const vr_ = kwShuf(r, KWBEL.filter(x => !x[1])).slice(0, r.i(2, 3)).map(x => [x[0], kwStep(r, 60, 800, 10)]);
  const all = kwShuf(r, fix.concat(vr_)), F = kwSum(fix.map(x => x[1])), V = kwSum(vr_.map(x => x[1]));
  return GEN_LQ('kelasJumlah', { N, ans: `Fixed: ${kwRM(F)}; variable: ${kwRM(V)}`, work: [`Fixed: ${fix.map(x => x[0]).join(', ')} → ${fix.map(x => kwN(x[1])).join(' + ')} = ${kwRM(F)}`, `Variable: ${vr_.map(x => x[0]).join(', ')} → ${vr_.map(x => kwN(x[1])).join(' + ')} = ${kwRM(V)}`] }, { fig: kwKad(`Monthly expenses of ${N}`, all.map(([a, b]) => [vcap(a), kwRM(b), 'pk']), 'pk') });
};
KW.pelan = r => {
  let g, p, dk, tf, tv, L;
  do { g = kwStep(r, 2500, 7000, 100); p = kwStep(r, 100, 800, 100); dk = r.p([100, 150, 200, 250, 300]); tf = kwStep(r, 800, 2500, 50); tv = kwStep(r, 600, 2200, 50); L = g + p - (g + p) / 10 - dk - tf - tv; } while (L === 0 || L < -600 || L > 1500);
  const I = g + p, sv = I / 10, N = vnama(), lab = L > 0 ? 'Surplus income' : 'Deficit income';
  const fig = kwKad(`Financial plan of ${N}`, [['Net salary', kwRM(g), 'gr'], ['Passive income', kwRM(p), 'gr'], ['—'], ['Fixed savings (10%)', '?', 'tr'], ['Emergency fund', kwRM(dk), 'tr'], ['Fixed expense', kwRM(tf), 'pu'], ['Variable expense', kwRM(tv), 'pk'], ['—'], ['Surplus / deficit', '?', 'am']], 'gr');
  return GEN_LQ('pelan', { N, g, p, dk, tf, tv, ans: `${lab} ${kwRM(Math.abs(L))}`, work: [`Total income = ${kwN(g)} + ${kwN(p)} = ${kwRM(I)}`, `Fixed savings = 10% × ${kwN(I)} = ${kwRM(sv)}`, `Balance = ${kwN(I)} − ${kwN(sv)} − ${kwN(dk)} = ${kwRM(I - sv - dk)}`, `${kwN(I - sv - dk)} − ${kwN(tf)} − ${kwN(tv)} = ${kwRM(L)}`, L > 0 ? 'Positive value: surplus income.' : 'Negative value: deficit income.'] }, { fig });
};
KW.cariX = r => {
  const p = kwPenyata(r), N = vnama(), all = p.fix.concat(p.vr), xi = r.i(0, all.length - 1), x = all[xi][0], xv = all[xi][1];
  let CF = p.I - p.F - p.V;
  if (CF <= 0) { p.inc[0][1] += Math.ceil((-CF + 100) / 100) * 100; p.I = kwSum(p.inc.map(v => v[1])); CF = p.I - p.F - p.V; }
  const others = all.filter((_, i) => i !== xi), known = others.map(([a, b]) => `${a} ${kwRM(b)}`).join(', ');
  const rows = p.inc.map(([a, b]) => [vcap(a), kwRM(b), 'gr']).concat([['—']]).concat(all.map(([a, b], i) => [vcap(a), i === xi ? '?' : kwRM(b), 'pk'])).concat([['—'], ['Cash flow', kwRM(CF), 'am']]);
  return GEN_LQ('cariX', { N, I: p.I, known, x, CF, ans: kwRM(xv), work: [`Total expenses = ${kwN(p.I)} − ${kwN(CF)} = ${kwRM(p.I - CF)}`, `Other expenses = ${others.map(v => kwN(v[1])).join(' + ')} = ${kwRM(kwSum(others.map(v => v[1])))}`, `${vcap(x)} = ${kwN(p.I - CF)} − ${kwN(kwSum(others.map(v => v[1])))} = ${kwRM(xv)}`] }, { fig: kwKad(`Monthly statement of ${N}`, rows, 'gr') });
};
KW.k112 = r => {
  // (1) pelan penuh
  let a; do {
    const g = kwStep(r, 2500, 6000, 100), p = kwStep(r, 200, 800, 100), I = g + p, sv = I / 10, tf = kwStep(r, 800, 2200, 50), tv = kwStep(r, 600, 2000, 50), L = I - sv - tf - tv;
    const T = r.p([1200, 1800, 2400, 3000, 3600, 6000]);
    a = { N: vnama(), g, p, I, sv, tf, tv, L, neg: L < 0, T, mo: L > 0 ? Math.ceil(T / L - 1e-9) : 0 };
  } while (a.L === 0 || a.L < -800 || (a.L > 0 && (a.T % a.L !== 0 || a.mo > 36 || a.mo < 2)));
  // (2) dua bulan
  let b; do { const I = kwStep(r, 2500, 6000, 100), E1 = I - kwStep(r, 100, 600, 50), d = kwStep(r, 150, 900, 50); b = { N: vnama(), I, E1, d }; } while (b.I - b.E1 - b.d === 0);
  // (3) pelajar
  let c; do {
    const ws = kwStep(r, 100, 300, 10), up = kwStep(r, 100, 400, 10), mk = kwStep(r, 80, 250, 10), tb = kwStep(r, 20, 80, 10), hb = kwStep(r, 20, 120, 20);
    c = { N: vnama(), ws, up, mk, tb, hb, I: ws + up, E: mk + tb + hb }; c.CF = c.I - c.E; c.sv = c.I / 10;
  } while (c.CF <= 0 || c.I % 10 !== 0 || c.CF + c.hb / 2 - c.sv <= 0);
  return GEN_LQ('k112', { a, b, c });
};

/* ---------- 10.1.3 ---------- */
KW.simpBulan = r => {
  const m = r.p([4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24]), s = kwStep(r, 50, 600, 10), goal = s * m, item = kwItemFor(r, goal), N = vnama();
  return GEN_LQ('simpBulan', { N, goal, item, m, ans: kwRM(s), work: ['Monthly savings = goal value ÷ number of months', `= ${kwN(goal)} ÷ ${m} = ${kwRM(s)}`] });
};
KW.simpTahun = r => {
  const y = r.p([2, 3, 4, 5, 6, 8, 10]), s = kwStep(r, 100, 800, 25), goal = s * 12 * y, item = kwItemFor(r, goal), N = vnama();
  return GEN_LQ('simpTahun', { N, goal, item, y, ans: kwRM(s), work: [`Period = ${y} × 12 = ${y * 12} months`, `Monthly savings = ${kwN(goal)} ÷ ${y * 12} = ${kwRM(s)}`] });
};
KW.tempoh = r => {
  const s = kwStep(r, 50, 500, 25), m = r.i(3, 30), goal = s * m, item = kwItemFor(r, goal), N = vnama();
  return GEN_LQ('tempoh', { N, goal, s, item, ans: `${m} months`, work: ['Period = goal value ÷ monthly savings', `= ${kwN(goal)} ÷ ${kwN(s)} = ${m} months`] });
};
KW.bolehMudah = (r, k) => {
  const ok = k == null ? r.f() < .5 : k % 2 === 0, L = kwStep(r, 150, 1200, 50);
  let need; do { need = ok ? kwStep(r, 50, L, 10) : kwStep(r, L + 10, L + 400, 10); } while (need <= 0);
  const N = vnama();
  return GEN_LQ('bolehMudah', { N, need, L, ans: ok ? 'Feasible' : 'Not feasible', work: [`Savings needed = ${kwRM(need)}; surplus = ${kwRM(L)}`, ok ? `${kwRM(need)} ≤ ${kwRM(L)}, so the plan is feasible.` : `${kwRM(need)} > ${kwRM(L)}, so the plan is not feasible (short by ${kwRM(need - L)} a month).`] });
};
KW.tempohAtas = r => {
  let s, goal; do { s = kwStep(r, 120, 600, 20); goal = kwStep(r, 1000, 9000, 100); } while (goal % s === 0 || goal / s > 40 || goal / s < 3);
  const m = Math.ceil(goal / s), lo = m - 1, item = kwItemFor(r, goal), N = vnama();
  return GEN_LQ('tempohAtas', { N, goal, s, item, lo, ans: `${m} months`, work: [`Period = ${kwN(goal)} ÷ ${kwN(s)} = ${kwD2(goal / s)} months`, `After ${lo} months: ${kwRM(s * lo)} (not enough yet); after ${m} months: ${kwRM(s * m)} ✓`, `Round up: ${m} months`] });
};
KW.nilai = (r, k) => {
  const ok = k == null ? r.f() < .5 : k % 2 === 0, y = r.p([1, 2, 3, 4, 5]), need = kwStep(r, 100, 800, 25), goal = need * 12 * y;
  let L; do { L = ok ? kwStep(r, need, need + 400, 50) : kwStep(r, Math.max(50, need - 300), need - 25, 25); } while (L <= 0 || (ok ? L < need : L >= need));
  const item = kwItemFor(r, goal), N = vnama();
  return GEN_LQ('nilai', { N, goal, item, y, L, ans: ok ? `Feasible; savings needed ${kwRM(need)} ≤ surplus ${kwRM(L)}` : `Not feasible; short by ${kwRM(need - L)} a month`, work: [`Period = ${y} × 12 = ${y * 12} months`, `Savings needed = ${kwN(goal)} ÷ ${y * 12} = ${kwRM(need)}`, ok ? `${kwRM(need)} ≤ ${kwRM(L)} → feasible.` : `${kwRM(need)} > ${kwRM(L)} → not feasible; shortfall = ${kwN(need)} − ${kwN(L)} = ${kwRM(need - L)} a month.`] });
};
KW.ubahTempoh = r => {
  let goal, m, L; do { L = kwStep(r, 150, 700, 50); m = r.p([6, 8, 10, 12, 15, 18, 24]); goal = kwStep(r, 1200, 12000, 100); } while (goal / m <= L || goal / L > 48 || goal % m !== 0);
  const mo = Math.ceil(goal / L - 1e-9), N = vnama();
  return GEN_LQ('ubahTempoh', { N, goal, m, L, ans: `${mo} months`, work: [`Savings needed in ${m} months = ${kwN(goal)} ÷ ${m} = ${kwRM(goal / m)} > ${kwRM(L)}`, `New period = ${kwN(goal)} ÷ ${kwN(L)} = ${kwD2(goal / L)} months`].concat(goal % L ? [`Round up: ${mo} months`] : []) });
};
KW.kurangBelanja = r => {
  let goal, m, L; do { m = r.p([6, 8, 10, 12, 15, 18, 24]); const need = kwStep(r, 150, 900, 10); goal = need * m; L = kwStep(r, 100, need - 10, 10); } while (goal / m - L < 20);
  const need = goal / m, N = vnama();
  return GEN_LQ('kurangBelanja', { N, goal, m, L, ans: kwRM(need - L), work: [`Savings needed = ${kwN(goal)} ÷ ${m} = ${kwRM(need)}`, `Shortfall = ${kwN(need)} − ${kwN(L)} = ${kwRM(need - L)} a month`, 'The expenses need to be reduced (or the income increased) by this value.'] });
};
KW.k113 = r => {
  let a; do {
    const I = kwStep(r, 2500, 6000, 100), tf = kwStep(r, 700, 2000, 50), tv = kwStep(r, 600, 2000, 50), L = I - tf - tv, y = r.p([1, 2, 3]), need = kwStep(r, 100, 700, 25);
    a = { N: vnama(), I, tf, tv, L, y, need, goal: need * 12 * y }; a.item = kwItemFor(r, a.goal);
    a.ok = a.need <= a.L; a.mo = a.L > 0 ? Math.ceil(a.goal / a.L - 1e-9) : 0;
  } while (a.L <= 50 || a.L === a.need || (!a.ok && a.mo > 60));
  let b; do { const L = kwStep(r, 200, 800, 50), x = kwStep(r, 50, 300, 50), m1 = r.i(8, 30); b = { N: vnama(), L, x, m1, goal: L * m1 }; b.m2 = b.goal / (L + x); } while (!Number.isInteger(b.m2) || b.m1 === b.m2);
  let c; do { const m = r.p([6, 8, 10, 12]), need = kwStep(r, 100, 600, 10), S0 = kwStep(r, 200, 3000, 100), L = kwStep(r, 100, 700, 50); c = { N: vnama(), m, need, S0, goal: S0 + need * m, L }; c.item = kwItemFor(r, c.goal); c.ok = c.need <= c.L; } while (c.need === c.L);
  return GEN_LQ('k113', { a, b, c });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '10.1.1': {
    m: [() => KW.langkahNo(kwRG), () => KW.langkahAkt(kwRG), () => KW.perlu(kwRG), () => KW.jangka(kwRG), () => KW.bs(kwRG, KWBS1)],
    s: [() => KW.smartKurang(kwRG), () => KW.realistik(kwRG), () => KW.susun(kwRG)],
    k: [() => KW.k111(kwRG)]
  },
  '10.1.2': {
    m: [() => KW.jenisPend(kwRG), () => KW.jenisBel(kwRG), () => KW.aliranJum(kwRG), () => KW.jumPend(kwRG), () => KW.bs(kwRG, KWBS2)],
    s: [() => KW.aliranSenarai(kwRG), () => KW.kelasJumlah(kwRG), () => KW.pelan(kwRG), () => KW.cariX(kwRG)],
    k: [() => KW.k112(kwRG)]
  },
  '10.1.3': {
    m: [() => KW.simpBulan(kwRG), () => KW.simpTahun(kwRG), () => KW.tempoh(kwRG), () => KW.bolehMudah(kwRG), () => KW.bs(kwRG, KWBS3)],
    s: [() => KW.tempohAtas(kwRG), () => KW.nilai(kwRG), () => KW.ubahTempoh(kwRG), () => KW.kurangBelanja(kwRG)],
    k: [() => KW.k113(kwRG)]
  }
};

/* =================== WG + WSPLAN: bank Lembaran Kerja (rawak berbenih) =================== */
const WG = {};
// 10.1.1
WG.langkahNo = i => KW.langkahNo(kwRW, i * 2);
WG.langkahAkt = i => KW.langkahAkt(kwRW, i);
WG.perlu = i => KW.perlu(kwRW, i);
WG.jangka = i => KW.jangka(kwRW, i);
WG.bs1 = i => KW.bs(kwRW, KWBS1, [0, 3, 5][i % 3] + wri(0, 1));
WG.smartKurang = i => KW.smartKurang(kwRW, i);
WG.realistik = () => KW.realistik(kwRW);
WG.susun = () => KW.susun(kwRW);
WG.k111 = () => KW.k111(kwRW);
// 10.1.2
WG.jenisPend = i => KW.jenisPend(kwRW, i);
WG.jenisBel = i => KW.jenisBel(kwRW, i);
WG.aliranJum = () => KW.aliranJum(kwRW);
WG.jumPend = () => KW.jumPend(kwRW);
WG.bs2 = i => KW.bs(kwRW, KWBS2, [1, 3, 5][i % 3] + wri(0, 1) * 2);
WG.aliranSenarai = () => KW.aliranSenarai(kwRW);
WG.kelasJumlah = () => KW.kelasJumlah(kwRW);
WG.pelan = () => KW.pelan(kwRW);
WG.cariX = () => KW.cariX(kwRW);
WG.k112 = () => KW.k112(kwRW);
// 10.1.3
WG.simpBulan = () => KW.simpBulan(kwRW);
WG.simpTahun = () => KW.simpTahun(kwRW);
WG.tempoh = () => KW.tempoh(kwRW);
WG.bolehMudah = i => KW.bolehMudah(kwRW, i);
WG.bs3 = i => KW.bs(kwRW, KWBS3, [1, 4, 6][i % 3] + wri(0, 1));
WG.tempohAtas = () => KW.tempohAtas(kwRW);
WG.nilai = i => KW.nilai(kwRW, i);
WG.ubahTempoh = () => KW.ubahTempoh(kwRW);
WG.kurangBelanja = () => KW.kurangBelanja(kwRW);
WG.k113 = () => KW.k113(kwRW);

// [aras, penjana, bilangan] — 30 soalan setiap subtopik (18 mudah, 9 sederhana, 3 sukar)
const WSPLAN = {
  '10.1.1': [['m', 'langkahNo', 3], ['m', 'langkahAkt', 5], ['m', 'perlu', 4], ['m', 'jangka', 4], ['m', 'bs1', 2], ['s', 'smartKurang', 3], ['s', 'realistik', 3], ['s', 'susun', 3], ['k', 'k111', 3]],
  '10.1.2': [['m', 'jenisPend', 4], ['m', 'jenisBel', 4], ['m', 'aliranJum', 5], ['m', 'jumPend', 3], ['m', 'bs2', 2], ['s', 'aliranSenarai', 3], ['s', 'kelasJumlah', 2], ['s', 'pelan', 2], ['s', 'cariX', 2], ['k', 'k112', 3]],
  '10.1.3': [['m', 'simpBulan', 5], ['m', 'simpTahun', 4], ['m', 'tempoh', 4], ['m', 'bolehMudah', 3], ['m', 'bs3', 2], ['s', 'tempohAtas', 3], ['s', 'nilai', 2], ['s', 'ubahTempoh', 2], ['s', 'kurangBelanja', 2], ['k', 'k113', 3]]
};

/* =================== GAMES: soalan pilih jawapan =================== */
function kwOptsT(ans, cands) {
  const w = shuffle(cands.filter(c => c !== ans)).filter((c, i, a) => a.indexOf(c) === i).slice(0, 3), opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
// pilihan nilai wang / bilangan: f = format; step = langkah isian jika calon tidak cukup
function kwOptsN(ans, cands, f, step = 10, pos = true) {
  const A = f(ans), seen = new Set([A]), w = [];
  for (const c of shuffle(cands)) { if (!isFinite(c) || (pos && c <= 0)) continue; const s = f(c); if (!seen.has(s)) { seen.add(s); w.push(s); } if (w.length === 3) break; }
  for (let k = 1; w.length < 3 && k < 80; k++) { const v = ans + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step; if (pos && v <= 0) continue; const s = f(v); if (!seen.has(s)) { seen.add(s); w.push(s); } }
  const opts = shuffle([A, ...w]);
  return { opts, c: opts.indexOf(A) };
}
const kwMcq = (q, fig, o) => ({ type: 'mcq', q, fig, opts: o.opts, c: o.c });
const kwBln = v => `${v} months`;
const KWKAT = ['Active income', 'Passive income', 'Fixed expense', 'Variable expense'];
const CQGEN = {
  proses: [
    () => { const n = ri(1, 5); return kwMcq(Math.random() < .5 ? `What is step ${n} in the financial management process?` : `Which step comes after "${KWLANGKAH[(n + 3) % 5]}"?`, kwIkon('kitaran'), kwOptsT(KWLANGKAH[n - 1], KWLANGKAH)); },
    () => { const [akt, st] = pick(KWAKT); return kwMcq(`A worker ${akt}. This is the step …`, kwIkon('kitaran'), kwOptsT(KWLANGKAH[st], KWLANGKAH)); },
    () => {
      if (Math.random() < .5) { const d = KW.smartKurang(kwRG); return kwMcq(d.q, kwIkon('smart'), kwOptsT(d.ans, ['Specific (S)', 'Measurable (M)', 'Time-bound (T)', 'Realistic (R)'])); }
      const d = KW.jangka(kwRG); return kwMcq(d.q, kwIkon('smart'), kwOptsT(d.ans, ['Short-term', 'Long-term', 'Not a financial goal', 'Daily need']));
    }
  ],
  jenis: [
    () => { const all = KWPEND.map(([t, a]) => [t, a ? 0 : 1]).concat(KWBEL.map(([t, a]) => [t, a ? 2 : 3])), [t, k] = pick(all.filter(x => x[0] !== 'house rent')); return kwMcq(`"${vcap(t)}" is a …`, kwIkon('aliran'), kwOptsT(KWKAT[k], KWKAT)); },
    () => { const per = shuffle(KWPERLU.filter(x => x[1])).slice(0, 3).map(x => x[0]), keh = pick(KWPERLU.filter(x => !x[1]))[0], opts = shuffle([keh, ...per]); return { type: 'mcq', q: 'Which of the following is a <b>want</b>?', fig: kwIkon('tabung'), opts: opts.map(vcap), c: opts.indexOf(keh) }; },
    () => {
      if (Math.random() < .5) { const a = shuffle(KWPEND.filter(x => x[1])).slice(0, 3).map(x => x[0]), p = pick(KWPEND.filter(x => !x[1]))[0], opts = shuffle([p, ...a]); return { type: 'mcq', q: 'Which one is <b>passive income</b>?', fig: kwIkon('aliran'), opts: opts.map(vcap), c: opts.indexOf(p) }; }
      const a = shuffle(KWBEL.filter(x => !x[1])).slice(0, 3).map(x => x[0]), p = pick(KWBEL.filter(x => x[1]))[0], opts = shuffle([p, ...a]); return { type: 'mcq', q: 'Which one is a <b>fixed expense</b>?', fig: kwIkon('aliran'), opts: opts.map(vcap), c: opts.indexOf(p) };
    }
  ],
  aliran: [
    () => { let I, E; do { I = ri(15, 60) * 100; E = I + ri(-20, 10) * 50; } while (E === I || E <= 0); return kwMcq(`Income ${kwRM(I)}, expenses ${kwRM(E)}. What is the cash flow?`, kwIkon('aliran'), kwOptsN(I - E, [E - I, I + E, I - E + 100, I - E - 100], kwRM, 50, false)); },
    () => { const p = kwPenyata(kwRG), CF = p.I - p.F - p.V, rows = p.inc.map(([a, b]) => [vcap(a), kwRM(b), 'gr']).concat([['—']]).concat(p.fix.concat(p.vr).map(([a, b]) => [vcap(a), kwRM(b), 'pk'])); return kwMcq('Based on the statement, what is the monthly cash flow?', kwKad('Monthly statement', rows, 'gr'), kwOptsN(CF, [-CF, p.I - p.F, p.I - p.V, CF + p.fix[0][1]], kwRM, 50, false)); },
    () => {
      let g, tf, tv, L; do { g = ri(25, 60) * 100; tf = ri(16, 40) * 50; tv = ri(12, 40) * 50; L = g - g / 10 - tf - tv; } while (L === 0 || Math.abs(L) > 1500);
      return kwMcq(`Net salary ${kwRM(g)}. Save 10%, fixed expenses ${kwRM(tf)}, variable ${kwRM(tv)}. What is the surplus (or deficit)?`, kwIkon('tabung'), kwOptsN(L, [g - tf - tv, L - g / 10, L + g / 10 + 100, -L], kwRM, 50, false));
    }
  ],
  matlamat: [
    () => { const m = pick([4, 5, 6, 8, 10, 12]), s = ri(5, 40) * 10, goal = s * m; return kwMcq(`Goal ${kwRM(goal)} in ${m} months. Monthly savings?`, kwBalang(kwRM(goal), `${m} months`, .3), kwOptsN(s, [goal * m, s * 2, s + 50, goal / (m + 2)].map(v => Math.round(v)), kwRM, 10)); },
    () => {
      if (Math.random() < .5) { const y = pick([2, 3, 4, 5]), s = ri(4, 30) * 25, goal = s * 12 * y; return kwMcq(`Goal ${kwRM(goal)} in ${y} years. Monthly savings?`, kwBalang(kwRM(goal), `${y} years`, .5), kwOptsN(s, [goal / y, s * 2, goal / (12 * y + 12), s + 25], kwRM, 25)); }
      const s = ri(2, 20) * 25, m = ri(4, 24), goal = s * m; return kwMcq(`Save ${kwRM(s)} a month for ${kwRM(goal)}. How many months?`, kwBalang(kwRM(goal), `${kwRM(s)} a month`, .6), kwOptsN(m, [m + 1, m - 1, m * 2, m + 12], kwBln, 1));
    },
    () => {
      if (Math.random() < .5) { let s, goal; do { s = ri(6, 30) * 20; goal = ri(10, 90) * 100; } while (goal % s === 0 || goal / s > 40 || goal / s < 3); const m = Math.ceil(goal / s); return kwMcq(`Save ${kwRM(s)} a month for ${kwRM(goal)}. Minimum period?`, kwBalang(kwRM(goal), `${kwRM(s)} a month`, .8), kwOptsN(m, [m - 1, m + 1, m + 2], kwBln, 1)); }
      const L = ri(6, 24) * 50, need = L + ri(1, 8) * 25, m = pick([6, 8, 10, 12]); return kwMcq(`Goal ${kwRM(need * m)} in ${m} months, surplus ${kwRM(L)} a month. What is the shortfall a month?`, kwBalang(kwRM(need * m), `${m} months`, .4), kwOptsN(need - L, [need, L, need + L, (need - L) * m], kwRM, 25));
    }
  ]
};
const CQT = { proses: 'Process & SMART', jenis: 'Income & expenses', aliran: 'Cash flow', matlamat: 'Savings & period' };
function kwCqMake(ty, level) {
  const L = Math.max(0, Math.min(2, level | 0)), fns = CQGEN[ty] || CQGEN.proses;
  // aras lebih tinggi kadang-kadang mengulang soalan aras lebih rendah supaya pelbagai
  const k = L === 0 ? 0 : Math.random() < .7 ? L : L - 1;
  return fns[k]();
}
function gq(level) {
  const pool = level === 0 ? ['proses', 'jenis', 'aliran', 'aliran', 'matlamat'] : Object.keys(CQT);
  return kwCqMake(pick(pool), level);
}
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return kwCqMake(pick(pool.length ? pool : Object.keys(CQT)), level);
}
