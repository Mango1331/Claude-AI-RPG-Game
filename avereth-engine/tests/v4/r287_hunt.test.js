// .287 Paket C (main: recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md; User26, testrun_10b/user-20261207-020724-286):
// the search lock (Patch 6, features.js searchedBefore) keeps a static place from being searched again and again; it does
// not stop the hunt. The same search again at an unchanged place goes on when it seeks living beings (a population of the
// place or above that its words name, or a contract's target: pulse.js searchSought, the engine's kind reading) and time
// has passed since it (pulse.js searchGoesOn, GPT-U26-06). Such a repeat finds only what it seeks: no hidden feature, way
// or contract thing (commands.js). Never in a true Dungeon. Over the full data path with the archived answers.
//   V4: the panel counts no refusal without consequence (the changed flag of a sign thread); #audit keeps it.
// "until d847e975" marks a case red on the development head before .287.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { availableActions } from '../../src/action_input.js';
import { runCommands } from '../../src/commands.js';
import { defeatTally } from '../../src/v4/guild.js';
import { searchGoesOn } from '../../src/v4/pulse.js';
import { searchedBefore } from '../../src/v4/features.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const answer = (k) => F.answers[k].content;
const VERGE = 'loc.ashbridge.verge';
const CULVERT = 'loc.ashbridge.verge.culvert_where_the_ditch_deepens';
const HUNT = 'quest.thin_the_ditch_serpents_by_the_verge';
const FOCUS = 'more ditch serpents along the ditch'; // the planner's search of M23 (answer 31): "i continue looking for more"
const state = (chat) => foldChat(chat).state;
const outcome = (t) => rec(t.chat[t.u]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
const actions = (t) => outcome(t).actions.join('\n');
const checks = (t) => rec(t.chat[t.u]).events.filter((e) => e.t === 'check.recorded').map((e) => e.d);
const serpents = (s) => Object.values(s.entities).filter((e) => e.kind === 'creature' && /serpent/.test(e.species || ''));
const living = (s) => serpents(s).filter((e) => e.status !== 'dead');
/** What the extractor reports for a search turn: its minutes, and what the story told besides. */
const report = (minutes, deltas = []) => ({ expected: { 1: { minutes, done: true } }, deltas: [...(minutes ? [{ seq: 1, type: 'time', during: 'scene', evidence: 'He keeps searching the bank', minutes }] : []), ...deltas] });
/** "I continue looking for more" (the planner answer of M23), the story and its report. */
const more = (chat, minutes, deltas = [], reply = 'He keeps searching the bank.') => playTurn(chat, '*i continue looking for more*', reply, { plan: [{ purpose: 'plan', content: answer(31) }], extract: [EXTRACT(report(minutes, deltas))] });
const search = (what, quote) => JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'search', what, minutes: null, until: null, quote }] });
/** For one test: every moderate check (a search) succeeds or fails. */
async function scores(moderate, fn) {
    const was = content.rules.checks.difficulty_scores.moderate;
    content.rules.checks.difficulty_scores.moderate = moderate;
    try { return await fn(); } finally { content.rules.checks.difficulty_scores.moderate = was; }
}
const SURE = 0.0001;
const NEVER = 1e9;
/** M23/M24 played again from the chat as saved up to M22 (Alaric at the culvert, serpent A dead): serpent B is booked (Paket B). */
const playM24 = () => playTurn(F.chat.slice(0, 23), F.chat[23], F.chat[24], { plan: [{ purpose: 'plan', content: answer(31) }], extract: [EXTRACT(answer(33))] });
/** Basic attacks from the HUD until the creature is dead. */
async function kill(chat, id) {
    for (let k = 0; k < 12 && state(chat).entities[id].status !== 'dead'; k++) {
        const s = state(chat);
        const text = `Basic Attack → ${id}`;
        const player = { name: 'You', is_user: true, is_system: false, send_date: '', mes: text, extra: { avereth_action_input: { v: 1, id: `a${chat.length}`, revision: 1, origin: F.chat[19].extra.avereth_action_input?.origin || {}, base_revision: 'x', encounter: s.encounter?.id || null, mode: 'hud_roleplay', selection: { id: `s${chat.length}`, kind: 'attack', skill: 'mage.basic_attack', approach: false, target: id }, text, label: text } } };
        chat = (await playTurn(chat, player, 'Frost and stone; the serpent writhes.', { plan: [], extract: [EXTRACT({ expected: {}, deltas: [] })] })).chat;
    }
    assert.equal(state(chat).entities[id].status, 'dead');
    return chat;
}
/** A third serpent the story shows further along the bank, of the verge's population. */
const third = { seq: 2, type: 'creature.new', ref: 'mon.ditch_serpent_3', species: 'ditch serpent', across: 'a thin grey serpent lies coiled in the reeds', anchor: 'serpent', desc: ['thin and grey, coiled in the reeds'], count: 1, present: true, band: 'MEDIUM', stronger: false, threat: null, population: VERGE, life_stage: 'adult', scene: VERGE };
const THIRD = 'He keeps searching the bank. Further along, a thin grey serpent lies coiled in the reeds.';

