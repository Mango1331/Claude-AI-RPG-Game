// Fachplan F · Hilfsprüfung: faltet Chats mit einer Engine und meldet Foldfehler, Dauer und Entitäten (z. B. .277-Momentaufnahmen mit .279).
//   ENGINE=<checkout>/avereth-engine node falten_pruefen.mjs a.jsonl b.jsonl …
import fs from 'node:fs'; import path from 'node:path';
const E = process.env.ENGINE; const { foldChat } = await import(path.join(E, 'src/host.js'));
for (const f of process.argv.slice(2)) {
  const chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
  const t0 = performance.now(); const r = foldChat(chat); const ms = performance.now() - t0;
  console.log(f.split('/').slice(-2).join('/'), 'msgs', chat.length, 'failures', r.failures.length, r.failures.slice(0, 3).map((x) => JSON.stringify(x).slice(0, 160)), 'ms', ms.toFixed(0), 'entities', Object.keys(r.state.entities || {}).length);
}
