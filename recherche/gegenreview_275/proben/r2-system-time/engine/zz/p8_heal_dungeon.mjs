// P8 (Q4): healing up between fights inside the Living Dungeon (U20 end, l1_s2, no foe here, HP 52/100): two potions by
// system clicks, by the typed "Benutzen" (hud_roleplay) and by one free-text message. PULSE draws, streak, minutes.
import { content, U20, clone, system, planned, foldChat, rec, outcomeOf, minutes, pulseText, prepareGenerationAsync } from './lib2.mjs';
import { itemTraits } from '../src/v4/items.js';
import { actionPrefix } from '../src/action_input.js';
import { wanderSlot, floorAt, livingOf } from '../src/v4/living.js';
import { trueDungeonOf } from '../src/v4/dungeon.js';
const P = 'obj.test.healing_potion';
function base() {
    const c = clone(U20), s = foldChat(c).state, i = c.findLastIndex((m) => m.extra?.avereth?.events?.length);
    c[i].extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: { id: P, name: 'healing potion', kind: 'item', stack: true, qty: 3, unit: null, ...itemTraits(content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } } } });
    return c;
}
async function typed(chat, text) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel', kind: 'use', object: P }, text, label: text } } });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); throw new Error(purpose); } });
    return { ...r, calls, events: rec(chat.at(-1))?.events || [] };
}
const reply = (chat) => chat.push({ mes: 'Alaric drinks; warmth spreads through him.', is_user: false, is_system: false, extra: {} });
const s0 = foldChat(base()).state;
const root = trueDungeonOf(s0, s0.scene.at);
console.log(`U20 end: ${s0.scene.at}; HP ${s0.entities.pc.sheet.hp}; pulse ${JSON.stringify({ misses: s0.pulse?.misses, counts: s0.pulse?.counts })}; free minion slot on this level: ${!!wanderSlot(s0, root, Math.max(1, floorAt(s0, s0.scene.at)))}`);
const show = (label, chat, rs) => { const s = foldChat(chat).state; console.log(`${label.padEnd(40)} | HP ${s.entities.pc.sheet.hp} | +${rs.reduce((n, r) => n + minutes(r.events), 0)} min | PULSE ${rs.map((r) => pulseText(r.events)).join(' ; ')} | streak counts.dungeon ${s.pulse?.counts?.dungeon} | model calls before narration ${rs.flatMap((r) => r.calls).join(',') || 0} | narrated ${rs.map((r) => r.action).join(',')}`); };
{ const c = base(); const a = await system(c, `#use ${P}`); const b = await system(c, `#use ${P}`); show('system: two "Benutzen" clicks', c, [a, b]); }
{ const c = base(); const a = await typed(c, 'Benutzen: healing potion'); reply(c); const b = await typed(c, 'Benutzen: healing potion'); show('typed "Benutzen…" twice (with a reply)', c, [a, b]); }
{ const c = base(); const a = await planned(c, { type: 'use', object: P, qty: 2 }, 'I drink two healing potions.'); show('free text, one message, qty 2', c, [a]); }
{ const c = base(); const a = await planned(c, { type: 'use', object: P, qty: 1 }, 'I drink a healing potion.'); reply(c); const b = await planned(c, { type: 'use', object: P, qty: 1 }, 'I drink another one.'); show('free text, two messages', c, [a, b]); }
