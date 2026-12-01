'use strict';
/* =================== KETAKSAMAAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'ketaksamaan',
  nama: ['INEQUA', 'LITIES'],
  ting: 4, no: 6, tajuk: 'Linear Inequalities in Two Variables',
  slogan: [['Form.', 'tr'], ['Shade.', 'pk'], ['Common!', 'am']],
  logo: 'logo.svg',
  key: 'ketaksamaan-v2',
  ajarKey: 'ketaksamaan-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on solid and dashed lines, points that satisfy inequalities, shaded regions and the common region of a system of inequalities.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '6.1': 'Forming inequalities from situations, points that satisfy them, regions above or below a line, solid and dashed lines',
  '6.2': 'Forming systems of inequalities, shading the common region and solving daily problems'
};
const SHORT = { '6.1': 'Linear Inequalities', '6.2': 'Systems of Inequalities' };
const SUBSIM = { '6.1': 'rantau-ketaksamaan', '6.2': 'sistem-ketaksamaan' };
const SIMLIST = [['rantau-ketaksamaan', 'Inequality Regions', 'tr'], ['sistem-ketaksamaan', 'Systems of Inequalities', 'pk'], ['masalah-harian', 'Daily Problems', 'am']];
