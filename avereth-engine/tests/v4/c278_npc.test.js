// .278 C-0 – Fachplan C stage C-0 (ENT-136–147, GPT-C-01–06): the history Alaric and a person lived through together,
// bound to one side (sharedHistory), the compact card and the companion block, salience, the protection of a role and a
// request's meeting point, the player's view (#npc) and the social share of the context. Cases K-01–K-08, G-01–G-09,
// X-03 and T-04 of Fachplan C §11. Red on .277 (27bd6846), green on .278.
// Fixture: the archived avereth records of testrun_10b/user-20261130-143042-276 (User21, four companions in the
// Glimmerdeep Grotto, two turn-ins at the Glassmere Guild hall). The archived chat predates the engine's record of a fight:
// each of its three Glimmerdeep fights (M25, M31, M37) is played again through the product path (prepareGenerationAsync,
// no model) from its archived prefix, and the record the .278 engine makes of it is put into that fight's own memory.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, turnBlock } from '../../src/host.js';
import { loadRun } from '../../tools/replay/replay.mjs';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { actionPrefix } from '../../src/action_input.js';
import { applyEvent } from '../../src/state.js';
import { turnContext } from '../../src/engine.js';
import { runCommands } from '../../src/commands.js';
import { threadEvents } from '../../src/threads.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { completeContract } from '../../src/v4/guild.js';
import { reportToEvents } from '../../src/delta.js';
import * as K from '../../src/knowledge.js';
import path from 'node:path';
import { ROOT } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say as sayTo, hero, fightAll, inject } from './patch8_lib.js';

const content = await loadProductContent();
const archived = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const DORAN = 'npc.doran', BRENNA = 'npc.brenna', SERA = 'npc.sera', TAM = 'npc.tam', CLERK = 'npc.clerk';
const PARTY = [DORAN, BRENNA, SERA, TAM];
const QUEEN = 'mon.glimmerdeep_grotto_c1_l1_e3', GLIMMER = 'quest.clear_glimmerdeep_grotto_level_1';
const noModel = async () => { throw new Error('C-0 makes no model call'); };
// ADAPTED N10-02 (ENT-444): the archived fights were played under Initiative floor(1.5 × AGI); under floor(AGI + PER × 0.5)
// Doran acts before Alaric in M31, the dice fall otherwise and the fight waits for Alaric's turn ("then lets go" declares
// none) instead of ending in the turn. The fights are played again under the rule they were played with; the history they
// leave is what C-0 tests.
const ARCHIVED_RULES = { ...content, rules: { ...content.rules, derived: { ...content.rules.derived, init: { agi_factor: 1.5, per_factor: 0, floor: true } } } };

