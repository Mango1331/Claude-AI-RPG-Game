// One paired schedule, not an estimate of recurrence. Each morning read the board once.
// Preserve the saved campaign between jobs. Only measures, never the chat, go to stdout.
import assert from 'node:assert/strict';
import './loader.mjs';
const { play } = await import('./paths.mjs');

const out = [];
for (const version of ['current', 'split']) {
    const cfg = { version, seed: 9, level: 1, cls: 'Rogue', mode: 'local', saveAfter: true, maxMornings: 14 };
    for (let i = 1; i <= 5; i++) {
        const r = await play(cfg);
        assert.equal(r.status, 'full');
        assert.equal(r.after.completed, i);
        if (version === 'split') assert.equal(r.completionFact, i === 1);
        out.push({ version, job: i, day: Math.floor(r.before.minute / 1440) + 1,
            candidate: r.eligibility, completionFact: r.completionFact, setup: r.setupInputs, inputs: r.inputs,
            minute: r.after.minute, level: r.after.level, xp: r.after.xp, earnedXP: r.xp,
            cash: r.after.gold, progress: r.advancement });
        cfg.level = r.after.level;
        cfg.prefix = r.continuation;
    }
}
console.log(JSON.stringify(out, null, 2));
