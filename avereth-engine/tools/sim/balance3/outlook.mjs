// Balancing III · mathematical outlook on D and C (no dice, no fight): the lab simulates F and E only (createCharacter
// refuses levels above 29), so beyond L29 the PC is extrapolated LINEARLY from his engine profile at L22 and L29 (every
// derived value of a fixed build grows linearly with the level; gear of a higher Rank is added by the content's rank
// scaling, per_rank_index 0.75 on the E reference values). Creatures come from the engine's scaleCreature under each
// curve (product, 0.0015 g², 0.003 (g-13)², and the PC side's HP +8 per level). Output: hits to kill (HTK) and to die
// (HTD) of a single foe, the Lanchester threat of 1/2/3 foes (HP share he loses; above 1 he dies), and what a level gap
// of +3/+6 is worth (foe HP×ATK against the equal-level foe). Marked as model, not engine result.
// node tools/sim/balance3/outlook.mjs [--json out.json]
import fs from 'node:fs';
import { loadEngine } from '../core/engine.mjs';
import { pcProfile, threat } from '../balance1/curves.mjs';
import { scaleCreature } from '../../../src/npcgen.js';

const CURVES = {
  product: null,
  scale_q15: { id: 'q15', patches: [{ target: 'rules.json:lab_rules', set: { scaling_quad: { hp: 0.0015, atk: 0.0015 } } }] },
  scale_q3_from13: { id: 'q3f13', patches: [{ target: 'rules.json:lab_rules', set: { scaling_quad: { hp: 0.003, atk: 0.003, from: 13 } } }] },
};
const LEVELS = [15, 22, 29, 30, 37, 44, 45, 52, 59];
const RANK = (L) => (L < 15 ? 'F' : L < 30 ? 'E' : L < 45 ? 'D' : 'C');
const RI = { F: 0, E: 1, D: 2, C: 3 };
const FOES = ['goblin', 'wolf', 'spirit', 'ogre'];

/** His profile at L: the engine's up to L29, beyond it the linear continuation of L22 → L29; gear of his Rank. */
function pcAt(cls, L, hpPerLevelExtra = 0) {
  const base = (lv) => pcProfile(cls, lv, 'balanced', 'starter', 'single');
  let p;
  if (L <= 29) p = base(L);
  else {
    const a = base(22), b = base(29), t = (L - 29) / 7, lin = (x, y) => Math.round(y + (y - x) * t);
    p = { ...b, level: L, hp: lin(a.hp, b.hp), mp: lin(a.mp, b.mp), def: lin(a.def, b.def), mdef: lin(a.mdef, b.mdef), init: lin(a.init, b.init),
      attacks: Object.fromEntries(Object.entries(b.attacks).map(([k, v]) => [k, { ...v, power: v.power + (v.power - a.attacks[k].power) * t }])), extrapolated: true };
  }
  // gear of his Rank: the starter values (F) raised by the rank scaling (×(1 + 0.75 R) on weapon ATK/MATK and armour DEF)
  const f = 1 + 0.75 * RI[RANK(L)];
  const wpn = 10, arm = 6; // the ruleset-2 starter weapon (ATK/MATK 10) and heavy armour (DEF 6)
  const gearAdd = Math.round(wpn * (f - 1)), defAdd = Math.round(arm * (f - 1));
  p = { ...p, hp: p.hp + hpPerLevelExtra * (L - 1), def: p.def + (cls === 'warrior' ? defAdd : Math.round(defAdd / 2)),
    attacks: Object.fromEntries(Object.entries(p.attacks).map(([k, v]) => [k, { ...v, power: v.power + gearAdd }])) };
  return p;
}

const out = [];
for (const [curve, variant] of Object.entries(CURVES)) {
  const { c } = await loadEngine(variant);
  for (const hpX of curve === 'scale_q15' ? [0] : [0, 3]) {
    for (const cls of ['warrior', 'mage', 'rogue']) for (const L of LEVELS) {
      const pc = pcAt(cls, L, hpX);
      for (const id of FOES) {
        const prof = (lv) => { const q = scaleCreature(c.anchors.get(id), lv, 'normal', c); return { id, level: lv, hp: q.max_hp, atk: q.atk, def: q.def, mdef: q.mdef, magical: q.attack.damage_type === 'magical' }; };
        const f0 = prof(L), f3 = prof(L + 3), f6 = prof(L + 6);
        const t = [1, 2, 3].map((n) => threat(pc, f0, n));
        out.push({ curve: hpX ? `${curve}+player_hp8` : curve, cls, L, rank: RANK(L), foe: id, extrapolated: !!pc.extrapolated, pc_hp: pc.hp, foe_hp: f0.hp, foe_atk: f0.atk,
          htk: t[0].htk, inc: t[0].inc, htd: Math.ceil(pc.hp / Math.max(1, t[0].inc)), threat: t.map((x) => x.share),
          gap3: +((f3.hp * f3.atk) / (f0.hp * f0.atk)).toFixed(2), gap6: +((f6.hp * f6.atk) / (f0.hp * f0.atk)).toFixed(2) });
      }
    }
  }
}
const arg = process.argv.indexOf('--json');
if (arg > 0) fs.writeFileSync(process.argv[arg + 1], JSON.stringify(out, null, 1));
console.log('| curve | class | L | rank | foe | HTK | HTD | threat n=1/2/3 | +3 / +6 levels worth |');
console.log('|---|---|---|---|---|---|---|---|---|');
for (const r of out.filter((x) => ['goblin', 'spirit'].includes(x.foe) && [15, 29, 30, 44, 45, 59].includes(x.L)))
  console.log(`| ${r.curve} | ${r.cls} | ${r.L}${r.extrapolated ? '*' : ''} | ${r.rank} | ${r.foe} | ${r.htk} | ${r.htd} | ${r.threat.join(' / ')} | ${r.gap3} / ${r.gap6} |`);
