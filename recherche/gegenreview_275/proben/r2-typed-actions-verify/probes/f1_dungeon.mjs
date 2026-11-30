// F1 in a Dungeon with a natural clock: s01_stadt@63 (16:55, Mossback Warrens l1_s4, after the fight, calm). Two typed
// 1-hour trainings from the pane bring the clock to 18:55 (status bar "Tag"); then "Bis zum Abend". For contrast: a
// 60-minute rest at the same place (a PULSE pause) and the "4 Stunden" choice.
import { ROOT, content, SC, foldChat, rec, AI, send, reply, hhmm } from './vh.mjs';
const { statusModel } = await import(`${ROOT}/src/ui/model/status.js`);
const { growthModel, durationFields } = await import(`${ROOT}/src/ui/model/growth.js`);
const base = structuredClone(SC.s01_stadt.chat.slice(0, 63));
const s0 = foldChat(base).state;
const out = { start: `${hhmm(s0.clock.minute)} ${s0.scene.at} encounter=${!!s0.encounter}`, steps: [] };
for (const sel of [{ kind: 'train', learn: 'STR', ...durationFields('60') }, { kind: 'train', learn: 'mage.flame_lance', ...durationFields('60') }]) {
  const r = await send(base, { text: 'Lernen (1 Stunde)', selection: sel });
  reply(base, 'He trains.');
  const s = foldChat(base).state;
  out.steps.push({ sel: `${sel.kind}:${sel.learn}:${sel.minutes}`, resolved: r.resolved, calls: r.calls, clock: hhmm(s.clock.minute), pulse: (rec(base.at(-2))?.events || []).filter((e) => e.t === 'pulse.rolled').length });
}
const s = foldChat(base).state, sm = statusModel(s, content);
out.before_evening_choice = { clock: hhmm(s.clock.minute), statusbar: `${sm.clock} · ${sm.dayPart}`, at: s.scene.at, calm: growthModel(s, content).calm };
const variants = {
  until_evening: { text: 'Lernen: Arcane Wave (Bis zum Abend)', selection: { kind: 'train', learn: 'mage.arcane_wave', ...durationFields('until:evening') } },
  four_hours: { text: 'Lernen: Arcane Wave (4 Stunden)', selection: { kind: 'train', learn: 'mage.arcane_wave', ...durationFields('240') } },
};
for (const [k, args] of Object.entries(variants)) {
  const a = structuredClone(base); const r = await send(a, args); const ev = rec(a.at(-1))?.events || [];
  out[k] = { resolved: r.resolved, calls: r.calls, booked_min: ev.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), clock_after: hhmm(foldChat(a).state.clock.minute), pulse_rolled: ev.filter((e) => e.t === 'pulse.rolled').length, world: [...new Set(ev.map((e) => e.t).filter((t) => /^dungeon|^board|^quest|^npc|^party/.test(t)))].join(',') };
}
// a rest of 60 min at the same place and time: rest has its PULSE window (contrast; the pane would send #rest 60)
{ const a = structuredClone(base); const r = await send(a, { text: '#rest 60' }); const ev = rec(a.at(-1))?.events || [];
  out.rest60 = { error: r.error, resolved: r.resolved, calls: r.calls, booked_min: ev.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), pulse_rolled: ev.filter((e) => e.t === 'pulse.rolled').map((e) => JSON.stringify(e.d).slice(0, 120)) }; }
console.log(JSON.stringify(out, null, 1));
