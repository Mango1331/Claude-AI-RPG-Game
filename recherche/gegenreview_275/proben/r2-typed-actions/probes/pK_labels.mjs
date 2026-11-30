// Probe K: what the panes call things: the status bar's part of the day at 18:00-23:59 (next to "Bis zum Abend"), and the
// Lernziele list for an Ordinary Passive goal (training a core stat), with the draft label the click would make.
import { ROOT, content, foldChat, rec } from './h.mjs';
import { withPrimer, inject, typedL } from './hc.mjs';
const { statusModel } = await import(`${ROOT}/src/ui/model/status.js`);
const { growthModel, LEARN_DURATIONS } = await import(`${ROOT}/src/ui/model/growth.js`);
const { sheetModel } = await import(`${ROOT}/src/ui/model/panes.js`);
const { sheetHtml } = await import(`${ROOT}/src/ui/view/hub.js`);
const out = {};
for (const hhmm of ['17:30', '18:00', '19:15', '23:59']) {
  const [h, m] = hhmm.split(':').map(Number), clock = h * 60 + m;
  const base = withPrimer(); const s0 = foldChat(base).state; const add = ((clock - (s0.clock.minute % 1440)) + 1440) % 1440;
  if (add) inject(base, [{ t: 'time.advanced', d: { minutes: add, why: 'probe' } }]);
  const sm = statusModel(foldChat(base).state, content);
  out['status_' + hhmm] = JSON.stringify(sm).match(/"(clock|time|daypart|part|phase)[^"]*":"[^"]*"/g);
}
// an Ordinary Passive goal: one typed training of STR opens it
const a = withPrimer();
await typedL(a, { kind: 'train', learn: 'STR', minutes: 60 });
a.push({ mes: 'He trains.', is_user: false, is_system: false, extra: {} });
const s = foldChat(a).state, g = growthModel(s, content);
out.goals = g.learning.goals;
const html = sheetHtml(sheetModel(s, content), g, { learnOpen: true });
out.lernziele = (html.match(/Lernziele.*?<\/ul>/s) || [''])[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
// the label the hub click handler builds: li.firstChild text = the goal label; the composer: `Lernen: ${what} (${duration})`
out.draftLabel = `Lernen: ${g.learning.goals[0]?.label} (${LEARN_DURATIONS[0].label})`;
console.log(JSON.stringify(out, null, 1));
