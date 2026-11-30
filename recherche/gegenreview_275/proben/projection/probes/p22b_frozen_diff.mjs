// Control for p22: where exactly do frozen and unfrozen runs differ? (timing fields are expected noise)
import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
import { foldChat, rec, same, firstDiff, content, mod, ROOT } from './lib.mjs';
const runtime = await mod('src/v4/runtime.js');
const deepFreeze = (o, seen = new Set()) => { if (!o || typeof o !== 'object' || seen.has(o)) return o; seen.add(o); for (const v of Object.values(o)) deepFreeze(v, seen); return Object.freeze(o); };
const dir = path.join(ROOT, 'tests/replay/modern');
const gz = (n) => JSON.parse(gunzipSync(fs.readFileSync(path.join(dir, n + '.json.gz'))));
const sources = JSON.parse(fs.readFileSync(path.join(dir, 'sources.json')));
const pool = gz('messages');
const strip = (x) => JSON.parse(JSON.stringify(x, (k, v) => (k === 'ms' || k === 'engine_ms' || k === 'fold_ms' || k === 'wait_ms' ? 0 : v)));
let cases = 0, differ = 0, differCtl = 0;
for (const arm of Object.keys(sources)) {
    const run = gz(arm), chat = run.messages.map((k) => pool[k]);
    for (const [index, answers] of Object.entries(run.cases)) {
        const i = Number(index), id = `${arm.split('20261127-')[1] || arm}#${i}`;
        const results = [];
        for (const freeze of [false, true, false]) {
            const copy = structuredClone(chat.slice(0, i + 1)), msg = copy[i];
            delete msg.extra.avereth;
            if (msg.is_user && chat[i].extra.avereth.command) msg.is_system = false;
            if (freeze) for (let k = 0; k < i; k++) { deepFreeze(rec(copy[k])); deepFreeze(copy[k].extra?.avereth_action_input); }
            let n = 0;
            const llm = async (req) => { const a = answers[n++]; if (!a || req.purpose !== a.purpose) throw Object.assign(new Error('No matching physical response'), { code: 'LLM_CANCELLED' }); return a.content; };
            try { if (msg.is_user) await runtime.prepareGenerationAsync(copy, content, { llm }); else if (runtime.processReplyAny(copy, i, content).extract) await runtime.runExtraction(copy, i, content, llm); } catch (e) { }
            results.push({ events: strip(rec(msg)?.events || null), state: strip(foldChat(copy).state) });
        }
        cases++;
        if (!same(results[0], results[1])) { differ++; console.log(`  frozen differs ${id}: ${firstDiff(results[0], results[1])}`); }
        if (!same(results[0], results[2])) { differCtl++; console.log(`  CONTROL (two unfrozen runs) differs ${id}: ${firstDiff(results[0], results[2])}`); }
    }
}
console.log(`cases ${cases}; frozen vs unfrozen differing (timing fields zeroed): ${differ}; control differing: ${differCtl}`);
