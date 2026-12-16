// AP-02 (.300, Korrekturpatch): a SUPPLY contract asks for a goods class (rules.json items.goods), not a word of a name.
// Ivo I320–I348 (II-B, .298): "three hardtack parcels, sealed in oil-paper, ties thrown in" bought for the rations of
// "Provisions for the road" counted 0/3 (head word "sealed" ≠ "ration"), and the GIVE of the same message handed them
// to the clerk before the desk checked the contract. Here: the class counts them, the suitability shows before the
// purchase, the combined GIVE + turn-in hands over once, after the check, and pays once.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registered, listed, content, act, answer, all, gold, stepLines } from './chain_lib.js';
import { inject } from './patch8_lib.js';
import { today } from '../../src/v4/domain.js';
import { FAMILIES, worldView, offerWhy, bookOffer } from '../../src/v4/quests/index.js';
import { acceptContract, contractShortLine } from '../../src/v4/guild.js';
import { goalState } from '../../src/v4/objectives.js';
import { itemTraits, offerCard, fitsGoods, goodsWhy } from '../../src/v4/items.js';
import { applyEvent } from '../../src/state.js';

const QID = 'quest.provisions_for_the_road';

/** A registered campaign at the hall with the engine's SUPPLY contract taken and these things of his. */
async function supplyCampaign(goods = []) {
    const { g, clerk } = await registered({ board: null });
    const s = structuredClone(g.state());
    const events = [];
    const emit = (e) => { applyEvent(s, e); events.push(e); };
    const need = { branch: listed(g)[0].source.branch, rank: 'Novice', day: today(s) };
    const w = worldView(s, content, need);
    const offer = FAMILIES.find((f) => f.id === 'supply').offers(w).find((x) => !offerWhy(w, x, new Set()));
    assert.ok(offer, 'the supply family offers a contract');
    assert.deepEqual(bookOffer(s, content, need, { ...offer, family: 'supply' }, QID, emit), { id: QID });
    assert.ok(acceptContract(s, content, s.quests[QID], emit).ok);
    const minute = s.clock.minute;
    for (const [id, name, qty, more = {}] of goods) {
        emit({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: true, qty, ...itemTraits(content, { name }, minute), profile: null,
            holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought', from: null }, ...more } } });
    }
    inject(g, events);
    return { g, clerk, q: () => g.state().quests[QID] };
}
const PARCELS = 'obj.t215.three_hardtack_parcels_sealed_in_oil_paper_ties_thrown_in';
const IVO = [PARCELS, 'three hardtack parcels, sealed in oil-paper, ties thrown in', 3];
const TURN_IN = { type: 'quest.turn_in', quest: QID, partial: null, quote: 'to complete Provisions for the road' };
const holderOf = (g, id) => g.state().objects[id]?.holder?.entity ?? null;

test('AP-02 the goods class: food that keeps counts by what it is; fresh, spoiled and non-food things do not', () => {
    const s = { clock: { minute: 100 } };
    const item = (name, more = {}) => ({ name, ...itemTraits(content, { name }, 0), ...more });
    for (const name of ['rations', 'trail rations', 'ration pack', 'three hardtack parcels, sealed in oil-paper, ties thrown in', 'hardtack biscuit, sealed in oil-paper (a day\'s ration)', 'strips of dried venison', 'smoked fish', 'a wheel of cheese', 'jerky'])
        assert.ok(fitsGoods(s, content, item(name), 'provisions'), name);
    assert.equal(goodsWhy(s, content, item('a fresh loaf of bread'), 'provisions'), 'does not keep');
    assert.equal(goodsWhy(s, content, item('venison haunch'), 'provisions'), 'does not keep');
    assert.equal(goodsWhy(s, content, item('dried peas or oats by the sack'), 'provisions'), 'not food', 'raw grain is no ready provision');
    assert.equal(goodsWhy(s, content, item('dried healing herbs'), 'provisions'), 'not food');
    assert.equal(goodsWhy(s, content, item('rations', { fresh_until: 50 }), 'provisions'), 'spoiled');
});

test('AP-02 Ivo I348 shape: bought hardtack parcels count, the combined GIVE + turn-in hands over once after the check and pays once', async () => {
    const { g, clerk, q } = await supplyCampaign([IVO]);
    assert.equal(q().objectives[0].goods, 'provisions');
    assert.match(q().objectives[0].counts, /food that keeps/);
    assert.equal(goalState(g.state(), content, q()).ready, true, '3 parcels are 3 rations');
    const before = gold(g);
    const r = await act(g, 'I hand Maren the three parcels from Rudd\'s to complete Provisions for the road.',
        { type: 'give', object: PARCELS, qty: 3, to: clerk, quote: 'I hand Maren the three parcels from Rudd\'s' }, TURN_IN);
    const lines = stepLines(r).join('\n');
    assert.match(lines, /GIVES — three hardtack parcels.*laid on the Guild desk for .*Provisions for the road.*turn-in below makes the hand-over/);
    assert.match(lines, /TURNS IN — .*Provisions for the road.*pays 45 gold/);
    assert.equal(q().status, 'completed');
    assert.equal(gold(g), before + q().settle.full.pay_gold);
    // the parcels went to the Guild with the turn-in, never to the clerk by the GIVE
    const moved = all(g, 'object.moved').filter((e) => e.d.id === PARCELS);
    assert.deepEqual(moved, []);
    assert.equal(all(g, 'object.consumed').filter((e) => e.d.id === PARCELS && e.d.by === 'guild').length, 1);
    await answer(g, 'Maren counts the parcels into the kitchen crate and pays out.');
    // a second turn-in pays nothing
    const again = await act(g, 'I turn in Provisions for the road.', TURN_IN);
    assert.match(stepLines(again).join('\n'), /NOTHING TO DO — .*already turned in/);
    assert.equal(gold(g), before + q().settle.full.pay_gold);
    assert.equal(all(g, 'quest.status').filter((e) => e.d.id === QID && e.d.to === 'completed').length, 1);
});

test('AP-02 the turn-in first, the GIVE after it: the GIVE is that hand-over, nothing more changes hands; a partial stack keeps the rest', async () => {
    const { g, clerk, q } = await supplyCampaign([['obj.jerky', 'strips of jerky', 5]]);
    const r = await act(g, 'I turn in Provisions for the road and hand Maren the jerky.', TURN_IN,
        { type: 'give', object: 'obj.jerky', qty: 3, to: clerk, quote: 'hand Maren the jerky' });
    const lines = stepLines(r).join('\n');
    assert.equal(q().status, 'completed');
    assert.match(lines, /GIVES — strips of jerky: handed over to the Guild with the turn-in of .* above; nothing more changes hands/);
    assert.equal(g.state().objects['obj.jerky'].qty, 2, 'two of five stay his');
    assert.equal(holderOf(g, 'obj.jerky'), 'pc');
});

test('AP-02 refusals: fresh bread and a short count are named, and what he offered for the contract stays his', async () => {
    const { g, clerk, q } = await supplyCampaign([['obj.bread', 'a fresh loaf of bread', 2], ['obj.tack', 'hardtack', 2]]);
    const before = gold(g);
    const r = await act(g, 'I hand Maren the hardtack for Provisions for the road and turn it in.',
        { type: 'give', object: 'obj.tack', qty: 2, to: clerk, quote: 'I hand Maren the hardtack' }, TURN_IN);
    const lines = stepLines(r).join('\n');
    assert.match(lines, /the desk refuses it, rations: 2\/3 \(counted: provisions that keep\) · not counted: a fresh loaf of bread \(does not keep\)/);
    assert.equal(q().status, 'active');
    assert.equal(gold(g), before);
    assert.equal(holderOf(g, 'obj.tack'), 'pc', 'refused: the hardtack stays his');
    assert.equal(g.state().objects['obj.tack'].qty, 2);
    assert.equal(holderOf(g, 'obj.bread'), 'pc');
});

test('AP-02 an unrelated GIVE beside a turn-in stays an ordinary GIVE', async () => {
    const { g, clerk } = await supplyCampaign([IVO, ['obj.letter', 'a sealed letter', 1, { use: 'tool', unit: undefined, fresh_until: undefined }]]);
    await act(g, 'I give Maren the letter and turn in Provisions for the road.',
        { type: 'give', object: 'obj.letter', qty: null, to: clerk, quote: 'I give Maren the letter' }, TURN_IN);
    assert.equal(holderOf(g, 'obj.letter'), clerk);
});

test('AP-02 before the purchase: the shop line says whether goods count for his SUPPLY contract', async () => {
    const { g } = await supplyCampaign();
    const s = g.state();
    const offer = { id: 'offer.x', seller: 'npc.rudd', canon: false, lines: [
        { id: 'l1', what: 'three hardtack parcels, sealed in oil-paper, ties thrown in', kind: 'goods', qty: 3, price_gold: 3, profile: null },
        { id: 'l2', what: 'a fresh loaf of bread', kind: 'goods', qty: 1, price_gold: 1, profile: null }] };
    const [tack, bread] = offerCard(s, content, offer, { seller: 'Rudd' });
    assert.match(tack, /counts for "Provisions for the road" \(provisions that keep\)/);
    assert.match(bread, /does not count for "Provisions for the road" \(does not keep\)/);
    // the narrator's contract line names what counts and how much of it he holds
    assert.match(contractShortLine(s, content, s.quests[QID]), /SUPPLY rations \(0\/3 in his hands; counts: any ready-to-eat food that keeps: hardtack.*fresh or spoiled food does not count\)/);
    assert.equal(goalState(s, content, s.quests[QID]).ready, false);
});

// AP-05 (.300): the story adds no term to a contract v2 (Ivo I348 reply, Ivo I215 reply); story details stay
const DETAIL = (note, schedule = null, seq = 1) => ({ seq, type: 'quest.detail', quest: QID, note, schedule });
test('AP-05 a note that binds the contract to a place, deadline or condition of the story is not kept; contacts and routes are', async () => {
    const { g } = await supplyCampaign();
    const r = await g.reply('Serra pushes the parcels back across the desk.', { expected: {}, deltas: [
        DETAIL('Turn-in refused: the contract requires supplying the rations to the caravan kitchen at the south wharves, by the barge stairs — ask for the kitchen wagon; closes at forty-five gold once actually delivered.', 'convoy camped at the south wharves, staging before it moves out', 1),
        DETAIL('The kitchen must have the rations by dusk tomorrow.', null, 2),
        DETAIL('Serra directs Alaric to Rudd & Sons, the provisioners on the water lane east past the cooper\'s yard; ask for Helewise at the front.', 'the convoy cook keeps a stall at the market most mornings', 3),
    ] });
    const q = g.state().quests[QID];
    assert.deepEqual(q.notes, ['Serra directs Alaric to Rudd & Sons, the provisioners on the water lane east past the cooper\'s yard; ask for Helewise at the front.']);
    assert.equal(q.schedule.starts_at, 'the convoy cook keeps a stall at the market most mornings', 'heard story timing stays (text, no countdown)');
    assert.equal(q.schedule.deadline, null);
    assert.ok(r.record.corrections.some((c) => /"Provisions for the road": its terms are the engine's and unchanged \(SUPPLY 3 × rations — counts: any ready-to-eat food that keeps.*paid only at a Guild desk at his turn-in\)/.test(c)));
});

test('AP-05 an access window the story sets for the contract work (I215) is not kept as its note or schedule', async () => {
    const { g } = await supplyCampaign();
    await g.reply('The clerk shrugs.', { expected: {}, deltas: [
        DETAIL('Temple wardens shut the lower galleries from dawn for masons on the bad stair; the window is this evening and tomorrow before first light. The caravan cook is a patient man.', 'evening and tomorrow before first light'),
    ] });
    const q = g.state().quests[QID];
    assert.deepEqual(q.notes, ['The caravan cook is a patient man.']);
    assert.equal(q.schedule.starts_at, null);
});
