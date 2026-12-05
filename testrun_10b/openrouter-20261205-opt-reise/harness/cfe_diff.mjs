// Diff two cf_engine.mjs outputs (reference vs candidate) turn by turn, ignoring schema bookkeeping rejections.
//   node cfe_diff.mjs <ref.json> <cand.json>
import fs from 'node:fs';
const [a, b] = process.argv.slice(2).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
const clean = (r) => (r.error ? r : { ...r, rejected: (r.rejected || []).filter((x) => !/:schema$/.test(x)).sort() });
const out = [];
for (const [run, turns] of Object.entries(a)) {
    for (const t of turns) {
        const u = (b[run] || []).find((x) => x.turn === t.turn);
        if (!u) continue;
        const x = clean(t.replay), y = clean(u.replay);
        const fields = Object.keys({ ...x, ...y }).filter((k) => JSON.stringify(x[k]) !== JSON.stringify(y[k]));
        if (fields.length) out.push({ run, turn: t.turn, fields: Object.fromEntries(fields.map((k) => [k, { ref: x[k], cand: y[k] }])) });
    }
}
console.log(JSON.stringify(out, null, 1));
