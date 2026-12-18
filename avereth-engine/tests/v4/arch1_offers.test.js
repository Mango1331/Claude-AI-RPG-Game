// Architekturtransformation Paket 1D (Fachplan §13.2.3, ENT-417, GPT-W-01/02): ein gemeinsames Angebotssystem für
// Standardwaren, kreative Waren und Dienste. Gespielt auf dem Originalzustand batch-20 #99 (tests/v4/r282_k6.test.js)
// durch den Weltanwender (gespeichertes Angebot), den Planer-Wächter und die Befehlshandler bzw. die HUD-Auswahl.
//   (1) Standardware: Enginepreis bindet, der erzählte Preis wird korrigiert und angezeigt; gekauft wird nur mit
//       Zustimmung, die den Enginepreis deckt (GPT-W-02).
//   (2) Kreative Ware: frei erzählt, einmal gespeichert, gekauft zum gespeicherten Preis; Werte unabhängig vom Preis
//       (GPT-W-01).
//   (3) HUD und Freitext buchen dasselbe; (4) Kombination und Mengen; (5) Feilschen; (6) Preisgrenze und Guthaben;
//   (7) Dienste im selben HUD, Zahlung getrennt von der Erbringung; (8) keine Doppelzahlung; (9) Fold;
//   (10) Werte bei Rabatt, Wiederverkauf und Geschenk unverändert (GPT-W-01, Abnahme §13.2.3).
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
import { tradeDraft, offerRows } from '../../src/trade_input.js';
import { buildContext } from '../../src/context.js';
import { paidHereTexts } from '../../src/v4/catalog.js';

const content = await loadProductContent();
const clone = structuredClone;
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const T50 = R[99];
const TAM = T50.commands[0].to;
const hall = (coin = 200) => { const s = clone(T50.state); s.entities.pc.sheet.gold = coin; return s; };
const next = (s) => { s.turn += 1; return s; };
// Handel Stufe 3: der Text der letzten Antwort reist mit dem Zustand zum nächsten Zug (in der Laufzeit: recent, consentOf Z2)
const world = (s, deltas, prose, msg = 700) => { const r = applyWorld(clone(s), content, { scene: 'here', expected: {}, deltas }, { msg, prose }); r.state.__recent = prose; return r; };
function turn(s, message, commands, msg = 600) {
    const recent = s.__recent || '';
    delete s.__recent;
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text: message, recent });
    s.last = { ...(s.last || {}), input: message, outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true } };
    return { events, ctx, state: s };
}
const paid = (r) => r.events.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').map((e) => e.d.delta);
const status = (r) => r.ctx.resolutions.map((x) => x.status);
const L = (what, price_gold, said, qty = 1, more = {}) => ({ what, kind: 'goods', service: null, qty, price_gold, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said }, ...more });
const S = (what, price_gold, said, service = 'other') => L(what, price_gold, said, 1, { kind: 'service', service });
const tamOffer = (s) => Object.values(s.offers).filter((o) => o.status === 'open' && o.seller === TAM && !o.bid).at(-1);
const offered = (lines, prose, coin = 200) => world(next(hall(coin)), [{ seq: 1, type: 'offer', seller: TAM, lines }], prose);
const accept = (s, o, quote, more = {}) => turn(next(clone(s)), quote, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: [o.lines[0].id], qty: null, quote, ...more }]);
const hud = (s, o, rows) => {
    const t = next(clone(s));
    const d = tradeDraft(t, content, { kind: 'trade.accept', party: TAM, offer: o.id, rows });
    if (!d.ok) return { draft: d };
    return { draft: d, ...turn(t, d.label, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: rows.map((r) => r.id), qty: null, quote: d.label, hudTrade: d.selection }]) };
};
const pcHolds = (s, name) => Object.values(s.objects).filter((o) => o.holder?.entity === 'pc' && o.name === name);

