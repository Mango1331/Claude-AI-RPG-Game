// Case 7: "Button 'Weiter' = Freitext 'ich reise weiter'". On the archived halt (s05_pulse_halt) the button is the GO
// "Weiter nach Alderwatch". The planner answers the free text "I continue" with journey.continue (its own command for
// it). Are the two the same turn?
import { content, SC, foldChat, rec, typed, hashGo, outcomeOf, scripted, prepareGenerationAsync, text } from './lib.mjs';
import { travelOptions } from '../engine/src/v4/travel_options.js';
import { continueOptions } from '../engine/src/v4/intents.js';
const base = () => structuredClone(SC.s05_pulse_halt.chat);
const s = foldChat(base()).state;
const o = travelOptions(s, content).options.find((x) => x.group === 'underway');
console.log('state:', s.scene.at, '| option:', o.label, o.kind, o.to, '| engine continueOptions:', JSON.stringify(continueOptions(s, { c: true }).map((x) => `${x.kind}:${x.label}->${x.place}`)));
const mech = (c) => (rec(c.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t)).map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why'].includes(k) ? undefined : v))));
const view = (c) => { const out = outcomeOf(c, c.length - 1); return { gos: (out?.auth?.gos || []).map((g) => ({ to: g.to, mode: g.mode, intent: g.intent || null, with: g.with || null })), pulse: out?.auth?.pulse && { rolled: out.auth.pulse.rolled, reason: out.auth.pulse.reason ?? null, open: out.auth.pulse.open ?? null, exposure: out.auth.pulse.exposure ?? null, roll: out.auth.pulse.roll ?? null }, roam: out?.auth?.roam ?? null, timeCap: out?.auth?.timeCap ?? null, line: (out?.actions || [])[0]?.slice(0, 150), err: rec(c.at(-1)).action_error || null }; };
const a = base(); await typed(a, { id: 'sel', kind: 'go', move: 'go', to: o.to, label: o.label });
const b = base(); b.push({ mes: 'I continue.', is_user: true, is_system: false, extra: {} });
await prepareGenerationAsync(b, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'journey.continue', quote: 'I continue' }] }) }]) });
const c = base(); c.push({ mes: 'I continue on to Alderwatch.', is_user: true, is_system: false, extra: {} });
await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: o.to, quote: 'I continue on to Alderwatch' }] }) }]) });
console.log('button (typed GO)        :', JSON.stringify(view(a)));
console.log('free text journey.continue:', JSON.stringify(view(b)));
console.log('free text planned as GO  :', JSON.stringify(view(c)));
console.log('same mechanical events button vs journey.continue:', JSON.stringify(mech(a)) === JSON.stringify(mech(b)), '| button vs planned GO:', JSON.stringify(mech(a)) === JSON.stringify(mech(c)));
const ea = mech(a).map((e) => e.t), eb = mech(b).map((e) => e.t);
console.log('event types button:', ea.join(','), '\nevent types continue:', eb.join(','));
const da = mech(a), db = mech(b);
for (let i = 0; i < Math.max(da.length, db.length); i++) if (JSON.stringify(da[i]) !== JSON.stringify(db[i])) { console.log('first difference at', i, '\n  button  :', JSON.stringify(da[i])?.slice(0, 400), '\n  continue:', JSON.stringify(db[i])?.slice(0, 400)); break; }
