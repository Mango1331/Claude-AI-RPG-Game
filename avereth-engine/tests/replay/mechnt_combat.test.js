// Mechanik-Naturtest (GPT-MECH-02): N5 B also for an area attack around him (Cleave, Arcane Burst). Until now his
// declared step was kept only for a single target's reach; an area whose foe was still out of reach after the step
// was refused whole ("Cleave needs a valid target ENGAGED with Alaric after the declared movement", no range), so
// approachBeforeFight (src/engine.js) and approachInstead (src/combat.js) never saw a reach refusal.
//   b19-warrior#141 "I charge the last few paces and strike the sow with Cleave before she can charge me." (sow aware at
//   MEDIUM): a989a370 not_executed with that message; now the fight opens on his step, the sow comes in by Initiative
//   and his Cleave is made, as with his Basic Attack (W-49 #34).
// Protections: no declared step stays refused for reach (now in T1 words, nothing moves); from SHORT the step and the
// Cleave reach; out of stamina the whole turn is refused and nothing moves; an unaware sow is a scene step; in a fight the
// step is his Turn's and the Cleave is not made and costs nothing; HUD and free text alike.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt, loadCorpus, replayRun, goldEngine, DEFAULT_CORPUS } from '../../tools/replay/replay.mjs';
import { foldChat } from '../../src/host.js';
import { playerTurn } from '../../src/engine.js';
import { validateActionSelection } from '../../src/action_input.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const content = E.content;
const run = loadCorpus(DEFAULT_CORPUS, { gold: goldEngine(content) }).find((r) => r.source.label === 'b19-warrior');
const SOW = 'mon.boargray_sow', CLEAVE = 'warrior.cleave';
const before141 = () => foldChat(structuredClone(run.chat.slice(0, 141))).state;
const step = { kind: 'move', dir: 'closer', target: SOW };
const strike = { kind: 'attack', skill: CLEAVE, target: SOW, target_how: 'planner', move: null, move_target: null };
const phased = { ...strike, phase: [step, strike] };
// the planner lowers a step with an attack on one unaware of him to the concealed approach (src/v4/planner.js mapPlan)
const concealed = { ...strike, move: 'closer', move_target: SOW };
// User30 .289 (B3, C30-06): letters count the foes in play (living, here or in the fight; scene_handles.inPlay), no longer the
// dead of earlier fights elsewhere: before #141 three wild boars are dead elsewhere, one lives elsewhere (boar_bedded_windfall),
// so the sow the original board called "Wild Boar E" is "Wild Boar B"; a fight keeps the label it gives at its start. Ids and
// species stay; the batch case b19-warrior#141 is accepted under U30-B3-LETTERS.
const AREA_T1 = /^Wild Boar B was at MEDIUM; his step brings him to SHORT; Cleave reaches ENGAGED at most \(1 more band to close/;

test('MECH-02 b19-warrior#141 (original): his charge with Cleave opens the fight on his step; the sow closes in by Initiative and his Cleave is made (a989a370: not_executed)', async () => {
    const id = 'b19-warrior#141';
    const c = (await replayRun(E, run, { only: new Set([id]) })).cases[id];
    assert.notEqual(c.action, 'not_executed', 'a989a370: "Cleave needs a valid target ENGAGED with Alaric after the declared movement"');
    const o = c.events.find((e) => e.t === 'outcome.recorded')?.d.outcome;
    assert.ok(c.events.some((e) => e.t === 'encounter.started'));
    assert.deepEqual([o.approach.target, o.approach.from, o.approach.to, o.approach.opened], [SOW, 'MEDIUM', 'SHORT', true]);
    assert.deepEqual(o.records.map((x) => [x.actor, x.kind]).slice(0, 2), [[SOW, 'sprint'], ['pc', 'attack']]);
    assert.equal(o.records.find((x) => x.actor === 'pc' && x.kind === 'attack').skill, CLEAVE);
});

test('MECH-02 before a fight: an unaware sow — his step is a scene step (MEDIUM → SHORT), the Cleave is not made; nothing spent or rolled, nothing starts', () => {
    const s = before141();
    s.scene.awareness[SOW] = 'unaware';
    const r = playerTurn(s, content, 'x', { intent: concealed, c: true });
    assert.deepEqual([r.outcome.not_started, r.outcome.approach?.from, r.outcome.approach?.to], [true, 'MEDIUM', 'SHORT']);
    assert.match(r.outcome.approach.attack_not_made, AREA_T1);
    assert.equal(r.state.scene.positions[SOW].band, 'SHORT');
    assert.equal(r.state.encounter, null);
    assert.equal(r.state.rng.n, s.rng.n);
    assert.equal(r.state.entities.pc.sheet.sta, s.entities.pc.sheet.sta);
    // only reach may stand in the way: out of stamina the step is not made, the refusal is the stamina's
    const tired = before141();
    tired.scene.awareness[SOW] = 'unaware';
    tired.entities.pc.sheet.sta = 0;
    const t = playerTurn(tired, content, 'x', { intent: concealed, c: true });
    assert.deepEqual([t.outcome.approach, tired.scene.positions[SOW].band], [undefined, 'MEDIUM']);
    assert.match(t.outcome.illegal, /lacks STA/);
    // the next step and the Cleave reach (from SHORT the declared step brings her ENGAGED)
    const next = playerTurn(r.state, content, 'x', { intent: concealed, c: true });
    assert.ok(next.outcome.records?.some((x) => x.actor === 'pc' && x.kind === 'attack' && x.skill === CLEAVE), JSON.stringify(next.outcome).slice(0, 300));
});

test('MECH-02 the area refusal for reach is told in T1 words: where the foe stands, the reach, and that no step was declared (a989a370: "needs a valid target ENGAGED with Alaric after the declared movement")', () => {
    const plain = playerTurn(before141(), content, 'x', { intent: strike, c: true });
    assert.match(plain.outcome.illegal, /^Wild Boar B is at MEDIUM; Cleave reaches ENGAGED at most and no movement was declared with it \(step closer first\)$/);
});

test('MECH-02 protections before a fight (as at a989a370): no declared step stays refused and nothing moves; out of stamina the whole turn is refused; the Cleave before the step is refused whole', () => {
    const s = before141();
    const plain = playerTurn(s, content, 'x', { intent: strike, c: true });
    assert.equal(plain.outcome.approach, undefined, 'no declared step: no automatic approach');
    assert.ok(plain.outcome.illegal, 'refused');
    assert.equal(plain.state.encounter, null);
    assert.equal(plain.state.scene.positions[SOW].band, 'MEDIUM');
    const tired = before141();
    tired.entities.pc.sheet.sta = 0;
    const t = playerTurn(tired, content, 'x', { intent: phased, c: true });
    assert.equal(t.outcome.approach, undefined);
    assert.ok(t.outcome.illegal, 'refused (now for its stamina, at a989a370 for reach)');
    assert.equal(t.state.scene.positions[SOW].band, 'MEDIUM', 'nothing moved');
    // the attack first and the step after it: out of reach, refused whole
    const reversed = playerTurn(before141(), content, 'x', { intent: { ...strike, phase: [strike, step] }, c: true });
    assert.equal(reversed.outcome.approach, undefined);
    assert.equal(reversed.state.scene.positions[SOW].band, 'MEDIUM');
});

test('MECH-02 in a fight: his step is his Turn\'s move, the Cleave still out of reach is not made and costs nothing; the fight goes on. In reach the Cleave is made', () => {
    const open = playerTurn(before141(), content, 'x', { intent: { kind: 'engage', targets: [SOW] }, c: true }).state;
    const s = structuredClone(open);
    s.encounter.line.x[SOW]=3;
    s.encounter.combatants[SOW].current.band = 'LONG';
    s.encounter.order = ['pc', SOW];
    s.encounter.current = 'pc';
    const r = playerTurn(s, content, 'x', { intent: phased, c: true });
    const mine = r.outcome.records.filter((x) => x.actor === 'pc');
    assert.deepEqual(mine.map((x) => [x.kind, x.from, x.to]), [['move', 0, 1]], JSON.stringify(r.outcome).slice(0, 400));
    assert.match(mine[0].attack_not_made, /^Wild Boar B is at LONG; his declared approach brings him to MEDIUM; Cleave reaches ENGAGED at most \(2 more bands to close/);
    assert.equal(r.state.entities.pc.sheet.sta, s.entities.pc.sheet.sta);
    assert.ok(r.outcome.records.some((x) => x.actor === SOW), 'the sow acts after him');
    // from SHORT the declared step brings her ENGAGED: the Cleave is made (unchanged)
    const near = structuredClone(s);
    near.encounter.line.x[SOW]=1;
    near.encounter.combatants[SOW].current.band = 'SHORT';
    const hit = playerTurn(near, content, 'x', { intent: phased, c: true });
    assert.ok(hit.outcome.records.some((x) => x.actor === 'pc' && x.kind === 'attack' && x.skill === CLEAVE), JSON.stringify(hit.outcome).slice(0, 300));
});

test('MECH-02 HUD: "Näher gehen" then Cleave on the sow at MEDIUM is accepted as an approach (the Cleave not made); Cleave first or alone is refused', () => {
    const s = before141();
    const sel = { id: 'h1', kind: 'phase', steps: [{ id: 'h1-m', kind: 'move', dir: 'closer', target: SOW }, { id: 'h1-a', kind: 'attack', skill: CLEAVE, target: SOW }] };
    const ok = validateActionSelection(sel, s, content);
    assert.equal(ok.ok, true, ok.reason);
    assert.equal(ok.preview.approach_only, true);
    assert.match(ok.preview.attack_not_made, /Cleave reaches ENGAGED at most/);
    assert.equal(validateActionSelection({ ...sel, steps: [...sel.steps].reverse() }, s, content).ok, false);
    const alone = validateActionSelection({ id: 'h2', kind: 'attack', skill: CLEAVE, target: SOW }, s, content);
    assert.equal(alone.ok, false);
    assert.match(alone.reason, /Cleave reaches ENGAGED at most and no movement was declared/);
    // the HUD's lowering books what free text books
    const hud = playerTurn(s, content, 'x', { intent: { ...ok.mapped.intent, target_how: 'hud' }, c: true }).outcome;
    const free = playerTurn(before141(), content, 'x', { intent: phased, c: true }).outcome;
    assert.deepEqual([hud.approach?.opened, hud.records.map((x) => [x.actor, x.kind])], [free.approach?.opened, free.records.map((x) => [x.actor, x.kind])]);
});
