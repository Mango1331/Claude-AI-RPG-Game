// Q1 counterfactual: every command the interpreter guard dropped as a question in the recorded runs, checked again with the
// candidate's clause rule (agency.js questionBeside). Prints the ones it would now keep, with the player's message.
//   node q1_cf.mjs <engine root> <run dir>...
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [engine, ...dirs] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { guardCommands } = await imp('src/v4/agency.js');
let total = 0, kept = 0;
for (const dir of dirs) {
    const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
    let n = 0;
    for (const m of chat) {
        if (!m.is_user) continue;
        n++;
        for (const e of (m.extra?.avereth?.events || []).filter((x) => x.t === 'cmd.interpreted')) {
            for (const d of (e.d.dropped || []).filter((x) => x.rule === 'question')) {
                total++;
                const r = guardCommands(m.mes, [{ seq: 1, ...d, type: d.type, quote: d.quote }], { clauseQuestions: true, present: [] }, { state: false });
                const still = r.dropped.some((x) => x.rule === 'question');
                if (!still) kept++; if (true) { console.log((still?"STILL ":"KEPT  ")+`${path.basename(path.dirname(dir))}/${path.basename(dir).slice(0, 15)} T${n} ${d.type} "${d.quote}"\n    MSG: ${m.mes.replace(/\s+/g, ' ').slice(0, 260)}`); }
            }
        }
    }
}
console.log('question drops', total, 'kept by Q1', kept);