test('(1) Standardware: der Enginepreis bindet, der erzählte Preis wird korrigiert; kaufen nur mit gedeckter Zustimmung (GPT-W-02)', () => {
    const w = offered([L('staff', 30, '30 gold', 1, { equipment: true, base: 'staff', quality: 'common' })], 'Tam lifts a plain staff. "30 gold."');
    const o = tamOffer(w.state);
    assert.ok(o.lines[0].price_gold > 30, `engine price, not the narrated 30 (${o.lines[0].price_gold})`);
    // Handel Stufe 1.2 (Fachplan Handel 11 §7.2): „PRICE CONFIRMED“ entfällt, das Preisschild nennt Engine-Preis und Erzählung
    assert.match(w.system.join('\n'), /^CONFIRMED PRICE — .*staff · \d+ Gold \(quoted 30 gold, confirmed price applies\)$/m);
    const price = o.lines[0].price_gold;
    // his consent to the narrated 30 is no consent to the engine price
    const cheap = accept(w.state, o, 'I buy the staff for 30 gold.', { agreed_gold: 30, price_evidence: { basis: 'total', quote: '30 gold' } });
    // Handel Stufe 3: seine 30 passen nicht zum Engine-Preis: Z6, ein Preisschild, nichts bezahlt
    assert.deepEqual([status(cheap), paid(cheap)], [['pending'], []]);
    // Handel Stufe 3 (Fachplan 11 §3.2 Z2/Z3): nach dem korrigierten erzählten Preis bucht seine Zusage nicht sofort; sie
    // bekommt das Preisschild zum Engine-Preis, der Knopf (#pay) buys genau diesen
    const plain = accept(w.state, o, 'I buy the staff.');
    assert.deepEqual([status(plain), paid(plain)], [['pending'], []]);
    assert.ok(plain.state.decisions.some((d) => d.kind === 'payment' && d.state === 'needs_confirmation' && d.amount_gold === price));
    // a limit below the engine price stops it
    const limited = turn(next(clone(w.state)), 'I buy the staff if it is at most 30 gold.', [{ seq: 1, type: 'buy', what: o.lines[0].what, from: TAM, qty: null, max_gold: 30, any_price: false, price_evidence: { basis: 'total', quote: 'at most 30 gold' }, quote: 'I buy the staff if it is at most 30 gold.' }]);
    assert.deepEqual(paid(limited), []);
});

test('(2) Kreative Ware: frei erzählt, einmal gespeichert, zum gespeicherten Preis gekauft; Werte unabhängig vom Preis (GPT-W-01)', () => {
    const w = offered([L('carved bone flute', 7, '7 gold')], 'Tam turns a carved bone flute in his fingers. "7 gold, and it plays true."');
    const o = tamOffer(w.state);
    assert.deepEqual([o.lines[0].what, o.lines[0].price_gold], ['carved bone flute', 7]);
    const r = accept(w.state, o, 'I buy the flute.');
    assert.deepEqual(paid(r), [-7]);
    assert.equal(pcHolds(r.state, 'carved bone flute').length, 1);
    // the same piece at a far higher or lower price: the same values, none from the price (a restorative by its
    // effect; equipment with a creative look by its engine profile)
    const item = (l, price) => {
        const x = offered([{ ...l, price_gold: price, said: `${price} gold`, pricing: { basis: 'total', quote: `${price} gold` } }], `Tam sets it down. "${price} gold."`);
        const line = tamOffer(x.state)?.lines[0];
        assert.ok(line, x.system.join(' '));
        return { what: line.what, profile: line.profile ?? null };
    };
    const tonic = L('bitter herbal tonic', 0, '', 1, { effect: 'heal' });
    const knife = L('star-iron hunting knife', 0, '', 1, { equipment: true, base: 'dagger', quality: 'fine' });
    for (const l of [tonic, knife]) assert.deepEqual(item(l, 900), item(l, 9), l.what);
    assert.ok(item(tonic, 9).profile, 'the tonic is a restorative by its effect');
});

