// Handel Stufe 0 (Fachplan Handel 11 §3.3, §7.1, §9.2/9.3): eine Kasse für jede Goldbewegung (Kopf = Posten,
// Ereignisse bytegleich) und das enge Eigentum (B03, S0a, S0b, Partyverwahrung, Ansicht, Gabe/Rückgabe hebt die Sperre).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { bookSale, foreignOwner } from '../../src/v4/trade.js';
import { coinMove, coinChainErrors } from '../../src/v4/cash.js';
import { Dice } from '../../src/rng.js';
import { applyEvent } from '../../src/state.js';

const content = await loadProductContent();
const base = (await campaign(content)).state();
const HAL = 'npc.hal';

function setup() {
    const s = structuredClone(base);
    s.entities[HAL] = { id: HAL, kind: 'npc', name: 'Hal the trader', status: 'alive' };
    s.scene.present.push(HAL);
    s.objects['obj.knife'] = { id: 'obj.knife', name: 'skinning knife', kind: 'item', qty: 1, holder: { entity: 'pc' }, for_quests: [] };
    s.objects['obj.arrows'] = { id: 'obj.arrows', name: 'arrows', kind: 'item', qty: 10, holder: { entity: 'pc' }, for_quests: [] };
    return s;
}
const run = (s, events) => (e) => { events.push(e); applyEvent(s, e); };
const take = (s, object, qty = null) => {
    const events = [];
    const r = resolveCommands(s, content, [{ seq: 1, type: 'take', object, qty, quote: 'I take it' }], run(s, events), { c: true, msg: 200, dice: new Dice(7) });
    return { events, reason: r.resolutions.find((x) => x.seq === 1)?.reason };
};
const taken = (events, id) => events.some((e) => e.t === 'object.moved' && e.d.to?.entity === 'pc' && (e.d.id === id || e.d.split === id));
const sell = (s, ref, units = 1, splitId = undefined) => {
    const events = [];
    const r = bookSale(s, run(s, events), { ref, units, buyer: HAL, gold: 3, what: s.objects[ref].name, splitId });
    assert.ok(!r?.error, r?.error);
    return events;
};
const layDown = (s, id) => applyEvent(s, { t: 'object.moved', d: { id, to: { loc: s.scene.at } } });

test('Stufe 0 Kasse: coinMove gibt das bisherige Ereignis bytegleich wieder', () => {
    const s = setup();
    const e = coinMove(s, { id: 'pc', delta: -7, why: 'bought rope' });
    assert.equal(JSON.stringify(e), JSON.stringify({ t: 'coin.changed', d: { id: 'pc', value: 43, delta: -7, why: 'bought rope' } }));
    // base: der Aufrufer bucht auf den Stand, den er schon kennt (mehrere Posten in einem Zug)
    assert.equal(coinMove(s, { id: 'pc', delta: 5, why: 'x', base: 10 }).d.value, 15);
    assert.throws(() => coinMove(s, { id: 'pc', delta: 1.5, why: 'x' }), /no whole gold/);
});

test('GPT-HU-05: coinMove ist der eine Schutz der Börse – sein Stand fällt nie unter null, auch nicht über base; ein NSC-Beutel bleibt Sache des Aufrufers', () => {
    const s = { entities: { pc: { sheet: { gold: 10 } }, 'npc.x': { sheet: { gold: 3 } } } };
    assert.equal(coinMove(s, { id: 'pc', delta: -10, why: 'all of it' }).d.value, 0);
    assert.throws(() => coinMove(s, { id: 'pc', delta: -11, why: 'too much' }), /below zero/);
    assert.throws(() => coinMove(s, { id: 'pc', delta: -6, why: 'second post', base: 5 }), /below zero/);
    assert.throws(() => coinMove(s, { id: 'pc', delta: Number.MAX_SAFE_INTEGER, why: 'overflow' }), /no whole gold/);
    assert.equal(coinMove(s, { id: 'npc.x', delta: -2, why: 'npc pays' }).d.value, 1);
});

