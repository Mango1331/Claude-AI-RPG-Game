// Q8: PULSE and the typed choice sent on consecutive turns. pulse.js:128: a message whose text equals the previous turn's
// input is excluded ('repeat'). A typed travel choice sent without own words has the fixed text "Reise: <label>".
import { content, chatOf, foldChat, rec, runGo, runTyped, runPlanned, reply, selectionOf, outcome, last } from './lib.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
const pulse = (chat) => { const p = outcome(chat)?.auth?.pulse; return p && JSON.stringify({ exposure: p.exposure, rolled: p.rolled, reason: p.reason ?? null, p: p.p ?? null, roll: p.roll ?? null, open: p.open ?? null }); };
const halt = (chat) => reply(chat, 'He walks on along the road until the light fails, and stops for the moment where the hedges close in.', { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [], memory: null });
const opt = (chat) => travelOptions(foldChat(chat).state, content).options.find((x) => x.group === 'underway');
const base = chatOf('s05_pulse_halt');
const o = opt(base);
console.log('state: at', foldChat(base).state.scene.at, '| option', o.key, JSON.stringify(o.label), '| last inputs:', JSON.stringify(foldChat(base).state.inputs.slice(-2)));
// turn 1: the typed choice
const c1 = structuredClone(base);
await runTyped(c1, selectionOf(o));
console.log('T1 typed  text=' + JSON.stringify(c1.at(-1).mes), 'pulse', pulse(c1));
await halt(c1);
const o2 = opt(c1);
console.log('   after the halt: at', foldChat(c1).state.scene.at, '| same option again:', o2?.key, JSON.stringify(o2?.label));
// turn 2, four ways
const again = async (name, run) => { const c = structuredClone(c1); await run(c); console.log(`T2 ${name} text=${JSON.stringify(c.at(-1).mes)} pulse ${pulse(c)} ${last(c)?.action_error || ''}`); return c; };
const c2 = await again('typed, same choice      ', (c) => runTyped(c, selectionOf(o2)));
await again('typed, own roleplay text', (c) => runTyped(c, selectionOf(o2), { text: 'Alaric shoulders his pack and goes on.' }));
await again('free text (planner)     ', (c) => runPlanned(c, 'I press on toward Alderwatch.', [{ seq: 1, type: 'go', to: o2.to, quote: 'I press on toward Alderwatch' }]));
await again('#go                     ', (c) => runGo(c, o2.to));
// turn 3 after another halt: the typed choice a third time
await halt(c2);
const o3 = opt(c2);
const c3 = structuredClone(c2); await runTyped(c3, selectionOf(o3));
console.log('T3 typed, same choice a third time: pulse', pulse(c3));
// #go twice
const g1 = structuredClone(base); await runGo(g1, o.to); const pg1 = pulse(g1); await halt(g1); await runGo(g1, o.to);
console.log('#go T1 pulse', pg1, '| #go T2 pulse', pulse(g1));
// forced open window: would the second leg have opened? (rules.pulse.force is the suite's own switch)
content.rules.pulse.force = { open: true, kind: 'danger' };
const f = structuredClone(c1); await runTyped(f, selectionOf(o2));
const f2 = structuredClone(c1); await runPlanned(f2, 'I press on toward Alderwatch.', [{ seq: 1, type: 'go', to: o2.to, quote: 'I press on toward Alderwatch' }]);
content.rules.pulse.force = null;
console.log('with a forced open window: typed same choice ->', pulse(f), '| free text ->', pulse(f2));
