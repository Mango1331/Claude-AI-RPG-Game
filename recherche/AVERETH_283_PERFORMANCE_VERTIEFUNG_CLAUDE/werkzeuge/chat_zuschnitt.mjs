// Forschung .283 (Claude) · cut a chat back to the last settled story-mode reply (alive PC, no encounter, extraction
// applied), so that a scripted "rest for an hour" turn can follow. Offline, reads the product read-only.
//   node chat_zuschnitt.mjs --engine <worktree>/avereth-engine --in a.jsonl --out b.jsonl
import fs from 'node:fs'; import path from 'node:path';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1]]] : a), []));
const { foldChat, rec } = await import(path.join(path.resolve(args.engine), 'src/host.js'));
const lines = fs.readFileSync(args.in, 'utf8').split('\n').filter(Boolean);
const header = JSON.parse(lines[0]); const chat = lines.slice(1).map(l => JSON.parse(l));
header.chat_metadata ??= {};
let end = chat.length;
for (; end > 2; end--) {
    const m = chat[end - 1];
    if (m.is_user || m.is_system || rec(m)?.extraction?.status !== 'applied') continue;
    const s = foldChat(chat.slice(0, end)).state;
    if (s.mode === 'story' && !s.encounter && s.entities?.pc?.status !== 'dead' && !s.encounter?.negotiation) break;
}
fs.writeFileSync(args.out, [header, ...chat.slice(0, end)].map(x => JSON.stringify(x)).join('\n') + '\n');
console.log(JSON.stringify({ in: path.basename(args.in), messages: chat.length, kept: end, bytes: fs.statSync(args.out).size }));
