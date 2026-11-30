// Mutation harness for the tests audit (private copy only).
// usage: node mut.mjs <mutations.json> [name-filter]
// mutations.json: [{ name, file, find, replace, all?: bool, tests: [files...] }]
// For each mutation: apply to the private copy, run the test files, record result, restore, verify restore by hash.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const ENGINE = path.join(path.dirname(new URL(import.meta.url).pathname), 'engine');
const sha = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const list = process.argv[2].endsWith('.mjs') ? (await import(path.resolve(process.argv[2]))).default : JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const filter = process.argv[3] ? new RegExp(process.argv[3]) : null;
const out = [];
for (const m of list) {
    if (filter && !filter.test(m.name)) continue;
    const edits = m.edits || [{ file: m.file, find: m.find, replace: m.replace, all: m.all }];
    const backups = [];
    let applied = true, why = '';
    for (const e of edits) {
        const p = path.join(ENGINE, e.file);
        const src = fs.readFileSync(p, 'utf8');
        const n = src.split(e.find).length - 1;
        if (n === 0 || (n > 1 && !e.all)) { applied = false; why = `${e.file}: find matched ${n} times`; break; }
        backups.push({ p, src, hash: sha(p) });
        fs.writeFileSync(p, e.all ? src.split(e.find).join(e.replace) : src.replace(e.find, () => e.replace));
    }
    let res = null;
    if (applied) {
        const r = spawnSync('node', ['--test', ...m.tests], { cwd: ENGINE, encoding: 'utf8', timeout: 240000 });
        const text = `${r.stdout}\n${r.stderr}`;
        const num = (k) => Number((new RegExp(`^# ${k} (\\d+)`, 'm').exec(text) || [])[1] ?? -1);
        const failed = [...text.matchAll(/^not ok \d+ - (.*)$/gm)].map((x) => x[1]);
        res = { tests: num('tests'), pass: num('pass'), fail: num('fail'), failed, exit: r.status };
        if (res.tests < 0) res.raw = text.slice(-1500);
    }
    for (const b of backups) { fs.writeFileSync(b.p, b.src); if (sha(b.p) !== b.hash) throw new Error(`restore failed: ${b.p}`); }
    const verdict = !applied ? `NOT APPLIED (${why})` : res.fail > 0 || res.exit !== 0 ? 'KILLED' : 'SURVIVED';
    out.push({ name: m.name, verdict, ...res });
    console.log(`\n## ${m.name}\n   ${verdict}${res ? `  tests=${res.tests} pass=${res.pass} fail=${res.fail}` : ''}`);
    if (res?.failed?.length) for (const f of res.failed.slice(0, 12)) console.log(`   red: ${f.slice(0, 170)}`);
    if (res?.raw) console.log(res.raw);
}
fs.writeFileSync(process.argv[2].replace(/\.(json|mjs)$/, '') + (filter ? '.' + process.argv[3].replace(/\W+/g, '_') : '') + '.result.json', JSON.stringify(out, null, 1));
