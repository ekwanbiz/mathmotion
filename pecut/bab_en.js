'use strict';
/* =================== PECUT · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'bandar',
  id: 'pecut',
  nama: ['PE', 'CUT'],
  ting: 2, no: 9, tajuk: 'Speed and Acceleration',
  slogan: [['Move.', 'rd'], ['Measure.', 'tr'], ['Accelerate!', 'am']],
  logo: 'logo.svg',
  key: 'pecut-v2',
  ajarKey: 'pecut-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on speed, distance, time, average speed, converting units, acceleration and deceleration.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

const SUBDESC = {
  '9.1': 'Speed = distance ÷ time, uniform & non-uniform speed, average speed and converting units',
  '9.2': 'Acceleration = change in speed ÷ time, deceleration, zero acceleration and the unit m/s²'
};
const SHORT = { '9.1': 'Speed', '9.2': 'Acceleration' };
const SUBSIM = { '9.1': 'perjalanan', '9.2': 'pedal-minyak' };

const SIMLIST = [['lumba-laju', 'Speed Race', 'rd'], ['perjalanan', 'Average Speed', 'tr'], ['pedal-minyak', 'Accelerator Pedal', 'am']];
