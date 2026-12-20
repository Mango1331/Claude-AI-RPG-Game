// From avereth-engine: node tools/gd/bench/guild/pool.mjs
// Paired plans and publication only. No claims about real calendars or user behaviour.
import assert from 'node:assert/strict';
import { detach } from './loader.mjs';
const { trial } = await import('./caravan.mjs');
const { today, listedToday, listingsOf } = await import('../../../../src/v4/domain.js');
const { postBoard } = await import('../../../../src/v4/guild.js');
const { applyEvent } = await import('../../../../src/state.js');
const { familiesOf, planBoard } = await import('../../../../src/v4/quests/index.js');
const { registered, content } = await import('../../../../tests/v4/chain_lib.js');
detach();

const { g } = await registered({ board: null });
const start = g.state(5); // before the arrival triggered its first posting
const branch = 'loc.alderwatch';
assert.equal(Object.keys(start.quests).length, 0);
const ranks = ['Novice', 'Proven'];
const versions = ['current', 'bundle', 'split'];
const counts = Object.fromEntries(versions.map(v => [v, {}]));
const signature = q => [q.family, q.title, q.level, q.objectives.map(o => o.block)].join('/');
const captures = {};
for (let seed = 1; seed <= 100; seed++) {
    const paired = {};
    for (const version of versions) {
        const c = trial(content, version);
        const s = structuredClone(start);
        s.rng.seed = seed;
        for (const rank of ranks) {
            const need = { branch, rank, day: today(s), missing: 5, have: [] };
            const plan = planBoard(s, c, need, familiesOf(c));
            assert.deepEqual(plan.refused, []);
            postBoard(s, c, { ...need, offers: plan.offers }, e => applyEvent(s, e));
            const now = listingsOf(s, branch, rank).filter(q => listedToday(s, q));
            assert.equal(now.length, 5);
            assert.ok(!now.some(x => x.family === 'caravan_road'));
            const draw = now.map(signature);
            if (version === 'current') paired[rank] = draw;
            if (version === 'split') assert.deepEqual(draw, paired[rank]);
            const withFood = now.find(q => q.family === 'supply');
            const withCatch = now.find(q => q.family === 'capture');
            const box = counts[version][rank] ||= { boards: 0, supply: 0, capture: 0,
                dual: 0, differentDraw: 0, supplyLost: 0, supplyGained: 0 };
            box.boards++;
            if (paired[rank].join() !== draw.join()) box.differentDraw++;
            const hadFood = paired[rank].some(x => x.startsWith('supply/'));
            if (hadFood && !withFood) box.supplyLost++;
            if (!hadFood && withFood) box.supplyGained++;
            if (withFood) box.supply++;
            if (withFood?.tiers.partial) box.dual++;
            if (withCatch) {
                box.capture++;
                if (version === 'current') (captures[rank] ||= []).push(seed);
            }
        }
    }
}
console.log(JSON.stringify({ counts, captureSeeds: captures }, null, 2));