test('Stufe 0 Kasse: Kopf = Posten und keine negative Börse über eine Ereigniskette', () => {
    const good = [
        { t: 'coin.changed', d: { id: 'pc', value: 45, delta: -5, why: 'a' } },
        { t: 'coin.changed', d: { id: 'pc', value: 48, delta: 3, why: 'b' } },
        { t: 'object.moved', d: { id: 'x', to: { loc: 'l' } } },
    ];
    assert.deepEqual(coinChainErrors(good, { pc: 50 }), []);
    assert.equal(coinChainErrors([{ t: 'coin.changed', d: { id: 'pc', value: 45, delta: -3, why: 'a' } }], { pc: 50 }).length, 1);
    assert.equal(coinChainErrors([{ t: 'coin.changed', d: { id: 'pc', value: -1, delta: -51, why: 'a' } }], { pc: 50 }).length, 1);
});

test('Stufe 0 Kasse: ein Verkauf bucht die Börse als Kette aus dem Fold', () => {
    const s = setup();
    const events = sell(s, 'obj.knife');
    assert.deepEqual(coinChainErrors(events, { pc: 50 }), []);
    assert.equal(s.entities.pc.sheet.gold, 53);
});

test('Stufe 0 B03: Verkauftes gehört dem Käufer; abgelegt ist es für ihn nicht zu nehmen', () => {
    const s = setup();
    const events = sell(s, 'obj.knife');
    const moved = events.find((e) => e.t === 'object.moved');
    assert.equal(moved.d.sold_to, HAL);
    assert.equal(s.objects['obj.knife'].owner, HAL);
    layDown(s, 'obj.knife');
    assert.equal(s.objects['obj.knife'].owner, HAL, 'Ablegen ändert das Eigentum nicht');
    assert.equal(foreignOwner(s, s.objects['obj.knife']), HAL);
    const r = take(s, 'obj.knife');
    assert.equal(r.reason, 'owned');
    assert.ok(!taken(r.events, 'obj.knife'));
    assert.notEqual(s.objects['obj.knife'].holder.entity, 'pc');
});

test('Stufe 0 B03: ein Teilstapel erbt das Eigentum; der Rest bleibt seiner und frei', () => {
    const s = setup();
    sell(s, 'obj.arrows', 4, 'obj.arrows_s');
    assert.equal(s.objects['obj.arrows_s'].owner, HAL);
    assert.equal(s.objects['obj.arrows'].owner, undefined);
    layDown(s, 'obj.arrows_s');
    const r = take(s, 'obj.arrows_s');
    assert.equal(r.reason, 'owned');
    assert.ok(!taken(r.events, 'obj.arrows_s'));
});

test('Stufe 0 B03: der Rückkauf (paid_each) gibt ihm das Eigentum zurück', () => {
    const s = setup();
    sell(s, 'obj.knife');
    applyEvent(s, { t: 'object.moved', d: { id: 'obj.knife', to: { entity: 'pc' }, paid_each: 4 } });
    assert.equal(s.objects['obj.knife'].owner, undefined);
    layDown(s, 'obj.knife');
    assert.equal(foreignOwner(s, s.objects['obj.knife']), null);
    assert.ok(taken(take(s, 'obj.knife').events, 'obj.knife'));
});

test('Stufe 0 (GPT-Korrektur 5): Gabe oder Rückgabe durch den Eigentümer hebt die Sperre auf', () => {
    const s = setup();
    sell(s, 'obj.knife');
    applyEvent(s, { t: 'object.moved', d: { id: 'obj.knife', to: { entity: 'pc' } } });
    assert.equal(s.objects['obj.knife'].owner, undefined);
    layDown(s, 'obj.knife');
    assert.ok(taken(take(s, 'obj.knife').events, 'obj.knife'));
});

test('Stufe 0: eine Übergabe durch einen Dritten hebt die Sperre nicht auf', () => {
    const s = setup();
    sell(s, 'obj.knife');
    s.entities['npc.boy'] = { id: 'npc.boy', kind: 'npc', name: 'stable boy', status: 'alive' };
    applyEvent(s, { t: 'object.moved', d: { id: 'obj.knife', to: { entity: 'npc.boy' } } });
    applyEvent(s, { t: 'object.moved', d: { id: 'obj.knife', to: { entity: 'pc' } } });
    assert.equal(s.objects['obj.knife'].owner, HAL);
});

