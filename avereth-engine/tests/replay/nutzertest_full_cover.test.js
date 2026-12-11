// Nutzertest Phase 2 COVER-01 (N3-M-42007 #13–#15, Mage, user profile user_v3, candidate N3R a96fc6b6): Wolf B crouched
// behind the bins of the grain store (cover full). His bolt at #13 was refused: "COMBAT — not possible: Wolf B is behind
// full cover (no line of sight)"; he stepped closer (#14), and at #15 the HUD would not send the bolt with the same reason.
// The refusal named the obstacle, not the way out: the test player sent the same bolt four times and the run ended. Full
// cover blocks every attack but a character-area spell (src/combat.js); what ends it is the foe coming out or his clear
// view of it, in his own words.
// COVER-01: the refusal says so (D6 sense: the problem and a simple way). The rule itself is unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N3-M-42007.json.gz';
const E = await engineAt(root);

test('COVER-01 N3-M-42007 #13: the bolt at the wolf behind full cover is refused, and the refusal says what ends the cover', async () => {
    const t = await replayTurn(E, RUN, 13, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.equal(t.before.scene.positions['mon.cwolf'].cover, 'full');
    const illegal = t.after.last?.outcome?.illegal;
    assert.match(illegal, /^Wolf B is behind full cover \(no line of sight\)/, 'the rule and its words stay');
    assert.match(illegal, /until it shows itself or he gets a clear view of it \(in his words: around the cover, or wait for it\)/);
    assert.ok(!t.events.some((e) => e.t === 'resource.changed'), 'nothing spent');
});

test('COVER-01 guard: his step closer (#14) is the step it was; the cover stays the world\'s', async () => {
    const t = await replayTurn(E, RUN, 14, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.match(t.after.last.outcome.actions[0], /MOVES — one step closer to Wolf B \(LONG → MEDIUM\)/);
    assert.equal(t.after.scene.positions['mon.cwolf'].cover, 'full');
});
