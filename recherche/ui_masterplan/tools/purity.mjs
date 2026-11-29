// Is host.foldChat pure on its input, is the folded state JSON-safe, and does it share object references with the
// records it was folded from or between two folds? Usage: node purity.mjs <engine root> <testrun_10b> <src> [...]
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';
const [root, runs, ...sources] = process.argv.slice(2);
const host = await import(pathToFileURL(path.join(root, 'src/host.js')).href);
function load(src) {
    const [file, member] = src.split('::'); const full = path.join(runs, file); let text;
    if (!member) text = /\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8');
    else { const buf = /\.zip$/.test(file) ? execFileSync('unzip', ['-p', full, member], { maxBuffer: 1 << 30 }) : execFileSync('tar', ['xzOf', full, member], { maxBuffer: 1 << 30 }); text = buf.toString('utf8'); }
    return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
}
function walk(v, fn, p = '', seen = new Set()) {
    if (v === null || typeof v !== 'object') { fn(v, p, false); return; }
    if (seen.has(v)) return; seen.add(v);
    fn(v, p, true);
    for (const k of Object.keys(v)) walk(v[k], fn, p ? `${p}.${k}` : k, seen);
}
for (const src of sources) {
    const chat = load(src);
    const before = JSON.stringify(chat);
    const a = host.foldChat(chat);
    const unchanged = JSON.stringify(chat) === before;
    // frozen input: any write of the fold into the chat would throw (and be recorded as a failure by foldChat)
    const frozen = structuredClone(chat);
    walk(frozen, (v, _p, obj) => { if (obj) Object.freeze(v); });
    let f; try { f = host.foldChat(frozen); } catch (e) { f = { throws: e.message }; }
    const sameOnFrozen = !f.throws && f.failures.length === 0 && JSON.stringify(f.state) === JSON.stringify(a.state);
    // aliasing: objects of the state that are the very objects of the records
    const owned = new Set(); walk(chat, (v, _p, obj) => { if (obj) owned.add(v); });
    const shared = []; let objects = 0;
    walk(a.state, (v, p, obj) => { if (obj) { objects++; if (owned.has(v)) shared.push(p); } });
    // two folds of the same chat share nothing
    const b = host.foldChat(chat); const inA = new Set(); walk(a.state, (v, _p, obj) => { if (obj) inA.add(v); });
    let between = 0; walk(b.state, (v, _p, obj) => { if (obj && inA.has(v)) between++; });
    // JSON safety
    const odd = [];
    walk(a.state, (v, p, obj) => { if (v === undefined || typeof v === 'function' || typeof v === 'bigint' || typeof v === 'symbol' || (typeof v === 'number' && !Number.isFinite(v)) || (obj && !Array.isArray(v) && Object.getPrototypeOf(v) !== Object.prototype)) odd.push(`${p}:${v === undefined ? 'undefined' : Object.prototype.toString.call(v)}`); });
    const jsonRound = JSON.stringify(JSON.parse(JSON.stringify(a.state))) === JSON.stringify(a.state);
    console.log(JSON.stringify({ src, messages: chat.length, chat_unchanged_by_fold: unchanged, same_result_on_frozen_chat: sameOnFrozen, frozen_failures: f.failures?.slice(0, 3).map((x) => `${x.index}:${x.type}:${String(x.error).slice(0, 60)}`), state_objects: objects, state_objects_shared_with_records: shared.length, shared_examples: [...new Set(shared.map((p) => p.replace(/\.[^.]*\d[^.]*/g, '.*')))].slice(0, 8), objects_shared_between_two_folds: between, non_json_values: odd.length, non_json_examples: [...new Set(odd.map((p) => p.replace(/\.[^.:]*\d[^.:]*/g, '.*')))].slice(0, 8), json_roundtrip_identical: jsonRound }));
}
