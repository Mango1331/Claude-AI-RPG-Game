// Repository-Konsolidierung 02.12.2026: the test profiles (tools/test_profile.mjs, docs/TESTS.md). No test file may drop
// out of every profile unnoticed, none may run twice within one profile, and npm test stays the current product suite.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, PROFILES, classOf, select, testFiles } from '../../tools/test_profile.mjs';

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

test('profiles: every test file belongs to exactly one class, and every class to at least one profile', () => {
    const files = testFiles();
    assert.ok(files.length > 400);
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
    assert.throws(() => select('quick'), /Namensfilter/);
    assert.ok(select('quick', ['r282_k6']).every((f) => f.includes('r282_k6')));
});

test('profiles: the npm scripts call the profile runner and the active replay reference', () => {
    const s = pkg.scripts;
    assert.equal(s.test, 'node tools/test_profile.mjs current');
    for (const p of ['quick', 'core', 'ui', 'replay', 'host', 'release', 'tools', 'legacy', 'all']) assert.match(s[`test:${p}`], new RegExp(`^node tools/test_profile\\.mjs ${p}\\b`), p);
    assert.match(s['replay:check'], /tests\/replay\/reference\/batch\.json\.gz --accepted tests\/replay\/reference\/accepted\.json$/);
    assert.equal(s['smoke:st:isolated'], 'node tools/st_live/isolated.mjs');
});
