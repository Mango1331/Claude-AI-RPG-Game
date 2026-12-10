// Nutzertest D6 (ENT-433, HUD und Freitext, Variante C). Originals of the Mechanik-Naturtest (B-09), replayed with their
// recorded planner answers (tests/replay/fixtures/mechnt):
//   M3-W-32063 t17  "Ausweichen" chosen, "I keep hammering the wounded boar with another Heavy Slash." typed; the planner
//                   bound the attack to the sidestep: "Unbekannte Felder in der Auswahlbindung" (internal words only).
//   M4-E-31008 t17  "Ausweichen" chosen, "Heavy Slash at Goblin Lookout A" typed; sidestep bound, attack planned beside it:
//                   "Die ausgewählte Aktion oder ihre Bedingung bleibt im Gesamtplan nicht erhalten".
//   M4-G-31015-T1 t15  "Kapitulieren · ohne Gegenleistung", typed "Enough — you win. I surrender."; the planner named the
//                   band's leader as the one addressed: "Der Plan hat Ziel, Fähigkeit oder Gegenstand … verändert" (a false
//                   alarm: the surrender is the selected one, open to all; nothing in his words contradicts it).
//   M4-G-31015-T1 t16  the same with "I drop my knife and raise both empty hands": the planner made the knife a term of the
//                   surrender; the selection has none (a real difference of the terms, explained instead of decided).
//   M3-W-32063 t75  (#150) "The big adder is at the cut-bank — I start the fight, aim at it, move closer and strike." with
//                   the chosen "Näher gehen → Basic Attack": the plan empty but bound to both steps: "Auswahlbindung fehlt".
// Real contradictions still stop, now said in the player's terms (chosen action, contradiction, how to correct it);
// roleplay words beside a HUD action and planner noise that changes nothing do not block.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn, loadNaturtest, userIndex } from '../../tools/replay/naturtest.mjs';
import { reconcileHudPlan } from '../../src/action_input.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const W63 = 'tests/replay/fixtures/mechnt/M3-W-32063.json.gz';
const E08 = 'tests/replay/fixtures/mechnt/M4-E-31008.json.gz';
const G15 = 'tests/replay/fixtures/mechnt/M4-G-31015-T1.json.gz';
const E = await engineAt(root);
const player = (r) => E.host.rec(r.chat[r.index]);
const turnOf = (id, needle) => {
    const run = loadNaturtest(id);
    const users = run.messages.map((m, i) => (m.is_user ? i : -1)).filter((i) => i >= 0);
    const t = users.findIndex((i) => run.messages[i].mes.includes(needle)) + 1;
    assert.ok(t > 0 && userIndex(run, t) >= 0, needle);
    return t;
};
const explained = (text) => /Ausgewählt: /.test(text) && /Widerspruch: |Problem: /.test(text) && /So korrigierst du es: /.test(text);

test('D6 M3-W-32063 t17: sidestep chosen, an attack typed: nothing runs, the player is told what was chosen, what differs and how to do both', async () => {
    const r = await replayTurn(E, W63, turnOf(W63, 'I keep hammering the wounded boar'), { reply: false });
    assert.deepEqual(r.errors, []);
    const err = player(r).action_error || '';
    assert.ok(explained(err), err);
    assert.match(err, /Ausweichen/);
    assert.match(err, /Heavy Slash/);
    assert.match(err, /Nebenaktion/);
    assert.equal(player(r).plan?.hud_conflict, 'Unbekannte Felder in der Auswahlbindung');
    assert.ok(!(player(r).events || []).some((e) => e.t === 'outcome.recorded'), 'nothing is executed');
});

test('D6 M4-E-31008 t17: sidestep chosen and planned, an attack typed beside it: explained, not executed and not decided', async () => {
    const r = await replayTurn(E, E08, turnOf(E08, 'I finish it — Heavy Slash at Goblin Lookout A'), { reply: false });
    assert.deepEqual(r.errors, []);
    const err = player(r).action_error || '';
    assert.ok(explained(err), err);
    assert.match(err, /Heavy Slash/);
    assert.match(err, /Nebenaktion/);
    assert.ok(!(player(r).events || []).some((e) => e.t === 'outcome.recorded'));
});

