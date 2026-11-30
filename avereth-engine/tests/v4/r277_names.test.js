// .277 K1.2 (User21 R2-02): Alaric's given name, surname and full name are learned only as exactly that name and only
// from a source in the turn (his own words, someone here who knows it, a thing of his he holds); presence, travelling
// together or joining his party is no source. NPC memories and cards use the name the person actually knows.
// Fixture: the archived avereth records of testrun_10b/user-20261130-143042-276.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { reportToEvents } from '../../src/delta.js';
import { selfIntro, turnContext } from '../../src/engine.js';
import { pcIdentityFor, pcNamesKnown, memoryText, knows, PC_NAME_FACT, PC_FULL_NAME_FACT, PC_SURNAME_FACT } from '../../src/knowledge.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).map((l) => JSON.parse(l));
const at = (end) => { const f = foldChat(chat, end); assert.deepEqual(f.failures, []); return structuredClone(f.state); };
const learn = (s, item, msg = 14) => {
    const r = reportToEvents({ learn: [{ s: 'Alaric', p: 'name', how: 'witnessed', ...item }] }, s, content, { msg, prose: chat[msg]?.mes || '' });
    for (const e of r.events) applyEvent(s, e);
    return r;
};
const why = (r) => r.rejected.map((x) => x.reason).join(' | ');

test('User21 M14: Doran says "Red, was it?" beside the clerk who wrote "Red, Alaric": he knows "Red", not "Alaric"', () => {
    const s = at(15); // after M14: Doran and the clerk at the counter; the clerk knows the full name (M8)
    assert.equal(pcIdentityFor(s, 'npc.doran').level, 'seen', '.276: he had only seen him');
    assert.ok(pcNamesKnown(s, 'npc.clerk').full);
    const r = learn(s, { who: 'npc.doran', o: 'Red' });
    assert.equal(why(r), '');
    assert.ok(knows(s, 'npc.doran', PC_SURNAME_FACT));
    assert.ok(!knows(s, 'npc.doran', PC_NAME_FACT) && !knows(s, 'npc.doran', PC_FULL_NAME_FACT));
    assert.deepEqual(pcIdentityFor(s, 'npc.doran'), { level: 'name', label: 'Red', partial: 'surname' });
    assert.equal(s.facts[PC_SURNAME_FACT].visibility, 'secret');
    // his memories of Alaric use the name he knows, not "Alaric" and no longer "the stranger"
    const m = s.memories.find((x) => x.id === 'm.t7.seen.npc.doran');
    assert.equal(memoryText(s, m, 'npc.doran'), 'first saw Red at Adventurers\' Guild hall, Glassmere');
    assert.equal(memoryText(s, m, null), 'first saw Alaric at Adventurers\' Guild hall, Glassmere', 'the narrator\'s own view');
});

test('the narrator card says what he is known as: only the surname, never "Alaric"', () => {
    const s = at(25); // in the Dungeon with the four companions
    learn(s, { who: 'npc.doran', o: 'Red' }, 14); // as booked at M14 (the clerk was there)
    assert.ok(!knows(s, 'npc.doran', PC_SURNAME_FACT), 'the clerk is not here in the Dungeon: no source now');
    const counter = at(15);
    learn(counter, { who: 'npc.doran', o: 'Red' });
    const id = Object.keys(counter.knowledge['npc.doran']).find((k) => k === PC_SURNAME_FACT);
    applyEvent(s, { t: 'fact.asserted', d: { fact: counter.facts[PC_SURNAME_FACT] } });
    applyEvent(s, { t: 'knowledge.gained', d: { who: 'npc.doran', about: id, ...counter.knowledge['npc.doran'][id] } });
    const text = turnContext(s, content, { input: 'I ask Doran what he thinks of the beetles.', budget: 1600 }).text;
    const card = (text.split('Doran [npc.doran] —')[1] || '').split('\n•')[0];
    assert.match(card, /knows him only as "Red", NOT his given name/);
    assert.doesNotMatch(card, /does NOT know his name/);
});

