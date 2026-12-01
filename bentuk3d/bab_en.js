'use strict';
/* =================== BENTUK3D · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  pek: 'pasar',
  id: 'bentuk3d',
  nama: ['SHAPE', '3D'],
  ting: 2, no: 6, tajuk: 'Three-Dimensional Geometrical Shapes',
  slogan: [['Rotate.', 'gr'], ['Open.', 'pu'], ['Fill!', 'tr']],
  logo: 'logo.svg',
  key: 'bentuk3d-v2',
  ajarKey: 'bentuk3d-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on faces, edges and vertices, nets, surface area and volume of 3D shapes.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};

const SUBDESC = {
  '6.1': 'Prisms, pyramids, cylinders, cones and spheres: faces, edges, vertices and bases',
  '6.2': 'Identify and draw nets, nets that can form solids',
  '6.3': 'The total area of all faces: cubes, cuboids, prisms, pyramids, cylinders, cones and spheres',
  '6.4': 'Prisms, cylinders, pyramids, cones and spheres, converting units and combined solids'
};
const SHORT = { '6.1': 'Properties of 3D Shapes', '6.2': 'Nets', '6.3': 'Surface Area', '6.4': 'Volume' };
const SUBSIM = { '6.1': 'putar-3d', '6.2': 'bentangan', '6.3': 'bentangan', '6.4': 'isi-air' };

const SIMLIST = [['putar-3d', 'Rotate 3D', 'gr'], ['bentangan', 'Open the Net', 'pu'], ['isi-air', 'Fill with Water', 'tr']];
