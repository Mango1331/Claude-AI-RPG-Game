// Nutzertest Phase 1 (11.12.2026), N1-GX-41001-T2 (Mage, comparison player, Stand N1 a4f346c6): the way to the Mill Ford
// (#7) reached "the grassy banks of the Mill Ford" in Alderwatch's Umland, and the reply's extractor placed a settlement
// "Mill Ford" under it, where he stood. The adders of his contract ("Fangs at the Mill Ford": kills count "anywhere in
// Alderwatch countryside") met there got no habitat (population.js habitatOf stopped at the settlement and returned its
// Umland, which it does not have); four adders killed in his fights (#10–#14) were "not in Alderwatch countryside", the
// contract could not be done there.
// Fix (habitatOf): a settlement without an Umland of its own lies in the area around it. Towns with their Umland and
// Dungeons stay as they were.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { habitatOf } from '../../src/v4/population.js';
import { huntWhyNot } from '../../src/v4/guild.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N1-GX-41001-T2.json.gz';
const BANKS = 'loc.alderwatch.umland.the_grassy_banks_of_the_mill_ford';
const HAMLET = `${BANKS}.mill_ford`;
const QUEST = 'quest.fangs_at_the_mill_ford';
const E = await engineAt(root);

test('Nutzertest N1-GX-41001-T2 #9: the adders at the Mill Ford live in Alderwatch countryside and would count for his contract', async () => {
    const t = await replayTurn(E, RUN, 9, { reply: true });
    assert.deepEqual(t.errors, []);
    const s = t.after;
    assert.equal(s.places[HAMLET]?.kind, 'settlement', 'the story\'s settlement under the banks');
    // until this fix: null
    assert.equal(habitatOf(s, HAMLET), BANKS);
    const adders = Object.values(s.entities).filter((e) => e.kind === 'creature' && /adder/i.test(e.species || '') && e.status !== 'dead');
    assert.ok(adders.length >= 3, `the adders he meets (${adders.length})`);
    assert.ok(adders.every((e) => e.habitat === BANKS), JSON.stringify(adders.map((e) => [e.id, e.habitat ?? null])));
    // what a kill of each would be for his contract (alive: its end is not read): until this fix "not in Alderwatch countryside"
    const why = huntWhyNot(s, E.content, s.quests[QUEST]);
    const whyNot = adders.map((e) => why(e, { alive: true })?.why ?? null);
    assert.ok(!whyNot.some((w) => /not in Alderwatch countryside/.test(w || '')), JSON.stringify(whyNot));
    assert.ok(whyNot.some((w) => w === null), 'at least one of them is of the contract\'s kind and level');
});

test('Nutzertest habitat protected: a town with its Umland, a place of it, its Umland and a Dungeon keep their area', async () => {
    const t = await replayTurn(E, RUN, 9, { reply: false });
    const s = t.before;
    assert.equal(habitatOf(s, 'loc.alderwatch'), 'loc.alderwatch.umland');
    assert.equal(habitatOf(s, 'loc.alderwatch.guild_hall'), 'loc.alderwatch.umland');
    assert.equal(habitatOf(s, 'loc.alderwatch.umland'), 'loc.alderwatch.umland');
    assert.equal(habitatOf(s, 'loc.mossback_warrens'), 'loc.mossback_warrens');
    assert.equal(habitatOf(s, 'loc.thornheart'), 'loc.thornheart.umland');
});
