// .282 K6 – Handel: Positionen, Zahlen, Verbindlichkeit und eine Projektion (Patchplan .282 §4 K6; S13, GPT-282-03;
// GPT-281-E5-03/08, E5-04, E5-05, E5-07, E8-02, E9-06). Played on the original batch-20 states (tests/v4/r281_trade.test.js
// fixtures) through the product's planner guard and command handlers. "until .281" marks a case red on 8d49ec3a.
//   (1) E5-08: "Deal." to several separately priced positions the planner picked is a question; words that choose them
//       ("both", their names) buy them.
//   (2) E5-03: a bid is covered only by his sell steps to that buyer before he moves on.
//   (3) E5-04: a companion's two lines of the same goods are never more than they carry.
//   (4) E5-05: an amount the reader cannot hold whole is unclear, never a part of it.
//   (5) E5-07 + S13/GPT-282-03: a position reported again unchanged keeps its sold units; a seller raising an open price
//       in the same encounter is not booked; a later encounter may price anew; a shared deed is no new encounter.
//   (6) E8-02/E9-06: one projection: his limit before "any price", a condition shown, a bid for things he no longer holds
//       gone, a lot gone otherwise not shown as whole.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from '../../src/v4/world.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { bookPurchase } from '../../src/v4/trade.js';
import { coinEvidence } from '../../src/economy.js';
import { buildContext } from '../../src/context.js';

const content = await loadProductContent();
const clone = structuredClone;
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const T50 = R[99];
const TAM = T50.commands[0].to;
const PLATES = R[116];
const SMITH = 'npc.npcsmith';
const LIST = 'offer.t104.6';
const hall = (coin = 200) => { const s = clone(T50.state); s.entities.pc.sheet.coin_cp = coin; return s; };
const next = (s) => { s.turn += 1; return s; };
const world = (s, deltas, prose, msg = 700, expected = {}) => applyWorld(clone(s), content, { scene: 'here', expected, deltas }, { msg, prose });
function turn(s, message, commands, msg = 600) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text: message });
    s.last = { ...(s.last || {}), input: message, outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true } };
    return { events, ctx, state: s };
}
const paid = (r, id = 'pc') => r.events.filter((e) => e.t === 'coin.changed' && e.d.id === id).map((e) => e.d.delta);
const status = (r) => r.ctx.resolutions.map((x) => x.status);
const L = (what, price_cp, said, qty = 1, more = {}) => ({ what, kind: 'goods', service: null, qty, price_cp, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said, currency_quote: null }, ...more });
const tamOffer = (s) => Object.values(s.offers).filter((o) => o.status === 'open' && o.seller === TAM && !o.bid).at(-1);

test('(1) E5-08: "Deal." to several separately priced positions the planner picked is a question; words that choose them buy them', () => {
    const smith = () => { const s = next(clone(PLATES.state)); s.entities.pc.sheet.coin_cp = 1000; return s; };
    const ids = (s) => s.offers[LIST].lines.slice(0, 2).map((l) => l.id);
    const s = smith();
    const r = turn(s, 'Deal.', [{ seq: 1, type: 'offer.accept', offer: LIST, lines: ids(s), qty: null, quote: 'Deal.' }]);
    assert.deepEqual([status(r), paid(r)], [['clarify'], []], 'until .281: the model\'s two positions were bought');
    // his words naming them buy exactly them
    const t = smith();
    const [a, b] = t.offers[LIST].lines.slice(0, 2);
    const named = turn(t, `I take the ${a.what} and the ${b.what}.`, [{ seq: 1, type: 'offer.accept', offer: LIST, lines: [a.id, b.id], qty: null, quote: `I take the ${a.what} and the ${b.what}.` }]);
    assert.deepEqual(paid(named), [-(a.price_cp + b.price_cp)]);
});