/** The player record at i played again through the product path from its archived prefix (edit: the prefix's last record). */
async function replay(i, edit = null) {
    const copy = archived.slice(0, i + 1).map((m) => structuredClone(m));
    if (edit) rec(copy.slice(0, i).findLast((m) => m.extra?.avereth?.events)).events.push(...edit);
    // the HUD selection was made on the archived prefix: it is made on the changed one (otherwise refused as stale)
    if (edit && copy[i].extra.avereth_action_input) copy[i].extra.avereth_action_input.base_revision = actionPrefix(copy, i);
    delete copy[i].extra.avereth;
    await prepareGenerationAsync(copy, ARCHIVED_RULES, { type: 'normal', settings: {}, llm: noModel });
    return rec(copy[i]).events;
}
const fightOf = (events) => events.find((e) => e.t === 'memory.recorded' && e.d.memory.kind === 'combat')?.d.memory;
const records = {};
const chat = archived.map((m) => structuredClone(m));
// User29 P05 (Fachplan §6 P05, F3): a companion without a formation now starts on Alaric's side of the line at the band the
// scene gives (all four SHORT before M25: x −1); until AP1 every companion started on the foes' side (+band), and the archived
// M25 fight ended in the turn from there. C-0 tests the history a fight leaves, not its start: M25 is played again with the
// four in their explicit formation front (x +1, one step toward the foes), the very place they had. M31 and M37 end in the
// turn under either start.
const fronted = (i) => Object.values(foldChat(archived, i).state.party.members).map((m) => ({ t: 'party.member', d: { ...structuredClone(m), formation: 'front', previous: m.revision } }));
for (const i of [25, 31, 37]) {
    const m = fightOf(await replay(i, i === 25 ? fronted(i) : null));
    records[i] = m?.fight;
    const own = rec(chat[i]).events.find((e) => e.t === 'memory.recorded' && e.d.memory.id === m?.id);
    if (own && m?.fight) own.d.memory.fight = m.fight;
}
const at = (end) => { const f = foldChat(chat, end); assert.deepEqual(f.failures, []); return structuredClone(f.state); };
const IN_DUNGEON = at(42); // turn 17: the four companions with him after the Queen, "then lets return and turn the quest in"
const ctxOf = (s, input, budget = 2600) => turnContext(structuredClone(s), content, { input, lastReply: '', budget });
const cardOf = (text, id) => { const i = text.indexOf(`[${id}] —`); if (i < 0) return null; const rest = text.slice(i); const end = rest.search(/\n(?:• |[A-Z][A-Z ]+[—(:])/); return end < 0 ? rest : rest.slice(0, end); };
const memory = (s, id, text, { who, minute = s.clock.minute - 30, importance = 6, kind = 'narrated' } = {}) =>
    applyEvent(s, { t: 'memory.recorded', d: { memory: { id, turn: s.turn, minute, text, who, witnesses: who.filter((x) => x !== 'pc'), seen: who.filter((x) => x !== 'pc'), location: s.scene.location, place: s.scene.place, importance, kind } } });

// ---------------------------------------------------------------------------------------------- the engine's record
test('C-0 G-01, G-03 (GPT-C-02): the engine records who stood on which side: the four companions with him, the creatures never among them; the Queen a boss by her profile, the beetles none', () => {
    for (const i of [25, 31, 37]) {
        const f = records[i];
        assert.ok(f, `M${i}: the fight memory carries the record`);
        assert.deepEqual(f.allies, PARTY, `M${i}`);
        assert.ok(f.foes.length && f.foes.every((id) => id.startsWith('mon.') && !f.allies.includes(id)), `M${i}: a foe is never an ally`);
        assert.ok(f.foes.every((id) => f.fates[id] === 'died') && PARTY.every((id) => f.fates[id] === 'survived'), `M${i}`);
        assert.equal(f.pc_dead, false);
    }
    assert.deepEqual([records[25].bosses, records[31].bosses, records[37].bosses], [[], [], [QUEEN]]);
});

test('C-0 G-03: a foe the story calls "the Boss Rat" is no boss: only the profile makes one', async () => {
    // the live test of 22.10.2026 (tests/v4/live_1022b.json): four glass beetles of one encounter, played on with a
    // scripted planner (as tests/v4/patch84.test.js); the one he attacks first is called "the Boss Rat" by the story
    const fx = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/v4/live_1022b.json'), 'utf8'));
    const rat = 'mon.glimmerdeep_grotto_c1_l1_e1_4';
    const g = new Chat4(content);
    g.chat = fx.messages.slice(0, 19).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    inject(g, [{ t: 'entity.updated', d: { id: rat, set: { name: 'the Boss Rat', known_name: 'the Boss Rat' } } }]);
    hero(g);
    await sayTo(g, '*i flame Lance the Boss Rat*', { type: 'use_skill', skill: 'mage.flame_lance', target: rat, quote: 'i flame Lance the Boss Rat' });
    await g.reply('The fight goes on.', { expected: {}, deltas: [] });
    await fightAll(g);
    const m = g.state().memories.find((x) => x.kind === 'combat' && x.fight);
    assert.ok(m, 'the fight memory carries the record');
    assert.match(m.text, /the Boss Rat — killed/);
    assert.ok(m.fight.foes.includes(rat) && !m.fight.allies.includes(rat));
    assert.deepEqual(m.fight.bosses, []);
});

// ------------------------------------------------------------------------------------------------- the card
test('C-0 K-01 (User21 turn 17, four companions): each has a card or a line of the companion block; no "no established attitude"', () => {
    const ctx = ctxOf(IN_DUNGEON, archived[41].mes);
    const block = ctx.text.split('COMPANIONS HERE (his party; their own records):\n')[1]?.split('\n\n')[0] || '';
    for (const id of PARTY) assert.ok(block.includes(`[${id}]`), `${id} in the companion block`);
    for (const id of PARTY) assert.ok(cardOf(ctx.text, id) || /·.*\d fights? at his side/.test(block.split('\n').find((l) => l.includes(`[${id}]`))), `${id}: a card or a line of their own`);
    assert.doesNotMatch(ctx.text, /no established attitude/);
    assert.deepEqual(Object.keys(ctx.diagnostics.social.companions).sort(), [...PARTY].sort());
    // the people with a card carry their history there; the block keeps only their mechanics
    for (const id of ctx.diagnostics.focusNpcIds.filter((x) => PARTY.includes(x))) assert.deepEqual(ctx.diagnostics.social.companions[id], ['mechanics']);
});

test('C-0 (C-F5-C, ENT-140): a companion who waits elsewhere is recalled only when his message names them or the party, compactly, with the last known place and NOT PRESENT; never as here', () => {
    const s = structuredClone(IN_DUNGEON);
    const gallery = s.scene.at;
    s.scene.present = s.scene.present.filter((id) => id !== TAM);
    Object.assign(s.party.members[TAM], { mode: 'wait', at: gallery, lastSeen: { at: gallery, minute: s.clock.minute - 20 } });
    const named = ctxOf(s, 'I wonder whether Tam is still holding the stair.');
    const line = named.text.split('\n').find((l) => l.startsWith('AWAY — '));
    assert.match(line, /^AWAY — Tam \[npc\.tam\] · waits at .+ \(last seen Day 1, \d\d:\d\d\) · NOT PRESENT: no part in this scene and no knowledge of it$/);
    assert.deepEqual(named.diagnostics.social.companions[TAM], ['away']);
    assert.ok(!cardOf(named.text, TAM), 'no card of his own');
    assert.doesNotMatch(named.text.split('COMPANIONS')[1].split('\nAWAY')[0], /\[npc\.tam\]/, 'not among the companions here');
    assert.match(ctxOf(s, 'I check on the party.').text, /^AWAY — Tam \[npc\.tam\]/m, 'the party named');
    assert.doesNotMatch(ctxOf(s, 'Hm.').text, /AWAY — /, 'not named: nothing of him');
});

test('C-0 K-02, G-02, G-06: three fights at his side are one aggregate; the last personal moment is the one the story told; a fallen ally is named; a rescue stays a moment of its own', () => {
    const s = structuredClone(IN_DUNGEON);
    const h = K.sharedHistory(s, DORAN);
    assert.deepEqual([h.fights.count, h.fights.boss, h.fights.fell, h.fights.places], [3, true, [], ['Glimmerdeep Grotto']]);
    // K-02: a moment the story told, among the three fight reports
    memory(s, 'm.c0.bread', '{pc} shared his bread with Doran on the stair while Doran told of his first contract', { who: [DORAN, 'pc'] });
    let card = cardOf(ctxOf(s, 'Doran, how is your ankle?').text, DORAN);
    assert.match(card, /shared with Alaric: .*3 fights at his side \(Glimmerdeep Grotto\), the boss among them/);
    // his side: he has seen Alaric, never learned his name
    assert.match(card, /last personal: \[Day 1, \d\d:\d\d\] the stranger shared his bread with Doran on the stair/);
    assert.doesNotMatch(card, /Fight at /, 'no fight report on the card');
    // G-02: an ally who fell in a fight of theirs
    memory(s, 'm.c0.fight4', 'Fight at the stair: {pc} with Doran (survived), Sera (killed) vs a cave lurker — killed.', { who: ['pc', DORAN, SERA, 'mon.c0'], kind: 'combat', importance: 7 });
    s.memories.at(-1).fight = { allies: [DORAN, SERA], foes: ['mon.c0'], bosses: [], fates: { [DORAN]: 'survived', [SERA]: 'died', 'mon.c0': 'died' }, pc_dead: false };
    const text = K.historyText(s, DORAN);
    assert.match(text, /4 fights at his side .*; Sera fell/);
    assert.doesNotMatch(text, /all (?:lived|survived)/);
    // G-06: Doran pulled him out of the slime: a turning point of its own, never folded into the count
    memory(s, 'm.c0.rescue', 'Doran hauled {pc} out of the slime pool before it closed over his head', { who: [DORAN, 'pc'], importance: 8, minute: s.clock.minute - 10 });
    const h2 = K.sharedHistory(s, DORAN);
    assert.deepEqual(h2.turningPoints.map((m) => m.id), ['m.c0.rescue']);
    assert.equal(h2.fights.count, 4);
    card = cardOf(ctxOf(s, 'Doran, how is your ankle?').text, DORAN);
    assert.match(card, /last personal: \[Day 1, \d\d:\d\d\] Doran hauled the stranger out of the slime pool before it closed over his head/);
    assert.equal(K.salience(s, DORAN), 4, 'a companion now');
});

test('C-0 K-03: a creature\'s death a companion saw is no card line unless the words of the turn are about it', () => {
    const neutral = cardOf(ctxOf(IN_DUNGEON, 'Doran, what do you make of this place?').text, DORAN);
    const asked = cardOf(ctxOf(IN_DUNGEON, 'Doran, are all the glimmerdeep beetles dead?').text, DORAN);
    assert.doesNotMatch(neutral, /status dead/);
    assert.match(asked, /status dead/);
});

test('C-0 K-06 (C7-A): a tie between two companions is settled by how much they matter and their personal moment, not by id', () => {
    const order = (s) => ctxOf(s, 'Hm.').diagnostics.focusNpcIds;
    assert.deepEqual(PARTY.map((id) => K.salience(IN_DUNGEON, id)), [4, 4, 4, 4]);
    assert.deepEqual(order(IN_DUNGEON), [BRENNA, DORAN], 'Brenna has a personal moment (the watch order); then the latest moment');
    const s = structuredClone(IN_DUNGEON);
    // an early personal moment of Tam's: his latest moment is earlier than Doran's, his personal moment decides
    memory(s, 'm.c0.tam', '{pc} and Tam traded stories of their home roads on the way out', { who: [TAM, 'pc'], minute: 600 });
    assert.deepEqual(order(s), [BRENNA, TAM]);
});

// -------------------------------------------------------------------------------------- perspective and contracts
test('C-0 K-07, G-09: the Guild clerk saw both of his turn-ins; Doran and Sera only the first, which they worked; a former companion travelled in his party for a span', () => {
    const s = at(78);
    assert.match(K.historyText(s, CLERK), /Thin the Barrow Ghouls: saw his turn-in; Clear Glimmerdeep Grotto, Level 1: saw his turn-in/);
    for (const id of [DORAN, SERA]) {
        const h = K.sharedHistory(s, id);
        assert.deepEqual(h.contracts.map((c) => [c.quest, c.worked, c.sawTurnIn]), [[GLIMMER, true, true]], id);
        assert.doesNotMatch(K.historyText(s, id), /Barrow Ghouls/, id);
        assert.equal(h.party.now, null, `${id} left his party`);
        assert.match(K.historyText(s, id), /^travelled in his party D1; 3 fights at his side/, id);
    }
    assert.match(K.historyText(s, SERA), /own share 12 gold/);
    assert.equal(K.salience(s, SERA), 3, 'once in his party');
});

test('C-0 G-04: a companion away at the settlement knows only their own payment; nobody\'s line names another\'s share', () => {
    const s = structuredClone(at(43));
    s.scene.present = s.scene.present.filter((id) => id !== DORAN);
    const events = [];
    assert.ok(completeContract(s, content, s.quests[GLIMMER], (e) => { applyEvent(s, e); events.push(e); }, { c: true }).ok);
    const doran = K.sharedHistory(s, DORAN).contracts[0], sera = K.sharedHistory(s, SERA).contracts[0];
    assert.equal(doran.ownShare, null, 'his share stays owed, nothing paid to him');
    assert.equal(sera.ownShare, 10);
    assert.doesNotMatch(K.historyText(s, DORAN), /share/);
    assert.match(K.historyText(s, SERA), /own share 10 gold/);
    for (const id of [SERA, BRENNA, TAM]) assert.doesNotMatch(K.historyText(s, id), /Doran/, id);
});

test('C-0 G-05: someone who knows only his surname remembers him by it', () => {
    const counter = at(15);
    // .279 (K1.1): from a source the reply shows (the clerk reads it out; a knower who stays silent is none)
    const r = reportToEvents({ learn: [{ s: 'Alaric', p: 'name', how: 'told', from: CLERK, who: DORAN, o: 'Red' }] }, counter, content, { msg: 14, prose: `${archived[14]?.mes || ''}\n\n"Red, Alaric," the clerk reads out as he writes.` });
    for (const e of r.events) applyEvent(counter, e);
    const s = structuredClone(IN_DUNGEON);
    const id = Object.keys(counter.knowledge[DORAN]).find((k) => k === K.PC_SURNAME_FACT);
    applyEvent(s, { t: 'fact.asserted', d: { fact: counter.facts[K.PC_SURNAME_FACT] } });
    applyEvent(s, { t: 'knowledge.gained', d: { who: DORAN, about: id, ...counter.knowledge[DORAN][id] } });
    memory(s, 'm.c0.whetstone', '{pc} lent Doran his whetstone at the stair', { who: [DORAN, 'pc'] });
    const card = cardOf(ctxOf(s, 'Doran, keep the whetstone.').text, DORAN);
    assert.match(card, /last personal: \[[^\]]+\] Red lent Doran his whetstone/);
    assert.doesNotMatch(card.split('\n').slice(1).join('\n'), /Alaric (?:lent|with)/);
    assert.doesNotMatch(K.historyText(s, DORAN), /Alaric/);
});

