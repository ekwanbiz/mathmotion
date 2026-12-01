'use strict';
/* =================== KEWANGAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'kewangan',
  nama: ['FINAN', 'CE'],
  ting: 4, no: 10, tajuk: 'Consumer Mathematics: Financial Management',
  slogan: [['Plan.', 'tr'], ['Save.', 'gr'], ['Achieve!', 'am']],
  logo: 'logo.svg',
  key: 'kewangan-v2',
  ajarKey: 'kewangan-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on the financial management steps, SMART goals, income and expenses, cash flow, and the monthly savings and period to achieve a goal.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '10.1.1': 'The five steps of the financial management process, needs and wants, short-term and long-term goals, SMART goals',
  '10.1.2': 'Active and passive income, fixed and variable expenses, positive and negative cash flow, personal financial plans',
  '10.1.3': 'Monthly savings and the period to achieve a goal, the feasibility of a plan and suggestions for improvement'
};
const SHORT = { '10.1.1': 'Financial Process', '10.1.2': 'Plans & Cash Flow', '10.1.3': 'Evaluating Plans' };
const SUBSIM = { '10.1.1': 'matlamat-smart', '10.1.2': 'aliran-tunai', '10.1.3': 'nilai-pelan' };
const SIMLIST = [['matlamat-smart', 'SMART Goals', 'tr'], ['aliran-tunai', 'Cash Flow', 'gr'], ['nilai-pelan', 'Plan Evaluator', 'am']];
BAB.gabung = {"10.1.3": "10.1.2"};
BAB.gabungNama = {"10.1.2": "Personal Financial Plans"};
