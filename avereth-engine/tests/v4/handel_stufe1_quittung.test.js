// Handel Stufe 1.7 (Fachplan Handel 11 §3.4, §5.1; Vertrag V1–V5 der Kampfintegration): a pure click at a line of the
// ledger books locally with a receipt (no model call); its record keeps what it booked (trade_local: grants, gone,
// coin); the next told turn hears it once (narrator: the block trade_since; extractor: ENGINE GRANTED and LOCAL TRADE),
// and a reply that tells the trade again books nothing twice (engine_booked: no second stack, no second credit).
// Pattern: kampfregie2 CS-08 (the untold fight end's loot). The extractor answers are scripted (no provider).
import test from 'node:test';
import assert from 'node:assert/strict';
import { foldChat, rec, bookedSince, lastReplyIndex, tradeSinceBlock, lastToldIndex } from '../../src/host.js';
import { actionPrefix } from '../../src/action_input.js';
import { tradeDraft, counterOffers } from '../../src/trade_input.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { untoldTrade } from '../../src/v4/counter.js';
import { SOURCES } from '../../src/context_sources.js';
import { shopChat, party } from './counter_fixture.js';
import { loadProductContent } from '../helpers.js';

const content = await loadProductContent();
const noModel = async () => { throw Error('unexpected model request'); };
const coin = (chat) => foldChat(chat).state.entities.pc.sheet.gold;
const buyer = 'npc.buyer';
/** The alchemist's shop of the fixture (Maren) with a hide buyer (Brann) beside her. */
function market() {
    const chat = shopChat(content);
    const at = foldChat(chat).state.scene.at;
    rec(chat.at(-1)).events.push({ t: 'entity.created', d: { entity: { id: buyer, name: 'Brann', kind: 'npc', status: 'alive', descriptors: ['merchant'], location: 'loc.ashbridge', at, template: 'commoner' } } },
        { t: 'scene.entered', d: { id: buyer, band: 'SHORT' } },
        { t: 'fact.asserted', d: { fact: { id: 'f.buyer', s: buyer, p: 'occupation', o: 'hide buyer', visibility: 'public', since: { turn: 3, minute: 540 } } } });
    return chat;
}

/** One click at the counter: the first open line of the given side, `units` of it, as the HUD sends it (direct). */
async function click(chat, { bid = false, units = 2 } = {}) {
    const s = foldChat(chat).state, who = bid ? buyer : party;
    const o = counterOffers(s, content, who).find((x) => !!x.bid === bid);
    const d = tradeDraft(s, content, { kind: 'trade.accept', party: who, offer: o.id, rows: [{ id: o.lines[0].id, units }] });
    assert.ok(d.routine, d.reason);
    const a = { v: 1, id: `i${chat.length}`, revision: 1, selection: { id: `s${chat.length}`, ...d.selection }, mode: 'hud_roleplay',
        base_revision: actionPrefix(chat), text: d.label, label: d.label, tradeRoutine: true };
    const rules = structuredClone(content);
    rules.rules.pulse.force = { open: false, kind: 'life' };
    chat.push({ is_user: true, mes: a.text, extra: { avereth_action_input: a } });
    const r = await prepareGenerationAsync(chat, rules, { llm: noModel });
    assert.equal(r.action, 'panels');
    chat[r.index].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: r.panels.join('\n\n'), extra: { type: 'comment', avereth_panel: true } });
    return rec(chat[r.index]);
}

/** A sale (2 Wolf Fang to Brann, 8 gold) and a purchase (2 Healing Potion from Maren, 48 gold) with local receipts, then a told turn. */
async function tradedThenTold({ control = false, extractor }) {
    const chat = market();
    const sold = await click(chat, { bid: true });
    const bought = await click(chat);
    if (control) for (const m of chat) if (rec(m)?.trade_local) delete rec(m).trade_local; // as before this stage
    chat.push({ is_user: true, mes: 'I thank Maren and look around the shop.', extra: {} });
    const planner = async ({ purpose }) => (/^plan/.test(purpose) ? JSON.stringify({ commands: [] }) : null);
    const ctx = await prepareGenerationAsync(chat, content, { llm: planner });
    assert.equal(ctx.action, 'context');
    const purse = coin(chat);
    chat.push({ is_user: false, mes: 'Maren wraps the two healing potions; Brann sets the two wolf fangs on his shelf and counts eight gold into Alaric\'s palm.', extra: {} });
    const id = chat.length - 1;
    assert.equal(processReplyAny(chat, id, content, {}).extract, true);
    let request = '';
    await runExtraction(chat, id, content, async ({ messages, purpose }) => {
        if (!purpose.startsWith('extract')) return null;
        request = messages.map((m) => m.content).join('\n');
        return extractor(bought, sold).join('\n');
    });
    return { chat, id, ctx, request, bought, sold, purse };
}

