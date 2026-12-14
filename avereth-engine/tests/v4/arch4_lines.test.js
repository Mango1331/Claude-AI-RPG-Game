// Arch-Paket 4 (Fachplan §13.7.1, §13.7.3): the extractor answers in JSON Lines, one line per thing; the one parser
// (src/v4/extract.js parseExtraction) reads each line on its own. A broken line is dropped and listed with its line number;
// the rest stands. An offer line is atomic (all of it or nothing). Per-action answers are answer lines.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { parseExtraction, worldVocab, emergencyVocab, EMERGENCY_TYPES, EXTRACTOR_VERSION, extractorSystem } from '../../src/v4/extract.js';

const content = await loadProductContent();
const vocab = worldVocab(content.deltaVocab, null);
const read = (lines, keys = {}, ids = {}) => parseExtraction(lines.join('\n'), vocab, ids, keys, {});

test('Arch-P4 lines: the contract version and line types (no envelope, no arrive, no person.new/enter/leave)', () => {
    assert.equal(EXTRACTOR_VERSION, 'extract-6.2-exp-u30'); // User30 .289 A2 (was extract-6.1-exp-u29, extract-6.0-exp-arch4)
    assert.equal(content.deltaVocab.version, 'delta-2.2-exp-u30'); // User30 .289 A2 (was delta-2.1-exp-u29, delta-2.0-exp-arch4)
    const types = content.deltaVocab.deltas.map((d) => d.type);
    for (const t of ['person', 'gone', 'creature', 'dead', 'object', 'object_moved', 'place', 'halt', 'position', 'aware', 'offer', 'coin.gift']) assert.ok(types.includes(t), t);
    for (const t of ['arrive', 'enter', 'leave', 'person.new', 'person.named', 'area', 'guild.branch', 'place.reported', 'creature.new']) assert.ok(!types.includes(t), t);
    const creature = content.deltaVocab.deltas.find((d) => d.type === 'creature');
    for (const f of ['population', 'band', 'level', 'life_stage']) assert.ok(!(f in creature.fields), f);
    const system = extractorSystem(vocab);
    assert.match(system, /JSON Lines|one line/i);
    assert.match(system, /gold/i);
});

test('Arch-P4 lines: a partial answer – the broken middle line is dropped with its line number, the others stand', () => {
    const r = read([
        '{"type":"person","ref":"smith","role":"smith","here":true}',
        '{"type":"fact","s":"smith", "p": "mood"',
        '{"type":"memory","text":"The smith nodded at him.","who":["smith"],"imp":6}',
    ]);
    assert.equal(r.valid, true);
    assert.equal(r.usable, 2);
    assert.equal(r.dropped, 1);
    assert.ok(r.errors.some((e) => /line 2/.test(e)), r.errors.join(' | '));
    assert.deepEqual(r.value.deltas.map((d) => [d.type, d.seq]), [['person', 1], ['memory', 3]]);
});

test('Arch-P4 lines: unknown types and invalid lines are dropped one by one; only broken lines is no valid answer', () => {
    const r = read(['{"type":"arrive","at":"loc.x"}', 'not json at all', '{"type":"creature","count":2}']);
    assert.equal(r.valid, false);
    assert.equal(r.usable, 0);
    assert.equal(r.dropped, 3);
    assert.ok(r.errors.some((e) => /line 1/.test(e) && /arrive/.test(e)), r.errors.join(' | '));
    assert.ok(r.errors.some((e) => /line 3/.test(e)), r.errors.join(' | '));
    // nothing to report and nothing asked: a valid empty answer
    const empty = read([]);
    assert.equal(empty.valid, true);
    assert.equal(empty.value.deltas.length, 0);
});

test('Arch-P4 lines: an offer line is atomic – a broken offer line books nothing of it, a whole one is one step', () => {
    const whole = read(['{"type":"offer","seller":"npc.mara","lines":[{"what":"bread","kind":"goods","qty":2,"price_gold":1,"said":"Two loaves, one gold"}]}']);
    assert.equal(whole.usable, 1);
    assert.equal(whole.value.deltas.length, 1);
    assert.equal(whole.value.deltas[0].type, 'offer');
    assert.equal(whole.value.deltas[0].lines.length, 1);
    const broken = read(['{"type":"offer","seller":"npc.mara","lines":[{"what":"bread","kind":"goods","qty":2,"price_gold":"one"}]}',
        '{"type":"memory","text":"Mara haggled.","who":["npc.mara"],"imp":6}']);
    assert.equal(broken.value.deltas.filter((d) => d.type === 'offer').length, 0, 'no part of a broken offer line');
    assert.equal(broken.dropped, 1);
    assert.equal(broken.value.deltas.length, 1);
});

