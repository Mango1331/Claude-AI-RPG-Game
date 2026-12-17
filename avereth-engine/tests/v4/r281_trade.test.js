// .281 Etappe 5, Teil C – Angebotszeilen, Buchungsgrenze und Begleiterhandel (Wirtschaftsreview B3, B4, B5, B16, S4,
// U4, U6 Geschenkteil, I2; ENT-354, ENT-355, ENT-360, ENT-361, ENT-316; Kanon §2 Handel und Zustimmung). One test per
// cause and protective boundary:
//   ANGEBOT_ALS_EINHEIT, Auswahl (B3, B4, S4): an agreement that chooses no position of a price list is a question,
//     never a purchase of all of it; the positions he chooses (by id), a package he takes whole and a number he names
//     are what is bought or sold; buy and sell steps are assigned to an offer by one function (tradeTarget) for the
//     handler and the grouping of a message's trade steps.
//   ANGEBOT_ALS_EINHEIT, Zeilenstatus (B5, U6 gift part): the status belongs to each position; a part purchase and a
//     new price leave the other positions open; the grouping of the extractor's report does not change the result.
//   ANGEBOT_ALS_EINHEIT, Vorrat (B16): the confirmed supply binds at the booking boundary (trade.js bookPurchase) for
//     the text path, the HUD and his consent in advance; what is left of a lot stays on offer.
//   PREISGRENZE_EVIDENZ (U4): his limit binds where his command's own words carry it, also when the same words stand
//     twice in the message; a limit his words do not carry is no consent in advance and never "any price"; max_gold binds
//     beside any_price; his lowest price binds at the one boundary of a sale (bookSale floor).
//   BEGLEITERBOERSE (I2): trade with a companion books both purses and their actual possession, with cover, at the
//     same boundaries; a seller who is no companion keeps the story's purse.
//   Invariants of the region (src/validate.js: S7 offers, the halt rule of the log scan; the linear Prüfer:
//     tools/replay/mechanical_invariants.mjs, a settled position is never bought again).
// Every case runs the product's own path (guard → resolveCommands, applyWorld, the HUD's tradeDraft) on states of the
// product fixtures batch20_finance138 (the probes geld/p02–p05, p09, p12–p14, p16 of the Wirtschaftsreview) and
// user22_277 (geld/p11). "until .280" marks a case red on 502b4c76; the rest are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from './adapted/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { bookPurchase, bookSale, purchaseQuantityLimit, wareOnSale } from '../../src/v4/trade.js';
import { tradeDraft, localOffers } from '../../src/trade_input.js';
import { foldChat } from '../../src/host.js';
import * as V from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Prüfer from '../../tools/replay/mechanical_invariants.mjs';

const content = await loadProductContent();
const clone = structuredClone;
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const T50 = R[99]; // the Guild hall: Tam the crateman present
const TAM = T50.commands[0].to;
const PLATES = R[116]; // the smith: an open price list of five gear lines, his bid on fourteen beetle plates
const SMITH = 'npc.npcsmith';
const LIST = 'offer.t104.6';
const ENC40 = 'obj.loot.crystal_beetle.chitin.f.enc_t40';
const hall = (coin = 200) => { const s = clone(T50.state); s.entities.pc.sheet.gold = coin; return s; };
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
const held = (s, re) => Object.values(s.objects).filter((o) => o.holder?.entity === 'pc' && re.test(o.name)).map((o) => [o.name, o.qty ?? 1]);
const TOTAL = (quote) => ({ basis: 'total', quote });
const L = (what, gold, words, qty = 1) => ({ what, kind: 'goods', service: null, qty, price_gold: gold, said: `${words} for the ${what}`, phase: 'firm', condition: null, pricing: TOTAL(words), equipment: false });
const BUY = (what, more = {}) => ({ seq: 1, type: 'buy', what, from: TAM, qty: null, max_gold: null, any_price: false, quote: `I buy the ${what}`, price_evidence: null, ...more });
const SHELF = 'Tam nods at his shelf. "2 gold for the loaf of bread. 3 gold for the wedge of cheese. 4 gold for the jar of honey."';
const THREE = [L('loaf of bread', 2, '2 gold'), L('wedge of cheese', 3, '3 gold'), L('jar of honey', 4, '4 gold')];
const stocked = () => next(world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: THREE }], SHELF).state);
const tamOffer = (s) => Object.values(s.offers).filter((o) => o.seller === TAM && !o.bid).at(-1);

