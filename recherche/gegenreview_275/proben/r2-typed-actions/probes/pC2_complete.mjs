// Probe C2 (Q3): a goal at 95/100 (yesterday's progress) completed by a typed study: withGrowth runs the Forge and books
// the new Skill in this turn, exactly as for the planned study; the same for the pane's "Weiterlernen" (train + goal id).
import { content, foldChat, rec, AI, booked, resolved, outcome } from './h.mjs';
import { withPrimer, inject, typedL, plannedL, ACT } from './hc.mjs';
const out = {};
const seed = withPrimer();
await plannedL(seed, ACT('study', { material: 'obj.primer', minutes: 60 }), 'I study the primer for an hour.');
seed.push({ mes: 'He studies.', is_user: false, is_system: false, extra: {} });
const g0 = foldChat(seed).state.growth.goals; const gid = Object.keys(g0)[0];
inject(seed, [{ t: 'growth.progress', d: { goal: gid, day: 0, lp: 25, total: 40, need: g0[gid].need } }]);
inject(seed, [{ t: 'time.advanced', d: { minutes: 1440, why: 'probe: next day' } }]);
inject(seed, [{ t: 'growth.progress', d: { goal: gid, day: 0, lp: 0, total: 95, need: g0[gid].need } }]);
const s = foldChat(seed).state; out.goal = [gid, s.growth.goals[gid].lp, s.growth.goals[gid].need, 'clock', s.clock.minute];
for (const [label, sel, cmd] of [['study', { kind: 'study', material: 'obj.primer', minutes: 60 }, ACT('study', { material: 'obj.primer', minutes: 60 })],
  ['weiterlernen', { kind: 'train', learn: gid, minutes: 60 }, ACT('train', { learn: gid, minutes: 60 })]]) {
  const a = structuredClone(seed), b = structuredClone(seed);
  const v = AI.validateActionSelection({ id: 'x', ...sel }, s, content);
  const ra = await typedL(a, sel);
  const rb = await plannedL(b, cmd, 'I go on with it for an hour.');
  out[label] = { preview: v.ok ? v.preview.line.slice(0, 160) : v.reason, typedCalls: ra.calls, plannedCalls: rb.calls, same: JSON.stringify(booked(a)) === JSON.stringify(booked(b)),
    booked: booked(a).map((e) => e.t), learned: outcome(a)?.learned?.map((x) => [x.skill, x.name]), newSkills: Object.keys(foldChat(a).state.entities.pc.sheet.skills).filter((k) => k.startsWith('dyn.') || k.includes('arc')), forgeA: rec(a.at(-1)).forge?.entries, forgeB: rec(b.at(-1)).forge?.entries };
}
console.log(JSON.stringify(out, null, 1));