test('C-0 G-07: the history is the record\'s projection: the record of the fight gone (a reply swiped back to the turn before, or a turn played again without it), the fight and its history are gone; nothing of it is stored apart', () => {
    assert.equal(K.sharedHistory(at(25), DORAN).fights, null, 'before the first fight');
    assert.equal(K.sharedHistory(at(26), DORAN).fights.count, 1);
    const without = chat.map((m, i) => (i === 25 ? structuredClone(archived[25]) : m));
    const f = foldChat(without, 26);
    assert.deepEqual(f.failures, []);
    assert.equal(K.sharedHistory(f.state, DORAN).fights, null, 'the archived record of the same fight carries no record of sides');
    assert.ok(!JSON.stringify(f.state).includes('"fight":{'), 'no history kept beside the records');
    assert.ok(!('history' in f.state) && !Object.values(f.state.entities).some((e) => 'history' in e));
});

test('C-0 G-08 (GPT-C-06): #npc tells what they lived through together from Alaric\'s side: no thought, no wound or trait of the person\'s own record, never cut short at the card\'s length', () => {
    const panel = runCommands(at(78), content, '#npc Doran').panels.join('\n');
    const line = panel.split('\n').find((l) => l.startsWith('Lived through together: '));
    assert.equal(line, 'Lived through together: met D1 at Adventurers\' Guild hall; travelled in his party D1; 3 fights at his side (Glimmerdeep Grotto), the boss among them; Clear Glimmerdeep Grotto, Level 1: worked, saw his turn-in');
    assert.doesNotMatch(panel, /own wounds|blistered|ENGINE STANCE|toward Alaric|voice:|manner:/);
});

