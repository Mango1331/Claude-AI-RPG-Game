import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { buildContext } from '../../src/context.js';
import { applyEvent } from '../../src/state.js';

const content = await loadProductContent();
const city = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios.s01_stadt.chat;
const clerk = 'npc.npcguild_clerk_ashbridge';
const active = 'quest.clear_mossback_warrens_level_1';
const acceptance = 'f.pc.accepted.' + active;

// Reproduce User33 after M64 on the city fixture's return to the desk.
// Put the older witnessed acceptance and settlement before the still active job.
function returned() {
    const { state } = foldChat(city.slice(0, 67));
    const current = state.knowledge[clerk][acceptance];
    delete state.knowledge[clerk][acceptance];
    const title = 'Cull one wolf at the old quarry track east of Ashbridge';
    state.quests.wolf = { id: 'wolf', kind: 'guild_contract', status: 'completed', title };
    for (const step of ['accepted', 'completed']) {
        const id = 'f.pc.' + step + '.wolf';
        applyEvent(state, { t: 'fact.asserted', d: { fact: { id, s: 'pc', p: step + '_contract', o: title, visibility: 'public' } } });
        applyEvent(state, { t: 'knowledge.gained', d: { who: clerk, about: id, stance: 'knows', source: 'witnessed', turn: 6 } });
    }
    state.knowledge[clerk][acceptance] = current;
    return state;
}

function recall(state) {
    const input = 'I ask the clerk if she remembers when I accepted the Mossback Warrens job.';
    const lines = buildContext(state, content, { input }).text.split('\n');
    return { knowledge: lines.find(l => l.startsWith('  knows: ')), shared: lines.find(l => l.startsWith('  shared with Alaric: ')) };
}

test('Stage Guild · the clerk recalls the active acceptance alongside the prior turn-in after returning', () => {
    const state = returned();
    const before = structuredClone(state);
    const { knowledge, shared } = recall(state);
    assert.match(shared, /Cull one wolf .*saw his turn-in/);
    assert.match(knowledge, /accepted contract Clear Mossback Warrens Level 1 \[witnessed\]/);
    assert.match(knowledge, /guild rank Novice/);
    assert.ok(knowledge.length <= 170);
    assert.deepEqual(state, before);
});

test('Stage Guild · a contract alone cannot supply its witness or displace a different person’s knowledge', () => {
    const state = returned();
    delete state.knowledge[clerk][acceptance];
    assert.doesNotMatch(recall(state).knowledge, /Mossback/);
    const other = returned();
    other.knowledge[clerk][acceptance].source = 'told:pc';
    assert.doesNotMatch(recall(other).knowledge, /Mossback/);
    const bystander = returned();
    Object.assign(bystander.entities[clerk], { descriptors: ['traveller'], traits: 'waiting for a friend' });
    for (const f of Object.values(bystander.facts)) if (f.s === clerk && f.p === 'occupation') f.o = 'traveller';
    assert.doesNotMatch(recall(bystander).knowledge, /Mossback/);
    const noSharedTurnIn = returned();
    delete noSharedTurnIn.knowledge[clerk]['f.pc.completed.wolf'];
    assert.match(recall(noSharedTurnIn).knowledge, /guild rank Novice .*accepted contract Cull one wolf/);
    const settled = returned();
    settled.quests[active].status = 'completed';
    assert.match(recall(settled).knowledge, /accepted contract Cull one wolf/);
});