test('C1 as played (U26 M24 → next turn): the find the story claimed and the engine did not book is not used up – "I continue looking for more" ten minutes later rolls again (until d847e975)', async () => {
    const base = F.chat.slice(0, 25); // M24 as archived: the second serpent refused, the search recorded as a success
    const s = state(base);
    assert.equal(s.scene.at, CULVERT);
    assert.deepEqual(living(s).map((e) => e.id), [], 'nothing booked from the claimed find');
    assert.equal(s.searches.at(-1).success, true);
    const t = await more(base, 10);
    assert.doesNotMatch(actions(t), /SEARCHED ALREADY/);
    assert.match(actions(t), /SEARCH CHECK .*→ (SUCCESS|FAILURE)/);
    assert.equal(checks(t).length, 1, 'one roll');
    assert.deepEqual([checks(t)[0].search, checks(t)[0].at], [true, CULVERT]);
});

test('C2 several animals of the population one after another: B found and killed, the same search later finds a third that is booked from the verge\'s population; the contract keeps its count and its one objective', async () => {
    let chat = (await playM24()).chat;
    const b = living(state(chat))[0];
    assert.equal(b?.population_at, VERGE);
    chat = await kill(chat, b.id);
    const q0 = structuredClone(state(chat).quests[HUNT]);
    assert.deepEqual(defeatTally(state(chat), content, q0).map((x) => [x.done, x.qty]), [[2, 3]], 'A and B count');
    const t = await scores(SURE, () => more(chat, 10, [third], THIRD));
    assert.match(actions(t), /SEARCH CHECK .*→ SUCCESS/);
    const s = state(t.chat);
    const c = living(s);
    assert.equal(c.length, 1, 'the third serpent is booked');
    assert.equal(c[0].population_at, VERGE);
    assert.ok(s.scene.present.includes(c[0].id));
    assert.ok(availableActions(s, content).targets.some((x) => x.id === c[0].id || x.target === c[0].id || /Ditch Serpent/.test(x.label)));
    chat = await kill(t.chat, c[0].id);
    const done = state(chat);
    assert.deepEqual(defeatTally(done, content, done.quests[HUNT]).map((x) => [x.done, x.qty]), [[3, 3]]);
    // the hunt is done; the habitat keeps its animals (no kill-consumption bookkeeping, canon §Jagden), the search still
    // goes on – and the contract gains no new target or count from it
    const t2 = await scores(SURE, () => more(chat, 10));
    assert.doesNotMatch(actions(t2), /SEARCHED ALREADY/);
    const after = state(t2.chat);
    assert.deepEqual(after.quests[HUNT].objectives, q0.objectives);
    assert.deepEqual(Object.keys(after.quests).sort(), Object.keys(q0 && state(F.chat.slice(0, 25)).quests).sort(), 'no new contract');
});