test('Stufe 0 S0a: was er selbst ablegt, hebt er frei wieder auf', () => {
    const s = setup();
    layDown(s, 'obj.knife');
    assert.equal(s.objects['obj.knife'].owner, undefined);
    assert.ok(taken(take(s, 'obj.knife').events, 'obj.knife'));
});

test('Stufe 0 S0b: was einem Toten gehörte, ist frei', () => {
    const s = setup();
    sell(s, 'obj.knife');
    layDown(s, 'obj.knife');
    s.entities[HAL].status = 'dead';
    assert.equal(foreignOwner(s, s.objects['obj.knife']), null);
    assert.ok(taken(take(s, 'obj.knife').events, 'obj.knife'));
});

test('Stufe 0: Partyverwahrung bleibt frei, ein Gegangener nicht', () => {
    const s = setup();
    sell(s, 'obj.knife');
    layDown(s, 'obj.knife');
    s.party = { members: { [HAL]: { who: HAL, mode: 'follow' } } };
    assert.equal(foreignOwner(s, s.objects['obj.knife']), null);
    s.party.members[HAL].mode = 'left';
    assert.equal(foreignOwner(s, s.objects['obj.knife']), HAL);
});

test('Stufe 0: einem Händler zur Ansicht gereicht und zurück ist kein Eigentumswechsel', () => {
    const s = setup();
    applyEvent(s, { t: 'object.moved', d: { id: 'obj.knife', to: { entity: HAL } } });
    applyEvent(s, { t: 'object.moved', d: { id: 'obj.knife', to: { entity: 'pc' } } });
    assert.equal(s.objects['obj.knife'].owner, undefined);
    // und ein verschenktes Stück, das der Beschenkte ablegt, ist ohne Buchung wieder zu nehmen (§3.3, bewusste Grenze)
    applyEvent(s, { t: 'object.moved', d: { id: 'obj.knife', to: { entity: HAL } } });
    layDown(s, 'obj.knife');
    assert.equal(foreignOwner(s, s.objects['obj.knife']), null);
});

test('Stufe 0: owner bleibt beim erneuten Falten derselben Ereignisse gleich', () => {
    const s = setup(), t = setup();
    const events = sell(s, 'obj.knife');
    for (const e of events) applyEvent(t, e);
    assert.equal(t.objects['obj.knife'].owner, s.objects['obj.knife'].owner);
    assert.deepEqual(JSON.parse(JSON.stringify(t.objects)), JSON.parse(JSON.stringify(s.objects)));
});


// ---------------------------------------------------------------------------------------------- 0.2 Schlüssel und Profil
import { emptyState } from '../../src/state.js';
import { startCampaign } from '../../src/engine.js';
import { applyWorldLegacy as applyWorld } from './finance_legacy.js';
import { pickLines, bookPurchase } from '../../src/v4/trade.js';
import { itemProfile, itemTraits, wareKey, wareKeyOf, wareBase, gearMarketText, gearMarketHint, gearOfferProfile } from '../../src/v4/items.js';
import { suppliesFor } from '../../src/v4/quests/blocks.js';

function shop() {
    const s = emptyState();
    startCampaign(content, { runtime: 'v4', ruleset: 2, seed: 11 }).forEach((e) => applyEvent(s, e));
    s.scene.at = 'loc.shop'; s.places['loc.shop'] = { id: 'loc.shop', name: 'Alda workshop', kind: 'interior' };
    s.entities['npc.alda'] = { id: 'npc.alda', kind: 'npc', name: 'Alda', at: 'loc.shop', status: 'alive', descriptors: ['smith'] };
    s.scene.present = ['npc.alda']; s.entities.pc.sheet.gold = 2000; s.last.outcome = { c: true };
    return s;
}
const gearLine = (base = 'sword', quality = 'superior', what = 'finer blade') => ({ what, kind: 'goods', equipment: true, base, quality, qty: 1, price_gold: 60, said: '60 gold' });

