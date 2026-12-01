// Fachplan F · Gegenprobe F5 (Fable-Review V6): Was kostet `npcContinuity` (src/knowledge.js:634–676) auf langen
// Kampagnen? Faltet jeden Chat, ruft die Funktion auf dem Endzustand fünfmal auf (ohne Suchtext und mit dem Namen einer
// abwesenden Person) und meldet Median-Dauer, Zahl der benannten abwesenden Personen, Erinnerungen und Treffer.
// Nur lesend, keine Modellaufrufe.
//   node personen_kontinuitaet_kosten.mjs --engine <checkout>/avereth-engine a.jsonl b.jsonl …
import fs from 'node:fs'; import path from 'node:path'; import { performance } from 'node:perf_hooks';
const args = process.argv.slice(2); const E = path.resolve(args[args.indexOf('--engine') + 1]);
const { foldChat } = await import(path.join(E, 'src/host.js'));
const { npcContinuity } = await import(path.join(E, 'src/knowledge.js'));
const med = (xs) => xs.sort((a, b) => a - b)[Math.floor(xs.length / 2)];
for (const f of args.filter((x, i) => !x.startsWith('--') && args[i - 1] !== '--engine')) {
  const chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
  const s = foldChat(chat).state;
  const absent = Object.values(s.entities).filter((e) => e.kind === 'npc' && e.known_name !== '' && !s.scene.present.includes(e.id));
  const probe = absent.at(-1); const query = probe ? ` ${(probe.known_name ?? probe.name ?? '').toLowerCase()} ` : '';
  const run = (q) => { const t = []; let out; for (let i = 0; i < 5; i++) { const t0 = performance.now(); out = npcContinuity(s, q); t.push(performance.now() - t0); } return { ms: +med(t).toFixed(1), hits: out.length }; };
  console.log(JSON.stringify({ chat: f.split('/').slice(-2).join('/'), messages: chat.length, named_absent: absent.length, memories: (s.memories || []).length, no_query: run(''), with_name: run(query) }));
}
