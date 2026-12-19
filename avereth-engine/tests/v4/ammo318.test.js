// .318 Munition und Köcher: dynamic arrows (Rank, quality, effect), quivers (capacity, load, reserve, effects), the
// choice of arrow in a shot, its use, the refill, the arrows gathered after a fight and a conjuring quiver. Deterministic
// cases on the engine's own handlers; no model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { foldChat } from '../../src/host.js';
const fold = (chat) => foldChat(chat).state;
import { scaleCreature } from '../../src/npcgen.js';
import { initEncounter, attackAction, damagePreview, combatSlot, refillQuiver } from '../../src/combat.js';
import { playerTurn } from '../../src/engine.js';
import { validateActionSelection, availableActions } from '../../src/action_input.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { Dice } from '../../src/rng.js';
import { priceOf, wornPiece, tableKey } from '../../src/v4/items.js';
import { heldAmmo } from '../../src/v4/trade.js';
import { ammoProfile, ammoName, sortOf, sortProfile, sortInfo, quiverProfile, quiverOf, quiverCapacity, mintQuiver, recoverChance,
    recoverable, conjureEvents, ammoStock, gainEvents, plainSort, lootArrows } from '../../src/v4/ammo.js';
import { lootEvents } from '../../src/v4/loot.js';

const c = await loadProductContent();
const PLAIN = plainSort(c);

function ranger() {
    const g = new Game(c);
    g.turn('Warrior');
    g.turn('Heavy Slash and Guard');
    const s = g.state, sh = s.entities.pc.sheet;
    for (const id of ['ranger.aimed_shot', 'ranger.twin_shot']) sh.skills[id] = { ...sh.skills['warrior.heavy_slash'] };
    sh.equipment.weapon = 'starter_shortbow';
    sh.equipment.quiver = 'starter_quiver';
    sh.inventory.standard_arrow = 20;
    return s;
}
function boar(s, id, band, level = 1) {
    const profile = scaleCreature(c.anchors.get('boar'), level, 'normal', c);
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: ['boar'], anchor: 'boar', species: 'boar', status: 'alive', location: s.scene.location, profile } } });
    applyEvent(s, { t: 'scene.entered', d: { id, band, cover: 'none' } });
    applyEvent(s, { t: 'scene.awareness', d: { id, level: 'aware' } });
}
/** n arrows of a profile into his pouch, as the engine gives them. */
function give(s, p, n) {
    for (const e of gainEvents(s, c, 'pc', sortOf(c, p), p, n, { how: 'test' })) applyEvent(s, e);
    return sortOf(c, p);
}
function fight(s, ids, skill = 'ranger.aimed_shot') {
    const dice = new Dice(5, 0);
    const enc = initEncounter(s, c, dice, { actor: 'pc', target: ids[0], skill }, ids.map((id) => ({ id, side: 'hostile' })), 'enc.ammo318');
    return { enc, content: c, dice, state: s, c: true };
}
const book = (s, r) => { for (const e of r.events || []) applyEvent(s, e); return s; };
const quiver = (s, text) => nativeAction(s, c, text, 1);

// ------------------------------------------------------------------------------------------------ arrows
test('Arrows: the common F arrow stays 1 gold and +0; Rank and quality scale price and bonus; effects only on superior and exceptional', () => {
    assert.equal(ammoProfile(c, { rank: 'F', quality: 'common' }), null, 'the plain arrow is the template');
    assert.equal(priceOf(c, tableKey(c, { what: 'Standard Arrow', kind: 'goods' })), 1);
    assert.equal(sortInfo(c, PLAIN).bonus, 0);
    const p = (rank, quality, effect = null) => ammoProfile(c, { rank, quality, effect });
    assert.deepEqual(['fine', 'superior', 'exceptional'].map((q) => [p('F', q).value_gold, p('F', q).bonus]), [[3, 1], [6, 2], [12, 3]]);
    assert.deepEqual(['common', 'fine', 'superior', 'exceptional'].map((q) => [p('E', q).value_gold, p('E', q).bonus]), [[3, 1], [8, 3], [15, 5], [30, 6]]);
    const frost = p('F', 'exceptional', 'frost');
    assert.deepEqual([frost.value_gold, frost.bonus, frost.effect, frost.effect_value], [18, 3, 'frost', 2], 'an effect adds half the price');
    assert.equal(p('E', 'exceptional', 'barbed').effect_value, 15, 'a percentage effect grows by steps');
    assert.equal(ammoName(c, frost), 'exceptional F-Rank Frost Arrow');
    // F to S by one rule (balanced first for F/E); the bolt is prepared, not released
    assert.ok(p('S', 'exceptional', 'piercing').bonus > p('E', 'exceptional', 'piercing').bonus);
    assert.equal(ammoProfile(c, { base: 'bolt', rank: 'F', quality: 'fine' }), null);
    // a sort is its ware key; read back it is the same profile; a conjured one is a sort of its own
    for (const x of [frost, p('E', 'fine'), ammoProfile(c, { rank: 'C', quality: 'fine', conjured: true })]) assert.deepEqual(sortProfile(c, sortOf(c, x)), x);
    assert.notEqual(sortOf(c, ammoProfile(c, { rank: 'C', quality: 'fine', conjured: true })), sortOf(c, p('C', 'fine')));
});

