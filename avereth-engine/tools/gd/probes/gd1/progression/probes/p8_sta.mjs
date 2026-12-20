// Probe P8: how much STA/MP does an ordinary fight cost (is the resource ever binding)?
import { load, simulate } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
const c = await load();
const kits = { warrior: { skills: ['warrior.heavy_slash', 'warrior.wake_cut'], stats: { STR: 1, VIT: 1 } }, mage: { skills: ['mage.flame_lance', 'mage.arcane_bolt'], stats: { INT: 1, VIT: 1 } }, rogue: { skills: ['rogue.long_lunge', 'rogue.piercing_thrust'], stats: { AGI: 1, VIT: 1 } } };
for (const L of [5, 15]) for (const [cls, k] of Object.entries(kits)) for (const [anchor, n] of [['wolf', 3], ['goblin', 2]]) {
  let sta = 0, mp = 0, maxMp = 0; const N = 40;
  for (let s = 0; s < N; s++) { const r = simulate(c, { id: 'x', pc: { class: cls, level: L, skills: k.skills, stats: k.stats }, opponent: { anchor, level: L, count: n }, band: 'SHORT', tactic: 'skill' }, 900 + s); sta += r.combatants.pc.spent.sta; mp += r.combatants.pc.spent.mp; maxMp = r.combatants.pc.fixed.max_mp; }
  console.log(`${cls} L${L} vs ${anchor}x${n}: STA spent ${(sta / N).toFixed(0)}/100, MP spent ${(mp / N).toFixed(0)}/${maxMp}`);
}
