'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py percukaian; jangan sunting dengan tangan. */
/* =================== PERCUKAIAN · SOALAN BAB 4 (Tingkatan 5) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Semua nama global berawalan "ck" / "CK".

/* =================== pembantu =================== */
const ckRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const ckRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
const ckR2 = v => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? 0 : r; };
const ckN = v => { const r = ckR2(v), s = Number.isInteger(r) ? String(r) : r.toFixed(2); const [a, b] = s.split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (b ? '.' + b : ''); };
const ckRM = v => 'RM' + ckN(v);
const CKNAMA = ['Mr Kamal', 'Mrs Lina', 'Mr Ravi', 'Ms Mei Ling', 'Mrs Aisyah', 'Mr Daniel', 'Ms Nurul', 'Mr Ah Kow', 'Mrs Devi', 'Mr Faiz'];
// kadar cukai pendapatan (jadual buku teks): [bawah, atas, kadar %, cukai terkumpul pada bawah]
const CKBAND = [[0, 5000, 0, 0], [5000, 20000, 1, 0], [20000, 35000, 3, 150], [35000, 50000, 8, 600], [50000, 70000, 14, 1800], [70000, 100000, 21, 4600]];
const ckBand = ci => CKBAND.find(b => ci <= b[1]);
const ckTax = ci => { const b = ckBand(ci); return ckR2(b[3] + (ci - b[0]) * b[2] / 100); };
const ckTaxWork = ci => {
  const b = ckBand(ci);
  if (b[2] === 0) return [`Chargeable income ${ckRM(ci)} ≤ RM5 000, rate 0%: tax = RM0`];
  return [`${ckRM(ci)} lies in the range ${ckRM(b[0] + 1)} – ${ckRM(b[1])} (rate ${b[2]}%)`, `Tax on the first ${ckRM(b[0])} = ${ckRM(b[3])}`,
    `Balance ${ckN(ci)} − ${ckN(b[0])} = ${ckN(ci - b[0])} × ${b[2]}% = ${ckRM((ci - b[0]) * b[2] / 100)}`, `Tax = ${ckN(b[3])} + ${ckN((ci - b[0]) * b[2] / 100)} = ${ckRM(ckTax(ci))}`];
};
// rajah jadual kadar cukai
const ckTxt = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" style="fill:var(--${c || 'tx'})" font-size="${s || 15}" font-weight="700" font-family="Inter, sans-serif" text-anchor="${a || 'start'}" dominant-baseline="central">${t}</text>`;
function ckJadualFig() {
  let s = `<rect x="2" y="2" width="456" height="246" rx="12" style="fill:var(--sf);stroke:var(--bd)" stroke-width="2"/>`;
  s += ckTxt(16, 22, 'Chargeable income (RM)', 'tr', 14) + ckTxt(250, 22, 'Rate', 'tr', 14) + ckTxt(330, 22, 'Cumulative tax', 'tr', 14);
  CKBAND.forEach((b, i) => { const y = 54 + i * 32; s += `<line x1="10" y1="${y - 16}" x2="450" y2="${y - 16}" style="stroke:var(--bd)" stroke-width="1"/>` + ckTxt(16, y, `${ckN(b[0] === 0 ? 0 : b[0] + 1)} – ${ckN(b[1])}`, 'tx', 15) + ckTxt(250, y, b[2] + '%', 'am', 15) + ckTxt(330, y, `First ${ckN(b[1])}: ${ckN(ckTax(b[1]))}`, 'mu', 13); });
  return `<svg viewBox="0 0 460 250" style="max-width:460px;width:100%" role="img" aria-label="Income tax rate table">${s}</svg>`;
}
// cukai jalan Semenanjung, kereta persendirian individu
const CKJALAN = [[0, 1000, 20, 0], [1000, 1200, 55, 0], [1200, 1400, 70, 0], [1400, 1600, 90, 0], [1600, 1800, 200, 0.4], [1800, 2000, 280, 0.5], [2000, 2500, 380, 1], [2500, 3000, 880, 2.5]];
const ckJ = cc => CKJALAN.find(b => cc <= b[1]);
const ckJalan = cc => { const b = ckJ(cc); return ckR2(b[2] + (b[3] ? (cc - b[0]) * b[3] : 0)); };
function ckJalanFig() {
  let s = `<rect x="2" y="2" width="456" height="290" rx="12" style="fill:var(--sf);stroke:var(--bd)" stroke-width="2"/>`;
  s += ckTxt(16, 22, 'Engine capacity (cc)', 'pk', 14) + ckTxt(180, 22, 'Base rate', 'pk', 14) + ckTxt(285, 22, 'Progressive rate', 'pk', 14);
  CKJALAN.forEach((b, i) => { const y = 52 + i * 30; s += `<line x1="10" y1="${y - 15}" x2="450" y2="${y - 15}" style="stroke:var(--bd)" stroke-width="1"/>` + ckTxt(16, y, b[0] === 0 ? '≤ 1 000' : `${ckN(b[0] + 1)} – ${ckN(b[1])}`, 'tx', 15) + ckTxt(180, y, ckRM(b[2]), 'am', 15) + ckTxt(285, y, b[3] ? `+${ckRM(b[3])} / cc > ${ckN(b[0])}` : '–', 'mu', 13); });
  return `<svg viewBox="0 0 460 294" style="max-width:460px;width:100%" role="img" aria-label="Road tax rate table">${s}</svg>`;
}
const ckJWork = cc => { const b = ckJ(cc); return b[3] ? [`${ckN(cc)} cc lies in the range ${ckN(b[0] + 1)} – ${ckN(b[1])} cc: base rate ${ckRM(b[2])}`, `Excess = ${ckN(cc)} − ${ckN(b[0])} = ${cc - b[0]} cc × ${ckRM(b[3])} = ${ckRM((cc - b[0]) * b[3])}`, `Road tax = ${ckN(b[2])} + ${ckN((cc - b[0]) * b[3])} = ${ckRM(ckJalan(cc))}`] : [`${ckN(cc)} cc lies in the range ${b[0] === 0 ? '≤ 1 000' : ckN(b[0] + 1) + ' – ' + ckN(b[1])} cc`, `Road tax = base rate = ${ckRM(b[2])}`]; };

