// Probe P3: does the free-point decision matter? Real engine combat (tools/sim), read-only.
import { load, simulate } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import { deriveCharacter } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/derived.js';
import { character } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
const c = await load();
const kits = {
  warrior: { skills: ['warrior.heavy_slash', 'warrior.wake_cut'], main: 'STR' },
  mage: { skills: ['mage.flame_lance', 'mage.arcane_bolt'], main: 'INT' },
  rogue: { skills: ['rogue.long_lunge', 'rogue.piercing_thrust'], main: 'AGI' },
};
const builds = (cls) => {
  const m = kits[cls].main, fav = c.classes.get(cls).favored;
  return {
    dump: { [m]: 1 },
    favored: Object.fromEntries(fav.map((k) => [k, 1])),
    main_vit: { [m]: 1, VIT: 1 },
    spread: { STR: 1, VIT: 1, AGI: 1, INT: 1, PER: 1, WIL: 1 },
    tank: { VIT: 3, [m]: 1 },
  };
};
const RUNS = Number(process.argv[2] || 120);
const foes = [
  { label: 'goblin x1 same lvl', anchor: 'goblin', count: 1, d: 0 },
  { label: 'wolf x3 same lvl', anchor: 'wolf', count: 3, d: 0 },
  { label: 'bear elite +2', anchor: 'bear', count: 1, d: 2, type: 'elite' },
];
const out = [];
for (const cls of Object.keys(kits)) for (const L of [5, 10, 14, 20, 25]) for (const [bname, stats] of Object.entries(builds(cls))) {
  const pc = { id: `${cls}-${bname}-${L}`, class: cls, level: L, skills: kits[cls].skills, stats };
  const sheet = character(c, pc).entities.pc.sheet; const dv = deriveCharacter(sheet, c);
  for (const f of foes) {
    const sc = { id: `${pc.id}-${f.label}`, pc, opponent: { anchor: f.anchor, level: Math.max(1, L + f.d), count: f.count, type: f.type || 'normal' }, band: 'SHORT', tactic: 'skill' };
    let win = 0, rounds = 0, hpLost = 0;
    for (let s = 0; s < RUNS; s++) {
      const r = simulate(c, sc, 1000 + s);
      if (r.outcome === 'pc') win++;
      rounds += r.rounds; const p = r.combatants.pc; hpLost += (p.fixed.max_hp - p.hp) / p.fixed.max_hp;
    }
    out.push({ cls, L, build: bname, foe: f.label, maxHp: dv.maxHp, atkStat: sheet.stats[kits[cls].main], win: +(win / RUNS * 100).toFixed(0), rounds: +(rounds / RUNS).toFixed(2), hpLostPct: +(hpLost / RUNS * 100).toFixed(0) });
  }
}
console.log(JSON.stringify(out));
