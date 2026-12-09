// Arch-Paket 2 (Fachplan §13.5, §12.4.2; Abschluss: Korpusfälle Rückkehr, NPC-Wiedererkennung, Abwesenheit): targeted
// counter-probes on the original states of the target corpus (tests/corpus/target, read value-equally in gold as
// tools/corpus/run.mjs --gold reads it). The corpus replays the recorded A0 answers on states folded from A0 events
// (no migration, §13.9), so it cannot show what Paket 2 changes for a return; these probes separate the engine's part
// from the model's part on the same originals, without any provider call.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { playerTurnV4, replyTurnV4 } from './adapted/turn.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { recording } from '../../tools/gold/convert.mjs';

const content = await loadProductContent();
const CORPUS = new URL('../corpus/target/', import.meta.url);
const CASES = JSON.parse(fs.readFileSync(new URL('cases.json', CORPUS), 'utf8')).cases;

/** The state before the case's input, the input and the reply, as the corpus runner builds them. */
function original(id) {
    const k = CASES.find((c) => c.id === id);
    const doc = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`originals/${k.run}.json.gz`, CORPUS))));
    const chat = recording(doc.chat).filter((m) => !m.chat_metadata);
    const users = chat.map((m, i) => [m, i]).filter(([m]) => m.is_user).map(([, i]) => i);
    const u = users[k.input - 1];
    return { state: foldChat(chat.slice(0, u)).state, u, input: chat[u], reply: chat[u + 1] };
}
const planOf = (msg) => JSON.parse(rec(msg).plan.raw.at(-1)).commands;
const peopleOf = (outcome) => (outcome.extra || []).filter((x) => x.startsWith('PEOPLE OF '));

test('W-rueckkehr-koehler: the charcoal burner Alaric left at his hut is the one the recorded answer shows there again (Paket 2 leave: last seen, away)', () => {
    const { state, u, input, reply } = original('W-rueckkehr-koehler');
    const hut = 'loc.glassmere.verge.the_charcoal_burners_kiln_hut';
    const burner = 'npc.charcoal_burner';
    // A0 cleared his place when he walked off (entity.at null): the recorded answer's return was refused there, as in the corpus
    // Arch-P3/4 (§13.7.3, §13.8): npc_continuity refusal → the person line {id, here} returns him also on the A0 state (no refusal, no second person)
    assert.equal(state.entities[burner].at ?? null, null);
    const a0 = replyTurnV4(playerTurnV4(structuredClone(state), content, input.mes, { c: true, commands: planOf(input) }).state, content, rec(reply).extraction.raw, { msg: u + 1, prose: reply.mes });
    assert.equal(a0.state.scene.at, hut);
    assert.ok(a0.state.scene.present.includes(burner));
    assert.ok(!a0.rejected.some((x) => x.rule === 'npc_continuity'));
    assert.deepEqual(Object.keys(a0.state.entities).filter((id) => !state.entities[id] && a0.state.entities[id].kind === 'npc'), [], 'no second person');
    // Paket 2 keeps where Alaric last saw him and reports the absence (world.js leave): the same answer is his return
    const p2 = structuredClone(state);
    Object.assign(p2.entities[burner], { at: hut, away: { where: null, since: p2.clock.minute } });
    const go = playerTurnV4(p2, content, input.mes, { c: true, commands: planOf(input) });
    const people = peopleOf(go.outcome);
    assert.equal(people.length, 1);
    assert.match(people[0], /^PEOPLE OF the charcoal-burner's kiln-hut \(/);
    assert.match(people[0], /- npc\.charcoal_burner — charcoal-burner[^\n]*; away; last seen at the charcoal-burner's kiln-hut; may or may not be here now/);
    const r = replyTurnV4(go.state, content, rec(reply).extraction.raw, { msg: u + 1, prose: reply.mes });
    assert.equal(r.state.scene.at, hut);
    assert.ok(r.state.scene.present.includes(burner), 'the known charcoal burner is back');
    assert.deepEqual(Object.keys(r.state.entities).filter((id) => !p2.entities[id] && r.state.entities[id].kind === 'npc'), [], 'no second person');
    assert.deepEqual(r.rejected, []);
    assert.equal(r.state.entities[burner].away, undefined, 'shown again: no longer away');
});

test('W-rueckkehr-npc-identitaet: PEOPLE OF needs a known destination – the recorded GO {new: "the keeper\'s place"} has none; a GO to the Drowned Eel lists the keeper with their open agreement', () => {
    const { state, input } = original('W-rueckkehr-npc-identitaet');
    const recorded = planOf(input);
    assert.deepEqual(recorded.find((c) => c.type === 'go').to, { new: "the keeper's place" });
    assert.deepEqual(peopleOf(playerTurnV4(structuredClone(state), content, input.mes, { c: true, commands: recorded }).outcome), []);
    // the place the planner's catalog offers for her (her promise thread is set there)
    const eel = 'loc.glassmere.the_drowned_eel';
    assert.equal(state.threads['thread.t40.1'].at, eel);
    const known = recorded.map((c) => (c.type === 'go' ? { ...c, to: eel } : c));
    const people = peopleOf(playerTurnV4(structuredClone(state), content, input.mes, { c: true, commands: known }).outcome);
    assert.equal(people.length, 1);
    const lines = people[0].split('\n');
    assert.match(lines[0], /^PEOPLE OF the Drowned Eel \(known there; when the story shows people of that place, these are they, by these ids, not new persons/);
    assert.match(lines[1], /^- npc\.drowned_eel_keeper — innkeeper, broad woman[^\n]*; between you: The keeper promises a free bucket of fresh eel-gut middens/);
    assert.match(lines[2], /^- npc\.drowned_eel_skinner — Osric, skinner/);
});
