import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { assessFinalIntegrity } from '../../tools/st_live/live/evaluator.mjs';
import { areaChat } from '../helpers/area_model.js';
import { foldChat } from '../../src/host.js';
const c = await loadProductContent();
const fx = JSON.parse(fs.readFileSync(new URL('../v4/fixtures/batch23_fix150.json', import.meta.url)));
// ADAPTED MOCK (Arch-P3): both chats were recorded before the area model (their hunts name a place, no area), which the
// final check now reports as a hunt without its population; they are carried over to the area model as the board would
// have booked them (tests/helpers/area_model.js areaChat), the fixture file unchanged. The dangling loc-fact stays the
// one problem of the second case
const mage = areaChat(fx.mage.chat, foldChat);
const warrior = areaChat(fx.warrior.chat, foldChat);

test('150 runner final check folds the saved chat; valid completion remains done', () => {
    const check = assessFinalIntegrity(mage, c, { kind: 'done', why: null });
    assert.equal(check.end.kind, 'done');
    assert.deepEqual(check.integrity, { foldErrors: [], problems: [], ok: true });
});

test('150 an original dangling loc-fact cannot be reported as a clean completion; provider/manual ends stay distinct', () => {
    const chat = structuredClone(warrior);
    chat.push({ is_user: false, mes: 'The holt is quiet.', extra: { avereth: { events: [fx.invalidFact] } } });
    const check = assessFinalIntegrity(chat, c, { kind: 'done', why: null });
    assert.equal(check.end.kind, 'integrity_failed');
    assert.equal(check.end.original_kind, 'done');
    assert.equal(check.integrity.ok, false);
    assert.equal(check.integrity.problems.length, 1);
    for (const kind of ['repeated_model_failure', 'harness', 'defeat']) {
        const r = assessFinalIntegrity(chat, c, { kind, why: 'original cause' });
        assert.deepEqual(r.end, { kind, why: 'original cause' });
        assert.equal(r.integrity.ok, false);
    }
});
