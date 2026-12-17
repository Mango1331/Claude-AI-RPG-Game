// User30 .289 AP3 (A3; C30-A3; GPT-Gegenreview A3): the trade simplified, on the User30 campaign (fixture
// tests/v4/fixtures/user30_288.json.gz, chat #0–#198). At the Hart & Hide the buyer bid 37 gold for all eleven goods
// "and I'd not go higher even if you sit here till the bells ring noon" (M192): stored as no binding bid ("if"), and
// "37 gold … deal" (M193) failed in the planner (offer null). M196 she named two alternatives in one reply – 39 gold for
// the whole lot or 42 gold for the pelts, fangs, hides and tusks with the skeleton pieces staying with him: the 39 bid
// came with 9 of the 11 goods and was closed at once by the second, the 42 bid was stored as conditional ("the skeleton
// bones and dust stay with Alaric"); "deal … accept 39 gold to sell it all" (M197) became "CANNOT SELL — he does not hold
// that". The successful sales of the run (M201 52 gold, M209 60 + 20 gold) are not in the fixture: they are rebuilt on
// the same counter (synthetic replies). Counter-probes: a price question, a real condition, the same price for two lots,
// "Deal." between two alternatives, two buyers, goods already sold.
import test from 'node:test';
import { withoutRule } from './handel_ohne_regel.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say, sayRepaired, linesOf } from './patch8_lib.js';
import { foldChat, rec } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import { openConditionNear, lotDelimitation } from '../../src/v4/finance_evidence.js';

