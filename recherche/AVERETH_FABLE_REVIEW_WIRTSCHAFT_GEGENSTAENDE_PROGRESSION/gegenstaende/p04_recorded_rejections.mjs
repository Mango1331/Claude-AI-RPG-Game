// Evidence from the recorded product runs in tests/v4/fixtures: which object.* deltas were refused, by which rule.
import fs from 'node:fs'; import zlib from 'node:zlib';
import { P } from './lib.mjs';
const dir = `${P}/tests/v4/fixtures`;
const counts = {}; const examples = {}; const seen = new Set();
function walk(v, file) {
    if (Array.isArray(v)) { for (const x of v) walk(x, file); return; }
    if (!v || typeof v !== 'object') return;
    if (v.t === 'delta.rejected' && v.d) {
        const it = v.d.item || {};
        if (/^object\./.test(it.type || '') || ['currency_wallet', 'party_custody', 'object', 'object_identity', 'pc_inventory', 'object_source', 'object_quantity', 'shut_in', 'for_sale', 'handover_unconfirmed', 'npc_presence'].includes(v.d.rule)) {
            const key = `${v.d.rule} | ${it.type}`;
            const sig = JSON.stringify([v.d.rule, it, v.d.reason]);
            if (seen.has(sig)) return; seen.add(sig);
            counts[key] = (counts[key] || 0) + 1;
            (examples[key] ||= []).push(`${file}: ${JSON.stringify(it).slice(0, 230)} :: ${String(v.d.reason).slice(0, 140)}`);
        }
        return;
    }
    for (const x of Object.values(v)) walk(x, file);
}
for (const name of fs.readdirSync(dir)) {
    if (!/\.json(\.gz)?$/.test(name)) continue;
    try { const b = fs.readFileSync(`${dir}/${name}`); walk(JSON.parse(name.endsWith('.gz') ? zlib.gunzipSync(b) : b), name); } catch (e) { console.log('skip', name, e.message); }
}
for (const [k, n] of Object.entries(counts).sort((a, b) => b[1] - a[1])) { console.log(`\n${n} × ${k}`); for (const x of examples[k].slice(0, 4)) console.log('   ', x); }
