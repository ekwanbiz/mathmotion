'use strict';
/* =================== PEMODELAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'pemodelan',
  nama: ['MATHS', 'MODELING'],
  ting: 5, no: 8, tajuk: 'Mathematical Modeling',
  slogan: [['Assume.', 'tr'], ['Model.', 'pa'], ['Verify!', 'gr']],
  logo: 'logo.svg',
  key: 'pemodelan-v2',
  ajarKey: 'pemodelan-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on the steps of the mathematical modeling process, types of models (linear, quadratic, exponential) and using models to predict values.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
// KSSM T5 Chapter 8: SK 8.1 Mathematical Modeling → SP 8.1.1 (process) · SP 8.1.2 (solving real-life problems)
const SUBDESC = {
  '8.1.1': 'Modeling process: identify the problem, assumptions & variables, apply mathematics, verify, refine, report',
  '8.1.2': 'Solving real-life problems with linear, quadratic and exponential models'
};
const SHORT = { '8.1.1': 'Modeling Process', '8.1.2': 'Linear, Quadratic & Exponential Models' };
const SUBSIM = { '8.1.1': 'kitaran-pemodelan', '8.1.2': 'padankan-model' };
const SIMLIST = [['kitaran-pemodelan', 'Modeling Cycle', 'tr'], ['padankan-model', 'Match the Model', 'pa']];
