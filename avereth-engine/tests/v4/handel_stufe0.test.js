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

