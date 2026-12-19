// .319: the five findings of the independent review of .318 (recherche/AVERETH_MUNITION_318/02_GPT_GEGENREVIEW.md), each on
// its real path: CP318-01 a refill beside a shot in one turn, CP318-02 the chosen arrow on the sneak-and-ambush path and
// on a shot at a thing, CP318-03 conjured arrows on the told trade path, CP318-04 arrows and quivers named by the story,
// CP318-05 an arrow's effect for his own next attack. Deterministic; no model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { validateActionSelection, availableActions } from '../../src/action_input.js';
import { applyWorld } from '../../src/v4/world.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { tradeDraft } from '../../src/trade_input.js';
import { bookSale, heldAmmo } from '../../src/v4/trade.js';
import { itemProfile, priceOf, tableKey, wareKey, wornPiece } from '../../src/v4/items.js';
import { ammoProfile, sortOf, gainEvents, plainSort, quiverOf, objectSort, quiverProfile, quiverName, kept } from '../../src/v4/ammo.js';
import { turnPanel } from '../../src/display.js';

const c = await loadProductContent();
const PLAIN = plainSort(c);
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const T50 = R[99], TAM = T50.commands[0].to;

function ranger(plain = 25) {
    const g = new Game(c);
    g.turn('Warrior');
    g.turn('Heavy Slash and Guard');
    const s = g.state, sh = s.entities.pc.sheet;
    for (const id of ['ranger.aimed_shot', 'ranger.twin_shot']) sh.skills[id] = { ...sh.skills['warrior.heavy_slash'] };
    sh.equipment.weapon = 'starter_shortbow';
    sh.equipment.quiver = 'starter_quiver';
    sh.inventory.standard_arrow = plain;
    return s;
}
function boar(s, id, band, level, awareness = 'aware') {
    const profile = scaleCreature(c.anchors.get('boar'), level, 'normal', c);
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: ['boar'], anchor: 'boar', species: 'boar', status: 'alive', location: s.scene.location, profile } } });
    applyEvent(s, { t: 'scene.entered', d: { id, band, cover: 'none' } });
    applyEvent(s, { t: 'scene.awareness', d: { id, level: awareness } });
}
function give(s, p, n) {
    for (const e of gainEvents(s, c, 'pc', sortOf(c, p), p, n, { how: 'test' })) applyEvent(s, e);
    return sortOf(c, p);
}
const quiver = (s, text) => nativeAction(s, c, text, 1).state;
const shoot = (s, more = {}) => playerTurn(s, c, 'I shoot the boar.', { intent: { kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a', ...more }, c: true });
const ATT = { id: 'a', kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a' };
const REF = { id: 'r', kind: 'refill' };
const phase = (s, steps) => validateActionSelection({ id: 'p', kind: 'phase', steps }, s, c);
const pcRecords = (s) => s.last.outcome.records.filter((x) => x.actor === 'pc');

// ------------------------------------------------------------------------------------------------ CP318-01
test('CP318-01: a refill beside a shot, in either order; the shot makes room, the refill fills before the shot; one turn booked', () => {
    let s = ranger(25);
    boar(s, 'mon.a', 'LONG', 6);
    s = shoot(s).state; // 19 at hand, 5 in reserve
    assert.deepEqual([phase(s, [REF, ATT]).ok, phase(s, [ATT, REF]).ok], [true, true]);
    // a full quiver: only the shot first makes room; an empty one: only the refill first lets him shoot
    const full = structuredClone(s), empty = structuredClone(s);
    Object.assign(full.encounter.combatants.pc.current, { ammo: { [PLAIN]: 20 }, reserve: { [PLAIN]: 4 } });
    Object.assign(empty.encounter.combatants.pc.current, { ammo: { [PLAIN]: 0 }, reserve: { [PLAIN]: 24 } });
    assert.deepEqual([phase(full, [ATT, REF]).ok, phase(full, [REF, ATT]).reason], [true, 'His quiver is full.']);
    assert.equal(phase(empty, [REF, ATT]).ok, true);
    assert.match(phase(empty, [ATT, REF]).reason, /0 arrow\(s\) in the quiver/);
    // booked: one shot, then the room it made refilled; the pouch loses only the shot arrow; the STA of the shot only
    const v = phase(s, [ATT, REF]);
    const sta = s.encounter.combatants.pc.current.sta;
    const r = playerTurn(s, c, 'I shoot and refill.', { intent: v.mapped.intent, c: true });
    const mine = pcRecords(r.state).slice(-2);
    assert.deepEqual(mine.map((x) => x.kind), ['attack', 'refill']);
    assert.deepEqual([mine[0].ammo.used, mine[1].refill.n], [1, 2]);
    assert.equal(r.state.entities.pc.sheet.inventory.standard_arrow, 23);
    assert.deepEqual(r.state.entities.pc.sheet.quiver.load, { [PLAIN]: 20 });
    assert.equal(sta - mine[0].cost.amount, mine[0].cost.after, 'the refill costs no resource');
    // a refused combination books nothing: a quiver really full (a refill alone first), then refill before the shot
    const filled = playerTurn(s, c, 'I refill my quiver.', { intent: { kind: 'refill' }, c: true }).state;
    assert.deepEqual(filled.entities.pc.sheet.quiver.load, { [PLAIN]: 20 });
    const no = playerTurn(filled, c, 'I refill and shoot.', { intent: { ...v.mapped.intent, phase: [{ kind: 'refill' }, v.mapped.intent.phase[0]] }, c: true });
    assert.equal(no.state.last.outcome.illegal, 'His quiver is full.');
    assert.ok(!no.events.some((e) => e.t === 'item.changed' || e.t === 'ammo.loaded' || e.t === 'coin.changed'));
});

test('CP318-01: every sort of his reserve can be refilled, a special one too; the choice goes with the side action', () => {
    let s = ranger(25);
    const fine = give(s, ammoProfile(c, { rank: 'F', quality: 'fine' }), 4);
    boar(s, 'mon.a', 'LONG', 6);
    s = shoot(s).state;
    const offers = availableActions(s, c).actions.filter((a) => a.kind === 'refill');
    assert.deepEqual(offers.map((a) => a.ammo).sort(), [fine, PLAIN].sort());
    const v = phase(s, [{ ...ATT }, { ...REF, ammo: fine }]);
    assert.ok(v.ok, v.reason);
    const r = playerTurn(s, c, 'I shoot and take fine arrows.', { intent: v.mapped.intent, c: true });
    assert.deepEqual(pcRecords(r.state).at(-1).refill, { item: fine, n: 2, name: 'fine F-Rank Arrow' }, 'the room of the shot (19 → 18) and the one left before');
    assert.equal(r.state.entities.pc.sheet.quiver.load[fine], 2);
});

// ------------------------------------------------------------------------------------------------ CP318-02
test('CP318-02: sneaking closer and shooting an unaware foe takes the arrow he chose; a shot at a thing his active sort', () => {
    let s = ranger(10);
    const fine = give(s, ammoProfile(c, { rank: 'F', quality: 'fine' }), 5);
    s = quiver(s, `#quiver load ${fine}`);
    boar(s, 'mon.a', 'MEDIUM', 6, 'unaware');
    const v = phase(s, [{ id: 'm', kind: 'move', dir: 'closer', target: 'mon.a' }, { ...ATT, ammo: fine }]);
    assert.ok(v.ok, v.reason);
    assert.equal(v.mapped.intent.ammo, fine, 'the lowered single attack keeps the sort');
    const r = playerTurn(s, c, 'I sneak closer and shoot.', { intent: v.mapped.intent, c: true });
    const shot = pcRecords(r.state).find((x) => x.ammo);
    assert.deepEqual([shot.opening, shot.ammo.item], [true, fine]);
    assert.equal(r.state.entities.pc.sheet.inventory.standard_arrow, 10);
    // a shot at a thing (no fight): the sort he shoots by choice, as in a fight
    let w = ranger(10);
    const f2 = give(w, ammoProfile(c, { rank: 'F', quality: 'fine' }), 5);
    w = quiver(w, `#quiver load ${f2}`);
    w = quiver(w, `#quiver use ${f2}`);
    const t = playerTurn(w, c, 'I shoot the old bell.', { intent: { kind: 'ability_world', skill: 'ranger.aimed_shot', target_text: 'the old bell' }, c: true });
    assert.equal(t.state.last.outcome.ammo?.item, f2);
    assert.equal(quiverOf(t.state, c).sorts.get(f2).units, 4);
});

// ------------------------------------------------------------------------------------------------ CP318-03
test('CP318-03: conjured arrows find no buyer on the told path either: no bid recorded, no sale booked', () => {
    const s = structuredClone(T50.state);
    s.turn += 1;
    const p = ammoProfile(c, { rank: 'C', quality: 'fine', conjured: true });
    give(s, p, 3);
    const o = Object.values(s.objects).find((x) => x.holder?.entity === 'pc' && x.profile?.conjured);
    const prose = `Tam weighs the arrows. "30 gold for your three ${o.name}."`;
    const r = applyWorld(s, c, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'bid', buyer: TAM, lines: [{ object: o.id, qty: 3 }], price_gold: 30,
        said: '30 gold for your three', phase: 'firm', condition: null, pricing: { basis: 'total', quote: '30 gold for your three' } }] }, { msg: 700, prose });
    assert.ok(!r.events.some((e) => e.t === 'offer.created' && e.d.offer.bid), 'no bid');
    assert.ok(r.system.some((x) => /BID NOT RECORDED — .*conjured by his quiver/.test(x)), r.system.join('\n'));
    // the booking itself refuses too (an older bid, a direct call)
    const t = structuredClone(s);
    const sale = bookSale(t, () => {}, { ref: o.id, units: 3, buyer: TAM, gold: 30, what: o.name });
    assert.match(sale.error, /conjured by his quiver/);
    assert.equal(t.objects[o.id].holder.entity, 'pc');
    // a plain arrow is no conjured one: only that one is barred
    assert.equal(bookSale(structuredClone(s), () => {}, { ref: o.id, units: 3, buyer: 'npc.none', gold: 30 }).error, 'the buyer is not present');
});

// ------------------------------------------------------------------------------------------------ CP318-04
test('CP318-04: arrows and quivers named by the story are the gear market\'s own profiles; told prices give way to the guide price', () => {
    const named = (n) => itemProfile(c, { name: n });
    assert.deepEqual(['Fine E-Rank Arrow', 'exceptional F-Rank Frost Arrow', 'Fine F-Rank Quiver'].map((n) => [named(n).kind, named(n).quality, named(n).value_gold]),
        [['ammo', 'fine', 8], ['ammo', 'exceptional', 18], ['gear', 'fine', 40]]);
    assert.equal(named('exceptional F-Rank Frost Arrow').effect, 'frost');
    assert.equal(named('Frost Arrows'), null, 'a common arrow carries no effect: the plain template, as before');
    assert.equal(named('Standard Arrow'), null);
    assert.equal(named('fine C-Rank Arrow (conjured)').conjured, undefined, 'never conjured by a name');
    assert.deepEqual(named('exceptional Everfull Quiver').effects, [], 'Everfull only from C-Rank');
    assert.equal(named('Arrowroot'), null);
    // a told offer: the engine's profile at its guide price, the amount the story named is told
    let s = structuredClone(T50.state);
    s.turn += 1;
    s.entities.pc.sheet.gold = 200;
    const L = (what, qty, said) => ({ what, kind: 'goods', service: null, qty, price_gold: 1, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });
    const r = applyWorld(s, c, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: TAM, lines: [L('Fine F-Rank Quiver', 1, '1 gold'), L('Fine E-Rank Arrows', 2, '1 gold')] }] },
        { msg: 700, prose: 'Tam grins. "The fine quiver, 1 gold. Two fine arrows, 1 gold."' });
    s = r.state;
    s.turn += 1;
    const o = Object.values(s.offers).filter((x) => x.status === 'open' && x.seller === TAM && !x.bid).at(-1);
    assert.deepEqual(o.lines.map((l) => [l.what, l.qty, l.price_gold, l.profile.kind]), [['fine F-Rank Quiver', 1, 40, 'gear'], ['fine E-Rank Arrow', 2, 16, 'ammo']]);
    assert.ok(r.system.some((x) => /CONFIRMED PRICE — .*fine F-Rank Quiver · 40 Gold \(quoted 1 gold/.test(x)), r.system.join('\n'));
    // bought and worn like a quiver of the fletcher's
    const d = tradeDraft(s, c, { kind: 'trade.accept', party: TAM, offer: o.id, rows: o.lines.map((l) => ({ id: l.id, units: l.qty })) });
    assert.ok(d.ok, d.reason);
    resolveCommands(s, c, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: o.lines.map((l) => l.id), qty: null, quote: d.label, hudTrade: d.selection }], (e) => applyEvent(s, e), { c: true, msg: 701, text: d.label });
    assert.equal(s.entities.pc.sheet.gold, 144);
    const q = Object.values(s.objects).find((x) => x.holder?.entity === 'pc' && x.profile?.slot === 'quiver');
    s = nativeAction(s, c, `#equip ${q.id}`, 2).state;
    assert.equal(quiverOf(s, c).capacity, 25);
});

