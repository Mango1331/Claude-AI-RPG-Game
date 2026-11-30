// Probe F (Q3): the host-guided rewrite of a bound study keeps the planner's seq and needs; the bound step's fields are
// the host's. A first step that does not happen (a refused give) stops the study (needs), as for a planned turn.
import { content, foldChat, rec, booked, resolved } from './h.mjs';
import { withPrimer, typedL, ACT } from './hc.mjs';
const out = {};
for (const [label, first] of [['restFirst', { seq: 1, ...ACT('rest', { minutes: 10 }), quote: 'I sit down' }], ['refusedFirst', { seq: 1, type: 'give', object: 'obj.nothing', to: 'npc.nobody', quote: 'I hand the clerk my notes' }]]) {
  const a = withPrimer();
  const bound = { seq: 2, ...ACT('study', { material: 'obj.primer', minutes: 60, teacher: null }), needs: 1 };
  await typedL(a, { kind: 'study', material: 'obj.primer', minutes: 60 }, { mode: 'hud_free', text: 'I sit down. I hand the clerk my notes. Then I read.', plan: { commands: [first, bound], hud_binding: { id: 'sel-1', decision: 'use', seqs: [2] } } });
  const r = rec(a.at(-1));
  const ran = (r.events || []).find((e) => e.t === 'cmd.interpreted')?.d.commands;
  out[label] = { action_error: r.action_error || null, ranCommands: ran?.map((c) => ({ seq: c.seq, type: c.type, kind: c.kind, needs: c.needs ?? null, material: c.material ?? null })), resolved: resolved(a), minutes: booked(a).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), pulse: booked(a).filter((e) => e.t === 'pulse.rolled').length };
}
console.log(JSON.stringify(out, null, 1));
