// GPR1/D9 ("every hidden trap of the walked way is checked in way order"): the free-text continuation
// (journey.continue toward his own goal) from inside the Dungeon, on p270 and p275.
import { foldChat, upTo, content, planned, reply, outcomeOf, text, evs, rec, S2, CATA, HALL, QUEST, ENGINE } from './lib.mjs';
const chat = upTo(48);
await planned(chat, 'I decide to head back to the Guild hall after this.', { commands: [{ seq: 1, type: 'intent.set', goal: 'reach the Guild hall', to: HALL, quote: 'I decide to head back to the Guild hall after this' }] });
await reply(chat, 'He settles it with himself.', { scene: 'here', expected: {}, deltas: [], memory: null });
await planned(chat, 'I continue on my way.', { commands: [{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }] });
const o = outcomeOf(chat, chat.length - 1);
console.log('engine:', ENGINE);
console.log('resolutions:', JSON.stringify(o?.resolutions), rec(chat.at(-1))?.action_error || '');
console.log('gos:', JSON.stringify(o?.auth?.gos?.map((g) => ({ to: g.to, mode: g.mode, intent: g.intent, stop: g.stop || null }))), '| spring conditionals:', (o?.conditionals || []).filter((k) => k.kind === 'spring').length);
console.log('line:', (o?.actions || []).join(' | ').slice(0, 260));
await reply(chat, 'He climbs out through the galleries and walks back to the hall.', { scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null }], memory: null });
const s = foldChat(chat).state;
console.log(`after the reply: at=${s.scene.at} trap feat.1 hidden=${s.features['feat.1'].hidden} status=${s.features['feat.1'].status} checks=${evs(chat, chat.length - 1, 'check.recorded').length} rejected=${JSON.stringify(evs(chat, chat.length - 1, 'delta.rejected').map((e) => e.d.rule))}`);