test('Arrows: identical profiles stack, different ones stay apart; the quiver counts them by sort', () => {
    const s = ranger();
    const fine = give(s, ammoProfile(c, { rank: 'F', quality: 'fine' }), 6);
    give(s, ammoProfile(c, { rank: 'F', quality: 'fine' }), 4);
    const frost = give(s, ammoProfile(c, { rank: 'F', quality: 'exceptional', effect: 'frost' }), 3);
    const stacks = Object.values(s.objects).filter((o) => o.profile?.kind === 'ammo');
    assert.deepEqual(stacks.map((o) => [o.name, o.qty]).sort(), [['exceptional F-Rank Frost Arrow', 3], ['fine F-Rank Arrow', 10]]);
    assert.deepEqual(heldAmmo(s, c, 'pc'), { [PLAIN]: 20, [fine]: 10, [frost]: 3 });
});

// ------------------------------------------------------------------------------------------------ quivers
test('Quivers: capacity grows with Rank and quality, an effect adds; without a quiver 5 at hand; magic quivers from their pool', () => {
    assert.equal(quiverCapacity(c, quiverOf(ranger(), c).profile), 20, 'the starter quiver');
    assert.deepEqual(['crude', 'common', 'fine', 'superior', 'exceptional'].map((q) => quiverCapacity(c, quiverProfile(c, { rank: 'F', quality: q }))), [15, 20, 25, 30, 40]);
    assert.equal(quiverCapacity(c, quiverProfile(c, { rank: 'E', quality: 'fine' })), 30);
    assert.equal(quiverCapacity(c, quiverProfile(c, { rank: 'F', quality: 'fine', effect: 'quiver_deep' })), 35);
    assert.equal(quiverCapacity(c, null), 5);
    assert.deepEqual(['fine', 'superior', 'exceptional'].map((q) => quiverProfile(c, { rank: 'F', quality: q }).value_gold), [40, 90, 200]);
    // drawn once by position: the same key the same quiver; exceptional always magic; conjuring only from C
    const s = ranger();
    assert.deepEqual(mintQuiver(c, s, { rank: 'F', quality: 'exceptional' }, { kind: 'stock', key: 'k' }), mintQuiver(c, s, { rank: 'F', quality: 'exceptional' }, { kind: 'stock', key: 'k' }));
    const fe = Array.from({ length: 40 }, (_, i) => mintQuiver(c, s, { rank: 'E', quality: 'exceptional' }, { kind: 'stock', key: 'k' + i }).effects[0].id);
    assert.ok(fe.length === 40 && !fe.includes('quiver_everfull'), 'F/E quivers never conjure');
    assert.ok(Array.from({ length: 40 }, (_, i) => mintQuiver(c, s, { rank: 'C', quality: 'exceptional' }, { kind: 'stock', key: 'k' + i }).effects[0].id).includes('quiver_everfull'));
});

