// Probe P2: XP curve and rewards by the product's own formulas (src/progression.js), read-only.
import { load } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tools/sim/combat.mjs';
import { defeatXp, questXp } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/progression.js';
import { rankOf } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/derived.js';
const c = await load();
const need = (L) => L * c.rules.progression.xp_to_next_per_level;
let cum = 0; const cumTo = {};
for (let L = 1; L <= 104; L++) { cumTo[L] = cum; cum += need(L); }
console.log('Cumulative XP to reach level: L15', cumTo[15], 'L30', cumTo[30], 'L45', cumTo[45], 'L60', cumTo[60], 'L75', cumTo[75], 'L90', cumTo[90]);
console.log('\nL | rank | need | same-lvl normal kill | kills/level | std quest@L | L-4 foe kill | kills/level vs L-4 | L+1-rank foe (first lvl of next rank) |');
for (const L of [1, 3, 5, 8, 10, 12, 13, 14, 15, 20, 25, 29, 30, 44, 45, 60, 75, 90]) {
  const r = rankOf(L, c);
  const same = defeatXp(L, 'normal', r, c);
  const low = defeatXp(Math.max(1, L - 4), 'normal', r, c);
  const nextMin = c.rules.ranks.bands.find((b) => b.rank === r) ? (c.rules.ranks.bands[c.rules.ranks.order.indexOf(r) + 1]?.min) : null;
  const jump = nextMin ? defeatXp(nextMin, 'normal', r, c) : null;
  console.log(`${L} | ${r} | ${need(L)} | ${same} | ${(need(L) / same).toFixed(2)} | ${questXp(L, 'standard', c)} | ${low} | ${(need(L) / low).toFixed(2)} | L${nextMin}: ${jump} (${jump ? (jump / need(L)).toFixed(2) : '-'} levels) |`);
}
// F world level supply (content): road and outdoor windows
console.log('\nF world windows:', JSON.stringify(c.rules.fe?.foes?.roads), JSON.stringify(c.monsters?.outdoor?.F?.windows || 'see monsters.json'));
// PP qualification: an offensive F skill earns PP vs foes >= PC level - 4 (others -2)
console.log('\nHighest PC level at which a foe of level X still gives offensive PP (X+4) / defensive PP (X+2):');
for (const X of [1, 3, 6, 7, 11, 14]) console.log(`foe L${X}: offensive up to PC L${X + 4}, defensive up to PC L${X + 2}`);
// Proficiency pace
const prom = c.rules.f_balance.promotion_progress;
for (const cx of [1, 2, 3]) for (const aff of [1.5, 1.25, 1, 0.75]) {
  const per = Math.round(12 * aff); const total = prom[cx] * 4; console.log(`C${cx} affinity ${aff}: ${per} PP/fight, P1->P5 ${total} PP = ${Math.ceil(total / per)} qualifying fights (or ${Math.ceil(total / per)} practice days of 60 min)`);
}
