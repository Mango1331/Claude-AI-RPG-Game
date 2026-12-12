// Ported from K3 (ac67d8aa, tests/v4/k1_search_results.test.js) with Arch-Paket 3 (§13.4.5, §13.9): huntOwed, unreceived
// search results and their resumption, on the area model.
// GPT-K-02 (K1). What a search actually turned up, after an extractor failure as after an applied reply: a hunt takes its
// time on either path (one rule: pulse.js huntOwed), a successful roll the world never received is taken up by the very next
// same search without a new roll, and the searched-already line tells the recorded result, never a find nobody booked.
// User26 as archived up to M22 (Alaric at the culvert of the verge, a ditch serpent contract active); the searches, the
// stories and the extractor answers are synthetic and local. An empty extractor queue is a total extractor failure.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { persistView } from '../../src/v4/persist_view.js';
import { areaChat } from '../helpers/area_model.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
// ADAPTED (Arch-P3, area model): User26 was recorded before the area model (the serpents a population of the verge site, no
// Umland around Ashbridge); the prefix is the recording carried over to it (tests/helpers/area_model.js areaChat), the
// verge in Ashbridge's countryside, the area the serpents live in
const base = areaChat(F.chat, (c) => foldChat(c), 23).slice(0, 23);
const CULVERT = 'loc.ashbridge.verge.culvert_where_the_ditch_deepens';
const HALL = 'loc.ashbridge.guild_hall';
const state = (chat) => foldChat(chat).state;
const saved = (chat) => {
    const reloaded = foldChat(JSON.parse(JSON.stringify(persistView(chat))));
    assert.deepEqual(reloaded.errors, []);
    assert.deepEqual(reloaded.state, state(chat));
    return reloaded.state;
};
const outcome = (t) => rec(t.chat[t.u]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
const actions = (t) => outcome(t).actions.join('\n');
const checks = (t) => rec(t.chat[t.u]).events.filter((e) => e.t === 'check.recorded' && e.d.search).map((e) => e.d);
const minutes = (t) => state(t.chat).clock.minute - state(t.chat.slice(0, t.u)).clock.minute;
const search = (what, quote) => PLAN([{ seq: 1, type: 'activity', kind: 'search', what, quote }]);
const quiet = EXTRACT({ expected: { 1: { minutes: 0, done: true } }, deltas: [] });
const MIN = content.rules.time.engine_clock.go_min_same_settlement;
const turn = (chat, quote, what, extract) => playTurn(chat, quote, 'He searched.', { plan: [search(what, quote)], extract });
async function scores(moderate, fn) {
    const was = content.rules.checks.difficulty_scores.moderate;
    content.rules.checks.difficulty_scores.moderate = moderate;
    try { return await fn(); } finally { content.rules.checks.difficulty_scores.moderate = was; }
}
const SURE = 0.0001;
const NEVER = 1e9;
const HUNT = ['i continue looking for more', 'more ditch serpents along the ditch'];
const AREA = ['I search the area', 'the area'];
// N10.1 (ENT-446): an ordinary search rolls nothing; only something truly hidden at stake is rolled for. A hidden stone the
// story establishes at the culvert, for the K1 cases of a rolled search
const STONE = { seq: 1, type: 'feature', feature: 'loose stone in the culvert wall', name: 'loose stone in the culvert wall', kind: 'obstacle', hidden: true, status: null, trigger: null, stat: null, difficulty: null, harm: null };
const stone = () => playTurn(base, 'I look at the culvert', 'He looked at the culvert; the water gurgles past the old stones.', {
    plan: [PLAN([{ seq: 1, type: 'activity', kind: 'look', what: 'the culvert', quote: 'I look at the culvert' }])],
    extract: [EXTRACT({ expected: { 1: { minutes: 0, done: true } }, deltas: [STONE] })],
});

test('K1 search: a free hunt takes its time also when its reply was never applied, and goes on later', () => scores(NEVER, async () => {
    const first = await turn(base, ...HUNT, [quiet]);
    const failed = await turn(first.chat, ...HUNT, []);
    assert.equal(rec(failed.chat[failed.x]).extraction.status, 'failed');
    assert.equal(checks(failed).length, 1);
    // ADAPTED (N10-01, ENT-443): no roll; after his first hunt here the one that goes on has its quarry, the animal itself
    assert.deepEqual([checks(failed)[0].roll, checks(failed)[0].quarry?.goal], [null, 'individual'], 'a hunt that goes on: its quarry, no roll');
    assert.equal(minutes(failed), MIN, 'the hunt he rolled took its minimum');
    const again = await turn(failed.chat, ...HUNT, [quiet]);
    assert.doesNotMatch(actions(again), /SEARCHED ALREADY/);
    assert.equal(checks(again).length, 1, 'it goes on with its own roll, time having passed');
    saved(again.chat);
}));

// ADAPTED N10.1 (ENT-446): an ordinary search of "the area" rolls nothing any more, so there is no roll to take up: the
// next same search after a reply the world never received is simply done again, free; once received it is done
test('K1 search: an ordinary search whose reply was never applied is simply done again by the very next same search, no roll either time', () => scores(SURE, async () => {
    const failed = await turn(base, ...AREA, []);
    assert.equal(rec(failed.chat[failed.x]).extraction.status, 'failed');
    const [first] = checks(failed);
    assert.deepEqual([first.success, first.roll, first.stat], [true, null, null], 'an ordinary search, no roll');
    const again = await turn(failed.chat, ...AREA, [quiet]);
    assert.doesNotMatch(actions(again), /SEARCHED ALREADY/);
    assert.doesNotMatch(actions(again), /d100/, 'no roll');
    assert.match(actions(again), /SEARCH — an ordinary search, no roll → OPEN/);
    assert.equal(checks(again).length, 1);
    // once the world received it, the search is done like any other, and says what it was
    const done = await turn(again.chat, ...AREA, [quiet]);
    assert.match(actions(done), /SEARCHED ALREADY/);
    assert.doesNotMatch(actions(done), /found what there was to find/);
    assert.equal(checks(done).length, 0);
    saved(done.chat);
}));

// ADAPTED N10.1 (ENT-446): a rolled search is one for something hidden at stake (the stone); its success books the find
// even when the reply fails, so the next same search says what it found – no new roll, nothing found twice
test('K1 search: a rolled search for something hidden books its find also when its reply was never applied; the same search again rolls nothing', () => scores(SURE, async () => {
    const at = await stone();
    const failed = await turn(at.chat, ...AREA, []);
    assert.equal(rec(failed.chat[failed.x]).extraction.status, 'failed');
    const [roll] = checks(failed);
    assert.deepEqual([roll.stat, roll.success, roll.hidden_success, roll.found], ['PER', true, true, 'feat.1']);
    const next = await turn(failed.chat, ...AREA, [quiet]);
    assert.match(actions(next), /SEARCHED ALREADY[^\n]*found loose stone in the culvert wall/);
    assert.doesNotMatch(actions(next), /d100/, 'no new roll');
    assert.equal(checks(next).length, 0);
    saved(next.chat);
}));

test('K1 search: an applied success, a failure or a later different step leave no open roll and claim no find', () => scores(SURE, async () => {
    const applied = await turn(base, ...AREA, [quiet]);
    const repeat = await turn(applied.chat, ...AREA, [quiet]);
    assert.match(actions(repeat), /SEARCHED ALREADY/);
    assert.doesNotMatch(actions(repeat), /found what there was to find/);
    assert.equal(checks(repeat).length, 0);
    // a failed extraction, then another action first: the search is not kept open for later
    const failed = await turn(base, ...AREA, []);
    const between = await playTurn(failed.chat, 'I wait a moment', 'He waited.', { plan: [PLAN([])], extract: [EXTRACT({ expected: {}, deltas: [] })] });
    const later = await turn(between.chat, ...AREA, [quiet]);
    assert.match(actions(later), /SEARCHED ALREADY/);
    assert.equal(checks(later).length, 0);
    // ADAPTED N10.1 (ENT-446): a failed roll needs something hidden at stake (the stone); it is never rolled again for free
    await scores(NEVER, async () => {
        const at = await stone();
        const miss = await turn(at.chat, ...AREA, []);
        assert.deepEqual([checks(miss)[0].stat, checks(miss)[0].hidden_success], ['PER', false]);
        const next = await turn(miss.chat, ...AREA, [quiet]);
        assert.match(actions(next), /SEARCHED ALREADY[^\n]*found nothing/);
        assert.equal(checks(next).length, 0, 'a failed roll is never rolled again for free');
    });
}));

// Arch-Paket 4 (§13.7.4): adapted expectation – a reply without any usable line no longer leaves the world as before it:
// the turn's standard results are booked (the default arrival of his way, Arch-P3), so the search held for that arrival is
// done there, once, and takes its time; the record is failed + incomplete and nothing is booked twice
test('K1 search/Arch-P4: a search held for an arrival of a failed reply is done at the default arrival, once, with its time', () => scores(SURE, async () => {
    const back = await playTurn(base, 'I go to the guild hall', 'I walked into the guild hall.', {
        plan: [PLAN([{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' }])],
        extract: [EXTRACT({ scene: HALL, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, step: 1, evidence: 'walked into the guild hall' }] })],
    });
    const cmd = [{ seq: 1, type: 'go', to: CULVERT, quote: 'I walk to the culvert' }, { seq: 2, type: 'activity', kind: 'search', what: 'the area', quote: 'I search the area' }];
    const t = await playTurn(back.chat, 'I walk to the culvert, then I search the area', 'He walked to the culvert and searched.', { plan: [PLAN(cmd)], extract: [] });
    assert.deepEqual(t.asked.extract, ['extract', 'extract_emergency']);
    assert.equal(rec(t.chat[t.x]).extraction.status, 'failed');
    assert.equal(rec(t.chat[t.x]).extraction.incomplete, true);
    const s = saved(t.chat);
    assert.equal(s.scene.at, CULVERT, 'the default arrival stands');
    assert.equal((s.searches || []).filter((x) => x.turn === s.turn).length, 1, 'the held search is done there once');
    assert.ok(minutes(t) > 0, 'the way and the search took their time');
}));
