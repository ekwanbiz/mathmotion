/* Katalog game: kereta, trek, komponen, tahap, peringkat, pencapaian. Ubah angka di sini untuk imbangkan game. */
(function(){
'use strict';
var RR=globalThis.RR=globalThis.RR||{};
RR.Data={
 difficulties:[
  {id:'rookie',name:'ROOKIE',desc:'Tulis nisbah, bentuk termudah, nisbah setara',xp:20},
  {id:'pro',name:'PRO',desc:'Nilai tidak diketahui, tiga kuantiti, pembahagian',xp:35},
  {id:'elite',name:'ELITE',desc:'Masalah berayat dan gabungan konsep',xp:55}],
 /* stats asas 0-100 */
 cars:[
  {id:'kilat',name:'Kilat 01',price:0,level:1,color:'#21e0ff',accent:'#ff8a1f',shape:'coupe',stats:{top:58,accel:60,grip:62,nitro:50},desc:'Seimbang. Kereta pertama setiap pelumba.'},
  {id:'rimau',name:'Rimau GT',price:400,level:2,color:'#ff8a1f',accent:'#0c1530',shape:'gt',stats:{top:66,accel:70,grip:62,nitro:55},desc:'Pecutan kuat selepas setiap selekoh.'},
  {id:'helang',name:'Helang S',price:900,level:4,color:'#2f6bff',accent:'#21e0ff',shape:'wedge',stats:{top:78,accel:66,grip:68,nitro:62},desc:'Laju di jalan lurus yang panjang.'},
  {id:'tedung',name:'Tedung R',price:1600,level:6,color:'#3fe08f',accent:'#ff8a1f',shape:'proto',stats:{top:80,accel:80,grip:82,nitro:70},desc:'Cengkaman paling baik di tanah tinggi.'},
  {id:'garuda',name:'Garuda X',price:2800,level:9,color:'#f4f7ff',accent:'#ff8a1f',shape:'hyper',stats:{top:92,accel:90,grip:86,nitro:88},desc:'Hiperkereta untuk Ratio Master.'}],
 /* Setiap trek menetapkan nisbah sasaran bagi setiap komponen (depan ikut susunan label dalam components).
    given: gearA=gigi gear A, wheelF=diameter roda depan (cm), powerT/fuelT/balanceT=jumlah untuk dibahagi. */
 tracks:[
  {id:'kl',name:'Lebuh Neon KL',level:1,length:2600,curve:.45,hill:.25,theme:'city',desc:'Jalan bandar lurus dengan selekoh lembut.',
   target:{gear:[1,3],wheel:[4,5],power:[2,3],fuel:[5,1],balance:[2,3,1]},given:{gearA:12,wheelF:40,powerT:100,fuelT:60,balanceT:60}},
  {id:'langkawi',name:'Pesisir Langkawi',level:2,length:2800,curve:.65,hill:.3,theme:'coast',desc:'Selekoh panjang di tepi laut waktu senja.',
   target:{gear:[2,5],wheel:[5,6],power:[3,5],fuel:[4,1],balance:[3,3,2]},given:{gearA:16,wheelF:45,powerT:120,fuelT:60,balanceT:64}},
  {id:'cameron',name:'Tanah Tinggi Cameron',level:4,length:3000,curve:.95,hill:.95,theme:'hills',desc:'Mendaki dan berliku. Cengkaman lebih penting.',
   target:{gear:[3,8],wheel:[7,8],power:[5,7],fuel:[7,3],balance:[3,1,4]},given:{gearA:15,wheelF:42,powerT:144,fuelT:70,balanceT:72}},
  {id:'titiwangsa',name:'Terowong Titiwangsa',level:6,length:3200,curve:.75,hill:.5,theme:'tunnel',desc:'Terowong sempit, trafik padat, laju tinggi.',
   target:{gear:[4,9],wheel:[5,7],power:[4,5],fuel:[8,3],balance:[2,5,3]},given:{gearA:20,wheelF:50,powerT:135,fuelT:66,balanceT:80}},
  {id:'sepang',name:'Sepang Malam',level:8,length:3600,curve:.9,hill:.4,theme:'circuit',desc:'Litar kejohanan. Pelumba paling pantas menunggu.',
   target:{gear:[5,12],wheel:[8,9],power:[7,9],fuel:[9,2],balance:[4,5,3]},given:{gearA:15,wheelF:48,powerT:160,fuelT:88,balanceT:96}}],
 components:[
  {id:'gear',name:'Gear Ratio',level:1,icon:'gear',labels:['Gear A','Gear B'],unit:'gigi',stat:'accel'},
  {id:'wheel',name:'Wheel Ratio',level:1,icon:'wheel',labels:['Roda depan','Roda belakang'],unit:'cm',stat:'top'},
  {id:'power',name:'Power Balance',level:1,icon:'power',labels:['Depan','Belakang'],unit:'unit',stat:'grip'},
  {id:'fuel',name:'Fuel Mixture',level:3,icon:'fuel',labels:['Petrol','Etanol'],unit:'liter',stat:'nitro'},
  {id:'balance',name:'Speed Balance',level:5,icon:'balance',labels:['Pecutan','Laju','Cengkaman'],unit:'mata',stat:'all'}],
 topics:{tulis:'Menulis nisbah',termudah:'Bentuk termudah',setara:'Nisbah setara',nilai:'Nilai tidak diketahui',tiga:'Nisbah tiga kuantiti',bahagi:'Pembahagian mengikut nisbah',banding:'Membanding dua nisbah',berayat:'Masalah berayat',gabung:'Gabungan konsep'},
 topicsBy:{rookie:['tulis','termudah','setara'],pro:['nilai','tiga','bahagi','banding'],elite:['berayat','gabung']},
 /* Time Attack: sasaran masa dalam saat untuk 3 bintang diukur atas baki masa */
 timeStages:[
  {id:1,topic:'termudah',difficulty:'rookie',track:'kl',time:52},
  {id:2,topic:'setara',difficulty:'rookie',track:'kl',time:50},
  {id:3,topic:'tulis',difficulty:'rookie',track:'langkawi',time:56},
  {id:4,topic:'banding',difficulty:'pro',track:'langkawi',time:55},
  {id:5,topic:'nilai',difficulty:'pro',track:'cameron',time:58},
  {id:6,topic:'bahagi',difficulty:'pro',track:'cameron',time:57},
  {id:7,topic:'tiga',difficulty:'pro',track:'titiwangsa',time:63},
  {id:8,topic:'setara',difficulty:'elite',track:'titiwangsa',time:62},
  {id:9,topic:'gabung',difficulty:'elite',track:'sepang',time:66},
  {id:10,topic:'berayat',difficulty:'elite',track:'sepang',time:65}],
 rivals:[
  {name:'Aiman',color:'#ff5470'},{name:'Mei Ling',color:'#ffd23f'},{name:'Kavin',color:'#b9c6ea'},{name:'Sofea',color:'#3fe08f'},{name:'Jelani',color:'#2f6bff'}],
 boss:{name:'The Master',color:'#0c1530'},
 masterLevel:3,
 achievements:[
  {id:'first_victory',name:'First Victory',desc:'Menang satu perlumbaan',icon:'trophy'},
  {id:'ratio_rookie',name:'Ratio Rookie',desc:'Jawab 10 cabaran dengan betul',icon:'star'},
  {id:'perfect_gear',name:'Perfect Gear',desc:'Tala gear tepat pada ujian pertama',icon:'gear'},
  {id:'full_setup',name:'Full Setup',desc:'Tala semua komponen terbuka bagi satu trek',icon:'garage'},
  {id:'gate_runner',name:'Gate Runner',desc:'Lepasi semua gerbang nisbah dalam satu perlumbaan',icon:'target'},
  {id:'speed_master',name:'Speed Master',desc:'Capai 300 km/j',icon:'gauge'},
  {id:'time_lord',name:'Time Lord',desc:'Dapat 3 bintang dalam 5 peringkat Time Attack',icon:'challenge'},
  {id:'ratio_legend',name:'Ratio Legend',desc:'Tamatkan Ratio Master dan tewaskan The Master',icon:'crown'}],
 /* XP terkumpul untuk capai level n */
 xpFor:function(n){return Math.round(60*(n-1)*n/2*1.35)}
};
RR.Data.by=function(list,id){return RR.Data[list].find(function(x){return x.id===id})};
})();
