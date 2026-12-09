// Architekturtransformation Paket 4 (Fachplan §13.2.3, GPT-W-01; Korpus P1-kauf-erzaehlt, P1-zahlung-vorzeitig,
// W-zeit-schlaf-zimmer): Handel und Leistung – was eine Buchung ist, was erst die Welt erbringt.
//   (4) Kreative Ausrüstung ohne GEAR-MARKET-Basis und -Qualität: das Standardprofil ihrer Kategorie (Basis der
//       Kategorie, Standardqualität des Marktrangs), mit der Angebotszeile gespeichert; Werte unabhängig vom Preis
//       (Rabatt, Feilschen, Wiederverkauf, Geschenk ändern nichts; höherer Preis und "magische" Worte geben nichts).
//   (5) Kreative Dienste: die Zahlung bucht den Anspruch (geschuldet), die Erbringung ist eine eigene Weltfolge (übergeben,
//       hingebracht, Versprechen gehalten), die ihn als erbracht markiert; ein erbrachter oder noch geschuldeter Anspruch
//       wird ohne neue Wahl des Spielers nie erneut gebucht.
//   (6) Eine Antwort, die einen gebuchten Kauf anders erzählt: die Buchung bleibt; Weltdiagnose trade_contradiction und
//       Systemzeile "PURCHASE AS BOOKED — …; swipe to retell".
//   (7) Bedingte Zahlung und Schlaf in einer Nachricht, in beiden Reihenfolgen: gebucht → der Schlaf läuft im Zimmer;
//       bedingt → einmal NOT DONE, dann die nächste Wahl des Spielers; ein schon gebuchtes Zimmer wartet nie von Zug zu Zug.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from '../../src/v4/world.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog, paidHereTexts } from '../../src/v4/catalog.js';
import { gearOfferProfile } from '../../src/v4/items.js';
import { paidServices, claimsGiven } from '../../src/v4/trade.js';
import { campaign, say, walk, outcomeOf } from './patch8_lib.js';

const content = await loadProductContent();
const clone = structuredClone;
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const T50 = R[99];
const TAM = T50.commands[0].to;
const hall = (coin = 200) => { const s = clone(T50.state); s.entities.pc.sheet.gold = coin; return s; };
const next = (s) => { s.turn += 1; return s; };
const world = (s, deltas, prose, planned = [], msg = 700) => applyWorld(clone(s), content, { scene: 'here', expected: {}, deltas }, { msg, prose, planned });
function turn(s, message, commands, msg = 600) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text: message });
    s.last = { ...(s.last || {}), input: message, outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true } };
    return { events, ctx, state: s, commands: g.kept };
}
const paid = (r) => r.events.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').map((e) => e.d.delta);
const status = (r) => r.ctx.resolutions.map((x) => x.status);
const L = (what, price_gold, said, qty = 1, more = {}) => ({ what, kind: 'goods', service: null, qty, price_gold, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said }, ...more });
const S = (what, price_gold, said, service = 'other') => L(what, price_gold, said, 1, { kind: 'service', service });
const tamOffer = (s) => Object.values(s.offers).filter((o) => o.status === 'open' && o.seller === TAM && !o.bid).at(-1);
const offered = (lines, prose, coin = 200) => world(next(hall(coin)), [{ seq: 1, type: 'offer', seller: TAM, lines }], prose);
const accept = (s, o, quote, more = {}) => turn(next(clone(s)), quote, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: [o.lines[0].id], qty: null, quote, ...more }]);
const NEW = (seq, name, holder, qty = 1) => ({ seq, type: 'object.new', name, kind: 'item', qty, unit: null, holder });
const TO_PC = (seq, name, qty = 1) => ({ seq, type: 'object.move', object: { new: name }, qty, to: 'pc' });
const fulfilled = (w) => w.events.filter((e) => e.t === 'service.fulfilled').map((e) => e.d);

// ------------------------------------------------------------------------------------------------ (4) creative equipment
/** A creative weapon line (no base, no quality) Tam offers at `price`; the stored line and the object bought from it. */
function creativeWeapon(what, price) {
    const w = offered([L(what, price, `${price} gold`, 1, { equipment: true })], `Tam sets a weapon down. "${price} gold."`, 2000);
    const o = tamOffer(w.state);
    assert.ok(o, `${what}: ${w.system.join(' ')} ${JSON.stringify(w.rejected.map((x) => x.why))}`);
    const before = new Set(Object.keys(w.state.objects));
    const r = accept(w.state, o, 'I buy it.');
    const [obj] = Object.values(r.state.objects).filter((x) => !before.has(x.id));
    return { w, line: o.lines[0], r, obj };
}

