// Sensitivity of the invariant-only gate: replay two small runs, then mutate each replayed record in a few ways and
// count how many mutations checkEvents/validateState notice. Read-only imports from A0, no model calls.
import { engineAt, loadRun, replayRun, priorState } from '/home/user/a0/avereth-engine/tools/replay/replay.mjs'
import { checkEvents } from '/home/user/a0/avereth-engine/tools/replay/mechanical_invariants.mjs'
const E = await engineAt('/home/user/a0/avereth-engine')
const res = {}
const bump = (k, hit) => { res[k] ??= { applicable: 0, detected: 0 }; res[k].applicable++; if (hit) res[k].detected++ }
const MODE = process.env.MODE || 'full'
const probs = (prior, events) => { try { const s = structuredClone(prior); for (const e of events) E.state.applyEvent(s, e); return E.validate.validateState(s, E.content) } catch (err) { return ['apply: ' + err.message] } }
let baseline = []
const detects = (prior, events, id) => {
  try { checkEvents(E, prior, events, id) } catch { return true }
  const p = probs(prior, events); return p.some(x => !baseline.includes(x))
}
for (const label of process.argv.slice(2)) {
  const run = loadRun(label)
  const { cases } = await replayRun(E, run)
  for (const [id, c] of Object.entries(cases)) {
    if (c.error || !c.events?.length) continue
    const i = Number(id.split('#')[1]); const prior = priorState(E, run, i); const ev = c.events; baseline = probs(prior, ev)
    const coin = ev.findIndex(e => e.t === 'coin.changed')
    if (coin >= 0) {
      bump('coin.changed doppelt', detects(prior, [...ev.slice(0, coin + 1), structuredClone(ev[coin]), ...ev.slice(coin + 1)], id))
      bump('coin.changed Betrag +1', detects(prior, ev.map((e, k) => k === coin ? { ...e, d: { ...e.d, value: e.d.value + 1 } } : e), id))
    }
    const tx = ev.findIndex(e => e.t === 'transaction.completed' && e.d?.gold > 0)
    if (tx >= 0) bump('transaction ohne Buchung', detects(prior, ev.filter(e => !(e.t === 'coin.changed' && e.d?.id === 'pc')), id))
    const clk = ev.findIndex(e => e.t === 'clock.advanced' || e.t === 'time.advanced')
    if (clk >= 0) bump('Zeitereignis entfernt', detects(prior, ev.filter((_, k) => k !== clk), id))
    const q = ev.findIndex(e => e.t === 'quest.status')
    if (q >= 0) bump('quest.status entfernt', detects(prior, ev.filter((_, k) => k !== q), id))
    const pl = ev.findIndex(e => /^(place|scene)\./.test(e.t))
    if (pl >= 0) bump('Orts-/Szenenereignis entfernt', detects(prior, ev.filter((_, k) => k !== pl), id))
    bump('ganzer Record leer', detects(prior, [], id))
    bump('KONTROLLE unverändert', detects(prior, ev, id))
    bump('KONTROLLE unverändert nur checkEvents', (() => { try { checkEvents(E, prior, ev, id); return false } catch { return true } })())
  }
}
console.log(JSON.stringify({ engine: E.version, runs: process.argv.slice(2), res }, null, 1))
