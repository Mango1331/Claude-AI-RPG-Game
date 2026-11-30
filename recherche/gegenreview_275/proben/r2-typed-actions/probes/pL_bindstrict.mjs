// Probe L (Q3/Q4): the mixed-mode binding of a host-guided study compares every bound field: a planner that writes the
// computed minutes for "until evening", or the kind "train" for the chosen study, has the turn refused (nothing booked).
import { content, foldChat, rec, booked, resolved } from './h.mjs';
import { withPrimer, typedL, ACT } from './hc.mjs';
const out = {};
const sel = { kind: 'study', material: 'obj.primer', until: 'evening' };
for (const [label, bound] of [['exact', ACT('study', { material: 'obj.primer', until: 'evening' })], ['minutesComputed', ACT('study', { material: 'obj.primer', minutes: 295 })], ['kindTrain', ACT('train', { material: 'obj.primer', until: 'evening' })]]) {
  const a = withPrimer();
  await typedL(a, sel, { mode: 'hud_free', text: 'I read the primer until evening.', plan: { commands: [{ seq: 1, ...bound }], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } } });
  out[label] = { action_error: rec(a.at(-1)).action_error || null, resolved: resolved(a), minutes: booked(a).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes) };
}
console.log(JSON.stringify(out, null, 1));
