// Probe C (Q3): typed study versus planned; a goal completed in a typed turn (withGrowth: Forge, grant); until evening late.
import { content, foldChat, rec, AI, booked, resolved, outcome } from './h.mjs';
import { withPrimer, inject, typedL, plannedL, ACT } from './hc.mjs';
const out = {};
const sum = (chat, t) => booked(chat).filter((e) => e.t === t);
// C1: typed study of the primer, 1 hour, versus the planned study
{
  const a = withPrimer(), b = withPrimer();
  const ra = await typedL(a, { kind: 'study', material: 'obj.primer', minutes: 60 });
  const rb = await plannedL(b, ACT('study', { material: 'obj.primer', minutes: 60 }), 'I study the primer for an hour.');
  out.C1 = { typedCalls: ra.calls, plannedCalls: rb.calls, same: JSON.stringify(booked(a)) === JSON.stringify(booked(b)), booked: booked(a).map((e) => e.t), lp: sum(a, 'growth.progress').map((e) => e.d.lp), goal: foldChat(a).state.growth.goals };
}
// C2: a goal at 95/100 completed by a typed study (the Forge names it; the grant is booked in this turn)
const opened = foldChat((() => { const c = withPrimer(); return c; })()).state;
{
  const seed = withPrimer();
  await plannedL(seed, ACT('study', { material: 'obj.primer', minutes: 60 }), 'I study the primer for an hour.');
  seed.push({ mes: 'He studies.', is_user: false, is_system: false, extra: {} });
  const g0 = foldChat(seed).state.growth.goals; const gid = Object.keys(g0)[0];
  inject(seed, [{ t: 'growth.progress', d: { goal: gid, day: 0, lp: 85, total: 95, need: g0[gid].need } }]);
  const s = foldChat(seed).state; out.C2_goal = [gid, s.growth.goals[gid].lp, s.growth.goals[gid].need, 'clock', s.clock.minute];
  const a = structuredClone(seed), b = structuredClone(seed);
  const v = AI.validateActionSelection({ id: 'x', kind: 'study', material: 'obj.primer', minutes: 60 }, s, content);
  const ra = await typedL(a, { kind: 'study', material: 'obj.primer', minutes: 60 });
  const rb = await plannedL(b, ACT('study', { material: 'obj.primer', minutes: 60 }), 'I study the primer for an hour.');
  out.C2 = { preview: v.ok ? v.preview.line : v.reason, typedCalls: ra.calls, plannedCalls: rb.calls, same: JSON.stringify(booked(a)) === JSON.stringify(booked(b)), booked: booked(a).map((e) => e.t),
    learned: outcome(a)?.learned, skills: Object.keys(foldChat(a).state.entities.pc.sheet.skills), forge: rec(a.at(-1)).forge?.entries };
  // "Weiterlernen" of the pane for this goal sends {kind:'train', learn: <goal id>}
  const c = structuredClone(seed), d = structuredClone(seed);
  const rc = await typedL(c, { kind: 'train', learn: gid, minutes: 60 });
  await plannedL(d, ACT('train', { learn: gid, minutes: 60 }), 'I go on with the bolt for an hour.');
  out.C2_weiterlernen = { typedCalls: rc.calls, same: JSON.stringify(booked(c)) === JSON.stringify(booked(d)), learned: outcome(c)?.learned?.map((x) => x.skill), resolved: resolved(c) };
}
// C3: "Bis zum Abend" at several hours of the day: the minutes booked and the progress
for (const clock of [13 * 60 + 5, 17 * 60 + 59, 18 * 60, 19 * 60, 23 * 60]) {
  const base = withPrimer();
  const s0 = foldChat(base).state; const add = ((clock - (s0.clock.minute % 1440)) + 1440) % 1440;
  if (add) inject(base, [{ t: 'time.advanced', d: { minutes: add, why: 'probe' } }]);
  const s = foldChat(base).state;
  const v = AI.validateActionSelection({ id: 'x', kind: 'train', learn: 'STR', until: 'evening' }, s, content);
  const a = structuredClone(base);
  await typedL(a, { kind: 'train', learn: 'STR', until: 'evening' }, { text: 'Lernen: Stärke (Bis zum Abend)' });
  const t = sum(a, 'time.advanced').map((e) => e.d.minutes), lp = sum(a, 'growth.progress').map((e) => `${e.d.lp}@day${e.d.day}`);
  const st = foldChat(a).state;
  out['C3_' + String(Math.floor(clock / 60)).padStart(2, '0') + ':' + String(clock % 60).padStart(2, '0')] = { preview: v.ok ? 'ok' : v.reason, minutes: t, hours: t.map((m) => +(m / 60).toFixed(2)), lp, endClock: `day ${Math.floor(st.clock.minute / 1440) + 1} ${String(Math.floor((st.clock.minute % 1440) / 60)).padStart(2, '0')}:${String(st.clock.minute % 60).padStart(2, '0')}` };
}
console.log(JSON.stringify(out, null, 1));
