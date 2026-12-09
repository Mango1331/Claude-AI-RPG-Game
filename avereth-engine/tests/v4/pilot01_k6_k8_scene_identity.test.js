// K6 + K8 (pilot 01 B6/B7/B11/B12, FACHPLAN_PILOT01_KORREKTUREN §7, §9; decisions D4, D6).
//   K6a: the correction after a refused scene names where Alaric is at the end of the reply, not where he stood at that
//        step (T61 → T62: "remains at the Woolpack" beside a header at the crossroads cairn).
//   K6b (D4): only the extractor guidance: a known person called by their role is that person; no merging of ids.
//   D6:  only the extractor guidance: a pack acting together is one creature.new with its count.
//   K8-1: a name fact of a person whose value is Alaric's name is a mixed-up subject (T16: "Wat Dodd name = Alaric Red").
//   K8-2: a role written as the word "null" is no role (T11: Widow Hessa's occupation and first descriptor "null").
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { pilot, upTo, replyCase, events, rejected, valid, withRide } from './pilot01_lib.js';

const content = await loadProductContent();
const only = (i, seqs) => {
    const a = structuredClone(pilot[i].extra.avereth.extraction.raw);
    a.deltas = a.deltas.filter((d) => seqs.includes(d.seq));
    return JSON.stringify(a);
};
const facts = (s, id, p) => Object.values(s.facts || {}).filter((f) => f.s === id && (!p || f.p === p));

test('K6a original T61: after the arrival at the crossroads the correction no longer says he remains at the Woolpack', async () => {
    const { chat, r } = await replyCase(content, 122, { chat: withRide(upTo(122)) });
    // Arch-P3/4 (§13.7.1, §13.7.3, §13.8): the yard line refused as another scene (scene_context) and told as "took place in
    // a scene the engine did not book … Alaric is at crossroads cairn" → lines carry no scene and nothing is refused or
    // corrected for one: the ride (his step here) ends at the crossroads cairn, and no correction speaks of the Woolpack or
    // of an unbooked scene
    assert.equal(rejected(r, 'scene_context').length, 0);
    assert.equal(valid(chat, content).scene.at, 'loc.crossroads_cairn_on_the_south_road');
    assert.ok(!r.corrections.some((c) => /remains at the Woolpack|did not book/.test(c)), r.corrections.join(' | '));
});

test('.190 A2/D2 original T61: going to the yard and asking the carter for his seat – .286 the ride he asked for ("Ready for that seat to the crossroads?") ends where the story has him, the check of his step kept as diagnosis', async () => {
    // .190–.285: no ride, the crossroads unreached (refused: not where his step goes, the Woolpack yard). .286: his own step's end
    // is where the report puts him – at the crossroads cairn with the carter, the place made once
    const { chat, r } = await replyCase(content, 122);
    const s = valid(chat, content);
    // Arch-P3/4 (§13.4.1, §13.4.3, §13.8): .286 his step ends where the report puts him (the crossroads cairn), the check of
    // his step kept as diagnosis (c_open) → his GO arrives by default at the yard; the cairn out on the south road is
    // another area without a step of his: never booked, only known; no arrival check or its diagnosis is left; the
    // carter he greets is with him at the yard
    assert.equal(s.places[s.scene.at].name, 'the Woolpack yard');
    assert.ok(s.places['loc.crossroads_cairn_on_the_south_road'], 'the place is known');
    assert.ok(s.scene.present.includes('npc.carter'));
    assert.ok(!(r.rejected ?? []).some((x) => x.type === 'arrive' && x.rule === 'passage'));
    assert.equal((r.events || []).find((e) => e.t === 'extract.applied')?.d?.c_open, undefined);
});

test('K6a counter: a refused scene without a later arrival keeps the old correction, once', async () => {
    const { chat, r } = await replyCase(content, 122, { answer: only(122, [2]) });
    // Arch-P3/4 (§13.4.1, §13.7.3, §13.8): the yard line refused (scene_context), he remains at the Woolpack with the
    // correction "The other scene was not reached …" → his GO arrives by default at the yard, the carter's name there is
    // booked, nothing is refused and no scene correction is told
    assert.equal(rejected(r, 'scene_context').length, 0);
    const s = valid(chat, content);
    assert.equal(s.scene.at, 'loc.ashbridge.the_woolpack.the_woolpack_yard');
    assert.equal(s.entities['npc.carter'].name, 'Torv');
    assert.deepEqual(r.corrections.filter((c) => /other scene was not reached|did not book|remains at/.test(c)), []);
});

