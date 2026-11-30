// Forschung E · Experiment G: power profile of a companion (trained adventurer template, product materialise, template
// gear) against a PC of the same level (developed profile), from the product's deriveCharacter and rawPower.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { lib } from './sim276lib.mjs';
const [root, out] = process.argv.slice(2);
const L = await lib(root); const c = L.c;
const imp = (p) => import(pathToFileURL(path.join(root, p)).href);
const { materialise } = await imp('src/engine.js'); const { applyEvent } = await imp('src/state.js'); const { Dice } = await imp('src/rng.js');
const { rawPower } = await imp('src/derived.js'); const { skillOf } = await imp('src/content.js');
const best = (s, sh) => { const d = L.deriveCharacter(sh, c); let b = 0, name = null;
  for (const [id, k] of Object.entries(sh.skills)) { const sk = skillOf(c, id, s); if (!sk?.attack) continue; const p = rawPower(sk, L.deriveCharacter(sh, c) && (sh.stats), d) * (c.rules.proficiency.levels[String(k.prof || 1)].power); if (p > b) { b = p; name = id; } }
  return { raw: Math.round(b), skill: name, hp: d.maxHp, def: d.def, mdef: d.mdef, atk: d.atk, matk: d.matk, mp: d.maxMp }; };
const rows = [];
for (const cls of ['warrior', 'mage', 'rogue']) for (const level of [3, 6, 10, 14, 18, 24, 29]) {
  const s = L.pcState(level >= 15 ? { cls, level, kit: 'aoe', prof: 4, learned: true, learnedProf: 3, gear: { rank: 'E', weapon: 'fine', armor: 'fine' }, evolution: ['normal', { warrior: 'offense', mage: 'arcane', rogue: 'precision' }[cls]] }
    : { cls, level, kit: 'aoe', prof: level >= 9 ? 3 : 2, learned: level >= 5, learnedProf: 2, gear: level >= 5 ? 'fine' : 'starter' });
  const pc = best(s, s.entities.pc.sheet);
  s.rng.seed = 5; s.entities.npc1 = { id: 'npc1', kind: 'npc', name: 'companion', template: 'adventurer', class: cls, level, status: 'alive', location: s.scene.location };
  materialise(s, c, new Dice(77), (e) => applyEvent(s, e), 'npc1');
  const sh = s.entities.npc1.sheet; const npc = best(s, sh);
  rows.push({ cls, level, pc, npc, npcStats: sh.stats, npcSkills: sh.skills, npcGear: Object.values(sh.equipment || {}).map((g) => `${g.name} ${g.atk || g.matk || ''}${g.def ? ' DEF ' + g.def : ''}`),
    ratio: { raw: +(npc.raw / pc.raw).toFixed(2), hp: +(npc.hp / pc.hp).toFixed(2), def: npc.def - pc.def } });
}
fs.writeFileSync(path.join(out, 'companion_results.json'), JSON.stringify(rows, null, 1));
for (const r of rows) console.log(r.cls, r.level, 'PC raw', r.pc.raw, 'hp', r.pc.hp, 'def', r.pc.def, '| NPC raw', r.npc.raw, 'hp', r.npc.hp, 'def', r.npc.def, '| ratio raw', r.ratio.raw, 'hp', r.ratio.hp, '|', r.npcGear.join(', '), '|', Object.keys(r.npcSkills).join(','));
