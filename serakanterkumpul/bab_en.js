'use strict';
/* =================== SERAKAN TERKUMPUL · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'serakanterkumpul',
  nama: ['GROUPED', 'DATA'],
  ting: 5, no: 7, tajuk: 'Measures of Dispersion for Grouped Data',
  slogan: [['Group.', 'tr'], ['Draw.', 'pk'], ['Spread!', 'am']],
  logo: 'logo.svg',
  key: 'serakanterkumpul-v2',
  ajarKey: 'serakanterkumpul-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on grouped data: midpoint, class boundaries, cumulative frequency, range, quartiles, interquartile range, variance and standard deviation.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

// KSSM T5 Chapter 7: 7.1 Dispersion · 7.2 Measures of Dispersion
const SUBDESC = {
  '7.1': 'Class interval, class limits & boundaries, midpoint, cumulative frequency, histogram, frequency polygon and ogive',
  '7.2': 'Range, quartiles & percentiles from an ogive, interquartile range, variance, standard deviation and box plot'
};
const SHORT = { '7.1': 'Dispersion', '7.2': 'Measures of Dispersion' };
const SUBSIM = { '7.1': 'histogram-poligon', '7.2': 'ogif-kuartil' };
const SIMLIST = [['histogram-poligon', 'Histogram & Polygon', 'tr'], ['ogif-kuartil', 'Ogive & Quartiles', 'pk']];
