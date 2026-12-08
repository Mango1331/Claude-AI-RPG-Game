// Final billing of the Claude comparison (replaces billing-final.mjs's strict equality check, which cannot close while calls with
// unknown remote completion hold a reservation): the key's usage increase since the billing start is the bill. It is reconciled
// against the ledger: billed calls (usage.cost), 429 denials before generation (not billed), and calls whose remote completion is
// unknown (fetch failed / terminated: their upstream cost, if any, is the remaining difference, bounded by their reservation).
import fs from 'node:fs';
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const rows = fs.readFileSync('meter/ledger.jsonl', 'utf8').trim().split('\n').map(JSON.parse);
if (read('meter/inflight.json').length) throw Error('Requests still running');
const start = read('meter/experiment_start.json').usage, cfg = read('meter/budget.json');
const res = await fetch('https://openrouter.ai/api/v1/key', { headers: { authorization: 'Bearer ' + process.env.OPENROUTER_API_KEY } });
if (!res.ok) throw Error('Key accounting unavailable: ' + res.status);
const delta = (await res.json()).data.usage - start;
const r9 = (n) => Number(n.toFixed(9));
const billed = rows.reduce((s, r) => s + (r.cost ?? 0), 0);
const denied = rows.filter((r) => r.status === 429), unknown = rows.filter((r) => r.error && r.status !== 429 && (r.hold ?? 0) > 0);
const unknownHold = unknown.reduce((s, r) => s + r.hold, 0), diff = delta - billed;
const result = {
    atUTC: new Date().toISOString(), capUSD: cfg.cap, finalReserveUSD: cfg.hardReserve,
    keyUsageIncreaseUSD: r9(delta), ledgerBilledUSD: r9(billed), differenceUSD: r9(diff),
    deniedBeforeGeneration: { count: denied.length, heldUSD: r9(denied.reduce((s, r) => s + (r.hold ?? 0), 0)), billed: 'not part of the key increase' },
    unknownCompletion: { calls: unknown.map((r) => ({ at: r.at, run: r.run, error: r.error, heldUSD: r9(r.hold) })), heldUSD: r9(unknownHold) },
    reconciled: diff >= -0.000002 && diff <= unknownHold + 0.000002,
    spentUSD: r9(delta), remainingToCapUSD: r9(cfg.cap - delta), remainingAboveReserveUSD: r9(cfg.cap - cfg.hardReserve - delta),
    byRun: Object.fromEntries([...new Set(rows.map((r) => r.run))].map((run) => [run, r9(rows.filter((r) => r.run === run).reduce((s, r) => s + (r.cost ?? 0), 0))])),
};
fs.writeFileSync('analysis/schlussabrechnung.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ ...result, byRun: undefined }));
