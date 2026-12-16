// F3 analysis: what the engine accepted and booked per route.
import fs from 'node:fs';
const rows = fs.readFileSync('results.jsonl', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const ref = JSON.parse(fs.readFileSync('reference.json'));
const NOISE = new Set(['pulse.outcome', 'memory.recorded', 'extract.applied', 'extract.failed']);
const ok = rows.filter((r) => !r.providerFailure && r.calls);
const routes = [...new Set(ok.map((r) => r.route))];
const types = (ev) => ev.map((e) => e[0]).filter((t) => !NOISE.has(t) && t !== 'delta.rejected');
const f1 = (a, b) => { // multiset F1 of event types
  const ca = {}, cb = {}; a.forEach((t) => ca[t] = (ca[t] || 0) + 1); b.forEach((t) => cb[t] = (cb[t] || 0) + 1);
  let tp = 0; for (const t in ca) tp += Math.min(ca[t], cb[t] || 0);
  if (!a.length && !b.length) return 1;
  const p = a.length ? tp / a.length : 0, r = b.length ? tp / b.length : 0; return p + r ? 2 * p * r / (p + r) : 0;
};
const glm = (key) => ok.filter((r) => r.route === 'glm53' && r.key === key);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const mean = (xs) => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
const med = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; };
const table = [];
for (const route of routes) {
  const R = ok.filter((r) => r.route === route);
  const calls = R.flatMap((r) => r.calls);
  const firstOk = R.filter((r) => r.status === 'applied' && !r.emergency).length;
  const viaEmergency = R.filter((r) => r.status === 'applied' && r.emergency).length;
  const failed = R.filter((r) => r.status !== 'applied').length;
  const booked = R.map((r) => types(r.events).length);
  const refBooked = R.map((r) => types(ref[r.key].events).length);
  const worldEqRef = R.filter((r) => r.worldDiffRef.length === 0).length;
  const worldEqGlm = R.filter((r) => glm(r.key).some((g) => g !== r && same(g.world, r.world))).length;
  const f1ref = R.map((r) => f1(types(r.events), types(ref[r.key].events)));
  const nothing = R.filter((r) => types(r.events).length === 0 && types(ref[r.key].events).length > 0).length;
  table.push({
    route, runs: R.length, providerFailures: rows.filter((r) => r.route === route && r.providerFailure).length,
    firstCallApplied: firstOk, appliedViaEmergency: viaEmergency, failed,
    callsPerRun: +(calls.length / R.length).toFixed(2), lengthStops: calls.filter((c) => c.finish === 'length').length,
    outTokMedian: med(calls.map((c) => c.completion_tokens || 0)), reasoningTokMedian: med(calls.map((c) => c.reasoning_tokens || 0)),
    bookedMean: +mean(booked).toFixed(2), refBookedMean: +mean(refBooked).toFixed(2), rejectedDeltasMean: +mean(R.map((r) => r.rejectedDeltas)).toFixed(2),
    missedAll: nothing, worldEqRef, worldEqGlmRep: worldEqGlm, typeF1vsRef: +mean(f1ref).toFixed(3),
    costPerRun: +(calls.reduce((a, c) => a + (c.verified ?? c.cost ?? 0), 0) / R.length).toFixed(6), orMsMedian: med(R.map((r) => r.ms)),
  });
}
console.table(table);
fs.writeFileSync('summary.json', JSON.stringify(table, null, 1));