// Handel Stufe 3 (cmd-2.0): der Planer schreibt trade mit der Buchzeile; ohne gewählte Position die erste und die übrigen in alt
// (Z5: Preisschild, nichts gekauft); consentOf prüft Bestand, Kasse und Korb atomar
const TR = (line, more = {}) => ({ seq: 1, type: 'trade', line, with: null, what: null, side: 'buy', qty: null, alt: [], limit: null, quote: 'Deal.', ...more });
test('ANGEBOT_ALS_EINHEIT (B3, B4, S4): an agreement choosing no position is a question; the positions he chooses, a whole package and his number are what is traded (until .280: all five lines for 616 gold, all 14 plates for "two of them")', () => {
    const smith = (coin = 1000) => { const s = next(clone(PLATES.state)); s.entities.pc.sheet.gold = coin; return s; };
    const ids = ['l1', 'l2', 'l3', 'l4', 'l5'].map((l) => `${LIST}/${l}`);
    // B3 (geld/p09): his consent to a price list that names no position of it buys nothing: a price tag for the choice (Z5)
    {
        const s = smith(), r = turn(s, "Deal, I'll take it.", [TR(ids[0], { with: SMITH, alt: ids.slice(1), quote: "Deal, I'll take it." })]);
        assert.deepEqual([status(r), paid(r), s.offers[LIST].status, s.offers[LIST].lines.length], [['pending'], [], 'open', 5]);
    }
    // the position he names (the review's counter-probe): 80, and the other four positions stay on offer (B5)
    {
        const s = smith(), r = turn(s, 'I pay the smith for the common longsword.', [TR(ids[1], { with: SMITH, quote: 'I pay the smith for the common longsword.' })]);
        assert.deepEqual([paid(r), s.offers[LIST].status, s.offers[LIST].lines.length], [[-80], 'open', 4]);
    }
    // every position he chose: one atomic purchase; too little coin for all of it buys none of it
    const all = ids.map((line, i) => TR(line, { seq: i + 1, with: SMITH, quote: 'I take all five.' }));
    {
        const s = smith(), r = turn(s, 'I take all five.', all);
        assert.deepEqual([paid(r), s.offers[LIST].status], [[-616], 'accepted']);
        const poor = smith(600), q = turn(poor, 'I take all five.', all);
        assert.deepEqual([status(q).every((x) => x === 'refused'), paid(q), poor.offers[LIST].lines.length], [true, [], 5], 'no silent part purchase');
    }
    // a single position needs no choice ("Deal." to one flask)
    {
        const s = next(world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('flask of lamp oil', 3, '3 gold')] }], 'Tam sets a flask on the crate. "3 gold for the flask of lamp oil."').state);
        const r = turn(s, 'Deal.', [TR(`${tamOffer(s).id}/l1`)]);
        assert.deepEqual(paid(r), [-3]);
    }
    // B4 (geld/p04): the smith bids 56 for all fourteen plates; two of them is no sale of all fourteen, all of them is
    const withBid = () => {
        const prose = 'The smith weighs a plate. "56 gold for all fourteen."';
        const raw = clone(PLATES.raw), bid = raw.deltas.find((d) => d.type === 'bid');
        Object.assign(bid, { lines: [{ object: ENC40, qty: 14 }], price_gold: 56, said: prose, phase: 'firm', condition: null, pricing: TOTAL('56 gold') });
        raw.deltas = [bid]; raw.expected = {};
        return next(applyWorld(clone(PLATES.state), content, raw, { msg: 116, prose }).state);
    };
    for (const [m, qty, sold] of [['I sell two of them to the smith and keep the rest.', 2, false], ['I sell the smith two plates.', 2, false], ['I sell the smith all the plates.', null, true]]) {
        const s = withBid(), row = Object.values(s.offers).find((o) => o.bid && o.seller === SMITH && o.status === 'open');
        const r = turn(s, m, [TR(`${row.id}/l1`, { with: SMITH, side: 'sell', qty, quote: m })]);
        assert.deepEqual([paid(r), s.objects[ENC40].holder?.entity === 'pc' ? s.objects[ENC40].qty : 0], sold ? [[56], 0] : [[], 14], m);
    }
    // S4 (geld/p14): the trade and the coin he names for it are one transaction; the flask is paid once
    {
        const s = next(world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('flask of lamp oil', 3, '3 gold')] }], 'Tam sets a flask on the crate. "3 gold for the flask of lamp oil."').state);
        const r = turn(s, 'Deal. I pay Tam the 3 gold.', [TR(`${tamOffer(s).id}/l1`, { with: TAM }), { seq: 2, type: 'pay', to: TAM, gold: 3, for: null, quote: 'I pay Tam the 3 gold.' }]);
        assert.deepEqual([paid(r), status(r)], [[-3], ['resolved', 'resolved']]);
    }
});

