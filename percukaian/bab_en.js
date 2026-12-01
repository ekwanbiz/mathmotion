'use strict';
/* =================== PERCUKAIAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'percukaian',
  nama: ['TAXA', 'TION'],
  ting: 5, no: 4, tajuk: 'Consumer Mathematics: Taxation',
  slogan: [['Calculate.', 'tr'], ['Pay.', 'am'], ['Develop!', 'gr']],
  logo: 'logo.svg',
  key: 'percukaian-v2',
  ajarKey: 'percukaian-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on tax-collecting agencies, chargeable income, income tax, road tax, and sales and service tax.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

// KSSM T5 Chapter 4: 4.1 Taxation (split by SP: 4.1.1–4.1.2 · 4.1.3 · 4.1.4)
const SUBDESC = {
  '4.1.1': 'Purposes of taxation, types of tax in Malaysia and the agencies that collect them',
  '4.1.3': 'Chargeable income, reliefs, progressive tax rates, rebates and tax payable',
  '4.1.4': 'Road tax, property assessment tax, quit rent, and sales and service tax'
};
const SHORT = { '4.1.1': 'Purposes & Types of Tax', '4.1.3': 'Income Tax', '4.1.4': 'Other Taxes' };
const SUBSIM = { '4.1.1': 'troli-sst', '4.1.3': 'kalkulator-cukai', '4.1.4': 'troli-sst' };
const SIMLIST = [['kalkulator-cukai', 'Income Tax Calculator', 'tr'], ['troli-sst', 'Shopping Trolley & SST', 'am']];
BAB.gabung = {"4.1.1": "4.1", "4.1.3": "4.1", "4.1.4": "4.1"};
BAB.gabungNama = {"4.1": "Taxation"};
Object.assign(SUBDESC, {"4.1": "Purposes and types of tax, income tax, road tax, property tax, and sales and service tax"});
Object.assign(SHORT, {"4.1": "Taxation"});
Object.assign(SUBSIM, {"4.1": "kalkulator-cukai"});
