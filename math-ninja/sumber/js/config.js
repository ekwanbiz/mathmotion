// Data dunia dikongsi semua modul. Unit = meter, Y ke atas, dunia berjalan ke arah -Z.
export const HALF = 8; // separuh lebar laluan yang boleh dilalui
export const PLAYER = { radius: 0.45, height: 1.7, walk: 4.2, run: 8, jump: 8.2, gravity: 22, dash: 19, dashTime: 0.22, dashCd: 0.7 };

export const WORLDS = [
  { id: 1, key: 'bamboo', name: 'Bamboo Forest', nama: 'Hutan Buluh', topic: 'Tambah dan tolak',
    start: { x: 0, z: 0, r: 13 },
    path: [[0,0],[0,-26],[14,-50],[14,-74],[14,-100],[-8,-124],[-18,-140],[-10,-166],[0,-190],[0,-226]],
    areas: [
      { name: 'Denai Buluh', x: 14, z: -52, r: 17, enemies: [['ronin',9,-48],['kappa',20,-59]] },
      { name: 'Kampung Sungai', x: -12, z: -128, r: 19, enemies: [['kappa',-4,-124],['ronin',-19,-134]] },
      { name: 'Kuil Lama', x: -2, z: -184, r: 18, enemies: [['ronin',-8,-180],['oni',5,-190]] },
      { name: 'Gelanggang Oni', x: 0, z: -232, r: 23, boss: 'oniKing' } ],
    gates: [{x:14,z:-73,rot:0},{x:-13,z:-153,rot:-0.3},{x:0,z:-206,rot:0}],
    river: { z: -90, half: 5, depth: 2.2, hazard: false }, bridge: { x: 14, z: -90, len: 15, w: 4.6, arch: 1.3 } },
  { id: 2, key: 'shadow', name: 'Shadow Village', nama: 'Kampung Bayang', topic: 'Darab dan bahagi',
    start: { x: 0, z: 0, r: 13 },
    path: [[0,0],[0,-28],[-16,-54],[-16,-78],[-16,-104],[6,-128],[16,-150],[8,-176],[0,-198],[0,-232]],
    areas: [
      { name: 'Pasar Malam', x: -14, z: -54, r: 17, enemies: [['shinobi',-20,-50],['lampu',-8,-60]] },
      { name: 'Lorong Kabus', x: 10, z: -134, r: 19, enemies: [['shinobi',3,-130],['lampu',17,-140]] },
      { name: 'Menara Jam', x: 2, z: -190, r: 18, enemies: [['shinobi',-5,-186],['shinobi',8,-196]] },
      { name: 'Dataran Bayang', x: 0, z: -238, r: 23, boss: 'shadowLord' } ],
    gates: [{x:-16,z:-76,rot:0},{x:13,z:-160,rot:0.3},{x:0,z:-212,rot:0}],
    river: { z: -92, half: 5, depth: 2.2, hazard: false }, bridge: { x: -16, z: -92, len: 15, w: 4.6, arch: 1.1 } },
  { id: 3, key: 'castle', name: 'Dark Castle', nama: 'Istana Gelap', topic: 'Integer',
    start: { x: 0, z: 0, r: 13 },
    path: [[0,0],[0,-30],[16,-54],[16,-80],[16,-106],[0,-130],[-16,-150],[-8,-178],[0,-200],[0,-234]],
    areas: [
      { name: 'Halaman Luar', x: 14, z: -56, r: 17, enemies: [['samurai',8,-52],['hantu',20,-62]] },
      { name: 'Dewan Tiang', x: -8, z: -136, r: 19, enemies: [['samurai',-2,-130],['hantu',-15,-142]] },
      { name: 'Balai Takhta', x: -2, z: -192, r: 18, enemies: [['samurai',-8,-188],['samurai',5,-198]] },
      { name: 'Kubu Shogun', x: 0, z: -240, r: 23, boss: 'shogun' } ],
    gates: [{x:16,z:-78,rot:0},{x:-13,z:-162,rot:-0.28},{x:0,z:-214,rot:0}],
    river: { z: -94, half: 5, depth: 2.2, hazard: false }, bridge: { x: 16, z: -94, len: 15, w: 5, arch: 0.5 } },
  { id: 4, key: 'dragon', name: 'Dragon Fortress', nama: 'Kubu Naga', topic: 'Algebra',
    start: { x: 0, z: 0, r: 13 },
    path: [[0,0],[0,-28],[-14,-52],[-14,-78],[-14,-104],[10,-128],[18,-150],[8,-178],[0,-200],[0,-236]],
    areas: [
      { name: 'Lereng Abu', x: -12, z: -54, r: 17, enemies: [['lava',-18,-50],['naga',-6,-60]] },
      { name: 'Jambatan Api', x: 12, z: -134, r: 19, enemies: [['naga',5,-128],['lava',19,-140]] },
      { name: 'Tangga Naga', x: 2, z: -192, r: 18, enemies: [['naga',-5,-188],['lava',8,-198]] },
      { name: 'Sarang Naga', x: 0, z: -242, r: 24, boss: 'dragon' } ],
    gates: [{x:-14,z:-77,rot:0},{x:14,z:-162,rot:0.34},{x:0,z:-214,rot:0}],
    river: { z: -92, half: 5, depth: 2.2, hazard: true }, bridge: { x: -14, z: -92, len: 15, w: 5, arch: 0.8 } },
];

export const ENEMIES = {
  ronin:{nama:'Ronin Sesat',hp:60,atk:10,xp:20,coin:8,color:0x9c5a3c}, kappa:{nama:'Kappa Sungai',hp:50,atk:9,xp:18,coin:8,color:0x4f8f5b}, oni:{nama:'Oni Muda',hp:80,atk:12,xp:28,coin:12,color:0xc2402f},
  shinobi:{nama:'Shinobi Bayang',hp:75,atk:12,xp:30,coin:12,color:0x59508c}, lampu:{nama:'Hantu Tanglung',hp:65,atk:11,xp:28,coin:12,color:0xe08a3a},
  samurai:{nama:'Samurai Hitam',hp:95,atk:14,xp:40,coin:16,color:0x5b6b7d}, hantu:{nama:'Roh Istana',hp:80,atk:13,xp:36,coin:16,color:0x86b8c9},
  lava:{nama:'Golem Lava',hp:120,atk:16,xp:52,coin:20,color:0xe2571e}, naga:{nama:'Anak Naga',hp:105,atk:15,xp:50,coin:20,color:0x3f9a7c},
};
export const BOSSES = {
  oniKing:{nama:'Raja Oni',hp:240,atk:15,xp:120,coin:80,color:0xc2402f,special:'Hentakan Bumi'},
  shadowLord:{nama:'Tuan Bayang',hp:320,atk:17,xp:180,coin:110,color:0x59508c,special:'Hujan Bilah Bayang'},
  shogun:{nama:'Shogun Beku',hp:400,atk:19,xp:240,coin:140,color:0x7fb4cc,special:'Belahan Beku'},
  dragon:{nama:'Naga Ryujin',hp:500,atk:22,xp:400,coin:250,color:0xd8451f,special:'Nafas Api'},
};
