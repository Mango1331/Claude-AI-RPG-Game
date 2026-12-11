// Nutzertest Phase 2 KIND-01 (N2-M-42003 #57, Mage, user profile, candidate N3 a8fe547c): in the Old Crown Catacombs he
// fought four skeletal dead, two the dungeon named "restless dead" and two "restless skeleton", all four on the engine's
// skeleton body plan (anchor skeleton). The story told of the skeletons he had put down; the death check
// (src/v4/combat_truth.js) counted only the two whose species says "skeleton" and corrected the story: "The engine's
// fights have killed 2 of the skeletons: the deaths the last reply told of beyond that did not happen" – the narrator
// was told to forget two real kills.
// KIND-01: for this check of the story against the engine's deaths, a word of the body plan's own (content monsters.json
// aliases of the anchor: skeleton, skeletons, skeletal) names the kind as well. A contract's count is unchanged (namesKind
// alone: "risen bones are no restless skeletons", tests/v4 8.3); a first version that made "skeleton" a kind of the plan
// (monsters.json kinds) broke exactly those three contract tests and was withdrawn.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-M-42003.json.gz';
const E = await engineAt(root);
const { combatTruth } = await import(pathToFileURL(root + 'src/v4/combat_truth.js'));
const { namesKind } = await import(pathToFileURL(root + 'src/v4/domain.js'));

test('KIND-01 N2-M-42003 #57: four booked kills on the skeleton plan are four skeletons; the story is not told to forget two', async () => {
    const t = await replayTurn(E, RUN, 57, {});
    assert.deepEqual(t.errors, []);
    const skeletal = Object.values(t.after.entities).filter((e) => e.kind === 'creature' && e.anchor === 'skeleton');
    assert.deepEqual(skeletal.map((e) => [e.species, e.status]).sort(), [['restless dead', 'dead'], ['restless dead', 'dead'], ['restless skeleton', 'dead'], ['restless skeleton', 'dead']]);
    const corrections = E.host.rec(t.chat[t.index + 1])?.corrections || [];
    assert.ok(!corrections.some((l) => /of the skeletons/.test(l)), corrections.join(' | '));
});

test('KIND-01 guard: a story of more skeletons than the engine killed is still corrected, by the four it did kill; a contract still counts by namesKind', async () => {
    const t = await replayTurn(E, RUN, 57, { reply: false });
    const check = combatTruth(t.after, E.content);
    const told = check('Alaric killed six skeletons in the catacombs.');
    assert.ok(told, 'six claimed, four booked');
    assert.match(told.correction, /killed 4 of the skeletons/);
    assert.equal(check('Alaric killed four skeletons in the catacombs.'), null);
    // a contract's count is unchanged: "skeletons" does not name the restless dead (tests/v4 8.3)
    assert.equal(namesKind('skeletons', 'restless dead', E.content.anchors.get('skeleton')), false);
});
