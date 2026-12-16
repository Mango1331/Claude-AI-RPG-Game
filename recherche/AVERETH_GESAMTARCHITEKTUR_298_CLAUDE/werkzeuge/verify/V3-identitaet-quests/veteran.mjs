// Own check of C1-05: engine board pool per hall and rank, populations/dungeon levels by level window (read-only).
const A = '/home/user/a0/avereth-engine';
const { registered } = await import(A + '/tests/v4/chain_lib.js');
const { today, hallOfSettlement, supportedRanks } = await import(A + '/src/v4/domain.js');
const { planBoard, familiesOf, worldView, contractReward } = await import(A + '/src/v4/quests/index.js');
const { regionalProfiles } = await import(A + '/src/v4/habitats.js');
const { atlasPlaces } = await import(A + '/src/v4/geography.js');
const { g } = await registered({ board: null });
const content = g.content;
const base = structuredClone(g.state());
for (const [id, q] of Object.entries(base.quests)) if (q.status === 'listed') delete base.quests[id];
const branches = Object.values(base.places).filter(p => p.kind === 'settlement' && hallOfSettlement(base, p.id));
for (const p of branches) {
  const sup = supportedRanks(base, content, p.id);
  const out = [];
  for (const rank of ['Novice', 'Proven', 'Veteran', 'Elite']) {
    const s = structuredClone(base);
    const need = { branch: p.id, rank, day: today(s), missing: 5, have: [] };
    const plan = planBoard(s, content, need, familiesOf(content));
    const w = worldView(s, content, need);
    const pops = w.populations();
    const maxPop = Math.max(0, ...pops.map(x => x.levels[1]));
    const lv = w.levels();
    out.push(`${rank}: pool=${plan.pool} offers=${plan.offers.length} pops=${pops.length} maxPopLvl=${maxPop} dungeonLevelsFit=${lv.length}`);
  }
  console.log(p.id, p.sub, 'supported=' + sup.join('/'), '\n   ' + out.join('\n   '));
}
// world-wide: any population profile with levels >= 30 in the whole atlas?
let n = 0, hi = 0, max = 0;
for (const [id, row] of atlasPlaces) { if (row.type !== 'wild') continue; for (const pr of regionalProfiles(id)) { n++; if (pr.levels[0] >= 30) hi++; max = Math.max(max, pr.levels[1]); } }
console.log('atlas wild profiles', n, 'with min level >=30:', hi, 'max level in any profile:', max);
// dungeons in content
for (const [id, d] of content.dungeons || []) console.log('dungeon', id, JSON.stringify(d.rank), JSON.stringify(d.levels));
console.log('reward L35 standard', JSON.stringify(contractReward(content, { level: 35, qtype: 'standard', scope: 0.5 })), 'L29', JSON.stringify(contractReward(content, { level: 29, qtype: 'standard', scope: 0.5 })));