test('Arch-P4 lines: per-action answers are answer lines of the asked steps; an unasked step is dropped', () => {
    const r = read(['{"type":"answer","step":"1","minutes":30,"done":true}', '{"type":"answer","step":"7","taken":true}'], { 1: 'activity' });
    assert.deepEqual(r.value.expected['1'], { minutes: 30, done: true });
    assert.equal(r.value.expected['7'], undefined);
    assert.equal(r.complete, true);
    assert.ok(r.errors.some((e) => /line 2/.test(e)), r.errors.join(' | '));
    const missing = read([], { 1: 'activity' });
    assert.equal(missing.complete, false);
    assert.deepEqual(missing.missing, ['1']);
});

test('Arch-P4 lines: a line naming a broken person line snaps onto a nameless person; a P line naming it stays open', () => {
    const r = read([
        '{"type":"person","ref":"stranger","here":"yes please"}',
        '{"type":"memory","text":"The stranger watched him.","who":["stranger"],"imp":6}',
        '{"type":"coin.gift","from":"stranger","gold":2,"why":"thanks","said":"Here, two gold","phase":"transferred","relation":"independent","money":{"quote":"two gold"}}',
    ]);
    const snapped = r.value.deltas.find((d) => d.type === 'person');
    assert.ok(snapped, 'the snapped nameless person');
    assert.equal(snapped.snapped, 'broken_person_line');
    assert.equal(snapped.here, true);
    assert.ok(r.value.deltas.some((d) => d.type === 'memory' && !d.open_identity));
    const gift = r.value.deltas.find((d) => d.type === 'coin.gift');
    assert.ok(gift?.open_identity, 'the P line is marked open, never applied to the snapped person');
});

test('Arch-P4 lines: the mapping onto the world handlers (one reader): gone, creature, dead, object_moved, place with function', () => {
    const r = read([
        '{"type":"gone","who":"npc.tam","where":"the mill"}',
        '{"type":"creature","ref":"pups","species":"wolf","count":3,"young":true}',
        '{"type":"dead","who":"npc.ossler","how":"found in the ditch"}',
        '{"type":"place","name":"Guild Hall of Fenmere","kind":"site","known":"told","function":"guild_hall"}',
        '{"type":"object","name":"brass key","holder":"npc.tam"}',
        '{"type":"object_moved","object":"brass key","to":"pc"}',
    ]);
    const types = r.value.deltas.map((d) => d.type);
    assert.deepEqual(types, ['leave', 'creature.new', 'dead', 'place.reported', 'guild.branch', 'object.new', 'object.move']);
    const pups = r.value.deltas[1];
    assert.equal(pups.life_stage, 'young');
    assert.equal(pups.count, 3);
    assert.ok(!('population' in pups) && !('band' in pups));
    assert.deepEqual(r.value.deltas.at(-1).object, { new: 'brass key' }, 'the thing of an object line of this answer by its name');
    assert.equal(r.value.deltas[3].how, 'told');
});

test('Arch-P4 lines: the emergency contract keeps the same parser with person, creature, object, place, halt, dead only', () => {
    assert.deepEqual([...EMERGENCY_TYPES].sort(), ['creature', 'dead', 'halt', 'object', 'person', 'place']);
    const e = emergencyVocab(vocab);
    assert.deepEqual(e.deltas.map((d) => d.type).sort(), ['creature', 'dead', 'halt', 'object', 'person', 'place']);
    const r = parseExtraction(['{"type":"person","name":"Tam","here":true}', '{"type":"memory","text":"x","who":["Tam"],"imp":6}'].join('\n'), e, {}, {}, {});
    assert.equal(r.value.deltas.length, 1);
    assert.equal(r.dropped, 1);
});