test('(4) kreative Waffe ohne Basis und Qualität: Standardprofil ihrer Kategorie, mit der Zeile gespeichert, zum erzählten Preis gekauft', () => {
    const { w, line, r, obj } = creativeWeapon('wolf-hilt sabre', 40);
    // until Arch-P4 refused as gear_offer ("regular equipment requires a supported base and quality")
    assert.deepEqual(w.rejected.map((x) => x.rule), []);
    // its own base word of the category (sabre), the standard quality of the market's rank F (common)
    assert.deepEqual(line.profile, gearOfferProfile(content, { what: 'wolf-hilt sabre', base: 'sabre', quality: 'common' }));
    assert.deepEqual([line.profile.rank, line.profile.quality, line.profile.slot], ['F', 'common', 'weapon']);
    // the narrated price stands (no engine price, no correction, no minimum); the values are the profile's
    assert.equal(line.price_gold, 40);
    assert.doesNotMatch(w.system.join('\n'), /PRICE CONFIRMED/);
    assert.deepEqual(paid(r), [-40]);
    assert.equal(obj.holder.entity, 'pc');
    assert.deepEqual(obj.profile, line.profile, 'the bought thing carries the stored profile');
    // a GEAR MARKET line keeps its engine price and its own quality
    const market = offered([L('sabre', 40, '40 gold', 1, { equipment: true, base: 'sword', quality: 'fine' })], 'Tam sets a sabre down. "40 gold."');
    assert.equal(tamOffer(market.state).lines[0].profile.quality, 'fine');
    // a mix of two categories, or no category, stays refused; so does a base or quality given and not supported (d133)
    for (const [what, more] of [['a sword and a shield', {}], ['moonshell battle suit', {}], ['fine sword', { quality: 'fine' }], ['fine sword', { base: 'made_up' }]]) {
        const x = offered([L(what, 60, '60 gold', 1, { equipment: true, ...more })], 'Tam sets it down. "60 gold."');
        assert.deepEqual(x.rejected.map((y) => y.rule), ['gear_offer'], what);
    }
});

test('(4) Werte unabhängig vom Preis: halber Preis, Wiederverkauf, Geschenk ändern nichts; höherer Preis und Zauberworte geben nichts', () => {
    const plain = creativeWeapon('wolf-hilt sabre', 40);
    const cheap = creativeWeapon('wolf-hilt sabre', 20);
    const magic = creativeWeapon('enchanted wolf-hilt sabre of the old kings that burns with holy fire', 400);
    assert.deepEqual(cheap.obj.profile, plain.obj.profile, 'half the price lowers no value');
    assert.deepEqual(magic.obj.profile, plain.obj.profile, 'a dear price and magic words add none');
    assert.deepEqual([paid(cheap.r), paid(magic.r)], [[-20], [-400]]);
    // quality words without a GEAR MARKET quality add nothing either
    assert.deepEqual(creativeWeapon('fine superior wolf-hilt sabre', 40).obj.profile, plain.obj.profile);
    // resale far above the price: the sale moves it with its values
    const s = next(clone(cheap.r.state));
    applyEvent(s, { t: 'offer.created', d: { offer: { id: 'offer.arch4.bid', seller: TAM, at: s.scene.at, status: 'open', canon: false, bid: true, turn: s.turn, price_gold: 300, terms: 'firm',
        lines: [{ id: 'l1', what: cheap.obj.name, kind: 'goods', object: cheap.obj.id, qty: 1, price_gold: 300 }] } } });
    const sold = turn(s, 'Deal, the sabre is yours.', [{ seq: 1, type: 'offer.accept', offer: 'offer.arch4.bid', lines: ['l1'], qty: null, quote: 'Deal, the sabre is yours.' }]);
    assert.deepEqual(paid(sold), [300]);
    assert.equal(sold.state.objects[cheap.obj.id].holder.entity, TAM);
    assert.deepEqual(sold.state.objects[cheap.obj.id].profile, plain.obj.profile);
    // a gift keeps it as it is
    const given = turn(next(clone(plain.r.state)), 'I give Tam the sabre as a gift.', [{ seq: 1, type: 'give', object: plain.obj.id, to: TAM, quote: 'I give Tam the sabre as a gift.' }]);
    assert.deepEqual([status(given), paid(given)], [['resolved'], []]);
    assert.deepEqual(given.state.objects[plain.obj.id].profile, plain.obj.profile);
});

