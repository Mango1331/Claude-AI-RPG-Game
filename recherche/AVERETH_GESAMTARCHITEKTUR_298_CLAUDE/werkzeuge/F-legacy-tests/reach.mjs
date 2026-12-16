// Function-level reachability on fn_graph.json (built by funcs.mjs)
import fs from 'node:fs'
const D = '/tmp/claude-0/s/736343001774/scratchpad/F-legacy-tests/'
const R = '/home/user/a0/avereth-engine/'
const graph = JSON.parse(fs.readFileSync(D + 'fn_graph.json'))
const meta = JSON.parse(fs.readFileSync(D + 'fn_meta.json'))
const init = JSON.parse(fs.readFileSync(D + 'fn_init.json'))
const exportsRes = JSON.parse(fs.readFileSync(D + 'fn_exports.json'))
const K = (f, n) => R + f + '#' + n
const isSrc = k => k.startsWith(R + 'src/') || k.startsWith(R + 'index.js')

// roots: module init of all src files (all are statically reachable from index.js) + exports of dynamically loaded stage modules
const roots = new Set()
for (const [f, ks] of Object.entries(init)) if (f.startsWith(R + 'src/') || f === R + 'index.js') for (const k of ks) roots.add(k)
for (const m of ['voyage', 'interlude', 'rewards', 'atlas', 'guild', 'combat', 'books', 'world/view']) {
  for (const k of Object.values(exportsRes[R + `src/ui/stage/${m}.js`] || {})) if (k) roots.add(k)
}
// index.js: everything declared at top level of index.js and referenced from init is in roots already

function reach(cut = new Set()) {
  const seen = new Set(); const st = [...roots]
  while (st.length) {
    const k = st.pop(); if (seen.has(k)) continue; seen.add(k)
    for (const t of graph[k] || []) if (!cut.has(k + '->' + t)) st.push(t)
  }
  return seen
}
const full = reach()
const cutEdges = new Set([
  K('src/v4/runtime.js', 'prepareGenerationAsync') + '->' + K('src/host.js', 'prepareGeneration'),
  K('src/v4/runtime.js', 'prepareGenerationAsync') + '->' + K('src/v4/runtime.js', 'interpretMessage'),
  K('src/v4/runtime.js', 'processReplyAny') + '->' + K('src/host.js', 'processReply'),
  K('index.js', 'onMessageReceived') + '->' + K('index.js', 'requestReport'),
  K('index.js', 'resumeReport') + '->' + K('index.js', 'requestReport'),
  K('index.js', 'onMessageEdited') + '->' + K('src/host.js', 'onEdited'),
])
// processReply's campaign creation stays used: ensureCampaign is referenced by index.js directly
const cut = reach(cutEdges)
const v3only = [...full].filter(k => !cut.has(k) && isSrc(k)).map(k => ({ k: k.replace(R, ''), lines: meta[k]?.lines || 0 }))
v3only.sort((a, b) => b.lines - a.lines)
const sum = a => a.reduce((x, y) => x + y.lines, 0)
console.log('V3/A-only (production cut):', v3only.length, 'decls,', sum(v3only), 'lines')
console.log(v3only.slice(0, 60).map(x => `${x.k} ${x.lines}`).join('\n'))

// dead in production: src decls not in full
const testRefs = new Map()
for (const [k, ts] of Object.entries(graph)) if (!isSrc(k)) for (const t of ts) testRefs.set(t, (testRefs.get(t) || 0) + 1)
const dead = Object.keys(meta).filter(k => isSrc(k) && !full.has(k)).map(k => ({ k: k.replace(R, ''), lines: meta[k].lines, tests: testRefs.get(k) || 0, exported: meta[k].exported }))
dead.sort((a, b) => b.lines - a.lines)
console.log('\nNot reachable in production:', dead.length, 'decls', sum(dead), 'lines; untested', dead.filter(d => !d.tests).length, sum(dead.filter(d => !d.tests)), 'lines')
console.log(dead.slice(0, 50).map(x => `${x.k} ${x.lines} tests=${x.tests}`).join('\n'))
fs.writeFileSync(D + 'v3only.json', JSON.stringify(v3only, null, 1))
fs.writeFileSync(D + 'deadfns.json', JSON.stringify(dead, null, 1))
// totals
const srcDecl = Object.keys(meta).filter(isSrc)
console.log('\nsrc top-level decls', srcDecl.length, 'lines', srcDecl.reduce((a, k) => a + meta[k].lines, 0))
// per-file: interpret.js decls reachable after cut
for (const f of ['src/v4/interpret.js', 'src/host.js', 'src/engine.js', 'src/delta.js']) {
  const ks = Object.keys(meta).filter(k => k.startsWith(R + f + '#'))
  const live = ks.filter(k => cut.has(k)), deadc = ks.filter(k => !cut.has(k))
  console.log(f, 'decls', ks.length, 'live-after-cut', live.length, live.reduce((a, k) => a + meta[k].lines, 0), 'lines; not live', deadc.length, deadc.reduce((a, k) => a + meta[k].lines, 0), 'lines:', deadc.map(k => k.split('#')[1]).join(','))
}
