// The offline processing corpus (Batch17–19 and the Batch16 sale, tools/replay/replay.mjs) and its active reference.
// Repository-Konsolidierung 02.12.2026: the reference was the output of product .282 (920d1d7b), written by --rebase after
// the .126 baseline (b8d2af4b) with its whole chain of accepted lists showed 0 open and 0 stale differences (1,482
// differing records, each accepted with its exact output). The .126 baseline, the 52 accepted lists (23 of the chain,
// 29 *_vs_126) and the 29 tests of the lists are archived at 920d1d7b (tests/replay/reference/README.md).
// .286 (05.12.2026): rebased at product .286 (851cb84a) after the reviewed list of .283–.286 against .282 showed 0 open and
// 0 stale (83 differing records: 58 with their exact output, 25 by a protocol rule; the list stays at 634ad0cd).
// .287 (07.12.2026): rebased at product .287 (0f3ef322) after the reviewed list of .287 against .286 showed 0 open and
// 0 stale (37 differing records: 25 with their exact output, 12 by a protocol rule; the list stays at 4bd8a936).
// .287 GPT-287 (07.12.2026): rebased at product .287 with the GPT corrections (b4abc8ab) after the reviewed list against
// 0f3ef322 showed 0 open and 0 stale (55 differing records, each with its exact output; the list stays at b4abc8ab). The full corpus (~75 s) is checked by
// `npm run replay:check`; this suite replays four small runs: Batch19 Mage (the integration chain), Batch19 Rogue,
// Batch18 Mage (with a failed extraction) and the Batch16 Rogue sale (record 78, a money case).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadCorpus, referenceFor, replayCorpus, compareToBaseline, firstDifference, normalizeEvent, IGNORED, DEFAULT_BASELINE, DEFAULT_ACCEPTED, acceptedDiffs, recordFingerprint, engineAt, classifyDiff, ruleCovers, applyRules, statePaths, DIAGNOSTIC_STATE, RULE_CLASSES } from '../../tools/replay/replay.mjs';
import { changedFields, changedPurposes, promptRuleCovers } from '../../tools/replay/modern_rules.mjs';

// Paket 1C: the stored reference as this gold engine reads it, value-equally adapted as the replay check reads it
const reference = referenceFor(JSON.parse(zlib.gunzipSync(fs.readFileSync(DEFAULT_BASELINE)).toString('utf8')));
const ACCEPTED = JSON.parse(fs.readFileSync(DEFAULT_ACCEPTED, 'utf8'));
const MODERN = JSON.parse(fs.readFileSync(new URL('./reference/modern.json', import.meta.url), 'utf8'));
const QUICK = ['b16-rogue-sale', 'b18-mage', 'b19-mage', 'b19-rogue'];
const SUB = { ...reference, runs: Object.fromEntries(QUICK.map((l) => [l, reference.runs[l]])) };
let quick = null; // the four quick runs, replayed once for this file
const quickRuns = async () => (quick ||= await replayCorpus(undefined, undefined, { labels: QUICK }));
let engine = null;
const E = async () => (engine ||= await engineAt());
const runsByLabel = () => Object.fromEntries(loadCorpus().filter((r) => QUICK.includes(r.source.label)).map((r) => [r.source.label, r]));

