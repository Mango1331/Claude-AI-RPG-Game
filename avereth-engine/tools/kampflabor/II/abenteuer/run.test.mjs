import test from 'node:test';
import assert from 'node:assert/strict';
import { play, roomCount } from './run.mjs';

test('A later winning engagement still counts after a failed opening in that room', () => {
    const records = [
        { at:'first', precision:false }, { at:'first', precision:true },
        { at:'first', precision:true }, { at:'last', precision:true },
    ];
    const before = structuredClone(records);
    assert.equal(roomCount(records), 2);
    assert.deepEqual(records, before);
});

test('Pilot 1 · five creatures remain five unique kills when the fight splits', async () => {
    const [a,b] = await Promise.all(['direct','eyes'].map(key => play(1, key)));
    for (const { stats } of [a,b]) {
        assert.equal(stats.result,'paid');
        assert.equal(stats.kills,5);
        assert.equal(stats.roomProof,3);
        assert.equal(stats.gold,171);
    }
    assert.deepEqual([a.stats.proof, b.stats.proof], [3,5]);
    assert.deepEqual([a.stats.prof, b.stats.prof], [1,2]);
    assert.deepEqual([a.stats.ambushes, b.stats.ambushes], [0,5]);
});

test('Pilot 6 · a failed flight still costs a turn and subsequent escape gives no contract pay', async () => {
    const { stats: exit } = await play(6, 'leave');
    const { stats: win } = await play(6, 'belt');
    assert.deepEqual([exit.result, exit.breaks, exit.gold, exit.hp], ['withdrawn', 2, 6, 12]);
    assert.deepEqual([win.result, win.healing, win.gold, win.hp], ['paid', 13, 171, 6]);
});

test('Pilot 13 · defeat is recorded even after earlier victories', async () => {
    const { stats } = await play(13, 'direct');
    assert.equal(stats.result,'dead');
    assert.equal(stats.hp,0);
    assert.ok(stats.proof > 0);
    assert.equal(stats.gold,6);
});

test('Replay · complete independent host replays include all choices and end summaries', async () => {
    const a = await play(7, 'sneak');
    assert.deepEqual(await play(7, 'sneak'), a);
});

test('6134 · PULSE brings a second qualifying group to a cleared room after 54 minutes of rest', async () => {
    const { stats:r } = await play(6134,'camp');
    assert.deepEqual([r.result, r.kills, r.wander, r.elapsed, r.hpGain, r.staGain], ['paid',5,1,54,8,45]);
    assert.deepEqual([r.proof, r.roomProof, r.slotProof], [3,2,3]);
});

test('6121 · same clock and intact potion, survival with bench recovery after escape', async () => {
    const rest = await play(6121,'returnRest');
    const wait = await play(6121,'returnWait');
    for (const { stats:r } of [rest,wait]) {
        assert.deepEqual([r.hpBefore,r.start,r.returnTargets,r.elapsed,r.healing], [12,611,2,120,0]);
    }
    assert.deepEqual([rest.stats.result,wait.stats.result], ['paid','dead']);
});

test('6116 · a full gate ends the second attempt back at the guild, no reward', async () => {
    const {stats:r,trace} = await play(6116,'returnRest');
    assert.deepEqual([r.result,r.blocked,r.returnTargets,r.gold], ['withdrawn',1,0,6]);
    assert.equal(trace.at(-1)[2],'quest.abandon');
});