const content = await loadProductContent();
// Handel Stufe 1.5: die Gebotsmechanik dieses Laufs auf Beute ohne Engine-Wert (tests/v4/handel_ohne_regel.js)
const chat = withoutRule(JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user30_288.json.gz', import.meta.url)))).chat);
const BUYER = 'npc.hart_hide_shopkeeper';
const ALL = ['obj.loot.wolf.pelt.f', 'obj.loot.wolf.fang.f', 'obj.loot.restless_skeleton.bone.f', 'obj.loot.armoured_skeleton.bone.f',
    'obj.loot.boar_sounder.hide.f', 'obj.loot.boar_sounder.tusk.f', 'obj.loot.boars.hide.f', 'obj.loot.boars.tusk.f',
    'obj.loot.restless_skeleton.dust.f', 'obj.loot.skeletal_gravekeeper.bone.f', 'obj.loot.armoured_skeleton.dust.f'];
const FLESH = ['obj.loot.wolf.pelt.f', 'obj.loot.wolf.fang.f', 'obj.loot.boar_sounder.hide.f', 'obj.loot.boar_sounder.tusk.f', 'obj.loot.boars.hide.f', 'obj.loot.boars.tusk.f'];
const BONES = ALL.filter((x) => !FLESH.includes(x));
const QTY = { 'obj.loot.wolf.pelt.f': 6, 'obj.loot.wolf.fang.f': 10, 'obj.loot.restless_skeleton.bone.f': 4, 'obj.loot.armoured_skeleton.bone.f': 2,
    'obj.loot.boar_sounder.hide.f': 4, 'obj.loot.boar_sounder.tusk.f': 6, 'obj.loot.boars.hide.f': 2, 'obj.loot.boars.tusk.f': 4,
    'obj.loot.restless_skeleton.dust.f': 1, 'obj.loot.skeletal_gravekeeper.bone.f': 1, 'obj.loot.armoured_skeleton.dust.f': 1 };
const lot = (ids) => ids.map((object) => ({ object, qty: QTY[object] }));
const bidLine = (price, ids, said, { quote = said, phase = 'firm', condition = null, buyer = BUYER } = {}) =>
    ({ buyer, lines: lot(ids), price_gold: price, said, phase, condition, pricing: { basis: 'total', quote }, type: 'bid' });
const answer = (...deltas) => toJsonLines(JSON.stringify({ expected: {}, deltas: deltas.map((d, i) => ({ ...d, seq: i + 1 })) }));
const bids = (s) => Object.values(s.offers).filter((o) => o.bid);
const objectsOf = (o) => o.lines.map((l) => l.object).sort();
const gold = (g) => g.state().entities.pc.sheet.gold;
const holder = (g, id) => g.state().objects[id]?.holder?.entity;
const panel = (r) => (r.panels || []).join('\n');
const sales = (g) => rec(g.chat.findLast((m) => m.is_user)).events.filter((e) => e.t === 'transaction.completed');

/** the campaign as it stood before message #n, played on with the planner scripted (patch8_lib.say) */
function at(n) {
    const g = new Chat4(content, { planner: true });
    g.chat = chat.slice(0, n).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
/** the recorded player message n-1 again (its recorded plan), then reply n: the recorded one, or this prose and answer */
async function turn(n, prose = chat[n].mes, raw = toJsonLines(JSON.stringify(rec(chat[n]).extraction.raw))) {
    const g = at(n - 1);
    const text = chat[n - 1].mes;
    const plan = rec(chat[n - 1]).events.find((e) => e.t === 'cmd.interpreted')?.d.commands || [];
    await say(g, text, ...plan.map(({ seq, ...c }) => ({ ...c, quote: text })));
    const r = await g.reply(prose, raw);
    return { g, r };
}
function reloads(g) {
    const s = g.state();
    assert.deepEqual(validateState(s, content), []);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, s, 'reload gives the same state');
}
const ACCEPT = (offer, more = {}) => ({ type: 'offer.accept', offer, party_words: null, agreed_gold: null, lines: null, qty: null, price_evidence: null, ...more });

test('C30-A3 M192/M193: "even if you sit here till the bells ring noon" is no condition – the 37 gold bid for all eleven binds; "37 gold … deal" sells them once (both recorded planner answers)', async () => {
    const { g, r } = await turn(192);
    const o = g.state().offers['offer.t192.6'];
    assert.equal(o.terms, 'firm', 'until .289: unverified, the reply names an open condition ("if")');
    assert.equal(o.price_gold, 37);
    assert.deepEqual(objectsOf(o), [...ALL].sort());
    assert.ok(!(r.record.system || []).some((x) => /NOT A BINDING BID/.test(x)));
    const before = gold(g);
    // M193 as recorded: the first answer (offer null, her words as his) is repaired; the repair (a sale naming no thing
    // of his) was refused by the schema until .289 (NOT EXECUTED — planner failed)
    const [first, repaired] = rec(chat[193]).plan.raw.map((x) => JSON.parse(x).commands.map(({ seq, ...c }) => c));
    await sayRepaired(g, chat[193].mes, first, repaired);
    assert.match(linesOf(g), /SELLS — .* to the monster-parts buyer for 37 gold/, 'until .289: NOT EXECUTED — planner failed');
    assert.equal(gold(g), before + 37);
    assert.ok(ALL.every((id) => holder(g, id) === BUYER), 'all eleven are hers');
    assert.equal(sales(g).length, 1, 'one booking');
    assert.equal(g.state().offers['offer.t192.6'].status, 'accepted');
    reloads(g);
});

test('C30-A3 M193 (a clean acceptance): "37 gold … deal" with no offer named goes to the one bid of the buyer here at his price', async () => {
    const { g } = await turn(192);
    const before = gold(g);
    await say(g, chat[193].mes, ACCEPT(null, { agreed_gold: 37, price_evidence: { basis: 'total', quote: '37 gold' } }));
    assert.match(linesOf(g), /SELLS — .* for 37 gold/);
    assert.equal(gold(g), before + 37);
    assert.equal(sales(g).length, 1);
    reloads(g);
});

test('C30-A3 M196/M197: two alternatives of one reply stand together; "the skeleton bones and dust stay with Alaric" only delimits the lot; "the whole lot" is all eleven; "deal … 39 gold to sell it all" sells them and the 42 bid goes with them', async () => {
    const { g, r } = await turn(196);
    const s = g.state();
    const [whole, flesh] = ['offer.t196.7', 'offer.t196.8'].map((id) => s.offers[id]);
    assert.equal(whole.status, 'open', 'until .289: expired at once by the second bid of the same reply');
    assert.equal(whole.terms, 'firm');
    assert.equal(whole.price_gold, 39);
    assert.deepEqual(objectsOf(whole), [...ALL].sort(), 'until .289: 9 of the 11 (no Restless dust, no Gravekeeper bone)');
    assert.ok(whole.lines.every((l) => l.qty === QTY[l.object]));
    assert.equal(flesh.status, 'open');
    assert.equal(flesh.terms, 'firm', 'until .289: conditional');
    assert.equal(flesh.condition, null);
    assert.deepEqual(objectsOf(flesh), [...FLESH].sort());
    assert.equal(s.offers['offer.t192.6'].status, 'expired', 'a later reply still replaces the earlier bid');
    const notes = r.record.events.filter((e) => e.t === 'note').map((e) => e.d.kind);
    assert.ok(notes.includes('bid.lot.completed') && notes.includes('bid.condition.delimits'));
    const before = gold(g);
    const plan = rec(chat[197]).events.find((e) => e.t === 'cmd.interpreted').d.commands;
    await say(g, chat[197].mes, ...plan.map(({ seq, ...c }) => c));
    assert.match(linesOf(g), /SELLS — .* for 39 gold/, 'until .289: CANNOT SELL — he does not hold that');
    assert.equal(gold(g), before + 39);
    assert.ok(ALL.every((id) => holder(g, id) === BUYER));
    assert.equal(sales(g).length, 1);
    assert.equal(g.state().offers['offer.t196.8'].status, 'expired', 'the alternative for goods he no longer holds is gone');
    reloads(g);
});

test('A3 choice by price: "I\'ll take the 42 gold" sells the flesh side only; the skeleton pieces stay his and the 39 bid for all of it is gone', async () => {
    const { g } = await turn(196);
    const before = gold(g);
    await say(g, "Deal. I'll take the 42 gold.", ACCEPT(null, { agreed_gold: 42, price_evidence: { basis: 'total', quote: '42 gold' } }));
    assert.match(linesOf(g), /SELLS — .* for 42 gold/);
    assert.equal(gold(g), before + 42);
    assert.ok(FLESH.every((id) => holder(g, id) === BUYER));
    assert.ok(BONES.every((id) => holder(g, id) === 'pc'), 'the skeleton pieces stay with him');
    assert.equal(g.state().offers['offer.t196.7'].status, 'expired');
    reloads(g);
});

test('A3 real ambiguity only: a bare "Deal." between two alternatives, and the same price for two lots, ask which – both named, nothing changes hands', async () => {
    const { g } = await turn(196);
    const before = gold(g);
    const asked = await say(g, 'Deal.', ACCEPT(null));
    assert.match(panel(asked), /CLARIFY\]\nwhich does he accept: .*bid of 39 gold.*; or .*bid of 42 gold/);
    assert.equal(gold(g), before);
    assert.deepEqual(bids(g.state()).filter((o) => o.status === 'open').map((o) => o.id).sort(), ['offer.t196.7', 'offer.t196.8']);
    // the same price for two lots (rebuilt on the same counter)
    const prose = '"Forty gold for the pelts, fangs, hides and tusks," she said. "Or forty gold for the skeleton bones, the dust and the femur. Your pick."';
    const { g: h } = await turn(196, prose, answer(
        bidLine(40, FLESH, 'Forty gold for the pelts, fangs, hides and tusks'),
        bidLine(40, BONES, 'Or forty gold for the skeleton bones, the dust and the femur', { quote: 'forty gold for the skeleton bones, the dust and the femur' })));
    assert.deepEqual(bids(h.state()).filter((o) => o.status === 'open' && o.terms === 'firm').map((o) => o.price_gold), [40, 40]);
    const had = gold(h);
    const again = await say(h, 'Deal, 40 gold.', ACCEPT(null, { agreed_gold: 40, price_evidence: { basis: 'total', quote: '40 gold' } }));
    assert.match(panel(again), /which does he accept: .*bid of 40 gold.*; or .*bid of 40 gold/);
    assert.equal(gold(h), had);
    assert.equal(sales(h).length, 0);
});

