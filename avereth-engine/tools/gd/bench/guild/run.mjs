// From avereth-engine: node tools/gd/bench/guild/run.mjs <path to main checkout>
// No network, no browser. Save aggregates and a few action counts, never the continuations.
import assert from 'node:assert/strict';
import './loader.mjs';
const { play } = await import('./paths.mjs');

const main = process.argv[2];
assert.ok(main, 'Pass the main worktree as an argument');
const rows = [];
async function run(group, cfg) {
    const { continuation, ...r } = await play(cfg);
    const row = {
        group, version: cfg.version, level: cfg.level, seed: cfg.seed, cls: cfg.cls, mode: cfg.mode,
        status: r.status, factor: r.factor, wait: r.wait, beforeInputs: r.setupInputs, inputs: r.inputs, minutes: r.minutes,
        qty: r.qty, net: r.net, xp: r.xp, levelAfter: r.after?.level, fullCount: r.after?.completed,
        attempts: r.attempts, obstacle: r.feature, scout: r.scout, candidate: r.eligibility,
        open: r.log?.filter(a => a.pulse).length, halts: r.log?.filter(a => a.halt).length,
    };
    if (r.title && !cfg.history && cfg.cls === 'Rogue' && [1,17].includes(cfg.level)
        && [2,9].includes(cfg.seed) && group !== 'control') {
        row.example = { title: r.title, cue: r.cue, notice: r.notice, tariff: r.tariff, status: r.advancement,
            options: r.options, log: r.log };
    }
    rows.push(row);
    return { r, continuation };
}

async function pair(cfg, historical = false) {
    const group = historical ? 'history' : 'paired';
    const a = await run(group, { ...cfg, version: 'current', mode: 'local' });
    const b = await run(group, { ...cfg, version: 'bundle', mode: 'local' });
    if (b.r.status !== 'not listed') {
        const c = await run(group, { ...cfg, version: 'bundle', mode: 'clear' });
        assert.deepEqual(c.r.before, b.r.before);
        assert.equal(c.r.status, 'full');
        assert.equal(b.r.status, 'partial');
    } else assert.ok(historical);
    const d = await run(group, { ...cfg, version: 'split', mode: 'local' });
    assert.equal(d.r.status, 'full');
    assert.deepEqual(d.r.before, a.r.before);
    assert.deepEqual(d.r.log, a.r.log);
    assert.equal(d.r.net, 15);
    const follow = { ...cfg, version: 'split', level: d.r.after.level, after: true, prefix: d.continuation };
    const field = await run(historical ? 'history-follow' : 'follow', { ...follow, mode: 'clear' });
    if (historical) return;
    if (field.r.options?.full.length === 2) {
        const guide = await run('follow', { ...follow, mode: 'guide' });
        assert.deepEqual(field.r.before, guide.r.before);
        assert.deepEqual(field.r.tariff, guide.r.tariff);
        assert.notEqual(field.r.feature, guide.r.feature);
        if (cfg.cls === 'Rogue' && [1,17].includes(cfg.level)) {
            const both = await run('control', { ...follow, mode: 'both' });
            assert.equal(both.r.net, guide.r.net);
            assert.equal(both.r.xp, guide.r.xp);
            for (const mode of ['abandon','decline']) await run('control', { ...follow, mode });
            for (const version of ['bundle','split']) await run('control', { ...cfg, version, mode: 'abandon' });
            const stock = await run('control', { ...cfg, version: 'split', mode: 'stock' });
            assert.equal(stock.r.net - stock.r.qty, d.r.net);
            assert.deepEqual(stock.r.after, d.r.after);
        }
    }
}

for (const level of [1,10,17,27]) for (const seed of level < 15 ? [7,9] : [2,14]) {
    for (const cls of ['Mage','Rogue','Warrior']) await pair({ level, seed, cls });
    console.error('paired', level, seed);
}
await pair({ level: 15, seed: 387896609, cls: 'Rogue', history: main }, true);
for (const [level,seed] of [[1,7],[1,9],[17,10],[17,23]]) for (const cls of ['Mage','Rogue','Warrior']) {
    const cfg = { level, seed, cls, mode: 'catch' };
    const a = await run('capture', { ...cfg, version: 'current' });
    const b = await run('capture', { ...cfg, version: 'split' });
    assert.equal(a.r.status, 'full');
    assert.deepEqual({ ...a.r, version: 'split' }, b.r);
}
for (const [level,seed] of [[1,9],[17,2]]) {
    const cfg = { level, seed, cls: 'Rogue', mode: 'local' };
    const old = await play({ ...cfg, version: 'current', saveBefore: true });
    const resume = await run('legacy', { ...cfg, version: 'split', prefix: old.continuation });
    assert.deepEqual(resume.r.tariff, old.tariff);
    assert.ok(resume.r.net > 15);
}
console.log('[\n' + rows.map(row => '  ' + JSON.stringify(row)).join(',\n') + '\n]');
