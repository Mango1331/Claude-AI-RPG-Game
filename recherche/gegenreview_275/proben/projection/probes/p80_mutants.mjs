// Test strength: deliberate defects in a PRIVATE copy of src/ui/projection.js; which of them do the existing Node tests
// of the projection (tests/ui/projection.test.js, tests/ui/e4_turncard.test.js) notice? A surviving mutant is a gap.
// The original file is restored after every run. usage: node p80_mutants.mjs [name-filter]
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ENGINE = path.join(HERE, '..', 'engine');
if (!ENGINE.includes('/agents/projection/engine')) throw new Error('private copy only');
const FILE = path.join(ENGINE, 'src/ui/projection.js');
const ORIGINAL = fs.readFileSync(path.join(HERE, '..', '..', '..', 'p275/avereth-engine/src/ui/projection.js'), 'utf8');
const rep = (from, to) => (s) => { if (!s.includes(from)) throw new Error(`pattern not found: ${from.slice(0, 60)}`); return s.replace(from, to); };
const all = (...fs_) => (s) => fs_.reduce((x, f) => f(x), s);
const mutants = {
    'stamp without the message text': rep("String(m?.mes ?? '').length, m?.mes, ", ''),
    'stamp without the record identity': rep('m?.mes, r, r.events ?? null,', 'm?.mes, r.events ?? null,'),
    'stamp without record, list and last-event identity (lengths and hashes only)': rep('m?.mes, r, r.events ?? null, r.events?.length ?? -1, r.events?.at?.(-1) ?? null,', 'm?.mes, r.events?.length ?? -1,'),
    'stamp without avereth_unplayed': rep('m?.avereth_unplayed ? 1 : 0, ', ''),
    'stamp without avereth_inactive': rep('m?.avereth_inactive ? 1 : 0, ', ''),
    'stamp without is_system': rep('m?.is_system ? 1 : 0, ', ''),
    'stamp without swipe_id': rep('m?.swipe_id ?? 0,', ''),
    'stamp without text_hash/input_hash/action_input_hash': rep('r.text_hash ?? null, r.input_hash ?? null, r.action_input_hash ?? null, ', ''),
    'only the last message is compared (the plan\'s cheap head probe)': rep('for (let i = 0; i < n; i++) if (!sameStamp(stampOf(chat[i]), stamps[i])) return i;', 'for (let i = Math.max(0, n - 1); i < n; i++) if (!sameStamp(stampOf(chat[i]), stamps[i])) return i;'),
    'a failing prefix is continued': rep('if (!pre.failures.length && !pre.errors.length) {', 'if (true) {'),
    'a failing head becomes a checkpoint': rep('if (!failed) checkpoints = [', 'checkpoints = ['),
    'checkpoints behind the first change stay usable': rep('const usable = checkpoints.filter((c) => c.index <= from);', 'const usable = checkpoints;'),
    'a shorter chat is not noticed without invalidate()': rep(' || chat.length !== stamps.length) rebuild', ') rebuild'),
    'invalidate() does nothing': rep("stats.invalidations++;", "stats.invalidations++; return;"),
    'the mark of invalidate() is ignored by the next read': all(rep('const from = Math.min(firstChange(chat), dirtyFrom ?? Infinity);', 'const from = firstChange(chat);'), rep('if (dirtyFrom !== null || from < chat.length', 'if (from < chat.length')),
    'the revision stamp is never recomputed after the first one': rep("        prefix = null;\n        dirtyFrom = null;\n        if (verify) {", "        dirtyFrom = null;\n        if (verify) {"),
    'the revision stamp is not reset by invalidate()': rep("        head = head && { ...head, end: Math.min(head.end, from) };\n        prefix = null;", "        head = head && { ...head, end: Math.min(head.end, from) };"),
    'turn models are kept whatever changed': rep('m.stamps.length === r + 1 && m.stamps.every((st, i) => sameStamp(st, stamps[i]))', 'true'),
    'turn models are kept when messages before the turn changed (only its own two messages compared)': rep('m.stamps.every((st, i) => sameStamp(st, stamps[i]))', 'sameStamp(m.stamps[u], stamps[u]) && sameStamp(m.stamps[r], stamps[r])'),
    'a turn model is built on a failing prefix': rep('const model = ok ? build(pre.state, post.state, u, r) : null;', 'const model = build(pre.state, post.state, u, r);'),
    'the chain of turn folds goes on after a failure': rep('at = ok ? { state: post.state, index: r + 1 } : null;', 'at = { state: post.state, index: r + 1 };'),
    'the head state is not copied (shares arrays with the records)': rep('head = { state: structuredClone(result.state),', 'head = { state: result.state,'),
    'verify mode records nothing': rep('stats.mismatches.push({ at: chat.length, from, resumed: !!start });', 'void 0;'),
    'before() ignores the checkpoints\' validity (always from the last one)': rep('const cp = checkpoints.filter((c) => c.index <= index).at(-1) || null;\n        const r = fold', 'const cp = checkpoints.at(-1) || null;\n        const r = fold'),
};
const filter = process.argv[2] || '';
const results = [];
try {
    for (const [name, mutate] of Object.entries(mutants)) {
        if (filter && !name.includes(filter)) continue;
        let src;
        try { src = mutate(ORIGINAL); } catch (e) { results.push({ name, error: e.message }); continue; }
        fs.writeFileSync(FILE, src);
        const r = process.env.P80_COUNTER
            ? spawnSync('node', ['--test', path.join(HERE, 'p81_counter.test.mjs')], { cwd: HERE, encoding: 'utf8', timeout: 240000 })
            : spawnSync('node', ['--test', 'tests/ui/projection.test.js', 'tests/ui/e4_turncard.test.js'], { cwd: ENGINE, encoding: 'utf8', timeout: 240000 });
        const out = r.stdout + r.stderr;
        const pass = Number(/# pass (\d+)/.exec(out)?.[1] ?? -1), fail = Number(/# fail (\d+)/.exec(out)?.[1] ?? -1);
        const failed = [...out.matchAll(/^not ok \d+ - (.*)$/gm)].map((m) => m[1].slice(0, 90));
        results.push({ name, pass, fail, killed: fail > 0, failed });
        console.log(`${fail > 0 ? 'killed  ' : 'SURVIVED'}  ${name}  (pass ${pass}, fail ${fail})${failed.length ? '\n            by: ' + failed.join(' | ') : ''}`);
    }
} finally { fs.writeFileSync(FILE, ORIGINAL); }
fs.writeFileSync(path.join(HERE, '..', 'out', process.env.P80_COUNTER ? 'mutants_counter.json' : 'mutants.json'), JSON.stringify(results, null, 1));
console.log(`\n${results.filter((r) => r.killed).length} killed, ${results.filter((r) => r.killed === false).length} survived, ${results.filter((r) => r.error).length} not applied`);
for (const r of results.filter((x) => x.error)) console.log('  not applied:', r.name, r.error);