test('ANGEBOT_ALS_EINHEIT (B5, U6 gift part): each position has its status; a part purchase and a new price leave the others open, and the report\'s grouping does not change the result (until .280: the second line "no such open offer", the list gone)', () => {
    // two purchases of one list in one message (geld/p02 A)
    {
        const s = stocked();
        const id = tamOffer(s).id;
        // Handel Stufe 3: beide Zeilen eines Gegenübers sind ein Korb, eine Buchung über 5
        const r = turn(s, 'I buy the loaf of bread and I buy the wedge of cheese.', [TR(`${id}/l1`, { with: TAM, quote: 'I buy the loaf of bread' }), TR(`${id}/l2`, { seq: 2, with: TAM, quote: 'I buy the wedge of cheese' })]);
        assert.deepEqual([paid(r), status(r), tamOffer(s).lines.map((l) => l.what)], [[-5], ['resolved', 'resolved'], ['jar of honey']]);
    }
    // one position bought in the trade panel: the others stay in the panel (geld/p13)
    {
        const s = stocked(), id = tamOffer(s).id;
        const d = tradeDraft(s, content, { kind: 'trade.accept', party: TAM, offer: id, rows: [{ id: 'l1', units: 1 }] });
        assert.ok(d.ok, d.reason);
        const r = turn(s, d.label, [{ seq: 1, type: 'offer.accept', offer: id, lines: ['l1'], qty: null, quote: d.label, hudTrade: d.selection }]);
        assert.deepEqual(paid(r), [-2]);
        assert.deepEqual(localOffers(s, TAM).flatMap((o) => o.lines.map((l) => l.what)), ['wedge of cheese', 'jar of honey']);
        assert.deepEqual(s.offers[id].settled.map((l) => [l.id, l.status]), [['l1', 'accepted']]);
    }
    // a new price for one position replaces that one only (geld/p12 A)
    {
        const w = world(stocked(), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('loaf of bread', 1, '1 gold')] }], 'Tam shrugs. "1 gold for the loaf of bread, it is yesterday\'s."', 702);
        const open = localOffers(w.state, TAM).map((o) => o.lines.map((l) => `${l.what}@${l.price_gold}`).join(', '));
        assert.deepEqual(open, ['wedge of cheese@3, jar of honey@4', 'loaf of bread@1']);
        const s = next(w.state), cheese = localOffers(s, TAM).find((o) => o.lines.some((l) => l.what === 'wedge of cheese'));
        const r = turn(s, 'I buy the wedge of cheese.', [TR(`${cheese.id}/${cheese.lines.find((l) => l.what === 'wedge of cheese').id}`, { with: TAM, quote: 'I buy the wedge of cheese' })]);
        assert.deepEqual(paid(r), [-3]);
    }
    // Handel Stufe 3 (R5): kein Kauf im Voraus – der Teil „zwei vorab vereinbarte Käufe (geld/p03)“ entfällt
    // U6, gift part only: a position bought up no longer makes a thing of its name in the seller's hands his ware (he may
    // hand another over); a position still open keeps protecting its ware (no expiry is built)
    {
        const s = stocked();
        turn(s, 'I buy the loaf of bread.', [TR(`${tamOffer(s).id}/l1`, { with: TAM, quote: 'I buy the loaf of bread' })]);
        const spare = (name) => ({ id: `obj.spare.${name.replace(/ /g, '_')}`, name, kind: 'item', qty: 1, holder: { entity: TAM }, marks: [], for_quests: [] });
        assert.equal(wareOnSale(s, spare('loaf of bread')), null, 'the bought position no longer holds the name');
        assert.deepEqual(wareOnSale(s, spare('jar of honey'))?.open, true, 'the open position still does');
    }
});