test('A3 bounds: a price question, a real condition and an unconfirmed report bind nothing; a delimitation with something still to happen stays a condition', async () => {
    const { g } = await turn(196);
    const before = gold(g);
    await say(g, '39 gold for all of it?', ACCEPT(null, { agreed_gold: 39, price_evidence: { basis: 'total', quote: '39 gold' } }));
    assert.doesNotMatch(linesOf(g), /SELLS/);
    assert.equal(gold(g), before);
    // a real condition (the master's approval) and a keeping with a time are conditions; the acceptance says why
    const prose = '"Thirty-nine gold for all of it, if my master approves the skeleton stock," she said. "Or forty-two gold for the pelts, fangs, hides and tusks, but the bones stay with you until you bring me the fangs tomorrow."';
    const { g: h, r } = await turn(196, prose, answer(
        bidLine(39, ALL, 'Thirty-nine gold for all of it, if my master approves the skeleton stock', { quote: 'Thirty-nine gold for all of it' }),
        bidLine(42, FLESH, 'Or forty-two gold for the pelts, fangs, hides and tusks', { quote: 'forty-two gold for the pelts, fangs, hides and tusks', condition: 'the bones stay with you until you bring me the fangs tomorrow' })));
    const open = bids(h.state()).filter((o) => o.status === 'open' && o.id.startsWith('offer.t196.'));
    assert.deepEqual(open.map((o) => [o.price_gold, o.terms]).sort(), [[39, 'unverified'], [42, 'conditional']]);
    assert.ok((r.record.system || []).filter((x) => /NOT A BINDING BID/.test(x)).length === 2);
    const had = gold(h);
    await say(h, 'Deal, 39 gold.', ACCEPT(null, { agreed_gold: 39, price_evidence: { basis: 'total', quote: '39 gold' } }));
    assert.match(linesOf(h), /NOT AGREED — the price is not confirmed by the story/);
    assert.equal(gold(h), had);
    // the language rules on their own
    const near = (t) => openConditionNear(t, t.indexOf('Thirty'), t.indexOf('Thirty') + 11);
    assert.equal(near('"Thirty gold, and I\'d not go higher even if you sit here all day."'), null);
    assert.equal(near('"Thirty gold, even when the master is away."'), null);
    assert.equal(near('"Thirty gold, no matter if you like it."'), null);
    assert.equal(near('"Thirty gold, as if anyone else would pay more."'), null);
    assert.ok(near('"Thirty gold if the master approves."'), 'a real condition stays one');
    assert.match(near('"Thirty gold, when the steward signs."'), /^when the/);
    const outside = ['F-Rank Restless Skeleton Bone', 'F-Rank Restless Skeleton Grave Dust'], inside = ['F-Rank Wolf Pelt', 'F-Rank Wolf Fang'];
    assert.equal(lotDelimitation('the skeleton bones and dust stay with Alaric', outside, inside), true);
    assert.equal(lotDelimitation('except the bones and the dust', outside, inside), true);
    assert.equal(lotDelimitation('he keeps the dust', outside, inside), true);
    assert.equal(lotDelimitation('the bones stay with him until he brings the fangs', outside, inside), false);
    assert.equal(lotDelimitation('the pelts stay with Alaric', outside, inside), false, 'goods of the lot itself: no delimitation');
    assert.equal(lotDelimitation('the master approves first', outside, inside), false);
});

