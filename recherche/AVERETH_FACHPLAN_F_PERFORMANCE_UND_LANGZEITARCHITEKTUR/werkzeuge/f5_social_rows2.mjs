// F5: Zuege, in denen KNOWN PEOPLE leer bleibt, waehrend Abschnitte der Prioritaet 2 (named, dungeon) geliefert werden.
//   node f5_social_rows2.mjs <checkout>/avereth-engine a.jsonl b.jsonl …
import fs from 'node:fs'; import path from 'node:path';
const [engine, ...files] = process.argv.slice(2);
const E = path.resolve(engine);
const { turnBlock } = await import(path.join(E, 'src/host.js'));
const { loadContentPack } = await import(path.join(E, 'src/content.js'));
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(E, 'content', n), 'utf8')));
for (const file of files) {
  const chat = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
  const users = chat.map((m, i) => (m.is_user && m.extra?.avereth?.events?.length ? i : -1)).filter((i) => i > 0).slice(-30);
  let starved = 0, p2 = 0, p2tok = 0, presentDropped = 0;
  for (const u of users) {
    const d = turnBlock(chat, u, content, { budget: 1400, rulesBudget: 800, recentTurns: 4 }).context.diagnostics;
    const s = d.social; if (!s || !(s.entries.length || s.dropped.length) || s.entries.length) continue;
    starved++;
    const deliveredP2 = d.delivered.filter(x => ['named','relevant','lore'].includes(x.name) || (x.name === 'dungeon' && x.tokens < 400 && !d.delivered.some(y => y.name === 'resolved' && false)));
    if (d.dropped.some(x => x.name === 'present')) presentDropped++;
    if (deliveredP2.length) { p2++; p2tok += deliveredP2.reduce((a, x) => a + x.tokens, 0); }
  }
  console.log(path.basename(path.dirname(file)), `KNOWN PEOPLE leer in ${starved} Zuegen; davon present verworfen ${presentDropped}; davon mit gelieferten named/relevant/lore/dungeon ${p2} (Summe ${p2tok} Tokens)`);
}
