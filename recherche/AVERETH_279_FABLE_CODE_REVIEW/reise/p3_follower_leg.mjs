// Probe 3: a following companion (mode follow, standard) on a PULSE "leg" from the town to a known wild place outside it
// (no settlement, no Dungeon): quiet arrival vs passing vs halt. Is Bren with him afterwards?
import { lib, content, ASH, AHALL, DUSK, withForce, OPEN, rejected, moves } from './lib.mjs';
const { campaign, say, walk, inject, outcomeOf } = lib;
const FORD = 'loc.test_ford';
async function setup(force, target) {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    inject(g, [
        { t: 'place.created', d: { place: { id: FORD, name: 'Greywater ford', kind: 'wilderness', parent: DUSK, realm: DUSK, tags: [], by: 'story' } } },
        { t: 'entity.created', d: { entity: { id: 'npc.bren', kind: 'npc', name: 'Bren', descriptors: ['porter with a pack frame'], traits: '', status: 'alive', at: AHALL, created: { turn: 1, minute: 0 }, card: {} } } },
        { t: 'scene.entered', d: { id: 'npc.bren', band: 'SHORT' } },
        { t: 'party.member', d: { who: 'npc.bren', mode: 'follow', standard: true, combat: false, watch: false, at: AHALL, previous: 0 } }]);
    await withForce(force, () => say(g, '*I set out for the Greywater ford*', { type: 'go', to: target, quote: 'I set out for the Greywater ford' }));
    return g;
}
for (const [name, force, target] of [['quiet', { open: false }, FORD], ['passing', OPEN('trace'), FORD], ['halt', OPEN('danger'), FORD], ['halt to Blackgate (road)', OPEN('danger'), 'loc.blackgate']]) {
    const g = await setup(force, target);
    const o = outcomeOf(g);
    const go = o.auth.gos[0];
    console.log(`\n== ${name}: go mode=${go?.mode} with=${JSON.stringify(go?.with)} along=${go?.along} followers=${JSON.stringify(go?.followers)} halt=${go?.halt} | pulse exposure=${o.auth.pulse.exposure} open=${o.auth.pulse.open} halt=${o.auth.pulse.halt}`);
    const arrived = name === 'quiet';
    const r = await g.reply(arrived ? 'They walk out to the ford.' : 'On the road something happens.', { expected: { 1: { arrived, at: arrived ? target : null, with: null } }, deltas: arrived ? [{ seq: 1, type: 'arrive', at: target, with: null, forced_by: null }] : [{ seq: 1, type: 'time', minutes: 60 }] });
    const s = g.state();
    console.log('scene.at', s.scene.at, 'moves', moves(r.record.events).join(' -> '), '| Bren present:', s.scene.present.includes('npc.bren'), 'Bren.at:', s.entities['npc.bren'].at, '| rejected', rejected(r.record.events));
}
