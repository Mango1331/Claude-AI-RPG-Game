// .280 R2 – one reading of the reply's evidence and NPC continuity (Fable code review .279 F8–F11, the GPT probes after
// GPT-279-02–04; ENT-309, ENT-314). His own name is learned only from an introduction he speaks to a legitimate
// listener (one reading for the engine and the learn path, F8); only a fact that carries a name, written as a name,
// teaches it (F9); a document is read by the one whose clause has it, and a denied reading is none; a tag names its
// speaker by a verb of speech, a relative clause by the person it hangs on; the reported statement must say what the
// quote says (or the report's own verbatim copy names the quote); memories keep his full name as one placeholder (F10);
// what someone does now lives with the scene, and a mixed description keeps its role (F11).
// Fixture: the User22 originals (tests/v4/fixtures). "until .279" marks a case red on eddeb001.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { reportToEvents } from '../../src/delta.js';
import * as W from '../../src/v4/world.js';
const { applyWorld } = W;
const rolePart = W.rolePart || (() => 'not in this build');
import { pcNameSourceCheck, spokeBeforeLeaving, pcNameEvents, pcNamesKnown, memoryText, truth, factLive, PC_SURNAME_FACT, knows } from '../../src/knowledge.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const MAREN = 'npc.maren', DOLE = 'npc.dole', L = 'npc.r280_listener';
/** The Guild hall at User22 M54 with a listener who knows no name of his; Maren and Dole know his given name. */
function hall(input = '') {
    const s = structuredClone(foldChat(chat, 54).state);
    s.entities[L] = { ...structuredClone(s.entities[MAREN]), id: L, name: 'Tobin', known_name: undefined };
    s.scene.present.push(L);
    for (const k of Object.keys(s.knowledge?.[L] || {})) delete s.knowledge[L][k];
    for (const who of [MAREN, DOLE]) for (const e of pcNameEvents(s, who, 'given', 'told:pc', { turn: s.turn, minute: s.clock.minute })) applyEvent(s, e);
    s.last = { ...s.last, input };
    return s;
}
const src = (s, who, from, prose, input = '') => pcNameSourceCheck(s, who, 'given', { from, prose, input, present: s.scene.present });

// ------------------------------------------------------------------------------------------------ F8
test('F8: a third-person line, a thought or a refusal is no introduction of his name', () => {
    for (const input of ['Alaric waits by the counter and says nothing.', '*I keep quiet. Nobody here needs to know I am Alaric.* I wait by the counter.', 'I refuse to tell you my name is Alaric.']) {
        const s = hall(input);
        assert.ok(src(s, L, null, 'He waits.', input).why, `until .279: told:pc (${input})`);
        assert.ok(src(s, L, 'pc', 'He waits.', input).why, `until .279: told:pc with from pc (${input})`);
    }
});
test('F8: an introduction he speaks is heard by those here (protection); hidden, a stranger does not hear it', () => {
    for (const input of ['"My name is Alaric," I say.', 'I tell him that my name is Alaric.', 'Hello, I\'m Alaric.']) assert.equal(src(hall(input), L, 'pc', '', input).source, 'told:pc', input);
    const hidden = hall('My name is Alaric.');
    hidden.scene.concealed = ['pc'];
    assert.ok(src(hidden, L, 'pc', '', 'My name is Alaric.').why, 'until .279: a stranger learned it from the learn path while he was hidden');
});

// ------------------------------------------------------------------------------------------------ F9
test('F9: the colour "red" of his scarf is no surname "Red"; only a fact that carries a name, written as a name', () => {
    const s = hall('I pull my red scarf tighter and wait by the counter.');
    for (const e of reportToEvents({ learn: [{ who: L, s: 'Alaric', p: 'scarf_colour', o: 'red', how: 'witnessed' }] }, s, content, { msg: 109, prose: 'Tobin glances at the red scarf at his throat.' }).events) applyEvent(s, e);
    assert.equal(pcNamesKnown(s, L).surname, false, 'until .279: knows him as "Alaric Red"');
    // protection: what he was registered under, with a source this turn (his own introduction), is his name
    const r = hall('My name is Alaric Red.');
    for (const e of reportToEvents({ learn: [{ who: L, s: 'Alaric', p: 'registered_name', o: 'Alaric Red', how: 'witnessed' }] }, r, content, { msg: 109, prose: 'Tobin writes it down.' }).events) applyEvent(r, e);
    assert.equal(pcNamesKnown(r, L).full, true);
});

// ------------------------------------------------------------------------------------------------ documents (GPT probes)
test('a document is read by the one whose clause has it; taking it without reading it reads nothing', () => {
    const s = hall();
    // the listener stands in for Maren (who already knows the name): the same sentences, for one who does not
    assert.ok(src(s, L, 'obj.guild_plate', 'Tobin takes the Guild plate without reading it.').why, 'until .279: read:obj.guild_plate');
    assert.ok(src(s, L, 'obj.guild_plate', 'Tobin looks at Dole as he reads the Guild plate.').why, 'until .279: Tobin read it (Dole did)');
    assert.ok(src(s, L, 'obj.guild_plate', 'Tobin looks at Dole, who reads the Guild plate.').why);
    // protection
    assert.equal(src(s, L, 'obj.guild_plate', 'Tobin reads the Guild plate.').source, 'read:obj.guild_plate');
    assert.equal(src(s, L, 'obj.guild_plate', 'Dole hands it over. Tobin turns the Guild plate in his fingers and reads it.').source, 'read:obj.guild_plate');
    assert.equal(src(s, L, 'obj.guild_plate', 'Dole looks away as Tobin reads the Guild plate.').source, 'read:obj.guild_plate');
});
test('the general learn path takes a document only from the one who reads it', () => {
    const s = hall();
    const learn = (prose) => applyWorld(structuredClone(s), content, { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'learn', who: L, s: 'pc', p: 'rank', o: 'Novice', how: 'witnessed', from: 'Guild plate' }] }, { msg: 109, prose });
    assert.ok(learn('Tobin looks at Dole as he reads the Guild plate.').rejected.some((r) => r.rule === 'knowledge_source'), 'until .279: booked');
    assert.ok(!learn('Tobin reads the Guild plate.').rejected.length);
});

