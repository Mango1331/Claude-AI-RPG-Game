// Probe J (Q3, known open point §9): the pane's "Weiterlernen" on a manual goal (train + goal id) in the mixed mode, his
// text "I study the primer" planned as a second study of the same goal; and with the typed "Bis zum Abend".
import { content, foldChat, rec, booked, resolved } from './h.mjs';
import { withPrimer, inject, typedL, plannedL, ACT } from './hc.mjs';
const seed = withPrimer();
await plannedL(seed, ACT('study', { material: 'obj.primer', minutes: 60 }), 'I study the primer for an hour.');
seed.push({ mes: 'He studies.', is_user: false, is_system: false, extra: {} });
inject(seed, [{ t: 'time.advanced', d: { minutes: 1440 - 120, why: 'probe: next morning' } }]);
const gid = Object.keys(foldChat(seed).state.growth.goals)[0];
const out = { goal: gid, clock: foldChat(seed).state.clock.minute % 1440 };
for (const [label, dur] of [['1h', { minutes: 60 }], ['evening', { until: 'evening' }]]) {
  const a = structuredClone(seed);
  const text = 'I pore over the primer again.';
  const bound = { seq: 1, ...ACT('train', { learn: gid, ...dur }) };
  const extra = { seq: 2, ...ACT('study', { material: 'obj.primer', ...dur }), quote: 'I pore over the primer again' };
  await typedL(a, { kind: 'train', learn: gid, ...dur }, { mode: 'hud_free', text, plan: { commands: [bound, extra], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } } });
  const b = structuredClone(seed);
  await typedL(b, { kind: 'train', learn: gid, ...dur }, { text });
  out[label] = { mixed: { action_error: rec(a.at(-1)).action_error || null, resolved: resolved(a), minutes: booked(a).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), lp: booked(a).filter((e) => e.t === 'growth.progress').map((e) => e.d.lp) },
    roleplay: { minutes: booked(b).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), lp: booked(b).filter((e) => e.t === 'growth.progress').map((e) => e.d.lp) } };
}
console.log(JSON.stringify(out, null, 1));