test('(2) E5-03: a bid is covered only by his sell steps to that buyer before he moves on', () => {
    const s = next(clone(PLATES.state));
    s.entities.pc.sheet.coin_cp = 100;
    s.objects['obj.k6.fang'] = { id: 'obj.k6.fang', name: 'wolf fang', kind: 'item', stack: true, qty: 2, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } };
    s.objects['obj.k6.hide'] = { id: 'obj.k6.hide', name: 'wolf hide', kind: 'item', stack: true, qty: 2, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } };
    s.offers['offer.k6.bid'] = { id: 'offer.k6.bid', seller: SMITH, bid: true, at: s.scene.at, status: 'open', canon: false, turn: s.turn, price_cp: 50, terms: 'firm',
        lines: [{ id: 'l1', what: 'wolf fang', object: 'obj.k6.fang', qty: 2 }, { id: 'l2', what: 'wolf hide', object: 'obj.k6.hide', qty: 2 }] };
    // protection: both sold to him in one go, the package
    const whole = turn(clone(s), 'I sell him the fangs and the hides.', [{ seq: 1, type: 'sell', object: 'obj.k6.fang', qty: 2, to: SMITH, quote: 'I sell him the fangs' }, { seq: 2, type: 'sell', object: 'obj.k6.hide', qty: 2, to: SMITH, quote: 'and the hides' }]);
    assert.deepEqual(paid(whole), [50]);
    // the fangs to him, then out to the market for the hides: the later step is no part of this sale
    const part = turn(clone(s), 'I sell him the fangs, then go out and sell the hides at the market.', [
        { seq: 1, type: 'sell', object: 'obj.k6.fang', qty: 2, to: SMITH, quote: 'I sell him the fangs' },
        { seq: 2, type: 'go', to: 'loc.alderwatch', quote: 'go out' },
        { seq: 3, type: 'sell', object: 'obj.k6.hide', qty: 2, to: null, quote: 'sell the hides at the market' }]);
    const first = part.events.find((e) => e.t === 'transaction.completed');
    assert.ok(!first || first.d.cp !== 50, `until .281: the first step sold the whole lot (${first?.d.cp} cp)`);
    assert.equal(part.state.objects['obj.k6.hide'].holder.entity, 'pc', 'the hides are still his');
});

test('(3) E5-04: two lines of the same goods of a companion are never more than they carry', () => {
    const s = hall(500);
    const comp = Object.keys(s.entities).find((id) => s.entities[id].kind === 'npc' && id !== TAM && s.entities[id].sheet) || TAM;
    s.party = { members: { [comp]: { who: comp, mode: 'follow', combat: true } }, agreements: {}, claims: {} };
    s.entities[comp].sheet = { ...(s.entities[comp].sheet || {}), coin_cp: 0, inventory: { standard_arrow: 3 } };
    const offer = { id: 'offer.k6.arrows', seller: comp, at: s.scene.at, status: 'open', canon: false, turn: s.turn, lines: [
        { id: 'l1', what: 'Standard Arrow', kind: 'goods', service: null, qty: 2, price_cp: 2, terms: 'firm' }, { id: 'l2', what: 'Standard Arrow', kind: 'goods', service: null, qty: 2, price_cp: 2, terms: 'firm' }] };
    s.offers[offer.id] = offer;
    const events = [];
    const r = bookPurchase(s, (e) => { events.push(e); applyEvent(s, e); }, { offer, picks: offer.lines.map((line) => ({ line, units: 2, cp: 2 })), cp: 4, objectId: (w) => `obj.k6.${w}`, content });
    assert.ok(r.error, `until .281: booked 4 arrows of the 3 they carry (${JSON.stringify(events.filter((e) => e.t === 'item.changed').map((e) => e.d))})`);
    assert.match(r.error, /carries only 3/);
});

test('(4) E5-05: an amount the reader cannot hold whole is unclear, never a part of it', () => {
    for (const t of ['two thousand five hundred copper', 'minus five copper', '-5 copper', '9007199254740993 cp']) {
        const e = coinEvidence(t, content);
        assert.equal(e.cp ?? null, null, `until .281: "${t}" read as ${e.cp}`);
        assert.equal(e.complete, false);
    }
    assert.equal(coinEvidence('a silver and a half', content).cp, 15, 'protection');
    assert.equal(coinEvidence('1,200 copper', content).cp, 1200);
});

