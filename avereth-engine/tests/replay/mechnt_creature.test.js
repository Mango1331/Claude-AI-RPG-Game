// Mechanik-Naturtest 10.12.2026, B-02 (M1-D-31009-T2 #10, Phase 1 on a989a370): the grey wolf of a Novice contract
// ("reported individuals L1–1", the narration: "no legend", "wary and winded") came with individual_rank "E" from the
// extractor and became level 21 (HP 115) of no population, against a level-1 Rogue; the field had no word of explanation
// in the extractor's contract. Exceptional individuals beside a population stay an engine feature (patch_f_progression);
// the contract now says when the field is meant. Originals: tests/replay/fixtures/mechnt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const D09 = 'tests/replay/fixtures/mechnt/M1-D-31009-T2.json.gz';
const E = await engineAt(root);
const RULE = 'individual_rank "E" only for a single one the reply itself establishes as an exceptional individual far beyond its kind (a famed or monstrous one), never for an ordinary, wary, hurt or scarred one or the quarry of a contract';

test('B-02 M1-D-31009-T2 turn 10: the extractor reads when individual_rank "E" is meant (and when not) in its creature line', async () => {
    const r = await replayTurn(E, D09, 10);
    assert.deepEqual(r.errors, []);
    const extract = r.prompts.filter((p) => /^extract/.test(p.purpose)).map((p) => JSON.stringify(p.messages));
    assert.ok(extract.length >= 1);
    assert.ok(extract.every((t) => t.includes(JSON.stringify(RULE).slice(1, -1))), 'the rule stands in every extraction prompt of the turn');
});

test('B-02 guard: the engine is unchanged – the recorded answer with individual_rank "E" still makes an exceptional wolf of no population', async () => {
    const r = await replayTurn(E, D09, 10);
    const wolf = Object.values(r.after.entities).find((e) => e.kind === 'creature' && /grey wolf/i.test(e.species || '') && r.after.scene.present.includes(e.id));
    assert.ok(wolf, 'the wolf entered the scene');
    assert.ok(wolf.level >= 15, JSON.stringify({ level: wolf.level }));
});
