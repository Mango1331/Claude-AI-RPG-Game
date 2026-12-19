// Handel Stufe 2 (Fachplan Handel 11 §7.3, §9.1; HF1 c, HF3-A): Richtpreise als Daten (content/prices.json). Ein Dienst
// der typisierten Dienstart (meal, lodging, …) oder eine Tabellenware mit genauem Katalognamen hat ihren Richtpreis als
// Engine-Preis (src table): ein erzählter anderer Betrag ist told, das Preisschild sagt es, eine Zusage darauf bucht nicht
// (Z3), sein Knopf bucht zum Richtpreis. L77 in der guten Fassung: die erzählte Mahlzeit mit Preis wird eine Zeile und im
// Folgezug gekauft. priceOf mit Effekthaken und Faktoren (neutral, solange die Daten nichts setzen). Ohne Freigabe der
// Werte (approved) bleibt die Stufe aus: dann gilt wie bisher der erfasste Preis.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { buildContext } from '../../src/context.js';
import { gearOfferProfile, gearRetailPrice, itemProfile, priceOf, tableKey } from '../../src/v4/items.js';
import { counterOffers } from '../../src/trade_input.js';
import { campaign, say, walk, outcomeOf } from './patch8_lib.js';
import { shopChat, party, expectedCounterPrices } from './counter_fixture.js';

const product = await loadProductContent();
const {potions:[hp],F:[,,fine],forge:swordPrices,doubled}=expectedCounterPrices(product);
// the proposal values as the user's review would release them (HF3-A); the shipped file waits for that release
const content = { ...product, prices: { ...product.prices, approved: true } };
const coin = (g) => g.state().entities.pc.sheet.gold;
const idOf = (g, name) => Object.keys(g.state().entities).find((id) => g.state().entities[id].name === name);
const openLines = (g, seller) => Object.values(g.state().offers).filter((o) => o.status === 'open' && !o.bid && o.seller === seller)
    .flatMap((o) => o.lines.map((l) => ({ offer: o.id, ...l })));
