// GPT-MECH-04 (Mechanik-Naturtest 10.12.2026; ENT-423 N7 A: "aus einer Siedlung hinaus im passenden Umland, nicht künstlich in
// der Stadt"): a way out of a settlement to a place not known yet, without a frame of his own (go.frame), was read as a walk
// in town unless the reply told more than the turn's frame of road time – the narrator often tells less – so a place out on
// the land became a place of the town (and creatures there no Umland's). Now his words for that way decide as well: out
// through its gate or beyond its walls, out of or away from the town by its name, a compass heading set from it, a place
// named in a direction of it (movement.js leavesSettlement). One reading for the engine's own place (madeDestination) and
// for the reply's new place without a parent of its own at the end of that way. N7 A stays as it is (no A*): the narrator
// may simply find an ordinary new place. Originals of the previous natural test (tests/replay/naturtest/, recorded answers):
//   K14-R #18 "I head out through the west gate road toward the coppice fork"            (until af18150d: Alderwatch, 15)
//   M-59 #20  "head east toward the millpond to find Marla Tetch's barley fields"        (until af18150d: Alderwatch, 15)
//   M-51-T1 #7 "I leave the Guild and set off east along the mill stream road toward …"  (the reply's place line: Ashbridge)
// Phase 1 of this test (a989a370): M1-H-31014-T1 #3 "I … set out from Alderwatch on the east road" (the words below).
// Protected: a walk in town stays a place of the town (the harbor docks, the Mitre and Key, the shambles, the east and west
// gate, the way toward Alderwatch's gate), a way already out (W-57-T1 #9) as before.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { content } from '../v4/chain_lib.js';
import * as M from '../../src/v4/movement.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const T = content.rules.time.engine_clock;
const travel = (r) => [...r.events, ...(r.replyEvents || [])].filter((e) => e.t === 'time.advanced' && e.d.why === 'travel').map((e) => e.d.minutes);
const made = (r) => Object.keys(r.after.places).filter((id) => !r.before.places[id]);
const umland = (r, id) => !!r.after.places[r.after.places[id]?.parent]?.umland_of;

test('MECH-04 leavesSettlement: words that leave the town, and words of a walk in it (corpus quotes)', () => {
    const leaves = typeof M.leavesSettlement === 'function' ? M.leavesSettlement : () => false; // until af18150d: none
    for (const [words, town] of [
        ['I head out through the west gate road toward the coppice fork the coppice fork', 'Alderwatch'],
        ['I head out the south gate and follow the river road toward the second ford', 'Ashbridge'],
        ['I shoulder my pack and set out from Alderwatch on the east road, keeping an eye out for other travellers.', 'Alderwatch'],
        ['I set off along the road leading away from Glassmere, keeping to the verge', 'Glassmere'],
        ['I walk along the road out of Alderwatch, keeping to the verge', 'Alderwatch'],
        ['I leave the Guild and set off east along the mill stream road toward Reedlow Ford', 'Ashbridge'],
        ['head east toward the millpond to find Marla Tetch\'s barley fields', 'Alderwatch'],
        ['I keep walking east along the road toward the distant treeline', 'Alderwatch'],
        ['the Treeline east of Alderwatch', 'Alderwatch'],
    ]) assert.equal(leaves(words, town), true, words);
    for (const [words, town] of [
        ['I walk toward the town gate', 'Alderwatch'], ['head for the east gate', 'Glassmere'], ["I'm for the west gate before dark", 'Ashbridge'],
        ["I set off along the road toward Alderwatch's gate", 'Alderwatch'], ['I head out with him to the stall by the fountain, three streets east', 'Glassmere'],
        ['I thank her and head out, then make my way toward the harbor docks', 'Glassmere'], ['I leave the Guild and head to the Lens and Ladle', 'Glassmere'],
        ['I shoulder the drag-rope again and head down the hill with the carcass to the shambles past the well', 'Ashbridge'],
        ['head out of the Guild hall toward the eastern edge of town', 'Glassmere'], ['I walk to the Mitre and Key', 'Alderwatch'], ['', 'Alderwatch'],
    ]) assert.equal(leaves(words, town), false, words);
});

for (const [run, turn, name] of [['K14-R', 18, 'the coppice fork'], ['M-59', 20, "Marla Tetch's barley fields"]]) {
    test(`MECH-04 ${run} #${turn}: his way out of the town to "${name}" arrives in its Umland, a way elsewhere (until af18150d: a place of the town, 15)`, async () => {
        const r = await replayTurn(E, run, turn);
        assert.deepEqual(r.errors, []);
        const at = r.after.scene.at;
        assert.equal(r.after.places[at].name, name);
        assert.ok(made(r).includes(at), 'made in this turn');
        assert.ok(umland(r, at), `in the Umland (${r.after.places[at].parent})`);
        assert.equal(travel(r).at(-1), T.go_min_elsewhere, 'the flat time of a way elsewhere (N8 A)');
    });
}

test('MECH-04 M-51-T1 #7: the reply\'s place line without a parent at the end of his way out lies in the Umland (until af18150d: Ashbridge)', async () => {
    const r = await replayTurn(E, 'M-51-T1', 7);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(made(r), [r.after.scene.at], 'one place, no place of the engine beside it');
    assert.equal(r.after.places[r.after.scene.at].name, 'Reedlow Ford on the mill stream');
    assert.ok(umland(r, r.after.scene.at));
    assert.deepEqual(travel(r), [T.go_min_elsewhere], 'his way once');
});

test('MECH-04 protected: a walk in town stays a place of the town; a way already out stays in the Umland', async () => {
    for (const [run, turn, town] of [['K13-R', 69, 'loc.glassmere'], ['K14-R', 66, 'loc.alderwatch'], ['R-46', 59, 'loc.ashbridge'], ['W-49', 43, 'loc.glassmere'],
        ['R-46', 63, 'loc.ashbridge'], ['W-41', 3, 'loc.alderwatch']]) {
        const r = await replayTurn(E, run, turn);
        assert.deepEqual(r.errors, [], `${run} #${turn}`);
        assert.equal(r.after.places[r.after.scene.at].parent, town, `${run} #${turn}: ${r.after.scene.at}`);
    }
    const out = await replayTurn(E, 'W-57-T1', 9);
    assert.ok(umland(out, out.after.scene.at));
    assert.deepEqual(travel(out), [T.go_min_elsewhere]);
});
