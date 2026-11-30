// Row #99 (catalog §3.5: an obstacle/feature draft whose approach and stat "bleiben beim Planner") and #2 (§5.3 propose()):
// s01_stadt@65, the gate of the Mossback Warrens with a known feature. The pane's "Untersuchen…" text is appended to the
// input by ui_actions.js whatever waits; here it is sent together with a waiting typed travel choice ("Eintreten"), in the
// default mode hud_roleplay (what the composer binds), against the same text as free text.
import { ROOT, content, SC, foldChat, rec, typed, planned } from './h.mjs';
const { presentModel } = await import(`${ROOT}/src/ui/model/panes.js`);
const { travelOptions } = await import(`${ROOT}/src/v4/travel_options.js`);
const base = SC.s01_stadt.chat.slice(0, 65), s = foldChat(base).state;
const feats = presentModel(s, content).features;
console.log('at', s.scene.at, 'features', JSON.stringify(feats));
const f = feats[0]; const draft = `I examine the ${f.name}.`;
const opt = travelOptions(s, content).options.find((o) => /Eintreten/.test(o.label || '')) || travelOptions(s, content).options.find((o) => !o.disabled);
console.log('travel option', opt?.key, opt?.label, JSON.stringify(opt?.to), opt?.enter);
// typed travel + the pane's draft text, hud_roleplay (default of a pane/travel draft)
const a = structuredClone(base);
const { calls } = await typed(a, { kind: 'go', move: 'go', to: opt.to, enter: !!opt.enter, label: opt.label }, { text: draft, mode: 'hud_roleplay' });
const evA = rec(a.at(-1))?.events || [];
console.log('typed+draft hud_roleplay:', JSON.stringify({ calls, resolved: evA.filter((e) => e.t === 'cmd.resolved').map((e) => e.d.type + ':' + e.d.status), action_error: rec(a.at(-1))?.action_error || null,
  feature_events: evA.filter((e) => /feature|attempt|check/.test(e.t)).map((e) => e.t) }));
// the same draft as free text (planner reads it)
const b = structuredClone(base);
const r = await planned(b, [{ type: 'attempt', feature: f.id, aim: 'examine', approach: null, stat: null, tool: null, possible: true }], draft);
const evB = rec(b.at(-1))?.events || [];
console.log('free text:', JSON.stringify({ calls: r.calls, resolved: evB.filter((e) => e.t === 'cmd.resolved').map((e) => e.d.type + ':' + e.d.status), feature_events: evB.filter((e) => /feature|attempt|check/.test(e.t)).map((e) => e.t) }));
