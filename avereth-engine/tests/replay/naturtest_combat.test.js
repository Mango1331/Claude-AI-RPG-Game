// Mechanikrunde nach dem Naturtest, Paket 2 (Fachplan §12.6; ENT-421 N5 B, T1–T3): the combat-entry originals of the
// natural OpenRouter test, reproduced without a provider (tests/replay/naturtest/), and their protections.
//   W-49 #34  "I take a Basic Attack on Feral Dogs E — closing the forty paces": K14 asked a repair (the dog had no band,
//             the step "moved nobody"), the repair made the step go {scene}, it was dropped and the attack refused from
//             MEDIUM ("no declared movement"). Now: the step is his, the dog sees him come and is hostile, so the fight
//             opens and runs in Initiative order (no free approach); the dog closes in and his attack is made.
//   K13-W #78 "I move the last stride and thrust the spear": "sprint": false cost the plan a repair (refused by the
//             provider) and the turn was lost. Now sprint false is null, the plan stands, the fight starts.
// Variants on the W-49 state (before #34): an unaware dog or a harmless one is a scene step and nothing starts (T1 names
// the band before, after the step and what is left); in a running fight the step is his Turn's and the attack is not
// made (nothing spent); a sprint stays a sprint; an attack before the step or a refusal of another kind stays whole.
// HUD: the same rule before a fight ("Näher gehen" with an attack, and alone). T2: a band the engine booked with his
// message is not moved by the reply's extraction. T3: sprint false, step words, go {scene} before an attack, sneaking.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { loadNaturtest, userIndex, replayTurn } from '../../tools/replay/naturtest.mjs';
import { foldChat, rec } from '../../src/host.js';
import { playerTurn, turnContext } from '../../src/engine.js';
import { turnPanel } from '../../src/display.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { validateActionSelection, actionPrefix, hudCommands } from '../../src/action_input.js';
import { applyWorld } from '../../src/v4/world.js';
import { parsePlan, planContext, mapPlan, withContentSkills, ineffectiveMoves } from '../../src/v4/planner.js';
import { buildCatalog } from '../../src/v4/catalog.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const content = E.content;
const DOG = 'mon.crdogsleader', BASIC = 'warrior.basic_attack';
const w49 = loadNaturtest('W-49');
const i34 = userIndex(w49, 34);
const before34 = () => foldChat(structuredClone(w49.messages.slice(0, i34))).state;
const step = { kind: 'move', dir: 'closer', target: DOG };
const strike = { kind: 'attack', skill: BASIC, target: DOG, target_how: 'planner', move: null, move_target: null };
const phased = { ...strike, phase: [step, strike] };
const concealed = { ...strike, move: 'closer', move_target: DOG };
const T1 = /^Feral Dogs E was at MEDIUM; his step brings him to SHORT; Basic Attack reaches ENGAGED at most \(1 more band to close: another step closer or a sprint first\)$/;

test('W-49 #34 (original): no repair, his step is kept; the dog sees him come, the fight opens in Initiative order and his attack is made', async () => {
    const r = await replayTurn(E, 'W-49', 34, { reply: false });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(r.asked, ['plan'], 'K14: plan, plan_repair (the step became go {scene} and was dropped)');
    const o = r.events.find((e) => e.t === 'outcome.recorded').d.outcome;
    assert.equal(o.not_started, undefined, 'K14: not_started, "no declared movement brings it into range"');
    assert.deepEqual([o.approach.target, o.approach.from, o.approach.opened], [DOG, 'MEDIUM', true]);
    assert.equal(o.approach.attack_not_made, undefined, 'the dog came to him: the attack was in reach on his Turn');
    assert.deepEqual(o.records.map((x) => [x.actor, x.kind]), [[DOG, 'sprint'], ['pc', 'move'], ['pc', 'attack']], 'the dog acts first by Initiative');
});

test('K13-W #78 (original): "sprint": false is no sprint and costs no repair; his step and his spear thrust stand', async () => {
    const r = await replayTurn(E, 'K13-W', 78, { reply: false });
    assert.deepEqual(r.asked, ['plan'], 'K14: plan, plan_repair (provider error: the turn was lost)');
    const o = r.events.find((e) => e.t === 'outcome.recorded').d.outcome;
    assert.ok(o.records.some((x) => x.actor === 'pc' && x.kind === 'attack'), JSON.stringify(o).slice(0, 300));
});

