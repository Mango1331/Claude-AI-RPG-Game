// Nutzertest Phase 2 HUD-18 (N3-W-42004 #17/#18, Warrior, user profile user_v3, candidate N3 a8fe547c): "Näher gehen →
// Heavy Slash → Wild Boar F" chosen in the HUD, "*i close in on the nearest yearling and swing heavy at its flank*" typed.
// The planner saw the other target and answered conflict (right: D6 refuses, the engine does not choose), but its commands
// only asked back (#17: clarify which yearling) or repeated the selection's own steps (#18). The refusal said "Dein Text:
// geplant als clarify" and "Dein Text: geplant als Bewegung näher → Wild Boar F": the contradiction stood nowhere on the
// screen. HUD-18: then "Dein Text" shows his own words. A plan of another action still shows what it was planned as.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N3-W-42004.json.gz';
const E = await engineAt(root);
const refusal = (t) => E.host.rec(t.chat[t.index])?.action_error || '';

for (const turn of [17, 18]) {
    test(`HUD-18 N3-W-42004 #${turn}: the refusal shows his words beside the chosen action`, async () => {
        const t = await replayTurn(E, RUN, turn, { reply: false });
        assert.deepEqual(t.errors, []);
        const r = refusal(t);
        assert.match(r, /^Nicht ausgeführt – HUD-Auswahl und Text widersprechen sich/);
        assert.match(r, /Ausgewählt: „Näher gehen → Heavy Slash → Wild Boar F/);
        assert.match(r, /Dein Text: „\*i close in on the nearest yearling and swing heavy at its flank\*“\./);
        assert.doesNotMatch(r, /geplant als/);
        assert.ok(!t.events.some((e) => e.t === 'resource.changed'), 'nothing ran');
    });
}

test('HUD-18 guard: a conflict whose plan is another action still names that action', async () => {
    const t = await replayTurn(E, RUN, 18, { reply: false, answers: [{ purpose: 'plan', content: JSON.stringify({
        commands: [{ seq: 1, type: 'move', dir: 'away', target: null, quote: 'i close in on the nearest yearling' }],
        hud_binding: { id: '207b9e3f-53f6-4a81-a5b2-9615db456624', decision: 'conflict', seqs: [1] } }) }] });
    assert.deepEqual(t.errors, []);
    const r = refusal(t);
    assert.match(r, /Dein Text: „i close in on the nearest yearling“ – geplant als Bewegung zurück/, r);
});