// ------------------------------------------------------------------------------------------------ CP318-05
test('CP318-05: a Frost or Barbed arrow\'s mark lasts through his own next turn (his next shot profits), then it is gone', () => {
    for (const effect of ['frost', 'barbed']) {
        let s = ranger(5);
        const k = give(s, ammoProfile(c, { rank: 'F', quality: 'exceptional', effect }), 6);
        s = quiver(s, `#quiver load ${k}`);
        boar(s, 'mon.a', 'LONG', 12);
        const marks = (x) => (x.encounter?.combatants['mon.a']?.current.effects || []).filter((e) => /Arrow$/.test(e.name)).length;
        const first = shoot(s, { ammo: k }).state;
        assert.equal(first.encounter.current, 'pc');
        assert.equal(marks(first), 1, `${effect}: still on the foe at his next turn`);
        const bare = structuredClone(first);
        bare.encounter.combatants['mon.a'].current.effects = bare.encounter.combatants['mon.a'].current.effects.filter((e) => !/Arrow$/.test(e.name));
        const next = (x) => shoot(x, { ammo: PLAIN });
        const a = next(first), b = next(bare);
        assert.ok(pcRecords(a.state).at(-1).strikes[0].final > pcRecords(b.state).at(-1).strikes[0].final, `${effect}: the marked foe takes more`);
        assert.equal(marks(a.state), 0, `${effect}: gone after his next turn`);
    }
    // a twin shot: its second strike already meets the mark of the first
    let s = ranger(5);
    const k = give(s, ammoProfile(c, { rank: 'F', quality: 'exceptional', effect: 'barbed' }), 6);
    s = quiver(s, `#quiver load ${k}`);
    boar(s, 'mon.a', 'MEDIUM', 20);
    const r = playerTurn(s, c, 'Twin shot.', { intent: { kind: 'attack', skill: 'ranger.twin_shot', target: 'mon.a', ammo: k }, c: true });
    const [one, two] = pcRecords(r.state).find((x) => x.skill === 'ranger.twin_shot').strikes;
    assert.ok(two.final >= one.final, `${one.final} then ${two.final}`);
});

