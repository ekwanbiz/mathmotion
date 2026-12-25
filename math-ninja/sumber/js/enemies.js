// Pintu masuk musuh & boss. createEnemy(type) / createBoss(id) -> Rig (lihat enemies-core.js).
import { Rig } from './enemies-core.js';
import { MOBS } from './enemies-mobs.js';
import { BOSS } from './enemies-bosses.js';
export const ENEMY_TYPES = Object.keys(MOBS), BOSS_TYPES = Object.keys(BOSS);
const make = (set, id) => { if (!set[id]) throw new Error('Jenis musuh tidak dikenali: ' + id); return new Rig(id, set[id]); };
export const createEnemy = type => make(MOBS, type);
export const createBoss = id => { const b = make(BOSS, id); b.setPhase(1); return b; };
