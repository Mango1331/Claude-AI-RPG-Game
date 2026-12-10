// Mechanikrunde nach dem Naturtest, Paket 0/1 (Fachplan §9.4, §12.6; ENT-418–420): the hunting originals of the natural
// OpenRouter test, reproduced without a provider from tests/replay/naturtest/ (tools/replay/build_naturtest.mjs). Each case
// was red on K14 11d7ab1b (the count of the original's own end state, noted per case) and is green on this engine.
//   W-57-T1  "Cull one serpent" (Miller's Slough): reed serpents killed in his fights, K14 0/1 (sameSpecies)
//   X-D-31103 "Viper at the Verge" (adder): Large Adders, K14 0/1; turn 10's turn-in now pays once (K14: refused)
//   K14-M    "Cull one arthropod": grey-green shell dam arthropod (body plan arthropod), K14 0/1; the one on another body
//            plan stays apart
//   R-46     "Cowling Stag" (stag): a "young stag" the extractor stated adult (T10), K14 0/1
//   Gebietsfälle (N4 B): notice grounds that name a town's countryside or none (M-59, X-D, M-51-T1, K13-R) lie in that
//            countryside; another landscape it names (R-46 "north of Willow Ford") or another land's town stays apart.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { loadNaturtest, replayTurn } from '../../tools/replay/naturtest.mjs';
import { defeatTally, huntGround, huntAllocation } from '../../src/v4/guild.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const ends = new Map();
const end = (id) => {
    if (!ends.has(id)) ends.set(id, E.host.foldChat(structuredClone(loadNaturtest(id).messages)).state);
    return ends.get(id);
};
const tally = (s, q) => defeatTally(s, E.content, s.quests[q])[0];

test('W-57-T1: the reed serpents he killed count for "Cull one serpent" (K14: 0/1); the young ones not, with their reason', () => {
    const s = end('W-57-T1');
    const t = tally(s, 'quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds');
    assert.ok(t.done >= 1, `done ${t.done}`);
    assert.ok(t.not.some((x) => /young one/.test(x)), t.not.join(' | '));
    // T10: the "reed serpent yearling" the extractor stated adult is grown; the ones stated young are not
    const alloc = huntAllocation(s, E.content);
    assert.equal(alloc.get('mon.creyearling1'), 'quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds');
    assert.equal(alloc.get('mon.creyearlingsflat_1'), undefined);
    assert.equal(alloc.get('mon.small_slippery_thing'), undefined, 'a "small slippery thing" names no serpent');
});

test('X-D-31103: Large Adders count for "Viper at the Verge" (K14: 0/1); the turn-in of turn 10 pays 35 gold once', async () => {
    assert.ok(tally(end('X-D-31103'), 'quest.viper_at_the_verge').done >= 1);
    const r = await replayTurn(E, 'X-D-31103', 10, { reply: false });
    assert.deepEqual(r.errors, []);
    const paid = r.events.filter((e) => e.t === 'transaction.completed' && e.d.quest === 'quest.viper_at_the_verge');
    assert.equal(paid.length, 1);
    assert.equal(paid[0].d.gold, 35);
    assert.ok(r.events.some((e) => e.t === 'quest.status' && e.d.id === 'quest.viper_at_the_verge' && e.d.to === 'completed'));
});

test('K14-M: the arthropod of the arthropod body plan counts (K14: 0/1); the one on the armored-beast plan does not', () => {
    const s = end('K14-M');
    const q = 'quest.cull_one_arthropod_at_the_willow_dam_under_the_old_towpath_bridge';
    assert.equal(tally(s, q).done, 1);
    const alloc = huntAllocation(s, E.content);
    assert.equal(alloc.get('mon.credam_mender'), q);
    assert.equal(alloc.get('mon.creshellpool_mender'), undefined);
});

test('R-46: a "young stag" the extractor stated adult counts for "Cowling Stag" (K14: 0/1); overlapping wolf hunts count each kill once', () => {
    const s = end('R-46');
    assert.equal(tally(s, 'quest.cowling_stag_trampling_the_turnip_rows').done, 1);
    // "Cull the Verge Wolves" and "Cull the Gorse-Pack Wolves" share the hunting ground: the three wolves are the second's
    const verge = tally(s, 'quest.cull_the_verge_wolves').done, gorse = tally(s, 'quest.cull_the_gorse_pack_wolves').done;
    assert.equal(verge + gorse, 3);
});

test('Gebietsfälle (N4 B): a ground that names a town\'s countryside, or no parent, lies in that countryside; another landscape stays apart', () => {
    const cases = [
        ['M-59', 'loc.alderwatch', 'the barley fields of the Alderwatch countryside', 'loc.alderwatch.umland'],
        ['X-D-31103', 'loc.glassmere', 'sandpit scrub off the Millbrook track in the Glassmere countryside', 'loc.glassmere.umland'],
        ['X-D-31103', 'loc.glassmere', 'fen reedbeds south of the eel sheds, Glassmere countryside', 'loc.glassmere.umland'],
        ['M-51-T1', 'loc.ashbridge', 'the reed banks of Reedlow Ford on the mill stream', 'loc.ashbridge.umland'],
        ['K13-R', 'loc.glassmere', 'the Highfold woods', 'loc.glassmere.umland'],
        ['R-46', 'loc.ashbridge', 'the millrace pond below the Ashbridge watermill', 'loc.ashbridge.umland'],
        ['K13-W', 'loc.alderwatch', 'the Old Toll Shrine on the west road from Alderwatch', 'loc.alderwatch.umland'],
        ['R-46', 'loc.ashbridge', 'the hazel coppice wood north of Willow Ford', 'realm.duskreach'],
        ['R-46', 'loc.ashbridge', 'Tanner cellar, Glassmere', 'realm.duskreach'],
    ];
    for (const [run, branch, where, parent] of cases) {
        const s = structuredClone(end(run));
        // the state before the notice was booked: without its ground
        for (const id of Object.keys(s.places)) if (s.places[id].name === where) delete s.places[id];
        const g = huntGround(s, { branch }, where);
        assert.equal(g.fresh?.parent, parent, `${run}: ${where}`);
    }
});

test('M-59 Gebietsfall: on the ground the board books now, the boars he killed in the Alderwatch countryside count (K14: 1/3)', () => {
    const s = structuredClone(end('M-59'));
    const q = 'quest.boars_in_the_barley';
    assert.equal(tally(s, q).done, 1, 'as recorded: the ground under the land');
    s.places[s.quests[q].hunt.area].parent = 'loc.alderwatch.umland';
    assert.ok(tally(s, q).done >= 2, `in the countryside: ${tally(s, q).done}`);
});
