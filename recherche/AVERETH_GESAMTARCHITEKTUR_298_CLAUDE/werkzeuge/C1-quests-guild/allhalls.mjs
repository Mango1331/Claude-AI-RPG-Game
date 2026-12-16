// Pool size and family mix of the engine board per hall and rank (read-only; imports A0 by absolute path).
const A = '/home/user/a0/avereth-engine';
const { registered } = await import(A + '/tests/v4/chain_lib.js');
const { today, hallOfSettlement, supportedRanks } = await import(A + '/src/v4/domain.js');
const { planBoard, familiesOf, worldView } = await import(A + '/src/v4/quests/index.js');
const { g } = await registered({ board: null });
const content = g.content;
const base = structuredClone(g.state());
for (const [id, q] of Object.entries(base.quests)) if (q.status === 'listed') delete base.quests[id];
const halls = Object.values(base.places).filter((p) => hallOfSettlement(base, p.id) && p.kind !== 'realm');
const ranks = ['Novice', 'Proven', 'Veteran', 'Elite'];
const rows = []; const t = [];
for (const p of halls) {
  const sup = supportedRanks(base, content, p.id);
  const row = { branch: p.id, sub: p.sub, supported: sup.join('/') };
  for (const rank of ranks) {
    const s = structuredClone(base);
    const need = { branch: p.id, rank, day: today(s), missing: 5, have: [] };
    const t0 = performance.now();
    let plan;
    try { plan = planBoard(s, content, need, familiesOf(content)); } catch (e) { row[rank] = 'ERR ' + e.message; continue; }
    t.push(performance.now() - t0);
    const fam = {}; for (const o of plan.offers) fam[o.family] = (fam[o.family] || 0) + 1;
    row[rank] = { pool: plan.pool, chosen: plan.offers.length, combat: plan.offers.filter(o=>o.combat).length, fam };
  }
  rows.push(row);
}
const sum = (rank, f) => rows.filter(f).length;
console.log('halls', rows.length);
for (const rank of ranks) {
  const pools = rows.map(r => r[rank]?.pool ?? 0);
  const empty = rows.filter(r => (r[rank]?.pool ?? 0) === 0);
  const supportedEmpty = empty.filter(r => r.supported.split('/').includes(rank));
  const short = rows.filter(r => r[rank]?.chosen < 5 && r[rank]?.pool > 0);
  const noncombat = rows.filter(r => (r[rank]?.chosen ?? 0) > (r[rank]?.combat ?? 0));
  pools.sort((a,b)=>a-b);
  console.log(rank, 'pool min/median/max', pools[0], pools[Math.floor(pools.length/2)], pools.at(-1), '| empty halls', empty.length, '| empty though rank supported there', supportedEmpty.length, '| short boards', short.length, '| boards with >=1 non-combat notice', noncombat.length);
}
t.sort((a,b)=>a-b); console.log('plan ms median', t[Math.floor(t.length/2)].toFixed(2), 'p95', t[Math.floor(t.length*0.95)].toFixed(2), 'n', t.length);
import fs from 'node:fs'; fs.writeFileSync('/tmp/claude-0/s/736343001774/scratchpad/C1-quests-guild/allhalls.json', JSON.stringify(rows, null, 1));
