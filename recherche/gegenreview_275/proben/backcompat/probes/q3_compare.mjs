// Q3: compare what the two builds made of the chats continued on .275 (outputs of q3_fold.mjs).
import fs from 'node:fs';
const a = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), b = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const eq = (x, y) => JSON.stringify(x) === JSON.stringify(y);
for (const k of Object.keys(a)) {
    const x = a[k], y = b[k];
    console.log(`${k} | messages ${x.n} | prefix states equal (${x.prefix.length}): ${eq(x.prefix, y.prefix)} | full state deep-equal: ${eq(x.state, y.state)} | errors/failures/input errors equal: ${eq([x.errors, x.failures, x.input_errors], [y.errors, y.failures, y.input_errors])} (A: ${x.errors.length}/${x.failures.length}/${x.input_errors.length}) | invariants A ${x.invariants.length} B ${y.invariants.length} | hud equal: ${eq(x.hud, y.hud)} | actions equal: ${eq(x.actions, y.actions)}`);
    console.log('   selections stored:', JSON.stringify(x.selections));
    console.log('   A validates them:', JSON.stringify(x.validated));
    console.log('   B validates them:', JSON.stringify(y.validated));
    console.log('   regenerate A:', JSON.stringify(x.regenerate), ' B:', JSON.stringify(y.regenerate));
    const rx = x.reread.ok || x.reread, ry = y.reread.ok || y.reread;
    console.log('   reread last reply A:', JSON.stringify({ ...rx, events: undefined }));
    console.log('   reread last reply B:', JSON.stringify({ ...ry, events: undefined }));
    console.log('   reread events equal:', eq(rx.events, ry.events), eq(rx.events, ry.events) ? '' : `\n      A ${JSON.stringify(rx.events)}\n      B ${JSON.stringify(ry.events)}`);
    for (const t of ['new #rest 30', 'new free text', 'new #help']) console.log(`   ${t} A: ${JSON.stringify(x[t])}  B: ${JSON.stringify(y[t])}  equal: ${eq(x[t], y[t])}`);
}
