// Mechanik-Naturtest 10.12.2026, EXT-01 (Phase 1 on a989a370, cause "extractor_dropped"): the extractor answered steps
// that ask no answer line (guild.register, board.read, an unnumbered step). The parser dropped those lines and the reply
// showed "WORLD TAKEOVER INCOMPLETE … Erneut übernehmen · swipe" although nothing of the report was lost: 7 of 25 incomplete
// panels of Phase 1 and 27 of 100 of the architecture natural test had no other cause. Such a line is still audited as
// refused; it no longer makes the takeover incomplete. Originals: tests/replay/fixtures/mechnt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { parseExtraction } from '../../src/v4/extract.js';
import { hintPanelLines } from '../../src/v4/reply_hints.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const D09 = 'tests/replay/fixtures/mechnt/M1-D-31009-T2.json.gz';
const A01 = 'tests/replay/fixtures/mechnt/M1-A-31001.json.gz';
const E = await engineAt(root);
const reply = (r) => E.host.rec(r.chat[r.index + 1]);
const vocab = { deltas: [] };

test('EXT-01 M1-D-31009-T2 turn 3: answers for the asked-for-nothing steps 2 and 3 leave the takeover complete, still audited', async () => {
    const r = await replayTurn(E, D09, 3);
    assert.deepEqual(r.errors, []);
    const rec = reply(r);
    assert.equal(rec.extraction.status, 'applied');
    assert.ok(!rec.extraction.partial, JSON.stringify(rec.extraction));
    assert.deepEqual(hintPanelLines(rec).filter((l) => l.startsWith('WORLD TAKEOVER INCOMPLETE')), []);
    assert.deepEqual(rec.rejected.map((x) => [x.rule, x.why]), [['schema', 'line 2: answer for step "2" that was not asked'], ['schema', 'line 3: answer for step "3" that was not asked']]);
    // the booked results of the turn stand as before: arrived at the hall, registration pending on the fee
    assert.equal(r.after.scene.at, 'loc.alderwatch.guild_hall');
});

test('EXT-01 M1-A-31001 turn 5: an unnumbered answer line beside refused offers – no incomplete panel for it', async () => {
    const r = await replayTurn(E, A01, 5);
    assert.deepEqual(r.errors, []);
    const rec = reply(r);
    assert.ok(!rec.extraction.partial, JSON.stringify(rec.extraction));
    assert.ok(rec.rejected.some((x) => /that was not asked/.test(x.why)));
});

test('EXT-01 guard: a line that breaks off (M1-A-31001 turn 14) still leaves the takeover incomplete', async () => {
    const r = await replayTurn(E, A01, 14);
    const rec = reply(r);
    assert.equal(rec.extraction.partial, true);
    assert.equal(rec.extraction.dropped, 1);
    assert.ok(hintPanelLines(rec).some((l) => l.startsWith('WORLD TAKEOVER INCOMPLETE — 1 line of the report could not be read')));
});

test('EXT-01 guard: a misnumbered answer leaves the asked step missing (incomplete); a broken answer of an asked step is dropped', () => {
    const asked = { 2: 'wait' };
    const misnumbered = parseExtraction('{"type":"answer","step":1,"minutes":30,"done":true}', vocab, {}, asked);
    assert.deepEqual(misnumbered.missing, ['2']);
    assert.equal(misnumbered.complete, false);
    const broken = parseExtraction('{"type":"answer","step":2}', vocab, {}, asked);
    assert.equal(broken.dropped, 1);
    assert.deepEqual(broken.missing, ['2']);
});

test('EXT-01 a report of nothing beside an answer for an unasked step is a clean report (no emergency retry for it)', () => {
    const unasked = parseExtraction('{"type":"nothing"}\n{"type":"answer","step":3,"note":"registered"}', vocab, {}, {});
    assert.equal(unasked.dropped, 0);
    assert.equal(unasked.rejected.length, 1);
    assert.equal(unasked.nothing, true);
    assert.equal(unasked.valid, true);
});
