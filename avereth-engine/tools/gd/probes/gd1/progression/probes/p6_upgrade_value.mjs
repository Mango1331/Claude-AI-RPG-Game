// Probe P6: what each kind of progression is worth on the main attack at L15 (real engine functions), read-only.
import { load, character } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import { deriveCharacter, rawPower } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/derived.js';
import { effectiveStats } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/passives.js';
import { developSkill } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/skill_composer.js';
import { defineSkill } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/skills.js';
const rt = (s, c, def) => { const r = defineSkill(s, c, def); return r.skill || { ...def, attack: { ...def.attack, share: def.attack.share ?? 1, uses: def.attack.damage_type === 'physical' ? 'ATK' : 'MATK' }, _invalid: r.errors.join(';') }; };
import { itemProfile } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/items.js';
const c = await load();
const kits = {
  warrior: { skills: ['warrior.heavy_slash', 'warrior.wake_cut'], stats: { STR: 1, VIT: 1 }, main: 'warrior.heavy_slash', stat: 'STR', weapon: 'longsword' },
  mage: { skills: ['mage.flame_lance', 'mage.arcane_bolt'], stats: { INT: 1, VIT: 1 }, main: 'mage.flame_lance', stat: 'INT', weapon: 'staff' },
  rogue: { skills: ['rogue.long_lunge', 'rogue.piercing_thrust'], stats: { AGI: 1, VIT: 1 }, main: 'rogue.piercing_thrust', stat: 'AGI', weapon: 'dagger' },
};
const lines = [];
for (const L of [15, 29]) for (const [cls, k] of Object.entries(kits)) {
  const s = character(c, { class: cls, level: L, skills: k.skills, stats: k.stats });
  const sh = s.entities.pc.sheet, sk = c.skills.get(k.main), st = effectiveStats(sh, c), dv = deriveCharacter(sh, c);
  const base = rawPower(sk, st, dv);
  const row = (label, v) => lines.push(`${cls} L${L} | ${label.padEnd(44)} | raw ${v.toFixed(1).padStart(6)} | ${((v / base - 1) * 100).toFixed(1).padStart(5)}%`);
  row(`baseline ${k.main} (${k.stat} ${st[k.stat]}, ${dv.atk || dv.matk} ${dv.atk ? 'ATK' : 'MATK'})`, base);
  row('Proficiency P5 (power x1.2)', base * c.rules.proficiency.levels['5'].power);
  const asc = developSkill(s, c, sk, 'rank', { origin: { kind: 'probe' } }); if (asc.def) row(`F->E rank evolution (base ${sk.attack.base}->${asc.def.attack.base})`, rawPower(rt(s, c, asc.def), st, dv));
  for (const step of ['closing', 'cover', 'riposte', 'reach', 'crowd']) { const d = developSkill(s, c, sk, step, { origin: { kind: 'probe' } }); if (d.def) row(`evolution step ${step} (C${sk.complexity}->C${d.def.complexity}, cost ${sk.cost.amount}->${d.def.cost.amount})`, rawPower(rt(s, c, d.def), st, dv)); }
  row('one level-up, all 5 points into main stat', rawPower(sk, { ...st, [k.stat]: st[k.stat] + 5 }, dv));
  row('E class trait offensive (+8 ATK/MATK)', rawPower(sk, st, { ...dv, atk: dv.atk + 8, matk: dv.matk + 8 }));
  row('ordinary passive core stat +2', rawPower(sk, { ...st, [k.stat]: st[k.stat] + 2 }, dv));
  for (const q of ['fine', 'superior']) for (const r of ['F', 'E']) {
    const p = itemProfile(c, { name: `${q} ${r}-Rank ${k.weapon}`, balance: true });
    if (p) row(`weapon ${q} ${r}-Rank ${k.weapon} (${p.atk ? 'ATK ' + p.atk : 'MATK ' + p.matk})`, rawPower(sk, st, { ...dv, atk: dv.atk - (sh.equipment.weapon && c.items.get(sh.equipment.weapon)?.atk || 0) + (p.atk || 0), matk: dv.matk - (sh.equipment.weapon && c.items.get(sh.equipment.weapon)?.matk || 0) + (p.matk || 0) }));
  }
  lines.push('');
}
console.log(lines.join('\n'));
