// Per hall and rank (Novice, Proven), 200 seeds: share of boards with >=1 non-combat notice, family mix, plan time.
const A = '/home/user/a0/avereth-engine';
const { registered } = await import(A + '/tests/v4/chain_lib.js');
const { today, hallOfSettlement } = await import(A + '/src/v4/domain.js');
const { planBoard, familiesOf } = await import(A + '/src/v4/quests/index.js');
const { g } = await registered({ board: null });
const content = g.content;
const base = structuredClone(g.state());
for (const [id, q] of Object.entries(base.quests)) if (q.status === 'listed') delete base.quests[id];
const halls = Object.values(base.places).filter((p) => p.kind !== 'realm' && hallOfSettlement(base, p.id)).map((p) => p.id);
const fams = familiesOf(content);
const SEEDS = Number(process.argv[2] || 200);
const times = [];
for (const rank of ['Novice', 'Proven']) {
  const total = {};
  let nonCombatBoards = 0, boards = 0, notices = 0, combatNotices = 0;
  const perHall = {};
  for (const branch of halls) {
    let nc = 0;
    for (let seed = 1; seed <= SEEDS; seed++) {
      const s = structuredClone(base); s.rng = { ...s.rng, seed };
      const need = { branch, rank, day: today(s), missing: 5, have: [] };
      const p = planBoard(s, content, need, fams);
      times.push(p.ms);
      boards++; notices += p.offers.length;
      for (const o of p.offers) { total[o.family] = (total[o.family] || 0) + 1; if (o.combat) combatNotices++; }
      if (p.offers.some((o) => !o.combat)) { nonCombatBoards++; nc++; }
    }
    perHall[branch] = (100 * nc / SEEDS).toFixed(0) + '%';
  }
  console.log(rank, 'boards', boards, 'notices', notices, 'combat share', (100 * combatNotices / notices).toFixed(1) + '%', 'boards with a non-combat notice', (100 * nonCombatBoards / boards).toFixed(1) + '%');
  console.log('  per hall', JSON.stringify(perHall));
  console.log('  families', JSON.stringify(Object.fromEntries(Object.entries(total).sort((a, b) => b[1] - a[1]))));
}
times.sort((a, b) => a - b);
console.log('planBoard ms over', times.length, 'boards: median', times[Math.floor(times.length / 2)].toFixed(2), 'p95', times[Math.floor(times.length * 0.95)].toFixed(2), 'max', times.at(-1).toFixed(2));
