// Probe P3: a guild career on the engine's real boards. Each day the board is posted (postBoard); the player takes ONE
// notice (policy: max Quest XP, or the first listed), it is treated as done that day (no fight simulated), Quest XP is
// awarded by the engine's awardXp; combat XP is added as an estimate (+85 % of the quest XP, the 54/46 split of the
// adventure simulation lab 07). Promotion by the engine's own promotion(). Read-only, on a clone.
import { registered } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tests/v4/chain_lib.js';
import { applyEvent } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/state.js';
import { today, listingsOf, listedToday } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/domain.js';
import { planBoard, familiesOf } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/quests/index.js';
import { postBoard, promotion } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/guild.js';
import { awardXp } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/progression.js';
const policy = process.argv[2] || 'maxxp';
const combat = Number(process.argv[3] ?? 0.85);
const GAP = process.argv[4] === 'gap';
import { rankOf, rankIndex } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/derived.js';
const { g } = await registered({ board: null });
const content = g.content;
const s = structuredClone(g.state());
const emit = (e) => applyEvent(s, e);
const branch = s.guild.membership.branch;
const log = [];
let firstL15 = null, firstProven = null, veteranDay = null, emptyDays = 0;
for (let d = 0; d < 120; d++) {
  s.clock.minute = 600 + d * 1440;
  const rank = s.guild.membership.rank;
  const p = promotion(s, content);
  if (p.eligible) { s.guild.membership.rank = p.next; if (p.next === 'Proven') firstProven = d + 1; if (p.next === 'Veteran') veteranDay = d + 1; }
  const r = s.guild.membership.rank;
  // the rank-spanning board (positive user feedback U37): he may read every board up to his rank
  const ranks = content.rules.guild.ranks.slice(0, content.rules.guild.ranks.indexOf(r) + 1);
  const offers = [];
  for (const rk of ranks) {
    const have = listingsOf(s, branch, rk).filter(q => listedToday(s, q)).map(q => q.id);
    const need = { branch, rank: rk, day: today(s), missing: Math.max(0, 5 - have.length), have };
    const plan = planBoard(s, content, need, familiesOf(content));
    postBoard(s, content, { ...need, offers: plan.offers }, emit);
    offers.push(...listingsOf(s, branch, rk).filter(q => listedToday(s, q)));
  }
  if (!offers.length) { emptyDays++; log.push({ day: d + 1, rank: r, level: s.entities.pc.sheet.level, took: null }); continue; }
  const pick = policy === 'maxxp' ? [...offers].sort((a, b) => b.settle.full.xp - a.settle.full.xp)[0] : offers[0];
  const q = s.quests[pick.id];
  q.status = 'completed'; q.result = 'full'; q.taker = 'pc';
  q.history.push({ turn: s.turn, minute: s.clock.minute, status: 'active' }, { turn: s.turn, minute: s.clock.minute, status: 'completed' });
  const gapKey = String(Math.max(-2, Math.min(3, rankIndex(rankOf(q.level, content), content) - rankIndex(rankOf(s.entities.pc.sheet.level, content), content))));
  const f = GAP ? content.rules.xp.rank_gap[gapKey] : 1;
  for (const e of awardXp(s.entities.pc.sheet, Math.round(q.settle.full.xp * f * (1 + combat)), content, 'probe')) emit(e);
  s.entities.pc.sheet.gold += q.payout_gold;
  if (!firstL15 && s.entities.pc.sheet.level >= 15) firstL15 = d + 1;
  log.push({ day: d + 1, rank: r, level: s.entities.pc.sheet.level, took: `${q.title} (L${q.level}, ${q.payout_gold}g, ${q.settle.full.xp}xp)` });
}
const taken = log.filter(x => x.took);
console.log(`policy ${policy}, combat XP factor +${combat}: L15 on day ${firstL15}, Proven on day ${firstProven}, Veteran on day ${veteranDay}, days without any offer ${emptyDays}, final level ${s.entities.pc.sheet.level}, gold ${s.entities.pc.sheet.gold}`);
const reps = {}; for (const x of taken) { const k = x.took.replace(/ \(.*/, ''); reps[k] = (reps[k] || 0) + 1; }
console.log('contracts taken', taken.length, 'distinct titles', Object.keys(reps).length, 'top repeats', JSON.stringify(Object.entries(reps).sort((a, b) => b[1] - a[1]).slice(0, 6)));
for (const x of log.filter((x, i) => i < 8 || [firstL15, firstProven, veteranDay].includes(x.day) || (veteranDay && x.day >= veteranDay && x.day < veteranDay + 3))) console.log(JSON.stringify(x));
