// Mechanik-Naturtest 10.12.2026, GPT-MECH-03 (M1-E-31008 turn 10, Phase 1 on a989a370, Warrior who knows Charge): "I charge the
// nearer lookout and cut it down with my sword before it can loose its sling." The plan was Charge alone; the C path needs the
// normal step declared, the T3 reading of approach words left out every word that names a skill he knows, and the lookout
// (present, no band yet) stood at MEDIUM: "Charge must end ENGAGED; Goblin Lookout A is too far (MEDIUM)", nothing happened.
// A word that names the very skill he attacks with is that skill and his approach at once (its reach counts its own extra
// band), and outside a fight one here without a band stands at MEDIUM, as the fight he starts places him. A word that
// names another skill he knows reads no step, as before (no new words: the T3 list is unchanged).
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E08 = 'tests/replay/fixtures/mechnt/M1-E-31008.json.gz';
const E = await engineAt(root);
const LOOKOUT = 'mon.mossback_warrens_c1_l1_e1_1';
const TEXT = 'I charge the nearer lookout and cut it down with my sword before it can loose its sling.';
const outcome = (r) => r.events.find((e) => e.t === 'outcome.recorded')?.d.outcome;
const pcRecords = (r) => (outcome(r)?.records || []).filter((x) => x.actor === 'pc');

test('MECH-03 M1-E-31008 turn 10: "I charge the nearer lookout" with Charge starts the fight, reached before his turn', async () => {
    const r = await replayTurn(E, E08, 10, { reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(outcome(r).illegal ?? null, null);
    assert.ok(r.after.encounter, 'the fight is on');
    const mine = pcRecords(r);
    const first=outcome(r).records.find(x=>x.actor===LOOKOUT);
    assert.deepEqual([first.kind,first.from,first.via,first.to],['sprint',2,1,0]);
    assert.deepEqual(mine.map((x) => x.kind), ['attack']);
    assert.equal(mine[0].move,undefined,'contact fulfilled before his turn');
    assert.deepEqual([mine[0].skill, mine[0].target, mine[0].cost.amount], ['warrior.charge', LOOKOUT, 8]);
    const opening=r.events.find(e=>e.t==='encounter.started').d.encounter;
    assert.deepEqual(opening.trigger.phase.map(a=>a.kind),['move','attack'],'one ordinary approach was actually declared');
});

test('MECH-03 guard: the same words planned with Heavy Slash (the word names Charge, another skill he knows) read no step: refused, nothing moves', async () => {
    const answers = [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'use_skill', skill: 'warrior.heavy_slash', target: LOOKOUT, quote: TEXT }] }) }];
    const r = await replayTurn(E, E08, 10, { reply: false, answers });
    assert.deepEqual(r.errors, []);
    assert.ok(!pcRecords(r).some((x) => x.kind === 'move' || x.kind === 'attack'));
    assert.equal(r.after.entities.pc.sheet.sta, r.before.entities.pc.sheet.sta);
});
