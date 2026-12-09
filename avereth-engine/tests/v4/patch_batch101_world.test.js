import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { playerTurnV4 } from '../../src/v4/turn.js';
import { applyEvent } from '../../src/state.js';
import { extractorCatalog } from '../../src/v4/catalog.js';
import { entranceOf } from '../../src/v4/living.js';
import { placeIdentity, placeParent, localKind } from '../../src/v4/place_refs.js';
import { habitatOf } from '../../src/v4/population.js';
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
const content = await loadProductContent();
const f = JSON.parse(fs.readFileSync(new URL('./fixtures/run22_prebatch.json', import.meta.url)));
export const base = () => applyWorld(structuredClone(f.purchase.state), content, structuredClone(f.purchase.answers[0]), { msg: f.purchase.i, prose: f.purchase.prose }).state;
const go = (s, to) => playerTurnV4(s, content, 'I go there.', { c: true, msg: 500, commands: [{ seq: 1, type: 'go', to, quote: 'I go there.' }] }).state;
const apply = (s, a) => applyWorld(s, content, a, { msg: 501, prose: 'He walks on.' });
const arrival = (at, seq = 1) => ({ seq, type: 'arrive', at, with: [], forced_by: null });
const person = (scene, seq = 2) => ({ seq, type: 'person.new', ref: 'vel', name: 'Vel', role: 'merchant', desc: [], at: scene, present: true, relevant: true, scene });
const expected = at => ({ 1: { arrived: true, at, with: [] } });
const parse = (s, a) => {
    const cat = extractorCatalog(s, content, { c: true });
    return parseExtraction(JSON.stringify(a), content.deltaVocab, { places: cat.places, objects: cat.objects, quests: cat.quests }, s.last.outcome.expected_keys,
        { sceneRequired: true, explicitArrivals: true, startScene: s.scene.at, state: s, content });
};
// Arch-P3/4 (§13.4.1, §13.8): an answer without an arrive delta was a repair diagnostic, he was not moved and the people of
// the target were refused → his ways arrive by default: no arrive issue, he is at Alderwatch, Vel is met there; no refusal
test('101 World: an expected-only arrival is the default arrival: no repair diagnostic, he is moved and meets the target NPC', () => {
    const s = go(base(), 'loc.alderwatch');
    const a = { scene: 'loc.alderwatch', expected: expected('loc.alderwatch'), deltas: [person('loc.alderwatch')] };
    assert.ok(!parse(s, a).issues.some(x => /arrive/.test(x.why)));
    const r = apply(s, a); assert.equal(r.state.scene.at, 'loc.alderwatch');
    const vel = Object.values(r.state.entities).find(e => e.name === 'Vel');
    assert.ok(vel && r.state.scene.present.includes(vel.id));
    assert.ok(!r.rejected.some(x => /arrival|arrive/.test(x.why)), JSON.stringify(r.rejected));
});
for (const refKind of ['id', 'new', 'reordered']) test(`101 World: canonical ${refKind} scene after an explicit arrival`, () => {
    const s = go(base(), 'loc.alderwatch'), p = s.places['loc.alderwatch'];
    const ref = { new: { name: p.name, kind: p.kind, parent: p.parent } };
    const scene = refKind === 'id' ? p.id : refKind === 'new' ? ref : { new: { parent: p.parent, kind: p.kind, name: p.name } };
    const a = { scene, expected: expected(ref), deltas: [arrival(ref), person(scene)] };
    const r = apply(s, a); assert.equal(r.state.scene.at, p.id);
    assert.ok(Object.values(r.state.entities).some(e => e.name === 'Vel' && r.state.scene.present.includes(e.id)));
    const replay = structuredClone(s); for (const e of JSON.parse(JSON.stringify(r.events))) applyEvent(replay, e);
    assert.deepEqual(replay, r.state);
});
// Arch-P3/4 (§13.4.1, §13.7.3): "arrived: false" kept him at the start → it is the halt (adapter): he is on the way to
// Glassmere (the realm road), never at its goal; the apple of the clerk who was with him at the start is his. The road variant
// (an arrive at the road with arrived:false) is the same halt in the line contract
test('101 World: elapsed travel time alone does not move the party before a local gift', () => {
    // .181 (P2-2): this fixture's own PULSE draw opens a travel window ("strange"), whose road stop is the engine's;
    // .101's rule (time alone moves nobody) is checked with the window closed. The open window with this very gift:
    // tests/v4/fix181_pulse_road_stop.test.js
    const was = content.rules.pulse.force;
    content.rules.pulse.force = { open: false };
    let s;
    try { s = go(base(), 'loc.glassmere'); } finally { content.rules.pulse.force = was; }
    const at = s.scene.at;
    const a = { scene: at, expected: { 1: { arrived: false, at: null, with: [] } }, deltas: [
        { seq: 1, type: 'object.new', name: 'Fresh travel apple', kind: 'item', qty: 1, holder: 'npc.npclodging_clerk', scene: at },
        { seq: 2, type: 'object.move', object: { new: 'Fresh travel apple' }, to: 'pc', qty: 1, scene: at },
        { seq: 3, type: 'time', minutes: 60 }
    ] };
    const road = 'realm.valedorn_crown';
    const r = apply(s, a); assert.equal(r.state.scene.at, road, 'on the way, not at the start and not at Glassmere');
    assert.equal(r.moves?.halt, 1);
    assert.ok(Object.values(r.state.objects).some(o => o.name === 'Fresh travel apple' && o.holder?.entity === 'pc'));
    a.scene = road; a.deltas.push(arrival(road, 4), person(road, 5));
    // ADAPTED MOCK (Arch-P3/4): the old answer's arrive at the road with arrived:false is his stop on the way; the adapter reads
    // an answer with an arrive as no halt, so the road variant is given as the contract has it: the halt, without the arrive
    const onRoadAnswer = { ...a, deltas: a.deltas.filter(d => d.type !== 'arrive') };
    const onRoad = apply(s, onRoadAnswer); assert.equal(onRoad.state.scene.at, road);
    assert.ok(Object.values(onRoad.state.objects).some(o => o.name === 'Fresh travel apple' && o.holder?.entity === 'pc'));
    const vel = Object.values(onRoad.state.entities).find(e => e.name === 'Vel');
    assert.ok(vel && onRoad.state.scene.present.includes(vel.id), 'Vel on the road with him');
});
// ADAPTED (Arch-P3, area model): no place carries a population of its own; the hunting ground is an area (a named
// landscape holding its populations), and a wilderness part named in it is a site of that area, its creatures' habitat
test('101 World: a wilderness part stays in its hunting area; comparison cannot create places', () => {
    const s = base(), id = 'loc.test_habitat';
    s.places[id] = { id, name: 'Reed habitat', kind: 'wilderness', parent: 'realm.valedorn_crown', realm: 'realm.valedorn_crown', populations: [{ anchor: 'wolf', species: 'wolf', levels: [1, 2] }] };
    const turn = go(s, id), ref = { new: { name: 'Northern reeds', kind: 'wilderness', parent: id } };
    const r = apply(turn, { scene: ref, expected: { 1: { arrived: false, at: null, with: [] } }, deltas: [arrival(ref)] });
    assert.equal(r.state.places[r.state.scene.at].parent, id);
    assert.equal(r.state.places[r.state.scene.at].kind, 'site');
    assert.equal(habitatOf(r.state, r.state.scene.at), id);
    const before = structuredClone(turn);
    parse(turn, { scene: ref, expected: {}, deltas: [person(ref)] }); assert.deepEqual(turn, before);
});
test('101 World: explicit arrival without GO remains refused', () => {
    const s = base(); s.last.outcome.auth.gos = []; s.last.outcome.auth.go = false;
    const r = apply(s, { scene: 'loc.glassmere', expected: {}, deltas: [arrival('loc.glassmere')] });
    assert.equal(r.state.scene.at, s.scene.at);
});