test('Stufe 0.2: der Schlüssel ist die Warenklasse – ohne Richtung, ohne Objekt-ID; Unikate behalten ihre Zeile', () => {
    const fine = itemProfile(content, { name: 'fine longsword', balance: true });
    assert.equal(wareKey(content, fine), wareKey(content, itemProfile(content, { name: 'fine sword', balance: true })), 'gleiche Klasse, anderer Name');
    assert.notEqual(wareKey(content, fine), wareKey(content, itemProfile(content, { name: 'common longsword', balance: true })), 'Qualität gehört zur Klasse');
    assert.notEqual(wareKey(content, itemProfile(content, { name: 'healing potion' })), wareKey(content, itemProfile(content, { name: 'mana potion' })));
    assert.equal(wareBase(wareKey(content, fine)), wareBase(wareKey(content, itemProfile(content, { name: 'common longsword', balance: true }))));
    // dieselbe Zeile als Angebot und als Gebot: derselbe Schlüssel, die Richtung steht am Angebot
    const line = { id: 'l1', what: 'fine longsword', kind: 'goods', qty: 1, price_gold: 140, profile: fine };
    assert.equal(wareKey(content, line, { offer: 'offer.a' }), wareKey(content, { ...line }, { offer: 'offer.b' }));
    assert.equal(wareKey(content, { id: 'l2', what: 'a carved bone flute', kind: 'goods', qty: 1, price_gold: 3, profile: null }, { offer: 'offer.a' }), 'line:offer.a/l2');
    // das Objekt: sein bei der Entstehung gesetzter Schlüssel, sonst aus dem Profil; zwei Stapel derselben Klasse teilen ihn
    assert.equal(wareKeyOf(content, { id: 'obj.a', name: 'shiny blade', profile: fine }), wareKey(content, fine));
    assert.equal(wareKeyOf(content, { id: 'obj.b', name: 'x', ware: { key: 'line:offer.a/l2', line: 'l2', seller: 'npc.x' } }), 'line:offer.a/l2');
    assert.equal(wareKeyOf(content, { id: 'obj.c', name: 'Feral Dog Hide', kind: 'resource', material: 'hide', species: 'Feral Dog', rank: 'F' }), 'resource:feral_dog.hide:f');
    assert.equal(wareKeyOf(content, { id: 'obj.d', name: 'a length of rope', kind: 'item' }), null, 'ohne Klasse gilt der Name');
});

test('Stufe 0.2: ein gekauftes Objekt trägt Klasse, Zeile und Verkäufer ab der Entstehung', () => {
    const r = applyWorld(shop(), content, { scene: 'loc.shop', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: 'npc.alda', lines: [gearLine()] }] }, { msg: 20, prose: 'Alda offers the goods.' });
    const o = r.events.find((e) => e.t === 'offer.created' && !e.d.offer.stock)?.d.offer;
    assert.ok(o);
    const p = pickLines(o), events = [];
    assert.equal(bookPurchase(r.state, (e) => { events.push(e); applyEvent(r.state, e); }, { offer: r.state.offers[o.id], picks: p.picks, gold: p.gold, content, objectId: () => 'obj.bought' }).error, undefined);
    const made = events.find((e) => e.t === 'object.created').d.object;
    assert.deepEqual(made.ware, { key: wareKey(content, o.lines[0].profile), line: o.lines[0].id, seller: 'npc.alda' });
    assert.equal(made.source.paid_each, o.lines[0].price_gold, 'die Preisbasis ist der gezahlte Preis je Einheit');
    assert.equal(wareKeyOf(content, r.state.objects[made.id]), made.ware.key);
});

test('Stufe 0.2: SUPPLY ohne Warenklasse zählt Ware mit Profil nach ihrer Basis, gleich wie sie heißt', () => {
    const s = { clock: { minute: 0 }, objects: {} };
    const ob = { block: 'SUPPLY', what: 'healing potion', qty: 1 };
    const vial = { id: 'obj.vial', name: 'small red vial', ...itemTraits(content, { name: 'healing potion' }, 0) };
    const mana = { id: 'obj.mana', name: 'blue potion', ...itemTraits(content, { name: 'mana potion' }, 0) };
    assert.equal(suppliesFor(s, content, ob, vial), true, 'umbenannter Heiltrank zählt');
    assert.equal(suppliesFor(s, content, ob, mana), false, 'ein Manatrank zählt nicht, auch wenn das Kopfwort passt');
    assert.equal(suppliesFor(s, content, { block: 'SUPPLY', what: 'rope', qty: 1 }, { id: 'obj.r', name: 'hemp rope' }), true, 'ohne Schlüssel bleibt das Kopfwort');
});

