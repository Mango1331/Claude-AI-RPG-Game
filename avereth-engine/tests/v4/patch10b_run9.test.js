import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, GO, outcomeOf, inject, WARRENS } from './patch8_lib.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)

const content = await loadProductContent();
const ASHBRIDGE = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';

test('Run 9: extractor-confirmed Dungeon entry books floor 1 and engine scouts', async () => {
    // Run 9 starts at Ashbridge, not the patch8 helper's default Alderwatch.
    // Mossback admission requires Guild membership; the original player was a Novice.
    const g = await campaign(content, { greeting: ASHBRIDGE });
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.ashbridge', power_rank: 'F' } }]);
    await walk(g, WARRENS, { text: '*I go to Mossback Warrens*', prose: 'He arrives at the gate of Mossback Warrens.' });
    const s0 = g.state();
    assert.equal(s0.scene.at, WARRENS);
    await say(g, '*I enter the warrens, to where the daylight gives out*', GO({ new: 'into the warrens, to where the daylight gives out' }));
    const a = g.state().dungeons[WARRENS]?.ahead;
    assert.equal(a?.floor, 1);
    await g.reply('Alaric stepped through the gate. Inside, the mouth tunnel smelled of earth and smoke.', {
        expected: { 1: { arrived: true, at: { new: { name: 'Mouth tunnel', kind: 'interior', parent: WARRENS } }, with: null } }, deltas: [] });
    const s = g.state();
    assert.notEqual(s.scene.at, WARRENS);
    assert.equal(s.places[s.scene.at]?.level, 1);
    const scouts = s.dungeons[WARRENS].run.floors[1].slots.find((x) => x.id === 'scouts');
    assert.equal(scouts.entities.length, scouts.count);
});

test('Run 9: GO before attack on not-yet-present foe remains, without a free attack', async () => {
    const g = await campaign(content);
    const text = 'I step into the fire chamber and use Flame Lance on the goblin there.';
    await say(g, text,
        { type: 'go', to: { new: 'the fire chamber' }, quote: 'I step into the fire chamber' },
        { type: 'use_skill', skill: 'mage.flame_lance', target: { new: 'the goblin there' }, quote: 'use Flame Lance on the goblin there' });
    const o = outcomeOf(g);
    assert.equal(o.kind, 'v4');
    assert.ok(o.actions.some((x) => /GOES/.test(x)));
    assert.equal(g.state().encounter, null);
});

test('Run 9: nonexistent mon.* encounter/group is rejected as a fact subject', async () => {
    const g = await campaign(content);
    const s = g.state();
    s.last.outcome = { kind: 'v4', actions: [], extra: [], resolutions: [], expected_keys: {}, auth: { c: true, gos: [] } };
    const bad = 'mon.mossback_warrens_c1_l1_e1';
    const r = applyWorld(s, content, { expected: {}, deltas: [{ seq: 1, type: 'fact', s: bad, p: 'behavior', o: 'disarmed him' }] }, { prose: 'The goblins disarm him.' });
    // Arch-P4: a fact of no known being is a snap (group_fact), not a refusal; nothing of it is kept
    assert.ok((r.snaps || []).some((x) => x.rule === 'group_fact'));
    assert.equal(r.events.some((x) => x.t === 'fact.asserted' && x.d.fact?.s === bad), false);
});

async function atMossbackGate() {
    const g = await campaign(content, { greeting: ASHBRIDGE });
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.ashbridge', power_rank: 'F' } }]);
    await walk(g, WARRENS, { text: '*I go to Mossback Warrens*', prose: 'He arrives at the gate of Mossback Warrens.' });
    assert.equal(g.state().scene.at, WARRENS);
    return g;
}
test('Run 9 review .74: structured arrived:false always prevents Dungeon entry', async () => {
    for (const prose of [
        'Alaric stepped through the gate yesterday. Today he remains outside. Inside, someone coughed.',
        'The guard said, "Alaric stepped through the gate." Inside, someone coughed.',
        'Alaric stepped through the gate but then walked back out. Inside, someone coughed.',
        'A goblin walked through the gate. Inside, its companions waited. Alaric remained outside.',
        'Alaric almost stepped through the gate, but stopped outside. Inside, a fire burned.',
        'Alaric stepped through the gate. Inside, the mouth tunnel smelled of earth and smoke.',
    ]) {
        const g = await atMossbackGate();
        await say(g, '*I enter the warrens*', GO({ new: 'into the warrens' }));
        await g.reply(prose, { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [] });
        assert.equal(g.state().scene.at, WARRENS);
        assert.ok(g.state().dungeons[WARRENS].run.floors[1].slots.every((sl) => sl.entities.length === 0));
    }
});

test('Run 9 review .74: GO extraction guidance distinguishes current Dungeon interior from a quoted crossing', () => {
    const rule = content.deltaVocab.expected.go.summary;
    // Arch-P3/4 (§13.4.1, §13.7.2): old: the GO answer asked whether he reached the chosen objective and each physical stop
    // as an arrive → new: the engine books his arrival (no arrived/at, no arrive line); the extractor only reports a halt
    // when the reply shows him not reaching it, and never for a way the reply shows him finish
    assert.match(rule, /nothing to answer about his arrival \(the engine books it\)/);
    assert.doesNotMatch(rule, /\barrive\b|chosen objective/);
    const halt = content.deltaVocab.deltas.find((d) => d.type === 'halt').summary;
    assert.match(halt, /Only when the reply shows a way of his \(GO\) NOT reaching its destination/);
    assert.match(halt, /never report halt for a way the reply shows him finish/);
});
