// User29 AP4 · P17: NPC identity protection (Fachplan §6 P17, §16.1; GPT-FP06).
// #18/#20 established the absent wounded woodcutter Tam (npc.tam, met:false: known to Alaric only by hearsay). #152 brings
// the physicker's boy, whom the physicker calls "Tam", and the extractor gave his line the known id:
//   {"type":"person","ref":"npc.tam_boy","id":"npc.tam","name":"Tam","role":"physicker's boy",…,"here":true}
// Before: the woodcutter entered the physicker's shop (npc.tam, scene.entered). Now: three outcomes – a return with
// evidence, a namesake with evidence of a new person, otherwise identity_ambiguous (no merge, no new person).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyWorld } from '../../src/v4/world.js';
import { applyEvent } from '../../src/state.js';
import { sceneHandle } from '../../src/v4/scene_handles.js';
import { buildContext } from '../../src/context.js';
import { PC_LOOK_FACT } from '../../src/knowledge.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url)))).chat;
const BEFORE = foldChat(chat, 152).state;
const ORIGINAL = chat[152].extra.avereth.extraction.raw.deltas[0];
const PROSE = chat[152].mes;

const run = (state, lines, prose = PROSE, input) => {
    const s = structuredClone(state);
    if (input !== undefined) s.last.input = input;
    const r = applyWorld(s, content, { expected: {}, deltas: lines.map((l, i) => ({ seq: i + 1, ...l })) }, { msg: 152, prose });
    const npcs = (st) => Object.values(st.entities).filter((e) => e.kind === 'npc').map((e) => e.id);
    return {
        s: r.state, events: r.events,
        fresh: npcs(r.state).filter((id) => !state.entities[id]),
        present: r.state.scene.present.filter((x) => x !== 'pc'),
        refused: r.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule),
    };
};
const PERSON = (more = {}) => ({ type: 'person', ref: null, id: null, name: null, role: null, desc: [], here: true, away: null, home: null, home_change: null, armed: null, individual_rank: null, threat: null, relevant: null, unseen: null, ...more });
/** npc.tam as someone Alaric has met in person (seen him), elsewhere */
const metTam = () => {
    const s = structuredClone(BEFORE);
    delete s.entities['npc.tam'].met;
    applyEvent(s, { t: 'knowledge.gained', d: { who: 'npc.tam', about: PC_LOOK_FACT, stance: 'knows', source: 'witnessed', turn: s.turn, minute: s.clock.minute } });
    return s;
};

test('P17 original #152 (GPT-U29-01): the physicker\'s boy is a new person beside the absent woodcutter Tam – own ref, contrary work, the reply shows the boy by that name; no merge', () => {
    assert.equal(BEFORE.entities['npc.tam'].met, false, 'precondition: Tam known by hearsay only');
    assert.ok(!BEFORE.scene.present.includes('npc.tam'));
    for (const line of [ORIGINAL, { ...ORIGINAL, id: null }]) {
        const r = run(BEFORE, [line]);
        assert.deepEqual(r.refused, [], JSON.stringify(line));
        assert.equal(r.fresh.length, 1, 'the boy is created');
        const boy = r.s.entities[r.fresh[0]];
        assert.deepEqual([boy.name, boy.namesake_of], ['Tam', ['npc.tam']]);
        assert.deepEqual(r.present.sort(), ['npc.physicker', boy.id].sort(), 'the boy here, the woodcutter not');
        assert.ok(!r.events.some((e) => (e.t === 'scene.entered' && e.d.id === 'npc.tam') || (e.t === 'entity.updated' && e.d.id === 'npc.tam')), 'nothing written to npc.tam');
        assert.equal(sceneHandle(r.s, content, boy.id, { c: true }), "Tam (Physicker's Boy)");
    }
    // without a reference of its own the line only claims the known id: still open (no merge, no new person)
    const bare = run(BEFORE, [{ ...ORIGINAL, ref: null }]);
    assert.deepEqual([bare.refused, bare.fresh, bare.present], [['identity_ambiguous'], [], ['npc.physicker']]);
    // the evidence must be there: a reply that shows no boy, or a work that is not contrary, makes no new person
    const noBoy = run(BEFORE, [ORIGINAL], 'The physicker held out his palm. "Tam will fetch the lamp," he said.');
    assert.deepEqual([noBoy.refused, noBoy.fresh], [['identity_ambiguous'], []], 'no boy in the reply: open');
    const sameWork = run(BEFORE, [{ ...ORIGINAL, role: 'woodcutter' }]);
    assert.deepEqual(sameWork.fresh, [], 'his heard work: no new person (the first meeting of the hearsay Tam, existing rule)');
    // a reply that recognises the woodcutter is no new person
    const again = run(BEFORE, [ORIGINAL], `${PROSE}\nIt was Tam again, the same Tam from the woodcutters' camp.`);
    assert.deepEqual(again.fresh, []);
});

