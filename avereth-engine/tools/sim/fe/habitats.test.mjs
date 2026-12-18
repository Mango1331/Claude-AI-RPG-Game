import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { placeAt } from '../travel/journey.mjs';
import { adventure } from '../adventure/loop.mjs';
import { econModel } from '../econ/model.mjs';
import { STRATEGIES } from '../econ/sim/strategies.mjs';
import { worldView, offerWhy, familiesOf, planBoard } from '../../../src/v4/quests/index.js';
import { roadEvidence } from '../../../src/v4/road_exposure.js';
import { populationsOf } from '../../../src/v4/population.js';

const home = 'loc.glassmere';
const { c } = await loadEngine({id:'hunting-grounds', patches:[{target:'rules.json:fe',set:{foes:{habitats:true}}}]});
const start = (c, seed = 3) => {
    const a = createAdventurer(c, { cls:'mage', level:1, kit:'aoe' }, {seed});
    placeAt(a, home);
    return a;
};
const view = (a, rank = 'Proven') => worldView(a.s, a.c, {branch:home, rank});
test('Glassmere has two additional fixed populations in reach, hidden at start, outside Novice contracts', async () => {
    const a = start(c), b = start((await loadEngine()).c);
    const v = view(a), novices = view(a, 'Novice');
    const old = view(b).populations(), now = v.populations();
    assert.equal(now.length, old.length + 2);
    for (const p of old) assert.deepEqual(now.find(q => p.species === q.species && p.site.atlas === q.site.atlas)?.levels, p.levels);
    const board = planBoard(start(c,4).s, c, {branch:home, rank:'Proven', day:5}, familiesOf(c));
    assert.deepEqual(board.refused, []);
    for (const [atlas,ring,levels] of [['cael-03a',2,[22,25]],['cael-14c',4,[26,29]]]) {
        const p = now.find(q => q.area.place && q.site.place && q.site.atlas === atlas);
        assert.equal(p.site.ring,ring);
        assert.equal(a.s.places[p.area.place].known,'unknown');
        assert.deepEqual(populationsOf(a.s,p.site.place).find(q=>q.species === p.species).levels,levels);
        const near = roadEvidence(a.s, { from:home, to:p.site.place, paid:0, minutes:90, legs:[{kind:'wild', minutes:90}] })(85);
        assert.deepEqual(near.profiles.find(q => q.species === p.species).levels, levels);
        assert.equal(near.at, undefined);
        assert.ok(board.offers.some(o => o.family === 'hunt' && o.parts[0].pop.species === p.species));
        assert.equal(offerWhy(v,v.hunt(p),new Set()), null);
        assert.match(offerWhy(novices,novices.hunt(p),new Set()), /not Novice/);
    }
});
// Two separate level-one starts, no grant of Guild rank, listed work only.
for (const [seed, atlas] of [[4, 'cael-03a'], [3, 'cael-14c']]) {
    const p = c.monsters.fe_habitats[atlas];
    test(`Glassmere: actual journey, combat and payment for ${p.species} on a Guild notice`, async () => {
        const a = start(c, seed);
        const run = adventure(a, await econModel(), { home, strategy: STRATEGIES.sofortkaeufer,
            maxContracts: 60, stopLevel: 29, encounter: 'groups', fallback: 'wait' });
        assert.deepEqual(run.violations, []);
        const q = run.contracts.find(q => !q.reverted && q.species === p.species && q.pay > 0);
        assert.ok(q, p.species);
        assert.equal(q.source, 'guild');
        assert.equal(q.reached, true);
        assert.equal(q.home, 'arrived');
        const record = a.s.quests[q.id];
        assert.equal(record.status, 'completed');
        assert.equal(a.s.places[record.hunt.at].atlas, atlas);
        assert.equal(q.pay, record.payout_gold);
        assert.deepEqual(q.window, p.levels);
        const encounter = run.encounters.find(e => e.n === q.n && e.where === 'site');
        assert.ok(encounter.foe_levels.length > 0);
        assert.ok(encounter.foe_levels.every(l => l >= p.levels[0] && l <= p.levels[1]));
    });
}