test('(5) E5-07, S13, GPT-282-03: an unchanged position keeps what is sold of it; no raised price in the same encounter; a later encounter may; a shared deed is none', () => {
    const offered = world(next(hall()), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('water bottle', 9, 'nine copper', 3)] }], 'Tam sets out three water bottles. "Nine copper for the three."').state;
    const o = tamOffer(offered);
    const bought = turn(next(clone(offered)), 'I buy two water bottles.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: [o.lines[0].id], qty: 2, quote: 'I buy two water bottles.' }]).state;
    assert.equal(bought.offers[o.id].lines[0].sold, 2);
    // the same bottle again with a loaf beside it: the bottle stays the position it is, one left
    const again = world(next(bought), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('water bottle', 9, 'nine copper', 3), L('loaf of bread', 2, 'two copper')] }],
        'Tam pats the bottles. "Nine copper for the three, and two copper for the loaf."').state;
    const bottles = Object.values(again.offers).filter((x) => x.status === 'open' && x.seller === TAM && x.lines.some((l) => l.what === 'water bottle'));
    assert.deepEqual(bottles.map((x) => [x.id, x.lines.find((l) => l.what === 'water bottle').sold]), [[o.id, 2]], 'until .281: closed as repriced, a new lot of three');
    assert.ok(Object.values(again.offers).some((x) => x.status === 'open' && x.lines.some((l) => l.what === 'loaf of bread')));
    // a raised price in the same encounter is not booked; the old stands
    const raised = world(next(clone(offered)), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('water bottle', 15, 'fifteen copper', 3)] }], 'Tam grins. "Fifteen copper for the three, now."');
    assert.equal(tamOffer(raised.state).lines[0].price_cp, 9, 'until .281: repriced to 15 in the same encounter');
    assert.match(raised.system.join('\n'), /PRICE STANDS/);
    // a shared deed with him (a fight together) is no new encounter: still not booked (GPT-282-03)
    const deed = next(clone(offered));
    deed.memories = [...(deed.memories || []), { id: 'm.k6', kind: 'combat', text: 'x', who: [TAM, 'pc'], witnesses: [], turn: deed.turn, minute: deed.clock.minute, fight: { allies: ['pc', TAM], foes: [], bosses: [], fates: {} } }];
    assert.equal(tamOffer(world(deed, [{ seq: 1, type: 'offer', seller: TAM, lines: [L('water bottle', 15, 'fifteen copper', 3)] }], 'Tam grins. "Fifteen copper for the three, now."').state).lines[0].price_cp, 9);
    // a later encounter (they met again after a real separation) may price anew
    const later = next(clone(offered));
    later.scene.since = { ...(later.scene.since || {}), [TAM]: later.turn };
    later.social = { ...(later.social || {}), since: { ...(later.social?.since || {}), [TAM]: later.turn }, from: {}, apart: {} };
    assert.equal(tamOffer(world(later, [{ seq: 1, type: 'offer', seller: TAM, lines: [L('water bottle', 15, 'fifteen copper', 3)] }], 'Tam grins. "Fifteen copper for the three, now."').state).lines[0].price_cp, 15);
    // a lower price in the same encounter stays possible
    assert.equal(tamOffer(world(next(clone(offered)), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('water bottle', 6, 'six copper', 3)] }], 'Tam sighs. "Six copper for the three, then."').state).lines[0].price_cp, 6);
});

test('(6) E8-02/E9-06: one projection – his limit before "any price", a condition shown, a bid for things he no longer holds gone', () => {
    const s = hall();
    s.decisions = [...(s.decisions || []), { id: 'dec.k6', kind: 'purchase', what: 'a lantern', seller: TAM, at: s.scene.at, turn: s.turn, any_price: true, max_cp: 20 }];
    s.offers['offer.k6.oil'] = { id: 'offer.k6.oil', seller: TAM, at: s.scene.at, status: 'open', canon: false, turn: s.turn, lines: [{ id: 'l1', what: 'flask of oil', kind: 'goods', service: null, qty: 1, price_cp: 5, terms: 'unverified', condition: 'if the caravan comes in' }] };
    s.offers['offer.k6.bid'] = { id: 'offer.k6.bid', seller: TAM, bid: true, at: s.scene.at, status: 'open', canon: false, turn: s.turn, price_cp: 40, lines: [{ id: 'l1', what: 'old knife', object: 'obj.k6.gone', qty: 1 }] };
    s.objects['obj.k6.gone'] = { id: 'obj.k6.gone', name: 'old knife', holder: { entity: TAM }, qty: 1 };
    const text = buildContext(s, content, { input: 'I look at the wares' }).text;
    assert.match(text, /to buy a lantern .*at most 20 cp/, 'until .281: "at any price"');
    assert.match(text, /flask of oil.*price not binding yet: only if the caravan comes in/, 'until .281: without its condition');
    assert.doesNotMatch(text, /old knife \(his\)/, 'until .281: a bid for a knife he sold already');
});
