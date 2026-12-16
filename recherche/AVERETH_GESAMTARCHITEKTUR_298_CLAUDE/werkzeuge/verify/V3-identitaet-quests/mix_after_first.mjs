// C1-09 check: Novice board mix for a player who has already taken a contract (start-fight rule off), vs fresh.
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
const SEEDS = Number(process.argv[2] || 100);
for (const took of [false, true]) {
  const b = structuredClone(base);
  if (took) b.quests['quest.fake_done'] = { id: 'quest.fake_done', kind: 'guild_contract', status: 'completed', rank: 'Novice', title: 'x', objectives: [], history: [{ status: 'active', turn: 1, minute: 0 }, { status: 'completed', turn: 2, minute: 10 }], source: { branch: 'loc.alderwatch' } };
  let boards = 0, nc = 0, notices = 0, cn = 0;
  for (const branch of halls) for (let seed = 1; seed <= SEEDS; seed++) {
    const s = structuredClone(b); s.rng = { ...s.rng, seed };
    const p = planBoard(s, content, { branch, rank: 'Novice', day: today(s), missing: 5, have: [] }, fams);
    boards++; notices += p.offers.length; cn += p.offers.filter(o => o.combat).length;
    if (p.offers.some(o => !o.combat)) nc++;
  }
  console.log(took ? 'after first contract' : 'fresh (start fight)', 'boards', boards, 'combat share', (100 * cn / notices).toFixed(1) + '%', 'boards with >=1 non-combat', (100 * nc / boards).toFixed(1) + '%');
}
