// Q5 (Z level): "Zum Tor" from outside never ends inside, whatever the reply tells; "Eintreten" at the gate does.
import { content, chatOf, foldChat, rec, runGo, runTyped, runPlanned, reply, selectionOf, outcome, last } from './lib.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
import { firstSection } from '../src/v4/movement.js';
const CATA = 'loc.old_crown_catacombs';
const rejected = (chat) => (rec(chat.at(-1)).events || []).filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}: ${String(e.d.reason || '').slice(0, 110)}`);
const town = chatOf('s02_gildenbrett');
const gate = travelOptions(foldChat(town).state, content).options.find((o) => o.gate);
const inside = (st) => ({ scene: 'here', expected: { 1: { arrived: true, at: { new: { name: 'first burial gallery', kind: 'interior', parent: CATA } }, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'first burial gallery', kind: 'interior', parent: CATA } }, with: null, forced_by: null }], memory: null });
for (const [name, run] of [['typed "Zum Tor"', (c) => runTyped(c, selectionOf(gate))], ['#go <dungeon>', (c) => runGo(c, CATA)], ['typed "Zum Tor" + leise', (c) => runTyped(c, selectionOf(gate, { stealth: true }))],
    ['free text "I go to the Old Crown Catacombs" (planner, no gate word)', (c) => runPlanned(c, 'I go to the Old Crown Catacombs.', [{ seq: 1, type: 'go', to: CATA, quote: 'I go to the Old Crown Catacombs' }])]]) {
    const c = structuredClone(town);
    await run(c);
    const go = outcome(c).auth.gos[0];
    await reply(c, 'Alaric walks out to the ruined chapel, goes down the stair past the wardens and into the first burial gallery.', inside());
    const s = foldChat(c).state;
    console.log(`${name}: enter.gate=${go.enter?.gate} -> after a reply that takes him inside: at=${s.scene.at} (${s.places[s.scene.at]?.name}) rejected=${JSON.stringify(rejected(c))}`);
}
// the gate arrival itself, then "Eintreten"
{
    const c = structuredClone(town);
    await runTyped(c, selectionOf(gate));
    await reply(c, 'Alaric walks out to the ruined chapel and stops at the stair, where the wardens keep watch.', { scene: 'here', expected: { 1: { arrived: true, at: CATA, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: CATA, with: null, forced_by: null }], memory: null });
    let s = foldChat(c).state;
    const t = travelOptions(s, content);
    const enter = t.options.find((o) => o.enter);
    console.log(`gate arrival: at=${s.scene.at} situation=${t.situation.kind} | enter card: ${enter?.label} / ${enter?.sub}`);
    await runTyped(c, selectionOf(enter));
    const o = outcome(c);
    console.log('  typed "Eintreten":', JSON.stringify(o.resolutions.map((r) => [r.type, r.status, r.reason])), 'section:', o.auth.gos[0]?.section?.id, '| line:', o.actions[0].slice(0, 150));
    const sec = o.auth.gos[0]?.section;
    await reply(c, 'He goes down the stair into the first part of the catacombs.', { scene: 'here', expected: { 1: { arrived: true, at: { new: { name: sec.name, kind: 'interior', parent: CATA } }, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: sec.name, kind: 'interior', parent: CATA } }, with: null, forced_by: null }], memory: null });
    s = foldChat(c).state;
    console.log(`  after the reply: at=${s.scene.at} rejected=${JSON.stringify(rejected(c))} coin events=${(rec(c.at(-1)).events || []).filter((e) => e.t === 'coin.changed').length}`);
}
