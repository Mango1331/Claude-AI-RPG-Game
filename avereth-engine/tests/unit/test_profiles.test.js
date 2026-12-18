// Testarchitektur 2.0 (17.12.2026): the test profiles (tools/test_profile.mjs, tests/suite.json, docs/TESTS.md). Every
// test file has exactly one topic in the manifest, no listed file is missing, release runs each active file once, quick
// is a subset, no aborted, skipped or incomplete run counts as passed, and only a listed known failure with its exact signature is tolerated.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, PROFILES, run, outcome, select, suite, testFiles, topicOf, checkSuite, knownFailures } from '../../tools/test_profile.mjs';
import { signature } from '../../tools/test_reporter.mjs';

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

test('suite: every test file on disk has exactly one topic, and every listed file exists', () => {
    assert.deepEqual(checkSuite(), []);
    const s = suite();
    for (const f of testFiles()) assert.ok(topicOf(f, s), f);
    for (const t of Object.values(s.themen)) assert.ok(t.schutz && t.dateien.length, 'a topic names what it protects');
});

test('profiles: release is the whole active suite once; quick is a subset and its filters hit topics or files', () => {
    const release = select('release');
    assert.equal(new Set(release).size, release.length, 'each file once');
    assert.deepEqual(release, testFiles());
    const quick = select('quick');
    assert.ok(quick.length < release.length / 4, 'quick stays short');
    assert.ok(quick.every(f => release.includes(f)));
    for (const topic of ['regeln', 'spielerhoheit', 'handel', 'quests', 'kampf', 'welt', 'save', 'vertraege', 'buehne'])
        assert.ok(quick.some(f => topicOf(f) === topic), 'quick covers ' + topic);
    assert.deepEqual(select('quick', ['handel']), suite().themen.handel.dateien.slice().sort());
    assert.deepEqual(select('quick', ['tests/v4/quest_field.test.js', 'quest_field.test.js']), ['tests/v4/quest_field.test.js']);
    assert.throws(() => select('quick', ['handel', 'missing_98000']), /missing_98000/);
    assert.throws(() => select('release', ['handel']), /ungefiltert/);
    assert.throws(() => select('history'), /Unbekanntes Profil/);
    assert.deepEqual(run('quick', ['kampfregie4'], { list: true }).files, ['tests/v4/kampfregie4.test.js']);
});

test('profiles: the npm scripts call the profile runner; the archived corpus comparisons are gone', () => {
    const s = pkg.scripts;
    assert.equal(s.test, 'node tools/test_profile.mjs release');
    assert.equal(s['test:release'], 'node tools/test_profile.mjs release');
    assert.match(s['test:quick'], /^node tools\/test_profile\.mjs quick\b/);
    for (const name of Object.keys(s).filter(n => n.startsWith('test:'))) assert.ok(Object.hasOwn(PROFILES, name.slice(5)), name);
    assert.ok(!Object.keys(s).some(n => n.startsWith('replay:')), 'no corpus comparison script');
    assert.equal(s['smoke:st:isolated'], 'node tools/st_live/isolated.mjs');
    assert.equal(s.campaign, 'node tools/st_live/live/campaign.mjs');
});

test('Aborted, missing and skipped work never yields a successful profile', () => {
    for (const child of [{status:null, signal:'SIGTERM'}, {}, {status:0, error:new Error('spawn')}, {status:0, stdout:''}]) {
        const r = run('quick', ['tests/unit/rules.test.js'], {launch:()=>child});
        assert.equal(r.ok, false);
        assert.equal(r.phases[0].status, 'aborted');
    }
    const check = overrides => outcome({status:0,stdout:JSON.stringify({counts:{
        tests:1, passed:0, failed:0, cancelled:0, skipped:0, todo:0, ...overrides
    },files:['x']})},['x']).status;
    assert.equal(check({passed:1}),'passed');
    assert.equal(check({failed:1}),'failed');
    assert.equal(check({cancelled:1}),'aborted');
    assert.equal(check({skipped:1}),'incomplete');
    assert.equal(check({todo:1}),'incomplete');
    assert.equal(check({}),'incomplete');
    assert.equal(outcome({status:0,stdout:JSON.stringify({counts:{tests:1,passed:1,failed:0,cancelled:0,skipped:0,todo:0},files:[]})},['x']).status,'incomplete');
});