test('D6 M4-E-31008 t18 (guard): the same words with "Heavy Slash → Goblin Lookout A" chosen go through unchanged', async () => {
    const run = loadNaturtest(E08);
    const users = run.messages.map((m, i) => (m.is_user ? i : -1)).filter((i) => i >= 0);
    const t = users.findIndex((i) => run.messages[i].extra?.avereth_action_input?.selection?.kind === 'attack') + 1;
    assert.ok(t > 0);
    const r = await replayTurn(E, E08, t, { reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(player(r).action_error ?? null, null);
});

test('D6 M4-G-31015-T1 t15: "Kapitulieren" and "Enough — you win. I surrender.": the planner\'s addressee is no contradiction; the selected surrender runs', async () => {
    const r = await replayTurn(E, G15, turnOf(G15, 'I drop my knife. "Enough'), { reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(player(r).action_error ?? null, null);
    const events = player(r).events || [];
    assert.ok(events.some((e) => e.t === 'outcome.recorded'), JSON.stringify(events.map((e) => e.t)));
});

test('D6 M4-G-31015-T1 t16: the knife made a term of the surrender is a real difference to "ohne Gegenleistung": explained, with the HUD\'s offer as the way', async () => {
    const r = await replayTurn(E, G15, turnOf(G15, 'I drop my knife and raise both empty hands'), { reply: false });
    assert.deepEqual(r.errors, []);
    const err = player(r).action_error || '';
    assert.ok(explained(err), err);
    assert.match(err, /Kapitulieren/);
    assert.match(err, /ohne Gegenleistung/);
    assert.match(err, /I drop my knife/);
    assert.match(err, /Angebot/);
});

test('D6 M3-W-32063 #150: the chosen approach and attack, the words only restating them, the plan empty: the selection runs', async () => {
    const r = await replayTurn(E, W63, turnOf(W63, 'The big adder is at the cut-bank'), { reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(player(r).action_error ?? null, null);
    assert.ok((player(r).events || []).some((e) => e.t === 'outcome.recorded'));
});

// unit cases of the binding itself
const atk = (target = 'mon.a') => ({ selection: { id: 'sel', kind: 'attack', skill: 'warrior.basic_attack', approach: false, target }, text: 'I hit it', label: 'Basic Attack → Wolf A' });
const hit = (seq, extra = {}) => ({ seq, type: 'use_skill', skill: 'warrior.basic_attack', target: 'mon.a', quote: 'I hit it', ...extra });
const use = (seqs, id = 'sel') => ({ id, decision: 'use', seqs });

test('D6 guard: roleplay words beside the chosen attack (speech, manner) pass', () => {
    const r = reconcileHudPlan({ ...atk(), text: '"For the village!" I hit it hard.' }, [hit(1), { seq: 2, type: 'other', what: 'shouts', quote: '"For the village!"' }], use([1]));
    assert.equal(r.ok, true, r.reason);
});

test('D6 guard: the HUD action alone (no text) passes', () => {
    assert.equal(reconcileHudPlan({ ...atk(), text: '' }, [hit(1, { quote: null })], use([1])).ok, true);
});

test('D6 noise: a field the planner names empty (target null on a sidestep) changes nothing and does not block', () => {
    const input = { selection: { id: 'sel', kind: 'sidestep' }, text: 'I duck aside', label: 'Ausweichen' };
    assert.equal(reconcileHudPlan(input, [{ seq: 1, type: 'sidestep', target: null, terms: [], quote: 'I duck aside' }], use([1])).ok, true);
});

test('D6 real contradiction: another target than the chosen one is refused and names both', () => {
    const view = { state: { encounter: { combatants: { 'mon.a': { label: 'Wolf A' }, 'mon.b': { label: 'Wolf B' } } } }, content: null };
    const r = reconcileHudPlan(atk(), [hit(1, { target: 'mon.b' })], use([1]), view);
    assert.equal(r.ok, false);
    assert.equal(r.code, 'Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert');
    assert.ok(explained(r.reason), r.reason);
    assert.match(r.reason, /Ziel: ausgewählt Wolf A, dein Text Wolf B/);
});

test('D6 real contradiction: the planner\'s own "conflict" decision is explained, not internal', () => {
    const r = reconcileHudPlan({ ...atk(), text: 'No, I do not attack — I run.' }, [{ seq: 1, type: 'flee', quote: 'I run' }], { id: 'sel', decision: 'conflict', seqs: [] });
    assert.equal(r.ok, false);
    assert.ok(explained(r.reason), r.reason);
    assert.match(r.reason, /Flucht/);
});

test('D6 guard: a surrender to a named person stays bound to that person; another person named is a contradiction', () => {
    const input = { selection: { id: 'sel', kind: 'surrender', target: 'npc.a', terms: [] }, text: 'I yield', label: 'Kapitulieren' };
    assert.equal(reconcileHudPlan(input, [{ seq: 1, type: 'surrender', target: 'npc.b', terms: [], quote: 'I yield' }], use([1])).ok, false);
    assert.equal(reconcileHudPlan(input, [{ seq: 1, type: 'surrender', target: 'npc.a', terms: [], quote: 'I yield' }], use([1])).ok, true);
});

test('D6 guard: an empty plan bound to only part of the selection is no restatement; refused and explained', () => {
    const sel = { id: 'sel', kind: 'phase', steps: [{ kind: 'move', id: 'm', dir: 'closer', target: 'mon.a' }, { id: 'sel', kind: 'attack', skill: 'warrior.basic_attack', approach: false, target: 'mon.a' }] };
    const r = reconcileHudPlan({ selection: sel, text: 'x' }, [], use([1]));
    assert.equal(r.ok, false);
    assert.ok(explained(r.reason), r.reason);
});
