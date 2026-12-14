// User29 AP1 · P01, P02, P04: his step with or without a target, his step's own aim beside an area attack, his sprint
// before a fight (Fachplan §6 P01, P02, P04; GPT-FP01).
// User29 #97: "Näher gehen → Cleave → Goblin Lookout A" – the HUD asked for a target of the step, the step went to the
// lookout alone (A SHORT → ENGAGED, B stayed SHORT) and Cleave caught A only. #109 the same with the spearmen (A SHORT,
// B MEDIUM). Without a target the step goes among all visible foes (P01); with an area attack the step's aim is its own,
// never the foe the attack is aimed at (P02); a sprint before a fight is two such steps as his whole action (P04).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { actionPrefix, availableActions, validateActionSelection, lowerActionSelection, stepPreview, sideChoice } from '../../src/action_input.js';
import { sceneSprint } from '../../src/v4/scene_handles.js';
import { playerTurnV4 } from '../../src/v4/turn.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url)))).chat;
const L = 'mon.mossback_warrens_c1_l1_e1_1', L2 = 'mon.mossback_warrens_c1_l1_e1_2';
const SP = 'mon.mossback_warrens_c1_l1_e2_1', SP2 = 'mon.mossback_warrens_c1_l1_e2_2';
const at97 = foldChat(chat, 97).state, at109 = foldChat(chat, 109).state, at111 = foldChat(chat, 111).state;
/** one story command through the engine's turn on a copy (src/v4/turn.js; the handler books its events) */
const book = (state, command, text = 'I move.') => {
    const r = playerTurnV4(state, content, text, { commands: [{ seq: 1, quote: text, ...command }], c: true });
    return { events: r.events.filter((e) => ['scene.position', 'scene.awareness', 'encounter.started'].includes(e.t)), actions: r.outcome?.actions || [], lines: r.outcome?.engine_lines || [] };
};
const bands = (s, ids) => ids.map((id) => s.scene.positions[id]?.band);

/** #n played again with another HUD selection (hud_roleplay: no model call), its record */
async function replay(n, selection) {
    const copy = chat.slice(0, n + 1).map((m) => structuredClone(m));
    delete copy[n].extra.avereth;
    copy[n].extra.avereth_action_input.selection = selection;
    copy[n].extra.avereth_action_input.base_revision = actionPrefix(copy, n);
    await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async ({ purpose }) => { throw new Error(`no model call expected (${purpose})`); } });
    return rec(copy[n]);
}
const struck = (r) => [...new Set((r.events.findLast((e) => /^encounter\.(started|updated|ended)$/.test(e.t))?.d.encounter?.log
    || r.events.findLast((e) => /^encounter\.(started|updated|ended)$/.test(e.t))?.d.log || [])
    .filter((x) => x.actor === 'pc' && x.kind === 'attack').flatMap((x) => (x.strikes || []).map((k) => k.target)))].sort();

test('P01 the HUD: a step closer or back needs no target; it goes among all visible foes; the preview is what the scene step books', () => {
    const acts = availableActions(at97, content).actions;
    const closer = acts.find((a) => a.key === 'move:closer');
    assert.deepEqual([closer.needsTarget, closer.optionalTarget], [false, true], 'until AP1: needsTarget true');
    const v = validateActionSelection({ id: 'm1', kind: 'move', dir: 'closer' }, at97, content);
    assert.ok(v.ok, v.reason);
    assert.deepEqual(v.preview.steps, [{ id: L, from: 'SHORT', to: 'ENGAGED' }, { id: L2, from: 'SHORT', to: 'ENGAGED' }]);
    // the booking: the lowered command through its handler (src/v4/commands.js moveStep) on a copy
    const cmd = lowerActionSelection({ id: 'm1', kind: 'move', dir: 'closer' }, at97, content).commands[0];
    const booked = book(at97, cmd).events.filter((e) => e.t === 'scene.position').map((e) => ({ id: e.d.id, to: e.d.band }));
    assert.deepEqual(booked, v.preview.steps.map((x) => ({ id: x.id, to: x.to })));
    // #109: the spearman A SHORT → ENGAGED, B MEDIUM → SHORT
    const w = validateActionSelection({ id: 'm2', kind: 'move', dir: 'closer' }, at109, content);
    assert.deepEqual(w.preview.steps, [{ id: SP, from: 'SHORT', to: 'ENGAGED' }, { id: SP2, from: 'MEDIUM', to: 'SHORT' }]);
    // a target he chooses is kept
    const one = validateActionSelection({ id: 'm3', kind: 'move', dir: 'closer', target: SP2 }, at109, content);
    assert.deepEqual(one.preview.steps, [{ id: SP2, from: 'MEDIUM', to: 'SHORT' }]);
});

