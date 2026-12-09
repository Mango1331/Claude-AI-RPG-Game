// .282 K7 – Ausrüstungsprofile und konkrete Stücke (Patchplan .282 §4 K7; S6, S7, S8-Rest; GPT-281-E6-01, E6-02/05, E6-03,
// E6-04, §9 Nr. 12 I3-Rest). "until .281" marks a case red on 8d49ec3a.
//   (1) S6/E6-01: a weapon a person is shown holding keeps its rank, quality and value, from the one table anyone's has.
//   (2) S7: at the first equipment of an E adventurer "a sword" is the E sword; a sword the story sets apart stays itself.
//   (3) S8-Rest: a weapon they actually hold when their sheet is first set is theirs as it is.
//   (4) E6-02/05: a concrete starter piece keeps its id when equipped and taken off; a thing typed as a tool is never worn.
//   (5) E6-03: a piece a companion wears is not sold out of their hands. (6) E6-04: moved loot carries its proceeds.
//   (7) I3-Rest: without a typed answer a weapon word that is not the thing's head noun makes no gear.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from '../../src/v4/commands.js';
import { bookPurchase } from '../../src/v4/trade.js';
import * as Items from '../../src/v4/items.js';

const content = await loadProductContent();
const fixture = JSON.parse(fs.readFileSync(new URL('./fixtures/run13_boards.json', import.meta.url)));
function meet(d, objects = []) {
    const s = structuredClone(fixture.states[8]);
    s.entities.pc.sheet.level = 1;
    s.last.outcome = { c: true, auth: { c: true, timeCap: 0 }, expected_keys: {} };
    const r = applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'person.new', present: true, relevant: true, threat: false, band: 'SHORT', armed: null, individual_rank: 'E', ...d }] }, { msg: 99 });
    const id = r.events.find((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc')?.d.entity.id;
    assert.ok(id, JSON.stringify(r.record?.rejected));
    return { s: r.state, id };
}
const KAEL = { ref: 'kael', name: 'Kael', role: 'mercenary', desc: ['scarred sellsword'] };
const { Dice } = await import('../../src/rng.js');
const Engine = await import('../../src/engine.js');
// the sheet as it is first set (a fight, a party; here directly), where the meeting did not set it yet
function weapon(m) {
    if (!m.s.entities[m.id].sheet) Engine.materialise(m.s, content, new Dice(m.s.rng.seed, m.s.rng.n), (e) => applyEvent(m.s, e), m.id);
    return m.s.entities[m.id].sheet.equipment.weapon;
}

test('(1) S6/E6-01: the weapon a person holds keeps rank, quality and value, of the one table', () => {
    const e = meet({ ...KAEL, armed: 'a fine E-Rank long sword' });
    const w = weapon(e);
    assert.deepEqual([w.profile?.rank, w.profile?.quality, w.atk, w.profile?.value_gold], ['E', 'fine', 20, 350], `until .281: ${JSON.stringify(w)}`);
    // an F fighter's "fine sword" has the market's values (until .281 ATK 8 against 14)
    const f = meet({ ref: 'bandit', name: 'Rook', role: 'bandit', desc: ['scarred'], armed: 'fine sword', individual_rank: null });
    assert.equal(weapon(f).atk, Items.itemProfile(content, { name: 'fine sword', balance: true }).atk);
});

test('(2) S7: "a sword" at the first equipment of an E adventurer is the E sword; a sword the story sets apart stays itself', () => {
    const plain = weapon(meet({ ...KAEL, armed: 'a sword' }));
    assert.equal(plain.profile?.rank, 'E', `until .281: an F sword (${JSON.stringify(plain)})`);
    const own = weapon(meet({ ...KAEL, armed: "her grandfather's rusty sword" }));
    assert.equal(own.profile?.rank, 'F', 'an established piece is never upgraded');
    assert.equal(own.profile?.quality, Items.itemProfile(content, { name: 'rusty sword', balance: true }).quality);
});

test('(3) S8-Rest: a weapon they hold when their sheet is first set is theirs as it is', async () => {
    const s = structuredClone(fixture.states[8]);
    s.last.outcome = { c: true, auth: { c: true, timeCap: 0 }, expected_keys: {} };
    const r = applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'person.new', ref: 'kael', name: 'Kael', role: 'mercenary', desc: ['scarred sellsword'], present: true, relevant: true, threat: false, band: 'SHORT', armed: null, individual_rank: null },
        { seq: 2, type: 'object.new', name: 'Notched Warhammer', kind: 'item', qty: 1, unit: null, holder: 'kael', for_quest: null, in: null, effect: null, equipment: true, teaches: null }] }, { msg: 99 });
    const id = r.events.find((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc').d.entity.id;
    const hammer = Object.values(r.state.objects).find((o) => o.name === 'Notched Warhammer');
    assert.ok(hammer?.profile, 'the warhammer is gear');
    // the sheet is set when it is first needed (a fight, a party): here, directly
    const st = r.state;
    const { Dice } = await import('../../src/rng.js');
    const eng = await import('../../src/engine.js');
    eng.materialise(st, content, new Dice(st.rng.seed, st.rng.n), (e) => applyEvent(st, e), id);
    assert.equal(st.entities[id].sheet.equipment.weapon.object, hammer.id, `until .281: the kit weapon (${st.entities[id].sheet.equipment.weapon.name})`);
});

