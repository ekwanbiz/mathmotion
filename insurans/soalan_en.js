'use strict';
/* ENGLISH (DLP): dijana daripada soalan.js oleh alat/en/soalan_en.py insurans; jangan sunting dengan tangan. */
/* =================== INSURANS · SOALAN BAB 3 (Tingkatan 5) =================== */
// QV: cara tanya · GEN: Latihan Kelas · WG/WSPLAN: bank Lembaran Kerja · gq: Cabaran 60 Saat · CQT/cq: game kelas
// Semua nama global berawalan "is" / "IS".

/* =================== pembantu =================== */
const isRG = { i: (a, b) => ri(a, b), p: a => pick(a) };
const isRW = { i: (a, b) => wri(a, b), p: a => wpick(a) };
const isR2 = v => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? 0 : r; };
// nombor: pemisah ribu = ruang tak putus (gaya buku teks KSSM: RM150 000)
const isN = v => { const r = isR2(v), s = Number.isInteger(r) ? String(r) : r.toFixed(2); const [a, b] = s.split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (b ? '.' + b : ''); };
const isRM = v => 'RM' + isN(v);
const isRM2 = v => 'RM' + (() => { const r = isR2(v), [a, b] = r.toFixed(2).split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + '.' + b; })();
const ISNAMA = ['Mr Kamal', 'Mrs Lina', 'Mr Ravi', 'Ms Mei Ling', 'Mrs Aisyah', 'Mr Daniel', 'Ms Nurul', 'Mr Ah Kow', 'Mrs Devi', 'Mr Faiz', 'Mrs Rosnah', 'Mr Jason'];
const isTxt = (x, y, t, c, s, a) => `<text x="${x}" y="${y}" style="fill:var(--${c || 'tx'})" font-size="${s || 15}" font-weight="700" font-family="Inter, sans-serif" text-anchor="${a || 'start'}" dominant-baseline="central">${t}</text>`;
function isShuf(r, a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r.i(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- 3.1.1 data ---------- */
const ISTILAH = [
  ['premium', 'payment made by the policyholder to the insurance company to obtain protection'],
  ['policy', 'written contract between the policyholder and the insurance company'],
  ['policyholder', 'individual or organisation that buys an insurance policy'],
  ['insurer', 'insurance company that bears the risk and pays compensation'],
  ['claim', 'formal request by the policyholder to the insurance company for compensation'],
  ['compensation', 'payment by the insurance company to the policyholder when a covered loss occurs'],
  ['face value', 'amount of protection stated in a life insurance policy'],
  ['beneficiary', 'person named to receive the life insurance payment when the policyholder dies'],
  ['risk', 'chance of a loss occurring'],
  ['deductible', 'amount of loss that the policyholder must bear before the insurance company pays']
];
// [situasi, jenis insurans, hayat/am]
const ISJENIS = [
  ['protect the family from loss of income if the policyholder dies within a certain period', 'term life insurance', 'hayat'],
  ['save money and get life protection with a return at the end of a certain period', 'life insurance (endowment)', 'hayat'],
  ['protect a house from losses due to fire', 'fire insurance', 'am'],
  ['cover the cost of treatment in hospital', 'medical and health insurance', 'am'],
  ['protect against lost baggage and flight cancellation while travelling', 'travel insurance', 'am'],
  ["cover damage to other people's vehicles due to road accidents", 'motor insurance', 'am'],
  ['give compensation if the policyholder is injured or disabled due to an accident', 'personal accident insurance', 'am'],
  ["protect one's own vehicle against theft", 'motor insurance', 'am']
];
const ISPOL = ['third party', 'third party, fire and theft', 'comprehensive'];
// [kejadian, perlindungan minimum diperlukan: 0 pihak ketiga, 1 PKKK, 2 komprehensif]
const ISKEJ = [
  ["another person's car hit by the policyholder", 0],
  ['injury to a pedestrian hit by the policyholder', 0],
  ["the policyholder's car being stolen", 1],
  ["the policyholder's car catching fire", 1],
  ["damage to the policyholder's car in an accident", 2],
  ["damage to the policyholder's car when it skidded on its own", 2]
];

/* ---------- 3.1.2 data ---------- */
// contoh jadual kadar premium tahunan insurans hayat per RM1 000 nilai muka
const ISUMUR = [20, 25, 30, 35, 40, 45];
const ISKADAR = {
  'male non-smoker': [1.18, 1.24, 1.33, 1.48, 1.76, 2.31],
  'male smoker': [1.54, 1.66, 1.81, 2.05, 2.53, 3.37],
  'female non-smoker': [0.98, 1.03, 1.10, 1.24, 1.47, 1.90],
  'female smoker': [1.18, 1.25, 1.35, 1.54, 1.86, 2.46]
};
function isKadarFig() {
  const K = Object.keys(ISKADAR), lab = ['M, non-smoker', 'M, smoker', 'F, non-smoker', 'F, smoker'];
  let s = `<rect x="2" y="2" width="456" height="262" rx="12" style="fill:var(--sf);stroke:var(--bd)" stroke-width="2"/>`;
  s += isTxt(230, 20, 'Annual premium rate per RM1 000 (RM)', 'tr', 14, 'middle') + isTxt(16, 46, 'Age', 'tr', 13);
  lab.forEach((l, j) => { s += isTxt(150 + j * 82, 46, l.split(', ')[0] === 'M' ? 'Male' : 'Female', 'mu', 12, 'middle') + isTxt(150 + j * 82, 62, l.split(', ')[1], 'mu', 11, 'middle'); });
  ISUMUR.forEach((u, i) => { const y = 92 + i * 29; s += `<line x1="10" y1="${y - 15}" x2="450" y2="${y - 15}" style="stroke:var(--bd)" stroke-width="1"/>` + isTxt(16, y, u + ' years', 'tx', 14); K.forEach((k, j) => { s += isTxt(150 + j * 82, y, ISKADAR[k][i].toFixed(2), 'am', 15, 'middle'); }); });
  return `<svg viewBox="0 0 460 266" style="max-width:460px;width:100%" role="img" aria-label="Life insurance premium rate table">${s}</svg>`;
}
// contoh jadual tarif motor Semenanjung Malaysia: [cc bawah, cc atas, komprehensif RM1 000 pertama, pihak ketiga]
const ISTARIF = [[0, 1400, 273.80, 120.60], [1401, 1650, 305.50, 135.00], [1651, 2200, 339.10, 151.20], [2201, 3050, 372.60, 167.40]];
const ISTAMBAH = 26;
const ISNCD = [25, 30, 38.33, 45, 55];
const isTarif = cc => ISTARIF.find(b => cc <= b[1]);
function isTarifFig() {
  let s = `<rect x="2" y="2" width="456" height="214" rx="12" style="fill:var(--sf);stroke:var(--bd)" stroke-width="2"/>`;
  s += isTxt(230, 20, 'Motor tariff (Peninsular Malaysia)', 'tr', 14, 'middle') + isTxt(16, 48, 'Engine capacity', 'tr', 13) + isTxt(240, 40, 'Comprehensive', 'tr', 13, 'middle') + isTxt(240, 56, '(first RM1 000)', 'mu', 11, 'middle') + isTxt(380, 48, 'Third party', 'tr', 13, 'middle');
  ISTARIF.forEach((b, i) => { const y = 88 + i * 28; s += `<line x1="10" y1="${y - 14}" x2="450" y2="${y - 14}" style="stroke:var(--bd)" stroke-width="1"/>` + isTxt(16, y, b[0] ? `${isN(b[0])} – ${isN(b[1])} cc` : `≤ ${isN(b[1])} cc`, 'tx', 14) + isTxt(240, y, isRM2(b[2]), 'am', 15, 'middle') + isTxt(380, y, isRM2(b[3]), 'am', 15, 'middle'); });
  s += isTxt(230, 196, 'Every subsequent RM1 000 (comprehensive): RM26.00', 'gr', 13, 'middle');
  return `<svg viewBox="0 0 460 218" style="max-width:460px;width:100%" role="img" aria-label="Motor insurance tariff table">${s}</svg>`;
}
const isAsas = (cc, nilai) => { const b = isTarif(cc); return isR2(b[2] + (nilai - 1000) / 1000 * ISTAMBAH); };
const isAsasWork = (cc, nilai) => { const b = isTarif(cc), n = (nilai - 1000) / 1000, t = isR2(n * ISTAMBAH); return [`First RM1 000 (${b[0] ? isN(b[0]) + ' – ' + isN(b[1]) : '≤ ' + isN(b[1])} cc): ${isRM2(b[2])}`, `Balance ${isRM(nilai - 1000)}: ${n} × RM26 = ${isRM2(t)}`, `Basic premium = ${isN(b[2])} + ${isN(t)} = ${isRM2(isAsas(cc, nilai))}`]; };

/* ---------- 3.1.3 rajah ---------- */
// bar: bahagian ditanggung pemegang polisi vs syarikat
function isBarFig(total, segs, title) {
  const H = 130 + segs.length * 20;
  let s = `<rect x="2" y="2" width="456" height="${H - 4}" rx="12" style="fill:var(--sf);stroke:var(--bd)" stroke-width="2"/>` + isTxt(230, 22, title, 'tx', 15, 'middle');
  let x = 20;
  segs.forEach(([v, lab, c]) => { const w = 420 * v / total; s += `<rect x="${x.toFixed(1)}" y="42" width="${w.toFixed(1)}" height="46" rx="6" style="fill:color-mix(in srgb,var(--${c}) 35%,transparent);stroke:var(--${c})" stroke-width="2"/>`; x += w; });
  segs.forEach(([v, lab, c], i) => { const y = 108 + i * 20; s += `<rect x="24" y="${y - 7}" width="14" height="14" rx="3" style="fill:var(--${c})"/>` + isTxt(46, y, lab, 'tx', 13); });
  return `<svg viewBox="0 0 460 ${H}" style="max-width:460px;width:100%" role="img" aria-label="${title}">${s}</svg>`;
}

/* =================== QV: cara tanya =================== */
const QV = {
  istilah: [
    d => ({ q: `What is the insurance term for “${d.mk}”?` }),
    d => ({ q: `State the suitable term: ${d.mk}.` }),
    d => ({ q: `In insurance, what is ${d.mk} known as?` }),
    d => ({ q: `Explain the meaning of ${d.ist} in insurance.`, ans: vcap(d.mk) })
  ],
  jenis: [
    d => ({ q: `${d.nama} wants to ${d.sit}. What type of insurance is suitable, and is it life insurance or general insurance?` }),
    d => ({ q: `State the suitable type of insurance to ${d.sit}. Classify it as life insurance or general insurance.` }),
    d => ({ q: `What type of insurance policy is used to ${d.sit}? Is it life insurance or general insurance?` })
  ],
  motor: [
    d => ({ q: `${d.nama} holds a ${d.pol} motor policy. Does the insurance company pay compensation for ${d.kej}?` }),
    d => ({ q: `${d.nama}'s motor insurance policy is a ${d.pol} policy. The following event occurs: ${d.kej}. Is this loss covered? Explain.` }),
    d => ({ q: `Does a ${d.pol} motor policy cover ${d.kej}?` }),
    d => ({ q: `Which motor policy is the cheapest but still covers ${d.kej}?`, ans: `${vcap(ISPOL[d.min])} policy` })
  ],
  pihak: [
    d => ({ q: d.q }),
    d => ({ q: d.q.replace('Identify', 'State') }),
    d => ({ q: d.q.replace('Identify', 'Determine') })
  ],
  kemalangan: [
    d => ({ q: d.q }),
    d => ({ q: d.q.replace('Calculate', 'Find') }),
    d => ({ q: d.q.replace('Calculate', 'What is').replace(/\.$/, '?') })
  ],
  hayat: [
    d => ({ q: `${d.nama} buys a life insurance policy with a face value of ${isRM(d.nm)}. The annual premium rate is ${isRM2(d.k)} per RM1 000. Calculate the annual premium.` }),
    d => ({ q: `The premium rate of a life policy is ${isRM2(d.k)} per RM1 000 of face value per year. Find the annual premium for a face value of ${isRM(d.nm)}.` }),
    d => ({ q: `What is the annual premium for a life policy with a face value of ${isRM(d.nm)} if the premium rate is ${isRM2(d.k)} per RM1 000?` }),
    d => { const N = vnama(); return Object.assign({ q: `A life policy with a face value of ${isRM(d.nm)} has a premium rate of ${isRM2(d.k)} per RM1 000. ${N} says the annual premium is ${isRM2(d.wrong)}. Is ${N} correct?` }, salah(N, isRM2(d.p), `${N} did not divide the face value by RM1 000 correctly.`)); }
  ],
  asas: [
    d => ({ q: `${d.nama}'s car (${isN(d.cc)} cc, Peninsular Malaysia) is insured under a comprehensive policy for ${isRM(d.nilai)}. Based on the table below, calculate the basic premium.` }),
    d => ({ q: `Use the tariff table below. Find the basic premium of a comprehensive policy for a ${isN(d.cc)} cc car insured for ${isRM(d.nilai)}.` }),
    d => ({ q: `What is the basic premium of a comprehensive policy for a car with an engine capacity of ${isN(d.cc)} cc and a sum insured of ${isRM(d.nilai)}? Refer to the table below.` })
  ],
  ncd: [
    d => ({ q: `The basic premium of ${d.nama}'s motor insurance is ${isRM2(d.b)}. The policyholder is entitled to an NCD of ${d.r}%. Calculate the premium to be paid.` }),
    d => ({ q: `A policyholder gets a No Claim Discount (NCD) of ${d.r}% on a basic premium of ${isRM2(d.b)}. Find the premium after NCD.` }),
    d => ({ q: `What is the motor premium paid if the basic premium is ${isRM2(d.b)} and the NCD is ${d.r}%?` })
  ],
  hayatJ: [
    d => ({ q: `${d.nama}, a ${d.jen} aged ${d.u}, wants to buy a life insurance policy with a face value of ${isRM(d.nm)}. Based on the table below, calculate the annual premium and the monthly premium (annual premium ÷ 12).` }),
    d => ({ q: `Use the table below. Find the annual premium and the monthly premium (annual ÷ 12) for a ${d.jen} aged ${d.u} who buys a life policy with a face value of ${isRM(d.nm)}.` }),
    d => ({ q: `What are the annual premium and the monthly premium (annual ÷ 12) paid by a ${d.jen} aged ${d.u} for a face value of ${isRM(d.nm)}? Refer to the table below.` })
  ],
  komp: [
    d => ({ q: `${d.nama}'s car with an engine capacity of ${isN(d.cc)} cc in Peninsular Malaysia is insured for ${isRM(d.nilai)}. The owner buys a ${d.pol} policy and is entitled to an NCD of ${d.r}%. Based on the table below, calculate the premium to be paid.` }),
    d => ({ q: `Use the table below. Find the premium of a ${d.pol} policy for a ${isN(d.cc)} cc car insured for ${isRM(d.nilai)} with an NCD of ${d.r}%.` }),
    d => ({ q: `What is the premium of a ${d.pol} policy for a ${isN(d.cc)} cc car worth ${isRM(d.nilai)} if the NCD is ${d.r}%? Refer to the table below.` })
  ],
  bajet: [
    d => ({ q: d.q }),
    d => ({ q: d.q.replace('Calculate', 'Find') })
  ],
  deduk: [
    d => ({ q: `${d.nama} makes a claim for a loss of ${isRM(d.L)}. The policy has a deductible of ${isRM(d.d)}. Calculate the compensation paid by the insurance company.` }),
    d => ({ q: `An insurance policy has a deductible of ${isRM(d.d)}. The loss incurred is ${isRM(d.L)}. What is the compensation received?` }),
    d => ({ q: `Find the compensation for a loss of ${isRM(d.L)} if the deductible of the policy is ${isRM(d.d)}.` }),
    d => { const N = vnama(); return Object.assign({ q: `The loss is ${isRM(d.L)} and the deductible is ${isRM(d.d)}. ${N} says the compensation is ${isRM(d.L + d.d)}. Is ${N} correct?` }, salah(N, isRM(d.pay), `${N} added the deductible; the deductible should be subtracted.`)); }
  ],
  perlu: [
    d => ({ q: `The insurable value of the ${d.harta} is ${isRM(d.v)}. The policy has a co-insurance provision of ${d.p}%. Calculate the amount of insurance to be bought.` }),
    d => ({ q: `A co-insurance provision of ${d.p}% is applied to a ${d.harta} worth ${isRM(d.v)}. Find the minimum amount of insurance to be bought.` }),
    d => ({ q: `What is the amount of insurance to be bought for a ${d.harta} worth ${isRM(d.v)} with ${d.p}% co-insurance?` })
  ],
  perubatan: [
    d => ({ q: `${d.nama}'s medical policy has a deductible of ${isRM(d.d)} and a ${d.a}/${100 - d.a} co-insurance provision. The treatment cost is ${isRM(d.kos)}. Calculate the payment by the insurance company.` }),
    d => ({ q: `The hospital treatment cost is ${isRM(d.kos)}. Policy: deductible ${isRM(d.d)}, co-insurance ${d.a}/${100 - d.a} (company/policyholder). Find the payment by the insurance company.` }),
    d => ({ q: `How much does the insurance company pay for medical costs of ${isRM(d.kos)} if the deductible is ${isRM(d.d)} and the co-insurance is ${d.a}/${100 - d.a}?` })
  ],
  koins: [
    d => ({ q: `${d.H} with an insurable value of ${isRM(d.v)}. Policy: co-insurance ${d.p}%, deductible ${isRM(d.d)}. ${d.harta2} is insured for ${isRM(d.beli)}. A fire occurs with a loss of ${isRM(d.L)}. Calculate the compensation paid.` }),
    d => ({ q: `${d.nama} insures a ${d.harta} worth ${isRM(d.v)} for ${isRM(d.beli)}. The policy has a co-insurance provision of ${d.p}% and a deductible of ${isRM(d.d)}. Find the compensation for a loss of ${isRM(d.L)}.` }),
    d => ({ q: `What is the compensation for a loss of ${isRM(d.L)} if a ${d.harta} worth ${isRM(d.v)} is insured for ${isRM(d.beli)}, with ${d.p}% co-insurance and a deductible of ${isRM(d.d)}?` })
  ],
  medPenuh: [
    d => ({ q: `${d.nama}'s medical policy: deductible ${isRM(d.d)}, co-insurance ${d.a}/${100 - d.a}. The treatment cost is ${isRM(d.kos)}. Calculate the payment by the insurance company and the total cost borne by ${d.nama}.` }),
    d => ({ q: `A treatment cost of ${isRM(d.kos)} is claimed under a policy with a deductible of ${isRM(d.d)} and co-insurance of ${d.a}/${100 - d.a}. Find the insurance company's share and the policyholder's share.` }),
    d => ({ q: `${d.nama} is admitted to hospital and the cost is ${isRM(d.kos)}. The policy: deductible ${isRM(d.d)}, co-insurance ${d.a}/${100 - d.a}. How much is paid by the company and by ${d.nama}?` })
  ],
  koinsK: [
    d => ({ q: d.q }),
    d => ({ q: d.q.replace('Calculate', 'Find') })
  ]
};

/* =================== penjana teras =================== */
const IS = {};
// 3.1.1
IS.istilah = r => {
  const t = r.p(ISTILAH);
  return GEN_LQ('istilah', { ist: t[0], mk: t[1], ans: vcap(t[0]), work: [`${vcap(t[0])}: ${t[1]}.`] });
};
IS.jenis = r => {
  const j = r.p(ISJENIS);
  return GEN_LQ('jenis', { nama: r.p(ISNAMA), sit: j[0], ans: `${vcap(j[1])}; ${j[2] === 'hayat' ? 'life' : 'general'} insurance`, work: [`Purpose: to ${j[0]} → ${j[1]}.`, j[2] === 'hayat' ? 'Life insurance protects the life of the policyholder.' : 'General insurance protects property, health or liability.'] });
};
IS.motor = r => {
  const k = r.p(ISKEJ), pi = r.i(0, 2), ok = pi >= k[1];
  return GEN_LQ('motor', { nama: r.p(ISNAMA), pol: ISPOL[pi], kej: k[0], min: k[1], ans: ok ? 'Yes, covered' : 'Not covered', work: [`This event requires at least a ${ISPOL[k[1]]} policy.`, `The ${ISPOL[pi]} policy ${ok ? 'covers' : 'does not cover'} this event.`] });
};
// 3.1.1 sederhana: kenal pasti pihak
IS.pihak = r => {
  const A = r.p(ISNAMA), B = r.p(ISNAMA.filter(n => n !== A)), sy = r.p(['Amanah Insurance Company', 'Bestari Insurance Company', 'Cempaka Insurance Company', 'Delima Insurance Company']), x = r.p(['a car', 'a motorcycle', 'a company van']);
  const kenal = r.p([['first party', A], ['second party', sy], ['third party', B]]);
  const q = `${A} bought a motor insurance policy for ${x} from ${sy}. While driving, ${A} hit a car belonging to ${B}. Identify the ${kenal[0]} in this situation, and state who pays the premium.`;
  return GEN_LQ('pihak', { q, ans: `${vcap(kenal[0])}: ${kenal[1]}; premium paid by ${A}`, work: [`First party = policyholder (${A})`, `Second party = insurance company (${sy})`, `Third party = other person involved (${B})`, `The premium is paid by the policyholder, ${A}.`] });
};
// 3.1.1 sukar: kemalangan & jenis polisi
IS.kemalangan = (r, i) => {
  const A = r.p(ISNAMA), pi = i == null ? r.i(0, 2) : i % 3, x = r.i(3, 18) * 500, y = r.i(2, 16) * 500;
  const pay = pi === 2 ? x + y : y;
  const q = `${A}'s car, insured under a ${ISPOL[pi]} policy, is involved in an accident. The damage to ${A}'s car is ${isRM(x)} and the damage to the third party's car is ${isRM(y)}. Calculate the amount paid by ${A}'s insurance company and the amount borne by ${A}.`;
  return GEN_LQ('kemalangan', { q, ans: `Insurance company: ${isRM(pay)}; ${A}: ${isRM(x + y - pay)}`, work: pi === 2 ? ["A comprehensive policy covers damage to the third party and to one's own vehicle.", `Company pays = ${isN(x)} + ${isN(y)} = ${isRM(pay)}`, `${A} bears RM0`] : [`The ${ISPOL[pi]} policy only covers the third party in an accident${pi === 1 ? ' (fire and theft only for own vehicle)' : ''}.`, `Company pays the third party's damage = ${isRM(y)}`, `${A} bears the damage to their own car = ${isRM(x)}`] });
};
// 3.1.2
IS.hayat = r => {
  const nm = r.i(5, 60) * 5000, k = r.p([1.05, 1.18, 1.24, 1.33, 1.48, 1.76, 2.05, 2.15, 2.31, 2.53, 3.12]), p = isR2(nm / 1000 * k);
  return GEN_LQ('hayat', { nama: r.p(ISNAMA), nm, k, p, wrong: isR2(nm / 100 * k), ans: isRM2(p) + ' per year', work: [`Number of RM1 000 units = ${isN(nm)} ÷ 1 000 = ${isN(nm / 1000)}`, `Premium = ${isN(nm / 1000)} × ${k.toFixed(2)} = ${isRM2(p)}`] });
};
IS.asas = r => {
  const cc = r.p([998, 1298, 1332, 1496, 1598, 1798, 1998, 2354, 2488]), nilai = r.i(20, 120) * 1000, b = isAsas(cc, nilai);
  return GEN_LQ('asas', { nama: r.p(ISNAMA), cc, nilai, ans: isRM2(b), work: isAsasWork(cc, nilai) }, { fig: isTarifFig() });
};
IS.ncd = r => {
  const b = isR2(r.i(400, 2600) * 1.5 + r.p([0, 0.2, 0.4, 0.8])), rr = r.p([25, 30, 45, 55]), dis = isR2(b * rr / 100), p = isR2(b - dis);
  return GEN_LQ('ncd', { nama: r.p(ISNAMA), b, r: rr, ans: isRM2(p), work: [`NCD = ${rr}% × ${isN(b)} = ${isRM2(dis)}`, `Premium = ${isN(b)} − ${isN(dis)} = ${isRM2(p)}`] });
};
IS.hayatJ = r => {
  const jen = r.p(Object.keys(ISKADAR)), nama = r.p(ISNAMA.filter(n => (n.startsWith('Mr') ? 'm' : 'f') === jen[0])), ui = r.i(0, 5), u = ISUMUR[ui], k = ISKADAR[jen][ui], nm = r.i(4, 30) * 10000, t = isR2(nm / 1000 * k), b = isR2(t / 12);
  return GEN_LQ('hayatJ', { nama, jen, u, nm, ans: `${isRM2(t)} per year; ${isRM2(b)} per month`, work: [`Rate for ${jen}, ${u} years old = ${isRM2(k)} per RM1 000`, `Annual premium = (${isN(nm)} ÷ 1 000) × ${k.toFixed(2)} = ${isN(nm / 1000)} × ${k.toFixed(2)} = ${isRM2(t)}`, `Monthly premium = ${isN(t)} ÷ 12 = ${isRM2(b)}`] }, { fig: isKadarFig() });
};
IS.komp = r => {
  const cc = r.p([1298, 1496, 1598, 1798, 1998, 2354]), nilai = r.i(25, 110) * 1000, rr = r.p(ISNCD), pkk = r.i(0, 2) === 0;
  const b = isAsas(cc, nilai), b2 = pkk ? isR2(b * 0.75) : b, dis = isR2(b2 * rr / 100), p = isR2(b2 - dis);
  const w = isAsasWork(cc, nilai);
  if (pkk) w.push(`Third party, fire and theft = 75% × ${isN(b)} = ${isRM2(b2)}`);
  w.push(`NCD ${rr}% = ${rr}% × ${isN(b2)} = ${isRM2(dis)}`, `Premium = ${isN(b2)} − ${isN(dis)} = ${isRM2(p)}`);
  return GEN_LQ('komp', { nama: r.p(ISNAMA), cc, nilai, r: rr, pol: pkk ? 'third party, fire and theft' : 'comprehensive', ans: isRM2(p), work: w }, { fig: isTarifFig() });
};
IS.bajet = (r, i) => {
  const nama = r.p(ISNAMA), kind = (i == null ? r.i(0, 1) : i) % 2;
  if (kind === 0) {
    const k = r.p([1.18, 1.24, 1.33, 1.48, 1.76, 2.15]), bln = r.i(4, 16) * 5, tahun = bln * 12, unit = Math.floor(tahun / k), nm = unit * 1000;
    const q = `${nama} can afford to pay a life insurance premium of ${isRM(bln)} a month. The annual premium rate is ${isRM2(k)} per RM1 000 of face value. Calculate the maximum face value (in multiples of RM1 000) that can be bought.`;
    return GEN_LQ('bajet', { q, ans: isRM(nm), work: [`Annual premium affordable = ${isN(bln)} × 12 = ${isRM(tahun)}`, `Number of RM1 000 units = ${isN(tahun)} ÷ ${k.toFixed(2)} = ${(tahun / k).toFixed(2)}`, `Round down: ${unit} units`, `Maximum face value = ${unit} × RM1 000 = ${isRM(nm)}`] });
  }
  const k1 = r.p([1.18, 1.33, 1.48]), k2 = isR2(k1 + r.p([0.36, 0.48, 0.57, 0.72])), nm = r.i(10, 40) * 10000, p1 = isR2(nm / 1000 * k1), p2 = isR2(nm / 1000 * k2), n = r.p([10, 15, 20]);
  const q = `The annual life insurance premium rate for ${nama} is ${isRM2(k1)} per RM1 000 as a non-smoker and ${isRM2(k2)} per RM1 000 as a smoker. Calculate the total additional premium to be paid over ${n} years for a face value of ${isRM(nm)} if ${nama} smokes.`;
  return GEN_LQ('bajet', { q, ans: isRM2((p2 - p1) * n), work: [`Non-smoker: ${isN(nm / 1000)} × ${k1.toFixed(2)} = ${isRM2(p1)} per year`, `Smoker: ${isN(nm / 1000)} × ${k2.toFixed(2)} = ${isRM2(p2)} per year`, `Difference per year = ${isN(p2)} − ${isN(p1)} = ${isRM2(p2 - p1)}`, `In ${n} years = ${isN(p2 - p1)} × ${n} = ${isRM2((p2 - p1) * n)}`] });
};
// 3.1.3
IS.deduk = r => {
  const d = r.p([200, 300, 500, 1000, 1500, 2000]), L = r.i(0, 9) === 0 ? d - r.p([50, 100]) : d + r.i(3, 60) * 100, pay = Math.max(0, L - d);
  return GEN_LQ('deduk', { nama: r.p(ISNAMA), d, L, pay, ans: isRM(pay), work: L <= d ? [`Loss ${isRM(L)} ≤ deductible ${isRM(d)}`, 'The insurance company does not pay compensation: RM0'] : [`Compensation = loss − deductible`, `= ${isN(L)} − ${isN(d)} = ${isRM(pay)}`] }, { fig: L > d ? isBarFig(L, [[d, `Deductible (policyholder): ${isRM(d)}`, 'rd'], [L - d, 'Compensation (company): ?', 'gr']], `Loss ${isRM(L)}`) : '' });
};
const ISHARTA = [['House', 'house', 'The house'], ['Shop', 'shop', 'The shop'], ['Factory', 'factory', 'The factory'], ['Warehouse', 'warehouse', 'The warehouse'], ['Office building', 'office building', 'The building']];
IS.perlu = r => {
  const h = r.p(ISHARTA), v = r.i(15, 90) * 10000, p = r.p([70, 75, 80, 85, 90]), need = v * p / 100;
  return GEN_LQ('perlu', { harta: h[1], v, p, ans: isRM(need), work: [`Amount of insurance to be bought = ${p}% × ${isN(v)}`, `= ${isRM(need)}`] });
};
const isMed = r => { const d = r.p([300, 500, 1000]), a = r.p([70, 75, 80, 90]), kos = d + r.i(20, 300) * 100, s = (kos - d) * a / 100; return { d, a, kos, s, own: kos - s }; };
IS.perubatan = r => {
  const m = isMed(r);
  return GEN_LQ('perubatan', Object.assign({ nama: r.p(ISNAMA), ans: isRM(m.s), work: [`After deductible = ${isN(m.kos)} − ${isN(m.d)} = ${isRM(m.kos - m.d)}`, `Company pays ${m.a}% × ${isN(m.kos - m.d)} = ${isRM(m.s)}`] }, m));
};
// ko-insurans harta: pilih nombor supaya pampasan nombor bulat
const isKoins = (r, cukup) => {
  const v = r.i(10, 60) * 10000, p = r.p([75, 80, 90]), need = v * p / 100;
  const f = cukup ? r.p([[1, 1], [11, 10], [6, 5]]) : r.p([[1, 2], [3, 5], [3, 4], [4, 5], [2, 3]]);
  const beli = need * f[0] / f[1];
  const d = r.p([500, 1000, 2000, 2500]), L = f[1] * 1000 * r.i(3, 15);
  const pay = cukup ? Math.min(beli, L - d) : beli / need * L - d;
  return { v, p, need, beli, d, L, pay: isR2(pay), cukup };
};
const isKoinsWork = o => o.cukup
  ? [`Required = ${o.p}% × ${isN(o.v)} = ${isRM(o.need)}`, `${isRM(o.beli)} ≥ ${isRM(o.need)} → insurance is adequate`, `Compensation = ${isN(o.L)} − ${isN(o.d)} = ${isRM(o.pay)}`]
  : [`Required = ${o.p}% × ${isN(o.v)} = ${isRM(o.need)}`, `${isRM(o.beli)} < ${isRM(o.need)} → under-insured`, `Compensation = (${isN(o.beli)} ÷ ${isN(o.need)}) × ${isN(o.L)} − ${isN(o.d)}`, `= ${isN(o.beli / o.need * o.L)} − ${isN(o.d)} = ${isRM(o.pay)}`];
IS.koins = r => {
  const o = isKoins(r, r.i(0, 3) === 0), h = r.p(ISHARTA);
  return GEN_LQ('koins', Object.assign({}, o, { nama: r.p(ISNAMA), H: h[0], harta: h[1], harta2: h[2], ans: isRM(o.pay), work: isKoinsWork(o) }));
};
IS.medPenuh = r => {
  const m = isMed(r);
  return GEN_LQ('medPenuh', Object.assign({ nama: r.p(ISNAMA), ans: `Company ${isRM(m.s)}; policyholder ${isRM(m.own)}`, work: [`After deductible = ${isN(m.kos)} − ${isN(m.d)} = ${isRM(m.kos - m.d)}`, `Company pays ${m.a}% × ${isN(m.kos - m.d)} = ${isRM(m.s)}`, `Policyholder = ${isN(m.d)} + ${100 - m.a}% × ${isN(m.kos - m.d)} = ${isN(m.d)} + ${isN(m.kos - m.d - m.s)} = ${isRM(m.own)}`] }, m), { fig: isBarFig(m.kos, [[m.d, `Deductible: ${isRM(m.d)}`, 'rd'], [m.kos - m.d - m.s, `${100 - m.a}% policyholder`, 'am'], [m.s, `${m.a}% insurance company`, 'gr']], `Treatment cost ${isRM(m.kos)}`) });
};
IS.koinsK = (r, i) => {
  const nama = r.p(ISNAMA), kind = (i == null ? r.i(0, 2) : i) % 3, h = r.p(ISHARTA);
  if (kind === 0) {
    // jumlah kerugian (total loss) – pampasan terhad kepada jumlah dibeli
    const v = r.i(20, 60) * 10000, p = 80, need = v * 0.8, beli = need * r.p([1, 3, 4]) / 4 || need, d = r.p([1000, 2000]);
    const raw = beli / need * v - d, pay = Math.min(raw, beli);
    const q = `${h[0]} owned by ${nama}, worth ${isRM(v)}, is insured for ${isRM(beli)}. The policy has a co-insurance provision of ${p}% and a deductible of ${isRM(d)}. ${h[2]} is completely destroyed in a fire (loss ${isRM(v)}). Calculate the compensation received and the loss borne by ${nama}.`;
    const w = [`Required = ${p}% × ${isN(v)} = ${isRM(need)}`, beli < need ? `Compensation = (${isN(beli)} ÷ ${isN(need)}) × ${isN(v)} − ${isN(d)} = ${isRM(raw)}` : `Insurance is adequate: ${isN(v)} − ${isN(d)} = ${isRM(raw)}`];
    if (raw > beli) w.push(`Compensation cannot exceed the amount of insurance bought, ${isRM(beli)}`);
    w.push(`Borne by ${nama} = ${isN(v)} − ${isN(pay)} = ${isRM(v - pay)}`);
    return GEN_LQ('koinsK', { q, ans: `Compensation ${isRM(pay)}; borne by owner ${isRM(v - pay)}`, work: w });
  }
  if (kind === 1) {
    // cari jumlah insurans dibeli daripada pampasan
    const o = isKoins(r, false);
    const q = `${h[0]} owned by ${nama}, worth ${isRM(o.v)}, is insured under a policy with a co-insurance provision of ${o.p}% and a deductible of ${isRM(o.d)}. For a loss of ${isRM(o.L)}, the insurance company pays compensation of ${isRM(o.pay)}. Calculate the amount of insurance bought by ${nama}.`;
    return GEN_LQ('koinsK', { q, ans: isRM(o.beli), work: [`Required = ${o.p}% × ${isN(o.v)} = ${isRM(o.need)}`, `(x ÷ ${isN(o.need)}) × ${isN(o.L)} − ${isN(o.d)} = ${isN(o.pay)}`, `(x ÷ ${isN(o.need)}) × ${isN(o.L)} = ${isN(o.pay + o.d)}`, `x = ${isN(o.pay + o.d)} × ${isN(o.need)} ÷ ${isN(o.L)} = ${isRM(o.beli)}`] });
  }
  // perubatan: had tahunan / dua rawatan
  const m1 = isMed(r), extra = r.i(10, 80) * 100, s2 = extra * m1.a / 100;
  const q = `${nama}'s medical policy: deductible ${isRM(m1.d)} per year and co-insurance ${m1.a}/${100 - m1.a}. In one year, ${nama} undergoes two treatments: ${isRM(m1.kos)} and then ${isRM(extra)}. The deductible is charged only once a year. Calculate the total amount borne by ${nama} for that year.`;
  const own = m1.own + extra - s2;
  return GEN_LQ('koinsK', { q, ans: isRM(own), work: [`Treatment 1: company = ${m1.a}% × (${isN(m1.kos)} − ${isN(m1.d)}) = ${isRM(m1.s)}; ${nama} = ${isRM(m1.own)}`, `Treatment 2 (no deductible): company = ${m1.a}% × ${isN(extra)} = ${isRM(s2)}; ${nama} = ${isRM(extra - s2)}`, `Total borne = ${isN(m1.own)} + ${isN(extra - s2)} = ${isRM(own)}`] });
};

/* =================== GEN: Latihan Kelas =================== */
const GEN = {
  '3.1.1': { m: [() => IS.istilah(isRG), () => IS.jenis(isRG), () => IS.motor(isRG)], s: [() => IS.pihak(isRG)], k: [() => IS.kemalangan(isRG)] },
  '3.1.2': { m: [() => IS.hayat(isRG), () => IS.asas(isRG), () => IS.ncd(isRG)], s: [() => IS.hayatJ(isRG), () => IS.komp(isRG)], k: [() => IS.bajet(isRG)] },
  '3.1.3': { m: [() => IS.deduk(isRG), () => IS.perlu(isRG), () => IS.perubatan(isRG)], s: [() => IS.koins(isRG), () => IS.medPenuh(isRG)], k: [() => IS.koinsK(isRG)] }
};

/* =================== WG + WSPLAN =================== */
const WG = {
  istilah: () => IS.istilah(isRW), jenis: () => IS.jenis(isRW), motor: () => IS.motor(isRW), pihak: () => IS.pihak(isRW), kemalangan: i => IS.kemalangan(isRW, i),
  hayat: () => IS.hayat(isRW), asas: () => IS.asas(isRW), ncd: () => IS.ncd(isRW), hayatJ: () => IS.hayatJ(isRW), komp: () => IS.komp(isRW), bajet: i => IS.bajet(isRW, i),
  deduk: () => IS.deduk(isRW), perlu: () => IS.perlu(isRW), perubatan: () => IS.perubatan(isRW), koins: () => IS.koins(isRW), medPenuh: () => IS.medPenuh(isRW), koinsK: i => IS.koinsK(isRW, i)
};
const WSPLAN = {
  '3.1.1': [['m', 'istilah', 6], ['m', 'jenis', 6], ['m', 'motor', 6], ['s', 'pihak', 9], ['k', 'kemalangan', 3]],
  '3.1.2': [['m', 'hayat', 6], ['m', 'asas', 6], ['m', 'ncd', 6], ['s', 'hayatJ', 5], ['s', 'komp', 4], ['k', 'bajet', 3]],
  '3.1.3': [['m', 'deduk', 6], ['m', 'perlu', 6], ['m', 'perubatan', 6], ['s', 'koins', 5], ['s', 'medPenuh', 4], ['k', 'koinsK', 3]]
};

/* =================== GAMES: pilih jawapan =================== */
function isOpts(ans, cands) {
  const seen = new Set([ans]), w = [];
  for (const c of shuffle(cands)) { if (c == null || seen.has(c) || /NaN|undefined/.test(c)) continue; seen.add(c); w.push(c); if (w.length === 3) break; }
  const opts = shuffle([ans, ...w]);
  return { opts, c: opts.indexOf(ans) };
}
const isMoneyOpts = (v, alts, f) => { f = f || isRM2; const c = alts.map(isR2).filter(x => x > 0 && x !== isR2(v)); for (let k = 1; c.length < 8; k++) c.push(isR2(v + k * 10)); return isOpts(f(v), c.map(f)); };
const isMcq = (q, o, fig) => ({ type: 'mcq', q, fig: fig || '', opts: o.opts, c: o.c });
const CQGEN = {
  istilah: () => { const t = pick(ISTILAH); return isMcq(`${vcap(t[1])} is called`, isOpts(vcap(t[0]), ISTILAH.map(x => vcap(x[0])))); },
  jenis: L => {
    if (L === 0) { const j = pick(ISJENIS); return isMcq(`The suitable insurance to ${j[0]} is`, isOpts(vcap(j[1]), ISJENIS.map(x => vcap(x[1])))); }
    const k = pick(ISKEJ); return isMcq(`The cheapest motor policy that covers ${k[0]} is`, isOpts(vcap(ISPOL[k[1]]), ISPOL.map(vcap).concat(['Travel insurance'])));
  },
  hayat: L => {
    const nm = ri(2, 30) * 10000, k = pick([1.10, 1.24, 1.33, 1.48, 1.76, 2.15, 2.31]), p = isR2(nm / 1000 * k);
    return isMcq(`Face value ${isRM(nm)}, rate ${isRM2(k)} per RM1 000. The annual premium is`, isMoneyOpts(p, [nm / 100 * k, nm / 10000 * k, p * 12, p / 12, p + k * 10]));
  },
  motor: L => {
    if (L === 0) { const b = isR2(ri(500, 1500) + 0.8), rr = pick([25, 30, 45, 55]), p = isR2(b * (1 - rr / 100)); return isMcq(`Basic premium ${isRM2(b)}, NCD ${rr}%. The premium paid is`, isMoneyOpts(p, [b * rr / 100, b + b * rr / 100, b - rr, b * 0.75])); }
    const cc = pick([1298, 1496, 1798, 1998]), nilai = ri(20, 90) * 1000, b = isAsas(cc, nilai), t = isTarif(cc);
    return isMcq(`The basic comprehensive premium of a ${isN(cc)} cc car insured for ${isRM(nilai)} is (refer to the table)`, isMoneyOpts(b, [t[2] + nilai / 1000 * 26, nilai / 1000 * 26, t[2] * nilai / 1000, b * 0.75, ISTARIF[0][2] + (nilai - 1000) / 1000 * 26]), isTarifFig());
  },
  deduktibel: L => {
    if (L === 0) { const d = pick([300, 500, 1000, 2000]), Lx = d + ri(5, 60) * 100; return isMcq(`Loss ${isRM(Lx)}, deductible ${isRM(d)}. The compensation is`, isMoneyOpts(Lx - d, [Lx + d, Lx, d, Lx - 2 * d], isRM)); }
    const m = isMed(isRG); return isMcq(`Treatment cost ${isRM(m.kos)}, deductible ${isRM(m.d)}, co-insurance ${m.a}/${100 - m.a}. The company pays`, isMoneyOpts(m.s, [m.kos * m.a / 100, m.own, m.kos * m.a / 100 - m.d, m.kos - m.d], isRM));
  },
  koins: L => {
    if (L === 0) { const v = ri(15, 80) * 10000, p = pick([75, 80, 90]); return isMcq(`Property worth ${isRM(v)}, co-insurance ${p}%. The amount of insurance to be bought is`, isMoneyOpts(v * p / 100, [v * (100 - p) / 100, v, v * p / 1000, v - p * 100], isRM)); }
    const o = isKoins(isRG, false); return isMcq(`Value ${isRM(o.v)}, co-insurance ${o.p}%, bought ${isRM(o.beli)}, deductible ${isRM(o.d)}, loss ${isRM(o.L)}. The compensation is`, isMoneyOpts(o.pay, [o.L - o.d, o.beli / o.v * o.L - o.d, o.beli / o.need * (o.L - o.d), o.beli / o.need * o.L], isRM));
  }
};
const CQT = { istilah: 'Insurance terms', jenis: 'Types of insurance', hayat: 'Life premium', motor: 'Motor premium', deduktibel: 'Deductible', koins: 'Co-insurance' };
function cq(level, types) {
  const pool = (types && types.length ? types : Object.keys(CQT)).filter(t => CQGEN[t]);
  return CQGEN[pick(pool.length ? pool : Object.keys(CQT))](Math.max(0, Math.min(2, level | 0)));
}
function gq(level) {
  const pool = level === 0 ? ['istilah', 'jenis', 'hayat', 'dedukt' + 'ibel', 'koins'] : Object.keys(CQT);
  return CQGEN[pick(pool)](level | 0);
}
