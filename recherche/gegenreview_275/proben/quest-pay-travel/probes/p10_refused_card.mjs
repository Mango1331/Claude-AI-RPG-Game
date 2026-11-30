// What the turn card says about a step the engine refused in a planned (free-text) turn: masterplan §6.5 names the refused
// payment, purchase, turn-in and arrival "im Klartext".
import { engine, rootOf, U20, SC, say, typed, reply, panelLines, card, summary, show } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const HALL = 'loc.alderwatch.guild_hall', QUEST = 'quest.clear_old_crown_catacombs_level_1';
async function one(label, chat, text, plan, extraction = { scene: 'here', expected: {}, deltas: [], memory: null }) {
    await say(E, chat, text, plan);
    const u = chat.length - 1;
    const o = E.rec(chat[u]).events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    if (!o) { show(label, { notPlayed: summary(E, chat, u).action_error }); return; }
    for (const k of Object.keys(extraction.expected)) if (!(o.expected_keys || {})[k]) delete extraction.expected[k];
    await reply(E, chat, 'The story goes on.', extraction);
    show(label, { res: summary(E, chat, u).resolutions, panel: panelLines(chat, u + 1), card: card(E, chat, u, u + 1) });
}
// a) turn-in outside a hall (U20@48)
await one('a. turn-in outside a hall', structuredClone(U20.chat.slice(0, 49)), 'I turn the contract in.', [{ seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'I turn the contract in' }]);
// b) turn-in in the hall, not ready (U20@14)
await one('b. turn-in in the hall, not ready', structuredClone(U20.chat.slice(0, 15)), 'I turn the contract in.', [{ seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'I turn the contract in' }]);
// c) pay somebody who is not here
await one('c. pay somebody not here', structuredClone(U20.chat.slice(0, 49)), 'I pay the clerk ten copper.', [{ seq: 1, type: 'pay', to: { new: 'the clerk' }, amount_cp: 10, for: null, money: { quote: 'ten copper', currency_quote: null }, recipient_quote: 'the clerk', quote: 'I pay the clerk ten copper' }]);
// d) a GO the engine refuses (down to the sealed/unknown level, or a place he cannot reach)
await one('d. GO refused (the way down is sealed / not here)', structuredClone(U20.chat.slice(0, 49)), 'I go down.', [{ seq: 1, type: 'go', to: { new: 'down' }, quote: 'I go down' }], { scene: 'here', expected: { 1: { arrived: false } }, deltas: [], memory: null });