test('(4) E6-02/05: a concrete starter piece keeps its id worn and taken off; a thing typed as a tool is never worn', () => {
    const s = structuredClone(fixture.states[8]);
    const dagger = { id: 'obj.k7.dagger', name: 'Starter Dagger', kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'bought', item: 'starter_dagger' }, delivery_origin: 'loc.test' };
    applyEvent(s, { t: 'object.created', d: { object: dagger } });
    const run = (cmd) => { const ev = []; resolveCommands(s, content, [cmd], (e) => { ev.push(e); applyEvent(s, e); }, { c: true, msg: 50 }); return ev; };
    run({ seq: 1, type: 'equip', object: 'obj.k7.dagger', slot: null, quote: 'I ready the dagger' });
    assert.equal(s.entities.pc.sheet.equipment.weapon?.object, 'obj.k7.dagger', `until .281: the slot held the template (${JSON.stringify(s.entities.pc.sheet.equipment.weapon)})`);
    run({ seq: 1, type: 'unequip', object: 'item.obj.k7.dagger', quote: 'I put the dagger away' });
    assert.deepEqual([s.objects['obj.k7.dagger']?.holder, s.objects['obj.k7.dagger']?.delivery_origin], [{ entity: 'pc' }, 'loc.test'], 'the same thing back, with its origin');
    // typed as a tool: no gear by the template's name
    applyEvent(s, { t: 'object.created', d: { object: { id: 'obj.k7.prop', name: 'Starter Longsword', kind: 'item', stack: false, qty: 1, unit: null, use: 'tool', holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'story' } } } });
    const ev = run({ seq: 1, type: 'equip', object: 'obj.k7.prop', slot: null, quote: 'I wield the prop sword' });
    assert.ok(!ev.some((e) => e.t === 'item.equipped'), 'until .281: worn as the Starter Longsword');
});

test('(5) E6-03: a piece a companion wears is not sold out of their hands; (6) E6-04: moved loot carries its proceeds', () => {
    const s = structuredClone(fixture.states[8]);
    const comp = 'npc.k7.brenna';
    s.entities[comp] = { id: comp, kind: 'npc', name: 'Brenna', status: 'alive', at: s.scene.at, sheet: { gold: 0, inventory: {}, equipment: { weapon: { id: 'obj.k7.sword', object: 'obj.k7.sword', name: 'Brenna\'s sword', slot: 'weapon', atk: 10 } } } };
    s.scene.present.push(comp);
    s.party = { members: { [comp]: { who: comp, mode: 'follow', combat: true } }, agreements: {}, claims: {} };
    s.objects['obj.k7.sword'] = { id: 'obj.k7.sword', name: 'Brenna\'s sword', kind: 'item', qty: 1, holder: { entity: comp }, marks: [], for_quests: [], source: { turn: 1, how: 'story' } };
    s.entities.pc.sheet.gold = 200;
    const offer = { id: 'offer.k7', seller: comp, at: s.scene.at, status: 'open', canon: false, turn: s.turn, lines: [{ id: 'l1', what: 'Brenna\'s sword', kind: 'goods', service: null, qty: 1, price_gold: 80, object: 'obj.k7.sword', terms: 'firm' }] };
    s.offers[offer.id] = offer;
    const r = bookPurchase(s, (e) => applyEvent(s, e), { offer, picks: [{ line: offer.lines[0], units: 1, gold: 80 }], gold: 80, objectId: (w) => `obj.k7.${w}`, content });
    assert.match(r.error || '', /still wears/, 'until .281: bought while she wore it');
    // (6) the reducer: a moved piece under a proceeds agreement carries it
    applyEvent(s, { t: 'object.moved', d: { id: 'obj.k7.sword', to: { entity: 'pc' }, proceeds: 'party.agreement.k7' } });
    assert.equal(s.objects['obj.k7.sword'].source.proceeds, 'party.agreement.k7', 'until .281: no proceeds on moved loot');
});

test('(7) I3-Rest: without a typed answer, "sword belt" is no weapon; "iron sword" is', () => {
    const s = structuredClone(fixture.states[8]);
    s.last.outcome = { c: true, auth: { c: true, timeCap: 0 }, expected_keys: {} };
    const r = applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas: [
        { seq: 1, type: 'object.new', name: 'sword belt', kind: 'item', qty: 1, unit: null, holder: 'here', for_quest: null, in: null, effect: null, equipment: null, teaches: null },
        { seq: 2, type: 'object.new', name: 'iron sword', kind: 'item', qty: 1, unit: null, holder: 'here', for_quest: null, in: null, effect: null, equipment: null, teaches: null }] }, { msg: 99 });
    const by = (n) => Object.values(r.state.objects).find((o) => o.name === n);
    assert.notEqual(by('sword belt')?.profile?.kind, 'gear', 'until .281: a sword belt with weapon values');
    assert.equal(by('iron sword')?.profile?.kind, 'gear');
});
