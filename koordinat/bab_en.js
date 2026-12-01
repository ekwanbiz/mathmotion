'use strict';
/* =================== KOORDINAT · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'lautan',
  id: 'koordinat',
  nama: ['COOR', 'DINATES'],
  ting: 2, no: 7, tajuk: 'Coordinates',
  slogan: [['Plot.', 'tr'], ['Measure.', 'gr'], ['Explore!', 'pa']],
  logo: 'logo.svg',
  key: 'koordinat-v2',
  ajarKey: 'koordinat-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on the distance between two points, midpoints, end points and shapes on a Cartesian plane.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

const SUBDESC = {
  '7.1': 'Horizontal and vertical distances and the distance formula (Pythagoras theorem)',
  '7.2': 'The midpoint formula and finding end points',
  '7.3': 'Solving problems: perimeters, geometric shapes and maps'
};
const SHORT = { '7.1': 'Distance', '7.2': 'Midpoint', '7.3': 'Solving Problems' };
const SUBSIM = { '7.1': 'jarak-dua-titik', '7.2': 'titik-tengah', '7.3': 'peta-harta' };

const SIMLIST = [['jarak-dua-titik', 'Distance between Two Points', 'tr'], ['titik-tengah', 'Midpoint', 'gr'], ['peta-harta', 'Treasure Map', 'pa']];