test('K6b/D4 and D6: guidance only – a known person by their role is that person; a pack acting together is one creature.new', () => {
    // Arch-P3/4 (§13.5, §13.7.1, §13.7.2): the PERSON CONTINUITY rule and the creature.new summary of the old contract →
    // the line contract's own guidance: a known person by their id (the engine itself binds an unnamed person of an
    // established role, §13.5), a new one once; a group of one kind is one creature line with its count
    const people = content.deltaVocab.rules.find((x) => /^People:/.test(x));
    assert.match(people, /a known person by their id, also when they come back \(person with here true\); a new one once/);
    assert.match(content.deltaVocab.deltas.find((d) => d.type === 'person').summary, /a known one by id \(PRESENT or CATALOG\), a new one by a short ref of your own/);
    const creature = content.deltaVocab.deltas.find((d) => d.type === 'creature').summary;
    assert.match(creature, /\(count for a group of one kind\)/);
});

test('K8-1 original T16: "name = Alaric Red" learned with the carter as its subject is his name, never the carter\'s', async () => {
    // the original learn alone (seq 2); see the patchnote for the whole answer under the test-mode ownership check
    // .279 (User22 M8/M24, K1.2): the learner reported as the subject of one of Alaric's names is read as meant (the
    // carter is not called that himself); until .278 the item was refused (identity_subject) and only his own words booked
    const { chat, r } = await replyCase(content, 32, { answer: only(32, [2]) });
    assert.equal(rejected(r, 'identity_subject').length, 0);
    const s = valid(chat, content);
    assert.equal(facts(s, 'npc.npccarter_hazel', 'name').length, 0);
    // what he really learned (Alaric told him his name, the player's message) stays: knowledge of f.pc.name, no other
    assert.deepEqual(events(r, 'knowledge.gained').map((e) => [e.d.who, e.d.about]), [['npc.npccarter_hazel', 'f.pc.name'], ['npc.npccarter_hazel', 'f.pc.given_full_name']]);
});

test('K8-1 the same as a plain fact is refused too; a name fact of his own name and what someone learns of Alaric stay', async () => {
    const answer = (deltas) => JSON.stringify({ scene: 'here', expected: {}, deltas });
    const fact = await replyCase(content, 32, { answer: answer([{ scene: null, seq: 1, type: 'fact', s: 'npc.npccarter_hazel', p: 'name', o: 'Alaric Red' }]) });
    // Arch-P3/4 (§13.7.3): refused (identity_subject) → the line is not booked and snaps (identity_subject) instead of a
    // refusal: the carter gets no name "Alaric Red"
    assert.equal(rejected(fact.r, 'identity_subject').length, 0);
    assert.ok(events(fact.r, 'extract.applied')[0]?.d.snaps?.some((x) => x.rule === 'identity_subject'));
    assert.equal(facts(valid(fact.chat, content), 'npc.npccarter_hazel', 'name').length, 0);
    const pc = await replyCase(content, 32, { answer: answer([{ scene: null, seq: 1, type: 'learn', who: 'npc.npccarter_hazel', s: 'pc', p: 'name', o: 'Alaric Red', how: 'told' }]) });
    assert.equal(rejected(pc.r).length, 0, rejected(pc.r).map((e) => e.d.reason).join(' | '));
    assert.ok(events(pc.r, 'knowledge.gained').some((e) => e.d.who === 'npc.npccarter_hazel'));
    const own = await replyCase(content, 32, { answer: answer([{ scene: null, seq: 1, type: 'fact', s: 'npc.npccarter_hazel', p: 'trade', o: 'hauls hazel poles for Alaric and others' }]) });
    assert.equal(rejected(own.r, 'identity_subject').length, 0, 'only a name fact is judged');
});

test('K8-2 original T11: Widow Hessa with role "null" gets no occupation "null" and no descriptor "null"', async () => {
    const { chat } = await replyCase(content, 22);
    const s = valid(chat, content);
    const hessa = Object.values(s.entities).find((e) => e.name === 'Widow Hessa');
    assert.ok(hessa);
    assert.ok(!hessa.descriptors.includes('null'), hessa.descriptors.join(', '));
    assert.equal(facts(s, hessa.id, 'occupation').length, 0);
    assert.deepEqual(hessa.descriptors.slice(0, 3), ['half blind', 'sent for the guild about the gnasher', "won't leave the mill"]);
});

test('K8-2 counter: a real role still becomes occupation and first descriptor', async () => {
    const a = structuredClone(pilot[22].extra.avereth.extraction.raw);
    for (const d of a.deltas) if (d.type === 'person.new') d.role = 'miller';
    const { chat } = await replyCase(content, 22, { answer: JSON.stringify(a) });
    const s = valid(chat, content);
    const hessa = Object.values(s.entities).find((e) => e.name === 'Widow Hessa');
    assert.equal(hessa.descriptors[0], 'miller');
    assert.equal(facts(s, hessa.id, 'occupation')[0]?.o, 'miller');
    assert.ok(foldChat(upTo(22).slice(0, 22)).state.entities.pc);
});
