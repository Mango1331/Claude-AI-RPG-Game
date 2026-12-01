// Probe 4: after a HALT (or a passing event without arrival) on the leg Guild hall -> Mossback Warrens he stands on the
// Duskreach road. Can "I continue" resume the journey?
import { lib, content, ASH, AHALL, WARRENS, withForce, OPEN } from './lib.mjs';
const { campaign, say, walk, outcomeOf } = lib;
for (const [name, force] of [['halt (danger)', OPEN('danger')], ['passing (trace), no arrival', OPEN('trace')]]) {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(force, () => say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
    await g.reply('On the road something happens.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] });
    const s = g.state();
    console.log(`\n== ${name}: scene.at=${s.scene.at}; active intents=${JSON.stringify(Object.values(s.intents || {}).filter((i) => i.status === 'active').map((i) => i.goal))}`);
    await withForce({ open: false }, () => say(g, '*I continue on my way*', { type: 'journey.continue', quote: 'I continue on my way' }));
    const o = outcomeOf(g);
    console.log('journey.continue ->', o.resolutions.map((r) => `${r.status}${r.reason ? '/' + r.reason : ''}`).join(' '), '|', o.actions.join(' | ').slice(0, 200));
}