/* ---------- 4.1.1 data ---------- */
const CKAG = [
  ['income tax', 'LHDNM', 'the annual income of an engineer'],
  ['road tax', 'JPJ', 'renewing a motorcycle licence'],
  ['property assessment tax', 'PBT', 'a terrace house owned in a municipal council area'],
  ['quit rent', 'Land Office', 'a plot of orchard land owned'],
  ['sales tax', 'JKDM', 'a refrigerator bought at an electrical shop'],
  ['service tax', 'JKDM', 'a meal bill at an air-conditioned restaurant'],
  ['real property gains tax', 'LHDNM', 'the profit from selling a house'],
  ['import duty', 'JKDM', 'a car brought in from overseas'],
  ['tourism tax', 'Federal Government (through hotel operators)', 'foreign tourists staying at a hotel']
];
const CKAGN = { LHDNM: 'Inland Revenue Board of Malaysia (IRBM)', JKDM: 'Royal Malaysian Customs Department (RMCD)', JPJ: 'Road Transport Department (JPJ)', PBT: 'Local Authority (PBT)', 'Land Office': 'Land and Mines Office / District Land Office' };
const CKTUJ = [
  ['build schools and hospitals', 'development of public facilities'],
  ['pay the salaries of civil servants', 'meeting the expenses of administering the country'],
  ['raise the tax on cigarettes', 'controlling the use of unhealthy goods'],
  ['give subsidies to farmers', 'redistributing income'],
  ['build roads and bridges', 'infrastructure development'],
  ['impose high import duties on foreign goods', 'protecting local industries'],
  ['finance the police and armed forces', 'maintaining national security']
];