test('known failures (TA2-01): only the exact documented failure is reported apart; another failure of the same test, a new failure or a listed one that does not occur fails the profile', () => {
    // Exercise the matcher independently of open product defects.
    const sample = { datei: 'tests/sample.test.js', test: 'example', signatur: {
        error: 'AssertionError', code: 'ERR_ASSERTION', operator: 'strictEqual', actual: 0, expected: 3, at: 'tests/sample.test.js:12',
    } };
    const fixtures = { bekannte_fehler: [sample, { ...sample, datei: 'tests/other.test.js' }] };
    assert.deepEqual(knownFailures([sample.datei], fixtures), [sample]);
    const fail = (name, signature, file = sample.datei) => ({ file, line: 10, name, status: 'failed', signature, reason: 'r' });
    const check = (problems, failed) => outcome({ status: failed ? 1 : 0, stdout: JSON.stringify({ counts: {
        tests: 3, passed: 3 - failed, failed, cancelled: 0, skipped: 0, todo: 0 }, files: [sample.datei], problems }) }, [sample.datei], [sample]);
    const only = check([fail(sample.test, sample.signatur)], 1);
    assert.deepEqual([only.status, only.known, only.problems], ['passed', [sample], []]);
    // GPT-Gegenreview TA2-01: the same file and test name, but a new error – never "known"
    const other = check([fail(sample.test, { error: 'TypeError', code: null, message: "Cannot read properties of undefined (reading 'unrelated_new_problem')", at: 'tests/sample.test.js:11' })], 1);
    assert.deepEqual([other.status, other.known, other.problems.length, other.stale], ['failed', [], 1, [sample]]);
    assert.equal(check([fail(sample.test, { ...sample.signatur, actual: 1 })], 1).status, 'failed', 'another assertion value');
    assert.equal(check([fail(sample.test, undefined)], 1).status, 'failed', 'no signature');
    assert.equal(check([fail(sample.test, sample.signatur), fail('new', sample.signatur)], 2).status, 'failed');
    assert.deepEqual([check([], 0).status, check([], 0).stale], ['stale', [sample]]);
    for (const k of suite().bekannte_fehler) {
        assert.ok(testFiles().includes(k.datei) && k.test && k.befund, k.test);
        assert.ok(k.signatur?.code && k.signatur.at?.startsWith(k.datei + ':'), 'an exact signature with the line of the test file');
        assert.match(fs.readFileSync(path.join(ROOT, k.datei), 'utf8'), new RegExp(k.test.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), 'the named test exists');
    }
});

test('reporter signature: error, code, assertion values and the line of the test file, no absolute path', () => {
    const file = fileURLToPath(import.meta.url), rel = 'tests/unit/test_profiles.test.js';
    let thrown;
    try { assert.equal(0, 3); } catch (e) { thrown = e; }
    const sig = signature({ cause: thrown }, file, rel);
    assert.deepEqual({ ...sig, at: undefined }, { error: 'AssertionError', code: 'ERR_ASSERTION', operator: 'strictEqual', actual: 0, expected: 3, at: undefined });
    assert.match(sig.at, /^tests\/unit\/test_profiles\.test\.js:\d+$/);
    const type = signature({ cause: new TypeError('boom') }, file, rel);
    assert.deepEqual([type.error, type.code, type.message, 'actual' in type], ['TypeError', null, 'boom', false]);
    assert.ok(!JSON.stringify([sig, type]).includes(path.dirname(file)), 'no absolute path');
});
