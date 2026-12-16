// Prototype (variant B of the gold finding): replay corpus cases with the current engine WITHOUT a gold reference and
// judge each replayed record only by integrity (no replay error) and the existing mechanical invariants
// (tools/replay/mechanical_invariants.mjs checkEvents) on the fold of the recorded prefix. Read-only imports from A0.
import { engineAt, loadCorpus, replayRun, foldCheck, priorState } from '/home/user/a0/avereth-engine/tools/replay/replay.mjs'
import { checkEvents } from '/home/user/a0/avereth-engine/tools/replay/mechanical_invariants.mjs'

const labels = process.argv.slice(2)
const t0 = Date.now()
const E = await engineAt('/home/user/a0/avereth-engine')
const runs = loadCorpus().filter(r => !labels.length || labels.includes(r.source.label))
const out = {}
for (const run of runs) {
  const t1 = Date.now()
  const { cases, coverage } = await replayRun(E, run)
  const tReplay = Date.now() - t1
  let errors = 0, checked = 0
  const violations = []
  for (const [id, c] of Object.entries(cases)) {
    if (c.error) { errors++; continue }
    const i = Number(id.split('#')[1])
    const prior = priorState(E, run, i)
    try { checkEvents(E, prior, c.events || [], id); checked++ } catch (e) { violations.push(`${id}: ${String(e.message).split('\n')[0].slice(0, 160)}`) }
  }
  const fold = foldCheck(E, run)
  out[run.source.label] = { cases: Object.keys(cases).length, replayErrors: errors, invariantChecked: checked, violations: violations.length, firstViolations: violations.slice(0, 5), foldErrors: fold.fold_errors, validationProblems: fold.problem_count, ms_replay: tReplay, ms_total: Date.now() - t1, coverage: { player: coverage.player, reply: coverage.reply } }
}
console.log(JSON.stringify({ engine: E.version, ms: Date.now() - t0, runs: out }, null, 1))
