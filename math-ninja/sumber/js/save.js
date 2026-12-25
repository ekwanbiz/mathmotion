// Simpanan kemajuan (localStorage) serta formula tahap, HP, serangan dan kedai.
export const KEY = 'mathninja.v1';
export const MAX_UPGRADE = 5, MAX_LEVEL = 99, WORLD_COUNT = 4, AREA_COUNT = 4;
const IDS = ['hp', 'atk', 'def'];

export const defaults = () => ({ v: 1, level: 1, xp: 0, coins: 0, score: 0, bestCombo: 0, world: 1, area: 0, areas: { 1: 0, 2: 0, 3: 0, 4: 0 }, unlocked: 1, cleared: [],
  upgrades: { hp: 0, atk: 0, def: 0 }, stats: { right: 0, wrong: 0, byWorld: Object.fromEntries([1, 2, 3, 4].map(i => [i, { right: 0, wrong: 0 }])) }, muted: false, low: false });

const int = (v, lo, hi, d) => typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.floor(v))) : d;
const obj = v => v && typeof v === 'object' ? v : {};
const BIG = 1e9;

// Terima apa-apa data (lama, rosak, diubah) dan pulangkan state yang sah.
function clean(raw) {
  const s = defaults(), r = obj(raw), u = obj(r.upgrades), t = obj(r.stats), b = obj(t.byWorld);
  s.level = int(r.level, 1, MAX_LEVEL, 1); s.xp = int(r.xp, 0, xpNeed(s.level) - 1, 0);
  for (const k of ['coins', 'score', 'bestCombo']) s[k] = int(r[k], 0, BIG, 0);
  s.cleared = [...new Set(Array.isArray(r.cleared) ? r.cleared.filter(i => Number.isInteger(i) && i >= 1 && i <= WORLD_COUNT) : [])].sort();
  s.unlocked = Math.max(int(r.unlocked, 1, WORLD_COUNT, 1), Math.min(WORLD_COUNT, Math.max(0, ...s.cleared) + 1));
  s.world = int(r.world, 1, s.unlocked, 1); s.area = int(r.area, 0, AREA_COUNT - 1, 0);
  for (const i in s.areas) s.areas[i] = int(obj(r.areas)[i], 0, AREA_COUNT - 1, 0); if (!r.areas) s.areas[s.world] = s.area; // simpanan lama hanya ada satu area
  for (const k of IDS) s.upgrades[k] = int(u[k], 0, MAX_UPGRADE, 0);
  for (const k of ['right', 'wrong']) { s.stats[k] = int(t[k], 0, BIG, 0); for (const i in s.stats.byWorld) s.stats.byWorld[i][k] = int(obj(b[i])[k], 0, BIG, 0); }
  s.muted = r.muted === true; s.low = r.low === true;
  return s;
}
export function load() { try { return clean(JSON.parse(globalThis.localStorage.getItem(KEY))); } catch { return defaults(); } }
export function save(state) { try { globalThis.localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; } }
export function clear() { try { globalThis.localStorage.removeItem(KEY); return true; } catch { return false; } }

export const xpNeed = level => 50 + 30 * (level - 1);
export function addXP(state, n) {
  let up = 0; state.xp += Math.max(0, Math.round(n) || 0);
  while (state.level < MAX_LEVEL && state.xp >= xpNeed(state.level)) { state.xp -= xpNeed(state.level); state.level++; up++; }
  if (state.level >= MAX_LEVEL) state.xp = Math.min(state.xp, xpNeed(MAX_LEVEL) - 1);
  return up;
}
export const maxHP = s => 100 + 10 * (s.level - 1) + 20 * s.upgrades.hp;
export const attackPower = s => 20 + 2 * (s.level - 1) + 4 * s.upgrades.atk;
export const damageTaken = (s, raw) => raw > 0 ? Math.max(1, Math.round(raw * (1 - .08 * s.upgrades.def))) : 0;
// Harga tahap seterusnya; Infinity jika sudah maksimum atau id tidak wujud.
export const upgradeCost = (s, id) => IDS.includes(id) && s.upgrades[id] < MAX_UPGRADE ? 40 + 40 * s.upgrades[id] : Infinity;
export function buy(state, id) { const c = upgradeCost(state, id); if (state.coins < c) return false; state.coins -= c; state.upgrades[id]++; return true; }