test('reference: the corpus holds every recorded engine call; the reference names its product commit and its predecessor', () => {
    const runs = loadCorpus();
    assert.deepEqual(runs.map((r) => r.source.label).sort(), Object.keys(reference.runs).sort());
    assert.equal(reference.format, 'avereth-replay-baseline-1');
    // Arch-P5 (§6.3): the rebase after the reconciliation of all 1.348 differences against .287 (accepted.json at 720e7466).
    // Korrekturrunde 1 (K1-10): the rebase at the product commit b7e4dc9a (K1 with its follow-up fix of K1-10) after the
    // review of its 7 differences against 720e7466 (K1-02/K1-04, each with its exact output; the list is arch5/k1_accepted.json)
    assert.equal(reference.sha, 'b7e4dc9aa6bda76d23182ee8861adeb8329d24c9');
    assert.equal(reference.engine, '4.3.0-c.6.6.287');
    assert.equal(reference.gold, true, 'outputs of the gold engine');
    assert.deepEqual(reference.ignored, IGNORED);
    assert.deepEqual(reference.previous, { sha: '720e746632398adb413a260d5e2518ccc2aea8c3', engine: '4.3.0-c.6.6.287', differing: 7, accepted: 7, by_rule: 0 });
    assert.equal(Object.values(reference.runs).reduce((n, r) => n + Object.keys(r.cases).length, 0), 2235);
    // the accepted list belongs to this reference and starts empty after each rebase
    assert.equal(ACCEPTED.reference_sha, reference.sha);
    for (const [id, a] of Object.entries(ACCEPTED.cases)) assert.ok(/^sha256:[0-9a-f]{64}$/.test(a.fingerprint) && a.reason, id);
    for (const r of ACCEPTED.rules) assert.ok(r.reason && ((r.events || []).length || (r.fields || []).length), JSON.stringify(r));
});

test('reference: the four quick runs replay exactly as the reference, from whole and valid states, apart from the accepted records', async () => {
    const result = await quickRuns();
    const { compared, diffs } = compareToBaseline(SUB, result);
    assert.equal(compared, QUICK.reduce((n, l) => n + Object.keys(reference.runs[l].cases).length, 0));
    const { open, stale } = acceptedDiffs(diffs, ACCEPTED.cases, result);
    const ruled = applyRules(await E(), runsByLabel(), SUB, result, open, ACCEPTED.rules);
    assert.deepEqual([ruled.open, stale], [[], []], 'every difference is accepted with its exact output or by a protocol rule');
    for (const [label, run] of Object.entries(result.runs)) {
        assert.equal(Object.values(run.cases).filter((c) => c.error).length, 0, label);
        assert.equal(run.fold.fold_errors, 0, label);
        assert.equal(run.fold.problem_count, 0, label);
        assert.ok(run.coverage.player > 0 && run.coverage.reply > 0, label);
    }
    // what the corpus covers beyond plain turns
    assert.equal(result.runs['b18-mage'].coverage.reply_failed, 1);
    assert.ok(result.runs['b19-mage'].coverage.player_board > 0 && result.runs['b19-mage'].coverage.player_control > 0);
});

test('reference: the Batch16 sale (record 78) is part of the reference as the current engine books it', () => {
    // .126 stored the clerk's 17 cp bid as an offer; since .144 (finance S2, reviewed in the archived chain as "finance 144
    // price open") a bid without a binding total books nothing: the goods and the coin stay, the player reads PRICE OPEN
    // and the narrator a PRICE CONTRACT correction
    const out = reference.runs['b16-rogue-sale'].cases['b16-rogue-sale#78'];
    assert.ok(!out.events.some((e) => ['offer.created', 'transaction.completed', 'coin.changed', 'object.moved'].includes(e.t)), 'nothing is sold or bought');
    assert.deepEqual(out.rejected.map((r) => [r.type, r.rule]), [['bid', 'offer']]);
    assert.ok(out.system.some((x) => x.startsWith('PRICE OPEN') && x.includes('4 F-Rank Otterhound Pelt, 9 F-Rank Otterhound Fang')));
    assert.ok(out.corrections.some((x) => x.startsWith('PRICE CONTRACT')));
});

