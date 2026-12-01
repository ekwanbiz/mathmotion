'use strict';
/* =================== CIRCMOTION · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'mesin',
  id: 'circmotion',
  nama: ['CIRC', 'MOTION'],
  ting: 2, no: 5, tajuk: 'Circles',
  slogan: [['Identify.', 'pa'], ['Roll.', 'gr'], ['Measure!', 'pu']],
  logo: 'logo.svg',
  key: 'circmotion-v2',
  ajarKey: 'circmotion-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on the parts of a circle, chords, circumference and area of a circle.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

const SUBDESC = {
  '5.1': 'Centre, radius, diameter and parts of a circle',
  '5.2': 'Perpendicular bisectors, chords and the centre',
  '5.3': 'The value of π, circumference, arcs, area and sectors'
};
const SHORT = { '5.1': 'Properties of Circles', '5.2': 'Symmetry of Chords', '5.3': 'Circumference & Area' };
const SUBSIM = { '5.1': 'bahagian-bulatan', '5.2': 'simetri-perentas', '5.3': 'lilitan-luas' };

const SIMLIST = [['bahagian-bulatan', 'Parts of a Circle', 'pa'], ['simetri-perentas', 'Symmetry of Chords', 'tr'], ['lilitan-luas', 'Circumference & Area', 'gr'], ['lengkok-sektor', 'Arcs & Sectors', 'pu']];
