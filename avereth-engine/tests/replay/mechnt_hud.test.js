// Mechanik-Naturtest 10.12.2026, HUD-05 (M3-W-32041 t33/t34, Phase 3 on b2336ed7): the Warrior chose in the HUD the phase
// "Näher gehen → Basic Attack → Wolf F" and wrote "I charge down the slope at the younger wolf". The planner planned
// exactly the two steps in order but bound only one of them ("seqs":[2], then "seqs":[1]; the prompt's example always
// showed [1]); the product answered "Auswahlbindung fehlt oder ist doppelt" and did nothing, twice in a row. The prompt's
// example now names the selection's own steps, and a partial binding of the plan's one exact run of the selected steps is
// that selection. Originals: tests/replay/fixtures/mechnt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { reconcileHudPlan } from '../../src/action_input.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const W41 = 'tests/replay/fixtures/mechnt/M3-W-32041.json.gz';
const E = await engineAt(root);
const player = (r) => E.host.rec(r.chat[r.index]);
const outcome = (r) => player(r).events.find((e) => e.t === 'outcome.recorded')?.d?.outcome;

for (const turn of [33, 34]) {
    test(`HUD-05 M3-W-32041 t${turn}: the chosen step and attack go through – he steps to SHORT, the attack is not made and says why`, async () => {
        const r = await replayTurn(E, W41, turn, { reply: false });
        assert.deepEqual(r.errors, []);
        assert.equal(player(r).action_error ?? null, null);
        const o = outcome(r);
        assert.deepEqual([o?.approach?.from, o?.approach?.to], ['MEDIUM', 'SHORT'], JSON.stringify(o));
        assert.match(o.approach.attack_not_made, /Basic Attack reaches ENGAGED at most/);
        assert.equal(r.after.scene.positions['mon.w1_1'].band, 'SHORT');
    });
}

test('HUD-05 the planner prompt names the selection\'s own steps in its binding example ([1,2] for step + attack)', async () => {
    const r = await replayTurn(E, W41, 33, { reply: false });
    const plan = r.prompts.filter((p) => p.purpose === 'plan').map((p) => JSON.stringify(p.messages));
    assert.ok(plan.length >= 1);
    assert.ok(plan.every((t) => t.includes('\\"decision\\":\\"use\\",\\"seqs\\":[1,2]}}')), 'example binds both steps');
});

test('HUD-05 guard: a one-step HUD choice (t37 "Näher gehen") is unchanged', async () => {
    const r = await replayTurn(E, W41, 37, { reply: false });
    assert.equal(player(r).action_error ?? null, null);
    const plan = r.prompts.filter((p) => p.purpose === 'plan').map((p) => JSON.stringify(p.messages));
    assert.ok(plan.every((t) => t.includes('\\"decision\\":\\"use\\",\\"seqs\\":[1]}}')));
});

const sel = { id: 'sel', kind: 'phase', steps: [{ kind: 'move', id: 'm', dir: 'closer', target: 'mon.a' }, { id: 'sel', kind: 'attack', skill: 'warrior.basic_attack', approach: false, target: 'mon.a' }] };
const input = { selection: sel, text: 'I charge at it' };
const move = (seq, extra = {}) => ({ seq, type: 'move', dir: 'closer', target: 'mon.a', quote: 'I charge at it', ...extra });
const hit = (seq, extra = {}) => ({ seq, type: 'use_skill', skill: 'warrior.basic_attack', target: 'mon.a', ...extra });
const use = (seqs) => ({ id: 'sel', decision: 'use', seqs });

test('HUD-05 a partial binding is completed only for the plan\'s one exact run of the selected steps', () => {
    assert.equal(reconcileHudPlan(input, [move(1), hit(2)], use([2])).ok, true);
    assert.equal(reconcileHudPlan(input, [move(1, { sprint: false }), hit(2)], use([1])).ok, true);
    assert.deepEqual(reconcileHudPlan(input, [move(1), hit(2)], use([2])).bound, [1, 2]);
});

test('HUD-05 guard: every other mismatch of the binding is refused as before', () => {
    // another target, another skill, a condition, a sprint, the steps out of order, two runs, nothing bound: refused as before
    for (const [commands, seqs] of [
        [[move(1, { target: 'mon.b' }), hit(2)], [2]],
        [[move(1), hit(2, { skill: 'warrior.heavy_slash' })], [1]],
        [[move(1), hit(2, { needs: 1 })], [2]],
        [[move(1, { sprint: true }), hit(2)], [2]],
        [[hit(1), move(2)], [1]],
        [[move(1), hit(2), move(3), hit(4)], [2]],
        [[move(1), hit(2)], []],
    ]) assert.equal(reconcileHudPlan(input, commands, use(seqs)).ok, false, JSON.stringify(commands));
    assert.equal(reconcileHudPlan(input, [move(1), hit(2)], { id: 'sel', decision: 'conflict', seqs: [] }).ok, false);
});
