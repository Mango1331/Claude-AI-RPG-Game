// Rows #110/#112 (catalog §3.7 "Dauerwahl wie bei der Rast"): what "Bis zum Abend" books when chosen at several hours,
// against what the rest pane's until-entries say (they name their end). s10_charakter@83 (Catacombs), train STR.
import { ROOT, content, SC, foldChat, AI, typed, inject, booked, outcome, fmt } from './h.mjs';
const { LEARN_DURATIONS, durationFields, growthModel } = await import(`${ROOT}/src/ui/model/growth.js`);
const { statusModel } = await import(`${ROOT}/src/ui/model/status.js`).catch(() => ({}));
const base0 = structuredClone(SC.s10_charakter.chat.slice(0, 83));
console.log('labels', LEARN_DURATIONS.map((d) => d.label).join(' | '));
for (const hhmm of ['13:05', '17:30', '18:00', '19:30', '23:00', '05:00']) {
  const [h, m] = hhmm.split(':').map(Number), clock = h * 60 + m;
  const base = structuredClone(base0);
  const s0 = foldChat(base).state; const add = ((clock - (s0.clock.minute % 1440)) + 1440) % 1440;
  if (add) inject(base, [{ t: 'time.advanced', d: { minutes: add, why: 'probe' } }]);
  const s = foldChat(base).state;
  const gm = growthModel(s, content);
  const sel = { kind: 'train', learn: 'STR', ...durationFields('until:evening') };
  const v = AI.validateActionSelection({ id: 'x', ...sel }, s, content);
  const a = structuredClone(base);
  const { calls } = await typed(a, sel, { text: 'Lernen: Stärke (Bis zum Abend)' });
  const t = foldChat(a).state;
  const mins = booked(a).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes);
  let dayPart = null; try { dayPart = statusModel ? statusModel(s, content)?.dayPart : null; } catch (e) { dayPart = 'err ' + e.message; }
  console.log(hhmm, JSON.stringify({ offered_stats: gm.learning.stats.length > 0, calm: gm.calm, from: fmt(s.clock.minute), to: fmt(t.clock.minute), minutes: mins, pulse: booked(a).filter((e) => e.t === 'pulse.rolled').length,
    preview_ok: v.ok, preview: v.ok ? v.preview?.line?.slice(0, 90) : v.reason, calls, statusbar_daypart: dayPart }));
}