test('N5 B before a fight: an unaware dog — his step is made (MEDIUM → SHORT), the attack is not; nothing spent or rolled, nothing starts', () => {
    const s = before34();
    s.scene.awareness[DOG] = 'unaware';
    const r = playerTurn(s, content, 'x', { intent: concealed, c: true });
    const o = r.outcome;
    assert.deepEqual([o.not_started, o.approach.from, o.approach.to], [true, 'MEDIUM', 'SHORT']);
    assert.match(o.approach.attack_not_made, T1);
    assert.equal(r.state.scene.positions[DOG].band, 'SHORT');
    assert.equal(r.state.encounter, null);
    assert.equal(r.state.rng.n, s.rng.n, 'no die');
    assert.equal(r.state.entities.pc.sheet.sta, s.entities.pc.sheet.sta, 'no cost');
    // the narrator and the player see the step made and the attack not made
    const ctx = turnContext(r.state, content, { v4: true }).text || '';
    assert.match(ctx, /declared step closer is MADE: he comes from MEDIUM to SHORT/);
    assert.match(ctx, /declared attack is NOT made: Feral Dogs E was at MEDIUM/);
    const panel = turnPanel(r.state, content);
    assert.match(panel, /APPROACH — .*MEDIUM → SHORT/);
    assert.match(panel, /ATTACK NOT MADE — Feral Dogs E was at MEDIUM/);
    // the next step brings it into reach: the concealed approach strikes as before (Ambush rules unchanged)
    const next = playerTurn(r.state, content, 'x', { intent: concealed, c: true });
    assert.ok(next.outcome.records.some((x) => x.actor === 'pc' && x.kind === 'attack'), 'from SHORT the step and the strike reach');
});

test('N5 B before a fight: a harmless one (threat false) is a scene step; an aware, hostile one opens the fight (no free approach)', () => {
    const s = before34();
    s.entities[DOG].threat = false;
    const calm = playerTurn(s, content, 'x', { intent: phased, c: true });
    assert.deepEqual([calm.outcome.not_started, calm.outcome.approach.to, !!calm.state.encounter], [true, 'SHORT', false]);
    const hostile = playerTurn(before34(), content, 'x', { intent: phased, c: true });
    assert.ok(hostile.state.encounter || hostile.outcome.records.some((x) => x.actor === DOG), 'the dog reacts');
    assert.equal(hostile.outcome.approach.opened, true);
    assert.ok(hostile.outcome.records.some((x) => x.actor === DOG), 'the dog acts in the order');
});

test('N5 B protections: a sprint stays a sprint; an attack before the step, an illegal combination or a skill refusal stay whole', () => {
    const s = before34();
    const sprint = playerTurn(s, content, 'x', { intent: { kind: 'sprint', dir: 'closer', target: DOG }, c: true });
    assert.equal(sprint.outcome.kind, 'note', 'outside a fight a sprint books nothing (unchanged)');
    const both = playerTurn(s, content, 'x', { intent: { ...strike, phase: [{ kind: 'sprint', dir: 'closer', target: DOG }, strike] }, c: true });
    assert.deepEqual([both.outcome.not_started, both.outcome.approach], [true, undefined]);
    assert.match(both.outcome.illegal, /Major|Flucht/);
    const reversed = playerTurn(s, content, 'x', { intent: { ...strike, phase: [strike, step] }, c: true });
    assert.equal(reversed.outcome.approach, undefined, 'the attack first: out of reach, the whole turn is refused');
    assert.equal(reversed.state.scene.positions[DOG], undefined, 'nothing moved');
    const plain = playerTurn(s, content, 'x', { intent: strike, c: true });
    assert.equal(plain.outcome.approach, undefined, 'no declared step: nothing moves (no automatic approach)');
    assert.match(plain.outcome.illegal, /Feral Dogs E is at MEDIUM; Basic Attack reaches ENGAGED at most and no movement was declared with it \(step closer first\)/);
});