test('A1: only the named diagnostic fields are ignored; every other difference is reported', () => {
    const a = { kind: 'reply', events: [{ t: 'extract.applied', d: { version: 'x', ms: 1, deltas: 2 } }, { t: 'coin.changed', d: { id: 'pc', delta: 5, ms: 3 } }], corrections: ['c'] };
    const same = structuredClone(a);
    same.events[0].d.ms = 999;
    same.events[0].d.version = 'y';
    assert.equal(firstDifference({ ...a, events: a.events.map(normalizeEvent) }, { ...same, events: same.events.map(normalizeEvent) }), null);
    const coin = structuredClone(a);
    coin.events[1].d.ms = 4; // not a named diagnostic field of this event type
    assert.deepEqual(firstDifference({ ...a, events: a.events.map(normalizeEvent) }, { ...coin, events: coin.events.map(normalizeEvent) }), { event: 1, baseline: 'coin.changed', now: 'coin.changed' });
    assert.deepEqual(firstDifference(a, { ...a, corrections: [] }), { field: 'corrections' });
    // Arch-Paket 4 (§13.8): world_not_applied is gone; the continuation field is still compared (planner_not_executed)
    assert.deepEqual(firstDifference(a, { ...a, continuation: { kind: 'planner_not_executed' } }), { field: 'continuation' });
    assert.deepEqual(firstDifference(a, { ...a, events: [...a.events, { t: 'xp.changed', d: {} }] }), { event: 2, baseline: null, now: 'xp.changed' });
});

test('A1 review: the check itself fails on a missing run and on replay, fold or validation errors', () => {
    const run = (cases, fold = { fold_errors: 0, problem_count: 0 }) => ({ cases, fold });
    const base = { runs: { a: { cases: { 'a#1': { kind: 'player', events: [] } } }, b: { cases: { 'b#1': { kind: 'reply', events: [] } } } } };
    const whole = { runs: { a: run({ 'a#1': { kind: 'player', events: [] } }), b: run({ 'b#1': { kind: 'reply', events: [] } }) } };
    assert.deepEqual(compareToBaseline(base, whole).diffs, []);
    assert.deepEqual(compareToBaseline(base, { runs: { a: whole.runs.a } }).diffs, [{ id: 'b', missing: 'baseline run not replayed' }]);
    assert.deepEqual(compareToBaseline(base, { runs: { ...whole.runs, c: run({}) } }).diffs, [{ id: 'c', missing: 'run not in baseline' }]);
    const broken = { runs: { a: run({ 'a#1': { kind: 'player', events: [] } }, { fold_errors: 2, problem_count: 1 }), b: run({ 'b#1': { kind: 'reply', error: 'boom' } }) } };
    assert.deepEqual(compareToBaseline(base, broken).diffs.map((d) => d.integrity || d.field || d.missing), ['2 fold error(s)', '1 validation problem(s)', '1 replay error(s)', 'error']);
});

// Acceptance is bound to the exact output (fingerprint), not to the record id: an unexpected change inside an accepted
// record is an open difference again.
test('fingerprint: an unexpected change of money, quest or events inside an accepted record is detected', async () => {
    const result = await quickRuns();
    const ids = ['b19-mage#13', 'b16-rogue-sale#5', 'b19-mage#20'];
    // the three records accepted with their outputs as they are now
    const list = Object.fromEntries(ids.map((id) => [id, { fingerprint: recordFingerprint(result.runs[id.split('#')[0]].cases[id]), reason: 'test' }]));
    const changed = (id, change) => {
        const r = structuredClone(result);
        change(r.runs[id.split('#')[0]].cases[id]);
        return acceptedDiffs([{ id }], list, r).open;
    };
    const mutations = {
        money: ['b19-mage#20', (c) => c.events.push({ t: 'coin.changed', d: { id: 'pc', value: 999, delta: 5 } })],
        quest: ['b19-mage#13', (c) => { c.events.find((e) => e.t === 'quest.created').d.quest.payout_gold += 1; }],
        'quest age': ['b16-rogue-sale#5', (c) => { const q = c.events.find((e) => e.t === 'quest.created').d.quest; if (q.hunt) q.hunt.age = 'young'; else q.reward = 'other'; }],
        'event dropped': ['b19-mage#20', (c) => { c.events.splice(1, 1); }],
        'event reordered': ['b19-mage#20', (c) => { c.events.reverse(); }],
        correction: ['b19-mage#13', (c) => { c.corrections = [...(c.corrections || []), 'an unexpected correction']; }],
    };
    for (const [what, [id, change]] of Object.entries(mutations)) {
        const open = changed(id, change);
        assert.equal(open.length, 1, what);
        assert.equal(open[0].id, id, what);
        assert.notEqual(open[0].accepted_record_changed.now, open[0].accepted_record_changed.expected, what);
    }
    // an output equal to the accepted one in another key order is the same output
    const reordered = structuredClone(result), c = reordered.runs['b19-mage'].cases['b19-mage#13'];
    reordered.runs['b19-mage'].cases['b19-mage#13'] = Object.fromEntries(Object.entries(c).reverse());
    assert.deepEqual(acceptedDiffs([{ id: 'b19-mage#13' }], list, reordered).open, []);
    // a listed record without a fingerprint accepts nothing
    assert.deepEqual(acceptedDiffs([{ id: 'b19-mage#13' }], { 'b19-mage#13': { reason: 'no fingerprint' } }, result).open.map((d) => d.id), ['b19-mage#13']);
});

