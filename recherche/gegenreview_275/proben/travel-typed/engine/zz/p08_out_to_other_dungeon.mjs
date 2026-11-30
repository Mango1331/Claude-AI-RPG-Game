// Q5: the combined way out ("Hinaus und weiter") whose destination is ANOTHER true Dungeon: travel_options.js:182 forces
// gate:false, so no gateFirst. Does the step then allow an arrival INSIDE that Dungeon (entry without "Eintreten")?
import { content, u20, foldChat, rec, runGo, runTyped, reply, selectionOf, outcome, last, events } from './lib.mjs';
import { travelOptions, travelById, travelCommands } from '../src/v4/travel_options.js';
import { travelTargetLines, firstSection } from '../src/v4/movement.js';
const B = process.argv[2] || 'loc.mossback_warrens';
const withIntent = () => { const c = u20(48); rec(c[48]).events.push({ t: 'intent.set', d: { intent: { id: 'intent.9', goal: 'reach ' + B, place: B, status: 'active', since: { turn: 20, minute: 700 }, updated: { turn: 20, minute: 700 }, quote: null, why: 'his decision' } } }); return c; };
const s0 = foldChat(withIntent()).state;
const t = travelOptions(s0, content);
const o = t.options.find((x) => x.to === B);
console.log('inside', s0.scene.at, '-> option:', o && { key: o.key, label: o.label, group: o.group, gate: o.gate, scope: o.scope, disabled: o.disabled });
console.log('command of the option:', JSON.stringify(travelCommands(o)), '(no gateFirst)');
console.log('#go picks:', travelById(s0, content, B)?.key);
for (const [name, run] of [['typed', (c) => runTyped(c, selectionOf(o))], ['#go', (c) => runGo(c, B)]]) {
    const chat = withIntent();
    await run(chat);
    const out = outcome(chat);
    const go = out.auth.gos[0];
    console.log(`\n${name}: go=${JSON.stringify({ to: go.to, mode: go.mode, way_in: go.way_in, enter: go.enter, scope: go.scope })}`);
    console.log('  action line:', out.actions[0].slice(0, 230));
    const s1 = foldChat(chat).state;
    console.log('  narrator target lines:', JSON.stringify(travelTargetLines(s1, content, out, true)));
    const sec = firstSection(s1, B);
    // the reply takes him through the palisade into the first tunnel
    await reply(chat, 'Alaric climbs out through the catacombs, crosses the land and walks in through the palisade mouth of the Mossback Warrens into the first tunnel.',
        { scene: 'here', expected: { 1: { arrived: true, at: sec, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: sec, with: null, forced_by: null }], memory: null });
    const s2 = foldChat(chat).state;
    const rej = (rec(chat.at(-1)).events || []).filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}: ${String(e.d.reason || e.d.why || '').slice(0, 160)}`);
    console.log(`  reply reports arrival in ${sec}: now at=${s2.scene.at} (${s2.places[s2.scene.at]?.name}); rejected=${JSON.stringify(rej)}; coin events=${(rec(chat.at(-1)).events || []).filter((e) => e.t === 'coin.changed').length}`);
}