/* =================== QV: cara tanya =================== */
const QV = {
  agensi: [
    d => ({ q: `Which agency collects ${d.cukai}?` }),
    d => ({ q: `Name the government agency responsible for collecting ${d.cukai}.` }),
    d => ({ q: `${d.nama} has to pay tax for ${d.sit}. State the type of tax and the agency that collects it.`, ans: `${d.cukai}; ${d.ag}` }),
    d => ({ q: `${d.nama} says that ${d.cukai} is paid to ${d.wrong}. Is that correct?`, ans: `Not correct. ${vcap(d.cukai)} is collected by ${d.ag}.` })
  ],
  jenis: [
    d => ({ q: `State the type of tax imposed on ${d.sit}.` }),
    d => ({ q: `${d.nama} pays tax for ${d.sit}. What type of tax is it?` }),
    d => ({ q: `Identify the tax involved in the following situation: ${d.sit}.` })
  ],
  tujuan: [
    d => ({ q: `The government uses tax revenue to ${d.a}. State the purpose of taxation shown.` }),
    d => ({ q: `What is the purpose of taxation in the following government action: ${d.a}?` }),
    d => ({ q: `The government action to ${d.a} shows one of the purposes of taxation. Explain the purpose.` })
  ],
  setahun: [
    d => ({ q: d.q }),
    d => ({ q: d.q.replace('Calculate', 'Find') }),
    d => ({ q: d.q.replace('Calculate', 'What is') .replace(/\.$/, '?') })
  ],
  bercukai: [
    d => ({ q: `The annual income of ${d.nama} is ${ckRM(d.inc)}. The following tax reliefs are claimed: ${d.list}. Calculate the chargeable income.` }),
    d => ({ q: `${d.nama} earns ${ckRM(d.inc)} a year. The eligible reliefs claimed: ${d.list}. Find the chargeable income.` }),
    d => ({ q: `Given a total annual income of ${ckRM(d.inc)} and tax reliefs of ${d.list}. Determine the chargeable income.` }),
    d => { const N = vnama(); return Object.assign({ q: `The annual income of ${d.nama} is ${ckRM(d.inc)} with reliefs of ${d.list}. ${N} says the chargeable income is ${ckRM(d.wrong)}. Is ${N} correct?` }, salah(N, ckRM(d.ci), `${N} did not subtract all the reliefs.`)); }
  ],
  cukai: [
    d => ({ q: `The chargeable income of ${d.nama} is ${ckRM(d.ci)}. Based on the tax rate table below, calculate the income tax (before rebate).` }),
    d => ({ q: `Use the tax rate table below. Find the income tax for a chargeable income of ${ckRM(d.ci)}.` }),
    d => ({ q: `What is the income tax (before rebate) for a chargeable income of ${ckRM(d.ci)}? Use the table below.` })
  ],
  rebat: [
    d => ({ q: `The chargeable income of ${d.nama} is ${ckRM(d.ci)}. ${d.rb} Based on the table below, calculate the income tax payable.` }),
    d => ({ q: `${d.nama} has a chargeable income of ${ckRM(d.ci)}. ${d.rb} Find the income tax payable. Use the table below.` }),
    d => ({ q: `Given a chargeable income of ${ckRM(d.ci)}. ${d.rb} Determine the income tax payable based on the table below.` })
  ],
  penuh: [
    d => ({ q: `The annual income of ${d.nama} is ${ckRM(d.inc)}. Reliefs: ${d.list}. ${d.rb} Calculate the income tax payable. Use the table below.` }),
    d => ({ q: `${d.nama} earns ${ckRM(d.inc)} a year and claims reliefs of ${d.list}. ${d.rb} Based on the table below, find the income tax payable.` }),
    d => ({ q: `Given an annual income of ${ckRM(d.inc)} and reliefs of ${d.list}. ${d.rb} Determine the tax payable using the table below.` })
  ],
  pcb: [
    d => ({ q: d.q }),
    d => ({ q: d.q.replace(/Does (.+?) need to/, 'Determine whether $1 needs to').replace(/\? /, '. ') })
  ],
  jalan: [
    d => ({ q: `The engine capacity of ${d.nama}'s car is ${ckN(d.cc)} cc (Peninsular Malaysia, private car). Based on the table below, calculate the road tax per year.` }),
    d => ({ q: `Use the table below. Find the road tax for a private car with an engine capacity of ${ckN(d.cc)} cc in Peninsular Malaysia.` }),
    d => ({ q: `${d.nama} wants to renew the road tax of a car with an engine capacity of ${ckN(d.cc)} cc. What is the road tax payable? Use the table below.` })
  ],
  sst: [
    d => ({ q: `${d.nama} buys ${d.item} priced at ${ckRM(d.p)}. ${vcap(d.jen)} of ${d.r}% is charged. Calculate the total payment.` }),
    d => ({ q: `The price of ${d.item} is ${ckRM(d.p)} before ${d.jen} of ${d.r}%. Find the total amount to be paid.` }),
    d => ({ q: `${vcap(d.jen)} of ${d.r}% is charged on ${d.item} priced at ${ckRM(d.p)}. What are the tax and the total payment?`, ans: `Tax ${ckRM(d.t)}; total ${ckRM(d.tot)}` })
  ],
  tanah: [
    d => ({ q: `The area of the land owned by ${d.nama} is ${ckN(d.L)} m². The quit rent rate is ${d.k} sen per m². Calculate the quit rent per year.` }),
    d => ({ q: `A plot of land with an area of ${ckN(d.L)} m² is charged a quit rent of ${d.k} sen per m². Find the quit rent payable.` }),
    d => ({ q: `What is the quit rent for land with an area of ${ckN(d.L)} m² if the rate is ${d.k} sen per m²?` })
  ],
  pintu: [
    d => ({ q: `The annual value of ${d.nama}'s house is ${ckRM(d.nt)}. The assessment tax rate is ${d.r}%. Calculate the property assessment tax per year and the payment for every half year.` }),
    d => ({ q: `A local authority charges a property assessment tax of ${d.r}% on the annual value of a shop, ${ckRM(d.nt)}. Find the property assessment tax per year and the payment for each instalment (twice a year).` }),
    d => ({ q: `A house has an annual value of ${ckRM(d.nt)}. If the assessment tax rate is ${d.r}%, what is the property assessment tax per year and the payment for every half year?` })
  ],
  gabung: [
    d => ({ q: d.q }),
    d => ({ q: d.q.replace('Calculate', 'Find') })
  ]
};