// ------------------------------------------------------------------------------------------------ (5) creative services
/** Tam's made-to-measure service, paid: the state with the claim owed. */
function paidDagger() {
    const w = offered([S('forging a dagger with his crest', 6, '6 gold and I forge you a dagger with your crest')], 'Tam nods. "6 gold and I forge you a dagger with your crest."');
    const r = accept(w.state, tamOffer(w.state), 'I pay you to forge the dagger.');
    assert.deepEqual(paid(r), [-6]);
    return r.state;
}

test('(5) Zahlung bucht den Anspruch, nicht die Erbringung; die Übergabe in einer späteren Antwort erbringt ihn (Fold, PAID HERE)', () => {
    const s = paidDagger();
    assert.equal(paidServices(s, TAM).length, 1, 'owed');
    assert.ok(!Object.values(s.objects).some((o) => o.holder?.entity === 'pc' && /dagger/.test(o.name)), 'payment hands nothing over');
    assert.match(paidHereTexts(s, content).join('\n'), /forging a dagger with his crest/);
    // a reply that only talks of it gives nothing
    const talk = world(next(clone(s)), [], 'Tam pockets the coins. "Come back tomorrow."');
    assert.deepEqual(fulfilled(talk), []);
    assert.equal(paidServices(talk.state, TAM).length, 1);
    // the reply hands over the finished piece: given
    const d = world(next(clone(s)), [NEW(1, 'crested dagger', TAM), TO_PC(2, 'crested dagger')], 'Tam hands over the finished crested dagger.');
    assert.deepEqual(fulfilled(d), [{ offer: s.services.at(-1).offer, line: s.services.at(-1).line }]);
    assert.ok(d.system.some((x) => /^SERVICE GIVEN — forging a dagger with his crest \(Tam\): paid before, given now \(handed over\)/.test(x)), d.system.join('\n'));
    assert.equal(paidServices(d.state, TAM).length, 0);
    assert.doesNotMatch(paidHereTexts(d.state, content).join('\n'), /dagger/);
    // the fold: the same events on the state before give the same claim, given (save/reload)
    const f = next(clone(s));
    for (const e of d.events) applyEvent(f, e);
    assert.deepEqual(f.services.at(-1), d.state.services.at(-1));
    assert.equal(f.services.at(-1).fulfilled, true);
});

test('(5) Erbringung als Weltfolge: ein gehaltenes Versprechen, das Hinbringen an den Ort der Leistung', () => {
    const w = offered([S('guiding him to the old mill', 5, '5 gold and I take you to the old mill')], 'Tam shoulders his coat. "5 gold and I take you to the old mill."');
    const r = accept(w.state, tamOffer(w.state), 'I hire you to guide me to the old mill.');
    assert.equal(r.state.scene.at, w.state.scene.at, 'paid guidance is no arrival');
    const p = world(next(clone(r.state)), [{ seq: 1, type: 'thread', id: null, text: 'Tam promised to guide Alaric to the old mill', kind: 'promise', status: 'open', resolution: null, who: [TAM], recall_at: null, player_words: null }],
        'Tam pockets the coins. "I will take you to the old mill at dawn," he promises.');
    assert.deepEqual(fulfilled(p), [], 'a promise is no giving');
    const t = Object.values(p.state.threads).find((x) => x.text === 'Tam promised to guide Alaric to the old mill');
    const k = world(next(clone(p.state)), [{ seq: 1, type: 'thread', id: t.id, text: t.text, kind: 'promise', status: 'resolved', resolution: 'Tam guided Alaric to the old mill as promised', who: [TAM], recall_at: null, player_words: null }],
        'Tam leads you along the path to the old mill, as promised.');
    assert.equal(fulfilled(k).length, 1);
    assert.ok(k.system.some((x) => /^SERVICE GIVEN — guiding him to the old mill \(Tam\): .*\(kept as promised\)/.test(x)));
    // taken there: the reply brought him, Tam with him, to the place the service names
    const before = r.state;
    const after = clone(before);
    after.places['loc.arch4.old_mill'] = { id: 'loc.arch4.old_mill', name: 'the old mill', kind: 'site', parent: before.places[before.scene.at]?.parent ?? null };
    after.scene.at = 'loc.arch4.old_mill';
    after.scene.present = ['pc', TAM];
    const moved = [{ t: 'scene.moved', d: { at: 'loc.arch4.old_mill' } }];
    assert.deepEqual(claimsGiven(before, after, moved).map((x) => x.how), ['taken there']);
    assert.deepEqual(claimsGiven(before, after, []), [], 'no move of this reply: nothing given');
    after.scene.present = ['pc'];
    assert.deepEqual(claimsGiven(before, after, moved), [], 'without the guide: nothing given');
});