test('C1 after a failure the hunt goes on with its time; a repeat with no time since the last search is no free roll', async () => {
    const base = F.chat.slice(0, 25);
    const t1 = await scores(NEVER, () => more(base, 15));
    assert.match(actions(t1), /→ FAILURE/);
    assert.equal(state(t1.chat).clock.minute, state(base).clock.minute + 15, 'the failed search took its time');
    const t2 = await scores(NEVER, () => more(t1.chat, 0));
    assert.match(actions(t2), /→ FAILURE/, 'the hunt goes on after the failure');
    assert.equal(checks(t2).length, 1);
    // t2 booked no minutes: nothing has passed since it, the same search is no new roll
    const t3 = await scores(SURE, () => more(t2.chat, 10));
    assert.match(actions(t3), /SEARCHED ALREADY/);
    assert.deepEqual(checks(t3), []);
});

test('C1 a static search stays Patch 6\'s: a carter coming by changes nothing at the culvert – the same search for something hidden there is no new roll; the hunt is no way round it', async () => {
    const base = F.chat.slice(0, 25);
    const look = (chat) => playTurn(chat, '*i search the culvert for anything hidden*', 'He searches the culvert.', { plan: [{ purpose: 'plan', content: search('the culvert for anything hidden', 'i search the culvert for anything hidden') }], extract: [EXTRACT(report(10))] });
    const t1 = await look(base);
    assert.equal(checks(t1).length, 1);
    const carter = { expected: {}, deltas: [{ seq: 1, type: 'time', during: 'scene', evidence: 'A carter comes along the road', minutes: 15 }, { seq: 2, type: 'person.new', ref: 'npc.carter', name: null, role: 'carter', desc: ['a carter with a mule'], present: true, relevant: true, threat: false, band: 'SHORT' }] };
    const t2 = await playTurn(t1.chat, '*i wait*', 'A carter comes along the road with a mule.', { plan: [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'wait', minutes: 15, until: null, quote: 'i wait' }] }) }], extract: [EXTRACT(carter)] });
    assert.ok(state(t2.chat).scene.present.includes('npc.carter'), 'the carter is there');
    const t3 = await look(t2.chat);
    assert.match(actions(t3), /SEARCHED ALREADY/);
    assert.deepEqual(checks(t3), []);
});

test('C1 a hunt that goes on finds only what it seeks: a hidden snare at the culvert stays hidden (another search there still finds it)', async () => {
    const base = F.chat.slice(0, 25);
    const snare = { seq: 1, type: 'feature', feature: 'old wire snare in the reeds', name: 'old wire snare in the reeds', kind: 'hazard', hidden: true, status: null, trigger: 'touch', stat: 'AGI', difficulty: null, harm: null };
    // the story tells of the snare he does not see
    const t0 = await playTurn(base, '*i look around*', 'Reeds, mud and the culvert; he does not see the old wire snare in the reeds.', { plan: [{ purpose: 'plan', content: JSON.stringify({ commands: [] }) }], extract: [EXTRACT({ expected: {}, deltas: [snare] })] });
    const wire = Object.values(state(t0.chat).features || {}).find((f) => /snare/.test(f.name));
    assert.ok(wire?.hidden && wire.at === CULVERT, 'a hidden snare at the culvert');
    // the place has changed since M24: the same search is a new one, and fails
    const t1 = await scores(NEVER, () => more(t0.chat, 10));
    assert.doesNotMatch(actions(t1), /SEARCHED ALREADY/);
    assert.match(actions(t1), /→ FAILURE/);
    // ten minutes later the hunt goes on and succeeds: it seeks serpents, the snare stays hidden
    const t2 = await scores(SURE, () => more(t1.chat, 10));
    assert.match(actions(t2), /→ SUCCESS/);
    assert.doesNotMatch(actions(t2), /snare/);
    assert.equal(state(t2.chat).features[wire.id].hidden, true);
    assert.equal(checks(t2)[0].found, null);
    // what the search lock was for stays: a search for what is hidden there is another search and finds it
    const t3 = await scores(SURE, () => playTurn(t2.chat, '*i search the reeds for traps*', 'He searches the reeds.', { plan: [{ purpose: 'plan', content: search('the reeds for traps', 'i search the reeds for traps') }], extract: [EXTRACT(report(10))] }));
    assert.match(actions(t3), /SUCCESS — he finds old wire snare/);
    assert.equal(state(t3.chat).features[wire.id].hidden, false);
});

