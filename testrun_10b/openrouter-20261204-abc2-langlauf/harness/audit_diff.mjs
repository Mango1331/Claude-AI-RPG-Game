// Compare two AVERETH_REPLAY_AUDIT dumps of tools/replay/modern.mjs (same corpus, two builds): for each case whose output or
// world differs, which keys of the record output differ and the first differing engine event. node audit_diff.mjs a.jsonl b.jsonl
import fs from 'node:fs';
const load = (f) => new Map(fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).map((x) => [x.id, x]));
const [a, b] = process.argv.slice(2).map(load);
const diffKeys = (x, y, p = '') => {
    if (JSON.stringify(x) === JSON.stringify(y)) return [];
    if (!x || !y || typeof x !== 'object' || typeof y !== 'object') return [p || '(root)'];
    return [...new Set([...Object.keys(x), ...Object.keys(y)])].flatMap((k) => (p.split('.').length > 3 ? (JSON.stringify(x[k]) === JSON.stringify(y[k]) ? [] : [`${p}.${k}`]) : diffKeys(x[k], y[k], p ? `${p}.${k}` : k)));
};
let n = 0;
const tally = {};
for (const [id, x] of a) {
    const y = b.get(id);
    if (!y) continue;
    const ow = x.entry.output !== y.entry.output, ww = x.entry.world !== y.entry.world;
    if (!ow && !ww) continue;
    n++;
    const keys = diffKeys(x.output, y.output);
    const ev = x.events.findIndex((e, i) => JSON.stringify(e) !== JSON.stringify(y.events[i]));
    for (const k of keys) tally[k] = (tally[k] || 0) + 1;
    const evd = ev >= 0 || x.events.length !== y.events.length ? { at: ev, a: JSON.stringify(x.events[ev] ?? null).slice(0, 300), b: JSON.stringify(y.events[ev] ?? null).slice(0, 300), lens: [x.events.length, y.events.length] } : null;
    console.log(JSON.stringify({ id, output: ow, world: ww, keys: keys.slice(0, 8), event: evd }));
}
console.log('cases differing', n, 'output keys', JSON.stringify(tally));
