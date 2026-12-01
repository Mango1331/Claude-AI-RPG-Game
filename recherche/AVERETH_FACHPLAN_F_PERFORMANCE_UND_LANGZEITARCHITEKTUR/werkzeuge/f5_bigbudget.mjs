// F5: Kontrollmessung mit grossem Budget (5000): welche Abschnitte haetten Inhalt, wenn Platz waere (.279, nur lesend).
//   node f5_bigbudget.mjs <checkout>/avereth-engine a.jsonl b.jsonl …
import fs from 'node:fs'; import path from 'node:path';
const [engine, ...files] = process.argv.slice(2);
const E = path.resolve(engine);
const { turnBlock } = await import(path.join(E, 'src/host.js'));
const { loadContentPack } = await import(path.join(E, 'src/content.js'));
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(E, 'content', n), 'utf8')));
for (const file of files) {
  const chat = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
  const users = chat.map((m, i) => (m.is_user && m.extra?.avereth?.events?.length ? i : -1)).filter((i) => i > 0).slice(-30);
  const deliv = {}, tok = {};
  let social = 0, socialTok = 0;
  for (const u of users) {
    const d = turnBlock(chat, u, content, { budget: 5000, rulesBudget: 800, recentTurns: 4 }).context.diagnostics;
    for (const x of d.delivered) { deliv[x.name] = (deliv[x.name] || 0) + 1; tok[x.name] = (tok[x.name] || 0) + x.tokens; }
    if (d.social?.entries?.length) { social++; socialTok += d.social.used; }
  }
  const pick = ['present', 'party', 'npc_continuity', 'private_recall', 'relevant', 'lore', 'named', 'settlement', 'goals', 'dungeon'];
  console.log(path.basename(path.dirname(file)), pick.map((k) => `${k} ${deliv[k] || 0}/${users.length} (~${Math.round((tok[k] || 0) / Math.max(1, deliv[k] || 0))} tok)`).join(' · '), `| social entries in ${social} turns`);
}
