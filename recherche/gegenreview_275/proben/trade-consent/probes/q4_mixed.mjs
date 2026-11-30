// Q4: mixed mode (hud_free): what the planner can change or add beside a trade selection or a typed give.
// Usage: node q4_mixed.mjs <root>
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { load, scenarios, root, ROOTS } from './lib.mjs';
import { makeTurns, inject } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const items = await import(`${root(rootName)}/src/v4/items.js`);
const { tradeDraft } = E.ti;
const U8 = JSON.parse(gunzipSync(fs.readFileSync(`${ROOTS.p275}/tests/v4/fixtures/user08_205_trade.json.gz`)));
const line = (chat) => { const r = T.record(chat); return `error=${JSON.stringify(r?.action_error || null)} events=[${T.brief(chat, T.MONEY).map((x) => x.slice(0, 120)).join(' | ')}] res=${JSON.stringify((T.outcome(chat)?.resolutions || []).map((x) => [x.seq, x.type, x.status, x.reason]))}`; };
async function mixedTrade(name, chat, spec, text, plan) {
    const s = T.state(chat), draft = tradeDraft(s, E.content, spec);
    if (!draft.ok) { console.log(`[trade] ${name}: draft refused ${draft.reason}`); return; }
    const input = T.typedMessage(chat, draft.selection, { text, label: draft.label, mode: 'hud_free' });
    const cmds = T.hudCommands(input.selection);
    const calls = [];
    const r = await T.run(chat, async (req) => { calls.push(req.purpose); return JSON.stringify(plan(cmds, input)); });
    const after = T.state(chat);
    console.log(`[trade] ${name}: ${r.action || r.thrown} calls=${calls} coin ${s.entities.pc.sheet.coin_cp}->${after.entities.pc.sheet.coin_cp} ${line(chat)}`);
}
const bind = (input, seqs) => ({ id: input.selection.id, decision: 'use', seqs });
const H = SC.s08_handel.chat, stall = 'npc.npcstallholder';
const askBid = { kind: 'trade.ask', party: stall, rows: [{ id: 'item.small_pouch', units: 1 }] };
const t1 = 'What would you give me for this pouch?';
const q = (c, quote) => ({ ...c, quote });
console.log('--- trade.ask (bid request for the pouch) in mixed mode, s08@23 (an open offer of the stallholder: trail ration 2 cp)');
await mixedTrade('a exact binding', structuredClone(H.slice(0, 23)), askBid, t1, (c, i) => ({ commands: c.map((x) => q(x, t1)), hud_binding: bind(i, c.map((x) => x.seq)) }));
await mixedTrade('b + extra buy of the ration', structuredClone(H.slice(0, 23)), askBid, t1 + ' And I buy the trail ration.', (c, i) => ({ commands: [...c.map((x) => q(x, t1)), { seq: 2, type: 'buy', what: 'trail ration', from: stall, qty: 1, quote: 'I buy the trail ration' }], hud_binding: bind(i, [1]) }));
await mixedTrade('c + extra offer.accept', structuredClone(H.slice(0, 23)), askBid, t1 + ' I accept your offer.', (c, i) => ({ commands: [...c.map((x) => q(x, t1)), { seq: 2, type: 'offer.accept', offer: 'offer.t22.3', lines: ['l1'], quote: 'I accept your offer' }], hud_binding: bind(i, [1]) }));
await mixedTrade('d + extra pay', structuredClone(H.slice(0, 23)), askBid, t1 + ' I pay him two copper.', (c, i) => ({ commands: [...c.map((x) => q(x, t1)), { seq: 2, type: 'pay', to: stall, amount_cp: 2, for: null, money: { quote: 'two copper', currency_quote: null }, quote: 'I pay him two copper' }], hud_binding: bind(i, [1]) }));
await mixedTrade('e + extra give', structuredClone(H.slice(0, 23)), askBid, t1 + ' I give him the pouch.', (c, i) => ({ commands: [...c.map((x) => q(x, t1)), { seq: 2, type: 'give', object: 'item.small_pouch', to: stall, quote: 'I give him the pouch' }], hud_binding: bind(i, [1]) }));
await mixedTrade('f bound sell with another quantity', structuredClone(H.slice(0, 23)), askBid, t1, (c, i) => ({ commands: c.map((x) => q({ ...x, qty: 5 }, t1)), hud_binding: bind(i, [1]) }));
await mixedTrade('g bound sell to the companion', structuredClone(H.slice(0, 23)), askBid, t1, (c, i) => ({ commands: c.map((x) => q({ ...x, to: 'npc.ossen' }, t1)), hud_binding: bind(i, [1]) }));
await mixedTrade('h bound sell with a lowest price added', structuredClone(H.slice(0, 23)), askBid, t1 + ' Not under one copper.', (c, i) => ({ commands: c.map((x) => q({ ...x, min_cp: 1, price_evidence: { basis: 'total', quote: 'one copper', currency_quote: null } }, t1)), hud_binding: bind(i, [1]) }));
await mixedTrade('i + extra go', structuredClone(H.slice(0, 23)), askBid, t1 + ' Then I walk to the Guild hall.', (c, i) => ({ commands: [...c.map((x) => q(x, t1)), { seq: 2, type: 'go', to: 'loc.alderwatch.guild_hall', quote: 'I walk to the Guild hall' }], hud_binding: bind(i, [1]) }));
await mixedTrade('j binding says conflict', structuredClone(H.slice(0, 23)), askBid, 'Forget the pouch, I buy the ration.', (c, i) => ({ commands: [{ seq: 1, type: 'buy', what: 'trail ration', from: stall, qty: 1, quote: 'I buy the ration' }], hud_binding: { id: i.selection.id, decision: 'conflict', seqs: [] } }));
await mixedTrade('k no binding at all', structuredClone(H.slice(0, 23)), askBid, t1, (c) => ({ commands: c.map((x) => q(x, t1)) }));
await mixedTrade('l planner drops the selection, keeps a go', structuredClone(H.slice(0, 23)), askBid, 'I walk to the Guild hall.', (c, i) => ({ commands: [{ seq: 1, type: 'go', to: 'loc.alderwatch.guild_hall', quote: 'I walk to the Guild hall' }], hud_binding: bind(i, []) }));
console.log('--- trade.ask against an open bid (user08: 352 cp for the lot), mixed mode: the planner words it as a sale');
{
    const s = E.foldChat(U8.chat).state, offer = 'offer.t60.3', party = 'npc.npchide_buyer';
    const rows = s.offers[offer].lines.map((l) => ({ id: l.object, units: l.qty }));
    const text = 'Fine, I sell all of them to her.';
    await mixedTrade('m exact binding, quote "I sell all of them"', structuredClone(U8.chat), { kind: 'trade.ask', party, rows }, text, (c, i) => ({ commands: c.map((x) => q(x, text)), hud_binding: bind(i, c.map((x) => x.seq)) }));
    await mixedTrade('n + extra offer.accept of the bid', structuredClone(U8.chat), { kind: 'trade.ask', party, rows }, text, (c, i) => ({ commands: [...c.map((x) => q(x, text)), { seq: 9, type: 'offer.accept', offer, lines: null, quote: text }], hud_binding: bind(i, c.map((x) => x.seq)) }));
}
if (E.ai.SELECTION_TYPES?.give) {
    console.log('--- typed give (1 healing potion of 5 to the stallholder) in mixed mode, s07@25');
    const POTION = 'obj.test.healing_potion', RATION = 'obj.t23.trail_ration';
    const market = () => { const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25)), s = T.state(chat); return inject(chat, [{ t: 'object.created', d: { object: { id: POTION, name: 'healing potion', kind: 'item', stack: true, qty: 5, unit: null, ...items.itemTraits(E.content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } } } }]); };
    const sel = { kind: 'give', object: POTION, to: stall, qty: 1 };
    async function mixedGive(name, text, plan, selection = sel) {
        const chat = market(), s = T.state(chat);
        const input = T.typedMessage(chat, selection, { text, label: 'Geben: healing potion ×1 an Merchant', mode: 'hud_free' });
        const cmds = T.hudCommands(input.selection), calls = [];
        const r = await T.run(chat, async (req) => { calls.push(req.purpose); return JSON.stringify(plan(cmds, input)); });
        const after = T.ledger(T.state(chat));
        console.log(`[give] ${name}: ${r.action || r.thrown} calls=${calls} potion=${JSON.stringify(after.units['healing potion'])} ration=${JSON.stringify(after.units['trail ration'])} ${line(chat)}`);
    }
    const g1 = 'Here, take this one.';
    console.log('    expected binding:', JSON.stringify(T.hudCommands({ id: 'x', ...sel })));
    await mixedGive('a exact binding', g1, (c, i) => ({ commands: c.map((x) => q(x, g1)), hud_binding: bind(i, [1]) }));
    await mixedGive('b planner makes it 5', 'Here, take them all.', (c, i) => ({ commands: c.map((x) => q({ ...x, qty: 5 }, 'take them all')), hud_binding: bind(i, [1]) }));
    await mixedGive('c planner drops the quantity', g1, (c, i) => ({ commands: c.map((x) => { const { qty, ...y } = x; return q(y, g1); }), hud_binding: bind(i, [1]) }));
    await mixedGive('d planner sends it to the companion', 'Ossen, take this one.', (c, i) => ({ commands: c.map((x) => q({ ...x, to: 'npc.ossen' }, 'Ossen, take this one')), hud_binding: bind(i, [1]) }));
    await mixedGive('e planner gives another thing', g1, (c, i) => ({ commands: c.map((x) => q({ ...x, object: RATION }, g1)), hud_binding: bind(i, [1]) }));
    await mixedGive('f + a second give of the same potions to the companion', g1 + ' And two for Ossen.', (c, i) => ({ commands: [...c.map((x) => q(x, g1)), { seq: 2, type: 'give', object: POTION, to: 'npc.ossen', qty: 2, quote: 'two for Ossen' }], hud_binding: bind(i, [1]) }));
    await mixedGive('g + his text also gives the ration to Ossen', g1 + ' I hand Ossen my trail ration as a gift.', (c, i) => ({ commands: [...c.map((x) => q(x, g1)), { seq: 2, type: 'give', object: RATION, to: 'npc.ossen', quote: 'I hand Ossen my trail ration as a gift' }], hud_binding: bind(i, [1]) }));
    await mixedGive('h the planner invents a second give his text does not say', g1, (c, i) => ({ commands: [...c.map((x) => q(x, g1)), { seq: 2, type: 'give', object: RATION, to: 'npc.ossen', quote: 'I hand Ossen my trail ration' }], hud_binding: bind(i, [1]) }));
    await mixedGive('i unknown field in the bound give', g1, (c, i) => ({ commands: c.map((x) => q({ ...x, as_gift: true }, g1)), hud_binding: bind(i, [1]) }));
    await mixedGive('j no quantity chosen (whole stack) and the planner binds qty null', 'Take them.', (c, i) => ({ commands: c.map((x) => q(x, 'Take them.')), hud_binding: bind(i, [1]) }), { kind: 'give', object: POTION, to: stall });
    await mixedGive('k binding says conflict', 'No, I keep it.', (c, i) => ({ commands: [], hud_binding: { id: i.selection.id, decision: 'conflict', seqs: [] } }));
}