test('(3) HUD und Freitext buchen dasselbe Angebot gleich', () => {
    const w = offered([L('loaf of bread', 8, '8 gold for the four', 4)], 'Tam stacks four loaves. "8 gold for the four."');
    const o = tamOffer(w.state);
    const text = turn(next(clone(w.state)), 'I buy two loaves.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: 2, quote: 'I buy two loaves.' }]);
    const panel = hud(w.state, o, [{ id: 'l1', units: 2 }]);
    assert.ok(panel.draft.ok, panel.draft.reason);
    assert.deepEqual(paid(panel), paid(text));
    assert.deepEqual(paid(text), [-4]);
    assert.deepEqual([text.state.offers[o.id].lines[0].sold, panel.state.offers[o.id].lines[0].sold], [2, 2]);
});

test('(4) Kombination und Mengen: zwei Positionen eines Angebots, jede in ihrer Menge; nie mehr als der Vorrat', () => {
    const w = offered([L('loaf of bread', 8, '8 gold for the four', 4), L('round of cheese', 5, '5 gold')], 'Tam: "8 gold for the four loaves, 5 gold the cheese."');
    const o = tamOffer(w.state);
    const both = turn(next(clone(w.state)), 'I buy two loaves and the cheese.', [
        { seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: 2, quote: 'I buy two loaves' },
        { seq: 2, type: 'offer.accept', offer: o.id, lines: ['l2'], qty: null, quote: 'and the cheese' }]);
    // Handel Stufe 3: ein Korb je Gegenüber, eine Münzbewegung (wie die HUD-Auswahl)
    assert.deepEqual(paid(both), [-9]);
    const panel = hud(w.state, o, [{ id: 'l1', units: 2 }, { id: 'l2', units: 1 }]);
    assert.deepEqual(paid(panel), [-9]);
    // more than the lot: nothing, no silent part purchase
    const over = turn(next(clone(w.state)), 'I buy six loaves.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: 6, quote: 'I buy six loaves.' }]);
    assert.deepEqual([status(over), paid(over)], [['refused'], []]);
});

test('(5) Feilschen: ein gesenkter Preis derselben Begegnung ersetzt die Position; der alte bleibt nicht kaufbar', () => {
    const w = offered([L('wool cloak', 10, '10 gold')], 'Tam holds up a wool cloak. "10 gold."');
    const o = tamOffer(w.state);
    const haggled = world(next(clone(w.state)), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('wool cloak', 8, '8 gold')] }], 'Tam sighs. "8 gold, then, and not a coin less."');
    const n = tamOffer(haggled.state);
    assert.notEqual(n.id, o.id);
    assert.equal(n.lines[0].price_gold, 8);
    assert.deepEqual(paid(accept(haggled.state, n, 'Deal, 8 gold.', { agreed_gold: 8, price_evidence: { basis: 'total', quote: '8 gold' } })), [-8]);
    // Stufe 3: die Annahme des ersetzten Angebots ist eine Anfrage ohne vereinbarten Preis; gezahlt wird nichts
    const old = accept(haggled.state, o, 'I take the cloak.');
    assert.deepEqual([status(old), paid(old)], [['pending'], []], 'the old price is no longer on offer');
    assert.equal(old.ctx.resolutions[0].reason, 'no_price');
});

test('(6) Preisgrenze und Guthaben: über der Grenze oder ohne Deckung wird nichts gebucht', () => {
    const w = offered([L('wool cloak', 10, '10 gold')], 'Tam holds up a wool cloak. "10 gold."', 6);
    const o = tamOffer(w.state);
    const poor = accept(w.state, o, 'I buy the cloak.');
    assert.deepEqual([status(poor), paid(poor)], [['refused'], []]);
    assert.equal(poor.ctx.resolutions[0].reason, 'purse');
    assert.equal(hud(w.state, o, [{ id: 'l1', units: 1 }]).draft.ok, false);
    const rich = offered([L('wool cloak', 10, '10 gold')], 'Tam holds up a wool cloak. "10 gold."');
    const limited = accept(rich.state, tamOffer(rich.state), 'I take the cloak if it is at most 8 gold.', { max_gold: 8, price_evidence: { basis: 'total', quote: 'at most 8 gold' } });
    assert.deepEqual(paid(limited), []);
});

