// Probe G (Q3): "Bis zum Abend" of the Charakter pane (LEARN_DURATIONS 'until:evening') chosen in the evening, inside the
// Old Crown Catacombs (s10_charakter@83, level 2): what the typed turn books and tells the narrator; PULSE; the label.
import { ROOT, content, foldChat, rec, AI, booked, resolved, outcome } from './h.mjs';
import { withPrimer, inject, typedL } from './hc.mjs';
const { LEARN_DURATIONS, durationFields } = await import(`${ROOT}/src/ui/model/growth.js`);
const out = { durations: LEARN_DURATIONS };
for (const hhmm of ['13:05', '18:00', '19:30', '22:00', '02:00']) {
  const [h, m] = hhmm.split(':').map(Number), clock = h * 60 + m;
  const base = withPrimer();
  const s0 = foldChat(base).state; const add = ((clock - (s0.clock.minute % 1440)) + 1440) % 1440;
  if (add) inject(base, [{ t: 'time.advanced', d: { minutes: add, why: 'probe' } }]);
  const s = foldChat(base).state;
  const sel = { kind: 'train', learn: 'STR', ...durationFields('until:evening') };
  const v = AI.validateActionSelection({ id: 'x', ...sel }, s, content);
  const a = structuredClone(base);
  const { calls } = await typedL(a, sel, { text: 'Lernen: Stärke (Bis zum Abend)' });
  const t = foldChat(a).state, o = outcome(a);
  const fmt = (min) => `day ${Math.floor(min / 1440) + 1} ${String(Math.floor((min % 1440) / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
  out[hhmm] = { from: fmt(s.clock.minute), to: fmt(t.clock.minute), booked_min: booked(a).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), pulse_rolled: booked(a).filter((e) => e.t === 'pulse.rolled').length,
    lp: booked(a).filter((e) => e.t === 'growth.progress').map((e) => e.d.lp), other: [...new Set(booked(a).map((e) => e.t))].join(','), previewLine: v.ok ? v.preview.line.slice(0, 200) : v.reason, narratorLine: o?.actions?.[0]?.slice(0, 220), calls, at: s.scene.at };
}
console.log(JSON.stringify(out, null, 1));
