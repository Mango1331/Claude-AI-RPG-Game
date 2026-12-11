// .287 GPT-287-04 (main: recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md; User26, testrun_10b/user-20261207-020724-286):
// the User26 hunt played through as one chain on its own state, never back to an archived intermediate state: the start
// before M17, the first search (M17/M18, the original first extractor answer, no repair, no new place), the first fight,
// the second search, the second fight, the third search and the third fight, the contract's count, a save round trip and
// the way back to the desk with the turn-in.
// Answers: ORIGINAL marks an archived answer of the ST log (fixture user26_286_originals: 23 planner M17, 25 extractor M18
// first answer, 28/30 extractor M20/M22, 31 planner M23, 33 extractor M24) on the chain's own state; REUSED the original
// planner answer for the same words again; SCRIPTED an answer the archive does not have (after M24). Rolls are the
// engine's own on this chain (no forced check).
// "until fc7a5c4d" marks a step red on the .287 head before the GPT corrections.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { availableActions } from '../../src/action_input.js';
import { defeatTally, contractReady } from '../../src/v4/guild.js';
import { areaChat } from '../helpers/area_model.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const answer = (k) => F.answers[k].content;
const VERGE = 'loc.ashbridge.verge';
const HALL = 'loc.ashbridge.guild_hall';
const Q = 'quest.thin_the_ditch_serpents_by_the_verge';
// ADAPTED (Arch-P3, area model): User26 was recorded before the area model (the serpents a population of the verge site,
// the hunt by place, no Umland around Ashbridge); the chain starts on the recording carried over to it
// (tests/helpers/area_model.js): the verge lies in Ashbridge's countryside, the area the serpents live and are counted in
const UMLAND = 'loc.ashbridge.umland';
const state = (chat) => foldChat(chat).state;
const record = (t, i) => rec(t.chat[i]);
const actions = (t) => record(t, t.u).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.actions.join('\n');
const checks = (t) => record(t, t.u).events.filter((e) => e.t === 'check.recorded').map((e) => e.d);
const rejected = (t) => (record(t, t.x).rejected || []).map((x) => `${x.type}:${x.rule}`);
const created = (t) => [t.u, t.x].flatMap((i) => (record(t, i).events || []).filter((e) => e.t === 'place.created').map((e) => e.d.place.id));
const living = (s) => Object.values(s.entities).filter((e) => e.kind === 'creature' && /serpent/.test(e.species || '') && e.status !== 'dead');
const tally = (s) => defeatTally(s, content, s.quests[Q])[0];
const targets = (s) => availableActions(s, content).targets.map((t) => `${t.label}@${t.band}`);
/** SCRIPTED: Basic Attacks from the HUD (as M19/M21 were) until the creature is dead; the story and report say no more. */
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

