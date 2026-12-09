// Arch-Paket 4, Abschlusskorrektur (Kanon §2 Namenswissen, Fachplan §13.7.2): the part of a name the reply or his own
// message says is what Alaric knows of it, whatever lines the answer holds. Before, the pass ran only at the end of
// reportToEvents, so a reply whose lines did not go through it (a person met elsewhere, answer or place lines alone)
// learned nothing: in the isolated host smoke "Hild and I set off west" left her "Sellsword" in the combat panel. Real path:
// the planner campaign of patch8_lib (Chat4); the extractor answers are SYNTHETIC and written in the line contract.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, GO } from './patch8_lib.js';
import { applyWorld } from '../../src/v4/world.js';
import { parseExtraction, worldVocab } from '../../src/v4/extract.js';
import { heardNameEvents } from '../../src/delta.js';

const content = await loadProductContent();
const HALL = 'loc.alderwatch.guild_hall';
const J = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
const byName = (s, name) => Object.values(s.entities).find((e) => e.name === name);

/** One answer in lines on a copy of the state, with his message (s.last.input) as given. */
function lines(s, text, prose, input) {
    const c = structuredClone(s);
    c.last.input = input;
    const ids = { places: Object.keys(c.places), quests: Object.keys(c.quests), objects: Object.keys(c.objects) };
    const p = parseExtraction(text, worldVocab(content.deltaVocab, c), ids, c.last?.outcome?.expected_keys || {}, { state: c });
    return applyWorld(c, content, p.value, { msg: 99, prose, invalid: p.rejected });
}

/** Hessa at the Guild hall, whose name he has not heard yet (known_name ''). */
async function hall() {
    const g = await campaign(content);
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('He walked into the Guild hall. A grey-haired clerk worked the counter.', J(
        { type: 'person', ref: 'hessa', name: 'Hessa', role: 'Guild clerk', desc: ['grey-haired clerk with a ledger'], here: true, relevant: true }));
    const s = structuredClone(g.state());
    const id = byName(s, 'Hessa').id;
    s.entities[id].known_name = ''; // the name the story has not said to him yet (playerLabel: "the grey-haired clerk …")
    return { s, id };
}

const AWAY = J({ type: 'person', ref: 'runner', role: 'messenger', desc: ['breathless messenger boy'], here: false, away: { where: HALL } });

test('Arch-P4 names: his own message names her in a reply of a person line elsewhere alone → he knows her name', async () => {
    const { s, id } = await hall();
    const r = lines(s, AWAY, 'Outside, a breathless messenger boy ran past toward the hall.', 'I ask Hessa for the ledger.');
    assert.equal(r.state.entities[id].known_name, null, 'all of "Hessa" is known: his message says it');
    assert.ok(r.events.some((e) => e.t === 'entity.updated' && e.d.id === id && e.d.set.known_name === null));
});

test('Arch-P4 names: a reply of answer lines alone that says her name → he knows it; once, not twice', async () => {
    const { s, id } = await hall();
    const r = lines(s, '', 'Hessa slides the ledger across the counter.', 'I wait at the counter.');
    assert.equal(r.state.entities[id].known_name, null);
    assert.equal(r.events.filter((e) => e.t === 'entity.updated' && e.d.id === id && 'known_name' in (e.d.set || {})).length, 1);
});

test('Arch-P4 names (counter-check): neither the reply nor his message says it → she stays unnamed to him', async () => {
    const { s, id } = await hall();
    const r = lines(s, AWAY, 'Outside, a breathless messenger boy ran past toward the hall.', 'I wait at the counter.');
    assert.equal(r.state.entities[id].known_name, '');
    assert.equal(heardNameEvents(r.state, 'nothing said here').length, 0);
});
