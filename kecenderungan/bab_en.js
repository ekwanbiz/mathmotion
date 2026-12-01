'use strict';
/* =================== KECENDERUNGAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'sukan',
  id: 'kecenderungan',
  nama: ['MIN', 'MOD'],
  ting: 2, no: 12, tajuk: 'Measures of Central Tendencies',
  slogan: [['Arrange.', 'am'], ['Calculate.', 'tr'], ['Represent!', 'gr']],
  logo: 'logo.svg',
  key: 'kecenderungan-v2',
  ajarKey: 'kecenderungan-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on the mode, median, mean, effect of changing data, grouped data and choosing a suitable measure.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '12.1.1': 'Mode, median and mean of ungrouped data, frequency tables and dot plots',
  '12.1.2': 'Effect of adding, subtracting, multiplying, dividing, adding or removing data and extreme values',
  '12.1.3': 'Class intervals, midpoints, modal class and mean of grouped data',
  '12.1.4': 'Choosing the most suitable measure, stem-and-leaf plots and problem solving',
  '12.1': 'Mode, median and mean, effect of changing data, grouped data and choosing a suitable measure'
};
const SHORT = { '12.1.1': 'Mode, Median & Mean', '12.1.2': 'Effect of Changes', '12.1.3': 'Grouped Data', '12.1.4': 'Choosing a Measure' };
const SUBSIM = { '12.1.1': 'plot-titik', '12.1.2': 'neraca-min', '12.1.3': 'data-terkumpul', '12.1.4': 'plot-titik' };

const SIMLIST = [['plot-titik', 'Dot Plot', 'tr'], ['neraca-min', 'Mean Balance', 'gr'], ['data-terkumpul', 'Grouped Data', 'pu']];
BAB.gabung = {"12.1.1": "12.1", "12.1.2": "12.1", "12.1.3": "12.1", "12.1.4": "12.1"};
BAB.gabungNama = {"12.1": "Measures of Central Tendencies"};