/* =================== penjana teras =================== */
const CK = {};
CK.agensi = r => {
  const a = r.p(CKAG.filter(x => CKAGN[x[1]]));
  const wrong = r.p(Object.keys(CKAGN).filter(k => k !== a[1]));
  return GEN_LQ('agensi', { cukai: a[0], ag: CKAGN[a[1]], sit: a[2], nama: r.p(CKNAMA), wrong: CKAGN[wrong], ans: CKAGN[a[1]], work: [`${vcap(a[0])} is collected by ${CKAGN[a[1]]}.`] });
};
CK.jenis = r => {
  const a = r.p(CKAG);
  return GEN_LQ('jenis', { sit: a[2], nama: r.p(CKNAMA), ans: vcap(a[0]), work: [`The situation “${a[2]}” involves ${a[0]}.`] });
};
CK.tujuan = r => {
  const a = r.p(CKTUJ);
  return GEN_LQ('tujuan', { a: a[0], ans: vcap(a[1]), work: [`Tax revenue is used for ${a[1]}.`] });
};
// 4.1.1 sederhana: jumlah cukai setahun (pintu + tanah)
CK.setahun = r => {
  const nama = r.p(CKNAMA), h = r.i(3, 12) * 50, L = r.i(4, 20) * 25, k = r.p([20, 25, 30, 35, 40]);
  const tp = ckR2(h * 2), tt = ckR2(L * k / 100), tot = ckR2(tp + tt);
  const q = `${nama} pays a property assessment tax of ${ckRM(h)} every half year and a quit rent for land with an area of ${ckN(L)} m² at a rate of ${k} sen per m². Calculate the total property tax paid per year.`;
  return GEN_LQ('setahun', { q, ans: ckRM(tot), work: [`Property assessment tax per year = ${ckN(h)} × 2 = ${ckRM(tp)} (local authority)`, `Quit rent = ${ckN(L)} × RM${(k / 100).toFixed(2)} = ${ckRM(tt)} (Land Office)`, `Total = ${ckN(tp)} + ${ckN(tt)} = ${ckRM(tot)}`] });
};
// 4.1.1 sukar: barang berbilang cukai
CK.belanja = r => {
  const nama = r.p(CKNAMA), p1 = r.i(6, 40) * 10, p2 = r.i(4, 30) * 5, cc = r.p([998, 1197, 1298, 1496]);
  const t1 = ckR2(p1 * 0.1), t2 = ckR2(p2 * 0.06), tj = ckJalan(cc), tot = ckR2(t1 + t2 + tj);
  const q = `In a month, ${nama} buys a television priced at ${ckRM(p1)} (sales tax 10%), eats at a restaurant with a bill of ${ckRM(p2)} (service tax 6%) and renews the road tax of a ${ckN(cc)} cc car (${ckRM(tj)}). Calculate the total tax paid and state the agency that collects each tax.`;
  return GEN_LQ('gabung', { q, ans: `${ckRM(tot)}; RMCD (sales & service tax), JPJ (road tax)`, work: [`Sales tax = ${ckN(p1)} × 10% = ${ckRM(t1)}`, `Service tax = ${ckN(p2)} × 6% = ${ckRM(t2)}`, `Road tax = ${ckRM(tj)}`, `Total = ${ckN(t1)} + ${ckN(t2)} + ${ckN(tj)} = ${ckRM(tot)}`] });
};
// pelepasan
const ckRelief = r => {
  const L = [['individual', 9000]];
  const opt = shuffleCK(r, [['EPF', r.i(2, 4) * 1000], ['lifestyle', r.p([1500, 2000, 2500])], ['life insurance', r.p([1500, 2000, 3000])], ["parents' medical expenses", r.p([1000, 2000, 3000])], ['education', r.p([2000, 3000, 4000])], ['spouse', 4000]]).slice(0, r.i(2, 3));
  return L.concat(opt);
};
function shuffleCK(r, a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r.i(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const ckList = L => L.map(x => `${x[0]} ${ckRM(x[1])}`).join(', ');
CK.bercukai = r => {
  const L = ckRelief(r), tr = L.reduce((s, x) => s + x[1], 0), inc = r.i(30, 110) * 1000 + r.p([0, 500]), ci = inc - tr;
  return GEN_LQ('bercukai', { nama: r.p(CKNAMA), inc, list: ckList(L), ci, wrong: inc - 9000 === ci ? inc : inc - 9000, ans: ckRM(ci), work: [`Total relief = ${L.map(x => ckN(x[1])).join(' + ')} = ${ckRM(tr)}`, `Chargeable income = ${ckN(inc)} − ${ckN(tr)} = ${ckRM(ci)}`] });
};
CK.cukai = r => {
  const ci = r.i(12, 99) * 1000 + r.p([0, 250, 500]);
  return GEN_LQ('cukai', { nama: r.p(CKNAMA), ci, ans: ckRM(ckTax(ci)), work: ckTaxWork(ci) }, { fig: ckJadualFig() });
};
const ckRebat = (r, ci) => {
  const z = r.p([0, 0, 100, 200, 300]);
  const ind = ci <= 35000 ? 400 : 0;
  const rb = `The taxpayer is eligible for an individual rebate of RM400 if the chargeable income does not exceed RM35 000${z ? ` and has paid zakat of ${ckRM(z)}` : ''}.`;
  return { z, ind, rb };
};
const ckRebatWork = (t, R) => {
  const tot = R.ind + R.z, pay = Math.max(0, ckR2(t - tot));
  const w = [R.ind ? 'Chargeable income ≤ RM35 000: eligible for individual rebate of RM400' : 'Chargeable income > RM35 000: not eligible for individual rebate'];
  if (R.z) w.push(`Zakat rebate = ${ckRM(R.z)}`);
  w.push(tot ? `Tax payable = ${ckN(t)} − ${ckN(tot)}${t - tot < 0 ? ' < 0, so RM0' : ` = ${ckRM(pay)}`}` : `Tax payable = ${ckRM(pay)}`);
  return { pay, w };
};
CK.rebat = r => {
  const ci = r.i(18, 60) * 1000 + r.p([0, 500]), t = ckTax(ci), R = ckRebat(r, ci), o = ckRebatWork(t, R);
  return GEN_LQ('rebat', { nama: r.p(CKNAMA), ci, rb: R.rb, ans: ckRM(o.pay), work: ckTaxWork(ci).concat(o.w) }, { fig: ckJadualFig() });
};
CK.penuh = r => {
  const L = ckRelief(r), tr = L.reduce((s, x) => s + x[1], 0), inc = r.i(36, 100) * 1000, ci = inc - tr, t = ckTax(ci), R = ckRebat(r, ci), o = ckRebatWork(t, R);
  return GEN_LQ('penuh', { nama: r.p(CKNAMA), inc, list: ckList(L), rb: R.rb, ans: ckRM(o.pay), work: [`Chargeable income = ${ckN(inc)} − ${ckN(tr)} = ${ckRM(ci)}`].concat(ckTaxWork(ci), o.w) }, { fig: ckJadualFig() });
};
CK.pcb = r => {
  const L = ckRelief(r), tr = L.reduce((s, x) => s + x[1], 0), inc = r.i(60, 100) * 1000, ci = inc - tr, t = ckTax(ci), m = r.i(Math.max(1, Math.round(t / 12 / 10) - 8), Math.round(t / 12 / 10) + 8) * 10;
  const paid = m * 12, diff = ckR2(paid - t), nama = r.p(CKNAMA);
  const q = `The annual income of ${nama} is ${ckRM(inc)} with reliefs of ${ckList(L)}. The employer deducts a monthly tax deduction (PCB) of ${ckRM(m)} a month. Does ${nama} need to pay the balance of tax or receive a refund? Calculate the amount. Use the table below.`;
  const ans = diff === 0 ? 'No balance and no refund' : diff > 0 ? `Receives a refund of ${ckRM(diff)}` : `Needs to pay a balance of ${ckRM(-diff)}`;
  return GEN_LQ('pcb', { q, ans, work: [`Chargeable income = ${ckN(inc)} − ${ckN(tr)} = ${ckRM(ci)}`].concat(ckTaxWork(ci), [`Total PCB = ${ckN(m)} × 12 = ${ckRM(paid)}`, `${ckN(paid)} − ${ckN(t)} = ${diff < 0 ? '−' + ckN(-diff) : ckN(diff)} → ${ans}`]) }, { fig: ckJadualFig() });
};
// 4.1.4
const CKCC_A = [998, 1197, 1298, 1332, 1396, 1496, 1598];
CK.jalan = (r, hard) => {
  const cc = hard ? r.i(1601, 2500) : r.p(CKCC_A);
  return GEN_LQ('jalan', { nama: r.p(CKNAMA), cc, ans: ckRM(ckJalan(cc)), work: ckJWork(cc) }, { fig: ckJalanFig() });
};
const CKITEM = [['a pair of shoes', 'sales tax', 10], ['a washing machine', 'sales tax', 10], ['a smartphone', 'sales tax', 5], ['a furniture set', 'sales tax', 10], ['a restaurant meal bill', 'service tax', 6], ['a hotel accommodation bill', 'service tax', 6], ['a monthly phone bill', 'service tax', 6], ['a car service bill', 'service tax', 6]];
CK.sst = r => {
  const it = r.p(CKITEM), p = r.i(8, 300) * 5, t = ckR2(p * it[2] / 100), tot = ckR2(p + t);
  return GEN_LQ('sst', { nama: r.p(CKNAMA), item: it[0], jen: it[1], r: it[2], p, t, tot, ans: ckRM(tot), work: [`${vcap(it[1])} = ${ckN(p)} × ${it[2]}% = ${ckRM(t)}`, `Total payment = ${ckN(p)} + ${ckN(t)} = ${ckRM(tot)}`] });
};
CK.tanah = r => {
  const L = r.i(8, 80) * 25, k = r.p([15, 20, 25, 30, 35, 40, 45, 50]), t = ckR2(L * k / 100);
  return GEN_LQ('tanah', { nama: r.p(CKNAMA), L, k, ans: ckRM(t), work: [`${k} sen = RM${(k / 100).toFixed(2)}`, `Quit rent = ${ckN(L)} × ${(k / 100).toFixed(2)} = ${ckRM(t)}`] });
};
CK.pintu = r => {
  const nt = r.i(12, 60) * 1000, rr = r.p([4, 5, 6, 7, 8, 10]), t = ckR2(nt * rr / 100), h = ckR2(t / 2);
  return GEN_LQ('pintu', { nama: r.p(CKNAMA), nt, r: rr, ans: `${ckRM(t)} per year; ${ckRM(h)} every half year`, work: [`Property assessment tax = ${ckN(nt)} × ${rr}% = ${ckRM(t)} per year`, `Every half year = ${ckN(t)} ÷ 2 = ${ckRM(h)}`] });
};
CK.gabung4 = (r, i) => {
  const nama = r.p(CKNAMA), kind = (i == null ? r.i(0, 2) : i) % 3;
  if (kind === 0) {
    const p = r.i(10, 40) * 5, n = r.i(2, 6), tot = p * n, t = ckR2(tot * 0.06);
    return GEN_LQ('gabung', { q: `${nama} treats ${n} friends at a restaurant. The price of each meal is ${ckRM(p)}. A service tax of 6% is charged on the bill. If the bill is shared equally by ${n + 1} people, calculate the payment for each person.`, ans: ckRM(ckR2((tot + t) / (n + 1))), work: [`Bill = ${ckN(p)} × ${n} = ${ckRM(tot)}`, `Service tax = ${ckN(tot)} × 6% = ${ckRM(t)}`, `Total = ${ckRM(tot + t)}`, `Each person = ${ckN(tot + t)} ÷ ${n + 1} = ${ckRM((tot + t) / (n + 1))}`] });
  }
  if (kind === 1) {
    const a = r.i(1601, 1999), b = r.p(CKCC_A), ta = ckJalan(a), tb = ckJalan(b);
    return GEN_LQ('gabung', { q: `${nama} has two private cars in Peninsular Malaysia with engine capacities of ${ckN(a)} cc and ${ckN(b)} cc. Calculate the total road tax per year for both cars. Use the table below.`, ans: ckRM(ckR2(ta + tb)), work: ckJWork(a).concat(ckJWork(b), [`Total = ${ckN(ta)} + ${ckN(tb)} = ${ckRM(ta + tb)}`]) }, { fig: ckJalanFig() });
  }
  const nt = r.i(15, 40) * 1000, rr = r.p([5, 6, 8]), L = r.i(8, 24) * 25, k = r.p([25, 30, 40]), tp = ckR2(nt * rr / 100), tt = ckR2(L * k / 100);
  return GEN_LQ('gabung', { q: `The house of ${nama} has an annual value of ${ckRM(nt)} with an assessment tax rate of ${rr}%. The land has an area of ${ckN(L)} m² and is charged a quit rent of ${k} sen per m². Calculate the total property tax per year and state to whom each tax is paid.`, ans: `${ckRM(tp + tt)} (assessment tax to the local authority, quit rent to the Land Office)`, work: [`Property assessment tax = ${ckN(nt)} × ${rr}% = ${ckRM(tp)}`, `Quit rent = ${ckN(L)} × ${(k / 100).toFixed(2)} = ${ckRM(tt)}`, `Total = ${ckRM(tp + tt)}`] });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '4.1.1': { m: [() => CK.agensi(ckRG), () => CK.jenis(ckRG), () => CK.tujuan(ckRG)], s: [() => CK.setahun(ckRG)], k: [() => CK.belanja(ckRG)] },
  '4.1.3': { m: [() => CK.bercukai(ckRG), () => CK.cukai(ckRG), () => CK.rebat(ckRG)], s: [() => CK.penuh(ckRG)], k: [() => CK.pcb(ckRG)] },
  '4.1.4': { m: [() => CK.jalan(ckRG), () => CK.sst(ckRG), () => CK.tanah(ckRG)], s: [() => CK.pintu(ckRG), () => CK.jalan(ckRG, true)], k: [() => CK.gabung4(ckRG)] }
};

/* =================== WG + WSPLAN =================== */
const WG = {
  agensi: () => CK.agensi(ckRW), jenis: () => CK.jenis(ckRW), tujuan: () => CK.tujuan(ckRW), setahun: () => CK.setahun(ckRW), belanja: () => CK.belanja(ckRW),
  bercukai: () => CK.bercukai(ckRW), cukai: () => CK.cukai(ckRW), rebat: () => CK.rebat(ckRW), penuh: () => CK.penuh(ckRW), pcb: () => CK.pcb(ckRW),
  jalan: () => CK.jalan(ckRW), sst: () => CK.sst(ckRW), tanah: () => CK.tanah(ckRW), pintu: () => CK.pintu(ckRW), jalanP: () => CK.jalan(ckRW, true), gabung4: i => CK.gabung4(ckRW, i)
};
const WSPLAN = {
  '4.1.1': [['m', 'agensi', 6], ['m', 'jenis', 6], ['m', 'tujuan', 6], ['s', 'setahun', 9], ['k', 'belanja', 3]],
  '4.1.3': [['m', 'bercukai', 6], ['m', 'cukai', 6], ['m', 'rebat', 6], ['s', 'penuh', 9], ['k', 'pcb', 3]],
  '4.1.4': [['m', 'jalan', 6], ['m', 'sst', 6], ['m', 'tanah', 6], ['s', 'pintu', 5], ['s', 'jalanP', 4], ['k', 'gabung4', 3]]
};

/* =================== GAMES: pilih jawapan =================== */
function ckOpts(ans, cands) {
  const seen = new Set([ans]), w = [];
  for (const c of shuffle(cands)) { if (c == null || seen.has(c) || /NaN|undefined/.test(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const ckMoneyOpts = (v, alts) => { const c = alts.map(ckR2).filter(x => x > 0 && x !== ckR2(v)); for (let k = 1; c.length < 6; k++) c.push(ckR2(v + k * 10)); return ckOpts(ckRM(v), c.map(ckRM)); };
const ckMcq = (q, o, fig) => ({ type: 'mcq', q, fig: fig || '', opts: o.opts, c: o.c });
const CQGEN = {
  agensi: () => { const a = pick(CKAG.filter(x => CKAGN[x[1]])); const A = { LHDNM: 'IRBM', JKDM: 'RMCD', JPJ: 'JPJ', PBT: 'Local Authority (PBT)', 'Land Office': 'Land Office' }; return ckMcq(`The agency that collects ${a[0]} is`, ckOpts(A[a[1]], Object.values(A))); },
  pendapatan: L => {
    if (L === 0) { const inc = ri(30, 90) * 1000, rel = ri(12, 25) * 500; return ckMcq(`Annual income ${ckRM(inc)}, total relief ${ckRM(rel)}. The chargeable income is`, ckMoneyOpts(inc - rel, [inc + rel, inc - 9000, rel, inc - rel - 1000])); }
    const ci = ri(21, 69) * 1000, t = ckTax(ci), b = ckBand(ci);
    return ckMcq(`The tax for a chargeable income of ${ckRM(ci)} is (refer to the table)`, ckMoneyOpts(t, [ci * b[2] / 100, b[3], t + 400, (ci - b[0]) * b[2] / 100, t - 400]), ckJadualFig());
  },
  jalan: L => { const cc = L === 0 ? pick(CKCC_A) : ri(1601, 1999); const v = ckJalan(cc), b = ckJ(cc); return ckMcq(`The road tax for a ${ckN(cc)} cc private car (Peninsular) is (refer to the table)`, ckMoneyOpts(v, [b[3] ? cc * b[3] : b[2] + 35, b[2], v + 20, b[3] ? b[2] + (cc - b[0]) : 90, 55, 70, 20].filter(x => x !== v)), ckJalanFig()); },
  sst: () => { const it = pick(CKITEM), p = ri(8, 120) * 5, t = ckR2(p * it[2] / 100); return ckMcq(`${vcap(it[0])} priced at ${ckRM(p)} is charged ${it[1]} of ${it[2]}%. The total payment is`, ckMoneyOpts(p + t, [t, p + p * 0.1, p - t, p + it[2]])); }
};
const CQT = { agensi: 'Tax-collecting agency', pendapatan: 'Income tax', jalan: 'Road tax', sst: 'Sales & service tax' };
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](Math.max(0, Math.min(2, level | 0)));
}
function gq(level) {
  const pool = level === 0 ? ['agensi', 'agensi', 'sst', 'pendapatan', 'jalan'] : Object.keys(CQT);
  return CQGEN[pick(pool)](level | 0);
}
