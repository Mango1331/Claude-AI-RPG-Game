// F5: je Zug Budgetrest nach dem Packen und KNOWN-PEOPLE-Anteil (.279), nur lesend.
//   node f5_social_rows.mjs <checkout>/avereth-engine a.jsonl b.jsonl …
import fs from 'node:fs'; import path from 'node:path';
const [engine, ...files] = process.argv.slice(2);
const E = path.resolve(engine);
const { turnBlock } = await import(path.join(E, 'src/host.js'));
const { loadContentPack } = await import(path.join(E, 'src/content.js'));
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(E, 'content', n), 'utf8')));
for (const file of files) {
  const chat = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
  const users = chat.map((m, i) => (m.is_user && m.extra?.avereth?.events?.length ? i : -1)).filter((i) => i > 0).slice(-30);
  let starved = 0, withRoom = 0, n = 0; const rows = [];
  for (const u of users) {
    const d = turnBlock(chat, u, content, { budget: 1400, rulesBudget: 800, recentTurns: 4 }).context.diagnostics;
    const s = d.social; if (!s || !(s.entries.length || s.dropped.length)) continue; n++;
    const p0 = d.delivered.filter(x => !x.own).reduce((a, x) => a + x.tokens, 0); // budgeted delivered
    const left = d.budget - d.budgetedTokens;
    const droppedP1 = d.dropped.filter(x => ['present','party','settlement','goals','features','learning_sources'].includes(x.name)).map(x => `${x.name}:${x.tokens}`);
    if (!s.entries.length) { starved++; if (left >= 120) withRoom++; }
    rows.push(`u${u} used ${d.budgetedTokens} left ${left} overflow ${d.overflow} allowance ${s.allowance} kept ${s.entries.length} dropped ${s.dropped.length} | dropped prio1 ${droppedP1.join(',')}`);
  }
  console.log(path.basename(path.dirname(file)), `turns with KNOWN PEOPLE candidates ${n}, none kept ${starved}, of them with >=120 tokens left unused after packing ${withRoom}`);
  console.log(rows.slice(-8).join('\n'));
}
