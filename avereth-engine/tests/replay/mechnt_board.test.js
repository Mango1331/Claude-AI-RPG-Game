// Mechanik-Naturtest 10.12.2026, BOARD-01 (M3-M-32059-T1 #81, Mage, K13): Alaric chose "Annehmen" on the new Glimmerdeep
// card and wrote that he takes the slip to the clerk. The planner's first answer quoted words he had not written; its
// repair kept the root hud_binding and repeated the same binding inside the quest command. The host refused the turn with
// "Unbekannte Felder in der Auswahlbindung", and the player needed a second, HUD-only input (#82). A nested copy equal to
// the root binding is now dropped; a different nested binding, or one on a command the root does not bind, stays refused.
// #80 is no error of this kind: the card he clicked stood on the board of the day before, and the HUD refused it with
// "the listing expired" before anything was sent.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { normalizeHudBinding, validateActionSelection } from '../../src/action_input.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const M59 = 'tests/replay/fixtures/mechnt/M3-M-32059-T1.json.gz';
const E = await engineAt(root);
const QUEST = 'quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1';
const t81 = await replayTurn(E, M59, 81, { reply: false });
const t80 = await replayTurn(E, M59, 80, { reply: false });
const userOf = (r) => r.chat[r.index].extra.avereth;

test('BOARD-01 M3-M-32059-T1 #81: the repaired plan with the root binding repeated in the quest command accepts the chosen contract', () => {
    assert.deepEqual(t81.errors, []);
    assert.equal(userOf(t81).action_error, undefined);
    assert.equal(userOf(t81).plan.hud_normalized, true);
    assert.equal(t81.before.quests[QUEST].status, 'listed');
    assert.equal(t81.after.quests[QUEST].status, 'active');
    assert.equal(t81.after.entities.pc.sheet.gold, t81.before.entities.pc.sheet.gold);
    assert.equal(t81.after.entities.pc.location, t81.before.entities.pc.location);
});

test('BOARD-01 guard: only a nested copy equal to the root binding on a bound command is dropped', () => {
    const binding = { decision: 'use', id: 'sel-1', seqs: [1] };
    const plan = (nested, rootBinding = binding, seq = 1) => ({
        commands: [{ seq: 1, type: 'quest.accept', quest: QUEST, quote: null, ...(seq === 1 ? { hud_binding: nested } : {}) },
            { seq: 2, type: 'go', to: 'loc.x', needs: 1, quote: 'before I set out', ...(seq === 2 ? { hud_binding: nested } : {}) }],
        hud_binding: rootBinding,
    });
    const same = normalizeHudBinding(plan({ seqs: [1], id: 'sel-1', decision: 'use' }));
    assert.equal(same.normalized, true);
    assert.deepEqual(same.value.hud_binding, binding);
    assert.ok(same.value.commands.every((c) => !Object.hasOwn(c, 'hud_binding')));
    for (const v of [plan({ ...binding, id: 'other' }), plan({ ...binding, decision: 'conflict' }), plan({ ...binding, seqs: [1, 2] }),
        plan(binding, binding, 2)]) {
        const r = normalizeHudBinding(v);
        assert.equal(r.normalized, false, JSON.stringify(v));
        assert.deepEqual(r.value, v);
    }
    // the case without a root binding is unchanged: one nested binding on its own command moves to the root
    const lone = plan(binding); delete lone.hud_binding;
    assert.deepEqual(normalizeHudBinding(lone).value.hud_binding, binding);
});

test('BOARD-01 guard #80: the card of the day before stays refused as expired, nothing of it is sent', () => {
    const check = validateActionSelection({ id: 'x', kind: 'quest.accept', quest: 'quest.clear_glimmerdeep_grotto_level_1' }, t80.before, E.content);
    assert.equal(check.ok, false);
    // ADAPTED N5 BOARD-02: the refusal goes on to name where today's notices are
    assert.match(check.reason, /^the listing expired: the Guild renews its board every day; today's notices are on the board in the Guild hall/);
    assert.equal(t80.chat[t80.index].extra.avereth_action_input, undefined);
});
