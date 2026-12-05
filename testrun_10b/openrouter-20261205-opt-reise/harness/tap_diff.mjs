// Failing tests of two TAP logs (reference vs candidate): the names failing only in one of them.
//   node tap_diff.mjs <ref.log> <cand.log>
import fs from 'node:fs';
const fails = (f) => {
    const out = new Map();
    for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
        const m = l.match(/^(\s*)not ok \d+ - (.*)$/);
        if (m) out.set(`${m[1].length}|${m[2].trim()}`, l.trim());
    }
    return out;
};
const [a, b] = process.argv.slice(2).map(fails);
const only = (x, y) => [...x.keys()].filter((k) => !y.has(k));
console.log('failing: ref', a.size, 'cand', b.size);
console.log('ONLY IN CANDIDATE:'); for (const k of only(b, a)) console.log('  ', k);
console.log('ONLY IN REFERENCE:'); for (const k of only(a, b)) console.log('  ', k);
for (const f of process.argv.slice(2)) { const t = fs.readFileSync(f, 'utf8'); const tail = t.split('\n').filter((l) => /^# (tests|pass|fail|cancelled|skipped)|replay|modern|Abweich|deviation|accepted/i.test(l)).slice(-25); console.log('\n==', f, '\n' + tail.join('\n')); }