test('N5 B in a fight: his step is his Turn\'s move, the attack still out of reach is not made and costs nothing; the fight goes on', () => {
    const open = playerTurn(before34(), content, 'x', { intent: { kind: 'engage', targets: [DOG] }, c: true }).state;
    const s = structuredClone(open);
    s.encounter.combatants[DOG].current.band = 'LONG';
    s.encounter.order = ['pc', DOG];
    const r = playerTurn(s, content, 'x', { intent: phased, c: true });
    const mine = r.outcome.records.filter((x) => x.actor === 'pc');
    assert.deepEqual(mine.map((x) => [x.kind, x.change]), [['move', 'Feral Dogs E LONG -> MEDIUM']]);
    assert.match(mine[0].attack_not_made, /^Feral Dogs E is at LONG; his declared approach brings him to MEDIUM; Basic Attack reaches ENGAGED at most \(2 more bands to close/);
    assert.equal(r.state.entities.pc.sheet.sta, s.entities.pc.sheet.sta);
    assert.ok(r.outcome.records.some((x) => x.actor === DOG), 'the dog acts after him');
    assert.match(r.outcome.next, /Round 2/);
    assert.match(turnPanel(r.state, content), /ATTACK NOT MADE — Feral Dogs E is at LONG/);
    // a skill refusal of another kind (no stamina) stays whole: nothing moves
    const tired = structuredClone(s);
    tired.entities.pc.sheet.sta = 0; tired.encounter.combatants.pc.current.sta = 0;
    const t = playerTurn(tired, content, 'x', { intent: phased, c: true });
    assert.ok(!t.outcome.records.some((x) => x.actor === 'pc' && x.kind === 'move'), JSON.stringify(t.outcome).slice(0, 300));
});

test('N5 B HUD before a fight: "Näher gehen" then the attack is accepted as an approach (the attack not made); the attack first or alone is refused as before; the step alone is the scene step', async () => {
    // the HUD offers as targets those with a band (tacticalHere): Feral Dogs E stood without one in the original, so the
    // variant puts him at MEDIUM, the band a fight would place him at (the chat as played, one scene.position added)
    const prefix = () => {
        const chat = structuredClone(w49.messages.slice(0, i34));
        chat.at(-1).extra.avereth.events.push({ t: 'scene.position', d: { id: DOG, band: 'MEDIUM', cover: 'none' } });
        return chat;
    };
    const s = foldChat(prefix()).state;
    assert.equal(s.scene.positions[DOG].band, 'MEDIUM');
    const sel = { id: 'h1', kind: 'phase', steps: [{ id: 'h1-m', kind: 'move', dir: 'closer', target: DOG }, { id: 'h1-a', kind: 'attack', skill: BASIC, target: DOG }] };
    const ok = validateActionSelection(sel, s, content);
    assert.equal(ok.ok, true, ok.reason);
    assert.equal(ok.preview.approach_only, true);
    assert.match(ok.preview.attack_not_made, /reaches ENGAGED at most/);
    assert.equal(validateActionSelection({ ...sel, steps: [...sel.steps].reverse() }, s, content).ok, false);
    assert.equal(validateActionSelection({ id: 'h2', kind: 'attack', skill: BASIC, target: DOG, approach: false }, s, content).ok, false);
    const alone = validateActionSelection({ id: 'h3', kind: 'move', dir: 'closer', target: DOG }, s, content);
    assert.deepEqual([alone.ok, alone.mapped.route, alone.mapped.commands], [true, 'v4', [{ seq: 1, type: 'move', dir: 'closer', target: DOG }]]);
    // the real HUD turn (no planner: HUD with roleplay text) books what free text books
    const chat = prefix();
    chat.push({ mes: 'I close in and cut at the pack leader.', is_user: true, extra: { avereth_action_input: { v: 1, id: 'hud-1', revision: 1, mode: 'hud_roleplay', base_revision: actionPrefix(chat), selection: sel, text: 'I close in and cut at the pack leader.' } } });
    await prepareGenerationAsync(chat, content, { settings: { planner: true }, llm: async () => { throw new Error('no model call expected'); } });
    const hud = rec(chat.at(-1)).events.find((e) => e.t === 'outcome.recorded')?.d.outcome;
    const free = playerTurn(s, content, 'x', { intent: { ...strike, target_how: 'hud', phase: [step, { ...strike, target_how: 'hud' }] }, c: true }).outcome;
    assert.ok(hud, JSON.stringify(rec(chat.at(-1))).slice(0, 300));
    assert.deepEqual([hud.approach?.opened, hud.records.map((x) => [x.actor, x.kind])], [free.approach?.opened, free.records.map((x) => [x.actor, x.kind])]);
    // the step alone through the HUD: one band nearer, nothing starts
    const chat2 = prefix();
    const sel2 = { id: 'h4', kind: 'move', dir: 'closer', target: DOG };
    chat2.push({ mes: 'I walk toward the pack leader.', is_user: true, extra: { avereth_action_input: { v: 1, id: 'hud-2', revision: 1, mode: 'hud_free', base_revision: actionPrefix(chat2), selection: sel2, text: 'I walk toward the pack leader.' } } });
    await prepareGenerationAsync(chat2, content, { settings: { planner: true }, llm: async ({ purpose }) => { if (purpose !== 'plan') throw new Error(purpose); return JSON.stringify({ commands: hudCommands(sel2).map((c) => ({ ...c, quote: 'I walk toward the pack leader.' })), hud_binding: { id: 'h4', decision: 'use', seqs: [1] } }); } });
    const moved = rec(chat2.at(-1)).events.filter((e) => e.t === 'scene.position');
    assert.deepEqual(moved.map((e) => [e.d.id, e.d.band]), [[DOG, 'SHORT']], JSON.stringify(rec(chat2.at(-1))).slice(0, 400));
    assert.equal(foldChat(chat2).state.encounter, null);
});

test('T2: a band the engine booked with his message stays when the reply\'s extraction puts him elsewhere; another one may move', () => {
    const s = before34();
    s.scene.awareness[DOG] = 'unaware';
    const after = playerTurn(s, content, 'x', { intent: concealed, c: true }).state;
    const OTHER = 'mon.crdogsden_3';
    const answer = { scene: 'here', expected: {}, deltas: [
        { seq: 1, type: 'position', who: DOG, band: 'MEDIUM', cover: null, cluster: null, scope: null, evidence: null },
        { seq: 2, type: 'position', who: OTHER, band: 'LONG', cover: null, cluster: null, scope: null, evidence: null }] };
    const r = applyWorld(structuredClone(after), content, answer, { msg: 900, prose: 'The pack leader backs off; the third dog slinks away.', booked: [{ id: DOG, band: 'SHORT' }] });
    assert.equal(r.state.scene.positions[DOG].band, 'SHORT');
    assert.equal(r.state.scene.positions[OTHER].band, 'LONG', 'outside the booked step the story moves them as before');
    assert.ok(r.snaps.some((x) => x.rule === 'booked' && x.seq === 1), JSON.stringify(r.snaps));
    // the same band (cover, knot) passes; without a booked step the reply moves him as before
    assert.equal(applyWorld(structuredClone(after), content, { ...answer, deltas: [{ ...answer.deltas[0], band: 'SHORT', cover: 'partial' }] }, { msg: 900, prose: 'x', booked: [{ id: DOG, band: 'SHORT' }] }).state.scene.positions[DOG].cover, 'partial');
    assert.equal(applyWorld(structuredClone(after), content, answer, { msg: 900, prose: 'x' }).state.scene.positions[DOG].band, 'MEDIUM');
});

test('T3 planner: sprint false is null; "charge" is his step unless a skill is called so; go {scene} before an attack is his step; sneaking with step and attack asks nothing', () => {
    const s = before34();
    const ctx = withContentSkills(planContext(s, content, buildCatalog(s, content)), content, s);
    const text = 'I sneak up and close in on the pack leader and strike.';
    const p = parsePlan(JSON.stringify({ commands: [{ seq: 1, type: 'move', dir: 'closer', target: DOG, sprint: false, quote: 'close in' }] }), content.commandVocab, ctx, text);
    assert.deepEqual(p.errors, []);
    assert.equal(p.commands[0].sprint, null);
    // W-49 #34's lost step: a step toward the dog without a band moves him (no repair asked)
    assert.deepEqual(ineffectiveMoves(s, ctx, p.commands), []);
    const charge = mapPlan([{ seq: 1, type: 'use_skill', skill: { new: 'charge' }, target: DOG, quote: 'I charge the pack leader' }], ctx, content, 'I charge the pack leader', s);
    assert.notEqual(charge.intent?.kind, 'unknown_skill');
    assert.ok(charge.route === 'v4' && charge.commands.some((c) => c.type === 'move' && c.dir === 'closer' && c.target === DOG), JSON.stringify(charge));
    const lunge = mapPlan([{ seq: 1, type: 'use_skill', skill: { new: 'Piercing Lunge' }, target: DOG, quote: 'Piercing Lunge' }], ctx, content, 'Piercing Lunge', s);
    assert.equal(lunge.intent?.kind, 'unknown_skill', 'a skill name with more than the step word stays a skill he does not know');
    const go = mapPlan([{ seq: 1, type: 'go', to: { scene: 'forty paces up the hedge' }, quote: 'closing the forty paces' }, { seq: 2, type: 'use_skill', skill: BASIC, target: DOG, quote: 'I take a Basic Attack on Feral Dogs E' }], ctx, content, 'I take a Basic Attack on Feral Dogs E — closing the forty paces', s, { orderedTurn: true });
    assert.deepEqual(go.intent.phase?.map((a) => a.kind), ['move', 'attack'], JSON.stringify(go));
    const sneak = mapPlan([{ seq: 1, type: 'stealth', quote: 'I sneak up' }, { seq: 2, type: 'move', dir: 'closer', target: DOG, sprint: null, quote: 'close in' }, { seq: 3, type: 'use_skill', skill: BASIC, target: DOG, quote: 'strike' }], ctx, content, text, s, { orderedTurn: true });
    assert.notEqual(sneak.route, 'panel', JSON.stringify(sneak));
});

test('N5 B protection: only reach may stand in the way — out of stamina, his step is not made before or in a fight', () => {
    const s = before34();
    s.scene.awareness[DOG] = 'unaware';
    s.entities.pc.sheet.sta = 0;
    const r = playerTurn(s, content, 'x', { intent: concealed, c: true });
    assert.equal(r.outcome.approach, undefined);
    assert.match(r.outcome.illegal, /lacks STA/);
    assert.equal(r.state.scene.positions[DOG], undefined, 'nothing moved');
});
