'use strict';
/* =================== TEORI GRAF · KONFIGURASI BAB (ENGLISH / DLP) ===================
   Versi English bagi bab.js. Kunci storan (key, ajarKey) MESTI sama dengan bab.js. */
const BAB = {
  id: 'teorigraf',
  nama: ['NET', 'WORK'],
  ting: 4, no: 5, tajuk: 'Network in Graph Theory',
  slogan: [['Vertices.', 'am'], ['Edges.', 'tr'], ['Connect!', 'gr']],
  logo: 'logo.svg',
  key: 'teorigraf-v2',
  ajarKey: 'teorigraf-ajar',
  en: true,
  g60: {
    soalan: 'There are <b>multiple-choice</b> questions on vertices, edges and degrees, directed and weighted graphs, subgraphs and trees, and shortest routes.',
    lepas: 'After answering, see the correct answer highlighted.'
  }
};
const SUBDESC = {
  '5.1.1': 'Vertices, edges, degrees, loops, multiple edges, simple graphs and sum of degrees = 2 × number of edges',
  '5.1.2': 'Directed and undirected graphs, weighted and unweighted graphs',
  '5.1.3': 'Subgraphs of the original graph, trees and number of edges of a tree = vertices − 1',
  '5.1.4': 'Social and transportation networks, shortest routes and optimum cost'
};
const SHORT = { '5.1.1': 'Graphs & Degrees', '5.1.2': 'Directed & Weighted', '5.1.3': 'Subgraphs & Trees', '5.1.4': 'Networks & Problems' };
const SUBSIM = { '5.1.1': 'pembina-graf', '5.1.2': 'laluan-terpendek', '5.1.3': 'jadikan-pokok', '5.1.4': 'laluan-terpendek' };
const SIMLIST = [['pembina-graf', 'Graph Builder', 'tr'], ['jadikan-pokok', 'Make a Tree', 'gr'], ['laluan-terpendek', 'Shortest Route', 'pu']];