// The class of a difference is decided on the record's real prior state: a change of the saved world ("state",
// mechanical or narrative), of the last turn's display record only ("diagnostic") or of no state at all ("protocol").
test('classes: a changed booking is a mechanical state difference; a changed record field is protocol', async () => {
    const result = await quickRuns(), runs = runsByLabel(), engine = await E();
    const id = 'b19-mage#20', label = 'b19-mage';
    const mutate = (change) => { const r = structuredClone(result); change(r.runs[label].cases[id]); return r; };
    const money = classifyDiff(engine, runs, SUB, mutate((c) => c.events.push({ t: 'coin.changed', d: { id: 'pc', value: 1, delta: 1 } })), { id });
    assert.equal(money.class, 'state');
    assert.equal(money.mechanical, true);
    assert.ok(money.paths.some((p) => p.startsWith('entities')), JSON.stringify(money.paths));
    assert.deepEqual(classifyDiff(engine, runs, SUB, mutate((c) => { c.corrections = [...(c.corrections || []), 'worded otherwise']; }), { id }), { class: 'protocol' });
    assert.equal(classifyDiff(engine, runs, SUB, result, { id: 'b19-mage' }).class, 'structure', 'a run finding is never a record difference');
    assert.deepEqual(DIAGNOSTIC_STATE, ['last', 'inputs']);
    assert.deepEqual(RULE_CLASSES, ['protocol', 'diagnostic']);
    assert.deepEqual(statePaths({ a: { b: 1, c: 2 }, d: 1 }, { a: { b: 1, c: 3 }, d: 1 }), ['a.c']);
});

test('rules: a reasoned rule accepts only protocol and diagnostic differences, never a change of the world', async () => {
    const result = await quickRuns(), runs = runsByLabel(), engine = await E();
    // ADAPTED U28-03 (12.12.2026): the example must be a record the current engine replays unchanged; b19-mage#20 now
    // carries the accepted band of its scene.entered (U28-03-BAND), b19-mage#22 (a reply: awareness and position) does not
    const id = 'b19-mage#22', label = 'b19-mage';
    const base = SUB.runs[label].cases[id];
    // record fields: a rule over corrections accepts a changed wording
    const worded = structuredClone(result); worded.runs[label].cases[id].corrections = ['other words'];
    assert.equal(ruleCovers({ fields: ['corrections'], reason: 'test: wording' }, base, worded.runs[label].cases[id]), true);
    assert.equal(ruleCovers({ fields: ['corrections'] }, base, worded.runs[label].cases[id]), false, 'a rule without a reason accepts nothing');
    assert.deepEqual(applyRules(engine, runs, SUB, worded, [{ id }], [{ fields: ['corrections'], reason: 'test: wording' }]).open, []);
    // a booking is never accepted by a rule, even one that names its event type
    const booked = structuredClone(result); booked.runs[label].cases[id].events.push({ t: 'coin.changed', d: { id: 'pc', value: 1, delta: 1 } });
    assert.equal(ruleCovers({ events: ['coin.changed'], reason: 'too wide' }, base, booked.runs[label].cases[id]), true, 'the rule alone would cover it');
    const left = applyRules(engine, runs, SUB, booked, [{ id }], [{ events: ['coin.changed'], reason: 'too wide' }]).open;
    assert.equal(left.length, 1);
    assert.equal(left[0].class, 'state', 'the class on the real prior state keeps it open');
});

