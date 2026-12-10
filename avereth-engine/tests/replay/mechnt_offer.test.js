// Mechanik-Naturtest 10.12.2026, HAN-04 (M1-F-31010-T1 #16, Phase 1 on a989a370): Brenna named the loft's price twice in
// coin ("Night's one gold", "One gold the night") within his limit of one gold; the extractor answered the buy step
// priced: true but reported the price as a fact ("offers lodging … at one gold"), never as her offer line, so the engine
// found no binding total: "NOT BOUGHT", and the next turn's "I put one gold coin into Brenna's palm" had no offer to pay
// (NOT PAID). Two natural corpora: 51 buy answers, all priced true, 12 without an offer line, 7 of them NOT BOUGHT. The
// buy answer's contract now says that a price the seller names for it is its offer line too. Finance reader unchanged (N9 B).
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const F10 = 'tests/replay/fixtures/mechnt/M1-F-31010-T1.json.gz';
const E = await engineAt(root);
const RULE = 'priced true: report that price as the seller\'s offer line too (he can buy it now), never only as a fact';

test('HAN-04 M1-F-31010-T1 turn 16: the buy answer tells the extractor that a price the seller names is her offer line', async () => {
    const r = await replayTurn(E, F10, 16);
    assert.deepEqual(r.errors, []);
    const extract = r.prompts.filter((p) => /^extract/.test(p.purpose)).map((p) => JSON.stringify(p.messages));
    assert.ok(extract.length >= 1);
    assert.ok(extract.every((t) => t.includes(JSON.stringify(RULE).slice(1, -1))), 'the rule stands in every extraction prompt with a buy step');
});

test('HAN-04 guard: the engine is unchanged – the recorded answer (price only as a fact) books nothing', async () => {
    const r = await replayTurn(E, F10, 16);
    const rec = E.host.rec(r.chat[r.index + 1]);
    assert.ok(rec.corrections.some((c) => c.startsWith('NOT BOUGHT — the loft room for tonight')), JSON.stringify(rec.corrections));
    assert.equal(r.after.entities.pc.sheet.gold, r.before.entities.pc.sheet.gold);
});

test('HAN-04 guard: the pay step of turn 17 keeps its own answer contract (no buy rule)', async () => {
    const r = await replayTurn(E, F10, 17);
    assert.deepEqual(r.errors, []);
    const extract = r.prompts.filter((p) => /^extract/.test(p.purpose)).map((p) => JSON.stringify(p.messages));
    assert.ok(extract.length >= 1);
    assert.ok(extract.every((t) => !t.includes(JSON.stringify(RULE).slice(1, -1))));
});
