import fs from 'node:fs';
import { messageEvents } from '/home/user/a0/avereth-engine/src/host.js';
const audit = new Set(['outcome.recorded','cmd.interpreted','cmd.resolved','cmd.completed','cmd.expired','extract.applied','extract.failed','delta.rejected','proof.checked','board.failed','overreach.noted','report.requested','note','pulse.outcome','check.recorded']);
const whole = new Set(['encounter.started','encounter.updated','quest.set','thread.set','intent.set','feature.set','link.set','relation.set','offer.created','entity.created','entity.sheet_set','quest.created','campaign.started','board.refreshed','decision.opened','dungeon.established','place.created','object.created','memory.recorded','fact.asserted','anchor.established','claim.created']);
for (const f of process.argv.slice(2)) {
  const chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map(l => JSON.parse(l));
  const ev = chat.flatMap(m => messageEvents(m));
  const b = e => Buffer.byteLength(JSON.stringify(e));
  const tot = ev.reduce((a, e) => a + b(e), 0);
  const cat = { audit: 0, whole: 0, delta: 0 }; const n = { audit: 0, whole: 0, delta: 0 };
  for (const e of ev) { const k = audit.has(e.t) ? 'audit' : whole.has(e.t) ? 'whole' : 'delta'; cat[k] += b(e); n[k]++; }
  const turns = ev.filter(e => e.t === 'turn.begun').length;
  console.log(f.split('/').slice(-3).join('/'), 'events', ev.length, 'bytes', tot, 'per turn', Math.round(tot / turns), Object.fromEntries(Object.entries(cat).map(([k, v]) => [k, `${n[k]} ev, ${(100 * v / tot).toFixed(1)}%`])));
}
