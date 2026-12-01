'use strict';
/* =================== POLIGON · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'kampung',
  id: 'poligon',
  nama: ['POLY', 'GON'],
  ting: 2, no: 4, tajuk: 'Polygons',
  slogan: [['Build.', 'tr'], ['Angles.', 'pa'], ['Turn!', 'gr']],
  logo: 'logo.svg',
  key: 'poligon-v2',
  ajarKey: 'poligon-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on the names of polygons, axes of symmetry, the total sum of interior angles, exterior angles and the number of sides.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

const SUBDESC = {
  '4.1': 'Properties of regular polygons, axes of symmetry and constructing regular polygons',
  '4.2': 'Total sum of interior angles (n − 2) × 180°, exterior angles 360° and the number of sides'
};
const SHORT = { '4.1': 'Regular Polygons', '4.2': 'Interior & Exterior Angles' };
const SUBSIM = { '4.1': 'pembina-poligon', '4.2': 'pembahagian-segi-tiga' };

const SIMLIST = [['pembina-poligon', 'Polygon Builder', 'tr'], ['pembahagian-segi-tiga', 'Dividing into Triangles', 'pa'], ['jalan-keliling', 'Walk Around', 'gr']];
