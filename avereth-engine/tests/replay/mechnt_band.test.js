// Mechanik-Naturtest 10.12.2026, BAND-01 (M3-W-32041 t36/t38, Phase 3 on b2336ed7): the Warrior's attack on Wolf F was
// refused ("Wolf F is at MEDIUM; Basic Attack reaches ENGAGED at most"); the narrator told the refusal with "forty paces"
// and the extractor, which saw no band, read them as LONG: Wolf F went back behind the step the engine had booked
// (LONG → MEDIUM, t37), twice, and he had to make the same step again. Outside a fight the extractor now sees the engine's
// Range Bands of the creatures and threats here (RANGE BANDS NOW), the band its rule "preserve an established band unless
// the reply clearly changes distance" preserves. A contract change only: the engine books what it booked before.
// Technical pre-run TV-BAND01 (3 calls each): LONG in 4 of 6 before, 0 of 6 after; a clearly told retreat stays LONG.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { extractorCatalog } from '../../src/v4/catalog.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const W41 = 'tests/replay/fixtures/mechnt/M3-W-32041.json.gz';
const E = await engineAt(root);
const extractPrompt = (r) => JSON.stringify(r.prompts.filter((p) => p.purpose === 'extract').map((p) => p.messages));
const outcome = (r) => E.host.rec(r.chat[r.index]).events.find((e) => e.t === 'outcome.recorded')?.d?.outcome;

for (const turn of [36, 38]) {
    test(`BAND-01 M3-W-32041 t${turn}: the extractor sees Wolf F at MEDIUM, the band the engine's refusal named`, async () => {
        const r = await replayTurn(E, W41, turn, {});
        assert.match(outcome(r).illegal, /^Wolf F is at MEDIUM;/);
        const text = extractPrompt(r);
        assert.ok(text.includes('RANGE BANDS NOW (the engine\'s, from Alaric; keep each unless the reply clearly moves someone nearer or farther; a distance it only names is no move): mon.w1_1 [Wolf F] MEDIUM · '), 'band line');
    });
}

test('BAND-01 guard: the recorded answer is booked as before (a contract change only, no new engine rule)', async () => {
    const r = await replayTurn(E, W41, 36, {});
    assert.equal(r.before.scene.positions['mon.w1_1'].band, 'MEDIUM');
    assert.equal(r.after.scene.positions['mon.w1_1'].band, 'LONG');
});

test('BAND-01 guard: no band line where no creature or threat has a band (the Guild hall, the broker\'s shop)', async () => {
    for (const turn of [12, 19]) {
        const r = await replayTurn(E, W41, turn, {});
        const text = extractPrompt(r);
        assert.ok(text.length > 1000, `t${turn} has an extract prompt`);
        assert.ok(!text.includes('RANGE BANDS NOW'), `t${turn}`);
    }
});

test('BAND-01 the line lists each creature here with its band, by id and handle', async () => {
    const r = await replayTurn(E, W41, 36, {});
    const line = (extractorCatalog(r.before, E.content, { c: true }).text.match(/RANGE BANDS NOW[^\n]*/) || [''])[0];
    assert.match(line, /mon\.w1_1 \[Wolf F\] MEDIUM · mon\.w1_2 \[Wolf G\] MEDIUM · mon\.w1_3 \[Wolf H\] MEDIUM · mon\.w1_4 \[Wolf I\] MEDIUM$/);
});

test('BAND-01 guard: in a fight the bands are the engine\'s alone (no line), and outside the C path there is none', async () => {
    const r = await replayTurn(E, W41, 36, {});
    const line = (s, opts) => (extractorCatalog(s, E.content, opts).text.match(/RANGE BANDS NOW[^\n]*/) || [null])[0];
    assert.equal(line({ ...r.before, encounter: { id: 'enc.test', combatants: {} } }, { c: true }), null);
    assert.equal(line(r.before, {}), null);
});
