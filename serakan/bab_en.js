'use strict';
/* =================== SERAKAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'serakan',
  nama: ['DISPER', 'SION'],
  ting: 4, no: 8, tajuk: 'Measures of Dispersion for Ungrouped Data',
  slogan: [['Spread.', 'tr'], ['Measure.', 'pa'], ['Compare!', 'gr']],
  logo: 'logo.svg',
  key: 'serakan-v2',
  ajarKey: 'serakan-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on range, quartiles, interquartile range, variance, standard deviation, box plots and the effects of data changes.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '8.1.1': 'Meaning of dispersion, dot plots, stem-and-leaf plots and comparing two data sets',
  '8.2.1': 'Range, first and third quartiles, and interquartile range',
  '8.2.2': 'Variance, standard deviation, frequency tables and the advantages and disadvantages of the measures',
  '8.2.3': 'The five values of a box plot, constructing, reading and comparing box plots',
  '8.2.4': 'Effects of uniform changes, outliers, comparing data sets and problem solving'
};
const SHORT = { '8.1.1': 'Dispersion', '8.2.1': 'Range & IQR', '8.2.2': 'Variance & σ', '8.2.3': 'Box Plots', '8.2.4': 'Changes & Comparison' };
const SUBSIM = { '8.1.1': 'plot-kotak', '8.2.1': 'plot-kotak', '8.2.2': 'sisihan-piawai', '8.2.3': 'plot-kotak', '8.2.4': 'kesan-perubahan' };
const SIMLIST = [['plot-kotak', 'Dot Plots & Box Plots', 'pu'], ['sisihan-piawai', 'Standard Deviation', 'pk'], ['kesan-perubahan', 'Effects of Changes', 'gr']];
BAB.gabung = {"8.1.1": "8.1", "8.2.1": "8.2", "8.2.2": "8.2", "8.2.3": "8.2", "8.2.4": "8.2"};
BAB.gabungNama = {"8.1": "Dispersion", "8.2": "Measures of Dispersion"};
Object.assign(SUBDESC, {"8.1": "Meaning of dispersion, dot plots, stem-and-leaf plots and comparing two data sets", "8.2": "Range, quartiles, interquartile range, variance, standard deviation, box plots and the effects of data changes"});
Object.assign(SHORT, {"8.1": "Dispersion", "8.2": "Measures of Dispersion"});
Object.assign(SUBSIM, {"8.1": "plot-kotak", "8.2": "sisihan-piawai"});
