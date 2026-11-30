// Red/green of the implementer's claims: put single product files of an earlier commit into the private copy (or apply a
// text mutation), run the covering test files, record which tests fail and why, restore (verified by hash).
// usage: node swap.mjs <list.mjs> [name-filter]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync, execFileSync } from 'node:child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const ENGINE = path.join(HERE, 'engine');
const REPO = '/home/user/Claude-AI-RPG-Game';
const sha = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const list = (await import(path.resolve(process.argv[2]))).default;
const filter = process.argv[3] ? new RegExp(process.argv[3]) : null;
const out = [];
for (const m of list) {
    if (filter && !filter.test(m.name)) continue;
    const backups = [];
    let applied = true, why = '';
    for (const e of m.edits) {
        const p = path.join(ENGINE, e.file);
        const src = fs.readFileSync(p, 'utf8');
        let next;
        if (e.commit) next = execFileSync('git', ['-C', REPO, 'show', `${e.commit}:avereth-engine/${e.file}`], { encoding: 'utf8', maxBuffer: 1 << 26 });
        else {
            const n = src.split(e.find).length - 1;
            if (n === 0 || (n > 1 && !e.all)) { applied = false; why = `${e.file}: find matched ${n} times`; break; }
            next = e.all ? src.split(e.find).join(e.replace) : src.replace(e.find, () => e.replace);
        }
        backups.push({ p, src, hash: sha(p) });
        fs.writeFileSync(p, next);
    }
    let res = null;
    if (applied) {
        const r = spawnSync('node', ['--test', ...m.tests], { cwd: ENGINE, encoding: 'utf8', timeout: 400000 });
        const text = `${r.stdout}\n${r.stderr}`;
        const num = (k) => Number((new RegExp(`^# ${k} (\\d+)`, 'm').exec(text) || [])[1] ?? -1);
        const failed = [...text.matchAll(/^not ok \d+ - (.*)$/gm)].map((x) => x[1]);
        const importError = /SyntaxError: The requested module|does not provide an export named|Cannot find module/.test(text);
        const errs = [...text.matchAll(/^\s+error: '([^']{0,220})/gm)].map((x) => x[1]).slice(0, 6);
        res = { tests: num('tests'), pass: num('pass'), fail: num('fail'), failed, importError, errs, exit: r.status };
    }
    for (const b of backups.reverse()) { fs.writeFileSync(b.p, b.src); if (sha(b.p) !== b.hash) throw new Error(`restore failed: ${b.p}`); }
    const verdict = !applied ? `NOT APPLIED (${why})` : res.fail > 0 || res.exit !== 0 ? (res.importError ? 'RED (import error!)' : 'RED') : 'GREEN (survived)';
    out.push({ name: m.name, verdict, ...res });
    console.log(`\n## ${m.name}\n   ${verdict}${res ? `  tests=${res.tests} pass=${res.pass} fail=${res.fail}` : ''}`);
    if (res?.failed?.length) for (const f of res.failed.slice(0, 10)) console.log(`   red: ${f.slice(0, 190)}`);
    if (res?.errs?.length && res.fail > 0) for (const e of res.errs.slice(0, 3)) console.log(`   err: ${e.slice(0, 200)}`);
}
fs.writeFileSync(path.join(HERE, path.basename(process.argv[2]).replace(/\.mjs$/, '') + (filter ? '.' + process.argv[3].replace(/\W+/g, '_') : '') + '.result.json'), JSON.stringify(out, null, 1));
