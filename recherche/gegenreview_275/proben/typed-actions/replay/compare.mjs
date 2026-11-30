import fs from 'node:fs';
const [fa, fb] = process.argv.slice(2);
const A = JSON.parse(fs.readFileSync(fa, 'utf8')), B = JSON.parse(fs.readFileSync(fb, 'utf8'));
let total = 0, same = 0; const by = {};
for (const name of Object.keys(A)) {
    const a = A[name], b = B[name] || [];
    for (const x of a) {
        const y = b.find((t) => t.i === x.i);
        total++;
        const k = x.kind;
        by[k] ||= { n: 0, same: 0, beforeDiff: 0, differ: 0, errA: 0, errB: 0, unexpected: 0 };
        by[k].n++;
        if (x.err) by[k].errA++;
        if (y?.err) by[k].errB++;
        if (x.unexpected?.length) by[k].unexpected++;
        if (y && x.before !== y.before) by[k].beforeDiff++;
        if (y && x.digest === y.digest && x.action === y.action && x.err === y.err) { same++; by[k].same++; continue; }
        by[k].differ++;
        console.log(`DIFF ${name}[${x.i}] ${x.kind} "${x.text}" beforeSame=${x.before === y?.before}\n   A: action=${x.action} err=${x.err} ae=${x.action_error || ''} calls=[${x.calls}] ${x.resolved || x.rejected || ''}\n      ${x.types}\n   B: action=${y?.action} err=${y?.err} ae=${y?.action_error || ''} calls=[${y?.calls}] ${y?.resolved || y?.rejected || ''}\n      ${y?.types}`);
    }
}
console.log(JSON.stringify({ total, same, by }, null, 1));
