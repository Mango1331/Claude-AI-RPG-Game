// Forschung F · Mutationstest of the invariant prototype: inject one known defect class at a time into a copy of a
// campaign chat (as a buggy engine build or a corrupted save would) and check that invarianten.mjs reports it.
//   node mutationen.mjs --engine <checkout>/avereth-engine --chat <chat.jsonl> --tmp <dir> [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const HERE = path.dirname(fileURLToPath(import.meta.url));
const lines = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean);
const meta = lines[0], base = lines.slice(1).map((l) => JSON.parse(l));
fs.mkdirSync(args.tmp, { recursive: true });
const evs = (m) => m.extra?.avereth?.events || [];
const sync = (m) => { if (Array.isArray(m.swipe_info) && m.swipe_info[m.swipe_id ?? 0]) m.swipe_info[m.swipe_id ?? 0].extra = structuredClone(m.extra); };
const find = (c, pred) => { for (let i = 0; i < c.length; i++) { const k = evs(c[i]).findIndex(pred); if (k >= 0) return [i, k]; } return [-1, -1]; };
const lastUserWithEvents = (c) => c.findLastIndex((m) => m.is_user && evs(m).length);

const MUTATIONS = {
    // the guild pays one contract twice (a booking repeated after a regenerate)
    double_payout(c) { const [i, k] = find(c, (e) => e.t === 'transaction.completed' && e.d?.from === 'guild'); if (i < 0) return false; const j = lastUserWithEvents(c); evs(c[j]).push(structuredClone(evs(c[i])[k])); sync(c[j]); return true; },
    // one encounter closed twice (two XP pools)
    double_encounter_end(c) { const [i, k] = find(c, (e) => e.t === 'encounter.ended'); if (i < 0) return false; const j = lastUserWithEvents(c); evs(c[j]).push(structuredClone(evs(c[i])[k])); sync(c[j]); return true; },
    // a person materialised twice under one id
    double_entity(c) { const [i, k] = find(c, (e) => e.t === 'entity.created' && e.d?.entity?.kind === 'npc'); if (i < 0) return false; const j = lastUserWithEvents(c); evs(c[j]).push(structuredClone(evs(c[i])[k])); sync(c[j]); return true; },
    // a second place of the same name in the same parent (E1-B forbids it)
    duplicate_place_name(c) { const [i, k] = find(c, (e) => e.t === 'place.created' && e.d?.place?.name); if (i < 0) return false; const e = structuredClone(evs(c[i])[k]); e.d.place.id += '_zwei'; const j = lastUserWithEvents(c); evs(c[j]).push(e); sync(c[j]); return true; },
    // money goes below zero
    negative_coin(c) { const j = lastUserWithEvents(c); evs(c[j]).push({ t: 'resource.changed', d: { id: 'pc', resource: 'coin_cp', delta: -999999 } }); sync(c[j]); return true; },
    // the turn counter runs backwards
    turn_backwards(c) { const j = lastUserWithEvents(c); const k = evs(c[j]).findIndex((e) => e.t === 'turn.begun'); if (k < 0) return false; evs(c[j])[k].d.turn = 1; sync(c[j]); return true; },
    // a party member waits somewhere else and is present here at the same time
    party_two_places(c) { const [i, k] = find(c, (e) => e.t === 'party.member' && e.d?.who); if (i < 0) return false; const e = structuredClone(evs(c[i])[k]); e.d.mode = 'wait'; e.d.at = 'loc.blackgate'; const j = lastUserWithEvents(c); evs(c[j]).push(e, { t: 'scene.entered', d: { id: e.d.who, band: 'SHORT' } }); sync(c[j]); return true; },
    // an object handed to a holder and a place at once
    object_two_holders(c) { const [i, k] = find(c, (e) => e.t === 'object.created'); if (i < 0) return false; const e = structuredClone(evs(c[i])[k]); e.d.object.id += '_zwei'; e.d.object.holder = { entity: 'pc', loc: 'loc.ashbridge' }; const j = lastUserWithEvents(c); evs(c[j]).push(e); sync(c[j]); return true; },
    // a stale swipe copy whose events are counted (record text hash no longer matches the shown reply)
    stale_record_counted(c) { const j = c.findLastIndex((m) => !m.is_user && evs(m).length && m.extra?.avereth?.text_hash); if (j < 0) return false; c[j].mes = c[j].mes + ' '; return 'expected-silent'; },
};

const out = [];
for (const [name, mutate] of Object.entries(MUTATIONS)) {
    const c = structuredClone(base);
    const applied = mutate(c);
    if (!applied) { out.push({ mutation: name, applied: false }); continue; }
    const file = path.join(args.tmp, `mut_${name}.jsonl`);
    fs.writeFileSync(file, [meta, ...c.map((m) => JSON.stringify(m))].join('\n'));
    let res;
    try { res = JSON.parse(execFileSync(process.execPath, [path.join(HERE, 'invarianten.mjs'), '--engine', args.engine, '--chat', file, '--every', String(args.every || 4)], { encoding: 'utf8', maxBuffer: 1 << 26 }).trim().split('\n').at(-1)); }
    catch (err) { res = JSON.parse(String(err.stdout).trim().split('\n').at(-1)); }
    const ids = [...new Set(res.found.filter((f) => f.sev === 'verletzung').map((f) => f.id))];
    out.push({ mutation: name, applied: true, detected: ids.length > 0, by: ids, note: applied === 'expected-silent' ? 'product ignores a stale record by design (text_hash); the fold drops its events' : undefined });
    fs.unlinkSync(file);
}
const summary = { chat: path.basename(args.chat), mutations: out.length, applied: out.filter((x) => x.applied).length, detected: out.filter((x) => x.detected).length, out };
if (args.json) fs.writeFileSync(args.json, JSON.stringify(summary, null, 1));
console.log(JSON.stringify(summary, null, 1));
