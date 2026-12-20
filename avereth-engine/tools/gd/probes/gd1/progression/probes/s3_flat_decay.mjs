// Experiment S3: how flat (F-calibrated) class/passive bonuses decay over levels, and a rank-scaled alternative.
// Product formulas: derived.js (HP), Heavy Slash 10 + 1.5 STR + ATK, gear via items.js itemProfile, budget factor = gear rank_scaling 0.75.
import { load } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import { itemProfile } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/items.js';
import { rankOf, rankIndex } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/derived.js';
const c = await load();
const k = c.rules.gear?.rank_scaling?.per_rank_index ?? 0.75;
console.log('L | rank | STR | weapon ATK | Heavy Slash raw | +8 ATK (E trait) | scaled +8x(1+0.75i) | core +2 (ord. passive) | scaled +2x(1+0.75i) | Max HP | +20 HP (E trait) | scaled');
for (const L of [15, 22, 29, 30, 37, 45, 60, 75, 90, 104]) {
  const r = rankOf(L, c), i = rankIndex(r, c), f = 1 + 0.75 * i;
  const STR = 6 + Math.floor(2.5 * (L - 1)), VIT = 6 + Math.ceil(2.5 * (L - 1));
  const atk = itemProfile(c, { name: `fine ${r}-Rank longsword`, balance: true })?.atk ?? 0;
  const raw = 10 + 1.5 * STR + atk;
  const hp = 50 + 5 * L + 5 * VIT;
  const pct = (x) => (x * 100).toFixed(1) + '%';
  console.log(`${L} | ${r} | ${STR} | ${atk} | ${raw.toFixed(1)} | ${pct(8 / raw)} | ${pct(8 * f / raw)} | ${pct(3 / raw)} | ${pct(3 * f / raw)} | ${hp} | ${pct(20 / hp)} | ${pct(20 * f / hp)}`);
}