test('(7) Dienste: dieselbe HUD-Auswahl wie Waren; Zahlung bucht die Leistung, nicht ihre Erbringung', () => {
    const w = offered([S('guiding him to the old mill', 5, '5 gold and I take you to the old mill')], 'Tam shoulders his coat. "5 gold and I take you to the old mill."');
    const o = tamOffer(w.state);
    assert.equal(offerRows(w.state, o).rows.length, 1, 'until 1D: services were left to the chat (only lodging and meals were selectable)');
    const panel = hud(w.state, o, [{ id: 'l1', units: 1 }]);
    assert.ok(panel.draft.ok, panel.draft.reason);
    assert.deepEqual(paid(panel), [-5]);
    const granted = panel.events.filter((e) => e.t === 'service.granted').map((e) => [e.d.service, e.d.by]);
    assert.deepEqual(granted, [['other', TAM]]);
    // paid guidance is no arrival
    assert.equal(panel.state.scene.at, w.state.scene.at);
    assert.ok(!panel.events.some((e) => /^scene\.(moved|entered)$/.test(e.t)));
    // free text books the same
    const text = accept(w.state, o, 'I hire you to guide me to the old mill.');
    assert.deepEqual(paid(text), [-5]);
    // the narrator and the planner know it is paid and still owed (until 1D PAID HERE named a bed only)
    assert.match(buildContext(text.state, content, { input: 'Lead the way.', outcome: { c: true } }).text, /PAID HERE \(booked by the engine\): guiding him to the old mill, 5 gold to [^.]*\(the service itself is still owed\)/);
    assert.equal(paidHereTexts(text.state, content).length, 1);
});

test('(8) Doppelzahlung: eine bezahlte Leistung wird nicht noch einmal abgebucht; eine neu gewählte bleibt möglich', () => {
    const w = offered([S('guiding him to the old mill', 5, '5 gold and I take you to the old mill')], 'Tam shoulders his coat. "5 gold and I take you to the old mill."');
    const o = tamOffer(w.state);
    const bought = accept(w.state, o, 'I hire you to guide me to the old mill.').state;
    // the story names the paid service again (the guide repeats his terms): not a new purchase of it
    const again = world(next(clone(bought)), [{ seq: 1, type: 'offer', seller: TAM, lines: [S('guiding him to the old mill', 5, '5 gold and I take you to the old mill')] }], 'Tam nods. "5 gold and I take you to the old mill, as agreed."');
    const repeat = turn(next(clone(again.state)), 'I hand Tam the 5 gold for guiding me to the old mill.', [{ seq: 1, type: 'pay', to: TAM, amount_gold: 5, for: 'guiding him to the old mill', money: { quote: 'the 5 gold' }, quote: 'I hand Tam the 5 gold for guiding me to the old mill.' }]);
    assert.deepEqual(paid(repeat), [], 'paid once');
    // Handel Stufe 3: pay mit Zweck ist eine Karte; nichts wird von selbst ein zweites Mal abgebucht (der Wortabgleich
    // "paid already" mit der bezahlten Leistung entfällt)
    assert.notEqual(repeat.ctx.resolutions[0].status, 'resolved');
    // a newly chosen, different service of his stays a purchase
    const more = world(next(clone(bought)), [{ seq: 1, type: 'offer', seller: TAM, lines: [S('carrying his pack to the mill', 3, '3 gold more and I carry your pack')] }], 'Tam: "3 gold more and I carry your pack."');
    assert.deepEqual(paid(accept(more.state, tamOffer(more.state), 'Fine, carry my pack too.')), [-3]);
});