test('no source, no name: the story putting his name into a mouth, a wrong name, someone absent', () => {
    const s = at(25); // nobody here knows any name of his; the player's message was a typed GO
    const leak = learn(s, { who: 'npc.tam', o: 'Alaric' }, 24);
    assert.match(why(leak), /nobody here gave npc.tam the name "Alaric"/);
    assert.equal(pcIdentityFor(s, 'npc.tam').level, 'seen');
    const wrong = learn(s, { who: 'npc.tam', o: 'Arthur' }, 24);
    assert.match(why(wrong), /is not a name of Alaric's/);
    const absent = learn(s, { who: 'npc.clerk', o: 'Red' }, 24);
    assert.match(why(absent), /not here/);
});

test('his own words are a source; a teller passes on only what they know; the full name holds the given name', () => {
    const s = at(25);
    s.last.input = '*I nod to them* Call me Red.';
    const r = learn(s, { who: 'npc.sera', o: 'Red' }, 24);
    assert.equal(why(r), '');
    assert.deepEqual(pcIdentityFor(s, 'npc.sera'), { level: 'name', label: 'Red', partial: 'surname' });
    s.last.input = 'Lets go on.';
    const told = learn(s, { who: 'npc.tam', o: 'Red', from: 'npc.sera', how: 'told' }, 24);
    assert.equal(why(told), '');
    assert.equal(s.knowledge['npc.tam'][PC_SURNAME_FACT].source, 'told:npc.sera');
    const more = learn(s, { who: 'npc.brenna', o: 'Alaric', from: 'npc.sera', how: 'told' }, 24);
    assert.match(why(more), /nobody here gave npc.brenna the name "Alaric"/, 'Sera knows only "Red"');
    s.last.input = 'My name is Alaric Red, by the way.';
    learn(s, { who: 'npc.brenna', o: 'Alaric Red' }, 24);
    assert.ok(knows(s, 'npc.brenna', PC_FULL_NAME_FACT) && knows(s, 'npc.brenna', PC_NAME_FACT));
    assert.equal(pcIdentityFor(s, 'npc.brenna').label, 'Alaric Red');
});

test('self-introduction: "call me Red" gives the surname alone, "I\'m red" with anger gives nothing', () => {
    const s = at(19); // after M18: the four are at the table with him
    const run = (input) => { s.last.input = input; const ev = []; selfIntro(s, (e) => { applyEvent(s, e); ev.push(e); }, 'Alaric Red'); return ev; };
    assert.deepEqual(run('*I go red in the face* I\'m red with embarrassment.').filter((e) => e.t === 'knowledge.gained'), []);
    const ev = run('Call me Red, all of you.');
    const got = ev.filter((e) => e.t === 'knowledge.gained').map((e) => e.d.who).sort();
    for (const id of ['npc.brenna', 'npc.doran', 'npc.sera', 'npc.tam']) assert.ok(got.includes(id), id);
    assert.ok(ev.filter((e) => e.t === 'knowledge.gained').every((e) => e.d.about === PC_SURNAME_FACT));
    assert.ok(!got.includes('npc.clerk'), 'the clerk already knows the full name');
    assert.equal(pcIdentityFor(s, 'npc.doran').label, 'Red');
    assert.equal(pcIdentityFor(s, 'npc.clerk').label, 'Alaric Red', 'the clerk keeps the full name');
});

test('documented reading: the clerk reads his name on the Guild plate the reply names (b19-warrior#354); without that reading, no source', async () => {
    const { default: zlib } = await import('node:zlib');
    const d = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../replay/corpus/b19-warrior.json.gz', import.meta.url))));
    const clerk = 'npc.npcguild_clerk_thornhollow';
    const prose = d.chat[354].mes;
    assert.match(prose, /glanced up at the Guild plate pinned to Alaric's chest/);
    const run = (text, item = {}) => {
        const s = structuredClone(foldChat(d.chat, 354).state);
        const r = reportToEvents({ learn: [{ who: clerk, s: 'Alaric', p: 'name', o: 'Alaric', how: 'witnessed', from: null, ...item }] }, s, content, { msg: 354, prose: text });
        for (const e of r.events) applyEvent(s, e);
        return { s, why: why(r) };
    };
    const read = run(prose);
    assert.equal(read.why, '');
    assert.ok(knows(read.s, clerk, PC_NAME_FACT));
    assert.equal(read.s.knowledge[clerk][PC_NAME_FACT].source, 'witnessed');
    // the extractor naming the plate itself (extract-5.27 rule) is the same source
    assert.equal(run(prose.replace(/He glanced up at the Guild plate pinned to Alaric's chest, checked/, 'He checked'), { from: 'obj.guild_plate' }).why, '');
    // the same words without the plate: the story puts his name into the clerk's mouth, nobody gave it to him
    const leak = run(prose.replace(/He glanced up at the Guild plate pinned to Alaric's chest, checked/, 'He checked'));
    assert.match(leak.why, /nobody here gave npc.npcguild_clerk_thornhollow the name "Alaric"/);
    assert.ok(!knows(leak.s, clerk, PC_NAME_FACT));
});