test('GPT-287-04: User26 played through on its own state – three searches, three fights, the count 3/3, a save round trip and the turn-in at the desk (until fc7a5c4d: the third search took no time)', async () => {
    // 1. the start before M17: on the verge, the contract taken, nothing hunted or searched yet
    const start = areaChat(F.chat, (c) => foldChat(c), 17).slice(0, 17); // ADAPTED (Arch-P3, area model): see UMLAND
    let s = state(start);
    assert.equal(s.scene.at, VERGE);
    assert.deepEqual([s.quests[Q].status, tally(s).done, tally(s).qty], ['active', 0, 3]);
    assert.deepEqual([living(s).length, (s.searches || []).length], [0, 0]);
    const day = Math.floor(s.clock.minute / 1440);

    // 2. the first search, M17/M18: ORIGINAL planner answer 23 and the ORIGINAL first extractor answer 25 – no repair round,
    // no new place; the serpent at his own verge
    const m18 = await playTurn(start, F.chat[17], F.chat[18], { plan: [{ purpose: 'plan', content: answer(23) }], extract: [EXTRACT(answer(25))] });
    assert.deepEqual(m18.asked, { plan: ['plan'], extract: ['extract'] }, 'no repair round');
    assert.deepEqual(created(m18), [], 'no new place');
    s = state(m18.chat);
    assert.equal(s.scene.at, VERGE);
    assert.deepEqual(targets(s), ['Ditch Serpent A@SHORT']);
    const a = living(s)[0].id;

    // 3. the first fight: the ORIGINAL HUD attacks M19 and M21 with their ORIGINAL replies and extractor answers 28 and 30
    const m20 = await playTurn(m18.chat, F.chat[19], F.chat[20], { plan: [], extract: [EXTRACT(answer(28))] });
    assert.ok(state(m20.chat).encounter, 'the fight is on');
    const m22 = await playTurn(m20.chat, F.chat[21], F.chat[22], { plan: [], extract: [EXTRACT(answer(30))] });
    s = state(m22.chat);
    assert.equal(s.entities[a].status, 'dead');
    assert.deepEqual([!!s.encounter, tally(s).done], [false, 1]);

    // 4. the second search, M23/M24: ORIGINAL planner answer 31 and ORIGINAL extractor answer 33 – rolled on this chain, the
    // second serpent booked at the verge where he stands; the answer's own ten minutes, nothing on top
    const m24 = await playTurn(m22.chat, F.chat[23], F.chat[24], { plan: [{ purpose: 'plan', content: answer(31) }], extract: [EXTRACT(answer(33))] });
    // ADAPTED (N10-01, ENT-443): an ordinary hunt is no check; his hunt goes on and reaches the serpent
    assert.match(actions(m24), /HUNT — an ordinary hunt, no roll → SUCCESS/);
    assert.deepEqual(rejected(m24).filter((r) => /creature|scene_context/.test(r)), []);
    s = state(m24.chat);
    assert.equal(s.clock.minute, state(m22.chat).clock.minute + 10);
    const [b] = living(s);
    assert.ok(b && s.scene.present.includes(b.id) && b.habitat === UMLAND, 'serpent B, of the verge\'s population, in his scene'); // ADAPTED (Arch-P3, area model)
    assert.deepEqual(targets(s), ['Ditch Serpent B@MEDIUM']);

    // 5. the second fight (SCRIPTED: the archive ends with M24)
    let chat = await kill(m24.chat, b.id);
    assert.equal(tally(state(chat)).done, 2);

    // 6. the third search: the same words, the REUSED planner answer 31; SCRIPTED story and report – a third serpent of the
    // verge, no minutes told: the hunt goes on (no lock, no wait turn) and takes the engine's minimum (GPT-287-02)
    const third = { seq: 1, type: 'creature.new', ref: 'mon.ditch_serpent_3', species: 'ditch serpent', across: 'a thin grey serpent lies coiled in the reeds', anchor: 'serpent', desc: ['thin and grey, coiled in the reeds'], count: 1, present: true, band: 'MEDIUM', stronger: false, threat: null, life_stage: 'adult', scene: VERGE }; // ADAPTED (Arch-P3, area model): no population named
    const before3 = state(chat);
    const s3 = await playTurn(chat, '*i continue looking for more*', 'He keeps searching the bank. Further along, a thin grey serpent lies coiled in the reeds.', { plan: [{ purpose: 'plan', content: answer(31) }], extract: [EXTRACT({ expected: {}, deltas: [third] })] });
    assert.doesNotMatch(actions(s3), /SEARCHED ALREADY/);
    assert.equal(checks(s3).length, 1);
    s = state(s3.chat);
    assert.equal(s.clock.minute, before3.clock.minute + content.rules.time.engine_clock.go_min_same_settlement, 'until fc7a5c4d: no minutes');
    const [c] = living(s);
    assert.ok(c && c.habitat === UMLAND && s.scene.present.includes(c.id)); // ADAPTED (Arch-P3, area model)

    // 7. the third fight (SCRIPTED) and the contract's count: three of three, ready at the desk
    chat = await kill(s3.chat, c.id);
    s = state(chat);
    assert.deepEqual([tally(s).done, tally(s).killed], [3, 3]);
    assert.equal(contractReady(s, content, s.quests[Q], { c: true }).ok, true);
    assert.equal(s.quests[Q].status, 'active', 'paid only at the desk');
    assert.deepEqual(s.searches.filter((x) => x.at === VERGE).map((x) => x.success), [true, true]);

    // 8. a save round trip folds the same; the way back and the turn-in in one message (SCRIPTED planner, story and report):
    // the desk pays once; the hall's board of the day stands (no generator call)
    const saved = JSON.parse(JSON.stringify(chat));
    assert.deepEqual(state(saved), s);
    const coin = s.entities.pc.sheet.gold;
    const plan = JSON.stringify({ commands: [{ seq: 1, type: 'go', to: HALL, quote: 'i head back to the Guild hall' }, { seq: 2, type: 'quest.turn_in', quest: Q, quote: 'turn in the serpent contract' }] });
    const back = await playTurn(saved, '*i head back to the Guild hall and turn in the serpent contract*', 'He walks back into Ashbridge, up to the Guild desk, and the clerk counts the kills against the slip.',
        { plan: [{ purpose: 'plan', content: plan }], extract: [EXTRACT({ expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'He walks back into Ashbridge', minutes: 40 }, { seq: 2, type: 'arrive', at: HALL, with: null, forced_by: null }] })] });
    assert.deepEqual(back.asked, { plan: ['plan'], extract: ['extract'] });
    s = state(back.chat);
    assert.deepEqual([s.scene.at, s.quests[Q].status, s.entities.pc.sheet.gold], [HALL, 'completed', coin + 70]);
    assert.equal(Math.floor(s.clock.minute / 1440), day, 'all on the day it began');
    assert.deepEqual(state(JSON.parse(JSON.stringify(back.chat))), s);
});