test('A3 two buyers: the counterparty his words name, else the one price; goods already sold are never sold again', async () => {
    const prose = 'A tanner, Marla Voss, had come in behind him and looked over the counter. "Forty-five gold for all of it," Marla said. The buyer snorted. "Thirty-nine gold for all of it, and that stands."';
    const marla = { type: 'person', ref: 'npc.marla_voss', id: null, name: 'Marla Voss', role: 'tanner', desc: ['tanner who came in behind him'], here: true, away: null, home: null, home_change: null, armed: null, individual_rank: null, threat: null, relevant: true, unseen: null, distinct_from: null, returning: null };
    const { g } = await turn(196, prose, answer(marla,
        bidLine(45, ALL, 'Forty-five gold for all of it', { buyer: 'npc.marla_voss' }),
        bidLine(39, ALL, 'Thirty-nine gold for all of it, and that stands', { quote: 'Thirty-nine gold for all of it' })));
    const open = bids(g.state()).filter((o) => o.status === 'open' && o.terms === 'firm');
    assert.deepEqual(open.map((o) => o.price_gold).sort(), [39, 45]);
    const tanner = open.find((o) => o.price_gold === 45).seller;
    const before = gold(g);
    await say(g, 'Deal, Marla Voss gets it.', ACCEPT(null, { party_words: 'Marla Voss' }));
    assert.match(linesOf(g), /SELLS — .* for 45 gold/);
    assert.ok(ALL.every((id) => holder(g, id) === tanner));
    assert.equal(gold(g), before + 45);
    assert.ok(open.every((o) => g.state().offers[o.id].status !== 'open'), 'the other buyer\'s bid for the same goods is gone');
    // the same goods again: nothing to sell, no second booking
    await say(g, 'And 39 gold from you too, deal.', ACCEPT(null, { agreed_gold: 39, price_evidence: { basis: 'total', quote: '39 gold' } }));
    assert.doesNotMatch(linesOf(g), /SELLS/);
    assert.equal(gold(g), before + 45);
    assert.equal(sales(g).length, 0);
    reloads(g);
});

