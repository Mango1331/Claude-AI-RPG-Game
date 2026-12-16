// AP-06 Brettmischung: je Rang (Novice, Proven), Halle, Seed und Tag ein Brett (5 Plätze), erstes Brett (Startkampfregel
// aktiv) und spätere Bretter (start_level 0). Gezählt: Kampfanteil, Bretter mit >=1 Angebot ohne Kampf, Bretter, deren
// Pool ein Angebot ohne Kampf (außerhalb des Dungeon-Platzes) hatte, Familienanteile, Startjagd, Familien je Brett.
// Aufruf: node board_mix.mjs <avereth-engine-Verzeichnis> [seeds=40] [days=5]; Messung im Bericht: 200 Seeds, 5 Tage.
// WEIGHTS='{"supply":1}' setzt Familiengewichte für eine Alternative (nur für die Messung, rules.json bleibt).
// Der Pool wird wie in planBoard gebildet (Mitgliedschaft, ohne Gewichtung), um "Pool hatte ein Angebot ohne Kampf" zu zählen.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const A = pathToFileURL(path.resolve(process.argv[2] || 'avereth-engine')).href;
const SEEDS = Number(process.argv[3] || 40), DAYS = Number(process.argv[4] || 5);
const { registered, content } = await import(A + '/tests/v4/chain_lib.js');
const { today, hallOfSettlement } = await import(A + '/src/v4/domain.js');
const Q = await import(A + '/src/v4/quests/index.js');
const { planBoard, familiesOf, worldView, offerWhy, boundKeys, familyWhy, blockOf } = Q;
const { g } = await registered({ board: null });
if (process.env.WEIGHTS) Object.assign(content.rules.guild.board.weights, JSON.parse(process.env.WEIGHTS));

const later = { ...content, rules: { ...content.rules, guild: { ...content.rules.guild, board: { ...content.rules.guild.board, start_level: 0 } } } };
const base = structuredClone(g.state());
for (const [id, q] of Object.entries(base.quests)) if (q.status === 'listed') delete base.quests[id];
const halls = Object.values(base.places).filter((p) => p.kind !== 'realm' && hallOfSettlement(base, p.id)).map((p) => p.id);
const fams = familiesOf(content);
const dungeon = (o) => (o.parts || []).some((p) => blockOf(p.block)?.dungeon);
function poolOf(s, c, need) {   // wie planBoard Z. 367-384: Mitgliedschaft im Pool (unabhängig von der Gewichtung)
  const w = worldView(s, c, need), bound = boundKeys(s), weights = c.rules.guild.board?.weights || {}, out = [];
  for (const f of fams) {
    if (familyWhy(f) || (f.ranks && !f.ranks.includes(need.rank))) continue;
    const fw = Number.isFinite(weights[f.id]) ? weights[f.id] : f.weight ?? 1;
    if (!(fw > 0)) continue;
    try { for (const o of f.offers(w)) if (!offerWhy(w, o, bound)) out.push({ ...o, family: f.id }); } catch { /* wie planBoard: verweigert */ }
  }
  return out;
}
const pct = (a, b) => b ? (100 * a / b).toFixed(1) + '%' : '-';
const result = {};
for (const rank of ['Novice', 'Proven']) for (const [kind, c] of [['erstes', content], ['später', later]]) {
  const r = { poolCombat: {}, boards: 0, notices: 0, combat: 0, withNC: 0, poolNC: 0, missedNC: 0, start: 0, famsPerBoard: 0, fam: {}, poolFam: {}, perHall: {}, short: 0, ms: [] };
  for (const branch of halls) {
    let hb = 0, hnc = 0;
    for (let seed = 1; seed <= SEEDS; seed++) for (let d = 0; d < DAYS; d++) {
      const s = structuredClone(base); s.rng = { ...s.rng, seed }; s.clock = { ...s.clock, minute: (s.clock.minute || 0) + d * 1440 };
      const need = { branch, rank, day: today(s), missing: 5, have: [] };
      const p = planBoard(s, c, need, fams);
      const pool = poolOf(s, c, need);
      const nc = pool.filter((o) => !o.combat && !dungeon(o));
      for (const o of pool) { r.poolFam[o.family] = (r.poolFam[o.family] || 0) + 1; if (o.combat) r.poolCombat[o.family] = (r.poolCombat[o.family] || 0) + 1; }
      r.ms.push(p.ms); r.boards++; hb++; r.notices += p.offers.length; if (p.offers.length < 5) r.short++;
      r.famsPerBoard += new Set(p.offers.map((o) => o.family)).size;
      for (const o of p.offers) { r.fam[o.family] = (r.fam[o.family] || 0) + 1; if (o.combat) r.combat++; if (o.start) r.start++; }
      const has = p.offers.some((o) => !o.combat);
      if (has) { r.withNC++; hnc++; }
      if (nc.length) { r.poolNC++; if (!has) r.missedNC++; }
    }
    r.perHall[branch] = pct(hnc, hb);
  }
  r.ms.sort((a, b) => a - b);
  const famSorted = Object.fromEntries(Object.entries(r.fam).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, pct(v, r.notices)]));
  result[`${rank}/${kind}`] = { boards: r.boards, notices: r.notices, 'Kampfanteil': pct(r.combat, r.notices), 'Bretter mit Angebot ohne Kampf': pct(r.withNC, r.boards),
    'Bretter mit Nicht-Kampf im Pool': pct(r.poolNC, r.boards), 'davon ohne Nicht-Kampf-Angebot': `${r.missedNC}/${r.poolNC}`, 'Startjagd': `${r.start}/${r.boards}`,
    'Familien je Brett': (r.famsPerBoard / r.boards).toFixed(2), 'Bretter < 5': r.short, 'Familienanteil': famSorted,
    'Poolgröße je Familie (Mittel)': Object.fromEntries(Object.entries(r.poolFam).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, (v / r.boards).toFixed(1)])),
    'Kampfangebote im Pool je Familie': Object.fromEntries(Object.keys(r.poolFam).map((k) => [k, pct(r.poolCombat[k] || 0, r.poolFam[k])])),
    'Hallen': r.perHall, 'ms Median/p95': `${r.ms[r.ms.length >> 1].toFixed(2)}/${r.ms[Math.floor(r.ms.length * 0.95)].toFixed(2)}` };
}
// Determinismus: dasselbe Brett zweimal
{ const s = structuredClone(base); s.rng = { ...s.rng, seed: 7 }; const need = { branch: halls[0], rank: 'Novice', day: today(s), missing: 5, have: [] };
  const a = planBoard(structuredClone(s), content, need, fams).offers.map((o) => o.family + ':' + o.keys.join(',')), b = planBoard(structuredClone(s), content, need, fams).offers.map((o) => o.family + ':' + o.keys.join(','));
  result.deterministisch = JSON.stringify(a) === JSON.stringify(b); }
result.halls = halls; result.seeds = SEEDS; result.days = DAYS;
console.log(JSON.stringify(result, null, 1));