test('P01 in a fight: the relative fight moves all living foes, the line the one side they stand on; foes on both sides of the line ask for a side', () => {
    // the relative fight of the spearmen (User29 #111) with A at SHORT and B at MEDIUM: the preview is what moveAction books
    const s = structuredClone(at111);
    s.encounter.combatants[SP].current.band = 'SHORT';
    s.encounter.combatants[SP2].current.band = 'MEDIUM';
    assert.deepEqual(stepPreview(s, content, 'move', 'closer', null), [{ id: SP, from: 'SHORT', to: 'ENGAGED' }, { id: SP2, from: 'MEDIUM', to: 'SHORT' }]);
    assert.deepEqual(stepPreview(s, content, 'move', 'closer', SP2), [{ id: SP2, from: 'MEDIUM', to: 'SHORT' }]);
    // the line: one side, no choice; both sides, the choice is his
    const line = structuredClone(s);
    line.encounter.line = { lo: -3, hi: 3, x: { pc: 0, [SP]: 1, [SP2]: 2 } };
    line.encounter.participation = { pc: { from: 0 } };
    assert.equal(sideChoice(line, 'closer'), false);
    assert.deepEqual(stepPreview(line, content, 'move', 'closer', null), [{ id: SP, from: 'SHORT', to: 'ENGAGED' }, { id: SP2, from: 'MEDIUM', to: 'SHORT' }]);
    line.encounter.line.x[SP2] = -2;
    assert.equal(sideChoice(line, 'closer'), true);
    assert.equal(availableActions(line, content).actions.find((a) => a.key === 'move:closer').needsTarget, true);
    assert.match(validateActionSelection({ id: 'm4', kind: 'move', dir: 'closer' }, line, content).reason, /^Richtung wählen: Gegner links oder rechts/);
    assert.ok(validateActionSelection({ id: 'm5', kind: 'move', dir: 'closer', target: SP2 }, line, content).ok);
});

test('P02 Cleave with a step closer without its own aim (#97): both lookouts ENGAGED, both struck; the old selection (aim = the foe attacked) as before', async () => {
    const step = (target) => ({ kind: 'move', id: 's1', dir: 'closer', target });
    const cleave = { id: 'c1', kind: 'attack', skill: 'warrior.cleave', approach: false, target: L };
    const free = { id: 'c1', kind: 'phase', steps: [step(null), cleave] };
    const v = validateActionSelection(free, at97, content);
    assert.ok(v.ok, v.reason);
    assert.deepEqual([...v.preview.targets].sort(), [L, L2].sort(), 'the preview strikes both');
    const r = await replay(97, free);
    assert.deepEqual(struck(r), [L, L2].sort(), 'the booking strikes both (preview = booking)');
    // the original selection: the step to the lookout A, its neighbour is now reached too
    const orig = chat[97].extra.avereth_action_input.selection;
    assert.deepEqual(validateActionSelection(orig, at97, content).preview.targets.sort(), [L, L2].sort());
    assert.deepEqual(struck(await replay(97, orig)), [L, L2].sort());
});

test('P02 lowering (GPT-FP01): move_target on the selection is the step\'s aim, null too; without the field the step goes to the foe attacked', () => {
    const base = { id: 'a1', kind: 'attack', skill: 'warrior.cleave', target: L, approach: true };
    assert.equal(lowerActionSelection(base, at97, content).intent.move_target, L, 'an older selection: as before');
    assert.equal(lowerActionSelection({ ...base, move_target: null }, at97, content).intent.move_target, null);
    assert.equal(lowerActionSelection({ ...base, move_target: L2 }, at97, content).intent.move_target, L2, 'never the anchor in its place');
    assert.ok(validateActionSelection({ ...base, move_target: null }, at97, content).ok);
    assert.match(validateActionSelection({ ...base, approach: false, move_target: null }, at97, content).reason, /Bewegungsziel gehört zu einer Annäherung/);
    assert.match(validateActionSelection({ ...base, move_target: 'npc.nobody' }, at97, content).reason, /Bewegungsziel ist nicht aktiv anwesend/);
});

