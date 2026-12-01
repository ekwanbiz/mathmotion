'use strict';
/* =================== GRAF GERAKAN · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'grafgerakan',
  nama: ['MOTION', 'GRAPHS'],
  ting: 4, no: 7, tajuk: 'Graphs of Motion',
  slogan: [['Move.', 'tr'], ['Plot.', 'am'], ['Interpret!', 'pa']],
  logo: 'logo.svg',
  key: 'grafgerakan-v2',
  ajarKey: 'grafgerakan-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on distance-time graphs (speed, stationary, average speed) and speed-time graphs (acceleration, deceleration, distance = area under the graph).',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '7.1': 'Draw and interpret distance-time graphs: gradient = speed, horizontal line = stationary, average speed',
  '7.2': 'Draw and interpret speed-time graphs: gradient = acceleration, distance = area under the graph'
};
const SHORT = { '7.1': 'Distance-Time Graphs', '7.2': 'Speed-Time Graphs' };
const SUBSIM = { '7.1': 'kereta-graf', '7.2': 'luas-laju' };
const SIMLIST = [['kereta-graf', 'Car & Graph', 'tr'], ['luas-laju', 'Area & Acceleration', 'pa'], ['padan-cerita', 'Match the Story', 'gr']];
