'use strict';
/* =================== INSURANS · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'insurans',
  nama: ['INSU', 'RANCE'],
  ting: 5, no: 3, tajuk: 'Consumer Mathematics: Insurance',
  slogan: [['Know the risk.', 'rd'], ['Pay the premium.', 'tr'], ['Protected!', 'gr']],
  logo: 'logo.svg',
  key: 'insurans-v2',
  ajarKey: 'insurans-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on risk and types of insurance, calculating life and motor insurance premiums, and compensation payments with deductibles and co-insurance.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

// KSSM T5 Chapter 3: SK 3.1 Risk and Insurance Coverage (SP 3.1.1 – 3.1.3)
const SUBDESC = {
  '3.1.1': 'Risk, insurance, policy, premium, policyholder and insurer; life insurance and general insurance (motor, fire, medical, travel)',
  '3.1.2': 'Premium rate per RM1 000 of face value, life insurance premium and motor insurance premium (comprehensive, third party, NCD)',
  '3.1.3': 'Deductible, property and medical co-insurance, and calculating compensation payments'
};
const SHORT = { '3.1.1': 'Risk & Types', '3.1.2': 'Premium', '3.1.3': 'Deductible & Co-insurance' };
const SUBSIM = { '3.1.1': 'premium-hayat', '3.1.2': 'premium-hayat', '3.1.3': 'deduktibel-koinsurans' };
const SIMLIST = [['premium-hayat', 'Life Insurance Premium', 'tr'], ['deduktibel-koinsurans', 'Deductible & Co-insurance', 'gr']];