test('P04 sprint before a fight: offered with a foe here, two steps as his whole action, those he runs at aware; one step where one reaches', () => {
    const far = structuredClone(at109);
    for (const id of [SP, SP2]) { far.scene.positions[id].band = 'LONG'; far.scene.awareness[id] = 'unaware'; }
    const keys = availableActions(far, content).actions.map((a) => a.key);
    assert.ok(keys.includes('sprint:closer') && keys.includes('sprint:away'), 'until AP1: only in a fight');
    const v = validateActionSelection({ id: 'r1', kind: 'sprint', dir: 'closer', target: SP }, far, content);
    assert.ok(v.ok, v.reason);
    assert.deepEqual(v.preview.steps, [{ id: SP, from: 'LONG', to: 'SHORT' }]);
    const low = lowerActionSelection({ id: 'r1', kind: 'sprint', dir: 'closer', target: SP }, far, content);
    assert.deepEqual(low, { route: 'v4', commands: [{ seq: 1, type: 'move', dir: 'closer', target: SP, sprint: true }] });
    const r = book(far, low.commands[0], 'I sprint at the spearman.');
    assert.deepEqual(r.events.map((e) => [e.t, e.d.id, e.d.band ?? e.d.level]), [['scene.position', SP, 'SHORT'], ['scene.awareness', SP, 'aware']]);
    assert.ok(r.actions.some((a) => /SPRINT — resolved: .*now SHORT/.test(a)), r.actions.join('\n'));
    assert.ok(!r.events.some((e) => e.t === 'encounter.started'), 'a sprint opens no fight');
    // without a target: the nearest foe counts; both two steps (LONG → SHORT), both aware
    const all = sceneSprint(far, { dir: 'closer' });
    assert.deepEqual([all.moved, all.steps, all.aware.sort()], [[{ id: SP, from: 'LONG', to: 'SHORT' }, { id: SP2, from: 'LONG', to: 'SHORT' }], 2, [SP, SP2].sort()]);
    // one step reaches (SHORT → ENGAGED): that step alone
    const near = sceneSprint(at109, { dir: 'closer', target: SP });
    assert.deepEqual([near.moved, near.steps, near.note], [[{ id: SP, from: 'SHORT', to: 'ENGAGED' }], 1, 'one step already reaches']);
    // without a target the sprint ends when one is ENGAGED (A SHORT → ENGAGED, B MEDIUM → SHORT: one step)
    assert.deepEqual(sceneSprint(at109, { dir: 'closer' }).moved, [{ id: SP, from: 'SHORT', to: 'ENGAGED' }, { id: SP2, from: 'MEDIUM', to: 'SHORT' }]);
    // away: two steps even with one ENGAGED, as far as LONG (GPT-FP01)
    const engaged = structuredClone(at109);
    engaged.scene.positions[SP].band = 'ENGAGED';
    assert.deepEqual(sceneSprint(engaged, { dir: 'away' }).moved, [{ id: SP, from: 'ENGAGED', to: 'MEDIUM' }, { id: SP2, from: 'MEDIUM', to: 'LONG' }]);
});

test('P04 limits: no tactical foe, a hidden or named non-foe, no legal step, a fight beginning: nothing booked; sprint with an attack is the one step', () => {
    // no foe here: no sprint offered, nothing booked, the note
    const calm = structuredClone(at109);
    calm.scene.present = ['pc'];
    assert.ok(!availableActions(calm, content).actions.some((a) => a.kind === 'sprint'));
    assert.match(validateActionSelection({ id: 'r2', kind: 'sprint', dir: 'closer' }, calm, content).reason, /^Kein taktisches Ziel: Laufen wird erzählt, nichts gebucht/);
    const none = book(calm, { type: 'move', dir: 'closer', target: null, sprint: true });
    assert.deepEqual(none.events, []);
    assert.ok(none.lines.includes('SPRINT — Kein taktisches Ziel: Laufen wird erzählt, nichts gebucht'), none.lines.join(' | '));
    // a foe in full cover is no target of his sprint (the name does not make one)
    const hid = structuredClone(at109);
    hid.scene.positions[SP2].cover = 'full';
    assert.ok(sceneSprint(hid, { dir: 'closer', target: SP2 }).none);
    // all at LONG, away: no legal step, no awareness change
    const back = structuredClone(at109);
    for (const id of [SP, SP2]) { back.scene.positions[id].band = 'LONG'; back.scene.awareness[id] = 'unaware'; }
    assert.deepEqual(book(back, { type: 'move', dir: 'away', target: null, sprint: true }).events, []);
    // a fight that begins (pending_combat): the fight's sprint, never the scene's (no free extra turn)
    const pending = structuredClone(at109);
    pending.pending_combat = [{ by: SP }];
    assert.equal(lowerActionSelection({ id: 'r3', kind: 'sprint', dir: 'closer' }, pending, content).route, 'v3');
    assert.match(validateActionSelection({ id: 'r3', kind: 'sprint', dir: 'closer' }, pending, content).reason, /beginnende Begegnung/);
});

