// lab: one line per run: turns played, end reason, transport resumes, early-done guards, cost from the ledger
import fs from 'node:fs'; import path from 'node:path';
const lab = path.resolve(process.argv[2] || '.');
const L = fs.readFileSync(path.join(lab, 'meter/ledger.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const cost = {}; for (const r of L) { const c = r.cost ?? r.actual; if (typeof c === 'number') cost[r.run] = (cost[r.run] || 0) + c; }
for (const id of fs.readdirSync(path.join(lab, 'runs')).sort()) {
    const dir = path.join(lab, 'runs', id); const sub = fs.readdirSync(dir).filter((x) => fs.statSync(path.join(dir, x)).isDirectory())[0];
    const rj = sub && path.join(dir, sub, 'run.json'); let r = null; try { r = JSON.parse(fs.readFileSync(rj, 'utf8')); } catch {}
    const dg = sub && fs.existsSync(path.join(dir, sub, 'digest.json'));
    const ex = fs.existsSync(path.join(lab, 'logs', id + '.exit')) ? fs.readFileSync(path.join(lab, 'logs', id + '.exit'), 'utf8').trim() : '-';
    const keys = r ? Object.keys(r).filter((k) => /^end/i.test(k)) : [];
    const brief = r ? keys.map((k) => `${k}=${JSON.stringify(r[k]).slice(0, 60)}`).join(' ') : 'no run.json';
    console.log(`${id} rc=${ex} digest=${dg ? 'y' : 'n'} cost=${(cost[id] || 0).toFixed(4)} ${brief} n=${r?.turns?.length ?? "?"} tr=${(r?.transportResumes || []).length} early=${(r?.earlyDone || []).length}`);
}