test('Quiver load: his plain arrows up to its capacity, the rest his reserve; fill tops up, never with a special arrow he did not load', () => {
    const s = ranger();
    s.entities.pc.sheet.inventory.standard_arrow = 30;
    const fine = give(s, ammoProfile(c, { rank: 'F', quality: 'fine' }), 10);
    let q = quiverOf(s, c);
    assert.deepEqual([q.load, q.total, q.capacity, q.reserve], [{ [PLAIN]: 20 }, 20, 20, { [PLAIN]: 10, [fine]: 10 }]);
    book(s, quiver(s, '#quiver unload Standard Arrow 8'));
    book(s, quiver(s, '#quiver load fine F-Rank Arrow 5'));
    q = quiverOf(s, c);
    assert.deepEqual([q.load, q.reserve], [{ [PLAIN]: 12, [fine]: 5 }, { [PLAIN]: 18, [fine]: 5 }]);
    // a top-up: the sorts already in it (most first), then the plain arrow; the fine ones are in it by his choice
    book(s, quiver(s, '#quiver fill'));
    assert.deepEqual(quiverOf(s, c).load, { [PLAIN]: 15, [fine]: 5 });
    // a fresh special arrow is never filled in by itself
    const t = ranger();
    give(t, ammoProfile(c, { rank: 'F', quality: 'fine' }), 10);
    book(t, quiver(t, '#quiver unload Standard Arrow 5'));
    t.entities.pc.sheet.inventory.standard_arrow = 15;
    const r = quiver(t, '#quiver fill');
    assert.match(r.command.panels[0], /no spare arrows/);
    assert.deepEqual(quiverOf(t, c).load, { [PLAIN]: 15 });
    // what he sells or loses leaves the quiver too (never more at hand than he carries)
    t.entities.pc.sheet.inventory.standard_arrow = 4;
    assert.deepEqual(quiverOf(t, c).load, { [PLAIN]: 4 });
});

// ------------------------------------------------------------------------------------------------ in a fight
test('A shot: the arrow he chooses (bonus to Raw, its effect on a hit), kept as his choice; preview and strike agree; plain by default', () => {
    const s = ranger();
    const fine = give(s, ammoProfile(c, { rank: 'F', quality: 'fine' }), 10);
    book(s, quiver(s, '#quiver unload Standard Arrow 10'));
    book(s, quiver(s, '#quiver load fine F-Rank Arrow 10'));
    assert.deepEqual(quiverOf(s, c).load, { [PLAIN]: 10, [fine]: 10 });
    boar(s, 'mon.a', 'MEDIUM', 3);
    const ctx = fight(s, ['mon.a']);
    const plain = attackAction(fight(structuredClone(s), ['mon.a']), 'pc', 'mon.a', 'ranger.aimed_shot', {});
    assert.equal(plain.ammo?.item, PLAIN, 'without a choice: the plain arrow ' + JSON.stringify(plain).slice(0, 200));
    const [view] = damagePreview(ctx.enc, c, 'mon.a', s, { ammo: fine }).filter((v) => v.skill === 'ranger.aimed_shot');
    const r = attackAction(ctx, 'pc', 'mon.a', 'ranger.aimed_shot', { ammo: fine });
    assert.equal(r.ammo.item, fine);
    assert.equal(r.raw, plain.raw + 1, 'a fine F arrow: +1 Raw');
    const dmg = r.strikes[0].final;
    assert.ok(view && dmg >= view.min && dmg <= view.max, `the preview's range holds the strike (${view?.min}–${view?.max}: ${dmg})`);
    assert.equal(ctx.enc.combatants.pc.current.ammo_active, fine);
    const next = attackAction(ctx, 'pc', 'mon.a', 'ranger.aimed_shot', {});
    assert.equal(next.ammo.item, fine, 'his choice stays for the next shot');
    assert.equal(ctx.enc.combatants.pc.current.ammo[fine], 8);
});

