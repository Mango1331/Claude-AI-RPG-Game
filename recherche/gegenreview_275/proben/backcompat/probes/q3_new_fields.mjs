// Q3: which event types, event fields and record fields occur in the chats continued on .275 (records with build .275)
// that never occur in ANY record of the archive (9105 records of builds .153–.270)? Data-driven list of what is new.
import fs from 'node:fs';
import { loadJsonl, allExports, fixtures, R } from './lib.mjs';
const paths = (x, p, out, depth = 0) => { if (x === null || typeof x !== 'object' || depth > 5) { out.add(p); return; } if (Array.isArray(x)) { out.add(p + '[]'); for (const v of x.slice(0, 40)) paths(v, p + '[]', out, depth + 1); return; } for (const [k, v] of Object.entries(x)) paths(v, `${p}.${/^(npc|mon|obj|loc|item|quest|feat|dec|offer|party|thread|intent|enc|realm|skill|class)\.|^\d+$|^[a-z]+_[a-z0-9_]+$/.test(k) && depth > 1 ? '*' : k}`, out, depth + 1); };
const collect = (chat, pick, into) => { for (const m of chat) { const r = m.extra?.avereth; if (!r || !pick(r)) continue; for (const e of r.events || []) { into.types.add(e.t); paths(e.d, e.t, into.fields); } const { events, ...rest } = r; paths(rest, 'record', into.fields); if (m.extra.avereth_action_input) paths(m.extra.avereth_action_input, 'action_input', into.fields); for (const k of Object.keys(m.extra)) into.extra.add(k); } };
const old = { types: new Set(), fields: new Set(), extra: new Set() }, neu = { types: new Set(), fields: new Set(), extra: new Set() };
for (const v of Object.values(fixtures())) collect(v.chat, () => true, old);
for (const f of allExports()) collect(loadJsonl(f), () => true, old);
const chats = JSON.parse(fs.readFileSync(`${R}/agents/backcompat/out/q3_chats.json`, 'utf8'));
for (const c of Object.values(chats)) collect(c, (r) => r.build === '4.3.0-c.6.6.275', neu);
console.log('event types in the .275 records:', neu.types.size, '| never seen in the archive:', JSON.stringify([...neu.types].filter((t) => !old.types.has(t))));
console.log('message.extra keys of .275 messages not seen in the archive:', JSON.stringify([...neu.extra].filter((k) => !old.extra.has(k))));
const fresh = [...neu.fields].filter((f) => !old.fields.has(f)).sort();
console.log('field paths in .275 records never seen in the archive:', fresh.length);
for (const f of fresh) console.log('   ', f);
// values of a few closed sets
const vals = (chatsList, pick, get) => { const s = new Set(); for (const chat of chatsList) for (const m of chat) { const r = m.extra?.avereth; if (!r || !pick(r)) continue; for (const v of get(r, m)) if (v != null) s.add(v); } return s; };
const archive = [...Object.values(fixtures()).map((v) => v.chat), ...allExports().map(loadJsonl)];
const mine = Object.values(chats);
const is275 = (r) => r.build === '4.3.0-c.6.6.275';
for (const [label, get] of [
    ['delta.rejected rule', (r) => (r.events || []).filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule)],
    ['cmd.resolved reason', (r) => (r.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => e.d.reason)],
    ['pulse reason', (r) => (r.events || []).filter((e) => e.t === 'outcome.recorded').map((e) => e.d.outcome?.auth?.pulse?.reason)],
    ['selection kind', (r, m) => [m.extra?.avereth_action_input?.selection?.kind]],
    ['cmd.interpreted source', (r) => (r.events || []).filter((e) => e.t === 'cmd.interpreted').map((e) => e.d.source)],
    ['native command type', (r) => (r.events || []).filter((e) => e.t === 'cmd.interpreted' && e.d.source === 'native').flatMap((e) => (e.d.commands || []).map((c) => c.type))],
]) { const a = vals(archive, () => true, get), b = vals(mine, is275, get); console.log(`${label}: new values in the .275 records:`, JSON.stringify([...b].filter((v) => !a.has(v)))); }
