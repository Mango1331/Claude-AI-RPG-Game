// User30 .289 GPT-Codereview, Restbefund GPT-U30-01 (Handelszustimmung): his consent to a bid or offer the engine assigns
// (commands.js consentTarget: no or an unknown offer id, a sale naming no thing of his) kept neither the positions the
// step chose nor what his words held back: "Deal, but I keep the bones" to one price for the fangs, pelts and bones sold
// the bones with them. A whole-lot price is for the whole lot; a part of it (a kept-back good, fewer units) is a question
// to the buyer, never a sale of everything. lotOnTable completed a "whole lot" price with an older, independent bid of the
// same buyer. Same campaign and counter as user30_ap3_trade.test.js (fixture user30_288.json.gz, chat #0–#196).
import test from 'node:test';
import { withoutRule } from './handel_ohne_regel.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say, linesOf } from './patch8_lib.js';
import { foldChat, rec } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';

const content = await loadProductContent();
// Handel Stufe 1.5: die Gebotsmechanik dieses Laufs auf Beute ohne Engine-Wert (tests/v4/handel_ohne_regel.js)
const chat = withoutRule(JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user30_288.json.gz', import.meta.url)))).chat);
const BUYER = 'npc.hart_hide_shopkeeper';
const PELT = 'obj.loot.wolf.pelt.f', FANG = 'obj.loot.wolf.fang.f';
const ALL = [PELT, FANG, 'obj.loot.restless_skeleton.bone.f', 'obj.loot.armoured_skeleton.bone.f',
    'obj.loot.boar_sounder.hide.f', 'obj.loot.boar_sounder.tusk.f', 'obj.loot.boars.hide.f', 'obj.loot.boars.tusk.f',
    'obj.loot.restless_skeleton.dust.f', 'obj.loot.skeletal_gravekeeper.bone.f', 'obj.loot.armoured_skeleton.dust.f'];
const FLESH = [PELT, FANG, 'obj.loot.boar_sounder.hide.f', 'obj.loot.boar_sounder.tusk.f', 'obj.loot.boars.hide.f', 'obj.loot.boars.tusk.f'];
const BONES = ALL.filter((x) => !FLESH.includes(x));
const QTY = { [PELT]: 6, [FANG]: 10, 'obj.loot.restless_skeleton.bone.f': 4, 'obj.loot.armoured_skeleton.bone.f': 2,
    'obj.loot.boar_sounder.hide.f': 4, 'obj.loot.boar_sounder.tusk.f': 6, 'obj.loot.boars.hide.f': 2, 'obj.loot.boars.tusk.f': 4,
    'obj.loot.restless_skeleton.dust.f': 1, 'obj.loot.skeletal_gravekeeper.bone.f': 1, 'obj.loot.armoured_skeleton.dust.f': 1 };
const lot = (ids, qty = {}) => ids.map((object) => ({ object, qty: qty[object] ?? QTY[object] }));
const bidLine = (price, ids, said, { quote = said, qty = {} } = {}) =>
    ({ buyer: BUYER, lines: lot(ids, qty), price_gold: price, said, phase: 'firm', condition: null, pricing: { basis: 'total', quote }, type: 'bid' });
const answer = (...deltas) => toJsonLines(JSON.stringify({ expected: {}, deltas: deltas.map((d, i) => ({ ...d, seq: i + 1 })) }));
const gold = (g) => g.state().entities.pc.sheet.gold;
const holder = (g, id) => g.state().objects[id]?.holder?.entity;
const sales = (g) => rec(g.chat.findLast((m) => m.is_user)).events.filter((e) => e.t === 'transaction.completed');
const openBids = (g) => Object.values(g.state().offers).filter((o) => o.bid && o.status === 'open');
const ACCEPT = (offer, more = {}) => ({ type: 'offer.accept', offer, party_words: null, agreed_gold: null, lines: null, qty: null, price_evidence: null, ...more });
const SELL = (more = {}) => ({ type: 'sell', object: null, to: BUYER, qty: null, min_gold: null, price_evidence: null, ...more });

function at(n) {
    const g = new Chat4(content, { planner: true });
    g.chat = chat.slice(0, n).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
/** M195 again (its recorded plan), then her reply #196 as this prose and extractor answer */
async function counter(prose, raw) {
    const g = at(195);
    const plan = rec(chat[195]).events.find((e) => e.t === 'cmd.interpreted')?.d.commands || [];
    await say(g, chat[195].mes, ...plan.map(({ seq, ...c }) => ({ ...c, quote: chat[195].mes })));
    const r = await g.reply(prose, raw);
    return { g, r };
}
function reloads(g) {
    const s = g.state();
    assert.deepEqual(validateState(s, content), []);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, s, 'reload gives the same state');
}
/** one firm price for all eleven goods (the M201 sale of the run, rebuilt) */
const whole = () => counter('"Fifty-two gold for all of it," she said at last. "Final."', answer(bidLine(52, ALL, 'Fifty-two gold for all of it')));
const lineIds = (o, ids) => o.lines.filter((l) => ids.includes(l.object)).map((l) => l.id);

function nothingSold(g, before, why) {
    assert.doesNotMatch(linesOf(g), /SELLS —/, why);
    assert.equal(gold(g), before, why);
    assert.ok(ALL.every((id) => holder(g, id) === 'pc'), `${why}: every good stays his`);
    assert.equal(sales(g).length, 0, why);
}

test('GPT-U30-01: "Deal, but I keep the bones" to one price for the whole lot sells nothing – on every route (no offer named, the positions chosen, the offer named, a sale naming no thing of his); the buyer is asked', async () => {
    const text = 'Deal, but I keep the bones.';
    const routes = [
        ['no offer, no positions', () => ACCEPT(null)],
        ['no offer, the flesh positions', (o) => ACCEPT(null, { lines: lineIds(o, FLESH) })],
        ['the offer, no positions', (o) => ACCEPT(o.id)],
        ['the offer, the flesh positions', (o) => ACCEPT(o.id, { lines: lineIds(o, FLESH) })],
        ['a sale naming no thing of his', () => SELL()],
    ];
    for (const [name, step] of routes) {
        const { g } = await whole();
        const [o] = openBids(g).filter((x) => x.price_gold === 52);
        const before = gold(g);
        await say(g, text, step(o));
        nothingSold(g, before, `${name}: until the fix the bones went with the lot`);
        assert.match(linesOf(g), /NOT SOLD — .*(?:whole lot|no price)/, name);
        assert.equal(g.state().offers[o.id].status, 'open', `${name}: her bid stands`);
        reloads(g);
    }
});

test('GPT-U30-01: fewer units than a one-price bid ("only five of the fangs") are no sale of all ten – the planner\'s number and his words', async () => {
    const prose = '"Twenty gold for the ten fangs," she said.';
    for (const [name, step] of [
        ['no offer, five named', () => ACCEPT(null, { qty: 5 })],
        ['the offer and its line, five named', (o) => ACCEPT(o.id, { lines: [o.lines[0].id], qty: 5 })],
        ['the offer, the number only in his words', (o) => ACCEPT(o.id)],
    ]) {
        const { g } = await counter(prose, answer(bidLine(20, [FANG], 'Twenty gold for the ten fangs')));
        const [o] = openBids(g).filter((x) => x.price_gold === 20);
        assert.equal(o.lines[0].qty, 10);
        const before = gold(g);
        await say(g, 'Deal, but only five of the fangs.', step(o));
        nothingSold(g, before, `${name}: until the fix all ten fangs were sold`);
        assert.equal(g.state().objects[FANG].qty, 10);
        reloads(g);
    }
});

test('GPT-U30-01 counter-probes: a plain "Deal." sells the whole lot once; "Deal, 42 gold" between two alternatives sells the flesh side, the bones stay his; the planner\'s copied line ids are no choice', async () => {
    let { g } = await whole();
    let before = gold(g);
    await say(g, 'Deal.', ACCEPT(null));
    assert.match(linesOf(g), /SELLS — .* for 52 gold/);
    assert.equal(gold(g), before + 52);
    assert.ok(ALL.every((id) => holder(g, id) === BUYER));
    // the one line id a planner copies along (live: lines ["l1"]) for a lot priced whole is no choice of his
    ({ g } = await whole());
    const [o] = openBids(g);
    before = gold(g);
    await say(g, 'Deal, fifty-two gold.', ACCEPT(null, { lines: [o.lines[0].id], agreed_gold: 52, price_evidence: { basis: 'total', quote: 'fifty-two gold' } }));
    assert.match(linesOf(g), /SELLS — .* for 52 gold/);
    assert.equal(gold(g), before + 52);
    reloads(g);
    // two alternatives: the price picks one; the kept-back bones are no part of it
    ({ g } = await counter('"Thirty-nine gold for the whole lot," she said, "or forty-two gold for the pelts, fangs, hides and tusks."', answer(
        bidLine(39, ALL, 'Thirty-nine gold for the whole lot'),
        bidLine(42, FLESH, 'or forty-two gold for the pelts, fangs, hides and tusks', { quote: 'forty-two gold for the pelts, fangs, hides and tusks' }))));
    before = gold(g);
    await say(g, 'Deal, 42 gold, but I keep the bones.', ACCEPT(null, { agreed_gold: 42, price_evidence: { basis: 'total', quote: '42 gold' } }));
    assert.match(linesOf(g), /SELLS — .* for 42 gold/);
    assert.equal(gold(g), before + 42);
    assert.ok(FLESH.every((id) => holder(g, id) === BUYER) && BONES.every((id) => holder(g, id) === 'pc'));
    reloads(g);
});

test('GPT-U30-01 lotOnTable: "the whole lot" for the pelts he lays out now is the pelts – her older bid for the bones, a package of its own, is not added; the earlier lot of the same goods still is (C30-A3 M196 stays)', async () => {
    const { g } = await counter('"Twenty gold for the skeleton bones, the dust and the femur," she said.', answer(bidLine(20, BONES, 'Twenty gold for the skeleton bones, the dust and the femur')));
    const [bones] = openBids(g);
    assert.deepEqual(bones.lines.map((l) => l.object).sort(), [...BONES].sort());
    await say(g, 'I lay the six wolf pelts on the counter. I sell her the wolf pelts.', SELL({ object: PELT, qty: 6 }));
    assert.ok(g.state().decisions.some((x) => x.kind === 'sale' && x.object === PELT), 'his sale step for the pelts is open');
    const r = await g.reply('"Thirty gold for the whole lot," she said, running a thumb over the pelts.', answer(bidLine(30, [PELT], 'Thirty gold for the whole lot')));
    const made = openBids(g).find((o) => o.price_gold === 30);
    assert.ok(made, 'her bid is recorded');
    assert.deepEqual(made.lines.map((l) => l.object), [PELT], 'until the fix: the pelts and her older bones bid as one lot');
    assert.ok(!r.record.events.some((e) => e.t === 'note' && e.d.kind === 'bid.lot.completed'));
    assert.equal(g.state().offers[bones.id].status, 'open', 'her bid for the bones stands on its own');
    reloads(g);
});

test('GPT-U30-01: the position his step chose of a seller\'s offer stays his choice when no offer is named ("Deal, I\'ll take the tanning salt") – until the fix the assignment dropped it and asked which; no choice is still a question', async () => {
    const L = (what, price_gold, said, qty = 1) => ({ what, kind: 'goods', service: null, qty, price_gold, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });
    const prose = '"I can sell you a jar of tanning salt for 3 gold, or a skinning knife for 9 gold," she said.';
    const offer = { seller: BUYER, type: 'offer', lines: [L('jar of tanning salt', 3, 'a jar of tanning salt for 3 gold'), L('skinning knife', 9, 'a skinning knife for 9 gold')] };
    // the counter cleared first (her lot sold), so that her offer is the one open thing of hers here
    const shop = async () => {
        const { g } = await whole();
        await say(g, 'Deal.', ACCEPT(null));
        await g.reply(prose, answer(offer));
        assert.deepEqual(openBids(g), []);
        return { g };
    };
    let { g } = await shop();
    const o = Object.values(g.state().offers).find((x) => !x.bid && x.status === 'open' && x.seller === BUYER);
    assert.ok(o && o.lines.length === 2);
    const salt = o.lines.find((l) => /salt/.test(l.what));
    let before = gold(g);
    await say(g, "Deal, I'll take the tanning salt.", ACCEPT(null, { lines: [salt.id] }));
    assert.match(linesOf(g), /ACCEPTS the offer — jar of tanning salt for 3 gold/, 'until the fix: CLARIFY — … his words choose none of them');
    assert.equal(gold(g), before - 3);
    assert.ok(!Object.values(g.state().objects).some((x) => /skinning knife/i.test(x.name) && x.holder?.entity === 'pc'), 'the knife stays hers');
    reloads(g);
    ({ g } = await shop());
    before = gold(g);
    const asked = await say(g, 'Deal.', ACCEPT(null));
    assert.match((asked.panels || []).join('\n'), /CLARIFY\]\n.*offer lists 2 positions.*Which does he take/s);
    assert.equal(gold(g), before);
});