test('A shot: Alaric never fires a special arrow by himself; a twin shot uses two of the chosen sort; effects reuse the existing primitives', () => {
    const s = ranger();
    s.entities.pc.sheet.inventory.standard_arrow = 0;
    const frost = give(s, ammoProfile(c, { rank: 'F', quality: 'exceptional', effect: 'frost' }), 5);
    const pierce = give(s, ammoProfile(c, { rank: 'F', quality: 'exceptional', effect: 'piercing' }), 5);
    book(s, quiver(s, '#quiver load exceptional F-Rank Frost Arrow'));
    book(s, quiver(s, '#quiver load exceptional F-Rank Piercing Arrow'));
    boar(s, 'mon.a', 'MEDIUM', 5);
    const ctx = fight(s, ['mon.a']);
    assert.match(attackAction(ctx, 'pc', 'mon.a', 'ranger.aimed_shot', { validateOnly: true }).illegal, /Only special arrows are left in the quiver/);
    const twin = attackAction(ctx, 'pc', 'mon.a', 'ranger.twin_shot', { ammo: frost });
    assert.equal(twin.ammo.used, 2);
    assert.equal(ctx.enc.combatants.pc.current.ammo[frost], 3);
    const chill = ctx.enc.combatants['mon.a'].current.effects.filter((e) => e.name === 'Frost Arrow');
    assert.deepEqual(chill.map((e) => [e.kind, e.value]), [['temp_def', -2]], 'DEF −2 on the boar, not stacked by the second arrow');
    // piercing: the strike's DEF step ignores its points (and never goes below 0)
    const p = attackAction(ctx, 'pc', 'mon.a', 'ranger.aimed_shot', { ammo: pierce });
    assert.ok(p.strikes[0].steps.some((x) => /Piercing ignores 2 DEF/.test(x)), p.strikes[0].steps.join(' | '));
    attackAction(ctx, 'pc', 'mon.a', 'ranger.twin_shot', { ammo: frost });
    assert.match(attackAction(ctx, 'pc', 'mon.a', 'ranger.twin_shot', { ammo: frost, validateOnly: true }).illegal, /has 1 exceptional F-Rank Frost Arrow at hand/, 'enough of that sort, or none: never a mixed volley');
});