// ------------------------------------------------------------------------------------------------ .320: G319-01 to 03
function toldPurchase(what, qty, gold, sheet = null) {
    let s = structuredClone(T50.state);
    s.turn += 1;
    if (sheet) s.entities.pc.sheet = structuredClone(sheet);
    s.entities.pc.sheet.gold = 100000;
    const said = `${gold} gold`;
    const line = { what, kind: 'goods', service: null, qty, price_gold: gold, said, effect: null, teaches: null,
        equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } };
    const r = applyWorld(s, c, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: TAM, lines: [line] }] },
        { msg: 700, prose: `Tam offers ${qty} × ${what} for ${said}.` });
    s = r.state;
    const offer = r.events.find(e => e.t === 'offer.created' && e.d.offer.seller === TAM)?.d.offer;
    assert.ok(offer, JSON.stringify(r.rejected));
    s.turn += 1;
    const draft = tradeDraft(s, c, { kind: 'trade.accept', party: TAM, offer: offer.id, rows: offer.lines.map(l => ({ id: l.id, units: l.qty })) });
    assert.ok(draft.ok, draft.reason);
    const before = s.entities.pc.sheet.gold;
    resolveCommands(s, c, [{ seq: 1, type: 'offer.accept', offer: offer.id, lines: offer.lines.map(l => l.id), qty: null, quote: draft.label, hudTrade: draft.selection }],
        e => applyEvent(s, e), { c: true, msg: 701, text: draft.label });
    assert.equal(before - s.entities.pc.sheet.gold, offer.lines[0].price_gold);
    return { s, line: offer.lines[0] };
}