test('(5) ein geschuldeter oder erbrachter Anspruch wird ohne neue Wahl nie erneut gebucht; eine neue Wahl kauft neu', () => {
    const s = paidDagger();
    const coin = s.entities.pc.sheet.gold;
    // owed: told again, it is not offered or paid again
    const again = world(next(clone(s)), [{ seq: 1, type: 'offer', seller: TAM, lines: [S('forging a dagger with his crest', 6, '6 gold and I forge you a dagger with your crest')] }], 'Tam: "6 gold and I forge you a dagger with your crest."');
    assert.ok(again.system.some((x) => /^PAID ALREADY — forging a dagger with his crest/.test(x)), again.system.join('\n'));
    assert.equal(tamOffer(again.state), undefined);
    assert.equal(again.state.entities.pc.sheet.gold, coin);
    // given: the reply tells it again – an offer for his choice, nothing paid by the reply
    const d = world(next(clone(s)), [NEW(1, 'crested dagger', TAM), TO_PC(2, 'crested dagger')], 'Tam hands over the finished crested dagger.');
    const re = world(next(clone(d.state)), [{ seq: 1, type: 'offer', seller: TAM, lines: [S('forging a dagger with his crest', 6, '6 gold and I forge you a dagger with your crest')] }], 'Tam: "Another? 6 gold and I forge you a dagger with your crest."');
    assert.equal(re.state.entities.pc.sheet.gold, coin);
    assert.deepEqual(fulfilled(re), []);
    assert.equal(re.state.services.filter((x) => x.by === TAM).length, 1, 'no new claim without his choice');
    // his new choice books a new one, once
    const o = tamOffer(re.state);
    assert.ok(o, re.system.join('\n'));
    const buy = accept(re.state, o, 'Forge me another one.');
    assert.deepEqual(paid(buy), [-6]);
    assert.equal(paidServices(buy.state, TAM).length, 1);
});

// ------------------------------------------------------------------------------------------------ (6) told otherwise
const contradictions = (w) => w.system.filter((x) => x.startsWith('PURCHASE AS BOOKED —'));

test('(6) P1-kauf-erzaehlt: ein nicht gebuchter Kauf als Übergabe erzählt – die Buchung bleibt, Diagnose und Systemzeile', () => {
    const w = offered([L('dark loaf', 1, '1 gold')], 'Tam\'s stall holds one dark loaf. "1 gold."');
    const o = tamOffer(w.state);
    const r = accept(w.state, o, 'I take two loaves.', { qty: 2 });
    assert.deepEqual([status(r), paid(r)], [['refused'], []]);
    const coin = r.state.entities.pc.sheet.gold;
    const y = world(r.state, [NEW(1, 'dark loaf', 'pc')], 'Tam wraps the loaf and hands it over, taking a gold coin.', r.commands);
    assert.deepEqual(contradictions(y), ['PURCHASE AS BOOKED — the reply told dark loaf handed over; booked: no purchase of dark loaf. The booking stands; swipe to retell.']);
    assert.equal(y.moves?.trade_contradiction, 1);
    assert.equal(y.state.entities.pc.sheet.gold, coin, 'the booking stands');
    assert.ok(!Object.values(y.state.objects).some((x) => x.holder?.entity === 'pc' && x.name === 'dark loaf'));
});