// ------------------------------------------------------------------------------------------- role and meeting point
const say = (s, deltas, prose) => {
    s.last.outcome = { c: true, kind: 'v4', actions: [], extra: [], resolutions: [], auth: {}, expected_keys: {} };
    const r = applyWorld(s, content, { scene: 'here', expected: {}, deltas: deltas.map((d, i) => ({ seq: i + 1, ...d })) }, { msg: s.turn * 2 + 1, prose });
    for (const e of r.events) applyEvent(s, e);
    return r;
};
const roleOf = (s, id) => K.truth(s, id, 'occupation')[0]?.o;
test('C-0 K-04, K-08 (C3-A, GPT-C-03): a past experience or a doing of the moment is kept as that and leaves the role; a change of work the story shows replaces it', () => {
    const s = structuredClone(IN_DUNGEON);
    assert.equal(roleOf(s, BRENNA), 'adventurer');
    say(s, [{ type: 'fact', s: BRENNA, p: 'occupation', o: 'has been caught under a mineral slime before' }], 'Brenna has been caught under a mineral slime before, she says.');
    assert.equal(roleOf(s, BRENNA), 'adventurer', 'K-04: the role stays');
    assert.equal(K.truth(s, BRENNA, 'experience')[0]?.o, 'has been caught under a mineral slime before');
    say(s, [{ type: 'fact', s: BRENNA, p: 'occupation', o: 'carrying the lamp oil to the stair' }], 'Brenna is carrying the lamp oil to the stair.');
    assert.equal(roleOf(s, BRENNA), 'adventurer');
    assert.equal(K.truth(s, BRENNA, 'doing')[0]?.o, 'carrying the lamp oil to the stair');
    say(s, [{ type: 'fact', s: BRENNA, p: 'occupation', o: 'now works the ferry at the weir' }], 'Brenna now works the ferry at the weir.');
    assert.equal(roleOf(s, BRENNA), 'now works the ferry at the weir', 'K-08: a change of work replaces the role');
    const old = Object.values(s.facts).find((f) => f.s === BRENNA && f.p === 'occupation' && f.o === 'adventurer');
    assert.ok(old && old.until, 'the old role stays in the record, ended');
});