test('G319-01: ordinary told arrows share the template and guide price, can be bought, loaded and spent', () => {
    for (const name of ['Arrow', 'Arrows', 'Standard Arrow', 'Standard Arrows', 'Common F-Rank Arrow', 'Common F-Rank Arrows']) {
        const { s, line } = toldPurchase(name, 3, 99, ranger(0).entities.pc.sheet);
        assert.equal(line.price_gold, 3, name);
        assert.equal(tableKey(c, line), 'goods:standard_arrow');
        assert.equal(wareKey(c, line), 'item:standard_arrow');
        const o = Object.values(s.objects).find(o => o.holder?.entity === 'pc' && o.name === name && o.source?.paid_each === 1);
        assert.ok(o, name);
        assert.equal(objectSort(c, o), PLAIN);
        assert.equal(o.profile?.effect, undefined);
        assert.equal(heldAmmo(s, c, 'pc')[PLAIN], 3);
        const loaded = quiver(s, '#quiver fill');
        assert.equal(quiverOf(loaded, c).load[PLAIN], 3);
        boar(loaded, 'mon.a', 'LONG', 12);
        const shot = shoot(loaded).state;
        assert.equal(shot.last.outcome.illegal, null);
        assert.ok(pcRecords(shot).some(r => r.ammo?.item === PLAIN && r.ammo.used === 1));
        assert.equal(heldAmmo(shot, c, 'pc')[PLAIN], 2);
    }
    for (const name of ['Arrowroot', 'Arrow Case', 'Frost Arrows', 'E-Rank Arrow', 'Fine F-Rank Arrow']) {
        assert.equal(tableKey(c, { kind: 'goods', what: name }), null, name);
        const profile = itemProfile(c, { name });
        assert.notEqual(objectSort(c, { name, profile }), PLAIN, name);
    }
});