test('P17 namesake: distinct_from the woodcutter makes the boy a new person with namesake_of, its handle and card telling them apart', () => {
    const r = run(BEFORE, [{ ...ORIGINAL, id: null, distinct_from: 'npc.tam' }]);
    assert.deepEqual(r.refused, []);
    assert.equal(r.fresh.length, 1);
    const boy = r.s.entities[r.fresh[0]];
    assert.notEqual(boy.id, 'npc.tam');
    assert.equal(boy.name, 'Tam');
    assert.deepEqual(boy.namesake_of, ['npc.tam']);
    assert.deepEqual(r.present.sort(), ['npc.physicker', boy.id].sort());
    assert.equal(r.s.entities['npc.tam'].namesake_of, undefined);
    assert.equal(sceneHandle(r.s, content, boy.id, { c: true }), "Tam (Physicker's Boy)");
    const ctx = JSON.stringify(buildContext(r.s, content, { v4: true, input: 'I nod to the boy.' }));
    assert.match(ctx, /another person of the name: not Tam the woodcutter/);
    // the same ref in a second line of the answer is that one boy, no second (§6 P17 4.)
    const two = run(BEFORE, [{ ...ORIGINAL, id: null, distinct_from: 'npc.tam' }, PERSON({ ref: 'npc.tam_boy', armed: 'a lamp' })]);
    assert.equal(two.fresh.length, 1);
    assert.deepEqual(two.refused, []);
});

test('P17 contradiction: distinct_from naming the very id the line gives refuses the line', () => {
    const r = run(BEFORE, [{ ...ORIGINAL, distinct_from: ['npc.tam'] }]);
    assert.deepEqual(r.refused, ['identity_ambiguous']);
    assert.deepEqual(r.fresh, []);
    assert.deepEqual(r.present, ['npc.physicker']);
});

test('P17 returns with evidence: recognition, his own words, a heard feature, the person here; the line\'s name field alone is none', () => {
    // recognition: the reply's own words (returning) – words of recognition that are in the reply (GPT-U29-01: any quote is none)
    const LIMP = 'Tam again, limping on his bad hip, came in behind the boy.';
    let r = run(BEFORE, [{ ...ORIGINAL, returning: 'Tam again, limping on his bad hip' }], `${PROSE}\n${LIMP}`);
    assert.ok(r.present.includes('npc.tam'), 'words of recognition in the reply: his return');
    assert.deepEqual(r.fresh, []);
    r = run(BEFORE, [{ ...ORIGINAL, role: null, returning: 'the woodcutter from the camp' }], `${PROSE}\nIt was the woodcutter from the camp.`);
    assert.ok(r.present.includes('npc.tam'), 'a heard feature of his in the quote: his return');
    r = run(BEFORE, [{ ...ORIGINAL, returning: 'he said to the boy' }]);
    assert.ok(!r.present.includes('npc.tam'), 'an arbitrary quote of the reply is no recognition');
    r = run(BEFORE, [{ ...ORIGINAL, ref: null, returning: 'held the lamp at his back' }], `${PROSE}\nThe boy held the lamp at his back.`);
    assert.ok(!r.present.includes('npc.tam'), '"back" as a place is no return');
    r = run(BEFORE, [{ ...ORIGINAL, ref: null, returning: 'Tam was back from the camp' }], `${PROSE}\nTam was back from the camp.`);
    assert.ok(r.present.includes('npc.tam'), '"was back": his return');
    r = run(BEFORE, [{ ...ORIGINAL, ref: null, returning: 'he said to the boy' }]);
    assert.deepEqual([r.refused, r.present], [['identity_ambiguous'], ['npc.physicker']], 'an arbitrary quote is no recognition: open, no merge');
    r = run(BEFORE, [{ ...ORIGINAL, returning: 'Tam again, limping on his bad hip' }]);
    assert.ok(!r.present.includes('npc.tam'), 'a quote not in the reply is no evidence');
    // calledAs: only Alaric's own message, never the line's name field (GPT-FP06)
    r = run(BEFORE, [ORIGINAL], PROSE, 'I ask Tam how the hip is.');
    assert.ok(r.present.includes('npc.tam'));
    r = run(BEFORE, [{ ...ORIGINAL, ref: null }], PROSE, 'I pay the physicker.');
    assert.deepEqual(r.refused, ['identity_ambiguous'], 'the line\'s name field alone is no return');
    // a first meeting of someone known by hearsay: name and a heard feature (his work)
    r = run(BEFORE, [PERSON({ id: 'npc.tam', name: 'Tam', role: 'woodcutter', desc: ['limping on a stick'] })], 'A limping woodcutter came in. "Tam," he said, by way of a name.');
    assert.ok(r.present.includes('npc.tam'));
    assert.deepEqual(r.fresh, []);
    // the same name of someone here: the one here (existing rule)
    const here = structuredClone(BEFORE);
    applyEvent(here, { t: 'scene.entered', d: { id: 'npc.tam', band: null } });
    r = run(here, [{ ...ORIGINAL, id: null }]);
    assert.deepEqual([r.refused, r.fresh], [[], []]);
});