test('ANGEBOT_ALS_EINHEIT (B16): the confirmed supply binds at the booking boundary for his words, the HUD and his consent in advance; what is left of a lot stays on offer (until .280: ten flasks of a single lot for 30 gold)', () => {
    const one = () => next(world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('bottle of lamp oil', 3, '3 gold')] }], 'Tam sets a single bottle on the crate. "My last bottle of lamp oil. 3 gold for the bottle of lamp oil."').state);
    // the text path, by buy and by offer.accept (geld/p05), and the HUD: one flask on offer, ten wanted
    // Handel Stufe 3: der trade auf die Zeile mit seiner Zahl; consentOf weist mehr als den Bestand ab (Z1)
    {
        const s = one(), r = turn(s, 'I buy the bottle of lamp oil, ten of them.', [TR(`${tamOffer(s).id}/l1`, { with: TAM, qty: 10, quote: 'ten of them' })]);
        assert.deepEqual([status(r), paid(r), held(s, /bottle/)], [['refused'], [], []]);
        assert.match(r.ctx.actions[0], /not 10 of bottle of lamp oil: 1 on offer/);
    }
    {
        const s = one(), o = tamOffer(s);
        assert.equal(purchaseQuantityLimit(s, o, o.lines[0]), 1);
        assert.equal(tradeDraft(s, content, { kind: 'trade.accept', party: TAM, offer: o.id, rows: [{ id: 'l1', units: 10 }] }).ok, false);
        // the boundary itself, whoever calls it: nothing is emitted
        const events = [], picks = [{ line: o.lines[0], units: 10, gold: 30 }];
        assert.match(bookPurchase(s, (e) => events.push(e), { offer: o, picks, gold: 30, objectId: (w) => w, content }).error, /only 1 of bottle of lamp oil/);
        assert.deepEqual(events, []);
    }
    // Handel Stufe 3 (R5): keine Zustimmung im Voraus – der Teil „drei vorab, die Antwort nennt eine Flasche“ entfällt
    // a lot of three sold per piece: two of it, then the one left; the lot is closed when it is bought up
    {
        const s = next(world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('bottles of lamp oil', 9, '9 gold', 3)] }], 'Tam sets three bottles on the crate. "9 gold for the bottles of lamp oil."').state);
        const o = tamOffer(s), acc = (qty) => TR(`${o.id}/l1`, { with: TAM, qty, quote: 'I buy them.' });
        assert.deepEqual(paid(turn(s, 'I buy them.', [acc(2)])), [-6]);
        assert.deepEqual([s.offers[o.id].status, s.offers[o.id].lines[0].sold, purchaseQuantityLimit(s, s.offers[o.id], s.offers[o.id].lines[0])], ['open', 2, 1]);
        next(s);
        const more = turn(s, 'I buy them.', [acc(2)]);
        assert.deepEqual([status(more), paid(more)], [['refused'], []]);
        next(s);
        assert.deepEqual(paid(turn(s, 'I buy them.', [acc(null)])), [-3]);
        assert.deepEqual([s.offers[o.id].status, held(s, /bottle/).reduce((n, [, q]) => n + q, 0)], ['accepted', 3]);
    }
});

