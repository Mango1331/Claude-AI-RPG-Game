// Q2/Q3: the typed give through the authoritative path: recipients and quantities. Usage: node q3_give_qty.mjs <root>
import { load, scenarios } from './lib.mjs';
import { makeTurns, inject } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName);
const T = makeTurns(E);
const SC = scenarios();
const MARKET = SC.s07_kampf.chat;
const items = await import(`${(await import('./lib.mjs')).root(rootName)}/src/v4/items.js`);
function market() {
    const chat = structuredClone(MARKET.slice(0, 25)), s = T.state(chat);
    const potion = { id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty: 5, unit: null, ...items.itemTraits(E.content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } };
    inject(chat, [{ t: 'object.created', d: { object: potion } }]);
    return chat;
}
const POTION = 'obj.test.healing_potion';
const s0 = T.state(market());
console.log(`# root=${rootName} present=${JSON.stringify(s0.scene.present)} potion qty=${s0.objects[POTION].qty} coin=${s0.entities.pc.sheet.coin_cp}`);
const hasGive = !!E.ai.SELECTION_TYPES?.give;
console.log('typed give selection exists:', hasGive);
const cases = [
    ['no qty (single field absent)', {}],
    ['qty 1', { qty: 1 }],
    ['qty 2', { qty: 2 }],
    ['qty 5 (= stack)', { qty: 5 }],
    ['qty 6 (over)', { qty: 6 }],
    ['qty 0', { qty: 0 }],
    ['qty -1', { qty: -1 }],
    ['qty 1.5', { qty: 1.5 }],
    ['qty "2" (string)', { qty: '2' }],
    ['qty NaN', { qty: NaN }],
    ['qty 1e21', { qty: 1e21 }],
];
if (hasGive) for (const [name, extra] of cases) {
    const chat = market();
    const before = T.ledger(T.state(chat));
    const v = T.validateActionSelection({ id: 'x', kind: 'give', object: POTION, to: 'npc.npcstallholder', ...extra }, T.state(chat), E.content);
    const { r } = await T.typed(chat, { kind: 'give', object: POTION, to: 'npc.npcstallholder', ...extra }, { label: 'Geben: healing potion an stallholder' });
    const after = T.ledger(T.state(chat));
    console.log(`\n[typed] ${name}: check.ok=${v.ok}${v.ok ? '' : ' reason=' + v.reason} -> action=${r.action || r.thrown} notice=${r.notice || ''}`);
    console.log('   events:', T.brief(chat, T.MONEY).join(' | ') || '(none)');
    console.log('   potion units before', JSON.stringify(before.units['healing potion']), 'after', JSON.stringify(after.units['healing potion']));
}
// the planner path with the same handler (the rule as it is in .270 and .275)
for (const [name, cmd] of [
    ['planned give no qty', { type: 'give', object: POTION, to: 'npc.npcstallholder' }],
    ['planned give qty 1', { type: 'give', object: POTION, to: 'npc.npcstallholder', qty: 1 }],
    ['planned give qty 6 (over)', { type: 'give', object: POTION, to: 'npc.npcstallholder', qty: 6 }],
    ['planned give qty 0', { type: 'give', object: POTION, to: 'npc.npcstallholder', qty: 0 }],
]) {
    const chat = market();
    const before = T.ledger(T.state(chat));
    const text = 'I hand the healing potions to the stallholder as a gift.';
    const { r, calls } = await T.planned(chat, [{ seq: 1, ...cmd, quote: text }], text);
    const after = T.ledger(T.state(chat));
    console.log(`\n[planned] ${name}: action=${r.action || r.thrown} notice=${r.notice || ''} calls=${calls}`);
    console.log('   events:', T.brief(chat, T.MONEY).join(' | ') || '(none)');
    console.log('   resolutions:', JSON.stringify((T.outcome(chat)?.resolutions || []).map(x => [x.type, x.status, x.reason])));
    console.log('   potion units before', JSON.stringify(before.units['healing potion']), 'after', JSON.stringify(after.units['healing potion']));
}
