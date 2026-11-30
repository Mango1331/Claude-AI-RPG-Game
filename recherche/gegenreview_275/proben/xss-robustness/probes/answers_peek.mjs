import { load, user20 } from './lib.mjs';
const L = await load();
const U = user20();
const types = new Map();
for (const [i, list] of Object.entries(U.answers)) {
    for (const a of list) {
        if (a.purpose !== 'extract') continue;
        let j; try { j = JSON.parse(a.content.replace(/^```json\s*|```\s*$/g, '')); } catch { continue; }
        for (const d of j.deltas || []) { const e = types.get(d.type) || { n: 0, ex: null, at: i }; e.n++; e.ex ||= JSON.stringify(d).slice(0, 300); types.set(d.type, e); }
    }
}
for (const [t, e] of [...types.entries()].sort()) console.log(String(e.n).padStart(3), t.padEnd(18), `@${e.at}`, e.ex);
console.log(Object.entries(U.answers).map(([i, l]) => `${i}:${l.map((a) => a.purpose).join('+')}`).join(' '));
