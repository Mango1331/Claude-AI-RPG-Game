// Quick automatic signals of one run folder for the continuity work (no judgement): refused arrivals by rule, refused
// person reintroductions, deferred activities, question drops, extraction repairs/failures, places created per turn.
//   node auto_scan.mjs <run dir>
import fs from 'node:fs';
import path from 'node:path';
const dir = process.argv[2];
const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
const out = { arrive_rejected: {}, person_refused: [], with_refused: [], deferred: [], question_drops: [], npc_actor_drops: [], repairs: 0, failed: 0, places_created: 0, turns: 0 };
let n = 0;
for (const m of chat) {
    if (m.is_user) { n++; out.turns = n; }
    const a = m.extra?.avereth || {};
    for (const e of a.events || []) {
        if (e.t === 'delta.rejected' && e.d.item?.type === 'arrive') { (out.arrive_rejected[e.d.rule] ||= []).push(n); if (e.d.rule === 'world_rule') out.with_refused.push(n); }
        if (e.t === 'delta.rejected' && e.d.item?.type === 'person.new' && e.d.rule === 'npc_continuity') out.person_refused.push(`${n}:${e.d.item.ref}`);
        if (e.t === 'cmd.resolved' && e.d.reason === 'arrival pending') out.deferred.push(`${n}:${e.d.type}`);
        if (e.t === 'cmd.interpreted') for (const x of e.d.dropped || []) { if (x.rule === 'question') out.question_drops.push(`${n}:${x.type}`); if (x.rule === 'npc_actor') out.npc_actor_drops.push(`${n}:${x.type}`); }
        if (e.t === 'extract.applied' && e.d.repaired) out.repairs++;
        if (e.t === 'place.created') out.places_created++;
    }
    if (a.extraction?.status === 'failed') out.failed++;
}
console.log(JSON.stringify(out));
