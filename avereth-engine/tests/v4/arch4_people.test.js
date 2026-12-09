// Arch-Paket 4 (Fachplan §13.5, GPT-P2-04..06): persons and their identity. A person line is read as who it is (identity)
// and then where they are (presence); the two are separate. A nameless line of a role binds the ONE established living
// person of that role at this place or home; several: a new nameless person; another name: a second person; nobody is
// ever replaced. Home changes only with home_change. A known person shown here again (person {id, here:true}) is present
// and no longer away – except the dead, a companion waiting elsewhere and one bound in a fight elsewhere (not moved, the
// rest of the line stands). Real path: the planner campaign of patch8_lib (Chat4); every extractor answer is SYNTHETIC
// and written in the line contract (no adapter).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, GO } from './patch8_lib.js';
import { applyWorld } from '../../src/v4/world.js';
import { parseExtraction, worldVocab } from '../../src/v4/extract.js';

const content = await loadProductContent();
const HALL = 'loc.alderwatch.guild_hall';
const J = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
const byName = (s, name) => Object.values(s.entities).find((e) => e.name === name);
const npcs = (s) => Object.values(s.entities).filter((e) => e.kind === 'npc');
/** One answer in lines, applied to a copy of the state (variants of one reply; the chat untouched). */
function lines(s, text, prose = 'He looks around the Guild hall.') {
    const ids = { places: Object.keys(s.places), quests: Object.keys(s.quests), objects: Object.keys(s.objects) };
    const p = parseExtraction(text, worldVocab(content.deltaVocab, s), ids, s.last?.outcome?.expected_keys || {}, { state: s });
    return applyWorld(structuredClone(s), content, p.value, { msg: 99, prose, invalid: p.rejected });
}

/** Alaric meets two clerks and a mercenary at the Guild hall; Hessa walks off; he goes out to the verge and back in. */
async function hall() {
    const g = await campaign(content);
    const verge = g.state().scene.at;
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('He walked into the Guild hall. Hessa and Orla, two clerks, worked the counter; Brakk, a scarred mercenary, sat by the board.', J(
        { type: 'person', ref: 'hessa', name: 'Hessa', role: 'Guild clerk', desc: ['grey-haired clerk with a ledger'], here: true, relevant: true },
        { type: 'person', ref: 'orla', name: 'Orla', role: 'Guild clerk', desc: ['young clerk with ink-stained cuffs'], here: true, relevant: true },
        { type: 'person', ref: 'brakk', name: 'Brakk', role: 'mercenary', desc: ['scarred mercenary by the board'], here: true, relevant: true },
        { type: 'position', who: 'brakk', band: 'SHORT' }));
    const met = structuredClone(g.state());
    await say(g, '*I watch the counter*');
    await g.reply('Hessa gathered her ledgers and left through the back door.', J({ type: 'gone', who: byName(g.state(), 'Hessa').id }));
    await say(g, '*I walk back out to the verge*', GO(verge, 'I walk back out to the verge'));
    await g.reply('He walked out of town to the verge.', '');
    await say(g, '*I go back to the Guild hall*', GO(HALL, 'I go back to the Guild hall'));
    await g.reply('He came back into the Guild hall.', '');
    return { g, met, verge, id: (name) => byName(g.state(), name).id };
}

test('Arch-P4 people: the line-contract campaign books the three people, a gone line makes Hessa away, the way back finds the others', async () => {
    const { met, g } = await hall();
    assert.deepEqual(['Hessa', 'Orla', 'Brakk'].map((n) => !!byName(met, n)), [true, true, true]);
    assert.equal(byName(met, 'Hessa').home, HALL);
    const s = g.state();
    assert.equal(s.scene.at, HALL);
    assert.ok(byName(s, 'Hessa').away, 'Hessa is away after her gone line');
    assert.ok(!s.scene.present.includes(byName(s, 'Hessa').id));
});

test('Arch-P4 people: already present – a nameless line of the only present mercenary is Brakk; nobody new', async () => {
    const { met } = await hall();
    const before = npcs(met).length;
    const r = lines(met, J({ type: 'person', role: 'mercenary', ref: 'the mercenary', here: true }, { type: 'aware', who: 'the mercenary', level: 'aware' }));
    assert.equal(npcs(r.state).length, before, 'no second mercenary');
    assert.equal(r.state.scene.awareness[byName(met, 'Brakk').id], 'aware', 'the line after it reaches Brakk');
});

test('Arch-P4 people: several of one role (two clerks of the hall) – a nameless clerk line is a new nameless person, never one of them', async () => {
    const { g } = await hall();
    const s = g.state();
    const before = npcs(s).length;
    const r = lines(s, J({ type: 'person', ref: 'a clerk', role: 'Guild clerk', desc: ['a clerk behind the counter'], here: true, relevant: true }));
    const made = npcs(r.state).filter((e) => !s.entities[e.id]);
    assert.equal(npcs(r.state).length, before + 1);
    assert.equal(made[0].name, null);
    assert.ok(!r.state.scene.present.includes(byName(s, 'Hessa').id), 'Hessa is not brought back by a role word');
    assert.equal(byName(r.state, 'Orla').name, 'Orla', 'nobody is replaced');
});

