// Second mutation probe (private copy engine_mut only): leaks of the Living Dungeon's own data. The product test
// "E9 secrecy … the Dungeon's own data change nothing" changes only fields nothing reads (secretTrack, floors[9]).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const MUT = new URL('../engine_mut/', import.meta.url).pathname;
const PRISTINE = new URL('../engine/', import.meta.url).pathname;
const HERE = new URL('./', import.meta.url).pathname;
const TESTS = fs.readdirSync(path.join(MUT, 'tests/ui')).filter((f) => f.endsWith('.test.js') && !f.startsWith('zz_')).map((f) => `tests/ui/${f}`);
const MUTS = [
    ['N map: every node of a level carries the number of encounters still waiting on that level (never met)', 'src/ui/model/dungeon_map.js',
        'danger: leftIn(s, p.id).length,',
        'danger: leftIn(s, p.id).length + ((s.dungeons?.[d]?.run?.floors?.[p.level]?.slots || []).filter((sl) => !sl.entities.length && !sl.taken).length),'],
    ['O map: the head line tells how many parts the level has in all (from the Dungeon\'s track data)', 'src/ui/model/dungeon_map.js',
        "return { id: d, name: s.places[d].name,",
        "return { id: d, name: `${s.places[d].name} (${Object.values(s.dungeons?.[d]?.floors || {}).map((f) => (f.slots || []).length).join('/')} encounters per level)`,"],
    ['P travel: the way out is closed when an unmet encounter waits on a deeper level (hidden data decides a lock)', 'src/v4/travel_options.js',
        "const toGate = wayReason(view, content, at, out);",
        "const toGate = wayReason(view, content, at, out) || (Object.values(s.dungeons?.[out]?.run?.floors || {}).some((f) => f.slots.some((sl) => sl.species === 'SECRETBEAST')) ? 'x' : null);"],
];
const runTests = () => { try { return execFileSync('node', ['--test', ...TESTS], { cwd: MUT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 240000 }); } catch (e) { return `${e.stdout || ''}${e.stderr || ''}`; } };
const runMatrix = () => execFileSync('node', [path.join(HERE, 'diff_matrix.mjs')], { cwd: HERE, encoding: 'utf8', env: { ...process.env, ENGINE: MUT } }).split('\n')[0];
for (const [name, file, from, to] of MUTS) {
    const p = path.join(MUT, file), orig = fs.readFileSync(path.join(PRISTINE, file), 'utf8');
    if (!orig.includes(from)) { console.log(`?? ${name}: pattern not found`); continue; }
    fs.writeFileSync(p, orig.replace(from, to));
    let out, matrix;
    try { out = runTests(); matrix = runMatrix(); } finally { fs.writeFileSync(p, orig); }
    const fails = [...out.matchAll(/^not ok \d+ - (.+)$/gm)].map((m) => m[1]);
    console.log(`${fails.length ? 'CAUGHT ' : 'SURVIVES'} ${name}\n          product UI tests: ${/# tests (\d+)/.exec(out)?.[1]} run, ${/# fail (\d+)/.exec(out)?.[1]} failed${fails.length ? `: ${fails.slice(0, 2).map((x) => x.slice(0, 100)).join(' | ')}` : ''}\n          differential matrix of this review: ${matrix}`);
}
