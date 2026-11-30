// Q2: does anything in the real turn path, in the fold or in the UI models write INTO a stored record (or through a
// state array shared with a record)? Every record and typed input of the prefix is deep-frozen (ES modules are strict:
// a write throws); then the step of each corpus case runs, the chat is folded, and the UI models read the projected state.
import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
import { foldChat, createProjection, rec, same, content, mod, ROOT, U20, SCENARIOS, LONG843 } from './lib.mjs';
const runtime = await mod('src/v4/runtime.js');
const deepFreeze = (o, seen = new Set()) => { if (!o || typeof o !== 'object' || seen.has(o)) return o; seen.add(o); for (const v of Object.values(o)) deepFreeze(v, seen); return Object.freeze(o); };
const freezeRecords = (chat, end = chat.length) => { for (let k = 0; k < end; k++) { deepFreeze(rec(chat[k])); deepFreeze(chat[k].extra?.avereth_action_input); } };

// (a) plain folds of whole archived chats with frozen records: a write into a record would show as a fold failure
for (const [name, chat] of [['user20', U20().chat], ...Object.entries(SCENARIOS()).map(([k, v]) => [k, v.chat]), ['warrior843', LONG843()]]) {
    const plain = foldChat(structuredClone(chat));
    const frozen = structuredClone(chat); freezeRecords(frozen);
    const f = foldChat(frozen);
    const p = createProjection(); const grown = [];
    let projBad = 0;
    for (const m of frozen) { grown.push(m); const h = p.current(grown); if (h.failures.length) projBad++; }
    console.log(`fold with frozen records ${name.padEnd(14)} failures ${f.failures.length} (plain ${plain.failures.length}) same state ${same(f.state, plain.state)}; grown through the projection: steps with failures ${projBad}`);
}

// (b) the turn path of every corpus case on a frozen prefix
const dir = path.join(ROOT, 'tests/replay/modern');
const gz = (n) => JSON.parse(gunzipSync(fs.readFileSync(path.join(dir, n + '.json.gz'))));
const sources = JSON.parse(fs.readFileSync(path.join(dir, 'sources.json')));
const pool = gz('messages');
// measured times (ms, engine_ms, fold_ms, wait_ms) differ from run to run: zeroed before the comparison
const strip = (x) => JSON.parse(JSON.stringify(x, (k, v) => (k === 'ms' || k === 'engine_ms' || k === 'fold_ms' || k === 'wait_ms' ? 0 : v)));
let cases = 0, threw = 0, failures = 0, differ = 0;
for (const arm of Object.keys(sources)) {
    const run = gz(arm), chat = run.messages.map((k) => pool[k]);
    for (const [index, answers] of Object.entries(run.cases)) {
        const i = Number(index), id = `${arm.split('20261127-')[1] || arm}#${i}`;
        const results = [];
        for (const freeze of [false, true]) {
            const copy = structuredClone(chat.slice(0, i + 1)), msg = copy[i];
            delete msg.extra.avereth;
            if (msg.is_user && chat[i].extra.avereth.command) msg.is_system = false;
            if (freeze) freezeRecords(copy, i);
            let n = 0;
            const llm = async (req) => { const a = answers[n++]; if (!a || req.purpose !== a.purpose) throw Object.assign(new Error('No matching physical response'), { code: 'LLM_CANCELLED' }); return a.content; };
            let err = null;
            try {
                if (msg.is_user) await runtime.prepareGenerationAsync(copy, content, { llm });
                else if (runtime.processReplyAny(copy, i, content).extract) await runtime.runExtraction(copy, i, content, llm);
            } catch (e) { err = String(e.message).slice(0, 140); }
            const f = foldChat(copy);
            results.push({ err, failures: f.failures, events: JSON.stringify(strip(rec(msg)?.events || null)), state: strip(f.state) });
            if (freeze) { if (err) { threw++; console.log(`  THREW on frozen records ${id}: ${err}`); } if (f.failures.length) { failures++; console.log(`  FOLD FAILURE on frozen records ${id}: ${JSON.stringify(f.failures[0]).slice(0, 160)}`); } }
        }
        if (results[0].events !== results[1].events || !same(results[0].state, results[1].state)) { differ++; console.log(`  DIFFERENT RESULT with frozen records ${id}`); }
        cases++;
    }
}
console.log(`turn path on frozen prefix records: cases ${cases}, threw ${threw}, fold failures ${failures}, results differing from the unfrozen run (measured times zeroed) ${differ}`);
