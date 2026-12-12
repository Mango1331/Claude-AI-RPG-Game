// N10.1 (ENT-446; main: recherche/AVERETH_N10_JAGDSUCHE_UND_PER.md, section N10.1): user decision – a search rolls
// nothing by default. Ordinary searches, hunts, exploration and following tracks are the narrator's, whatever population,
// contract or wording; no keyword list tells a hunt apart. Only the targeted discovery of something truly hidden – an
// engine-hidden thing at stake (hidden cache or treasure, trap, secret passage, a contract's thing) – is a PER check, and
// that roll decides only it. The engine keeps the creatures' identity and values, Dungeon populations, combat, possession,
// quest progress and rewards. Played over the full data path on User26's recording (Ashbridge verge, ditch serpents).
// "until ad27c757" marks a case red on N10.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, EXTRACT } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { areaChat } from '../helpers/area_model.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const START = areaChat(F.chat, (c) => foldChat(c), 17).slice(0, 17);
const state = (chat) => foldChat(chat).state;
const outcome = (t) => rec(t.chat[t.u]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
const actions = (t) => outcome(t).actions.join('\n');
const checks = (t) => rec(t.chat[t.u]).events.filter((e) => e.t === 'check.recorded').map((e) => e.d);
const plan = (...commands) => JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, ...(c.type === 'activity' ? { minutes: null, until: null } : {}), ...c })) });
const search = (what, quote) => ({ type: 'activity', kind: 'search', what, quote });
const report = (minutes, deltas = []) => ({ expected: { 1: { minutes, done: true } }, deltas: [{ seq: 1, type: 'time', during: 'scene', evidence: 'He searches', minutes }, ...deltas] });
const NEVER = 1e9;
const SURE = 0.0001;
/** For one test: every moderate check (a search) fails or succeeds. */
async function scores(moderate, fn) {
    const was = content.rules.checks.difficulty_scores.moderate;
    content.rules.checks.difficulty_scores.moderate = moderate;
    try { return await fn(); } finally { content.rules.checks.difficulty_scores.moderate = was; }
}
const searching = (chat, quote, what, prose = 'He searches.', deltas = []) =>
    scores(NEVER, () => playTurn(chat, `*${quote}*`, prose, { plan: [{ purpose: 'plan', content: plan(search(what, quote)) }], extract: [EXTRACT(report(10, deltas))] }));
/** An ordinary search: no die anywhere, the narrator's open line, his time spent. */
function free(t, kind = 'SEARCH') {
    const line = actions(t);
    assert.doesNotMatch(line, /SEARCH CHECK|PER \d+ vs|d100|FAILURE|NOT FOUND/, 'no roll, no failure');
    assert.match(line, new RegExp(`${kind} — an ordinary ${kind === 'HUNT' ? 'hunt' : 'search'}, no roll`));
    const c = checks(t).filter((x) => x.search);
    assert.equal(c.length, 1);
    assert.deepEqual([c[0].stat, c[0].roll, c[0].success, c[0].hidden_success], [null, null, true, undefined]);
    assert.ok(state(t.chat).searches.at(-1).free, 'remembered as an ordinary search');
}
const feature = (name, kind, more = {}) => ({ seq: 1, type: 'feature', feature: name, name, kind, hidden: true, status: null, trigger: null, stat: null, difficulty: null, harm: null, ...more });
/** The culvert with something hidden there the story established (the player does not know it). */
async function hiddenHere(deltas) {
    const t = await playTurn(START, '*i look around*', 'Reeds, mud and the culvert.', { plan: [{ purpose: 'plan', content: JSON.stringify({ commands: [] }) }], extract: [EXTRACT({ expected: {}, deltas })] });
    return t.chat;
}

test('N10.1 a general search for animals or monsters rolls nothing, even where every check would fail (until ad27c757)', async () => {
    for (const [quote, what] of [['i search the verge for animals', 'animals'], ['i look around for monsters', 'monsters'], ['i search the area for any creatures', 'any creatures']]) {
        const t = await searching(START, quote, what);
        free(t);
        assert.match(actions(t), /OPEN — tell concretely what he finds that is there to be found[^\n]*a creature the place holds/);
    }
});

test('N10.1 a hunt without a contract for it and without a known population rolls nothing; the narrator decides (until ad27c757)', async () => {
    const s = state(START);
    assert.ok(!Object.values(s.quests || {}).some((q) => q.status === 'active' && /boar/.test(JSON.stringify(q.objectives || []))), 'no contract for boars');
    const t = await searching(START, 'i hunt for wild boars along the ditch', 'wild boars');
    free(t);
    assert.deepEqual(outcome(t).auth?.pulse?.sought || [], [], 'the engine seeks no population of its own for it');
    assert.ok(outcome(t).auth?.pulse, 'the pulse ran (the assertion above is not vacuous)');
});

test('N10.1 following visible tracks rolls nothing, also outside any hunt (until ad27c757)', async () => {
    for (const [quote, what] of [['i follow the tracks in the mud', 'the tracks in the mud'], ['i follow the hoofprints toward the road', 'the hoofprints toward the road']]) {
        const t = await searching(START, quote, what);
        free(t);
    }
});

test('N10.1 ordinary exploration rolls nothing (until ad27c757)', async () => {
    for (const [quote, what] of [['i search the area', 'the area'], ['i look around the culvert', 'the culvert'], ['i search the reeds', 'the reeds']]) {
        free(await searching(START, quote, what));
    }
});

// the secret passage: n10_hunt_search.test.js (a hidden way in the catacombs); the contract's thing: d4_recovery.test.js
test('N10.1 the targeted discovery of something truly hidden still rolls PER: a hidden cache, a trap – a failure leaves it hidden, a success finds it, the same search is not rolled again', async () => {
    const CACHE = feature('oilcloth bundle hidden under a loose culvert stone', 'obstacle');
    const TRAP = feature('old wire snare in the reeds', 'hazard', { trigger: 'touch', stat: 'AGI' });
    const cases = [
        ['i search the culvert for a hidden cache', 'the culvert for a hidden cache', [CACHE], (s) => Object.values(s.features).find((f) => /oilcloth/.test(f.name))?.hidden, /SUCCESS — he finds oilcloth bundle/],
        ['i search the reeds for traps', 'the reeds for traps', [TRAP], (s) => Object.values(s.features).find((f) => /snare/.test(f.name))?.hidden, /SUCCESS — he finds old wire snare/],
    ];
    for (const [quote, what, deltas, hiddenOf, found] of cases) {
        const chat = await hiddenHere(deltas);
        assert.equal(hiddenOf(state(chat)), true);
        const miss = await searching(chat, quote, what);
        assert.match(actions(miss), /SEARCH CHECK for what is hidden here \(PER \d+ vs \d+\).*NOT FOUND — nothing hidden is found this way/);
        assert.deepEqual([checks(miss)[0].stat, checks(miss)[0].hidden_success], ['PER', false]);
        assert.equal(hiddenOf(state(miss.chat)), true, 'stays hidden');
        const t = await scores(SURE, () => playTurn(chat, `*${quote}*`, 'He searches.', { plan: [{ purpose: 'plan', content: plan(search(what, quote)) }], extract: [EXTRACT(report(10))] }));
        assert.match(actions(t), found);
        assert.equal(hiddenOf(state(t.chat)), false, 'found');
        // the same search again: no second roll, nothing found twice
        const again = await searching(miss.chat, quote, what);
        assert.match(actions(again), /SEARCHED ALREADY[^\n]*found nothing/);
        assert.equal(checks(again).length, 0);
    }
});