test('C1 the rule itself: a population its words name and time since; never in a true Dungeon, never for what no population or contract is, never without time', async () => {
    const t = await more(F.chat.slice(0, 25), 10);
    const s = state(t.chat.slice(0, t.u)); // before the follow-up: the archived M24 search, ten minutes ago
    const prior = searchedBefore(s, CULVERT, FOCUS);
    assert.ok(prior, 'the M24 search, the place unchanged');
    assert.equal(searchGoesOn(s, content, prior, CULVERT, FOCUS), true);
    assert.equal(searchGoesOn(s, content, prior, CULVERT, 'the culvert for anything hidden'), false, 'no population named');
    assert.equal(searchGoesOn(s, content, prior, CULVERT, 'the carter'), false, 'a person is no population');
    assert.equal(searchGoesOn(s, content, { ...prior, minute: s.clock.minute }, CULVERT, FOCUS), false, 'no time since');
    assert.equal(searchGoesOn(s, content, null, CULVERT, FOCUS), false);
    const dungeon = structuredClone(s);
    dungeon.places[VERGE].dungeon = { real: true };
    assert.equal(searchGoesOn(dungeon, content, prior, CULVERT, FOCUS), false, 'a true Dungeon keeps its own foes');
});

test('C1 save and revision: the search memory folds the same after a save round trip; a revision of the hunt turn takes its search with it', async () => {
    const base = F.chat.slice(0, 25);
    const t1 = await scores(NEVER, () => more(base, 10));
    const t2 = await scores(NEVER, () => more(t1.chat, 0));
    const saved = JSON.parse(JSON.stringify(t2.chat));
    assert.deepEqual(state(saved).searches, state(t2.chat).searches);
    assert.deepEqual(state(saved).clock, state(t2.chat).clock);
    // the save round trip keeps the lock where it was (no time since t2's search)
    const again = await more(saved, 10);
    assert.match(actions(again), /SEARCHED ALREADY/);
    // a revision (swipe, regenerate, edit) of t2 removes its search: the follow-up of t1 rolls again
    assert.deepEqual(state(t1.chat).searches, state(t2.chat.slice(0, t2.u)).searches);
    const redo = await scores(SURE, () => more(t2.chat.slice(0, t2.u), 10));
    assert.match(actions(redo), /→ SUCCESS/);
});

test('V4 (U26 M24): the refused changed flag of a sign thread stays out of the panel\'s count; #audit keeps it', async () => {
    const t = await playM24();
    const r = rec(t.chat[t.x]);
    const thread = (r.rejected || []).filter((x) => x.rule === 'thread_change');
    assert.equal(thread.length, 1, 'the refusal is recorded');
    const other = (r.rejected || []).filter((x) => x.rule !== 'thread_change');
    const panel = String(r.panel || '');
    if (other.length) assert.match(panel, new RegExp(`ENGINE REFUSED ${other.length} reported change`));
    else assert.doesNotMatch(panel, /ENGINE REFUSED/);
    assert.doesNotMatch(panel, /thread_change/);
    const audit = runCommands(state(t.chat), content, '#audit').panels.join('\n');
    assert.match(audit, /Rejected world report \[thread_change\]/);
});
