'use strict';
/* =================== PERISTIWA · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'peristiwa',
  nama: ['COMBINED', 'EVENTS'],
  ting: 4, no: 9, tajuk: 'Probability of Combined Events',
  slogan: [['Combine.', 'tr'], ['Multiply.', 'gr'], ['Add!', 'pu']],
  logo: 'logo.svg',
  key: 'peristiwa-v2',
  ajarKey: 'peristiwa-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on the sample space of combined events, dependent and independent events, mutually exclusive events and their applications.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '9.1': 'Combined events, sample space of ordered pairs, tree diagrams and tables',
  '9.2': 'Dependent and independent events, P(A ∩ B) = P(A) × P(B), with and without replacement',
  '9.3': 'Mutually exclusive and non-mutually exclusive events, P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
  '9.4': 'Daily problems: tree diagrams, "exactly one", "at least one" and two dice'
};
const SHORT = { '9.1': 'Combined Events', '9.2': 'Dependent & Independent', '9.3': 'Mutually Exclusive', '9.4': 'Applications' };
const SUBSIM = { '9.1': 'grid-dadu', '9.2': 'pokok-cabutan', '9.3': 'venn-peristiwa', '9.4': 'pokok-cabutan' };
const SIMLIST = [['pokok-cabutan', 'Tree Diagram of Draws', 'tr'], ['grid-dadu', 'Two-Dice Grid', 'gr'], ['venn-peristiwa', 'Event Venn', 'pu']];
