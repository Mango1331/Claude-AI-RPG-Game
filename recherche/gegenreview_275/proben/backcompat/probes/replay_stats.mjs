// What the replays actually exercised (so "equal on both builds" is not an equality of failures).
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const actions = {}, withEvents = { yes: 0, no: 0 }, replyStatus = {}, evTypes = {}, resTypes = {}, pulse = {}, goModes = {};
let ctxBytes = 0, ctxN = 0, gosN = 0, condN = 0, rejected = 0, unscriptedPurposes = {};
for (const [k, e] of Object.entries(d.turns)) {
    const a = e.player.result?.action || (e.player.threw ? 'THREW' : 'none');
    actions[`${e.kind.split(':')[0]}→${a}`] = (actions[`${e.kind.split(':')[0]}→${a}`] || 0) + 1;
    const evs = e.player.rec?.record?.events || [];
    withEvents[evs.length ? 'yes' : 'no']++;
    for (const x of evs) evTypes[x.t] = (evTypes[x.t] || 0) + 1;
    const o = evs.findLast?.((x) => x.t === 'outcome.recorded')?.d.outcome;
    for (const r of o?.resolutions || []) { const key = `${r.type}:${r.status}${r.reason ? ':' + r.reason : ''}`; resTypes[key] = (resTypes[key] || 0) + 1; }
    for (const g of o?.auth?.gos || []) { gosN++; goModes[g.mode] = (goModes[g.mode] || 0) + 1; }
    condN += (o?.conditionals || []).length;
    if (o?.auth?.pulse) { const key = o.auth.pulse.open ? 'open' : (o.auth.pulse.reason || (o.auth.pulse.rolled ? 'rolled_quiet' : 'none')); pulse[key] = (pulse[key] || 0) + 1; }
    if (e.player.result?.context) { ctxBytes += e.player.result.context.bytes; ctxN++; }
    for (const c of e.player.calls || []) if (c.unscripted) unscriptedPurposes[c.purpose] = (unscriptedPurposes[c.purpose] || 0) + 1;
    if (e.replyA) {
        const st = e.replyA.rec?.record?.extraction?.status || 'none';
        replyStatus[st] = (replyStatus[st] || 0) + 1;
        for (const x of e.replyA.rec?.record?.events || []) { evTypes[x.t] = (evTypes[x.t] || 0) + 1; if (x.t === 'delta.rejected') rejected++; }
    }
}
const top = (o, n = 60) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n));
console.log('build', d.build, 'turns', Object.keys(d.turns).length);
console.log('player results:', JSON.stringify(top(actions)));
console.log('fresh player records with events:', JSON.stringify(withEvents), 'narrator contexts:', ctxN, 'bytes', ctxBytes);
console.log('GO authorizations:', gosN, JSON.stringify(goModes), 'conditionals:', condN);
console.log('pulse:', JSON.stringify(top(pulse)));
console.log('resolutions:', JSON.stringify(top(resTypes, 45)));
console.log('reply A extraction status:', JSON.stringify(replyStatus), 'rejected deltas:', rejected);
console.log('unscripted purposes:', JSON.stringify(unscriptedPurposes));
console.log('event types (top):', JSON.stringify(top(evTypes, 70)));