test('P17 returns of someone Alaric has met: a known id or whole name is his typed return; a reply introducing a new bearer of the name is a namesake', () => {
    const s = metTam();
    let r = run(s, [PERSON({ id: 'npc.tam', here: true })], 'Tam came back in from the yard.');
    assert.deepEqual(r.refused, []);
    assert.ok(r.present.includes('npc.tam'));
    // with a move of his work told (home_change): the same person, his new place (§6 P17: Ortswechsel mit Beleg)
    r = run(s, [PERSON({ id: 'npc.tam', name: 'Tam', role: 'porter', home_change: 'new_job', home: s.scene.at })], 'Tam was working here now, a porter for the physicker.');
    assert.ok(r.present.includes('npc.tam'));
    assert.equal(r.s.entities['npc.tam'].home, s.scene.at);
    // a new bearer the reply introduces as new, without recognition
    r = run(s, [PERSON({ ref: 'guildman', name: 'Tam', role: 'Guild runner' })], 'A young Guild runner named Tam put his head round the door.');
    assert.deepEqual(r.refused, []);
    assert.equal(r.fresh.length, 1);
    assert.deepEqual(r.s.entities[r.fresh[0]].namesake_of, ['npc.tam']);
    assert.ok(!r.present.includes('npc.tam'));
    // "NAME turned out to be a …" introduces a new bearer too (b18-rogue #366), also beside a second met bearer
    r = run(s, [PERSON({ ref: 'examiner', name: 'Tam', role: 'examiner' })], 'The examiner, when he came, was called up from the back. Tam turned out to be a long, stooped man with ink on his cuffs.');
    assert.deepEqual([r.refused, r.fresh.length], [[], 1]);
    assert.deepEqual(r.s.entities[r.fresh[0]].namesake_of, ['npc.tam']);
    const twoMet = structuredClone(s);
    applyEvent(twoMet, { t: 'entity.created', d: { entity: { id: 'npc.tam_miller', kind: 'npc', name: 'Tam', descriptors: ['miller'], status: 'alive', location: twoMet.scene.location, template: 'commoner' } } });
    applyEvent(twoMet, { t: 'knowledge.gained', d: { who: 'npc.tam_miller', about: PC_LOOK_FACT, stance: 'knows', source: 'witnessed', turn: twoMet.turn, minute: twoMet.clock.minute } });
    r = run(twoMet, [PERSON({ ref: 'examiner', name: 'Tam', role: 'examiner' })], 'Tam turned out to be a long, stooped man with ink on his cuffs.');
    assert.deepEqual([r.refused, r.fresh.length], [[], 1]);
    assert.deepEqual(r.s.entities[r.fresh[0]].namesake_of.sort(), ['npc.tam', 'npc.tam_miller']);
    // GPT-U29-01: a clear namesake beside the one here – the reply introduces a new bearer of contrary work, with a ref of
    // its own: a new person, the one here stays; the one here named by id, or of the same work, stays himself
    const present = structuredClone(s);
    applyEvent(present, { t: 'scene.entered', d: { id: 'npc.tam', band: null } });
    r = run(present, [PERSON({ ref: 'runner', name: 'Tam', role: 'Guild runner' })], 'A young Guild runner named Tam put his head round the door.');
    assert.deepEqual([r.refused, r.fresh.length], [[], 1]);
    assert.deepEqual(r.s.entities[r.fresh[0]].namesake_of, ['npc.tam']);
    assert.ok(r.present.includes('npc.tam'));
    r = run(present, [PERSON({ id: 'npc.tam', name: 'Tam', role: 'Guild runner' })], 'A young Guild runner named Tam put his head round the door.');
    assert.deepEqual([r.refused, r.fresh], [[], []], 'the line names him by id: him');
    r = run(present, [PERSON({ ref: 'woodcutter', name: 'Tam', role: 'woodcutter' })], 'The woodcutter, a man named Tam, nodded.');
    assert.deepEqual([r.refused, r.fresh], [[], []], 'the same work: the one here');
    r = run(present, [PERSON({ ref: 'runner', name: 'Tam', role: 'Guild runner' })], 'Tam looked up.');
    assert.deepEqual(r.fresh, [], 'no introduction of a new bearer: the one here');
    // a first personal meeting of the one known by hearsay, his heard work: him (as before)
    r = run(BEFORE, [PERSON({ ref: 'tam', name: 'Tam', role: 'woodcutter' })], 'A limping woodcutter came in. "Tam," he said.');
    assert.deepEqual([r.refused, r.fresh], [[], []]);
    assert.ok(r.present.includes('npc.tam'));
    // another name for that id: no silent renaming, an open identity
    r = run(s, [PERSON({ id: 'npc.tam', name: 'Bren' })], 'Bren came in.');
    assert.deepEqual(r.refused, ['identity_ambiguous']);
    assert.equal(r.s.entities['npc.tam'].name, 'Tam');
});