test('Arch-P4 people: a different name is a second person; the established clerk stays who she is', async () => {
    const { g } = await hall();
    const s = g.state();
    const r = lines(s, J({ type: 'person', ref: 'tilda', name: 'Tilda', role: 'Guild clerk', here: true }));
    assert.ok(byName(r.state, 'Tilda'), 'Tilda is a person of her own');
    assert.ok(byName(r.state, 'Orla') && byName(r.state, 'Hessa'));
    assert.equal(npcs(r.state).length, npcs(s).length + 1);
});

test('Arch-P4 people: a return after an absence – person {id, here:true} makes Hessa present and ends her absence (GPT-P2-06)', async () => {
    const { g, id } = await hall();
    const s = g.state();
    assert.ok(s.entities[id('Hessa')].away);
    const r = lines(s, J({ type: 'person', id: id('Hessa'), here: true }), 'Hessa came back in through the back door.');
    assert.ok(r.state.scene.present.includes(id('Hessa')));
    assert.equal(r.state.entities[id('Hessa')].away, undefined);
    assert.equal(npcs(r.state).length, npcs(s).length, 'her return, no second Hessa');
    // by her name it is the same return
    const byNameReturn = lines(s, J({ type: 'person', name: 'Hessa', here: true }), 'Hessa came back in.');
    assert.ok(byNameReturn.state.scene.present.includes(id('Hessa')));
    assert.equal(npcs(byNameReturn.state).length, npcs(s).length);
});

test('Arch-P4 people: a line that only changes presence never changes identity; a home changes only with home_change (GPT-P2-04/05)', async () => {
    const { g, id } = await hall();
    const s = g.state();
    const verge = Object.keys(s.places).find((p) => p !== HALL && s.places[p].kind !== 'realm' && s.places[p].kind !== 'region' && p !== s.places[HALL].parent) || s.places[HALL].parent;
    // presence only: Orla goes; name, role and home stay
    const gone = lines(s, J({ type: 'gone', who: id('Orla') }));
    assert.equal(gone.state.entities[id('Orla')].name, 'Orla');
    assert.equal(gone.state.entities[id('Orla')].home, HALL);
    // a home told without home_change moves no one's home
    const told = lines(s, J({ type: 'person', id: id('Orla'), home: verge }));
    assert.equal(told.state.entities[id('Orla')].home, HALL);
    assert.ok(told.snaps?.some((x) => x.rule === 'home'), 'the told home is a snap, no refusal');
    assert.ok(!told.rejected.length, JSON.stringify(told.rejected));
    // a real move: home_change moved
    const moved = lines(s, J({ type: 'person', id: id('Orla'), home: verge, home_change: 'moved' }));
    assert.notEqual(moved.state.entities[id('Orla')].home, HALL);
});

test('Arch-P4 people: the three protected non-returns – the dead, a companion waiting elsewhere, one in a fight elsewhere – are not moved; the rest of the line stands', async () => {
    const { g, id, verge } = await hall();
    const s = g.state();
    // the dead
    const dead = structuredClone(s);
    dead.entities[id('Hessa')].status = 'dead';
    const r1 = lines(dead, J({ type: 'person', id: id('Hessa'), here: true, role: 'Guild clerk' }));
    assert.ok(!r1.state.scene.present.includes(id('Hessa')));
    assert.ok(!r1.rejected.some((x) => x.rule === 'npc_presence'), 'no refusal any more');
    // a companion waiting elsewhere (party mode wait at another place)
    const wait = structuredClone(s);
    wait.party = { id: 'party.test', members: { [id('Hessa')]: { who: id('Hessa'), mode: 'wait', at: verge, joined: 1 } } };
    const r2 = lines(wait, J({ type: 'person', id: id('Hessa'), here: true, armed: 'a short knife' }));
    assert.ok(!r2.state.scene.present.includes(id('Hessa')), 'she waits where she was told to');
    assert.ok(r2.snaps?.some((x) => x.rule === 'presence'));
    // one bound in a fight elsewhere
    const fight = structuredClone(s);
    fight.encounter = { id: 'enc.test', at: verge, combatants: { [id('Hessa')]: { id: id('Hessa'), side: 'ally', current: { hp: 5, defeated: false, escaped: false } } } };
    const r3 = lines(fight, J({ type: 'person', id: id('Hessa'), here: true }));
    assert.ok(!r3.state.scene.present.includes(id('Hessa')), 'the fight elsewhere keeps her');
});

test('Arch-P4 people: a person never booked at a place (Marda) – a named line is a new person, a later nameless line of her role binds her (no second figure)', async () => {
    const { g } = await hall();
    const s = g.state();
    const r = lines(s, J({ type: 'person', ref: 'marda', name: 'Marda', role: 'dyer', here: true, relevant: true }));
    const marda = byName(r.state, 'Marda');
    assert.ok(marda);
    // the next reply: "the dyer" (nameless) is Marda, the one dyer here
    const next = lines(r.state, J({ type: 'person', ref: 'the dyer', role: 'dyer', here: true }, { type: 'memory', text: 'The dyer told him about the hut.', who: ['the dyer'], imp: 6 }));
    assert.equal(npcs(next.state).filter((e) => /dyer/.test((e.descriptors || []).join(' '))).length, 1, 'one dyer');
    assert.ok(next.state.memories.some((m) => m.who?.includes(marda.id)), 'her memory');
});
