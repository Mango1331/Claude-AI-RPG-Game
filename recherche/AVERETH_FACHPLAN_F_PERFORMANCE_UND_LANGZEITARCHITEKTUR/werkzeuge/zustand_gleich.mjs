// Fachplan F · Hilfsprüfung: zwei Chats ergeben bytegleichen gefalteten Zustand (z. B. Original und entlastete Kopie).
//   node zustand_gleich.mjs --engine <checkout>/avereth-engine a.jsonl b.jsonl
import fs from 'node:fs'; import path from 'node:path';
const args = process.argv.slice(2); const E = path.resolve(args[args.indexOf('--engine') + 1]);
const { foldChat } = await import(path.join(E, 'src/host.js'));
const [a, b] = args.filter((x, i) => !x.startsWith('--') && args[i - 1] !== '--engine').map((f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l)));
const sa = JSON.stringify(foldChat(a).state), sb = JSON.stringify(foldChat(b).state);
console.log(JSON.stringify({ equal: sa === sb, bytes: sa.length }));