test('(6) ein gebuchter Kauf mit anderer Menge oder anderem Preis erzählt: Buchung bleibt, Diagnose; dieselbe Übergabe ist keine', () => {
    const w = offered([L('iron arrows', 3, '3 gold', 3)], 'Tam shows the arrows. "Three iron arrows, 3 gold."');
    const r = accept(w.state, tamOffer(w.state), 'I buy the arrows.');
    assert.deepEqual(paid(r), [-3]);
    const coin = r.state.entities.pc.sheet.gold;
    const arrows = (s) => Object.values(s.objects).filter((x) => x.holder?.entity === 'pc' && /arrow/.test(x.name)).reduce((n, x) => n + (x.qty ?? 1), 0);
    // the same hand-over: the purchase itself, no diagnostic
    const same = world(r.state, [NEW(1, 'iron arrows', TAM, 3), TO_PC(2, 'iron arrows', 3)], 'He hands over the three arrows.', r.commands);
    assert.deepEqual([contradictions(same), same.moves?.trade_contradiction], [[], undefined]);
    assert.equal(arrows(same.state), 3);
    // one arrow handed over: told otherwise (what the story's own hand-over does is unchanged, .48)
    const one = world(r.state, [NEW(1, 'iron arrows', TAM, 1), TO_PC(2, 'iron arrows', 1)], 'He hands over an arrow.', r.commands);
    assert.deepEqual(contradictions(one), ['PURCHASE AS BOOKED — the reply told iron arrows handed over by Tam; booked: 3 iron arrows for 3 gold. The booking stands; swipe to retell.']);
    assert.equal(one.moves.trade_contradiction, 1);
    assert.equal(one.state.entities.pc.sheet.gold, coin);
    assert.ok(arrows(one.state) >= 3, 'the booked arrows stay his');
    // another price told for the bought arrows
    const dear = world(r.state, [{ seq: 1, type: 'offer', seller: TAM, lines: [L('iron arrows', 5, '5 gold', 3)] }], 'Tam: "That was 5 gold for the three iron arrows, friend."', r.commands);
    assert.deepEqual(contradictions(dear), ['PURCHASE AS BOOKED — the reply told 3 iron arrows for 5 gold; booked: 3 iron arrows for 3 gold. The booking stands; swipe to retell.']);
    assert.equal(dear.state.entities.pc.sheet.gold, coin);
    // a gift of something else is no contradiction
    const gift = world(r.state, [NEW(1, 'iron arrows', TAM, 3), TO_PC(2, 'iron arrows', 3), NEW(3, 'lucky charm', TAM), TO_PC(4, 'lucky charm')], 'He hands over the arrows and a lucky charm.', r.commands);
    assert.deepEqual(contradictions(gift), []);
});

