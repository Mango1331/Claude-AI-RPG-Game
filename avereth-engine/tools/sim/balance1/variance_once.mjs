// one-off: does a wider damage variance soften the group cliffs? Dice.prototype.variance replaced in memory only.
import { loadEngine } from '../../../tools/sim/core/engine.mjs';
import { createAdventurer } from '../../../tools/sim/core/adventurer.mjs';
import { fight } from '../../../tools/sim/tactics/fight.mjs';
import { Dice } from '../../../src/rng.js';
const { c } = await loadEngine(null);
const orig = Dice.prototype.variance;
const widths = [[90, 110], [75, 125], [50, 150]];
const cells = [['warrior', 5, 'goblin', 3], ['warrior', 12, 'goblin', 3], ['warrior', 8, 'goblin', 3], ['mage', 12, 'goblin', 3], ['rogue', 12, 'goblin', 2], ['warrior', 12, 'spirit', 2], ['mage', 12, 'spirit', 2], ['warrior', 12, 'ogre', 1], ['warrior', 5, 'goblin', 2], ['warrior', 12, 'goblin', 2]];
const N = 80;
console.log('cell | win/death/fled of', N, 'for variance', widths.map((w) => w.join('-')).join(' | '));
for (const [cls, level, foe, count] of cells) {
  const out = [];
  for (const [lo, hi] of widths) {
    Dice.prototype.variance = function (label = 'variance') { const v = (lo + Math.floor(this.next() * (hi - lo + 1))) / 100; this.log.push({ kind: 'variance', label, value: v, n: this.n - 1 }); return v; };
    const t = { win: 0, death: 0, fled: 0 };
    for (let s = 1; s <= N; s++) {
      const a = createAdventurer(c, { cls, level, kit: 'aoe', stats: 'balanced', potions: { hp: 1 } }, { seed: 1000 + s, profile: 'natürlich' });
      const r = fight(a, { tag: 't', foes: [{ anchor: foe, level, count }], band: 'MEDIUM', opening: 'foe' }, { path: 'play', trace: 'none' });
      t[r.outcome] = (t[r.outcome] || 0) + 1;
    }
    out.push(`${t.win}/${t.death}/${t.fled}`);
  }
  Dice.prototype.variance = orig;
  console.log(`${cls} L${level} ${count}×${foe} | ${out.join(' | ')}`);
}
