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

// Natural counter-case of HUD-05 and HUD-06 from M3-R-32049 (Rogue, candidate K3; salvaged after a container restart: the
// last chat SillyTavern saved and the budget meter's request/answer bodies, tools/replay/build_naturtest.mjs salvage path).
// The HUD's own phase "Näher gehen → Basic Attack → Grey Scrub Wolf A" was refused three times in a row: t10 and t12
// "Auswahlbindung fehlt oder ist doppelt" (partial binding, HUD-05), t11 "Der Plan hat Ziel, Fähigkeit oder Gegenstand der
// Auswahl verändert": the plan carried both steps, bound both, but left the attack's skill empty ("skill":null for "strike
// at the wolf"). In a chosen combat phase the host runs the selection's own steps (src/v4/runtime.js combatChoice), so an
// empty field changes nothing (HUD-06); a different value still does.
const R49 = 'tests/replay/fixtures/mechnt/M3-R-32049.json.gz';
for (const turn of [10, 11, 12]) {
    test(`HUD-05/06 M3-R-32049 t${turn}: the chosen phase step + Basic Attack goes through – he steps MEDIUM → SHORT`, async () => {
        const r = await replayTurn(E, R49, turn, { reply: false });
        assert.deepEqual(r.errors, []);
        assert.equal(player(r).action_error ?? null, null);
        const o = outcome(r);
        assert.deepEqual([o?.approach?.target, o?.approach?.from, o?.approach?.to], ['mon.cgrey_scrub_wolf_crest', 'MEDIUM', 'SHORT'], JSON.stringify(o));
    });
}

test('HUD-06 guard: a phase plan that names another skill, or an attack choice (no phase) whose plan leaves the skill empty, is still refused', async () => {
    const r = await replayTurn(E, R49, 11, { reply: false });
    const input = structuredClone(r.chat[r.index].extra.avereth_action_input);
    const sel = input.selection;
    assert.equal(sel.kind, 'phase');
    const binding = { id: sel.id, decision: 'use', seqs: [1, 2] };
    const move = { seq: 1, type: 'move', dir: 'closer', target: 'mon.cgrey_scrub_wolf_crest', sprint: null, quote: 'I step closer' };
    const hit = (skill) => ({ seq: 2, type: 'use_skill', skill, target: 'mon.cgrey_scrub_wolf_crest', quote: 'strike at the wolf' });
    assert.equal(reconcileHudPlan(input, [move, hit('rogue.basic_attack')], binding).ok, true);
    assert.equal(reconcileHudPlan(input, [move, hit('rogue.piercing_thrust')], binding).code, 'Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert'); // Nutzertest D6: the internal reason is the code, the player reads the explanation
    assert.equal(reconcileHudPlan(input, [move, { ...hit(null), target: 'mon.other_wolf' }], binding).code, 'Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert'); // Nutzertest D6: the internal reason is the code, the player reads the explanation
    const attack = { ...input, selection: { ...sel.steps[1] } };
    // ADAPTED (Nutzertest N3 HUD-16, N2-R-42002 #28): an attack choice (no phase) whose plan leaves the skill empty was
    // refused, because the plan's own command runs there and would have run without the chosen skill. Now the selection
    // fills the empty field of the bound command: it runs the chosen skill. A different skill is still refused (above and
    // tests/replay/nutzertest_hud_text.test.js)
    const plain = [hit(null)];
    const r2 = reconcileHudPlan(attack, plain, { id: attack.selection.id, decision: 'use', seqs: [2] });
    assert.equal(r2.ok, true);
    assert.equal(plain[0].skill, attack.selection.skill, 'the bound command runs the chosen skill');
    assert.equal(reconcileHudPlan(attack, [hit('rogue.piercing_thrust')], { id: attack.selection.id, decision: 'use', seqs: [2] }).code, 'Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert');
});
