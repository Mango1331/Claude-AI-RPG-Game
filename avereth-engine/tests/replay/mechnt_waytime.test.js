// Mechanik-Naturtest 10.12.2026, B-01 (travel_time_flat): the narrator is told the time the World books for a way to a
// place he knows (the fixed 15/60, arrival.js arrivalFloor), so the story's light and the clock no longer part. Originals:
// tests/replay/fixtures/mechnt (Phase 1 on a989a370, chat.jsonl and the recorded answers).
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const C06 = 'tests/replay/fixtures/mechnt/M1-C-31006.json.gz';
const E08 = 'tests/replay/fixtures/mechnt/M1-E-31008.json.gz';
const E = await engineAt(root);
const wayTime = (r) => (String(r.context || '').match(/^WAY TIME — [^\n]*/m) || [null])[0];

test('B-01 M1-C-31006 turn 4: "half a day\'s walk" to Marrowfen: the narrator reads the 60 minutes booked and the hour he arrives; the booking is unchanged', async () => {
    const r = await replayTurn(E, C06, 4);
    assert.deepEqual(r.errors, []);
    assert.equal(wayTime(r), "WAY TIME — the engine books 60 minutes on the road for this way: he arrives at about 10:00 (morning). Let the way's length and the light match it.");
    // as before: 60 to Marrowfen and 15 on into the inn the story takes him to (09:00 → 10:15)
    assert.equal(r.after.clock.minute - r.before.clock.minute, 75);
    assert.equal(r.after.scene.location, 'loc.marrowfen');
});

test('B-01 guard: a turn without a way (M1-C-31006 turn 7) and a way to a Dungeon (M1-E-31008 turn 8) tell no WAY TIME; the booking is unchanged', async () => {
    const stay = await replayTurn(E, C06, 7);
    assert.equal(wayTime(stay), null);
    assert.match(stay.context, /TRAVEL THIS TURN — no booked route/);
    assert.equal(stay.after.clock.minute, stay.before.clock.minute);
    const dungeon = await replayTurn(E, E08, 8);
    assert.match(dungeon.context, /TRAVEL THIS TURN — GOES — to Mossback Warrens/);
    assert.equal(wayTime(dungeon), null);
    assert.equal(dungeon.after.clock.minute - dungeon.before.clock.minute, 60);
});
