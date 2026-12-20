// Read-only probe: XP curve, kills/quests per level across ranks F..S, from the A0 .324 content and progression code.
import { readFileSync } from 'node:fs';
import path from 'node:path';
const ROOT = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { loadContentPack, indexContent } = await import(path.join(ROOT, 'src/content.js'));
const { defeatXp, questXp } = await import(path.join(ROOT, 'src/progression.js'));
const pack = await loadContentPack(async (p) => JSON.parse(readFileSync(path.join(ROOT, 'content', p), 'utf8')));
const content = pack;
const bands = content.rules.ranks.bands;
const need = (L) => L * content.rules.progression.xp_to_next_per_level;
console.log('rank | levels | XP to cross band | XP same-level normal kill at band start/end | kills to cross (same lvl) | standard quest XP @rec=start | quests to cross');
for (const b of bands) {
  let total = 0; for (let L = b.min; L <= b.max; L++) total += need(L);
  const k0 = defeatXp(b.min, 'normal', b.rank, content), k1 = defeatXp(b.max, 'normal', b.rank, content);
  // average kills if every kill is same-level normal
  let kills = 0; for (let L = b.min; L <= b.max; L++) kills += need(L) / defeatXp(L, 'normal', b.rank, content);
  const q0 = questXp(b.min, 'standard', content), q1 = questXp(b.max, 'standard', content);
  let quests = 0; for (let L = b.min; L <= b.max; L++) quests += need(L) / questXp(L, 'standard', content);
  console.log(`${b.rank} | ${b.min}-${b.max} | ${total} | ${k0} / ${k1} | ${kills.toFixed(1)} | ${q0} / ${q1} | ${quests.toFixed(1)}`);
}
// Level ratio: XP needed for level L vs XP of a same-level kill is constant -> kills per level?
for (const L of [1,5,10,14,15,20,29,30,45,60,90]) {
  const r = content.rules.ranks.bands.find(b=>L>=b.min&&L<=b.max).rank;
  console.log(`L${L} (${r}): need ${need(L)}; same-level kill ${defeatXp(L,'normal',r,content)} -> ${(need(L)/defeatXp(L,'normal',r,content)).toFixed(2)} kills; L-4 kill ${defeatXp(Math.max(1,L-4),'normal',r,content)}; elite ${defeatXp(L,'elite',r,content)}; boss ${defeatXp(L,'boss',r,content)}; next-rank kill (L+15) ${defeatXp(L+15,'normal',r,content)}`);
}
// Proficiency: PP base 12, promotions 75/100/150 by complexity -> fights per P-level
const pr = content.rules.proficiency; const fb = content.rules.f_balance.promotion_progress; // skills.js:296 reads f_balance
for (const c of ['1','2','3']) for (const aff of [1, 1.5]) { const per = Math.round(pr.award.base_pp*aff); console.log(`Complexity C${c} (active f_balance ${fb[c]} PP/promotion; core table ${pr.promotion_progress[c]}), affinity ${aff}: ${per} PP/fight -> P1->P5 = ${(4*fb[c]/per).toFixed(1)} qualifying fights`); }
console.log('PP gate: offensive F skills vs foes down to PC level -', pr.award.challenge.offensive_f_levels_below, '; others -', pr.award.challenge.levels_below);