// ------------------------------------------------------------------------------------------------ (7) pay and sleep
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const SLEEP = (more = {}) => ACT('sleep', { until: 'morning', quote: 'sleep until morning', ...more });
const KEEPER = { seq: 1, type: 'person.new', ref: 'keeper', name: null, role: 'innkeeper', desc: ['stout innkeeper'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const ROOM = (price_gold, seller = 'keeper', seq = 2, said = `${price_gold} gold a night`) => ({ seq, type: 'offer', seller, lines: [{ what: 'a room for the night', kind: 'service', service: 'lodging', qty: 1, price_gold, said }] });
async function atInn(price = 4) {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await walk(g, 'loc.alderwatch', { text: '*i walk into town to the inn*', at: { new: { name: 'The Dented Kettle', kind: 'site', parent: 'loc.alderwatch' } }, deltas: [KEEPER, ...(price === null ? [] : [ROOM(price)])],
        prose: price === null ? 'He goes.' : `He goes. "A room is ${price} gold a night," the innkeeper says.` });
    return g;
}
const coinOf = (g) => g.state().entities.pc.sheet.gold;
const nights = (g) => (g.state().services || []).filter((x) => x.service === 'lodging').length;
const steps = (g) => outcomeOf(g).resolutions.map((r) => [r.seq, r.type, r.status, r.reason ?? null]);
const roomOffer = (g) => Object.values(g.state().offers).find((o) => o.status === 'open' && o.lines.some((l) => l.service === 'lodging'));
const PAY_ROOM = (g, seq, quote) => ({ seq, type: 'offer.accept', offer: roomOffer(g).id, lines: ['l1'], qty: null, quote });
const IF_ROOM = (seq, quote) => ({ seq, type: 'buy', what: 'a room for the night', from: 'npc.keeper', qty: null, max_gold: 6, any_price: false, quote });

test('(7) Zimmer in diesem Zug gebucht: der Schlaf läuft im Zimmer, in beiden Reihenfolgen der Nachricht', async () => {
    for (const order of ['pay, then sleep', 'sleep, then pay']) {
        const g = await atInn(4);
        const coin = coinOf(g), minute = g.state().clock.minute;
        if (order === 'pay, then sleep') await say(g, 'I pay for the room and sleep until morning.', PAY_ROOM(g, 1, 'I pay for the room'), SLEEP({ seq: 2 }));
        else await say(g, 'I sleep until morning in the room; here are the 4 gold for it.', SLEEP({ seq: 1, quote: 'I sleep until morning in the room' }), PAY_ROOM(g, 2, 'here are the 4 gold for it'));
        const byStep = Object.fromEntries(steps(g).map((x) => [x[1], x.slice(2)]));
        assert.deepEqual(byStep, { 'offer.accept': ['resolved', null], activity: ['resolved', null] }, order);
        assert.equal(coinOf(g), coin - 4, order);
        assert.equal(nights(g), 1, order);
        assert.equal(g.state().lodging?.at, g.state().scene.at, `${order}: the night is his here (lodging status)`);
        assert.ok(g.state().clock.minute > minute + 600, `${order}: the night passes`);
    }
});

test('(7) Zahlung bleibt bedingt: der Schlaf einmal NOT DONE (beide Reihenfolgen), danach die nächste Wahl; ein gebuchtes Zimmer wartet nicht mehr', async () => {
    for (const order of ['pay, then sleep', 'sleep, then pay']) {
        const g = await atInn(null);
        const coin = coinOf(g), minute = g.state().clock.minute;
        if (order === 'pay, then sleep') await say(g, "I'll take a room if it's no more than 6 gold, then sleep till morning.", IF_ROOM(1, "I'll take a room if it's no more than 6 gold"), SLEEP({ seq: 2, quote: 'then sleep till morning' }));
        else await say(g, "I sleep till morning in a room; I'll take one if it's no more than 6 gold.", SLEEP({ seq: 1, quote: 'I sleep till morning in a room' }), IF_ROOM(2, "I'll take one if it's no more than 6 gold"));
        const byStep = Object.fromEntries(steps(g).map((x) => [x[1], x.slice(2)]));
        assert.deepEqual(byStep, { buy: ['conditional', null], activity: ['refused', 'room not booked'] }, order);
        assert.ok(outcomeOf(g).actions.some((x) => /NOT DONE — "[^"]+": he would sleep in the room or bed of step \d, and it is not his yet: its price is still to be named, nothing is paid for it yet\. He does not sleep in this reply/.test(x)), order);
        assert.equal(g.state().clock.minute, minute, `${order}: no night passes`);
        // the price named within his limit books the room after the reply, not the night (no silent sleep)
        await g.reply('"4 gold," the innkeeper says, and he counts it out.', { expected: {}, deltas: [ROOM(4, 'npc.keeper', 1, '4 gold')] });
        assert.equal(coinOf(g), coin - 4, order);
        assert.equal(nights(g), 1, order);
        assert.ok(g.state().clock.minute < minute + 600, `${order}: the night was not booked with it`);
        // W-zeit-schlaf-zimmer: his next message pays again (told again) and sleeps – the room is his: he sleeps, pays nothing more
        await say(g, 'I pay for the room and sleep until morning.', { seq: 1, type: 'pay', to: 'npc.keeper', amount_gold: null, for: 'the room', quote: 'I pay for the room' }, SLEEP({ seq: 2 }));
        assert.deepEqual(steps(g).find((x) => x[1] === 'activity').slice(2), ['resolved', null], `${order}: until Arch-P4 refused as 'room not booked' turn after turn`);
        assert.equal(coinOf(g), coin - 4, `${order}: no second payment`);
        assert.ok(g.state().clock.minute > minute + 600, `${order}: the night passes`);
    }
});
