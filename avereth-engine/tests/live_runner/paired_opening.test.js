import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { ensureCampaign, foldChat } from '../../src/host.js';
import { options, pairedOpening } from '../../tools/st_live/live/run_live.mjs';
import { loadGuide } from '../../tools/st_live/live/guide.mjs';
import { startRecordProblem } from '../../tools/st_live/live/evaluator.mjs';
import { pick } from '../../tools/st_live/live/lib.mjs';

test('same natural opening in both arms even when the host picked another seed and town', async () => {
    const content = await loadProductContent();
    const hostOpening = [{ is_user: false, mes: 'Location: Public roadside verge outside Ashbridge, Valedorn Crown' }];
    ensureCampaign(hostOpening, content, { seed: 647, runtime: 'v4', planner: true });
    const first = pairedOpening(hostOpening, content, 19015);
    const second = pairedOpening([{ is_user: false, mes: 'new greeting' }], content, 19015);
    assert.deepEqual(first[0].extra.avereth.events, second[0].extra.avereth.events);
    assert.equal(startRecordProblem(first, content), null);
    const state = foldChat(first).state;
    assert.equal(state.rng.seed, 19015);
    assert.equal(state.creation.step, 1);
    assert.equal(state.places[state.scene.at].parent, 'loc.glassmere');
    assert.equal(hostOpening[0].extra.avereth.events[0].d.seed, 647);
    assert.throws(() => pairedOpening([...first, { is_user: true, mes: 'Mage' }], content, 19015));
    assert.throws(() => options(['--campaign-seed', '-4']));
    assert.throws(() => options(['--campaign-seed', '4', '--fixture', '9d-normal']));
    assert.equal(options(['--campaign-seed', '0']).campaignSeed, 0);
});

test('each registered pair gets the same ordinary class and complete natural guide', () => {
    const guide = loadGuide('roadside_livelihood');
    assert.equal(guide.openRun.minTurns, 80);
    assert.deepEqual([19013, 19014, 19015, 19018].map(seed => pick(guide.personas, seed).split(':')[0]),
        ['Warrior', 'Rogue', 'Mage', 'Warrior']);
    assert.equal(guide.fixture, undefined);
});
