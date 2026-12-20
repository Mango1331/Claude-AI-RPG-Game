// Probe P5: what the F->E class development actually offers and changes (real classDrafts/acceptClass), read-only.
import { load, character, simulate } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import { classDrafts, offerClass, acceptClass, classText } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/class_growth.js';
import { deriveCharacter, rawPower } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/derived.js';
import { effectiveStats } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/passives.js';
import { applyEvent } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/state.js';
const c = await load();
const kits = {
  warrior: { skills: ['warrior.heavy_slash', 'warrior.wake_cut'], stats: { STR: 1, VIT: 1 }, main: 'warrior.heavy_slash' },
  mage: { skills: ['mage.flame_lance', 'mage.arcane_bolt'], stats: { INT: 1, VIT: 1 }, main: 'mage.flame_lance' },
  rogue: { skills: ['rogue.long_lunge', 'rogue.piercing_thrust'], stats: { AGI: 1, VIT: 1 }, main: 'rogue.long_lunge' },
};
const book = (s, evs) => { for (const e of evs) applyEvent(s, e); };
for (const [cls, k] of Object.entries(kits)) {
  const s = character(c, { class: cls, level: 15, skills: k.skills, stats: k.stats });
  // synthetic career: he used his two techniques in a few won fights (what an ordinary F career leaves)
  const style = {}; for (const id of k.skills) for (const t of c.skills.get(id).tags || []) style[t] = (style[t] || 0) + 6; style.offense = 12;
  book(s, [{ t: 'career.recorded', d: { source: 'probe:career', stats: { fights_won: 12 }, feats: [], style } }]);
  const sh = s.entities.pc.sheet, sk = c.skills.get(k.main);
  const before = deriveCharacter(sh, c), rawB = rawPower(sk, effectiveStats(sh, c), before);
  const drafts = classDrafts(s, c);
  console.log(`== ${cls} L15 (${JSON.stringify(sh.stats)}), ${k.main} raw ${rawB.toFixed(1)}, HP ${before.maxHp} MP ${before.maxMp} STA ${before.maxSta}`);
  for (const d of drafts) {
    const copy = structuredClone(s); const o = offerClass(copy, c, [d]); book(copy, o.events);
    const r = acceptClass(copy, c, d.def.id); if (r.refuse) { console.log('refused', r.refuse); continue; }
    book(copy, r.events);
    const sh2 = copy.entities.pc.sheet, after = deriveCharacter(sh2, c), rawA = rawPower(sk, effectiveStats(sh2, c), after);
    const costB = sk.cost.amount, cut = (sh2.evolution.trait.effects.find((e) => e.kind === 'cost_reduction' && (!e.tag || (sk.tags || []).includes(e.tag)) && e.resource === sk.cost.resource)?.pct || 0);
    console.log(`  ${classText(d.def)} | main raw ${rawA.toFixed(1)} (${((rawA / rawB - 1) * 100).toFixed(1)}%), main cost -${cut}%, HP ${after.maxHp} MP ${after.maxMp} STA ${after.maxSta} DEF ${after.def}`);
  }
}
