// Probe P7: how survivable is the "giant" Rare insight condition (foe >= 8 levels above, or >= 6 and dangerous)?
import { load, simulate } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
const c = await load();
const kits = { warrior: { skills: ['warrior.heavy_slash', 'warrior.wake_cut'], stats: { STR: 1, VIT: 1 } }, mage: { skills: ['mage.flame_lance', 'mage.arcane_bolt'], stats: { INT: 1, VIT: 1 } }, rogue: { skills: ['rogue.long_lunge', 'rogue.piercing_thrust'], stats: { AGI: 1, VIT: 1 } } };
for (const L of [5, 10]) for (const [cls, k] of Object.entries(kits)) {
  const row = [];
  for (const [anchor, d] of [['goblin', 4], ['goblin', 6], ['goblin', 8], ['wolf', 8], ['ogre', 6]]) {
    let w = 0; const N = 60;
    for (let s = 0; s < N; s++) { const r = simulate(c, { id: 'g', pc: { class: cls, level: L, skills: k.skills, stats: k.stats }, opponent: { anchor, level: L + d, count: 1 }, band: 'SHORT', tactic: 'skill' }, 700 + s); if (r.outcome === 'pc') w++; }
    row.push(`${anchor}+${d}: ${Math.round(w / N * 100)}%`);
  }
  console.log(`${cls} L${L} (main+VIT) | ${row.join(' | ')}`);
}
