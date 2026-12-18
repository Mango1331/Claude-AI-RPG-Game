// Cross-check core path against play path (Tactical 05 §2.1 duty 3) on paired seeds, per category:
//   opening (initiative, out of reach, foe opens) · groups (mixed kinds, companions, persons) · items (potions, arrows)
//   · resources (MP/STA skills, wards) · xp (endEncounterEvents) · loot (play path only: named, not compared)
// Both paths start from the same adventurer state and dice and use the same policy. Per run the result compares
// outcome, rounds, his HP/MP/STA after, items used and XP; on a difference it names the first differing record.
// A category passes when every run agrees. Core results of a category that does not pass are not to be reported.
import { createAdventurer } from '../core/adventurer.mjs';
import { fight } from './fight.mjs';

export const CATEGORIES = {
  opening: [
    { id: 'reach-melee', spec: { cls: 'warrior', level: 5 }, situation: { foes: [{ anchor: 'wolf', level: 5, count: 1 }], band: 'ENGAGED' } },
    { id: 'approach-melee', spec: { cls: 'warrior', level: 5 }, situation: { foes: [{ anchor: 'wolf', level: 5, count: 2 }], band: 'MEDIUM' } },
    { id: 'foe-opens', spec: { cls: 'warrior', level: 4, potions: { hp: 1 } }, situation: { foes: [{ anchor: 'boar', level: 5, count: 1 }], band: 'SHORT', opening: 'foe' } },
    // Etappe 5: a group that opens (every attacker commits on its own; the play path booked only the first before)
    { id: 'group-opens', spec: { cls: 'mage', level: 3, kit: 'single' }, situation: { foes: [{ anchor: 'wolf', level: 4, count: 3 }], band: 'MEDIUM', opening: 'foe' } },
  ],
  groups: [
    { id: 'mixed-kinds', spec: { cls: 'mage', level: 8, potions: { hp: 2, mp: 1 } }, situation: { foes: [{ anchor: 'goblin', level: 7, count: 2 }, { anchor: 'goblin_shaman', level: 8, count: 1 }], band: 'MEDIUM' } },
    { id: 'companion', spec: { cls: 'rogue', level: 6, potions: { hp: 2 }, companions: [{ cls: 'warrior', level: 6 }] }, situation: { foes: [{ anchor: 'wolf', level: 7, count: 4 }], band: 'SHORT' } },
    { id: 'persons', spec: { cls: 'warrior', level: 6, potions: { hp: 2 } }, situation: { foes: [{ npc: 'bandit', level: 5, count: 2 }], band: 'MEDIUM' } },
  ],
  items: [
    { id: 'potions', spec: { cls: 'warrior', level: 3, potions: { hp: 3 } }, situation: { foes: [{ anchor: 'wolf', level: 5, count: 2 }], band: 'SHORT' } },
    { id: 'bow', spec: { cls: 'rogue', level: 6, gear: { weapon: 'fine', bow: true, arrows: 12 } }, situation: { foes: [{ anchor: 'boar', level: 6, count: 1 }], band: 'LONG' } },
  ],
  resources: [
    { id: 'mage-mp', spec: { cls: 'mage', level: 10, kit: 'single', potions: { mp: 1 } }, situation: { foes: [{ anchor: 'skeleton', level: 10, count: 2 }], band: 'MEDIUM' } },
    { id: 'rogue-sta', spec: { cls: 'rogue', level: 10, potions: { sta: 1 } }, situation: { foes: [{ anchor: 'goblin', level: 10, count: 3 }], band: 'SHORT' } },
  ],
  xp: [
    { id: 'elite', spec: { cls: 'mage', level: 12 }, situation: { foes: [{ anchor: 'boar', level: 13, type: 'elite' }], band: 'SHORT' } },
    { id: 'level-gap', spec: { cls: 'warrior', level: 15 }, situation: { foes: [{ anchor: 'wolf', level: 9, count: 3 }], band: 'SHORT' } },
  ],
};

const recKey = (r) => `${r.round}|${r.actor}|${r.kind}|${r.target ?? ''}|${(r.strikes || []).map((k) => `${k.target}:${k.hp_after}`).join(',')}`;

/** One paired run of a case: play and core from the same state, same dice, same profile. */
export function pairRun(c, cs, seed, profile = 'natürlich') {
  const out = {};
  for (const path of ['play', 'core']) {
    const a = createAdventurer(c, cs.spec, { seed, profile });
    out[path] = fight(a, { ...cs.situation, tag: 'x' }, { path, trace: 'none', keepRecords: true });
  }
  const same = (k) => JSON.stringify(out.play[k]) === JSON.stringify(out.core[k]);
  const diff = ['outcome', 'rounds', 'after', 'items_used', 'xp'].filter((k) => !same(k));
  let first = null;
  if (diff.length) {
    const P = out.play.records, K = out.core.records, n = Math.min(P.length, K.length);
    for (let i = 0; i < n; i++) if (recKey(P[i]) !== recKey(K[i])) { first = { index: i, play: recKey(P[i]), core: recKey(K[i]) }; break; }
    if (!first && P.length !== K.length) first = { index: n, play: P[n] ? recKey(P[n]) : 'end', core: K[n] ? recKey(K[n]) : 'end' };
  }
  return { case: cs.id, seed, agree: !diff.length, diff, first, play: pick(out.play), core: pick(out.core), loot_play: out.play.items_gained };
}
const pick = (r) => ({ outcome: r.outcome, rounds: r.rounds, after: r.after, items_used: r.items_used, xp: r.xp });

/** The cross-check over all categories: per category the share of agreeing runs and the differences. */
export function crosscheck(c, { seeds = 8, seed0 = 900, profile = 'natürlich', only = null } = {}) {
  const report = {};
  for (const [cat, cases] of Object.entries(CATEGORIES)) {
    if (only && !only.includes(cat)) continue;
    const runs = [];
    for (const cs of cases) for (let i = 0; i < seeds; i++) runs.push(pairRun(c, cs, seed0 + i, profile));
    report[cat] = { runs: runs.length, agree: runs.filter((r) => r.agree).length, pass: runs.every((r) => r.agree), differences: runs.filter((r) => !r.agree) };
  }
  report.loot = { pass: null, note: 'loot is booked on the play path only (lootEvents in persistCombat); the core path reports none: named deviation, core loot is never reported' };
  return report;
}
