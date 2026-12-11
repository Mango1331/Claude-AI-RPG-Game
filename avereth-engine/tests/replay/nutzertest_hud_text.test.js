// Nutzertest Phase 2 HUD-15 and HUD-16 (N2-R-42002, Rogue, user profile, candidate N2 65d26460): the player chooses in the
// HUD and adds a few words, as the human tests do.
// HUD-15 (#35, #36): "Näher gehen → Tusker Boar A" chosen outside a fight, "*i keep low and sneak closer along the bank,
// downwind of it*" typed. The planner's stealth rule ("keep the actual go … and add manner") wrote go {scene: "the big
// boar …"} with manner stealth and bound it to the selection; the engine refused it twice as "Reise statt Bewegung näher"
// and the player had to drop his words (#37). The engine's move takes the quiet manner itself (commands.js moveStep).
// HUD-16 (#28): "Basic Attack → Tusker Boar B" chosen, "*i strike now at the throat of the lame one*" typed, the plan's skill
// null: refused "Fähigkeit: ausgewählt Basic Attack, dein Text nichts". A field the plan leaves empty contradicts nothing.
// D6 stays: a different skill, another way or no binding are still explained and refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn, loadNaturtest, userIndex } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-R-42002.json.gz';
const E = await engineAt(root);
const run = loadNaturtest(RUN);
const selection = (turn) => run.messages[userIndex(run, turn)].extra.avereth_action_input.selection;
const outcome = (t) => t.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome;
const refusal = (t) => JSON.stringify(E.host.rec(t.chat[t.index])?.action_error || '');
const plan = (turn, commands, decision = 'use') => [{ purpose: 'plan', content: JSON.stringify({ commands, hud_binding: { id: selection(turn).id, decision, seqs: commands.map((c) => c.seq) } }) }];

for (const n of [35, 36]) {
    test(`HUD-15 N2-R-42002 #${n}: a quiet approach typed beside the chosen step closer is that step, taken quietly`, async () => {
        const t = await replayTurn(E, RUN, n, { reply: false });
        assert.deepEqual(t.errors, []);
        assert.equal(t.action, 'context', 'executed, not refused');
        assert.match(outcome(t).actions.join('\n'), /^1\. MOVES — one step closer to Tusker Boar A \(LONG → MEDIUM\)/);
        assert.deepEqual(t.events.filter((e) => e.t === 'scene.position').map((e) => [e.d.id, e.d.band]), [['mon.cboarbig', 'MEDIUM']]);
        assert.equal(t.events.filter((e) => e.t === 'check.recorded').length, 1, 'the movement stealth check');
        assert.equal(t.events.filter((e) => e.t === 'scene.moved' || e.t === 'time.advanced').length, 0, 'no travel');
    });
}

test('HUD-15 guard: a way to another place bound to the chosen step closer is still another action (D6)', async () => {
    const t = await replayTurn(E, RUN, 35, { reply: false, answers: plan(35, [{ seq: 1, type: 'go', to: { new: 'the far bank of the stream' }, quote: 'i keep low and sneak closer along the bank, downwind of it' }]) });
    assert.equal(t.action, 'not_executed');
    assert.match(refusal(t), /Reise statt Bewegung näher/);
});

test('HUD-15 guard: without the planner\'s binding the engine binds nothing itself', async () => {
    const t = await replayTurn(E, RUN, 35, { reply: false, answers: plan(35, [{ seq: 1, type: 'go', to: { scene: 'the big boar' }, manner: { kind: 'stealth', scope: 'action' }, quote: 'i keep low and sneak closer along the bank, downwind of it' }], 'conflict') });
    assert.equal(t.action, 'not_executed');
});

test('HUD-16 N2-R-42002 #28: words naming no skill beside the chosen Basic Attack are the chosen attack', async () => {
    const t = await replayTurn(E, RUN, 28, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.equal(t.action, 'context');
    const o = outcome(t);
    assert.equal(o.kind, 'combat');
    const first = o.records.find((r) => r.actor === 'pc');
    assert.equal(first.skill, 'rogue.basic_attack');
    assert.equal(first.target, 'mon.cboarsmall');
});

test('HUD-16 guard: another skill typed than the chosen one is still a contradiction (D6)', async () => {
    const t = await replayTurn(E, RUN, 28, { reply: false, answers: plan(28, [{ seq: 1, type: 'use_skill', skill: 'rogue.razor_cut', target: 'mon.cboarsmall', quote: '*i strike now at the throat of the lame one*' }]) });
    assert.equal(t.action, 'not_executed');
    assert.match(refusal(t), /Fähigkeit: ausgewählt Basic Attack, dein Text Razor Cut/);
});