test('GPT-U30-01 his words for a lot (bidPart): kept-back goods, "only", fewer units – and a count is the whole run of number words (batch b17-rogue#163 "the twenty-seven plates" is all 27, never seven)', async () => {
    const { bidPart } = await import('../../src/v4/trade.js');
    const lines = [{ id: 'l1', what: 'F-Rank Bog Strider Chitin Plate', qty: 27 }, { id: 'l2', what: 'F-Rank Wolf Fang', qty: 10 }, { id: 'l3', what: 'F-Rank Restless Skeleton Bone', qty: 4 }];
    const read = (q) => { const r = bidPart(q, lines); return { kept: r.kept.map((l) => l.id), only: r.only.map((l) => l.id), units: [...r.units] }; };
    assert.deepEqual(read("I accept Doss's offer of 65 gold for the twenty-seven plates"), { kept: [], only: [], units: [] });
    assert.deepEqual(read('Deal for the 27 plates and 10 fangs.'), { kept: [], only: [], units: [] });
    assert.deepEqual(read('Deal, fifty-two gold.'), { kept: [], only: [], units: [] });
    assert.deepEqual(read('Deal, but I keep the bones.'), { kept: ['l3'], only: [], units: [] });
    assert.deepEqual(read('Deal, but the bones stay with me.'), { kept: ['l3'], only: [], units: [] });
    assert.deepEqual(read('Deal, but only five of the fangs.'), { kept: [], only: ['l2'], units: [['l2', 5]] });
    assert.deepEqual(read('Deal, but I keep three of the fangs.'), { kept: [], only: [], units: [['l2', 7]] });
    assert.deepEqual(read('Deal, keep the change.'), { kept: [], only: [], units: [] }, 'words that name no goods of the lot change nothing');
});