// ---------------------------------------------------------------------------------------------- 0.4 ein GEAR-MARKET-Text
test('Stufe 0.4: Erzähler und Katalog nennen dieselben Marktwerte, die eine Angebotszeile wirklich bekommt', () => {
    const real = ['common', 'fine', 'superior', 'exceptional'].map((q) => `${q} ${gearOfferProfile(content, { base: 'staff', quality: q }).matk}`).join(', ');
    assert.ok(gearMarketText(content, true).includes(real));
    assert.ok(gearMarketText(content, false).includes(real));
    assert.ok(gearMarketText(content, false, 'catalog').includes(real));
    assert.doesNotMatch(gearMarketText(content, false, 'catalog'), /common 6, fine 8/);
    assert.match(gearMarketHint(content, 'extractor'), /BASES/);
});

// ---------------------------------------------------------------------------------------------- 0.5 Abgabe als ein Akt
import { registered, listed, act, stepLines, all } from './chain_lib.js';
import { inject } from './patch8_lib.js';
import { today } from '../../src/v4/domain.js';
import { FAMILIES, worldView, offerWhy, bookOffer } from '../../src/v4/quests/index.js';
import { acceptContract } from '../../src/v4/guild.js';

const QID = 'quest.provisions_for_the_road';
async function supplyCampaign(goods) {
    const { g, clerk } = await registered({ board: null });
    const s = structuredClone(g.state());
    const events = [];
    const emit = (e) => { applyEvent(s, e); events.push(e); };
    const need = { branch: listed(g)[0].source.branch, rank: 'Novice', day: today(s) };
    const w = worldView(s, content, need);
    const offer = FAMILIES.find((f) => f.id === 'supply').offers(w).find((x) => !offerWhy(w, x, new Set()));
    bookOffer(s, content, need, { ...offer, family: 'supply' }, QID, emit);
    assert.ok(acceptContract(s, content, s.quests[QID], emit).ok);
    for (const [id, name, qty, more = {}] of goods)
        emit({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: true, qty, ...itemTraits(content, { name }, s.clock.minute), profile: null,
            holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought', from: null }, ...more } } });
    inject(g, events);
    return { g, clerk };
}
const TURN_IN = { type: 'quest.turn_in', quest: QID, partial: null, quote: 'to complete Provisions for the road' };

test('Stufe 0.5 B07 F1: was er für den Vertrag übergibt, bleibt seines, wenn die Abgabe scheitert (N statt P)', async () => {
    // verdorbene Rationen: der Schalter zählt sie nicht (deskTakes nein), sie sind aber die Ware des Vertrags
    const { g, clerk } = await supplyCampaign([['obj.old', 'rations', 3, { fresh_until: 0 }]]);
    const r = await act(g, 'I hand the clerk the rations to complete Provisions for the road.',
        { type: 'give', object: 'obj.old', qty: 3, to: clerk, quote: 'I hand the clerk the rations' }, TURN_IN);
    const lines = stepLines(r).join('\n');
    assert.match(lines, /GIVES — rations: laid on the Guild desk with the turn-in of .* below; only what the Guild takes/);
    assert.match(lines, /the desk refuses it/);
    assert.equal(g.state().quests[QID].status, 'active');
    assert.equal(g.state().objects['obj.old'].holder.entity, 'pc', 'die Übergabe wurde mit der gescheiterten Abgabe nicht gebucht');
    assert.deepEqual(all(g, 'object.moved').filter((e) => e.d.id === 'obj.old'), []);
});

test('Stufe 0.5: die Abgabe zuerst und abgelehnt – die folgende Übergabe derselben Ware wird nicht gebucht', async () => {
    const { g, clerk } = await supplyCampaign([['obj.old', 'rations', 3, { fresh_until: 0 }]]);
    const r = await act(g, 'I turn in Provisions for the road and hand the clerk the rations.', TURN_IN,
        { type: 'give', object: 'obj.old', qty: 3, to: clerk, quote: 'hand the clerk the rations' });
    assert.match(stepLines(r).join('\n'), /NOT GIVEN — rations went with the turn-in of .*, which the desk refused above: he keeps it/);
    assert.equal(g.state().objects['obj.old'].holder.entity, 'pc');
});
