// User29 AP4 · P22: no false death from an active sentence (Fachplan §6 P22, §14.3).
// #34: Oak's memory "Awed that the young Guild man felled the boar he feared for thirty years" was read as the death of
// "the young guild man" (COUNTED_DEAD without an auxiliary) and refused as engine_owned_combat; the false correction
// stood in the next narrator prompt. Without an auxiliary the phrase before a transitive death verb is its doer when an
// object follows; the passive (with an auxiliary, also before "by …" or "the same night"), an intransitive word and a
// verb closing the clause keep the victim reading.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { combatTruth } from '../../src/v4/combat_truth.js';
import { applyWorld } from '../../src/v4/world.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url)))).chat;
const ORIGINAL = chat[34].extra.avereth.extraction.raw.deltas.find((d) => d.type === 'memory');

/** The state before #34 with two living wolves and a living guard fighting here (an engine fight's participants). */
function world() {
    const s = structuredClone(foldChat(chat, 34).state);
    const wolf = (id) => ({ id, kind: 'creature', name: null, species: 'wolf', anchor: 'wolf', status: 'alive', descriptors: ['wolf'], profile: { anchor: 'wolf', max_hp: 30 }, sheet: { hp: 30 } });
    s.entities['mon.wolf_a'] = wolf('mon.wolf_a');
    s.entities['mon.wolf_b'] = wolf('mon.wolf_b');
    s.entities['npc.guard'] = { id: 'npc.guard', kind: 'npc', name: 'Brenn', status: 'alive', profile: { anchor: 'human', max_hp: 40 }, sheet: { hp: 40 } };
    s.scene.present = [...new Set([...s.scene.present, 'mon.wolf_a', 'mon.wolf_b', 'npc.guard'])];
    return s;
}
const claims = (s, text) => combatTruth(s, content)(text);

test('P22 #34: the original memory is kept (the Guild man felled the boar; nobody died by it)', () => {
    const s = foldChat(chat, 34).state;
    assert.equal(claims(s, ORIGINAL.text), null);
    const w = applyWorld(s, content, { expected: {}, deltas: [ORIGINAL] }, { msg: 34, prose: chat[34].mes });
    assert.ok(!w.events.some((e) => e.t === 'delta.rejected' && e.d.rule === 'engine_owned_combat'), 'not refused as a death');
    assert.ok(w.events.some((e) => e.t === 'memory.added' || e.t === 'memory.recorded' || /memory/.test(e.t)), 'the memory is stored');
});

test('P22 active sentences with an object: the doer is no victim', () => {
    const s = world();
    for (const t of ['the two wolves killed the deer at the ford', 'the wolves slew him', 'the two wolves felled a stag', 'brenn felled the boar', 'brenn killed two goblins', 'the wolves killed alaric\'s horse']) {
        assert.equal(claims(s, t), null, t);
    }
});

test('P22 protection: passive, "by", intransitive and a verb closing the clause stay death claims', () => {
    const s = world();
    for (const t of ['two wolves were killed', 'the two wolves were killed the same night', 'two wolves were killed by the boar', 'two wolves lay dead', 'the two wolves died', 'the two wolves died the same night', 'both wolves felled.', 'brenn was felled by the boar\'s tusk', 'brenn died', 'brenn felled.']) {
        assert.ok(claims(s, t), t);
    }
});

test('P22 compound sentences: the victim of the second clause is still read', () => {
    const s = world();
    // the wolves' deed first, then the guard's death: the guard is alive in the engine, so that clause is refused
    assert.ok(claims(s, 'the two wolves gored the deer and brenn died'));
    // "felled the wolves" names them as victims (KILLED_COUNT), as before
    assert.ok(claims(s, 'brenn felled the wolves'));
    // a doer and then a victim object: no death of the doer (the boar is dead in the engine as well)
    assert.equal(claims(s, 'the young man felled the boar and the second one killed him'), null);
});