// Handel Stufe 3 (R5): Zustimmung im Voraus mit Preisbeleg (price_evidence, max_gold, any_price, min_gold) gibt es nicht mehr;
// die Grenze seiner Worte ist trade.limit an der Zeile (Z6: Preisschild, nichts gebucht), die Verkaufsgrenze bleibt bookSale
test('PREISGRENZE_EVIDENZ (U4): his limit binds at the line (Z6, nothing bought above it), and his lowest price binds at the sale boundary', () => {
    const OIL = 'bottle of lamp oil';
    const priced = (gold, words) => next(world(hall(), [{ seq: 1, type: 'offer', seller: TAM, lines: [L(OIL, gold, words)] }], `Tam sets a bottle on the crate. "${words} for the ${OIL}."`).state);
    {
        const s = priced(8, '8 gold'), r = turn(s, 'I buy a bottle of lamp oil for at most 5 gold.', [TR(`${tamOffer(s).id}/l1`, { with: TAM, limit: 5, quote: 'I buy a bottle of lamp oil for at most 5 gold' })]);
        assert.deepEqual([status(r), paid(r), held(s, /bottle/)], [['pending'], [], []]);
    }
    {
        // unter seiner Grenze: seine genannte 5 ist nicht der Preis von 3 – das Preisschild (Z6, wie T05 des Vergleichs), kein Kauf
        const s = priced(3, '3 gold'), r = turn(s, 'I buy a bottle of lamp oil for at most 5 gold.', [TR(`${tamOffer(s).id}/l1`, { with: TAM, limit: 5, quote: 'I buy a bottle of lamp oil for at most 5 gold' })]);
        assert.deepEqual([status(r), paid(r)], [['pending'], []]);
        assert.match(r.ctx.actions[0], /bottle of lamp oil \(3 gold\)/);
    }
    // the sale boundary: his lowest price, whoever calls it; nothing is emitted below it
    {
        const s = clone(PLATES.state), events = [];
        const r = bookSale(s, (e) => events.push(e), { ref: ENC40, units: 2, buyer: SMITH, gold: 5, what: 'two plates', splitId: `${ENC40}_x`, floor: 10 });
        assert.deepEqual([r.error, events], ['below his price limit', []]);
    }
});

test('BEGLEITERBOERSE (I2): trade with a companion books both purses and their actual possession, with cover, at the same boundaries; a seller who is no companion keeps the story\'s purse (until .280: 20 cp made, 5 cp vanished)', () => {
    const chat = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
    const DOLE = 'npc.dole';
    const base = () => {
        const s = foldChat(chat, 54).state; // Dole Merrow follows Alaric in the Guild hall at Ashbridge (geld/p11)
        s.last = { ...(s.last || {}), outcome: { ...(s.last?.outcome || {}), c: true, auth: { ...(s.last?.outcome?.auth || {}), c: true }, resolutions: [], booked: {} } };
        return s;
    };
    const purses = (s) => [s.entities.pc.sheet.gold, s.entities[DOLE].sheet.gold];
    const SPEAR = 'obj.loot.enc_t12.mon_mossback_warrens_c1_l1_e1_1.1';
    assert.deepEqual(purses(base()), [116, 85]);
    // he sells to Dole: Dole pays from his own purse, and only what is in it
    const bidOf = (gold, words) => {
        const prose = `Dole turns it over in his hands. "${words} for the F-Rank Crude Goblin Lookout Spear."`;
        const s = next(applyWorld(base(), content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'bid', buyer: DOLE, lines: [{ object: SPEAR, qty: 1 }], price_gold: gold, said: `${words} for the F-Rank Crude Goblin Lookout Spear`, phase: 'firm', condition: null, pricing: TOTAL(words) }] }, { msg: 900, prose }).state);
        return { s, id: Object.values(s.offers).find((o) => o.bid && o.status === 'open').id };
    };
    {
        const { s, id } = bidOf(20, '20 gold'), r = turn(s, 'Deal.', [{ seq: 1, type: 'offer.accept', offer: id, lines: null, qty: null, quote: 'Deal.' }]);
        assert.deepEqual([purses(s), s.objects[SPEAR].holder], [[136, 65], { entity: DOLE }]);
        assert.deepEqual([paid(r), paid(r, DOLE)], [[20], [-20]]);
    }
    {
        const { s, id } = bidOf(90, '90 gold'), r = turn(s, 'Deal.', [{ seq: 1, type: 'offer.accept', offer: id, lines: null, qty: null, quote: 'Deal.' }]);
        assert.deepEqual([status(r), purses(s), s.objects[SPEAR].holder], [['refused'], [116, 85], { entity: 'pc' }]);
        assert.match(r.ctx.actions[0], /Dole Merrow has only 85 gold/);
    }
    // he buys from Dole: what Dole carries changes hands, the coin goes into Dole's purse
    const offerOf = (line, prose) => {
        const s = next(applyWorld(base(), content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: DOLE, lines: [line] }] }, { msg: 900, prose }).state);
        return { s, o: Object.values(s.offers).find((o) => !o.bid && o.status === 'open' && o.seller === DOLE) };
    };
    {
        const { s, o } = offerOf(L('heel of dark bread', 2, '2 gold'), 'Dole holds out his heel of dark bread. "2 gold for the heel of dark bread."');
        assert.equal(o.lines[0].object, 'obj.t22.heel_of_dark_bread');
        const r = turn(s, 'Deal.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: null, quote: 'Deal.' }]);
        assert.deepEqual([purses(s), s.objects['obj.t22.heel_of_dark_bread'].holder], [[114, 87], { entity: 'pc' }]);
    }
    {
        const { s, o } = offerOf(L('whetstone', 5, '5 gold'), 'Dole holds out his spare whetstone. "5 gold for the whetstone."');
        const r = turn(s, 'Deal.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: null, quote: 'Deal.' }]);
        assert.deepEqual([status(r), purses(s), held(s, /whetstone/)], [['refused'], [116, 85], []]);
        assert.match(r.ctx.actions[0], /Dole Merrow carries no whetstone to sell/);
    }
    {
        const s = base();
        applyEvent(s, { t: 'item.changed', d: { id: DOLE, item: 'standard_arrow', qty: 20, why: 'test precondition' } });
        applyEvent(s, { t: 'offer.created', d: { offer: { id: 'offer.dole.arrows', seller: DOLE, at: s.scene.at, status: 'open', canon: false, turn: s.turn, lines: [{ id: 'l1', what: 'Standard Arrow', kind: 'goods', service: null, qty: 10, price_gold: 5, terms: 'firm' }] } } });
        next(s);
        turn(s, 'Ten arrows, deal.', [{ seq: 1, type: 'offer.accept', offer: 'offer.dole.arrows', lines: ['l1'], qty: null, quote: 'Ten arrows, deal.' }]);
        assert.deepEqual([purses(s), s.entities[DOLE].sheet.inventory.standard_arrow, s.entities.pc.sheet.inventory.standard_arrow], [[111, 90], 10, 10]);
    }
    // a seller who is no companion: the story keeps his purse, as before
    {
        const s = stocked(), r = turn(s, 'I buy the loaf of bread.', [BUY('loaf of bread')]);
        assert.deepEqual([paid(r), paid(r, TAM)], [[-2], []]);
    }
});

