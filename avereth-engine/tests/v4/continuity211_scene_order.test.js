import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';

const content = await loadProductContent();
const { start, prose, reports } = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/continuity211_wren_arrival.json.gz', import.meta.url))));
const farm = 'loc.halloran_steading';
const farmer = 'npc.marta_halloran';
const apply = (report, state = start) => applyWorld(state, content, report, { msg:48, prose });
/**
 * ADAPTED MOCK (Arch-P3/4, §13.4.3, §13.7.1): the recorded report in the JSON Lines contract, in story order. The old answer
 * declared the arrival late (arrive at a known id, which the adapter leaves to the default arrival); his GO "Marta's" had no
 * place id, so there is none: in the line contract the story reaching the steading is its place line (known here,
 * alaric_here, a known place by its id as ref) where the story reaches it, before Marta at the door. The recorded report
 * itself stays unchanged (derived copy).
 */
const storyOrder = (report) => ({ ...report, deltas: report.deltas.flatMap((d) => d.type === 'arrive' ? []
    : d.type === 'enter' ? [{ seq: d.seq - 0.5, type: 'place.reported', place: farm, alaric_here: true }, d] : [d]) });

test('C19 follow-up: an explicitly situated encounter survives a late arrival declaration, the original evidence and source order remain intact', () => {
    const original = structuredClone(reports[1]);
    // Arch-P3/4 (§13.4.3, §13.7.1, §13.8): late arrive + per-line scenes → the story-ordered line answer (storyOrder); the
    // source order (prints on the way, arrival, Marta at the door) is now the order of the lines
    const r = apply(storyOrder(original));
    assert.equal(r.state.scene.at, farm);
    assert.ok(r.state.scene.present.includes(farmer));
    assert.ok(r.events.some(e => e.t === 'fact.asserted' && e.d.fact.s === 'npc.tam' && e.d.fact.p === 'status' && e.d.fact.o.includes('lung-fever')));
    const arrival = r.events.findIndex(e => e.t === 'scene.moved' && e.d.at === farm);
    const entry = r.events.findIndex(e => e.t === 'scene.entered' && e.d.id === farmer);
    const track = r.events.findIndex(e => e.t.startsWith('thread.') && JSON.stringify(e.d).includes('Splayed prints'));
    assert.ok(track >= 0 && track < arrival && arrival < entry);
    assert.deepEqual(original, reports[1]);
    const persisted = structuredClone(start);
    JSON.parse(JSON.stringify(r.events)).forEach(e => applyEvent(persisted, e));
    assert.deepEqual(persisted, r.state);
});

test('earlier observations inherit their chronological scene; a report silent on the arrival lets the way arrive by default (N7 A)', () => {
    // Arch-P3/4 (§13.7.1): reports[0] → its story-ordered line answer (storyOrder): the steading's place line takes him there
    assert.equal(apply(storyOrder(reports[0])).state.scene.at,farm);
    const absent = structuredClone(reports[1]);
    absent.deltas = absent.deltas.filter(d => d.type !== 'arrive');
    absent.expected = {};
    const r = apply(absent);
    // Arch-P3/4 (§13.7.3, §13.8): no arrival, Marta refused for her scene (scene_context) → he stays at the cutting, nothing
    // is refused for its scene, and her presence line puts her where he is (presence follows the narration, snapped to the
    // current place); the fever is recorded (no scene check for D/V lines)
    // Mechanikrunde N7 A (ENT-423): start.scene.at → a report that puts him at no place and halts nothing lets his way to the
    // place not known yet ("Marta's") arrive by default: the engine makes that ordinary place and books the arrival. The
    // name does not match the known Halloran steading (no new name rule, §5): a near-duplicate place, the known limit of N7 A
    // (Umsetzungsbericht); Marta's line puts her where he is
    const made = r.state.scene.at;
    assert.notEqual(made, start.scene.at);
    assert.notEqual(made, farm);
    assert.equal(r.state.places[made].by, 'reply');
    assert.match(r.state.places[made].name, /Marta/);
    assert.ok(r.state.scene.present.includes(farmer));
    assert.ok(!r.rejected.some(e => e.rule === 'scene_context'));
    assert.ok(r.events.some(e => e.t === 'fact.asserted' && e.d.fact.s === 'npc.tam'));
});

// Arch-P3/4 (§13.7.2, §13.8): 'an already visited scene and an intervening mechanical delta preserve the chronology reported
// by the extractor' deleted – it only guarded the scene_context refusal of a line whose per-line scene (gone from the
// contract) came before its arrival; the order of a reply's places is no engine responsibility any more ("Ortsreihenfolge
// innerhalb einer Antwort"), the lines are applied in their order

test('a report can describe two encounters before their respective arrivals without moving the origin or expenditure', () => {
    const road = start.scene.at;
    const destination = 'loc.ashbridge';
    const report = {scene:destination, deltas:[
        {seq:1,type:'fact',s:'npc.mother_wren',p:'manner',o:'speaks softly',scene:road},
        {seq:2,type:'enter',who:farmer,scene:farm,evidence:'Marta waited at the threshold.'},
        {seq:3,type:'arrive',at:farm},
        {seq:4,type:'fact',s:farmer,p:'occupation',o:'farmer',scene:farm},
        {seq:5,type:'enter',who:'npc.watchman',scene:destination,evidence:'The watchman greeted him.'},
        {seq:6,type:'arrive',at:destination},
    ]};
    assert.ok(!apply(report).rejected.some(x => x.seq === 2 && x.rule === 'scene_context'));
    const denied = structuredClone(start);
    denied.last.outcome = {c:true, auth:{c:true,gos:[],timeCap:5}, expected_keys:{}};
    denied.last.input = 'I stay here. I only want directions.';
    const refused = apply({...reports[1], expected:{}}, denied);
    assert.equal(refused.state.scene.at, road);
    // Arch-P3/4 (§13.4.3, §13.7.3, §13.8): Marta and the fever refused with the unbooked arrival (scene_context) → no step,
    // no move and no time (the origin and the expenditure stay); the D/V lines are kept where he is: Marta's presence line
    // puts her with him (snapped to the current place), the fever is recorded
    assert.ok(!refused.events.some(e => e.t === 'scene.moved' || e.t === 'time.advanced'));
    assert.ok(!refused.rejected.some(e => e.rule === 'scene_context'));
    assert.ok(refused.state.scene.present.includes(farmer));
    assert.ok(refused.events.some(e => e.t === 'fact.asserted' && e.d.fact.s === 'npc.tam'));
});
