// Static import graph for avereth-engine (read-only). Regex-based; no deps.
import fs from 'node:fs'
import path from 'node:path'

const ROOT = '/home/user/a0/avereth-engine'
const OUT = '/tmp/claude-0/s/736343001774/scratchpad/F-legacy-tests'

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) { if (e.name !== 'node_modules') walk(p, acc) }
    else if (/\.(m?js)$/.test(e.name)) acc.push(p)
  }
  return acc
}

const srcFiles = [path.join(ROOT, 'index.js'), ...walk(path.join(ROOT, 'src'))]
const testFiles = walk(path.join(ROOT, 'tests'))
const toolFiles = walk(path.join(ROOT, 'tools'))
const all = [...srcFiles, ...testFiles, ...toolFiles]

const rel = p => path.relative(ROOT, p)
const stripComments = s => s.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' ')).replace(/(^|[^:\\'"`])\/\/[^\n]*/g, '$1')

function parse(file) {
  const raw = fs.readFileSync(file, 'utf8')
  const txt = stripComments(raw)
  const imports = [] // {spec, names:[...], star:bool, dynamic:bool}
  let m
  const reStatic = /(?:^|[\n;])\s*import\s+([\s\S]*?)\s+from\s+['"]([^'"]+)['"]/g
  while ((m = reStatic.exec(txt))) {
    const clause = m[1]
    const names = []
    let star = false
    const braces = clause.match(/\{([\s\S]*?)\}/)
    if (braces) for (const part of braces[1].split(',')) { const n = part.trim().split(/\s+as\s+/)[0].trim(); if (n) names.push(n) }
    if (/\*\s+as\s+\w+/.test(clause)) star = true
    const def = clause.replace(/\{[\s\S]*?\}/, '').replace(/\*\s+as\s+\w+/, '').replace(/,/g, '').trim()
    if (def) names.push('default')
    imports.push({ spec: m[2], names, star, dynamic: false })
  }
  const reSide = /(?:^|[\n;])\s*import\s+['"]([^'"]+)['"]/g
  while ((m = reSide.exec(txt))) imports.push({ spec: m[1], names: [], star: false, dynamic: false, side: true })
  const reDyn = /import\(\s*['"`]([^'"`$]+)['"`]\s*\)/g
  while ((m = reDyn.exec(txt))) imports.push({ spec: m[1], names: [], star: true, dynamic: true })
  const reReexp = /(?:^|[\n;])\s*export\s+(\{[^}]*\}|\*(?:\s+as\s+\w+)?)\s+from\s+['"]([^'"]+)['"]/g
  const reexports = []
  while ((m = reReexp.exec(txt))) {
    const names = []
    let star = m[1].startsWith('*')
    if (!star) for (const part of m[1].slice(1, -1).split(',')) { const [a, b] = part.trim().split(/\s+as\s+/); if (a) names.push({ from: a.trim(), as: (b || a).trim() }) }
    reexports.push({ spec: m[2], names, star })
    imports.push({ spec: m[2], names: names.map(n => n.from), star, dynamic: false, reexport: true })
  }
  // exports
  const exports = new Map()
  const reDecl = /(?:^|\n)\s*export\s+(?:default\s+)?(?:async\s+)?(function\*?|const|let|var|class)\s+([A-Za-z_$][\w$]*)/g
  while ((m = reDecl.exec(txt))) exports.set(m[2], { kind: m[1], line: txt.slice(0, m.index + 1).split('\n').length + (txt[m.index] === '\n' ? 1 : 0) })
  const reList = /(?:^|\n)\s*export\s+\{([^}]*)\}/g
  while ((m = reList.exec(txt))) if (!/^\s*from\b/.test(txt.slice(reList.lastIndex))) for (const part of m[1].split(',')) { const [a, b] = part.trim().split(/\s+as\s+/); if (a) exports.set((b || a).trim(), { kind: 'list', line: txt.slice(0, m.index).split('\n').length + 1, local: a.trim() }) }
  if (/(?:^|\n)\s*export\s+default\s/.test(txt)) exports.set('default', { kind: 'default', line: 0 })
  return { raw, txt, imports, exports, reexports }
}

function resolve(from, spec) {
  if (!spec.startsWith('.')) return null
  let p = path.resolve(path.dirname(from), spec)
  if (fs.existsSync(p) && fs.statSync(p).isFile()) return p
  if (fs.existsSync(p + '.js')) return p + '.js'
  if (fs.existsSync(path.join(p, 'index.js'))) return path.join(p, 'index.js')
  return 'UNRESOLVED:' + p
}

const info = new Map()
for (const f of all) info.set(f, parse(f))
const edges = new Map() // file -> Set(file)
const unresolved = []
const importedNames = new Map() // target -> Map(name -> Set(importer))
const starImported = new Map() // target -> Set(importer)
for (const f of all) {
  const s = new Set()
  for (const im of info.get(f).imports) {
    const r = resolve(f, im.spec)
    if (!r) continue
    if (r.startsWith('UNRESOLVED')) { unresolved.push([rel(f), im.spec]); continue }
    s.add(r)
    if (!importedNames.has(r)) importedNames.set(r, new Map())
    for (const n of im.names) { const mm = importedNames.get(r); if (!mm.has(n)) mm.set(n, new Set()); mm.get(n).add(f) }
    if (im.star) { if (!starImported.has(r)) starImported.set(r, new Set()); starImported.get(r).add(f) }
  }
  edges.set(f, s)
}

function reach(starts, filter = () => true) {
  const seen = new Set(); const st = [...starts]
  while (st.length) { const f = st.pop(); if (seen.has(f)) continue; seen.add(f); for (const t of edges.get(f) || []) if (filter(t)) st.push(t) }
  return seen
}
const isSrc = f => f === path.join(ROOT, 'index.js') || f.startsWith(path.join(ROOT, 'src') + path.sep)
const srcSet = new Set(srcFiles)
const E = n => path.join(ROOT, n)
const fromIndex = reach([E('index.js')], isSrc)
const fromRuntime = reach([E('src/v4/runtime.js')], isSrc)
const fromStage = reach([E('src/ui/stage/frame.js')], isSrc)
const fromHost = reach([E('src/host.js')], isSrc)
const fromEngine = reach([E('src/engine.js')], isSrc)
const fromInterpret = reach([E('src/v4/interpret.js')], isSrc)

const unreachable = srcFiles.filter(f => !fromIndex.has(f))
const lines = f => info.get(f).raw.split('\n').length

// Who imports each src module (src, tests, tools)
function importers(target) {
  const r = { src: [], tests: [], tools: [] }
  for (const [f, s] of edges) if (s.has(target)) (isSrc(f) ? r.src : f.includes('/tests/') ? r.tests : r.tools).push(rel(f))
  return r
}

// Cycles via Tarjan on src graph
let idx = 0; const stack = []; const on = new Set(); const ix = new Map(); const low = new Map(); const sccs = []
function strong(v) {
  ix.set(v, idx); low.set(v, idx); idx++; stack.push(v); on.add(v)
  for (const w of edges.get(v) || []) { if (!srcSet.has(w)) continue
    if (!ix.has(w)) { strong(w); low.set(v, Math.min(low.get(v), low.get(w))) } else if (on.has(w)) low.set(v, Math.min(low.get(v), ix.get(w))) }
  if (low.get(v) === ix.get(v)) { const c = []; let w; do { w = stack.pop(); on.delete(w); c.push(w) } while (w !== v); if (c.length > 1) sccs.push(c) }
}
for (const f of srcFiles) if (!ix.has(f)) strong(f)

// Exported names never imported by name from any other src file (and whether tests/tools use them)
const deadExports = []
for (const f of srcFiles) {
  const { exports, txt } = info.get(f)
  const imp = importedNames.get(f) || new Map()
  const starBy = [...(starImported.get(f) || [])]
  for (const [name, meta] of exports) {
    if (name === 'default') continue
    const by = [...(imp.get(name) || [])]
    const bySrc = by.filter(isSrc)
    const byTest = by.filter(x => !isSrc(x))
    const starSrc = starBy.filter(isSrc)
    // also check if a star importer references ns.name
    let starUse = false
    for (const s of starBy) if (new RegExp('\\.' + name.replace(/\$/g, '\\$') + '\\b').test(info.get(s).txt)) { starUse = true }
    const localUses = (txt.match(new RegExp('\\b' + name.replace(/\$/g, '\\$') + '\\b', 'g')) || []).length - 1
    if (!bySrc.length && !(starUse && starSrc.length)) deadExports.push({ file: rel(f), name, line: meta.line, kind: meta.kind, localUses, testOrTool: byTest.map(rel).length, starUse })
  }
}

const summary = {
  counts: { src: srcFiles.length, tests: testFiles.length, tools: toolFiles.length },
  reachIndex: fromIndex.size, reachRuntime: fromRuntime.size, reachStage: fromStage.size,
  reachHost: fromHost.size, reachEngine: fromEngine.size, reachInterpret: fromInterpret.size,
  unreachableFromIndex: unreachable.map(f => ({ f: rel(f), lines: lines(f), importers: importers(f) })),
  cycles: sccs.map(c => c.map(rel)),
  unresolved,
}
fs.writeFileSync(path.join(OUT, 'graph_summary.json'), JSON.stringify(summary, null, 1))
fs.writeFileSync(path.join(OUT, 'dead_exports.json'), JSON.stringify(deadExports, null, 1))
// edges dump for later
const edgeDump = {}
for (const [f, s] of edges) if (isSrc(f)) edgeDump[rel(f)] = [...s].map(rel)
fs.writeFileSync(path.join(OUT, 'edges.json'), JSON.stringify(edgeDump, null, 1))
const imporDump = {}
for (const f of srcFiles) imporDump[rel(f)] = importers(f)
fs.writeFileSync(path.join(OUT, 'importers.json'), JSON.stringify(imporDump, null, 1))
console.log(JSON.stringify({ ...summary.counts, reachIndex: summary.reachIndex, reachRuntime: summary.reachRuntime, reachStage: summary.reachStage, reachHost: summary.reachHost, reachEngine: summary.reachEngine, reachInterpret: summary.reachInterpret, unreachable: summary.unreachableFromIndex.length, cycles: sccs.length, deadExports: deadExports.length, deadNoTests: deadExports.filter(d => !d.testOrTool).length, unresolved: unresolved.length }))