test('Handel 1.7: a click books locally and keeps what it booked with its record (V1: grants, gone, coin)', async () => {
    const chat = market();
    const before = coin(chat);
    const bought = await click(chat);
    assert.equal(bought.trade_local.grants.length, 1);
    const potion = foldChat(chat).state.objects[bought.trade_local.grants[0].id];
    assert.deepEqual([potion.name, potion.qty, potion.holder.entity], ['Healing Potion', 2, 'pc']);
    // V5: kept as combat_director.js grantSnapshot keeps a fight end's grant (name, units, holder)
    assert.deepEqual([bought.trade_local.grants[0].name, bought.trade_local.grants[0].qty, bought.trade_local.grants[0].holder], ['Healing Potion', 2, { entity: 'pc' }]);
    assert.deepEqual(bought.trade_local.gone, []);
    assert.deepEqual(bought.trade_local.coin.map((c) => [c.id, c.delta, c.with]), [['pc', -48, party]]);
    const sold = await click(chat, { bid: true });
    const fangs = foldChat(chat).state.objects[sold.trade_local.gone[0]];
    // the moved part of the stack, by the id it has after the split; the rest stays his
    assert.deepEqual([fangs.name, fangs.qty, fangs.holder.entity, fangs.owner], ['Wolf Fang', 2, buyer, buyer]);
    assert.equal(foldChat(chat).state.objects['obj.test.fang'].qty, 118);
    assert.deepEqual(sold.trade_local.coin.map((c) => [c.delta, c.with]), [[8, buyer]]);
    assert.equal(coin(chat), before - 48 + 8);
    // the reader (V2, V5): both trades since the last told reply, in order
    const all = untoldTrade(chat, lastToldIndex(chat, chat.length), chat.length, rec);
    assert.deepEqual(all.grants, bought.trade_local.grants);
    assert.deepEqual(all.gone, sold.trade_local.gone);
    assert.deepEqual(all.coin.map((c) => c.delta), [-48, 8]);
});

test('Handel 1.7: the next told turn hears the local trades once, as the registered block trade_since (V3)', async () => {
    const chat = market();
    await click(chat);
    await click(chat, { bid: true });
    chat.push({ is_user: true, mes: 'I thank Maren.', extra: {} });
    const u = chat.length - 1;
    const block = tradeSinceBlock(chat, lastToldIndex(chat, u), u);
    assert.match(block, /^LOCAL TRADE SINCE THE LAST REPLY \(Alaric's clicks at the counter, booked by the engine with a receipt and no reply;/);
    assert.match(block, /\n- ACCEPTS the offer — 2 Healing Potion for 48 gold; he pays Maren\.\n- SELLS — Wolf Fang ×2 to Brann for 8 gold:/);
    // the older block of booked steps leaves them to it (no second telling)
    assert.deepEqual(bookedSince(chat, lastReplyIndex(chat, u), u, foldChat(chat).state), []);
    assert.ok(SOURCES.some((x) => x.id === 'trade_since' && x.klasse === 'P'), 'a registered source');
    const planner = async ({ purpose }) => (/^plan/.test(purpose) ? JSON.stringify({ commands: [] }) : null);
    const r = await prepareGenerationAsync(chat, content, { llm: planner });
    assert.equal(r.action, 'context');
    assert.equal(r.context.text.split('LOCAL TRADE SINCE THE LAST REPLY').length, 2, 'once in the narrator\'s block');
});

test('Handel 1.7 (G-A pattern): a reply that tells the local trade again books nothing twice: engine_booked, no new stack, no second credit', async () => {
    const tell = (bought, sold) => [
        `{"type":"object","name":"Healing Potion","kind":"item","qty":2,"holder":"pc","same_as":"${bought.trade_local.grants[0].id}"}`,
        '{"type":"object","name":"Wolf Fang","kind":"resource","qty":2,"holder":"npc.buyer"}',
        '{"type":"coin.gift","from":"npc.buyer","gold":8,"phase":"transferred","relation":"independent","why":"payment for the fangs","said":"counts eight gold into Alaric\'s palm"}',
    ];
    const { chat, id, request, purse } = await tradedThenTold({ extractor: tell });
    assert.match(request, /ENGINE GRANTED THIS TURN OR IN A LOCAL TRADE SINCE THE LAST REPLY \(the engine created these;[^)]*\): 2× Healing Potion \(obj\.t\d+\.healing_potion\)/);
    assert.match(request, /LOCAL TRADE SINCE THE LAST REPLY \(booked by the engine with a receipt, already in effect\): Alaric no longer has 2× Wolf Fang \(obj\.test\.fang_t\d+, now with Brann\); coin already booked: \+8 gold \(sold Wolf Fang ×2\), −48 gold \(2 Healing Potion\)\./);
    const s = foldChat(chat).state;
    assert.deepEqual(Object.values(s.objects).filter((o) => /Healing Potion|Wolf Fang/.test(o.name)).map((o) => [o.name, o.qty, o.holder?.entity]).sort(),
        [['Healing Potion', 2, 'pc'], ['Wolf Fang', 118, 'pc'], ['Wolf Fang', 2, buyer]], 'the engine\'s stacks, no third one');
    assert.equal(coin(chat), purse, 'no second credit');
    const rules = (rec(chat[id]).rejected || []).map((r) => r.rule ?? r.reason ?? r.code);
    assert.deepEqual(rules.filter((x) => x === 'engine_booked').length, 3, JSON.stringify(rec(chat[id]).rejected));
});

test('Handel 1.7 (control): without the trade record the same telling offers the sale\'s coin again as a receipt card', async () => {
    // the sale two turns before the told reply: the old rule knows the credits of this turn and the last one only, and
    // coin told without its amount in the words becomes a card that would book the 8 gold a second time
    const tell = () => ['{"type":"coin.gift","from":"npc.buyer","gold":8,"phase":"transferred","relation":"independent","why":"payment for the fangs","said":"counts eight gold into Alaric\'s palm"}'];
    const without = await tradedThenTold({ control: true, extractor: tell });
    assert.doesNotMatch(without.request, /LOCAL TRADE SINCE THE LAST REPLY/);
    assert.deepEqual(foldChat(without.chat).state.decisions.map((d) => [d.route, d.seller, d.amount_gold]), [['receipt', buyer, 8]]);
    const kept = await tradedThenTold({ extractor: tell });
    assert.deepEqual(foldChat(kept.chat).state.decisions, [], 'with the record: engine_booked, no card');
    assert.deepEqual((rec(kept.chat[kept.id]).rejected || []).map((r) => r.rule), ['engine_booked']);
});
