// Repository-Konsolidierung 02.12.2026: the test profiles (tools/test_profile.mjs, docs/TESTS.md). No test file may drop
// out of every profile unnoticed, none may run twice within one profile, and npm test stays the current product suite.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, PROFILES, run, outcome, classOf, select, testFiles } from '../../tools/test_profile.mjs';

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

test('profiles: every test file belongs to exactly one class, and every class to at least one profile', () => {
    const files = testFiles();
    assert.equal(new Set(files).size, files.length);
    assert.deepEqual(files.filter((f) => !classOf(f)), [], 'a new test directory needs a class in tools/test_profile.mjs');
    const used = new Set(Object.values(PROFILES).flatMap((p) => p.classes));
    for (const c of new Set(files.map(classOf))) assert.ok(used.has(c), c);
    // the named files of the explicit class lists exist (no stale name keeps a file in the wrong class)
    const src = fs.readFileSync(path.join(ROOT, 'tools/test_profile.mjs'), 'utf8');
    for (const [, f] of src.matchAll(/'(tests\/[^']+\.test\.js)'/g)) assert.ok(fs.existsSync(path.join(ROOT, f)), f);
});

test('profiles: npm test is the current product suite; tools, legacy and corpus comparisons are explicit', () => {
    const current = select('current');
    assert.deepEqual([...new Set(current.map(classOf))].sort(), ['core', 'replay', 'ui']);
    assert.equal(PROFILES.current.commands, undefined, 'no corpus comparison in npm test');
    assert.ok(!current.some((f) => /^tests\/(live_runner|p0|sim|testrun_v)/.test(f)));
    const release = select('release');
    assert.equal(new Set(release).size, release.length, 'each file once');
    for (const f of current) assert.ok(release.includes(f), f);
    assert.ok(release.includes('tests/unit/st_sandbox.test.js'));
    assert.equal(PROFILES.release.commands.length, 2, 'release compares both corpora with the active reference');
    assert.deepEqual(select('all').sort(), testFiles().sort());
    const pilot = select('quick');
    assert.ok(pilot.includes('tests/v4/quest_field.test.js') && pilot.includes('tests/v4/quest_families.test.js'));
    const history = testFiles().filter(f => f.startsWith('tests/replay/') && fs.readFileSync(path.join(ROOT, f), 'utf8').includes('referenceTest('));
    assert.deepEqual(select('history'), history);
    for (const p of ['history', 'release', 'deep', 'all', 'replay']) {
        const plan = run(p, [], { list: true });
        assert.equal(plan.replayScope, 'strict');
        assert.ok(history.every(f => plan.files.includes(f)));
    }
    assert.equal(run('current', [], { list: true }).replayScope, 'current');
    for (const f of ['ui/stage_atelier','ui/stage_polish','ui/living_world_context','v4/pulse_a','v4/living_world','v4/native_actions_212'])
        assert.ok(pilot.includes('tests/' + f + '.test.js'), f);
    assert.ok(pilot.every(f => current.includes(f)));
    assert.deepEqual(select('quick', ['tests/v4/pulse_a.test.js', 'pulse_a.test.js']), ['tests/v4/pulse_a.test.js']);
    assert.throws(() => select('quick', ['trade', 'missing_98000']), /missing_98000/);
    assert.throws(() => select('release', ['trade']), /ungefiltert/);
    assert.deepEqual(select('deep'), select('all'));
    assert.ok(select('quick', ['r282_k6']).every((f) => f.includes('r282_k6')));
});

test('profiles: the npm scripts call the profile runner and the active replay reference', () => {
    const s = pkg.scripts;
    assert.equal(s.test, 'node tools/test_profile.mjs current');
    for (const p of ['quick', 'core', 'ui', 'replay', 'history', 'host', 'release', 'tools', 'legacy', 'deep', 'all']) assert.match(s[`test:${p}`], new RegExp(`^node tools/test_profile\\.mjs ${p}\\b`), p);
    assert.match(s['replay:check'], /tests\/replay\/reference\/batch\.json\.gz --accepted tests\/replay\/reference\/accepted\.json$/);
    assert.equal(s['smoke:st:isolated'], 'node tools/st_live/isolated.mjs');
});

test('Aborted, missing and skipped work never yields a successful profile', () => {
    for (const child of [{status:null, signal:'SIGTERM'}, {}, {status:0, error:new Error('spawn')}, {status:0, stdout:''}]) {
        const r = run('quick', ['tests/unit/rules.test.js'], {launch:()=>child});
        assert.equal(r.ok, false);
        assert.equal(r.phases[0].status, 'aborted');
    }
    const check = overrides => outcome({status:0,stdout:JSON.stringify({counts:{
        tests:1, passed:0, failed:0, cancelled:0, skipped:0, todo:0, ...overrides
    },files:['x']})},'node',['x']).status;
    assert.equal(check({passed:1}),'passed');
    assert.equal(check({failed:1}),'failed');
    assert.equal(check({cancelled:1}),'aborted');
    assert.equal(check({skipped:1}),'incomplete');
    assert.equal(check({todo:1}),'incomplete');
    assert.equal(check({}),'incomplete');
    assert.equal(outcome({status:0,stdout:''}, 'batch').status,'incomplete');
    assert.equal(outcome({status:0,stdout:'no results'}, 'modern').status,'incomplete');
});
