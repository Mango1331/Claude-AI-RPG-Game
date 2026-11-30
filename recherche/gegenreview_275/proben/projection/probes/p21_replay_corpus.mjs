// Q2/Q7: every case of the modern replay corpus (tests/replay/modern: 34 runs, one case per recorded model-backed step)
// played again on its own archived prefix through the real turn path, with a projection that has ALREADY read the prefix
// (as the UI has before a turn). Read points: before the step, inside every model call (planner, board, party decision,
// extractor, repairs) and after the step. At each: projection == plain full fold, projection.revision == actionPrefix,
// and the auditor (no record change in place under an unchanged stamp).
import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
import { foldChat, createProjection, actionPrefix, rec, same, firstDiff, content, mod, ROOT } from './lib.mjs';
import { Auditor } from './audit.mjs';
const runtime = await mod('src/v4/runtime.js');
const dir = path.join(ROOT, 'tests/replay/modern');
const gz = (n) => JSON.parse(gunzipSync(fs.readFileSync(path.join(dir, n + '.json.gz'))));
const sources = JSON.parse(fs.readFileSync(path.join(dir, 'sources.json')));
const pool = gz('messages');
let cases = 0, reads = 0, bad = 0, calls = 0, threw = 0;
const purposes = {}, actions = {}, findings = [];
const only = process.argv[2] || null;
for (const arm of Object.keys(sources)) {
    if (only && !arm.includes(only)) continue;
    const run = gz(arm), chat = run.messages.map((k) => pool[k]);
    for (const [index, answers] of Object.entries(run.cases)) {
        const i = Number(index), id = `${arm.split('20261127-')[1] || arm}#${i}`;
        const copy = structuredClone(chat.slice(0, i + 1)), msg = copy[i];
        delete msg.extra.avereth;
        if (msg.is_user && chat[i].extra.avereth.command) msg.is_system = false;
        const p = createProjection(), audit = new Auditor();
        const read = (label) => {
            reads++;
            const head = p.current(copy), full = foldChat(copy);
            const diff = [!same(head.state, full.state) && 'state', !same(head.errors, full.errors) && 'errors', !same(head.failures, full.failures) && 'failures'].filter(Boolean);
            const rev = p.revision(copy) === actionPrefix(copy);
            if (diff.length || !rev) { bad++; console.log(`  MISMATCH ${id} [${label}] ${diff} ${rev ? '' : 'REVISION'} ${diff.includes('state') ? firstDiff(head.state, full.state) : ''}`); }
            audit.point(copy, `${id} ${label}`);
        };
        read('before the step');
        let n = 0;
        const llm = async (req) => {
            calls++; purposes[req.purpose] = (purposes[req.purpose] || 0) + 1;
            read(`inside ${req.purpose}`);
            const a = answers[n++];
            if (!a || req.purpose !== a.purpose) throw Object.assign(new Error('No matching physical response'), { code: 'LLM_CANCELLED' });
            return a.content;
        };
        try {
            if (msg.is_user) {
                const res = await runtime.prepareGenerationAsync(copy, content, { llm });
                actions[res.action] = (actions[res.action] || 0) + 1;
                read(`after prepare (${res.action})`);
                if (res.action === 'panels') { copy[res.index].is_system = true; copy.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + res.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } }); read('after the panel row'); }
            } else {
                const pr = runtime.processReplyAny(copy, i, content);
                read('after processReply');
                if (pr.extract) { await runtime.runExtraction(copy, i, content, llm); actions['extract:' + rec(msg)?.extraction?.status] = (actions['extract:' + rec(msg)?.extraction?.status] || 0) + 1; read('after extraction'); }
            }
        } catch (e) { threw++; if (threw <= 5) console.log(`  (${id} threw: ${String(e.message).slice(0, 100)})`); read('after a thrown step'); }
        cases++;
        findings.push(...audit.findings);
    }
}
console.log(`cases ${cases}, read points ${reads}, mismatches ${bad}, model calls ${calls}, thrown steps ${threw}`);
console.log('purposes', JSON.stringify(purposes));
console.log('step results', JSON.stringify(actions));
console.log(`in-place record changes the stamp did not see: ${findings.length}`);
const by = new Map();
for (const f of findings) { const k = `${f.foldRelevant ? 'FOLD ' : 'meta '}${f.change.replace(/\d+/g, '#').slice(0, 60)}`; by.set(k, [...(by.get(k) || []), f]); }
for (const [k, v] of by) console.log(`  ${v.length}x ${k}  e.g. ${JSON.stringify(v[0]).slice(0, 300)}`);
console.log(bad || findings.length ? 'ATTENTION' : 'OK');