test('101 places: exact known gate alias is realm-scoped and ambiguity fails closed', () => {
    const s = base(), root = 'loc.test_gate', realm = 'realm.valedorn_crown';
    s.places[root] = {id: root, name: 'Glass Vault', kind: 'site', parent: realm, realm, dungeon: {real: true}};
    s.dungeons ||= {};
    s.dungeons[root] = {gate: {names: ['Cracked amber portal']}};
    const ref = parent => ({new: {name: 'Cracked amber portal', kind: 'site', parent}});
    assert.equal(entranceOf(s, content, ref(realm)), root);
    assert.equal(placeIdentity(s, ref(realm), content), root);
    assert.equal(entranceOf(s, content, ref('realm.elsewhere')), null);
    const other = 'loc.other_gate'; s.places[other] = {...s.places[root], id: other, name: 'Second Vault'}; s.dungeons[other] = structuredClone(s.dungeons[root]);
    assert.equal(entranceOf(s, content, ref(realm)), null);
});
// ADAPTED (Arch-P3, area model): the population ancestry of a nested section is gone; open country named in a section of
// a hunting area is a site of that area (place_refs.js localKind), climbing to the area itself (flat world)
test('101 places: a section of a hunting area keeps its area; ordinary building wilderness still normalizes', () => {
    const s = base(), realm = 'realm.valedorn_crown';
    s.places['loc.habitat'] = {id:'loc.habitat', kind:'wilderness', parent:realm, realm, populations:[{anchor:'wolf', species:'wolf', levels:[1, 2]}]};
    s.places['loc.section'] = {id:'loc.section', kind:'site', parent:'loc.habitat', realm};
    s.places['loc.ordinary'] = {id:'loc.ordinary', kind:'site', parent:realm, realm};
    assert.equal(localKind(s, 'wilderness', 'loc.section', true), 'site');
    assert.equal(placeParent(s, 'site', 'loc.section', true), 'loc.habitat');
    assert.equal(localKind(s, 'wilderness', 'loc.ordinary', true), 'wilderness');
    assert.equal(placeParent(s, 'wilderness', 'loc.ordinary', true), realm);
});