// ------------------------------------------------------------------------------------------------ speaker (GPT probes)
test('a beat after a quote is no tag; a relative clause names the person it hangs on', () => {
    const s = hall();
    assert.ok(src(s, L, DOLE, '"Alaric," Dole looked startled.').why, 'until .279: told:npc.dole');
    assert.ok(src(s, L, DOLE, 'Dole looked at Maren, who whispered, "Alaric."').why, 'until .279: told:npc.dole');
    assert.equal(src(s, L, MAREN, 'Dole looked at Maren, who whispered, "Alaric."').source, `told:${MAREN}`);
    // protection: tags with a verb of speech, a coordinated tag, reading aloud
    assert.equal(src(s, L, DOLE, '"Alaric," Dole said.').source, 'told:npc.dole');
    assert.equal(src(s, L, DOLE, '"That is Alaric!" Dole whispered.').source, 'told:npc.dole');
    assert.equal(src(s, L, DOLE, 'Dole turned to Maren and said, "Alaric."').source, 'told:npc.dole');
    assert.equal(src(s, L, DOLE, '"Alaric," Dole reads out.').source, 'told:npc.dole');
});

// ------------------------------------------------------------------------------------------------ departure (GPT probe)
test('the statement before leaving must say what the quote says: "I will not join tomorrow" is no promise to join', () => {
    const s = hall();
    const went = (prose, statement, said = null) => spokeBeforeLeaving(s, DOLE, prose, s.scene.present, statement, said);
    assert.equal(went('"I will not join tomorrow," Dole said. Dole walked out.', 'Dole will join Alaric tomorrow'), false, 'until .279: true');
    assert.equal(went('"I will join tomorrow," Dole said. Dole walked out.', 'Dole will join Alaric tomorrow'), true);
    assert.equal(went('"I will not join tomorrow," Dole said. Dole walked out.', 'Dole will not join Alaric tomorrow'), true, 'the refusal itself, reported');
    // the report's own verbatim copy names the quote (FV5: a typed field, the engine checks speaker and time)
    assert.equal(went('"Count me in tomorrow, at first light," Dole said. Dole walked out.', 'Dole agrees to come along', 'Count me in tomorrow'), true);
    assert.equal(went('Dole walked out. "Count me in tomorrow," Dole said.', 'Dole agrees to come along', 'Count me in tomorrow'), false, 'said after leaving');
});

// ------------------------------------------------------------------------------------------------ F10
test('F10: a memory keeps his full name as one placeholder; who knows only "Alaric" never reads "Red", a stranger never "the stranger Red"', () => {
    const s = hall();
    const r = reportToEvents({ memory: [{ text: 'Alaric Red argued loudly with the clerk about the mud on the counter', who: ['pc'], witnesses: [L, MAREN], imp: 6 }] }, s, content, { msg: 109, prose: 'Alaric Red argued loudly with the clerk.' });
    for (const e of r.events) applyEvent(s, e);
    const m = s.memories.at(-1);
    assert.equal(m.text, '{pc} argued loudly with the clerk about the mud on the counter', 'until .279: "{pc} Red argued …"');
    assert.match(memoryText(s, m, MAREN), /^Alaric argued/);
    assert.match(memoryText(s, m, L), /^the stranger argued/);
    // a text stored before .280 reads the same
    assert.match(memoryText(s, { ...m, text: '{pc} Red argued loudly' }, MAREN), /^Alaric argued loudly$/);
});

// ------------------------------------------------------------------------------------------------ F11
test('F11: what someone is doing now lives with the scene (one at a time); a mixed description keeps its role', () => {
    const s = hall();
    const fact = (o) => { const r = applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'fact', s: L, p: 'occupation', o }] }, { msg: 109, prose: `Tobin is ${o}.` }); for (const e of r.events) applyEvent(s, e); return r; };
    for (const o of ['carrying crates to the wharf', 'sweeping the hall floor']) fact(o);
    assert.deepEqual(truth(s, L, 'doing').map((f) => f.o), ['sweeping the hall floor'], 'until .279: both, for days');
    s.clock.minute += 5 * 24 * 60;
    assert.deepEqual(truth(s, L, 'doing'), [], 'until .279: five days later still sweeping');
    // a mixed description of someone without a role: the role part is the occupation
    const t = hall();
    const r = applyWorld(t, content, { scene: t.scene.at, expected: {}, deltas: [{ seq: 1, type: 'fact', s: L, p: 'occupation', o: 'Guild clerk on the night desk tonight' }] }, { msg: 109, prose: '' });
    for (const e of r.events) applyEvent(t, e);
    assert.deepEqual(truth(t, L, 'occupation').map((f) => f.o), ['Guild clerk'], 'until .279: no occupation, only "doing"');
    assert.deepEqual([rolePart('blacksmith, once a soldier'), rolePart('former soldier, innkeeper of the Two Stools'), rolePart('ferryman who has worked the weir for twenty years'), rolePart('selling charms at the market'), rolePart('retired ferryman')],
        ['blacksmith', 'innkeeper of the Two Stools', 'ferryman', null, null]);
    assert.equal(factLive(t, { scope: { doing: { at: 'elsewhere', minute: t.clock.minute } } }), false);
});