test('GPT-U29-03: a sprint without a target moves and stops by the visible tactical foes only; a hidden or fully covered one neither moves, nor blocks, nor shows in the preview', () => {
    // a visible spearman at LONG, the other hidden (concealed) and ENGAGED: the hidden one does not end the sprint
    const hidden = structuredClone(at109);
    hidden.scene.positions[SP].band = 'LONG'; hidden.scene.positions[SP2].band = 'ENGAGED';
    hidden.scene.concealed = [...(hidden.scene.concealed || []), SP2];
    for (const id of [SP, SP2]) hidden.scene.awareness[id] = 'unaware';
    const run = sceneSprint(hidden, { dir: 'closer' });
    assert.deepEqual([run.moved, run.steps, run.aware], [[{ id: SP, from: 'LONG', to: 'SHORT' }], 2, [SP]], 'two steps towards the one he sees');
    const v = validateActionSelection({ id: 'g3', kind: 'sprint', dir: 'closer' }, hidden, content);
    assert.ok(v.ok, v.reason);
    assert.deepEqual(v.preview.steps, [{ id: SP, from: 'LONG', to: 'SHORT' }], 'the preview names no foe he cannot see');
    const r = book(hidden, { type: 'move', dir: 'closer', target: null, sprint: true }, 'I sprint forward.');
    assert.ok(!r.events.some((e) => e.d?.id === SP2), 'nothing booked for the hidden one');
    // a visible one and one in full cover, both at LONG: only the visible one comes nearer, also running away
    const covered = structuredClone(at109);
    for (const id of [SP, SP2]) { covered.scene.positions[id].band = 'LONG'; covered.scene.awareness[id] = 'unaware'; }
    covered.scene.positions[SP2].cover = 'full';
    assert.deepEqual(sceneSprint(covered, { dir: 'closer' }).moved, [{ id: SP, from: 'LONG', to: 'SHORT' }]);
    const near = structuredClone(covered);
    near.scene.positions[SP].band = 'ENGAGED'; near.scene.positions[SP2].band = 'SHORT';
    assert.deepEqual(sceneSprint(near, { dir: 'away' }).moved, [{ id: SP, from: 'ENGAGED', to: 'MEDIUM' }]);
    // protection: the visible field as before (both seen: both move, the ENGAGED one ends it)
    assert.deepEqual(sceneSprint(at109, { dir: 'closer' }).moved, [{ id: SP, from: 'SHORT', to: 'ENGAGED' }, { id: SP2, from: 'MEDIUM', to: 'SHORT' }]);
    const seenEngaged = structuredClone(at109);
    seenEngaged.scene.positions[SP2].band = 'ENGAGED';
    assert.equal(sceneSprint(seenEngaged, { dir: 'closer' }).none, 'a foe already stands ENGAGED with him', 'a visible ENGAGED foe still ends it');
    // only hidden foes: no sprint (as before)
    const all = structuredClone(at109);
    all.scene.concealed = [SP, SP2];
    assert.ok(sceneSprint(all, { dir: 'closer' }).none?.startsWith('no tactical target'));
});

test('P04 free text (planner, Ruleset 2): "I sprint at the spearman" before a fight is the scene\'s sprint; with an attack the sprint is not taken (the one step of the approach)', async () => {
    const run = async (text, commands) => {
        const copy = chat.slice(0, 109).map((m) => structuredClone(m));
        copy.push({ mes: text, is_user: true, is_system: false, extra: {} });
        await prepareGenerationAsync(copy, content, { type: 'normal', settings: { planner: true }, llm: async ({ purpose }) => {
            if (String(purpose).startsWith('plan')) return JSON.stringify({ commands });
            throw new Error(`no ${purpose}`);
        } });
        return rec(copy.at(-1));
    };
    const alone = await run('*I sprint at the second spearman*', [{ seq: 1, type: 'move', dir: 'closer', target: SP2, sprint: true, quote: 'I sprint at the second spearman' }]);
    assert.deepEqual(alone.events.filter((e) => e.t === 'scene.position').map((e) => [e.d.id, e.d.band]), [[SP2, 'ENGAGED']], 'MEDIUM → SHORT → ENGAGED: two steps');
    assert.ok(!alone.events.some((e) => e.t === 'encounter.started'));
    const both = await run('*I sprint at the spearman and cleave*', [{ seq: 1, type: 'move', dir: 'closer', target: SP2, sprint: true, quote: 'I sprint at the spearman' }, { seq: 2, type: 'use_skill', skill: 'warrior.cleave', target: SP2, quote: 'cleave' }]);
    const notes = JSON.stringify(both);
    assert.match(notes, /Sprint ist die ganze Handlung; Annäherung plus Angriff ist ein Schritt/);
    assert.ok(!(both.events.findLast((e) => /^encounter\./.test(e.t))?.d.encounter?.log || []).some((x) => x.actor === 'pc' && x.kind === 'sprint'));
});