test('P17 the dead and several bearers: no presence, no new person without evidence; a namesake of the dead with distinct_from', () => {
    const s = metTam();
    applyEvent(s, { t: 'entity.status', d: { id: 'npc.tam', status: 'dead' } });
    let r = run(s, [PERSON({ name: 'Tam', role: 'woodcutter' })], 'Tam came in.');
    assert.deepEqual([r.refused, r.fresh, r.present], [['identity_ambiguous'], [], ['npc.physicker']]);
    r = run(s, [PERSON({ ref: 'tam_young', name: 'Tam', role: 'apprentice', distinct_from: 'npc.tam' })], 'An apprentice, Tam, came in.');
    assert.deepEqual(r.refused, []);
    assert.equal(r.fresh.length, 1);
    // two bearers elsewhere: identity_ambiguous, no booking
    const two = structuredClone(BEFORE);
    applyEvent(two, { t: 'entity.created', d: { entity: { id: 'npc.tam_miller', kind: 'npc', name: 'Tam', descriptors: ['miller'], status: 'alive', location: two.scene.location, template: 'commoner', met: false } } });
    r = run(two, [PERSON({ name: 'Tam', role: 'boy' })]);
    assert.deepEqual([r.refused, r.fresh], [['identity_ambiguous'], []]);
});

test('P17 diagnosis: a refused identity writes no name knowledge and no knowledge of anyone', () => {
    const r = run(BEFORE, [{ ...ORIGINAL, ref: null }]);
    assert.deepEqual(r.refused, ['identity_ambiguous']);
    assert.ok(!r.events.some((e) => e.t === 'knowledge.gained' && e.d.who === 'npc.tam'));
    assert.equal(r.s.entities['npc.tam'].known_name, BEFORE.entities['npc.tam'].known_name);
    const why = r.events.find((e) => e.t === 'delta.rejected').d.reason;
    assert.match(why, /npc\.tam/);
});
