// G2 (GPT-Gegenreview Naturtest .305, P2): a melee opener against an animal the story marked as no threat
// ("Unbekannt · Außenstehend", MEDIUM) was a dead end in the HUD: the attacks were offered, the step closer was not, the
// draft said "step closer first" and no control made the step (tavi-b S98–113, bero-c2 S80–102). Every target an attack
// may open a fight against may now be approached; the step and the strike go as one HUD action, booked by the engine.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { availableActions, validateActionSelection, actionPrefix } from '../../src/action_input.js';
import { seedChat } from '../../tools/st_live/hud_matrix_cases.mjs';
import { campaignStart } from '../../src/v4/campaign_start.js';
import { ENGINE_VERSION } from '../../src/util.js';

const content = await loadProductContent();
function lynx(band = 'MEDIUM') {
    const { chat, last, target } = seedChat({ cls: 'warrior', fight: 'pre', band, aware: false, act: 'approach', way: 'hud' });
    last.extra.avereth.events.push({ t: 'entity.updated', d: { id: target, set: { threat: false } } });
    campaignStart(chat).engine_version = ENGINE_VERSION; // a campaign of this build
    return { chat, target, state: foldChat(chat).state };
}
const strike = (target) => ({ id: 'a', kind: 'attack', skill: 'warrior.basic_attack', target, approach: false });
const both = (target) => ({ id: 'p', kind: 'phase', steps: [{ kind: 'move', id: 'm', dir: 'closer', target }, strike(target)] });

test('G2: an animal of no threat out of reach: the HUD offers the step closer beside the attacks', () => {
    const { state, target } = lynx();
    const a = availableActions(state, content);
    assert.equal(a.targets.find((t) => t.id === target).hostile, false, 'no foe before the fight (Außenstehend)');
    assert.ok(a.actions.some((x) => x.key === 'skill:warrior.basic_attack'), 'the attack is offered');
    assert.ok(a.actions.some((x) => x.key === 'move:closer'), 'and the step that makes it possible');
    assert.equal(a.approach, true);
    // the attack alone stays honest: out of reach
    assert.match(validateActionSelection(strike(target), state, content).reason, /step closer first/);
    // step and strike as one action are a legal draft of the engine
    const check = validateActionSelection(both(target), state, content);
    assert.equal(check.ok, true, check.reason);
});

test('G2: the step and the strike from the HUD are booked by the engine, no model asked', async () => {
    const { chat, target } = lynx();
    const selection = both(target);
    chat.push({ is_user: true, mes: 'I close in on the lynx and strike.', extra: { avereth_action_input: { v: 1, id: 'g2', revision: 1, mode: 'hud_roleplay', base_revision: actionPrefix(chat), selection, text: 'I close in on the lynx and strike.', label: 'Näher gehen → Basic Attack' } } });
    await prepareGenerationAsync(chat, content, { settings: { planner: true }, llm: async () => { throw new Error('unexpected model request'); } });
    const r = rec(chat.at(-1));
    assert.equal(r.action_error, undefined, r.action_error);
    const o = r.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome;
    assert.ok(o, 'an outcome is booked');
    const after = foldChat(chat).state;
    const band = after.encounter?.combatants?.[target]?.current?.band || after.scene.positions[target]?.band;
    assert.notEqual(band, 'MEDIUM', 'he stepped closer');
});

test('G2: before the fight the step keeps an optional target and adds no fight stance (same lynx fixture; no separate town case)', () => {
    const { state } = lynx();
    const a = availableActions(state, content);
    for (const x of a.actions.filter((x) => x.kind === 'move')) assert.equal(x.optionalTarget, true);
    assert.ok(!a.actions.some((x) => x.kind === 'sidestep'), 'no fight stance before a fight without foes');
});

test('U36 M15: a generated step changes range without starting a fight or asking for prose', async () => {
    const { chat, target } = lynx();
    const selection = { kind: 'move', id: 'm', dir: 'closer', target };
    chat.push({is_user:true, mes:'I move closer.', extra:{avereth_action_input:{v:1,id:'step',revision:1,mode:'hud_roleplay',base_revision:actionPrefix(chat),selection,text:'I move closer.',label:'Move closer',generated:true}}});
    const result = await prepareGenerationAsync(chat,content,{settings:{combatNarration:'adaptive'},llm:assert.fail});
    const after = foldChat(chat).state;
    assert.equal(after.scene.positions[target].band, 'SHORT');
    assert.ok(!after.encounter);
    assert.equal(result.action, 'panels');
});

test('U36 M77: a targeted step projects an explicit cluster only, not another observer at the same range', async () => {
    const { approachedBy } = await import('../../src/v4/scene_handles.js');
    const { state, target } = lynx('SHORT');
    for (const id of ['toll','other']) {
        state.scene.present.push(id);
        state.entities[id] = {...state.entities[target],id};
        state.scene.positions[id] = {band:'SHORT'};
    }
    const ids = () => approachedBy(state,{move:'closer',moveTarget:target}).map(x=>x.id);
    assert.deepEqual(ids(),[target]);
    state.scene.positions[target].cluster = state.scene.positions.toll.cluster = 'gate';
    assert.deepEqual(ids(),[target,'toll']);
});