test('(9) Fold: Angebot, Teilkauf und Leistung stehen nach erneutem Anwenden derselben Ereignisse gleich', () => {
    const w = offered([L('loaf of bread', 8, '8 gold for the four', 4), S('guiding him to the old mill', 5, '5 gold and I take you')], 'Tam: "8 gold for the four loaves, and 5 gold and I take you to the mill."');
    const o = tamOffer(w.state);
    const r = turn(next(clone(w.state)), 'I buy two loaves and hire you as guide.', [
        { seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: 2, quote: 'I buy two loaves' },
        { seq: 2, type: 'offer.accept', offer: o.id, lines: ['l2'], qty: null, quote: 'and hire you as guide' }]);
    const again = next(clone(w.state));
    for (const e of r.events) applyEvent(again, e);
    for (const k of ['offers', 'services', 'objects']) assert.deepEqual(again[k], r.state[k], k);
    assert.equal(again.entities.pc.sheet.gold, r.state.entities.pc.sheet.gold);
});

test('(10) Werte bleiben bei Rabatt, Wiederverkauf und Geschenk (GPT-W-01)', () => {
    const bought = (l, price, quote) => {
        const w = offered([{ ...l, price_gold: price, said: `${price} gold`, pricing: { basis: 'total', quote: `${price} gold` } }], `Tam sets it down. "${price} gold."`, 2000);
        const before = new Set(Object.keys(w.state.objects));
        // Handel Stufe 3: seine Worte nennen den Engine-Preis (der Katalogwert, nicht der erzählte), sonst Preisschild
        const offer = tamOffer(w.state);
        const r = accept(w.state, offer, `${quote.replace(/\.$/, '')} for ${offer.lines[0].price_gold} gold.`);
        const [o] = Object.values(r.state.objects).filter((x) => !before.has(x.id));
        assert.ok(o && o.holder?.entity === 'pc' && o.profile, quote);
        return { s: r.state, o };
    };
    const tonic = L('bitter herbal tonic', 0, '', 1, { effect: 'heal' });
    const cheap = bought(tonic, 9, 'I buy the tonic.'), dear = bought(tonic, 900, 'I buy the tonic.');
    assert.deepEqual(cheap.o.profile, dear.o.profile, 'a bargain lowers no value, a dear price adds none');
    // resale far above what it cost: the sale moves the thing with its values
    const s = next(clone(cheap.s));
    applyEvent(s, { t: 'offer.created', d: { offer: { id: 'offer.arch1.bid', seller: TAM, at: s.scene.at, status: 'open', canon: false, bid: true, turn: s.turn, price_gold: 300, terms: 'firm',
        lines: [{ id: 'l1', what: cheap.o.name, kind: 'goods', object: cheap.o.id, qty: 1, price_gold: 300 }] } } });
    const sold = turn(s, 'Deal, the tonic is yours.', [{ seq: 1, type: 'offer.accept', offer: 'offer.arch1.bid', lines: ['l1'], qty: null, quote: 'Deal, the tonic is yours.' }]);
    assert.deepEqual(paid(sold), [300]);
    assert.equal(sold.state.objects[cheap.o.id].holder.entity, TAM);
    assert.deepEqual(sold.state.objects[cheap.o.id].profile, dear.o.profile);
    // a gift: the knife keeps its engine profile in the new hands
    const knife = bought(L('star-iron hunting knife', 0, '', 1, { equipment: true, base: 'dagger', quality: 'fine' }), 9, 'I buy the knife.');
    const given = turn(next(clone(knife.s)), 'I give Tam the knife as a gift.', [{ seq: 1, type: 'give', object: knife.o.id, to: TAM, quote: 'I give Tam the knife as a gift.' }]);
    assert.deepEqual([status(given), paid(given)], [['resolved'], []]);
    assert.equal(given.state.objects[knife.o.id].holder.entity, TAM);
    assert.deepEqual(given.state.objects[knife.o.id].profile, knife.o.profile);
});
