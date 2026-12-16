// How a coarse behaviour profile (event-type histogram, empty records, rejections per run) compares with the exact gold
// diff: gold reference (batch.json.gz) against the current engine, for a few runs. Read-only, no model calls.
import fs from 'node:fs'; import zlib from 'node:zlib'
import { engineAt, loadRun, replayRun, referenceFor, DEFAULT_BASELINE, firstDifference } from '/home/user/a0/avereth-engine/tools/replay/replay.mjs'
const E = await engineAt('/home/user/a0/avereth-engine')
const ref = referenceFor(JSON.parse(zlib.gunzipSync(fs.readFileSync(DEFAULT_BASELINE)).toString('utf8')))
const hist = (cases) => { const h = {}; let empty = 0, rej = 0; for (const c of Object.values(cases)) { if (!(c.events || []).length) empty++; rej += (c.rejected || []).length; for (const e of c.events || []) h[e.t] = (h[e.t] || 0) + 1 } return { h, empty, rej } }
const out = {}
for (const label of process.argv.slice(2)) {
  const { cases } = await replayRun(E, loadRun(label))
  const base = ref.runs[label].cases
  let diff = 0; const firstKinds = {}
  for (const id of new Set([...Object.keys(base), ...Object.keys(cases)])) { const d = firstDifference(base[id], cases[id]); if (d) { diff++; const k = d.field || `${d.baseline}->${d.now}`; firstKinds[k] = (firstKinds[k] || 0) + 1 } }
  const a = hist(base), b = hist(cases)
  const types = new Set([...Object.keys(a.h), ...Object.keys(b.h)])
  let l1 = 0, tot = 0; const moved = {}
  for (const t of types) { const x = a.h[t] || 0, y = b.h[t] || 0; l1 += Math.abs(x - y); tot += x; if (x !== y) moved[t] = `${x}->${y}` }
  out[label] = { cases: Object.keys(cases).length, exactDiffCases: diff, firstDiffKinds: firstKinds, histogramL1: l1, eventsGold: tot, histogramL1pct: +(100 * l1 / tot).toFixed(2), typesMoved: moved, emptyRecords: `${a.empty}->${b.empty}`, rejected: `${a.rej}->${b.rej}` }
}
console.log(JSON.stringify({ engine: E.version, reference: ref.version || ref.engine || null, out }, null, 1))
