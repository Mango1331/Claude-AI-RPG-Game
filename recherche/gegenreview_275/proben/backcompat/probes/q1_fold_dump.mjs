// Q1: fold every loadable archived chat with the foldChat of ONE build and write the result as JSON.
// Usage: node q1_fold_dump.mjs <p270|p275> <out.json> [--prefix N]   (prefix: also every prefix state of the first N chats per group)
import fs from 'node:fs';
import { ROOTS, mod, loadJsonl, allExports, fixtures, canonical, sha, REPO } from './lib.mjs';

const [build, outFile, ...rest] = process.argv.slice(2);
const root = ROOTS[build];
if (!root) throw new Error('build?');
const host = await mod(root, 'src/host.js');
const util = await mod(root, 'src/util.js');

const result = { build, engine: util.ENGINE_VERSION, chats: {} };
const one = (name, chat, { prefixes = false, keepState = false } = {}) => {
    let f;
    try { f = host.foldChat(chat); } catch (e) { result.chats[name] = { threw: String(e.message).slice(0, 300), n: chat.length }; return; }
    const state = canonical(f.state);
    const entry = { n: chat.length, state_sha: sha(state), state_bytes: state.length, errors: f.errors, failures: f.failures,
        turn: f.state.turn ?? null, mode: f.state.mode ?? null, at: f.state.scene?.at ?? null, ruleset: f.state.meta?.ruleset ?? null,
        builds: [...new Set(chat.map((m) => m?.extra?.avereth?.build).filter(Boolean))].sort() };
    if (keepState) entry.state = JSON.parse(state);
    if (prefixes) {
        entry.prefix = [];
        for (let end = 0; end <= chat.length; end++) {
            try { const p = host.foldChat(chat, end); entry.prefix.push([sha(canonical(p.state)), p.errors.length, p.failures.length]); }
            catch (e) { entry.prefix.push(['THREW ' + String(e.message).slice(0, 80), 0, 0]); }
        }
    }
    result.chats[name] = entry;
};

// 1. the fixtures of the product tests (User20 and the scenario states), with every prefix state and the full state kept
for (const [k, v] of Object.entries(fixtures())) one(`fixture:${k}`, v.chat, { prefixes: true, keepState: true });

// 2. every chat export under testrun_10b; every prefix state for the listed long ones
const PREFIX = new Set([
    'testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz',
    'testrun_10b/user-20261129-173129-270/originals/chat.jsonl',
    'testrun_10b/user-20261126-085419-218/originals/chat.jsonl',
    'testrun_10b/archiv/user-20261105-050449/originals/chat.jsonl',
    'testrun_10b/user-20261122-161817-205/originals/chat.jsonl',
    'testrun_10b/openrouter-20261128-e-rank-263/Delve/chat.jsonl.gz',
    'testrun_10b/openrouter-20261127-heron-250/chat.jsonl.gz',
    'testrun_10b/archiv/user-20261118-011503/originals/phase_c_chat.jsonl',
]);
const wantPrefix = rest.includes('--prefix');
for (const file of allExports()) {
    const rel = file.slice(REPO.length + 1);
    let chat;
    try { chat = loadJsonl(file); } catch (e) { result.chats[rel] = { unreadable: String(e.message).slice(0, 200) }; continue; }
    one(rel, chat, { prefixes: wantPrefix && PREFIX.has(rel), keepState: PREFIX.has(rel) });
}
fs.writeFileSync(outFile, JSON.stringify(result));
const n = Object.keys(result.chats).length;
console.log(`${build} ${result.engine}: ${n} chats folded -> ${outFile}`);