const steps = (g) => (outcomeOf(g)?.actions || []).join('\n');
const system = (g) => rec(g.chat.findLast((m) => !m.is_user && !m.is_system))?.system || [];
const meals = (g) => g.state().services?.filter((x) => x.service === 'meal') || [];
const MEAL = content.prices.services.meal.gold;
function reloaded(g, c = content) {
    const again = foldChat(structuredClone(g.chat)).state;
    assert.deepEqual(again, g.state());
    assert.deepEqual(validateState(again, c), []);
}
const WREN = { seq: 1, type: 'person.new', ref: 'wren', name: 'Wren', role: 'innkeeper', desc: ['wiry innkeeper'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const SUPPER = (price_gold, said) => ({ what: 'supper of mutton and barley', kind: 'service', service: 'meal', qty: 1, price_gold, said, effect: null, teaches: null, equipment: false,
    phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });

/** Alaric at the Hearthstone; Wren names supper at `gold`. */
async function inn(gold, c = content) {
    const g = await campaign(c, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const said = `${['', 'one', 'two', 'three', 'four', 'five'][gold]} gold for supper`;
    await walk(g, 'loc.alderwatch', { text: '*i head to a busy inn for supper*', at: { new: { name: 'The Hearthstone', kind: 'site', parent: 'loc.alderwatch' } },
        deltas: [WREN, { seq: 2, type: 'offer', seller: 'wren', lines: [SUPPER(gold, said)] }],
        prose: `He goes in. Wren wipes the counter. "Mutton and barley tonight, ${said}."` });
    const wren = idOf(g, 'Wren');
    return { g, wren, line: openLines(g, wren)[0] };
}

test('Handel 2 / L77: the narrated supper becomes the table line at the guide price; the other told amount shows the price tag', async () => {
    const { g, wren, line } = await inn(2);
    assert.deepEqual([line.key, line.src, line.price_gold], ['service:meal', 'table', MEAL]);
    const told = g.state().last.rejected.filter((r) => r.rule === 'price_told');
    assert.deepEqual(told.map((r) => [r.item.seller, r.item.key, r.item.told_gold, r.item.price_gold]), [[wren, 'service:meal', 2, MEAL]]);
    assert.ok(system(g).some((x) => x === `CONFIRMED PRICE — Wren · supper of mutton and barley · ${MEAL} Gold (quoted 2 gold, confirmed price applies)`), JSON.stringify(system(g)));
    // the narrator in focus names the fixed price (HF2-A): the table line is the engine's
    const text = buildContext(g.state(), content, { input: 'I ask about supper.', outcome: { c: true, auth: { trade: [wren] } }, budget: 8000 }).text;
    // (the served meal's "left" count is an old display matter of trade.js leftText, unchanged here)
    assert.match(text, /SERVICES OFFERED: supper of mutton and barley · [^\n]*gold for them \(engine price, fixed\) — offered by Wren/);
    assert.match(text, /PRICES — the prices in TRADE HERE NOW are the engine's fixed prices/);
    reloaded(g);
});

test('Handel 2 / L77, Z3: "I take the supper" after that reply buys nothing yet (price tag with its button); #pay books once at the guide price', async () => {
    const { g, line } = await inn(2);
    const before = coin(g);
    await say(g, 'I take the supper.', { type: 'offer.accept', offer: line.offer, lines: [line.id], qty: null, quote: 'I take the supper.' });
    assert.match(steps(g), /NOT TRADED YET — the last reply named 2 gold for supper of mutton and barley/);
    assert.equal(coin(g), before);
    const card = g.state().decisions.find((d) => d.kind === 'payment' && d.route === 'offer' && d.status !== 'closed');
    assert.equal(card?.amount_gold, MEAL);
    await g.reply('Wren waits with the bowl.', { expected: { 1: {} }, deltas: [] });
    await say(g, `#pay ${card.id}`);
    assert.equal(coin(g), before - MEAL);
    assert.equal(meals(g).length, 1, 'the meal is his once');
    await say(g, `#pay ${card.id}`);
    assert.equal(coin(g), before - MEAL, 'the button books once');
    reloaded(g);
});

test('Handel 2 / L77 (good version): the reply names the guide price; his acceptance in the next turn books it at once', async () => {
    const { g, line } = await inn(MEAL);
    assert.deepEqual([line.key, line.src, line.price_gold], ['service:meal', 'table', MEAL]);
    assert.deepEqual(g.state().last.rejected.filter((r) => r.rule === 'price_told'), [], 'nothing told: the story named the price');
    assert.ok(!system(g).some((x) => x.startsWith('CONFIRMED PRICE')));
    const before = coin(g);
    await say(g, 'I take the supper.', { type: 'offer.accept', offer: line.offer, lines: [line.id], qty: null, quote: 'I take the supper.' });
    assert.equal(coin(g), before - MEAL, steps(g));
    assert.equal(meals(g).length, 1);
    reloaded(g);
});

test('Handel 2 / HF2-A: a later reply naming supper at another price makes no second line; its amount is only told', async () => {
    const { g, wren, line } = await inn(MEAL);
    await say(g, 'Two gold, surely?');
    await g.reply('Wren laughs. "Two gold for supper, then."', { expected: { 1: {} },
        deltas: [{ seq: 1, type: 'offer', seller: wren, lines: [SUPPER(2, 'Two gold for supper')] }] });
    assert.deepEqual(openLines(g, wren).map((l) => [l.offer, l.id, l.key, l.price_gold]), [[line.offer, line.id, 'service:meal', MEAL]]);
    assert.deepEqual(g.state().last.rejected.filter((r) => r.rule === 'price_told').map((r) => [r.item.offer, r.item.line, r.item.told_gold]), [[line.offer, line.id, 2]]);
    reloaded(g);
});

// Nutzerentscheidung 17.12.2026: the eleven values are released; the Rückbau (approved false) still switches the table off
test('Handel 2 / §7.3 Rückbau: without released values the table is not read; the captured price stands as before', async () => {
    assert.equal(product.prices.approved, true, 'the shipped values are released');
    const off = { ...product, prices: { ...product.prices, approved: false } };
    const { g, line } = await inn(2, off);
    assert.deepEqual([line.key ?? null, line.src ?? null, line.price_gold], [null, null, 2]);
    assert.equal(tableKey(off, { what: 'Torch', kind: 'goods' }), null);
    assert.equal(priceOf(off, 'service:meal'), null);
    reloaded(g, off);
});

test('Handel 2: table keys come only from typed data – the service kind, or a supply by its exact catalog name', () => {
    assert.equal(tableKey(content, { what: 'a hot bath', kind: 'service', service: 'bath' }), 'service:bath');
    assert.equal(tableKey(content, { what: 'tutoring', kind: 'service', service: 'training' }), null, 'no row: captured');
    assert.equal(tableKey(content, { what: 'mending his cloak', kind: 'service', service: 'other' }), null);
    assert.equal(tableKey(content, { what: 'Torches', kind: 'goods' }), 'goods:torch');
    assert.equal(tableKey(content, { what: 'lamp oil', kind: 'goods' }), 'goods:lamp_oil');
    assert.equal(tableKey(content, { what: 'a coil of hemp rope', kind: 'goods' }), null, 'no word reading: not the catalog name');
    assert.equal(tableKey(content, { what: 'Torch', kind: 'goods', profile: { kind: 'item' } }), null, 'a profile keeps its own key');
    assert.equal(priceOf(content, 'goods:torch'), content.prices.goods.torch.gold);
});

test('Handel 2 / §6: priceOf is the one engine price – neutral factors preserve the active schedule; effect, trade and region hooks are data', () => {
    const gear = gearOfferProfile(content, { base: 'dagger', quality: 'fine' });
    const potion = itemProfile(content, { name: 'Healing Potion' });
    assert.equal(gearRetailPrice(content,gear),140);
    assert.equal(potion.value_gold,24);
    assert.equal(priceOf(content,gear),fine);
    assert.equal(priceOf(content,potion),hp);
    assert.equal(priceOf(content, { kind: 'attack', power: 3 }), null, 'no engine price: the captured one stands');
    const set = (factors) => ({ ...content, prices: { ...content.prices, factors: { ...content.prices.factors, ...factors } } });
    assert.equal(priceOf(set({ effects: { [potion.effect]: 0.5 } }), potion), Math.round(hp * 1.5), 'effect surcharge (ENT-495/496)');
    assert.equal(priceOf(set({ trade: { herbs: 2 } }), potion, { trade: 'herbs' }), hp * 2);
    assert.equal(priceOf(set({ trade: { herbs: 2 } }), potion, { trade: 'smith' }), hp);
    assert.equal(priceOf(set({ region: { city: 1.5 } }), 'service:meal', { region: 'city' }), Math.round(MEAL * 1.5));
});

test('Handel 2 / §6 Sonderzeile special: the city master\'s single piece has its fixed profile, its key, the engine price and stock 1', () => {
    const state = foldChat(shopChat(content, 'master smith')).state;
    const place = state.places[state.scene.at];
    place.parent = 'town';
    state.places.town = { id: 'town', kind: 'settlement', sub: 'city' };
    const special = counterOffers(state, content, party).find((o) => o.id.includes('.special.'));
    const l = special?.lines[0];
    assert.ok(l, 'a city master shows one better piece');
    assert.deepEqual([l.profile.rank, l.src, l.stock, l.price_gold], ['E', 'engine', 1, priceOf(content, l.profile)]);
    assert.match(l.key, /^gear:.*:e:fine$/);
});

// GPT-HU-04 (Auftrag 15): alle elf Tabellenzeilen im Singular und regelmäßigen Plural; die Dienste über ihre typisierte Art
test('GPT-HU-04: every table row keys in the singular and in its regular plural (Rope/Ropes, Torch/Torches); no other word reading', () => {
    for (const [id, row] of Object.entries(content.prices.goods)) {
        const many = /(?:s|sh|ch|x|z)$/i.test(row.name) ? `${row.name}es` : /s$/i.test(row.name) ? row.name.replace(/s$/i, '') : `${row.name}s`;
        assert.equal(tableKey(content, { what: row.name, kind: 'goods' }), `goods:${id}`, row.name);
        assert.equal(tableKey(content, { what: many, kind: 'goods' }), `goods:${id}`, many);
        assert.equal(tableKey(content, { what: row.name.toLowerCase(), kind: 'goods' }), `goods:${id}`);
    }
    for (const id of Object.keys(content.prices.services)) assert.equal(tableKey(content, { what: 'whatever the reply calls it', kind: 'service', service: id }), `service:${id}`);
    assert.equal(Object.keys(content.prices.goods).length + Object.keys(content.prices.services).length, 12, 'the eleven rows of Auftrag 15 and the arrows of .317');
    assert.equal(tableKey(content, { what: 'Ropers', kind: 'goods' }), null, 'no stem reading');
    assert.equal(tableKey(content, { what: 'Rop', kind: 'goods' }), null);
});

test('GPT-HU-04: with a trade factor the smith\'s F shelf (counter), a captured line of his and priceOf name the same price (one market reading)', async () => {
    const set = { ...content, prices: { ...content.prices, factors: { ...content.prices.factors, trade: { smith: 2 } } } };
    const forge = async (c) => {
        const g = await campaign(c, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
        await walk(g, 'loc.alderwatch', { text: '*i walk to the smithy*', at: { new: { name: "Brann's Forge", kind: 'site', parent: 'loc.alderwatch' } },
            deltas: [{ seq: 1, type: 'person.new', ref: 'smith', name: 'Brann', role: 'blacksmith', desc: ['blacksmith'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' },
                { seq: 2, type: 'offer', seller: 'smith', lines: [{ what: 'fine dagger', kind: 'goods', service: null, qty: 1, price_gold: 15, said: 'Fine dagger, 15 gold', effect: null, teaches: null, equipment: true, base: 'dagger', quality: 'fine',
                    phase: 'firm', condition: null, pricing: { basis: 'total', quote: 'Fine dagger, 15 gold' } }] }],
            prose: 'Brann lays a dagger on the anvil. "Fine dagger, 15 gold."' });
        const smith = idOf(g, 'Brann');
        return { g, smith, shelf: counterOffers(g.state(), c, smith).flatMap((o) => o.lines).filter((l) => l.profile?.kind === 'gear'), dagger: openLines(g, smith).find((l) => /dagger/.test(l.what)) };
    };
    const { shelf, dagger } = await forge(set);
    assert.ok(shelf.length >= 3, shelf.map((l) => l.what).join(', '));
    for (const l of shelf) assert.equal(l.price_gold, priceOf(set, l.profile, { trade: 'smith' }), l.what);
    // The trade factor applies before final rounding. A half-gold tie can differ by one.
    const swords=lines=>lines.filter(l=>/sword/.test(l.what)).map(l=>l.price_gold).sort((a,b)=>a-b);
    assert.deepEqual(swords(shelf),doubled);
    assert.equal(dagger.price_gold, priceOf(set, dagger.profile, { trade: 'smith' }), 'and on the captured line');
    const n = await forge(content);
    assert.deepEqual(swords(n.shelf),swordPrices);
    assert.equal(dagger.price_gold,2*fine);
    assert.deepEqual(shelf.filter(l=>!/sword/.test(l.what)).map(l=>l.price_gold),
        n.shelf.filter(l=>!/sword/.test(l.what)).map(l=>2*l.price_gold));
});
