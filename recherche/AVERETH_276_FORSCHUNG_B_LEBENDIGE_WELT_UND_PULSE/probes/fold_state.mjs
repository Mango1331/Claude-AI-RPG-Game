// Fold an archived chat with the .276 engine and print what a living-world selection could draw on (read-only).
// ENG=<worktree>/avereth-engine node fold_state.mjs <chat.jsonl[.gz]>
import { readFileSync } from 'node:fs'; import { gunzipSync } from 'node:zlib';
const ENG = process.env.ENG; const imp = (p) => import(`${ENG}/${p}`);
const { foldChat } = await imp('src/host.js');
const f = process.argv[2]; let raw = readFileSync(f); if (f.endsWith('.gz')) raw = gunzipSync(raw);
const chat = raw.toString('utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && 'mes' in m);
const r = foldChat(chat);
const s = r.state;
console.log('errors', (r.errors || []).length, 'turn', s.turn, 'day', Math.floor(s.clock.minute / 1440) + 1, 'at', s.scene.at);
const npcs = Object.values(s.entities).filter((e) => e.kind === 'npc');
console.log('npcs', npcs.length, 'alive', npcs.filter((e) => e.status !== 'dead').length, 'named', npcs.filter((e) => e.name).length);
const facts = Object.values(s.facts || {}).filter((x) => !x.until);
const agenda = facts.filter((x) => x.p === 'agenda'); const occ = facts.filter((x) => x.p === 'occupation');
console.log('current facts', facts.length, 'agenda', agenda.length, 'occupation', occ.length, 'claims', Object.keys(s.claims || {}).length, 'knowledge rows', Object.values(s.knowledge || {}).flat().length);
for (const a of agenda.slice(0, 8)) console.log('  agenda', a.s, '→', String(a.o).slice(0, 90));
const th = Object.values(s.threads || {});
console.log('threads', th.length); for (const t of th) console.log('  ', t.id, t.kind, t.status, t.at || '-', (t.who || []).join(','), '|', String(t.text).slice(0, 90));
console.log('memories', (s.memories || []).length, 'meaningful', (s.memories || []).filter((m) => (m.importance ?? 5) >= 6).length);
const rolled = [];
for (const m of chat) for (const e of (m.extra?.avereth?.events || [])) if (e.t === 'pulse.rolled' && e.d.open) rolled.push(e.d);
console.log('open pulse windows', rolled.map((d) => `${d.turn}:${d.frame}/${d.kind}`).join(' '));
const born = th.filter((t) => rolled.some((d) => d.turn === (t.since?.turn ?? -1)));
console.log('threads born in a PULSE-open turn', born.length, born.map((t) => `${t.kind}:${String(t.text).slice(0, 50)}`));
const places = Object.values(s.places || {});
console.log('places', places.length, 'kinds', JSON.stringify(places.reduce((a, p) => ((a[p.kind] = (a[p.kind] || 0) + 1), a), {})));
const people = npcs.filter((e) => e.status !== 'dead' && e.at && !s.scene.present.includes(e.id)).map((e) => `${e.name || e.descriptors?.[0]}@${e.at}`);
console.log('absent known people with a place', people.length, people.slice(0, 12).join(' · '));
