// Case 16 at level Z: a typed travel choice with the stealth switch as a full turn (scope action in town, scope
// destination overland): the manner on the authorized GO, the narrator line, and what the confirmed arrival books.
import { content, SC, foldChat, rec, typed, reply, outcomeOf, evs } from './lib.mjs';
import { travelOptions } from '../engine/src/v4/travel_options.js';
for (const [id, pick, prose] of [['s01_stadt', (x) => x.label === "Adventurers' Guild hall, Ashbridge", 'He slips across the market, keeping to the awnings, and into the Guild hall.'], ['s02_gildenbrett', (x) => x.label === 'Crownheart', 'He walks the road to Crownheart and slips in by the south gate with the evening carts.']]) {
    const chat = structuredClone(SC[id].chat), s = foldChat(chat).state, o = travelOptions(s, content).options.find(pick);
    const calls = [];
    await typed(chat, { id: 'sel', kind: 'go', move: 'go', to: o.to, label: o.label, stealth: true }, { calls });
    const out = outcomeOf(chat, chat.length - 1), go = out.auth.gos[0];
    console.log(`${id}: ${o.label} scope=${o.scope} -> go.manner=${JSON.stringify(go.manner)} calls=${JSON.stringify(calls)} | line: ${(out.extra || []).find((l) => /SNEAKING TRAVEL/.test(l))?.slice(0, 150)}`);
    await reply(chat, prose, { scene: 'here', expected: { 1: { arrived: true, at: o.to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: o.to, with: null, forced_by: null }], memory: null });
    const i = chat.length - 1, z = foldChat(chat).state;
    console.log(`   Z: at ${z.scene.at}; events ${[...new Set(rec(chat[i]).events.map((e) => e.t))].join(',')}; checks ${evs(chat, i, 'check.recorded').map((e) => `${e.d.what}:${e.d.success}`).join(' | ') || '-'}`);
}