test('C-0 K-05 (C5-B, ENT-139): a request keeps the place and the time it was asked with; a later wording without a change stands beside it; only a change the story says replaces them', () => {
    const at = { turn: 30, minute: 1700 };
    const state = { turn: 30, clock: { minute: 1700 }, scene: { at: 'loc.two_stools' }, threads: { 'thread.t20.1': { id: 'thread.t20.1', text: 'Mira asked Alaric to meet her at the Two Stools by evening to hear about the courier job', kind: 'request', status: 'open', since: { turn: 20, minute: 1200 }, updated: { turn: 20, minute: 1200 }, at: 'loc.two_stools', recall_at: 'loc.two_stools', who: ['pc', 'npc.mira'] } } };
    const hearsay = threadEvents(state, { id: 't20.1', text: 'Dann heard that Alaric is supposed to see Mira about some job', kind: 'request', status: 'open' }, { at, src: { kind: 'narration' } });
    const t = hearsay.events[0].d.thread;
    assert.equal(t.text, 'Mira asked Alaric to meet her at the Two Stools by evening to hear about the courier job');
    assert.equal(t.recall_at, 'loc.two_stools');
    assert.deepEqual([t.report.kind, t.report.text], ['update', 'Dann heard that Alaric is supposed to see Mira about some job']);
    // .281 Etappe 11 (Fable .279 F12, ENT-309; Fachplan C §4.6): a change is the report's typed changed (the world applier
    // checks that a party of it says it), no longer the words of the update: the same words without it stand beside the
    // request, its place stays; with it they replace words and place as before
    const worded = threadEvents(state, { id: 't20.1', text: 'Mira moved the meeting to the mill instead, at midnight', kind: 'request', status: 'open', recall_at: 'loc.mill' }, { at, src: { kind: 'narration' } }).events[0].d.thread;
    assert.deepEqual([worded.text, worded.recall_at, worded.report.kind], ['Mira asked Alaric to meet her at the Two Stools by evening to hear about the courier job', 'loc.two_stools', 'update']);
    const moved = threadEvents(state, { id: 't20.1', text: 'Mira moved the meeting to the mill instead, at midnight', kind: 'request', status: 'open', recall_at: 'loc.mill', changed: true }, { at, src: { kind: 'narration' } }).events[0].d.thread;
    assert.equal(moved.text, 'Mira moved the meeting to the mill instead, at midnight');
    assert.equal(moved.recall_at, 'loc.mill');
});