test('modern: the reference names its product commit, the incomplete physical paths and the cases not reviewed one by one', () => {
    assert.equal(MODERN.format, 'avereth-modern-reference-1');
    // Arch-P5 (§6.3): the first gold reference, compared with the old-coin reference b4abc8ab by path only (12 accepted one by one,
    // modern_accepted.json at 720e7466); the P check of every case against A0 and Paket 2 is arch5/modern_reconciliation.json.
    // Korrekturrunde 1 (K1-10): rebased at b7e4dc9a, compared in full with 720e7466: 252 cases changed only prompt
    // fingerprints (two prompt rules: the activity line and the halt sentence of K1-09), vale-242#24/#34 one by one
    // (arch5/k1_accepted.json); no output or world changed
    assert.equal(MODERN.sha, 'b7e4dc9aa6bda76d23182ee8861adeb8329d24c9');
    assert.equal(MODERN.engine, '4.3.0-c.6.6.287');
    assert.equal(MODERN.gold, true);
    assert.deepEqual(MODERN.previous, { sha: '720e746632398adb413a260d5e2518ccc2aea8c3', engine: '4.3.0-c.6.6.287', accepted_by_rule: 252, accepted_by_case: 0 });
    assert.equal(Object.keys(MODERN.cases).length, 298);
    // .287 GPT-287-01: five sage-248 turns in the hall on a new day ask the day's board, the corpus (.248) has no answer for it;
    // Arch-P4 (§13.7.4): aa-234#43 and quill-244#86 need no recorded repair call any more – their paths are whole
    assert.deepEqual(MODERN.notes.incomplete_physical_paths, ['ai-235#15', 'ember-241#15', 'rook-250#7', 'rook-250#15', 'sage-248#97', 'sage-248#99', 'sage-248#101', 'sage-248#105', 'sage-248#109']);
    for (const id of MODERN.notes.incomplete_physical_paths) assert.ok(MODERN.cases[id].unexpected.length, id);
    assert.equal(MODERN.notes.changed_since_reviewed_chain.length, 293, 'a Beobachtungsstand, no silent acceptance');
    assert.deepEqual(MODERN.classes, { 'reed-251#22': 'fachlich_bestätigt', 'vale-242#24': 'bekannter_fehler_akzeptiert', 'vale-242#34': 'bekannter_fehler_akzeptiert' });
});

test('modern rules: a prompt rule accepts only changed prompt fingerprints of its purposes, never an output or world change', () => {
    const a = { output: 'o', world: 'w', prompts: [['plan', 'p1'], ['narrator', 'n1']], unused: 0, unexpected: [] };
    const narrator = { ...a, prompts: [['plan', 'p1'], ['narrator', 'n2']] };
    assert.deepEqual(changedFields(a, narrator), ['prompts']);
    assert.deepEqual(changedPurposes(a, narrator), ['narrator']);
    assert.equal(promptRuleCovers({ prompts: ['narrator'], reason: 'contract revision' }, a, narrator), true);
    assert.equal(promptRuleCovers({ prompts: ['narrator'] }, a, narrator), false, 'no reason, no acceptance');
    assert.equal(promptRuleCovers({ prompts: ['plan'], reason: 'x' }, a, narrator), false, 'another purpose');
    assert.equal(promptRuleCovers({ prompts: ['narrator'], reason: 'x' }, a, { ...narrator, world: 'w2' }), false, 'a world change is never covered');
    assert.equal(promptRuleCovers({ prompts: ['narrator'], reason: 'x' }, a, { ...narrator, output: 'o2' }), false, 'an output change is never covered');
});
