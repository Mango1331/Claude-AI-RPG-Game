// Q3 follow-up: a second travel to the same place that the duplicate rule does not catch ({new: name}, journey.continue):
// what is booked on the confirmed arrival, compared with the single chosen GO?
import { content, u20, foldChat, rec, runTyped, reply, selectionOf, outcome, last } from './lib.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
const HALL = 'loc.alderwatch.guild_hall';
const base = u20(48);
const out = travelOptions(foldChat(base).state, content).options.find((o) => o.to === HALL);
const bind = { id: 'sel', decision: 'use', seqs: [1] };
const run = async (name, mode, text, plan, expected) => {
    const chat = structuredClone(base);
    const sel = { ...selectionOf(out), id: 'sel' };
    await runTyped(chat, sel, { text, mode, answers: plan ? [{ purpose: 'plan', content: JSON.stringify(plan) }] : [] });
    const o = outcome(chat);
    const m0 = foldChat(chat).state.clock.minute;
    await reply(chat, 'He climbs out through the catacombs and walks back to the Guild hall in Alderwatch.', { scene: 'here', expected, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null }], memory: null });
    const s = foldChat(chat).state;
    const evs = rec(chat.at(-1)).events;
    console.log(`${name}: gos=${o.auth.gos.length} pulse=${JSON.stringify(o.auth.pulse && { rolled: o.auth.pulse.rolled, reason: o.auth.pulse.reason })} timeCap=${o.auth.timeCap} | arrival: at=${s.scene.at} minutes=${s.clock.minute - m0} time events=${evs.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes)} moved=${evs.filter((e) => e.t === 'scene.moved' || e.t === 'place.arrived').length} rejected=${JSON.stringify(evs.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule))} expired=${evs.filter((e) => e.t === 'cmd.expired').length} intents=${JSON.stringify(Object.values(s.intents).map((i) => i.status))}`);
};
await run('single (roleplay)        ', 'hud_roleplay', null, null, { 1: { arrived: true, at: HALL, with: null } });
await run('G2 + GO by name          ', 'hud_free', 'I head home, I go to the Guild hall.', { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'go', to: { new: "Adventurers' Guild hall" }, quote: 'I go to the Guild hall' }], hud_binding: bind }, { 1: { arrived: true, at: HALL, with: null }, 2: { arrived: true, at: HALL, with: null } });
await run('H  + journey.continue    ', 'hud_free', 'I head home, I continue my journey.', { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'journey.continue', quote: 'I continue my journey' }], hud_binding: bind }, { 1: { arrived: true, at: HALL, with: null }, 2: { arrived: true, at: HALL, with: null } });