// ------------------------------------------------------------------------------------------ other lines, the budget
test('C-0 X-03: the person lines use the history with its real side: a foe of a fight is never his comrade; an arrival card carries the history', () => {
    const s = structuredClone(IN_DUNGEON);
    s.entities['npc.c0_bandit'] = { id: 'npc.c0_bandit', kind: 'npc', name: 'Varro', known_name: 'Varro', descriptors: ['bandit'], status: 'alive' };
    memory(s, 'm.c0.bandit', 'Fight at the stair: {pc} with Doran (survived) vs Varro — fled.', { who: ['pc', DORAN, 'npc.c0_bandit'], kind: 'combat', importance: 7 });
    s.memories.at(-1).fight = { allies: [DORAN], foes: ['npc.c0_bandit'], bosses: [], fates: { [DORAN]: 'survived', 'npc.c0_bandit': 'fled' }, pc_dead: false };
    assert.equal(K.sharedHistory(s, 'npc.c0_bandit').fights, null);
    assert.doesNotMatch(K.historyText(s, 'npc.c0_bandit'), /at his side/);
    assert.equal(K.sharedHistory(s, DORAN).fights.count, 4);
    assert.ok(!K.sharedHistory(s, DORAN).fights.fled.includes('npc.c0_bandit'), 'a foe who fled is no comrade who fled');
    const line = K.npcContinuity(s, content, { input: 'Varro', limit: 5 }).find((x) => x.id === 'npc.c0_bandit');
    if (line) assert.doesNotMatch(line.text, /at his side|shared with Alaric: .*fight/);
    // the GO back to the Guild hall: until Arch-Paket 2 the clerk's arrival card carried the history (met, nothing
    // worked); now no arrival card is built (the people of the place are PEOPLE OF lines of a GO, §13.5)
    const out = at(43);
    const ctx = turnContext(structuredClone(at(42)), content, { input: archived[41].mes, lastReply: '', outcome: rec(archived[42])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome, budget: 2600 });
    assert.ok(!ctx.text.split('\n').some((l) => l.startsWith('ARRIVING AT')));
    assert.ok(out);
});

