// Two conditional paired series. Repeat from turn 1 through withdrawal or
// low health between rooms. No inventory or state injected at the branch.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { play } from './run.mjs';

const [keys, ...lines] = readFileSync(new URL('./ergebnisse.csv', import.meta.url), 'utf8').trim().split('\n');
const data = lines.map(l => Object.fromEntries(l.split(',').map((x,i) => [keys.split(',')[i], x])));
const camp = data.filter(x => x.policy === 'room' && Number(x.healing) > 0);
const back = data.filter(x => x.policy === 'flee' && x.result === 'withdrawn');
assert.deepEqual([camp.length, back.length], [5,11]);
let printed = false;
for (const [cases, keys] of [[camp,['camp','stay']], [back,['returnRest','returnWait']]]) {
    for (const { seed } of cases) {
        const [rest, wait] = await Promise.all(keys.map(k => play(Number(seed), k)));
        const stop = r => r.trace.findIndex(row => row[2].endsWith(' 120'));
        assert.ok(stop(rest) > 0);
        assert.deepEqual(rest.trace.slice(0, stop(rest)), wait.trace.slice(0, stop(wait)));
        assert.equal(rest.stats.elapsed, wait.stats.elapsed);
        assert.equal(rest.stats.wander, wait.stats.wander);
        assert.ok(rest.stats.hpGain > 0);
        assert.deepEqual([wait.stats.hpGain,wait.stats.staGain], [0,0]);
        const runs = [rest,wait];
        if (cases === back) {
            const now = await play(Number(seed), 'returnNow');
            assert.deepEqual(rest.trace.slice(0, stop(rest)), now.trace.slice(0, stop(rest)));
            runs.push(now);
        }
        for (const { stats } of runs) {
            assert.equal(stats.returnTargets > 0 || !!stats.blocked, cases === back);
            assert.equal(stats.healing, 0);
            if (!printed) console.log(Object.keys(stats).join(','));
            printed = true;
            console.log(Object.values(stats).join(','));
        }
    }
}
