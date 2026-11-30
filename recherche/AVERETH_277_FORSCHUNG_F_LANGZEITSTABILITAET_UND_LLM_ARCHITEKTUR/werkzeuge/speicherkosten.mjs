// Forschung F · Speicherkosten: what one verified save of the product (src/v4/action_persistence.js createChatPersistence
// .write) costs on the client and, approximated, on the SillyTavern server, for a chat of a given length. Offline: the
// HTTP round trips are replaced by the work they cause (JSON text of the whole chat, parsed back), no network time.
//   node --expose-gc speicherkosten.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> [--reps 3] [--json out.json]
// One write = 2 structuredClone (save snapshot + frozen) + 5 recordSignature (canonical, key-sorted JSON of the whole chat:
// frozen, active ×3, read-back) + JSON.stringify of the POST body + 2 JSON.parse of the read-backs (prior and verify)
// + server side: parse of the POST body, one JSON.stringify per message (JSONL), the file write (here: tmp file).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine || '.');
const REPS = Number(args.reps || 3);
const { recordSignature } = await import(path.join(ENGINE, 'src/v4/action_persistence.js'));
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor((s.length - 1) / 2)]; };
const time = (fn) => { const r = []; let v; for (let i = 0; i < REPS; i++) { if (global.gc) global.gc(); const t0 = performance.now(); v = fn(); r.push(performance.now() - t0); } return { ms: +med(r).toFixed(1), v }; };

const lines = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean);
const chat = lines.slice(1).map((l) => JSON.parse(l));
const header = { chat_metadata: { integrity: 'x', avereth_save_revision: 1 }, user_name: 'unused', character_name: 'unused' };
const full = [header, ...chat];

const clone = time(() => structuredClone(full));
const signature = time(() => recordSignature(chat).length);
const body = time(() => JSON.stringify({ avatar_url: 'a.png', file_name: 'f', ch_name: 'c', chat: full, force: false }));
const text = body.v;
const parse = time(() => JSON.parse(text).chat.length);
const jsonl = time(() => full.map((m) => JSON.stringify(m)).join('\n'));
const file = path.join(os.tmpdir(), `forschung_f_save_${process.pid}.jsonl`);
const write = time(() => { fs.writeFileSync(file, jsonl.v); return 0; });
fs.unlinkSync(file);

const client = 2 * clone.ms + 5 * signature.ms + body.ms + 2 * parse.ms;
const server = parse.ms + jsonl.ms + write.ms + 2 * (jsonl.ms + parse.ms); // POST + two GET (read file, send JSON)
const out = { chat: path.basename(args.chat), messages: chat.length, body_bytes: Buffer.byteLength(text), parts_ms: { structuredClone: clone.ms, recordSignature: signature.ms, stringify_body: body.ms, parse_readback: parse.ms, server_jsonl: jsonl.ms, file_write: write.ms },
    one_save_client_ms: +client.toFixed(0), one_save_server_approx_ms: +server.toFixed(0), one_save_total_approx_ms: +(client + server).toFixed(0),
    note: 'CPU work only on this machine; network transfer of three full-chat bodies and the browser main thread are not included' };
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
console.log(JSON.stringify(out));