// .281 Etappe 8 (F5a, Fachplan F §3.8, ENT-322): "Kontextplan v2" replaces the social share by the profile's continuity
// quota. The share's own numbers (180/270) are the old packing's and are checked with the plan off (legacy); the same
// situations with the plan on: none in a fight, the quota of the situation, what did not fit named
const legacyCtxOf = (s, input, budget = 2600) => turnContext(structuredClone(s), content, { input, lastReply: '', budget, contextPlan: false });
test('C-0 T-04 (C-F2-B, ENT-137): the social share is the situation\'s and the diagnosis names it: none in a fight, the orientation alone, half again in a conversation; what did not fit is named', () => {
    const fight = at(58);
    assert.ok(fight.encounter, 'M57 opened a fight that M59 ends');
    for (const of of [legacyCtxOf, ctxOf]) {
        const f = of(fight, 'Hm.', 6000).diagnostics.social;
        assert.equal(f.allowance, 0);
        assert.deepEqual(f.entries, []);
        assert.ok(f.dropped.length, 'the people not here who did not fit are named');
    }
    // at the Guild hall after the second turn-in: the people of the Glimmerdeep party are known, not here; the clerk is
    const hall = at(78);
    hall.entities[CLERK].name = 'Hesk'; // a name for the clerk, so that his message can speak to her by it
    const calm = legacyCtxOf(hall, 'Hm.', 6000).diagnostics.social;
    const talk = legacyCtxOf(hall, 'Hesk, any new work on the board?', 6000).diagnostics.social;
    assert.equal(calm.allowance, 180);
    assert.equal(talk.allowance, 270);
    for (const d of [calm, talk]) {
        assert.ok(d.used <= d.allowance);
        assert.ok(['allowance', 'used', 'entries', 'dropped', 'cards'].every((k) => k in d));
    }
    assert.ok(talk.entries.length >= calm.entries.length, 'the larger share keeps at least as many of them');
    // v2: the continuity quota of the situation (a share of the flexible budget), at least as many entries as the share kept
    const calm2 = ctxOf(hall, 'Hm.', 6000).diagnostics, talk2 = ctxOf(hall, 'Hesk, any new work on the board?', 6000).diagnostics;
    for (const d of [calm2, talk2]) {
        assert.ok(d.social.allowance > 0 && d.social.allowance === d.continuity.quota);
        assert.ok(['allowance', 'used', 'entries', 'dropped', 'cards'].every((k) => k in d.social));
        assert.deepEqual([...d.social.entries, ...d.social.dropped].sort(), [...new Set([...d.social.entries, ...d.social.dropped])].sort());
    }
    assert.ok(calm2.social.entries.length >= calm.entries.length && talk2.social.entries.length >= talk.entries.length);
    for (const of of [legacyCtxOf, ctxOf]) {
        const ctx = of(IN_DUNGEON, 'Doran, what do you think?', 6000);
        assert.ok(ctx.diagnostics.social.cards[DORAN].includes('history'));
        assert.ok(!ctx.dropped.includes('resolved') && !ctx.dropped.includes('report'), 'no mechanical must-have gives way');
    }
});