test('G319-02: each canonical magic quiver name round-trips; told purchase retains the effect and charges its own price', () => {
    for (const fx of c.gear.ammunition.quiver.effects) {
        const rank = fx.min_rank || 'F';
        const p = quiverProfile(c, { rank, quality: 'superior', effect: fx.id });
        const name = quiverName(c, p);
        assert.deepEqual(itemProfile(c, { name }), p, name);
        const { s, line } = toldPurchase(name, 1, 1);
        assert.deepEqual(line.profile, p);
        assert.equal(line.price_gold, priceOf(c, p));
        const o = Object.values(s.objects).find(o => o.holder?.entity === 'pc' && o.name === name);
        assert.deepEqual(o.profile, p);
        if (rank !== 'F') {
            const refused = nativeAction(s, c, `#equip ${o.id}`, 2);
            assert.equal(refused.state.last.outcome.resolutions[0].reason, 'rank');
            s.entities.pc.sheet.level = c.rules.ranks.bands.find(b => b.rank === rank).min;
        }
        const equipped = nativeAction(s, c, `#equip ${o.id}`, 2);
        assert.equal(equipped.state.entities.pc.sheet.equipment.quiver?.profile?.effects?.[0]?.id, fx.id, JSON.stringify(equipped.state.last));
    }
    assert.deepEqual(itemProfile(c, { name: 'superior F-Rank Quiver (Everfull)' }).effects, []);
    assert.deepEqual(itemProfile(c, { name: 'fine C-Rank Quiver (Everfull)' }).effects, []);
    assert.deepEqual(itemProfile(c, { name: 'superior F-Rank Quiver (not Deep Quiver)' }).effects, []);
});

test('G319-03: a full thrifty quiver keeps the successful shot even when the trailing refill moves zero arrows', () => {
    let s = ranger(45);
    s.entities.pc.sheet.equipment.quiver = wornPiece(quiverProfile(c, { rank: 'F', quality: 'exceptional', effect: 'quiver_thrift' }), { id: 'q', name: 'Thrift' });
    boar(s, 'mon.a', 'LONG', 12);
    s = shoot(s).state;
    if (s.encounter.combatants.pc.current.ammo[PLAIN] < 40) s = playerTurn(s, c, 'I refill.', { intent: { kind: 'refill' }, c: true }).state;
    const start = s.encounter.combatants.pc;
    assert.equal(start.current.ammo[PLAIN], 40);
    assert.ok(start.current.reserve[PLAIN] > 0);
    const qty = heldAmmo(s, c, 'pc')[PLAIN];
    const sta = start.current.sta;
    const idFor = n => Array.from({ length: 100 }, (_, i) => 'enc.thrifttest' + i).find(id =>
        kept(start, 1, `${id}|${s.encounter.round}|${s.encounter.log.length}|pc|keep`) === n);
    for (const retain of [1, 0]) {
        const t = structuredClone(s);
        t.encounter.id = idFor(retain);
        assert.ok(t.encounter.id);
        assert.equal(phase(t, [REF, ATT]).reason, 'His quiver is full.');
        const v = phase(t, [ATT, REF]);
        assert.ok(v.ok, v.reason);
        const r = playerTurn(t, c, 'I shoot and refill.', { intent: v.mapped.intent, c: true });
        assert.equal(r.state.last.outcome.illegal, null);
        const [attack, refill] = pcRecords(r.state).slice(-2);
        assert.deepEqual([attack.kind, attack.ammo.used, attack.ammo.kept || 0, refill.kind, refill.refill.n],
            ['attack', 1-retain, retain, 'refill', 1-retain]);
        assert.equal(attack.cost.after, sta - attack.cost.amount);
        assert.ok(attack.strikes.some(strike => strike.hp_after < strike.hp_before));
        assert.equal(heldAmmo(r.state, c, 'pc')[PLAIN], qty - (1-retain));
        assert.deepEqual(r.state.entities.pc.sheet.quiver.load, { [PLAIN]: 40 });
        if (retain) assert.match(turnPanel(r.state, c), /Quiver still full: arrow kept/);
    }
});
