// .277 K4 (User21 R2-05, user decision): no First Strike for either side. The archived continuation of User21 opened
// two fights with his typed "Flame Lance → Grave Ghoul → Zurückweichen" as First Strike (M57 Ghoul A, awareness unknown;
// M71 Ghoul C, aware), Round 0 before the quicker ghoul; M65 (Ghoul B, unaware) was a true Ambush. Now the opening attack
// waits for his place in the Initiative order and is made there with the step he chose; the Ambush stays as it was.
// Fixture: the archived avereth records of testrun_10b/user-20261130-143042-276 with its continuation (M49-M78).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const A = 'mon.creaturegrave_ghoul_1', B = 'mon.mongrave_ghoul_flat', C = 'mon.mongrave_ghoul_trench';
const row = (r) => [r.actor, r.round, r.kind, !!r.first_strike, !!r.opening];
const archived = (i) => chat[i].extra.avereth.events.find((e) => e.t === 'encounter.started').d.encounter;
const archivedRecords = (i) => chat[i].extra.avereth.events.findLast((e) => e.t === 'outcome.recorded').d.outcome.records.map(row);
/** The message played again by the engine (a typed HUD action: no model call). */
async function again(i) {
    const c = structuredClone(chat.slice(0, i + 1));
    delete c[i].extra.avereth;
    const calls = [];
    const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async (req) => { calls.push(req.purpose); throw new Error('no model'); } });
    const events = rec(c[i]).events;
    return { c, r, calls, events, enc: events.find((e) => e.t === 'encounter.started')?.d.encounter, o: events.findLast((e) => e.t === 'outcome.recorded').d.outcome };
}

test('R2-05 User21 M57: the quicker Ghoul A moves first; his Flame Lance and the step back are his Round 1 Turn, as chosen, paid once', async () => {
    assert.equal(chat[57].mes, 'Flame Lance → Grave Ghoul A → Zurückweichen · 16 MP');
    assert.equal(archived(57).first_strike, true, '.276: First Strike');
    assert.deepEqual(archivedRecords(57), [['pc', 0, 'attack', true, false], ['pc', 0, 'move', false, false], [A, 1, 'move', false, false], [A, 2, 'move', false, false]]);
    const { r, calls, enc, o, c } = await again(57);
    assert.equal(r.action, 'context');
    assert.deepEqual(calls, []);
    assert.ok(!enc.first_strike && !enc.ambush);
    assert.deepEqual(enc.order, [A, 'pc'], 'Initiative 12 against his 10');
    // .282 K9 (S2): out of reach after one step, Ghoul A sprints in round 1 and strikes in round 2 (until .282 it stepped
    // closer each round and his step back kept it out of reach: [A, 1, 'move'] … [A, 2, 'move'])
    assert.deepEqual(o.records.map(row), [[A, 1, 'sprint', false, false], ['pc', 1, 'attack', false, false], ['pc', 1, 'move', false, false], [A, 2, 'attack', false, false]]);
    assert.deepEqual(o.records[1].strikes.map((k) => k.target), [A], 'the target he chose');
    assert.deepEqual([o.records[2].dir, o.records[2].phase_slot], ['away', 'minor'], 'the step back he chose with it, as its minor action');
    assert.match(o.records[2].change, /^Grave Ghoul A \w+ -> \w+$/);
    assert.equal(foldChat(c).state.entities.pc.sheet.mp, foldChat(chat, 57).state.entities.pc.sheet.mp - 16, 'one cost');
    assert.equal(o.next, "Alaric's Turn (Round 2)");
    // a regenerate of the turn reuses its record
    const kept = JSON.stringify(rec(c[57]).events);
    await prepareGenerationAsync(c, content, { type: 'regenerate', llm: async () => { throw new Error('no model'); } });
    assert.equal(JSON.stringify(rec(c[57]).events), kept);
});

test('R2-05 User21 M71: Ghoul C (aware, same Initiative, earlier in the order) attacks first; his lance follows on his Turn; a won fight takes no step', async () => {
    assert.equal(archived(71).first_strike, true, '.276: First Strike');
    const { enc, o } = await again(71);
    assert.ok(!enc.first_strike);
    assert.deepEqual(enc.order, [C, 'pc']);
    assert.deepEqual(o.records.map(row).slice(0, 2), [[C, 1, 'attack', false, false], ['pc', 1, 'attack', false, false]]);
    if (o.ended) assert.ok(!o.records.some((x) => x.actor === 'pc' && x.kind === 'move'), 'the phase ends with the victory');
});

test('R2-05: the true Ambush of M65 (Ghoul B unaware) keeps its Opening Action with the Critical Hit', async () => {
    assert.equal(archived(65).ambush, true);
    const { enc, o } = await again(65);
    assert.equal(enc.ambush, true);
    assert.ok(!enc.first_strike);
    assert.deepEqual(o.records.map(row)[0], ['pc', 0, 'attack', false, true]);
    assert.ok(o.records[0].strikes.every((k) => k.crit?.ambush), 'the Ambush Critical Hit');
    assert.deepEqual(o.records.map(row), archivedRecords(65), 'as on .276');
});