test('C-0 T-01: at the product budget the social share takes no room from the scene: KNOWN PEOPLE never displaces ACTIVE SCENE', () => {
    // replay corpus b17-mage #177 (budget 1400): at .277 KNOWN PEOPLE did not fit and ACTIVE SCENE stayed; a share packed
    // before the scene's own sections would have taken its room (measured with tools/context_measure.mjs)
    const chat = loadRun('b17-mage').chat;
    const { context } = turnBlock(chat, 177, content, { budget: 1400, rulesBudget: 800, contextPlan: false });
    assert.ok(context.sections.some((x) => x.name === 'present'), 'ACTIVE SCENE kept');
    assert.ok(context.diagnostics.social.allowance <= 1400 - context.diagnostics.budgetedTokens + context.diagnostics.social.used);
    // .281 F5a (v2, at the comparison budget 1400 and the first candidate 2400): the scene (S) is packed before continuity
    // (K) beyond the continuity quota, so KNOWN PEOPLE never takes ACTIVE SCENE's place
    for (const contextBudget of [1400, 2400]) {
        const v2 = turnBlock(chat, 177, content, { contextBudget, rulesBudget: 800 }).context;
        assert.ok(v2.sections.some((x) => x.name === 'present'), `${contextBudget}: ACTIVE SCENE kept`);
        assert.ok(!v2.diagnostics.dropped.some((x) => x.name === 'present' && !x.partial), contextBudget);
    }
});
