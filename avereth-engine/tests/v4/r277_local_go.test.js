// .277 K4 (User21 R2-08): "*i walk towards the mound*" (M55): the planner named the scene focus "within" the place he
// stood at; .276 refused the approach ("A local approach needs a focus in this scene.") though the focus was there. A
// "within" that is his own place (or one around it) is redundant: the same local approach as without it. A focus placed
// in another place stays refused, now plainly as CANNOT GO. Fixture: the archived avereth records of
// testrun_10b/user-20261130-143042-276 with its continuation (fortsetzung_2, M49-M78).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const FIELD = 'realm.caelreth.the_old_barrow_field_on_the_heath_east_of_glassmere';
const original = chat[55].extra.avereth.events.find((e) => e.t === 'cmd.interpreted').d.commands;
async function walk(commands) {
    const c = structuredClone(chat.slice(0, 56));
    delete c[55].extra.avereth;
    const calls = [];
    const r = await prepareGenerationAsync(c, content, { type: 'normal', settings: { planner: true }, llm: async (req) => { calls.push(req.purpose); return JSON.stringify({ commands }); } });
    const events = rec(c[55]).events;
    return { r, calls, events, outcome: events.findLast((e) => e.t === 'outcome.recorded').d.outcome, state: foldChat(c).state };
}

test('R2-08 User21 M55: the mound "within" the barrow field he stands in is his local approach, not a refusal', async () => {
    assert.equal(foldChat(chat, 55).state.scene.at, FIELD);
    assert.deepEqual(original, [{ seq: 1, type: 'go', to: { scene: 'the mound with its flank opened' }, within: FIELD, quote: 'i walk towards the mound' }]);
    // .276 refused it: its archived outcome
    const archived = chat[55].extra.avereth.events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    assert.deepEqual(archived.actions, ['1. A local approach needs a focus in this scene.']);
    const { r, outcome, events, state } = await walk(original);
    assert.equal(r.action, 'context');
    // Arch-P3/4 (§13.4.3, §13.8): old → a LOCAL APPROACH with its scene focus (auth.local approach); new → the scene focus and
    // local GO to micro places are gone: a move within the place he is in, nothing booked (he stays, no other place reached)
    assert.match(outcome.actions[0], /^1\. MOVES — to the mound with its flank opened, within the old barrow field on the heath east of Glassmere: he stays at the old barrow field on the heath east of Glassmere; no other place is reached by this step\./);
    assert.doesNotMatch(outcome.actions.join('\n'), /CANNOT|needs a focus/);
    assert.equal(outcome.auth.local, undefined);
    assert.deepEqual(outcome.auth.gos, []);
    assert.ok(!events.some((e) => e.t === 'scene.moved'), 'a standpoint in the scene, no move to another place');
    assert.equal(state.scene.at, FIELD);
    // the same as without the redundant "within"
    const plain = await walk([{ ...original[0], within: undefined }]);
    assert.deepEqual(plain.outcome.actions, outcome.actions);
    // a place around it (the realm) is just as redundant
    const realm = await walk([{ ...original[0], within: 'realm.caelreth' }]);
    assert.deepEqual(realm.outcome.actions, outcome.actions);
});

test('a focus placed in another place stays refused, plainly: CANNOT GO, nothing moved, no approach', async () => {
    const { outcome, events, state } = await walk([{ ...original[0], within: 'loc.glassmere' }]);
    assert.match(outcome.actions[0], /^1\. CANNOT GO — a local approach stays in this scene; "the mound with its flank opened" was placed in Glassmere, where he is not\. Nothing moved\./);
    assert.equal(outcome.auth.approach ?? null, null);
    assert.ok(!events.some((e) => e.t === 'scene.moved'));
    assert.equal(state.scene.at, FIELD);
    const empty = await walk([{ ...original[0], to: { scene: '  ' }, within: null }]);
    assert.match(empty.outcome.actions[0], /^1\. CANNOT GO — a local approach needs a focus in this scene\./);
});
