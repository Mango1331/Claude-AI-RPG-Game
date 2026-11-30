// Q7: a booked give and a reply whose world reading reports the same hand-over again: typed vs planned, per build.
import { load, scenarios, root } from './lib.mjs';
import { makeTurns, inject } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const { processReplyAny, runExtraction } = E.runtime;
const items = await import(`${root(rootName)}/src/v4/items.js`);
const POTION = 'obj.test.healing_potion', stall = 'npc.npcstallholder';
const market = () => { const c = structuredClone(SC.s07_kampf.chat.slice(0, 25)), s = T.state(c); return inject(c, [{ t: 'object.created', d: { object: { id: POTION, name: 'healing potion', kind: 'item', stack: true, qty: 5, unit: null, ...items.itemTraits(E.content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } } } }]); };
async function reply(chat, deltas) {
    chat.push({ mes: 'Alaric sets one of the small red flasks on the counter and slides it over; the merchant nods and pockets it.', is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1; const p = processReplyAny(chat, i, E.content, {});
    if (p?.extract) await runExtraction(chat, i, E.content, T.scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: {}, deltas, memory: null }) }]));
    const r = E.rec(chat[i]);
    return { status: r?.extraction?.status, rejected: (r?.extraction?.rejected || r?.rejected || []).map((x) => `${x.type}:${x.rule}`).slice(0, 4), events: (r?.events || []).filter((e) => /object|item|coin/.test(e.t)).map((e) => `${e.t} ${JSON.stringify(e.d).slice(0, 110)}`) };
}
const units = (c) => JSON.stringify(T.ledger(T.state(c)).units['healing potion']);
const deltas = [{ seq: 1, type: 'object.move', object: POTION, qty: 1, to: stall }];
const variants = [['planned', async (c) => { const t = 'I hand one healing potion to the merchant as a gift.'; await T.planned(c, [{ seq: 1, type: 'give', object: POTION, to: stall, qty: 1, quote: t }], t); }]];
if (E.ai.SELECTION_TYPES?.give) variants.push(['typed', (c) => T.typed(c, { kind: 'give', object: POTION, to: stall, qty: 1 }, { label: 'Geben: healing potion ×1 an Merchant' })]);
for (const [name, act] of variants) {
    const c = market(); await act(c);
    const afterTurn = units(c);
    const r = await reply(c, deltas);
    console.log(`${name}: after the turn ${afterTurn} | reply ${r.status} rejected=${JSON.stringify(r.rejected)} events=${JSON.stringify(r.events)} | after the reply ${units(c)}`);
}
