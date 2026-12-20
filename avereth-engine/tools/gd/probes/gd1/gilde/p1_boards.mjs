// Probe P1: board turnover over N days at several halls, for a player who already took a contract (no start rule).
// Read-only: works on a structuredClone of the registered start; no model call.
import { registered } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tests/v4/chain_lib.js';
import { applyEvent } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/state.js';
import { today, listingsOf, listedToday } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/domain.js';
import { planBoard, familiesOf } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/quests/index.js';
import { postBoard } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/guild.js';
const DAYS = Number(process.argv[2] || 30);
const { g } = await registered({ board: null });
const content = g.content;
const base = structuredClone(g.state());
// pretend he already took one contract (so the first-board start fight rule does not apply)
const fake = Object.values(base.quests).find(q => q.status === 'listed');
fake.history.push({ turn: 1, minute: 0, status: 'active' });
fake.status = 'abandoned';
const halls = Object.values(base.places).filter(p => p.kind === 'settlement').map(p => p.id);
const out = {};
for (const branch of halls) for (const rank of ['Novice', 'Proven', 'Veteran']) {
  const s = structuredClone(base);
  const emit = (e) => applyEvent(s, e);
  const rows = [];
  let empty = 0;
  for (let d = 0; d < DAYS; d++) {
    s.clock.minute = 600 + d * 1440;
    const have = listingsOf(s, branch, rank).filter(q => listedToday(s, q)).map(q => q.id);
    const need = { branch, rank, day: today(s), missing: Math.max(0, 5 - have.length), have };
    let plan;
    try { plan = planBoard(s, content, need, familiesOf(content)); } catch (e) { rows.push({ err: e.message }); break; }
    if (!plan.offers.length && !have.length) empty++;
    const before = new Set(Object.keys(s.quests));
    try { postBoard(s, content, { ...need, offers: plan.offers }, emit); } catch (e) { rows.push({ err: e.message }); break; }
    for (const id of Object.keys(s.quests)) if (!before.has(id)) {
      const q = s.quests[id];
      rows.push({ day: d + 1, family: q.family, title: q.title, level: q.level, qtype: q.qtype, gold: q.payout_gold, xp: q.settle.full.xp,
        partial: !!q.tiers.partial, window: q.objectives.some(o => o.window), blocks: q.objectives.map(o => o.block).join('+'), pool: plan.pool });
    }
  }
  out[`${branch}|${rank}`] = { empty, rows };
}
const fs = await import('node:fs');
fs.writeFileSync('/tmp/claude-0/s/406437854696/scratchpad/gd1/gilde/p1_boards.json', JSON.stringify(out));
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
for (const [k, v] of Object.entries(out)) {
  const r = v.rows.filter(x => !x.err);
  if (!r.length) { console.log(k, 'NO OFFERS', v.rows[0]?.err || '', 'emptyDays', v.empty); continue; }
  const fam = {}; for (const x of r) fam[x.family] = (fam[x.family] || 0) + 1;
  const titles = new Set(r.map(x => x.title.replace(/ · .*/, '').replace(/ at .*/, '').replace(/: .*/, '')));
  const full = new Set(r.map(x => x.title));
  const lv = r.map(x => x.level);
  console.log(`${k} n=${r.length} pool=${r[0].pool} distinctFull=${full.size} distinctFrames=${titles.size} lv ${Math.min(...lv)}-${Math.max(...lv)} gold avg ${Math.round(sum(r.map(x=>x.gold))/r.length)} xp avg ${Math.round(sum(r.map(x=>x.xp))/r.length)} partial ${r.filter(x=>x.partial).length} window ${r.filter(x=>x.window).length} emptyDays ${v.empty}`);
  console.log('   fam', JSON.stringify(fam));
}