test('A3 the sales of the run rebuilt (M201, M209): one firm bid and a bare "Deal." sells it; two bids for different goods in one reply are both taken', async () => {
    const { g } = await turn(196, '"Fifty-two gold for all of it," she said at last. "Final."', answer(bidLine(52, ALL, 'Fifty-two gold for all of it')));
    let before = gold(g);
    await say(g, 'Deal.', ACCEPT(null));
    assert.match(linesOf(g), /SELLS — .* for 52 gold/);
    assert.equal(gold(g), before + 52);
    const prose = '"Sixty gold for the pelts, fangs, hides and tusks," she said, "and twenty gold for the skeleton bones, the dust and the femur, on their own."';
    const { g: h } = await turn(196, prose, answer(
        bidLine(60, FLESH, 'Sixty gold for the pelts, fangs, hides and tusks'),
        bidLine(20, BONES, 'and twenty gold for the skeleton bones, the dust and the femur, on their own', { quote: 'twenty gold for the skeleton bones, the dust and the femur' })));
    const open = bids(h.state()).filter((o) => o.status === 'open' && o.terms === 'firm');
    assert.deepEqual(open.map((o) => o.price_gold).sort((a, b) => a - b), [20, 60]);
    before = gold(h);
    const both = await say(h, "I'll take both: sixty gold and twenty gold.", ...open.map((o) => ACCEPT(o.id, { agreed_gold: o.price_gold, price_evidence: { basis: 'total', quote: o.price_gold === 60 ? 'sixty gold' : 'twenty gold' } })));
    assert.equal(gold(h), before + 80, `${linesOf(h)} ${panel(both)}`);
    assert.ok(ALL.every((id) => holder(h, id) === BUYER));
    assert.equal(sales(h).length, 2);
    reloads(h);
});

test('A3 counter-probe (unchanged since .288): a bid with a real condition stays conditional (not offered to the planner); two bids for different goods of one reply stand together, the firm one sold once by its id', async () => {
    const prose = '"Thirty-nine gold for the pelts, fangs, hides and tusks, once my master has seen them," she said. "And twenty gold for the skeleton bones, the dust and the femur, on their own."';
    const { g } = await turn(196, prose, answer(
        bidLine(39, FLESH, 'Thirty-nine gold for the pelts, fangs, hides and tusks, once my master has seen them', { quote: 'Thirty-nine gold for the pelts, fangs, hides and tusks', phase: 'conditional', condition: 'once her master has seen them' }),
        bidLine(20, BONES, 'And twenty gold for the skeleton bones, the dust and the femur, on their own', { quote: 'twenty gold for the skeleton bones, the dust and the femur' })));
    const made = bids(g.state()).filter((o) => o.status === 'open' && o.id.startsWith('offer.t196.'));
    assert.deepEqual(made.map((o) => [o.price_gold, o.terms]).sort(), [[20, 'firm'], [39, 'conditional']]);
    const before = gold(g);
    const firm = made.find((o) => o.price_gold === 20);
    await say(g, 'Deal, twenty gold for the bones.', ACCEPT(firm.id, { agreed_gold: 20, price_evidence: { basis: 'total', quote: 'twenty gold' } }));
    assert.match(linesOf(g), /SELLS — .* for 20 gold/);
    assert.equal(gold(g), before + 20);
    assert.ok(BONES.every((id) => holder(g, id) === BUYER) && FLESH.every((id) => holder(g, id) === 'pc'));
    await say(g, 'Deal, twenty gold for the bones.', ACCEPT(firm.id, { agreed_gold: 20, price_evidence: { basis: 'total', quote: 'twenty gold' } }));
    assert.doesNotMatch(linesOf(g), /SELLS/);
    assert.equal(gold(g), before + 20, 'never sold twice');
    reloads(g);
});