test('Invarianten (S7, Halt): each position is open or settled once with its status, an open offer has an open position and no bought-up lot; nothing is agreed behind a real halt (until .280: none of these checked)', async () => {
    const s = stocked();
    turn(s, 'I buy the loaf of bread.', [BUY('loaf of bread')]);
    const offers = (x) => V.validateState(x, content).filter((p) => /offer|position/.test(p));
    assert.deepEqual(offers(s), []);
    const o = tamOffer(s);
    const broken = (change) => { const x = clone(s); change(x.offers[o.id]); return offers(x); };
    assert.ok(broken((y) => { y.lines.push({ ...y.settled[0], status: undefined }); }).some((p) => /names a position twice/.test(p)));
    assert.ok(broken((y) => { y.settled[0].status = 'gone'; }).some((p) => /line l1 settled as gone/.test(p)));
    assert.ok(broken((y) => { y.lines[0].sold = 1; }).some((p) => /1 of a lot of 1 bought and still open/.test(p)));
    assert.ok(broken((y) => { y.lines = []; }).some((p) => /open offer .* has no open position/.test(p)));
    // the linear Prüfer: a settled position is never bought again
    const E = await engineAt();
    assert.throws(() => Prüfer.checkRecord(E, clone(s), [{ t: 'transaction.completed', d: { offer: o.id, lines: ['l1'], gold: 2, seller: TAM } },
        { t: 'coin.changed', d: { id: 'pc', value: s.entities.pc.sheet.gold - 2, delta: -2, why: 'loaf of bread' } }], 'again'), /open positions of an open offer/);
    // the log: a purchase agreed in advance behind the halt of an earlier step of the same message
    const scan = V.createLogScan();
    scan.events([
        { t: 'decision.opened', d: { decision: { id: 'dec.t9.2', kind: 'purchase', what: 'rope', seq: 2 } } },
        { t: 'outcome.recorded', d: { outcome: { auth: { gos: [{ seq: 1, to: 'loc.x', stop: 'loc.x.hall' }] }, conditionals: [], resolutions: [{ seq: 1, status: 'authorized' }, { seq: 2, status: 'refused' }] } } },
    ], 'message 3');
    assert.deepEqual(scan.problems, ['message 3: the purchase of step 2 was agreed behind the halt of step 1 in loc.x.hall']);
});
