// Q7: coin and holders before and after each flow against the booked events. Usage: node q7_ledger.mjs <root>
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { load, scenarios, root, ROOTS, user20 } from './lib.mjs';
import { makeTurns, inject } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const items = await import(`${root(rootName)}/src/v4/items.js`);
const { processReplyAny, runExtraction } = E.runtime;
const U8 = JSON.parse(gunzipSync(fs.readFileSync(`${ROOTS.p275}/tests/v4/fixtures/user08_205_trade.json.gz`)));
const U20 = user20().chat;
const typedOk = !!E.ai.SELECTION_TYPES?.give;
let bad = 0;
/** All units by thing (objects by name over every holder, sheet items by template name) and coin by purse. */
function totals(s) {
    const units = {}, where = {};
    for (const o of Object.values(s.objects || {})) {
        if (o.holder?.consumed && o.holder.consumed !== 'equipped') continue; // used up
        units[o.name] = (units[o.name] || 0) + (o.qty ?? 1);
        const h = o.holder?.entity || (o.holder?.loc ? 'loc' : JSON.stringify(o.holder));
        (where[o.name] ||= {})[h] = (where[o.name][h] || 0) + (o.qty ?? 1);
    }
    for (const [k, n] of Object.entries(s.entities.pc.sheet.inventory || {})) if (!k.startsWith('obj.')) { const name = E.content.items.get(k)?.name || k; units[name] = (units[name] || 0) + n; (where[name] ||= {}).pc = (where[name].pc || 0) + n; }
    const coin = {};
    for (const [id, e] of Object.entries(s.entities)) if (Number.isInteger(e.sheet?.coin_cp)) coin[id] = e.sheet.coin_cp;
    return { units, where, coin };
}
function audit(name, before, after, events, { expectUnits = {}, note = '' } = {}) {
    const b = totals(before), a = totals(after), problems = [];
    // coin: every purse moved exactly by its coin.changed events, never below zero
    const moved = {};
    for (const e of events.filter((x) => x.t === 'coin.changed')) moved[e.d.id] = (moved[e.d.id] || 0) + e.d.delta;
    for (const id of new Set([...Object.keys(b.coin), ...Object.keys(a.coin)])) {
        if (!(id in b.coin)) continue; // a sheet made in this turn (materialise) starts with its own coin
        const d = (a.coin[id] ?? 0) - b.coin[id];
        if (d !== (moved[id] || 0)) problems.push(`coin of ${id} moved ${d} but its events say ${moved[id] || 0}`);
        if ((a.coin[id] ?? 0) < 0) problems.push(`coin of ${id} negative`);
    }
    // units: a thing's total changes only by created / consumed / sheet item events
    const created = {};
    for (const e of events) {
        if (e.t === 'object.created') created[e.d.object.name] = (created[e.d.object.name] || 0) + (e.d.object.qty ?? 1);
        if (e.t === 'object.added') created[before.objects[e.d.id]?.name] = (created[before.objects[e.d.id]?.name] || 0) + (e.d.qty ?? 1);
        if (e.t === 'object.consumed') { const o = before.objects[e.d.id] || after.objects[e.d.id]; created[o?.name] = (created[o?.name] || 0) - (e.d.qty ?? o?.qty ?? 1); }
        if (e.t === 'item.changed') { const n = E.content.items.get(e.d.item)?.name || e.d.item; created[n] = (created[n] || 0) + e.d.qty; }
    }
    for (const thing of new Set([...Object.keys(b.units), ...Object.keys(a.units)])) {
        const d = (a.units[thing] || 0) - (b.units[thing] || 0);
        if (d !== (created[thing] || 0)) problems.push(`"${thing}" total moved ${d} but events create/consume ${created[thing] || 0}`);
    }
    const changedThings = [...new Set([...Object.keys(b.where), ...Object.keys(a.where)])].filter((t) => JSON.stringify(b.where[t]) !== JSON.stringify(a.where[t]));
    const coinLine = Object.keys(a.coin).filter((id) => a.coin[id] !== b.coin[id]).map((id) => `${id} ${b.coin[id] ?? '∅'}→${a.coin[id]}`).join(', ') || 'no purse changed';
    const tx = events.filter((x) => x.t === 'transaction.completed').map((x) => `${x.d.from || (x.d.seller ? 'pc' : 'pc')}→${x.d.to || x.d.seller}:${x.d.cp}`).join(',');
    if (problems.length) bad++;
    console.log(`${problems.length ? 'PROBLEM' : 'ok     '} ${name}: coin [${coinLine}] tx [${tx}] things ${changedThings.map((t) => `${t} ${JSON.stringify(b.where[t] || {})}→${JSON.stringify(a.where[t] || {})}`).join('; ') || '(none)'}${note ? ' · ' + note : ''}`);
    for (const p of problems) console.log('        !!', p);
}
async function flow(name, chat, act, opts) {
    const before = T.state(chat), n = chat.length;
    await act(chat);
    const events = chat.slice(n).flatMap((m) => E.rec(m)?.events || []);
    audit(name, before, T.state(chat), events, opts);
    return chat;
}
const potion = (s, qty) => ({ id: 'obj.test.healing_potion', name: 'healing potion', kind: 'item', stack: true, qty, unit: null, ...items.itemTraits(E.content, { name: 'healing potion' }, s.clock.minute), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' } });
const market = () => { const c = structuredClone(SC.s07_kampf.chat.slice(0, 25)); return inject(c, [{ t: 'object.created', d: { object: potion(T.state(c), 5) } }]); };
const H = SC.s08_handel.chat, K = SC.s07_kampf.chat, stall = 'npc.npcstallholder';
async function tradeTurn(chat, spec, text = null) {
    const d = E.ti.tradeDraft(T.state(chat), E.content, spec); if (!d.ok) throw new Error(d.reason);
    await T.typed(chat, d.selection, { text: text ?? d.label, label: d.label });
}
async function reply(chat, text, report) {
    chat.push({ mes: text, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1; const p = processReplyAny(chat, i, E.content, {});
    if (p?.extract) await runExtraction(chat, i, E.content, T.scripted([{ purpose: 'extract', content: JSON.stringify(report) }]));
}
await flow('buy ration ×1 (trade pane)', structuredClone(H.slice(0, 23)), (c) => tradeTurn(c, { kind: 'trade.accept', party: stall, offer: 'offer.t22.3', rows: [{ id: 'l1', units: 1 }] }));
await flow('buy ration, then the reply hands it over and takes the coin', structuredClone(H.slice(0, 23)), async (c) => {
    await tradeTurn(c, { kind: 'trade.accept', party: stall, offer: 'offer.t22.3', rows: [{ id: 'l1', units: 1 }] });
    await reply(c, 'The stallholder wraps one trail ration, takes the two copper and pushes the packet across the board.', { scene: 'here', expected: {}, deltas: [
        { seq: 1, type: 'object.new', name: 'trail ration', kind: 'item', effect: null, qty: 1, unit: 'portion', holder: 'pc', for_quest: null, in: null, equipment: false, teaches: null },
    ], memory: null });
});
await flow('buy primer ×2 (160 cp)', structuredClone(K.slice(0, 31)), (c) => tradeTurn(c, { kind: 'trade.accept', party: 'npc.npcguild_clerk_a', offer: 'offer.manuals.localderwatchguild_hall', rows: [{ id: 'strike', units: 2 }] }));
{
    const s = E.foldChat(U8.chat).state, offer = 'offer.t60.3', rows = s.offers[offer].lines.map((l) => ({ id: l.id, units: l.qty }));
    await flow('sell the lot to the hide buyer (352 cp)', structuredClone(U8.chat), (c) => tradeTurn(c, { kind: 'trade.accept', party: 'npc.npchide_buyer', offer, rows }));
}
if (typedOk) {
    await flow('give 2 of 5 potions (typed)', market(), (c) => T.typed(c, { kind: 'give', object: 'obj.test.healing_potion', to: stall, qty: 2 }, { label: 'Geben' }));
    await flow('give the whole stack (typed, no quantity)', market(), (c) => T.typed(c, { kind: 'give', object: 'obj.test.healing_potion', to: 'npc.ossen' }, { label: 'Geben' }));
    await flow('give a sheet item (small pouch) (typed)', market(), (c) => T.typed(c, { kind: 'give', object: 'item.small_pouch', to: stall }, { label: 'Geben' }));
    await flow('give the old staff (sheet gear) to the companion (typed)', structuredClone(K.slice(0, 49)), (c) => T.typed(c, { kind: 'give', object: 'item.starter_arcane_staff_r2', to: 'npc.ossen' }, { label: 'Geben' }));
}
// the payment card to the merchant and to the companion
for (const [seller, name] of [[stall, 'the merchant'], ['npc.ossen', 'Ossen']]) {
    await flow(`payment card 5 cp to ${name}, then #pay`, structuredClone(K.slice(0, 25)), async (c) => {
        const m = `I leave five copper on the counter for ${name}.`;
        await T.planned(c, [{ seq: 1, type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name, quote: m }], m);
        await reply(c, `${name} looks at the coins.`, { scene: 'here', expected: {}, deltas: [], memory: null });
        const id = T.state(c).decisions.find((d) => d.kind === 'payment').id;
        await T.system(c, `#pay ${id}`);
    }, { note: seller === 'npc.ossen' ? `Ossen's own purse after: ${'see coin line'}` : '' });
}
// the claim
{
    const CLAIM = 'quest.rid_the_coldwell_boathouses_of_the_dock_bear/npc.ossen';
    const base = structuredClone(H.slice(0, 47)), paid = T.state(base), row = paid.party.claims[CLAIM];
    const due = inject(base, [{ t: 'party.claim', d: { ...row, paid: 0, previous: row.revision } }, { t: 'coin.changed', d: { id: 'pc', value: paid.entities.pc.sheet.coin_cp + row.paid, delta: row.paid, why: 'probe' } }, { t: 'coin.changed', d: { id: 'npc.ossen', value: 0, delta: -row.paid, why: 'probe' } }]);
    await flow('#party pay the claim (165 cp)', structuredClone(due), (c) => T.system(c, `#party pay ${CLAIM} 165`));
    await flow('#party pay part of the claim (100 cp), then the rest', structuredClone(due), async (c) => { await T.system(c, `#party pay ${CLAIM} 100`); c.push({ mes: 'panel', is_user: false, is_system: true, extra: {} }); await T.system(c, `#party pay ${CLAIM} 65`); });
}
// the invitation that is accepted (the person's own gear becomes objects)
await flow('#party invite, accepted', structuredClone(SC.s09_party.chat.slice(0, 14)), (c) => T.system(c, '#party invite npc.sera', async (req) => { const u = JSON.parse(req.messages.find((x) => x.role === 'user').content); return JSON.stringify({ invitation: u.invitation, who: u.who, decision: 'accept' }); }));
// system actions of E7 (only where they exist)
if (rootName !== 'p270') {
    await flow('#take the old sword from the floor', structuredClone(U20.slice(0, 25)), (c) => T.system(c, '#take obj.t20.rusted_old_sword'));
    await flow('#drop 2 of 5 potions, then #take 1 back', market(), async (c) => { await T.system(c, '#drop obj.test.healing_potion 2'); c.push({ mes: 'panel', is_user: false, is_system: true, extra: {} }); const s = T.state(c); const lying = Object.values(s.objects).find((o) => o.name === 'healing potion' && o.holder?.loc); await T.system(c, `#take ${lying.id} 1`); });
    await flow('#use one potion (HP lowered)', (() => { const c = market(); return inject(c, [{ t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 30 } }]); })(), (c) => T.system(c, '#use obj.test.healing_potion'));
}
console.log(bad ? `\n${bad} flow(s) with a ledger problem` : '\nall flows balance');
