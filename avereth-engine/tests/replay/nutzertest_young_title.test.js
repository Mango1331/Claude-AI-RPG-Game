// Nutzertest Phase 2 YEAR-01 (N2-M-42003 #68–#73, Mage, user profile, candidate N2 65d26460): the board of day 2 put up
// "Drive the Yearling Wolves from the Tannery Fields" with DEFEAT "wolf" (2 wolves) and habitat life_stage "adult". He took
// it; the story followed the title (two yearlings at the sheds), the count followed the habitat: "counts: grown wolf kind",
// his two kills counted 0 of 2 and the contract could not be done. The board check read the objective's kind words for the
// young (Package C, .132) but not the title.
// YEAR-01: a hunt of the grown does not call the hunted kind young in its title: a young word of the engine's
// (monsters.json) right before a word of the hunted kind; such a notice is refused like any other (the answer's own
// fallback fills its slot). A word for the group ("Cull the Reedsnake Brood", tests/v4/user09_10_daily.test.js) is no
// age; a hunt of the young keeps its rules.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-M-42003.json.gz';
const E = await engineAt(root);

test('YEAR-01 N2-M-42003 #68: the yearling notice of a hunt of grown wolves is refused; the board keeps its other notices and its fallback', async () => {
    const t = await replayTurn(E, RUN, 68, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.deepEqual(t.asked.map((a) => a.purpose ?? a), ['plan', 'board'], 'no further model call');
    const board = t.events.find((e) => e.t === 'board.refreshed');
    assert.ok(board);
    assert.ok(!board.d.listings.some((id) => /yearling/.test(id)), board.d.listings.join(', '));
    assert.ok(board.d.listings.includes('quest.cull_the_quarry_wolf_pack'), 'a hunt of grown wolves without young words stands');
    assert.equal(board.d.listings.length, 4);
    for (const id of board.d.listings) {
        const q = t.after.quests[id];
        if (q.hunt?.age === 'adult') assert.ok(!/yearling|pup|cub/i.test(q.title), q.title);
    }
});
