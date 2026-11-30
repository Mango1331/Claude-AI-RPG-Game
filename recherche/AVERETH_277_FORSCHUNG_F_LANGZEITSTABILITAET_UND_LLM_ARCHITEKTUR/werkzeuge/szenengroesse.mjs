// Forschung F · Szenengröße: how many people are present (scene.present) at sampled player turns of a chat; used to
// compare synthetic hubs with natural runs (control for the narrator displacement measurement).
//   ENGINE=<checkout>/avereth-engine node szenengroesse.mjs <chat.jsonl> [...]
import fs from 'node:fs';
const E = process.env.ENGINE;
const { foldChat } = await import(E + '/src/host.js');
for (const f of process.argv.slice(2)) {
  const chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
  const users = chat.map((m, i) => (m.is_user ? i : -1)).filter((i) => i > 0);
  const sample = users.filter((_, k) => k % Math.max(1, Math.floor(users.length / 40)) === 0);
  const pres = sample.map((u) => (foldChat(chat, u + 1).state.scene.present || []).length);
  const s = foldChat(chat).state;
  pres.sort((a, b) => a - b);
  console.log(f.split('/').slice(-2).join('/'), 'present median', pres[Math.floor(pres.length / 2)], 'max', pres.at(-1), 'at end', s.scene.present.length, s.scene.at);
}