test('A fight booked: the arrows shot leave his pouch once, the quiver keeps what is left and his choice; a refill is a minor action', () => {
    const g = ranger();
    g.entities.pc.sheet.inventory.standard_arrow = 25;
    boar(g, 'mon.a', 'LONG', 6);
    let s = g;
    let r = playerTurn(s, c, 'I shoot the boar.', { intent: { kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a' }, c: true });
    s = r.state;
    assert.equal(s.entities.pc.sheet.inventory.standard_arrow, 24);
    assert.deepEqual(s.entities.pc.sheet.quiver.load, { [PLAIN]: 19 }, 'one shot from the quiver; the reserve untouched');
    const left = s.encounter.combatants.pc.current;
    assert.deepEqual([left.ammo[PLAIN], left.reserve[PLAIN]], [19, 5]);
    // the refill: a minor action, up to 5 from the reserve as far as the quiver holds them
    assert.equal(combatSlot({ kind: 'refill' }, c, s), 'minor');
    const v = validateActionSelection({ id: 'r', kind: 'refill' }, s, c);
    assert.ok(v.ok, v.reason);
    assert.match(v.preview.label, /Refill 1 Standard Arrow/);
    assert.ok(availableActions(s, c).actions.some((a) => a.kind === 'refill'));
    const ctx = { enc: structuredClone(s.encounter), content: c, state: s };
    assert.deepEqual(refillQuiver(ctx, {}).refill, { item: PLAIN, n: 1, name: 'Standard Arrow' });
    assert.equal(refillQuiver(ctx, {}).illegal, 'His quiver is full.');
});

test('The shot that opens a fight takes the arrow he chose too, and keeps it as his choice', () => {
    let s = ranger();
    s.entities.pc.sheet.inventory.standard_arrow = 10;
    const fine = give(s, ammoProfile(c, { rank: 'F', quality: 'fine' }), 5);
    s = quiver(s, `#quiver load ${fine}`).state;
    boar(s, 'mon.a', 'LONG', 6);
    const r = playerTurn(s, c, 'I shoot the boar.', { intent: { kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a', ammo: fine }, c: true });
    const first = r.state.last?.outcome?.records?.find((x) => x.actor === 'pc' && x.ammo);
    assert.equal(first?.ammo.item, fine, JSON.stringify(first?.ammo));
    assert.equal(quiverOf(r.state, c).sorts.get(fine).units, 4);
    assert.equal(r.state.entities.pc.sheet.inventory.standard_arrow, 10, 'no plain arrow used');
    assert.equal(r.state.entities.pc.sheet.quiver.active, fine);
});

// ------------------------------------------------------------------------------------------------ after a fight
test('Recovery: drawn once at the end of the fight; one action gathers them all (quiver first); never twice, gone once he leaves', () => {
    const g = ranger();
    g.entities.pc.sheet.inventory.standard_arrow = 20;
    boar(g, 'mon.a', 'LONG', 1);
    let s = g, r, prev, n = 0;
    const shoot = (x) => playerTurn(x, c, 'I shoot the boar.', { intent: { kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a' }, c: true });
    while (s.encounter || n === 0) {
        prev = s;
        r = shoot(s);
        s = r.state;
        if (++n > 12) break;
    }
    assert.equal(s.encounter, null, 'the fight is over');
    const shot = 20 - s.entities.pc.sheet.inventory.standard_arrow;
    const back = r.events.find((e) => e.t === 'ammo.recoverable');
    assert.ok(shot > 0 && back, `arrows shot ${shot}, some to gather`);
    const got = back.d.arrows.reduce((a, x) => a + x.qty, 0);
    assert.ok(got <= shot);
    assert.deepEqual(s.arrows_lying.arrows.map((a) => a.qty), back.d.arrows.map((a) => a.qty));
    // a reload folds the same events; a swipe of the last turn books the same arrows again (drawn once by the fight)
    const reload = structuredClone(prev);
    for (const e of r.events) applyEvent(reload, e);
    assert.deepEqual(reload.arrows_lying, s.arrows_lying);
    assert.deepEqual(shoot(prev).events.find((e) => e.t === 'ammo.recoverable').d, back.d);
    const before = s.entities.pc.sheet.inventory.standard_arrow;
    const taken = quiver(s, '#quiver recover');
    s = taken.state;
    assert.equal(s.entities.pc.sheet.inventory.standard_arrow, before + got);
    assert.equal(s.arrows_lying, undefined);
    assert.equal(quiverOf(s, c).load[PLAIN], Math.min(20, 20 - shot + got), 'into his quiver as far as it holds them');
    assert.match(quiver(s, '#quiver recover').command.panels[0], /no arrows of his to gather/, 'never twice');
    // a second chance never comes back: leaving the place takes them away
    const t = structuredClone(r.state);
    applyEvent(t, { t: 'scene.moved', d: { at: 'loc.elsewhere' } });
    assert.equal(t.arrows_lying, undefined);
});

test('Recovery chance: quality, Rank, a hit, the place; a spent frost arrow comes back plain', () => {
    const info = (rank, quality, effect = null) => sortInfo(c, sortOf(c, ammoProfile(c, { rank, quality, effect })));
    const plain = sortInfo(c, PLAIN);
    assert.equal(recoverChance(c, plain, { hit: true }), 0.5);
    assert.equal(recoverChance(c, plain, { hit: false }), 0.375);
    assert.equal(recoverChance(c, plain, { hit: true, terrain: 0.4 }), 0.2);
    assert.ok(recoverChance(c, info('E', 'fine'), { hit: true }) > recoverChance(c, info('F', 'fine'), { hit: true }), 'sturdier material');
    assert.equal(recoverChance(c, info('F', 'exceptional', 'barbed'), { hit: true }), 0.4, 'barbed heads break');
    // a frost arrow that struck: its magic is spent; what is gathered is the plain arrow of its Rank and quality
    const frost = info('F', 'exceptional', 'frost');
    const enc = { id: 'enc.x', combatants: { pc: { current: { hp: 10 } } }, shots: [{ item: frost.key, used: 30, hits: 30, round: 1, info: frost }] };
    const s = ranger();
    const back = recoverable(s, c, enc);
    assert.deepEqual(back.map((a) => a.name), ['exceptional F-Rank Arrow']);
    assert.deepEqual(recoverable(s, c, enc), back, 'drawn once: the same fight, the same arrows');
    assert.deepEqual(recoverable(s, c, { ...enc, combatants: { pc: { current: { hp: 10, escaped: true } } } }), [], 'nothing after a flight');
});

// ------------------------------------------------------------------------------------------------ conjuring
test('A conjuring quiver (C): one fine arrow per hour while there is room; counted once, never in a fight; conjured arrows are no ware', () => {
    const s = ranger();
    const p = quiverProfile(c, { rank: 'C', quality: 'exceptional', effect: 'quiver_everfull' });
    s.entities.pc.sheet.equipment.quiver = wornPiece(p, { id: 'q.ever', name: 'Everfull Quiver' });
    s.entities.pc.sheet.inventory.standard_arrow = 60;
    assert.equal(quiverOf(s, c).capacity, 55, 'C exceptional: 40 + 3 × 5');
    for (const e of conjureEvents(s, c)) applyEvent(s, e);
    assert.deepEqual(s.entities.pc.sheet.quiver.conjured.piece, 'q.ever', 'counting starts when it is worn');
    assert.deepEqual(conjureEvents(s, c), [], 'no hour has passed');
    // full: the hours pass without banking
    s.clock.minute += 180;
    const full = conjureEvents(s, c);
    assert.deepEqual(full.map((e) => [e.t, e.d.qty]), [['ammo.conjured', 0]]);
    for (const e of full) applyEvent(s, e);
    // with room: one per hour, up to the room
    book(s, quiver(s, '#quiver unload Standard Arrow 2'));
    s.clock.minute += 5 * 60 + 30;
    const made = conjureEvents(s, c);
    for (const e of made) applyEvent(s, e);
    const conj = Object.values(s.objects).find((o) => o.profile?.conjured);
    assert.deepEqual([conj.name, conj.qty], ['fine C-Rank Arrow (conjured)', 2]);
    assert.equal(quiverOf(s, c).total, quiverOf(s, c).capacity);
    assert.deepEqual(conjureEvents(s, c), [], 'the half hour is kept for the next arrow, nothing twice');
    s.encounter = { id: 'x' };
    s.clock.minute += 600;
    assert.deepEqual(conjureEvents(s, c), [], 'never in a fight');
    // reloaded: the same events folded give the same quiver (no second arrow by a reload or a swipe)
    const again = structuredClone(s);
    assert.deepEqual(quiverOf(again, c).load, quiverOf(s, c).load);
});

// ------------------------------------------------------------------------------------------------ trade
test('Trade: a fletcher offers quality arrows and quivers at the guide price; bought arrows stack; conjured ones find no buyer', async () => {
    const { shopChat, party } = await import('./counter_fixture.js');
    const { counterOffers, tradeDraft } = await import('../../src/trade_input.js');
    const { ankaufGold } = await import('../../src/v4/counter.js');
    const { playerTurnV4 } = await import('../../src/v4/turn.js');
    const shop = fold(shopChat(c, 'fletcher'));
    const lines = counterOffers(shop, c, party).filter((o) => !o.bid).flatMap((o) => o.lines.map((l) => [o.id, l]));
    const [, fine] = lines.find(([, l]) => l.what === 'fine F-Rank Arrow');
    assert.deepEqual([fine.qty, fine.price_gold], [10, 30]);
    assert.ok(lines.some(([, l]) => l.what === 'fine F-Rank Quiver' && l.price_gold === 40));
    assert.ok(lines.some(([, l]) => l.what === 'common F-Rank Quiver' && l.price_gold === 20));
    const buy = (s) => {
        // the lot stands again under a new id once one is sold (ample)
        const offer = counterOffers(s, c, party).find((o) => !o.bid && o.lines.some((l) => l.id === fine.id)).id;
        const d = tradeDraft(s, c, { kind: 'trade.accept', party, offer, rows: [{ id: fine.id, units: 10 }] });
        assert.ok(d.ok, d.reason);
        const v = validateActionSelection({ id: 'buy', ...d.selection }, s, c);
        assert.ok(v.ok, v.reason);
        return playerTurnV4(s, c, 'I buy the arrows.', { c: true, commands: v.mapped.commands }).state;
    };
    const once = buy(shop);
    const twice = buy(once);
    const stacks = Object.values(twice.objects).filter((o) => o.holder?.entity === 'pc' && o.profile?.kind === 'ammo');
    assert.deepEqual(stacks.map((o) => [o.name, o.qty]), [['fine F-Rank Arrow', 20]], 'one stack');
    assert.equal(twice.entities.pc.sheet.gold, shop.entities.pc.sheet.gold - 60);
    assert.ok(ankaufGold(twice, c, party, stacks[0].id, 20) <= 60, 'no gain on resale');
    // a conjured arrow: no merchant buys it
    const t = structuredClone(twice);
    give(t, ammoProfile(c, { rank: 'F', quality: 'fine', conjured: true }), 3);
    const conj = Object.values(t.objects).find((o) => o.profile?.conjured);
    assert.equal(ankaufGold(t, c, party, conj.id, 3) ?? null, null);
});

test('Stock: every smith a plain quiver, a fletcher arrows and quivers at F and at his shop\'s Rank', () => {
    const s = ranger();
    assert.deepEqual(ammoStock(c, s, { key: 'k.' }).map((l) => l.what), ['common F-Rank Quiver']);
    const f = ammoStock(c, s, { key: 'k.', fletcher: true, ranks: ['F', 'E'] });
    assert.equal(f.filter((l) => l.profile.kind === 'ammo').length, 6);
    assert.ok(f.every((l) => l.profile.kind !== 'ammo' || l.profile.quality !== 'exceptional' || l.profile.effect), 'exceptional arrows carry an effect');
});

test('Loot: a fallen archer may leave a bundle of better arrows of its Rank, drawn once; an elite at least fine; stacked by sort', () => {
    const s = ranger();
    // the draw: its own keys, the same fight and foe always the same bundle; about the content's chance
    const seeds = Array.from({ length: 400 }, (_, i) => `enc.l|npc.a${i}`);
    const got = seeds.map((seed) => lootArrows(c, s, { seed, rank: 'F' })).filter(Boolean);
    assert.ok(got.length > 90 && got.length < 150, `${got.length} of 400 at 30%`);
    assert.deepEqual(lootArrows(c, s, { seed: seeds[7], rank: 'F' }), lootArrows(c, s, { seed: seeds[7], rank: 'F' }));
    assert.ok(got.every((b) => b.qty >= 3 && b.qty <= 6));
    assert.ok(got.some((b) => !b.profile) && got.some((b) => b.profile?.quality === 'fine'), 'plain and better ones');
    const elite = seeds.map((seed) => lootArrows(c, s, { seed, rank: 'E', type: 'elite' })).filter(Boolean);
    assert.ok(elite.every((b) => b.profile?.rank === 'E' && b.profile.quality !== 'common'));
    // booked at the end of a fight: one that fought with a bow, dead; the arrows go to Alaric like other loot
    const seed = seeds.find((x) => lootArrows(c, s, { seed: x, rank: 'F', type: 'elite' })?.profile);
    const id = seed.split('|')[1];
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'npc', name: 'Archer', status: 'dead', location: s.scene.location, at: s.scene.at, sheet: { inventory: {}, equipment: {}, gold: 0 } } } });
    const enc = { id: 'enc.l', combatants: { pc: { id: 'pc', side: 'pc', current: { hp: 10 }, fixed: {} },
        [id]: { id, side: 'hostile', current: { defeated: true }, fixed: { weapon_family: 'bow', rank: 'F', type: 'elite' } } }, participation: {}, defeated: [id] };
    const bundle = lootArrows(c, s, { seed, rank: 'F', type: 'elite' });
    const r = lootEvents(s, c, enc);
    const made = r.events.find((e) => e.t === 'object.created' && e.d.object.profile?.kind === 'ammo');
    assert.equal(made.d.object.qty, bundle.qty);
    assert.equal(made.d.object.holder.entity, 'pc');
    assert.ok(r.lines.includes(`${bundle.name} ×${bundle.qty}`), r.lines.join(' | '));
    for (const e of r.events) applyEvent(s, e);
    assert.equal(quiverOf(s, c).sorts.get(sortOf(c, bundle.profile)).units, bundle.qty, 'one sort, counted once');
    // a foe that did not shoot leaves none
    enc.combatants[id].fixed.weapon_family = 'sword';
    s.entities[id].looted = undefined;
    assert.ok(!lootEvents(s, c, enc).events.some((e) => e.d.object?.profile?.kind === 'ammo'));
});

// ------------------------------------------------------------------------------------------------ saves of before
test('Saves of before .318: a sheet without a quiver booking reads its plain arrows into the quiver; an old fight snapshot still shoots', () => {
    const s = ranger();
    delete s.entities.pc.sheet.quiver;
    assert.deepEqual(quiverOf(s, c).load, { [PLAIN]: 20 });
    boar(s, 'mon.a', 'MEDIUM');
    const ctx = fight(s, ['mon.a']);
    // a snapshot of before: ammo only, no reserve, no sorts
    const cur = ctx.enc.combatants.pc.current;
    for (const k of ['reserve', 'arrows', 'quiver_cap', 'ammo_active', 'quiver']) delete cur[k];
    const r = attackAction(ctx, 'pc', 'mon.a', 'ranger.aimed_shot', {});
    assert.deepEqual(r.ammo, { item: PLAIN, used: 1 });
});
