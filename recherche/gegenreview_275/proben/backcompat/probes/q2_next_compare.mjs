import fs from 'node:fs';
import { canonical, diffPaths } from './lib.mjs';
const a = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), b = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
let n = 0, same = 0; const kinds = {}, diffs = [], actions = {};
for (const [k, st] of Object.entries(a.shared)) for (const [inp, x] of Object.entries(st.inputs)) {
    const y = b.shared[k]?.inputs[inp]; n++;
    const kind = inp.startsWith('#go') ? '#go' : inp.startsWith('free: go') ? 'free go' : inp;
    kinds[kind] = (kinds[kind] || 0) + 1;
    actions[`${kind} → ${x.action}${x.action_error ? ' (refused)' : ''}`] = (actions[`${kind} → ${x.action}${x.action_error ? ' (refused)' : ''}`] || 0) + 1;
    if (canonical(x) === canonical(y)) { same++; continue; }
    diffs.push({ state: k, mode: st.mode, at: st.at, input: inp, paths: diffPaths(x, y, '', [], 8) });
}
console.log(`shared inputs: ${n} turns on ${Object.keys(a.shared).length} states; identical on both builds: ${same}; differing: ${diffs.length}`);
console.log('by input:', JSON.stringify(kinds));
console.log('results on A:', JSON.stringify(actions));
const modes = {}; for (const st of Object.values(a.shared)) { const m = st.negotiation ? 'negotiation' : st.encounter ? 'combat' : st.present ? 'story, others present' : 'story, alone'; modes[m] = (modes[m] || 0) + 1; }
console.log('states:', JSON.stringify(modes));
for (const d of diffs.slice(0, 40)) console.log('DIFF', JSON.stringify(d).slice(0, 1500));
const threw = Object.values(a.shared).flatMap((s) => Object.values(s.inputs)).filter((x) => x.threw).length + Object.values(b.shared).flatMap((s) => Object.values(s.inputs)).filter((x) => x.threw).length;
const inv = Object.values(b.shared).flatMap((s) => Object.values(s.inputs)).filter((x) => x.invariants.length || x.fold_errors || x.fold_failures).length;
console.log('threw (both builds):', threw, ' turns with invariant problems or fold errors on B:', inv);
