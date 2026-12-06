import { readFileSync, readdirSync } from 'node:fs';
import { matchKey } from '/home/user/dev/avereth-engine/tools/wi_sim.mjs';
const [dir, bookPath, minUid] = process.argv.slice(2);
const book = JSON.parse(readFileSync(bookPath, 'utf8'));
const bridges = new Map(); const texts = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith('.jsonl') && !f.startsWith('corpus'))) {
  for (const l of readFileSync(`${dir}/${f}`, 'utf8').split('\n').filter(Boolean)) {
    const g = JSON.parse(l); const b = (g.bridgeKeys || []).join('\n'); bridges.set(b, (bridges.get(b) || 0) + 1);
    texts.push(g.messages.slice(-2).map((m) => `${m.name}: ${m.mes}`).join('\n'));
  }
}
console.log('generations', texts.length, 'distinct bridge strings', bridges.size);
for (const e of Object.values(book.entries).filter((e) => e.uid >= Number(minUid || 0))) {
  const viaBridge = {}; const viaChat = {};
  for (const [b, n] of bridges) for (const k of e.key) if (matchKey(b, k)) { viaBridge[`${k} @ ${b.split('\n').slice(1).join(' / ')}`] = n; break; }
  let chat = 0; for (const t of texts) { const k = e.key.find((k) => matchKey(t, k)); if (k) { chat++; viaChat[k] = (viaChat[k] || 0) + 1; } }
  console.log(`${e.uid} ${e.comment}: chat ${chat}/${texts.length} ${JSON.stringify(viaChat)}${Object.keys(viaBridge).length ? ' BRIDGE ' + JSON.stringify(viaBridge) : ''}`);
}
