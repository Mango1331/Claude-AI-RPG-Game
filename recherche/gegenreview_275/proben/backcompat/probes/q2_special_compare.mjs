import fs from 'node:fs';
import { canonical, diffPaths } from './lib.mjs';
const a = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), b = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
let n = 0, same = 0, threw = 0; const diffs = [], byInput = {}, results = {};
for (const [k, st] of Object.entries(a)) for (const [inp, x] of Object.entries(st.shared)) {
    const y = b[k].shared[inp]; n++;
    const key = inp.replace(/^#go .*/, '#go <id>').replace(/^#pay .*/, '#pay <card>');
    byInput[key] = (byInput[key] || 0) + 1;
    if (x.threw || y?.threw) threw++;
    for (const t of st.tags) { const r = `${t} | ${key} → ${y.action}${y.notice ? ` “${String(y.notice).slice(0, 70)}”` : ''}${y.resolutions.length ? ' ' + y.resolutions.join(',') : ''}`; results[r] = (results[r] || 0) + 1; }
    if (canonical(x) === canonical(y)) { same++; continue; }
    diffs.push({ state: k, tags: st.tags, input: inp, paths: diffPaths(x, y, '', [], 6) });
}
console.log(`special states ${Object.keys(a).length}; shared inputs ${n}; identical on both builds ${same}; differing ${diffs.length}; threw ${threw}`);
console.log('inputs:', JSON.stringify(byInput));
for (const d of diffs) console.log('DIFF', JSON.stringify(d).slice(0, 700));
if (process.argv.includes('--results')) for (const [r, c] of Object.entries(results).sort()) console.log(String(c).padStart(3), r);
